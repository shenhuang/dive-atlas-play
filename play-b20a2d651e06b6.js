(()=>{function ed(U,t,e,$,i,a){let _=$?a?-.295:-.043:0,s=$?Math.sin(e*.21)*.025+(a&&i.id!=="wreck"?.325:0):0;U.position.set(t.x,t.eyeY??-t.depth,t.z),U.rotation.set(t.pitch+.003*Math.cos(e*.88)+_,-t.yaw-s,.005*Math.sin(e*.81)-.009*t.vx,"YXZ")}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var dh=0,Ud=1,rh=2;var Sr=1,xo=2,KU=3,iU=0,He=1,Bt=2,t$=0,di=1,$d=2,id=3,ad=4,Hh=5,p$=100,hh=101,lh=102,Ah=103,bh=104,Dh=200,Ph=201,Th=202,Bh=203,dc=204,rc=205,ph=206,Ih=207,Oh=208,Kh=209,xh=210,Sh=211,Gh=212,Xh=213,Lh=214,Hc=0,hc=1,lc=2,li=3,Ac=4,bc=5,Dc=6,Pc=7,z_=0,mh=1,fh=2,e$=0,Ch=1,kh=2,Fh=3,Rh=4,gh=5,uh=6,Eh=7,_d="attached",Jh="detached",Gr=300,Ai=301,bi=302,Tc=303,Bc=304,ts=306,$e=1e3,SU=1001,da=1002,Yt=1003,So=1004;var ci=1005;var xt=1006,sa=1007;var Nt=1008;var me=1009,Xr=1010,Lr=1011,ra=1012,Go=1013,K$=1014,we=1015,f$=1016,Xo=1017,Lo=1018,Di=1020,mr=35902,fr=1021,Cr=1022,re=1023,kr=1024,Fr=1025,ri=1026,Pi=1027,Ga=1028,mo=1029,Rr=1030,fo=1031;var Co=1033,D_=33776,P_=33777,T_=33778,B_=33779,pc=35840,Ic=35841,Oc=35842,Kc=35843,xc=36196,Sc=37492,Gc=37496,Xc=37808,Lc=37809,mc=37810,fc=37811,Cc=37812,kc=37813,Fc=37814,Rc=37815,gc=37816,uc=37817,Ec=37818,Jc=37819,Qc=37820,Wc=37821,p_=36492,Mc=36494,Vc=36495,gr=36283,wc=36284,qc=36285,jc=36286;var Ti=2300,Bi=2301,Cs=2302,sd=2400,cd=2401,od=2402,Qh=2500;var ur=0,es=1,Xa=2,Wh=3200,ko=3201;var Us=0,Mh=1,yU="",Lt="srgb",vt="srgb-linear",$s="linear",rt="srgb";var j$=7680;var nd=519,Vh=512,wh=513,qh=514,Er=515,jh=516,Zh=517,Nh=518,Yh=519,Zc=35044,kU=35048;var dd="300 es",GU=2e3,I_=2001,U$=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let $=this._listeners;$[t]===void 0&&($[t]=[]),$[t].indexOf(e)===-1&&$[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let $=this._listeners;return $[t]!==void 0&&$[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let $=this._listeners[t.type];if($!==void 0){t.target=this;let i=$.slice(0);for(let a=0,_=i.length;a<_;a++)i[a].call(this,t);t.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,ca=Math.PI/180,pi=180/Math.PI;function qe(){let U=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(qt[U&255]+qt[U>>8&255]+qt[U>>16&255]+qt[U>>24&255]+"-"+qt[t&255]+qt[t>>8&255]+"-"+qt[t>>16&15|64]+qt[t>>24&255]+"-"+qt[e&63|128]+qt[e>>8&255]+"-"+qt[e>>16&255]+qt[e>>24&255]+qt[$&255]+qt[$>>8&255]+qt[$>>16&255]+qt[$>>24&255]).toLowerCase()}function Zt(U,t,e){return Math.max(t,Math.min(e,U))}function Fo(U,t){return(U%t+t)%t}function vh(U,t,e,$,i){return $+(U-t)*(i-$)/(e-t)}function yh(U,t,e){return U!==t?(e-U)/(t-U):0}function oa(U,t,e){return(1-e)*U+e*t}function zh(U,t,e,$){return oa(U,t,1-Math.exp(-e*$))}function tl(U,t=1){return t-Math.abs(Fo(U,t*2)-t)}function el(U,t,e){return U<=t?0:U>=e?1:(U=(U-t)/(e-t),U*U*(3-2*U))}function Ul(U,t,e){return U<=t?0:U>=e?1:(U=(U-t)/(e-t),U*U*U*(U*(U*6-15)+10))}function $l(U,t){return U+Math.floor(Math.random()*(t-U+1))}function il(U,t){return U+Math.random()*(t-U)}function al(U){return U*(.5-Math.random())}function _l(U){U!==void 0&&(rd=U);let t=rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sl(U){return U*ca}function cl(U){return U*pi}function ol(U){return(U&U-1)===0&&U!==0}function nl(U){return Math.pow(2,Math.ceil(Math.log(U)/Math.LN2))}function dl(U){return Math.pow(2,Math.floor(Math.log(U)/Math.LN2))}function rl(U,t,e,$,i){let a=Math.cos,_=Math.sin,s=a(e/2),c=_(e/2),o=a((t+$)/2),n=_((t+$)/2),d=a((t-$)/2),r=_((t-$)/2),h=a(($-t)/2),A=_(($-t)/2);switch(i){case"XYX":U.set(s*n,c*d,c*r,s*o);break;case"YZY":U.set(c*r,s*n,c*d,s*o);break;case"ZXZ":U.set(c*d,c*r,s*n,s*o);break;case"XZX":U.set(s*n,c*A,c*h,s*o);break;case"YXY":U.set(c*h,s*n,c*A,s*o);break;case"ZYZ":U.set(c*A,c*h,s*n,s*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ve(U,t){switch(t.constructor){case Float32Array:return U;case Uint32Array:return U/4294967295;case Uint16Array:return U/65535;case Uint8Array:return U/255;case Int32Array:return Math.max(U/2147483647,-1);case Int16Array:return Math.max(U/32767,-1);case Int8Array:return Math.max(U/127,-1);default:throw new Error("Invalid component type.")}}function nt(U,t){switch(t.constructor){case Float32Array:return U;case Uint32Array:return Math.round(U*4294967295);case Uint16Array:return Math.round(U*65535);case Uint8Array:return Math.round(U*255);case Int32Array:return Math.round(U*2147483647);case Int16Array:return Math.round(U*32767);case Int8Array:return Math.round(U*127);default:throw new Error("Invalid component type.")}}var mi={DEG2RAD:ca,RAD2DEG:pi,generateUUID:qe,clamp:Zt,euclideanModulo:Fo,mapLinear:vh,inverseLerp:yh,lerp:oa,damp:zh,pingpong:tl,smoothstep:el,smootherstep:Ul,randInt:$l,randFloat:il,randFloatSpread:al,seededRandom:_l,degToRad:sl,radToDeg:cl,isPowerOfTwo:ol,ceilPowerOfTwo:nl,floorPowerOfTwo:dl,setQuaternionFromProperEuler:rl,normalize:nt,denormalize:Ve},u0=class U{constructor(t=0,e=0){U.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,$=this.y,i=t.elements;return this.x=i[0]*e+i[3]*$+i[6],this.y=i[1]*e+i[4]*$+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(t,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(t)/e;return Math.acos(Zt($,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,$=this.y-t.y;return e*e+$*$}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,$){return this.x=t.x+(e.x-t.x)*$,this.y=t.y+(e.y-t.y)*$,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let $=Math.cos(e),i=Math.sin(e),a=this.x-t.x,_=this.y-t.y;return this.x=a*$-_*i+t.x,this.y=a*i+_*$+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},q0=class U{constructor(t,e,$,i,a,_,s,c,o){U.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,$,i,a,_,s,c,o)}set(t,e,$,i,a,_,s,c,o){let n=this.elements;return n[0]=t,n[1]=i,n[2]=s,n[3]=e,n[4]=a,n[5]=c,n[6]=$,n[7]=_,n[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,$=t.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],this}extractBasis(t,e,$){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let $=t.elements,i=e.elements,a=this.elements,_=$[0],s=$[3],c=$[6],o=$[1],n=$[4],d=$[7],r=$[2],h=$[5],A=$[8],b=i[0],l=i[3],H=i[6],T=i[1],B=i[4],P=i[7],K=i[2],O=i[5],x=i[8];return a[0]=_*b+s*T+c*K,a[3]=_*l+s*B+c*O,a[6]=_*H+s*P+c*x,a[1]=o*b+n*T+d*K,a[4]=o*l+n*B+d*O,a[7]=o*H+n*P+d*x,a[2]=r*b+h*T+A*K,a[5]=r*l+h*B+A*O,a[8]=r*H+h*P+A*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],$=t[1],i=t[2],a=t[3],_=t[4],s=t[5],c=t[6],o=t[7],n=t[8];return e*_*n-e*s*o-$*a*n+$*s*c+i*a*o-i*_*c}invert(){let t=this.elements,e=t[0],$=t[1],i=t[2],a=t[3],_=t[4],s=t[5],c=t[6],o=t[7],n=t[8],d=n*_-s*o,r=s*c-n*a,h=o*a-_*c,A=e*d+$*r+i*h;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/A;return t[0]=d*b,t[1]=(i*o-n*$)*b,t[2]=(s*$-i*_)*b,t[3]=r*b,t[4]=(n*e-i*c)*b,t[5]=(i*a-s*e)*b,t[6]=h*b,t[7]=($*c-o*e)*b,t[8]=(_*e-$*a)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,$,i,a,_,s){let c=Math.cos(a),o=Math.sin(a);return this.set($*c,$*o,-$*(c*_+o*s)+_+t,-i*o,i*c,-i*(-o*_+c*s)+s+e,0,0,1),this}scale(t,e){return this.premultiply(ks.makeScale(t,e)),this}rotate(t){return this.premultiply(ks.makeRotation(-t)),this}translate(t,e){return this.premultiply(ks.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),$=Math.sin(t);return this.set(e,-$,0,$,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,$=t.elements;for(let i=0;i<9;i++)if(e[i]!==$[i])return!1;return!0}fromArray(t,e=0){for(let $=0;$<9;$++)this.elements[$]=t[$+e];return this}toArray(t=[],e=0){let $=this.elements;return t[e]=$[0],t[e+1]=$[1],t[e+2]=$[2],t[e+3]=$[3],t[e+4]=$[4],t[e+5]=$[5],t[e+6]=$[6],t[e+7]=$[7],t[e+8]=$[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ks=new q0;function Jr(U){for(let t=U.length-1;t>=0;--t)if(U[t]>=65535)return!0;return!1}function Ha(U){return document.createElementNS("http://www.w3.org/1999/xhtml",U)}function Hl(){let U=Ha("canvas");return U.style.display="block",U}var Hd={};function aa(U){U in Hd||(Hd[U]=!0,console.warn(U))}function hl(U,t,e){return new Promise(function($,i){function a(){switch(U.clientWaitSync(t,U.SYNC_FLUSH_COMMANDS_BIT,0)){case U.WAIT_FAILED:i();break;case U.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:$()}}setTimeout(a,e)})}function ll(U){let t=U.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Al(U){let t=U.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var et={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(U,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===rt&&(U.r=XU(U.r),U.g=XU(U.g),U.b=XU(U.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(U.applyMatrix3(this.spaces[t].toXYZ),U.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===rt&&(U.r=Hi(U.r),U.g=Hi(U.g),U.b=Hi(U.b))),U},fromWorkingColorSpace:function(U,t){return this.convert(U,this.workingColorSpace,t)},toWorkingColorSpace:function(U,t){return this.convert(U,t,this.workingColorSpace)},getPrimaries:function(U){return this.spaces[U].primaries},getTransfer:function(U){return U===yU?$s:this.spaces[U].transfer},getLuminanceCoefficients:function(U,t=this.workingColorSpace){return U.fromArray(this.spaces[t].luminanceCoefficients)},define:function(U){Object.assign(this.spaces,U)},_getMatrix:function(U,t,e){return U.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(U){return this.spaces[U].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(U=this.workingColorSpace){return this.spaces[U].workingColorSpaceConfig.unpackColorSpace}};function XU(U){return U<.04045?U*.0773993808:Math.pow(U*.9478672986+.0521327014,2.4)}function Hi(U){return U<.0031308?U*12.92:1.055*Math.pow(U,.41666)-.055}var hd=[.64,.33,.3,.6,.15,.06],ld=[.2126,.7152,.0722],Ad=[.3127,.329],bd=new q0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new q0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[vt]:{primaries:hd,whitePoint:Ad,transfer:$s,toXYZ:bd,fromXYZ:Dd,luminanceCoefficients:ld,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:hd,whitePoint:Ad,transfer:rt,toXYZ:bd,fromXYZ:Dd,luminanceCoefficients:ld,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});var Z$,Nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Z$===void 0&&(Z$=Ha("canvas")),Z$.width=t.width,Z$.height=t.height;let $=Z$.getContext("2d");t instanceof ImageData?$.putImageData(t,0,0):$.drawImage(t,0,0,t.width,t.height),e=Z$}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let $=e.getContext("2d");$.drawImage(t,0,0,t.width,t.height);let i=$.getImageData(0,0,t.width,t.height),a=i.data;for(let _=0;_<a.length;_++)a[_]=XU(a[_]/255)*255;return $.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let $=0;$<e.length;$++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[$]=Math.floor(XU(e[$]/255)*255):e[$]=XU(e[$]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bl=0,O_=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=qe(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let $={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let _=0,s=i.length;_<s;_++)i[_].isDataTexture?a.push(Fs(i[_].image)):a.push(Fs(i[_]))}else a=Fs(i);$.url=a}return e||(t.images[this.uuid]=$),$}};function Fs(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap?Nc.getDataURL(U):U.data?{data:Array.from(U.data),width:U.width,height:U.height,type:U.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dl=0,Vt=class U extends U${constructor(t=U.DEFAULT_IMAGE,e=U.DEFAULT_MAPPING,$=SU,i=SU,a=xt,_=Nt,s=re,c=me,o=U.DEFAULT_ANISOTROPY,n=yU){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dl++}),this.uuid=qe(),this.name="",this.source=new O_(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=$,this.wrapT=i,this.magFilter=a,this.minFilter=_,this.anisotropy=o,this.format=s,this.internalFormat=null,this.type=c,this.offset=new u0(0,0),this.repeat=new u0(1,1),this.center=new u0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=n,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&($.userData=this.userData),e||(t.textures[this.uuid]=$),$}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case SU:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case SU:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Gr;Vt.DEFAULT_ANISOTROPY=1;var y0=class U{constructor(t=0,e=0,$=0,i=1){U.prototype.isVector4=!0,this.x=t,this.y=e,this.z=$,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,$,i){return this.x=t,this.y=e,this.z=$,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,$=this.y,i=this.z,a=this.w,_=t.elements;return this.x=_[0]*e+_[4]*$+_[8]*i+_[12]*a,this.y=_[1]*e+_[5]*$+_[9]*i+_[13]*a,this.z=_[2]*e+_[6]*$+_[10]*i+_[14]*a,this.w=_[3]*e+_[7]*$+_[11]*i+_[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,$,i,a,c=t.elements,o=c[0],n=c[4],d=c[8],r=c[1],h=c[5],A=c[9],b=c[2],l=c[6],H=c[10];if(Math.abs(n-r)<.01&&Math.abs(d-b)<.01&&Math.abs(A-l)<.01){if(Math.abs(n+r)<.1&&Math.abs(d+b)<.1&&Math.abs(A+l)<.1&&Math.abs(o+h+H-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(o+1)/2,P=(h+1)/2,K=(H+1)/2,O=(n+r)/4,x=(d+b)/4,D=(A+l)/4;return B>P&&B>K?B<.01?($=0,i=.707106781,a=.707106781):($=Math.sqrt(B),i=O/$,a=x/$):P>K?P<.01?($=.707106781,i=0,a=.707106781):(i=Math.sqrt(P),$=O/i,a=D/i):K<.01?($=.707106781,i=.707106781,a=0):(a=Math.sqrt(K),$=x/a,i=D/a),this.set($,i,a,e),this}let T=Math.sqrt((l-A)*(l-A)+(d-b)*(d-b)+(r-n)*(r-n));return Math.abs(T)<.001&&(T=1),this.x=(l-A)/T,this.y=(d-b)/T,this.z=(r-n)/T,this.w=Math.acos((o+h+H-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(t,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,$){return this.x=t.x+(e.x-t.x)*$,this.y=t.y+(e.y-t.y)*$,this.z=t.z+(e.z-t.z)*$,this.w=t.w+(e.w-t.w)*$,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends U${constructor(t=1,e=1,$={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new y0(0,0,t,e),this.scissorTest=!1,this.viewport=new y0(0,0,t,e);let i={width:t,height:e,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let a=new Vt(i,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);a.flipY=!1,a.generateMipmaps=$.generateMipmaps,a.internalFormat=$.internalFormat,this.textures=[];let _=$.count;for(let s=0;s<_;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,$=1){if(this.width!==t||this.height!==e||this.depth!==$){this.width=t,this.height=e,this.depth=$;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=$;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let $=0,i=t.textures.length;$<i;$++)this.textures[$]=t.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new O_(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Yc{constructor(t=1,e=1,$={}){super(t,e,$),this.isWebGLRenderTarget=!0}},K_=class extends Vt{constructor(t=null,e=1,$=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:$,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=SU,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Vt{constructor(t=null,e=1,$=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:$,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=SU,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var De=class{constructor(t=0,e=0,$=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=$,this._w=i}static slerpFlat(t,e,$,i,a,_,s){let c=$[i+0],o=$[i+1],n=$[i+2],d=$[i+3],r=a[_+0],h=a[_+1],A=a[_+2],b=a[_+3];if(s===0){t[e+0]=c,t[e+1]=o,t[e+2]=n,t[e+3]=d;return}if(s===1){t[e+0]=r,t[e+1]=h,t[e+2]=A,t[e+3]=b;return}if(d!==b||c!==r||o!==h||n!==A){let l=1-s,H=c*r+o*h+n*A+d*b,T=H>=0?1:-1,B=1-H*H;if(B>Number.EPSILON){let K=Math.sqrt(B),O=Math.atan2(K,H*T);l=Math.sin(l*O)/K,s=Math.sin(s*O)/K}let P=s*T;if(c=c*l+r*P,o=o*l+h*P,n=n*l+A*P,d=d*l+b*P,l===1-s){let K=1/Math.sqrt(c*c+o*o+n*n+d*d);c*=K,o*=K,n*=K,d*=K}}t[e]=c,t[e+1]=o,t[e+2]=n,t[e+3]=d}static multiplyQuaternionsFlat(t,e,$,i,a,_){let s=$[i],c=$[i+1],o=$[i+2],n=$[i+3],d=a[_],r=a[_+1],h=a[_+2],A=a[_+3];return t[e]=s*A+n*d+c*h-o*r,t[e+1]=c*A+n*r+o*d-s*h,t[e+2]=o*A+n*h+s*r-c*d,t[e+3]=n*A-s*d-c*r-o*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,$,i){return this._x=t,this._y=e,this._z=$,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let $=t._x,i=t._y,a=t._z,_=t._order,s=Math.cos,c=Math.sin,o=s($/2),n=s(i/2),d=s(a/2),r=c($/2),h=c(i/2),A=c(a/2);switch(_){case"XYZ":this._x=r*n*d+o*h*A,this._y=o*h*d-r*n*A,this._z=o*n*A+r*h*d,this._w=o*n*d-r*h*A;break;case"YXZ":this._x=r*n*d+o*h*A,this._y=o*h*d-r*n*A,this._z=o*n*A-r*h*d,this._w=o*n*d+r*h*A;break;case"ZXY":this._x=r*n*d-o*h*A,this._y=o*h*d+r*n*A,this._z=o*n*A+r*h*d,this._w=o*n*d-r*h*A;break;case"ZYX":this._x=r*n*d-o*h*A,this._y=o*h*d+r*n*A,this._z=o*n*A-r*h*d,this._w=o*n*d+r*h*A;break;case"YZX":this._x=r*n*d+o*h*A,this._y=o*h*d+r*n*A,this._z=o*n*A-r*h*d,this._w=o*n*d-r*h*A;break;case"XZY":this._x=r*n*d-o*h*A,this._y=o*h*d-r*n*A,this._z=o*n*A+r*h*d,this._w=o*n*d+r*h*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+_)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let $=e/2,i=Math.sin($);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,$=e[0],i=e[4],a=e[8],_=e[1],s=e[5],c=e[9],o=e[2],n=e[6],d=e[10],r=$+s+d;if(r>0){let h=.5/Math.sqrt(r+1);this._w=.25/h,this._x=(n-c)*h,this._y=(a-o)*h,this._z=(_-i)*h}else if($>s&&$>d){let h=2*Math.sqrt(1+$-s-d);this._w=(n-c)/h,this._x=.25*h,this._y=(i+_)/h,this._z=(a+o)/h}else if(s>d){let h=2*Math.sqrt(1+s-$-d);this._w=(a-o)/h,this._x=(i+_)/h,this._y=.25*h,this._z=(c+n)/h}else{let h=2*Math.sqrt(1+d-$-s);this._w=(_-i)/h,this._x=(a+o)/h,this._y=(c+n)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let $=t.dot(e)+1;return $<Number.EPSILON?($=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=$):(this._x=0,this._y=-t.z,this._z=t.y,this._w=$)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=$),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let $=this.angleTo(t);if($===0)return this;let i=Math.min(1,e/$);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let $=t._x,i=t._y,a=t._z,_=t._w,s=e._x,c=e._y,o=e._z,n=e._w;return this._x=$*n+_*s+i*o-a*c,this._y=i*n+_*c+a*s-$*o,this._z=a*n+_*o+$*c-i*s,this._w=_*n-$*s-i*c-a*o,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let $=this._x,i=this._y,a=this._z,_=this._w,s=_*t._w+$*t._x+i*t._y+a*t._z;if(s<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,s=-s):this.copy(t),s>=1)return this._w=_,this._x=$,this._y=i,this._z=a,this;let c=1-s*s;if(c<=Number.EPSILON){let h=1-e;return this._w=h*_+e*this._w,this._x=h*$+e*this._x,this._y=h*i+e*this._y,this._z=h*a+e*this._z,this.normalize(),this}let o=Math.sqrt(c),n=Math.atan2(o,s),d=Math.sin((1-e)*n)/o,r=Math.sin(e*n)/o;return this._w=_*d+this._w*r,this._x=$*d+this._x*r,this._y=i*d+this._y*r,this._z=a*d+this._z*r,this._onChangeCallback(),this}slerpQuaternions(t,e,$){return this.copy(t).slerp(e,$)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),$=Math.random(),i=Math.sqrt(1-$),a=Math.sqrt($);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},g=class U{constructor(t=0,e=0,$=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=$}set(t,e,$){return $===void 0&&($=this.z),this.x=t,this.y=e,this.z=$,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,$=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*$+a[6]*i,this.y=a[1]*e+a[4]*$+a[7]*i,this.z=a[2]*e+a[5]*$+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,$=this.y,i=this.z,a=t.elements,_=1/(a[3]*e+a[7]*$+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*$+a[8]*i+a[12])*_,this.y=(a[1]*e+a[5]*$+a[9]*i+a[13])*_,this.z=(a[2]*e+a[6]*$+a[10]*i+a[14])*_,this}applyQuaternion(t){let e=this.x,$=this.y,i=this.z,a=t.x,_=t.y,s=t.z,c=t.w,o=2*(_*i-s*$),n=2*(s*e-a*i),d=2*(a*$-_*e);return this.x=e+c*o+_*d-s*n,this.y=$+c*n+s*o-a*d,this.z=i+c*d+a*n-_*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,$=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*$+a[8]*i,this.y=a[1]*e+a[5]*$+a[9]*i,this.z=a[2]*e+a[6]*$+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(t,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,$){return this.x=t.x+(e.x-t.x)*$,this.y=t.y+(e.y-t.y)*$,this.z=t.z+(e.z-t.z)*$,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let $=t.x,i=t.y,a=t.z,_=e.x,s=e.y,c=e.z;return this.x=i*c-a*s,this.y=a*_-$*c,this.z=$*s-i*_,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let $=t.dot(this)/e;return this.copy(t).multiplyScalar($)}projectOnPlane(t){return Rs.copy(this).projectOnVector(t),this.sub(Rs)}reflect(t){return this.sub(Rs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(t)/e;return Math.acos(Zt($,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,$=this.y-t.y,i=this.z-t.z;return e*e+$*$+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,$){let i=Math.sin(e)*t;return this.x=i*Math.sin($),this.y=Math.cos(e)*t,this.z=i*Math.cos($),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,$){return this.x=t*Math.sin(e),this.y=$,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),$=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=$,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,$=Math.sqrt(1-e*e);return this.x=$*Math.cos(t),this.y=e,this.z=$*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rs=new g,Pd=new De,fe=class{constructor(t=new g(1/0,1/0,1/0),e=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,$=t.length;e<$;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,$=t.count;e<$;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,$=t.length;e<$;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let $=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub($),this.max.copy(t).add($),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let $=t.geometry;if($!==void 0){let a=$.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let _=0,s=a.count;_<s;_++)t.isMesh===!0?t.getVertexPosition(_,Qe):Qe.fromBufferAttribute(a,_),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):($.boundingBox===null&&$.computeBoundingBox(),Wa.copy($.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let i=t.children;for(let a=0,_=i.length;a<_;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,$;return t.normal.x>0?(e=t.normal.x*this.min.x,$=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,$=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,$+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,$+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,$+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,$+=t.normal.z*this.min.z),e<=-t.constant&&$>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vi),Ma.subVectors(this.max,vi),N$.subVectors(t.a,vi),Y$.subVectors(t.b,vi),v$.subVectors(t.c,vi),qU.subVectors(Y$,N$),jU.subVectors(v$,Y$),l$.subVectors(N$,v$);let e=[0,-qU.z,qU.y,0,-jU.z,jU.y,0,-l$.z,l$.y,qU.z,0,-qU.x,jU.z,0,-jU.x,l$.z,0,-l$.x,-qU.y,qU.x,0,-jU.y,jU.x,0,-l$.y,l$.x,0];return!gs(e,N$,Y$,v$,Ma)||(e=[1,0,0,0,1,0,0,0,1],!gs(e,N$,Y$,v$,Ma))?!1:(Va.crossVectors(qU,jU),e=[Va.x,Va.y,Va.z],gs(e,N$,Y$,v$,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(PU[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),PU[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),PU[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),PU[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),PU[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),PU[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),PU[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),PU[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(PU),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},PU=[new g,new g,new g,new g,new g,new g,new g,new g],Qe=new g,Wa=new fe,N$=new g,Y$=new g,v$=new g,qU=new g,jU=new g,l$=new g,vi=new g,Ma=new g,Va=new g,A$=new g;function gs(U,t,e,$,i){for(let a=0,_=U.length-3;a<=_;a+=3){A$.fromArray(U,a);let s=i.x*Math.abs(A$.x)+i.y*Math.abs(A$.y)+i.z*Math.abs(A$.z),c=t.dot(A$),o=e.dot(A$),n=$.dot(A$);if(Math.max(-Math.max(c,o,n),Math.min(c,o,n))>s)return!1}return!0}var Pl=new fe,yi=new g,us=new g,Pe=class{constructor(t=new g,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let $=this.center;e!==void 0?$.copy(e):Pl.setFromPoints(t).getCenter($);let i=0;for(let a=0,_=t.length;a<_;a++)i=Math.max(i,$.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let $=this.center.distanceToSquared(t);return e.copy(t),$>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yi.subVectors(t,this.center);let e=yi.lengthSq();if(e>this.radius*this.radius){let $=Math.sqrt(e),i=($-this.radius)*.5;this.center.addScaledVector(yi,i/$),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(us.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yi.copy(t.center).add(us)),this.expandByPoint(yi.copy(t.center).sub(us))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},TU=new g,Es=new g,wa=new g,ZU=new g,Js=new g,qa=new g,Qs=new g,x$=class{constructor(t=new g,e=new g(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,TU)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let $=e.dot(this.direction);return $<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=TU.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(TU.copy(this.origin).addScaledVector(this.direction,e),TU.distanceToSquared(t))}distanceSqToSegment(t,e,$,i){Es.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),ZU.copy(this.origin).sub(Es);let a=t.distanceTo(e)*.5,_=-this.direction.dot(wa),s=ZU.dot(this.direction),c=-ZU.dot(wa),o=ZU.lengthSq(),n=Math.abs(1-_*_),d,r,h,A;if(n>0)if(d=_*c-s,r=_*s-c,A=a*n,d>=0)if(r>=-A)if(r<=A){let b=1/n;d*=b,r*=b,h=d*(d+_*r+2*s)+r*(_*d+r+2*c)+o}else r=a,d=Math.max(0,-(_*r+s)),h=-d*d+r*(r+2*c)+o;else r=-a,d=Math.max(0,-(_*r+s)),h=-d*d+r*(r+2*c)+o;else r<=-A?(d=Math.max(0,-(-_*a+s)),r=d>0?-a:Math.min(Math.max(-a,-c),a),h=-d*d+r*(r+2*c)+o):r<=A?(d=0,r=Math.min(Math.max(-a,-c),a),h=r*(r+2*c)+o):(d=Math.max(0,-(_*a+s)),r=d>0?a:Math.min(Math.max(-a,-c),a),h=-d*d+r*(r+2*c)+o);else r=_>0?-a:a,d=Math.max(0,-(_*r+s)),h=-d*d+r*(r+2*c)+o;return $&&$.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Es).addScaledVector(wa,r),h}intersectSphere(t,e){TU.subVectors(t.center,this.origin);let $=TU.dot(this.direction),i=TU.dot(TU)-$*$,a=t.radius*t.radius;if(i>a)return null;let _=Math.sqrt(a-i),s=$-_,c=$+_;return c<0?null:s<0?this.at(c,e):this.at(s,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let $=-(this.origin.dot(t.normal)+t.constant)/e;return $>=0?$:null}intersectPlane(t,e){let $=this.distanceToPlane(t);return $===null?null:this.at($,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let $,i,a,_,s,c,o=1/this.direction.x,n=1/this.direction.y,d=1/this.direction.z,r=this.origin;return o>=0?($=(t.min.x-r.x)*o,i=(t.max.x-r.x)*o):($=(t.max.x-r.x)*o,i=(t.min.x-r.x)*o),n>=0?(a=(t.min.y-r.y)*n,_=(t.max.y-r.y)*n):(a=(t.max.y-r.y)*n,_=(t.min.y-r.y)*n),$>_||a>i||((a>$||isNaN($))&&($=a),(_<i||isNaN(i))&&(i=_),d>=0?(s=(t.min.z-r.z)*d,c=(t.max.z-r.z)*d):(s=(t.max.z-r.z)*d,c=(t.min.z-r.z)*d),$>c||s>i)||((s>$||$!==$)&&($=s),(c<i||i!==i)&&(i=c),i<0)?null:this.at($>=0?$:i,e)}intersectsBox(t){return this.intersectBox(t,TU)!==null}intersectTriangle(t,e,$,i,a){Js.subVectors(e,t),qa.subVectors($,t),Qs.crossVectors(Js,qa);let _=this.direction.dot(Qs),s;if(_>0){if(i)return null;s=1}else if(_<0)s=-1,_=-_;else return null;ZU.subVectors(this.origin,t);let c=s*this.direction.dot(qa.crossVectors(ZU,qa));if(c<0)return null;let o=s*this.direction.dot(Js.cross(ZU));if(o<0||c+o>_)return null;let n=-s*ZU.dot(Qs);return n<0?null:this.at(n/_,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},V0=class U{constructor(t,e,$,i,a,_,s,c,o,n,d,r,h,A,b,l){U.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,$,i,a,_,s,c,o,n,d,r,h,A,b,l)}set(t,e,$,i,a,_,s,c,o,n,d,r,h,A,b,l){let H=this.elements;return H[0]=t,H[4]=e,H[8]=$,H[12]=i,H[1]=a,H[5]=_,H[9]=s,H[13]=c,H[2]=o,H[6]=n,H[10]=d,H[14]=r,H[3]=h,H[7]=A,H[11]=b,H[15]=l,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new U().fromArray(this.elements)}copy(t){let e=this.elements,$=t.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],e[9]=$[9],e[10]=$[10],e[11]=$[11],e[12]=$[12],e[13]=$[13],e[14]=$[14],e[15]=$[15],this}copyPosition(t){let e=this.elements,$=t.elements;return e[12]=$[12],e[13]=$[13],e[14]=$[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,$){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(t,e,$){return this.set(t.x,e.x,$.x,0,t.y,e.y,$.y,0,t.z,e.z,$.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,$=t.elements,i=1/y$.setFromMatrixColumn(t,0).length(),a=1/y$.setFromMatrixColumn(t,1).length(),_=1/y$.setFromMatrixColumn(t,2).length();return e[0]=$[0]*i,e[1]=$[1]*i,e[2]=$[2]*i,e[3]=0,e[4]=$[4]*a,e[5]=$[5]*a,e[6]=$[6]*a,e[7]=0,e[8]=$[8]*_,e[9]=$[9]*_,e[10]=$[10]*_,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,$=t.x,i=t.y,a=t.z,_=Math.cos($),s=Math.sin($),c=Math.cos(i),o=Math.sin(i),n=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let r=_*n,h=_*d,A=s*n,b=s*d;e[0]=c*n,e[4]=-c*d,e[8]=o,e[1]=h+A*o,e[5]=r-b*o,e[9]=-s*c,e[2]=b-r*o,e[6]=A+h*o,e[10]=_*c}else if(t.order==="YXZ"){let r=c*n,h=c*d,A=o*n,b=o*d;e[0]=r+b*s,e[4]=A*s-h,e[8]=_*o,e[1]=_*d,e[5]=_*n,e[9]=-s,e[2]=h*s-A,e[6]=b+r*s,e[10]=_*c}else if(t.order==="ZXY"){let r=c*n,h=c*d,A=o*n,b=o*d;e[0]=r-b*s,e[4]=-_*d,e[8]=A+h*s,e[1]=h+A*s,e[5]=_*n,e[9]=b-r*s,e[2]=-_*o,e[6]=s,e[10]=_*c}else if(t.order==="ZYX"){let r=_*n,h=_*d,A=s*n,b=s*d;e[0]=c*n,e[4]=A*o-h,e[8]=r*o+b,e[1]=c*d,e[5]=b*o+r,e[9]=h*o-A,e[2]=-o,e[6]=s*c,e[10]=_*c}else if(t.order==="YZX"){let r=_*c,h=_*o,A=s*c,b=s*o;e[0]=c*n,e[4]=b-r*d,e[8]=A*d+h,e[1]=d,e[5]=_*n,e[9]=-s*n,e[2]=-o*n,e[6]=h*d+A,e[10]=r-b*d}else if(t.order==="XZY"){let r=_*c,h=_*o,A=s*c,b=s*o;e[0]=c*n,e[4]=-d,e[8]=o*n,e[1]=r*d+b,e[5]=_*n,e[9]=h*d-A,e[2]=A*d-h,e[6]=s*n,e[10]=b*d+r}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tl,t,Bl)}lookAt(t,e,$){let i=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),NU.crossVectors($,Ae),NU.lengthSq()===0&&(Math.abs($.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),NU.crossVectors($,Ae)),NU.normalize(),ja.crossVectors(Ae,NU),i[0]=NU.x,i[4]=ja.x,i[8]=Ae.x,i[1]=NU.y,i[5]=ja.y,i[9]=Ae.y,i[2]=NU.z,i[6]=ja.z,i[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let $=t.elements,i=e.elements,a=this.elements,_=$[0],s=$[4],c=$[8],o=$[12],n=$[1],d=$[5],r=$[9],h=$[13],A=$[2],b=$[6],l=$[10],H=$[14],T=$[3],B=$[7],P=$[11],K=$[15],O=i[0],x=i[4],D=i[8],I=i[12],p=i[1],G=i[5],m=i[9],f=i[13],F=i[2],w=i[6],k=i[10],j=i[14],J=i[3],e0=i[7],i0=i[11],A0=i[15];return a[0]=_*O+s*p+c*F+o*J,a[4]=_*x+s*G+c*w+o*e0,a[8]=_*D+s*m+c*k+o*i0,a[12]=_*I+s*f+c*j+o*A0,a[1]=n*O+d*p+r*F+h*J,a[5]=n*x+d*G+r*w+h*e0,a[9]=n*D+d*m+r*k+h*i0,a[13]=n*I+d*f+r*j+h*A0,a[2]=A*O+b*p+l*F+H*J,a[6]=A*x+b*G+l*w+H*e0,a[10]=A*D+b*m+l*k+H*i0,a[14]=A*I+b*f+l*j+H*A0,a[3]=T*O+B*p+P*F+K*J,a[7]=T*x+B*G+P*w+K*e0,a[11]=T*D+B*m+P*k+K*i0,a[15]=T*I+B*f+P*j+K*A0,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],$=t[4],i=t[8],a=t[12],_=t[1],s=t[5],c=t[9],o=t[13],n=t[2],d=t[6],r=t[10],h=t[14],A=t[3],b=t[7],l=t[11],H=t[15];return A*(+a*c*d-i*o*d-a*s*r+$*o*r+i*s*h-$*c*h)+b*(+e*c*h-e*o*r+a*_*r-i*_*h+i*o*n-a*c*n)+l*(+e*o*d-e*s*h-a*_*d+$*_*h+a*s*n-$*o*n)+H*(-i*s*n-e*c*d+e*s*r+i*_*d-$*_*r+$*c*n)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,$){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=$),this}invert(){let t=this.elements,e=t[0],$=t[1],i=t[2],a=t[3],_=t[4],s=t[5],c=t[6],o=t[7],n=t[8],d=t[9],r=t[10],h=t[11],A=t[12],b=t[13],l=t[14],H=t[15],T=d*l*o-b*r*o+b*c*h-s*l*h-d*c*H+s*r*H,B=A*r*o-n*l*o-A*c*h+_*l*h+n*c*H-_*r*H,P=n*b*o-A*d*o+A*s*h-_*b*h-n*s*H+_*d*H,K=A*d*c-n*b*c-A*s*r+_*b*r+n*s*l-_*d*l,O=e*T+$*B+i*P+a*K;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/O;return t[0]=T*x,t[1]=(b*r*a-d*l*a-b*i*h+$*l*h+d*i*H-$*r*H)*x,t[2]=(s*l*a-b*c*a+b*i*o-$*l*o-s*i*H+$*c*H)*x,t[3]=(d*c*a-s*r*a-d*i*o+$*r*o+s*i*h-$*c*h)*x,t[4]=B*x,t[5]=(n*l*a-A*r*a+A*i*h-e*l*h-n*i*H+e*r*H)*x,t[6]=(A*c*a-_*l*a-A*i*o+e*l*o+_*i*H-e*c*H)*x,t[7]=(_*r*a-n*c*a+n*i*o-e*r*o-_*i*h+e*c*h)*x,t[8]=P*x,t[9]=(A*d*a-n*b*a-A*$*h+e*b*h+n*$*H-e*d*H)*x,t[10]=(_*b*a-A*s*a+A*$*o-e*b*o-_*$*H+e*s*H)*x,t[11]=(n*s*a-_*d*a-n*$*o+e*d*o+_*$*h-e*s*h)*x,t[12]=K*x,t[13]=(n*b*i-A*d*i+A*$*r-e*b*r-n*$*l+e*d*l)*x,t[14]=(A*s*i-_*b*i-A*$*c+e*b*c+_*$*l-e*s*l)*x,t[15]=(_*d*i-n*s*i+n*$*c-e*d*c-_*$*r+e*s*r)*x,this}scale(t){let e=this.elements,$=t.x,i=t.y,a=t.z;return e[0]*=$,e[4]*=i,e[8]*=a,e[1]*=$,e[5]*=i,e[9]*=a,e[2]*=$,e[6]*=i,e[10]*=a,e[3]*=$,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],$=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,$,i))}makeTranslation(t,e,$){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,$,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),$=Math.sin(t);return this.set(1,0,0,0,0,e,-$,0,0,$,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),$=Math.sin(t);return this.set(e,0,$,0,0,1,0,0,-$,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),$=Math.sin(t);return this.set(e,-$,0,0,$,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let $=Math.cos(e),i=Math.sin(e),a=1-$,_=t.x,s=t.y,c=t.z,o=a*_,n=a*s;return this.set(o*_+$,o*s-i*c,o*c+i*s,0,o*s+i*c,n*s+$,n*c-i*_,0,o*c-i*s,n*c+i*_,a*c*c+$,0,0,0,0,1),this}makeScale(t,e,$){return this.set(t,0,0,0,0,e,0,0,0,0,$,0,0,0,0,1),this}makeShear(t,e,$,i,a,_){return this.set(1,$,a,0,t,1,_,0,e,i,1,0,0,0,0,1),this}compose(t,e,$){let i=this.elements,a=e._x,_=e._y,s=e._z,c=e._w,o=a+a,n=_+_,d=s+s,r=a*o,h=a*n,A=a*d,b=_*n,l=_*d,H=s*d,T=c*o,B=c*n,P=c*d,K=$.x,O=$.y,x=$.z;return i[0]=(1-(b+H))*K,i[1]=(h+P)*K,i[2]=(A-B)*K,i[3]=0,i[4]=(h-P)*O,i[5]=(1-(r+H))*O,i[6]=(l+T)*O,i[7]=0,i[8]=(A+B)*x,i[9]=(l-T)*x,i[10]=(1-(r+b))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,$){let i=this.elements,a=y$.set(i[0],i[1],i[2]).length(),_=y$.set(i[4],i[5],i[6]).length(),s=y$.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],We.copy(this);let o=1/a,n=1/_,d=1/s;return We.elements[0]*=o,We.elements[1]*=o,We.elements[2]*=o,We.elements[4]*=n,We.elements[5]*=n,We.elements[6]*=n,We.elements[8]*=d,We.elements[9]*=d,We.elements[10]*=d,e.setFromRotationMatrix(We),$.x=a,$.y=_,$.z=s,this}makePerspective(t,e,$,i,a,_,s=GU){let c=this.elements,o=2*a/(e-t),n=2*a/($-i),d=(e+t)/(e-t),r=($+i)/($-i),h,A;if(s===GU)h=-(_+a)/(_-a),A=-2*_*a/(_-a);else if(s===I_)h=-_/(_-a),A=-_*a/(_-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=o,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=n,c[9]=r,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,$,i,a,_,s=GU){let c=this.elements,o=1/(e-t),n=1/($-i),d=1/(_-a),r=(e+t)*o,h=($+i)*n,A,b;if(s===GU)A=(_+a)*d,b=-2*d;else if(s===I_)A=a*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-r,c[1]=0,c[5]=2*n,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=b,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,$=t.elements;for(let i=0;i<16;i++)if(e[i]!==$[i])return!1;return!0}fromArray(t,e=0){for(let $=0;$<16;$++)this.elements[$]=t[$+e];return this}toArray(t=[],e=0){let $=this.elements;return t[e]=$[0],t[e+1]=$[1],t[e+2]=$[2],t[e+3]=$[3],t[e+4]=$[4],t[e+5]=$[5],t[e+6]=$[6],t[e+7]=$[7],t[e+8]=$[8],t[e+9]=$[9],t[e+10]=$[10],t[e+11]=$[11],t[e+12]=$[12],t[e+13]=$[13],t[e+14]=$[14],t[e+15]=$[15],t}},y$=new g,We=new V0,Tl=new g(0,0,0),Bl=new g(1,1,1),NU=new g,ja=new g,Ae=new g,Td=new V0,Bd=new De,Ce=class U{constructor(t=0,e=0,$=0,i=U.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=$,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,$,i=this._order){return this._x=t,this._y=e,this._z=$,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,$=!0){let i=t.elements,a=i[0],_=i[4],s=i[8],c=i[1],o=i[5],n=i[9],d=i[2],r=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-n,h),this._z=Math.atan2(-_,a)):(this._x=Math.atan2(r,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(n,-1,1)),Math.abs(n)<.9999999?(this._y=Math.atan2(s,h),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(r,-1,1)),Math.abs(r)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-_,o)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(r,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-_,o));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-n,o),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(s,h));break;case"XZY":this._z=Math.asin(-Zt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(r,o),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-n,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,$===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,$){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,$)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ce.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pl=0,pd=new g,z$=new De,BU=new V0,Za=new g,zi=new g,Il=new g,Ol=new De,Id=new g(1,0,0),Od=new g(0,1,0),Kd=new g(0,0,1),xd={type:"added"},Kl={type:"removed"},ti={type:"childadded",child:null},Ws={type:"childremoved",child:null},ot=class U extends U${constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=qe(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=U.DEFAULT_UP.clone();let t=new g,e=new Ce,$=new De,i=new g(1,1,1);function a(){$.setFromEuler(e,!1)}function _(){e.setFromQuaternion($,void 0,!1)}e._onChange(a),$._onChange(_),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V0},normalMatrix:{value:new q0}}),this.matrix=new V0,this.matrixWorld=new V0,this.matrixAutoUpdate=U.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=U.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return z$.setFromAxisAngle(t,e),this.quaternion.multiply(z$),this}rotateOnWorldAxis(t,e){return z$.setFromAxisAngle(t,e),this.quaternion.premultiply(z$),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(BU.copy(this.matrixWorld).invert())}lookAt(t,e,$){t.isVector3?Za.copy(t):Za.set(t,e,$);let i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?BU.lookAt(zi,Za,this.up):BU.lookAt(Za,zi,this.up),this.quaternion.setFromRotationMatrix(BU),i&&(BU.extractRotation(i.matrixWorld),z$.setFromRotationMatrix(BU),this.quaternion.premultiply(z$.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),ti.child=t,this.dispatchEvent(ti),ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kl),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),BU.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),BU.multiply(t.parent.matrixWorld)),t.applyMatrix4(BU),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),ti.child=t,this.dispatchEvent(ti),ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let $=0,i=this.children.length;$<i;$++){let _=this.children[$].getObjectByProperty(t,e);if(_!==void 0)return _}}getObjectsByProperty(t,e,$=[]){this[t]===e&&$.push(this);let i=this.children;for(let a=0,_=i.length;a<_;a++)i[a].getObjectsByProperty(t,e,$);return $}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,t,Il),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Ol,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].updateMatrixWorld(t)}updateWorldMatrix(t,e){let $=this.parent;if(t===!0&&$!==null&&$.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let a=0,_=i.length;a<_;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",$={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let o=0,n=c.length;o<n;o++){let d=c[o];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,o=this.material.length;c<o;c++)s.push(a(t.materials,this.material[c]));i.material=s}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];i.animations.push(a(t.animations,c))}}if(e){let s=_(t.geometries),c=_(t.materials),o=_(t.textures),n=_(t.images),d=_(t.shapes),r=_(t.skeletons),h=_(t.animations),A=_(t.nodes);s.length>0&&($.geometries=s),c.length>0&&($.materials=c),o.length>0&&($.textures=o),n.length>0&&($.images=n),d.length>0&&($.shapes=d),r.length>0&&($.skeletons=r),h.length>0&&($.animations=h),A.length>0&&($.nodes=A)}return $.object=i,$;function _(s){let c=[];for(let o in s){let n=s[o];delete n.metadata,c.push(n)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let $=0;$<t.children.length;$++){let i=t.children[$];this.add(i.clone())}return this}};ot.DEFAULT_UP=new g(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=new g,pU=new g,Ms=new g,IU=new g,ei=new g,Ui=new g,Sd=new g,Vs=new g,ws=new g,qs=new g,js=new y0,Zs=new y0,Ns=new y0,I$=class U{constructor(t=new g,e=new g,$=new g){this.a=t,this.b=e,this.c=$}static getNormal(t,e,$,i){i.subVectors($,e),Me.subVectors(t,e),i.cross(Me);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,$,i,a){Me.subVectors(i,e),pU.subVectors($,e),Ms.subVectors(t,e);let _=Me.dot(Me),s=Me.dot(pU),c=Me.dot(Ms),o=pU.dot(pU),n=pU.dot(Ms),d=_*o-s*s;if(d===0)return a.set(0,0,0),null;let r=1/d,h=(o*c-s*n)*r,A=(_*n-s*c)*r;return a.set(1-h-A,A,h)}static containsPoint(t,e,$,i){return this.getBarycoord(t,e,$,i,IU)===null?!1:IU.x>=0&&IU.y>=0&&IU.x+IU.y<=1}static getInterpolation(t,e,$,i,a,_,s,c){return this.getBarycoord(t,e,$,i,IU)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,IU.x),c.addScaledVector(_,IU.y),c.addScaledVector(s,IU.z),c)}static getInterpolatedAttribute(t,e,$,i,a,_){return js.setScalar(0),Zs.setScalar(0),Ns.setScalar(0),js.fromBufferAttribute(t,e),Zs.fromBufferAttribute(t,$),Ns.fromBufferAttribute(t,i),_.setScalar(0),_.addScaledVector(js,a.x),_.addScaledVector(Zs,a.y),_.addScaledVector(Ns,a.z),_}static isFrontFacing(t,e,$,i){return Me.subVectors($,e),pU.subVectors(t,e),Me.cross(pU).dot(i)<0}set(t,e,$){return this.a.copy(t),this.b.copy(e),this.c.copy($),this}setFromPointsAndIndices(t,e,$,i){return this.a.copy(t[e]),this.b.copy(t[$]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,$,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,$),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Me.subVectors(this.c,this.b),pU.subVectors(this.a,this.b),Me.cross(pU).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return U.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return U.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,$,i,a){return U.getInterpolation(t,this.a,this.b,this.c,e,$,i,a)}containsPoint(t){return U.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return U.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let $=this.a,i=this.b,a=this.c,_,s;ei.subVectors(i,$),Ui.subVectors(a,$),Vs.subVectors(t,$);let c=ei.dot(Vs),o=Ui.dot(Vs);if(c<=0&&o<=0)return e.copy($);ws.subVectors(t,i);let n=ei.dot(ws),d=Ui.dot(ws);if(n>=0&&d<=n)return e.copy(i);let r=c*d-n*o;if(r<=0&&c>=0&&n<=0)return _=c/(c-n),e.copy($).addScaledVector(ei,_);qs.subVectors(t,a);let h=ei.dot(qs),A=Ui.dot(qs);if(A>=0&&h<=A)return e.copy(a);let b=h*o-c*A;if(b<=0&&o>=0&&A<=0)return s=o/(o-A),e.copy($).addScaledVector(Ui,s);let l=n*A-h*d;if(l<=0&&d-n>=0&&h-A>=0)return Sd.subVectors(a,i),s=(d-n)/(d-n+(h-A)),e.copy(i).addScaledVector(Sd,s);let H=1/(l+b+r);return _=b*H,s=r*H,e.copy($).addScaledVector(ei,_).addScaledVector(Ui,s)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},YU={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Ys(U,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?U+(t-U)*6*e:e<1/2?t:e<2/3?U+(t-U)*6*(2/3-e):U}var X0=class{constructor(t,e,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,$)}set(t,e,$){if(e===void 0&&$===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,$);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Lt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,et.toWorkingColorSpace(this,e),this}setRGB(t,e,$,i=et.workingColorSpace){return this.r=t,this.g=e,this.b=$,et.toWorkingColorSpace(this,i),this}setHSL(t,e,$,i=et.workingColorSpace){if(t=Fo(t,1),e=Zt(e,0,1),$=Zt($,0,1),e===0)this.r=this.g=this.b=$;else{let a=$<=.5?$*(1+e):$+e-$*e,_=2*$-a;this.r=Ys(_,a,t+1/3),this.g=Ys(_,a,t),this.b=Ys(_,a,t-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(t,e=Lt){function $(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,_=i[1],s=i[2];switch(_){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=i[1],_=a.length;if(_===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(_===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Lt){let $=Qr[t.toLowerCase()];return $!==void 0?this.setHex($,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=XU(t.r),this.g=XU(t.g),this.b=XU(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Lt){return et.fromWorkingColorSpace(jt.copy(this),t),Math.round(Zt(jt.r*255,0,255))*65536+Math.round(Zt(jt.g*255,0,255))*256+Math.round(Zt(jt.b*255,0,255))}getHexString(t=Lt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=et.workingColorSpace){et.fromWorkingColorSpace(jt.copy(this),e);let $=jt.r,i=jt.g,a=jt.b,_=Math.max($,i,a),s=Math.min($,i,a),c,o,n=(s+_)/2;if(s===_)c=0,o=0;else{let d=_-s;switch(o=n<=.5?d/(_+s):d/(2-_-s),_){case $:c=(i-a)/d+(i<a?6:0);break;case i:c=(a-$)/d+2;break;case a:c=($-i)/d+4;break}c/=6}return t.h=c,t.s=o,t.l=n,t}getRGB(t,e=et.workingColorSpace){return et.fromWorkingColorSpace(jt.copy(this),e),t.r=jt.r,t.g=jt.g,t.b=jt.b,t}getStyle(t=Lt){et.fromWorkingColorSpace(jt.copy(this),t);let e=jt.r,$=jt.g,i=jt.b;return t!==Lt?`color(${t} ${e.toFixed(3)} ${$.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round($*255)},${Math.round(i*255)})`}offsetHSL(t,e,$){return this.getHSL(YU),this.setHSL(YU.h+t,YU.s+e,YU.l+$)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,$){return this.r=t.r+(e.r-t.r)*$,this.g=t.g+(e.g-t.g)*$,this.b=t.b+(e.b-t.b)*$,this}lerpHSL(t,e){this.getHSL(YU),t.getHSL(Na);let $=oa(YU.h,Na.h,e),i=oa(YU.s,Na.s,e),a=oa(YU.l,Na.l,e);return this.setHSL($,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,$=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*$+a[6]*i,this.g=a[1]*e+a[4]*$+a[7]*i,this.b=a[2]*e+a[5]*$+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new X0;X0.NAMES=Qr;var xl=0,ie=class extends U${static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=qe(),this.name="",this.blending=di,this.side=iU,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=rc,this.blendEquation=p$,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X0(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=j$,this.stencilZFail=j$,this.stencilZPass=j$,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let $=t[e];if($===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set($):i&&i.isVector3&&$&&$.isVector3?i.copy($):this[e]=$}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};$.uuid=this.uuid,$.type=this.type,this.name!==""&&($.name=this.name),this.color&&this.color.isColor&&($.color=this.color.getHex()),this.roughness!==void 0&&($.roughness=this.roughness),this.metalness!==void 0&&($.metalness=this.metalness),this.sheen!==void 0&&($.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&($.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&($.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&($.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&($.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&($.specular=this.specular.getHex()),this.specularIntensity!==void 0&&($.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&($.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&($.shininess=this.shininess),this.clearcoat!==void 0&&($.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&($.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&($.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&($.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&($.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&($.dispersion=this.dispersion),this.iridescence!==void 0&&($.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&($.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&($.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&($.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&($.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&($.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&($.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&($.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&($.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&($.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&($.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&($.lightMap=this.lightMap.toJSON(t).uuid,$.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&($.aoMap=this.aoMap.toJSON(t).uuid,$.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&($.bumpMap=this.bumpMap.toJSON(t).uuid,$.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&($.normalMap=this.normalMap.toJSON(t).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&($.displacementMap=this.displacementMap.toJSON(t).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&($.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&($.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&($.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&($.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&($.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&($.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&($.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&($.combine=this.combine)),this.envMapRotation!==void 0&&($.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&($.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&($.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&($.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&($.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&($.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&($.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&($.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&($.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&($.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&($.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&($.size=this.size),this.shadowSide!==null&&($.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&($.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&($.blending=this.blending),this.side!==iU&&($.side=this.side),this.vertexColors===!0&&($.vertexColors=!0),this.opacity<1&&($.opacity=this.opacity),this.transparent===!0&&($.transparent=!0),this.blendSrc!==dc&&($.blendSrc=this.blendSrc),this.blendDst!==rc&&($.blendDst=this.blendDst),this.blendEquation!==p$&&($.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&($.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&($.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&($.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&($.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&($.blendAlpha=this.blendAlpha),this.depthFunc!==li&&($.depthFunc=this.depthFunc),this.depthTest===!1&&($.depthTest=this.depthTest),this.depthWrite===!1&&($.depthWrite=this.depthWrite),this.colorWrite===!1&&($.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&($.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&($.stencilFunc=this.stencilFunc),this.stencilRef!==0&&($.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&($.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==j$&&($.stencilFail=this.stencilFail),this.stencilZFail!==j$&&($.stencilZFail=this.stencilZFail),this.stencilZPass!==j$&&($.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&($.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&($.rotation=this.rotation),this.polygonOffset===!0&&($.polygonOffset=!0),this.polygonOffsetFactor!==0&&($.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&($.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&($.linewidth=this.linewidth),this.dashSize!==void 0&&($.dashSize=this.dashSize),this.gapSize!==void 0&&($.gapSize=this.gapSize),this.scale!==void 0&&($.scale=this.scale),this.dithering===!0&&($.dithering=!0),this.alphaTest>0&&($.alphaTest=this.alphaTest),this.alphaHash===!0&&($.alphaHash=!0),this.alphaToCoverage===!0&&($.alphaToCoverage=!0),this.premultipliedAlpha===!0&&($.premultipliedAlpha=!0),this.forceSinglePass===!0&&($.forceSinglePass=!0),this.wireframe===!0&&($.wireframe=!0),this.wireframeLinewidth>1&&($.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&($.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&($.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&($.flatShading=!0),this.visible===!1&&($.visible=!1),this.toneMapped===!1&&($.toneMapped=!1),this.fog===!1&&($.fog=!1),Object.keys(this.userData).length>0&&($.userData=this.userData);function i(a){let _=[];for(let s in a){let c=a[s];delete c.metadata,_.push(c)}return _}if(e){let a=i(t.textures),_=i(t.images);a.length>0&&($.textures=a),_.length>0&&($.images=_)}return $}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,$=null;if(e!==null){let i=e.length;$=new Array(i);for(let a=0;a!==i;++a)$[a]=e[a].clone()}return this.clippingPlanes=$,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},aU=class extends ie{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new X0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xt=new g,Ya=new u0,St=class{constructor(t,e,$=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=$,this.usage=Zc,this.updateRanges=[],this.gpuType=we,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,$){t*=this.itemSize,$*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[$+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,$=this.count;e<$;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,$=this.count;e<$;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix3(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(t){for(let e=0,$=this.count;e<$;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix4(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(t){for(let e=0,$=this.count;e<$;e++)Xt.fromBufferAttribute(this,e),Xt.applyNormalMatrix(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}transformDirection(t){for(let e=0,$=this.count;e<$;e++)Xt.fromBufferAttribute(this,e),Xt.transformDirection(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let $=this.array[t*this.itemSize+e];return this.normalized&&($=Ve($,this.array)),$}setComponent(t,e,$){return this.normalized&&($=nt($,this.array)),this.array[t*this.itemSize+e]=$,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ve(e,this.array)),e}setX(t,e){return this.normalized&&(e=nt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ve(e,this.array)),e}setY(t,e){return this.normalized&&(e=nt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ve(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ve(e,this.array)),e}setW(t,e){return this.normalized&&(e=nt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,$){return t*=this.itemSize,this.normalized&&(e=nt(e,this.array),$=nt($,this.array)),this.array[t+0]=e,this.array[t+1]=$,this}setXYZ(t,e,$,i){return t*=this.itemSize,this.normalized&&(e=nt(e,this.array),$=nt($,this.array),i=nt(i,this.array)),this.array[t+0]=e,this.array[t+1]=$,this.array[t+2]=i,this}setXYZW(t,e,$,i,a){return t*=this.itemSize,this.normalized&&(e=nt(e,this.array),$=nt($,this.array),i=nt(i,this.array),a=nt(a,this.array)),this.array[t+0]=e,this.array[t+1]=$,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var x_=class extends St{constructor(t,e,$){super(new Uint8Array(t),e,$)}};var S_=class extends St{constructor(t,e,$){super(new Uint16Array(t),e,$)}};var G_=class extends St{constructor(t,e,$){super(new Uint32Array(t),e,$)}};var J0=class extends St{constructor(t,e,$){super(new Float32Array(t),e,$)}},Sl=0,Le=new V0,vs=new ot,$i=new g,be=new fe,ta=new fe,Et=new g,at=class U extends U${constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=qe(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jr(t)?G_:S_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,$=0){this.groups.push({start:t,count:e,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let $=this.attributes.normal;if($!==void 0){let a=new q0().getNormalMatrix(t);$.applyNormalMatrix(a),$.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,$){return Le.makeTranslation(t,e,$),this.applyMatrix4(Le),this}scale(t,e,$){return Le.makeScale(t,e,$),this.applyMatrix4(Le),this}lookAt(t){return vs.lookAt(t),vs.updateMatrix(),this.applyMatrix4(vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let $=[];for(let i=0,a=t.length;i<a;i++){let _=t[i];$.push(_.x,_.y,_.z||0)}this.setAttribute("position",new J0($,3))}else{for(let $=0,i=e.count;$<i;$++){let a=t[$];e.setXYZ($,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let $=0,i=e.length;$<i;$++){let a=e[$];be.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,be.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,be.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(be.min),this.boundingBox.expandByPoint(be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(t){let $=this.boundingSphere.center;if(be.setFromBufferAttribute(t),e)for(let a=0,_=e.length;a<_;a++){let s=e[a];ta.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(be.min,ta.min),be.expandByPoint(Et),Et.addVectors(be.max,ta.max),be.expandByPoint(Et)):(be.expandByPoint(ta.min),be.expandByPoint(ta.max))}be.getCenter($);let i=0;for(let a=0,_=t.count;a<_;a++)Et.fromBufferAttribute(t,a),i=Math.max(i,$.distanceToSquared(Et));if(e)for(let a=0,_=e.length;a<_;a++){let s=e[a],c=this.morphTargetsRelative;for(let o=0,n=s.count;o<n;o++)Et.fromBufferAttribute(s,o),c&&($i.fromBufferAttribute(t,o),Et.add($i)),i=Math.max(i,$.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let $=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*$.count),4));let _=this.getAttribute("tangent"),s=[],c=[];for(let D=0;D<$.count;D++)s[D]=new g,c[D]=new g;let o=new g,n=new g,d=new g,r=new u0,h=new u0,A=new u0,b=new g,l=new g;function H(D,I,p){o.fromBufferAttribute($,D),n.fromBufferAttribute($,I),d.fromBufferAttribute($,p),r.fromBufferAttribute(a,D),h.fromBufferAttribute(a,I),A.fromBufferAttribute(a,p),n.sub(o),d.sub(o),h.sub(r),A.sub(r);let G=1/(h.x*A.y-A.x*h.y);isFinite(G)&&(b.copy(n).multiplyScalar(A.y).addScaledVector(d,-h.y).multiplyScalar(G),l.copy(d).multiplyScalar(h.x).addScaledVector(n,-A.x).multiplyScalar(G),s[D].add(b),s[I].add(b),s[p].add(b),c[D].add(l),c[I].add(l),c[p].add(l))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,I=T.length;D<I;++D){let p=T[D],G=p.start,m=p.count;for(let f=G,F=G+m;f<F;f+=3)H(t.getX(f+0),t.getX(f+1),t.getX(f+2))}let B=new g,P=new g,K=new g,O=new g;function x(D){K.fromBufferAttribute(i,D),O.copy(K);let I=s[D];B.copy(I),B.sub(K.multiplyScalar(K.dot(I))).normalize(),P.crossVectors(O,I);let G=P.dot(c[D])<0?-1:1;_.setXYZW(D,B.x,B.y,B.z,G)}for(let D=0,I=T.length;D<I;++D){let p=T[D],G=p.start,m=p.count;for(let f=G,F=G+m;f<F;f+=3)x(t.getX(f+0)),x(t.getX(f+1)),x(t.getX(f+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new St(new Float32Array(e.count*3),3),this.setAttribute("normal",$);else for(let r=0,h=$.count;r<h;r++)$.setXYZ(r,0,0,0);let i=new g,a=new g,_=new g,s=new g,c=new g,o=new g,n=new g,d=new g;if(t)for(let r=0,h=t.count;r<h;r+=3){let A=t.getX(r+0),b=t.getX(r+1),l=t.getX(r+2);i.fromBufferAttribute(e,A),a.fromBufferAttribute(e,b),_.fromBufferAttribute(e,l),n.subVectors(_,a),d.subVectors(i,a),n.cross(d),s.fromBufferAttribute($,A),c.fromBufferAttribute($,b),o.fromBufferAttribute($,l),s.add(n),c.add(n),o.add(n),$.setXYZ(A,s.x,s.y,s.z),$.setXYZ(b,c.x,c.y,c.z),$.setXYZ(l,o.x,o.y,o.z)}else for(let r=0,h=e.count;r<h;r+=3)i.fromBufferAttribute(e,r+0),a.fromBufferAttribute(e,r+1),_.fromBufferAttribute(e,r+2),n.subVectors(_,a),d.subVectors(i,a),n.cross(d),$.setXYZ(r+0,n.x,n.y,n.z),$.setXYZ(r+1,n.x,n.y,n.z),$.setXYZ(r+2,n.x,n.y,n.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,$=t.count;e<$;e++)Et.fromBufferAttribute(t,e),Et.normalize(),t.setXYZ(e,Et.x,Et.y,Et.z)}toNonIndexed(){function t(s,c){let o=s.array,n=s.itemSize,d=s.normalized,r=new o.constructor(c.length*n),h=0,A=0;for(let b=0,l=c.length;b<l;b++){s.isInterleavedBufferAttribute?h=c[b]*s.data.stride+s.offset:h=c[b]*n;for(let H=0;H<n;H++)r[A++]=o[h++]}return new St(r,n,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new U,$=this.index.array,i=this.attributes;for(let s in i){let c=i[s],o=t(c,$);e.setAttribute(s,o)}let a=this.morphAttributes;for(let s in a){let c=[],o=a[s];for(let n=0,d=o.length;n<d;n++){let r=o[n],h=t(r,$);c.push(h)}e.morphAttributes[s]=c}e.morphTargetsRelative=this.morphTargetsRelative;let _=this.groups;for(let s=0,c=_.length;s<c;s++){let o=_[s];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let $=this.attributes;for(let c in $){let o=$[c];t.data.attributes[c]=o.toJSON(t.data)}let i={},a=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],n=[];for(let d=0,r=o.length;d<r;d++){let h=o[d];n.push(h.toJSON(t.data))}n.length>0&&(i[c]=n,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let _=this.groups;_.length>0&&(t.data.groups=JSON.parse(JSON.stringify(_)));let s=this.boundingSphere;return s!==null&&(t.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let $=t.index;$!==null&&this.setIndex($.clone(e));let i=t.attributes;for(let o in i){let n=i[o];this.setAttribute(o,n.clone(e))}let a=t.morphAttributes;for(let o in a){let n=[],d=a[o];for(let r=0,h=d.length;r<h;r++)n.push(d[r].clone(e));this.morphAttributes[o]=n}this.morphTargetsRelative=t.morphTargetsRelative;let _=t.groups;for(let o=0,n=_.length;o<n;o++){let d=_[o];this.addGroup(d.start,d.count,d.materialIndex)}let s=t.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gd=new V0,b$=new x$,va=new Pe,Xd=new g,ya=new g,za=new g,t_=new g,ys=new g,e_=new g,Ld=new g,U_=new g,z0=class extends ot{constructor(t=new at,e=new aU){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(t,e){let $=this.geometry,i=$.attributes.position,a=$.morphAttributes.position,_=$.morphTargetsRelative;e.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){e_.set(0,0,0);for(let c=0,o=a.length;c<o;c++){let n=s[c],d=a[c];n!==0&&(ys.fromBufferAttribute(d,t),_?e_.addScaledVector(ys,n):e_.addScaledVector(ys.sub(e),n))}e.add(e_)}return e}raycast(t,e){let $=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&($.boundingSphere===null&&$.computeBoundingSphere(),va.copy($.boundingSphere),va.applyMatrix4(a),b$.copy(t.ray).recast(t.near),!(va.containsPoint(b$.origin)===!1&&(b$.intersectSphere(va,Xd)===null||b$.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Gd.copy(a).invert(),b$.copy(t.ray).applyMatrix4(Gd),!($.boundingBox!==null&&b$.intersectsBox($.boundingBox)===!1)&&this._computeIntersections(t,e,b$)))}_computeIntersections(t,e,$){let i,a=this.geometry,_=this.material,s=a.index,c=a.attributes.position,o=a.attributes.uv,n=a.attributes.uv1,d=a.attributes.normal,r=a.groups,h=a.drawRange;if(s!==null)if(Array.isArray(_))for(let A=0,b=r.length;A<b;A++){let l=r[A],H=_[l.materialIndex],T=Math.max(l.start,h.start),B=Math.min(s.count,Math.min(l.start+l.count,h.start+h.count));for(let P=T,K=B;P<K;P+=3){let O=s.getX(P),x=s.getX(P+1),D=s.getX(P+2);i=$_(this,H,t,$,o,n,d,O,x,D),i&&(i.faceIndex=Math.floor(P/3),i.face.materialIndex=l.materialIndex,e.push(i))}}else{let A=Math.max(0,h.start),b=Math.min(s.count,h.start+h.count);for(let l=A,H=b;l<H;l+=3){let T=s.getX(l),B=s.getX(l+1),P=s.getX(l+2);i=$_(this,_,t,$,o,n,d,T,B,P),i&&(i.faceIndex=Math.floor(l/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(_))for(let A=0,b=r.length;A<b;A++){let l=r[A],H=_[l.materialIndex],T=Math.max(l.start,h.start),B=Math.min(c.count,Math.min(l.start+l.count,h.start+h.count));for(let P=T,K=B;P<K;P+=3){let O=P,x=P+1,D=P+2;i=$_(this,H,t,$,o,n,d,O,x,D),i&&(i.faceIndex=Math.floor(P/3),i.face.materialIndex=l.materialIndex,e.push(i))}}else{let A=Math.max(0,h.start),b=Math.min(c.count,h.start+h.count);for(let l=A,H=b;l<H;l+=3){let T=l,B=l+1,P=l+2;i=$_(this,_,t,$,o,n,d,T,B,P),i&&(i.faceIndex=Math.floor(l/3),e.push(i))}}}};function Gl(U,t,e,$,i,a,_,s){let c;if(t.side===He?c=$.intersectTriangle(_,a,i,!0,s):c=$.intersectTriangle(i,a,_,t.side===iU,s),c===null)return null;U_.copy(s),U_.applyMatrix4(U.matrixWorld);let o=e.ray.origin.distanceTo(U_);return o<e.near||o>e.far?null:{distance:o,point:U_.clone(),object:U}}function $_(U,t,e,$,i,a,_,s,c,o){U.getVertexPosition(s,ya),U.getVertexPosition(c,za),U.getVertexPosition(o,t_);let n=Gl(U,t,e,$,ya,za,t_,Ld);if(n){let d=new g;I$.getBarycoord(Ld,ya,za,t_,d),i&&(n.uv=I$.getInterpolatedAttribute(i,s,c,o,d,new u0)),a&&(n.uv1=I$.getInterpolatedAttribute(a,s,c,o,d,new u0)),_&&(n.normal=I$.getInterpolatedAttribute(_,s,c,o,d,new g),n.normal.dot($.direction)>0&&n.normal.multiplyScalar(-1));let r={a:s,b:c,c:o,normal:new g,materialIndex:0};I$.getNormal(ya,za,t_,r.normal),n.face=r,n.barycoord=d}return n}var S$=class U extends at{constructor(t=1,e=1,$=1,i=1,a=1,_=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:$,widthSegments:i,heightSegments:a,depthSegments:_};let s=this;i=Math.floor(i),a=Math.floor(a),_=Math.floor(_);let c=[],o=[],n=[],d=[],r=0,h=0;A("z","y","x",-1,-1,$,e,t,_,a,0),A("z","y","x",1,-1,$,e,-t,_,a,1),A("x","z","y",1,1,t,$,e,i,_,2),A("x","z","y",1,-1,t,$,-e,i,_,3),A("x","y","z",1,-1,t,e,$,i,a,4),A("x","y","z",-1,-1,t,e,-$,i,a,5),this.setIndex(c),this.setAttribute("position",new J0(o,3)),this.setAttribute("normal",new J0(n,3)),this.setAttribute("uv",new J0(d,2));function A(b,l,H,T,B,P,K,O,x,D,I){let p=P/x,G=K/D,m=P/2,f=K/2,F=O/2,w=x+1,k=D+1,j=0,J=0,e0=new g;for(let i0=0;i0<k;i0++){let A0=i0*G-f;for(let R=0;R<w;R++){let v=R*p-m;e0[b]=v*T,e0[l]=A0*B,e0[H]=F,o.push(e0.x,e0.y,e0.z),e0[b]=0,e0[l]=0,e0[H]=O>0?1:-1,n.push(e0.x,e0.y,e0.z),d.push(R/x),d.push(1-i0/D),j+=1}}for(let i0=0;i0<D;i0++)for(let A0=0;A0<x;A0++){let R=r+A0+w*i0,v=r+A0+w*(i0+1),C=r+(A0+1)+w*(i0+1),W=r+(A0+1)+w*i0;c.push(R,v,W),c.push(v,C,W),J+=6}s.addGroup(h,J,I),h+=J,r+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ii(U){let t={};for(let e in U){t[e]={};for(let $ in U[e]){let i=U[e][$];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][$]=null):t[e][$]=i.clone():Array.isArray(i)?t[e][$]=i.slice():t[e][$]=i}}return t}function Ue(U){let t={};for(let e=0;e<U.length;e++){let $=Ii(U[e]);for(let i in $)t[i]=$[i]}return t}function Xl(U){let t=[];for(let e=0;e<U.length;e++)t.push(U[e].clone());return t}function Wr(U){let t=U.getRenderTarget();return t===null?U.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:et.workingColorSpace}var Ll={clone:Ii,merge:Ue},ml=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends ie{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ml,this.fragmentShader=fl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Xl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let _=this.uniforms[i].value;_&&_.isTexture?e.uniforms[i]={type:"t",value:_.toJSON(t).uuid}:_&&_.isColor?e.uniforms[i]={type:"c",value:_.getHex()}:_&&_.isVector2?e.uniforms[i]={type:"v2",value:_.toArray()}:_&&_.isVector3?e.uniforms[i]={type:"v3",value:_.toArray()}:_&&_.isVector4?e.uniforms[i]={type:"v4",value:_.toArray()}:_&&_.isMatrix3?e.uniforms[i]={type:"m3",value:_.toArray()}:_&&_.isMatrix4?e.uniforms[i]={type:"m4",value:_.toArray()}:e.uniforms[i]={value:_}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let $={};for(let i in this.extensions)this.extensions[i]===!0&&($[i]=!0);return Object.keys($).length>0&&(e.extensions=$),e}},X_=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new V0,this.projectionMatrix=new V0,this.projectionMatrixInverse=new V0,this.coordinateSystem=GU}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vU=new g,md=new u0,fd=new u0,Ft=class extends X_{constructor(t=50,e=1,$=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=$,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,$){vU.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vU.x,vU.y).multiplyScalar(-t/vU.z),vU.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),$.set(vU.x,vU.y).multiplyScalar(-t/vU.z)}getViewSize(t,e){return this.getViewBounds(t,md,fd),e.subVectors(fd,md)}setViewOffset(t,e,$,i,a,_){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=_,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ca*.5*this.fov)/this.zoom,$=2*e,i=this.aspect*$,a=-.5*i,_=this.view;if(this.view!==null&&this.view.enabled){let c=_.fullWidth,o=_.fullHeight;a+=_.offsetX*i/c,e-=_.offsetY*$/o,i*=_.width/c,$*=_.height/o}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-$,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ii=-90,ai=1,vc=class extends ot{constructor(t,e,$){super(),this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ft(ii,ai,t,e);i.layers=this.layers,this.add(i);let a=new Ft(ii,ai,t,e);a.layers=this.layers,this.add(a);let _=new Ft(ii,ai,t,e);_.layers=this.layers,this.add(_);let s=new Ft(ii,ai,t,e);s.layers=this.layers,this.add(s);let c=new Ft(ii,ai,t,e);c.layers=this.layers,this.add(c);let o=new Ft(ii,ai,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[$,i,a,_,s,c]=e;for(let o of e)this.remove(o);if(t===GU)$.up.set(0,1,0),$.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),_.up.set(0,0,1),_.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===I_)$.up.set(0,-1,0),$.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),_.up.set(0,0,-1),_.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,_,s,c,o,n]=this.children,d=t.getRenderTarget(),r=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let b=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,t.setRenderTarget($,0,i),t.render(e,a),t.setRenderTarget($,1,i),t.render(e,_),t.setRenderTarget($,2,i),t.render(e,s),t.setRenderTarget($,3,i),t.render(e,c),t.setRenderTarget($,4,i),t.render(e,o),$.texture.generateMipmaps=b,t.setRenderTarget($,5,i),t.render(e,n),t.setRenderTarget(d,r,h),t.xr.enabled=A,$.texture.needsPMREMUpdate=!0}},L_=class extends Vt{constructor(t,e,$,i,a,_,s,c,o,n){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,$,i,a,_,s,c,o,n),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let $={width:t,height:t,depth:1},i=[$,$,$,$,$,$];this.texture=new L_(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xt}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new S$(5,5,5),a=new wt({name:"CubemapFromEquirect",uniforms:Ii($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:He,blending:t$});a.uniforms.tEquirect.value=e;let _=new z0(i,a),s=e.minFilter;return e.minFilter===Nt&&(e.minFilter=xt),new vc(1,10,this).update(t,_),e.minFilter=s,_.geometry.dispose(),_.material.dispose(),this}clear(t,e,$,i){let a=t.getRenderTarget();for(let _=0;_<6;_++)t.setRenderTarget(this,_),t.clear(e,$,i);t.setRenderTarget(a)}},zs=new g,Cl=new g,kl=new q0,xU=class{constructor(t=new g(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,$,i){return this.normal.set(t,e,$),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,$){let i=zs.subVectors($,e).cross(Cl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let $=t.delta(zs),i=this.normal.dot($);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector($,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),$=this.distanceToPoint(t.end);return e<0&&$>0||$<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let $=e||kl.getNormalMatrix(t),i=this.coplanarPoint(zs).applyMatrix4(t),a=this.normal.applyMatrix3($).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},D$=new Pe,i_=new g,Aa=class{constructor(t=new xU,e=new xU,$=new xU,i=new xU,a=new xU,_=new xU){this.planes=[t,e,$,i,a,_]}set(t,e,$,i,a,_){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy($),s[3].copy(i),s[4].copy(a),s[5].copy(_),this}copy(t){let e=this.planes;for(let $=0;$<6;$++)e[$].copy(t.planes[$]);return this}setFromProjectionMatrix(t,e=GU){let $=this.planes,i=t.elements,a=i[0],_=i[1],s=i[2],c=i[3],o=i[4],n=i[5],d=i[6],r=i[7],h=i[8],A=i[9],b=i[10],l=i[11],H=i[12],T=i[13],B=i[14],P=i[15];if($[0].setComponents(c-a,r-o,l-h,P-H).normalize(),$[1].setComponents(c+a,r+o,l+h,P+H).normalize(),$[2].setComponents(c+_,r+n,l+A,P+T).normalize(),$[3].setComponents(c-_,r-n,l-A,P-T).normalize(),$[4].setComponents(c-s,r-d,l-b,P-B).normalize(),e===GU)$[5].setComponents(c+s,r+d,l+b,P+B).normalize();else if(e===I_)$[5].setComponents(s,d,b,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),D$.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),D$.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(D$)}intersectsSprite(t){return D$.center.set(0,0,0),D$.radius=.7071067811865476,D$.applyMatrix4(t.matrixWorld),this.intersectsSphere(D$)}intersectsSphere(t){let e=this.planes,$=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint($)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let $=0;$<6;$++){let i=e[$];if(i_.x=i.normal.x>0?t.max.x:t.min.x,i_.y=i.normal.y>0?t.max.y:t.min.y,i_.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(i_)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let $=0;$<6;$++)if(e[$].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mr(){let U=null,t=!1,e=null,$=null;function i(a,_){e(a,_),$=U.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&($=U.requestAnimationFrame(i),t=!0)},stop:function(){U.cancelAnimationFrame($),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){U=a}}}function Fl(U){let t=new WeakMap;function e(s,c){let o=s.array,n=s.usage,d=o.byteLength,r=U.createBuffer();U.bindBuffer(c,r),U.bufferData(c,o,n),s.onUploadCallback();let h;if(o instanceof Float32Array)h=U.FLOAT;else if(o instanceof Uint16Array)s.isFloat16BufferAttribute?h=U.HALF_FLOAT:h=U.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=U.SHORT;else if(o instanceof Uint32Array)h=U.UNSIGNED_INT;else if(o instanceof Int32Array)h=U.INT;else if(o instanceof Int8Array)h=U.BYTE;else if(o instanceof Uint8Array)h=U.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)h=U.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:r,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:d}}function $(s,c,o){let n=c.array,d=c.updateRanges;if(U.bindBuffer(o,s),d.length===0)U.bufferSubData(o,0,n);else{d.sort((h,A)=>h.start-A.start);let r=0;for(let h=1;h<d.length;h++){let A=d[r],b=d[h];b.start<=A.start+A.count+1?A.count=Math.max(A.count,b.start+b.count-A.start):(++r,d[r]=b)}d.length=r+1;for(let h=0,A=d.length;h<A;h++){let b=d[h];U.bufferSubData(o,b.start*n.BYTES_PER_ELEMENT,n,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),t.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=t.get(s);c&&(U.deleteBuffer(c.buffer),t.delete(s))}function _(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let n=t.get(s);(!n||n.version<s.version)&&t.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let o=t.get(s);if(o===void 0)t.set(s,e(s,c));else if(o.version<s.version){if(o.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(o.buffer,s,c),o.version=s.version}}return{get:i,remove:a,update:_}}var Ze=class U extends at{constructor(t=1,e=1,$=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:$,heightSegments:i};let a=t/2,_=e/2,s=Math.floor($),c=Math.floor(i),o=s+1,n=c+1,d=t/s,r=e/c,h=[],A=[],b=[],l=[];for(let H=0;H<n;H++){let T=H*r-_;for(let B=0;B<o;B++){let P=B*d-a;A.push(P,-T,0),b.push(0,0,1),l.push(B/s),l.push(1-H/c)}}for(let H=0;H<c;H++)for(let T=0;T<s;T++){let B=T+o*H,P=T+o*(H+1),K=T+1+o*(H+1),O=T+1+o*H;h.push(B,P,O),h.push(P,K,O)}this.setIndex(h),this.setAttribute("position",new J0(A,3)),this.setAttribute("normal",new J0(b,3)),this.setAttribute("uv",new J0(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.widthSegments,t.heightSegments)}},Rl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gl=`#ifdef USE_ALPHAHASH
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
#endif`,ul=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,El=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ql=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wl=`#ifdef USE_AOMAP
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
#endif`,Ml=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vl=`#ifdef USE_BATCHING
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
#endif`,wl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ql=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nl=`#ifdef USE_IRIDESCENCE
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
#endif`,Yl=`#ifdef USE_BUMPMAP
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
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,UA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$A=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,aA=`#define PI 3.141592653589793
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
} // validated`,_A=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sA=`vec3 transformedNormal = objectNormal;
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
#endif`,cA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rA="gl_FragColor = linearToOutputTexel( gl_FragColor );",HA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hA=`#ifdef USE_ENVMAP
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
#endif`,lA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,AA=`#ifdef USE_ENVMAP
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
#endif`,bA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DA=`#ifdef USE_ENVMAP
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
#endif`,PA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IA=`#ifdef USE_GRADIENTMAP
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
}`,OA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SA=`uniform bool receiveShadow;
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
#endif`,GA=`#ifdef USE_ENVMAP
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
#endif`,XA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CA=`PhysicalMaterial material;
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
#endif`,kA=`struct PhysicalMaterial {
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
}`,FA=`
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
#endif`,RA=`#if defined( RE_IndirectDiffuse )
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wA=`#if defined( USE_POINTS_UV )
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
#endif`,qA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,YA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vA=`#ifdef USE_MORPHTARGETS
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
#endif`,yA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ib=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_b=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tb=`float getShadowMask() {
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
}`,Bb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`#include <common>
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
}`,Wb=`#if DEPTH_PACKING == 3200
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
}`,Mb=`#define DISTANCE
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
}`,Vb=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`uniform float scale;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Nb=`#include <common>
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
}`,Yb=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,yb=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,tD=`#define MATCAP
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
}`,eD=`#define NORMAL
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
}`,UD=`#define NORMAL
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
}`,$D=`#define PHONG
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
}`,iD=`#define PHONG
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
}`,aD=`#define STANDARD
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
}`,_D=`#define STANDARD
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
}`,sD=`#define TOON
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
}`,cD=`#define TOON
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
}`,oD=`uniform float size;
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
}`,nD=`uniform vec3 diffuse;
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
}`,dD=`#include <common>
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
}`,rD=`uniform vec3 color;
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
}`,HD=`uniform float rotation;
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
}`,hD=`uniform vec3 diffuse;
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
}`,Z0={alphahash_fragment:Rl,alphahash_pars_fragment:gl,alphamap_fragment:ul,alphamap_pars_fragment:El,alphatest_fragment:Jl,alphatest_pars_fragment:Ql,aomap_fragment:Wl,aomap_pars_fragment:Ml,batching_pars_vertex:Vl,batching_vertex:wl,begin_vertex:ql,beginnormal_vertex:jl,bsdfs:Zl,iridescence_fragment:Nl,bumpmap_pars_fragment:Yl,clipping_planes_fragment:vl,clipping_planes_pars_fragment:yl,clipping_planes_pars_vertex:zl,clipping_planes_vertex:tA,color_fragment:eA,color_pars_fragment:UA,color_pars_vertex:$A,color_vertex:iA,common:aA,cube_uv_reflection_fragment:_A,defaultnormal_vertex:sA,displacementmap_pars_vertex:cA,displacementmap_vertex:oA,emissivemap_fragment:nA,emissivemap_pars_fragment:dA,colorspace_fragment:rA,colorspace_pars_fragment:HA,envmap_fragment:hA,envmap_common_pars_fragment:lA,envmap_pars_fragment:AA,envmap_pars_vertex:bA,envmap_physical_pars_fragment:GA,envmap_vertex:DA,fog_vertex:PA,fog_pars_vertex:TA,fog_fragment:BA,fog_pars_fragment:pA,gradientmap_pars_fragment:IA,lightmap_pars_fragment:OA,lights_lambert_fragment:KA,lights_lambert_pars_fragment:xA,lights_pars_begin:SA,lights_toon_fragment:XA,lights_toon_pars_fragment:LA,lights_phong_fragment:mA,lights_phong_pars_fragment:fA,lights_physical_fragment:CA,lights_physical_pars_fragment:kA,lights_fragment_begin:FA,lights_fragment_maps:RA,lights_fragment_end:gA,logdepthbuf_fragment:uA,logdepthbuf_pars_fragment:EA,logdepthbuf_pars_vertex:JA,logdepthbuf_vertex:QA,map_fragment:WA,map_pars_fragment:MA,map_particle_fragment:VA,map_particle_pars_fragment:wA,metalnessmap_fragment:qA,metalnessmap_pars_fragment:jA,morphinstance_vertex:ZA,morphcolor_vertex:NA,morphnormal_vertex:YA,morphtarget_pars_vertex:vA,morphtarget_vertex:yA,normal_fragment_begin:zA,normal_fragment_maps:tb,normal_pars_fragment:eb,normal_pars_vertex:Ub,normal_vertex:$b,normalmap_pars_fragment:ib,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:_b,clearcoat_pars_fragment:sb,iridescence_pars_fragment:cb,opaque_fragment:ob,packing:nb,premultiplied_alpha_fragment:db,project_vertex:rb,dithering_fragment:Hb,dithering_pars_fragment:hb,roughnessmap_fragment:lb,roughnessmap_pars_fragment:Ab,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:Db,shadowmap_vertex:Pb,shadowmask_pars_fragment:Tb,skinbase_vertex:Bb,skinning_pars_vertex:pb,skinning_vertex:Ib,skinnormal_vertex:Ob,specularmap_fragment:Kb,specularmap_pars_fragment:xb,tonemapping_fragment:Sb,tonemapping_pars_fragment:Gb,transmission_fragment:Xb,transmission_pars_fragment:Lb,uv_pars_fragment:mb,uv_pars_vertex:fb,uv_vertex:Cb,worldpos_vertex:kb,background_vert:Fb,background_frag:Rb,backgroundCube_vert:gb,backgroundCube_frag:ub,cube_vert:Eb,cube_frag:Jb,depth_vert:Qb,depth_frag:Wb,distanceRGBA_vert:Mb,distanceRGBA_frag:Vb,equirect_vert:wb,equirect_frag:qb,linedashed_vert:jb,linedashed_frag:Zb,meshbasic_vert:Nb,meshbasic_frag:Yb,meshlambert_vert:vb,meshlambert_frag:yb,meshmatcap_vert:zb,meshmatcap_frag:tD,meshnormal_vert:eD,meshnormal_frag:UD,meshphong_vert:$D,meshphong_frag:iD,meshphysical_vert:aD,meshphysical_frag:_D,meshtoon_vert:sD,meshtoon_frag:cD,points_vert:oD,points_frag:nD,shadow_vert:dD,shadow_frag:rD,sprite_vert:HD,sprite_frag:hD},I0={common:{diffuse:{value:new X0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q0},alphaMap:{value:null},alphaMapTransform:{value:new q0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q0}},envmap:{envMap:{value:null},envMapRotation:{value:new q0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q0},normalScale:{value:new u0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q0},alphaTest:{value:0},uvTransform:{value:new q0}},sprite:{diffuse:{value:new X0(16777215)},opacity:{value:1},center:{value:new u0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q0},alphaMap:{value:null},alphaMapTransform:{value:new q0},alphaTest:{value:0}}},$U={basic:{uniforms:Ue([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.fog]),vertexShader:Z0.meshbasic_vert,fragmentShader:Z0.meshbasic_frag},lambert:{uniforms:Ue([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new X0(0)}}]),vertexShader:Z0.meshlambert_vert,fragmentShader:Z0.meshlambert_frag},phong:{uniforms:Ue([I0.common,I0.specularmap,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,I0.lights,{emissive:{value:new X0(0)},specular:{value:new X0(1118481)},shininess:{value:30}}]),vertexShader:Z0.meshphong_vert,fragmentShader:Z0.meshphong_frag},standard:{uniforms:Ue([I0.common,I0.envmap,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.roughnessmap,I0.metalnessmap,I0.fog,I0.lights,{emissive:{value:new X0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag},toon:{uniforms:Ue([I0.common,I0.aomap,I0.lightmap,I0.emissivemap,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.gradientmap,I0.fog,I0.lights,{emissive:{value:new X0(0)}}]),vertexShader:Z0.meshtoon_vert,fragmentShader:Z0.meshtoon_frag},matcap:{uniforms:Ue([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,I0.fog,{matcap:{value:null}}]),vertexShader:Z0.meshmatcap_vert,fragmentShader:Z0.meshmatcap_frag},points:{uniforms:Ue([I0.points,I0.fog]),vertexShader:Z0.points_vert,fragmentShader:Z0.points_frag},dashed:{uniforms:Ue([I0.common,I0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z0.linedashed_vert,fragmentShader:Z0.linedashed_frag},depth:{uniforms:Ue([I0.common,I0.displacementmap]),vertexShader:Z0.depth_vert,fragmentShader:Z0.depth_frag},normal:{uniforms:Ue([I0.common,I0.bumpmap,I0.normalmap,I0.displacementmap,{opacity:{value:1}}]),vertexShader:Z0.meshnormal_vert,fragmentShader:Z0.meshnormal_frag},sprite:{uniforms:Ue([I0.sprite,I0.fog]),vertexShader:Z0.sprite_vert,fragmentShader:Z0.sprite_frag},background:{uniforms:{uvTransform:{value:new q0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z0.background_vert,fragmentShader:Z0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q0}},vertexShader:Z0.backgroundCube_vert,fragmentShader:Z0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z0.cube_vert,fragmentShader:Z0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z0.equirect_vert,fragmentShader:Z0.equirect_frag},distanceRGBA:{uniforms:Ue([I0.common,I0.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z0.distanceRGBA_vert,fragmentShader:Z0.distanceRGBA_frag},shadow:{uniforms:Ue([I0.lights,I0.fog,{color:{value:new X0(0)},opacity:{value:1}}]),vertexShader:Z0.shadow_vert,fragmentShader:Z0.shadow_frag}};$U.physical={uniforms:Ue([$U.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q0},clearcoatNormalScale:{value:new u0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q0},sheen:{value:0},sheenColor:{value:new X0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q0},transmissionSamplerSize:{value:new u0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q0},attenuationDistance:{value:0},attenuationColor:{value:new X0(0)},specularColor:{value:new X0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q0},anisotropyVector:{value:new u0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q0}}]),vertexShader:Z0.meshphysical_vert,fragmentShader:Z0.meshphysical_frag};var a_={r:0,b:0,g:0},P$=new Ce,lD=new V0;function AD(U,t,e,$,i,a,_){let s=new X0(0),c=a===!0?0:1,o,n,d=null,r=0,h=null;function A(T){let B=T.isScene===!0?T.background:null;return B&&B.isTexture&&(B=(T.backgroundBlurriness>0?e:t).get(B)),B}function b(T){let B=!1,P=A(T);P===null?H(s,c):P&&P.isColor&&(H(P,1),B=!0);let K=U.xr.getEnvironmentBlendMode();K==="additive"?$.buffers.color.setClear(0,0,0,1,_):K==="alpha-blend"&&$.buffers.color.setClear(0,0,0,0,_),(U.autoClear||B)&&($.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),U.clear(U.autoClearColor,U.autoClearDepth,U.autoClearStencil))}function l(T,B){let P=A(B);P&&(P.isCubeTexture||P.mapping===ts)?(n===void 0&&(n=new z0(new S$(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Ii($U.backgroundCube.uniforms),vertexShader:$U.backgroundCube.vertexShader,fragmentShader:$U.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),n.geometry.deleteAttribute("normal"),n.geometry.deleteAttribute("uv"),n.onBeforeRender=function(K,O,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(n.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(n)),P$.copy(B.backgroundRotation),P$.x*=-1,P$.y*=-1,P$.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(P$.y*=-1,P$.z*=-1),n.material.uniforms.envMap.value=P,n.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,n.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,n.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,n.material.uniforms.backgroundRotation.value.setFromMatrix4(lD.makeRotationFromEuler(P$)),n.material.toneMapped=et.getTransfer(P.colorSpace)!==rt,(d!==P||r!==P.version||h!==U.toneMapping)&&(n.material.needsUpdate=!0,d=P,r=P.version,h=U.toneMapping),n.layers.enableAll(),T.unshift(n,n.geometry,n.material,0,0,null)):P&&P.isTexture&&(o===void 0&&(o=new z0(new Ze(2,2),new wt({name:"BackgroundMaterial",uniforms:Ii($U.background.uniforms),vertexShader:$U.background.vertexShader,fragmentShader:$U.background.fragmentShader,side:iU,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=P,o.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,o.material.toneMapped=et.getTransfer(P.colorSpace)!==rt,P.matrixAutoUpdate===!0&&P.updateMatrix(),o.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||r!==P.version||h!==U.toneMapping)&&(o.material.needsUpdate=!0,d=P,r=P.version,h=U.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function H(T,B){T.getRGB(a_,Wr(U)),$.buffers.color.setClear(a_.r,a_.g,a_.b,B,_)}return{getClearColor:function(){return s},setClearColor:function(T,B=1){s.set(T),c=B,H(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,H(s,c)},render:b,addToRenderList:l}}function bD(U,t){let e=U.getParameter(U.MAX_VERTEX_ATTRIBS),$={},i=r(null),a=i,_=!1;function s(p,G,m,f,F){let w=!1,k=d(f,m,G);a!==k&&(a=k,o(a.object)),w=h(p,f,m,F),w&&A(p,f,m,F),F!==null&&t.update(F,U.ELEMENT_ARRAY_BUFFER),(w||_)&&(_=!1,P(p,G,m,f),F!==null&&U.bindBuffer(U.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return U.createVertexArray()}function o(p){return U.bindVertexArray(p)}function n(p){return U.deleteVertexArray(p)}function d(p,G,m){let f=m.wireframe===!0,F=$[p.id];F===void 0&&(F={},$[p.id]=F);let w=F[G.id];w===void 0&&(w={},F[G.id]=w);let k=w[f];return k===void 0&&(k=r(c()),w[f]=k),k}function r(p){let G=[],m=[],f=[];for(let F=0;F<e;F++)G[F]=0,m[F]=0,f[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:m,attributeDivisors:f,object:p,attributes:{},index:null}}function h(p,G,m,f){let F=a.attributes,w=G.attributes,k=0,j=m.getAttributes();for(let J in j)if(j[J].location>=0){let i0=F[J],A0=w[J];if(A0===void 0&&(J==="instanceMatrix"&&p.instanceMatrix&&(A0=p.instanceMatrix),J==="instanceColor"&&p.instanceColor&&(A0=p.instanceColor)),i0===void 0||i0.attribute!==A0||A0&&i0.data!==A0.data)return!0;k++}return a.attributesNum!==k||a.index!==f}function A(p,G,m,f){let F={},w=G.attributes,k=0,j=m.getAttributes();for(let J in j)if(j[J].location>=0){let i0=w[J];i0===void 0&&(J==="instanceMatrix"&&p.instanceMatrix&&(i0=p.instanceMatrix),J==="instanceColor"&&p.instanceColor&&(i0=p.instanceColor));let A0={};A0.attribute=i0,i0&&i0.data&&(A0.data=i0.data),F[J]=A0,k++}a.attributes=F,a.attributesNum=k,a.index=f}function b(){let p=a.newAttributes;for(let G=0,m=p.length;G<m;G++)p[G]=0}function l(p){H(p,0)}function H(p,G){let m=a.newAttributes,f=a.enabledAttributes,F=a.attributeDivisors;m[p]=1,f[p]===0&&(U.enableVertexAttribArray(p),f[p]=1),F[p]!==G&&(U.vertexAttribDivisor(p,G),F[p]=G)}function T(){let p=a.newAttributes,G=a.enabledAttributes;for(let m=0,f=G.length;m<f;m++)G[m]!==p[m]&&(U.disableVertexAttribArray(m),G[m]=0)}function B(p,G,m,f,F,w,k){k===!0?U.vertexAttribIPointer(p,G,m,F,w):U.vertexAttribPointer(p,G,m,f,F,w)}function P(p,G,m,f){b();let F=f.attributes,w=m.getAttributes(),k=G.defaultAttributeValues;for(let j in w){let J=w[j];if(J.location>=0){let e0=F[j];if(e0===void 0&&(j==="instanceMatrix"&&p.instanceMatrix&&(e0=p.instanceMatrix),j==="instanceColor"&&p.instanceColor&&(e0=p.instanceColor)),e0!==void 0){let i0=e0.normalized,A0=e0.itemSize,R=t.get(e0);if(R===void 0)continue;let v=R.buffer,C=R.type,W=R.bytesPerElement,y=C===U.INT||C===U.UNSIGNED_INT||e0.gpuType===Go;if(e0.isInterleavedBufferAttribute){let z=e0.data,n0=z.stride,_0=e0.offset;if(z.isInstancedInterleavedBuffer){for(let H0=0;H0<J.locationSize;H0++)H(J.location+H0,z.meshPerAttribute);p.isInstancedMesh!==!0&&f._maxInstanceCount===void 0&&(f._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let H0=0;H0<J.locationSize;H0++)l(J.location+H0);U.bindBuffer(U.ARRAY_BUFFER,v);for(let H0=0;H0<J.locationSize;H0++)B(J.location+H0,A0/J.locationSize,C,i0,n0*W,(_0+A0/J.locationSize*H0)*W,y)}else{if(e0.isInstancedBufferAttribute){for(let z=0;z<J.locationSize;z++)H(J.location+z,e0.meshPerAttribute);p.isInstancedMesh!==!0&&f._maxInstanceCount===void 0&&(f._maxInstanceCount=e0.meshPerAttribute*e0.count)}else for(let z=0;z<J.locationSize;z++)l(J.location+z);U.bindBuffer(U.ARRAY_BUFFER,v);for(let z=0;z<J.locationSize;z++)B(J.location+z,A0/J.locationSize,C,i0,A0*W,A0/J.locationSize*z*W,y)}}else if(k!==void 0){let i0=k[j];if(i0!==void 0)switch(i0.length){case 2:U.vertexAttrib2fv(J.location,i0);break;case 3:U.vertexAttrib3fv(J.location,i0);break;case 4:U.vertexAttrib4fv(J.location,i0);break;default:U.vertexAttrib1fv(J.location,i0)}}}}T()}function K(){D();for(let p in $){let G=$[p];for(let m in G){let f=G[m];for(let F in f)n(f[F].object),delete f[F];delete G[m]}delete $[p]}}function O(p){if($[p.id]===void 0)return;let G=$[p.id];for(let m in G){let f=G[m];for(let F in f)n(f[F].object),delete f[F];delete G[m]}delete $[p.id]}function x(p){for(let G in $){let m=$[G];if(m[p.id]===void 0)continue;let f=m[p.id];for(let F in f)n(f[F].object),delete f[F];delete m[p.id]}}function D(){I(),_=!0,a!==i&&(a=i,o(a.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:D,resetDefaultState:I,dispose:K,releaseStatesOfGeometry:O,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:l,disableUnusedAttributes:T}}function DD(U,t,e){let $;function i(o){$=o}function a(o,n){U.drawArrays($,o,n),e.update(n,$,1)}function _(o,n,d){d!==0&&(U.drawArraysInstanced($,o,n,d),e.update(n,$,d))}function s(o,n,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,o,0,n,0,d);let h=0;for(let A=0;A<d;A++)h+=n[A];e.update(h,$,1)}function c(o,n,d,r){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let A=0;A<o.length;A++)_(o[A],n[A],r[A]);else{h.multiDrawArraysInstancedWEBGL($,o,0,n,0,r,0,d);let A=0;for(let b=0;b<d;b++)A+=n[b]*r[b];e.update(A,$,1)}}this.setMode=i,this.render=a,this.renderInstances=_,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function PD(U,t,e,$){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=U.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function _(x){return!(x!==re&&$.convert(x)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(x){let D=x===f$&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==me&&$.convert(x)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==we&&!D)}function c(x){if(x==="highp"){if(U.getShaderPrecisionFormat(U.VERTEX_SHADER,U.HIGH_FLOAT).precision>0&&U.getShaderPrecisionFormat(U.FRAGMENT_SHADER,U.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&U.getShaderPrecisionFormat(U.VERTEX_SHADER,U.MEDIUM_FLOAT).precision>0&&U.getShaderPrecisionFormat(U.FRAGMENT_SHADER,U.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",n=c(o);n!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",n,"instead."),o=n);let d=e.logarithmicDepthBuffer===!0,r=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=U.getParameter(U.MAX_TEXTURE_IMAGE_UNITS),A=U.getParameter(U.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=U.getParameter(U.MAX_TEXTURE_SIZE),l=U.getParameter(U.MAX_CUBE_MAP_TEXTURE_SIZE),H=U.getParameter(U.MAX_VERTEX_ATTRIBS),T=U.getParameter(U.MAX_VERTEX_UNIFORM_VECTORS),B=U.getParameter(U.MAX_VARYING_VECTORS),P=U.getParameter(U.MAX_FRAGMENT_UNIFORM_VECTORS),K=A>0,O=U.getParameter(U.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:_,textureTypeReadable:s,precision:o,logarithmicDepthBuffer:d,reverseDepthBuffer:r,maxTextures:h,maxVertexTextures:A,maxTextureSize:b,maxCubemapSize:l,maxAttributes:H,maxVertexUniforms:T,maxVaryings:B,maxFragmentUniforms:P,vertexTextures:K,maxSamples:O}}function TD(U){let t=this,e=null,$=0,i=!1,a=!1,_=new xU,s=new q0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,r){let h=d.length!==0||r||$!==0||i;return i=r,$=d.length,h},this.beginShadows=function(){a=!0,n(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,r){e=n(d,r,0)},this.setState=function(d,r,h){let A=d.clippingPlanes,b=d.clipIntersection,l=d.clipShadows,H=U.get(d);if(!i||A===null||A.length===0||a&&!l)a?n(null):o();else{let T=a?0:$,B=T*4,P=H.clippingState||null;c.value=P,P=n(A,r,B,h);for(let K=0;K!==B;++K)P[K]=e[K];H.clippingState=P,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=$>0),t.numPlanes=$,t.numIntersection=0}function n(d,r,h,A){let b=d!==null?d.length:0,l=null;if(b!==0){if(l=c.value,A!==!0||l===null){let H=h+b*4,T=r.matrixWorldInverse;s.getNormalMatrix(T),(l===null||l.length<H)&&(l=new Float32Array(H));for(let B=0,P=h;B!==b;++B,P+=4)_.copy(d[B]).applyMatrix4(T,s),_.normal.toArray(l,P),l[P+3]=_.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,l}}function BD(U){let t=new WeakMap;function e(_,s){return s===Tc?_.mapping=Ai:s===Bc&&(_.mapping=bi),_}function $(_){if(_&&_.isTexture){let s=_.mapping;if(s===Tc||s===Bc)if(t.has(_)){let c=t.get(_).texture;return e(c,_.mapping)}else{let c=_.image;if(c&&c.height>0){let o=new yc(c.height);return o.fromEquirectangularTexture(U,_),t.set(_,o),_.addEventListener("dispose",i),e(o.texture,_.mapping)}else return null}}return _}function i(_){let s=_.target;s.removeEventListener("dispose",i);let c=t.get(s);c!==void 0&&(t.delete(s),c.dispose())}function a(){t=new WeakMap}return{get:$,dispose:a}}var $$=class extends X_{constructor(t=-1,e=1,$=1,i=-1,a=.1,_=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=$,this.bottom=i,this.near=a,this.far=_,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,$,i,a,_){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=_,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=$-t,_=$+t,s=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,n=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,_=a+o*this.view.width,s-=n*this.view.offsetY,c=s-n*this.view.height}this.projectionMatrix.makeOrthographic(a,_,s,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oi=4,Cd=[.125,.215,.35,.446,.526,.582],O$=20,tc=new $$,kd=new X0,ec=null,Uc=0,$c=0,ic=!1,B$=(1+Math.sqrt(5))/2,_i=1/B$,Fd=[new g(-B$,_i,0),new g(B$,_i,0),new g(-_i,0,B$),new g(_i,0,B$),new g(0,B$,-_i),new g(0,B$,_i),new g(-1,1,-1),new g(1,1,-1),new g(-1,1,1),new g(1,1,1)],m_=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,$=.1,i=100){ec=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,$,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,Uc,$c),this._renderer.xr.enabled=ic,t.scissorTest=!1,__(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=e||this._allocateTargets();return this._textureToCubeUV(t,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,$={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:f$,format:re,colorSpace:vt,depthBuffer:!1},i=Rd(t,e,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(t,e,$);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pD(a)),this._blurMaterial=ID(a,t,e)}return i}_compileMaterial(t){let e=new z0(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,$,i){let s=new Ft(90,1,e,$),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],n=this._renderer,d=n.autoClear,r=n.toneMapping;n.getClearColor(kd),n.toneMapping=e$,n.autoClear=!1;let h=new aU({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),A=new z0(new S$,h),b=!1,l=t.background;l?l.isColor&&(h.color.copy(l),t.background=null,b=!0):(h.color.copy(kd),b=!0);for(let H=0;H<6;H++){let T=H%3;T===0?(s.up.set(0,c[H],0),s.lookAt(o[H],0,0)):T===1?(s.up.set(0,0,c[H]),s.lookAt(0,o[H],0)):(s.up.set(0,c[H],0),s.lookAt(0,0,o[H]));let B=this._cubeSize;__(i,T*B,H>2?B:0,B,B),n.setRenderTarget(i),b&&n.render(A,s),n.render(t,s)}A.geometry.dispose(),A.material.dispose(),n.toneMapping=r,n.autoClear=d,t.background=l}_textureToCubeUV(t,e){let $=this._renderer,i=t.mapping===Ai||t.mapping===bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let a=i?this._cubemapMaterial:this._equirectMaterial,_=new z0(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;let c=this._cubeSize;__(e,0,0,3*c,2*c),$.setRenderTarget(e),$.render(_,tc)}_applyPMREM(t){let e=this._renderer,$=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let _=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Fd[(i-a-1)%Fd.length];this._blur(t,a-1,a,_,s)}e.autoClear=$}_blur(t,e,$,i,a){let _=this._pingPongRenderTarget;this._halfBlur(t,_,e,$,i,"latitudinal",a),this._halfBlur(_,t,$,$,i,"longitudinal",a)}_halfBlur(t,e,$,i,a,_,s){let c=this._renderer,o=this._blurMaterial;_!=="latitudinal"&&_!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let n=3,d=new z0(this._lodPlanes[i],o),r=o.uniforms,h=this._sizeLods[$]-1,A=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*O$-1),b=a/A,l=isFinite(a)?1+Math.floor(n*b):O$;l>O$&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${l} samples when the maximum is set to ${O$}`);let H=[],T=0;for(let x=0;x<O$;++x){let D=x/b,I=Math.exp(-D*D/2);H.push(I),x===0?T+=I:x<l&&(T+=2*I)}for(let x=0;x<H.length;x++)H[x]=H[x]/T;r.envMap.value=t.texture,r.samples.value=l,r.weights.value=H,r.latitudinal.value=_==="latitudinal",s&&(r.poleAxis.value=s);let{_lodMax:B}=this;r.dTheta.value=A,r.mipInt.value=B-$;let P=this._sizeLods[i],K=3*P*(i>B-oi?i-B+oi:0),O=4*(this._cubeSize-P);__(e,K,O,3*P,2*P),c.setRenderTarget(e),c.render(d,tc)}};function pD(U){let t=[],e=[],$=[],i=U,a=U-oi+1+Cd.length;for(let _=0;_<a;_++){let s=Math.pow(2,i);e.push(s);let c=1/s;_>U-oi?c=Cd[_-U+oi-1]:_===0&&(c=0),$.push(c);let o=1/(s-2),n=-o,d=1+o,r=[n,n,d,n,d,d,n,n,d,d,n,d],h=6,A=6,b=3,l=2,H=1,T=new Float32Array(b*A*h),B=new Float32Array(l*A*h),P=new Float32Array(H*A*h);for(let O=0;O<h;O++){let x=O%3*2/3-1,D=O>2?0:-1,I=[x,D,0,x+2/3,D,0,x+2/3,D+1,0,x,D,0,x+2/3,D+1,0,x,D+1,0];T.set(I,b*A*O),B.set(r,l*A*O);let p=[O,O,O,O,O,O];P.set(p,H*A*O)}let K=new at;K.setAttribute("position",new St(T,b)),K.setAttribute("uv",new St(B,l)),K.setAttribute("faceIndex",new St(P,H)),t.push(K),i>oi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:$}}function Rd(U,t,e){let $=new je(U,t,e);return $.texture.mapping=ts,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function __(U,t,e,$,i){U.viewport.set(t,e,$,i),U.scissor.set(t,e,$,i)}function ID(U,t,e){let $=new Float32Array(O$),i=new g(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:O$,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${U}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:t$,depthTest:!1,depthWrite:!1})}function gd(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:t$,depthTest:!1,depthWrite:!1})}function ud(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:t$,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function OD(U){let t=new WeakMap,e=null;function $(s){if(s&&s.isTexture){let c=s.mapping,o=c===Tc||c===Bc,n=c===Ai||c===bi;if(o||n){let d=t.get(s),r=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==r)return e===null&&(e=new m_(U)),d=o?e.fromEquirectangular(s,d):e.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),d.texture;if(d!==void 0)return d.texture;{let h=s.image;return o&&h&&h.height>0||n&&h&&i(h)?(e===null&&(e=new m_(U)),d=o?e.fromEquirectangular(s):e.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,t.set(s,d),s.addEventListener("dispose",a),d.texture):null}}}return s}function i(s){let c=0,o=6;for(let n=0;n<o;n++)s[n]!==void 0&&c++;return c===o}function a(s){let c=s.target;c.removeEventListener("dispose",a);let o=t.get(c);o!==void 0&&(t.delete(c),o.dispose())}function _(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:$,dispose:_}}function KD(U){let t={};function e($){if(t[$]!==void 0)return t[$];let i;switch($){case"WEBGL_depth_texture":i=U.getExtension("WEBGL_depth_texture")||U.getExtension("MOZ_WEBGL_depth_texture")||U.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=U.getExtension("EXT_texture_filter_anisotropic")||U.getExtension("MOZ_EXT_texture_filter_anisotropic")||U.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=U.getExtension("WEBGL_compressed_texture_s3tc")||U.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||U.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=U.getExtension("WEBGL_compressed_texture_pvrtc")||U.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=U.getExtension($)}return t[$]=i,i}return{has:function($){return e($)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function($){let i=e($);return i===null&&aa("THREE.WebGLRenderer: "+$+" extension not supported."),i}}}function xD(U,t,e,$){let i={},a=new WeakMap;function _(d){let r=d.target;r.index!==null&&t.remove(r.index);for(let A in r.attributes)t.remove(r.attributes[A]);for(let A in r.morphAttributes){let b=r.morphAttributes[A];for(let l=0,H=b.length;l<H;l++)t.remove(b[l])}r.removeEventListener("dispose",_),delete i[r.id];let h=a.get(r);h&&(t.remove(h),a.delete(r)),$.releaseStatesOfGeometry(r),r.isInstancedBufferGeometry===!0&&delete r._maxInstanceCount,e.memory.geometries--}function s(d,r){return i[r.id]===!0||(r.addEventListener("dispose",_),i[r.id]=!0,e.memory.geometries++),r}function c(d){let r=d.attributes;for(let A in r)t.update(r[A],U.ARRAY_BUFFER);let h=d.morphAttributes;for(let A in h){let b=h[A];for(let l=0,H=b.length;l<H;l++)t.update(b[l],U.ARRAY_BUFFER)}}function o(d){let r=[],h=d.index,A=d.attributes.position,b=0;if(h!==null){let T=h.array;b=h.version;for(let B=0,P=T.length;B<P;B+=3){let K=T[B+0],O=T[B+1],x=T[B+2];r.push(K,O,O,x,x,K)}}else if(A!==void 0){let T=A.array;b=A.version;for(let B=0,P=T.length/3-1;B<P;B+=3){let K=B+0,O=B+1,x=B+2;r.push(K,O,O,x,x,K)}}else return;let l=new(Jr(r)?G_:S_)(r,1);l.version=b;let H=a.get(d);H&&t.remove(H),a.set(d,l)}function n(d){let r=a.get(d);if(r){let h=d.index;h!==null&&r.version<h.version&&o(d)}else o(d);return a.get(d)}return{get:s,update:c,getWireframeAttribute:n}}function SD(U,t,e){let $;function i(r){$=r}let a,_;function s(r){a=r.type,_=r.bytesPerElement}function c(r,h){U.drawElements($,h,a,r*_),e.update(h,$,1)}function o(r,h,A){A!==0&&(U.drawElementsInstanced($,h,a,r*_,A),e.update(h,$,A))}function n(r,h,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,h,0,a,r,0,A);let l=0;for(let H=0;H<A;H++)l+=h[H];e.update(l,$,1)}function d(r,h,A,b){if(A===0)return;let l=t.get("WEBGL_multi_draw");if(l===null)for(let H=0;H<r.length;H++)o(r[H]/_,h[H],b[H]);else{l.multiDrawElementsInstancedWEBGL($,h,0,a,r,0,b,0,A);let H=0;for(let T=0;T<A;T++)H+=h[T]*b[T];e.update(H,$,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=o,this.renderMultiDraw=n,this.renderMultiDrawInstances=d}function GD(U){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function $(a,_,s){switch(e.calls++,_){case U.TRIANGLES:e.triangles+=s*(a/3);break;case U.LINES:e.lines+=s*(a/2);break;case U.LINE_STRIP:e.lines+=s*(a-1);break;case U.LINE_LOOP:e.lines+=s*a;break;case U.POINTS:e.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",_);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:$}}function XD(U,t,e){let $=new WeakMap,i=new y0;function a(_,s,c){let o=_.morphTargetInfluences,n=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=n!==void 0?n.length:0,r=$.get(s);if(r===void 0||r.count!==d){let I=function(){x.dispose(),$.delete(s),s.removeEventListener("dispose",I)};r!==void 0&&r.texture.dispose();let h=s.morphAttributes.position!==void 0,A=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,l=s.morphAttributes.position||[],H=s.morphAttributes.normal||[],T=s.morphAttributes.color||[],B=0;h===!0&&(B=1),A===!0&&(B=2),b===!0&&(B=3);let P=s.attributes.position.count*B,K=1;P>t.maxTextureSize&&(K=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let O=new Float32Array(P*K*4*d),x=new K_(O,P,K,d);x.type=we,x.needsUpdate=!0;let D=B*4;for(let p=0;p<d;p++){let G=l[p],m=H[p],f=T[p],F=P*K*4*p;for(let w=0;w<G.count;w++){let k=w*D;h===!0&&(i.fromBufferAttribute(G,w),O[F+k+0]=i.x,O[F+k+1]=i.y,O[F+k+2]=i.z,O[F+k+3]=0),A===!0&&(i.fromBufferAttribute(m,w),O[F+k+4]=i.x,O[F+k+5]=i.y,O[F+k+6]=i.z,O[F+k+7]=0),b===!0&&(i.fromBufferAttribute(f,w),O[F+k+8]=i.x,O[F+k+9]=i.y,O[F+k+10]=i.z,O[F+k+11]=f.itemSize===4?i.w:1)}}r={count:d,texture:x,size:new u0(P,K)},$.set(s,r),s.addEventListener("dispose",I)}if(_.isInstancedMesh===!0&&_.morphTexture!==null)c.getUniforms().setValue(U,"morphTexture",_.morphTexture,e);else{let h=0;for(let b=0;b<o.length;b++)h+=o[b];let A=s.morphTargetsRelative?1:1-h;c.getUniforms().setValue(U,"morphTargetBaseInfluence",A),c.getUniforms().setValue(U,"morphTargetInfluences",o)}c.getUniforms().setValue(U,"morphTargetsTexture",r.texture,e),c.getUniforms().setValue(U,"morphTargetsTextureSize",r.size)}return{update:a}}function LD(U,t,e,$){let i=new WeakMap;function a(c){let o=$.render.frame,n=c.geometry,d=t.get(c,n);if(i.get(d)!==o&&(t.update(d),i.set(d,o)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==o&&(e.update(c.instanceMatrix,U.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,U.ARRAY_BUFFER),i.set(c,o))),c.isSkinnedMesh){let r=c.skeleton;i.get(r)!==o&&(r.update(),i.set(r,o))}return d}function _(){i=new WeakMap}function s(c){let o=c.target;o.removeEventListener("dispose",s),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:a,dispose:_}}var Oi=class extends Vt{constructor(t,e,$,i,a,_,s,c,o,n=ri){if(n!==ri&&n!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");$===void 0&&n===ri&&($=K$),$===void 0&&n===Pi&&($=Di),super(null,i,a,_,s,c,n,$,o),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=s!==void 0?s:Yt,this.minFilter=c!==void 0?c:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=new Vt,Ed=new Oi(1,1),wr=new K_,qr=new ha,jr=new L_,Jd=[],Qd=[],Wd=new Float32Array(16),Md=new Float32Array(9),Vd=new Float32Array(4);function fi(U,t,e){let $=U[0];if($<=0||$>0)return U;let i=t*e,a=Jd[i];if(a===void 0&&(a=new Float32Array(i),Jd[i]=a),t!==0){$.toArray(a,0);for(let _=1,s=0;_!==t;++_)s+=e,U[_].toArray(a,s)}return a}function Rt(U,t){if(U.length!==t.length)return!1;for(let e=0,$=U.length;e<$;e++)if(U[e]!==t[e])return!1;return!0}function gt(U,t){for(let e=0,$=t.length;e<$;e++)U[e]=t[e]}function is(U,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let $=0;$!==t;++$)e[$]=U.allocateTextureUnit();return e}function mD(U,t){let e=this.cache;e[0]!==t&&(U.uniform1f(this.addr,t),e[0]=t)}function fD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(U.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rt(e,t))return;U.uniform2fv(this.addr,t),gt(e,t)}}function CD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(U.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(U.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rt(e,t))return;U.uniform3fv(this.addr,t),gt(e,t)}}function kD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(U.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rt(e,t))return;U.uniform4fv(this.addr,t),gt(e,t)}}function FD(U,t){let e=this.cache,$=t.elements;if($===void 0){if(Rt(e,t))return;U.uniformMatrix2fv(this.addr,!1,t),gt(e,t)}else{if(Rt(e,$))return;Vd.set($),U.uniformMatrix2fv(this.addr,!1,Vd),gt(e,$)}}function RD(U,t){let e=this.cache,$=t.elements;if($===void 0){if(Rt(e,t))return;U.uniformMatrix3fv(this.addr,!1,t),gt(e,t)}else{if(Rt(e,$))return;Md.set($),U.uniformMatrix3fv(this.addr,!1,Md),gt(e,$)}}function gD(U,t){let e=this.cache,$=t.elements;if($===void 0){if(Rt(e,t))return;U.uniformMatrix4fv(this.addr,!1,t),gt(e,t)}else{if(Rt(e,$))return;Wd.set($),U.uniformMatrix4fv(this.addr,!1,Wd),gt(e,$)}}function uD(U,t){let e=this.cache;e[0]!==t&&(U.uniform1i(this.addr,t),e[0]=t)}function ED(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(U.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rt(e,t))return;U.uniform2iv(this.addr,t),gt(e,t)}}function JD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(U.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rt(e,t))return;U.uniform3iv(this.addr,t),gt(e,t)}}function QD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(U.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rt(e,t))return;U.uniform4iv(this.addr,t),gt(e,t)}}function WD(U,t){let e=this.cache;e[0]!==t&&(U.uniform1ui(this.addr,t),e[0]=t)}function MD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(U.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rt(e,t))return;U.uniform2uiv(this.addr,t),gt(e,t)}}function VD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(U.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rt(e,t))return;U.uniform3uiv(this.addr,t),gt(e,t)}}function wD(U,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(U.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rt(e,t))return;U.uniform4uiv(this.addr,t),gt(e,t)}}function qD(U,t,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(U.uniform1i(this.addr,i),$[0]=i);let a;this.type===U.SAMPLER_2D_SHADOW?(Ed.compareFunction=Er,a=Ed):a=Vr,e.setTexture2D(t||a,i)}function jD(U,t,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(U.uniform1i(this.addr,i),$[0]=i),e.setTexture3D(t||qr,i)}function ZD(U,t,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(U.uniform1i(this.addr,i),$[0]=i),e.setTextureCube(t||jr,i)}function ND(U,t,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(U.uniform1i(this.addr,i),$[0]=i),e.setTexture2DArray(t||wr,i)}function YD(U){switch(U){case 5126:return mD;case 35664:return fD;case 35665:return CD;case 35666:return kD;case 35674:return FD;case 35675:return RD;case 35676:return gD;case 5124:case 35670:return uD;case 35667:case 35671:return ED;case 35668:case 35672:return JD;case 35669:case 35673:return QD;case 5125:return WD;case 36294:return MD;case 36295:return VD;case 36296:return wD;case 35678:case 36198:case 36298:case 36306:case 35682:return qD;case 35679:case 36299:case 36307:return jD;case 35680:case 36300:case 36308:case 36293:return ZD;case 36289:case 36303:case 36311:case 36292:return ND}}function vD(U,t){U.uniform1fv(this.addr,t)}function yD(U,t){let e=fi(t,this.size,2);U.uniform2fv(this.addr,e)}function zD(U,t){let e=fi(t,this.size,3);U.uniform3fv(this.addr,e)}function t1(U,t){let e=fi(t,this.size,4);U.uniform4fv(this.addr,e)}function e1(U,t){let e=fi(t,this.size,4);U.uniformMatrix2fv(this.addr,!1,e)}function U1(U,t){let e=fi(t,this.size,9);U.uniformMatrix3fv(this.addr,!1,e)}function $1(U,t){let e=fi(t,this.size,16);U.uniformMatrix4fv(this.addr,!1,e)}function i1(U,t){U.uniform1iv(this.addr,t)}function a1(U,t){U.uniform2iv(this.addr,t)}function _1(U,t){U.uniform3iv(this.addr,t)}function s1(U,t){U.uniform4iv(this.addr,t)}function c1(U,t){U.uniform1uiv(this.addr,t)}function o1(U,t){U.uniform2uiv(this.addr,t)}function n1(U,t){U.uniform3uiv(this.addr,t)}function d1(U,t){U.uniform4uiv(this.addr,t)}function r1(U,t,e){let $=this.cache,i=t.length,a=is(e,i);Rt($,a)||(U.uniform1iv(this.addr,a),gt($,a));for(let _=0;_!==i;++_)e.setTexture2D(t[_]||Vr,a[_])}function H1(U,t,e){let $=this.cache,i=t.length,a=is(e,i);Rt($,a)||(U.uniform1iv(this.addr,a),gt($,a));for(let _=0;_!==i;++_)e.setTexture3D(t[_]||qr,a[_])}function h1(U,t,e){let $=this.cache,i=t.length,a=is(e,i);Rt($,a)||(U.uniform1iv(this.addr,a),gt($,a));for(let _=0;_!==i;++_)e.setTextureCube(t[_]||jr,a[_])}function l1(U,t,e){let $=this.cache,i=t.length,a=is(e,i);Rt($,a)||(U.uniform1iv(this.addr,a),gt($,a));for(let _=0;_!==i;++_)e.setTexture2DArray(t[_]||wr,a[_])}function A1(U){switch(U){case 5126:return vD;case 35664:return yD;case 35665:return zD;case 35666:return t1;case 35674:return e1;case 35675:return U1;case 35676:return $1;case 5124:case 35670:return i1;case 35667:case 35671:return a1;case 35668:case 35672:return _1;case 35669:case 35673:return s1;case 5125:return c1;case 36294:return o1;case 36295:return n1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return l1}}var zc=class{constructor(t,e,$){this.id=t,this.addr=$,this.cache=[],this.type=e.type,this.setValue=YD(e.type)}},to=class{constructor(t,e,$){this.id=t,this.addr=$,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A1(e.type)}},eo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,$){let i=this.seq;for(let a=0,_=i.length;a!==_;++a){let s=i[a];s.setValue(t,e[s.id],$)}}},ac=/(\w+)(\])?(\[|\.)?/g;function wd(U,t){U.seq.push(t),U.map[t.id]=t}function b1(U,t,e){let $=U.name,i=$.length;for(ac.lastIndex=0;;){let a=ac.exec($),_=ac.lastIndex,s=a[1],c=a[2]==="]",o=a[3];if(c&&(s=s|0),o===void 0||o==="["&&_+2===i){wd(e,o===void 0?new zc(s,U,t):new to(s,U,t));break}else{let d=e.map[s];d===void 0&&(d=new eo(s),wd(e,d)),e=d}}}var hi=class{constructor(t,e){this.seq=[],this.map={};let $=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<$;++i){let a=t.getActiveUniform(e,i),_=t.getUniformLocation(e,a.name);b1(a,_,this)}}setValue(t,e,$,i){let a=this.map[e];a!==void 0&&a.setValue(t,$,i)}setOptional(t,e,$){let i=e[$];i!==void 0&&this.setValue(t,$,i)}static upload(t,e,$,i){for(let a=0,_=e.length;a!==_;++a){let s=e[a],c=$[s.id];c.needsUpdate!==!1&&s.setValue(t,c.value,i)}}static seqWithValue(t,e){let $=[];for(let i=0,a=t.length;i!==a;++i){let _=t[i];_.id in e&&$.push(_)}return $}};function qd(U,t,e){let $=U.createShader(t);return U.shaderSource($,e),U.compileShader($),$}var D1=37297,P1=0;function T1(U,t){let e=U.split(`
`),$=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let _=i;_<a;_++){let s=_+1;$.push(`${s===t?">":" "} ${s}: ${e[_]}`)}return $.join(`
`)}var jd=new q0;function B1(U){et._getMatrix(jd,et.workingColorSpace,U);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(et.getTransfer(U)){case $s:return[t,"LinearTransferOETF"];case rt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",U),[t,"LinearTransferOETF"]}}function Zd(U,t,e){let $=U.getShaderParameter(t,U.COMPILE_STATUS),i=U.getShaderInfoLog(t).trim();if($&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let _=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+T1(U.getShaderSource(t),_)}else return i}function p1(U,t){let e=B1(t);return[`vec4 ${U}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I1(U,t){let e;switch(t){case Ch:e="Linear";break;case kh:e="Reinhard";break;case Fh:e="Cineon";break;case Rh:e="ACESFilmic";break;case uh:e="AgX";break;case Eh:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+U+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var s_=new g;function O1(){et.getLuminanceCoefficients(s_);let U=s_.x.toFixed(4),t=s_.y.toFixed(4),e=s_.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${U}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K1(U){return[U.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",U.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function x1(U){let t=[];for(let e in U){let $=U[e];$!==!1&&t.push("#define "+e+" "+$)}return t.join(`
`)}function S1(U,t){let e={},$=U.getProgramParameter(t,U.ACTIVE_ATTRIBUTES);for(let i=0;i<$;i++){let a=U.getActiveAttrib(t,i),_=a.name,s=1;a.type===U.FLOAT_MAT2&&(s=2),a.type===U.FLOAT_MAT3&&(s=3),a.type===U.FLOAT_MAT4&&(s=4),e[_]={type:a.type,location:U.getAttribLocation(t,_),locationSize:s}}return e}function _a(U){return U!==""}function Nd(U,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return U.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yd(U,t){return U.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(U){return U.replace(G1,L1)}var X1=new Map;function L1(U,t){let e=Z0[t];if(e===void 0){let $=X1.get(t);if($!==void 0)e=Z0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,$);else throw new Error("Can not resolve #include <"+t+">")}return Uo(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(U){return U.replace(m1,f1)}function f1(U,t,e,$){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=$.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function yd(U){let t=`precision ${U.precision} float;
	precision ${U.precision} int;
	precision ${U.precision} sampler2D;
	precision ${U.precision} samplerCube;
	precision ${U.precision} sampler3D;
	precision ${U.precision} sampler2DArray;
	precision ${U.precision} sampler2DShadow;
	precision ${U.precision} samplerCubeShadow;
	precision ${U.precision} sampler2DArrayShadow;
	precision ${U.precision} isampler2D;
	precision ${U.precision} isampler3D;
	precision ${U.precision} isamplerCube;
	precision ${U.precision} isampler2DArray;
	precision ${U.precision} usampler2D;
	precision ${U.precision} usampler3D;
	precision ${U.precision} usamplerCube;
	precision ${U.precision} usampler2DArray;
	`;return U.precision==="highp"?t+=`
#define HIGH_PRECISION`:U.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:U.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C1(U){let t="SHADOWMAP_TYPE_BASIC";return U.shadowMapType===Sr?t="SHADOWMAP_TYPE_PCF":U.shadowMapType===xo?t="SHADOWMAP_TYPE_PCF_SOFT":U.shadowMapType===KU&&(t="SHADOWMAP_TYPE_VSM"),t}function k1(U){let t="ENVMAP_TYPE_CUBE";if(U.envMap)switch(U.envMapMode){case Ai:case bi:t="ENVMAP_TYPE_CUBE";break;case ts:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F1(U){let t="ENVMAP_MODE_REFLECTION";if(U.envMap)switch(U.envMapMode){case bi:t="ENVMAP_MODE_REFRACTION";break}return t}function R1(U){let t="ENVMAP_BLENDING_NONE";if(U.envMap)switch(U.combine){case z_:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case fh:t="ENVMAP_BLENDING_ADD";break}return t}function g1(U){let t=U.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,$=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:$,maxMip:e}}function u1(U,t,e,$){let i=U.getContext(),a=e.defines,_=e.vertexShader,s=e.fragmentShader,c=C1(e),o=k1(e),n=F1(e),d=R1(e),r=g1(e),h=K1(e),A=x1(a),b=i.createProgram(),l,H,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(_a).join(`
`),l.length>0&&(l+=`
`),H=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(_a).join(`
`),H.length>0&&(H+=`
`)):(l=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),H=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+n:"",e.envMap?"#define "+d:"",r?"#define CUBEUV_TEXEL_WIDTH "+r.texelWidth:"",r?"#define CUBEUV_TEXEL_HEIGHT "+r.texelHeight:"",r?"#define CUBEUV_MAX_MIP "+r.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==e$?"#define TONE_MAPPING":"",e.toneMapping!==e$?Z0.tonemapping_pars_fragment:"",e.toneMapping!==e$?I1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Z0.colorspace_pars_fragment,p1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),_=Uo(_),_=Nd(_,e),_=Yd(_,e),s=Uo(s),s=Nd(s,e),s=Yd(s,e),_=vd(_),s=vd(s),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,l=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+l,H=["#define varying in",e.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+H);let B=T+l+_,P=T+H+s,K=qd(i,i.VERTEX_SHADER,B),O=qd(i,i.FRAGMENT_SHADER,P);i.attachShader(b,K),i.attachShader(b,O),e.index0AttributeName!==void 0?i.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function x(G){if(U.debug.checkShaderErrors){let m=i.getProgramInfoLog(b).trim(),f=i.getShaderInfoLog(K).trim(),F=i.getShaderInfoLog(O).trim(),w=!0,k=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(w=!1,typeof U.debug.onShaderError=="function")U.debug.onShaderError(i,b,K,O);else{let j=Zd(i,K,"vertex"),J=Zd(i,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+m+`
`+j+`
`+J)}else m!==""?console.warn("THREE.WebGLProgram: Program Info Log:",m):(f===""||F==="")&&(k=!1);k&&(G.diagnostics={runnable:w,programLog:m,vertexShader:{log:f,prefix:l},fragmentShader:{log:F,prefix:H}})}i.deleteShader(K),i.deleteShader(O),D=new hi(i,b),I=S1(i,b)}let D;this.getUniforms=function(){return D===void 0&&x(this),D};let I;this.getAttributes=function(){return I===void 0&&x(this),I};let p=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=i.getProgramParameter(b,D1)),p},this.destroy=function(){$.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=K,this.fragmentShader=O,this}var E1=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,$=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage($),_=this._getShaderCacheForMaterial(t);return _.has(i)===!1&&(_.add(i),i.usedTimes++),_.has(a)===!1&&(_.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let $ of e)$.usedTimes--,$.usedTimes===0&&this.shaderCache.delete($.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,$=e.get(t);return $===void 0&&($=new Set,e.set(t,$)),$}_getShaderStage(t){let e=this.shaderCache,$=e.get(t);return $===void 0&&($=new io(t),e.set(t,$)),$}},io=class{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}};function J1(U,t,e,$,i,a,_){let s=new la,c=new $o,o=new Set,n=[],d=i.logarithmicDepthBuffer,r=i.vertexTextures,h=i.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(I){return o.add(I),I===0?"uv":`uv${I}`}function l(I,p,G,m,f){let F=m.fog,w=f.geometry,k=I.isMeshStandardMaterial?m.environment:null,j=(I.isMeshStandardMaterial?e:t).get(I.envMap||k),J=j&&j.mapping===ts?j.image.height:null,e0=A[I.type];I.precision!==null&&(h=i.getMaxPrecision(I.precision),h!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",h,"instead."));let i0=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,A0=i0!==void 0?i0.length:0,R=0;w.morphAttributes.position!==void 0&&(R=1),w.morphAttributes.normal!==void 0&&(R=2),w.morphAttributes.color!==void 0&&(R=3);let v,C,W,y;if(e0){let $t=$U[e0];v=$t.vertexShader,C=$t.fragmentShader}else v=I.vertexShader,C=I.fragmentShader,c.update(I),W=c.getVertexShaderID(I),y=c.getFragmentShaderID(I);let z=U.getRenderTarget(),n0=U.state.buffers.depth.getReversed(),_0=f.isInstancedMesh===!0,H0=f.isBatchedMesh===!0,d0=!!I.map,b0=!!I.matcap,Q0=!!j,u=!!I.aoMap,Ut=!!I.lightMap,g0=!!I.bumpMap,k0=!!I.normalMap,S0=!!I.displacementMap,Y0=!!I.emissiveMap,P0=!!I.metalnessMap,L=!!I.roughnessMap,S=I.anisotropy>0,q=I.clearcoat>0,t0=I.dispersion>0,U0=I.iridescence>0,Q=I.sheen>0,o0=I.transmission>0,$0=S&&!!I.anisotropyMap,c0=q&&!!I.clearcoatMap,F0=q&&!!I.clearcoatNormalMap,s0=q&&!!I.clearcoatRoughnessMap,B0=U0&&!!I.iridescenceMap,O0=U0&&!!I.iridescenceThicknessMap,x0=Q&&!!I.sheenColorMap,r0=Q&&!!I.sheenRoughnessMap,G0=!!I.specularMap,L0=!!I.specularColorMap,M0=!!I.specularIntensityMap,E=o0&&!!I.transmissionMap,l0=o0&&!!I.thicknessMap,Y=!!I.gradientMap,a0=!!I.alphaMap,T0=I.alphaTest>0,D0=!!I.alphaHash,E0=!!I.extensions,bt=e$;I.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bt=U.toneMapping);let Ct={shaderID:e0,shaderType:I.type,shaderName:I.name,vertexShader:v,fragmentShader:C,defines:I.defines,customVertexShaderID:W,customFragmentShaderID:y,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:h,batching:H0,batchingColor:H0&&f._colorsTexture!==null,instancing:_0,instancingColor:_0&&f.instanceColor!==null,instancingMorph:_0&&f.morphTexture!==null,supportsVertexTextures:r,outputColorSpace:z===null?U.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vt,alphaToCoverage:!!I.alphaToCoverage,map:d0,matcap:b0,envMap:Q0,envMapMode:Q0&&j.mapping,envMapCubeUVHeight:J,aoMap:u,lightMap:Ut,bumpMap:g0,normalMap:k0,displacementMap:r&&S0,emissiveMap:Y0,normalMapObjectSpace:k0&&I.normalMapType===Mh,normalMapTangentSpace:k0&&I.normalMapType===Us,metalnessMap:P0,roughnessMap:L,anisotropy:S,anisotropyMap:$0,clearcoat:q,clearcoatMap:c0,clearcoatNormalMap:F0,clearcoatRoughnessMap:s0,dispersion:t0,iridescence:U0,iridescenceMap:B0,iridescenceThicknessMap:O0,sheen:Q,sheenColorMap:x0,sheenRoughnessMap:r0,specularMap:G0,specularColorMap:L0,specularIntensityMap:M0,transmission:o0,transmissionMap:E,thicknessMap:l0,gradientMap:Y,opaque:I.transparent===!1&&I.blending===di&&I.alphaToCoverage===!1,alphaMap:a0,alphaTest:T0,alphaHash:D0,combine:I.combine,mapUv:d0&&b(I.map.channel),aoMapUv:u&&b(I.aoMap.channel),lightMapUv:Ut&&b(I.lightMap.channel),bumpMapUv:g0&&b(I.bumpMap.channel),normalMapUv:k0&&b(I.normalMap.channel),displacementMapUv:S0&&b(I.displacementMap.channel),emissiveMapUv:Y0&&b(I.emissiveMap.channel),metalnessMapUv:P0&&b(I.metalnessMap.channel),roughnessMapUv:L&&b(I.roughnessMap.channel),anisotropyMapUv:$0&&b(I.anisotropyMap.channel),clearcoatMapUv:c0&&b(I.clearcoatMap.channel),clearcoatNormalMapUv:F0&&b(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:s0&&b(I.clearcoatRoughnessMap.channel),iridescenceMapUv:B0&&b(I.iridescenceMap.channel),iridescenceThicknessMapUv:O0&&b(I.iridescenceThicknessMap.channel),sheenColorMapUv:x0&&b(I.sheenColorMap.channel),sheenRoughnessMapUv:r0&&b(I.sheenRoughnessMap.channel),specularMapUv:G0&&b(I.specularMap.channel),specularColorMapUv:L0&&b(I.specularColorMap.channel),specularIntensityMapUv:M0&&b(I.specularIntensityMap.channel),transmissionMapUv:E&&b(I.transmissionMap.channel),thicknessMapUv:l0&&b(I.thicknessMap.channel),alphaMapUv:a0&&b(I.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(k0||S),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!w.attributes.uv&&(d0||a0),fog:!!F,useFog:I.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:n0,skinning:f.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:A0,morphTextureStride:R,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:_.numPlanes,numClipIntersection:_.numIntersection,dithering:I.dithering,shadowMapEnabled:U.shadowMap.enabled&&G.length>0,shadowMapType:U.shadowMap.type,toneMapping:bt,decodeVideoTexture:d0&&I.map.isVideoTexture===!0&&et.getTransfer(I.map.colorSpace)===rt,decodeVideoTextureEmissive:Y0&&I.emissiveMap.isVideoTexture===!0&&et.getTransfer(I.emissiveMap.colorSpace)===rt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Bt,flipSided:I.side===He,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:E0&&I.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(E0&&I.extensions.multiDraw===!0||H0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return Ct.vertexUv1s=o.has(1),Ct.vertexUv2s=o.has(2),Ct.vertexUv3s=o.has(3),o.clear(),Ct}function H(I){let p=[];if(I.shaderID?p.push(I.shaderID):(p.push(I.customVertexShaderID),p.push(I.customFragmentShaderID)),I.defines!==void 0)for(let G in I.defines)p.push(G),p.push(I.defines[G]);return I.isRawShaderMaterial===!1&&(T(p,I),B(p,I),p.push(U.outputColorSpace)),p.push(I.customProgramCacheKey),p.join()}function T(I,p){I.push(p.precision),I.push(p.outputColorSpace),I.push(p.envMapMode),I.push(p.envMapCubeUVHeight),I.push(p.mapUv),I.push(p.alphaMapUv),I.push(p.lightMapUv),I.push(p.aoMapUv),I.push(p.bumpMapUv),I.push(p.normalMapUv),I.push(p.displacementMapUv),I.push(p.emissiveMapUv),I.push(p.metalnessMapUv),I.push(p.roughnessMapUv),I.push(p.anisotropyMapUv),I.push(p.clearcoatMapUv),I.push(p.clearcoatNormalMapUv),I.push(p.clearcoatRoughnessMapUv),I.push(p.iridescenceMapUv),I.push(p.iridescenceThicknessMapUv),I.push(p.sheenColorMapUv),I.push(p.sheenRoughnessMapUv),I.push(p.specularMapUv),I.push(p.specularColorMapUv),I.push(p.specularIntensityMapUv),I.push(p.transmissionMapUv),I.push(p.thicknessMapUv),I.push(p.combine),I.push(p.fogExp2),I.push(p.sizeAttenuation),I.push(p.morphTargetsCount),I.push(p.morphAttributeCount),I.push(p.numDirLights),I.push(p.numPointLights),I.push(p.numSpotLights),I.push(p.numSpotLightMaps),I.push(p.numHemiLights),I.push(p.numRectAreaLights),I.push(p.numDirLightShadows),I.push(p.numPointLightShadows),I.push(p.numSpotLightShadows),I.push(p.numSpotLightShadowsWithMaps),I.push(p.numLightProbes),I.push(p.shadowMapType),I.push(p.toneMapping),I.push(p.numClippingPlanes),I.push(p.numClipIntersection),I.push(p.depthPacking)}function B(I,p){s.disableAll(),p.supportsVertexTextures&&s.enable(0),p.instancing&&s.enable(1),p.instancingColor&&s.enable(2),p.instancingMorph&&s.enable(3),p.matcap&&s.enable(4),p.envMap&&s.enable(5),p.normalMapObjectSpace&&s.enable(6),p.normalMapTangentSpace&&s.enable(7),p.clearcoat&&s.enable(8),p.iridescence&&s.enable(9),p.alphaTest&&s.enable(10),p.vertexColors&&s.enable(11),p.vertexAlphas&&s.enable(12),p.vertexUv1s&&s.enable(13),p.vertexUv2s&&s.enable(14),p.vertexUv3s&&s.enable(15),p.vertexTangents&&s.enable(16),p.anisotropy&&s.enable(17),p.alphaHash&&s.enable(18),p.batching&&s.enable(19),p.dispersion&&s.enable(20),p.batchingColor&&s.enable(21),I.push(s.mask),s.disableAll(),p.fog&&s.enable(0),p.useFog&&s.enable(1),p.flatShading&&s.enable(2),p.logarithmicDepthBuffer&&s.enable(3),p.reverseDepthBuffer&&s.enable(4),p.skinning&&s.enable(5),p.morphTargets&&s.enable(6),p.morphNormals&&s.enable(7),p.morphColors&&s.enable(8),p.premultipliedAlpha&&s.enable(9),p.shadowMapEnabled&&s.enable(10),p.doubleSided&&s.enable(11),p.flipSided&&s.enable(12),p.useDepthPacking&&s.enable(13),p.dithering&&s.enable(14),p.transmission&&s.enable(15),p.sheen&&s.enable(16),p.opaque&&s.enable(17),p.pointsUvs&&s.enable(18),p.decodeVideoTexture&&s.enable(19),p.decodeVideoTextureEmissive&&s.enable(20),p.alphaToCoverage&&s.enable(21),I.push(s.mask)}function P(I){let p=A[I.type],G;if(p){let m=$U[p];G=Ll.clone(m.uniforms)}else G=I.uniforms;return G}function K(I,p){let G;for(let m=0,f=n.length;m<f;m++){let F=n[m];if(F.cacheKey===p){G=F,++G.usedTimes;break}}return G===void 0&&(G=new u1(U,p,I,a),n.push(G)),G}function O(I){if(--I.usedTimes===0){let p=n.indexOf(I);n[p]=n[n.length-1],n.pop(),I.destroy()}}function x(I){c.remove(I)}function D(){c.dispose()}return{getParameters:l,getProgramCacheKey:H,getUniforms:P,acquireProgram:K,releaseProgram:O,releaseShaderCache:x,programs:n,dispose:D}}function Q1(){let U=new WeakMap;function t(_){return U.has(_)}function e(_){let s=U.get(_);return s===void 0&&(s={},U.set(_,s)),s}function $(_){U.delete(_)}function i(_,s,c){U.get(_)[s]=c}function a(){U=new WeakMap}return{has:t,get:e,remove:$,update:i,dispose:a}}function W1(U,t){return U.groupOrder!==t.groupOrder?U.groupOrder-t.groupOrder:U.renderOrder!==t.renderOrder?U.renderOrder-t.renderOrder:U.material.id!==t.material.id?U.material.id-t.material.id:U.z!==t.z?U.z-t.z:U.id-t.id}function zd(U,t){return U.groupOrder!==t.groupOrder?U.groupOrder-t.groupOrder:U.renderOrder!==t.renderOrder?U.renderOrder-t.renderOrder:U.z!==t.z?t.z-U.z:U.id-t.id}function tr(){let U=[],t=0,e=[],$=[],i=[];function a(){t=0,e.length=0,$.length=0,i.length=0}function _(d,r,h,A,b,l){let H=U[t];return H===void 0?(H={id:d.id,object:d,geometry:r,material:h,groupOrder:A,renderOrder:d.renderOrder,z:b,group:l},U[t]=H):(H.id=d.id,H.object=d,H.geometry=r,H.material=h,H.groupOrder=A,H.renderOrder=d.renderOrder,H.z=b,H.group=l),t++,H}function s(d,r,h,A,b,l){let H=_(d,r,h,A,b,l);h.transmission>0?$.push(H):h.transparent===!0?i.push(H):e.push(H)}function c(d,r,h,A,b,l){let H=_(d,r,h,A,b,l);h.transmission>0?$.unshift(H):h.transparent===!0?i.unshift(H):e.unshift(H)}function o(d,r){e.length>1&&e.sort(d||W1),$.length>1&&$.sort(r||zd),i.length>1&&i.sort(r||zd)}function n(){for(let d=t,r=U.length;d<r;d++){let h=U[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:$,transparent:i,init:a,push:s,unshift:c,finish:n,sort:o}}function M1(){let U=new WeakMap;function t($,i){let a=U.get($),_;return a===void 0?(_=new tr,U.set($,[_])):i>=a.length?(_=new tr,a.push(_)):_=a[i],_}function e(){U=new WeakMap}return{get:t,dispose:e}}function V1(){let U={};return{get:function(t){if(U[t.id]!==void 0)return U[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new g,color:new X0};break;case"SpotLight":e={position:new g,direction:new g,color:new X0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new g,color:new X0,distance:0,decay:0};break;case"HemisphereLight":e={direction:new g,skyColor:new X0,groundColor:new X0};break;case"RectAreaLight":e={color:new X0,position:new g,halfWidth:new g,halfHeight:new g};break}return U[t.id]=e,e}}}function w1(){let U={};return{get:function(t){if(U[t.id]!==void 0)return U[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new u0};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new u0};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new u0,shadowCameraNear:1,shadowCameraFar:1e3};break}return U[t.id]=e,e}}}var q1=0;function j1(U,t){return(t.castShadow?2:0)-(U.castShadow?2:0)+(t.map?1:0)-(U.map?1:0)}function Z1(U){let t=new V1,e=w1(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)$.probe.push(new g);let i=new g,a=new V0,_=new V0;function s(o){let n=0,d=0,r=0;for(let I=0;I<9;I++)$.probe[I].set(0,0,0);let h=0,A=0,b=0,l=0,H=0,T=0,B=0,P=0,K=0,O=0,x=0;o.sort(j1);for(let I=0,p=o.length;I<p;I++){let G=o[I],m=G.color,f=G.intensity,F=G.distance,w=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)n+=m.r*f,d+=m.g*f,r+=m.b*f;else if(G.isLightProbe){for(let k=0;k<9;k++)$.probe[k].addScaledVector(G.sh.coefficients[k],f);x++}else if(G.isDirectionalLight){let k=t.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let j=G.shadow,J=e.get(G);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,$.directionalShadow[h]=J,$.directionalShadowMap[h]=w,$.directionalShadowMatrix[h]=G.shadow.matrix,T++}$.directional[h]=k,h++}else if(G.isSpotLight){let k=t.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(m).multiplyScalar(f),k.distance=F,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,$.spot[b]=k;let j=G.shadow;if(G.map&&($.spotLightMap[K]=G.map,K++,j.updateMatrices(G),G.castShadow&&O++),$.spotLightMatrix[b]=j.matrix,G.castShadow){let J=e.get(G);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,$.spotShadow[b]=J,$.spotShadowMap[b]=w,P++}b++}else if(G.isRectAreaLight){let k=t.get(G);k.color.copy(m).multiplyScalar(f),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),$.rectArea[l]=k,l++}else if(G.isPointLight){let k=t.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){let j=G.shadow,J=e.get(G);J.shadowIntensity=j.intensity,J.shadowBias=j.bias,J.shadowNormalBias=j.normalBias,J.shadowRadius=j.radius,J.shadowMapSize=j.mapSize,J.shadowCameraNear=j.camera.near,J.shadowCameraFar=j.camera.far,$.pointShadow[A]=J,$.pointShadowMap[A]=w,$.pointShadowMatrix[A]=G.shadow.matrix,B++}$.point[A]=k,A++}else if(G.isHemisphereLight){let k=t.get(G);k.skyColor.copy(G.color).multiplyScalar(f),k.groundColor.copy(G.groundColor).multiplyScalar(f),$.hemi[H]=k,H++}}l>0&&(U.has("OES_texture_float_linear")===!0?($.rectAreaLTC1=I0.LTC_FLOAT_1,$.rectAreaLTC2=I0.LTC_FLOAT_2):($.rectAreaLTC1=I0.LTC_HALF_1,$.rectAreaLTC2=I0.LTC_HALF_2)),$.ambient[0]=n,$.ambient[1]=d,$.ambient[2]=r;let D=$.hash;(D.directionalLength!==h||D.pointLength!==A||D.spotLength!==b||D.rectAreaLength!==l||D.hemiLength!==H||D.numDirectionalShadows!==T||D.numPointShadows!==B||D.numSpotShadows!==P||D.numSpotMaps!==K||D.numLightProbes!==x)&&($.directional.length=h,$.spot.length=b,$.rectArea.length=l,$.point.length=A,$.hemi.length=H,$.directionalShadow.length=T,$.directionalShadowMap.length=T,$.pointShadow.length=B,$.pointShadowMap.length=B,$.spotShadow.length=P,$.spotShadowMap.length=P,$.directionalShadowMatrix.length=T,$.pointShadowMatrix.length=B,$.spotLightMatrix.length=P+K-O,$.spotLightMap.length=K,$.numSpotLightShadowsWithMaps=O,$.numLightProbes=x,D.directionalLength=h,D.pointLength=A,D.spotLength=b,D.rectAreaLength=l,D.hemiLength=H,D.numDirectionalShadows=T,D.numPointShadows=B,D.numSpotShadows=P,D.numSpotMaps=K,D.numLightProbes=x,$.version=q1++)}function c(o,n){let d=0,r=0,h=0,A=0,b=0,l=n.matrixWorldInverse;for(let H=0,T=o.length;H<T;H++){let B=o[H];if(B.isDirectionalLight){let P=$.directional[d];P.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(l),d++}else if(B.isSpotLight){let P=$.spot[h];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(l),P.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(l),h++}else if(B.isRectAreaLight){let P=$.rectArea[A];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(l),_.identity(),a.copy(B.matrixWorld),a.premultiply(l),_.extractRotation(a),P.halfWidth.set(B.width*.5,0,0),P.halfHeight.set(0,B.height*.5,0),P.halfWidth.applyMatrix4(_),P.halfHeight.applyMatrix4(_),A++}else if(B.isPointLight){let P=$.point[r];P.position.setFromMatrixPosition(B.matrixWorld),P.position.applyMatrix4(l),r++}else if(B.isHemisphereLight){let P=$.hemi[b];P.direction.setFromMatrixPosition(B.matrixWorld),P.direction.transformDirection(l),b++}}}return{setup:s,setupView:c,state:$}}function er(U){let t=new Z1(U),e=[],$=[];function i(n){o.camera=n,e.length=0,$.length=0}function a(n){e.push(n)}function _(n){$.push(n)}function s(){t.setup(e)}function c(n){t.setupView(e,n)}let o={lightsArray:e,shadowsArray:$,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:o,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:_}}function N1(U){let t=new WeakMap;function e(i,a=0){let _=t.get(i),s;return _===void 0?(s=new er(U),t.set(i,[s])):a>=_.length?(s=new er(U),_.push(s)):s=_[a],s}function $(){t=new WeakMap}return{get:e,dispose:$}}var ba=class extends ie{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends ie{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function y1(U,t,e){let $=new Aa,i=new u0,a=new u0,_=new y0,s=new ba({depthPacking:ko}),c=new ao,o={},n=e.maxTextureSize,d={[iU]:He,[He]:iU,[Bt]:Bt},r=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new u0},radius:{value:4}},vertexShader:Y1,fragmentShader:v1}),h=r.clone();h.defines.HORIZONTAL_PASS=1;let A=new at;A.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new z0(A,r),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let H=this.type;this.render=function(O,x,D){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||O.length===0)return;let I=U.getRenderTarget(),p=U.getActiveCubeFace(),G=U.getActiveMipmapLevel(),m=U.state;m.setBlending(t$),m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let f=H!==KU&&this.type===KU,F=H===KU&&this.type!==KU;for(let w=0,k=O.length;w<k;w++){let j=O[w],J=j.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let e0=J.getFrameExtents();if(i.multiply(e0),a.copy(J.mapSize),(i.x>n||i.y>n)&&(i.x>n&&(a.x=Math.floor(n/e0.x),i.x=a.x*e0.x,J.mapSize.x=a.x),i.y>n&&(a.y=Math.floor(n/e0.y),i.y=a.y*e0.y,J.mapSize.y=a.y)),J.map===null||f===!0||F===!0){let A0=this.type!==KU?{minFilter:Yt,magFilter:Yt}:{};J.map!==null&&J.map.dispose(),J.map=new je(i.x,i.y,A0),J.map.texture.name=j.name+".shadowMap",J.camera.updateProjectionMatrix()}U.setRenderTarget(J.map),U.clear();let i0=J.getViewportCount();for(let A0=0;A0<i0;A0++){let R=J.getViewport(A0);_.set(a.x*R.x,a.y*R.y,a.x*R.z,a.y*R.w),m.viewport(_),J.updateMatrices(j,A0),$=J.getFrustum(),P(x,D,J.camera,j,this.type)}J.isPointLightShadow!==!0&&this.type===KU&&T(J,D),J.needsUpdate=!1}H=this.type,l.needsUpdate=!1,U.setRenderTarget(I,p,G)};function T(O,x){let D=t.update(b);r.defines.VSM_SAMPLES!==O.blurSamples&&(r.defines.VSM_SAMPLES=O.blurSamples,h.defines.VSM_SAMPLES=O.blurSamples,r.needsUpdate=!0,h.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new je(i.x,i.y)),r.uniforms.shadow_pass.value=O.map.texture,r.uniforms.resolution.value=O.mapSize,r.uniforms.radius.value=O.radius,U.setRenderTarget(O.mapPass),U.clear(),U.renderBufferDirect(x,null,D,r,b,null),h.uniforms.shadow_pass.value=O.mapPass.texture,h.uniforms.resolution.value=O.mapSize,h.uniforms.radius.value=O.radius,U.setRenderTarget(O.map),U.clear(),U.renderBufferDirect(x,null,D,h,b,null)}function B(O,x,D,I){let p=null,G=D.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(G!==void 0)p=G;else if(p=D.isPointLight===!0?c:s,U.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let m=p.uuid,f=x.uuid,F=o[m];F===void 0&&(F={},o[m]=F);let w=F[f];w===void 0&&(w=p.clone(),F[f]=w,x.addEventListener("dispose",K)),p=w}if(p.visible=x.visible,p.wireframe=x.wireframe,I===KU?p.side=x.shadowSide!==null?x.shadowSide:x.side:p.side=x.shadowSide!==null?x.shadowSide:d[x.side],p.alphaMap=x.alphaMap,p.alphaTest=x.alphaTest,p.map=x.map,p.clipShadows=x.clipShadows,p.clippingPlanes=x.clippingPlanes,p.clipIntersection=x.clipIntersection,p.displacementMap=x.displacementMap,p.displacementScale=x.displacementScale,p.displacementBias=x.displacementBias,p.wireframeLinewidth=x.wireframeLinewidth,p.linewidth=x.linewidth,D.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let m=U.properties.get(p);m.light=D}return p}function P(O,x,D,I,p){if(O.visible===!1)return;if(O.layers.test(x.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&p===KU)&&(!O.frustumCulled||$.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,O.matrixWorld);let f=t.update(O),F=O.material;if(Array.isArray(F)){let w=f.groups;for(let k=0,j=w.length;k<j;k++){let J=w[k],e0=F[J.materialIndex];if(e0&&e0.visible){let i0=B(O,e0,I,p);O.onBeforeShadow(U,O,x,D,f,i0,J),U.renderBufferDirect(D,null,f,i0,O,J),O.onAfterShadow(U,O,x,D,f,i0,J)}}}else if(F.visible){let w=B(O,F,I,p);O.onBeforeShadow(U,O,x,D,f,w,null),U.renderBufferDirect(D,null,f,w,O,null),O.onAfterShadow(U,O,x,D,f,w,null)}}let m=O.children;for(let f=0,F=m.length;f<F;f++)P(m[f],x,D,I,p)}function K(O){O.target.removeEventListener("dispose",K);for(let D in o){let I=o[D],p=O.target.uuid;p in I&&(I[p].dispose(),delete I[p])}}}var z1={[Hc]:hc,[lc]:Dc,[Ac]:Pc,[li]:bc,[hc]:Hc,[Dc]:lc,[Pc]:Ac,[bc]:li};function tP(U,t){function e(){let E=!1,l0=new y0,Y=null,a0=new y0(0,0,0,0);return{setMask:function(T0){Y!==T0&&!E&&(U.colorMask(T0,T0,T0,T0),Y=T0)},setLocked:function(T0){E=T0},setClear:function(T0,D0,E0,bt,Ct){Ct===!0&&(T0*=bt,D0*=bt,E0*=bt),l0.set(T0,D0,E0,bt),a0.equals(l0)===!1&&(U.clearColor(T0,D0,E0,bt),a0.copy(l0))},reset:function(){E=!1,Y=null,a0.set(-1,0,0,0)}}}function $(){let E=!1,l0=!1,Y=null,a0=null,T0=null;return{setReversed:function(D0){if(l0!==D0){let E0=t.get("EXT_clip_control");l0?E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.ZERO_TO_ONE_EXT):E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.NEGATIVE_ONE_TO_ONE_EXT);let bt=T0;T0=null,this.setClear(bt)}l0=D0},getReversed:function(){return l0},setTest:function(D0){D0?z(U.DEPTH_TEST):n0(U.DEPTH_TEST)},setMask:function(D0){Y!==D0&&!E&&(U.depthMask(D0),Y=D0)},setFunc:function(D0){if(l0&&(D0=z1[D0]),a0!==D0){switch(D0){case Hc:U.depthFunc(U.NEVER);break;case hc:U.depthFunc(U.ALWAYS);break;case lc:U.depthFunc(U.LESS);break;case li:U.depthFunc(U.LEQUAL);break;case Ac:U.depthFunc(U.EQUAL);break;case bc:U.depthFunc(U.GEQUAL);break;case Dc:U.depthFunc(U.GREATER);break;case Pc:U.depthFunc(U.NOTEQUAL);break;default:U.depthFunc(U.LEQUAL)}a0=D0}},setLocked:function(D0){E=D0},setClear:function(D0){T0!==D0&&(l0&&(D0=1-D0),U.clearDepth(D0),T0=D0)},reset:function(){E=!1,Y=null,a0=null,T0=null,l0=!1}}}function i(){let E=!1,l0=null,Y=null,a0=null,T0=null,D0=null,E0=null,bt=null,Ct=null;return{setTest:function($t){E||($t?z(U.STENCIL_TEST):n0(U.STENCIL_TEST))},setMask:function($t){l0!==$t&&!E&&(U.stencilMask($t),l0=$t)},setFunc:function($t,ne,Se){(Y!==$t||a0!==ne||T0!==Se)&&(U.stencilFunc($t,ne,Se),Y=$t,a0=ne,T0=Se)},setOp:function($t,ne,Se){(D0!==$t||E0!==ne||bt!==Se)&&(U.stencilOp($t,ne,Se),D0=$t,E0=ne,bt=Se)},setLocked:function($t){E=$t},setClear:function($t){Ct!==$t&&(U.clearStencil($t),Ct=$t)},reset:function(){E=!1,l0=null,Y=null,a0=null,T0=null,D0=null,E0=null,bt=null,Ct=null}}}let a=new e,_=new $,s=new i,c=new WeakMap,o=new WeakMap,n={},d={},r=new WeakMap,h=[],A=null,b=!1,l=null,H=null,T=null,B=null,P=null,K=null,O=null,x=new X0(0,0,0),D=0,I=!1,p=null,G=null,m=null,f=null,F=null,w=U.getParameter(U.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,J=U.getParameter(U.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=j>=2);let e0=null,i0={},A0=U.getParameter(U.SCISSOR_BOX),R=U.getParameter(U.VIEWPORT),v=new y0().fromArray(A0),C=new y0().fromArray(R);function W(E,l0,Y,a0){let T0=new Uint8Array(4),D0=U.createTexture();U.bindTexture(E,D0),U.texParameteri(E,U.TEXTURE_MIN_FILTER,U.NEAREST),U.texParameteri(E,U.TEXTURE_MAG_FILTER,U.NEAREST);for(let E0=0;E0<Y;E0++)E===U.TEXTURE_3D||E===U.TEXTURE_2D_ARRAY?U.texImage3D(l0,0,U.RGBA,1,1,a0,0,U.RGBA,U.UNSIGNED_BYTE,T0):U.texImage2D(l0+E0,0,U.RGBA,1,1,0,U.RGBA,U.UNSIGNED_BYTE,T0);return D0}let y={};y[U.TEXTURE_2D]=W(U.TEXTURE_2D,U.TEXTURE_2D,1),y[U.TEXTURE_CUBE_MAP]=W(U.TEXTURE_CUBE_MAP,U.TEXTURE_CUBE_MAP_POSITIVE_X,6),y[U.TEXTURE_2D_ARRAY]=W(U.TEXTURE_2D_ARRAY,U.TEXTURE_2D_ARRAY,1,1),y[U.TEXTURE_3D]=W(U.TEXTURE_3D,U.TEXTURE_3D,1,1),a.setClear(0,0,0,1),_.setClear(1),s.setClear(0),z(U.DEPTH_TEST),_.setFunc(li),g0(!1),k0(Ud),z(U.CULL_FACE),u(t$);function z(E){n[E]!==!0&&(U.enable(E),n[E]=!0)}function n0(E){n[E]!==!1&&(U.disable(E),n[E]=!1)}function _0(E,l0){return d[E]!==l0?(U.bindFramebuffer(E,l0),d[E]=l0,E===U.DRAW_FRAMEBUFFER&&(d[U.FRAMEBUFFER]=l0),E===U.FRAMEBUFFER&&(d[U.DRAW_FRAMEBUFFER]=l0),!0):!1}function H0(E,l0){let Y=h,a0=!1;if(E){Y=r.get(l0),Y===void 0&&(Y=[],r.set(l0,Y));let T0=E.textures;if(Y.length!==T0.length||Y[0]!==U.COLOR_ATTACHMENT0){for(let D0=0,E0=T0.length;D0<E0;D0++)Y[D0]=U.COLOR_ATTACHMENT0+D0;Y.length=T0.length,a0=!0}}else Y[0]!==U.BACK&&(Y[0]=U.BACK,a0=!0);a0&&U.drawBuffers(Y)}function d0(E){return A!==E?(U.useProgram(E),A=E,!0):!1}let b0={[p$]:U.FUNC_ADD,[hh]:U.FUNC_SUBTRACT,[lh]:U.FUNC_REVERSE_SUBTRACT};b0[Ah]=U.MIN,b0[bh]=U.MAX;let Q0={[Dh]:U.ZERO,[Ph]:U.ONE,[Th]:U.SRC_COLOR,[dc]:U.SRC_ALPHA,[xh]:U.SRC_ALPHA_SATURATE,[Oh]:U.DST_COLOR,[ph]:U.DST_ALPHA,[Bh]:U.ONE_MINUS_SRC_COLOR,[rc]:U.ONE_MINUS_SRC_ALPHA,[Kh]:U.ONE_MINUS_DST_COLOR,[Ih]:U.ONE_MINUS_DST_ALPHA,[Sh]:U.CONSTANT_COLOR,[Gh]:U.ONE_MINUS_CONSTANT_COLOR,[Xh]:U.CONSTANT_ALPHA,[Lh]:U.ONE_MINUS_CONSTANT_ALPHA};function u(E,l0,Y,a0,T0,D0,E0,bt,Ct,$t){if(E===t$){b===!0&&(n0(U.BLEND),b=!1);return}if(b===!1&&(z(U.BLEND),b=!0),E!==Hh){if(E!==l||$t!==I){if((H!==p$||P!==p$)&&(U.blendEquation(U.FUNC_ADD),H=p$,P=p$),$t)switch(E){case di:U.blendFuncSeparate(U.ONE,U.ONE_MINUS_SRC_ALPHA,U.ONE,U.ONE_MINUS_SRC_ALPHA);break;case $d:U.blendFunc(U.ONE,U.ONE);break;case id:U.blendFuncSeparate(U.ZERO,U.ONE_MINUS_SRC_COLOR,U.ZERO,U.ONE);break;case ad:U.blendFuncSeparate(U.ZERO,U.SRC_COLOR,U.ZERO,U.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case di:U.blendFuncSeparate(U.SRC_ALPHA,U.ONE_MINUS_SRC_ALPHA,U.ONE,U.ONE_MINUS_SRC_ALPHA);break;case $d:U.blendFunc(U.SRC_ALPHA,U.ONE);break;case id:U.blendFuncSeparate(U.ZERO,U.ONE_MINUS_SRC_COLOR,U.ZERO,U.ONE);break;case ad:U.blendFunc(U.ZERO,U.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}T=null,B=null,K=null,O=null,x.set(0,0,0),D=0,l=E,I=$t}return}T0=T0||l0,D0=D0||Y,E0=E0||a0,(l0!==H||T0!==P)&&(U.blendEquationSeparate(b0[l0],b0[T0]),H=l0,P=T0),(Y!==T||a0!==B||D0!==K||E0!==O)&&(U.blendFuncSeparate(Q0[Y],Q0[a0],Q0[D0],Q0[E0]),T=Y,B=a0,K=D0,O=E0),(bt.equals(x)===!1||Ct!==D)&&(U.blendColor(bt.r,bt.g,bt.b,Ct),x.copy(bt),D=Ct),l=E,I=!1}function Ut(E,l0){E.side===Bt?n0(U.CULL_FACE):z(U.CULL_FACE);let Y=E.side===He;l0&&(Y=!Y),g0(Y),E.blending===di&&E.transparent===!1?u(t$):u(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),_.setFunc(E.depthFunc),_.setTest(E.depthTest),_.setMask(E.depthWrite),a.setMask(E.colorWrite);let a0=E.stencilWrite;s.setTest(a0),a0&&(s.setMask(E.stencilWriteMask),s.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),s.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Y0(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?z(U.SAMPLE_ALPHA_TO_COVERAGE):n0(U.SAMPLE_ALPHA_TO_COVERAGE)}function g0(E){p!==E&&(E?U.frontFace(U.CW):U.frontFace(U.CCW),p=E)}function k0(E){E!==dh?(z(U.CULL_FACE),E!==G&&(E===Ud?U.cullFace(U.BACK):E===rh?U.cullFace(U.FRONT):U.cullFace(U.FRONT_AND_BACK))):n0(U.CULL_FACE),G=E}function S0(E){E!==m&&(k&&U.lineWidth(E),m=E)}function Y0(E,l0,Y){E?(z(U.POLYGON_OFFSET_FILL),(f!==l0||F!==Y)&&(U.polygonOffset(l0,Y),f=l0,F=Y)):n0(U.POLYGON_OFFSET_FILL)}function P0(E){E?z(U.SCISSOR_TEST):n0(U.SCISSOR_TEST)}function L(E){E===void 0&&(E=U.TEXTURE0+w-1),e0!==E&&(U.activeTexture(E),e0=E)}function S(E,l0,Y){Y===void 0&&(e0===null?Y=U.TEXTURE0+w-1:Y=e0);let a0=i0[Y];a0===void 0&&(a0={type:void 0,texture:void 0},i0[Y]=a0),(a0.type!==E||a0.texture!==l0)&&(e0!==Y&&(U.activeTexture(Y),e0=Y),U.bindTexture(E,l0||y[E]),a0.type=E,a0.texture=l0)}function q(){let E=i0[e0];E!==void 0&&E.type!==void 0&&(U.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function t0(){try{U.compressedTexImage2D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function U0(){try{U.compressedTexImage3D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Q(){try{U.texSubImage2D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function o0(){try{U.texSubImage3D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function $0(){try{U.compressedTexSubImage2D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function c0(){try{U.compressedTexSubImage3D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function F0(){try{U.texStorage2D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function s0(){try{U.texStorage3D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function B0(){try{U.texImage2D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function O0(){try{U.texImage3D.apply(U,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function x0(E){v.equals(E)===!1&&(U.scissor(E.x,E.y,E.z,E.w),v.copy(E))}function r0(E){C.equals(E)===!1&&(U.viewport(E.x,E.y,E.z,E.w),C.copy(E))}function G0(E,l0){let Y=o.get(l0);Y===void 0&&(Y=new WeakMap,o.set(l0,Y));let a0=Y.get(E);a0===void 0&&(a0=U.getUniformBlockIndex(l0,E.name),Y.set(E,a0))}function L0(E,l0){let a0=o.get(l0).get(E);c.get(l0)!==a0&&(U.uniformBlockBinding(l0,a0,E.__bindingPointIndex),c.set(l0,a0))}function M0(){U.disable(U.BLEND),U.disable(U.CULL_FACE),U.disable(U.DEPTH_TEST),U.disable(U.POLYGON_OFFSET_FILL),U.disable(U.SCISSOR_TEST),U.disable(U.STENCIL_TEST),U.disable(U.SAMPLE_ALPHA_TO_COVERAGE),U.blendEquation(U.FUNC_ADD),U.blendFunc(U.ONE,U.ZERO),U.blendFuncSeparate(U.ONE,U.ZERO,U.ONE,U.ZERO),U.blendColor(0,0,0,0),U.colorMask(!0,!0,!0,!0),U.clearColor(0,0,0,0),U.depthMask(!0),U.depthFunc(U.LESS),_.setReversed(!1),U.clearDepth(1),U.stencilMask(4294967295),U.stencilFunc(U.ALWAYS,0,4294967295),U.stencilOp(U.KEEP,U.KEEP,U.KEEP),U.clearStencil(0),U.cullFace(U.BACK),U.frontFace(U.CCW),U.polygonOffset(0,0),U.activeTexture(U.TEXTURE0),U.bindFramebuffer(U.FRAMEBUFFER,null),U.bindFramebuffer(U.DRAW_FRAMEBUFFER,null),U.bindFramebuffer(U.READ_FRAMEBUFFER,null),U.useProgram(null),U.lineWidth(1),U.scissor(0,0,U.canvas.width,U.canvas.height),U.viewport(0,0,U.canvas.width,U.canvas.height),n={},e0=null,i0={},d={},r=new WeakMap,h=[],A=null,b=!1,l=null,H=null,T=null,B=null,P=null,K=null,O=null,x=new X0(0,0,0),D=0,I=!1,p=null,G=null,m=null,f=null,F=null,v.set(0,0,U.canvas.width,U.canvas.height),C.set(0,0,U.canvas.width,U.canvas.height),a.reset(),_.reset(),s.reset()}return{buffers:{color:a,depth:_,stencil:s},enable:z,disable:n0,bindFramebuffer:_0,drawBuffers:H0,useProgram:d0,setBlending:u,setMaterial:Ut,setFlipSided:g0,setCullFace:k0,setLineWidth:S0,setPolygonOffset:Y0,setScissorTest:P0,activeTexture:L,bindTexture:S,unbindTexture:q,compressedTexImage2D:t0,compressedTexImage3D:U0,texImage2D:B0,texImage3D:O0,updateUBOMapping:G0,uniformBlockBinding:L0,texStorage2D:F0,texStorage3D:s0,texSubImage2D:Q,texSubImage3D:o0,compressedTexSubImage2D:$0,compressedTexSubImage3D:c0,scissor:x0,viewport:r0,reset:M0}}function Ur(U,t,e,$){let i=eP($);switch(e){case fr:return U*t;case kr:return U*t;case Fr:return U*t*2;case Ga:return U*t/i.components*i.byteLength;case mo:return U*t/i.components*i.byteLength;case Rr:return U*t*2/i.components*i.byteLength;case fo:return U*t*2/i.components*i.byteLength;case Cr:return U*t*3/i.components*i.byteLength;case re:return U*t*4/i.components*i.byteLength;case Co:return U*t*4/i.components*i.byteLength;case D_:case P_:return Math.floor((U+3)/4)*Math.floor((t+3)/4)*8;case T_:case B_:return Math.floor((U+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Kc:return Math.max(U,16)*Math.max(t,8)/4;case pc:case Oc:return Math.max(U,8)*Math.max(t,8)/2;case xc:case Sc:return Math.floor((U+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((U+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((U+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((U+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((U+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((U+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((U+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((U+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((U+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((U+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((U+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((U+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((U+9)/10)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((U+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((U+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((U+11)/12)*Math.floor((t+11)/12)*16;case p_:case Mc:case Vc:return Math.ceil(U/4)*Math.ceil(t/4)*16;case gr:case wc:return Math.ceil(U/4)*Math.ceil(t/4)*8;case qc:case jc:return Math.ceil(U/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eP(U){switch(U){case me:case Xr:return{byteLength:1,components:1};case ra:case Lr:case f$:return{byteLength:2,components:1};case Xo:case Lo:return{byteLength:2,components:4};case K$:case Go:case we:return{byteLength:4,components:1};case mr:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${U}.`)}function UP(U,t,e,$,i,a,_){let s=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new u0,n=new WeakMap,d,r=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,S){return h?new OffscreenCanvas(L,S):Ha("canvas")}function b(L,S,q){let t0=1,U0=P0(L);if((U0.width>q||U0.height>q)&&(t0=q/Math.max(U0.width,U0.height)),t0<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(t0*U0.width),o0=Math.floor(t0*U0.height);d===void 0&&(d=A(Q,o0));let $0=S?A(Q,o0):d;return $0.width=Q,$0.height=o0,$0.getContext("2d").drawImage(L,0,0,Q,o0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U0.width+"x"+U0.height+") to ("+Q+"x"+o0+")."),$0}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U0.width+"x"+U0.height+")."),L;return L}function l(L){return L.generateMipmaps}function H(L){U.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?U.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?U.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?U.TEXTURE_2D_ARRAY:U.TEXTURE_2D}function B(L,S,q,t0,U0=!1){if(L!==null){if(U[L]!==void 0)return U[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=S;if(S===U.RED&&(q===U.FLOAT&&(Q=U.R32F),q===U.HALF_FLOAT&&(Q=U.R16F),q===U.UNSIGNED_BYTE&&(Q=U.R8)),S===U.RED_INTEGER&&(q===U.UNSIGNED_BYTE&&(Q=U.R8UI),q===U.UNSIGNED_SHORT&&(Q=U.R16UI),q===U.UNSIGNED_INT&&(Q=U.R32UI),q===U.BYTE&&(Q=U.R8I),q===U.SHORT&&(Q=U.R16I),q===U.INT&&(Q=U.R32I)),S===U.RG&&(q===U.FLOAT&&(Q=U.RG32F),q===U.HALF_FLOAT&&(Q=U.RG16F),q===U.UNSIGNED_BYTE&&(Q=U.RG8)),S===U.RG_INTEGER&&(q===U.UNSIGNED_BYTE&&(Q=U.RG8UI),q===U.UNSIGNED_SHORT&&(Q=U.RG16UI),q===U.UNSIGNED_INT&&(Q=U.RG32UI),q===U.BYTE&&(Q=U.RG8I),q===U.SHORT&&(Q=U.RG16I),q===U.INT&&(Q=U.RG32I)),S===U.RGB_INTEGER&&(q===U.UNSIGNED_BYTE&&(Q=U.RGB8UI),q===U.UNSIGNED_SHORT&&(Q=U.RGB16UI),q===U.UNSIGNED_INT&&(Q=U.RGB32UI),q===U.BYTE&&(Q=U.RGB8I),q===U.SHORT&&(Q=U.RGB16I),q===U.INT&&(Q=U.RGB32I)),S===U.RGBA_INTEGER&&(q===U.UNSIGNED_BYTE&&(Q=U.RGBA8UI),q===U.UNSIGNED_SHORT&&(Q=U.RGBA16UI),q===U.UNSIGNED_INT&&(Q=U.RGBA32UI),q===U.BYTE&&(Q=U.RGBA8I),q===U.SHORT&&(Q=U.RGBA16I),q===U.INT&&(Q=U.RGBA32I)),S===U.RGB&&q===U.UNSIGNED_INT_5_9_9_9_REV&&(Q=U.RGB9_E5),S===U.RGBA){let o0=U0?$s:et.getTransfer(t0);q===U.FLOAT&&(Q=U.RGBA32F),q===U.HALF_FLOAT&&(Q=U.RGBA16F),q===U.UNSIGNED_BYTE&&(Q=o0===rt?U.SRGB8_ALPHA8:U.RGBA8),q===U.UNSIGNED_SHORT_4_4_4_4&&(Q=U.RGBA4),q===U.UNSIGNED_SHORT_5_5_5_1&&(Q=U.RGB5_A1)}return(Q===U.R16F||Q===U.R32F||Q===U.RG16F||Q===U.RG32F||Q===U.RGBA16F||Q===U.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(L,S){let q;return L?S===null||S===K$||S===Di?q=U.DEPTH24_STENCIL8:S===we?q=U.DEPTH32F_STENCIL8:S===ra&&(q=U.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===K$||S===Di?q=U.DEPTH_COMPONENT24:S===we?q=U.DEPTH_COMPONENT32F:S===ra&&(q=U.DEPTH_COMPONENT16),q}function K(L,S){return l(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==xt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function O(L){let S=L.target;S.removeEventListener("dispose",O),D(S),S.isVideoTexture&&n.delete(S)}function x(L){let S=L.target;S.removeEventListener("dispose",x),p(S)}function D(L){let S=$.get(L);if(S.__webglInit===void 0)return;let q=L.source,t0=r.get(q);if(t0){let U0=t0[S.__cacheKey];U0.usedTimes--,U0.usedTimes===0&&I(L),Object.keys(t0).length===0&&r.delete(q)}$.remove(L)}function I(L){let S=$.get(L);U.deleteTexture(S.__webglTexture);let q=L.source,t0=r.get(q);delete t0[S.__cacheKey],_.memory.textures--}function p(L){let S=$.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),$.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let t0=0;t0<6;t0++){if(Array.isArray(S.__webglFramebuffer[t0]))for(let U0=0;U0<S.__webglFramebuffer[t0].length;U0++)U.deleteFramebuffer(S.__webglFramebuffer[t0][U0]);else U.deleteFramebuffer(S.__webglFramebuffer[t0]);S.__webglDepthbuffer&&U.deleteRenderbuffer(S.__webglDepthbuffer[t0])}else{if(Array.isArray(S.__webglFramebuffer))for(let t0=0;t0<S.__webglFramebuffer.length;t0++)U.deleteFramebuffer(S.__webglFramebuffer[t0]);else U.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&U.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&U.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let t0=0;t0<S.__webglColorRenderbuffer.length;t0++)S.__webglColorRenderbuffer[t0]&&U.deleteRenderbuffer(S.__webglColorRenderbuffer[t0]);S.__webglDepthRenderbuffer&&U.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=L.textures;for(let t0=0,U0=q.length;t0<U0;t0++){let Q=$.get(q[t0]);Q.__webglTexture&&(U.deleteTexture(Q.__webglTexture),_.memory.textures--),$.remove(q[t0])}$.remove(L)}let G=0;function m(){G=0}function f(){let L=G;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),G+=1,L}function F(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function w(L,S){let q=$.get(L);if(L.isVideoTexture&&S0(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){let t0=L.image;if(t0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(t0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(q,L,S);return}}e.bindTexture(U.TEXTURE_2D,q.__webglTexture,U.TEXTURE0+S)}function k(L,S){let q=$.get(L);if(L.version>0&&q.__version!==L.version){C(q,L,S);return}e.bindTexture(U.TEXTURE_2D_ARRAY,q.__webglTexture,U.TEXTURE0+S)}function j(L,S){let q=$.get(L);if(L.version>0&&q.__version!==L.version){C(q,L,S);return}e.bindTexture(U.TEXTURE_3D,q.__webglTexture,U.TEXTURE0+S)}function J(L,S){let q=$.get(L);if(L.version>0&&q.__version!==L.version){W(q,L,S);return}e.bindTexture(U.TEXTURE_CUBE_MAP,q.__webglTexture,U.TEXTURE0+S)}let e0={[$e]:U.REPEAT,[SU]:U.CLAMP_TO_EDGE,[da]:U.MIRRORED_REPEAT},i0={[Yt]:U.NEAREST,[So]:U.NEAREST_MIPMAP_NEAREST,[ci]:U.NEAREST_MIPMAP_LINEAR,[xt]:U.LINEAR,[sa]:U.LINEAR_MIPMAP_NEAREST,[Nt]:U.LINEAR_MIPMAP_LINEAR},A0={[Vh]:U.NEVER,[Yh]:U.ALWAYS,[wh]:U.LESS,[Er]:U.LEQUAL,[qh]:U.EQUAL,[Nh]:U.GEQUAL,[jh]:U.GREATER,[Zh]:U.NOTEQUAL};function R(L,S){if(S.type===we&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xt||S.magFilter===sa||S.magFilter===ci||S.magFilter===Nt||S.minFilter===xt||S.minFilter===sa||S.minFilter===ci||S.minFilter===Nt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),U.texParameteri(L,U.TEXTURE_WRAP_S,e0[S.wrapS]),U.texParameteri(L,U.TEXTURE_WRAP_T,e0[S.wrapT]),(L===U.TEXTURE_3D||L===U.TEXTURE_2D_ARRAY)&&U.texParameteri(L,U.TEXTURE_WRAP_R,e0[S.wrapR]),U.texParameteri(L,U.TEXTURE_MAG_FILTER,i0[S.magFilter]),U.texParameteri(L,U.TEXTURE_MIN_FILTER,i0[S.minFilter]),S.compareFunction&&(U.texParameteri(L,U.TEXTURE_COMPARE_MODE,U.COMPARE_REF_TO_TEXTURE),U.texParameteri(L,U.TEXTURE_COMPARE_FUNC,A0[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yt||S.minFilter!==ci&&S.minFilter!==Nt||S.type===we&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||$.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");U.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),$.get(S).__currentAnisotropy=S.anisotropy}}}function v(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",O));let t0=S.source,U0=r.get(t0);U0===void 0&&(U0={},r.set(t0,U0));let Q=F(S);if(Q!==L.__cacheKey){U0[Q]===void 0&&(U0[Q]={texture:U.createTexture(),usedTimes:0},_.memory.textures++,q=!0),U0[Q].usedTimes++;let o0=U0[L.__cacheKey];o0!==void 0&&(U0[L.__cacheKey].usedTimes--,o0.usedTimes===0&&I(S)),L.__cacheKey=Q,L.__webglTexture=U0[Q].texture}return q}function C(L,S,q){let t0=U.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(t0=U.TEXTURE_2D_ARRAY),S.isData3DTexture&&(t0=U.TEXTURE_3D);let U0=v(L,S),Q=S.source;e.bindTexture(t0,L.__webglTexture,U.TEXTURE0+q);let o0=$.get(Q);if(Q.version!==o0.__version||U0===!0){e.activeTexture(U.TEXTURE0+q);let $0=et.getPrimaries(et.workingColorSpace),c0=S.colorSpace===yU?null:et.getPrimaries(S.colorSpace),F0=S.colorSpace===yU||$0===c0?U.NONE:U.BROWSER_DEFAULT_WEBGL;U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,S.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,S.unpackAlignment),U.pixelStorei(U.UNPACK_COLORSPACE_CONVERSION_WEBGL,F0);let s0=b(S.image,!1,i.maxTextureSize);s0=Y0(S,s0);let B0=a.convert(S.format,S.colorSpace),O0=a.convert(S.type),x0=B(S.internalFormat,B0,O0,S.colorSpace,S.isVideoTexture);R(t0,S);let r0,G0=S.mipmaps,L0=S.isVideoTexture!==!0,M0=o0.__version===void 0||U0===!0,E=Q.dataReady,l0=K(S,s0);if(S.isDepthTexture)x0=P(S.format===Pi,S.type),M0&&(L0?e.texStorage2D(U.TEXTURE_2D,1,x0,s0.width,s0.height):e.texImage2D(U.TEXTURE_2D,0,x0,s0.width,s0.height,0,B0,O0,null));else if(S.isDataTexture)if(G0.length>0){L0&&M0&&e.texStorage2D(U.TEXTURE_2D,l0,x0,G0[0].width,G0[0].height);for(let Y=0,a0=G0.length;Y<a0;Y++)r0=G0[Y],L0?E&&e.texSubImage2D(U.TEXTURE_2D,Y,0,0,r0.width,r0.height,B0,O0,r0.data):e.texImage2D(U.TEXTURE_2D,Y,x0,r0.width,r0.height,0,B0,O0,r0.data);S.generateMipmaps=!1}else L0?(M0&&e.texStorage2D(U.TEXTURE_2D,l0,x0,s0.width,s0.height),E&&e.texSubImage2D(U.TEXTURE_2D,0,0,0,s0.width,s0.height,B0,O0,s0.data)):e.texImage2D(U.TEXTURE_2D,0,x0,s0.width,s0.height,0,B0,O0,s0.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){L0&&M0&&e.texStorage3D(U.TEXTURE_2D_ARRAY,l0,x0,G0[0].width,G0[0].height,s0.depth);for(let Y=0,a0=G0.length;Y<a0;Y++)if(r0=G0[Y],S.format!==re)if(B0!==null)if(L0){if(E)if(S.layerUpdates.size>0){let T0=Ur(r0.width,r0.height,S.format,S.type);for(let D0 of S.layerUpdates){let E0=r0.data.subarray(D0*T0/r0.data.BYTES_PER_ELEMENT,(D0+1)*T0/r0.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(U.TEXTURE_2D_ARRAY,Y,0,0,D0,r0.width,r0.height,1,B0,E0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(U.TEXTURE_2D_ARRAY,Y,0,0,0,r0.width,r0.height,s0.depth,B0,r0.data)}else e.compressedTexImage3D(U.TEXTURE_2D_ARRAY,Y,x0,r0.width,r0.height,s0.depth,0,r0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L0?E&&e.texSubImage3D(U.TEXTURE_2D_ARRAY,Y,0,0,0,r0.width,r0.height,s0.depth,B0,O0,r0.data):e.texImage3D(U.TEXTURE_2D_ARRAY,Y,x0,r0.width,r0.height,s0.depth,0,B0,O0,r0.data)}else{L0&&M0&&e.texStorage2D(U.TEXTURE_2D,l0,x0,G0[0].width,G0[0].height);for(let Y=0,a0=G0.length;Y<a0;Y++)r0=G0[Y],S.format!==re?B0!==null?L0?E&&e.compressedTexSubImage2D(U.TEXTURE_2D,Y,0,0,r0.width,r0.height,B0,r0.data):e.compressedTexImage2D(U.TEXTURE_2D,Y,x0,r0.width,r0.height,0,r0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L0?E&&e.texSubImage2D(U.TEXTURE_2D,Y,0,0,r0.width,r0.height,B0,O0,r0.data):e.texImage2D(U.TEXTURE_2D,Y,x0,r0.width,r0.height,0,B0,O0,r0.data)}else if(S.isDataArrayTexture)if(L0){if(M0&&e.texStorage3D(U.TEXTURE_2D_ARRAY,l0,x0,s0.width,s0.height,s0.depth),E)if(S.layerUpdates.size>0){let Y=Ur(s0.width,s0.height,S.format,S.type);for(let a0 of S.layerUpdates){let T0=s0.data.subarray(a0*Y/s0.data.BYTES_PER_ELEMENT,(a0+1)*Y/s0.data.BYTES_PER_ELEMENT);e.texSubImage3D(U.TEXTURE_2D_ARRAY,0,0,0,a0,s0.width,s0.height,1,B0,O0,T0)}S.clearLayerUpdates()}else e.texSubImage3D(U.TEXTURE_2D_ARRAY,0,0,0,0,s0.width,s0.height,s0.depth,B0,O0,s0.data)}else e.texImage3D(U.TEXTURE_2D_ARRAY,0,x0,s0.width,s0.height,s0.depth,0,B0,O0,s0.data);else if(S.isData3DTexture)L0?(M0&&e.texStorage3D(U.TEXTURE_3D,l0,x0,s0.width,s0.height,s0.depth),E&&e.texSubImage3D(U.TEXTURE_3D,0,0,0,0,s0.width,s0.height,s0.depth,B0,O0,s0.data)):e.texImage3D(U.TEXTURE_3D,0,x0,s0.width,s0.height,s0.depth,0,B0,O0,s0.data);else if(S.isFramebufferTexture){if(M0)if(L0)e.texStorage2D(U.TEXTURE_2D,l0,x0,s0.width,s0.height);else{let Y=s0.width,a0=s0.height;for(let T0=0;T0<l0;T0++)e.texImage2D(U.TEXTURE_2D,T0,x0,Y,a0,0,B0,O0,null),Y>>=1,a0>>=1}}else if(G0.length>0){if(L0&&M0){let Y=P0(G0[0]);e.texStorage2D(U.TEXTURE_2D,l0,x0,Y.width,Y.height)}for(let Y=0,a0=G0.length;Y<a0;Y++)r0=G0[Y],L0?E&&e.texSubImage2D(U.TEXTURE_2D,Y,0,0,B0,O0,r0):e.texImage2D(U.TEXTURE_2D,Y,x0,B0,O0,r0);S.generateMipmaps=!1}else if(L0){if(M0){let Y=P0(s0);e.texStorage2D(U.TEXTURE_2D,l0,x0,Y.width,Y.height)}E&&e.texSubImage2D(U.TEXTURE_2D,0,0,0,B0,O0,s0)}else e.texImage2D(U.TEXTURE_2D,0,x0,B0,O0,s0);l(S)&&H(t0),o0.__version=Q.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function W(L,S,q){if(S.image.length!==6)return;let t0=v(L,S),U0=S.source;e.bindTexture(U.TEXTURE_CUBE_MAP,L.__webglTexture,U.TEXTURE0+q);let Q=$.get(U0);if(U0.version!==Q.__version||t0===!0){e.activeTexture(U.TEXTURE0+q);let o0=et.getPrimaries(et.workingColorSpace),$0=S.colorSpace===yU?null:et.getPrimaries(S.colorSpace),c0=S.colorSpace===yU||o0===$0?U.NONE:U.BROWSER_DEFAULT_WEBGL;U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,S.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,S.unpackAlignment),U.pixelStorei(U.UNPACK_COLORSPACE_CONVERSION_WEBGL,c0);let F0=S.isCompressedTexture||S.image[0].isCompressedTexture,s0=S.image[0]&&S.image[0].isDataTexture,B0=[];for(let a0=0;a0<6;a0++)!F0&&!s0?B0[a0]=b(S.image[a0],!0,i.maxCubemapSize):B0[a0]=s0?S.image[a0].image:S.image[a0],B0[a0]=Y0(S,B0[a0]);let O0=B0[0],x0=a.convert(S.format,S.colorSpace),r0=a.convert(S.type),G0=B(S.internalFormat,x0,r0,S.colorSpace),L0=S.isVideoTexture!==!0,M0=Q.__version===void 0||t0===!0,E=U0.dataReady,l0=K(S,O0);R(U.TEXTURE_CUBE_MAP,S);let Y;if(F0){L0&&M0&&e.texStorage2D(U.TEXTURE_CUBE_MAP,l0,G0,O0.width,O0.height);for(let a0=0;a0<6;a0++){Y=B0[a0].mipmaps;for(let T0=0;T0<Y.length;T0++){let D0=Y[T0];S.format!==re?x0!==null?L0?E&&e.compressedTexSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0,0,0,D0.width,D0.height,x0,D0.data):e.compressedTexImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0,G0,D0.width,D0.height,0,D0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L0?E&&e.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0,0,0,D0.width,D0.height,x0,r0,D0.data):e.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0,G0,D0.width,D0.height,0,x0,r0,D0.data)}}}else{if(Y=S.mipmaps,L0&&M0){Y.length>0&&l0++;let a0=P0(B0[0]);e.texStorage2D(U.TEXTURE_CUBE_MAP,l0,G0,a0.width,a0.height)}for(let a0=0;a0<6;a0++)if(s0){L0?E&&e.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,0,0,0,B0[a0].width,B0[a0].height,x0,r0,B0[a0].data):e.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,0,G0,B0[a0].width,B0[a0].height,0,x0,r0,B0[a0].data);for(let T0=0;T0<Y.length;T0++){let E0=Y[T0].image[a0].image;L0?E&&e.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0+1,0,0,E0.width,E0.height,x0,r0,E0.data):e.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0+1,G0,E0.width,E0.height,0,x0,r0,E0.data)}}else{L0?E&&e.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,0,0,0,x0,r0,B0[a0]):e.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,0,G0,x0,r0,B0[a0]);for(let T0=0;T0<Y.length;T0++){let D0=Y[T0];L0?E&&e.texSubImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0+1,0,0,x0,r0,D0.image[a0]):e.texImage2D(U.TEXTURE_CUBE_MAP_POSITIVE_X+a0,T0+1,G0,x0,r0,D0.image[a0])}}}l(S)&&H(U.TEXTURE_CUBE_MAP),Q.__version=U0.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function y(L,S,q,t0,U0,Q){let o0=a.convert(q.format,q.colorSpace),$0=a.convert(q.type),c0=B(q.internalFormat,o0,$0,q.colorSpace),F0=$.get(S),s0=$.get(q);if(s0.__renderTarget=S,!F0.__hasExternalTextures){let B0=Math.max(1,S.width>>Q),O0=Math.max(1,S.height>>Q);U0===U.TEXTURE_3D||U0===U.TEXTURE_2D_ARRAY?e.texImage3D(U0,Q,c0,B0,O0,S.depth,0,o0,$0,null):e.texImage2D(U0,Q,c0,B0,O0,0,o0,$0,null)}e.bindFramebuffer(U.FRAMEBUFFER,L),k0(S)?s.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,t0,U0,s0.__webglTexture,0,g0(S)):(U0===U.TEXTURE_2D||U0>=U.TEXTURE_CUBE_MAP_POSITIVE_X&&U0<=U.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&U.framebufferTexture2D(U.FRAMEBUFFER,t0,U0,s0.__webglTexture,Q),e.bindFramebuffer(U.FRAMEBUFFER,null)}function z(L,S,q){if(U.bindRenderbuffer(U.RENDERBUFFER,L),S.depthBuffer){let t0=S.depthTexture,U0=t0&&t0.isDepthTexture?t0.type:null,Q=P(S.stencilBuffer,U0),o0=S.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,$0=g0(S);k0(S)?s.renderbufferStorageMultisampleEXT(U.RENDERBUFFER,$0,Q,S.width,S.height):q?U.renderbufferStorageMultisample(U.RENDERBUFFER,$0,Q,S.width,S.height):U.renderbufferStorage(U.RENDERBUFFER,Q,S.width,S.height),U.framebufferRenderbuffer(U.FRAMEBUFFER,o0,U.RENDERBUFFER,L)}else{let t0=S.textures;for(let U0=0;U0<t0.length;U0++){let Q=t0[U0],o0=a.convert(Q.format,Q.colorSpace),$0=a.convert(Q.type),c0=B(Q.internalFormat,o0,$0,Q.colorSpace),F0=g0(S);q&&k0(S)===!1?U.renderbufferStorageMultisample(U.RENDERBUFFER,F0,c0,S.width,S.height):k0(S)?s.renderbufferStorageMultisampleEXT(U.RENDERBUFFER,F0,c0,S.width,S.height):U.renderbufferStorage(U.RENDERBUFFER,c0,S.width,S.height)}}U.bindRenderbuffer(U.RENDERBUFFER,null)}function n0(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(U.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let t0=$.get(S.depthTexture);t0.__renderTarget=S,(!t0.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),w(S.depthTexture,0);let U0=t0.__webglTexture,Q=g0(S);if(S.depthTexture.format===ri)k0(S)?s.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,U.DEPTH_ATTACHMENT,U.TEXTURE_2D,U0,0,Q):U.framebufferTexture2D(U.FRAMEBUFFER,U.DEPTH_ATTACHMENT,U.TEXTURE_2D,U0,0);else if(S.depthTexture.format===Pi)k0(S)?s.framebufferTexture2DMultisampleEXT(U.FRAMEBUFFER,U.DEPTH_STENCIL_ATTACHMENT,U.TEXTURE_2D,U0,0,Q):U.framebufferTexture2D(U.FRAMEBUFFER,U.DEPTH_STENCIL_ATTACHMENT,U.TEXTURE_2D,U0,0);else throw new Error("Unknown depthTexture format")}function _0(L){let S=$.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let t0=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),t0){let U0=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,t0.removeEventListener("dispose",U0)};t0.addEventListener("dispose",U0),S.__depthDisposeCallback=U0}S.__boundDepthTexture=t0}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");n0(S.__webglFramebuffer,L)}else if(q){S.__webglDepthbuffer=[];for(let t0=0;t0<6;t0++)if(e.bindFramebuffer(U.FRAMEBUFFER,S.__webglFramebuffer[t0]),S.__webglDepthbuffer[t0]===void 0)S.__webglDepthbuffer[t0]=U.createRenderbuffer(),z(S.__webglDepthbuffer[t0],L,!1);else{let U0=L.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[t0];U.bindRenderbuffer(U.RENDERBUFFER,Q),U.framebufferRenderbuffer(U.FRAMEBUFFER,U0,U.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(U.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=U.createRenderbuffer(),z(S.__webglDepthbuffer,L,!1);else{let t0=L.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,U0=S.__webglDepthbuffer;U.bindRenderbuffer(U.RENDERBUFFER,U0),U.framebufferRenderbuffer(U.FRAMEBUFFER,t0,U.RENDERBUFFER,U0)}e.bindFramebuffer(U.FRAMEBUFFER,null)}function H0(L,S,q){let t0=$.get(L);S!==void 0&&y(t0.__webglFramebuffer,L,L.texture,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,0),q!==void 0&&_0(L)}function d0(L){let S=L.texture,q=$.get(L),t0=$.get(S);L.addEventListener("dispose",x);let U0=L.textures,Q=L.isWebGLCubeRenderTarget===!0,o0=U0.length>1;if(o0||(t0.__webglTexture===void 0&&(t0.__webglTexture=U.createTexture()),t0.__version=S.version,_.memory.textures++),Q){q.__webglFramebuffer=[];for(let $0=0;$0<6;$0++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[$0]=[];for(let c0=0;c0<S.mipmaps.length;c0++)q.__webglFramebuffer[$0][c0]=U.createFramebuffer()}else q.__webglFramebuffer[$0]=U.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let $0=0;$0<S.mipmaps.length;$0++)q.__webglFramebuffer[$0]=U.createFramebuffer()}else q.__webglFramebuffer=U.createFramebuffer();if(o0)for(let $0=0,c0=U0.length;$0<c0;$0++){let F0=$.get(U0[$0]);F0.__webglTexture===void 0&&(F0.__webglTexture=U.createTexture(),_.memory.textures++)}if(L.samples>0&&k0(L)===!1){q.__webglMultisampledFramebuffer=U.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(U.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let $0=0;$0<U0.length;$0++){let c0=U0[$0];q.__webglColorRenderbuffer[$0]=U.createRenderbuffer(),U.bindRenderbuffer(U.RENDERBUFFER,q.__webglColorRenderbuffer[$0]);let F0=a.convert(c0.format,c0.colorSpace),s0=a.convert(c0.type),B0=B(c0.internalFormat,F0,s0,c0.colorSpace,L.isXRRenderTarget===!0),O0=g0(L);U.renderbufferStorageMultisample(U.RENDERBUFFER,O0,B0,L.width,L.height),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+$0,U.RENDERBUFFER,q.__webglColorRenderbuffer[$0])}U.bindRenderbuffer(U.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=U.createRenderbuffer(),z(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(U.FRAMEBUFFER,null)}}if(Q){e.bindTexture(U.TEXTURE_CUBE_MAP,t0.__webglTexture),R(U.TEXTURE_CUBE_MAP,S);for(let $0=0;$0<6;$0++)if(S.mipmaps&&S.mipmaps.length>0)for(let c0=0;c0<S.mipmaps.length;c0++)y(q.__webglFramebuffer[$0][c0],L,S,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$0,c0);else y(q.__webglFramebuffer[$0],L,S,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+$0,0);l(S)&&H(U.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(o0){for(let $0=0,c0=U0.length;$0<c0;$0++){let F0=U0[$0],s0=$.get(F0);e.bindTexture(U.TEXTURE_2D,s0.__webglTexture),R(U.TEXTURE_2D,F0),y(q.__webglFramebuffer,L,F0,U.COLOR_ATTACHMENT0+$0,U.TEXTURE_2D,0),l(F0)&&H(U.TEXTURE_2D)}e.unbindTexture()}else{let $0=U.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($0=L.isWebGL3DRenderTarget?U.TEXTURE_3D:U.TEXTURE_2D_ARRAY),e.bindTexture($0,t0.__webglTexture),R($0,S),S.mipmaps&&S.mipmaps.length>0)for(let c0=0;c0<S.mipmaps.length;c0++)y(q.__webglFramebuffer[c0],L,S,U.COLOR_ATTACHMENT0,$0,c0);else y(q.__webglFramebuffer,L,S,U.COLOR_ATTACHMENT0,$0,0);l(S)&&H($0),e.unbindTexture()}L.depthBuffer&&_0(L)}function b0(L){let S=L.textures;for(let q=0,t0=S.length;q<t0;q++){let U0=S[q];if(l(U0)){let Q=T(L),o0=$.get(U0).__webglTexture;e.bindTexture(Q,o0),H(Q),e.unbindTexture()}}}let Q0=[],u=[];function Ut(L){if(L.samples>0){if(k0(L)===!1){let S=L.textures,q=L.width,t0=L.height,U0=U.COLOR_BUFFER_BIT,Q=L.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT,o0=$.get(L),$0=S.length>1;if($0)for(let c0=0;c0<S.length;c0++)e.bindFramebuffer(U.FRAMEBUFFER,o0.__webglMultisampledFramebuffer),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+c0,U.RENDERBUFFER,null),e.bindFramebuffer(U.FRAMEBUFFER,o0.__webglFramebuffer),U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0+c0,U.TEXTURE_2D,null,0);e.bindFramebuffer(U.READ_FRAMEBUFFER,o0.__webglMultisampledFramebuffer),e.bindFramebuffer(U.DRAW_FRAMEBUFFER,o0.__webglFramebuffer);for(let c0=0;c0<S.length;c0++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(U0|=U.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(U0|=U.STENCIL_BUFFER_BIT)),$0){U.framebufferRenderbuffer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.RENDERBUFFER,o0.__webglColorRenderbuffer[c0]);let F0=$.get(S[c0]).__webglTexture;U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,F0,0)}U.blitFramebuffer(0,0,q,t0,0,0,q,t0,U0,U.NEAREST),c===!0&&(Q0.length=0,u.length=0,Q0.push(U.COLOR_ATTACHMENT0+c0),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q0.push(Q),u.push(Q),U.invalidateFramebuffer(U.DRAW_FRAMEBUFFER,u)),U.invalidateFramebuffer(U.READ_FRAMEBUFFER,Q0))}if(e.bindFramebuffer(U.READ_FRAMEBUFFER,null),e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null),$0)for(let c0=0;c0<S.length;c0++){e.bindFramebuffer(U.FRAMEBUFFER,o0.__webglMultisampledFramebuffer),U.framebufferRenderbuffer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+c0,U.RENDERBUFFER,o0.__webglColorRenderbuffer[c0]);let F0=$.get(S[c0]).__webglTexture;e.bindFramebuffer(U.FRAMEBUFFER,o0.__webglFramebuffer),U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0+c0,U.TEXTURE_2D,F0,0)}e.bindFramebuffer(U.DRAW_FRAMEBUFFER,o0.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let S=L.stencilBuffer?U.DEPTH_STENCIL_ATTACHMENT:U.DEPTH_ATTACHMENT;U.invalidateFramebuffer(U.DRAW_FRAMEBUFFER,[S])}}}function g0(L){return Math.min(i.maxSamples,L.samples)}function k0(L){let S=$.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function S0(L){let S=_.render.frame;n.get(L)!==S&&(n.set(L,S),L.update())}function Y0(L,S){let q=L.colorSpace,t0=L.format,U0=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==vt&&q!==yU&&(et.getTransfer(q)===rt?(t0!==re||U0!==me)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function P0(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(o.width=L.naturalWidth||L.width,o.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(o.width=L.displayWidth,o.height=L.displayHeight):(o.width=L.width,o.height=L.height),o}this.allocateTextureUnit=f,this.resetTextureUnits=m,this.setTexture2D=w,this.setTexture2DArray=k,this.setTexture3D=j,this.setTextureCube=J,this.rebindTextures=H0,this.setupRenderTarget=d0,this.updateRenderTargetMipmap=b0,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=_0,this.setupFrameBufferTexture=y,this.useMultisampledRTT=k0}function $P(U,t){function e($,i=yU){let a,_=et.getTransfer(i);if($===me)return U.UNSIGNED_BYTE;if($===Xo)return U.UNSIGNED_SHORT_4_4_4_4;if($===Lo)return U.UNSIGNED_SHORT_5_5_5_1;if($===mr)return U.UNSIGNED_INT_5_9_9_9_REV;if($===Xr)return U.BYTE;if($===Lr)return U.SHORT;if($===ra)return U.UNSIGNED_SHORT;if($===Go)return U.INT;if($===K$)return U.UNSIGNED_INT;if($===we)return U.FLOAT;if($===f$)return U.HALF_FLOAT;if($===fr)return U.ALPHA;if($===Cr)return U.RGB;if($===re)return U.RGBA;if($===kr)return U.LUMINANCE;if($===Fr)return U.LUMINANCE_ALPHA;if($===ri)return U.DEPTH_COMPONENT;if($===Pi)return U.DEPTH_STENCIL;if($===Ga)return U.RED;if($===mo)return U.RED_INTEGER;if($===Rr)return U.RG;if($===fo)return U.RG_INTEGER;if($===Co)return U.RGBA_INTEGER;if($===D_||$===P_||$===T_||$===B_)if(_===rt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if($===D_)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===P_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===T_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===B_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if($===D_)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===P_)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===T_)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===B_)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===pc||$===Ic||$===Oc||$===Kc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if($===pc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===Ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===Oc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===Kc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===xc||$===Sc||$===Gc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if($===xc||$===Sc)return _===rt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if($===Gc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===Xc||$===Lc||$===mc||$===fc||$===Cc||$===kc||$===Fc||$===Rc||$===gc||$===uc||$===Ec||$===Jc||$===Qc||$===Wc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if($===Xc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===Lc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===mc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===fc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===Cc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===kc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===Fc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===Rc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===gc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===uc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===Ec)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===Jc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===Qc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===Wc)return _===rt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===p_||$===Mc||$===Vc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if($===p_)return _===rt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===Mc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===Vc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===gr||$===wc||$===qc||$===jc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if($===p_)return a.COMPRESSED_RED_RGTC1_EXT;if($===wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===jc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return $===Di?U.UNSIGNED_INT_24_8:U[$]!==void 0?U[$]:null}return{convert:e}}var _o=class extends Ft{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jt=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},iP={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new g,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new g),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new g,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new g),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let $ of t.hand.values())this._getHandJoint(e,$)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,$){let i=null,a=null,_=null,s=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){_=!0;for(let b of t.hand.values()){let l=e.getJointPose(b,$),H=this._getHandJoint(o,b);l!==null&&(H.matrix.fromArray(l.transform.matrix),H.matrix.decompose(H.position,H.rotation,H.scale),H.matrixWorldNeedsUpdate=!0,H.jointRadius=l.radius),H.visible=l!==null}let n=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],r=n.position.distanceTo(d.position),h=.02,A=.005;o.inputState.pinching&&r>h+A?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&r<=h-A&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,$),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(i=e.getPose(t.targetRaySpace,$),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(iP)))}return s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),o!==null&&(o.visible=_!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let $=new Jt;$.matrixAutoUpdate=!1,$.visible=!1,t.joints[e.jointName]=$,t.add($)}return t.joints[e.jointName]}},aP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_P=`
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

}`,so=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,$){if(this.texture===null){let i=new Vt,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=$.depthNear||e.depthFar!=$.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,$=new wt({vertexShader:aP,fragmentShader:_P,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z0(new Ze(20,20),$)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},co=class extends U${constructor(t,e){super();let $=this,i=null,a=1,_=null,s="local-floor",c=1,o=null,n=null,d=null,r=null,h=null,A=null,b=new so,l=e.getContextAttributes(),H=null,T=null,B=[],P=[],K=new u0,O=null,x=new Ft;x.viewport=new y0;let D=new Ft;D.viewport=new y0;let I=[x,D],p=new _o,G=null,m=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let W=B[C];return W===void 0&&(W=new na,B[C]=W),W.getTargetRaySpace()},this.getControllerGrip=function(C){let W=B[C];return W===void 0&&(W=new na,B[C]=W),W.getGripSpace()},this.getHand=function(C){let W=B[C];return W===void 0&&(W=new na,B[C]=W),W.getHandSpace()};function f(C){let W=P.indexOf(C.inputSource);if(W===-1)return;let y=B[W];y!==void 0&&(y.update(C.inputSource,C.frame,o||_),y.dispatchEvent({type:C.type,data:C.inputSource}))}function F(){i.removeEventListener("select",f),i.removeEventListener("selectstart",f),i.removeEventListener("selectend",f),i.removeEventListener("squeeze",f),i.removeEventListener("squeezestart",f),i.removeEventListener("squeezeend",f),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",w);for(let C=0;C<B.length;C++){let W=P[C];W!==null&&(P[C]=null,B[C].disconnect(W))}G=null,m=null,b.reset(),t.setRenderTarget(H),h=null,r=null,d=null,i=null,T=null,v.stop(),$.isPresenting=!1,t.setPixelRatio(O),t.setSize(K.width,K.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){a=C,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){s=C,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||_},this.setReferenceSpace=function(C){o=C},this.getBaseLayer=function(){return r!==null?r:h},this.getBinding=function(){return d},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(C){if(i=C,i!==null){if(H=t.getRenderTarget(),i.addEventListener("select",f),i.addEventListener("selectstart",f),i.addEventListener("selectend",f),i.addEventListener("squeeze",f),i.addEventListener("squeezestart",f),i.addEventListener("squeezeend",f),i.addEventListener("end",F),i.addEventListener("inputsourceschange",w),l.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(K),i.renderState.layers===void 0){let W={antialias:l.antialias,alpha:!0,depth:l.depth,stencil:l.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,e,W),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),T=new je(h.framebufferWidth,h.framebufferHeight,{format:re,type:me,colorSpace:t.outputColorSpace,stencilBuffer:l.stencil})}else{let W=null,y=null,z=null;l.depth&&(z=l.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=l.stencil?Pi:ri,y=l.stencil?Di:K$);let n0={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:a};d=new XRWebGLBinding(i,e),r=d.createProjectionLayer(n0),i.updateRenderState({layers:[r]}),t.setPixelRatio(1),t.setSize(r.textureWidth,r.textureHeight,!1),T=new je(r.textureWidth,r.textureHeight,{format:re,type:me,depthTexture:new Oi(r.textureWidth,r.textureHeight,y,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:l.stencil,colorSpace:t.outputColorSpace,samples:l.antialias?4:0,resolveDepthBuffer:r.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),o=null,_=await i.requestReferenceSpace(s),v.setContext(i),v.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function w(C){for(let W=0;W<C.removed.length;W++){let y=C.removed[W],z=P.indexOf(y);z>=0&&(P[z]=null,B[z].disconnect(y))}for(let W=0;W<C.added.length;W++){let y=C.added[W],z=P.indexOf(y);if(z===-1){for(let _0=0;_0<B.length;_0++)if(_0>=P.length){P.push(y),z=_0;break}else if(P[_0]===null){P[_0]=y,z=_0;break}if(z===-1)break}let n0=B[z];n0&&n0.connect(y)}}let k=new g,j=new g;function J(C,W,y){k.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(y.matrixWorld);let z=k.distanceTo(j),n0=W.projectionMatrix.elements,_0=y.projectionMatrix.elements,H0=n0[14]/(n0[10]-1),d0=n0[14]/(n0[10]+1),b0=(n0[9]+1)/n0[5],Q0=(n0[9]-1)/n0[5],u=(n0[8]-1)/n0[0],Ut=(_0[8]+1)/_0[0],g0=H0*u,k0=H0*Ut,S0=z/(-u+Ut),Y0=S0*-u;if(W.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Y0),C.translateZ(S0),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),n0[10]===-1)C.projectionMatrix.copy(W.projectionMatrix),C.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let P0=H0+S0,L=d0+S0,S=g0-Y0,q=k0+(z-Y0),t0=b0*d0/L*P0,U0=Q0*d0/L*P0;C.projectionMatrix.makePerspective(S,q,t0,U0,P0,L),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function e0(C,W){W===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(W.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(i===null)return;let W=C.near,y=C.far;b.texture!==null&&(b.depthNear>0&&(W=b.depthNear),b.depthFar>0&&(y=b.depthFar)),p.near=D.near=x.near=W,p.far=D.far=x.far=y,(G!==p.near||m!==p.far)&&(i.updateRenderState({depthNear:p.near,depthFar:p.far}),G=p.near,m=p.far),x.layers.mask=C.layers.mask|2,D.layers.mask=C.layers.mask|4,p.layers.mask=x.layers.mask|D.layers.mask;let z=C.parent,n0=p.cameras;e0(p,z);for(let _0=0;_0<n0.length;_0++)e0(n0[_0],z);n0.length===2?J(p,x,D):p.projectionMatrix.copy(x.projectionMatrix),i0(C,p,z)};function i0(C,W,y){y===null?C.matrix.copy(W.matrixWorld):(C.matrix.copy(y.matrixWorld),C.matrix.invert(),C.matrix.multiply(W.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(W.projectionMatrix),C.projectionMatrixInverse.copy(W.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=pi*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return p},this.getFoveation=function(){if(!(r===null&&h===null))return c},this.setFoveation=function(C){c=C,r!==null&&(r.fixedFoveation=C),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=C)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(p)};let A0=null;function R(C,W){if(n=W.getViewerPose(o||_),A=W,n!==null){let y=n.views;h!==null&&(t.setRenderTargetFramebuffer(T,h.framebuffer),t.setRenderTarget(T));let z=!1;y.length!==p.cameras.length&&(p.cameras.length=0,z=!0);for(let _0=0;_0<y.length;_0++){let H0=y[_0],d0=null;if(h!==null)d0=h.getViewport(H0);else{let Q0=d.getViewSubImage(r,H0);d0=Q0.viewport,_0===0&&(t.setRenderTargetTextures(T,Q0.colorTexture,r.ignoreDepthValues?void 0:Q0.depthStencilTexture),t.setRenderTarget(T))}let b0=I[_0];b0===void 0&&(b0=new Ft,b0.layers.enable(_0),b0.viewport=new y0,I[_0]=b0),b0.matrix.fromArray(H0.transform.matrix),b0.matrix.decompose(b0.position,b0.quaternion,b0.scale),b0.projectionMatrix.fromArray(H0.projectionMatrix),b0.projectionMatrixInverse.copy(b0.projectionMatrix).invert(),b0.viewport.set(d0.x,d0.y,d0.width,d0.height),_0===0&&(p.matrix.copy(b0.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale)),z===!0&&p.cameras.push(b0)}let n0=i.enabledFeatures;if(n0&&n0.includes("depth-sensing")){let _0=d.getDepthInformation(y[0]);_0&&_0.isValid&&_0.texture&&b.init(t,_0,i.renderState)}}for(let y=0;y<B.length;y++){let z=P[y],n0=B[y];z!==null&&n0!==void 0&&n0.update(z,W,o||_)}A0&&A0(C,W),W.detectedPlanes&&$.dispatchEvent({type:"planesdetected",data:W}),A=null}let v=new Mr;v.setAnimationLoop(R),this.setAnimationLoop=function(C){A0=C},this.dispose=function(){}}},T$=new Ce,sP=new V0;function cP(U,t){function e(l,H){l.matrixAutoUpdate===!0&&l.updateMatrix(),H.value.copy(l.matrix)}function $(l,H){H.color.getRGB(l.fogColor.value,Wr(U)),H.isFog?(l.fogNear.value=H.near,l.fogFar.value=H.far):H.isFogExp2&&(l.fogDensity.value=H.density)}function i(l,H,T,B,P){H.isMeshBasicMaterial||H.isMeshLambertMaterial?a(l,H):H.isMeshToonMaterial?(a(l,H),d(l,H)):H.isMeshPhongMaterial?(a(l,H),n(l,H)):H.isMeshStandardMaterial?(a(l,H),r(l,H),H.isMeshPhysicalMaterial&&h(l,H,P)):H.isMeshMatcapMaterial?(a(l,H),A(l,H)):H.isMeshDepthMaterial?a(l,H):H.isMeshDistanceMaterial?(a(l,H),b(l,H)):H.isMeshNormalMaterial?a(l,H):H.isLineBasicMaterial?(_(l,H),H.isLineDashedMaterial&&s(l,H)):H.isPointsMaterial?c(l,H,T,B):H.isSpriteMaterial?o(l,H):H.isShadowMaterial?(l.color.value.copy(H.color),l.opacity.value=H.opacity):H.isShaderMaterial&&(H.uniformsNeedUpdate=!1)}function a(l,H){l.opacity.value=H.opacity,H.color&&l.diffuse.value.copy(H.color),H.emissive&&l.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity),H.map&&(l.map.value=H.map,e(H.map,l.mapTransform)),H.alphaMap&&(l.alphaMap.value=H.alphaMap,e(H.alphaMap,l.alphaMapTransform)),H.bumpMap&&(l.bumpMap.value=H.bumpMap,e(H.bumpMap,l.bumpMapTransform),l.bumpScale.value=H.bumpScale,H.side===He&&(l.bumpScale.value*=-1)),H.normalMap&&(l.normalMap.value=H.normalMap,e(H.normalMap,l.normalMapTransform),l.normalScale.value.copy(H.normalScale),H.side===He&&l.normalScale.value.negate()),H.displacementMap&&(l.displacementMap.value=H.displacementMap,e(H.displacementMap,l.displacementMapTransform),l.displacementScale.value=H.displacementScale,l.displacementBias.value=H.displacementBias),H.emissiveMap&&(l.emissiveMap.value=H.emissiveMap,e(H.emissiveMap,l.emissiveMapTransform)),H.specularMap&&(l.specularMap.value=H.specularMap,e(H.specularMap,l.specularMapTransform)),H.alphaTest>0&&(l.alphaTest.value=H.alphaTest);let T=t.get(H),B=T.envMap,P=T.envMapRotation;B&&(l.envMap.value=B,T$.copy(P),T$.x*=-1,T$.y*=-1,T$.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(T$.y*=-1,T$.z*=-1),l.envMapRotation.value.setFromMatrix4(sP.makeRotationFromEuler(T$)),l.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,l.reflectivity.value=H.reflectivity,l.ior.value=H.ior,l.refractionRatio.value=H.refractionRatio),H.lightMap&&(l.lightMap.value=H.lightMap,l.lightMapIntensity.value=H.lightMapIntensity,e(H.lightMap,l.lightMapTransform)),H.aoMap&&(l.aoMap.value=H.aoMap,l.aoMapIntensity.value=H.aoMapIntensity,e(H.aoMap,l.aoMapTransform))}function _(l,H){l.diffuse.value.copy(H.color),l.opacity.value=H.opacity,H.map&&(l.map.value=H.map,e(H.map,l.mapTransform))}function s(l,H){l.dashSize.value=H.dashSize,l.totalSize.value=H.dashSize+H.gapSize,l.scale.value=H.scale}function c(l,H,T,B){l.diffuse.value.copy(H.color),l.opacity.value=H.opacity,l.size.value=H.size*T,l.scale.value=B*.5,H.map&&(l.map.value=H.map,e(H.map,l.uvTransform)),H.alphaMap&&(l.alphaMap.value=H.alphaMap,e(H.alphaMap,l.alphaMapTransform)),H.alphaTest>0&&(l.alphaTest.value=H.alphaTest)}function o(l,H){l.diffuse.value.copy(H.color),l.opacity.value=H.opacity,l.rotation.value=H.rotation,H.map&&(l.map.value=H.map,e(H.map,l.mapTransform)),H.alphaMap&&(l.alphaMap.value=H.alphaMap,e(H.alphaMap,l.alphaMapTransform)),H.alphaTest>0&&(l.alphaTest.value=H.alphaTest)}function n(l,H){l.specular.value.copy(H.specular),l.shininess.value=Math.max(H.shininess,1e-4)}function d(l,H){H.gradientMap&&(l.gradientMap.value=H.gradientMap)}function r(l,H){l.metalness.value=H.metalness,H.metalnessMap&&(l.metalnessMap.value=H.metalnessMap,e(H.metalnessMap,l.metalnessMapTransform)),l.roughness.value=H.roughness,H.roughnessMap&&(l.roughnessMap.value=H.roughnessMap,e(H.roughnessMap,l.roughnessMapTransform)),H.envMap&&(l.envMapIntensity.value=H.envMapIntensity)}function h(l,H,T){l.ior.value=H.ior,H.sheen>0&&(l.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),l.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap&&(l.sheenColorMap.value=H.sheenColorMap,e(H.sheenColorMap,l.sheenColorMapTransform)),H.sheenRoughnessMap&&(l.sheenRoughnessMap.value=H.sheenRoughnessMap,e(H.sheenRoughnessMap,l.sheenRoughnessMapTransform))),H.clearcoat>0&&(l.clearcoat.value=H.clearcoat,l.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap&&(l.clearcoatMap.value=H.clearcoatMap,e(H.clearcoatMap,l.clearcoatMapTransform)),H.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,e(H.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),H.clearcoatNormalMap&&(l.clearcoatNormalMap.value=H.clearcoatNormalMap,e(H.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===He&&l.clearcoatNormalScale.value.negate())),H.dispersion>0&&(l.dispersion.value=H.dispersion),H.iridescence>0&&(l.iridescence.value=H.iridescence,l.iridescenceIOR.value=H.iridescenceIOR,l.iridescenceThicknessMinimum.value=H.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=H.iridescenceThicknessRange[1],H.iridescenceMap&&(l.iridescenceMap.value=H.iridescenceMap,e(H.iridescenceMap,l.iridescenceMapTransform)),H.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=H.iridescenceThicknessMap,e(H.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),H.transmission>0&&(l.transmission.value=H.transmission,l.transmissionSamplerMap.value=T.texture,l.transmissionSamplerSize.value.set(T.width,T.height),H.transmissionMap&&(l.transmissionMap.value=H.transmissionMap,e(H.transmissionMap,l.transmissionMapTransform)),l.thickness.value=H.thickness,H.thicknessMap&&(l.thicknessMap.value=H.thicknessMap,e(H.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=H.attenuationDistance,l.attenuationColor.value.copy(H.attenuationColor)),H.anisotropy>0&&(l.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap&&(l.anisotropyMap.value=H.anisotropyMap,e(H.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=H.specularIntensity,l.specularColor.value.copy(H.specularColor),H.specularColorMap&&(l.specularColorMap.value=H.specularColorMap,e(H.specularColorMap,l.specularColorMapTransform)),H.specularIntensityMap&&(l.specularIntensityMap.value=H.specularIntensityMap,e(H.specularIntensityMap,l.specularIntensityMapTransform))}function A(l,H){H.matcap&&(l.matcap.value=H.matcap)}function b(l,H){let T=t.get(H).light;l.referencePosition.value.setFromMatrixPosition(T.matrixWorld),l.nearDistance.value=T.shadow.camera.near,l.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:i}}function oP(U,t,e,$){let i={},a={},_=[],s=U.getParameter(U.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,B){let P=B.program;$.uniformBlockBinding(T,P)}function o(T,B){let P=i[T.id];P===void 0&&(A(T),P=n(T),i[T.id]=P,T.addEventListener("dispose",l));let K=B.program;$.updateUBOMapping(T,K);let O=t.render.frame;a[T.id]!==O&&(r(T),a[T.id]=O)}function n(T){let B=d();T.__bindingPointIndex=B;let P=U.createBuffer(),K=T.__size,O=T.usage;return U.bindBuffer(U.UNIFORM_BUFFER,P),U.bufferData(U.UNIFORM_BUFFER,K,O),U.bindBuffer(U.UNIFORM_BUFFER,null),U.bindBufferBase(U.UNIFORM_BUFFER,B,P),P}function d(){for(let T=0;T<s;T++)if(_.indexOf(T)===-1)return _.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function r(T){let B=i[T.id],P=T.uniforms,K=T.__cache;U.bindBuffer(U.UNIFORM_BUFFER,B);for(let O=0,x=P.length;O<x;O++){let D=Array.isArray(P[O])?P[O]:[P[O]];for(let I=0,p=D.length;I<p;I++){let G=D[I];if(h(G,O,I,K)===!0){let m=G.__offset,f=Array.isArray(G.value)?G.value:[G.value],F=0;for(let w=0;w<f.length;w++){let k=f[w],j=b(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,U.bufferSubData(U.UNIFORM_BUFFER,m+F,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}U.bufferSubData(U.UNIFORM_BUFFER,m,G.__data)}}}U.bindBuffer(U.UNIFORM_BUFFER,null)}function h(T,B,P,K){let O=T.value,x=B+"_"+P;if(K[x]===void 0)return typeof O=="number"||typeof O=="boolean"?K[x]=O:K[x]=O.clone(),!0;{let D=K[x];if(typeof O=="number"||typeof O=="boolean"){if(D!==O)return K[x]=O,!0}else if(D.equals(O)===!1)return D.copy(O),!0}return!1}function A(T){let B=T.uniforms,P=0,K=16;for(let x=0,D=B.length;x<D;x++){let I=Array.isArray(B[x])?B[x]:[B[x]];for(let p=0,G=I.length;p<G;p++){let m=I[p],f=Array.isArray(m.value)?m.value:[m.value];for(let F=0,w=f.length;F<w;F++){let k=f[F],j=b(k),J=P%K,e0=J%j.boundary,i0=J+e0;P+=e0,i0!==0&&K-i0<j.storage&&(P+=K-i0),m.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=P,P+=j.storage}}}let O=P%K;return O>0&&(P+=K-O),T.__size=P,T.__cache={},this}function b(T){let B={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(B.boundary=4,B.storage=4):T.isVector2?(B.boundary=8,B.storage=8):T.isVector3||T.isColor?(B.boundary=16,B.storage=12):T.isVector4?(B.boundary=16,B.storage=16):T.isMatrix3?(B.boundary=48,B.storage=48):T.isMatrix4?(B.boundary=64,B.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),B}function l(T){let B=T.target;B.removeEventListener("dispose",l);let P=_.indexOf(B.__bindingPointIndex);_.splice(P,1),U.deleteBuffer(i[B.id]),delete i[B.id],delete a[B.id]}function H(){for(let T in i)U.deleteBuffer(i[T]);_=[],i={},a={}}return{bind:c,update:o,dispose:H}}var f_=class{constructor(t={}){let{canvas:e=Hl(),context:$=null,depth:i=!0,stencil:a=!1,alpha:_=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:n="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:r=!1}=t;this.isWebGLRenderer=!0;let h;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=$.getContextAttributes().alpha}else h=_;let A=new Uint32Array(4),b=new Int32Array(4),l=null,H=null,T=[],B=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=e$,this.toneMappingExposure=1;let P=this,K=!1,O=0,x=0,D=null,I=-1,p=null,G=new y0,m=new y0,f=null,F=new X0(0),w=0,k=e.width,j=e.height,J=1,e0=null,i0=null,A0=new y0(0,0,k,j),R=new y0(0,0,k,j),v=!1,C=new Aa,W=!1,y=!1,z=new V0,n0=new V0,_0=new g,H0=new y0,d0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b0=!1;function Q0(){return D===null?J:1}let u=$;function Ut(X,M){return e.getContext(X,M)}try{let X={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:n,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",a0,!1),e.addEventListener("webglcontextrestored",T0,!1),e.addEventListener("webglcontextcreationerror",D0,!1),u===null){let M="webgl2";if(u=Ut(M,X),u===null)throw Ut(M)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(X){throw console.error("THREE.WebGLRenderer: "+X.message),X}let g0,k0,S0,Y0,P0,L,S,q,t0,U0,Q,o0,$0,c0,F0,s0,B0,O0,x0,r0,G0,L0,M0,E;function l0(){g0=new KD(u),g0.init(),L0=new $P(u,g0),k0=new PD(u,g0,t,L0),S0=new tP(u,g0),k0.reverseDepthBuffer&&r&&S0.buffers.depth.setReversed(!0),Y0=new GD(u),P0=new Q1,L=new UP(u,g0,S0,P0,k0,L0,Y0),S=new BD(P),q=new OD(P),t0=new Fl(u),M0=new bD(u,t0),U0=new xD(u,t0,Y0,M0),Q=new LD(u,U0,t0,Y0),x0=new XD(u,k0,L),s0=new TD(P0),o0=new J1(P,S,q,g0,k0,M0,s0),$0=new cP(P,P0),c0=new M1,F0=new N1(g0),O0=new AD(P,S,q,S0,Q,h,c),B0=new y1(P,Q,k0),E=new oP(u,Y0,k0,S0),r0=new DD(u,g0,Y0),G0=new SD(u,g0,Y0),Y0.programs=o0.programs,P.capabilities=k0,P.extensions=g0,P.properties=P0,P.renderLists=c0,P.shadowMap=B0,P.state=S0,P.info=Y0}l0();let Y=new co(P,u);this.xr=Y,this.getContext=function(){return u},this.getContextAttributes=function(){return u.getContextAttributes()},this.forceContextLoss=function(){let X=g0.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=g0.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(X){X!==void 0&&(J=X,this.setSize(k,j,!1))},this.getSize=function(X){return X.set(k,j)},this.setSize=function(X,M,Z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=X,j=M,e.width=Math.floor(X*J),e.height=Math.floor(M*J),Z===!0&&(e.style.width=X+"px",e.style.height=M+"px"),this.setViewport(0,0,X,M)},this.getDrawingBufferSize=function(X){return X.set(k*J,j*J).floor()},this.setDrawingBufferSize=function(X,M,Z){k=X,j=M,J=Z,e.width=Math.floor(X*Z),e.height=Math.floor(M*Z),this.setViewport(0,0,X,M)},this.getCurrentViewport=function(X){return X.copy(G)},this.getViewport=function(X){return X.copy(A0)},this.setViewport=function(X,M,Z,N){X.isVector4?A0.set(X.x,X.y,X.z,X.w):A0.set(X,M,Z,N),S0.viewport(G.copy(A0).multiplyScalar(J).round())},this.getScissor=function(X){return X.copy(R)},this.setScissor=function(X,M,Z,N){X.isVector4?R.set(X.x,X.y,X.z,X.w):R.set(X,M,Z,N),S0.scissor(m.copy(R).multiplyScalar(J).round())},this.getScissorTest=function(){return v},this.setScissorTest=function(X){S0.setScissorTest(v=X)},this.setOpaqueSort=function(X){e0=X},this.setTransparentSort=function(X){i0=X},this.getClearColor=function(X){return X.copy(O0.getClearColor())},this.setClearColor=function(){O0.setClearColor.apply(O0,arguments)},this.getClearAlpha=function(){return O0.getClearAlpha()},this.setClearAlpha=function(){O0.setClearAlpha.apply(O0,arguments)},this.clear=function(X=!0,M=!0,Z=!0){let N=0;if(X){let V=!1;if(D!==null){let h0=D.texture.format;V=h0===Co||h0===fo||h0===mo}if(V){let h0=D.texture.type,K0=h0===me||h0===K$||h0===ra||h0===Di||h0===Xo||h0===Lo,m0=O0.getClearColor(),f0=O0.getClearAlpha(),W0=m0.r,w0=m0.g,C0=m0.b;K0?(A[0]=W0,A[1]=w0,A[2]=C0,A[3]=f0,u.clearBufferuiv(u.COLOR,0,A)):(b[0]=W0,b[1]=w0,b[2]=C0,b[3]=f0,u.clearBufferiv(u.COLOR,0,b))}else N|=u.COLOR_BUFFER_BIT}M&&(N|=u.DEPTH_BUFFER_BIT),Z&&(N|=u.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),u.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",a0,!1),e.removeEventListener("webglcontextrestored",T0,!1),e.removeEventListener("webglcontextcreationerror",D0,!1),c0.dispose(),F0.dispose(),P0.dispose(),S.dispose(),q.dispose(),Q.dispose(),M0.dispose(),E.dispose(),o0.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",h$),Y.removeEventListener("sessionend",Ja),p0.stop()};function a0(X){X.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),K=!0}function T0(){console.log("THREE.WebGLRenderer: Context Restored."),K=!1;let X=Y0.autoReset,M=B0.enabled,Z=B0.autoUpdate,N=B0.needsUpdate,V=B0.type;l0(),Y0.autoReset=X,B0.enabled=M,B0.autoUpdate=Z,B0.needsUpdate=N,B0.type=V}function D0(X){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function E0(X){let M=X.target;M.removeEventListener("dispose",E0),bt(M)}function bt(X){Ct(X),P0.remove(X)}function Ct(X){let M=P0.get(X).programs;M!==void 0&&(M.forEach(function(Z){o0.releaseProgram(Z)}),X.isShaderMaterial&&o0.releaseShaderCache(X))}this.renderBufferDirect=function(X,M,Z,N,V,h0){M===null&&(M=d0);let K0=V.isMesh&&V.matrixWorld.determinant()<0,m0=ji(X,M,Z,N,V);S0.setMaterial(N,K0);let f0=Z.index,W0=1;if(N.wireframe===!0){if(f0=U0.getWireframeAttribute(Z),f0===void 0)return;W0=2}let w0=Z.drawRange,C0=Z.attributes.position,it=w0.start*W0,lt=(w0.start+w0.count)*W0;h0!==null&&(it=Math.max(it,h0.start*W0),lt=Math.min(lt,(h0.start+h0.count)*W0)),f0!==null?(it=Math.max(it,0),lt=Math.min(lt,f0.count)):C0!=null&&(it=Math.max(it,0),lt=Math.min(lt,C0.count));let Dt=lt-it;if(Dt<0||Dt===1/0)return;M0.setup(V,N,m0,Z,f0);let de,st=r0;if(f0!==null&&(de=t0.get(f0),st=G0,st.setIndex(de)),V.isMesh)N.wireframe===!0?(S0.setLineWidth(N.wireframeLinewidth*Q0()),st.setMode(u.LINES)):st.setMode(u.TRIANGLES);else if(V.isLine){let R0=N.linewidth;R0===void 0&&(R0=1),S0.setLineWidth(R0*Q0()),V.isLineSegments?st.setMode(u.LINES):V.isLineLoop?st.setMode(u.LINE_LOOP):st.setMode(u.LINE_STRIP)}else V.isPoints?st.setMode(u.POINTS):V.isSprite&&st.setMode(u.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)st.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(g0.get("WEBGL_multi_draw"))st.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let R0=V._multiDrawStarts,DU=V._multiDrawCounts,ct=V._multiDrawCount,Je=f0?t0.get(f0).bytesPerElement:1,q$=P0.get(N).currentProgram.getUniforms();for(let le=0;le<ct;le++)q$.setValue(u,"_gl_DrawID",le),st.render(R0[le]/Je,DU[le])}else if(V.isInstancedMesh)st.renderInstances(it,Dt,V.count);else if(Z.isInstancedBufferGeometry){let R0=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,DU=Math.min(Z.instanceCount,R0);st.renderInstances(it,Dt,DU)}else st.render(it,Dt)};function $t(X,M,Z){X.transparent===!0&&X.side===Bt&&X.forceSinglePass===!1?(X.side=He,X.needsUpdate=!0,Mt(X,M,Z),X.side=iU,X.needsUpdate=!0,Mt(X,M,Z),X.side=Bt):Mt(X,M,Z)}this.compile=function(X,M,Z=null){Z===null&&(Z=X),H=F0.get(Z),H.init(M),B.push(H),Z.traverseVisible(function(V){V.isLight&&V.layers.test(M.layers)&&(H.pushLight(V),V.castShadow&&H.pushShadow(V))}),X!==Z&&X.traverseVisible(function(V){V.isLight&&V.layers.test(M.layers)&&(H.pushLight(V),V.castShadow&&H.pushShadow(V))}),H.setupLights();let N=new Set;return X.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let h0=V.material;if(h0)if(Array.isArray(h0))for(let K0=0;K0<h0.length;K0++){let m0=h0[K0];$t(m0,Z,V),N.add(m0)}else $t(h0,Z,V),N.add(h0)}),B.pop(),H=null,N},this.compileAsync=function(X,M,Z=null){let N=this.compile(X,M,Z);return new Promise(V=>{function h0(){if(N.forEach(function(K0){P0.get(K0).currentProgram.isReady()&&N.delete(K0)}),N.size===0){V(X);return}setTimeout(h0,10)}g0.get("KHR_parallel_shader_compile")!==null?h0():setTimeout(h0,10)})};let ne=null;function Se(X){ne&&ne(X)}function h$(){p0.stop()}function Ja(){p0.start()}let p0=new Mr;p0.setAnimationLoop(Se),typeof self<"u"&&p0.setContext(self),this.setAnimationLoop=function(X){ne=X,Y.setAnimationLoop(X),X===null?p0.stop():p0.start()},Y.addEventListener("sessionstart",h$),Y.addEventListener("sessionend",Ja),this.render=function(X,M){if(M!==void 0&&M.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(M),M=Y.getCamera()),X.isScene===!0&&X.onBeforeRender(P,X,M,D),H=F0.get(X,B.length),H.init(M),B.push(H),n0.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),C.setFromProjectionMatrix(n0),y=this.localClippingEnabled,W=s0.init(this.clippingPlanes,y),l=c0.get(X,T.length),l.init(),T.push(l),Y.enabled===!0&&Y.isPresenting===!0){let h0=P.xr.getDepthSensingMesh();h0!==null&&dt(h0,M,-1/0,P.sortObjects)}dt(X,M,0,P.sortObjects),l.finish(),P.sortObjects===!0&&l.sort(e0,i0),b0=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,b0&&O0.addToRenderList(l,X),this.info.render.frame++,W===!0&&s0.beginShadows();let Z=H.state.shadowsArray;B0.render(Z,X,M),W===!0&&s0.endShadows(),this.info.autoReset===!0&&this.info.reset();let N=l.opaque,V=l.transmissive;if(H.setupLights(),M.isArrayCamera){let h0=M.cameras;if(V.length>0)for(let K0=0,m0=h0.length;K0<m0;K0++){let f0=h0[K0];Kt(N,V,X,f0)}b0&&O0.render(X);for(let K0=0,m0=h0.length;K0<m0;K0++){let f0=h0[K0];ht(l,X,f0,f0.viewport)}}else V.length>0&&Kt(N,V,X,M),b0&&O0.render(X),ht(l,X,M);D!==null&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),X.isScene===!0&&X.onAfterRender(P,X,M),M0.resetDefaultState(),I=-1,p=null,B.pop(),B.length>0?(H=B[B.length-1],W===!0&&s0.setGlobalState(P.clippingPlanes,H.state.camera)):H=null,T.pop(),T.length>0?l=T[T.length-1]:l=null};function dt(X,M,Z,N){if(X.visible===!1)return;if(X.layers.test(M.layers)){if(X.isGroup)Z=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(M);else if(X.isLight)H.pushLight(X),X.castShadow&&H.pushShadow(X);else if(X.isSprite){if(!X.frustumCulled||C.intersectsSprite(X)){N&&H0.setFromMatrixPosition(X.matrixWorld).applyMatrix4(n0);let K0=Q.update(X),m0=X.material;m0.visible&&l.push(X,K0,m0,Z,H0.z,null)}}else if((X.isMesh||X.isLine||X.isPoints)&&(!X.frustumCulled||C.intersectsObject(X))){let K0=Q.update(X),m0=X.material;if(N&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),H0.copy(X.boundingSphere.center)):(K0.boundingSphere===null&&K0.computeBoundingSphere(),H0.copy(K0.boundingSphere.center)),H0.applyMatrix4(X.matrixWorld).applyMatrix4(n0)),Array.isArray(m0)){let f0=K0.groups;for(let W0=0,w0=f0.length;W0<w0;W0++){let C0=f0[W0],it=m0[C0.materialIndex];it&&it.visible&&l.push(X,K0,it,Z,H0.z,C0)}}else m0.visible&&l.push(X,K0,m0,Z,H0.z,null)}}let h0=X.children;for(let K0=0,m0=h0.length;K0<m0;K0++)dt(h0[K0],M,Z,N)}function ht(X,M,Z,N){let V=X.opaque,h0=X.transmissive,K0=X.transparent;H.setupLightsView(Z),W===!0&&s0.setGlobalState(P.clippingPlanes,Z),N&&S0.viewport(G.copy(N)),V.length>0&&kt(V,M,Z),h0.length>0&&kt(h0,M,Z),K0.length>0&&kt(K0,M,Z),S0.buffers.depth.setTest(!0),S0.buffers.depth.setMask(!0),S0.buffers.color.setMask(!0),S0.setPolygonOffset(!1)}function Kt(X,M,Z,N){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;H.state.transmissionRenderTarget[N.id]===void 0&&(H.state.transmissionRenderTarget[N.id]=new je(1,1,{generateMipmaps:!0,type:g0.has("EXT_color_buffer_half_float")||g0.has("EXT_color_buffer_float")?f$:me,minFilter:Nt,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let h0=H.state.transmissionRenderTarget[N.id],K0=N.viewport||G;h0.setSize(K0.z,K0.w);let m0=P.getRenderTarget();P.setRenderTarget(h0),P.getClearColor(F),w=P.getClearAlpha(),w<1&&P.setClearColor(16777215,.5),P.clear(),b0&&O0.render(Z);let f0=P.toneMapping;P.toneMapping=e$;let W0=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),H.setupLightsView(N),W===!0&&s0.setGlobalState(P.clippingPlanes,N),kt(X,Z,N),L.updateMultisampleRenderTarget(h0),L.updateRenderTargetMipmap(h0),g0.has("WEBGL_multisampled_render_to_texture")===!1){let w0=!1;for(let C0=0,it=M.length;C0<it;C0++){let lt=M[C0],Dt=lt.object,de=lt.geometry,st=lt.material,R0=lt.group;if(st.side===Bt&&Dt.layers.test(N.layers)){let DU=st.side;st.side=He,st.needsUpdate=!0,Wt(Dt,Z,N,de,st,R0),st.side=DU,st.needsUpdate=!0,w0=!0}}w0===!0&&(L.updateMultisampleRenderTarget(h0),L.updateRenderTargetMipmap(h0))}P.setRenderTarget(m0),P.setClearColor(F,w),W0!==void 0&&(N.viewport=W0),P.toneMapping=f0}function kt(X,M,Z){let N=M.isScene===!0?M.overrideMaterial:null;for(let V=0,h0=X.length;V<h0;V++){let K0=X[V],m0=K0.object,f0=K0.geometry,W0=N===null?K0.material:N,w0=K0.group;m0.layers.test(Z.layers)&&Wt(m0,M,Z,f0,W0,w0)}}function Wt(X,M,Z,N,V,h0){X.onBeforeRender(P,M,Z,N,V,h0),X.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),V.onBeforeRender(P,M,Z,N,X,h0),V.transparent===!0&&V.side===Bt&&V.forceSinglePass===!1?(V.side=He,V.needsUpdate=!0,P.renderBufferDirect(Z,M,N,V,X,h0),V.side=iU,V.needsUpdate=!0,P.renderBufferDirect(Z,M,N,V,X,h0),V.side=Bt):P.renderBufferDirect(Z,M,N,V,X,h0),X.onAfterRender(P,M,Z,N,V,h0)}function Mt(X,M,Z){M.isScene!==!0&&(M=d0);let N=P0.get(X),V=H.state.lights,h0=H.state.shadowsArray,K0=V.state.version,m0=o0.getParameters(X,V.state,h0,M,Z),f0=o0.getProgramCacheKey(m0),W0=N.programs;N.environment=X.isMeshStandardMaterial?M.environment:null,N.fog=M.fog,N.envMap=(X.isMeshStandardMaterial?q:S).get(X.envMap||N.environment),N.envMapRotation=N.environment!==null&&X.envMap===null?M.environmentRotation:X.envMapRotation,W0===void 0&&(X.addEventListener("dispose",E0),W0=new Map,N.programs=W0);let w0=W0.get(f0);if(w0!==void 0){if(N.currentProgram===w0&&N.lightsStateVersion===K0)return qi(X,m0),w0}else m0.uniforms=o0.getUniforms(X),X.onBeforeCompile(m0,P),w0=o0.acquireProgram(m0,f0),W0.set(f0,w0),N.uniforms=m0.uniforms;let C0=N.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(C0.clippingPlanes=s0.uniform),qi(X,m0),N.needsLights=Zi(X),N.lightsStateVersion=K0,N.needsLights&&(C0.ambientLightColor.value=V.state.ambient,C0.lightProbe.value=V.state.probe,C0.directionalLights.value=V.state.directional,C0.directionalLightShadows.value=V.state.directionalShadow,C0.spotLights.value=V.state.spot,C0.spotLightShadows.value=V.state.spotShadow,C0.rectAreaLights.value=V.state.rectArea,C0.ltc_1.value=V.state.rectAreaLTC1,C0.ltc_2.value=V.state.rectAreaLTC2,C0.pointLights.value=V.state.point,C0.pointLightShadows.value=V.state.pointShadow,C0.hemisphereLights.value=V.state.hemi,C0.directionalShadowMap.value=V.state.directionalShadowMap,C0.directionalShadowMatrix.value=V.state.directionalShadowMatrix,C0.spotShadowMap.value=V.state.spotShadowMap,C0.spotLightMatrix.value=V.state.spotLightMatrix,C0.spotLightMap.value=V.state.spotLightMap,C0.pointShadowMap.value=V.state.pointShadowMap,C0.pointShadowMatrix.value=V.state.pointShadowMatrix),N.currentProgram=w0,N.uniformsList=null,w0}function Ge(X){if(X.uniformsList===null){let M=X.currentProgram.getUniforms();X.uniformsList=hi.seqWithValue(M.seq,X.uniforms)}return X.uniformsList}function qi(X,M){let Z=P0.get(X);Z.outputColorSpace=M.outputColorSpace,Z.batching=M.batching,Z.batchingColor=M.batchingColor,Z.instancing=M.instancing,Z.instancingColor=M.instancingColor,Z.instancingMorph=M.instancingMorph,Z.skinning=M.skinning,Z.morphTargets=M.morphTargets,Z.morphNormals=M.morphNormals,Z.morphColors=M.morphColors,Z.morphTargetsCount=M.morphTargetsCount,Z.numClippingPlanes=M.numClippingPlanes,Z.numIntersection=M.numClipIntersection,Z.vertexAlphas=M.vertexAlphas,Z.vertexTangents=M.vertexTangents,Z.toneMapping=M.toneMapping}function ji(X,M,Z,N,V){M.isScene!==!0&&(M=d0),L.resetTextureUnits();let h0=M.fog,K0=N.isMeshStandardMaterial?M.environment:null,m0=D===null?P.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:vt,f0=(N.isMeshStandardMaterial?q:S).get(N.envMap||K0),W0=N.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,w0=!!Z.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),C0=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,lt=!!Z.morphAttributes.color,Dt=e$;N.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Dt=P.toneMapping);let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,st=de!==void 0?de.length:0,R0=P0.get(N),DU=H.state.lights;if(W===!0&&(y===!0||X!==p)){let Xe=X===p&&N.id===I;s0.setState(N,X,Xe)}let ct=!1;N.version===R0.__version?(R0.needsLights&&R0.lightsStateVersion!==DU.state.version||R0.outputColorSpace!==m0||V.isBatchedMesh&&R0.batching===!1||!V.isBatchedMesh&&R0.batching===!0||V.isBatchedMesh&&R0.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&R0.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&R0.instancing===!1||!V.isInstancedMesh&&R0.instancing===!0||V.isSkinnedMesh&&R0.skinning===!1||!V.isSkinnedMesh&&R0.skinning===!0||V.isInstancedMesh&&R0.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&R0.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&R0.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&R0.instancingMorph===!1&&V.morphTexture!==null||R0.envMap!==f0||N.fog===!0&&R0.fog!==h0||R0.numClippingPlanes!==void 0&&(R0.numClippingPlanes!==s0.numPlanes||R0.numIntersection!==s0.numIntersection)||R0.vertexAlphas!==W0||R0.vertexTangents!==w0||R0.morphTargets!==C0||R0.morphNormals!==it||R0.morphColors!==lt||R0.toneMapping!==Dt||R0.morphTargetsCount!==st)&&(ct=!0):(ct=!0,R0.__version=N.version);let Je=R0.currentProgram;ct===!0&&(Je=Mt(N,M,V));let q$=!1,le=!1,Ni=!1,Pt=Je.getUniforms(),UU=R0.uniforms;if(S0.useProgram(Je.program)&&(q$=!0,le=!0,Ni=!0),N.id!==I&&(I=N.id,le=!0),q$||p!==X){S0.buffers.depth.getReversed()?(z.copy(X.projectionMatrix),ll(z),Al(z),Pt.setValue(u,"projectionMatrix",z)):Pt.setValue(u,"projectionMatrix",X.projectionMatrix),Pt.setValue(u,"viewMatrix",X.matrixWorldInverse);let VU=Pt.map.cameraPosition;VU!==void 0&&VU.setValue(u,_0.setFromMatrixPosition(X.matrixWorld)),k0.logarithmicDepthBuffer&&Pt.setValue(u,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Pt.setValue(u,"isOrthographic",X.isOrthographicCamera===!0),p!==X&&(p=X,le=!0,Ni=!0)}if(V.isSkinnedMesh){Pt.setOptional(u,V,"bindMatrix"),Pt.setOptional(u,V,"bindMatrixInverse");let Xe=V.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Pt.setValue(u,"boneTexture",Xe.boneTexture,L))}V.isBatchedMesh&&(Pt.setOptional(u,V,"batchingTexture"),Pt.setValue(u,"batchingTexture",V._matricesTexture,L),Pt.setOptional(u,V,"batchingIdTexture"),Pt.setValue(u,"batchingIdTexture",V._indirectTexture,L),Pt.setOptional(u,V,"batchingColorTexture"),V._colorsTexture!==null&&Pt.setValue(u,"batchingColorTexture",V._colorsTexture,L));let Yi=Z.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&x0.update(V,Z,Je),(le||R0.receiveShadow!==V.receiveShadow)&&(R0.receiveShadow=V.receiveShadow,Pt.setValue(u,"receiveShadow",V.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(UU.envMap.value=f0,UU.flipEnvMap.value=f0.isCubeTexture&&f0.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&M.environment!==null&&(UU.envMapIntensity.value=M.environmentIntensity),le&&(Pt.setValue(u,"toneMappingExposure",P.toneMappingExposure),R0.needsLights&&Qa(UU,Ni),h0&&N.fog===!0&&$0.refreshFogUniforms(UU,h0),$0.refreshMaterialUniforms(UU,N,J,j,H.state.transmissionRenderTarget[X.id]),hi.upload(u,Ge(R0),UU,L)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(hi.upload(u,Ge(R0),UU,L),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Pt.setValue(u,"center",V.center),Pt.setValue(u,"modelViewMatrix",V.modelViewMatrix),Pt.setValue(u,"normalMatrix",V.normalMatrix),Pt.setValue(u,"modelMatrix",V.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let Xe=N.uniformsGroups;for(let VU=0,wU=Xe.length;VU<wU;VU++){let td=Xe[VU];E.update(td,Je),E.bind(td,Je)}}return Je}function Qa(X,M){X.ambientLightColor.needsUpdate=M,X.lightProbe.needsUpdate=M,X.directionalLights.needsUpdate=M,X.directionalLightShadows.needsUpdate=M,X.pointLights.needsUpdate=M,X.pointLightShadows.needsUpdate=M,X.spotLights.needsUpdate=M,X.spotLightShadows.needsUpdate=M,X.rectAreaLights.needsUpdate=M,X.hemisphereLights.needsUpdate=M}function Zi(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(X,M,Z){P0.get(X.texture).__webglTexture=M,P0.get(X.depthTexture).__webglTexture=Z;let N=P0.get(X);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=Z===void 0,N.__autoAllocateDepthBuffer||g0.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(X,M){let Z=P0.get(X);Z.__webglFramebuffer=M,Z.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(X,M=0,Z=0){D=X,O=M,x=Z;let N=!0,V=null,h0=!1,K0=!1;if(X){let f0=P0.get(X);if(f0.__useDefaultFramebuffer!==void 0)S0.bindFramebuffer(u.FRAMEBUFFER,null),N=!1;else if(f0.__webglFramebuffer===void 0)L.setupRenderTarget(X);else if(f0.__hasExternalTextures)L.rebindTextures(X,P0.get(X.texture).__webglTexture,P0.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let C0=X.depthTexture;if(f0.__boundDepthTexture!==C0){if(C0!==null&&P0.has(C0)&&(X.width!==C0.image.width||X.height!==C0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(X)}}let W0=X.texture;(W0.isData3DTexture||W0.isDataArrayTexture||W0.isCompressedArrayTexture)&&(K0=!0);let w0=P0.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(w0[M])?V=w0[M][Z]:V=w0[M],h0=!0):X.samples>0&&L.useMultisampledRTT(X)===!1?V=P0.get(X).__webglMultisampledFramebuffer:Array.isArray(w0)?V=w0[Z]:V=w0,G.copy(X.viewport),m.copy(X.scissor),f=X.scissorTest}else G.copy(A0).multiplyScalar(J).floor(),m.copy(R).multiplyScalar(J).floor(),f=v;if(S0.bindFramebuffer(u.FRAMEBUFFER,V)&&N&&S0.drawBuffers(X,V),S0.viewport(G),S0.scissor(m),S0.setScissorTest(f),h0){let f0=P0.get(X.texture);u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_CUBE_MAP_POSITIVE_X+M,f0.__webglTexture,Z)}else if(K0){let f0=P0.get(X.texture),W0=M||0;u.framebufferTextureLayer(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,f0.__webglTexture,Z||0,W0)}I=-1},this.readRenderTargetPixels=function(X,M,Z,N,V,h0,K0){if(!(X&&X.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let m0=P0.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&K0!==void 0&&(m0=m0[K0]),m0){S0.bindFramebuffer(u.FRAMEBUFFER,m0);try{let f0=X.texture,W0=f0.format,w0=f0.type;if(!k0.textureFormatReadable(W0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k0.textureTypeReadable(w0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=X.width-N&&Z>=0&&Z<=X.height-V&&u.readPixels(M,Z,N,V,L0.convert(W0),L0.convert(w0),h0)}finally{let f0=D!==null?P0.get(D).__webglFramebuffer:null;S0.bindFramebuffer(u.FRAMEBUFFER,f0)}}},this.readRenderTargetPixelsAsync=async function(X,M,Z,N,V,h0,K0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let m0=P0.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&K0!==void 0&&(m0=m0[K0]),m0){let f0=X.texture,W0=f0.format,w0=f0.type;if(!k0.textureFormatReadable(W0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k0.textureTypeReadable(w0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(M>=0&&M<=X.width-N&&Z>=0&&Z<=X.height-V){S0.bindFramebuffer(u.FRAMEBUFFER,m0);let C0=u.createBuffer();u.bindBuffer(u.PIXEL_PACK_BUFFER,C0),u.bufferData(u.PIXEL_PACK_BUFFER,h0.byteLength,u.STREAM_READ),u.readPixels(M,Z,N,V,L0.convert(W0),L0.convert(w0),0);let it=D!==null?P0.get(D).__webglFramebuffer:null;S0.bindFramebuffer(u.FRAMEBUFFER,it);let lt=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0);return u.flush(),await hl(u,lt,4),u.bindBuffer(u.PIXEL_PACK_BUFFER,C0),u.getBufferSubData(u.PIXEL_PACK_BUFFER,0,h0),u.deleteBuffer(C0),u.deleteSync(lt),h0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(X,M=null,Z=0){X.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),M=arguments[0]||null,X=arguments[1]);let N=Math.pow(2,-Z),V=Math.floor(X.image.width*N),h0=Math.floor(X.image.height*N),K0=M!==null?M.x:0,m0=M!==null?M.y:0;L.setTexture2D(X,0),u.copyTexSubImage2D(u.TEXTURE_2D,Z,0,0,K0,m0,V,h0),S0.unbindTexture()},this.copyTextureToTexture=function(X,M,Z=null,N=null,V=0){X.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,X=arguments[1],M=arguments[2],V=arguments[3]||0,Z=null);let h0,K0,m0,f0,W0,w0,C0,it,lt,Dt=X.isCompressedTexture?X.mipmaps[V]:X.image;Z!==null?(h0=Z.max.x-Z.min.x,K0=Z.max.y-Z.min.y,m0=Z.isBox3?Z.max.z-Z.min.z:1,f0=Z.min.x,W0=Z.min.y,w0=Z.isBox3?Z.min.z:0):(h0=Dt.width,K0=Dt.height,m0=Dt.depth||1,f0=0,W0=0,w0=0),N!==null?(C0=N.x,it=N.y,lt=N.z):(C0=0,it=0,lt=0);let de=L0.convert(M.format),st=L0.convert(M.type),R0;M.isData3DTexture?(L.setTexture3D(M,0),R0=u.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(L.setTexture2DArray(M,0),R0=u.TEXTURE_2D_ARRAY):(L.setTexture2D(M,0),R0=u.TEXTURE_2D),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,M.flipY),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),u.pixelStorei(u.UNPACK_ALIGNMENT,M.unpackAlignment);let DU=u.getParameter(u.UNPACK_ROW_LENGTH),ct=u.getParameter(u.UNPACK_IMAGE_HEIGHT),Je=u.getParameter(u.UNPACK_SKIP_PIXELS),q$=u.getParameter(u.UNPACK_SKIP_ROWS),le=u.getParameter(u.UNPACK_SKIP_IMAGES);u.pixelStorei(u.UNPACK_ROW_LENGTH,Dt.width),u.pixelStorei(u.UNPACK_IMAGE_HEIGHT,Dt.height),u.pixelStorei(u.UNPACK_SKIP_PIXELS,f0),u.pixelStorei(u.UNPACK_SKIP_ROWS,W0),u.pixelStorei(u.UNPACK_SKIP_IMAGES,w0);let Ni=X.isDataArrayTexture||X.isData3DTexture,Pt=M.isDataArrayTexture||M.isData3DTexture;if(X.isRenderTargetTexture||X.isDepthTexture){let UU=P0.get(X),Yi=P0.get(M),Xe=P0.get(UU.__renderTarget),VU=P0.get(Yi.__renderTarget);S0.bindFramebuffer(u.READ_FRAMEBUFFER,Xe.__webglFramebuffer),S0.bindFramebuffer(u.DRAW_FRAMEBUFFER,VU.__webglFramebuffer);for(let wU=0;wU<m0;wU++)Ni&&u.framebufferTextureLayer(u.READ_FRAMEBUFFER,u.COLOR_ATTACHMENT0,P0.get(X).__webglTexture,V,w0+wU),X.isDepthTexture?(Pt&&u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER,u.COLOR_ATTACHMENT0,P0.get(M).__webglTexture,V,lt+wU),u.blitFramebuffer(f0,W0,h0,K0,C0,it,h0,K0,u.DEPTH_BUFFER_BIT,u.NEAREST)):Pt?u.copyTexSubImage3D(R0,V,C0,it,lt+wU,f0,W0,h0,K0):u.copyTexSubImage2D(R0,V,C0,it,lt+wU,f0,W0,h0,K0);S0.bindFramebuffer(u.READ_FRAMEBUFFER,null),S0.bindFramebuffer(u.DRAW_FRAMEBUFFER,null)}else Pt?X.isDataTexture||X.isData3DTexture?u.texSubImage3D(R0,V,C0,it,lt,h0,K0,m0,de,st,Dt.data):M.isCompressedArrayTexture?u.compressedTexSubImage3D(R0,V,C0,it,lt,h0,K0,m0,de,Dt.data):u.texSubImage3D(R0,V,C0,it,lt,h0,K0,m0,de,st,Dt):X.isDataTexture?u.texSubImage2D(u.TEXTURE_2D,V,C0,it,h0,K0,de,st,Dt.data):X.isCompressedTexture?u.compressedTexSubImage2D(u.TEXTURE_2D,V,C0,it,Dt.width,Dt.height,de,Dt.data):u.texSubImage2D(u.TEXTURE_2D,V,C0,it,h0,K0,de,st,Dt);u.pixelStorei(u.UNPACK_ROW_LENGTH,DU),u.pixelStorei(u.UNPACK_IMAGE_HEIGHT,ct),u.pixelStorei(u.UNPACK_SKIP_PIXELS,Je),u.pixelStorei(u.UNPACK_SKIP_ROWS,q$),u.pixelStorei(u.UNPACK_SKIP_IMAGES,le),V===0&&M.generateMipmaps&&u.generateMipmap(R0),S0.unbindTexture()},this.copyTextureToTexture3D=function(X,M,Z=null,N=null,V=0){return X.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,N=arguments[1]||null,X=arguments[2],M=arguments[3],V=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(X,M,Z,N,V)},this.initRenderTarget=function(X){P0.get(X).__webglFramebuffer===void 0&&L.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?L.setTextureCube(X,0):X.isData3DTexture?L.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?L.setTexture2DArray(X,0):L.setTexture2D(X,0),S0.unbindTexture()},this.resetState=function(){O=0,x=0,D=null,S0.reset(),M0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return GU}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=et._getDrawingBufferColorSpace(t),e.unpackColorSpace=et._getUnpackColorSpace()}},C_=class U{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new X0(t),this.density=e}clone(){return new U(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var G$=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ce,this.environmentIntensity=1,this.environmentRotation=new Ce,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Da=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this.updateRanges=[],this.version=0,this.uuid=qe()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,$){t*=this.stride,$*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[$+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(e,this.stride);return $.setUsage(this.usage),$}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ee=new g,Pa=class U{constructor(t,e,$,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=$,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,$=this.data.count;e<$;e++)ee.fromBufferAttribute(this,e),ee.applyMatrix4(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}applyNormalMatrix(t){for(let e=0,$=this.count;e<$;e++)ee.fromBufferAttribute(this,e),ee.applyNormalMatrix(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}transformDirection(t){for(let e=0,$=this.count;e<$;e++)ee.fromBufferAttribute(this,e),ee.transformDirection(t),this.setXYZ(e,ee.x,ee.y,ee.z);return this}getComponent(t,e){let $=this.array[t*this.data.stride+this.offset+e];return this.normalized&&($=Ve($,this.array)),$}setComponent(t,e,$){return this.normalized&&($=nt($,this.array)),this.data.array[t*this.data.stride+this.offset+e]=$,this}setX(t,e){return this.normalized&&(e=nt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=nt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=nt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=nt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ve(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ve(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ve(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ve(e,this.array)),e}setXY(t,e,$){return t=t*this.data.stride+this.offset,this.normalized&&(e=nt(e,this.array),$=nt($,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=$,this}setXYZ(t,e,$,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=nt(e,this.array),$=nt($,this.array),i=nt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=$,this.data.array[t+2]=i,this}setXYZW(t,e,$,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=nt(e,this.array),$=nt($,this.array),i=nt(i,this.array),a=nt(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=$,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new St(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new U(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var c_=new g,$r=new g,X$=class extends ot{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let $=0,i=e.length;$<i;$++){let a=e[$];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,$=0){e=Math.abs(e);let i=this.levels,a;for(a=0;a<i.length&&!(e<i[a].distance);a++);return i.splice(a,0,{distance:e,hysteresis:$,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let $=0;$<e.length;$++)if(e[$].distance===t){let i=e.splice($,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let $,i;for($=1,i=e.length;$<i;$++){let a=e[$].distance;if(e[$].object.visible&&(a-=a*e[$].hysteresis),t<a)break}return e[$-1].object}return null}raycast(t,e){if(this.levels.length>0){c_.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(c_);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){c_.setFromMatrixPosition(t.matrixWorld),$r.setFromMatrixPosition(this.matrixWorld);let $=c_.distanceTo($r)/t.zoom;e[0].object.visible=!0;let i,a;for(i=1,a=e.length;i<a;i++){let _=e[i].distance;if(e[i].object.visible&&(_-=_*e[i].hysteresis),$>=_)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<a;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let $=this.levels;for(let i=0,a=$.length;i<a;i++){let _=$[i];e.object.levels.push({object:_.object.uuid,distance:_.distance,hysteresis:_.hysteresis})}return e}},ir=new g,ar=new y0,_r=new y0,nP=new g,sr=new V0,o_=new g,_c=new Pe,cr=new V0,sc=new x$,k_=class extends z0{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_d,this.bindMatrix=new V0,this.bindMatrixInverse=new V0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,o_),this.boundingBox.expandByPoint(o_)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,o_),this.boundingSphere.expandByPoint(o_)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let $=this.material,i=this.matrixWorld;$!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(i),t.ray.intersectsSphere(_c)!==!1&&(cr.copy(i).invert(),sc.copy(t.ray).applyMatrix4(cr),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new y0,e=this.geometry.attributes.skinWeight;for(let $=0,i=e.count;$<i;$++){t.fromBufferAttribute(e,$);let a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW($,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let $=this.skeleton,i=this.geometry;ar.fromBufferAttribute(i.attributes.skinIndex,t),_r.fromBufferAttribute(i.attributes.skinWeight,t),ir.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){let _=_r.getComponent(a);if(_!==0){let s=ar.getComponent(a);sr.multiplyMatrices($.bones[s].matrixWorld,$.boneInverses[s]),e.addScaledVector(nP.copy(ir).applyMatrix4(sr),_)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ta=class extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},_U=class extends Vt{constructor(t=null,e=1,$=1,i,a,_,s,c,o=Yt,n=Yt,d,r){super(null,_,s,c,o,n,i,a,d,r),this.isDataTexture=!0,this.image={data:t,width:e,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},or=new V0,dP=new V0,F_=class U{constructor(t=[],e=[]){this.uuid=qe(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,i=this.bones.length;$<i;$++)this.boneInverses.push(new V0)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let $=new V0;this.bones[t]&&$.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push($)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let $=this.bones[t];$&&$.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let $=this.bones[t];$&&($.parent&&$.parent.isBone?($.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld)):$.matrix.copy($.matrixWorld),$.matrix.decompose($.position,$.quaternion,$.scale))}}update(){let t=this.bones,e=this.boneInverses,$=this.boneMatrices,i=this.boneTexture;for(let a=0,_=t.length;a<_;a++){let s=t[a]?t[a].matrixWorld:dP;or.multiplyMatrices(s,e[a]),or.toArray($,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new U(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let $=new _U(e,t,t,re,we);return $.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=$,this}getBoneByName(t){for(let e=0,$=this.bones.length;e<$;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let $=0,i=t.bones.length;$<i;$++){let a=t.bones[$],_=e[a];_===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),_=new Ta),this.bones.push(_),this.boneInverses.push(new V0().fromArray(t.boneInverses[$]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,$=this.boneInverses;for(let i=0,a=e.length;i<a;i++){let _=e[i];t.bones.push(_.uuid);let s=$[i];t.boneInverses.push(s.toArray())}return t}},ae=class extends St{constructor(t,e,$,i=1){super(t,e,$),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},si=new V0,nr=new V0,n_=[],dr=new fe,rP=new V0,ea=new z0,Ua=new Pe,sU=class extends z0{constructor(t,e,$){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ae(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<$;i++)this.setMatrixAt(i,rP)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,si),dr.copy(t.boundingBox).applyMatrix4(si),this.boundingBox.union(dr)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,si),Ua.copy(t.boundingSphere).applyMatrix4(si),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let $=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=$.length+1,_=t*a+1;for(let s=0;s<$.length;s++)$[s]=i[_+s]}raycast(t,e){let $=this.matrixWorld,i=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4($),t.ray.intersectsSphere(Ua)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,si),nr.multiplyMatrices($,si),ea.matrixWorld=nr,ea.raycast(t,n_);for(let _=0,s=n_.length;_<s;_++){let c=n_[_];c.instanceId=a,c.object=this,e.push(c)}n_.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let $=e.morphTargetInfluences,i=$.length+1;this.morphTexture===null&&(this.morphTexture=new _U(new Float32Array(i*this.count),i,this.count,Ga,we));let a=this.morphTexture.source.data.data,_=0;for(let o=0;o<$.length;o++)_+=$[o];let s=this.geometry.morphTargetsRelative?1:1-_,c=i*t;a[c]=s,a.set($,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ba=class extends ie{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new X0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},R_=new g,g_=new g,rr=new V0,$a=new x$,d_=new Pe,cc=new g,Hr=new g,Ki=class extends ot{constructor(t=new at,e=new Ba){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,$=[0];for(let i=1,a=e.count;i<a;i++)R_.fromBufferAttribute(e,i-1),g_.fromBufferAttribute(e,i),$[i]=$[i-1],$[i]+=R_.distanceTo(g_);t.setAttribute("lineDistance",new J0($,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let $=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,_=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),d_.copy($.boundingSphere),d_.applyMatrix4(i),d_.radius+=a,t.ray.intersectsSphere(d_)===!1)return;rr.copy(i).invert(),$a.copy(t.ray).applyMatrix4(rr);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,o=this.isLineSegments?2:1,n=$.index,r=$.attributes.position;if(n!==null){let h=Math.max(0,_.start),A=Math.min(n.count,_.start+_.count);for(let b=h,l=A-1;b<l;b+=o){let H=n.getX(b),T=n.getX(b+1),B=r_(this,t,$a,c,H,T);B&&e.push(B)}if(this.isLineLoop){let b=n.getX(A-1),l=n.getX(h),H=r_(this,t,$a,c,b,l);H&&e.push(H)}}else{let h=Math.max(0,_.start),A=Math.min(r.count,_.start+_.count);for(let b=h,l=A-1;b<l;b+=o){let H=r_(this,t,$a,c,b,b+1);H&&e.push(H)}if(this.isLineLoop){let b=r_(this,t,$a,c,A-1,h);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function r_(U,t,e,$,i,a){let _=U.geometry.attributes.position;if(R_.fromBufferAttribute(_,i),g_.fromBufferAttribute(_,a),e.distanceSqToSegment(R_,g_,cc,Hr)>$)return;cc.applyMatrix4(U.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:Hr.clone().applyMatrix4(U.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:U}}var hr=new g,lr=new g,u_=class extends Ki{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,$=[];for(let i=0,a=e.count;i<a;i+=2)hr.fromBufferAttribute(e,i),lr.fromBufferAttribute(e,i+1),$[i]=i===0?0:$[i-1],$[i+1]=$[i]+hr.distanceTo(lr);t.setAttribute("lineDistance",new J0($,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},E_=class extends Ki{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},L$=class extends ie{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new X0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar=new V0,oo=new x$,H_=new Pe,h_=new g,xi=class extends ot{constructor(t=new at,e=new L$){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let $=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,_=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),H_.copy($.boundingSphere),H_.applyMatrix4(i),H_.radius+=a,t.ray.intersectsSphere(H_)===!1)return;Ar.copy(i).invert(),oo.copy(t.ray).applyMatrix4(Ar);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,o=$.index,d=$.attributes.position;if(o!==null){let r=Math.max(0,_.start),h=Math.min(o.count,_.start+_.count);for(let A=r,b=h;A<b;A++){let l=o.getX(A);h_.fromBufferAttribute(d,l),br(h_,l,c,i,t,e,this)}}else{let r=Math.max(0,_.start),h=Math.min(d.count,_.start+_.count);for(let A=r,b=h;A<b;A++)h_.fromBufferAttribute(d,A),br(h_,A,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function br(U,t,e,$,i,a,_){let s=oo.distanceSqToPoint(U);if(s<e){let c=new g;oo.closestPointToPoint(U,c),c.applyMatrix4($);let o=i.ray.origin.distanceTo(c);if(o<i.near||o>i.far)return;a.push({distance:o,distanceToRay:Math.sqrt(s),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:_})}}var J_=class U extends at{constructor(t=1,e=1,$=1,i=32,a=1,_=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:$,radialSegments:i,heightSegments:a,openEnded:_,thetaStart:s,thetaLength:c};let o=this;i=Math.floor(i),a=Math.floor(a);let n=[],d=[],r=[],h=[],A=0,b=[],l=$/2,H=0;T(),_===!1&&(t>0&&B(!0),e>0&&B(!1)),this.setIndex(n),this.setAttribute("position",new J0(d,3)),this.setAttribute("normal",new J0(r,3)),this.setAttribute("uv",new J0(h,2));function T(){let P=new g,K=new g,O=0,x=(e-t)/$;for(let D=0;D<=a;D++){let I=[],p=D/a,G=p*(e-t)+t;for(let m=0;m<=i;m++){let f=m/i,F=f*c+s,w=Math.sin(F),k=Math.cos(F);K.x=G*w,K.y=-p*$+l,K.z=G*k,d.push(K.x,K.y,K.z),P.set(w,x,k).normalize(),r.push(P.x,P.y,P.z),h.push(f,1-p),I.push(A++)}b.push(I)}for(let D=0;D<i;D++)for(let I=0;I<a;I++){let p=b[I][D],G=b[I+1][D],m=b[I+1][D+1],f=b[I][D+1];(t>0||I!==0)&&(n.push(p,G,f),O+=3),(e>0||I!==a-1)&&(n.push(G,m,f),O+=3)}o.addGroup(H,O,0),H+=O}function B(P){let K=A,O=new u0,x=new g,D=0,I=P===!0?t:e,p=P===!0?1:-1;for(let m=1;m<=i;m++)d.push(0,l*p,0),r.push(0,p,0),h.push(.5,.5),A++;let G=A;for(let m=0;m<=i;m++){let F=m/i*c+s,w=Math.cos(F),k=Math.sin(F);x.x=I*k,x.y=l*p,x.z=I*w,d.push(x.x,x.y,x.z),r.push(0,p,0),O.x=w*.5+.5,O.y=k*.5*p+.5,h.push(O.x,O.y),A++}for(let m=0;m<i;m++){let f=K+m,F=G+m;P===!0?n.push(F,F+1,f):n.push(F+1,F,f),D+=3}o.addGroup(H,D,P===!0?1:2),H+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var no=class U extends at{constructor(t=[],e=[],$=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:$,detail:i};let a=[],_=[];s(i),o($),n(),this.setAttribute("position",new J0(a,3)),this.setAttribute("normal",new J0(a.slice(),3)),this.setAttribute("uv",new J0(_,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function s(T){let B=new g,P=new g,K=new g;for(let O=0;O<e.length;O+=3)h(e[O+0],B),h(e[O+1],P),h(e[O+2],K),c(B,P,K,T)}function c(T,B,P,K){let O=K+1,x=[];for(let D=0;D<=O;D++){x[D]=[];let I=T.clone().lerp(P,D/O),p=B.clone().lerp(P,D/O),G=O-D;for(let m=0;m<=G;m++)m===0&&D===O?x[D][m]=I:x[D][m]=I.clone().lerp(p,m/G)}for(let D=0;D<O;D++)for(let I=0;I<2*(O-D)-1;I++){let p=Math.floor(I/2);I%2===0?(r(x[D][p+1]),r(x[D+1][p]),r(x[D][p])):(r(x[D][p+1]),r(x[D+1][p+1]),r(x[D+1][p]))}}function o(T){let B=new g;for(let P=0;P<a.length;P+=3)B.x=a[P+0],B.y=a[P+1],B.z=a[P+2],B.normalize().multiplyScalar(T),a[P+0]=B.x,a[P+1]=B.y,a[P+2]=B.z}function n(){let T=new g;for(let B=0;B<a.length;B+=3){T.x=a[B+0],T.y=a[B+1],T.z=a[B+2];let P=l(T)/2/Math.PI+.5,K=H(T)/Math.PI+.5;_.push(P,1-K)}A(),d()}function d(){for(let T=0;T<_.length;T+=6){let B=_[T+0],P=_[T+2],K=_[T+4],O=Math.max(B,P,K),x=Math.min(B,P,K);O>.9&&x<.1&&(B<.2&&(_[T+0]+=1),P<.2&&(_[T+2]+=1),K<.2&&(_[T+4]+=1))}}function r(T){a.push(T.x,T.y,T.z)}function h(T,B){let P=T*3;B.x=t[P+0],B.y=t[P+1],B.z=t[P+2]}function A(){let T=new g,B=new g,P=new g,K=new g,O=new u0,x=new u0,D=new u0;for(let I=0,p=0;I<a.length;I+=9,p+=6){T.set(a[I+0],a[I+1],a[I+2]),B.set(a[I+3],a[I+4],a[I+5]),P.set(a[I+6],a[I+7],a[I+8]),O.set(_[p+0],_[p+1]),x.set(_[p+2],_[p+3]),D.set(_[p+4],_[p+5]),K.copy(T).add(B).add(P).divideScalar(3);let G=l(K);b(O,p+0,T,G),b(x,p+2,B,G),b(D,p+4,P,G)}}function b(T,B,P,K){K<0&&T.x===1&&(_[B]=T.x-1),P.x===0&&P.z===0&&(_[B]=K/2/Math.PI+.5)}function l(T){return Math.atan2(T.z,-T.x)}function H(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.vertices,t.indices,t.radius,t.details)}},Q_=class U extends no{constructor(t=1,e=0){let $=(1+Math.sqrt(5))/2,i=1/$,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-$,0,-i,$,0,i,-$,0,i,$,-i,-$,0,-i,$,0,i,-$,0,i,$,0,-$,0,-i,$,0,-i,-$,0,i,$,0,i],_=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,_,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new U(t.radius,t.detail)}};var HP={triangulate:function(U,t,e=2){let $=t&&t.length,i=$?t[0]*e:U.length,a=Zr(U,0,i,e,!0),_=[];if(!a||a.next===a.prev)return _;let s,c,o,n,d,r,h;if($&&(a=DP(U,t,a,e)),U.length>80*e){s=o=U[0],c=n=U[1];for(let A=e;A<i;A+=e)d=U[A],r=U[A+1],d<s&&(s=d),r<c&&(c=r),d>o&&(o=d),r>n&&(n=r);h=Math.max(o-s,n-c),h=h!==0?32767/h:0}return pa(a,_,e,s,c,h,0),_}};function Zr(U,t,e,$,i){let a,_;if(i===XP(U,t,e,$)>0)for(a=t;a<e;a+=$)_=Dr(a,U[a],U[a+1],_);else for(a=e-$;a>=t;a-=$)_=Dr(a,U[a],U[a+1],_);return _&&as(_,_.next)&&(Oa(_),_=_.next),_}function m$(U,t){if(!U)return U;t||(t=U);let e=U,$;do if($=!1,!e.steiner&&(as(e,e.next)||pt(e.prev,e,e.next)===0)){if(Oa(e),e=t=e.prev,e===e.next)break;$=!0}else e=e.next;while($||e!==t);return t}function pa(U,t,e,$,i,a,_){if(!U)return;!_&&a&&IP(U,$,i,a);let s=U,c,o;for(;U.prev!==U.next;){if(c=U.prev,o=U.next,a?lP(U,$,i,a):hP(U)){t.push(c.i/e|0),t.push(U.i/e|0),t.push(o.i/e|0),Oa(U),U=o.next,s=o.next;continue}if(U=o,U===s){_?_===1?(U=AP(m$(U),t,e),pa(U,t,e,$,i,a,2)):_===2&&bP(U,t,e,$,i,a):pa(m$(U),t,e,$,i,a,1);break}}}function hP(U){let t=U.prev,e=U,$=U.next;if(pt(t,e,$)>=0)return!1;let i=t.x,a=e.x,_=$.x,s=t.y,c=e.y,o=$.y,n=i<a?i<_?i:_:a<_?a:_,d=s<c?s<o?s:o:c<o?c:o,r=i>a?i>_?i:_:a>_?a:_,h=s>c?s>o?s:o:c>o?c:o,A=$.next;for(;A!==t;){if(A.x>=n&&A.x<=r&&A.y>=d&&A.y<=h&&ni(i,s,a,c,_,o,A.x,A.y)&&pt(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function lP(U,t,e,$){let i=U.prev,a=U,_=U.next;if(pt(i,a,_)>=0)return!1;let s=i.x,c=a.x,o=_.x,n=i.y,d=a.y,r=_.y,h=s<c?s<o?s:o:c<o?c:o,A=n<d?n<r?n:r:d<r?d:r,b=s>c?s>o?s:o:c>o?c:o,l=n>d?n>r?n:r:d>r?d:r,H=ro(h,A,t,e,$),T=ro(b,l,t,e,$),B=U.prevZ,P=U.nextZ;for(;B&&B.z>=H&&P&&P.z<=T;){if(B.x>=h&&B.x<=b&&B.y>=A&&B.y<=l&&B!==i&&B!==_&&ni(s,n,c,d,o,r,B.x,B.y)&&pt(B.prev,B,B.next)>=0||(B=B.prevZ,P.x>=h&&P.x<=b&&P.y>=A&&P.y<=l&&P!==i&&P!==_&&ni(s,n,c,d,o,r,P.x,P.y)&&pt(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;B&&B.z>=H;){if(B.x>=h&&B.x<=b&&B.y>=A&&B.y<=l&&B!==i&&B!==_&&ni(s,n,c,d,o,r,B.x,B.y)&&pt(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;P&&P.z<=T;){if(P.x>=h&&P.x<=b&&P.y>=A&&P.y<=l&&P!==i&&P!==_&&ni(s,n,c,d,o,r,P.x,P.y)&&pt(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function AP(U,t,e){let $=U;do{let i=$.prev,a=$.next.next;!as(i,a)&&Nr(i,$,$.next,a)&&Ia(i,a)&&Ia(a,i)&&(t.push(i.i/e|0),t.push($.i/e|0),t.push(a.i/e|0),Oa($),Oa($.next),$=U=a),$=$.next}while($!==U);return m$($)}function bP(U,t,e,$,i,a){let _=U;do{let s=_.next.next;for(;s!==_.prev;){if(_.i!==s.i&&xP(_,s)){let c=Yr(_,s);_=m$(_,_.next),c=m$(c,c.next),pa(_,t,e,$,i,a,0),pa(c,t,e,$,i,a,0);return}s=s.next}_=_.next}while(_!==U)}function DP(U,t,e,$){let i=[],a,_,s,c,o;for(a=0,_=t.length;a<_;a++)s=t[a]*$,c=a<_-1?t[a+1]*$:U.length,o=Zr(U,s,c,$,!1),o===o.next&&(o.steiner=!0),i.push(KP(o));for(i.sort(PP),a=0;a<i.length;a++)e=TP(i[a],e);return e}function PP(U,t){return U.x-t.x}function TP(U,t){let e=BP(U,t);if(!e)return t;let $=Yr(e,U);return m$($,$.next),m$(e,e.next)}function BP(U,t){let e=t,$=-1/0,i,a=U.x,_=U.y;do{if(_<=e.y&&_>=e.next.y&&e.next.y!==e.y){let r=e.x+(_-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(r<=a&&r>$&&($=r,i=e.x<e.next.x?e:e.next,r===a))return i}e=e.next}while(e!==t);if(!i)return null;let s=i,c=i.x,o=i.y,n=1/0,d;e=i;do a>=e.x&&e.x>=c&&a!==e.x&&ni(_<o?a:$,_,c,o,_<o?$:a,_,e.x,e.y)&&(d=Math.abs(_-e.y)/(a-e.x),Ia(e,U)&&(d<n||d===n&&(e.x>i.x||e.x===i.x&&pP(i,e)))&&(i=e,n=d)),e=e.next;while(e!==s);return i}function pP(U,t){return pt(U.prev,U,t.prev)<0&&pt(t.next,U,U.next)<0}function IP(U,t,e,$){let i=U;do i.z===0&&(i.z=ro(i.x,i.y,t,e,$)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==U);i.prevZ.nextZ=null,i.prevZ=null,OP(i)}function OP(U){let t,e,$,i,a,_,s,c,o=1;do{for(e=U,U=null,a=null,_=0;e;){for(_++,$=e,s=0,t=0;t<o&&(s++,$=$.nextZ,!!$);t++);for(c=o;s>0||c>0&&$;)s!==0&&(c===0||!$||e.z<=$.z)?(i=e,e=e.nextZ,s--):(i=$,$=$.nextZ,c--),a?a.nextZ=i:U=i,i.prevZ=a,a=i;e=$}a.nextZ=null,o*=2}while(_>1);return U}function ro(U,t,e,$,i){return U=(U-e)*i|0,t=(t-$)*i|0,U=(U|U<<8)&16711935,U=(U|U<<4)&252645135,U=(U|U<<2)&858993459,U=(U|U<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,U|t<<1}function KP(U){let t=U,e=U;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==U);return e}function ni(U,t,e,$,i,a,_,s){return(i-_)*(t-s)>=(U-_)*(a-s)&&(U-_)*($-s)>=(e-_)*(t-s)&&(e-_)*(a-s)>=(i-_)*($-s)}function xP(U,t){return U.next.i!==t.i&&U.prev.i!==t.i&&!SP(U,t)&&(Ia(U,t)&&Ia(t,U)&&GP(U,t)&&(pt(U.prev,U,t.prev)||pt(U,t.prev,t))||as(U,t)&&pt(U.prev,U,U.next)>0&&pt(t.prev,t,t.next)>0)}function pt(U,t,e){return(t.y-U.y)*(e.x-t.x)-(t.x-U.x)*(e.y-t.y)}function as(U,t){return U.x===t.x&&U.y===t.y}function Nr(U,t,e,$){let i=A_(pt(U,t,e)),a=A_(pt(U,t,$)),_=A_(pt(e,$,U)),s=A_(pt(e,$,t));return!!(i!==a&&_!==s||i===0&&l_(U,e,t)||a===0&&l_(U,$,t)||_===0&&l_(e,U,$)||s===0&&l_(e,t,$))}function l_(U,t,e){return t.x<=Math.max(U.x,e.x)&&t.x>=Math.min(U.x,e.x)&&t.y<=Math.max(U.y,e.y)&&t.y>=Math.min(U.y,e.y)}function A_(U){return U>0?1:U<0?-1:0}function SP(U,t){let e=U;do{if(e.i!==U.i&&e.next.i!==U.i&&e.i!==t.i&&e.next.i!==t.i&&Nr(e,e.next,U,t))return!0;e=e.next}while(e!==U);return!1}function Ia(U,t){return pt(U.prev,U,U.next)<0?pt(U,t,U.next)>=0&&pt(U,U.prev,t)>=0:pt(U,t,U.prev)<0||pt(U,U.next,t)<0}function GP(U,t){let e=U,$=!1,i=(U.x+t.x)/2,a=(U.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&($=!$),e=e.next;while(e!==U);return $}function Yr(U,t){let e=new Ho(U.i,U.x,U.y),$=new Ho(t.i,t.x,t.y),i=U.next,a=t.prev;return U.next=t,t.prev=U,e.next=i,i.prev=e,$.next=e,e.prev=$,a.next=$,$.prev=a,$}function Dr(U,t,e,$){let i=new Ho(U,t,e);return $?(i.next=$.next,i.prev=$,$.next.prev=i,$.next=i):(i.prev=i,i.next=i),i}function Oa(U){U.next.prev=U.prev,U.prev.next=U.next,U.prevZ&&(U.prevZ.nextZ=U.nextZ),U.nextZ&&(U.nextZ.prevZ=U.prevZ)}function Ho(U,t,e){this.i=U,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function XP(U,t,e,$){let i=0;for(let a=t,_=e-$;a<e;a+=$)i+=(U[_]-U[a])*(U[a+1]+U[_+1]),_=a;return i}var Ka=class U{static area(t){let e=t.length,$=0;for(let i=e-1,a=0;a<e;i=a++)$+=t[i].x*t[a].y-t[a].x*t[i].y;return $*.5}static isClockWise(t){return U.area(t)<0}static triangulateShape(t,e){let $=[],i=[],a=[];Pr(t),Tr($,t);let _=t.length;e.forEach(Pr);for(let c=0;c<e.length;c++)i.push(_),_+=e[c].length,Tr($,e[c]);let s=HP.triangulate($,i);for(let c=0;c<s.length;c+=3)a.push(s.slice(c,c+3));return a}};function Pr(U){let t=U.length;t>2&&U[t-1].equals(U[0])&&U.pop()}function Tr(U,t){for(let e=0;e<t.length;e++)U.push(t[e].x),U.push(t[e].y)}var W_=class U extends at{constructor(t=1,e=32,$=16,i=0,a=Math.PI*2,_=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:$,phiStart:i,phiLength:a,thetaStart:_,thetaLength:s},e=Math.max(3,Math.floor(e)),$=Math.max(2,Math.floor($));let c=Math.min(_+s,Math.PI),o=0,n=[],d=new g,r=new g,h=[],A=[],b=[],l=[];for(let H=0;H<=$;H++){let T=[],B=H/$,P=0;H===0&&_===0?P=.5/e:H===$&&c===Math.PI&&(P=-.5/e);for(let K=0;K<=e;K++){let O=K/e;d.x=-t*Math.cos(i+O*a)*Math.sin(_+B*s),d.y=t*Math.cos(_+B*s),d.z=t*Math.sin(i+O*a)*Math.sin(_+B*s),A.push(d.x,d.y,d.z),r.copy(d).normalize(),b.push(r.x,r.y,r.z),l.push(O+P,1-B),T.push(o++)}n.push(T)}for(let H=0;H<$;H++)for(let T=0;T<e;T++){let B=n[H][T+1],P=n[H][T],K=n[H+1][T],O=n[H+1][T+1];(H!==0||_>0)&&h.push(B,P,O),(H!==$-1||c<Math.PI)&&h.push(P,K,O)}this.setIndex(h),this.setAttribute("position",new J0(A,3)),this.setAttribute("normal",new J0(b,3)),this.setAttribute("uv",new J0(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var M_=class U extends at{constructor(t=1,e=.4,$=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:$,tubularSegments:i,arc:a},$=Math.floor($),i=Math.floor(i);let _=[],s=[],c=[],o=[],n=new g,d=new g,r=new g;for(let h=0;h<=$;h++)for(let A=0;A<=i;A++){let b=A/i*a,l=h/$*Math.PI*2;d.x=(t+e*Math.cos(l))*Math.cos(b),d.y=(t+e*Math.cos(l))*Math.sin(b),d.z=e*Math.sin(l),s.push(d.x,d.y,d.z),n.x=t*Math.cos(b),n.y=t*Math.sin(b),r.subVectors(d,n).normalize(),c.push(r.x,r.y,r.z),o.push(A/i),o.push(h/$)}for(let h=1;h<=$;h++)for(let A=1;A<=i;A++){let b=(i+1)*h+A-1,l=(i+1)*(h-1)+A-1,H=(i+1)*(h-1)+A,T=(i+1)*h+A;_.push(b,l,T),_.push(l,H,T)}this.setIndex(_),this.setAttribute("position",new J0(s,3)),this.setAttribute("normal",new J0(c,3)),this.setAttribute("uv",new J0(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Si=class extends ie{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new X0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new u0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Te=class extends Si{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new u0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new X0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},V_=class extends ie{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new X0(16777215),this.specular=new X0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new u0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cU=class extends ie{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new X0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Us,this.normalScale=new u0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function b_(U,t,e){return!U||!e&&U.constructor===t?U:typeof t.BYTES_PER_ELEMENT=="number"?new t(U):Array.prototype.slice.call(U)}function LP(U){return ArrayBuffer.isView(U)&&!(U instanceof DataView)}function mP(U){function t(i,a){return U[i]-U[a]}let e=U.length,$=new Array(e);for(let i=0;i!==e;++i)$[i]=i;return $.sort(t),$}function Br(U,t,e){let $=U.length,i=new U.constructor($);for(let a=0,_=0;_!==$;++a){let s=e[a]*t;for(let c=0;c!==t;++c)i[_++]=U[s+c]}return i}function vr(U,t,e,$){let i=1,a=U[0];for(;a!==void 0&&a[$]===void 0;)a=U[i++];if(a===void 0)return;let _=a[$];if(_!==void 0)if(Array.isArray(_))do _=a[$],_!==void 0&&(t.push(a.time),e.push.apply(e,_)),a=U[i++];while(a!==void 0);else if(_.toArray!==void 0)do _=a[$],_!==void 0&&(t.push(a.time),_.toArray(e,e.length)),a=U[i++];while(a!==void 0);else do _=a[$],_!==void 0&&(t.push(a.time),e.push(_)),a=U[i++];while(a!==void 0)}var i$=class{constructor(t,e,$,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor($),this.sampleValues=e,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,$=this._cachedIndex,i=e[$],a=e[$-1];U:{t:{let _;e:{$:if(!(t<i)){for(let s=$+2;;){if(i===void 0){if(t<a)break $;return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===s)break;if(a=i,i=e[++$],t<i)break t}_=e.length;break e}if(!(t>=a)){let s=e[1];t<s&&($=2,a=s);for(let c=$-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===c)break;if(i=a,a=e[--$-1],t>=a)break t}_=$,$=0;break e}break U}for(;$<_;){let s=$+_>>>1;t<e[s]?_=s:$=s+1}if(i=e[$],a=e[$-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,a,i)}return this.interpolate_($,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=t*i;for(let _=0;_!==i;++_)e[_]=$[a+_];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends i${constructor(t,e,$,i){super(t,e,$,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sd,endingEnd:sd}}intervalChanged_(t,e,$){let i=this.parameterPositions,a=t-2,_=t+1,s=i[a],c=i[_];if(s===void 0)switch(this.getSettings_().endingStart){case cd:a=t,s=2*e-$;break;case od:a=i.length-2,s=e+i[a]-i[a+1];break;default:a=t,s=$}if(c===void 0)switch(this.getSettings_().endingEnd){case cd:_=t,c=2*$-e;break;case od:_=1,c=$+i[1]-i[0];break;default:_=t-1,c=e}let o=($-e)*.5,n=this.valueSize;this._weightPrev=o/(e-s),this._weightNext=o/(c-$),this._offsetPrev=a*n,this._offsetNext=_*n}interpolate_(t,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=t*s,o=c-s,n=this._offsetPrev,d=this._offsetNext,r=this._weightPrev,h=this._weightNext,A=($-e)/(i-e),b=A*A,l=b*A,H=-r*l+2*r*b-r*A,T=(1+r)*l+(-1.5-2*r)*b+(-.5+r)*A+1,B=(-1-h)*l+(1.5+h)*b+.5*A,P=h*l-h*b;for(let K=0;K!==s;++K)a[K]=H*_[n+K]+T*_[o+K]+B*_[c+K]+P*_[d+K];return a}},lo=class extends i${constructor(t,e,$,i){super(t,e,$,i)}interpolate_(t,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=t*s,o=c-s,n=($-e)/(i-e),d=1-n;for(let r=0;r!==s;++r)a[r]=_[o+r]*d+_[c+r]*n;return a}},Ao=class extends i${constructor(t,e,$,i){super(t,e,$,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ke=class{constructor(t,e,$,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=b_(e,this.TimeBufferType),this.values=b_($,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,$;if(e.toJSON!==this.toJSON)$=e.toJSON(t);else{$={name:t.name,times:b_(t.times,Array),values:b_(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&($.interpolation=i)}return $.type=t.ValueTypeName,$}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ti:e=this.InterpolantFactoryMethodDiscrete;break;case Bi:e=this.InterpolantFactoryMethodLinear;break;case Cs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ti;case this.InterpolantFactoryMethodLinear:return Bi;case this.InterpolantFactoryMethodSmooth:return Cs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]*=t}return this}trim(t,e){let $=this.times,i=$.length,a=0,_=i-1;for(;a!==i&&$[a]<t;)++a;for(;_!==-1&&$[_]>e;)--_;if(++_,a!==0||_!==i){a>=_&&(_=Math.max(_,1),a=_-1);let s=this.getValueSize();this.times=$.slice(a,_),this.values=this.values.slice(a*s,_*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let $=this.times,i=this.values,a=$.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let _=null;for(let s=0;s!==a;s++){let c=$[s];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,c),t=!1;break}if(_!==null&&_>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,c,_),t=!1;break}_=c}if(i!==void 0&&LP(i))for(let s=0,c=i.length;s!==c;++s){let o=i[s];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),$=this.getValueSize(),i=this.getInterpolation()===Cs,a=t.length-1,_=1;for(let s=1;s<a;++s){let c=!1,o=t[s],n=t[s+1];if(o!==n&&(s!==1||o!==t[0]))if(i)c=!0;else{let d=s*$,r=d-$,h=d+$;for(let A=0;A!==$;++A){let b=e[d+A];if(b!==e[r+A]||b!==e[h+A]){c=!0;break}}}if(c){if(s!==_){t[_]=t[s];let d=s*$,r=_*$;for(let h=0;h!==$;++h)e[r+h]=e[d+h]}++_}}if(a>0){t[_]=t[a];for(let s=a*$,c=_*$,o=0;o!==$;++o)e[c+o]=e[s+o];++_}return _!==t.length?(this.times=t.slice(0,_),this.values=e.slice(0,_*$)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),$=this.constructor,i=new $(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ke.prototype.TimeBufferType=Float32Array;ke.prototype.ValueBufferType=Float32Array;ke.prototype.DefaultInterpolation=Bi;var a$=class extends ke{constructor(t,e,$){super(t,e,$)}};a$.prototype.ValueTypeName="bool";a$.prototype.ValueBufferType=Array;a$.prototype.DefaultInterpolation=Ti;a$.prototype.InterpolantFactoryMethodLinear=void 0;a$.prototype.InterpolantFactoryMethodSmooth=void 0;var w_=class extends ke{};w_.prototype.ValueTypeName="color";var LU=class extends ke{};LU.prototype.ValueTypeName="number";var bo=class extends i${constructor(t,e,$,i){super(t,e,$,i)}interpolate_(t,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=($-e)/(i-e),o=t*s;for(let n=o+s;o!==n;o+=4)De.slerpFlat(a,0,_,o-s,_,o,c);return a}},mU=class extends ke{InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};mU.prototype.ValueTypeName="quaternion";mU.prototype.InterpolantFactoryMethodSmooth=void 0;var _$=class extends ke{constructor(t,e,$){super(t,e,$)}};_$.prototype.ValueTypeName="string";_$.prototype.ValueBufferType=Array;_$.prototype.DefaultInterpolation=Ti;_$.prototype.InterpolantFactoryMethodLinear=void 0;_$.prototype.InterpolantFactoryMethodSmooth=void 0;var fU=class extends ke{};fU.prototype.ValueTypeName="vector";var q_=class{constructor(t="",e=-1,$=[],i=Qh){this.name=t,this.tracks=$,this.duration=e,this.blendMode=i,this.uuid=qe(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],$=t.tracks,i=1/(t.fps||1);for(let _=0,s=$.length;_!==s;++_)e.push(CP($[_]).scale(i));let a=new this(t.name,t.duration,e,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){let e=[],$=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,_=$.length;a!==_;++a)e.push(ke.toJSON($[a]));return i}static CreateFromMorphTargetSequence(t,e,$,i){let a=e.length,_=[];for(let s=0;s<a;s++){let c=[],o=[];c.push((s+a-1)%a,s,(s+1)%a),o.push(0,1,0);let n=mP(c);c=Br(c,1,n),o=Br(o,1,n),!i&&c[0]===0&&(c.push(a),o.push(o[0])),_.push(new LU(".morphTargetInfluences["+e[s].name+"]",c,o).scale(1/$))}return new this(t,-1,_)}static findByName(t,e){let $=t;if(!Array.isArray(t)){let i=t;$=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<$.length;i++)if($[i].name===e)return $[i];return null}static CreateClipsFromMorphTargetSequences(t,e,$){let i={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,c=t.length;s<c;s++){let o=t[s],n=o.name.match(a);if(n&&n.length>1){let d=n[1],r=i[d];r||(i[d]=r=[]),r.push(o)}}let _=[];for(let s in i)_.push(this.CreateFromMorphTargetSequence(s,i[s],e,$));return _}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let $=function(d,r,h,A,b){if(h.length!==0){let l=[],H=[];vr(h,l,H,A),l.length!==0&&b.push(new d(r,l,H))}},i=[],a=t.name||"default",_=t.fps||30,s=t.blendMode,c=t.length||-1,o=t.hierarchy||[];for(let d=0;d<o.length;d++){let r=o[d].keys;if(!(!r||r.length===0))if(r[0].morphTargets){let h={},A;for(A=0;A<r.length;A++)if(r[A].morphTargets)for(let b=0;b<r[A].morphTargets.length;b++)h[r[A].morphTargets[b]]=-1;for(let b in h){let l=[],H=[];for(let T=0;T!==r[A].morphTargets.length;++T){let B=r[A];l.push(B.time),H.push(B.morphTarget===b?1:0)}i.push(new LU(".morphTargetInfluence["+b+"]",l,H))}c=h.length*_}else{let h=".bones["+e[d].name+"]";$(fU,h+".position",r,"pos",i),$(mU,h+".quaternion",r,"rot",i),$(fU,h+".scale",r,"scl",i)}}return i.length===0?null:new this(a,c,i,s)}resetDuration(){let t=this.tracks,e=0;for(let $=0,i=t.length;$!==i;++$){let a=this.tracks[$];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fP(U){switch(U.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return LU;case"vector":case"vector2":case"vector3":case"vector4":return fU;case"color":return w_;case"quaternion":return mU;case"bool":case"boolean":return a$;case"string":return _$}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+U)}function CP(U){if(U.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=fP(U.type);if(U.times===void 0){let e=[],$=[];vr(U.keys,e,$,"value"),U.times=e,U.values=$}return t.parse!==void 0?t.parse(U):new t(U.name,U.times,U.values,U.interpolation)}var zU={enabled:!1,files:{},add:function(U,t){this.enabled!==!1&&(this.files[U]=t)},get:function(U){if(this.enabled!==!1)return this.files[U]},remove:function(U){delete this.files[U]},clear:function(){this.files={}}},Do=class{constructor(t,e,$){let i=this,a=!1,_=0,s=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=$,this.itemStart=function(n){s++,a===!1&&i.onStart!==void 0&&i.onStart(n,_,s),a=!0},this.itemEnd=function(n){_++,i.onProgress!==void 0&&i.onProgress(n,_,s),_===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(n){i.onError!==void 0&&i.onError(n)},this.resolveURL=function(n){return c?c(n):n},this.setURLModifier=function(n){return c=n,this},this.addHandler=function(n,d){return o.push(n,d),this},this.removeHandler=function(n){let d=o.indexOf(n);return d!==-1&&o.splice(d,2),this},this.getHandler=function(n){for(let d=0,r=o.length;d<r;d+=2){let h=o[d],A=o[d+1];if(h.global&&(h.lastIndex=0),h.test(n))return A}return null}}},go=new Do,CU=class{constructor(t){this.manager=t!==void 0?t:go,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let $=this;return new Promise(function(i,a){$.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};CU.DEFAULT_MATERIAL_NAME="__DEFAULT";var OU={},Po=class extends Error{constructor(t,e){super(t),this.response=e}},xa=class extends CU{constructor(t){super(t)}load(t,e,$,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=zU.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(OU[t]!==void 0){OU[t].push({onLoad:e,onProgress:$,onError:i});return}OU[t]=[],OU[t].push({onLoad:e,onProgress:$,onError:i});let _=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,c=this.responseType;fetch(_).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let n=OU[t],d=o.body.getReader(),r=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),h=r?parseInt(r):0,A=h!==0,b=0,l=new ReadableStream({start(H){T();function T(){d.read().then(({done:B,value:P})=>{if(B)H.close();else{b+=P.byteLength;let K=new ProgressEvent("progress",{lengthComputable:A,loaded:b,total:h});for(let O=0,x=n.length;O<x;O++){let D=n[O];D.onProgress&&D.onProgress(K)}H.enqueue(P),T()}},B=>{H.error(B)})}}});return new Response(l)}else throw new Po(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(n=>new DOMParser().parseFromString(n,s));case"json":return o.json();default:if(s===void 0)return o.text();{let d=/charset="?([^;"\s]*)"?/i.exec(s),r=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(r);return o.arrayBuffer().then(A=>h.decode(A))}}}).then(o=>{zU.add(t,o);let n=OU[t];delete OU[t];for(let d=0,r=n.length;d<r;d++){let h=n[d];h.onLoad&&h.onLoad(o)}}).catch(o=>{let n=OU[t];if(n===void 0)throw this.manager.itemError(t),o;delete OU[t];for(let d=0,r=n.length;d<r;d++){let h=n[d];h.onError&&h.onError(o)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var To=class extends CU{constructor(t){super(t)}load(t,e,$,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,_=zU.get(t);if(_!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(_),a.manager.itemEnd(t)},0),_;let s=Ha("img");function c(){n(),zU.add(t,this),e&&e(this),a.manager.itemEnd(t)}function o(d){n(),i&&i(d),a.manager.itemError(t),a.manager.itemEnd(t)}function n(){s.removeEventListener("load",c,!1),s.removeEventListener("error",o,!1)}return s.addEventListener("load",c,!1),s.addEventListener("error",o,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(t),s.src=t,s}};var Gi=class extends CU{constructor(t){super(t)}load(t,e,$,i){let a=new Vt,_=new To(this.manager);return _.setCrossOrigin(this.crossOrigin),_.setPath(this.path),_.load(t,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},$,i),a}},Xi=class extends ot{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new X0(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},j_=class extends Xi{constructor(t,e,$){super(t,$),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X0(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new V0,pr=new g,Ir=new g,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new u0(512,512),this.map=null,this.mapPass=null,this.matrix=new V0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new u0(1,1),this._viewportCount=1,this._viewports=[new y0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,$=this.matrix;pr.setFromMatrixPosition(t.matrixWorld),e.position.copy(pr),Ir.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ir),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),$.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),$.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=class extends Sa{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,$=pi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;($!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=$,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Z_=class extends Xi{constructor(t,e,$=0,i=Math.PI/3,a=0,_=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=$,this.angle=i,this.penumbra=a,this.decay=_,this.map=null,this.shadow=new Bo}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Or=new V0,ia=new g,nc=new g,po=class extends Sa{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new u0(4,2),this._viewportCount=6,this._viewports=[new y0(2,1,1,1),new y0(0,1,1,1),new y0(3,1,1,1),new y0(1,1,1,1),new y0(3,0,1,1),new y0(1,0,1,1)],this._cubeDirections=[new g(1,0,0),new g(-1,0,0),new g(0,0,1),new g(0,0,-1),new g(0,1,0),new g(0,-1,0)],this._cubeUps=[new g(0,1,0),new g(0,1,0),new g(0,1,0),new g(0,1,0),new g(0,0,1),new g(0,0,-1)]}updateMatrices(t,e=0){let $=this.camera,i=this.matrix,a=t.distance||$.far;a!==$.far&&($.far=a,$.updateProjectionMatrix()),ia.setFromMatrixPosition(t.matrixWorld),$.position.copy(ia),nc.copy($.position),nc.add(this._cubeDirections[e]),$.up.copy(this._cubeUps[e]),$.lookAt(nc),$.updateMatrixWorld(),i.makeTranslation(-ia.x,-ia.y,-ia.z),Or.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Or)}},N_=class extends Xi{constructor(t,e,$=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=i,this.shadow=new po}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Io=class extends Sa{constructor(){super(new $$(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Io}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var s$=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let $=0,i=t.length;$<i;$++)e+=String.fromCharCode(t[$]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Y_=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var v_=class extends CU{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,$,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,_=zU.get(t);if(_!==void 0){if(a.manager.itemStart(t),_.then){_.then(o=>{e&&e(o),a.manager.itemEnd(t)}).catch(o=>{i&&i(o)});return}return setTimeout(function(){e&&e(_),a.manager.itemEnd(t)},0),_}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let c=fetch(t,s).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(o){return zU.add(t,o),e&&e(o),a.manager.itemEnd(t),o}).catch(function(o){i&&i(o),zU.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});zU.add(t,c),a.manager.itemStart(t)}};var uo="\\[\\]\\.:\\/",kP=new RegExp("["+uo+"]","g"),Eo="[^"+uo+"]",FP="[^"+uo.replace("\\.","")+"]",RP=/((?:WC+[\/:])*)/.source.replace("WC",Eo),gP=/(WCOD+)?/.source.replace("WCOD",FP),uP=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eo),EP=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eo),JP=new RegExp("^"+RP+gP+uP+EP+"$"),QP=["material","materials","bones","map"],Oo=class{constructor(t,e,$){let i=$||At.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let $=this._targetGroup.nCachedObjects_,i=this._bindings[$];i!==void 0&&i.getValue(t,e)}setValue(t,e){let $=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=$.length;i!==a;++i)$[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=t.length;e!==$;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=t.length;e!==$;++e)t[e].unbind()}},At=class U{constructor(t,e,$){this.path=e,this.parsedPath=$||U.parseTrackName(e),this.node=U.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,$){return t&&t.isAnimationObjectGroup?new U.Composite(t,e,$):new U(t,e,$)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kP,"")}static parseTrackName(t){let e=JP.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let $={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=$.nodeName&&$.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=$.nodeName.substring(i+1);QP.indexOf(a)!==-1&&($.nodeName=$.nodeName.substring(0,i),$.objectName=a)}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return $}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let $=t.skeleton.getBoneByName(e);if($!==void 0)return $}if(t.children){let $=function(a){for(let _=0;_<a.length;_++){let s=a[_];if(s.name===e||s.uuid===e)return s;let c=$(s.children);if(c)return c}return null},i=$(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)t[e++]=$[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,$=e.objectName,i=e.propertyName,a=e.propertyIndex;if(t||(t=U.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let o=e.objectIndex;switch($){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===o){o=n;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[$]}if(o!==void 0){if(t[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let _=t[i];if(_===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=_,this.propertyIndex=a}else _.fromArray!==void 0&&_.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=_):Array.isArray(_)?(c=this.BindingType.EntireArray,this.resolvedProperty=_):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Oo;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LB=new Float32Array(1);var Kr=new V0,y_=class{constructor(t,e,$=0,i=1/0){this.ray=new x$(t,e),this.near=$,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kr.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kr),this}intersectObject(t,e=!0,$=[]){return Ko(t,this,$,e),$.sort(xr),$}intersectObjects(t,e=!0,$=[]){for(let i=0,a=t.length;i<a;i++)Ko(t[i],this,$,e);return $.sort(xr),$}};function xr(U,t){return U.distance-t.distance}function Ko(U,t,e,$){let i=!0;if(U.layers.test(t.layers)&&U.raycast(t,e)===!1&&(i=!1),i===!0&&$===!0){let a=U.children;for(let _=0,s=a.length;_<s;_++)Ko(a[_],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _s=new Uint16Array([1311,1319,1324,1332,1312,1284,1326,1337,1334,1338,1341,1352,1352,1362,1366,1383,1383,1382,1378,1378,1378,1382,1384,1386,1386,1390,1393,1409,1409,1420,1434,1450,1440,1459,1450,1398,1429,1449,1465,1473,1463,1458,1456,1460,1465,1468,1473,1481,1490,1498,1504,1506,1510,1516,1522,1528,1543,1543,1552,1562,1578,1578,1580,1583,1590,1590,1591,1591,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1311,1319,1324,1332,1312,1284,1326,1334,1334,1338,1341,1352,1352,1362,1366,1375,1375,1372,1368,1370,1370,1366,1367,1371,1371,1374,1378,1385,1393,1404,1416,1427,1446,1456,1451,1439,1393,1400,1447,1464,1458,1454,1453,1455,1458,1463,1469,1478,1489,1494,1500,1504,1507,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1314,1284,1337,1295,1295,1345,1369,1368,1368,1370,1365,1358,1358,1356,1361,1358,1358,1353,1352,1356,1356,1358,1361,1363,1363,1367,1372,1379,1386,1395,1406,1416,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1500,1504,1510,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1577,1577,1577,1579,1582,1586,1582,1585,1584,1587,1593,1596,1599,1165,1146,1223,1251,1251,1346,1377,1377,1377,1377,1370,1361,1361,1355,1355,1349,1349,1345,1345,1348,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1498,1501,1504,1504,1506,1510,1516,1516,1521,1527,1535,1535,1540,1543,1548,1548,1550,1553,1557,1557,1560,1566,1570,1573,1574,1575,1574,1579,1582,1588,1591,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1349,1349,1345,1345,1347,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1416,1427,1435,1445,1456,1459,1444,1440,1443,1445,1446,1448,1450,1455,1460,1470,1485,1485,1489,1490,1490,1490,1493,1500,1509,1509,1514,1519,1528,1528,1531,1535,1539,1539,1542,1543,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1346,1340,1338,1338,1339,1341,1341,1342,1344,1347,1354,1358,1362,1367,1374,1382,1389,1397,1403,1412,1423,1431,1436,1436,1439,1438,1444,1448,1450,1456,1456,1460,1465,1478,1478,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1196,1169,1177,1347,1347,1347,1319,1359,1359,1365,1365,1351,1351,1340,1336,1332,1329,1327,1327,1330,1333,1336,1336,1341,1343,1351,1355,1358,1362,1371,1375,1382,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1535,1541,1546,1551,1555,1557,1547,1551,1553,1558,1560,1562,1564,1325,1342,1288,1361,1361,1300,1260,1346,1346,1364,1360,1355,1343,1334,1329,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1477,1477,1478,1478,1484,1488,1492,1492,1497,1501,1505,1508,1511,1512,1514,1516,1519,1519,1523,1528,1533,1536,1541,1541,1541,1544,1547,1552,1552,1554,1558,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1381,1389,1396,1403,1422,1422,1437,1449,1466,1466,1473,1475,1468,1468,1461,1457,1462,1462,1466,1469,1472,1472,1477,1479,1483,1487,1492,1496,1499,1502,1505,1507,1509,1510,1512,1514,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1320,1319,1316,1318,1322,1329,1343,1327,1326,1355,1370,1367,1365,1360,1363,1365,1368,1381,1381,1387,1397,1399,1399,1426,1461,1471,1471,1473,1454,1467,1467,1457,1454,1457,1457,1460,1468,1469,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1302,1314,1332,1339,1316,1285,1327,1377,1362,1302,1328,1337,1328,1318,1315,1313,1312,1312,1314,1321,1335,1356,1296,1244,1319,1370,1375,1372,1367,1367,1364,1367,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1453,1453,1460,1468,1468,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1516,1520,1521,1525,1525,1528,1525,1527,1529,1530,1530,1535,1538,1285,1329,1305,1315,1311,1360,1356,1354,1357,1337,1342,1337,1324,1314,1311,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1449,1453,1455,1464,1467,1469,1469,1471,1471,1475,1480,1484,1486,1490,1492,1494,1497,1499,1501,1505,1506,1509,1511,1513,1515,1516,1520,1521,1523,1525,1525,1529,1530,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1395,1396,1433,1433,1439,1439,1394,1394,1431,1451,1451,1451,1444,1441,1440,1445,1451,1456,1458,1460,1461,1466,1468,1471,1476,1480,1483,1486,1488,1491,1493,1497,1501,1502,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1308,1312,1320,1326,1292,1302,1302,1250,1241,1272,1272,1349,1397,1397,1397,1389,1383,1384,1384,1392,1406,1436,1436,1409,1430,1402,1402,1430,1451,1451,1447,1441,1438,1439,1443,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1282,1264,1235,1183,1184,1188,1244,1321,1317,1328,1333,1322,1315,1308,1309,1290,1319,1335,1361,1276,1294,1294,1193,1212,1308,1308,1375,1400,1406,1406,1403,1402,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1504,1506,1506,1506,1508,1512,1509,1509,1511,1512,1512,1512,1515,1172,1130,1149,1235,1221,1198,1235,1321,1311,1337,1323,1315,1311,1316,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1442,1445,1449,1453,1454,1457,1455,1461,1460,1463,1467,1474,1480,1484,1493,1508,1508,1485,1464,1504,1504,1510,1506,1504,1504,1507,1510,1509,1509,1510,1514,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1291,1300,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1397,1397,1394,1407,1388,1363,1393,1434,1438,1448,1447,1437,1437,1428,1426,1433,1430,1428,1431,1432,1435,1437,1441,1445,1449,1453,1455,1459,1461,1474,1474,1482,1490,1515,1515,1498,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1300,1300,1304,1316,1326,1326,1347,1345,1341,1341,1356,1330,1352,1352,1315,1334,1397,1397,1399,1400,1396,1383,1379,1390,1409,1422,1366,1426,1446,1448,1444,1442,1426,1415,1414,1416,1417,1418,1422,1424,1428,1431,1434,1438,1442,1446,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1288,1239,1246,1304,1287,1291,1302,1305,1300,1300,1294,1291,1269,1269,1286,1288,1295,1295,1299,1306,1318,1318,1328,1337,1348,1348,1341,1368,1393,1393,1392,1391,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1418,1422,1424,1428,1431,1434,1438,1442,1449,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1495,1505,1505,1508,1503,1502,1502,1507,1515,1518,1522,1525,1527,1277,1275,1283,1285,1282,1282,1281,1273,1256,1256,1254,1251,1254,1254,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1329,1329,1336,1347,1359,1368,1372,1364,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1410,1412,1415,1420,1424,1428,1431,1430,1436,1436,1442,1449,1461,1461,1465,1472,1485,1485,1493,1498,1502,1502,1496,1494,1499,1499,1505,1521,1511,1501,1507,1536,1252,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1321,1329,1336,1347,1359,1368,1372,1364,1353,1346,1346,1351,1360,1374,1361,1369,1374,1377,1378,1378,1378,1379,1382,1384,1388,1392,1396,1400,1404,1414,1414,1418,1422,1432,1432,1437,1443,1454,1454,1459,1466,1476,1476,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1246,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1238,1246,1253,1253,1261,1266,1262,1268,1269,1276,1281,1290,1293,1297,1302,1308,1310,1311,1313,1312,1316,1321,1328,1334,1342,1349,1353,1357,1359,1361,1366,1367,1370,1374,1378,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1225,1225,1226,1208,1208,1208,1209,1208,1206,1206,1204,1202,1205,1205,1208,1210,1217,1217,1228,1240,1248,1255,1256,1260,1268,1274,1275,1281,1285,1289,1292,1295,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1472,1476,1478,1481,1480,1483,1479,1482,1488,1495,1504,1512,1513,1511,1195,1195,1195,1192,1192,1192,1194,1192,1190,1190,1190,1188,1193,1193,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1378,1378,1383,1388,1400,1400,1404,1402,1414,1414,1420,1425,1434,1434,1441,1446,1451,1456,1457,1459,1463,1470,1473,1475,1476,1478,1480,1485,1489,1494,1497,1497,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1285,1286,1292,1298,1303,1308,1303,1307,1311,1322,1322,1328,1330,1342,1342,1343,1348,1359,1359,1365,1372,1384,1384,1389,1395,1407,1407,1412,1417,1422,1428,1433,1439,1445,1448,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1183,1187,1191,1197,1207,1214,1204,1212,1217,1221,1232,1235,1242,1245,1249,1251,1256,1260,1264,1268,1274,1278,1282,1291,1291,1295,1300,1313,1313,1316,1321,1333,1333,1335,1340,1350,1350,1355,1363,1374,1374,1382,1387,1398,1398,1404,1410,1417,1421,1427,1431,1437,1443,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1173,1173,1160,1158,1154,1154,1152,1151,1152,1153,1154,1157,1159,1163,1168,1173,1178,1183,1188,1191,1194,1202,1209,1214,1219,1225,1233,1235,1238,1245,1249,1253,1256,1261,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1350,1350,1355,1363,1374,1374,1382,1387,1394,1398,1404,1410,1417,1421,1427,1431,1437,1443,1447,1449,1457,1462,1468,1478,1516,1493,1476,1472,1468,1471,1473,1475,1153,1153,1150,1149,1147,1143,1141,1142,1141,1143,1146,1148,1152,1157,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1256,1265,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1344,1344,1349,1355,1361,1366,1373,1372,1378,1384,1389,1396,1401,1407,1413,1418,1424,1430,1436,1441,1447,1453,1462,1474,1498,1480,1475,1471,1467,1472,1473,1473,1146,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1249,1256,1256,1259,1264,1270,1262,1268,1277,1284,1284,1290,1295,1305,1305,1312,1318,1330,1330,1335,1340,1344,1351,1357,1364,1370,1376,1382,1387,1393,1399,1403,1409,1419,1426,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1147,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1158,1166,1173,1179,1181,1184,1195,1207,1200,1201,1200,1223,1223,1226,1228,1233,1233,1236,1237,1241,1241,1243,1247,1256,1256,1263,1272,1276,1276,1283,1288,1299,1299,1305,1309,1314,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1135,1137,1134,1133,1129,1125,1125,1129,1130,1135,1144,1166,1109,1055,1097,1141,1179,1148,1177,1189,1210,1224,1218,1135,1096,1225,1225,1228,1227,1227,1227,1229,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1428,1436,1443,1452,1465,1460,1439,1462,1462,1463,1466,1464,1464,1457,1120,1126,1128,1131,1130,1129,1129,1133,1137,1108,1096,1171,1046,924,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1313,1319,1325,1332,1337,1336,1342,1346,1353,1357,1362,1367,1375,1383,1388,1396,1404,1417,1430,1444,1453,1453,1414,1418,1457,1457,1447,1460,1460,1460,1475,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1223,1227,1227,1232,1236,1245,1243,1249,1246,1252,1260,1263,1268,1273,1279,1285,1292,1296,1301,1305,1311,1317,1322,1328,1334,1339,1345,1348,1353,1362,1366,1370,1378,1385,1410,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,936,897,1132,1192,1192,1217,1225,1106,1106,1087,1131,1197,1197,1231,1225,1210,1210,1210,1189,1219,1219,1224,1231,1232,1242,1244,1244,1249,1253,1257,1260,1269,1273,1280,1285,1291,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1357,1361,1368,1379,1400,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1104,1112,1121,1137,1117,1070,1098,1124,1174,1175,1118,1124,1058,986,986,1090,1176,1214,1214,1221,1221,1100,1100,1131,1229,1222,1222,1220,1216,1205,1205,1210,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1361,1361,1368,1379,1400,1400,1419,1446,1388,1388,1410,1440,1440,1440,1448,1457,1475,1475,1492,1090,1099,1113,1127,1141,1098,1125,1165,1185,1140,1140,1126,1123,1016,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1200,1200,1207,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1289,1295,1301,1305,1311,1309,1313,1316,1326,1326,1330,1333,1343,1343,1349,1356,1374,1374,1386,1402,1435,1435,1426,1439,1434,1434,1410,1448,1464,1464,1469,1087,1096,1107,1122,1138,1143,1163,1187,1178,1140,1140,1129,1143,1010,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1202,1200,1207,1207,1222,1215,1144,1161,1227,1231,1231,1235,1239,1241,1244,1250,1254,1261,1265,1269,1274,1280,1285,1288,1294,1300,1304,1306,1310,1318,1318,1320,1323,1334,1334,1339,1347,1361,1361,1370,1382,1406,1406,1418,1424,1426,1426,1411,1431,1451,1453,1451,1087,1096,1107,1122,1138,1163,1163,1187,1178,1140,1140,1129,1143,1010,1010,969,1048,1136,1136,1208,1222,1151,1151,1120,1199,1213,1203,1194,1188,1187,1192,1201,1198,1163,1206,1193,1177,1215,1225,1225,1228,1231,1234,1238,1245,1250,1256,1260,1263,1269,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1361,1370,1382,1406,1406,1418,1424,1422,1426,1411,1431,1451,1453,1451,1087,1094,1097,1128,1128,1119,1119,1115,1163,1049,1049,1105,1128,939,939,904,943,1126,1126,1205,1215,1195,1195,1182,1202,1200,1190,1183,1181,1184,1190,1192,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1349,1357,1364,1381,1381,1394,1383,1393,1403,1414,1402,1420,1423,1424,1050,1066,1066,1111,1139,1115,1115,1135,1128,994,994,1013,1089,914,914,826,896,1115,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1273,1273,1275,1283,1289,1282,1287,1295,1294,1294,1297,1296,1309,1309,1315,1316,1326,1326,1331,1338,1344,1350,1359,1365,1373,1383,1409,1412,1407,1408,1413,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,914,826,896,976,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1204,1221,1221,1221,1218,1214,1210,1211,1217,1220,1223,1229,1232,1235,1244,1244,1249,1253,1257,1257,1266,1270,1277,1277,1283,1288,1288,1288,1292,1292,1301,1301,1305,1307,1312,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,900,750,826,941,1063,1177,1191,1190,1192,1181,1174,1169,1165,1166,1181,1187,1198,1180,1212,1220,1208,1214,1213,1212,1210,1201,1200,1216,1223,1223,1226,1229,1238,1238,1242,1247,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1295,1295,1296,1300,1303,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1133,1093,1130,1127,1134,1140,1140,1126,907,816,816,782,828,1009,944,703,733,856,1007,1127,1181,1184,1182,1174,1173,1164,1167,1172,1188,1199,1204,1197,1192,1214,1204,1211,1213,1215,1214,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1291,1295,1296,1300,1303,1307,1310,1317,1325,1332,1337,1343,1351,1361,1367,1373,1379,1384,1392,1111,1144,1144,1142,1142,1137,1137,1104,882,737,785,804,876,990,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1197,1192,1214,1204,1211,1213,1215,1194,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1246,1246,1252,1258,1270,1267,1267,1265,1256,1210,1262,1276,1280,1278,1280,1284,1286,1292,1300,1306,1313,1319,1333,1342,1356,1371,1375,1356,1374,1382,1386,1106,1105,1105,1128,1141,1133,1133,1045,871,768,754,778,864,955,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1134,1127,1197,1210,1212,1193,1200,1207,1207,1193,1200,1208,1208,1209,1211,1215,1215,1221,1221,1227,1227,1234,1240,1254,1254,1258,1257,1260,1238,1261,1274,1273,1272,1277,1278,1283,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1106,1105,1105,1128,1141,1130,1133,1045,871,768,754,778,864,955,938,756,731,751,941,1075,1171,1170,1174,1182,1184,1189,1153,1129,1177,1183,1058,1058,1004,1145,1210,1210,1200,1195,1206,1206,1206,1202,1201,1201,1203,1205,1209,1209,1213,1215,1221,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1114,1116,1112,1110,1105,1125,1130,1036,851,684,667,799,937,968,943,941,760,728,887,1060,1171,1174,1163,1163,1188,1201,1192,1161,1144,1165,1057,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1215,1218,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1294,1297,1298,1300,1306,1320,1332,1348,1349,1323,1319,1326,1372,1372,1098,1091,1096,1099,1114,1121,1116,1054,850,619,617,764,943,1002,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1208,1211,1215,1218,1221,1226,1229,1238,1246,1253,1255,1257,1259,1255,1277,1272,1274,1214,1226,1291,1287,1296,1308,1320,1332,1346,1287,1287,1281,1277,1365,1365,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1003,1049,1136,1204,1204,1094,1056,1100,1100,1175,1188,1186,1186,1186,1185,1187,1189,1191,1194,1198,1201,1206,1211,1218,1227,1236,1246,1259,1265,1267,1257,1253,1274,1270,1269,1186,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,904,949,821,750,813,934,1132,1179,1193,1193,1151,1179,1118,1118,1100,1169,945,945,1065,1143,1184,1184,1105,1050,1076,1076,1154,1184,1184,1181,1182,1178,1180,1182,1184,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1004,1013,991,1004,1019,1038,1049,1014,835,689,682,738,869,914,765,875,919,812,1113,1113,1183,1191,1194,1194,1134,1158,1092,1092,1112,1186,972,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1119,1119,1055,1075,1298,1298,1346,1353,1273,1273,1220,1224,1355,1355,948,958,970,984,999,1015,1029,1019,916,817,769,799,868,891,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1182,1187,1191,1198,1207,1217,1232,1245,1259,1279,1224,1207,1282,1286,1298,1298,1264,1184,1098,1098,1103,1129,1324,1324,1339,1304,1313,1313,1292,1274,1357,1357,953,956,957,970,986,1e3,1014,1029,1009,890,788,824,866,860,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,1060,1149,1188,1182,1167,1060,1075,1146,1162,1163,1154,1168,1168,1166,1165,1163,1164,1165,1168,1173,1179,1189,1205,1223,1240,1245,1250,1259,1266,1271,1278,1276,1282,1282,1260,1219,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1349,1349,953,956,957,970,986,1e3,1014,1029,1009,890,824,824,866,860,830,830,916,976,1171,1171,1182,1184,1185,1185,1158,1181,1180,1180,1186,1186,1182,1181,1187,1189,1170,1087,1092,1095,1152,1089,1115,1029,1115,1159,1169,1161,1158,1158,1159,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1335,1349,969,966,978,993,1010,992,1007,1007,1016,1027,1045,1045,1033,1008,1031,1031,1092,1123,1161,1161,1179,1183,1179,1179,1070,1163,1166,1166,1178,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1257,1257,1231,1136,1291,1291,1264,1262,1322,1322,1329,1323,1320,1322,974,979,985,994,998,990,1006,1006,1026,1021,1061,1061,1093,1112,1116,1116,1120,1140,1165,1165,1174,1171,1176,1176,1018,1147,1184,1175,1181,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1154,1158,1162,1167,1181,1196,1190,1190,1203,1209,1231,1231,1243,1247,1260,1260,1258,1262,1274,1274,1275,1227,1226,1226,1237,1287,1286,1284,1309,1307,1305,1306,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1116,1116,1120,1140,1165,1165,1174,1171,1179,1176,1018,1147,1184,1175,1181,1179,1175,1178,1182,1179,1168,1162,1167,1162,1119,1057,880,875,1003,1131,1091,1139,1152,1147,1145,1143,1143,1144,1144,1149,1159,1174,1174,1183,1191,1214,1214,1229,1229,1254,1254,1258,1268,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1122,1122,1121,1119,1155,1155,1160,1158,1163,1164,1166,1171,1174,1175,1172,1170,1168,1170,1175,1164,1154,1160,1162,1149,1062,1044,899,895,1010,1086,1077,1114,1148,1139,1139,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,963,967,960,960,958,960,971,971,983,995,1021,1021,1036,1046,1060,1060,1087,1099,1112,1133,1141,1148,1158,1157,1158,1162,1165,1165,1161,1161,1163,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1101,1079,1120,1134,1131,1131,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1277,1265,1284,1257,1250,1251,1251,1261,1270,1263,1265,1267,1267,1270,951,952,948,948,946,949,959,959,970,981,1008,1008,1021,1032,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1079,1079,1120,1134,1131,1131,1129,1124,1125,1125,1127,1132,1133,1133,1138,1147,1160,1160,1171,1181,1187,1194,1204,1224,1242,1248,1258,1274,1253,1250,1241,1196,1248,1259,1254,1259,1259,1284,950,947,939,939,939,940,948,948,959,971,994,994,1006,1018,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1156,1154,1157,1153,1146,1143,1140,1141,1130,1130,1131,1136,1125,1125,1132,1137,1124,1124,1119,1116,1110,1110,1114,1113,1122,1122,1126,1133,1143,1143,1153,1160,1167,1173,1181,1194,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,950,947,939,939,939,940,948,948,959,971,982,994,1006,1018,1028,1038,1048,1055,1057,1040,1050,1065,1081,1111,1124,1119,1116,1123,1123,1125,1134,1138,1139,1138,1118,1131,1131,1135,1132,1130,1130,1129,1126,1129,1129,1125,1125,1117,1117,1111,1111,1106,1106,1108,1108,1115,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,946,938,920,920,925,930,935,941,950,958,964,973,983,994,1002,1009,1018,1029,1039,1034,1031,1044,1058,1081,1096,1089,1078,1082,1083,1085,1098,1113,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1111,1111,1106,1106,1108,1108,1111,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1177,1183,1190,1197,1244,1235,1225,1223,1192,1203,1260,1213,1213,1221,919,917,925,925,923,927,935,942,950,957,960,963,973,982,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1128,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1104,1102,1101,1102,1103,1110,1099,1105,1101,1105,1105,1104,1106,1112,1119,1125,1129,1132,1143,1147,1154,1162,1163,1178,1197,1203,1213,1195,1223,1227,1227,1221,923,925,932,932,928,931,939,947,952,956,958,959,965,971,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1099,1099,1112,1118,1122,1122,1117,1114,1115,1115,1111,1105,1094,1094,1089,1087,1081,1081,1083,1085,1081,1088,1092,1092,1096,1102,1095,1094,1098,1102,1097,1103,1106,1111,1116,1122,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,923,925,932,932,928,931,939,947,952,956,958,959,965,971,975,984,992,1001,1010,1003,1010,1015,1016,1025,1032,1031,1030,1024,1024,1030,1036,1052,1052,1063,1079,1094,1094,1090,1087,1090,1090,1094,1087,1078,1078,1076,1073,1069,1068,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,929,932,945,943,936,936,940,945,951,957,958,957,957,960,962,966,972,980,989,998,1007,1014,1015,1029,1029,1031,1025,1019,1019,1025,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1111,1116,1119,1124,1133,1140,1127,1134,1142,1154,1154,1159,1168,1179,933,944,955,944,931,927,933,940,946,952,954,955,957,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1059,1064,1069,1073,1078,1083,1078,1078,1078,1075,1076,1072,1072,1072,1074,1078,1084,1082,1084,1092,1092,1096,1105,1118,1118,1127,1135,1145,1145,1149,1159,1169,930,939,945,936,924,916,925,934,941,946,949,951,952,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1038,1038,1042,1048,1050,1050,1044,1042,1042,1045,1047,1048,1048,1048,1048,1047,1047,1047,1050,1053,1057,1063,1070,1070,1072,1073,1071,1068,1066,1063,1064,1065,1065,1069,1071,1070,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,930,939,945,936,924,916,925,934,941,946,949,951,952,951,950,955,955,963,974,973,973,977,988,1021,1021,1037,1036,965,965,1010,1039,1041,1041,1040,1042,1047,1050,1044,1040,1037,1037,1039,1041,1043,1044,1047,1044,1046,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,917,922,910,917,913,911,915,922,928,934,937,937,937,933,930,938,938,946,955,961,961,966,977,1003,1003,1013,1023,1029,1029,1037,1043,1007,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1063,1072,1072,1078,1084,1098,1098,1108,1113,1121,1121,1125,1134,1154,873,883,893,904,906,904,904,908,915,924,928,922,922,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1037,1037,1042,1036,1024,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1041,1044,1047,1045,1040,1018,1057,1056,1049,1049,1045,1045,1044,1044,1045,1046,1045,1045,1046,1050,1061,1061,1069,1073,1089,1089,1097,1102,1113,1113,1118,1128,1140,850,863,875,888,894,891,892,902,902,910,913,908,908,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1028,1037,1042,1036,1002,1007,1032,1034,1041,1042,1036,1006,1024,1034,1034,1036,1036,1029,1035,1040,1044,1046,1052,1054,1051,1027,1022,1044,1052,1045,1045,1042,1034,1040,1040,1042,1040,1039,1039,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,850,863,875,888,894,891,892,902,902,910,913,908,908,906,906,912,912,915,922,926,926,934,942,963,963,974,987,1004,1022,1030,1026,1028,1030,1014,976,1016,1033,1036,1031,1031,1035,1038,1035,1033,1030,1028,1030,1035,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,834,843,845,864,864,866,872,883,883,885,883,884,884,885,888,893,893,896,902,913,913,920,928,936,946,958,969,983,998,1008,1012,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1037,1041,1051,1051,1064,1071,1075,1077,1081,1093,1098,1055,1064,1061,1095,811,820,833,854,854,857,863,867,867,862,859,869,869,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,993,993,1028,1022,1022,1022,988,851,1028,1028,1034,1031,964,964,964,1025,1030,1030,1030,1017,1027,1045,1041,1062,1073,1076,1076,1082,1087,1064,1057,1058,1095,806,806,822,843,843,847,850,849,849,842,837,858,858,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,999,1006,1015,1020,1023,1026,1028,1027,1028,1028,1e3,1020,1017,1008,1008,1010,1017,919,919,813,916,907,907,901,855,1032,1032,1040,1034,881,881,894,1017,1031,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,806,806,822,843,843,847,850,849,849,842,837,858,858,864,867,871,876,879,880,873,878,885,892,898,904,910,918,928,935,943,954,966,975,981,984,992,1006,1015,1023,1028,1015,1015,1011,1003,1001,1001,1005,1012,799,799,761,848,905,905,913,924,1029,1029,1031,1031,856,856,857,999,1032,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,803,804,810,820,820,826,828,827,827,832,841,850,850,849,849,852,858,864,867,869,873,877,883,889,895,903,912,919,923,926,937,949,959,961,960,973,990,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,799,799,761,848,905,905,913,924,1029,1029,1031,1031,914,856,857,999,1032,1031,1028,1022,928,967,889,859,856,973,1057,1069,1065,1072,1085,1064,1093,800,799,802,808,808,816,823,823,823,825,834,841,844,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,949,959,961,960,973,1004,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,786,786,789,856,974,974,934,980,1006,1013,1016,1015,860,783,683,897,995,1025,1039,939,878,918,932,854,853,954,1048,1065,1065,1069,1083,1083,1098,798,794,794,798,798,809,819,822,819,819,825,831,836,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,933,946,949,953,963,995,985,1005,1009,992,992,985,981,975,975,982,989,996,996,995,991,1001,1001,995,993,1e3,1004,1007,1009,882,803,820,928,997,1021,1036,1006,949,933,951,870,893,972,1018,1057,1061,1065,1078,1087,1092]);function Ci(U,t){let e=Math.max(0,Math.min(80,40+U/2)),$=Math.max(0,Math.min(80,40+t/2)),i=Math.min(79,Math.floor(e)),a=Math.min(79,Math.floor($)),_=a*81+i,s=e-i,c=$-a,o=_s[_]*(1-s)+_s[_+1]*s,n=_s[_+81]*(1-s)+_s[_+82]*s;return((1-c)*o+c*n)*.01}var WP=[[80.3,.17,4.73,.47],[67.1,-.51,.73,.42],[55.1,.55,2.91,.91],[49.6,.14,5.84,1],[44.7,-.27,1.63,.93],[40.6,.32,3.56,.86],[37.8,1.52,.11,.65],[34.5,.67,2.29,.72],[32.4,-.85,5.18,.56],[28.9,.19,3.19,.65],[26.7,.43,4.82,.53],[24.2,1.21,2.56,.42],[20.6,-.19,.24,.48],[17.2,.32,4.44,.38],[15.9,1.64,1.35,.27],[13.5,-.58,2.24,.25],[12.1,.84,5.38,.24],[10.6,.21,.68,.21],[8.7,-.25,5.62,.21],[7.3,1.22,.42,.175],[5.9,.41,3.13,.15],[4.8,-1.09,4.14,.09],[3.71,.69,2.47,.083],[2.82,-.34,.3,.063],[2.21,1.57,5.75,.04],[1.56,.38,3.55,.035],[1.19,-.47,4.33,.024],[.86,2.15,2.43,.016]],mt=[];for(let[U,t,e,$]of WP){let i=2*Math.PI/U,a=i*Math.cos(t),_=i*Math.sin(t),s=Math.sqrt(9.81*i);mt.push({kx:a,kz:_,omega:s,phase:e,a:$}),$>.7&&mt.push({kx:2*a,kz:2*_,omega:2*s,phase:2*e-Math.PI/2,a:.095*$})}var MP=Math.sqrt(8*mt.reduce((U,t)=>U+t.a*t.a,0));for(let U of mt)U.a/=MP,U.k=Math.hypot(U.kx,U.kz);var FU=U=>U.weather==="storm"?1:U.weather==="rain"?.45:0,Jo=U=>U.weather==="storm"?3.6:U.weather==="rain"?1.15:.35,Ne=U=>Number.isFinite(U.waveHeight)?Math.min(6,Math.max(.1,U.waveHeight)):Jo(U),RU=Ne;function Fe(U,t,e,$,i=0){let a=0;for(let _ of mt){let s=i>0?Math.exp(-i*_.k):1;a+=s*_.a*Math.sin(t*_.kx+e*_.kz+_.phase-$*_.omega)}return a*RU(U)}function C$(U,t=0){let e=Math.exp(-Math.max(0,t)/6);return U.vis*(1-FU(U)*(.28+.34*e))}var yt=[{id:"hole",name:"\u5927\u84DD\u6D1E",en:"Great Blue Hole",country:"\u4F2F\u5229\u5179",region:"\u706F\u5854\u7901",kind:"\u6D1E\u7F18\u5CED\u58C1",lat:17.316,lon:-87.535,particles:.65,coverage:"\u5730\u8D28\u5256\u9762\u63A8\u6F14",survey:"1998 \u5E74\u5730\u8D28\u8D44\u6599\u4E0E\u6D1E\u5F84\u7EA6\u675F\uFF0C\u65E0\u5C40\u90E8\u6D4B\u6DF1\u7F51\u683C\u3002\u6DF1\u90E8\u53CA\u6D1E\u5BA4\u672A\u8986\u76D6\u3002",spawn:{x:0,z:0,depth:7,pitch:-.09},vis:31,flow:.08,temp:27,radius:42,brief:"\u6CBF\u6D45\u7901\u5411\u53F3\u6E38\uFF0C\u6C99\u5761\u4F1A\u7A81\u7136\u6D88\u5931\u5728\u6DF1\u84DD\u91CC\u3002\u8D34\u7740\u5DE6\u624B\u7684\u77F3\u7070\u5CA9\u58C1\u524D\u8FDB\uFF0C\u7559\u610F\u4ECE\u5916\u6C34\u57DF\u5DE1\u6E38\u800C\u6765\u7684\u52A0\u52D2\u6BD4\u7901\u9CA8\u3002",accuracy:"\u4F9D\u636E\u7EA6 300 \u7C73\u7684\u6D1E\u5F84\u548C\u516C\u5F00\u5730\u8D28\u5256\u9762\u91CD\u5EFA\u4E00\u6BB5\u4E0A\u7F18\u3002\u6D1E\u58C1\u5728\u7EA6 15 \u7C73\u5904\u9661\u964D\u3002\u4EC5\u6A21\u62DF\u4E0A\u90E8 40 \u7C73\uFF0C\u4E0D\u542B\u6DF1\u90E8\u6D1E\u5BA4\u3002\u77F3\u7070\u5CA9\u4E0E\u73CA\u745A\u4F4D\u7F6E\u4E3A\u63A8\u6F14\u3002",source:"https://eo.belspo.be/en/news/great-blue-hole-belize"},{id:"kelp",name:"\u5DE8\u85FB\u68EE\u6797",en:"Monterey Bay",country:"\u7F8E\u56FD",region:"\u52A0\u5DDE \xB7 \u8499\u7279\u96F7\u6E7E",kind:"\u51B7\u6C34\u85FB\u6797",lat:36.6288717,lon:-121.9159084,particles:1.3,coverage:"\u5B9E\u6D4B\u6D77\u5E8A \xB7 2 m",survey:"USGS \u4E0E CSUMB\uFF0C2016 \u5E74\u53D1\u5E03\u3002160 \xD7 160 m\uFF0C2 m \u95F4\u8DDD\uFF0C6,561 \u4E2A\u6709\u6548\u50CF\u5143\u3002\u96F6\u70B9\u91C7\u7528 NAVD88\uFF0C\u672A\u6821\u6B63\u6F6E\u4F4D\u3002",spawn:{x:0,z:0,depth:7,pitch:-.07},vis:16,flow:.13,temp:13,radius:38,brief:"\u4ECE\u6D77\u85FB\u95F4\u9699\u7A7F\u884C\uFF0C\u62AC\u5934\u770B\u6C14\u56CA\u6258\u8D77\u7684\u53F6\u7247\u5728\u6D77\u9762\u94FA\u6210\u51A0\u5C42\u3002\u5BFB\u627E\u5CA9\u7901\u65C1\u7684\u9C7C\u7FA4\uFF0C\u505C\u4E0B\u8E22\u8E7C\uFF0C\u89C2\u5BDF\u788E\u5C51\u4E0E\u85FB\u53F6\u5728\u5F80\u590D\u6C34\u6D41\u4E2D\u7684\u4E0D\u540C\u6B65\u8FD0\u52A8\u3002",accuracy:"Lovers Point \u8FD1\u5CB8\u5B9E\u6D4B\u9AD8\u7A0B\u51B3\u5B9A\u6D77\u5E8A\u3001\u85FB\u6839\u3001\u907F\u969C\u548C\u78B0\u649E\u7684\u57FA\u5E95\u3002\u989D\u5916\u5CA9\u77F3\u3001\u5DE8\u85FB\u4E0E\u52A8\u7269\u7684\u4F4D\u7F6E\u4E3A\u63A8\u6F14\u3002",source:"https://doi.org/10.5066/F70Z71C8"},{id:"wreck",name:"\u84DF\u82B1\u53F7\u6C89\u8239",en:"SS Thistlegorm",country:"\u57C3\u53CA",region:"\u7EA2\u6D77 \xB7 \u5E93\u5DF4\u5C14\u6D77\u5CE1",kind:"\u6C89\u8239\u8239\u824F",lat:27.8085,lon:33.9187,particles:.8,coverage:"\u8239\u4F53\u5C3A\u5BF8\u63A8\u6F14",survey:"\u53C2\u8003 2017\u30012022 \u5E74\u6444\u5F71\u6D4B\u91CF\u7814\u7A76\u7684\u516C\u5F00\u56FE\u793A\u3002\u6CA1\u6709\u539F\u59CB\u70B9\u4E91\u6216\u6D77\u5E8A\u6805\u683C\uFF0C\u672A\u8986\u76D6\u8239\u5C3E\u53CA\u8231\u5185\u3002",spawn:{x:-7,z:7,depth:15.5,yaw:.4,pitch:-.32},vis:26,flow:.17,temp:25,radius:52,brief:"\u4ECE\u5DE6\u8237\u5916\u4FA7\u9760\u8FD1\u8239\u824F\uFF0C\u987A\u7740\u951A\u94FE\u5BFB\u627E\u8D77\u951A\u673A\u3002\u6E38\u5230\u524D\u7532\u677F\u4E0A\u65B9\uFF0C\u53EF\u4EE5\u770B\u5230\u6210\u5BF9\u7684\u7CFB\u7F06\u6869\u3001\u8231\u53E3\u548C\u6845\u6746\u3002\u8239\u4FA7\u6C34\u6D41\u8F83\u5F3A\u3002",accuracy:"\u6309\u8C03\u67E5\u8BBA\u6587\u6240\u8F7D 17.7 \u7C73\u8239\u5BBD\u3001\u7EA6 32 \u7C73\u6D77\u5E8A\u53CA\u8239\u824F\u5E03\u5C40\u5EFA\u6A21\u3002\u4EC5\u5F00\u653E\u524D\u6BB5\u5916\u90E8\uFF0C\u8231\u5185\u4E0D\u53EF\u8FDB\u5165\u3002\u7532\u677F\u3001\u951A\u94FE\u548C\u9644\u7740\u7269\u4E3A\u8FD1\u4F3C\u91CD\u5EFA\uFF0C\u672A\u590D\u5236\u539F\u626B\u63CF\u3002",source:"https://thethistlegormproject.com/3d-photogrammetry-survey/"},{id:"reef",name:"\u73CA\u745A\u82B1\u56ED",en:"Carrie Bow Cay",country:"\u4F2F\u5229\u5179",region:"\u51EF\u91CC\u9C8D\u5C9B",kind:"\u73CA\u745A\u6C99\u9053",lat:16.8,lon:-88.08333,particles:1,coverage:"\u9986\u85CF\u6807\u672C \xB7 \u751F\u6001\u63A8\u6F14",survey:"\u6C9F\u8111\u73CA\u745A USNM 74947 \u4E0E\u5DF4\u54C8\u9A6C\u6807\u672C USNM 1174917 \u8FD1\u666F\u5404 15 \u4E07\u9762\u3002\u65E0\u6574\u7247\u7901\u76D8\u6D4B\u6DF1\u8D44\u6599\u3002",spawn:{x:0,z:0,depth:5,pitch:-.15},vis:23,flow:.05,temp:28,radius:38,brief:"\u987A\u7740\u4E24\u9053\u7901\u810A\u4E4B\u95F4\u7684\u767D\u6C99\u6E38\u52A8\u3002\u73B3\u7441\u4F1A\u5728\u7901\u7F18\u89C5\u98DF\uFF0C\u9C7C\u7FA4\u9047\u5230\u5FEB\u901F\u63A5\u8FD1\u7684\u6F5C\u6C34\u5458\u4F1A\u6563\u5F00\u3002\u8BD5\u8BD5\u8D34\u5E95\u8E22\u52A8\u811A\u8E7C\uFF0C\u518D\u56DE\u5934\u770B\u6C34\u6D41\u5E26\u8D70\u7684\u6C99\u96FE\u3002",accuracy:"\u4EE5\u51EF\u91CC\u9C8D\u5C9B\u9644\u8FD1\u91C7\u96C6\u7684\u6C9F\u8111\u73CA\u745A\u9986\u85CF\u626B\u63CF\u4E3A\u539F\u578B\u3002\u6C99\u9053\u3001\u73CA\u745A\u4E1B\u548C\u9C7C\u7FA4\u6309\u6816\u606F\u73AF\u5883\u5E03\u7F6E\uFF0C\u4E0D\u5BF9\u5E94\u67D0\u4E2A\u7ECF\u7EAC\u5EA6\u7684\u6574\u7247\u5B9E\u6D4B\u7901\u76D8\u3002",source:"https://3d.si.edu/object/3d/diploria-labyrinthiformis:87738412-3acd-45d1-bff4-3ab67093470e"},{id:"anemone",name:"\u5E03\u7EB3\u80AF\u5C9B",en:"Bunaken Island",country:"\u5370\u5EA6\u5C3C\u897F\u4E9A",region:"\u5317\u82CF\u62C9\u5A01\u897F",kind:"\u6D77\u8475\u6D45\u7901",lat:1.62379,lon:124.76114,particles:1.7,coverage:"\u751F\u6001\u63A8\u6F14",survey:"\u4EE5 2010 \u5E74\u5171\u751F\u9C7C\u7C7B\u8C03\u67E5\u53CA 2018 \u5E74\u5C9B\u7901\u9065\u611F\u7814\u7A76\u4E3A\u53C2\u8003\u3002\u6807\u8BB0\u8868\u793A\u5C9B\u533A\uFF0C\u65E0\u539F\u5740\u6C34\u6DF1\u7F51\u683C\u3002",spawn:{x:-.31,z:-1.1,depth:4.2,pitch:-.29,yaw:-.11},vis:24,flow:.11,temp:29,radius:38,brief:"\u524D\u65B9\u5CA9\u53F0\u4E0A\u6709\u4E00\u7C07\u58EE\u4E3D\u6D77\u8475\u3002\u505C\u4E0B\u811A\u8E7C\uFF0C\u7B49\u773C\u6591\u53CC\u952F\u9C7C\u4ECE\u89E6\u624B\u95F4\u63A2\u51FA\u3002\u770B\u770B\u5DE6\u8FB9\u7901\u4E0A\u7684\u84DD\u6D77\u661F\uFF0C\u53F3\u8FB9\u6C99\u6C9F\u91CC\u8FD8\u85CF\u7740\u4E00\u679A\u4E07\u5B9D\u87BA\u58F3\u3002",accuracy:"\u6D45\u6C34\u7F18\u7901\u53CA\u6C99\u5730\u5761\u5EA6\u4E3A\u63A8\u6F14\u3002\u73CA\u745A\u3001\u84DD\u6D77\u661F\u548C\u4E07\u5B9D\u87BA\u58F3\u501F\u7528\u9986\u85CF\u5F62\u6001\uFF0C\u4F4D\u7F6E\u4E0E\u6D3B\u4F53\u8272\u6CFD\u7531\u7A0B\u5E8F\u8BBE\u5B9A\u3002",source:"https://doi.org/10.1016/j.marpolbul.2017.10.067"}],_t=(U,t,e)=>Math.max(t,Math.min(e,U)),ye=(U,t,e)=>{let $=_t((e-U)/(t-U),0,1);return $*$*(3-2*$)};function Tt(U){return()=>(U=Math.imul(1664525,U)+1013904223|0,(U>>>0)/4294967296)}var{sin:ve,cos:gU,abs:Ye,hypot:yr}=Math;function ki(U,t){return 154-yr(154-U,t)+.33*ve(t*.76)+.18*gU(1.24*t)}function Fi(U,t){return Ye(U-1.8*ve(t*.39)-.5*gU(t*.94))}function ze(U,t,e){let $=.18*ve(t*1.9+.72*e)*gU(e*1.29)+.42*gU(.46*t+e*.7)*ve(.31*e-t*.53)+.06*ve(5.1*t+e)*gU(4.5*e);switch(U.id){case"hole":{let i=ki(t,e);return 7.8+ye(-12,4.3,i)*6.1+ye(3.9,5.1,i)*28.6+$+.6*ve(e*.17)}case"kelp":return Ci(t,e);case"anemone":return 5.94+.61*$+.41*ve(t*.52-e*.27)+ye(5,27,-e+t*.24)*8.4;case"wreck":return 31.45+.48*$+.24*ve(e*.22);default:return 8.45+$+.78*ve(e*.23+t*.32)-ye(1,3.8,Fi(t,e))*(1.25+1*gU(t*.77-e*.49))}}var oU=U=>U>0||U<-48?0:8.85*Math.min(1,Math.pow(-U/17,.74)),ft=U=>17.2+2.5*ye(10.8,11,-U)-.018*U;function Ri(U,t,e){if(U.id==="wreck"&&Math.abs(t)<oU(e)){if(yr(t,e+23)<.52)return 11.8;if(Ye(t)<2.1&&(Ye(e+7.1)<.79||Ye(e+24.4)<.79))return ft(e)-1.44;if(Ye(t)>oU(e)-.16&&(-e<10||-e>12&&-e<30))return ft(e)-.81;if(Ye(Ye(t)-oU(e)+.87)<.35){for(let $ of[5.4,9.3,14.4,22,32])if(Ye(Ye(e+$)-.38)<.3)return ft(-$)-.82}if(Ye(t)<3.29){for(let $ of[16,31,43])if(Ye(e+$)<3.4)return ft(-$)-.46}return ft(e)}return ze(U,t,e)}function c$(U,t,e,$,i){let a=U.flow*(.68+.34*Math.sin(e*.22-t*.05+i*.053)+.26*Math.cos(i*.21+$*.37)),_=(U.id==="wreck"?1.18:U.id==="hole"?-.85:.4)+.48*Math.sin(e*.16+t*.27+i*.06)+.32*gU(i*.39),s=a*gU(_),c=a*ve(_),o=0,n=RU(U);for(let d of mt){let r=d.k,h=t*d.kx+e*d.kz+d.phase-i*d.omega,A=n*d.a*d.omega*Math.exp(-r*Math.max(0,$)),b=A*ve(h);s+=b*d.kx/r,c+=b*d.kz/r,o-=A*gU(h)}return{x:s,y:o,z:c}}function zr(){let t=Tt(77291),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=new Float32Array(256*256),a=new Float32Array(256*256),_=new Float32Array(256),s=new Float32Array(256),c=96;for(let r=0;r<c;r++){let h=2*Math.PI*t(),A=(t()+t()-1)*1.38,b=3*Math.pow(15,r/c),l=Math.round(b*Math.cos(A)),H=Math.round(b*Math.sin(A));for(let P=0;P<256;P++){let K=2*Math.PI*l*P/256+h;_[P]=Math.sin(K),s[P]=Math.cos(K)}let T=l/b,B=H/b;for(let P=0;P<256;P++){let K=2*Math.PI*H*P/256,O=Math.sin(K),x=Math.cos(K);for(let D=0,I=P*256;D<256;D++,I++){let p=s[D]*x-_[D]*O;$[I]+=T*p,i[I]+=B*p,a[I]+=_[D]*x+s[D]*O}}}let o=r=>Math.max(0,Math.min(255,r+.5)),n=Float32Array.from({length:1024*2},()=>t());for(let r=0;r<256;r++)for(let h=0;h<256;h++){let A=h>>3,b=r>>3,l=r*256+h,H=10,T=10;for(let B=b-1;B<=b+1;B++)for(let P=A-1;P<=A+1;P++){let K=2*((P&31)+32*(B&31)),O=n[K]+P-h/8,x=n[K+1]+B-r/8,D=O*O+x*x;D<H?(T=H,H=D):D<T&&(T=D)}e[4*l]=o(127.5+$[l]*7.5),e[4*l+1]=o(127.5+i[l]*7.5),e[4*l+2]=o(127.5+a[l]*6),e[4*l+3]=o(255*Math.exp(-8*(Math.sqrt(T)-Math.sqrt(H))))}let d=new _U(e,256,256);return d.magFilter=xt,d.minFilter=Nt,d.anisotropy=4,d.generateMipmaps=!0,d.wrapS=d.wrapT=$e,d.needsUpdate=!0,d}function VP(){let t=Tt(945),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=Float32Array.from({length:256*256},()=>t()),a=(o,n)=>(o&255)+256*(n&255);function _(o,n,d){let r=Math.floor(o*d),h=Math.floor(n*d),A=o*d-r,b=n*d-h,l=(B,P)=>i[B%d+d*(P%d)],H=A*A*(3-2*A),T=b*b*(3-2*b);return((1-H)*l(r,h)+H*l(r+1,h))*(1-T)+((1-H)*l(r,h+1)+H*l(r+1,h+1))*T}let s=[[3,4],[5,-3],[2,6],[-7,1],[3,-8],[11,3],[-6,9],[4,13]];for(let o=0;o<256*2;o++)for(let n=0;n<256*2;n++){let d=n*.5,r=o*.5;for(let H=0;H<s.length;H++){let[T,B]=s[H],P=Math.sin(Math.PI/256*(T*n+B*o)+H*1.37)*36/(T*T+B*B);d+=P*T,r+=P*B}let h=Math.floor(d),A=Math.floor(r),b=d-h,l=r-A;$[a(h,A)]+=(1-b)*(1-l),$[a(h+1,A)]+=b*(1-l),$[a(h,A+1)]+=(1-b)*l,$[a(h+1,A+1)]+=b*l}for(let o=0;o<256;o++)for(let n=0;n<256;n++){let d=n/256,r=o/256,h=a(n,o)*4,A=$[h/4]*.6+.1*($[a(n+1,o)]+$[a(n-1,o)]+$[a(n,o-1)]+$[a(n,o+1)]);e[h]=Math.min(255,13*A),e[h+1]=255*(.56*_(d,r,4)+.27*_(d,r,8)+.17*_(d,r,16)),e[h+2]=255*(.52*_(d,r,16)+.31*_(d,r,32)+.17*_(d,r,64)),e[h+3]=255*t()}let c=new _U(e,256,256);return c.magFilter=xt,c.minFilter=Nt,c.generateMipmaps=!0,c.wrapS=c.wrapT=$e,c.needsUpdate=!0,c}function wP(U){let $=new Ze(1,1,256,156),i=$.attributes.position;for(let _=0;_<=156;_++)for(let s=0;s<=256;s++){let c=.71*Math.expm1(5.4*_/156),o=2*Math.PI*s/256;i.setXYZ(_*257+s,c*Math.cos(o),0,c*Math.sin(o))}let a=new z0($,new wt({side:Bt,uniforms:{harmonics:{value:U}},vertexShader:`
   uniform vec4 harmonics[${mt.length}];
   varying vec4 wave;
   void main(){
    vec2 xz=cameraPosition.xz+position.xz;
    vec2 slope=vec2(0.);
    float y=0.,squeeze=0.,wake=0.;
    // Taper wavelengths below the local sampling limit on the outer rings.
    float spacing=.035*length(position.xz);
    for(int i=0;i<${mt.length};i++){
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
    gl_Position=projectionMatrix*viewMatrix*vec4(xz.x,y,xz.y,1.);
   }`,fragmentShader:`
   varying vec4 wave;
   void main(){gl_FragColor=wave*vec4(.41,.41,.52,.52)+.5;}`}));return a.frustumCulled=!1,a}var qP=`
uniform sampler2D surface,wind,depthMap,albedo,waveData,waveDepth;
uniform float t,near,far,vis,lamp,haze,storm,eyeHeight,seaState;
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
 vec3 swell=texture2D(wind,windUV*.123+distortion*.084-vec2(.172,.011)*t).rgb-.5;
 vec2 crossSea=texture2D(wind,crossDir*w*.266-swell.xy*.014-vec2(.24,.008)*t).rg-.5;
 vec2 riffle=texture2D(wind,windUV*.674+distortion*.169+crossSea*.042-vec2(.38,.022)*t).rg-.5;
 vec2 capillary=texture2D(wind,crossDir*w*1.82-swell.xy*.036-vec2(.58,.09)*t).rg-.5;
 float windStrength=smoothstep(.1,4.2,seaState);
 float gust=clamp(1.04+distortion.y*1.4+swell.z*.37,.32,1.42);
 vec2 gustUV=windUV*.068+distortion*.023-vec2(.127,.015)*t;
 vec2 gustWave=texture2D(wind,gustUV).rg-.5;
 vec2 fine=(.93*swell.xy+.69*riffle+.69*gustWave)*rot+(.76*crossSea+.47*capillary)*crossDir;
 vec2 s=coarse+fine*(.228+.127*windStrength+.045*storm)*gust;
 if(storm>.01 && dist<9.)s+=rings(w*3.2)*.24*storm*(1.-smoothstep(3.,9.,dist));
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
 vec2 uv=uv0;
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
   // Low glints face the dark slope of an adjacent wave. The lee side
   // admits green-blue backlight where a crest thins towards the sun.
   reflected*=(.22+.78*smoothstep(-.245,.085,refl.y))*(.53+.47*smoothstep(-.1,.08,face));
   vec2 q=clamp(uv+vec2(dot(viewWorld[0].xyz,n),dot(viewWorld[1].xyz,n))*.059*min(1.,ds),.001,.999);
   float below=max(0.,metres(texture2D(depthMap,q).x)*ray-ds);
   vec3 bottom=texture2D(albedo,q).rgb*vec3(.59,.89,.97);
   vec3 trans=exp(-extinction*below*1.95/vis);
   vec3 sea=mix(waterTint*.52,bottom,trans)*(1.-.64*storm);
   float glow=smoothstep(-.16,1.6,(o+r*ds).y)*(.5+.5*dot(n,sun))*(.8+data.z*.6);
   sea+=vec3(.006,.053,.048)*glow;
   color=mix(sea,reflected,fresnel);
   float foam=whitewater((o+r*ds).xz,data);
   vec3 foamColor=mix(vec3(.9,.96,1.),vec3(.4,.5,.55),storm)*(.81+.22*dot(n,sun));
   color=mix(color,foamColor,foam);
   color+=vec3(.27,.37,.42)*storm*storm*smoothstep(2.,20.,ds)*
      (1.-smoothstep(20.,66.,ds))*(.08+.22*foam);
   color=mix(color,sky(r),smoothstep(24.,100.,ds)*(.17+.7*storm));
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
   // Total internal reflection outside Snell's window.
   float incidence=clamp(dot(r,n),0.,1.);
   float window=smoothstep(.655,.71,incidence);
   vec3 refracted=refract(r,-n,1.333);
   float sparkle=pow(clamp(dot(sun,refracted),0.,1.),54.);
   vec3 exterior=sky(refracted)*vec3(1.,1.08,1.14)+vec3(1.75,1.68,1.37)*sparkle*(1.-storm*.96);
   vec3 internal=reflect(r,n);
   float flicker=texture2D(surface,p.xz*.19+vec2(t*.042,t*.019)).b;
   vec3 underside=waterTint*(.15+.48*incidence+max(0.,dot(internal,sun))*2.35+flicker*.87+dot(n.xz,sun.xz));
   underside*=light;
   vec3 surf=mix(underside,exterior,window);
   float foam=whitewater(p.xz,data);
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
  float smoke=1.-exp(-haze*min(dist,7.)*.78);
  color=mix(color,vec3(.315,.303,.199)*light,smoke*.93);
  color+=lamp*vec3(.073,.107,.093)*smoothstep(.92,1.,-normalize(v).z)*(.42+haze);
 }
 if(clippedFloor && aperture>0.)color=mix(color,vec3(.19,.27,.29)+film*18.,.68-.35*storm);
 float meniscus=1.-smoothstep(.00008,.00116,abs(aperture));
 color=mix(color,vec3(.29,.47,.5)+film*46.,meniscus*.55);
 color+=vec3(.21,.26,.24)*(1.-smoothstep(.0,.00041,abs(aperture-.00037)));
 vec2 corner=uv-.5;
 color*=1.06-.62*dot(corner,corner);
 color=color*1.21/(1.+color*.64);
 gl_FragColor=vec4(max(vec3(0.),color+(dither-.5)*.0016),1.);
 #include <colorspace_fragment>
}`,tH={kelp:[[.032,.157,.119],[4.4,2.13,3.4]],hole:[[.003,.128,.309],[4.6,2.36,1.82]],anemone:[[.017,.2,.203],[4.32,2.22,2.3]],wreck:[[.006,.149,.269],[4.55,2.34,1.91]],reef:[[.011,.19,.24],[4.39,2.27,2.01]]};function eH(U){let t=new f_({canvas:U,alpha:!1,powerPreference:"high-performance",antialias:!1});t.info.autoReset=!1,t.shadowMap.enabled=!0,t.shadowMap.type=xo;let e=new Ft(65,1,.055,110),$=t.extensions.has("EXT_color_buffer_float"),i=A=>new je(4,4,{depthTexture:new Oi(4,4),type:A}),a=i($?f$:me),_=i(me),s=mt.map(()=>new y0),c=new G$;c.add(wP(s));let o={albedo:a.texture,depthMap:a.depthTexture,waveData:_.texture,waveDepth:_.depthTexture,surface:VP(),wind:zr(),seaState:0,t:0,near:e.near,far:e.far,vis:25,lamp:0,haze:0,storm:0,eyeHeight:0,slope:new u0,waterTint:new g,extinction:new g,viewWorld:e.matrixWorld,invProjection:e.projectionMatrixInverse},n=Object.fromEntries(Object.entries(o).map(([A,b])=>[A,{value:b}]));e.userData.optics=n;let d=new G$,r=new $$(-1,1,1,-1,0,2);d.add(new z0(new Ze(2,2),new wt({uniforms:n,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qP})));function h(A=1){let b=Math.max(1,U.clientWidth),l=Math.max(1,U.clientHeight),H=Math.min(devicePixelRatio,Math.sqrt(185e4/(b*l)),2)*A;t.setSize(Math.max(1,Math.floor(b*H)),Math.max(1,Math.floor(l*H)),!1),a.setSize(U.width,U.height),_.setSize(U.width,U.height),e.aspect=b/l,e.fov=b/l<.85?78:65,e.updateProjectionMatrix()}return h(),{camera:e,renderer:t,resize:h,draw(A,b,l,H,T,B,P){t.info.reset(),ed(e,l,H,P,b,innerWidth<innerHeight*.84);let{x:K,y:O,z:x}=e.position,[D,I]=tH[b.id]??tH.reef;o.waterTint.fromArray(D),o.extinction.fromArray(I),n.t.value=H,n.haze.value=T,n.lamp.value=B?1:0,n.vis.value=C$(b,l.depth),n.storm.value=FU(b),n.seaState.value=RU(b),n.eyeHeight.value=O-Fe(b,K,x,H),o.slope.set(0,0);for(let p=0;p<mt.length;p++){let G=mt[p],m=G.phase-G.omega*H,f=G.a*n.seaState.value;s[p].set(G.kx,G.kz,m,f);let F=f*Math.cos(G.kx*K+G.kz*x+m);o.slope.x+=G.kx*F,o.slope.y+=G.kz*F}t.setRenderTarget(a),t.render(A,e),t.setRenderTarget(_),t.render(c,e),t.setRenderTarget(null),t.render(d,r),e.layers.set(1),t.autoClear=!1,t.render(A,e),t.autoClear=!0,e.layers.set(0)}}}var UH="./atlas-YEI4LZWR.jpg";var ZP=[[-141,-9,"\u592A\u5E73\u6D0B","Pacific Ocean"],[-32,6,"\u5927\u897F\u6D0B","Atlantic Ocean"],[78,-16,"\u5370\u5EA6\u6D0B","Indian Ocean"],[160,32,"\u592A\u5E73\u6D0B","Pacific Ocean"]],NP={kelp:[-1,-1],hole:[1,-1],reef:[-1,1],wreck:[1,-1],anemone:[-1,-1]};function $H(U){let t=(e,$,i)=>Math.abs(e).toFixed(3)+"\xB0 "+(e<0?i:$);return t(U.lat,"N","S")+"   "+t(U.lon,"E","W")}function iH(U,t){let e=U.querySelector(".chart");e.style.backgroundImage='url("'+UH+'")';let $=ZP.map(([h,A,b,l])=>{let H=document.createElement("span");return H.className="oceanLabel",H.innerHTML=b+"<small>"+l+"</small>",e.append(H),H.style.cssText="left:"+(h+180)/3.6+"%;top:"+(90-A)/1.8+"%",H}),i=yt.map(h=>{let A=document.createElement("button");return A.dataset.site=h.id,A.className="site",A.setAttribute("aria-label",h.country+" \xB7 "+h.name),A.innerHTML='<span class="anchor"><svg preserveAspectRatio="none" viewBox="0 0 46 36"><path d="M0 36L36 0H46"/></svg><i></i></span><span class="pinText"><strong>'+h.name+"</strong><small>"+h.country+"</small></span>",A.onclick=b=>{b.target.tagName==="I"&&h.country==="\u4F2F\u5229\u5179"&&A.getAttribute("aria-pressed")==="true"?t(yt.find(l=>l.country==="\u4F2F\u5229\u5179"&&l!==h)):t(h)},e.append(A),A}),a=1,_=0,s=4,c,o=()=>Math.min(Math.max(U.clientWidth,U.clientHeight*2),U.clientWidth*1.11);function n(){let h=U.clientWidth,A=U.clientHeight;if(!h||!A)return;let b=h<700,l=o()*a,H=l/360,T=Math.min(0,A/(2*H)-90);s=_t(s,T,-T),_=_t(_,h/(2*H)-180,180-h/(2*H));let B=h/2-_*H,P=A/2+s*H;Object.assign(e.style,{width:l+"px",height:l/2+"px",left:B-l/2+"px",top:P-l/4+"px"}),$.forEach(K=>K.hidden=a>2||b),yt.forEach(({id:K,lat:O,lon:x},D)=>{let[I,p]=NP[K],G=i[D],m=B+x*H,f=P-O*H,F=m>h-168||I<0&&m>(K==="kelp"?136:164),w=b&&a===1?K!=="anemone"&&K!=="reef":f>A-98||p<0&&f>105;G.classList.toggle("left",F),G.classList.toggle("up",w),G.style.left=(180+x)*H+"px",G.style.top=(90-O)*H+"px",G.hidden=m<0||m>h||f<0||f>A}),document.getElementById("zoomOut").disabled=a<=1,document.getElementById("zoomIn").disabled=a>=5}function d(h,A=0,b=0){let l=_t(a*h,1,5),H=(1/a-1/l)*360/o();_+=A*H,s-=b*H,a=l,n()}function r(){_=0,s=4,a=1,n()}return U.onwheel=h=>{h.preventDefault();let A=U.getBoundingClientRect();d(Math.exp(-_t(h.deltaY,-120,120)*.0028),h.clientX-A.x-A.width/2,h.clientY-A.y-A.height/2)},U.onpointerdown=h=>{h.target.closest("button")||h.button!==0||(c={x:h.clientX,y:h.clientY,cx:_,cy:s},U.setPointerCapture(h.pointerId))},U.onpointermove=h=>{if(!c)return;let A=360/e.clientWidth;_=c.cx+(c.x-h.clientX)*A,s=c.cy+(h.clientY-c.y)*A,n()},U.onlostpointercapture=()=>c=null,document.getElementById("zoomIn").onclick=()=>d(1.4),document.getElementById("zoomOut").onclick=()=>d(1/1.4),document.getElementById("reset").onclick=r,addEventListener("resize",n),new ResizeObserver(n).observe(U),n(),h=>{i.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.site===h.id))),i[yt.findIndex(b=>b.id===h.id)].hidden&&(_=h.lon,s=h.lat,n())}}function YP(U,t,e=35){return 1448.96+U*(4.591+U*(-.05304+2374e-7*U))+(1.34-.01025*U)*(e-35)+t*(.0163+t*(1675e-10-7139e-16*U*t))}var vP=U=>Math.max(0,Math.min(1,U)),Qo=.75;function yP(U,t){let e=Math.max(0,U.submersion),$=Math.max(0,U.clearance),i=YP(t.temp,U.depth),a=vP((U.submersion+.075)/.15),_=a*a*(3-2*a),s=_/i+(1-_)/343,c=_*(t.damping??Qo),o=U.yaw??0,n=(t.spawn?.x??0)-2-(U.x??0),d=(t.spawn?.z??0)-5-(U.z??0);return{wet:_,damping:c,reefPan:.16*(n*Math.cos(o)+d*Math.sin(o))/Math.hypot(n,d,$,2),finPan:.17*Math.sin(o-(U.bodyYaw??o))+.084*Math.sin(2*Math.PI*(U.kickPhase??0)),mouth:.19*s,fins:1.63*s,reef:Math.hypot($,2)/i,waves:e/i,topReturn:Math.hypot(.19,2*e)/i,bedReturn:Math.hypot(.19,2*$)/i,topGain:-.29*_/(1+1.35*e),bedGain:(t.id==="wreck"?.37:.21)*_/(1+1.6*$)}}function aH(U,t){let e=[],$=[];function i(b){let l=U.createBiquadFilter(),H=U.createBiquadFilter();return l.type="highshelf",l.frequency.value=b?1680:970,H.type="lowpass",H.Q.value=-3,H.frequency.value=Math.min(19e3,.45*U.sampleRate),l.connect(H).connect(t),e.push({shelf:l.gain,low:H.frequency,near:b}),l}let a=i(!0),_=i(!1);function s(b,l,H=!1){let T=U.createDelay(.25);if(H){let B=U.createGain(),P=U.createBiquadFilter();B.gain.value=0,P.frequency.value=b==="topReturn"?3200:1480,P.Q.value=-3,T.connect(P).connect(B).connect(l),$.push({time:T.delayTime,key:b,gain:B.gain})}else T.connect(l),$.push({time:T.delayTime,key:b});return T}let c=U.createGain();c.connect(s("mouth",a)),c.connect(s("topReturn",_,!0)),c.connect(s("bedReturn",_,!0));let o=U.createStereoPanner(),n=U.createStereoPanner();o.connect(_),n.connect(_);let d=s("fins",o),r=s("waves",_),h=s("reef",n),A;return{mouth:c,fins:d,waves:r,reef:h,water:_,tick(b,l,H){let T=yP(b,l),B=A!==b;A=b;function P(K,O,x){B?(K.cancelScheduledValues(H),K.setValueAtTime(O,H)):K.setTargetAtTime(O,H,x)}P(o.pan,T.finPan,.048),P(n.pan,T.reefPan,.12);for(let{key:K,time:O,gain:x}of $)P(O,Math.min(.245,T[K]),.084),x&&P(x,K==="bedReturn"?T.bedGain:T.topGain,.046);for(let{shelf:K,low:O,near:x}of e){P(K,-(x?5.8:10.8)*T.damping,.052);let D=18500*Math.pow(x?.239:.119,T.damping);P(O,Math.min(D,U.sampleRate*.45),.046)}}}}var _H="da.preferences.v1",sH=()=>({height:{},density:1,sensitivity:1,damping:Qo});function cH(){let U=sH();try{let t=JSON.parse(localStorage.getItem(_H));Number.isFinite(t?.sensitivity)&&(U.sensitivity=_t(t.sensitivity,.25,2.5)),Number.isFinite(t?.damping)&&(U.damping=_t(t.damping,0,1)),Number.isFinite(t?.density)&&(U.density=_t(t.density,0,2));for(let e of["clear","rain","storm"]){let $=t?.height?.[e];Number.isFinite($)&&(U.height[e]=_t($,.1,6))}}catch{}return U}function ss(U,t){U.waveHeight=t.height[U.weather],U.particleDensity=t.density,U.damping=t.damping}function Wo(U,t,e,$){let i=(s,c,o,n,d)=>`<label for="${s}"><span>${c}</span><output for="${s}"></output>
   <input type="range" id="${s}" min="${o}" max="${n}" step="${d}"></label>`;U.innerHTML=i("waves","\u6709\u6548\u6CE2\u9AD8",.1,6,.05)+'<div class="note">\u8868\u793A\u4E00\u6BB5\u65F6\u95F4\u5185\u7684\u5178\u578B\u5927\u6D6A\uFF0C\u5355\u4E2A\u6D6A\u5CF0\u53EF\u80FD\u66F4\u9AD8\u3002\u6BCF\u79CD\u5929\u6C14\u5206\u522B\u8BB0\u5FC6\u3002</div>'+i("density","\u60AC\u6D6E\u7EC6\u5C51",0,2,.05)+i("sensitivity","\u9F20\u6807\u7075\u654F\u5EA6",.25,2.5,.05)+i("damping","\u6C34\u4E0B\u9AD8\u9891\u8870\u51CF",0,1,.05)+'<div class="note">\u8C03\u9AD8\u540E\u6C34\u4E0B\u542C\u611F\u66F4\u6C89\uFF0C\u51FA\u6C34\u65F6\u6062\u590D\u6E05\u4EAE\u3002\u8BBE\u4E3A 0 \u53EF\u5173\u95ED\u8FD9\u5C42\u542C\u611F\u5904\u7406\u3002</div><button id="defaults" type="button">\u6062\u590D\u9ED8\u8BA4</button>';let a=()=>{ss(t,e);for(let[s,c,o]of[["waves",Ne(t)," m"],["density",e.density," \xD7"],["sensitivity",e.sensitivity," \xD7"],["damping",e.damping,"%"]]){let n=U.querySelector("#"+s);n.value=c,n.previousElementSibling.value=(o==="%"?Math.round(c*100):c.toFixed(2))+o}};U.oninput=s=>{let c=s.target,o=c.valueAsNumber;c.id==="waves"?o===Jo(t)?delete e.height[t.weather]:e.height[t.weather]=o:e[c.id]=o,_()};function _(){a();try{localStorage.setItem(_H,JSON.stringify(e))}catch{}$()}U.querySelector("#defaults").onclick=()=>{delete e.height[t.weather],Object.assign(e,sH(),{height:e.height}),_()},a()}function oH(U,t,e,$){let i=!1,a=!1,_=!1,s=null,c=()=>document.pointerLockElement===U,o=()=>{a=!1,t()&&!c()&&(_=!0)};function n(){if(!(!t()||c()||a||!matchMedia("(any-pointer:fine)").matches)){if(!U.requestPointerLock){o();return}a=!0;try{U.requestPointerLock()?.catch(o)}catch{o()}}}function d(){_=!1,s=null,c()&&document.exitPointerLock()}return document.addEventListener("pointerlockerror",o),document.addEventListener("pointerlockchange",()=>{let r=i&&!c();if(i=c(),a=_=!1,!t()){d();return}r&&$()}),document.addEventListener("mousemove",r=>{t()&&(c()?e(r.movementX,r.movementY):_&&r.target===U&&!r.buttons?(s&&e(r.clientX-s.x,r.clientY-s.y),s={x:r.clientX,y:r.clientY}):s=null)}),U.addEventListener("mouseleave",()=>{s=null}),U.addEventListener("click",r=>{(!r.pointerType||r.pointerType==="mouse")&&n()}),{engage:n,release:d,locked:c,get fallback(){return _}}}var zP={tune:"M3 6h5m4 0h9M3 18h9m4 0h5M10 3v6M14 15v6M3 12h11m4 0h3M16 9v6",plus:"M4 12H20M12 4V20",minus:"M4 12H20",focus:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",sun:"M16.5 12A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 16.5 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5l1.4 1.4M19 19l-1.4-1.4M19 5l-1.4 1.4M5 19l1.4-1.4",rain:"M5 14A4 4 0 0 1 6 6a6 6 0 0 1 11.5 1A3.5 3.5 0 0 1 19 14M9 13l-2 5M13 15l-2 6M17 13l-2 5",storm:"M6 15A4.5 4.5 0 0 1 6 6a6 6 0 0 1 11.5 1A4 4 0 0 1 18 15M14 10l-5 7h5l-3 5",prev:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",arrow:"M3 12h17m-7-7 7 7-7 7",pin:"M20 10C20 16 12 22 12 22S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0",book:"M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",thermo:"M14 13.5V5a3 3 0 1 0-6 0v8.5a5 5 0 1 0 6 0M11 9V17M17 5h3M17 9h2",eye:"M1 12Q12-4 23 12Q12 28 1 12ZM15.3 12a3.3 3.3 0 1 0-6.6 0 3.3 3.3 0 1 0 6.6 0",flow:"M2 7H13a2.5 2.5 0 1 0-2.5-2.5M5 12h14a2.7 2.7 0 1 0-2.6-3.5M2 17h11a2.7 2.7 0 1 1-2.6 3",help:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M9 9a3 3 0 1 1 5 2.2L12 13v1M12 17h.01",info:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v6M12 7h.01",close:"M6 6L18 18M6 18L18 6",pause:"M8 5v14M16 5v14",torch:"M3 17l8-8V5l3-3 8 8-3 3h-4l-8 8zM11 9l4 4M12.5 4l7.5 7.5",mask:"M2 9q0-3 4-3H18q4 0 4 3l-1 7q-.5 2-3 2h-2q-1.5 0-2.5-2L12 13l-1.5 3q-1 2-2.5 2H6q-2.5 0-3-2zM6 12l2-2M16 12l2-2",on:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14",off:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6"};function Mo(U){return'<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+zP[U]+'"/></svg>'}var HH=9.80665,gi=1.01325,hH=1.025,lH=HH*hH/100,Vo=12,AH=200,bH=15,tT=.00119,cs=3.5,DH=1.2,o$=(U,t,e)=>Math.max(t,Math.min(e,U)),nU=(U,t,e,$)=>U+(t-U)*-Math.expm1(-e/$),PH=U=>gi+U*lH,TH=U=>(U-.0627)*.79,BH=U=>3*(1-gi/U),nH=.85,wo=[[4,1.2599,.505],[8,1,.6514],[12.5,.8618,.7222],[18.5,.7562,.7825],[27,.62,.8126],[38.3,.5043,.8434],[54.3,.441,.8693],[77,.4,.891],[109,.375,.9092],[146,.35,.9222],[187,.3295,.9319],[239,.3065,.9403],[305,.2835,.9477],[390,.261,.9544],[498,.248,.9602],[635,.2327,.9653]].map(([U,t,e])=>{let $=nH*t,i=1+nH*(1/e-1);return{k:Math.LN2/(U*60),intercept:$,slope:i,surface:gi*i+$}});function pH(U,t){let e=TH(U.pressure),$=99,i=0;for(let a=0;a<wo.length;++a){let{k:_,intercept:s,slope:c,surface:o}=wo[a],n=U.n2[a]+=(e-U.n2[a])*-Math.expm1(-_*t);i=Math.max(i,((n-s)/c-gi)/lH),n>=o?$=0:e>o&&($=Math.min($,Math.log((e-n)/(e-o))/(60*_)))}U.ceiling=i,U.ndl=Math.floor($)}function qo({depth:U=6,x:t=0,z:e=0,yaw:$=0,pitch:i=0}={}){U=Math.max(0,U);let a=PH(U),_=2.6+BH(a),s={x:t,z:e,depth:U,yaw:$,pitch:i,vx:0,vz:0,vd:0,ascent:0,elapsed:0,pressure:a,ppo2:.21*a,maxDepth:U,clearance:1/0,phase:.2,lungs:cs,bias:0,rmv:12*DH,bpm:12,inhale:0,exhale:0,ventRate:0,fillRate:0,effort:0,work:0,recovery:0,speed:0,bodyYaw:$,bodyPitch:i,legForward:0,legSide:0,kickPhase:0,kick:0,surfaceY:0,heave:0,chest:0,eyeY:-U,submersion:U,submerged:U>0,bcd:_,bcdGas:_*a,initialBCDGas:_*a,buoyancy:0,bar:AH,outOfGas:!1,ear:0,earPressure:a,alerts:[],trimDepth:U,n2:wo.map(()=>TH(gi))};return IH(s,{},0,0),pH(s,0),s}function dH(U,t){let e=Math.max(0,U.bar+gi-U.pressure)*Vo,$=Math.min(e,t);return U.bar=Math.max(0,U.bar-$/Vo),$>=e&&(U.outOfGas=!0),$}function eT(U,t,e){let $=U.yaw-U.bodyYaw;U.bodyYaw+=nU(0,Math.atan2(Math.sin($),Math.cos($)),e,.28),U.bodyPitch=nU(U.bodyPitch,U.pitch,e,.32);let i=o$(t.forward||0,-1,1),a=o$(t.strafe||0,-1,1),_=Math.max(1,Math.hypot(i,a));U.legForward=nU(U.legForward,i/_,e,i?.24:.11),U.legSide=nU(U.legSide,a/_,e,a?.24:.11);let s=Math.hypot(U.legForward,U.legSide);if(s<.001)return U.kickPhase=U.kick=0,0;U.kickPhase=(U.kickPhase+e*(.5+.41*s))%1;let c=Math.sin(2*Math.PI*U.kickPhase)**2;return U.kick=s*c,2*c}function UT(U,t,e){let $=2*U.kick;U.work=nU(U.work,$,e,2.8),U.recovery=nU(U.recovery,U.work,e,U.work>U.recovery?8:24),U.effort=o$(.62*U.work+.38*U.recovery,0,1);let i=U.bpm=12+9*U.effort,a=DH+.75*U.effort;U.rmv=a*i,U.phase=(U.phase+e*i/60)%1;let _=U.phase<.4?-Math.cos(Math.PI*U.phase/.4):Math.cos(Math.PI*(U.phase-.4)/.6),s=o$(t.breath||0,-1,1);(t.vent||t.inflate||s||t.forward&&Math.abs(U.pitch)>.05)&&(U.trimDepth=U.depth);let c=o$((U.depth-U.trimDepth)*1.1+U.vd*1.25,-.18,.18);U.bias=nU(U.bias,s?s*.92:c,e,.8);let o=cs+U.bias+.5*a*_,n=dH(U,Math.max(0,o-U.lungs)*U.pressure)/U.pressure,d=Math.max(0,U.lungs-o);if(U.inhale=n/e,U.exhale=d/e,U.lungs+=n-d,U.ventRate=U.fillRate=0,t.vent){let r=Math.min(U.bcdGas,1.75*U.pressure*e);U.ventRate=r/(U.pressure*e),U.bcdGas-=r}else if(t.inflate){let r=Math.max(0,bH*U.pressure-U.bcdGas),h=dH(U,Math.min(2.65*e,r));U.fillRate=h/(U.pressure*e),U.bcdGas+=h}}function rH(U){U.pressure=PH(U.depth),U.ppo2=U.pressure*.21,U.bcdGas=Math.min(U.bcdGas,bH*U.pressure),U.bcd=U.bcdGas/U.pressure;let t=tT*((AH-U.bar)*Vo+U.initialBCDGas-U.bcdGas);U.buoyancy=hH*(U.bcd-2.6-BH(U.pressure)+U.lungs-cs)+t}function $T(U){let t=U.alerts;t.length=0,U.outOfGas&&t.push("\u4F9B\u6C14\u8017\u5C3D"),U.depth<U.ceiling&&t.push("\u8D8A\u8FC7\u6A21\u62DF\u51CF\u538B\u4E0A\u9650"),U.ascent>9&&t.push("\u4E0A\u6D6E\u8FC7\u5FEB"),U.ear>.09?t.push("\u8033\u538B\u5DEE\u8FC7\u5927"):U.ear>.04&&t.push("\u8033\u538B\u672A\u5E73\u8861"),U.ppo2>1.4&&t.push("\u6C27\u5206\u538B\u9AD8"),U.bar<=50&&!U.outOfGas&&t.push("\u6C14\u74F6\u4F4E\u538B"),U.ceiling>0?t.push("\u8FDB\u5165\u6A21\u62DF\u51CF\u538B\u533A"):U.ndl<5&&t.push("\u514D\u51CF\u538B\u65F6\u95F4\u77ED")}function IH(U,t,e,$){U.surfaceY=t.site?Fe(t.site,U.x,U.z,e):0;let i=t.site&&U.depth>0?Fe(t.site,U.x,U.z,e,U.depth):U.surfaceY,a=o$((U.clearance-.32)/2,0,1);U.heave=nU(U.heave,i*a,$,.3);let _=(.14+.07*o$(U.buoyancy/5,0,1))*Math.exp(-3*U.depth),s=.095*(U.lungs-cs)*Math.cos(U.bodyPitch);U.chest=nU(U.chest,s,$,.13);let c=_+U.heave+U.chest;U.eyeY=-U.depth+Math.max(.32-U.clearance,c),U.submersion=U.surfaceY-U.eyeY,U.submerged=U.submersion>0}function iT(U,t,e){let $=t.floor||_T,{radius:i,spawn:a}=t.site||{};if(i&&a){let h=U.x+e*U.vx-a.x,A=U.z+e*U.vz-a.z,b=Math.hypot(h,A);if(b>i){let l=(b-i)/(e*b);U.vx-=l*h,U.vz-=l*A}}let _=U.depth+.65-e*.35,s=U.x+e*U.vx,c=U.z+e*U.vz,o=(h,A)=>{if(i&&a&&Math.hypot(h-a.x,A-a.z)>i+1e-8)return!1;let b=Math.sign(h-U.x)*.085,l=Math.sign(A-U.z)*.085;return $(h,A)>=_&&$(h+b,A+l)>=U.depth+.12};o(s,c)?(U.x=s,U.z=c):U.vx&&o(s,U.z)?(U.x=s,U.vz=0):(U.vx=0,o(U.x,c)?U.z=c:U.vz=0);let n=$(U.x,U.z),d=Math.min(t.maxDepth??1/0,Math.max(0,n-.65)),r=U.depth;U.depth=o$(U.depth+e*U.vd,0,d),U.depth>=d&&(U.vd=Math.min(0,U.vd)),U.depth<=0&&(U.vd=Math.max(0,U.vd)),U.ascent=nU(U.ascent,(r-U.depth)*60/e,e,.65),U.clearance=n-U.depth,U.maxDepth=Math.max(U.maxDepth,U.depth)}function aT(U,t,e,$,i){U.elapsed+=$;let a=eT(U,t,$);UT(U,t,$),rH(U);let _=(U.legForward<0?22:54)*U.legForward*a,s=27*U.legSide*a,c=Math.cos(U.bodyPitch)*_,o=Math.sin(U.bodyYaw),n=Math.cos(U.bodyYaw),d=e.current?.x||0,r=e.current?.z||0,h=U.vx-d,A=U.vz-r,b=15+65*Math.hypot(h,A),l=n*h+o*A,H=45*l*Math.abs(l),T=112;U.vx+=$*(o*c+n*(s-H)-h*b)/T,U.vz+=$*(-n*c+o*(s-H)-A*b)/T,U.vd+=$*(-U.buoyancy*HH-Math.sin(U.bodyPitch)*_-U.vd*(45+360*Math.abs(U.vd)))/T,iT(U,e,$),U.speed=Math.hypot(U.vx-d,U.vz-r,U.vd),rH(U),IH(U,e,i??U.elapsed,$),U.earPressure=t.equalize?U.pressure:Math.min(U.earPressure,U.pressure),U.ear=U.pressure-U.earPressure,pH(U,$),$T(U)}var _T=()=>1/0;function OH(U,t={},e={},$=1/60){if(!($>0&&Number.isFinite($)))return U;let i=Math.ceil($*60),a=$/i;for(let _=0;_<i&&!U.outOfGas;++_){let s=e.time==null?void 0:e.time-(i-1-_)*a;aT(U,t,e,a,s)}return U}var Re;function n$(){if(Re)return Re;let U=64,t=8,e=Tt(4804),$=new Uint8Array(U*U*U*4),i=Float32Array.from({length:t**3*4},()=>e());for(let a=0,_=0;a<U;a++)for(let s=0;s<U;s++)for(let c=0;c<U;c++,_+=4){let o=c>>3,n=s>>3,d=a>>3,r=10,h=10,A=0,b=0;for(let l=d-1;l<=d+1;l++)for(let H=n-1;H<=n+1;H++)for(let T=o-1;T<=o+1;T++){let B=((l&7)*64+(H&7)*8+(T&7))*4,P=T+i[B]-c/8,K=H+i[B+1]-s/8,O=l+i[B+2]-a/8,x=P*P+K*K+O*O;x<r?(h=r,r=x):x<h&&(h=x);let D=Math.max(0,1.68-x)**3;A+=D,b+=i[B+3]*D}$[_]=Math.min(255,Math.sqrt(r)*228),$[_+1]=Math.min(255,(Math.sqrt(h)-Math.sqrt(r))*478),$[_+2]=255*b/Math.max(1e-4,A),$[_+3]=255*e()}return Re=new ha($,U,U,U),Re.format=re,Re.magFilter=xt,Re.minFilter=Nt,Re.generateMipmaps=!0,Re.wrapS=Re.wrapT=Re.wrapR=$e,Re.needsUpdate=!0,Re}var k$=`
 #include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec3 ax=cross(dy,normal),ay=cross(normal,dx);
 float det=dot(dx,ax);
 vec3 grad=sign(det)*(ax*dFdx(relief)+ay*dFdy(relief));
 normal=normalize(normal-grad/max(max(abs(det),.0000000001),length(grad)*.82));
`;function jo(U,t){if(t===ur)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),U;if(t===Xa||t===es){let e=U.getIndex();if(e===null){let _=[],s=U.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)_.push(c);U.setIndex(_),e=U.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),U}let $=e.count-2,i=[];if(t===Xa)for(let _=1;_<=$;_++)i.push(e.getX(0)),i.push(e.getX(_)),i.push(e.getX(_+1));else for(let _=0;_<$;_++)_%2===0?(i.push(e.getX(_)),i.push(e.getX(_+1)),i.push(e.getX(_+2))):(i.push(e.getX(_+2)),i.push(e.getX(_+1)),i.push(e.getX(_)));i.length/3!==$&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=U.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),U}var os=class extends CU{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new tn(e)}),this.register(function(e){return new en(e)}),this.register(function(e){return new dn(e)}),this.register(function(e){return new rn(e)}),this.register(function(e){return new Hn(e)}),this.register(function(e){return new $n(e)}),this.register(function(e){return new an(e)}),this.register(function(e){return new _n(e)}),this.register(function(e){return new sn(e)}),this.register(function(e){return new zo(e)}),this.register(function(e){return new cn(e)}),this.register(function(e){return new Un(e)}),this.register(function(e){return new nn(e)}),this.register(function(e){return new on(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new hn(e)}),this.register(function(e){return new ln(e)})}load(t,e,$,i){let a=this,_;if(this.resourcePath!=="")_=this.resourcePath;else if(this.path!==""){let o=s$.extractUrlBase(t);_=s$.resolveURL(o,this.path)}else _=s$.extractUrlBase(t);this.manager.itemStart(t);let s=function(o){i?i(o):console.error(o),a.manager.itemError(t),a.manager.itemEnd(t)},c=new xa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(o){try{a.parse(o,_,function(n){e(n),a.manager.itemEnd(t)},s)}catch(n){s(n)}},$,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,$,i){let a,_={},s={},c=new TextDecoder;if(typeof t=="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===XH){try{_[tt.KHR_BINARY_GLTF]=new An(t)}catch(d){i&&i(d);return}a=JSON.parse(_[tt.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new In(a,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let n=0;n<this.pluginCallbacks.length;n++){let d=this.pluginCallbacks[n](o);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[d.name]=d,_[d.name]=!0}if(a.extensionsUsed)for(let n=0;n<a.extensionsUsed.length;++n){let d=a.extensionsUsed[n],r=a.extensionsRequired||[];switch(d){case tt.KHR_MATERIALS_UNLIT:_[d]=new yo;break;case tt.KHR_DRACO_MESH_COMPRESSION:_[d]=new bn(a,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:_[d]=new Dn;break;case tt.KHR_MESH_QUANTIZATION:_[d]=new Pn;break;default:r.indexOf(d)>=0&&s[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}o.setExtensions(_),o.setPlugins(s),o.parse($,i)}parseAsync(t,e){let $=this;return new Promise(function(i,a){$.parse(t,e,i,a)})}};function sT(){let U={};return{get:function(t){return U[t]},add:function(t,e){U[t]=e},remove:function(t){delete U[t]},removeAll:function(){U={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vo=class{constructor(t){this.parser=t,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let $=0,i=e.length;$<i;$++){let a=e[$];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let e=this.parser,$="light:"+t,i=e.cache.get($);if(i)return i;let a=e.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],o,n=new X0(16777215);c.color!==void 0&&n.setRGB(c.color[0],c.color[1],c.color[2],vt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":o=new Li(n),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new N_(n),o.distance=d;break;case"spot":o=new Z_(n),o.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,o.angle=c.spot.outerConeAngle,o.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return o.position.set(0,0,0),o.decay=2,uU(o,c),c.intensity!==void 0&&(o.intensity=c.intensity),o.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(o),e.cache.add($,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,$=this.parser,a=$.json.nodes[t],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return $._getNodeRef(e.cache,s,c)})}},yo=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return aU}extendParams(t,e,$){let i=[];t.color=new X0(1,1,1),t.opacity=1;let a=e.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let _=a.baseColorFactor;t.color.setRGB(_[0],_[1],_[2],vt),t.opacity=_[3]}a.baseColorTexture!==void 0&&i.push($.assignTexture(t,"map",a.baseColorTexture,Lt))}return Promise.all(i)}},zo=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(e.emissiveIntensity=a),Promise.resolve()}},tn=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];if(_.clearcoatFactor!==void 0&&(e.clearcoat=_.clearcoatFactor),_.clearcoatTexture!==void 0&&a.push($.assignTexture(e,"clearcoatMap",_.clearcoatTexture)),_.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=_.clearcoatRoughnessFactor),_.clearcoatRoughnessTexture!==void 0&&a.push($.assignTexture(e,"clearcoatRoughnessMap",_.clearcoatRoughnessTexture)),_.clearcoatNormalTexture!==void 0&&(a.push($.assignTexture(e,"clearcoatNormalMap",_.clearcoatNormalTexture)),_.clearcoatNormalTexture.scale!==void 0)){let s=_.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new u0(s,s)}return Promise.all(a)}},en=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},Un=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.iridescenceFactor!==void 0&&(e.iridescence=_.iridescenceFactor),_.iridescenceTexture!==void 0&&a.push($.assignTexture(e,"iridescenceMap",_.iridescenceTexture)),_.iridescenceIor!==void 0&&(e.iridescenceIOR=_.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),_.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=_.iridescenceThicknessMinimum),_.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=_.iridescenceThicknessMaximum),_.iridescenceThicknessTexture!==void 0&&a.push($.assignTexture(e,"iridescenceThicknessMap",_.iridescenceThicknessTexture)),Promise.all(a)}},$n=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];e.sheenColor=new X0(0,0,0),e.sheenRoughness=0,e.sheen=1;let _=i.extensions[this.name];if(_.sheenColorFactor!==void 0){let s=_.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],vt)}return _.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=_.sheenRoughnessFactor),_.sheenColorTexture!==void 0&&a.push($.assignTexture(e,"sheenColorMap",_.sheenColorTexture,Lt)),_.sheenRoughnessTexture!==void 0&&a.push($.assignTexture(e,"sheenRoughnessMap",_.sheenRoughnessTexture)),Promise.all(a)}},an=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.transmissionFactor!==void 0&&(e.transmission=_.transmissionFactor),_.transmissionTexture!==void 0&&a.push($.assignTexture(e,"transmissionMap",_.transmissionTexture)),Promise.all(a)}},_n=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];e.thickness=_.thicknessFactor!==void 0?_.thicknessFactor:0,_.thicknessTexture!==void 0&&a.push($.assignTexture(e,"thicknessMap",_.thicknessTexture)),e.attenuationDistance=_.attenuationDistance||1/0;let s=_.attenuationColor||[1,1,1];return e.attenuationColor=new X0().setRGB(s[0],s[1],s[2],vt),Promise.all(a)}},sn=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},cn=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];e.specularIntensity=_.specularFactor!==void 0?_.specularFactor:1,_.specularTexture!==void 0&&a.push($.assignTexture(e,"specularIntensityMap",_.specularTexture));let s=_.specularColorFactor||[1,1,1];return e.specularColor=new X0().setRGB(s[0],s[1],s[2],vt),_.specularColorTexture!==void 0&&a.push($.assignTexture(e,"specularColorMap",_.specularColorTexture,Lt)),Promise.all(a)}},on=class{constructor(t){this.parser=t,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return e.bumpScale=_.bumpFactor!==void 0?_.bumpFactor:1,_.bumpTexture!==void 0&&a.push($.assignTexture(e,"bumpMap",_.bumpTexture)),Promise.all(a)}},nn=class{constructor(t){this.parser=t,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let $=this.parser.json.materials[t];return!$.extensions||!$.extensions[this.name]?null:Te}extendMaterialParams(t,e){let $=this.parser,i=$.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.anisotropyStrength!==void 0&&(e.anisotropy=_.anisotropyStrength),_.anisotropyRotation!==void 0&&(e.anisotropyRotation=_.anisotropyRotation),_.anisotropyTexture!==void 0&&a.push($.assignTexture(e,"anisotropyMap",_.anisotropyTexture)),Promise.all(a)}},dn=class{constructor(t){this.parser=t,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,$=e.json,i=$.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],_=e.options.ktx2Loader;if(!_){if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,a.source,_)}},rn=class{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,$=this.parser,i=$.json,a=i.textures[t];if(!a.extensions||!a.extensions[e])return null;let _=a.extensions[e],s=i.images[_.source],c=$.textureLoader;if(s.uri){let o=$.options.manager.getHandler(s.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return $.loadTextureImage(t,_.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return $.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Hn=class{constructor(t){this.parser=t,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,$=this.parser,i=$.json,a=i.textures[t];if(!a.extensions||!a.extensions[e])return null;let _=a.extensions[e],s=i.images[_.source],c=$.textureLoader;if(s.uri){let o=$.options.manager.getHandler(s.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return $.loadTextureImage(t,_.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return $.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},hn=class{constructor(t){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,$=e.bufferViews[t];if($.extensions&&$.extensions[this.name]){let i=$.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),_=this.parser.options.meshoptDecoder;if(!_||!_.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){let c=i.byteOffset||0,o=i.byteLength||0,n=i.count,d=i.byteStride,r=new Uint8Array(s,c,o);return _.decodeGltfBufferAsync?_.decodeGltfBufferAsync(n,d,r,i.mode,i.filter).then(function(h){return h.buffer}):_.ready.then(function(){let h=new ArrayBuffer(n*d);return _.decodeGltfBuffer(new Uint8Array(h),n,d,r,i.mode,i.filter),h})})}else return null}},ln=class{constructor(t){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,$=e.nodes[t];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let i=e.meshes[$.mesh];for(let o of i.primitives)if(o.mode!==ge.TRIANGLES&&o.mode!==ge.TRIANGLE_STRIP&&o.mode!==ge.TRIANGLE_FAN&&o.mode!==void 0)return null;let _=$.extensions[this.name].attributes,s=[],c={};for(let o in _)s.push(this.parser.getDependency("accessor",_[o]).then(n=>(c[o]=n,c[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(t)),Promise.all(s).then(o=>{let n=o.pop(),d=n.isGroup?n.children:[n],r=o[0].count,h=[];for(let A of d){let b=new V0,l=new g,H=new De,T=new g(1,1,1),B=new sU(A.geometry,A.material,r);for(let P=0;P<r;P++)c.TRANSLATION&&l.fromBufferAttribute(c.TRANSLATION,P),c.ROTATION&&H.fromBufferAttribute(c.ROTATION,P),c.SCALE&&T.fromBufferAttribute(c.SCALE,P),B.setMatrixAt(P,b.compose(l,H,T));for(let P in c)if(P==="_COLOR_0"){let K=c[P];B.instanceColor=new ae(K.array,K.itemSize,K.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&A.geometry.setAttribute(P,c[P]);ot.prototype.copy.call(B,A),this.parser.assignFinalMaterial(B),h.push(B)}return n.isGroup?(n.clear(),n.add(...h),n):h[0]}))}},XH="glTF",La=12,KH={JSON:1313821514,BIN:5130562},An=class{constructor(t){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,La),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==XH)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-La,a=new DataView(t,La),_=0;for(;_<i;){let s=a.getUint32(_,!0);_+=4;let c=a.getUint32(_,!0);if(_+=4,c===KH.JSON){let o=new Uint8Array(t,La+_,s);this.content=$.decode(o)}else if(c===KH.BIN){let o=La+_;this.body=t.slice(o,o+s)}_+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bn=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let $=this.json,i=this.dracoLoader,a=t.extensions[this.name].bufferView,_=t.extensions[this.name].attributes,s={},c={},o={};for(let n in _){let d=Bn[n]||n.toLowerCase();s[d]=_[n]}for(let n in t.attributes){let d=Bn[n]||n.toLowerCase();if(_[n]!==void 0){let r=$.accessors[t.attributes[n]],h=ui[r.componentType];o[d]=h.name,c[d]=r.normalized===!0}}return e.getDependency("bufferView",a).then(function(n){return new Promise(function(d,r){i.decodeDracoFile(n,function(h){for(let A in h.attributes){let b=h.attributes[A],l=c[A];l!==void 0&&(b.normalized=l)}d(h)},s,o,vt,r)})})}},Dn=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Pn=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},ns=class extends i${constructor(t,e,$,i){super(t,e,$,i)}copySampleValue_(t){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=t*i*3+i;for(let _=0;_!==i;_++)e[_]=$[a+_];return e}interpolate_(t,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=s*2,o=s*3,n=i-e,d=($-e)/n,r=d*d,h=r*d,A=t*o,b=A-o,l=-2*h+3*r,H=h-r,T=1-l,B=H-r+d;for(let P=0;P!==s;P++){let K=_[b+P+s],O=_[b+P+c]*n,x=_[A+P+s],D=_[A+P]*n;a[P]=T*K+B*O+l*x+H*D}return a}},cT=new De,Tn=class extends ns{interpolate_(t,e,$,i){let a=super.interpolate_(t,e,$,i);return cT.fromArray(a).normalize().toArray(a),a}},ge={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ui={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xH={9728:Yt,9729:xt,9984:So,9985:sa,9986:ci,9987:Nt},SH={33071:SU,33648:da,10497:$e},Zo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bn={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},d$={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oT={CUBICSPLINE:void 0,LINEAR:Bi,STEP:Ti},No={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function nT(U){return U.DefaultMaterial===void 0&&(U.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:iU})),U.DefaultMaterial}function F$(U,t,e){for(let $ in e.extensions)U[$]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[$]=e.extensions[$])}function uU(U,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(U.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function dT(U,t,e){let $=!1,i=!1,a=!1;for(let o=0,n=t.length;o<n;o++){let d=t[o];if(d.POSITION!==void 0&&($=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),$&&i&&a)break}if(!$&&!i&&!a)return Promise.resolve(U);let _=[],s=[],c=[];for(let o=0,n=t.length;o<n;o++){let d=t[o];if($){let r=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):U.attributes.position;_.push(r)}if(i){let r=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):U.attributes.normal;s.push(r)}if(a){let r=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):U.attributes.color;c.push(r)}}return Promise.all([Promise.all(_),Promise.all(s),Promise.all(c)]).then(function(o){let n=o[0],d=o[1],r=o[2];return $&&(U.morphAttributes.position=n),i&&(U.morphAttributes.normal=d),a&&(U.morphAttributes.color=r),U.morphTargetsRelative=!0,U})}function rT(U,t){if(U.updateMorphTargets(),t.weights!==void 0)for(let e=0,$=t.weights.length;e<$;e++)U.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(U.morphTargetInfluences.length===e.length){U.morphTargetDictionary={};for(let $=0,i=e.length;$<i;$++)U.morphTargetDictionary[e[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function HT(U){let t,e=U.extensions&&U.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Yo(e.attributes):t=U.indices+":"+Yo(U.attributes)+":"+U.mode,U.targets!==void 0)for(let $=0,i=U.targets.length;$<i;$++)t+=":"+Yo(U.targets[$]);return t}function Yo(U){let t="",e=Object.keys(U).sort();for(let $=0,i=e.length;$<i;$++)t+=e[$]+":"+U[e[$]]+";";return t}function pn(U){switch(U){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hT(U){return U.search(/\.jpe?g($|\?)/i)>0||U.search(/^data\:image\/jpeg/)===0?"image/jpeg":U.search(/\.webp($|\?)/i)>0||U.search(/^data\:image\/webp/)===0?"image/webp":U.search(/\.ktx2($|\?)/i)>0||U.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lT=new V0,In=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new sT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,i=-1,a=!1,_=-1;if(typeof navigator<"u"){let s=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(s)===!0;let c=s.match(/Version\/(\d+)/);i=$&&c?parseInt(c[1],10):-1,a=s.indexOf("Firefox")>-1,_=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||$&&i<17||a&&_<98?this.textureLoader=new Gi(this.options.manager):this.textureLoader=new v_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let $=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(_){return _._markDefs&&_._markDefs()}),Promise.all(this._invokeAll(function(_){return _.beforeRoot&&_.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(_){let s={scene:_[0][i.scene||0],scenes:_[0],animations:_[1],cameras:_[2],asset:i.asset,parser:$,userData:{}};return F$(a,s,i),uU(s,i),Promise.all($._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(let c of s.scenes)c.updateMatrixWorld();t(s)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],$=this.json.meshes||[];for(let i=0,a=e.length;i<a;i++){let _=e[i].joints;for(let s=0,c=_.length;s<c;s++)t[_[s]].isBone=!0}for(let i=0,a=t.length;i<a;i++){let _=t[i];_.mesh!==void 0&&(this._addNodeRef(this.meshCache,_.mesh),_.skin!==void 0&&($[_.mesh].isSkinnedMesh=!0)),_.camera!==void 0&&this._addNodeRef(this.cameraCache,_.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,$){if(t.refs[e]<=1)return $;let i=$.clone(),a=(_,s)=>{let c=this.associations.get(_);c!=null&&this.associations.set(s,c);for(let[o,n]of _.children.entries())a(n,s.children[o])};return a($,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let $=0;$<e.length;$++){let i=t(e[$]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let $=[];for(let i=0;i<e.length;i++){let a=t(e[i]);a&&$.push(a)}return $}getDependency(t,e){let $=t+":"+e,i=this.cache.get($);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(e)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add($,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let $=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(a,_){return $.getDependency(t,_)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],$=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,_){$.load(s$.resolveURL(e.uri,i.path),a,void 0,function(){_(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function($){let i=e.byteLength||0,a=e.byteOffset||0;return $.slice(a,a+i)})}loadAccessor(t){let e=this,$=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let _=Zo[i.type],s=ui[i.componentType],c=i.normalized===!0,o=new s(i.count*_);return Promise.resolve(new St(o,_,c))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(_){let s=_[0],c=Zo[i.type],o=ui[i.componentType],n=o.BYTES_PER_ELEMENT,d=n*c,r=i.byteOffset||0,h=i.bufferView!==void 0?$.bufferViews[i.bufferView].byteStride:void 0,A=i.normalized===!0,b,l;if(h&&h!==d){let H=Math.floor(r/h),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+H+":"+i.count,B=e.cache.get(T);B||(b=new o(s,H*h,i.count*h/n),B=new Da(b,h/n),e.cache.add(T,B)),l=new Pa(B,c,r%h/n,A)}else s===null?b=new o(i.count*c):b=new o(s,r,i.count*c),l=new St(b,c,A);if(i.sparse!==void 0){let H=Zo.SCALAR,T=ui[i.sparse.indices.componentType],B=i.sparse.indices.byteOffset||0,P=i.sparse.values.byteOffset||0,K=new T(_[1],B,i.sparse.count*H),O=new o(_[2],P,i.sparse.count*c);s!==null&&(l=new St(l.array.slice(),l.itemSize,l.normalized)),l.normalized=!1;for(let x=0,D=K.length;x<D;x++){let I=K[x];if(l.setX(I,O[x*c]),c>=2&&l.setY(I,O[x*c+1]),c>=3&&l.setZ(I,O[x*c+2]),c>=4&&l.setW(I,O[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}l.normalized=A}return l})}loadTexture(t){let e=this.json,$=this.options,a=e.textures[t].source,_=e.images[a],s=this.textureLoader;if(_.uri){let c=$.manager.getHandler(_.uri);c!==null&&(s=c)}return this.loadTextureImage(t,a,s)}loadTextureImage(t,e,$){let i=this,a=this.json,_=a.textures[t],s=a.images[e],c=(s.uri||s.bufferView)+":"+_.sampler;if(this.textureCache[c])return this.textureCache[c];let o=this.loadImageSource(e,$).then(function(n){n.flipY=!1,n.name=_.name||s.name||"",n.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(n.name=s.uri);let r=(a.samplers||{})[_.sampler]||{};return n.magFilter=xH[r.magFilter]||xt,n.minFilter=xH[r.minFilter]||Nt,n.wrapS=SH[r.wrapS]||$e,n.wrapT=SH[r.wrapT]||$e,n.generateMipmaps=!n.isCompressedTexture&&n.minFilter!==Yt&&n.minFilter!==xt,i.associations.set(n,{textures:t}),n}).catch(function(){return null});return this.textureCache[c]=o,o}loadImageSource(t,e){let $=this,i=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let _=i.images[t],s=self.URL||self.webkitURL,c=_.uri||"",o=!1;if(_.bufferView!==void 0)c=$.getDependency("bufferView",_.bufferView).then(function(d){o=!0;let r=new Blob([d],{type:_.mimeType});return c=s.createObjectURL(r),c});else if(_.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let n=Promise.resolve(c).then(function(d){return new Promise(function(r,h){let A=r;e.isImageBitmapLoader===!0&&(A=function(b){let l=new Vt(b);l.needsUpdate=!0,r(l)}),e.load(s$.resolveURL(d,a.path),A,void 0,h)})}).then(function(d){return o===!0&&s.revokeObjectURL(c),uU(d,_),d.userData.mimeType=_.mimeType||hT(_.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=n,n}assignTexture(t,e,$,i){let a=this;return this.getDependency("texture",$.index).then(function(_){if(!_)return null;if($.texCoord!==void 0&&$.texCoord>0&&(_=_.clone(),_.channel=$.texCoord),a.extensions[tt.KHR_TEXTURE_TRANSFORM]){let s=$.extensions!==void 0?$.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let c=a.associations.get(_);_=a.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(_,s),a.associations.set(_,c)}}return i!==void 0&&(_.colorSpace=i),t[e]=_,_})}assignFinalMaterial(t){let e=t.geometry,$=t.material,i=e.attributes.tangent===void 0,a=e.attributes.color!==void 0,_=e.attributes.normal===void 0;if(t.isPoints){let s="PointsMaterial:"+$.uuid,c=this.cache.get(s);c||(c=new L$,ie.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,c.sizeAttenuation=!1,this.cache.add(s,c)),$=c}else if(t.isLine){let s="LineBasicMaterial:"+$.uuid,c=this.cache.get(s);c||(c=new Ba,ie.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,this.cache.add(s,c)),$=c}if(i||a||_){let s="ClonedMaterial:"+$.uuid+":";i&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),_&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=$.clone(),a&&(c.vertexColors=!0),_&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get($))),$=c}t.material=$}getMaterialType(){return Si}loadMaterial(t){let e=this,$=this.json,i=this.extensions,a=$.materials[t],_,s={},c=a.extensions||{},o=[];if(c[tt.KHR_MATERIALS_UNLIT]){let d=i[tt.KHR_MATERIALS_UNLIT];_=d.getMaterialType(),o.push(d.extendParams(s,a,e))}else{let d=a.pbrMetallicRoughness||{};if(s.color=new X0(1,1,1),s.opacity=1,Array.isArray(d.baseColorFactor)){let r=d.baseColorFactor;s.color.setRGB(r[0],r[1],r[2],vt),s.opacity=r[3]}d.baseColorTexture!==void 0&&o.push(e.assignTexture(s,"map",d.baseColorTexture,Lt)),s.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,s.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(s,"metalnessMap",d.metallicRoughnessTexture)),o.push(e.assignTexture(s,"roughnessMap",d.metallicRoughnessTexture))),_=this._invokeOne(function(r){return r.getMaterialType&&r.getMaterialType(t)}),o.push(Promise.all(this._invokeAll(function(r){return r.extendMaterialParams&&r.extendMaterialParams(t,s)})))}a.doubleSided===!0&&(s.side=Bt);let n=a.alphaMode||No.OPAQUE;if(n===No.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,n===No.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&_!==aU&&(o.push(e.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new u0(1,1),a.normalTexture.scale!==void 0)){let d=a.normalTexture.scale;s.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&_!==aU&&(o.push(e.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&_!==aU){let d=a.emissiveFactor;s.emissive=new X0().setRGB(d[0],d[1],d[2],vt)}return a.emissiveTexture!==void 0&&_!==aU&&o.push(e.assignTexture(s,"emissiveMap",a.emissiveTexture,Lt)),Promise.all(o).then(function(){let d=new _(s);return a.name&&(d.name=a.name),uU(d,a),e.associations.set(d,{materials:t}),a.extensions&&F$(i,d,a),d})}createUniqueName(t){let e=At.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,$=this.extensions,i=this.primitiveCache;function a(s){return $[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(c){return GH(c,s,e)})}let _=[];for(let s=0,c=t.length;s<c;s++){let o=t[s],n=HT(o),d=i[n];if(d)_.push(d.promise);else{let r;o.extensions&&o.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?r=a(o):r=GH(new at,o,e),i[n]={primitive:o,promise:r},_.push(r)}}return Promise.all(_)}loadMesh(t){let e=this,$=this.json,i=this.extensions,a=$.meshes[t],_=a.primitives,s=[];for(let c=0,o=_.length;c<o;c++){let n=_[c].material===void 0?nT(this.cache):this.getDependency("material",_[c].material);s.push(n)}return s.push(e.loadGeometries(_)),Promise.all(s).then(function(c){let o=c.slice(0,c.length-1),n=c[c.length-1],d=[];for(let h=0,A=n.length;h<A;h++){let b=n[h],l=_[h],H,T=o[h];if(l.mode===ge.TRIANGLES||l.mode===ge.TRIANGLE_STRIP||l.mode===ge.TRIANGLE_FAN||l.mode===void 0)H=a.isSkinnedMesh===!0?new k_(b,T):new z0(b,T),H.isSkinnedMesh===!0&&H.normalizeSkinWeights(),l.mode===ge.TRIANGLE_STRIP?H.geometry=jo(H.geometry,es):l.mode===ge.TRIANGLE_FAN&&(H.geometry=jo(H.geometry,Xa));else if(l.mode===ge.LINES)H=new u_(b,T);else if(l.mode===ge.LINE_STRIP)H=new Ki(b,T);else if(l.mode===ge.LINE_LOOP)H=new E_(b,T);else if(l.mode===ge.POINTS)H=new xi(b,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+l.mode);Object.keys(H.geometry.morphAttributes).length>0&&rT(H,a),H.name=e.createUniqueName(a.name||"mesh_"+t),uU(H,a),l.extensions&&F$(i,H,l),e.assignFinalMaterial(H),d.push(H)}for(let h=0,A=d.length;h<A;h++)e.associations.set(d[h],{meshes:t,primitives:h});if(d.length===1)return a.extensions&&F$(i,d[0],a),d[0];let r=new Jt;a.extensions&&F$(i,r,a),e.associations.set(r,{meshes:t});for(let h=0,A=d.length;h<A;h++)r.add(d[h]);return r})}loadCamera(t){let e,$=this.json.cameras[t],i=$[$.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return $.type==="perspective"?e=new Ft(mi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):$.type==="orthographic"&&(e=new $$(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),$.name&&(e.name=this.createUniqueName($.name)),uU(e,$),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],$=[];for(let i=0,a=e.joints.length;i<a;i++)$.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?$.push(this.getDependency("accessor",e.inverseBindMatrices)):$.push(null),Promise.all($).then(function(i){let a=i.pop(),_=i,s=[],c=[];for(let o=0,n=_.length;o<n;o++){let d=_[o];if(d){s.push(d);let r=new V0;a!==null&&r.fromArray(a.array,o*16),c.push(r)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new F_(s,c)})}loadAnimation(t){let e=this.json,$=this,i=e.animations[t],a=i.name?i.name:"animation_"+t,_=[],s=[],c=[],o=[],n=[];for(let d=0,r=i.channels.length;d<r;d++){let h=i.channels[d],A=i.samplers[h.sampler],b=h.target,l=b.node,H=i.parameters!==void 0?i.parameters[A.input]:A.input,T=i.parameters!==void 0?i.parameters[A.output]:A.output;b.node!==void 0&&(_.push(this.getDependency("node",l)),s.push(this.getDependency("accessor",H)),c.push(this.getDependency("accessor",T)),o.push(A),n.push(b))}return Promise.all([Promise.all(_),Promise.all(s),Promise.all(c),Promise.all(o),Promise.all(n)]).then(function(d){let r=d[0],h=d[1],A=d[2],b=d[3],l=d[4],H=[];for(let T=0,B=r.length;T<B;T++){let P=r[T],K=h[T],O=A[T],x=b[T],D=l[T];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let I=$._createAnimationTracks(P,K,O,x,D);if(I)for(let p=0;p<I.length;p++)H.push(I[p])}return new q_(a,void 0,H)})}createNodeMesh(t){let e=this.json,$=this,i=e.nodes[t];return i.mesh===void 0?null:$.getDependency("mesh",i.mesh).then(function(a){let _=$._getNodeRef($.meshCache,i.mesh,a);return i.weights!==void 0&&_.traverse(function(s){if(s.isMesh)for(let c=0,o=i.weights.length;c<o;c++)s.morphTargetInfluences[c]=i.weights[c]}),_})}loadNode(t){let e=this.json,$=this,i=e.nodes[t],a=$._loadNodeShallow(t),_=[],s=i.children||[];for(let o=0,n=s.length;o<n;o++)_.push($.getDependency("node",s[o]));let c=i.skin===void 0?Promise.resolve(null):$.getDependency("skin",i.skin);return Promise.all([a,Promise.all(_),c]).then(function(o){let n=o[0],d=o[1],r=o[2];r!==null&&n.traverse(function(h){h.isSkinnedMesh&&h.bind(r,lT)});for(let h=0,A=d.length;h<A;h++)n.add(d[h]);return n})}_loadNodeShallow(t){let e=this.json,$=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=e.nodes[t],_=a.name?i.createUniqueName(a.name):"",s=[],c=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(t)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency("camera",a.camera).then(function(o){return i._getNodeRef(i.cameraCache,a.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(t)}).forEach(function(o){s.push(o)}),this.nodeCache[t]=Promise.all(s).then(function(o){let n;if(a.isBone===!0?n=new Ta:o.length>1?n=new Jt:o.length===1?n=o[0]:n=new ot,n!==o[0])for(let d=0,r=o.length;d<r;d++)n.add(o[d]);if(a.name&&(n.userData.name=a.name,n.name=_),uU(n,a),a.extensions&&F$($,n,a),a.matrix!==void 0){let d=new V0;d.fromArray(a.matrix),n.applyMatrix4(d)}else a.translation!==void 0&&n.position.fromArray(a.translation),a.rotation!==void 0&&n.quaternion.fromArray(a.rotation),a.scale!==void 0&&n.scale.fromArray(a.scale);return i.associations.has(n)||i.associations.set(n,{}),i.associations.get(n).nodes=t,n}),this.nodeCache[t]}loadScene(t){let e=this.extensions,$=this.json.scenes[t],i=this,a=new Jt;$.name&&(a.name=i.createUniqueName($.name)),uU(a,$),$.extensions&&F$(e,a,$);let _=$.nodes||[],s=[];for(let c=0,o=_.length;c<o;c++)s.push(i.getDependency("node",_[c]));return Promise.all(s).then(function(c){for(let n=0,d=c.length;n<d;n++)a.add(c[n]);let o=n=>{let d=new Map;for(let[r,h]of i.associations)(r instanceof ie||r instanceof Vt)&&d.set(r,h);return n.traverse(r=>{let h=i.associations.get(r);h!=null&&d.set(r,h)}),d};return i.associations=o(a),a})}_createAnimationTracks(t,e,$,i,a){let _=[],s=t.name?t.name:t.uuid,c=[];d$[a.path]===d$.weights?t.traverse(function(r){r.morphTargetInfluences&&c.push(r.name?r.name:r.uuid)}):c.push(s);let o;switch(d$[a.path]){case d$.weights:o=LU;break;case d$.rotation:o=mU;break;case d$.position:case d$.scale:o=fU;break;default:switch($.itemSize){case 1:o=LU;break;case 2:case 3:default:o=fU;break}break}let n=i.interpolation!==void 0?oT[i.interpolation]:Bi,d=this._getArrayFromAccessor($);for(let r=0,h=c.length;r<h;r++){let A=new o(c[r]+"."+d$[a.path],e.array,d,n);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),_.push(A)}return _}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let $=pn(e.constructor),i=new Float32Array(e.length);for(let a=0,_=e.length;a<_;a++)i[a]=e[a]*$;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function($){let i=this instanceof mU?Tn:ns;return new i(this.times,this.values,this.getValueSize()/3,$)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function AT(U,t,e){let $=t.attributes,i=new fe;if($.POSITION!==void 0){let s=e.json.accessors[$.POSITION],c=s.min,o=s.max;if(c!==void 0&&o!==void 0){if(i.set(new g(c[0],c[1],c[2]),new g(o[0],o[1],o[2])),s.normalized){let n=pn(ui[s.componentType]);i.min.multiplyScalar(n),i.max.multiplyScalar(n)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=t.targets;if(a!==void 0){let s=new g,c=new g;for(let o=0,n=a.length;o<n;o++){let d=a[o];if(d.POSITION!==void 0){let r=e.json.accessors[d.POSITION],h=r.min,A=r.max;if(h!==void 0&&A!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(A[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(A[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(A[2]))),r.normalized){let b=pn(ui[r.componentType]);c.multiplyScalar(b)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}U.boundingBox=i;let _=new Pe;i.getCenter(_.center),_.radius=i.min.distanceTo(i.max)/2,U.boundingSphere=_}function GH(U,t,e){let $=t.attributes,i=[];function a(_,s){return e.getDependency("accessor",_).then(function(c){U.setAttribute(s,c)})}for(let _ in $){let s=Bn[_]||_.toLowerCase();s in U.attributes||i.push(a($[_],s))}if(t.indices!==void 0&&!U.index){let _=e.getDependency("accessor",t.indices).then(function(s){U.setIndex(s)});i.push(_)}return et.workingColorSpace!==vt&&"COLOR_0"in $&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),uU(U,t),AT(U,t,e),Promise.all(i).then(function(){return t.targets!==void 0?dT(U,t.targets,e):U})}var LH=(function(){"use strict";var U="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),$=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?t:U,a,_=WebAssembly.instantiate(s(i),{}).then(function(H){a=H.instance,a.exports.__wasm_call_ctors()});function s(H){for(var T=new Uint8Array(H.length),B=0;B<H.length;++B){var P=H.charCodeAt(B);T[B]=P>96?P-97:P>64?P-39:P+4}for(var K=0,B=0;B<H.length;++B)T[K++]=T[B]<60?$[T[B]]:(T[B]-60)*64+T[++B];return T.buffer.slice(0,K)}function c(H,T,B,P,K,O){var x=a.exports.sbrk,D=B+3&-4,I=x(D*P),p=x(K.length),G=new Uint8Array(a.exports.memory.buffer);G.set(K,p);var m=H(I,B,P,p,K.length);if(m==0&&O&&O(I,D,P),T.set(G.subarray(I,I+B*P)),x(I-x(0)),m!=0)throw new Error("Malformed buffer data: "+m)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},n={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],r=0;function h(H){var T={object:new Worker(H),pending:0,requests:{}};return T.object.onmessage=function(B){var P=B.data;T.pending-=P.count,T.requests[P.id][P.action](P.value),delete T.requests[P.id]},T}function A(H){for(var T="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+l.toString(),B=new Blob([T],{type:"text/javascript"}),P=URL.createObjectURL(B),K=0;K<H;++K)d[K]=h(P);URL.revokeObjectURL(P)}function b(H,T,B,P,K){for(var O=d[0],x=1;x<d.length;++x)d[x].pending<O.pending&&(O=d[x]);return new Promise(function(D,I){var p=new Uint8Array(B),G=r++;O.pending+=H,O.requests[G]={resolve:D,reject:I},O.object.postMessage({id:G,count:H,size:T,source:p,mode:P,filter:K},[p.buffer])})}function l(H){_.then(function(){var T=H.data;try{var B=new Uint8Array(T.count*T.size);c(a.exports[T.mode],B,T.count,T.size,T.source,a.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:B},[B.buffer])}catch(P){self.postMessage({id:T.id,count:T.count,action:"reject",value:P})}})}return{ready:_,supported:!0,useWorkers:function(H){A(H)},decodeVertexBuffer:function(H,T,B,P,K){c(a.exports.meshopt_decodeVertexBuffer,H,T,B,P,a.exports[o[K]])},decodeIndexBuffer:function(H,T,B,P){c(a.exports.meshopt_decodeIndexBuffer,H,T,B,P)},decodeIndexSequence:function(H,T,B,P){c(a.exports.meshopt_decodeIndexSequence,H,T,B,P)},decodeGltfBuffer:function(H,T,B,P,K,O){c(a.exports[n[K]],H,T,B,P,a.exports[o[O]])},decodeGltfBufferAsync:function(H,T,B,P,K){return d.length>0?b(H,T,B,n[P],o[K]):_.then(function(){var O=new Uint8Array(H*T);return c(a.exports[n[P]],O,H,T,B,a.exports[o[K]]),O})}}})();var mH="./diploria-XM4MTMWV.glb";var fH="./meandrina-JEVCDQLL.glb";var CH="./acropora-DVQPKMMU.glb";var kH="./pocillopora-J6R5OZ6I.glb";var FH="./damicornis-7UNPOVC2.glb";var RH="./linckia-EYXEC26R.glb";var gH="./cypraecassis-5PA4PP3P.glb";/*!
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
 */var OT={diploria:mH,meandrina:fH,acropora:CH,pocillopora:kH,damicornis:FH,linckia:RH,cypraecassis:gH},ds=new Map,KT=new os().setMeshoptDecoder(LH);function uH(U){let t=U?1024:1,e=new Uint8Array(t*t),$=new _U(e,t,t,Ga);$.magFilter=$.minFilter=xt,$.needsUpdate=!0;let i=`
  uniform sampler2D contactMask;
  float ambientContact(vec2 p){
   return 1.-.79*texture2D(contactMask,(p+vec2(4.,8.25))*.125).r;
  }
 `;function a(_,s,c,o){let{x:n,z:d,w:r,yaw:h}=_,A=r*Math.cos(h),b=r*Math.sin(h),l=s.attributes.position,H=Math.ceil((r*.78+.1)*t/8),T=Math.floor((n+4)*t/8),B=Math.floor((d+8.25)*t/8),P=2*H,K=new Float32Array(P*P);for(let x=0;x<l.count;x+=3){let D=l.getX(x),I=l.getZ(x),p=Math.floor((n+4+A*D+b*I)*t/8)-T+H,m=(Math.floor((d+8.25+A*I-b*D)*t/8)-B+H)*P+p,f=Math.max(0,o+l.getY(x)*r-c(D,I));K[m]=Math.max(K[m],Math.exp(-f/(r*.34)))}let O=new Float32Array(K.length);for(let x=0;x<3;x++){let D=x===0?1:Math.round(r*5);for(let p=D;p<K.length-D;p++)O[p]=(K[p-D]+K[p]+K[p+D])/3;let I=D*P;for(let p=I;p<K.length-I;p++)K[p]=(O[p-I]+O[p]+O[p+I])/3}for(let x=0;x<K.length;x++){let D=(B-H+Math.floor(x/P))*t+T-H+x%P;e[D]=Math.max(e[D],255*Math.sqrt(K[x]))}$.needsUpdate=!0}return{shader:i,imprint:a,texture:$}}function xT(U){return ds.has(U)||ds.set(U,KT.loadAsync(OT[U]).then(t=>{let e=t.scenes.map(i=>i.children[0]),$=e[0].material;return $.map.anisotropy=4,$.normalMap.anisotropy=4,{lod:e.map(i=>i.geometry),material:$}}).catch(t=>{throw ds.delete(U),t})),ds.get(U)}function EH(U,t,e){let $=U?[["pocillopora",.49,"#c77f71",.4],["damicornis",.34,"#d7a26a",1.7],["acropora",.32,"#a39b73",-.4],["pocillopora",.36,"#a09b65",2.5]]:[["diploria",.48,"#a6a964",.35],["meandrina",.51,"#c3a365",1.46],["meandrina",.36,"#a79a68",-.9],["diploria",.39,"#b69851",2.6]],i=[];function a(_,s,[c,o,n,d]){i.push({name:c,w:o,x:_,z:s,y:e(_,s),color:n,yaw:d,radius:o*.54})}for(let[_,s,c]of t)a(s,c,$[_]);return U&&(a(-2.29,-2.22,["linckia",.254,"#304eac",.73]),a(.57,-2.42,["cypraecassis",.166,"#fff1dc",-1.03])),i}function ST({x:U,z:t,w:e,yaw:$},i,a,_){let s=[];for(let[T,B,P,K,O,x]of i){if(Math.abs(U-T)>K+e||Math.abs(t-P)>x+e)continue;let D=new z0(_);D.position.set(T,B,P),D.scale.set(K,O,x),D.updateMatrixWorld(),s.push(D)}let{width:c,widthSegments:o}=a.parameters,n=a.attributes.position;function d(T,B){let P=(T/c+.5)*o,K=(B/c+.5)*o,O=P%1,x=K%1,D=Math.floor(P)+Math.floor(K)*(o+1);return O+x<=1?n.getY(D)*(1-O-x)+n.getY(D+1)*O+n.getY(D+o+1)*x:n.getY(D+o+2)*(O+x-1)+n.getY(D+1)*(1-x)+n.getY(D+o+1)*(1-O)}let r=new y_;r.ray.direction.set(0,-1,0);let h=12,A=h+1,b=new Float32Array(A*A),l=e*Math.cos($),H=e*Math.sin($);for(let T=0;T<b.length;T++){let B=T%A/h-.5,P=Math.floor(T/A)/h-.5,K=U+l*B+H*P,O=t+l*P-H*B;r.ray.origin.set(K,1,O),b[T]=Math.max(d(K,O),r.intersectObjects(s,!1)[0]?.point.y??-100)}return(T,B)=>{let P=Math.min(h-1e-4,Math.max(0,(T+.5)*h)),K=Math.min(h-1e-4,Math.max(0,(B+.5)*h)),O=Math.floor(P)+Math.floor(K)*A;return mi.lerp(mi.lerp(b[O],b[O+1],P%1),mi.lerp(b[O+A],b[O+A+1],P%1),K%1)}}function GT(U,t,e,$){let i=U[0].attributes.position,a=32,_=new Float32Array(a*a).fill(1),s=o=>Math.min(a-1,Math.max(0,Math.floor((o+.5)*a))),c=new St(new Float32Array(i.count*3),3);for(let o=0;o<i.count;o++){let n=s(i.getX(o))+a*s(i.getZ(o));_[n]=Math.min(_[n],i.getY(o))}for(let o=0;o<i.count;o++){let n=i.getX(o),d=i.getZ(o),r=s(n),h=s(d),A=0,b=0;for(let l=Math.max(0,h-1);l<=Math.min(a-1,h+1);l++)for(let H=Math.max(0,r-1);H<=Math.min(a-1,r+1);H++){let T=_[l*a+H];if(T===1)continue;let B=Math.max(0,1.5-Math.abs((n+.5)*a-H-.5))*Math.max(0,1.5-Math.abs((d+.5)*a-l-.5));A+=T*B,b+=B}c.setXYZ(o,n,(t(n,d)-e-.002)/$+i.getY(o)-A/b,d)}return U.map(o=>{let n=new at;return n.setIndex(o.index),n.setAttribute("uv",o.attributes.uv),n.setAttribute("position",c),n.setAttribute("normal",o.attributes.normal),n})}function XT(U,t){let e=U.clone();return e.color.set(t.color),e.aoMapIntensity=.83,t.name==="cypraecassis"?(e.roughness=.51,e):t.name==="linckia"?(e.color.multiplyScalar(2.55),e.onBeforeCompile=$=>{$.uniforms.mottling={value:n$()},$.vertexShader=`varying vec3 arm;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
arm=position;`),$.fragmentShader=`varying vec3 arm;uniform highp sampler3D mottling;
`+$.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 pigment=texture(mottling,arm*2.85).rgb;
    vec3 pore=texture(mottling,arm*19.8+.027*pigment).rgb;
    diffuseColor.rgb*=vec3(.86+.38*pigment.r,.79+.41*pigment.b,.89+.22*pigment.g);
    diffuseColor.rgb*=.68+.69*pore.b-.38*smoothstep(.69,.90,pore.r);
   `)},e):(e.color.multiplyScalar(1.28),e.onBeforeCompile=$=>{$.uniforms.mottling={value:n$()},$.uniforms.branching={value:t.name==="diploria"||t.name==="meandrina"?0:1},$.uniforms.colonyWidth={value:t.w},$.vertexShader=`varying vec3 colony;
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
  `).replace("#include <normal_fragment_maps>",k$)},e)}function JH(U,t,e,$,i,a,_){let s=[],c=!0;for(let o of t){let{x:n,z:d,w:r,name:h,yaw:A}=o,b=ST(o,e,$,i);xT(h).then(({lod:l,material:H})=>{if(!c)return;let T=h==="linckia",B=h==="cypraecassis",P=b(0,0);if(T)l=GT(l,b,P,r);else{let O=[],x=l[0].attributes.position;for(let I=0;I<x.count;I+=71)O.push(b(x.getX(I),x.getZ(I))-r*x.getY(I));O.sort((I,p)=>p-I);let D=h==="diploria"||h==="meandrina";P=O[Math.floor(O.length*(B?.09:D?.22:.12))]-(B?.005:.012)}_.imprint(o,l[0],b,P);let K=new z0(l[2],XT(H,o));K.name="Smithsonian "+h,K.position.set(n,P,d),K.scale.setScalar(r),K.rotation.y=A,K.castShadow=K.receiveShadow=!0,U.add(K),s.push({mesh:K,lod:l,slot:o,y:P,shell:B,level:2})}).catch(console.error)}return{update(o){for(let n of s){let{mesh:d,lod:r,slot:{w:h,x:A,z:b},y:l,shell:H,level:T}=n;H&&(d.position.y=l+a.elevation(A,b));let B=Math.hypot(o.x-A,o.depth+d.position.y+h*.25,o.z-b);if(d.visible=B<Math.min(17,42*h),!d.visible)continue;let P=Math.max(.85,3.45*h);n.level=B<P*(T===0?1.12:1)?0:B<h*(T===2?11:12.4)?1:2,d.geometry=r[n.level]}},dispose(){c=!1,_.texture.dispose();let o=new Set;for(let{mesh:n,lod:d}of s){U.remove(n),n.material.dispose();for(let r of d)o.add(r)}for(let n of o)n.dispose()}}}function On(U,t,e){switch(U.id){case"kelp":return .53+.34*Math.sin(t*.86+e*.48);case"hole":return ye(2,4.1,ki(t,e))*.9+.42*Math.abs(Math.sin(t*.77+.34*e));case"reef":case"anemone":return ye(.9,3.8,Fi(t,e));default:return .02}}function QH(U,t){let e=new Ze(160,160,320,320).rotateX(-Math.PI/2),$=e.attributes.position,i=[];for(let a=0;a<$.count;a++){let _=$.getX(a),s=$.getZ(a);$.setY(a,-ze(U,_,s)),i.push(Math.min(1,On(U,_,s)),.72+.27*t(),0)}return e.setAttribute("color",new J0(i,3)),e.computeVertexNormals(),e}var R$=16,dU=4,pe=R$,LT=8192,WH=(U,t)=>U*LT+t,mT=.022,fT=.012;function MH(U,t){return(e,$)=>{let i=On(U,e,$);if(i>.58)return 0;let a=ze(U,e,$);if(t(e,$,Ri(U,e,$))<a-.018)return 0;let _=Math.abs(ze(U,e+.12,$)-a)+Math.abs(ze(U,e,$+.12)-a);return(1-ye(.12,.58,i))*(1-ye(.045,.114,_))}}function VH(U){let t=new Map,e=new Set,$=(_,s)=>t.get(WH(_,s))||0;function i(_,s){if(!t.size)return 0;let c=Math.floor(_*pe),o=Math.floor(s*pe),n=_*pe-c,d=s*pe-o;return n+d<=1?(1-n-d)*$(c,o)+n*$(c+1,o)+d*$(c,o+1):(n+d-1)*$(c+1,o+1)+(1-d)*$(c+1,o)+(1-n)*$(c,o+1)}function a(_,s,c,o,n,d){if(n<.045||d<=0||!U(_,s))return;let r=_+.33*c,h=s+.33*o,A=[],b=0,l=0;for(let T=Math.ceil(pe*(h-.76));T<=pe*(h+.76);T++)for(let B=Math.ceil(pe*(r-.76));B<=pe*(r+.76);B++){let P=B/pe-_,K=T/pe-s,O=P*c+K*o,x=P*o-K*c;if(O<-.23||O>1.03||Math.abs(x)>.49)continue;let D=x+.034*Math.sin(_*6.23+s*9.8+O*7.35),I=Math.max(0,1-((O-.15)/.38)**2-(D/(.177+.083*O))**2),p=Math.max(0,1-((O-.67)/.36)**2-(D/.31)**2),G=Math.max(0,1-((O-.31)/.49)**2-((Math.abs(D)-.26-.094*O)/.134)**2),m=p*p+.5*G*G-I*I;if(!m)continue;let f=$(B,T),F=m*n*d*.044*U(B/pe,T/pe),w=Math.min(fT-f,Math.max(-mT-f,F));w&&(w<0?b-=w:l+=w,A.push({i:B,j:T,h:f,delta:w}))}if(!b||!l)return;let H=dU*pe;for(let{i:T,j:B,h:P,delta:K}of A){let O=P+K*Math.min(1,K<0?l/b:b/l);t.set(WH(T,B),O);for(let x=Math.floor((T-1)/H);x<=Math.floor(T/H);x++)for(let D=Math.floor((B-1)/H);D<=Math.floor(B/H);D++)e.add(x+","+D)}}return{elevation:i,disturbBed:a,dirty:e,read:$}}function wH(U,t,e,$){let i=new Map,a=new Map,_=R$*dU,s=1/0,c=1/0,{width:o,widthSegments:n}=t.parameters,d=n/o,r=t.attributes;function h(b,l){let H=b*dU,T=l*dU,B=new Ze(dU,dU,_,_).rotateX(-Math.PI/2),P=B.attributes.position,K=B.attributes.normal,O=new J0(new Float32Array(P.count*3),3);B.setAttribute("color",O);let x=new Float32Array(P.count);for(let m=0;m<P.count;m++){let f=H+m%(_+1)/R$,F=T+Math.floor(m/(_+1))/R$,w=(f+o/2)*d,k=(F+o/2)*d,j=w-Math.floor(w),J=k-Math.floor(k),e0=Math.floor(k)*(n+1)+Math.floor(w),i0=e0+1,A0=e0+n+1,R=(v,C)=>{let W=y=>v.array[y*3+C];return j+J<=1?W(e0)*(1-j-J)+W(i0)*j+W(A0)*J:W(A0+1)*(j+J-1)+W(i0)*(1-J)+W(A0)*(1-j)};P.setXYZ(m,f,x[m]=R(r.position,1),F),O.setXYZ(m,R(r.color,0),R(r.color,1),0),K.setXYZ(m,R(r.normal,0),R(r.normal,1),R(r.normal,2))}let D=t.index,I=dU*d,p=[];for(let m=0;m<I;m++){let f=6*(((T+o/2)*d+m)*n+(H+o/2)*d);p.push([f,D.array.slice(f,f+6*I)]),D.array.fill(D.array[f],f,f+6*I),D.addUpdateRange(f,6*I)}D.needsUpdate=!0;let G=new z0(B,e);return G.name="Disturbed sand",G.receiveShadow=!0,U.add(G),{height:x,pos:P,pigment:O,nrm:K,original:K.array.slice(),discard(){for(let[m,f]of p)D.array.set(f,m),D.addUpdateRange(m,f.length);D.needsUpdate=!0,U.remove(G),B.dispose()}}}function A(b){if(b&&(b.x-s)**2+(b.z-c)**2>1){s=b.x,c=b.z;for(let[l,[H,T]]of a){let B=(H-b.x)**2+(T-b.z)**2;B>18**2&&i.has(l)&&(i.get(l).discard(),i.delete(l)),B<14**2&&!i.has(l)&&$.dirty.add(l)}}for(let l of $.dirty){let[H,T]=l.split(",").map(Number);i.has(l)||(i.set(l,h(H,T)),a.set(l,[(H+.5)*dU,(T+.5)*dU]));let{pos:B,height:P,pigment:K,nrm:O,original:x}=i.get(l);for(let D=0;D<P.length;D++){let I=H*_+D%(_+1),p=T*_+Math.floor(D/(_+1)),G=$.read(I,p);B.setY(D,P[D]+G),K.setZ(D,G);let m=($.read(I-1,p)-$.read(I+1,p))*R$*.5,f=($.read(I,p-1)-$.read(I,p+1))*R$*.5,F=x[3*D]+m,w=x[3*D+1],k=x[3*D+2]+f,j=Math.sqrt(F*F+w*w+k*k);O.setXYZ(D,F/j,w/j,k/j)}B.needsUpdate=K.needsUpdate=O.needsUpdate=!0}$.dirty.clear()}return A}var Kn="./coral_ground_02-MN3CPHS6.jpg";var qH="./sand_02-FXKWHY5C.jpg";var rs="./rock_3-DAX2ZBXR.jpg";var Ie=[{x:-.62,z:-2.55,r:.47},{x:2.84,z:-7.36,r:.39},{x:-4.8,z:-11.08,r:.43},{x:6.4,z:4.05,r:.32},{x:-8.7,z:6.42,r:.45}];var{sin:Ht,cos:It,PI:NH,sqrt:xn,max:jH,pow:RT}=Math,Hs=2*NH,_e=(...U)=>new g(...U);function Sn(){let U=[],t=[],e=[],$=[];function i(c,o,n){let d=U.length/3;for(let r=0;r<c;r++){let[h,A,b=0]=n(Hs*r/c);if(U.push(h.x,h.y,h.z),$.push(b),t.push(A[0],A[1],A[2]),o){let l=d+r,H=d+(r+1)%c;e.push(l-c,H-c,H,l-c,H,l)}}}function a(c,o,n,d,r,h,A,b=0,l=0){i(r,A,H=>{let T=d*(1+b*(Ht(6*H+c.y*17)+It(3*H+c.x*12)));return[c.clone().addScaledVector(o,T*It(H)).addScaledVector(n,T*Ht(H)),h,l]})}function _(c,o,n,d,r){let h=o.clone().sub(c).normalize(),A=h.clone().cross(_e(.4,.26,1)).normalize(),b=h.cross(A);r.forEach(([l,H,T,B],P)=>a(c.clone().lerp(o,l),A,b,n*H,d,T,P,B))}function s(c=4){let o=new at;return o.setAttribute("position",new J0(U,3)),o.setAttribute("color",new J0(t,3)),o.setAttribute("flex",new J0($,1)),o.setAttribute("tissue",new x_(new Uint8Array($.length).fill(c),1)),o.setIndex(e),o.computeVertexNormals(),o}return{finish:s,tube:_,ring:a,loop:i}}var zt=U=>[U,U,U];function Gn(U,t=!0){let{finish:e,tube:$,loop:i}=Sn(),a=Tt(U+453);if(U===0){$(_e(0,-.32,0),_e(0,.073,0),.24,t?19:8,[[0,.49,zt(.09)],[.55,.84,zt(.23),.14],[.76,1,zt(.4),.12],[.92,.72,zt(.54),.16],[1,.04,zt(.31)]]);for(let s=0;s<7;s++){let c=s*2.4,o=xn(s/7)*.39,n=It(c)*o,d=Ht(c)*o,r=.29+.58*a(),h=.058+.05*a(),A=a()*Hs,b=.045*a()+.025,l=t?[[0,.84,.13],[.19,.98,.28],[.41,1.03,.44],[.55,.96,.58],[.69,1.06,.75],[.81,1.07,.87],[.91,.94,.98],[.975,.93,1.06],[1,.91,1.36],[.997,.77,1.22],[.972,.7,.52],[.89,.69,.22],[.56,.42,.018],[.55,0,0]]:[[0,1,.15],[.56,.99,.6],[.91,1,1],[1,.93,1.32],[.975,.62,.58],[.64,0,.02]];for(let[H,T,B]of l){let P=Ht(NH*H)*b,K=.32+.68*H,O=n*K+P*It(A),x=d*K+P*Ht(A);i(t?17:6,H>0,D=>{let I=.115*Ht(3*D+A+2*H)+.067*It(5*D-3*H)+.045*Ht(8*D+A+4*H),p=h*T*(1+I),G=h*T*(.24*Ht(2*D+c)+.16*It(D*4+A)+.078*Ht(D*6+1));return[_e(O+It(D)*p,(r+.19)*H-.19+G,x-Ht(D)*p*.88),zt(B*(.94+I))]})}}}else if(U===1||U===2){let o=function(n,d,r,h,A,b){let l=b===c?h*(1+c*.48):h,H=n.clone().add(_e(l*Ht(d)*It(r),l*It(d),l*Ht(d)*Ht(r))),T=.31+jH(0,H.y)*.88;if(b>=c&&$(n,H,A,s||!t?3:6,[[-.155,1,zt(T*.78),.047],...t?[[.75,b?.84:.76,zt(T),.091]]:[],[1,b?.77:.52,b?zt(T):[1.8,1.9,2.04],.06],...t&&!s?[[1.091,.03,b?zt(T):[2.12,2.16,2.3]]]:[]]),!!b)for(let B of[-1,1]){let P=s?r+a()*.29-.145:r+B*(.7+a()*.83);o(H,d*.72+B*(.22+a()*.59),P,h*(.6+a()*.27),A*.74,b-1)}},s=U===1,c=t?0:s?2:1;for(let n=0;n<(s?3:11);n++){let d=n*2.4;o(_e(.09*Ht(d),-.095,.09*It(d)),s?(n-1)*.87:a()*1.16,s?0:d,.24+a()*.14,s?.027:.051,s?6:3)}}else{let s=t?[[0,-.25,.19],[.34,-.066,.32],[.71,-.013,.54],[.9,-.01,.77],[.981,-.006,1.05],[1,.001,1.35],[.986,.009,1.49],[.93,.009,.97],[.77,.015,.87],[.57,.021,.72],[.29,.033,.59],[0,.041,.31]]:[[0,-.24,.17],[.74,-.02,.5],[1,-.004,1.18],[.97,.013,1.3],[.61,.02,.77],[0,.04,.33]];for(let c=0;c<7;c++){let o=2.4*c+a()*.52,n=.27+.106*a(),d=.21+.143*a(),r=c*.042-.07,h=.036+a()*.072,A=a()*Hs,b=a()*.29+.7,l=It(o),H=Ht(o);for(let T=0;T<s.length;T++){let[B,P,K]=s[T];i(t?52:10,T>0,O=>{let x=.117*Ht(3*O+A)+.056*It(5*O-1.3)+.057*Ht(8*O+A)+.018*It(13*O-2*c),D=B*(1+B*x*b),I=n*(1+D*It(O)),p=d*D*Ht(O)*(.82+.18*It(O)),G=B*B*(.034*It(3*O+A)+.014*Ht(6*O+A)+.012*Ht(11*O)+.016*x),m=r+P+h*D*D+.167*I+G,f=_e(I*l+p*H,m,I*H-p*l);T===0&&(f.x*=.18,f.z*=.18,f.y=-.21);let F=K*(.93+.13*It(O+A)*B+.093*Ht(6*O)*B);return[f,[F,F*(.83+.18*B),F*(.76+.39*B)]]})}}}let _=e(U);if(U===1){let{position:s,flex:c}=_.attributes;for(let o=0;o<s.count;o++)c.setX(o,jH(0,s.getY(o))**2)}return _}function YH(){let U=new cU({vertexColors:!0,side:Bt}),t={value:0},e={value:new u0},$={value:new y0};return U.userData.step=(i,a,_,s)=>{t.value=i,e.value.set(a.x,a.z);let c=1.23*It(_.bodyPitch),o=$.value.w+(_.kick-$.value.w)*-Math.expm1(-s*4);$.value.set(_.x-c*Ht(_.bodyYaw),-_.depth-.14-1.23*Ht(_.bodyPitch),_.z+c*It(_.bodyYaw),o)},U.onBeforeCompile=i=>{Object.assign(i.uniforms,{time:t,flow:e,fin:$,reefTissue:{value:n$()}}),i.vertexShader=`varying vec3 colonyPos; varying float species; attribute float tissue; attribute float flex; uniform vec2 flow; uniform float time; uniform vec4 fin;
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
  `).replace("#include <normal_fragment_maps>",k$)},U}function ZH(U){let t=Tt(729),{tube:e,ring:$,finish:i}=Sn();e(_e(0,-.31,0),_e(0,.38,0),1,46,[[0,.43,[.12,.026,.032]],[.41,.61,[.21,.052,.063],.074],[.71,.72,[.29,.069,.108],.13],[.89,.82,[.36,.16,.11],.097],[.9,.67,[.21,.14,.06]],[.87,.06,[.1,.067,.025]],[.81,.01,[.04,.015,.001]]]);let a=U?1150:345,_=U?8:4;for(let s=0;s<a;s++){let c=s*2.39996+t()*.17,o=.07+.82*xn(s/a),n=It(c)*o,d=Ht(c)*o,r=.234+.202*t(),h=Hs*t(),A=(.014+t()*.013)*(U?1:1.45),b=.64+.52*t(),l=.255+.058*o+.045*Ht(n*6+d*4);for(let[H,T,B]of[[0,1.16,.09],[.32,1,.32],[.65,.91,.64],[.86,.82,.83],[.958,.75,1.04],[1,.06,1.12]]){let P=H*H,K=_e(n*(1+P*.22)+.058*H*Ht(h+H*5),l+H*r-.208*P*o*o,d*(1+P*.22)+.053*H*It(h+H*5)),O=RT(H,11),x=_e(n*.43*H+.054*Ht(h+H*5),r-.39*H*o*o,d*.43*H+.049*It(h+H*5)).normalize(),{x:D,y:I,z:p}=x,G=1/(1+I),m=_e(1-G*D*D,-D,-G*D*p),f=_e(G*D*p,p,G*p*p-1);$(K,m,f,A*T,_,[b*B*(.51+.46*O),b*B*(.47+.25*O),b*B*(.116+.29*O)],H>0,0,P)}}return i()}function vH(U,t){let e=ZH(!0),$=ZH(!1),i=new cU({vertexColors:!0,side:Bt}),a={value:0},_={value:new u0};i.onBeforeCompile=s=>{Object.assign(s.uniforms,{time:a,flow:_,reefTissue:{value:n$()}}),s.vertexShader=`varying vec3 mantle;uniform float time; uniform vec2 flow; attribute float flex;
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
  `).replace("#include <normal_fragment_maps>",k$)};for(let{x:s,z:c,r:o}of Ie){let n=new X$;n.position.set(s,-t(s,c),c),n.scale.setScalar(o),n.addLevel(new z0(e,i),0),n.addLevel(new z0($,i),5,.12),n.addLevel(new Jt,18,.1),U.add(n)}return{update(s,c){a.value=s,_.value.set(c.x,c.z)}}}function yH(){let{tube:U,finish:t}=Sn(),e=Tt(653);for(let $=0;$<13;$++){let i=$*2.4,a=xn($/13)*.82,_=It(i)*a,s=Ht(i)*a,c=.17+e()*.47,o=.15+e()*.18;U(_e(_*.83,-.36,s*.83),_e(_,c,s),o,7,[[0,1,zt(.26)],[.72,.84,zt(.8),.096],[1,.62,zt(1.45),.115],[.99,.39,zt(1.02)],[.79,.32,zt(.06)],[.81,.01,zt(.03)]])}return t()}var{sin:r$,cos:u$,max:ma,min:g$,sqrt:hs,PI:gT,hypot:EU}=Math,ls=2*gT,Xn=new Map;function As(U){if(!Xn.has(U)){let t=new Gi().load(U);t.anisotropy=4,t.colorSpace=Lt,t.wrapS=t.wrapT=$e,Xn.set(U,t)}return Xn.get(U)}function zH(U,t){return 1+.091*r$(6*U+t*4)*u$(5*t)+.084*r$(12*t-3*U)*u$(U*8)+.036*r$(25*U-13*t)}function Ln(U){let t=U===13?23:U===6?7:4,e=new W_(1,t*2,t),$=e.attributes.position;for(let i=0;i<$.count;i++){let a=$.getX(i),_=$.getZ(i),s=$.getY(i);$.setY(i,s*zH(a,_)*(U===4&&s<0?1.58:1))}return e.computeVertexNormals(),e}function uT(U,t){let e=new cU;return e.onBeforeCompile=$=>{$.uniforms.stoneMap={value:U},$.uniforms.lithic={value:As(rs)},$.uniforms.grit={value:n$()},$.uniforms.contactMask={value:t.texture};let i=`uniform highp sampler3D grit; varying vec3 reefPos,reefN; varying float level;
`;$.vertexShader=i+$.vertexShader.replace("#include <begin_vertex>",`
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
   level=position.y;`),$.fragmentShader=i+t.shader+`
   uniform sampler2D stoneMap,lithic;
   vec3 rockSample(sampler2D stone,vec3 p,vec3 w){
    return texture2D(stone,p.yz).rgb*w.x+texture2D(stone,p.xz).rgb*w.y+texture2D(stone,p.xy).rgb*w.z;
   }
  `+$.fragmentShader.replace("#include <color_fragment>",`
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
  `).replace("#include <normal_fragment_maps>",k$)},e}function t4(U,t){let e=Tt(349),$=t.id==="hole",i=t.id==="anemone",a=t.id==="reef"||i,_=t.id==="kelp",s=$||a,c=(R,v)=>ze(t,R,v),o=QH(t,e),n=o.attributes.position,d=uH(s),r=new cU({vertexColors:!0});r.onBeforeCompile=R=>{Object.assign(R.uniforms,{sand:{value:As(qH)},rock:{value:As(_?rs:Kn)}}),R.vertexShader=`varying vec3 local;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;`),R.uniforms.contactMask={value:d.texture},R.fragmentShader=d.shader+`uniform sampler2D sand,rock; varying vec3 local;
`+R.fragmentShader.replace("#include <color_fragment>",`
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
   `)};let h=new z0(o,r);h.receiveShadow=!0,U.add(h);let A=["#a07047","#908643","#765e40","#767546","#9d8159","#aa7352","#625952"],b=uT(As(_?rs:Kn),d),l=YH(),H=Array.from({length:9},()=>[]),T=[],B=new Map,P=[];function K(R,v,C,W,y,z){let n0={x:R,z:v,y:C,w:W,h:y,d:z};s&&R*R+v*v<441&&P.push(n0);for(let _0=Math.floor(R-W);_0<=R+W;_0++)for(let H0=Math.floor(v-z);H0<=v+z;H0++){let d0=_0*1e3+H0;B.has(d0)||B.set(d0,[]),B.get(d0).push(n0)}}function O(R,v,C){let W=B.get(Math.floor(R)*1e3+Math.floor(v));if(W)for(let y of W){let z=1-((R-y.x)/y.w)**2-((v-y.z)/y.d)**2;z>0&&(C=g$(C,y.y-y.h*hs(z)*zH((R-y.x)/y.w,(v-y.z)/y.d)))}return C}let x=[["#994051","#ed8b39","#ca5030","#c69834"],["#cf663b","#d49957","#a36e97","#b84835"],["#c6a060","#cf8d53","#c19b77","#929649"],["#977a44","#b69156","#b66548","#bf8c79"]],D=R=>R[Math.floor(e()*R.length)];function I(R,v,C,W,y){for(let z=0;z<y;z++){let n0=e()*ls,_0=e()*.54*W,H0=Math.floor(e()*4),d0=(.16+.64*e())*g$(W*1.55,1.24),b0=R+_0*u$(n0),Q0=C+_0*r$(n0),u=O(b0,Q0,c(b0,Q0));u>v+.62||u<v-.42||i&&Ie.some(Ut=>EU(Ut.x-b0,Ut.z-Q0)<Ut.r+.36*d0)||H[2+H0].push([b0,-u-.025*d0,Q0,d0,d0*(.75+e()*.5),d0,D(x[H0]),n0])}}for(let R=0;R<(s?730:390);R++){let v=e()*ls,C=2.9+42*e(),W=C*u$(v),y=C*r$(v);if($&&ki(W,y)>3.3||a&&Fi(W,y)<1.55)continue;let z=(.31+e()**2*1.75)*(s?1:.68),n0=z*(1+e()),_0=n0*(.62+e()*.49);if(i&&Ie.some(d0=>EU(d0.x-W,d0.z-y)<ma(n0,_0)+d0.r)||a&&Fi(W,y)<n0+.62)continue;t.id==="wreck"&&(z*=.27);let H0=c(W,y)+z*.31;H[C<15?0:1].push([W,-H0,y,n0,z,_0,D(A),0]),K(W,y,H0,n0,z,_0),s&&C<22&&e()<.78&&I(W,H0-z,y,n0,C<10?5:1)}if($)for(let R=0;R<650;R++){let v=(e()-.5)*86,C=154-hs(150**2-v*v)+.94,W=13+29*e(),y=.36+e()*1.32;H[1].push([C,-W,v,y,y*.88,y*1.36,D(A),e()])}if(s)for(let R=0;R<6;R++){let v=R%2?2.34+R*.59:-2.52-R*.45,C=-2.9-R*1.69,W=c(v,C);if($&&ki(v,C)>3.6)continue;let y=($?2.85:1.24)+e()*.72;if(H[0].push([v,-W,C,1.93,y,1.44,D(A),0]),K(v,C,W,1.93,y,1.44),I(v,W-y,C,1.3,6),R<=3){let z=v+Math.sign(-v)*.75,n0=C+.37;T.push([R,z,n0])}}if(i)for(let{x:R,z:v,r:C}of Ie){let W=C*2.32,y=C*2.08,z=C*2.08,n0=c(R,v)+.04;H[0].push([R,-n0,v,W,y,z,"#987754",0]),K(R,v,n0,W,y,z);for(let _0=0;_0<14;_0++){let H0=_0*2.4,d0=R+.71*W*u$(H0),b0=v+.71*z*r$(H0);I(d0,O(d0,b0,c(d0,b0)),b0,.29,2)}}let p=Tt(5763),G=["#716455","#9c7358","#877d49","#737f4b","#b4746a","#71585c"];for(let{x:R,z:v,w:C,h:W,d:y}of P){let z=Math.min(84,Math.ceil(C*y*10));for(let n0=0;n0<z;n0++){let _0=p()*ls,H0=.98*hs(p()),d0=R+H0*C*u$(_0),b0=v+H0*y*r$(_0),Q0=O(d0,b0,c(d0,b0));if(Q0>c(d0,b0)-.08||i&&Ie.some($0=>EU($0.x-d0,$0.z-b0)<$0.r))continue;let u=(.074+p()**2*.34)*g$(1,C),Ut=G[Math.floor(p()*G.length)],g0=g$(.16,u*.67),k0=($0,c0)=>O($0,c0,c($0,c0)),S0=k0(d0+g0,b0)-k0(d0-g0,b0),Y0=k0(d0,b0+g0)-k0(d0,b0-g0),P0=EU(S0,Y0),L=i&&Ie.some($0=>EU(d0-$0.x,b0-$0.z)<$0.r+.2),S=L?.012:g$(.12,.42*u)*g$(1,P0/g0),q=d0-S*S0/ma(1e-4,P0),t0=b0-S*Y0/ma(1e-4,P0),U0=u*(.51+p()*.43),Q=g$(-Q0,-k0(q,t0))-(L?.27:.57)*U0-($?.158:.021),o0=Q+U0;if(H[7].push([q,Q,t0,u,U0,u*(.58+p()*.43),Ut,_0]),n0%5===0){let $0=p()<.4?3:p()<.65?2:4,c0=.21+u*1.25;H[$0].push([q,o0-.16*U0,t0,c0,c0*(.68+p()*.63),c0,D(x[$0-2]),_0])}else if(p()<.23){let $0=.04+.048*p();H[8].push([q,o0-.041*U0,t0,$0,$0,$0,"#c3b399",_0])}}}let m=Tt(44218);for(let{x:R,z:v,w:C,h:W,d:y}of P){if(W<.54||$)continue;let z=Math.min(19,Math.ceil(5*C));for(let n0=0;n0<z;n0++){let _0=m()*ls,H0=u$(_0),d0=r$(_0),b0=.19+.44*m(),Q0=hs(1-b0*b0),u=.097+.188*m(),Ut=.049+.104*m(),g0=R+H0*Q0*C,k0=v+d0*Q0*y,S0=O(g0,k0,c(g0,k0));if(S0>c(g0,k0)-.06||i&&Ie.some(S=>EU(g0-S.x,k0-S.z)<S.r+u)||O(g0+.12*H0,k0+.12*d0,c(g0,k0))<S0+.091)continue;let Y0=G[Math.floor(m()*G.length)],P0=g0-H0*u*.74,L=k0-d0*u*.74;H[7].push([P0,-S0-Ut*.74-.044,L,u,Ut,u*(.9+m()*.77),Y0,-_0])}}if(i)for(let R of H[2]){let[v,,C,W]=R;for(let y of Ie){let z=EU(v-y.x,C-y.z),n0=y.r+.29*W;z<n0&&z>y.r&&(R[0]=y.x+(v-y.x)*n0/z,R[2]=y.z+(C-y.z)*n0/z,R[1]=ma(R[1]-.075*W,-O(R[0],R[2],c(R[0],R[2]))))}}let f=s?EH(i,T,(R,v)=>-O(R,v,c(R,v))):[],F=f.map(({x:R,y:v,z:C,w:W,radius:y})=>({x:R,y:v-W*.62,z:C,rad:y,top:v+W}));for(let R of[7,8])H[R]=H[R].filter(([v,C,W,y,z,n0])=>!f.some(_0=>EU(v-_0.x,W-_0.z)<_0.radius+.84*ma(y,n0)));for(let R of[5,2,4,3]){let v=[0,0,.209,.16,.274,.58][R];H[R]=H[R].sort((C,W)=>W[3]-C[3]).filter(([C,W,y,z,n0])=>{let _0=v*z,H0=W+n0*(R===5?.48:.77);if(-O(C,y,c(C,y))>=H0-.02)return!1;if(R===5&&n0<.16){for(let[d0,b0]of[[_0,0],[-_0,0],[0,_0],[0,-_0]])if(-O(C+d0,y+b0,c(C+d0,y+b0))>H0)return!1}if(i&&Ie.some(d0=>EU(C-d0.x,y-d0.z)<d0.r+_0*.76))return!1;for(let d0 of F)if(!(H0<d0.y||d0.top<W)&&(C-d0.x)**2+(y-d0.z)**2<(_0+d0.rad)**2)return!1;return F.push({x:C,y:W,z:y,rad:_0,top:H0}),!0})}for(let R=0;R<n.count;R++){let v=n.getX(R),C=n.getZ(R);O(v,C,100)<-n.getY(R)+.24&&o.attributes.color.setY(R,.36)}function w(R,v,C,W=null){let y=R===H[7]||R===H[8],z=new Map,n0=W?4:9;for(let H0 of R){let d0=Math.floor(H0[0]/n0)*1e3+Math.floor(H0[2]/n0);z.has(d0)||z.set(d0,[]),z.get(d0).push(H0)}let _0=new ot;for(let H0 of z.values()){let d0=new sU(v,C,H0.length);H0.forEach(([b0,Q0,u,Ut,g0,k0,S0,Y0],P0)=>{_0.position.set(b0,Q0,u),_0.scale.set(Ut,g0,k0),_0.rotation.y=Y0,_0.updateMatrix(),d0.setMatrixAt(P0,_0.matrix),d0.setColorAt(P0,new X0(S0).multiplyScalar(C===b?1.32:1.21))}),d0.receiveShadow=!0,d0.castShadow=!y,d0.computeBoundingSphere(),k.push({mesh:d0,near:v,coarse:W,limit:y?9:C===l?19:t.vis*1.68}),U.add(d0)}}let k=[],j=Ln(13);H[7].length&&w(H[7],Ln(4),b),H[8].length&&w(H[8],yH(),l);for(let R=0;R<6;R++)H[R].length&&w(H[R],R===0?j:R===1?Ln(6):Gn(R-2),R<2?b:l,R<2?null:Gn(R-2,!1));let J=MH(t,O),e0=VH(J),i0=JH(U,f,H[0],o,j,e0,d),A0=wH(U,o,r,e0);return{disturbBed:e0.disturbBed,looseSand:J,support:(R,v,C)=>O(R,v,C-e0.elevation(R,v)),update(R,v,C,W){A0(R),i0.update(R),l.userData.step(v,C,R,W);for(let{mesh:y,near:z,coarse:n0,limit:_0}of k){let{center:H0,radius:d0}=y.boundingSphere,b0=(R.x-H0.x)**2+(R.z-H0.z)**2+(R.depth+H0.y)**2;y.visible=b0<(_0+d0)**2,n0&&(y.geometry=b0<(y.geometry===z?7.6:7.1)**2?z:n0)}},dispose(){i0.dispose();let R=new Set;for(let{mesh:v,near:C,coarse:W}of k)R.add(C),W&&R.add(W),U.remove(v),v.dispose();for(let v of R)v.dispose();for(let v of new Set(k.map(C=>C.mesh.material)))v.dispose()}}}var{sin:te,cos:rU,PI:Ps,max:bs,min:Ei,pow:mn}=Math,J$=2*Ps,Ts=(U,t,e)=>new g(U,t,e),E$=(U,t,e)=>Ts(rU(U)*t,e,te(U)*t);function Ds(U,t,e=!1){let $=Tt(U),i=Tt(U+831),a=[],_=[],s=[],c=[];function o(h,A,b,l=0,H=0,T=-1){return a.push(h.x,h.y,h.z),c.push(A.r,A.g,A.b),_.push(b,l,H,T),c.length/3-1}function n(h,A,b,l,H=4){let T=Ts(1,.01,.13);for(let B=0;B<h.length;B++){let P=h[B],K=h[Ei(B+1,h.length-1)].clone().sub(h[bs(0,B-1)]).normalize(),O=K.clone().cross(T).normalize();T=O.clone().cross(K).normalize();let x=a.length/3;for(let D=0;D<H;D++){let I=J$*D/H,p=Array.isArray(A)?A[B]:A,G=P.clone().addScaledVector(T,rU(I)*p).addScaledVector(O,te(I)*p),m=o(G,b,l??(P.y+6)/12),f=x+(D+1)%H;B&&s.push(m-H,f-H,m,m,f-H,f)}}}function d(h,A,b,l,H,T,B,P=!1){let K=$()*J$,O=$()-.5,x=3*($()-.5),D=($()-.5)*1.9,I=E$(A,1,0),p=E$(A+Ps/2,1,0),G=(h.y+6)/12,m=t?8:3,f=t?3:2,F=e?.027:.094;function w(j){let J=b*j,e0=1-rU(4.9*j+K)*.18,i0=h.clone().addScaledVector(I,F+J*(e?.48:.77)).addScaledVector(p,O*J*e0+.031*te(j*8+K)*j);return i0.y+=F*H+J*(H-T*j)+.055*te(j*6+K)*j,P&&(i0.y=Ei(i0.y,5.91-.05*te(j*4+K))),i0}let k=w(0);if(t&&!e){let j=h.clone().lerp(k,.59),J=B.clone().multiplyScalar(1.27);n([h,h.clone().lerp(k,.25),j,k],[.006,.015,.022,.009],J,G,5)}for(let j=0;j<=m;j++){let J=j/m,e0=D+x*J+.52*te(7.5*J+K),i0=j===0&&!t?h:w(J),A0=l*(.065+mn(bs(0,te(Ps*mn(J,.82))),.72))*(.95+.13*rU(K+22*J));for(let R=0;R<f;R++){let v=2*R/(f-1)-1,C=i0.clone().addScaledVector(p,v*A0*rU(e0));C.y+=v*A0*te(e0)+A0*(.24*v*v*te(K+25*J)-.12*(1-v*v));let W=o(C,B,G,J,v,K);j&&R&&s.push(W-f-1,W-f,W,W,W-1,W-f-1)}}}if(e){let h=new X0(U%2?9601071:10699826);for(let A=0;A<11;A++){let b=$()*J$;d(E$(b,.08*$(),-6.04),b,.35+.6*$(),.045+.055*$(),1+$()*.3,.2+$()*.49,h.clone().multiplyScalar(.65+$()*.56))}}else{let h=new X0(9466661);if(t)for(let b=0;b<38;b++){let l=b*2.4,H=.19+i()*.35;n([Ts(0,-5.6,0),E$(l,H*.28,-5.79),E$(l+.32,H*.64,-5.86),E$(l,H,-6.18)],[.035,.029,.019,.005],h.clone().multiplyScalar(.29+.34*i()),0)}let A=4+U%3;for(let b=0;b<A;b++){let l=b*2.4+$()*.37,H=.38+1.04*$(),T=$()*J$,B=b===A-1?5+5*$():13+2.5*$(),P=new X0().setHSL(.11+.079*$(),.67+.19*$(),.119+.097*$()),K=[];for(let O=0;O<=B;O+=.265+.165*$()){let x=Ei(1,O/12),D=H*mn(x,.84),I=E$(l+.38*te(O*.7+T),D,-6.05+Ei(O,11.83));I.x+=.23*te(O*.89+T)*Ei(O,1)+.77*bs(0,O-11.58),I.z+=.18*rU(O*.92+T)*Ei(O,1)+.47*bs(0,O-11.58),K.push(I)}n(K,t?.013:.019,h,void 0,t?5:3);for(let O=1;O<K.length;O++){let x=K[O],D=x.y>4.89,I=l+1.02*te(O*.76+T)+O%2*Ps+$()*.72,p=.59+$()*.86,G=P.clone().multiplyScalar((.71+$()*.67)*(.61+.045*(x.y+6)));d(x,I,p,.064+$()*.067,D?.15:.25+.78*$(),D?.33:.24+.65*$(),G,D)}}}let r=new at;return r.setIndex(s),r.setAttribute("position",new J0(a,3)),r.setAttribute("pigment",new J0(c,3)),r.setAttribute("blade",new J0(_,4)),r.computeVertexNormals(),r.computeBoundingSphere(),r.boundingSphere.radius+=1.8,r}function ET(){return new wt({side:Bt,uniforms:{clock:{value:0},flow:{value:new u0},foot:{value:Ts(0,0,0)},jet:{value:new u0},swell:{value:mt.map(()=>new y0)}},vertexShader:`
      uniform float clock;
      uniform vec2 flow,jet;
      uniform vec3 foot;
      uniform vec4 swell[${mt.length}];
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
          for(int i=0;i<${mt.length};i++){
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
    `})}function e4(U,t){let e=Tt(98374),$=new Jt,i=ET(),a=[325,147,896,477].map(c=>[Ds(c,!0),Ds(c,!1)]),_=[Ds(93,!1,!0),Ds(42,!1,!0)],s=[[-2.67,-3.69],[3.47,-4.65],[-3.86,-7.46],[4.5,-8.12],[-.58,-10.15],[1.94,-13.7],[-5.8,-1.5],[5.4,-.99]];for(let c=0;c<670;c++){let o=J$*e(),n=Math.sqrt(e())*45,d=n*rU(o),r=n*te(o);n<5||Math.abs(d)<2.9&&r<0&&r>-9||.76*te(.24*d+.09*r)+rU(.39*r-.1*d)<-.84&&e()<.87||s.some(([h,A])=>(h-d)**2+(A-r)**2<10.45)||s.push([d,r])}s.push([-2.3,-6.65],[2.82,-8.3]);for(let[c,o]of s){let[n,d]=a[Math.floor(e()*a.length)],r=new X$,h=t(c,o);r.position.set(c,-h*.5,o),r.rotation.y=J$*e(),r.scale.set(1,h/12,1),r.addLevel(new z0(n,i),0),r.addLevel(new z0(d,i),8.6,.09),r.addLevel(new Jt,20,.05),$.add(r);for(let A=0;A<3;A++){let b=c+e()*3-1.5,l=o+e()*3-1.5,H=new X$,T=.5+e()*.8;H.position.set(b,-t(b,l)-.02,l),H.rotation.y=J$*e();let B=new z0(_[A%2],i);B.position.y=6,H.scale.setScalar(T),H.addLevel(B,0),H.addLevel(new Jt,9.5,.05),$.add(H)}}return U.add($),{update(c,o,n,d,r){let h=i.uniforms;h.clock.value=c;let A=c$(d,0,0,3.5,c);if(h.flow.value.lerp(new u0(A.x,A.z).clampLength(0,.49),1-Math.exp(-r*1.1)),!n)return;let b=te(n.bodyYaw),l=-rU(n.bodyYaw),H=1.23*rU(n.bodyPitch);h.foot.value.set(n.x-b*H,-n.depth-.14-1.23*te(n.bodyPitch),n.z-l*H);let T=-Math.expm1(-r*5);h.jet.value.x+=(-b*n.kick-h.jet.value.x)*T,h.jet.value.y+=(-l*n.kick-h.jet.value.y)*T,mt.forEach((B,P)=>h.swell.value[P].set(B.kx,B.kz,B.phase-B.omega*c,B.a*RU(d)))},dispose(){U.remove($),i.dispose();for(let c of[...a.flat(),..._])c.dispose()}}}function U4(U){let t=new Jt,e=Tt(9401);t.name="Forecastle";let $=new cU({side:Bt});$.onBeforeCompile=O=>{O.vertexShader=`varying vec3 iron;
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
  `)};let i=[],a=[];for(let O=0;O<=240;O++){let x=-O*.2,D=oU(x),I=-ft(x),p=i.length/3;if(i.push(-D,-32.3,x,-D,I,x,D,I,x,D,-32.3,x),O)for(let G=p;G<p+3;G++)a.push(G-4,G,G+1,G-4,G+1,G-3)}let _=new at;_.setAttribute("position",new J0(i,3)),_.setIndex(a),_.computeVertexNormals();let s=$.clone();s.color.set("#706255"),s.onBeforeCompile=$.onBeforeCompile,t.add(new z0(_,s));let c=new Map,o=(...O)=>new g(...O),n=o(0,1,0),d=new ot,r=new S$,h=new J_(1,1,1,12),A=new M_(1,.22,6,14),b=new Q_,l=6577229,H=9863262,T=4143404;function B(O,x,D,I,p){d.position.set(...x),d.scale.set(...D),p?.isQuaternion?d.quaternion.copy(p):d.rotation.set(...p||[0,0,0]),d.updateMatrix(),c.has(O)||c.set(O,[]),c.get(O).push([d.matrix.clone(),new X0(I).multiplyScalar(.72+e()*.55)])}function P(O,x,D,I=l){let p=o(...x).sub(o(...O)),G=p.length();G<1e-4||B(h,o(...O).lerp(o(...x),.5).toArray(),[D,G,D],I,new De().setFromUnitVectors(n,p.normalize()))}function K(O,x,D,I,p=l,G=0){B(A,[O,x,D],[I,I,I],p,[0,G,0])}for(let O of[-1,1]){for(let D=0;D<48;D++){let I=-D,p=I-1,G=O*oU(I),m=O*oU(p);P([G,-ft(I),I],[m,-ft(p),p],.11,H);for(let f=1;f<=5;f++)P([G,-19.6-f*2,I],[m,-19.6-f*2,p],.032);if(D%4===1&&P([G,-ft(I),I],[G,-31,I],.027),D<10||D>12&&D<30&&D%7!==0){P([G,-ft(I),I],[G,-ft(I)+.78,I],.034);for(let f of[.39,.78])P([G,-ft(I)+f,I],[m,-ft(p)+f,p],.031,H)}for(let f=0;f<28;f++){let F=I-e(),w=O*oU(F),k=-ft(F)-(f<12?e()*.2:e()**2*9),j=.035+e()**3*.15;if(B(b,[w,k,F],[j,j*.73,j*1.5],[9865577,11295797,9797960,9594713][f%4]),f<7){let J=j*.29;B(h,[w,k+j*.64,F],[J,J*1.4,J],14865073),B(h,[w,k+j*.64+J*.71,F],[J*.6,.003,J*.6],T)}}}let x=O*oU(-3.8);K(x,-19.24,-3.8,.5,T,O*1.12),P([x,-19.24,-3.8],[x+O*.54,-22.6,-3.5],.122);for(let D of[-1,1])P([x+O*.54,-22.6,-3.5],[x+O*.75,-22.1,-3.5+D*.9],.15),B(r,[x+O*.75,-21.97,-3.5+D*.93],[.31,.76,.49],T,[D*.42,0,0]);for(let D=0;D<42;D++){let I=-2.05-D*.122,p=O*(.92+.16*Math.sin(D*.073));B(A,[p,-ft(I)+.12+Math.pow(D/41,6)*.83,I],[.066,.108,.076],T,[Math.PI/2,D%2*Math.PI/2,0])}for(let D of[5.4,9.3,14.4,22,32]){let I=O*(oU(-D)-.87),p=-ft(-D);B(r,[I,p,-D],[.81,.27,1.64],l);for(let G of[-D-.38,-D+.38])P([I,p,G],[I,p+.75,G],.236,T),P([I,p+.68,G],[I,p+.82,G],.305,H)}for(let D of[-7.1,-24.4]){let I=-ft(D);B(r,[O*1.23,I+.37,D],[.32,.82,1.39],T),P([O*.08,I+.92,D],[O*2.02,I+.92,D],.34);for(let p of[.4,.85,1.41,1.83])P([O*p,I+.92,D],[O*(p+.09),I+.92,D],.52,H)}for(let D of[-13,-31])P([0,-12,-23],[O*6.4,-ft(D),D],.026)}for(let O of[-16,-31,-43]){let x=-ft(O);B(r,[0,x+.02,O],[6.2,.09,6.4],1776403);for(let D of[-1,1])B(r,[D*3.18,x+.17,O],[.18,.58,6.8],l),B(r,[0,x+.17,O+D*3.3],[6.46,.58,.18],H);for(let D=-2;D<=2;D++)P([-3.15,x+.23,O+1.18*D],[3.15,x+.23,O+1.18*D],.084)}P([0,-20.5,-23],[0,-11.8,-23],.37),P([-3.7,-12.8,-23],[3.7,-12.8,-23],.115);for(let O=0;O<17;O++)P([-.33,-19.8+O*.42,-22.62],[.33,-19.8+O*.42,-22.62],.046);B(r,[0,-26.1,-48],[17.7,11.5,.07],l);for(let[O,x]of c){let D=new sU(O,$,x.length);x.forEach(([I,p],G)=>{D.setMatrixAt(G,I),D.setColorAt(G,p)}),t.add(D)}return U.add(t),{dispose(){U.remove(t),_.dispose(),s.dispose(),$.dispose();for(let O of c.keys())O.dispose();for(let O of t.children)O.isInstancedMesh&&O.dispose()}}}var fn=[[0,.8,.45,-1.04,-.04,.73],[.2,-.63,.19,-1.04,.16,.22],[.39,-.4,-.27,0,-.44,0],[.58,0,.16,.47,-.68,.05],[.86,.72,.42,.47,-.24,0],[1,.8,.45,-1.04,-.04,0]],$4=Math.PI*2;function Bs(U,t){let e=(U/$4+.6)%1,$=0;for(;fn[$+1][0]<=e;)$++;let i=fn[$],a=fn[$+1],_=a[0]-i[0],s=Math.PI*(e-i[0])/_;if(t){let c=.5-.5*Math.cos(s);for(let o=0;o<4;o++)t[o]=i[o+1]+c*(a[o+1]-i[o+1])}return 2*i[5]*Math.sin(s)**2/_}function i4(U,t,e){let $=U([[.079,.233,.152,.011,.022],[.157,.269,.115,.009,.036],[.223,.287,.105,.012,.032],[.265,.296,.098,.013,.024],[.341,.278,.112,.009,.019],[.415,.252,.104,-.008,.016],[.489,.202,.076,-.026,.013],[.55,.142,.049,-.049,.011],[.588,.089,.038,-.069,.007],[.601,.054,.054,-.073,0]]),i=16;for(let a of[-1,1]){let _;for(let[s,c,o,n,d]of $){let r;for(let h=0;h<i;h++){let A=$4*h/i,b=Math.cos(A),l=d*(Math.sin(A)*(.92+.39*b)+.22*(1-b*b)),H=t(.5*(c+o+(c-o)*b),n+l,a*s,2,Math.sin(A));h===0&&(r=H)}if(_!==void 0)for(let h=0;h<i;h++){let A=(h+1)%i,b=_+h,l=_+A,H=r+h,T=r+A;a>0?e.push(b,l,H,l,T,H):e.push(b,H,l,l,H,T)}_=r}}}var a4=`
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
`;var Oe={leopard:{length:1.85,speed:1.85*.47,frequency:.9,turn:.78},wrasse:{length:.227,speed:.311,frequency:1.79,turn:2.94},rockfish:{length:.392,speed:.243,frequency:1.42,turn:1.93},turtle:{length:1.045,speed:.29,frequency:.32,turn:.92},shark:{length:2.35,speed:2.35*.36,frequency:.526,headFrequency:.619,turn:.65},batfish:{length:.56,speed:.245,frequency:1.13,turn:1.61},angel:{length:.385,speed:.23,frequency:1.28,turn:1.76},grunt:{length:.316,speed:.34,frequency:1.52,turn:2.74},fusilier:{length:.194,speed:.436,frequency:1.94,turn:2.83},clown:{length:.098,speed:.139,frequency:3.6,turn:6.8},anthias:{length:.064,speed:.156,frequency:3.1,turn:5.6},hind:{length:.348,speed:.182,frequency:1.36,turn:2.6}},ps=2*Math.PI;function _4(U,t,e,$){let i=t===Oe.turtle,a=t===Oe.shark,_=a||t===Oe.leopard,s=_&&U.length?t.speed*U.length/t.length:t.speed,c=i?.29:t===Oe.shark?.614:t===Oe.leopard?.79:Math.min(3.3,1.9*t.frequency),o=i&&e===0?0:Math.max(.28,Math.pow(e,a?.26:.66)),n=o===0?0:Math.min(i?1.11:1.48,e/o),d=(i?.19:_?.206:.12)/U.rate,r=a?.21*Math.max(-1,Math.min(1,(U.angular||0)/t.turn)):0,h=1/Math.sqrt(1-r*r);a&&(U.headStroke??(U.headStroke=U.stroke));let A=Math.ceil($*120),b=$/A,l=-Math.expm1(-b/d),H=0;for(let T=0;T<A;T++){U.cadence+=(o-U.cadence)*l,U.flex+=(n-U.flex)*l;let B=ps*U.rate*U.cadence*b,P=r?B*h*(1-r*Math.cos(U.stroke+.5*B)):B;a&&(U.headStroke=(U.headStroke+B*t.headFrequency/t.frequency)%ps);let K=U.stroke+.5*P,O=P/(b*ps*t.frequency)*U.flex,D=(i?Bs(K):2*Math.cos(K)**2)*O*O,I=U.speed/s,p=I*(.17+.83*I),G=c*s*(D-p)*b;H+=(U.speed+.5*G)*b,U.speed+=G,U.stroke=(U.stroke+P)%ps}return H}var{sin:JU,cos:HU,atan2:JT,hypot:Cn,PI:s4}=Math,QT=(U,t,e)=>Math.max(t,Math.min(e,U)),WT={shark:[0,0,1],leopard:[0,0,.88],turtle:[1,4,.83],fusilier:[.5,2,1.14],grunt:[5,11,.68],angel:[1,4,.84],rockfish:[7,16,.62],wrasse:[1,3,1.07],batfish:[4,12,.64],hind:[3,10,.45],anthias:[5,11,.64]};function c4(U,t){let e=Tt(3683+t*89461),$=U.dir>0?s4:0;return{x:U.x,z:U.z,heading:$,velocity:0,leg:0,hold:0,cruise:0,rnd:e,first:!0}}function o4(U,t,e){let $=U.route;if(U.kind==="clown")return;let[i,a,_]=WT[U.kind],s=Oe[U.kind],c=$.rnd;if($.leg<=0){if($.hold>0){$.hold=Math.max(0,$.hold-t),$.velocity*=Math.exp(-3*t);return}let d=U.radius*(.45+.67*c()),r=-1/0,h=$.heading;for(let A=0;A<10;A++){let b=$.heading+($.first?.16*(c()-.5):2*s4*A/10+.25*(c()-.5)),l=$.x+d*HU(b),H=$.z+d*JU(b),T=Cn(l-U.x,H-U.z)/U.radius,B=e(l,H),P=e(.5*($.x+l),.5*($.z+H)),K=Math.max(0,U.depth+.39*s.length-Math.min(B,P)),O=.61*HU(b-$.heading)-.81*T-4*Math.max(0,T-1)-Math.min(3.2,.73*K)+c()*.94;O>r&&(r=O,h=b)}$.first=!1,$.leg=d,$.bearing=h,$.cruise=s.speed*_*(.87+.26*c()),$.wait=i+(a-i)*c()}let o=$.bearing-$.heading,n=.69*s.turn*t;$.heading+=QT(JT(JU(o),HU(o)),-n,n),$.velocity+=($.cruise-$.velocity)*-Math.expm1(-1.6*t),$.x+=$.velocity*t*HU($.heading),$.z+=$.velocity*t*JU($.heading),$.leg-=$.velocity*t,$.leg<=0&&($.hold=$.wait)}var MT={wrasse:[3,8,1.39,1.1],anthias:[1.4,6,1.72,.63],fusilier:[4,10,1.29,.78],rockfish:[8,18,.94,1.87],angel:[6,13,1.49,13],turtle:[17,29,1.8,22]};function kn(U,t,e){if(t<U.shut)return;let $=U.school.kind;U.open=t,U.shut=t+($==="turtle"?.45:$==="angel"?.29:.22),e.bites++}function n4(U,t){if(!(t<U.shut))return 0;let e=(t-U.open)/(U.shut-U.open),$=e<.33?e/.33:(1-e)/.67;return $*$*(3-2*$)}function VT(U,t,e){let $=1.32,i;for(let a of t){if(a.alarm>.09||a.servicedUntil>e||a.speed>.24)continue;let _=a.x-U.x,s=a.z-U.z;if(_*HU(U.heading)+s*JU(U.heading)<0)continue;let c=Cn(_,a.y-U.y,s);c<$&&($=c,i=a)}return i}function d4(U,t,e,$,i){let a=U.school,_=MT[a.kind];if(!_)return;let s=a.kind==="turtle",c=s||a.kind==="angel",[o,n,d,r]=_,h=a.route.rnd,A=U.alarm>.12||s&&t>=U.nextBreath-5||U.food?.client?.alarm>.09;if(!U.food&&t>=U.nextFeed&&!A){let l=U.heading+(h()-.5)*1.92,H=d*(.65+.45*h())*U.length,T=U.x+H*HU(l),B=U.z+H*JU(l),P=c?-e(T,B)+.23*U.length:Math.max(-e(T,B)+.34,U.y+(.27+h()*.72)*U.length);U.food={x:T,y:P,z:B,until:t+r*(.73+.47*h()),bottom:c};let K=a.kind==="wrasse"&&h()<.21&&VT(U,i,t);if(K){let O=(U.z-K.z)*HU(K.heading)-(U.x-K.x)*JU(K.heading);U.food.client=K,U.food.side=O<0?-1:1,U.food.until=t+3.7,K.servicedUntil=t+15}else c?$.browses++:$.darts++}let b=U.food;if(b?.client){let l=b.client,H=.128*l.length*b.side;b.x=l.x-H*JU(l.heading),b.z=l.z+H*HU(l.heading),b.y=l.y}b&&(A||t>=b.until)&&(U.food=null,U.nextFeed=t+o+n*h())}function r4(U,t,e){let $=U.food;if(!$||$.tasted||U.alarm>.12)return;let i=.48*U.length,a=i*HU(U.pitch);Cn($.x-U.x-a*HU(U.heading),$.y-U.y-i*JU(U.pitch),$.z-U.z-a*JU(U.heading))>U.length*($.bottom?.33:.29)||($.tasted=!0,$.until=Math.min($.until,t+($.bottom?.92:.17)),kn(U,t,e),$.client&&e.cleaning++)}function H4(U,t,e,$){let i=h=>U.map(A=>A[h]),a=Math.max(...i(0)),_=Math.min(...i(0)),s=Math.max(...i(1)),c=Math.min(...i(1)),o=Math.min(...i(2)),n=Math.max(...i(2)),d=$?22:14,r=$?7:4;for(let h of[-1,1]){let A=U[0],b=U.at(-1);for(let l=0;l<=r;l++){let H=l/r;for(let T=0;T<=d;T++){let B=T/d,P=Math.sin(Math.PI*B),K=($?.59+.41*P**.62:.77+.23*P**.77)*(T%2?.988:1),O=a+(b[0]-a)*B*(1-H)-H*(a-_)*K+.012*H*B,x=$?B:.18+.82*B,D=(1-H)*(A[1]+(b[1]-A[1])*B)+H*(s+(c-s)*x)+.004*P*Math.sin(H*3.1),I=(o-.011)*(1-H)+H*(o+(n-o)*K)+.018*Math.sin(H*3.14)*P,p=t(O,D,I*h,2,Math.max(H**8,(2*B-1)**12));if(!T||!l)continue;let G=p-d-2,m=p-d-1;h>0?e.push(G,p-1,m,m,p-1,p):e.push(G,m,p-1,m,p,p-1)}}}}var wT={clown:[48,73],grunt:[60,97],hind:[87,135],angel:[32,45],batfish:[98,141],wrasse:[39,62],rockfish:[67,95],fusilier:[63,93],anthias:[44,64]};function h4(U){let t=U==="batfish"||U==="angel",[e,$]=wT[U];return`
  float pores=noise1d(p.xy*vec2(281.,353.)+p.z*86.);
  if(id<.5){
    float yy=p.y*${t?".53":"1."};
    float width=${U==="wrasse"||U==="fusilier"?".097":".157"};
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
    ${U==="angel"?`
      float edgeGold=smoothstep(.756,.94,tile)*(1.-smoothstep(.956,1.,tile))*(1.-smoothstep(.23,.51,abs(cell.y)));
      c=mix(c,vec3(.89,.463,.064),cover*(fade*edgeGold*(.09+.96*seed)+.024*(1.-fade)));
    `:""}
    c*=1.-.29*exp(-101000.*lat*lat)*cover*(.4+pores);
    float cheekGrain=.003*(skin-.5);
    float nostril=length(vec2(p.x-.443,yy-.023+cheekGrain));
    c*=1.-.79*(1.-smoothstep(.001,.005,nostril));
    float hinge=${U==="grunt"?"-.021-.15*(.5-p.x)":U==="hind"?".009-.464*(.5-p.x)":U==="rockfish"?".008+.395*(p.x-.50)":U==="angel"||U==="batfish"?"-.003+.27*(p.x-.49)":"-.011+.038*(.483-p.x)"};
    float lip=p.y-hinge+cheekGrain;
    float snout=smoothstep(${["hind","rockfish"].includes(U)?".35,.392":".422,.471"},p.x);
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
  }`}var{sin:l4,cos:qT,abs:Ji,PI:jT,exp:ZT}=Math,Ke=(U,t,e)=>{let $=Math.max(0,Math.min(1,(e-U)/(t-U)));return $*$*(3-2*$)},he=(U,t)=>ZT(-(U*U)/(t*t)),NT=[[.5,-.002,-.002,0],[.497,.005,-.007,.015],[.487,.013,-.014,.031],[.467,.021,-.018,.046],[.437,.029,-.024,.055],[.414,.035,-.035,.06],[.391,.04,-.042,.062],[.35,.05,-.05,.065],[.314,.055,-.056,.068],[.269,.062,-.064,.073],[.205,.067,-.07,.074],[.129,.068,-.068,.071],[.042,.063,-.06,.063],[-.045,.051,-.046,.051],[-.129,.037,-.032,.035],[-.204,.026,-.019,.022],[-.244,.022,-.014,.018],[-.277,.023,-.013,.017],[-.316,.045,.004,.011],[-.363,.082,.052,.006],[-.409,.112,.112,0]],YT=[[.5,-.004,-.004,0],[.496,.003,-.01,.025],[.481,.011,-.015,.044],[.458,.02,-.018,.052],[.431,.027,-.022,.057],[.403,.033,-.029,.059],[.35,.041,-.037,.06],[.265,.049,-.048,.061],[.138,.056,-.055,.061],[.015,.05,-.043,.052],[-.085,.039,-.03,.037],[-.16,.031,-.022,.027],[-.239,.023,-.014,.017],[-.276,.024,-.011,.015],[-.329,.037,.014,.01],[-.393,.062,.042,.005],[-.459,.08,.08,0]];function A4(U,t,e){for(let $=0;$<U.length-1;$++){let n=function(d,r,h,A){if(d===r||r===h)return 0;let b=(r[A]-d[A])/(r[0]-d[0]),l=(h[A]-r[A])/(h[0]-r[0]);return b*l>0?c*2*b*l/(b+l):0},i=U[$-1]||U[$],a=U[$],_=U[$+1],s=U[$+2]||_,c=_[0]-a[0],o=Math.max(3,Math.ceil(Ji(c)/t(_[0])));for(let d=0;d<o;d++){let r=d/o,h=1-r;e(...a.map((A,b)=>b===0?A+r*c:A*h*h*(1+2*r)+_[b]*r*r*(3-2*r)+h*h*r*n(i,a,_,b)-r*r*h*n(a,_,s,b)))}}e(...U.at(-1))}function b4(U){let t=U==="leopard",e=[],$=[],i=[],a=[];function _(H,T=!1){let B;return P=>{let K=$.length;for(let O=0;O<H;O++){let x=O*2*jT/H,[D,I,p,G,m=0]=P(qT(x),l4(x));if(e.push(D,I,p),$.push(G),i.push(m),B!==void 0){let f=(O+1)%H,F=B+O,w=B+f,k=K+O,j=K+f;T?a.push(F,k,w,k,j,w):a.push(F,w,k,k,w,j)}}B=K}}let s=_(64),c=t?.431:.419,o=t?.0558:.058,n=t?.009:-.002,d=t?.0064:.0076;A4(t?YT:NT,H=>H>.24?.0018:.011,(H,T,B,P)=>{s((K,O)=>{let x=Ke(.322,.438,H),D=.5*(T+B+(T-B)*O),I=P*K;if(O<0&&x>0){D-=x*.004*K*K*-O;let p=(H-.431+23*I*I)/Math.sqrt(1+2116*I*I);D-=.0054*he(H-.393,.019)*he(-O-.66,.23)+.0023*he(H-.405,.024)*he(-O-.89,.31);let G=Ke(.11,.42,-O)*Ke(.384,.402,H);D+=G*(.0012*he(p,.0049)-67e-5*he(p+.006,.005))}if(H>.37){let p=Math.hypot((H-c)*.91,(D-n)*1.16),G=he(p-.0088,.0036);I+=K*((.0014+.0016*Ke(n-.002,n+.004,D))*G-.0016*he(p,.007)+.0013*he(H-c,.017)*he(D-n-.011,.006)),I+=K*(.0018*he(H-.407,.018)*he(D+.013,.012))}else if(H>.224){let p=(D+.007)*(t?49:40),G=(H-(t?.294:.306))*(t?78:72)+.228*p+.32*p*p+.008*l4(139*H),m=G-Math.round(G),f=1-Ke(.58,1,Ji(p)+.056*Math.max(0,-G));Ji(G)<2.5&&(I+=K*f*(62e-5*he(m-.16,.17)-54e-5*he(m,.1)))}if(!t){let p=Ke(-.175,-.095,H)*(1-Ke(-.047,.031,H));D+=.0036*p*Ke(.964,1,O)}return[H,D,I,0]})});function r(H,T=!1){for(let B of T?[-1,1]:[1]){let P=_(18,T?B<0:H[0][0]<H[1][0]);A4(H,()=>.009,(K,O,x,D,I=0)=>{P((p,G)=>{let m=.5*(O+x+p*(O-x)),f=D*G*(.93+.49*p),F=D*(1-p*p)*.24;return T?[m,I+f+F+.4*p*D,B*K,2,G]:[m,K,f,1,-p]})})}}t?(r([[.037,.188,-.051,.016],[.056,.155,-.043,.012],[.078,.121,-.008,.009],[.113,.072,.009,.006],[.134,.039,.007,.003],[.138,.014,.014,0]]),r([[.012,-.104,-.248,.013],[.03,-.125,-.242,.01],[.051,-.147,-.216,.007],[.077,-.177,-.21,.004],[.089,-.205,-.205,0]]),r([[-.01,-.163,-.249,.009],[-.026,-.18,-.225,.006],[-.049,-.222,-.222,0]]),r([[.029,.294,.088,.015,-.024],[.057,.272,.082,.012,-.027],[.096,.249,.105,.01,-.038],[.148,.202,.115,.007,-.05],[.181,.158,.1,.004,-.061],[.197,.112,.112,0,-.068]],!0),r([[-.054,-.367,-.367,0],[-.036,-.326,-.363,.003],[-.009,-.286,-.344,.008],[.013,-.26,-.36,.013],[.034,-.295,-.401,.01],[.058,-.354,-.455,.006],[.064,-.374,-.447,.006],[.07,-.395,-.478,.004],[.087,-.46,-.496,.002],[.089,-.5,-.5,0]])):(r([[.044,.187,-.013,.017],[.061,.17,-.018,.016],[.073,.147,.008,.013],[.098,.127,.024,.01],[.131,.099,.029,.006],[.152,.067,.029,.003],[.159,.036,.036,0]]),r([[.017,-.112,-.212,.011],[.028,-.124,-.214,.008],[.045,-.148,-.189,.005],[.062,-.171,-.189,.002],[.064,-.19,-.19,0]]),r([[-.01,-.136,-.228,.01],[-.022,-.155,-.224,.007],[-.036,-.17,-.201,.004],[-.053,-.207,-.207,0]]),r([[.034,.332,.153,.019,-.022],[.065,.308,.145,.016,-.033],[.088,.285,.167,.012,-.04],[.121,.257,.169,.01,-.052],[.158,.225,.149,.008,-.063],[.193,.18,.116,.005,-.077],[.215,.143,.093,.003,-.09],[.234,.091,.079,.001,-.105],[.235,.08,.08,0,-.106]],!0),r([[-.106,-.413,-.413,0],[-.098,-.378,-.404,.0026],[-.076,-.34,-.38,.005],[-.039,-.308,-.352,.007],[-.008,-.268,-.342,.012],[.02,-.25,-.358,.016],[.051,-.296,-.386,.011],[.083,-.333,-.414,.008],[.102,-.359,-.44,.006],[.11,-.37,-.436,.005],[.116,-.38,-.458,.004],[.14,-.434,-.49,.0024],[.157,-.5,-.5,0]])),r([[.012,-.008,-.124,.01,-.031],[.035,-.024,-.115,.008,-.039],[.052,-.044,-.114,.005,-.045],[.068,-.076,-.104,.003,-.055],[.072,-.098,-.098,0,-.057]],!0);for(let H of[-1,1]){let T=_(26,H===1);for(let[B,P]of[[0,.4],[.6,.31],[.81,.21],[1,0],[1.18,-.53]])T((K,O)=>{let x=B*d*K,D=B*d*O;return[c+x,n+D,H*(o+d*P-x*.254-D*.148),3+B*.8]})}let h=new at;h.setAttribute("position",new J0(e,3)),h.setAttribute("part",new J0($,1)),h.setAttribute("rim",new J0(i,1)),h.setIndex(a),h.computeVertexNormals();let A=h.getAttribute("normal"),b=new g,l=new g;for(let H=0;H<$.length;H++){let T=e[H*3],B=e[H*3+1],P=e[H*3+2],K=0;$[H]===2&&T>.05?(K=.9*(1-Ke(.057,.099,Ji(P))),l.set(.05,B/.066,P/.071)):T<-.236&&($[H]===0||$[H]===1)&&(K=Ke(.236,.284,-T)*(1-Ke(.31,.374,-T))*(1-Ke(.01,.045,Ji(B-.011)))*Ke(.001,.006,Ji(P)),l.set(-.122,.17*(B-.011)/.02,Math.sign(P))),K>0&&(b.fromBufferAttribute(A,H).lerp(l.normalize(),K).normalize(),A.setXYZ(H,b.x,b.y,b.z))}return h}function Fn(U){let t=U==="leopard";return`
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
    vec3 back=${t?"vec3(.313,.279,.216)":"mix(vec3(.12,.143,.154),vec3(.175,.151,.122),variation)"};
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
    ${t?`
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
      float v=(p.y+.007)*${t?"49.":"40."};
      float u=(p.x-${t?".294":".306"})*${t?"78.":"72."}+.228*v+.32*v*v+.008*sin(139.*p.x);
      float slit=fract(u+.5)-.5;
      float fade=(1.-smoothstep(.58,1.,abs(v)+.056*max(0.,-u)))*(1.-step(2.5,abs(u)));
      c*=1.+fade*(.29*exp(-33.*(slit-.16)*(slit-.16))-.61*exp(-118.*slit*slit));
      c*=1.-.155*fade*exp(-14.*(slit+.125)*(slit+.125));
      if(p.x>.373){
        vec2 delta=p.xy-${t?"vec2(.431,.009)":"vec2(.419,-.002)"};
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
  `}function D4(U){let t=U==="leopard";return`
  float lever=.222-position.x;
  float ax=0.,az=0.,s=0.,c=1.;
  float snout=${t?".112*sin(stroke+1.04)":".271*sin(headStroke)"};
  const float pivot=${t?".722":".482"};
  const float wave=${t?"8.16":"5.6"};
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
`}var{sin:Qi,cos:Is,PI:P4}=Math;function T4(U){if(U==="shark"||U==="leopard")return b4(U);let t=[],e=[],$=[],i=[],a=(b,l,H,T,B=0)=>(t.push(b,l,H),i.push(B),e.push(T)-1),_=U==="turtle",s=_||U==="batfish"||U==="angel"||U==="clown"||U==="hind";function c(b){let l=[];for(let H=0;H<b.length-1;H++){let T=b[Math.max(0,H-1)],B=b[H],P=b[H+1],K=b[Math.min(H+2,b.length-1)],O=s?5:3;for(let x=0;x<O;x++){let D=x/O,I=1-D,p=(G,m)=>G*m<=0?0:2*G*m/(G+m);l.push(B.map((G,m)=>m===0?G*I+P[m]*D:G*I*I*(1+2*D)+P[m]*D*D*(3-2*D)+I*I*D*p(G-T[m],P[m]-G)-I*D*D*p(P[m]-G,K[m]-P[m])))}}return l.concat([b.at(-1)])}function o(b,l=0,H=16,T=0){_||(H+=6),b=c(b);let B=e.length;for(let P=0;P<b.length;P++){let[K,O,x,D]=b[P],I=e.length;for(let p=0;p<H;p++){let G=Math.PI*2*p/H,f=_&&l===0&&K<-.153?Math.max(0,Math.cos(G*12+K*73))*.027:0,F=(O+x)*.5,w=!_&&!P?.33:1,k=F+(O-x)*Qi(G)*w*.5,j=T+D*(1+f)*Is(G);if(!_){let J=U==="angel"||U==="batfish"?.53*k:k,e0=Math.hypot((K-.4)*.93,J*.77)-.178;K>.12&&K<.31&&(j*=1+.058*Math.exp(-2600*(e0+.011)**2)-.036*Math.exp(-3100*(e0-.009)**2))}if(a(K,k,j,l),P){let J=I+p,e0=I+(p+1)%H;$.push(J-H,e0-H,J,J,e0-H,e0)}}}if(!_){let[P,K,O]=b[0],x=a(P-.014,(K+O)*.5,0,4);for(let D=0;D<H;D++){let I=3*(B+D);a(P,t[I+1],t[I+2],4),$.push(x+1+D,x+1+(D+1)%H,x)}}}function n(b,l=!1,H=l?2:1){if(!_&&H===2)return H4(b,a,$,s);b=b.flatMap((x,D)=>{let[I,p]=x;if(I<-.48||(U==="rockfish"||U==="clown"||U==="hind")&&p>.144&&!l)return[x];let G=l?.23:.188;return[-1,1].map(m=>x.map((f,F)=>f*(1-G)+G*b[(D+m+b.length)%b.length][F]))});let T=b.map(([x,D,I])=>new u0(x,l?I:D)),B=Ka.triangulateShape(T,[]),P=b.length,K=Ka.isClockWise(T),O=_?.019:s?.004:.0028;for(let x of l?[-1,1]:[1]){let D=e.length;for(let[I,p,G=0]of b)a(I,p,G*x,H,1);for(let I of[1,-1]){let G=function(m,f,F){(l?-x:1)*I===1?$.push(m,f,F):$.push(m,F,f)},p=e.length;for(let m=0;m<P;m++){let[f,F,w=0]=b[m],k=T[(m+1)%P].clone().sub(T[m]),j=T[m].clone().sub(T[(m+P-1)%P]),J=Math.min(.28*k.length(),.28*j.length(),O*1.78),e0=k.normalize().add(j.normalize()).normalize().multiplyScalar(K?-J:J),i0=I*O*(l?Math.max(.21,1.16-Math.abs(w)*(_?1.6:4.3)):.83);a(f-e0.y,F+(l?i0:e0.x),x*(w+(l?e0.x:i0)),H)}for(let[m,f,F]of B)G(p+m,p+f,p+F);for(let m=0;m<P;m++){let f=(m+1)%P,F=K?f:m,w=K?m:f;G(D+F,D+w,p+F),G(p+F,D+w,p+w)}}}}function d(b,l,H,T){let B=s?32:22;for(let P of[-1,1]){let K=!0;for(let[O,x]of[[.001,.405],[.32,.394],[.57,.35],[.85,.206],[.94,.142],[1,.086],[1.09,.065],[1.22,-.38]]){let D=e.length;for(let I=0;I<B;I++){let p=I*2*P4/B,G=O*T*Is(p),m=O*T*Qi(p);if(a(b+G,l+m,(H+T*x-G*.164-m*.177)*P,3+O*.8),K)continue;let f=D+I,F=D+(I+1)%B;P===1?$.push(f-B,f,F,F,F-B,f-B):$.push(f-B,F,f,F,f-B,F-B)}K=!1}}}if(U==="turtle"){o([[.267,.048,.04,.001],[.24,.086,-.023,.12],[.15,.142,-.06,.216],[.04,.176,-.082,.259],[-.08,.18,-.086,.266],[-.2,.148,-.07,.243],[-.32,.087,-.043,.187],[-.416,.033,-.022,.095],[-.468,.006,.005,.001]],0,40);for(let[b,l,H]of[[18,13,.014],[19,13,.009],[20,6,.011],[13,14,.007],[20,7,.006]]){let T=(b*40+l)*3,B=new g().fromArray(t,T),P=new g().fromArray(t,T-120).sub(B).normalize(),K=new g().fromArray(t,T+3).sub(B).cross(P).normalize();K.y<0&&K.negate();let O=K.clone().cross(P),x;for(let[D,I,p]of[[1.1,-.3,9],[.8,.43,9],[.46,.7,9],[.33,.64,10],[.01,.41,10]]){let G=e.length;for(let m=0;m<18;m++){let f=m*P4/9,F=D*H*(m%3===0?.901:1),w=B.clone().addScaledVector(P,Is(f)*F).addScaledVector(O,Qi(f)*F).addScaledVector(K,I*H*(1+.067*Is(5*f)));if(a(w.x,w.y,w.z,p),x!==void 0){let k=(m+1)%18;$.push(x+m,x+k,G+m,G+m,x+k,G+k)}}x=G}}o([[.541,.004,.001,.004],[.538,.029,.001,.014],[.528,.05,.013,.028],[.503,.079,.008,.049],[.482,.096,-.005,.064],[.424,.104,-.023,.076],[.376,.087,-.027,.069],[.34,.061,-.024,.058],[.26,.058,-.026,.07],[.17,.078,-.047,.09]],7,28),d(.461,.057,.068,.0133),i4(c,a,$),n([[-.24,-.02,.08],[-.285,-.02,.179],[-.378,-.045,.255],[-.438,-.067,.269],[-.47,-.077,.232],[-.444,-.056,.163],[-.34,-.026,.071]],!0,7)}else if(U==="clown"){o([[.5,-.002,-.014,.008],[.486,.025,-.028,.03],[.443,.072,-.067,.057],[.39,.112,-.099,.075],[.321,.139,-.133,.088],[.202,.169,-.158,.094],[.071,.168,-.146,.081],[-.09,.135,-.123,.06],[-.197,.083,-.077,.039],[-.258,.057,-.054,.025],[-.302,.053,-.046,.009]],0,24),d(.387,.038,.075,.033);let b=[[.249,.149]];for(let l=0;l<11;l++){let H=.229-.024*l,T=.198+.036*Qi(.48*l);b.push([H,T],[H-.006,T-.009])}n(b.concat([[-.045,.185],[-.098,.197],[-.152,.194],[-.208,.17],[-.24,.133],[-.237,.091],[-.183,.064],[.063,.125]])),n([[.019,-.134],[-.035,-.169],[-.133,-.17],[-.204,-.14],[-.231,-.112],[-.212,-.076],[-.157,-.065]]),n([[-.271,.05],[-.338,.092],[-.413,.116],[-.454,.1],[-.481,.069],[-.5,.014],[-.496,-.042],[-.476,-.079],[-.444,-.104],[-.397,-.107],[-.35,-.089],[-.269,-.043]]),n([[.228,.022,.08],[.154,.046,.129],[.075,.046,.178],[.043,.015,.187],[.045,-.032,.181],[.083,-.073,.153],[.186,-.043,.088]],!0),n([[.205,-.122,.033],[.139,-.198,.084],[.062,-.201,.089],[.098,-.164,.059],[.173,-.121,.032]],!0,6)}else if(U==="hind"){o([[.5,.013,-.018,.013],[.482,.03,-.044,.042],[.417,.065,-.074,.073],[.337,.098,-.108,.089],[.216,.143,-.131,.093],[.077,.156,-.127,.085],[-.091,.122,-.089,.065],[-.205,.073,-.047,.044],[-.277,.051,-.045,.023],[-.319,.046,-.041,.004]],0,20),d(.372,.046,.073,.026);let b=[[.25,.125]];for(let l=0;l<9;l++){let H=.214-.032*l,T=.171+.048*Qi(l*.4);b.push([H,T],[H-.006,T-.017])}n(b.concat([[-.086,.18],[-.154,.187],[-.22,.173],[-.247,.149],[-.25,.107],[-.193,.061],[.014,.094]])),n([[-.059,-.069],[-.127,-.117],[-.187,-.122],[-.236,-.093],[-.227,-.048],[-.166,-.039]]),n([[-.275,.043],[-.369,.096],[-.435,.106],[-.472,.087],[-.496,.042],[-.5,-.007],[-.484,-.065],[-.452,-.095],[-.39,-.101],[-.278,-.041]]),n([[.197,.019,.078],[.104,.026,.131],[.025,.026,.173],[-.012,.005,.185],[-.018,-.038,.183],[.021,-.068,.164],[.067,-.08,.147],[.173,-.053,.077]],!0),n([[.206,-.09,.037],[.119,-.154,.088],[.057,-.159,.073],[.076,-.126,.025]],!0,6)}else if(U==="anthias")o([[.5,.011,-.007,.005],[.465,.035,-.028,.032],[.38,.081,-.071,.053],[.231,.128,-.119,.067],[.113,.134,-.113,.063],[-.063,.102,-.073,.043],[-.19,.043,-.029,.022],[-.265,.03,-.024,.012]],0,14),d(.379,.034,.052,.039),n([[.246,.115],[.202,.182],[.164,.16],[.136,.169],[.022,.143],[-.089,.15],[-.183,.118],[-.171,.057],[-.089,.068]]),n([[-.033,-.066],[-.115,-.123],[-.195,-.083],[-.133,-.037]]),n([[-.217,.033],[-.329,.114],[-.5,.176],[-.407,.094],[-.369,.01],[-.394,-.077],[-.488,-.151],[-.352,-.107],[-.226,-.019]]),n([[.249,-.007,.047],[.163,.014,.103],[.077,-.015,.141],[.111,-.063,.119],[.21,-.043,.047]],!0),n([[.213,-.092,.031],[.098,-.164,.082],[.094,-.126,.057],[.145,-.083,.021]],!0,6);else if(U==="batfish"||U==="angel"){let b=U==="batfish";o([[.5,.008,-.012,.009],[.493,.012,-.022,.022],[.472,.016,-.026,.024],[.45,.052,-.063,.04],[.41,b?.152:.095,-.102,.053],[.383,b?.197:.14,-.13,.064],[.325,b?.222:.198,b?-.199:-.17,.073],[.19,.282,-.27,.086],[.043,.306,-.28,.092],[-.118,.266,-.226,.08],[-.24,.145,-.128,.047],[-.291,.068,-.054,.026],[-.344,.04,-.039,.006]],0,24),d(.365,.055,.063,.027),n([[.219,.25],[.116,.326],[.019,.365],[-.091,.391],[-.184,.384],[b?-.295:-.45,b?.353:.306],[-.267,.28],[-.32,.217],[-.315,.145],[-.274,.057],[-.19,.071],[.01,.16]]),n([[.066,-.242],[-.029,-.321],[-.183,-.352],[b?-.304:-.423,b?-.31:-.247],[-.279,-.249],[-.317,-.224],[-.306,-.129],[-.249,-.058],[-.14,-.106]]),n([[-.28,.04],[-.396,.111],[-.45,.119],[-.488,.099],[-.498,.055],[-.5,-.033],[-.488,-.092],[-.461,-.117],[-.419,-.113],[-.284,-.035]]),n([[.196,-.214,.03],[.162,-.337,.086],[.036,-.39,.116],[.084,-.274,.051]],!0,6),n([[.207,.028,.069],[.134,.051,.121],[.068,.046,.147],[.008,.012,.169],[-.004,-.046,.158],[.014,-.079,.139],[.038,-.083,.139],[.117,-.064,.119],[.18,-.049,.074]],!0)}else if(U==="grunt")o([[.5,-.014,-.027,.005],[.476,.007,-.034,.026],[.399,.066,-.069,.056],[.316,.12,-.113,.068],[.184,.169,-.139,.081],[.051,.162,-.121,.069],[-.117,.096,-.067,.048],[-.245,.037,-.032,.021],[-.318,.024,-.023,.005]],0,14),d(.373,.022,.058,.026),n([[.24,.131],[.215,.19],[.196,.178],[.168,.211],[.156,.188],[.129,.226],[.112,.198],[.084,.219],[.072,.191],[.019,.189],[-.029,.151],[-.072,.156],[-.13,.141],[-.201,.095],[-.219,.08],[-.166,.045],[.026,.089]]),n([[-.052,-.077],[-.082,-.143],[-.112,-.126],[-.163,-.119],[-.218,-.075],[-.156,-.034]]),n([[-.265,.029],[-.381,.113],[-.5,.147],[-.446,.095],[-.4,.011],[-.421,-.043],[-.493,-.133],[-.438,-.115],[-.381,-.088],[-.269,-.028]]),n([[.207,.008,.062],[.112,-.005,.114],[.019,-.037,.143],[.033,-.063,.133],[.133,-.059,.081],[.19,-.025,.059]],!0),n([[.16,-.103,.029],[.083,-.178,.089],[.055,-.185,.083],[.082,-.112,.022]],!0,6);else if(U==="rockfish"){o([[.5,.013,.004,.014],[.485,.024,-.021,.031],[.451,.044,-.046,.046],[.401,.084,-.086,.065],[.305,.117,-.116,.082],[.139,.161,-.142,.088],[.011,.143,-.118,.073],[-.119,.1,-.078,.062],[-.228,.05,-.034,.04],[-.305,.029,-.03,.006]],0,16),d(.389,.046,.062,.032);let b=[[.262,.085]];for(let l=0;l<12;l++){let H=.217+.024*Qi(.4*l)-.0033*l;b.push([.24-l*.026,H],[.233-l*.026,H-.028])}n(b.concat([[-.064,.121],[-.094,.154],[-.12,.172],[-.173,.161],[-.209,.129],[-.239,.053],[-.085,.056]])),n([[-.083,-.062],[-.133,-.125],[-.212,-.113],[-.189,-.026]]),n([[-.238,.034],[-.405,.095],[-.48,.102],[-.5,.076],[-.488,.005],[-.494,-.085],[-.45,-.101],[-.34,-.073],[-.242,-.031]]),n([[.212,.004,.063],[.137,-.018,.117],[.063,-.032,.171],[.036,-.061,.188],[.035,-.092,.173],[.071,-.112,.141],[.166,-.049,.057]],!0),n([[.151,-.117,.035],[.062,-.18,.089],[.038,-.177,.069],[.063,-.137,.02]],!0,6)}else U==="wrasse"?(o([[.5,-.009,-.014,.006],[.48,.003,-.017,.013],[.42,.039,-.052,.041],[.3,.083,-.073,.067],[.134,.095,-.078,.071],[.011,.083,-.069,.064],[-.137,.059,-.053,.048],[-.251,.042,-.037,.033],[-.325,.024,-.018,.009]],0,14),d(.368,.023,.05,.022),n([[.262,.052],[.189,.115],[.09,.123],[-.086,.103],[-.173,.096],[-.242,.076],[-.255,.034],[.035,.032]]),n([[-.031,-.052],[-.181,-.082],[-.246,-.042],[-.159,-.014]]),n([[-.24,.031],[-.414,.075],[-.463,.068],[-.484,.055],[-.501,.02],[-.498,-.033],[-.478,-.064],[-.436,-.072],[-.239,-.026]]),n([[.251,.006,.054],[.182,.005,.094],[.11,-.014,.122],[.119,-.049,.117],[.178,-.052,.062]],!0),n([[.165,-.061,.035],[.106,-.102,.073],[.083,-.101,.061],[.121,-.069,.029]],!0,6)):(o([[.5,-.009,-.018,.005],[.473,.011,-.036,.024],[.407,.054,-.063,.042],[.305,.089,-.08,.065],[.139,.117,-.098,.079],[.011,.103,-.081,.068],[-.137,.065,-.052,.042],[-.248,.031,-.022,.022],[-.318,.028,-.02,.005]],0,14),d(.373,.02,.05,.029),n([[.224,.084],[.111,.162],[.035,.146],[-.113,.115],[-.166,.092],[-.206,.043],[-.069,.031]]),n([[-.04,-.064],[-.128,-.096],[-.192,-.076],[-.219,-.036],[-.115,-.034]]),n([[-.268,.028],[-.404,.104],[-.5,.132],[-.426,.059],[-.398,.001],[-.424,-.053],[-.491,-.119],[-.425,-.098],[-.268,-.022]]),n([[.214,-.012,.061],[.094,-.04,.112],[.023,-.063,.121],[.17,-.051,.06]],!0),n([[.151,-.068,.028],[.078,-.119,.078],[.057,-.121,.057],[.104,-.073,.02]],!0,6));let r=1/0,h=-1/0;for(let b=0;b<t.length;b+=3)r=Math.min(r,t[b]),h=Math.max(h,t[b]);for(let b=0;b<t.length;b++)t[b]/=h-r;let A=new at;return A.setAttribute("position",new J0(t,3)),A.setAttribute("part",new J0(e,1)),A.setAttribute("rim",new J0(i,1)),A.setIndex($),A.computeVertexNormals(),A}var vT={clown:`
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
  `,leopard:Fn("leopard"),rockfish:`
    vec3 c=mix(vec3(.535,.606,.593),vec3(.04,.097,.133),smoothstep(-.132,.103,p.y));
    float blotch=noise1d(p.xy*22.+variation)+.31*noise1d(p.xy*56.);
    c*=.55+.56*smoothstep(.44,.76,blotch);
    float bars=min(abs(p.y-.046-.43*(p.x-.389)),abs(p.y-.046-1.029*(p.x-.389)));
    c*=1.-.56*smoothstep(.204,.271,p.x)*(1.-smoothstep(.005,.026,bars));

    if(id>.5) c=vec3(.115,.208,.215)*(.68+.48*blotch);`,wrasse:`
    vec3 c=mix(vec3(.98,.63,.216),vec3(.93,.162,.043),smoothstep(-.073,.035,p.y));
    c*=.915+.084*cos(147.*p.x+sin(219.*p.y)*.83);
    if(id>.5) c*=.83;
    c=mix(vec3(.029,.019,.015),c,smoothstep(.059,.07,length(vec2(p.x+.346,p.y*1.29))));`,shark:Fn("shark"),turtle:`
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
    if(id>.5) c=abs(p.y)>.103&&p.x<-.32?vec3(.04,.062,.08):vec3(.31,.46,.475);`};function B4(U,t,e=!1){let $=t==="shark"||t==="leopard",i=t==="turtle",a=`
      attribute float part;
      attribute float feeding;
      attribute float rim;
      attribute float stroke;
      ${t==="shark"?"attribute float headStroke;":""}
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
      ${$?D4(t):i?`
        ${a4}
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
        float bend=${t==="clown"?".236":".194"}*flex;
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
          posed.y+=gap*feeding*clamp((position.y+${t==="grunt"?".0205":t==="rockfish"?"-.008":t==="hind"?".0025":".009"})*384.,-1.,1.)*.011;
          posed.z+=position.z*gill*.084*feeding;
          posed.x+=max(0.,position.x-.404)*feeding*.17;
        }
      `}
    `,s=U.vertexShader;U.vertexShader=a+(e?s.replace("#include <begin_vertex>",_+`
vec3 transformed=posed;`):s.replace("#include <beginnormal_vertex>",_).replace("#include <begin_vertex>","vec3 transformed=posed;"))}function p4(U){let t=new ba({depthPacking:ko,side:Bt});return t.customProgramCacheKey=()=>U+"Depth",t.onBeforeCompile=e=>B4(e,U,!0),t}function I4(U){let t=U==="shark"||U==="leopard",e=new V_({shininess:t?10:21,specular:t?2239276:U==="turtle"?2695958:3098190,side:Bt});return e.customProgramCacheKey=()=>U,e.onBeforeCompile=$=>{let i=U==="turtle";B4($,U),$.fragmentShader=`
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
      ${vT[U]}
      c*=mix(vec3(.845,.884,.902),vec3(1.04,1.02,.993),variation);
      ${t||i?"":h4(U)}
      ${t||i?"":"if(id==4.)c=vec3(.037,.013,.011);"}
      if(id>2.9 && id<3.95) {
        vec3 iris=${U==="clown"?"vec3(.492,.12,.017)":t?"vec3(.077,.085,.058)":"vec3(.22,.171,.072)"};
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
      ${i||t?"":`
        float fresnel=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float pearl=pow(fresnel,3.)*(.61+.39*noise1d(p.xy*84.));
        outgoingLight+=vec3(.025,.074,.09)*pearl;
      `}
      #include <opaque_fragment>
    `)},e}var{sin:Gt,cos:Qt,atan2:Rn,hypot:tU,PI:QU}=Math,ue=(U,t)=>Math.max(-t,Math.min(t,U)),O4=U=>Rn(Gt(U),Qt(U));function yT(U,t,e,$,i,a){if(e<U.ready)return;if(!U.target&&U.alarm<.2){let d=1.9;for(let r of t.all){let h=r.x-U.x,A=r.z-U.z,b=tU(h,A,r.y-U.y);if(b>=d||h*Qt(U.heading)+A*Gt(U.heading)<.2*b)continue;let l=!0;for(let H=1;H<6;H++){let T=H/6;if($(U.x+T*h,U.z+T*A)+U.y+T*(r.y-U.y)<.11){l=!1;break}}l&&(d=b,U.target=r)}if(!U.target){U.ready=e+.7;return}i.pursuits++,U.until=e+2.3}let _=U.target;if(!_)return;if(!t.all.includes(_)){U.target=null,U.ready=e+49+a()*90;return}let s=.5*U.length,c=s*Qt(U.pitch),o=tU(_.x-U.x-c*Qt(U.heading),_.y-U.y-s*Gt(U.pitch),_.z-U.z-c*Gt(U.heading));o<.149&&kn(U,e,i);let n=o<.052;n&&(t.all.splice(t.all.indexOf(_),1),_.school.members.splice(_.school.members.indexOf(_),1),t.mesh.count=t.all.length,i.captures++),(n||U.alarm>.38||e>U.until)&&(U.target=null,U.ready=e+(n?135:49)+a()*90)}function zT(U,t,e,$,i){let a=570+$()*890,_,s=0,c=[...e.values()].flatMap(d=>d.all).filter(d=>d.length>.13&&d.length<.6);function o(){_&&(U.remove(_),_.geometry.dispose(),_.material.dispose(),_=void 0)}function n(d,r,h){if(r>=a&&c.length){let b=c[Math.floor($()*c.length)],l=new at;l.setAttribute("position",new J0([0,0,0,.003,-.004,.002,-.002,-.009,0],3)),_=new xi(l,new L$({size:.006,color:8413501,transparent:!0,depthWrite:!1})),_.position.set(b.x-.07*b.length*Qt(b.heading),b.y-.14*b.length,b.z-.07*b.length*Gt(b.heading)),U.add(_),s=0,a=r+780+$()*950,i.detritus++}if(!_)return;s+=d;let A=_.position;A.x+=h.x*d,A.z+=h.z*d,A.y-=d*.026,_.scale.setScalar(1+.21*s),_.material.opacity=.65-.065*s,(s>=10||A.y<=-t(A.x,A.z))&&o()}return{update:n,clear:o}}function K4(U,t,e){let $=t.id==="wreck",i=t.id==="hole",a=t.id==="kelp",_=2087,s=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296,c=new Map,o=[],n={pursuits:0,captures:0,detritus:0,surfaceVisits:0,browses:0,darts:0,alerts:0,bites:0,cleaning:0},d=(D,I,p,G,m,f,F=1,w=!1)=>{let k=Oe[D],j={x:p,z:m,depth:G,radius:f,dir:F,members:[],kind:D};j.route=c4(j,o.length),o.push(j),c.has(D)||c.set(D,{all:[]});let J=c.get(D).all,e0=k.length*1.47;for(let i0=0;i0<I;i0++){let A0=w&&i0===0,R=i0%2===0?-1:1,v=D==="clown",C=v?R*f*.36:A0?0:e0*R*(.98+s())*(1+i0*.117),W=v?f*.16:A0?0:(s()-.55)*e0*(1.71+Math.sqrt(I)*.7),y=v?i0===0?.129:.068:A0?0:(s()-.5)*e0*(1.42+Math.sqrt(I)*.35),z=D==="turtle"?.26:D==="fusilier"?.29:.34,n0=k.length*(v?i0===0?1:.71:A0?1:.74+s()*z),_0={school:j,x:p+C,z:m+W,y:Math.max(-G+y,-e(p+C,m+W)+n0*.54),sx:C,sy:y,sz:W,length:n0,heading:F>0?QU-(A0?D==="turtle"?.63:.36:s()*.24):-.167,pitch:D==="turtle"?-.115:0,roll:D==="turtle"?-.57:D==="shark"||D==="leopard"?-.15:0,speed:k.speed,phase:A0?.48:s()*QU*2,rate:k.frequency*(A0?1:.8+s()*.35),alarm:0,angular:0,flex:1,cadence:1,variation:s(),ready:6+J.length*23+s()*13,target:null};_0.stroke=_0.phase,_0.nextFeed=(D==="turtle"?5:1)+_0.variation*5,_0.coast=0,_0.beats=.53+_0.variation*2.7,(D==="shark"||D==="leopard")&&(_0.heading=F>0?QU-.27:-.19,_0.speed*=_0.length/k.length,_0.headStroke=_0.phase+1.2),v&&(_0.heading=i0===0?.19:QU-.23),D==="turtle"&&(_0.nextBreath=145+_0.variation*670),j.members.push(_0),J.push(_0)}},{x:r=0,z:h=0,depth:A=5}=t.spawn||{};if(t.id==="anemone"){for(let{x:D,z:I,r:p}of Ie)d("clown",2,D,e(D,I)-.65*p,I,p);for(let[D,I,p]of[[1.31,-4.2,1],[-3.34,-8.47,-1],[5.84,-12.64,1],[-6.31,3.1,1]]){let G=e(D,I);d("anthias",21,D,G-1.12,I,.76,p),d("hind",1,D+.89*p,G-.49,I-.25,.97,p,!0)}}else if(a)d("leopard",1,r+1.52,A+.65,h-3.95,5.72,1,!0),d("wrasse",18,r-1.86,A-.22,h-3.92,3.61,-1),d("wrasse",16,r+4.95,A+1.73,h-9.65,2.85),d("rockfish",15,r-.91,A+.74,h-7.06,3.34),d("rockfish",13,-5.87,6.16,6.4,4.12,-1),d("rockfish",11,7.47,4.12,-17.7,2.6),d("wrasse",14,-5.34,8.7,-12.4,3.16,-1);else{d($?"batfish":i?"shark":"turtle",$?3:1,r+1.52,A+.65,h-3.95,i?8:3.3,1,!0);let D=$?"fusilier":"grunt",I=$?"batfish":"angel";d(D,24,r-1.47,A+.07,h-6.1,4.2,-1),d(D,18,r+3.25,A+2.83,h-14,5.1),d(I,2,r-1.66,A+1.35,h-3.3,2.46,-1),d(I,3,r+4.4,A+3.45,h-9.42,2.8),d(D,15,r-8.55,A+3.56,h+5.2,3.61,-1),i?(d("shark",1,8.65,19.52,-13.7,8.9,-1),d("shark",1,10.4,28.7,4.67,6),d(D,21,7.9,15,-4.4,3.61,-1)):$?(d(D,23,-11.96,24.55,-17.68,3),d(D,19,1.68,16.9,-27.6,5.27),d(I,4,5.3,16,-17.4,5.41)):(d(D,23,7.42,5.64,8.47,4),d(I,2,-6.17,5.62,-12.36,3),d("turtle",1,-11,5.4,-14.7,3.4,-1))}for(let[D,I]of c){let p=T4(D);I.stroke=new ae(new Float32Array(I.all.length),1),p.setAttribute("stroke",I.stroke.setUsage(kU)),D==="turtle"&&(I.paddle=new ae(new Float32Array(4*I.all.length),4),p.setAttribute("paddle",I.paddle.setUsage(kU))),Oe[D].headFrequency&&(I.headStroke=new ae(new Float32Array(I.all.length),1),p.setAttribute("headStroke",I.headStroke.setUsage(kU))),I.feeding=new ae(new Float32Array(I.all.length),1),p.setAttribute("feeding",I.feeding.setUsage(kU)),I.action=new ae(new Float32Array(4*I.all.length),4),p.setAttribute("action",I.action.setUsage(kU)),I.mesh=new sU(p,I4(D),I.all.length),I.mesh.instanceMatrix.setUsage(kU),I.mesh.frustumCulled=!1,I.mesh.name=D,I.mesh.receiveShadow=!0,Oe[D].length>.3&&(I.mesh.castShadow=!0,I.mesh.customDepthMaterial=p4(D)),U.add(I.mesh)}let b=[];a&&U.traverse(D=>{D.isLOD&&D.levels.length===3&&b.push(D.getWorldPosition(new g))});let l=zT(U,e,c,s,n),H=c.get("hind")?.all,T=c.get("rockfish")?.all,B=c.get("shark")?.all||c.get("leopard")?.all,P=new ot,K=0;function O(D,I,p,G,m,f){let F=D.school,w=F.current,k=F.kind==="shark"||F.kind==="leopard",j=F.kind==="turtle",J=F.kind==="clown",e0=F.kind==="hind",i0=F.kind==="anthias",A0=e(D.x,D.z),R=J?.054:e0?.186:i0?.24:j?.31*D.length:F.kind==="angel"?.22:k?.333*D.length:$?.42:a?.51:.61,v=D.x-m.x,C=D.y+m.depth,W=D.z-m.z,y=Math.max(.01,tU(v,C,W)),z=f*Math.max(0,1-y/5),n0=Math.max(0,((m.vx||0)*v-(m.vd||0)*C+(m.vz||0)*W)/y),_0=1.52*(m.effort||0)+.74*(m.kick||0)+.78*n0+.082*(m.exhale||0),H0=(J?.62:k?.95:1.39)+.92*D.length+1.8*z+_0,d0=Math.max(0,1-y/H0);D.alarm=Math.max(d0,D.alarm*Math.exp(-p*(J?.53:.97))),d4(D,G,e,n,T);let b0=F.route,Q0=b0.velocity/I.speed,u=F.kind==="leopard"?.82+.098*Qt(.117*G):e0?.89:0,Ut=k?.33*Gt(G*.174+D.phase):.085*Gt(.47*G+D.phase),g0=-(1-u)*F.depth+u*(-A0+R+.281)+Ut+D.sy,k0=b0.x+D.sx-D.x,S0=b0.z+D.sz-D.z,Y0=k?.36:i0?1.83:.87,P0=Qt(b0.heading)*Q0+ue(k0*Y0,1.56),L=Gt(b0.heading)*Q0+ue(S0*Y0,1.56),S=ue((g0-D.y)*.87,k?.43:1.44),q=tU(k0,S0),t0=!k&&b0.hold>0,U0=k?.96+.106*Gt(.59*G+D.phase)+ue((q-.71)*.095,.19):Q0+ue((q-.23)*.65,.61);if(D.food){let p0=D.food,dt=tU(p0.x-D.x,p0.z-D.z,p0.y-D.y),ht=p0.bottom?.59:p0.client?1.43:2.26;P0=(p0.x-D.x)*ht/I.speed,L=(p0.z-D.z)*ht/I.speed,S=(p0.y-D.y)*ht/I.speed,U0=p0.bottom?Math.max(.13,Math.min(1.02,dt-.23*D.length)):Math.min(2.35,dt*ht/I.speed),p0.bottom&&dt<.79*D.length&&(S-=.31+.29*Gt(G*4.9+D.phase),p0.until=Math.min(p0.until,G+1.72))}if(G>D.beats&&(!j||D.stroke>5&&D.stroke<5.68)){let p0=k?.21:j?3.2:e0?1.29:.48;D.coast=G+p0*(.5+b0.rnd()),D.beats=D.coast+(.61+b0.rnd()*2.14)*(k?2:j?1.6:1)}if(e0&&(U0*=.79),J){let p0=Math.min(1,2.16*D.alarm);if(!D.watch||G>=D.watch.until){let Kt=2*QU*b0.rnd();D.watch={until:G+.48+1.55*b0.rnd(),x:Qt(Kt),z:Gt(Kt),raise:.116*(b0.rnd()-.5)}}let dt=F.radius*(.51-.39*p0),ht=(1-p0)*(D.sy+D.watch.raise)-.037*p0;P0=F.x+dt*D.watch.x+.39*D.sx-D.x,L=F.z+.75*dt*D.watch.z-D.z,S=1.47*(-F.depth+ht-D.y),U0=Math.min(2.47,tU(P0,L,S)*6.8),P0*=4.1,L*=4.1,S*=4.1}else if(d0>0){let p0=d0*(k?4.21:11)/y;P0+=p0*v,S+=p0*(C+.45*z),L+=p0*W}let Q=0,o0=0,$0=0;for(let p0 of F.members){if(p0===D)continue;let dt=D.x-p0.x,ht=D.z-p0.z,Kt=D.y-p0.y,kt=dt*dt+ht*ht+Kt*Kt;if(kt>3.5)continue;Q++,o0+=Qt(p0.heading),$0+=Gt(p0.heading);let Wt=(J?1.19:1.78)*.5*(D.length+p0.length);if(kt<Wt*Wt){let Mt=(Wt/Math.sqrt(kt+1e-4)-1)/D.length;P0+=dt*Mt,S+=Kt*Mt,L+=ht*Mt}}if(!J){if(Q){let p0=D.food?.08:t0?.19:.49;P0+=p0*o0/Q,L+=p0*$0/Q}if(!k&&B)for(let p0 of B){let dt=D.x-p0.x,ht=D.z-p0.z,Kt=D.y-p0.y,kt=dt*Qt(p0.heading)+ht*Gt(p0.heading),Wt=ue(kt,.4*p0.length),Mt=dt-Wt*Qt(p0.heading),Ge=ht-Wt*Gt(p0.heading),qi=Kt-Wt*Gt(p0.pitch),ji=tU(Mt,qi,Ge),Qa=p0.length*(kt>.12?1.08:.56);if(ji>=Qa)continue;let Zi=1-ji/Qa,X=5.7*Zi/Math.max(.05,ji);P0+=Mt*X,S+=qi*X,L+=Ge*X,.72*Zi>.19&&D.alarm<=.19&&n.alerts++,D.alarm=Math.max(D.alarm,.72*Zi)}if(i0)for(let p0 of H){let dt=D.x-p0.x,ht=D.z-p0.z,Kt=D.y-p0.y,kt=tU(dt,Kt,ht),Wt=p0.target?.89:.41;if(kt>Wt)continue;let Mt=1-kt/Wt,Ge=9*Mt/Math.max(.01,kt);P0+=dt*Ge,S+=Kt*Ge,L+=ht*Ge,D.alarm=Math.max(D.alarm,Mt)}if(U0=Math.max(0,U0)+D.alarm*(k?1.11:3.22),D.target){let p0=D.target,dt=Math.min(.41,tU(p0.x-D.x,p0.z-D.z)/.85);P0=5*(p0.x-D.x+dt*p0.speed*Qt(p0.heading)),L=5*(p0.z-D.z+dt*p0.speed*Gt(p0.heading)),S=6*(p0.y-D.y+dt*p0.speed*Gt(p0.pitch)),U0=4.4}}let c0=J?.22:e0?.48:.78,F0=w.x*c0,s0=w.z*c0,B0=(w.y||0)*c0,O0=c0/I.speed;P0-=F.driftX*O0,L-=F.driftZ*O0,t0&&!D.food&&!D.target&&D.alarm<.18&&(U0=Math.min(1.35,tU(P0,S,L))),G<D.coast&&!D.target&&!J&&D.alarm<.07&&!D.food&&(U0*=k?.46:j?0:t0?.62:.08);let x0=Gt(D.heading),r0=Qt(D.heading),G0=D.length*.74+1.07*D.speed;if(a){let p0=D.x+r0*G0*.51,dt=D.z+x0*G0*.51,ht=k?1.56:.72;for(let Kt of b){let kt=p0-Kt.x,Wt=dt-Kt.z,Mt=kt*kt+Wt*Wt;if(Mt>ht*ht)continue;let Ge=3.9*(1/Math.sqrt(.001+Mt)-1/ht);P0+=kt*Ge,L+=Wt*Ge}}let L0=e(D.x+r0*G0,D.z+x0*G0),M0=J?.008:e0||D.food?.bottom?.059:.27,E=-D.y+R+M0-L0;if(E>0){let p0=e(D.x+(r0+x0)*G0*.71,D.z+(x0-r0)*G0*.71),dt=e(D.x+(r0-x0)*G0*.71,D.z+(x0+r0)*G0*.71),ht=ue(p0-dt,1.6),Kt=Math.min(1,E/(k?.95:.24));S+=Kt*(k?1.06:1.94),P0+=Kt*(x0*ht-r0*.72),L-=Kt*(r0*ht+x0*.72),U0=Math.max(.84*Kt,U0)}let Y=D.y>-(1.4+Ne(t))?Fe(t,D.x,D.z,G):0;j&&G>=D.nextBreath?(D.breathUntil===void 0&&D.y>=Y-.31*D.length&&(n.surfaceVisits++,D.breathUntil=G+37+27*s()),D.breathUntil!==void 0&&G>=D.breathUntil?(D.nextBreath=G+60*(19+7*s()),D.breathUntil=void 0):(S=3.2,U0=D.breathUntil?.18:1.23)):D.y>Math.min(0,Y)-.91&&(S-=1.62);let T0=(k?Math.min(1,.24+.83*D.speed/I.speed):1)*I.turn*(1+D.alarm+(D.target?.83:0)),D0=ue(O4(Rn(L,P0)-D.heading)*(J?7:k?1.37:3.42),T0);D.angular+=(D0-D.angular)*-Math.expm1(-p*(J?13:k?2.51:3.6+1.45*I.turn)),D.heading=O4(D.heading+D.angular*p);let E0=D.breathUntil?.33+.14*Qt(1.17*G):ue(Rn(S,Math.max(.12,tU(P0,L))),J?.96:k?.38:.75);D.pitch+=ue((E0-D.pitch)*(J?8:k?1.21:3),J?4.1:k?.29:1.73)*p,D.roll+=(ue(D.angular*(k?.293:.102),.42)-D.roll)*-Math.expm1(-p*(k?2:4));let bt=_4(D,I,U0,p),Ct=bt*Qt(D.pitch),$t=D.x+Qt(D.heading)*Ct+F0*p,ne=D.z+Gt(D.heading)*Ct+s0*p,Se=e($t,ne),h$=D.y+Gt(D.pitch)*bt+B0*p;if(D.breathUntil){let p0=Y-(.236-.029*Qt(1.17*G))*D.length;h$+=(p0-h$)*-Math.expm1(-p*6)}Se+h$>R-.008||Se>=A0?(D.x=$t,D.z=ne):D.speed*=Math.exp(-3*p);let Ja=j?Y-.18*D.length:Math.min(0,Y)-.73;D.y=Math.max(-e(D.x,D.z)+R,Math.min(Ja,h$)),r4(D,G,n)}function x(D,I,p,G={x:0,z:0},m=0){let f=Math.ceil(D/.1),F=f>0?D/f:0;for(let w=0;w<f;w++){K+=F;for(let k of o){let j=k.members[0];if(!j)continue;o4(k,F,e),k.current=c$(t,j.x,j.z,Math.max(0,-j.y),K);let J=-Math.expm1(-F*.69);k.driftX=(k.driftX??k.current.x)*(1-J)+J*k.current.x,k.driftZ=(k.driftZ??k.current.z)*(1-J)+J*k.current.z}if(H)for(let k of H)yT(k,c.get("anthias"),K,e,n,s);l.update(F,K,G);for(let[k,j]of c)for(let J of j.all)O(J,Oe[k],F,K,p,m)}for(let[w,k]of c){let j=Oe[w],J=w==="shark"||w==="leopard";for(let e0=0;e0<k.all.length;e0++){let i0=k.all[e0],A0=K>0?i0.stroke:(i0.phase+I*i0.rate*2*QU)%(2*QU),R=Gt((K||I)*(2.9+i0.rate*2.8)+i0.phase);k.stroke.setX(e0,A0),k.paddle&&Bs(A0,k.paddle.array.subarray(e0*4,e0*4+4)),k.headStroke&&k.headStroke.setX(e0,K>0?i0.headStroke:(i0.headStroke+I*i0.rate*2*QU*j.headFrequency/j.frequency)%(2*QU)),k.feeding.setX(e0,n4(i0,K)),k.action.setXYZW(e0,i0.flex,ue(i0.angular/j.turn,1),i0.variation,R),P.position.set(i0.x,i0.y,i0.z),P.rotation.set(i0.roll+.017*i0.flex*Qt(A0),-i0.heading+(J?0:.016*i0.flex*Gt(A0)),i0.pitch,"YZX"),P.scale.setScalar(i0.length),P.updateMatrix(),k.mesh.setMatrixAt(e0,P.matrix)}k.mesh.instanceMatrix.needsUpdate=!0,k.stroke.needsUpdate=!0,k.paddle&&(k.paddle.needsUpdate=!0),k.headStroke&&(k.headStroke.needsUpdate=!0),k.feeding.needsUpdate=!0,k.action.needsUpdate=!0}}return x(0,0),{update:x,events:n,dispose(){l.clear();for(let{mesh:D}of c.values())U.remove(D),D.dispose(),D.geometry.dispose(),D.customDepthMaterial?.dispose(),D.material.dispose();c.clear()}}}var tB=`
 attribute vec3 center;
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
  alpha*=1.-smoothstep(-.008,-.001,aperture);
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
   diameter=sqrt(solid*solid+7.6+coc*coc);
   float coverage=solid/diameter;
   float focus=coverage*smoothstep(.18,.76,z);
   spin*=.54;
   float face=.5+.5*sin(spin+seed*23.);
   vec2 sky=(center.xz-vec2(.38,-.35)*center.y)*.093+vec2(.012,-.008)*t;
   vec2 shade=texture2D(surface,sky).gb;
   float shaft=smoothstep(.34,.78,dot(shade,vec2(.72,.28)));
   float forward=max(0.,dot(r,vec3(.3375,.8882,-.3108))/d);
   float scatter=ambient*(.54+.94*shaft+1.48*pow(forward,4.));
   float pigment=fract(seed*17.27);
   vec3 matter=mix(vec3(.31,.52,.47),vec3(1.,.99,.85),pigment);
   if(pigment<.14) matter=vec3(.038,.08,.05);
   // Light reaching the mask depends on both the illumination depth
   // and the travel back through the site's coloured water.
   vec3 transmission=exp(-extinction*d/vis);
   vec3 lit=matter*scatter*exp(min(0.,center.y)*vec3(.081,.021,.013));
   lit+=beam*(matter*.86+vec3(.24,.3,.32))*(1.+haze);
   flake=vec4(mix(waterTint,lit,transmission),focus);
   float profile=coverage*(1.06-.15*coverage)*(.55+.63*face);
   alpha*=profile*(.91+.37*shaft+.58*beam+.23*forward);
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
 }`,eB=`
 uniform sampler2D depthMap,waveDepth,surface;
 uniform vec2 resolution;
 uniform float near,far,ambient,t,lamp;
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
   float core=.53*f;
   alpha*=(1.-smoothstep(core,1.,shape))*smoothstep(.0,.03,dz);
   color=flake.rgb;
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
  gl_FragColor=vec4(typ<.5?color:color*ambient,min(.96,alpha));
  #include <colorspace_fragment>
 }`;function UB(U,t,e){let $=new Y_;$.setIndex([0,1,2,2,3,0]),$.setAttribute("position",new J0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));for(let[s,c]of Object.entries(t)){let o=new ae(c,s==="center"?3:1);["center","size","strength"].includes(s)&&o.setUsage(kU),$.setAttribute(s,o)}$.instanceCount=e;let i={resolution:{value:new u0},t:{value:0},vis:{value:25},lamp:{value:0},ambient:{value:1},near:{value:.055},far:{value:110},depthMap:{value:null},waveDepth:{value:null},surface:{value:null},haze:{value:0},slope:{value:new u0},eyeHeight:{value:0},waterTint:{value:null},extinction:{value:null}},a=new wt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:tB,fragmentShader:eB}),_=new z0($,a);return _.layers.set(1),_.frustumCulled=!1,_.onBeforeRender=(s,c,o)=>{s.getDrawingBufferSize(i.resolution.value);for(let n of["depthMap","waveDepth","near","far","surface","slope","eyeHeight","waterTint","extinction"])i[n].value=o.userData.optics[n].value},U.add(_),_}var{sin:WU,cos:hU,abs:Os,max:Q$,min:gn,exp:un}=Math,x4=1680,S4=1400,En=(U,t)=>U>t||U<-t?U-2*t*Math.floor((U+t)/(2*t)):U,$B=mt.reduce((U,t)=>U+t.a,0);function Jn(U,t,e,$,i){let a=U[t]*(1-e)+U[t+1]*e,_=U[t+7]*(1-e)+U[t+8]*e,s=U[t+49]*(1-e)+U[t+50]*e,c=U[t+56]*(1-e)+U[t+57]*e;return(a*(1-$)+_*$)*(1-i)+(s*(1-$)+c*$)*i}function G4(U,t,e=(a,_)=>Ri(t,a,_),$,i){let a=Tt(841),_=_t(t.particles??1,0,2),s=2*Math.round(1920*_),c=s+2*Math.round(2950*_),o=c+2*Math.round(2550*_),n=o+S4,d=n+x4,r=new Float32Array(d*3),h=new Float32Array(d),A=new Float32Array(d),b=new Float32Array(d),l=new Float32Array(d),H=new Float32Array(d),T=new Float32Array(d),B=new Float32Array(d),P=new Float32Array(d),K=new Float32Array(d),O=new Float32Array(d),x=new Float32Array(343),D=new Float32Array(343),I=new Float32Array(343),p=new Float32Array(d),G=new Float32Array(d),m=new Float32Array(o),f;function F(){let R=_t(t.particleDensity??1,0,2);if(f!==R){f=R;for(let[v,C]of[[0,s],[s,c],[c,o]]){let W=v+Math.round((C-v)*R*.5);A.set(m.subarray(v,W),v),A.fill(0,W,C)}}}for(let R=0;R<d;R++){let v=l[R]=a();if(R<o){let C=H[R]=R<s?1.55:R<c?4.6:11.5,W=R*3;R%13>8&&H[R-1]===C?(r[W]=r[W-3]+C*(a()-.5)*.13,r[W+1]=r[W-2]+C*(a()-.5)*.047,r[W+2]=r[W-1]+C*(a()-.5)*.12):(r[W]=t.spawn.x+C*(2*a()-1),r[W+1]=-t.spawn.depth+C*(2*a()-1),r[W+2]=t.spawn.z+C*(2*a()-1)),h[R]=(.00157+.00178*a()+.0045*a()**5)*(R<s?1:R<c?1.89:2.67),m[R]=.235+.297*a()**2}else R<n?(b[R]=R%5===0?2:3,H[R]=10):(b[R]=1,H[R]=8,B[R]=.0011+.005*v*v+.012*v**8)}F();let w=UB(U,{center:r,size:h,strength:A,kind:b,seed:l,reach:H},d),k=w.material.uniforms,j=0,J=0,e0=0,i0=0,A0=0;return(R,v,C,W,y,z,n0,_0=!1)=>{let H0=C.eyeY??-C.depth,d0=C.bodyYaw??C.yaw,b0=C.bodyPitch??C.pitch,Q0=WU(d0),u=-hU(d0),Ut=z&&C.kick||0,g0=C.x-Q0*1.23*hU(b0),k0=C.z-u*1.23*hU(b0),S0=-C.depth-.14-1.23*WU(b0),Y0=z&&C.speed||0;F(),k.t.value=v,k.vis.value=C$(t,C.depth),k.lamp.value=_0?1:0,k.ambient.value=un(-C.depth*.045)*(1-.46*FU(t)),w.visible=H0<Fe(t,C.x,C.z,v)+.12;let P0=z&&C.submerged!==!1&&C.exhale||0,L=z&&C.ventRate||0;for(j+=R*(P0+L)*396;j>=1;){j--;let Q=n+e0++%x4,o0=3*Q,$0=a()*(P0+L)<L,c0=$0||a()<.5+.28*WU(v*12.8+.7*WU(v*5))?-1:1,F0=WU(22*v+c0*2.1+hU(v*9.7)),s0=$0?d0:C.yaw,B0=$0?-.15:.127+.062*a()+.022*F0,O0=c0*($0?.25:.079+.046*a()),x0=WU(s0),r0=-hU(s0);r[o0]=C.x+x0*B0-r0*O0,r[o0+1]=H0-($0?.18:.105)+.028*(a()-.5),r[o0+2]=C.z+r0*B0+x0*O0;let G0=c0*(.18+.28*a()+.115*F0),L0=.17*hU(12.1*v-c0)-.037;P[Q]=-r0*G0+.38*C.vx+x0*L0,O[Q]=x0*G0+.38*C.vz+r0*L0,K[Q]=.1+a()*.21+.065*F0,G[Q]=C.depth,T[Q]=.001}if(Ut>.005&&C.clearance<3.4){let Q=(C.kickPhase??0)<.5?-1:1,o0=g0-u*.19*Q,$0=k0+Q0*.19*Q,c0=-e(o0,$0),F0=S0-c0,s0=i?i(o0,$0):+(ze(t,o0,$0)+c0<.2);if(F0<1.34&&F0>-.55&&s0>0){let B0=_t((1.34-F0)/.98,0,1);for(R>0&&$?.(o0,$0,-Q0,-u,Ut*B0,R),J+=R*410*Ut*B0*s0;J>=1;){J--;let O0=o+i0++%S4,x0=3*O0,r0=l[O0],G0=o0+.48*(a()-.5),L0=$0+.48*(a()-.5);if(p[O0]=-e(G0,L0),Os(p[O0]-c0)>.29){T[O0]=A[O0]=0;continue}r[x0]=G0,r[x0+1]=p[O0]+.025+.055*a(),r[x0+2]=L0;let M0=(a()-.5)*1.37+Q*.18,E=(.13+.76*a())*B0;P[O0]=-Q0*E-u*M0,O[O0]=-u*E+Q0*M0,K[O0]=(.44+1.04*r0)*(.65+.35*Ut)*B0,T[O0]=.001}}}let S=0;if(R>0){let Q=0;for(let o0=-12;o0<=12;o0+=4)for(let $0=-12;$0<=12;$0+=4)for(let c0=-12;c0<=12;c0+=4){let F0=c$(t,C.x+c0,C.z+o0,Q$(0,-H0-$0),v);x[Q]=F0.x,D[Q]=F0.y||0,I[Q++]=F0.z}}let q=-$B*RU(t),t0=un(-2.7*R),U0=A0++%9;for(let Q=0;Q<d;Q++){if(Q<o?!A[Q]:!T[Q])continue;let o0=Q*3,$0=l[Q],c0=r[o0],F0=r[o0+1],s0=r[o0+2],B0=W.x,O0=W.y||0,x0=W.z;if(Q>=s){let G0=_t(3+(c0-C.x)*.25,0,5.9999),L0=_t(3+(F0-H0)*.25,0,5.9999),M0=_t(3+(s0-C.z)*.25,0,5.9999),E=G0|0,l0=L0|0,Y=M0|0,a0=E+l0*7+Y*49,T0=G0-E,D0=L0-l0,E0=M0-Y;B0=Jn(x,a0,T0,D0,E0),O0=Jn(D,a0,T0,D0,E0),x0=Jn(I,a0,T0,D0,E0)}if(Q<o){let G0=WU(v*.85+s0*.69+F0*.51+c0*.31),L0=H[Q];if((Y0>.04||Ut>.02)&&Os(F0-H0)<2.3&&Os(c0-C.x)<2.5&&Os(s0-C.z)<2.5){let M0=c0-C.x,E=F0-H0+.25,l0=s0-C.z,Y=Q$(0,1-(M0*M0+E*E+l0*l0)/.84)*Y0*4*R,a0=c0-g0,T0=F0-S0,D0=s0-k0,E0=Q$(0,1-(a0*a0+T0*T0+D0*D0)/1.08)*Ut*3.7*R;P[Q]+=Y*M0+E0*(a0-Q0*.82),K[Q]+=Y*E+E0*(T0-.34),O[Q]+=Y*l0+E0*(D0-u*.82)}P[Q]*=t0,K[Q]*=t0,O[Q]*=t0,r[o0]=C.x+En(c0-C.x+R*(B0+.017*G0+P[Q]),L0),r[o0+1]=H0+En(F0-H0+R*(O0+.026*G0-.009*$0+K[Q]),L0),r[o0+2]=C.z+En(s0-C.z+R*(x0+.019*hU(v*.48+c0*.92)+O[Q]),L0);continue}let r0=T[Q]+=R;if(b[Q]===1){let G0=r0*(6+5*$0)+Q,L0=.037+.099*$0*$0;r[o0]+=R*(B0+P[Q]+L0*WU(G0)),r[o0+2]+=R*(x0+O[Q]+L0*hU(G0*.87)),r[o0+1]+=R*(O0+K[Q]+.187+.199*$0+.047*hU(G0*.39)),P[Q]*=t0,O[Q]*=t0,K[Q]*=t0,h[Q]=B[Q]*Math.cbrt((10+G[Q])/(10+Q$(0,-F0))),A[Q]=_t(1.2-r0*.163,0,.94),r[o0+1]>=q&&r[o0+1]>=Fe(t,r[o0],r[o0+2],v)&&(A[Q]=0)}else{let G0=b[Q]===2,L0=G0?.029+.049*$0:.071+.166*$0,M0=un(-R*(G0?.98:1.62));r[o0]+=R*(B0+P[Q]+.077*WU(r0*1.4+Q)),r[o0+2]+=R*(x0+O[Q]+.074*hU(r0*1.7+Q)),r[o0+1]+=R*(K[Q]-L0),P[Q]*=M0,K[Q]*=M0,O[Q]*=M0,Q%9===U0&&(p[Q]=-e(r[o0],r[o0+2]));let E=_t((r[o0+1]-p[Q])/.085,0,1);if(G0){h[Q]=(.26+.73*$0)*gn(1.68,.21+r0*.86),A[Q]=E*.29*Q$(0,1-r0/14)**1.5;let l0=(C.x-c0)**2+(H0-F0)**2+(C.z-s0)**2;S+=A[Q]*Q$(0,1-l0/2.9)*.042}else h[Q]=.0035+.009*$0*$0,A[Q]=E*.79*Q$(0,1-r0/5)}A[Q]<=0&&(T[Q]=0,A[Q]=0)}for(let Q of["center","size","strength"])w.geometry.attributes[Q].needsUpdate=!0;return k.haze.value=gn(1,S),gn(1,S)}}function X4(U,t){let e=new G$;e.fog=new C_(27553,0);let $=new Li(16775398,2.25),i=new g(.38,1,-.35).multiplyScalar(32);$.castShadow=!0,$.shadow.mapSize.set(1024,1024),Object.assign($.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:74}),$.shadow.camera.updateProjectionMatrix(),$.shadow.normalBias=.018,$.shadow.bias=-18e-5,e.add($.target),e.add(new j_(13957887,6654616,1.83),$);let a=t4(e,U),_=(A,b)=>a.support(A,b,Ri(U,A,b)),s=U.id==="kelp"?e4(e,_):U.id==="wreck"?U4(e,_):U.id==="anemone"?vH(e,_):null,c=K4(e,U,_),o=G4(e,U,_,a.disturbBed,a.looseSand),n=0,d=0,r=qo(U.spawn);r.clearance=_(r.x,r.z)-r.depth;let h={d:r,site:U,haze:d,edge:!1,lamp:!1,flow:{x:0,z:0},floor:_};return h.surfaceStart=()=>{Object.assign(r,qo({...U.spawn,depth:0,pitch:0})),r.bcd+=2.4,r.initialBCDGas=r.bcdGas=r.bcd*r.pressure,r.buoyancy=2.4*1.025,r.surfaceY=r.heave=Fe(U,r.x,r.z,n),r.eyeY=r.surfaceY+.174,r.submersion=-.174,r.clearance=_(r.x,r.z)},h.tick=(A,b,l)=>{n+=A;let H=c$(U,r.x,r.z,r.depth,n);if(h.flow=H,l){OH(r,b,{current:H,floor:_,site:U,time:n,maxDepth:40},A);let B=r.x-U.spawn.x,P=r.z-U.spawn.z,K=Math.hypot(B,P);h.edge=K>=U.radius-.4||r.depth>=39.95}h.haze=d=o(A,n,r,H,b,l,t.renderer.domElement.height,h.lamp),a.update(r,n,H,A);let T=B=>Math.round(B*44)/44;$.target.position.set(T(r.x),-T(r.depth+2),T(r.z)),$.position.copy($.target.position).add(i),c.update(l?A:0,n,r,H,d),s?.update?.(n,H,r,U,A),t.draw(e,U,r,n,d,h.lamp,!l)},h.dispose=()=>{$.shadow.dispose(),c.dispose(),s?.dispose?.(),a.dispose(),e.traverse(A=>{A.geometry?.dispose(),A.material?.dispose(),A.isInstancedMesh&&A.dispose()})},h}var iB={reef:"keys",hole:"keys",anemone:"gardner",kelp:"pinos",wreck:"shelf"},aB=U=>Math.max(0,Math.min(1,U));function _B(U,t){let e=aB((U.submersion+.08)/.15),$=Math.exp(-Math.max(0,U.submersion)/7),i=Math.exp(-Math.max(0,U.clearance)/6),a=FU(t),_=Math.sqrt(Ne(t)/3.6),s=iB[t.id],c={kelp:.76,hole:.78,wreck:.84}[t.id]??1,o={[s]:[e*c*(.13+.25*i),1950+5300*i],waves:[e*_*(.06+.32*$),1100+3500*$]};return a&&(o.rain=[e*Math.sqrt(a)*(.06+.34*$),1250+6200*$]),t.weather==="storm"&&(o.storm=[e*_*(.17+.23*$),430+780*$]),{mix:o,wet:e,bed:s}}function sB(U,t){let e=t.getChannelData(0),$=t.sampleRate,i=Math.round(.12*$),a=Math.round(1.85*$),_=e.length-2*i-a;if(_<=a)throw new RangeError("Short hydrophone recording");let s=U.createBuffer(1,_,$),c=s.getChannelData(0);c.set(e.subarray(i,i+_));for(let o=0;o<a;o++){let n=Math.PI*.5*o/(a-1);c[o]=e[i+_+o]*Math.cos(n)+c[o]*Math.sin(n)}return s}async function Qn(U){if(U.startsWith("data:")){let e=atob(U.slice(U.indexOf(",")+1)),$=new Uint8Array(e.length);for(let i=0;i<e.length;i++)$[i]=e.charCodeAt(i);return $.buffer}let t=await fetch(U);if(!t.ok)throw new Error("HTTP "+t.status);return t.arrayBuffer()}function L4(U,t,e,$=t){let i=new Map;async function a(_,s){try{let c=await U.decodeAudioData(await Qn(e[_]));if(i.get(_)!==s)return;let o=U.createBufferSource(),n=U.createBiquadFilter(),d=U.createGain();o.buffer=sB(U,c),o.loop=!0,n.frequency.value=s.cutoff,n.Q.value=-3,d.gain.value=0;let r=_==="waves"||_==="rain"||_==="storm";o.connect(n).connect(d).connect(r?$:t),o.start(0,Math.random()*o.buffer.duration),o.onended=()=>{o.disconnect(),n.disconnect(),d.disconnect()},Object.assign(s,{source:o,gain:d.gain,frequency:n.frequency})}catch(c){console.warn("Hydrophone recording unavailable",_,c)}}return(_,s,c,o)=>{let{mix:n,wet:d,bed:r}=_B(_,s);for(let[h,A]of i)h in n||(i.delete(h),A.gain?.setTargetAtTime(0,o,.055),A.source?.stop(o+.4));for(let[h,[A,b]]of Object.entries(n)){if(!e[h])continue;let l=i.get(h);if(l)l.source&&(l.gain.setTargetAtTime(A,o,.065),l.frequency.setTargetAtTime(b,o,.14));else{let H={cutoff:b};i.set(h,H),a(h,H)}}i.get(r)?.source&&(c.deep*=.4,c.snaps=0),i.get("waves")?.source&&(c.surf*=1-.7*d),i.get("rain")?.source&&(c.rain*=1-.84*d)}}var Ks=U=>Math.max(0,Math.min(1,U)),{sin:W$,cos:Wn,PI:Mn,exp:Ca,sqrt:fa,random:se}=Math;function cB(U,t={}){let e=U.elapsed,$=FU(t),i=Ks((U.submersion+.08)/.15),a=1-i,_=Ca(-U.depth/4.5),s=.8+.12*W$(.77*e)+.08*W$(1.32*e+.4),c=.75+.25*W$(.26*e+.41*Wn(.7*e)),o=Math.min(1.3,Math.sqrt(Ne(t)/3.6)),n=Ks((.18-Math.abs(U.submersion))/.18)*Ks(Math.abs(U.surfaceY-U.heave)*4),d=fa(Math.min(2.8,U.inhale)),r=fa(Math.min(2,U.exhale)),h=Ks(U.speed)*(.6+.4*s);return{deep:i*(.023+.012*c+_*$*.021),current:i*(.006+.024*h),fins:(.32+.68*i)*.054*U.kick,regulator:.046*d*(.87+.13*W$(33*e)),intake:(.031+.011*a)*d,exhaust:(.034+.031*i)*r*(.8+.2*W$(41*e+Wn(23*e))),fill:.046*fa(U.fillRate),vent:.051*fa(U.ventRate),surf:(.012+.075*o)*s*(a+.55*_*i)+.039*n,wind:(.017+.059*$)*c*a,rain:$*(.064*a+.029*_*i)*s,bubbles:i*(U.exhale*11+U.ventRate*5),snaps:i*(t.id==="kelp"?.25:.95)*Ca(-U.clearance/7)}}var oB={deep:[104,.86,-.15,.21],current:[359,.7,.23,.11],fins:[177,1.2,0,.042],regulator:[750,1.8,-.07,.036],intake:[2310,.91,.1,.041],exhaust:[253,1.36,.12,.033],fill:[2990,1.12,-.48,.02],vent:[537,.84,-.43,.024],surf:[432,.58,-.31,.13],wind:[148,.65,.27,.15],rain:[3590,.74,.15,.08]};function m4(U,t){let e=U.sampleRate,$=U.createBuffer(2,Math.ceil(e*(t?.042:.17)),e),i=$.getChannelData(0),a=$.getChannelData(1),_=se();for(let s=0;s<(t?1:8);++s){let c=Math.floor(s*(.007+.006*se())*e),o=t?2100+1700*se():129+615*se()**2,n=t?.0025:.005+2.3/o,d=.5*Mn*(.73*_+.27*se()),r=Wn(d),h=W$(d);for(let A=c;A<i.length;++A){let b=(A-c)/e,l=b/n;if(l>6)break;let H=(1-Ca(-22*l))*Ca(-l),T=W$(2*Mn*o*b*(1+.063*l)),B=2*se()-1,P=H*(t?B+.2*T:.36*T+.11*B);i[A]+=r*P,a[A]+=h*P}}return $}function nB(U){let t=U.createGain(),e=U.createDynamicsCompressor();t.gain.value=0,e.threshold.value=-9,e.knee.value=7,e.ratio.value=8,e.attack.value=.003,e.release.value=.19,t.connect(e).connect(U.destination);let $=aH(U,t),i={deep:$.water,current:$.water,fins:$.fins,surf:$.waves,wind:$.water,rain:$.waves},a=U.createBuffer(1,U.sampleRate*5,U.sampleRate),_=a.getChannelData(0);for(let d=0;d<_.length;d++)_[d]=2*se()-1;let s=Object.entries(oB).map(([d,[r,h,A,b]])=>{let l=U.createBufferSource(),H=U.createBiquadFilter(),T=U.createStereoPanner(),B=U.createGain();return l.buffer=a,l.loop=!0,l.playbackRate.value=.94+.12*se(),T.pan.value=A,H.type="bandpass",H.frequency.value=r,H.Q.value=h,B.gain.value=0,l.connect(H).connect(T).connect(B).connect(i[d]||$.mouth),l.start(0,se()*a.duration),{key:d,gain:B.gain,tau:b,scale:fa(3*U.sampleRate*h/(Mn*r))}}),c=Array.from({length:12},()=>m4(U,!1)),o=Array.from({length:5},()=>m4(U,!0));function n(d,r,h){let A=U.createBufferSource(),b=U.createGain();A.buffer=d[Math.floor(se()*d.length)],A.playbackRate.value=.82+.38*se(),b.gain.value=h,A.connect(b).connect(d===o?$.reef:$.mouth),A.onended=()=>{A.disconnect(),b.disconnect()},A.start(r)}return{master:t,ears:$,channels:s,play:n,bubbles:c,snaps:o}}function f4(U,t){let e,$,i,a,_,s,c,o=!1,n=0,d=0,r=1;return{enable(h){if(h&&!e){let A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return;e=new A,$=nB(e),U&&(i=L4(e,$.ears.reef,U,$.ears.waves)),a=t?.(e,$.ears.mouth)}e&&(clearTimeout(_),o=h,s=e.currentTime,c=void 0,n=d=0,h?e.resume().catch(()=>{}):_=setTimeout(()=>e.suspend().catch(()=>{}),280),$.master.gain.setTargetAtTime(h?.73:0,s,.045))},tick(h,A,b){if(!o||e.state!=="running")return;let l=e.currentTime,H=Math.min(.25,Math.max(0,l-s));s=l,$.ears.tick(h,b,l);let T=cB(h,b);i?.(h,b,T,l),a?.tick(h,b,T,l,H),c==null&&(c=h.submerged),(c?h.submersion<-.04:h.submersion>.04)&&(c=!c,d=.11,n+=2),d*=Ca(-H/.27),T.surf+=d,T.rain+=d*.36;for(let{key:B,gain:P,tau:K,scale:O}of $.channels)P.setTargetAtTime(T[B]*O,l,K);for(n+=T.bubbles*H;n>=1;)$.play($.bubbles,l+se()*.046,.19+se()*.17),n--;r-=T.snaps*H,r<=0&&($.play($.snaps,l,.026+.059*se()),r=.17-Math.log(1-se()))}}}var C4="./pinos-7ITHK5IG.mp3";var k4="./keys-JMGU4XMP.mp3";var F4="./shelf-NLFAHQKD.mp3";var R4="./gardner-6LXVBP6C.mp3";var g4="./waves-NGH5W6MC.mp3";var u4="./rain-CRQI27WN.mp3";var E4="./storm-RU7XV24X.mp3";var J4={pinos:C4,keys:k4,shelf:F4,gardner:R4,waves:g4,rain:u4,storm:E4};var Q4="./regulator-UM4UA72L.mp3";var W4={inhale:[[.1,1.9],[2.1,1.55],[3.75,1.69],[5.54,1.13],[6.77,1.54],[8.41,1.37]],exhale:[[9.88,3.1],[13.08,2.96],[16.14,2.76],[19,2.74],[21.84,2.17],[24.11,2.24],[26.45,1.76],[28.31,2.02]]};var xs=(U,t,e)=>Math.max(t,Math.min(e,U));function TB(U,t,e){let $,i=1/0;for(let a of U){if(e===a)continue;let _=Math.abs(Math.log(a[1]/t))+.32*Math.random();_<i&&(i=_,$=a)}return $}function M4(U,t){let e,$,i,a,_={},s=Qn(Q4).then(n=>U.decodeAudioData(n)).then(n=>{e=n}).catch(n=>console.warn("Regulator recording unavailable",n));function c(n){$&&($.gain.setTargetAtTime(0,n,.022),$.source.stop(n+.12),$=null)}function o(n,d,r){let h=d==="inhale",A=(h?24:36)/n.bpm,b=TB(W4[d],A,_[d]);_[d]=b;let[l,H]=b,T=xs(h?n.phase/.4:(n.phase-.4)/.6,0,1),B=T<.98?H*T:0,P=U.createBufferSource(),K=U.createGain();P.buffer=e,P.playbackRate.value=xs(H/A,.88,1.12),K.gain.value=0,P.connect(K).connect(t),P.onended=()=>{P.disconnect(),K.disconnect(),$?.source===P&&($.finished=!0)},P.start(r,l+B,H-B),$={source:P,gain:K.gain,direction:d}}return{ready:s,tick(n,d,r,h){if(!e)return;let A=xs((n.submersion+.06)/.13,0,1),b=Math.max(n.inhale,n.exhale),l=n.inhale>n.exhale?"inhale":"exhale";if((n!==i||h-a>.23||l!==$?.direction||!A)&&c(h),a=h,i=n,!A||(!$&&b>.028&&o(n,l,h),!$||$.finished))return;let H=l==="inhale",T=Math.sqrt(Math.min(2.35,b));$.gain.setTargetAtTime((H?.61:.98)*A*T,h,.033),H?(r.regulator*=1-.62*A,r.intake*=1-.48*A):(r.exhaust*=1-.78*A,r.bubbles-=A*.68*n.exhale*11*xs((n.submersion+.08)/.15,0,1))}}}function V4(U,t){U.innerHTML=`<canvas width="481" height="481" tabindex="0" aria-label="\u5B9E\u6D4B\u6C34\u6DF1\u56FE\uFF0C\u7528\u9F20\u6807\u6307\u5411\u6216\u6309\u65B9\u5411\u952E\u9010\u683C\u67E5\u770B"></canvas>
 <div><strong>Lovers Point</strong><p>\u5317\u5411\u4E0A \xB7 \u8303\u56F4 160 \xD7 160 m<br>\u865A\u7EBF\u5708\u4E3A\u672C\u6F5C\u53EF\u6E38\u8303\u56F4</p><output></output>
 <small>\u4EC5\u663E\u793A\u539F\u59CB\u6805\u683C<br>\u79FB\u52A8\u6307\u9488\u6216\u7528\u65B9\u5411\u952E\u53D6\u6837</small></div>`;let e=U.querySelector("canvas"),$=U.querySelector("output"),i=e.getContext("2d"),a=i.createImageData(481,481);for(let o=0;o<=480;o++)for(let n=0;n<=480;n++){let d=(n-240)/3,r=(o-240)/3,h=Ci(d,r),A=_t((16.2-h)/10.6,0,1),b=_t(1+(Ci(d+1,r+1)-h)*.79,.48,1.35),l=(1-_t(Math.abs(h-Math.round(h))*26,0,1))*29,H=(o*481+n)*4;a.data[H]=(6+125*A*A)*b+l,a.data[H+1]=(43+202*A)*b+l,a.data[H+2]=(67+139*A)*b+l,a.data[H+3]=255}let _=0,s=0;function c(){_=_t(_,-80,80),s=_t(s,-80,80),i.putImageData(a,0,0),i.lineWidth=2,i.strokeStyle="#ecffffcc",i.setLineDash([8,7]),i.beginPath(),i.arc(240,240,t.radius*3,0,2*Math.PI),i.stroke(),i.setLineDash([]),i.strokeStyle="#ffdea6",i.lineWidth=4;let o=_*3+240,n=s*3+240;i.beginPath(),i.moveTo(o-15,n),i.lineTo(o+15,n),i.moveTo(o,n-15),i.lineTo(o,n+15),i.stroke(),$.textContent="E "+(596926.663+_).toFixed(1)+` m
N `+(4054250322e-3-s).toFixed(1)+` m
\u57FA\u5E95 `+Ci(_,s).toFixed(2)+" m"}e.onpointermove=o=>{let n=e.getBoundingClientRect();_=Math.round(80*(o.clientX-n.left)/n.width-40)*2,s=Math.round(80*(o.clientY-n.top)/n.height-40)*2,c()},e.onkeydown=o=>{o.code.startsWith("Arrow")&&(o.preventDefault(),_+=2*((o.code==="ArrowRight")-(o.code==="ArrowLeft")),s+=2*((o.code==="ArrowDown")-(o.code==="ArrowUp")),c())},c()}var ce=(U,t)=>'<a href="'+U+'" target="_blank" rel="noreferrer">'+t+"</a>",BB=ce("https://creativecommons.org/publicdomain/zero/1.0/","CC0"),Vn=(U,t,e,$=BB)=>"<li>"+U+" \xB7 "+ce("https://freesound.org/people/"+U+"/sounds/"+t+"/",e)+" \xB7 "+$+"</li>";function w4(){return`<article class="sources">
    <h3>\u6C34\u80BA\u547C\u5438</h3>
    <p>\u4ECE\u4E09\u6BB5\u4E0B\u6F5C\u5B9E\u5F55\u4E2D\u526A\u51FA\u516D\u6BB5\u5438\u6C14\u548C\u516B\u6BB5\u6392\u6C14\uFF0C\u5206\u522B\u6EE4\u6CE2\u3001\u8C03\u5E73\u548C\u6DF7\u97F3\u3002\u8C03\u8282\u5668\u7684\u5F00\u5408\u8DDF\u968F\u8FD9\u4E00\u6F5C\u7684\u5B9E\u9645\u6C14\u6D41\u3002</p>
    <ul>
    ${Vn("klankbeeld","734301","240426 Scuba diving breathing apparatus bubbles 02",ce("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0"))}
    ${Vn("timsc","274491","Under water sounds while scuba diving")}
    ${Vn("sbvitug","634225","Scuba_bubbles.mp3")}
    </ul>
    <h3>\u6D77\u6D0B\u58F0\u666F</h3>
    <p>\u8499\u7279\u96F7\u6E7E\u3001\u4F5B\u7F57\u91CC\u8FBE\u7FA4\u5C9B\u548C\u590F\u5A01\u5937\u7FA4\u5C9B\u7684\u4E03\u6BB5\u6C34\u542C\u5668\u5F55\u97F3\uFF0C\u7ECF\u8282\u9009\u3001\u6EE4\u6CE2\u548C\u6DF7\u97F3\u3002\u5DE8\u85FB\u68EE\u6797\u4F7F\u7528\u540C\u4E00\u6D77\u6E7E\u5176\u4ED6\u4F4D\u7F6E\u7684\u5F55\u97F3\uFF0C\u5176\u4ED6\u6F5C\u70B9\u501F\u7528\u76F8\u8FD1\u73AF\u5883\u3002</p>
    <p lang="en">NOAA Office of National Marine Sanctuaries and U.S. Navy (2020). ${ce("https://doi.org/10.25921/saca-sp25","SanctSound Raw Passive Acoustic Data")}. NOAA NCEI. Accessed 2026-12-29.</p>
    <h3>\u5E95\u6816\u6807\u672C</h3>
    <p>${ce("https://3d.si.edu/corals","Smithsonian National Museum of Natural History")} \u4E0E The Hydrous\u3002\u4E03\u4EF6\u516C\u6709\u9886\u57DF\u6807\u672C\u7ECF\u51CF\u9762\u3001\u7740\u8272\u548C\u573A\u666F\u653E\u7F6E\u3002\u5E03\u7EB3\u80AF\u5C9B\u8D77\u70B9\u5F80\u5DE6\u770B\u53EF\u627E\u5230\u84DD\u6D77\u661F\uFF0C\u53F3\u4FA7\u6C99\u6C9F\u91CC\u6709\u4E07\u5B9D\u87BA\u58F3\u3002\u6D3B\u4F53\u989C\u8272\u548C\u5E03\u70B9\u4E3A\u63A8\u6F14\u3002</p>
    <p>USNM 74947\u30011174917\u300147056\u300181450\u300193379\u3001E15868\u30011127926\u3002</p>
    <h3>\u6E38\u59FF\u6821\u51C6</h3>
    <p>Rico Singleton \xB7 ${ce("https://commons.wikimedia.org/wiki/File:Shark_diving.webm","Shark diving")} \xB7 ${ce("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0")}\u3002\u53C2\u7167\u62FF\u9A9A\u5B9E\u62CD\u9010\u5E27\u6D4B\u91CF\u6446\u5C3E\u5468\u671F\uFF0C\u5E76\u7ED3\u5408${ce("https://par.nsf.gov/servlets/purl/10328655","\u52A0\u52D2\u6BD4\u7901\u9CA8")}\u3001${ce("https://spo.nmfs.noaa.gov/sites/default/files/pdf-content/1982/804/webb.pdf","\u8C79\u7EB9\u9CA8")}\u7684\u7814\u7A76\u6821\u51C6\u81EA\u5236\u6A21\u578B\u3002</p>
    <p>Alexander R. Jenner \xB7 ${ce("https://commons.wikimedia.org/wiki/File:Hawksbill_Turtle_on_the_GBR.webm","Hawksbill Turtle on the GBR")} \xB7 ${ce("https://creativecommons.org/licenses/by-sa/4.0/","CC BY-SA 4.0")}\u3002\u7528\u73B3\u7441\u5B9E\u62CD\u4F30\u7B97\u5212\u80A2\u9891\u7387\uFF0C\u9636\u6BB5\u5212\u5206\u53C2\u8003${ce("https://pmc.ncbi.nlm.nih.gov/articles/PMC9622894/","\u7EFF\u6D77\u9F9F\u7814\u7A76")}\u3002\u5F71\u7247\u5747\u53EA\u7528\u4E8E\u5206\u6790\u3002</p>
    <h3>\u5730\u56FE\u4E0E\u6D4B\u6DF1</h3>
    <p>${ce("https://doi.org/10.1029/2019EA000658","SRTM15+")} \xB7 GMT \xB7 ${ce("https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/","Natural Earth")}\u3002\u5DE8\u85FB\u68EE\u6797\u7684\u5B9E\u6D4B\u6D77\u5E8A\u53D6\u81EA ${ce("https://cmgds.marine.usgs.gov/data/csmp/OffshoreMonterey/metadata/Bathymetry_2m_OffshoreMonterey_metadata.faq.html","USGS Offshore Monterey")}\u3002</p>
    <p class="note">\u4EE5\u4E0A\u94FE\u63A5\u9700\u8054\u7F51\u67E5\u770B\u3002\u6240\u6709\u6E38\u73A9\u7D20\u6750\u5DF2\u4FDD\u5B58\u5728\u672C\u5730\u3002</p>
  </article>`}var qn="dive-atlas/survey/1";function eU(U,t){if(!U)throw new Error(t)}var Wi=(U,t,e)=>Number.isFinite(U)&&U>=t&&U<=e;function j4(U){eU(Array.isArray(U)&&U.length>=2&&U.length<=5e4,"\u9700\u8981 2 \u81F3 50,000 \u4E2A\u91C7\u6837\u70B9\u3002");let t=-1;return U.map((e,$)=>(eU(Array.isArray(e)&&e.length===2&&Wi(e[0],0,86400)&&e[0]>t&&Wi(e[1],0,500),"\u7B2C "+($+1)+" \u4E2A\u91C7\u6837\u70B9\u65E0\u6548\u3002\u65F6\u95F4\u9700\u9012\u589E\uFF0C\u6DF1\u5EA6\u5355\u4F4D\u4E3A\u7C73\u3002"),t=e[0],[t,e[1]]))}function pB(U){let t=U.trim().split(/\r?\n/).filter(_=>_.trim()),e=_=>_.split(/[,;\t]/).map(s=>s.trim().replace(/^"(.*)"$/,"$1").trim()),$=e(t[0]||"").map(_=>_.toLowerCase().replace(/[\s_()[\]]/g,"")),i=$.findIndex(_=>["time","times","elapsed","elapseds","seconds","\u65F6\u95F4","\u65F6\u95F4\u79D2","\u79D2"].includes(_)),a=$.findIndex(_=>["depth","depthm","\u6DF1\u5EA6","\u6DF1\u5EA6\u7C73"].includes(_));return i!==-1&&a!==-1?t.shift():(i=0,a=1),j4(t.map(_=>{let s=e(_),c=s[i]||"",o=c.split(":");return[o.length<=3&&o.every((r,h)=>/^\d+(\.\d+)?$/.test(r)&&(!h||+r<60))?o.reduce((r,h)=>r*60+Number(h),0):NaN,/^\d+(\.\d+)?$/.test(s[a])?Number(s[a]):NaN]}))}function Z4(U,t){let e=0,$=U.length-1;for(;$-e>1;){let c=e+$>>1;U[c][0]<=t?e=c:$=c}let[i,a]=U[e],[_,s]=U[$];return a+(s-a)*Math.max(0,Math.min(1,(t-i)/(_-i)))}function q4(U,t){eU(U?.schema===qn&&U.site===t,"\u8BF7\u5BFC\u5165\u5F53\u524D\u6F5C\u70B9\u7684\u5B9E\u5730\u8BB0\u5F55 JSON\u3002\u6A21\u62DF\u6F5C\u6C34\u65E5\u5FD7\u4E0D\u9002\u7528\u3002");let e=j4(U.profile),$=(a,_)=>typeof a=="string"&&a.trim()&&a.length<=_&&!/[\u0000-\u0008]/.test(a);eU($(U.source,150),"\u8BF7\u586B\u5199\u62CD\u6444\u8005\u6216\u6570\u636E\u6765\u6E90\u3002"),eU(typeof U.date=="string"&&/^\d{4}-\d\d-\d\d$/.test(U.date)&&Number.isFinite(Date.parse(U.date))&&new Date(U.date).toISOString().slice(0,10)===U.date,"\u8BF7\u586B\u5199\u5B9E\u5730\u91C7\u96C6\u65E5\u671F\u3002"),eU(["private","CC BY 4.0","CC0 1.0"].includes(U.license)&&U.consent===!0,"\u8BF7\u9009\u62E9\u6388\u6743\u65B9\u5F0F\u5E76\u786E\u8BA4\u6709\u6743\u4F7F\u7528\u6570\u636E\u3002"),eU(Wi(U.offset,-86400,86400),"\u8BF7\u68C0\u67E5\u89C6\u9891\u8D77\u59CB\u79D2\u6570\u3002"),eU(Array.isArray(U.observations)&&U.observations.length<=300,"\u6700\u591A\u4FDD\u7559 300 \u6761\u89C2\u5BDF\u3002");let i=U.observations.map(a=>(eU(Wi(a?.time,e[0][0],e.at(-1)[0])&&$(a.note,280),"\u6709\u89C2\u5BDF\u65F6\u95F4\u8D85\u51FA\u91C7\u6837\u533A\u95F4\u6216\u5907\u6CE8\u65E0\u6548\u3002"),{time:a.time,depth:+Z4(e,a.time).toFixed(2),note:a.note.trim()}));return{schema:qn,site:t,source:U.source.trim(),date:U.date,license:U.license,consent:!0,offset:U.offset,profile:e,observations:i}}function wn(U){return Math.floor(U/60)+"\u5206 "+(U%60).toFixed(1)+"\u79D2"}function N4(U,t){U.innerHTML=`
  <style>
  .record-input{margin:0 0 16px;font-size:15px;color-scheme:dark}
  .record-input :is(input:not([type=checkbox]),textarea,select,video,svg){width:100%;margin-top:6px;accent-color:var(--mint);font-size:16px}
  .record-input video{max-height:240px}
  .record-input svg{height:94px;background:#031722;border-radius:9px;touch-action:pan-y}
  .record-input [role=status]{color:var(--mint);font-size:14px;overflow-wrap:anywhere}
  .record-input [data-notes] div{display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line)}
  .record-input [data-notes] button{white-space:normal;overflow-wrap:anywhere;text-align:left;padding:9px 2px;min-height:40px}
  .record-input [data-notes] button:first-child{flex:1;justify-content:start}
  .record-input button:disabled{opacity:.48}
  </style>
  <section class="record-input">
    <span class="eyebrow">FIELD SURVEY \xB7 <span data-site></span></span>
    <h2>\u5B9E\u5730\u89C2\u6D4B</h2>
    <small>\u5728\u672C\u673A\u6574\u7406\u6F5C\u6C34\u7535\u8111\u8BB0\u5F55\u3002\u89C6\u9891\u4E0D\u4F1A\u4E0A\u4F20\uFF0C\u4E5F\u4E0D\u4F1A\u6253\u5305\u8FDB JSON\u3002\u5173\u95ED\u524D\u8BF7\u5BFC\u51FA\uFF0C\u5BFC\u5165\u4F1A\u66FF\u6362\u5F53\u524D\u8349\u7A3F\u3002</small>
    <label>\u5BFC\u5165\u6DF1\u5EA6 CSV \u6216\u672C\u6F5C\u70B9\u7684\u89C2\u6D4B JSON<input data-file type="file" accept=".csv,.json,text/csv,application/json"></label>
    <small>CSV \u9996\u884C\u53EF\u7528 time_s,depth_m\u3002\u65F6\u95F4\u586B\u79D2\u6216 \u5206:\u79D2\uFF0C\u6DF1\u5EA6\u586B\u7C73\u3002</small>
    <div role="status" data-info></div>
    <div data-editor hidden>
      <label>\u5BF9\u9F50\u6C34\u4E0B\u89C6\u9891\uFF08\u53EF\u9009\uFF09<input data-video type="file" accept="video/*"></label>
      <video hidden playsinline controls></video>
      <label>\u89C6\u9891\u5F00\u5934\u5BF9\u5E94\u7684\u6F5C\u6C34\u65F6\u95F4\uFF08\u79D2\uFF09<input data-offset type="number" min="-86400" max="86400" step="any" value="0"></label>
      <small data-sync></small>
      <svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-label="\u6C34\u6DF1\u5256\u9762\uFF0C\u5411\u4E0B\u4E3A\u6DF1">
        <path fill="#85ffdf22" stroke="var(--mint)" stroke-width="1.5"/>
        <line stroke="#ffce8b" stroke-width="2" y1="0" y2="90"/>
      </svg>
      <input data-slider type="range" aria-label="\u6F5C\u6C34\u65F6\u95F4" step="any">
      <div data-read role="status"></div>
      <label>\u89C2\u5BDF\u5907\u6CE8<textarea rows="2" data-note maxlength="280" placeholder="\u4F8B\u5982\uFF0C\u53F3\u4FA7\u7901\u7F1D\u6709\u4E00\u4E1B\u7EA2\u85FB"></textarea></label>
      <button type="button" data-add class="outline">\u6807\u8BB0\u5F53\u524D\u65F6\u523B</button>
      <div data-notes></div>
      <label>\u5B9E\u5730\u91C7\u96C6\u65E5\u671F<input type="date" data-date></label>
      <label>\u7F72\u540D\u4E0E\u6570\u636E\u6765\u6E90<input data-source maxlength="150" placeholder="\u62CD\u6444\u8005\u3001\u9879\u76EE\u6216\u8D44\u6599\u7F16\u53F7"></label>
      <label>\u89C2\u6D4B\u8BB0\u5F55\u7684\u6388\u6743<select data-license><option value="private">\u4EC5\u79C1\u4EBA\u4F7F\u7528</option><option>CC BY 4.0</option><option>CC0 1.0</option></select></label>
      <label><input type="checkbox" data-consent> \u6211\u6709\u6743\u6309\u6240\u9009\u65B9\u5F0F\u4F7F\u7528\u672C\u8BB0\u5F55\uFF0C\u5DF2\u6838\u5BF9\u9690\u79C1\u4FE1\u606F\u3002</label>
      <div role="status" data-result></div>
      <div class="buttons"><button type="button" class="primary" data-save>\u5BFC\u51FA\u89C2\u6D4B JSON</button></div>
    </div>
  </section>`;let e=U.querySelector(".record-input"),$=T=>e.querySelector("[data-"+T+"]"),i=e.querySelector("video"),a=$("slider"),_=$("offset"),s,c=0,o=[],n=[],d,r,h;$("site").textContent=t.name;function A(){i.pause(),i.removeAttribute("src"),i.load(),i.hidden=!0,s&&URL.revokeObjectURL(s),s=null,$("sync").textContent=""}function b(T,B=!0){h=Math.min(r,Math.max(d,T));let P=400*(h-d)/(r-d),K=e.querySelector("line");if(K.setAttribute("x1",P),K.setAttribute("x2",P),a.value=h,$("read").textContent=wn(h)+" \xB7 "+Z4(o,h).toFixed(2)+" \u7C73",B&&s&&Number.isFinite(i.duration)){let O=h-_.valueAsNumber,x=Wi(O,0,i.duration);$("sync").textContent=x?"\u89C6\u9891\u4E0E\u5256\u9762\u5DF2\u8054\u52A8":"\u6240\u9009\u65F6\u95F4\u4E0D\u5728\u89C6\u9891\u5185",x?i.currentTime=O:i.pause()}}let l=e.querySelector("svg");l.onclick=T=>b(d+(r-d)*(T.clientX-l.getBoundingClientRect().left)/l.clientWidth),a.oninput=()=>b(+a.value),_.oninput=()=>b(h),$("video").onchange=T=>{let B=T.target.files[0];B&&(A(),i.src=s=URL.createObjectURL(B),i.hidden=!1,T.target.value="")},i.onloadedmetadata=()=>{s&&b(h)},i.onerror=()=>{s&&($("sync").textContent="\u6D4F\u89C8\u5668\u672A\u80FD\u8BFB\u53D6\u89C6\u9891\uFF0C\u8BF7\u6362\u7528\u517C\u5BB9\u683C\u5F0F\u3002")},i.ontimeupdate=()=>{let T=i.currentTime+_.valueAsNumber;s&&Wi(T,d,r)&&!i.seeking&&(b(T,!1),$("sync").textContent="\u89C6\u9891\u4E0E\u5256\u9762\u5DF2\u8054\u52A8")};function H(){let T=$("notes");T.replaceChildren();for(let B of n){let P=document.createElement("div"),K=document.createElement("button"),O=document.createElement("button");O.type=K.type="button",K.textContent=wn(B.time)+" \xB7 "+B.note,K.onclick=()=>{i.pause(),b(B.time)},O.textContent="\u5220\u9664",O.onclick=()=>{n=n.filter(x=>x!==B),H()},P.append(K,O),T.append(P)}}return $("add").onclick=()=>{let T=$("note").value.trim();if(!T){$("note").focus();return}if(n.length>=300){$("result").textContent="\u6700\u591A\u4FDD\u7559 300 \u6761\u89C2\u5BDF\u3002";return}n.push({time:Math.max(d,Math.min(r,+h.toFixed(3))),note:T}),n.sort((B,P)=>B.time-P.time),$("note").value="",H()},$("file").onchange=async T=>{let B=T.target.files[0];if(!B)return;let P=++c;T.target.value="";try{eU(B.size<=4*1024*1024,"\u5256\u9762\u6216 JSON \u8D85\u51FA 4 MB\u3002");let K=await B.text();if(P!==c)return;let O=/\.json$/i.test(B.name)?q4(JSON.parse(K),t.id):{profile:pB(K)};A(),o=O.profile,n=O.observations||[];for(let I of["source","date","note","license"])$(I).value=O[I]??(I==="license"?"private":"");$("consent").checked=!1,$("result").textContent="",_.value=O.offset??0,a.min=d=o[0][0],a.max=r=o.at(-1)[0];let x=o.reduce((I,p)=>Math.max(I,p[1]),0),D=o.map(([I,p])=>(400*(I-d)/(r-d)).toFixed(2)+" "+(3+84*p/(x||1)).toFixed(2));l.querySelector("path").setAttribute("d","M"+D.join(" L")+" L400 0 L0 0 Z"),$("info").textContent=o.length+" \u4E2A\u91C7\u6837\u70B9 \xB7 \u6700\u6DF1 "+x+" \u7C73 \xB7 "+wn(r-d),$("editor").hidden=!1,H(),b(d)}catch(K){$("info").textContent=K instanceof SyntaxError?"\u65E0\u6CD5\u89E3\u6790 JSON\u3002":K.message}},$("save").onclick=()=>{try{eU(!$("note").value.trim(),"\u8BF7\u5148\u6807\u8BB0\u6216\u6E05\u7A7A\u5C1A\u672A\u4FDD\u5B58\u7684\u5907\u6CE8\u3002");let T=q4({schema:qn,site:t.id,profile:o,observations:n,source:$("source").value,date:$("date").value,license:$("license").value,consent:$("consent").checked,offset:_.valueAsNumber},t.id),B=document.createElement("a");B.download="survey-"+t.id+"-"+T.date+".json",B.href=URL.createObjectURL(new Blob([JSON.stringify(T)],{type:"application/json"})),B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),3e4),$("result").textContent="\u5DF2\u751F\u6210\u8BB0\u5F55\u3002\u5206\u4EAB\u524D\u8BF7\u518D\u6B21\u68C0\u67E5\u5907\u6CE8\u548C\u7F72\u540D\u3002"}catch(T){$("result").textContent=T.message}},()=>{c++,A(),e.remove()}}var v0=U=>document.getElementById(U),Ot=(U,t)=>v0(U).onclick=t,ut=(U,t)=>v0(U).textContent=t,AU=v0("panel"),y4=f4(J4,M4),oe,N0,j0,Ee=!1,MU=!1,bU=!1,Fa=performance.now(),jn=0,ka=1,Ss=[],M$=[],Zn=!1,Ra,Mi=0,Ls=new Set,lU={x:0,y:0},Gs=new Map,ga=cH();function z4(U,t,e=.0026*ga.sensitivity){j0.yaw+=U*e,j0.pitch=_t(j0.pitch-t*e,-1.52,1.52)}var ua=oH(v0("look"),()=>Ee&&!bU,z4,Ea),Vi,V$="clear",Y4;v0("preview").append(v0("ocean"));try{Vi=eH(v0("ocean"))}catch(U){throw ut("boot","\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8 WebGL 2\u3002\u8BF7\u542F\u7528\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u6362\u7528\u65B0\u7248 Chrome \u6216 Safari\u3002"),U}try{M$=JSON.parse(localStorage.getItem("da.logs.v1")||"[]")}catch{}var Nn=U=>[Math.floor(U/60),Math.floor(U%60)].map(t=>String(t).padStart(2,"0")).join(":"),IB=U=>(Math.round(U/Math.PI*180)%360+360)%360;document.querySelectorAll("[data-icon]").forEach(U=>U.insertAdjacentHTML("afterbegin",Mo(U.dataset.icon)));var OB=iH(v0("map"),U=>{!Ee&&!bU&&th(U)}),Xs={clear:"\u6674\u6717",rain:"\u964D\u96E8",storm:"\u98CE\u66B4"};function Yn(){cancelAnimationFrame(Y4),Y4=requestAnimationFrame(()=>{!Ee&&oe&&v0("preview").clientWidth&&(Vi.resize(),oe.tick(0,{},!1))})}go.onLoad=Yn;function vn(){N0.weather=V$,ss(N0,ga),ut("vis",Math.round(C$(N0,N0.spawn.depth)));for(let U of v0("weather").children)U.setAttribute("aria-pressed",U.dataset.sky===V$);Yn()}function ms(U){oe?.dispose(),N0={...U,weather:V$},ss(N0,ga),oe=X4(N0,Vi),j0=oe.d,ut("name",U.name),ut("eng",U.en),ut("place",U.country+"  /  "+U.region),ut("flow",U.flow.toFixed(2)),ut("temp",U.temp),ut("ordinal",String(yt.findIndex(t=>t.id===U.id)+1).padStart(2,"0")+" / "+String(yt.length).padStart(2,"0")),ut("position",$H(U)),OB(N0),vn(),Fa=performance.now()}function th(U){U.id!==N0.id&&ms(U),window.history.replaceState(null,"","#"+N0.id)}function yn(U){let t=yt.findIndex(e=>e.id===N0.id);th(yt[(t+U+yt.length)%yt.length])}Ot("settings",()=>{H$(N0.name+" \xB7 "+Xs[V$],"\u6D77\u51B5\u4E0E\u64CD\u4F5C",'<div class="tuning"></div><div class="buttons"><button id="apply" class="primary">\u5B8C\u6210</button><button id="surface" class="outline">\u4ECE\u6C34\u9762\u5F00\u59CB</button></div>'),Wo(AU.querySelector(".tuning"),N0,ga,vn),Ot("apply",w$),Ot("surface",()=>fs(!0))});Ot("prev",()=>yn(-1));Ot("next",()=>yn(1));for(let U of v0("weather").children)U.onclick=()=>{V$=U.dataset.sky,vn()};onhashchange=()=>{let U=yt.find(t=>t.id===location.hash.slice(1));U&&!Ee&&!bU&&U.id!==N0.id&&ms(U)};function wi(){v0("sound").innerHTML=Mo(MU?"off":"on"),v0("sound").setAttribute("aria-pressed",!MU),y4.enable(Zn&&!MU&&!bU&&!document.hidden)}Ot("sound",()=>{MU=!MU,wi()});function zn(){Ls.clear(),Gs.clear(),lU.x=lU.y=0,v0("stick").firstChild.style.transform="",document.querySelectorAll(".pressed").forEach(U=>U.classList.remove("pressed"))}function w$(){Ra?.(),Ra=null,AU.close(),bU=!1,Fa=performance.now(),zn(),wi(),Ee&&ua.engage()}function H$(U,t,e){Ra?.(),Ra=null,zn(),bU=!0,ua.release(),wi(),v0("dialogBody").innerHTML='<div class="eyebrow">'+U+"</div><h2>"+t+"</h2>"+e,AU.open||AU.showModal(),AU.scrollTop=0}Ot("close",w$);AU.oncancel=U=>{U.preventDefault(),w$()};AU.onclick=U=>{if(U.target===AU){let t=AU.getBoundingClientRect();(U.clientX<t.left||U.clientX>t.right||U.clientY<t.top||U.clientY>t.bottom)&&w$()}};var eh='<p class="note">\u4EC5\u4F9B\u6A21\u62DF\u4F53\u9A8C\u3002\u6C34\u51B5\u3001\u4F9B\u6C14\u548C\u6C2E\u8D1F\u8377\u5747\u4E3A\u6E38\u620F\u4F30\u7B97\uFF0C\u4E0D\u53EF\u7528\u4E8E\u771F\u5B9E\u6F5C\u6C34\u89C4\u5212\u3001\u8BAD\u7EC3\u6216\u5BFC\u822A\u3002</p>',Uh='<p>\u9ED8\u8BA4\u4ECE\u6C34\u4E0B\u4E2D\u6027\u6D6E\u529B\u5F00\u59CB\uFF0C\u4E5F\u53EF\u4EE5\u5728\u300C\u6D77\u51B5\u4E0E\u64CD\u4F5C\u300D\u9009\u62E9\u4ECE\u6C34\u9762\u5F00\u59CB\u3002\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\uFF0C\u5411\u4E0B\u770B\u518D\u8E22\u8E7C\u5C31\u80FD\u4E0B\u6F5C\u3002\u677E\u5F00\u540E\u4F1A\u7EE7\u7EED\u6ED1\u884C\uFF0C\u6C34\u6D41\u4E5F\u4F1A\u5E26\u7740\u4F60\u6F02\u79FB\u3002</p><div class="row"><span>\u8E22\u8E7C / \u73AF\u89C6</span><b>WASD / \u9F20\u6807\u6216\u65B9\u5411\u952E</b></div><div class="row"><span>BCD \u5145\u6C14 / \u6392\u6C14</span><b>E / Q</b></div><div class="row"><span>\u5438\u6C14\u504F\u6DF1 / \u547C\u6C14\u504F\u6DF1</span><b>\u7A7A\u683C / C</b></div><div class="row"><span>\u5E73\u8861\u8033\u538B / \u6F5C\u706F</span><b>R / F</b></div><div class="row"><span>\u6682\u505C\u4E0E\u7ED3\u675F / \u9690\u85CF\u4EEA\u8868</span><b>Esc / H</b></div><p>\u6309 Esc \u91CA\u653E\u9F20\u6807\u5E76\u6682\u505C\u3002\u6D4F\u89C8\u5668\u672A\u6355\u83B7\u9F20\u6807\u65F6\uFF0C\u5355\u51FB\u753B\u9762\u91CD\u65B0\u6355\u83B7\uFF0C\u4E5F\u53EF\u6309\u4F4F\u62D6\u52A8\u3002\u89E6\u5C4F\u5DE6\u4FA7\u6447\u6746\u8E22\u8E7C\uFF0C\u53F3\u624B\u62D6\u52A8\u73AF\u89C6\u3002\u70B9\u6309\u5145\u6392\u6C14\u952E\u5FAE\u8C03\uFF0C\u957F\u6309\u4F1A\u6301\u7EED\u6539\u53D8\u6D6E\u529B\u3002\u547C\u5438\u952E\u6539\u53D8\u5E73\u5747\u80BA\u5BB9\u79EF\uFF0C\u547C\u5438\u5468\u671F\u59CB\u7EC8\u7EE7\u7EED\u3002</p><p>\u6C14\u74F6\u5185\u662F 12 L\u3001200 bar \u7684\u538B\u7F29\u7A7A\u6C14\uFF0C\u6C27\u6C14\u6BD4\u4F8B\u4E3A 21%\u3002\u6DF1\u5904\u548C\u7528\u529B\u8E22\u8E7C\u65F6\u8017\u6C14\u66F4\u5FEB\u3002\u6A21\u62DF NDL \u662F\u7B80\u5316\u7684\u514D\u51CF\u538B\u65F6\u95F4\u3002</p><p>\u9760\u8FD1\u6C99\u5730\u8E22\u52A8\u811A\u8E7C\uFF0C\u56DE\u5934\u770B\u6C99\u96FE\u98D8\u6563\u3002\u4E0A\u6D6E\u5230\u6C34\u9762\u540E\u4ECD\u53EF\u6E38\u52A8\u3002\u6309\u4F4F Q \u6392\u6C14\uFF0C\u5411\u4E0B\u770B\u5E76\u8E22\u8E7C\u5373\u53EF\u518D\u6B21\u4E0B\u6F5C\u3002\u8017\u6C14\u4F1A\u9010\u6E10\u51CF\u8F7B\u8D1F\u91CD\uFF0C\u9700\u7528 BCD \u5FAE\u8C03\u3002\u6309 Esc \u7ED3\u675F\u5E76\u67E5\u770B\u6DF1\u5EA6\u66F2\u7EBF\u3002</p>'+eh,$h=()=>H$("FIELD SOURCES","\u5B9E\u5F55\u4E0E\u6807\u672C",w4());Ot("credits",$h);Ot("help",()=>{H$("FIELD MANUAL","\u64CD\u4F5C\u6307\u5357",Uh+'<button id="manualCredits" class="outline">\u7D20\u6750\u6765\u6E90</button>'),Ot("manualCredits",$h)});var KB={hole:["\u52A0\u52D2\u6BD4\u7901\u9CA8\u3001\u84DD\u7EB9\u77F3\u9C88\u3001\u6CD5\u56FD\u795E\u4ED9\u9C7C","https://www.travelbelize.org/attraction/blue-hole/"],kelp:["\u8C79\u7EB9\u9CA8\u3001\u84DD\u5E73\u9C89\u3001\u52A0\u5DDE\u9686\u5934\u9C7C","https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest"],wreck:["\u5C16\u7FC5\u71D5\u9C7C\u3001\u91D1\u5E26\u9CDE\u9CCD\u4E4C\u5C3E\u9B97","https://fishesofaustralia.net.au/home/species/542"],anemone:["\u773C\u6591\u53CC\u952F\u9C7C\u3001\u84DD\u70B9\u77F3\u6591\u3001\u62DF\u82B1\u9BA8","https://doi.org/10.1007/s10641-010-9606-0"],reef:["\u73B3\u7441\u3001\u84DD\u7EB9\u77F3\u9C88\u3001\u6CD5\u56FD\u795E\u4ED9\u9C7C","https://naturalhistory.si.edu/research/ccre"]},v4=(U,t)=>'<a href="'+U+'" target="_blank" rel="noreferrer">'+t+"</a>";function xB(){let[U,t]=KB[N0.id];H$(N0.en,N0.name,"<p>"+N0.brief+'</p><div class="row"><span>\u6C34\u4E0B\u8D77\u70B9</span><b>'+N0.spawn.depth+' m \xB7 \u5DF2\u914D\u5E73</b></div><div class="row"><span>\u6C34\u6E29 / \u80FD\u89C1\u5EA6 / \u6D41\u901F</span><b>'+N0.temp+" \xB0C \xB7 "+Math.round(C$(N0,N0.spawn.depth))+" m \xB7 "+N0.flow+" m/s</b></div><p>\u53EF\u80FD\u9047\u5230 "+U+"\u3002</p><b>"+N0.coverage+"</b>"+(N0.id==="kelp"?'<div id="survey"></div>':"")+"<p>"+N0.survey+N0.accuracy+'</p><p class="note">\u9C7C\u7FA4\u4F4D\u7F6E\u3001\u5BC6\u5EA6\u3001\u5929\u6C14\u3001\u6C34\u6E29\u548C\u6D41\u901F\u4E3A\u6A21\u62DF\u503C\uFF0C\u672A\u63A5\u5165\u5B9E\u65F6\u89C2\u6D4B\u3002'+v4(N0.source,"\u573A\u666F\u8D44\u6599")+"\u3000"+v4(t,"\u751F\u6001\u53C2\u8003")+"</p>"+eh+'<div class="buttons"><button class="primary" id="begin">\u5F00\u59CB\u6F5C\u6C34</button><button class="outline" id="submit">\u6DFB\u52A0\u5B9E\u5730\u89C2\u6D4B</button></div>'),N0.id==="kelp"&&V4(v0("survey"),N0),Ot("begin",fs),Ot("submit",ih)}function ih(){H$("FIELD NOTES",N0.name,'<div id="records"></div>'),Ra=N4(v0("records"),N0)}Ot("brief",xB);function SB(U){let t=U.profile,e=t.reduce((i,a)=>Math.max(i,a),1),$=t.map((i,a)=>(a?"L":"M")+(a*400/Math.max(1,t.length-1)).toFixed(1)+","+(i*78/e+4).toFixed(1)).join(" ");return'<svg class="profile" viewBox="0 0 400 90" preserveAspectRatio="none"><path d="'+$+' L400 0H0Z" fill="#7effe218"/><path d="'+$+'" stroke="#85ffdf" stroke-width="2" fill="none"/></svg>'}function ah(U){return'<div class="row"><b>'+yt.find(t=>t.id===U.site)?.name+(Xs[U.weather]?" \xB7 "+Xs[U.weather]:"")+(U.waveHeight?" \xB7 "+U.waveHeight+" m \u6D6A":"")+"</b><small>"+new Date(U.date).toLocaleString("zh-CN")+"</small></div>"+SB(U)+'<div class="row"><span>'+Nn(U.time)+"</span><span>\u6700\u6DF1 "+U.depth+" m</span><span>\u7528\u6C14 "+U.gas+" bar</span></div>"}Ot("logs",()=>{H$("DIVE LOG","\u6F5C\u6C34\u65E5\u5FD7",'<p class="note">\u6A21\u62DF\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\uFF0C\u6700\u591A\u4FDD\u7559\u6700\u8FD1 30 \u6F5C\u3002</p>'+(M$.length?M$.map(ah).join(""):"<p>\u5C1A\u65E0\u8BB0\u5F55\u3002\u7ED3\u675F\u7B2C\u4E00\u6F5C\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u6DF1\u5EA6\u66F2\u7EBF\u3001\u6F5C\u6C34\u65F6\u95F4\u548C\u8017\u6C14\u91CF\u3002</p>")+'<div class="buttons"><button class="outline" id="submit">\u6DFB\u52A0\u5B9E\u5730\u89C2\u6D4B \xB7 '+N0.name+"</button></div>"),Ot("submit",ih)});function fs(U=!1){Ee||(U===!0&&oe.surfaceStart(),Ee=!0,Zn=!0,Ss=[j0.depth],jn=0,ka=1,Mi=0,document.body.prepend(v0("ocean")),Vi.resize(),v0("menu").hidden=!0,v0("game").hidden=!1,v0("game").classList.remove("minimal"),v0("torch").classList.remove("active"),ut("area",N0.name+" \xB7 "+Xs[V$]),w$(),oe.tick(0,{},!0),oh(),Fa=performance.now())}Ot("start",fs);function _h(U){let t={site:N0.id,weather:V$,waveHeight:Ne(N0),date:Date.now(),time:j0.elapsed,depth:j0.maxDepth.toFixed(1),gas:(200-j0.bar).toFixed(1),profile:Ss.concat([+j0.depth.toFixed(2)])};M$.unshift(t),M$=M$.slice(0,30);try{localStorage.setItem("da.logs.v1",JSON.stringify(M$))}catch{}Ee=!1,Zn=!1,v0("game").hidden=!0,v0("menu").hidden=!1,v0("preview").append(v0("ocean")),ms(N0),H$("DIVE LOG",U,ah(t)+'<div class="buttons"><button id="again" class="primary">\u518D\u6B21\u4E0B\u6F5C</button><button class="outline" id="return">\u8FD4\u56DE\u6F5C\u70B9</button></div>'),Ot("again",fs),Ot("return",w$)}function Ea(){!Ee||bU||(H$("DIVE PAUSED","\u6682\u505C\u6F5C\u6C34",'<div class="row"><span>'+N0.name+"\u3000"+Nn(j0.elapsed)+"</span><b>"+j0.depth.toFixed(1)+" m \xB7 "+j0.bar.toFixed(1)+' bar</b></div><div class="row"><span>\u6C27\u5206\u538B / \u73AF\u5883\u538B</span><b>'+j0.ppo2.toFixed(2)+" / "+j0.pressure.toFixed(2)+' bar</b></div><div class="row"><span>\u901A\u6C14\u91CF / \u51C0\u6D6E\u529B</span><b>'+j0.rmv.toFixed(1)+" L/min \xB7 "+j0.buoyancy.toFixed(2)+' kg</b></div><div class="row"><span>\u6C34\u6D41 / \u79BB\u5E95\u8DDD\u79BB</span><b>'+Math.hypot(oe.flow.x,oe.flow.z).toFixed(2)+" m/s \xB7 "+j0.clearance.toFixed(1)+' m</b></div><div class="buttons"><button class="primary" id="resume">\u7EE7\u7EED</button><button class="outline" id="end">\u7ED3\u675F\u672C\u6F5C</button><button class="outline" id="toggleSound">'+(MU?"\u6253\u5F00":"\u5173\u95ED")+'\u58F0\u97F3</button></div><div class="tuning"></div><details><summary style="margin-top:24px;cursor:pointer">\u64CD\u4F5C\u6307\u5357</summary>'+Uh+"</details>"),Wo(AU.querySelector(".tuning"),N0,ga,()=>{}),Ot("resume",w$),Ot("end",()=>_h("\u6F5C\u6C34\u7ED3\u675F")),Ot("toggleSound",()=>{MU=!MU,ut("toggleSound",(MU?"\u6253\u5F00":"\u5173\u95ED")+"\u58F0\u97F3"),wi()}))}Ot("pause",Ea);function sh(){oe.lamp=!oe.lamp,v0("torch").classList.toggle("active",oe.lamp)}Ot("torch",sh);addEventListener("keydown",U=>{if(!bU){if(!Ee){!U.repeat&&(U.code==="ArrowRight"||U.code==="ArrowLeft")&&(U.preventDefault(),yn(U.code==="ArrowRight"?1:-1));return}if(U.code==="Escape"||U.code==="KeyP"){U.preventDefault(),Ea();return}(U.code==="Space"||U.code.startsWith("Arrow"))&&U.preventDefault(),!U.repeat&&(U.code==="KeyF"&&sh(),U.code==="KeyH"&&v0("game").classList.toggle("minimal"),Ls.add(U.code))}});addEventListener("keyup",U=>Ls.delete(U.code));addEventListener("blur",()=>{zn(),Ea()});document.onvisibilitychange=()=>{document.hidden&&Ea(),wi()};var xe=U=>Ls.has(U)||[...Gs.values()].includes(U);for(let U of document.querySelectorAll("[data-act]"))U.onpointerdown=t=>{U.setPointerCapture(t.pointerId),Gs.set(t.pointerId,U.dataset.act),U.classList.add("pressed")},U.onlostpointercapture=t=>{Gs.delete(t.pointerId),U.classList.remove("pressed")};function ch(U,t,e){let $,i,a;U.onpointerdown=_=>{$!=null||U===v0("look")&&ua.locked()||($=_.pointerId,i=_.clientX,a=_.clientY,U.setPointerCapture($),t(0,0,i,a))},U.onpointermove=_=>{$===_.pointerId&&(t(_.clientX-i,_.clientY-a,_.clientX,_.clientY),i=_.clientX,a=_.clientY)},U.onlostpointercapture=_=>{_.pointerId===$&&($=null,e?.())}}ch(v0("look"),(U,t)=>{!ua.locked()&&!bU&&z4(U,t,.005)});ch(v0("stick"),(U,t,e,$)=>{let i=v0("stick").getBoundingClientRect(),a=e-i.left-i.width/2,_=$-i.top-i.height/2,s=Math.max(36,Math.hypot(a,_));lU.x=a/s,lU.y=-_/s,v0("stick").firstChild.style.transform="translate("+lU.x*36+"px,"+-lU.y*36+"px)"},()=>{lU.x=lU.y=0,v0("stick").firstChild.style.transform=""});function GB(U){return j0.yaw+=(xe("ArrowRight")-xe("ArrowLeft"))*1.33*U,j0.pitch=_t(j0.pitch+(xe("ArrowUp")-xe("ArrowDown"))*U,-1.52,1.52),{forward:lU.y+xe("KeyW")-xe("KeyS"),strafe:lU.x+xe("KeyD")-xe("KeyA"),inflate:xe("KeyE"),vent:xe("KeyQ"),equalize:xe("KeyR"),breath:xe("Space")-xe("KeyC")}}function oh(){let U=IB(j0.yaw);ut("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(U/45)%8]+"  "+String(U).padStart(3,0)+"\xB0"),v0("ticks").style.backgroundPositionX=-U*1.2+"px",ut("depth",j0.depth.toFixed(1)),ut("bar",j0.bar.toFixed(1)),ut("ndl",j0.ndl>=99?"99+":j0.ndl),ut("timer",Nn(j0.elapsed)),v0("air").style.width=j0.bar/2+"%",v0("lungs").firstChild.style.width=_t(100*(j0.lungs-1.5)/4,2,100)+"%",ut("detail","BCD "+j0.bcd.toFixed(1)+" L\u3000"+(j0.ascent>=0?"\u4E0A\u6D6E ":"\u4E0B\u6F5C ")+Math.abs(j0.ascent).toFixed(1)+" m/min\u3000"+(j0.inhale>0?"\u5438\u6C14":"\u547C\u6C14")+" "+Math.round(j0.bpm)+" \u6B21/\u5206");let t=j0.alerts.slice();oe.haze>.085&&t.push("\u626C\u6C99 \xB7 \u80FD\u89C1\u5EA6\u4E0B\u964D"),oe.edge&&t.push("\u5230\u8FBE\u6A21\u62DF\u8FB9\u754C\uFF0C\u8BF7\u8F6C\u5411"),ut("warning",t.join(" \xB7 "));let e="";j0.depth<.35?e="\u6C34\u9762 \xB7 \u6309\u4F4F Q \u6392\u6C14\uFF0C\u5411\u4E0B\u770B\u5E76\u8E22\u8E7C\u53EF\u4E0B\u6F5C\u3000Esc \u6682\u505C":j0.elapsed<6?matchMedia("(pointer:coarse)").matches?e="\u5DE6\u4FA7\u6447\u6746\u8E22\u8E7C\uFF0C\u62D6\u52A8\u753B\u9762\u73AF\u89C6":e=ua.fallback?"\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\u3000\u5355\u51FB\u753B\u9762\u91CD\u8BD5\u9501\u5B9A\u3000Esc \u6682\u505C":"\u79FB\u52A8\u9F20\u6807\u73AF\u89C6\u3000W \u8E22\u8E7C\u3000Esc \u6682\u505C":j0.elapsed<11&&(e="\u70B9\u6309\u5145\u6392\u6C14\u5FAE\u8C03\u6D6E\u529B\uFF0C\u4E0B\u6F5C\u65F6\u7559\u610F\u8033\u538B"),ut("hint",e)}function nh(U){let t=(U-Fa)*.001,e=_t(t,0,.25);if(Fa=U,Ee&&!bU&&!document.hidden){let $=GB(e);oe.tick(e,$,!0),y4.tick(j0,$,N0),U>=jn&&(oh(),jn=U+80),j0.elapsed>=Ss.length&&Ss.push(+j0.depth.toFixed(2)),j0.outOfGas&&_h("\u4F9B\u6C14\u8017\u5C3D"),Mi=t>.043?Mi+1:Math.max(0,Mi-1),Mi>24&&ka>.61&&(ka*=.8,Vi.resize(ka),Mi=0)}requestAnimationFrame(nh)}addEventListener("resize",()=>Ee?Vi.resize(ka):Yn());ms(yt.find(U=>U.id===location.hash.slice(1))||yt[0]);wi();v0("boot").hidden=!0;requestAnimationFrame(nh);})();
