var Lf=Object.defineProperty;var If=(n,t,e)=>t in n?Lf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var ft=(n,t,e)=>If(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="182",Fs={ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uf=0,Fh=1,zf=2,Za=1,Nf=2,wr=3,Nn=0,hi=1,ce=2,tn=0,he=1,ae=2,Oh=3,Bh=4,Ff=5,Kn=100,Of=101,Bf=102,kf=103,Vf=104,Gf=200,Hf=201,Wf=202,Xf=203,Ll=204,Il=205,qf=206,Yf=207,Jf=208,$f=209,Zf=210,Kf=211,jf=212,Qf=213,tp=214,Ul=0,zl=1,Nl=2,Vs=3,Fl=4,Ol=5,Bl=6,kl=7,uu=0,ep=1,ip=2,en=0,Hc=1,Wc=2,Xc=3,qc=4,Yc=5,Jc=6,$c=7,fu=300,ss=301,Gs=302,Vl=303,Gl=304,bo=306,Hl=1e3,Fi=1001,Wl=1002,We=1003,np=1004,fa=1005,Ze=1006,No=1007,ts=1008,Ti=1009,pu=1010,mu=1011,Hs=1012,Zc=1013,rn=1014,$i=1015,mi=1016,Kc=1017,jc=1018,Pr=1020,gu=35902,_u=35899,yu=1021,vu=1022,Ci=1023,_n=1026,es=1027,xu=1028,Qc=1029,Ws=1030,th=1031,eh=1033,Ka=33776,ja=33777,Qa=33778,to=33779,Xl=35840,ql=35841,Yl=35842,Jl=35843,$l=36196,Zl=37492,Kl=37496,jl=37488,Ql=37489,tc=37490,ec=37491,ic=37808,nc=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,dc=37817,uc=37818,fc=37819,pc=37820,mc=37821,gc=36492,_c=36494,yc=36495,vc=36283,xc=36284,Sc=36285,Mc=36286,sp=3200,ih=0,rp=1,Dn="",ci="srgb",Xs="srgb-linear",oo="linear",me="srgb",ms=7680,kh=519,ap=512,op=513,lp=514,nh=515,cp=516,hp=517,sh=518,dp=519,bc=35044,wc=35048,Vh="300 es",Zi=2e3,lo=2001;function Su(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){const n=Rr("canvas");return n.style.display="block",n}const Gh={};function co(...n){const t="THREE."+n.shift();console.log(t,...n)}function kt(...n){const t="THREE."+n.shift();console.warn(t,...n)}function ie(...n){const t="THREE."+n.shift();console.error(t,...n)}function Dr(...n){const t=n.join(" ");t in Gh||(Gh[t]=!0,kt(...n))}function fp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eo=Math.PI/180,Ec=180/Math.PI;function Un(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[e&63|128]+ti[e>>8&255]+"-"+ti[e>>16&255]+ti[e>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function pp(n,t){return(n%t+t)%t}function Fo(n,t,e){return(1-e)*n+e*t}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const mp={DEG2RAD:eo};let _t=class Mu{constructor(t=0,e=0){Mu.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o>=1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const v=Math.acos(g),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+_*o;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class bu{constructor(t=0,e=0,i=0){bu.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const Oo=new L,Hh=new rs;let $t=class wu{constructor(t,e,i,s,r,a,o,l,c){wu.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],v=s[1],w=s[4],M=s[7],b=s[2],T=s[5],A=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*g+o*w+l*T,r[6]=a*p+o*M+l*A,r[1]=c*_+h*v+d*b,r[4]=c*g+h*w+d*T,r[7]=c*p+h*M+d*A,r[2]=u*_+f*v+m*b,r[5]=u*g+f*w+m*T,r[8]=u*p+f*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};const Bo=new $t,Wh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){const n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),n}const ne=gp();function gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gs;class _p{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=Rr("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yp=0;class rh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ko(s[a].image)):r.push(ko(s[a]))}else r=ko(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ko(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_p.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}let vp=0;const Vo=new L;class je extends hs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=Fi,s=Fi,r=Ze,a=ts,o=Ci,l=Ti,c=je.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Un(),this.name="",this.source=new rh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=fu;je.DEFAULT_ANISOTROPY=1;let Ve=class Eu{constructor(t=0,e=0,i=0,s=1){Eu.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(f+1)/2,b=(p+1)/2,T=(h+u)/4,A=(d+_)/4,R=(m+g)/4;return w>M&&w>b?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=A/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};class xp extends hs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new rh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends xp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Tu extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sp extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class na{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ma.subVectors(this.max,ur),_s.subVectors(t.a,ur),ys.subVectors(t.b,ur),vs.subVectors(t.c,ur),bn.subVectors(ys,_s),wn.subVectors(vs,ys),Wn.subVectors(_s,vs);let e=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-Wn.z,Wn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,Wn.z,0,-Wn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-Wn.y,Wn.x,0];return!Go(e,_s,ys,vs,ma)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,_s,ys,vs,ma))?!1:(ga.crossVectors(bn,wn),e=[ga.x,ga.y,ga.z],Go(e,_s,ys,vs,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const hn=[new L,new L,new L,new L,new L,new L,new L,new L],Ii=new L,pa=new na,_s=new L,ys=new L,vs=new L,bn=new L,wn=new L,Wn=new L,ur=new L,ma=new L,ga=new L,Xn=new L;function Go(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xn.fromArray(n,r);const o=s.x*Math.abs(Xn.x)+s.y*Math.abs(Xn.y)+s.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),h=i.dot(Xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Mp=new na,fr=new L,Ho=new L;class sa{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Mp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ho)),this.expandByPoint(fr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const dn=new L,Wo=new L,_a=new L,En=new L,Xo=new L,ya=new L,qo=new L;class ra{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wo.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Wo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=En.dot(this.direction),l=-En.dot(_a),c=En.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wo).addScaledVector(_a,u),f}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const i=dn.dot(this.direction),s=dn.dot(dn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,s,r){Xo.subVectors(e,t),ya.subVectors(i,t),qo.crossVectors(Xo,ya);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,t);const l=o*this.direction.dot(ya.crossVectors(En,ya));if(l<0)return null;const c=o*this.direction.dot(Xo.cross(En));if(c<0||l+c>a)return null;const h=-o*En.dot(qo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}let Ie=class Tc{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g){Tc.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tc().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,i=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,wp)}lookAt(t,e,i){const s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Tn.crossVectors(i,xi),Tn.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Tn.crossVectors(i,xi)),Tn.normalize(),va.crossVectors(xi,Tn),s[0]=Tn.x,s[4]=va.x,s[8]=xi.x,s[1]=Tn.y,s[5]=va.y,s[9]=xi.y,s[2]=Tn.z,s[6]=va.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],v=i[3],w=i[7],M=i[11],b=i[15],T=s[0],A=s[4],R=s[8],y=s[12],S=s[1],P=s[5],U=s[9],F=s[13],k=s[2],O=s[6],G=s[10],B=s[14],$=s[3],Z=s[7],tt=s[11],nt=s[15];return r[0]=a*T+o*S+l*k+c*$,r[4]=a*A+o*P+l*O+c*Z,r[8]=a*R+o*U+l*G+c*tt,r[12]=a*y+o*F+l*B+c*nt,r[1]=h*T+d*S+u*k+f*$,r[5]=h*A+d*P+u*O+f*Z,r[9]=h*R+d*U+u*G+f*tt,r[13]=h*y+d*F+u*B+f*nt,r[2]=m*T+_*S+g*k+p*$,r[6]=m*A+_*P+g*O+p*Z,r[10]=m*R+_*U+g*G+p*tt,r[14]=m*y+_*F+g*B+p*nt,r[3]=v*T+w*S+M*k+b*$,r[7]=v*A+w*P+M*O+b*Z,r[11]=v*R+w*U+M*G+b*tt,r[15]=v*y+w*F+M*B+b*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=l*f-c*u,w=o*f-c*d,M=o*u-l*d,b=a*f-c*h,T=a*u-l*h,A=a*d-o*h;return e*(_*v-g*w+p*M)-i*(m*v-g*b+p*T)+s*(m*w-_*b+p*A)-r*(m*M-_*T+g*A)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=d*g*c-_*u*c+_*l*f-o*g*f-d*l*p+o*u*p,w=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,M=h*_*c-m*d*c+m*o*f-a*_*f-h*o*p+a*d*p,b=m*d*l-h*_*l-m*o*u+a*_*u+h*o*g-a*d*g,T=e*v+i*w+s*M+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=v*A,t[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*p-i*u*p)*A,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*A,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*A,t[4]=w*A,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*A,t[8]=M*A,t[9]=(m*d*r-h*_*r-m*i*f+e*_*f+h*i*p-e*d*p)*A,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*A,t[12]=b*A,t[13]=(h*_*s-m*d*s+m*i*u-e*_*u-h*i*g+e*d*g)*A,t[14]=(m*o*s-a*_*s-m*i*l+e*_*l+a*i*g-e*o*g)*A,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,v=l*c,w=l*h,M=l*d,b=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*b,s[1]=(f+M)*b,s[2]=(m-w)*b,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+w)*A,s[9]=(g-v)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;if(t.x=s[12],t.y=s[13],t.z=s[14],this.determinant()===0)return i.set(1,1,1),e.identity(),this;let r=xs.set(s[0],s[1],s[2]).length();const a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),Ui.copy(this);const c=1/r,h=1/a,d=1/o;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,e.setFromRotationMatrix(Ui),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Zi,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Zi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===lo)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Zi,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Zi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===lo)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};const xs=new L,Ui=new Ie,bp=new L(0,0,0),wp=new L(1,1,1),Tn=new L,va=new L,xi=new L,qh=new Ie,Yh=new rs;let Fn=class Au{constructor(t=0,e=0,i=0,s=Au.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";class is{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ep=0;const Jh=new L,Ss=new rs,un=new Ie,xa=new L,pr=new L,Tp=new L,Ap=new rs,$h=new L(1,0,0),Zh=new L(0,1,0),Kh=new L(0,0,1),jh={type:"added"},Cp={type:"removed"},Ms={type:"childadded",child:null},Yo={type:"childremoved",child:null};class Oe extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new L,e=new Fn,i=new rs,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new $t}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(pr,xa,this.up):un.lookAt(xa,pr,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(un),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new L(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new L,fn=new L,Jo=new L,pn=new L,bs=new L,ws=new L,Qh=new L,$o=new L,Zo=new L,Ko=new L,jo=new Ve,Qo=new Ve,tl=new Ve;class Ai{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),fn.subVectors(i,e),Jo.subVectors(t,e);const a=zi.dot(zi),o=zi.dot(fn),l=zi.dot(Jo),c=fn.dot(fn),h=fn.dot(Jo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return jo.setScalar(0),Qo.setScalar(0),tl.setScalar(0),jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(tl,r.z),a}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),fn.subVectors(t,e),zi.cross(fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),zi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ai.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;bs.subVectors(s,i),ws.subVectors(r,i),$o.subVectors(t,i);const l=bs.dot($o),c=ws.dot($o);if(l<=0&&c<=0)return e.copy(i);Zo.subVectors(t,s);const h=bs.dot(Zo),d=ws.dot(Zo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(bs,a);Ko.subVectors(t,r);const f=bs.dot(Ko),m=ws.dot(Ko);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ws,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Qh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Qh,o);const p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(bs,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function el(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class st{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=pp(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=el(a,r,t+1/3),this.g=el(a,r,t),this.b=el(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=ci){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ci){const i=Cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return ne.workingToColorSpace(ei.copy(this),t),Math.round(jt(ei.r*255,0,255))*65536+Math.round(jt(ei.g*255,0,255))*256+Math.round(jt(ei.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ei.copy(this),e);const i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ei.copy(this),e),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=ci){ne.workingToColorSpace(ei.copy(this),t);const e=ei.r,i=ei.g,s=ei.b;return t!==ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Sa);const i=Fo(An.h,Sa.h,e),s=Fo(An.s,Sa.s,e),r=Fo(An.l,Sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new st;st.NAMES=Cu;let Pp=0;class Sn extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=he,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==he&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class pe extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new L,Ma=new _t;let Rp=0;class ri{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bc,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class Pu extends ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ru extends ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends ri{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dp=0;const Li=new Ie,il=new Oe,Es=new L,Si=new na,mr=new na,Je=new L;class ze extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?Ru:Pu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Si.min,mr.min),Si.expandByPoint(Je),Je.addVectors(Si.max,mr.max),Si.expandByPoint(Je)):(Si.expandByPoint(mr.min),Si.expandByPoint(mr.max))}Si.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),Je.add(Es)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new L,l[R]=new L;const c=new L,h=new L,d=new L,u=new _t,f=new _t,m=new _t,_=new L,g=new L;function p(R,y,S){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[R].add(_),o[y].add(_),o[S].add(_),l[R].add(g),l[y].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){const S=v[R],P=S.start,U=S.count;for(let F=P,k=P+U;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const w=new L,M=new L,b=new L,T=new L;function A(R){b.fromBufferAttribute(s,R),T.copy(b);const y=o[R];w.copy(y),w.sub(b.multiplyScalar(b.dot(y))).normalize(),M.crossVectors(T,y);const P=M.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,P)}for(let R=0,y=v.length;R<y;++R){const S=v[R],P=S.start,U=S.count;for(let F=P,k=P+U;F<k;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ri(u,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new Ie,qn=new ra,ba=new sa,ed=new L,wa=new L,Ea=new L,Ta=new L,nl=new L,Aa=new L,id=new L,Ca=new L;class Nt extends Oe{constructor(t=new ze,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(nl.fromBufferAttribute(d,t),a?Aa.addScaledVector(nl,h):Aa.addScaledVector(nl.sub(e),h))}e.add(Aa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),qn.copy(t.ray).recast(t.near),!(ba.containsPoint(qn.origin)===!1&&(qn.intersectSphere(ba,ed)===null||qn.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),qn.copy(t.ray).applyMatrix4(td),!(i.boundingBox!==null&&qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,b=w;M<b;M+=3){const T=o.getX(M),A=o.getX(M+1),R=o.getX(M+2);s=Pa(this,p,t,i,c,h,d,T,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=Pa(this,a,t,i,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,b=w;M<b;M+=3){const T=M,A=M+1,R=M+2;s=Pa(this,p,t,i,c,h,d,T,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,w=g+1,M=g+2;s=Pa(this,a,t,i,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Lp(n,t,e,i,s,r,a,o){let l;if(t.side===hi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Nn,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:n}}function Pa(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,wa),n.getVertexPosition(l,Ea),n.getVertexPosition(c,Ta);const h=Lp(n,t,e,i,wa,Ea,Ta,id);if(h){const d=new L;Ai.getBarycoord(id,wa,Ea,Ta,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,o,l,c,d,new _t)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,l,c,d,new _t)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};Ai.getNormal(wa,Ea,Ta,u.normal),h.face=u,h.barycoord=d}return h}class aa extends ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function m(_,g,p,v,w,M,b,T,A,R,y){const S=M/A,P=b/R,U=M/2,F=b/2,k=T/2,O=A+1,G=R+1;let B=0,$=0;const Z=new L;for(let tt=0;tt<G;tt++){const nt=tt*P-F;for(let It=0;It<O;It++){const Tt=It*S-U;Z[_]=Tt*v,Z[g]=nt*w,Z[p]=k,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(It/A),d.push(1-tt/R),B+=1}}for(let tt=0;tt<R;tt++)for(let nt=0;nt<A;nt++){const It=u+nt+O*tt,Tt=u+nt+O*(tt+1),te=u+(nt+1)+O*(tt+1),Wt=u+(nt+1)+O*tt;l.push(It,Tt,Wt),l.push(Tt,te,Wt),$+=6}o.addGroup(f,$,y),f+=$,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function li(n){const t={};for(let e=0;e<n.length;e++){const i=qs(n[e]);for(const s in i)t[s]=i[s]}return t}function Ip(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Du(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Lr={clone:qs,merge:li};var Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Lu extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new L,nd=new _t,sd=new _t;class wi extends Lu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,nd,sd),e.subVectors(sd,nd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(eo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,As=1;class Np extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wi(Ts,As,t,e);s.layers=this.layers,this.add(s);const r=new wi(Ts,As,t,e);r.layers=this.layers,this.add(r);const a=new wi(Ts,As,t,e);a.layers=this.layers,this.add(a);const o=new wi(Ts,As,t,e);o.layers=this.layers,this.add(o);const l=new wi(Ts,As,t,e);l.layers=this.layers,this.add(l);const c=new wi(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Iu extends je{constructor(t=[],e=ss,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Iu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new aa(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:tn});r.uniforms.tEquirect.value=e;const a=new Nt(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Ze),new Np(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Pe extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Op extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ah{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const oi=new L;class Ys{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){co("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ys(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){co("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wo extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const gr=new L,Ps=new L,Rs=new L,Ds=new _t,_r=new _t,zu=new Ie,Ra=new L,yr=new L,Da=new L,rd=new _t,rl=new _t,ad=new _t;class ho extends Oe{constructor(t=new wo){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ah(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Ys(i,3,0,!1)),Cs.setAttribute("uv",new Ys(i,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Rs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;La(Ra.set(-.5,-.5,0),Rs,a,Ps,s,r),La(yr.set(.5,-.5,0),Rs,a,Ps,s,r),La(Da.set(.5,.5,0),Rs,a,Ps,s,r),rd.set(0,0),rl.set(1,0),ad.set(1,1);let o=t.ray.intersectTriangle(Ra,yr,Da,!1,gr);if(o===null&&(La(yr.set(-.5,.5,0),Rs,a,Ps,s,r),rl.set(0,1),o=t.ray.intersectTriangle(Ra,Da,yr,!1,gr),o===null))return;const l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:Ai.getInterpolation(gr,Ra,yr,Da,rd,rl,ad,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(n,t,e,i,s,r){Ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(_r.x=r*Ds.x-s*Ds.y,_r.y=s*Ds.x+r*Ds.y):_r.copy(Ds),n.copy(t),n.x+=_r.x,n.y+=_r.y,n.applyMatrix4(zu)}class oh extends je{constructor(t=null,e=1,i=1,s,r,a,o,l,c=We,h=We,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const al=new L,Bp=new L,kp=new $t;class mn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=al.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kp.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new sa,Vp=new _t(.5,.5),Ia=new L;class lh{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,p-m,b-v).normalize(),s[1].setComponents(c+a,f+h,p+m,b+v).normalize(),s[2].setComponents(c+o,f+d,p+_,b+w).normalize(),s[3].setComponents(c-o,f-d,p-_,b-w).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,p-g,b-M).normalize();else if(s[4].setComponents(c-l,f-u,p-g,b-M).normalize(),e===Zi)s[5].setComponents(c+l,f+u,p+g,b+M).normalize();else if(e===lo)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){Yn.center.set(0,0,0);const e=Vp.distanceTo(t.center);return Yn.radius=.7071067811865476+e,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gp extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const uo=new L,fo=new L,od=new Ie,vr=new ra,Ua=new sa,ol=new L,ld=new L;class Hp extends Oe{constructor(t=new ze,e=new Gp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)uo.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new ge(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;od.copy(s).invert(),vr.copy(t.ray).applyMatrix4(od);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),v=h.getX(_+1),w=za(this,t,vr,l,p,v,_);w&&e.push(w)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=za(this,t,vr,l,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=za(this,t,vr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=za(this,t,vr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function za(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),e.distanceSqToSegment(uo,fo,ol,ld)>i)return;ol.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ol);if(!(c<t.near||c>t.far))return{distance:c,point:ld.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class Nu extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cd=new Ie,Ac=new ra,Na=new sa,Fa=new L;class Cc extends Oe{constructor(t=new ze,e=new Nu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;cd.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(cd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=c.getX(m);Fa.fromBufferAttribute(d,g),hd(Fa,g,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)Fa.fromBufferAttribute(d,m),hd(Fa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hd(n,t,e,i,s,r,a){const o=Ac.distanceSqToPoint(n);if(o<e){const l=new L;Ac.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Wp extends je{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Js extends je{constructor(t,e,i=rn,s,r,a,o=We,l=We,c,h=_n,d=1){if(h!==_n&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xp extends Js{constructor(t,e=rn,i=ss,s,r,a=We,o=We,l,c=_n){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Fu extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Eo extends ze{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class yn extends ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=i/2;let p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2));function v(){const M=new L,b=new L;let T=0;const A=(e-t)/i;for(let R=0;R<=r;R++){const y=[],S=R/r,P=S*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,k=F*l+o,O=Math.sin(k),G=Math.cos(k);b.x=P*O,b.y=-S*i+g,b.z=P*G,d.push(b.x,b.y,b.z),M.set(O,A,G).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-S),y.push(m++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const S=_[y][R],P=_[y+1][R],U=_[y+1][R+1],F=_[y][R+1];(t>0||y!==0)&&(h.push(S,P,F),T+=3),(e>0||y!==r-1)&&(h.push(P,U,F),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){const b=m,T=new _t,A=new L;let R=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const P=m;for(let U=0;U<=s;U++){const k=U/s*l+o,O=Math.cos(k),G=Math.sin(k);A.x=y*G,A.y=g*S,A.z=y*O,d.push(A.x,A.y,A.z),u.push(0,S,0),T.x=O*.5+.5,T.y=G*.5*S+.5,f.push(T.x,T.y),m++}for(let U=0;U<s;U++){const F=b+U,k=P+U;M===!0?h.push(k,k+1,F):h.push(k+1,k,F),R+=3}c.addGroup(p,R,M===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends yn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new rr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const w=new L,M=new L,b=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],M),f(e[T+2],b),l(w,M,b,v)}function l(v,w,M,b){const T=b+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const y=v.clone().lerp(M,R/T),S=w.clone().lerp(M,R/T),P=T-R;for(let U=0;U<=P;U++)U===0&&R===T?A[R][U]=y:A[R][U]=y.clone().lerp(S,U/P)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const S=Math.floor(y/2);y%2===0?(u(A[R][S+1]),u(A[R+1][S]),u(A[R][S])):(u(A[R][S+1]),u(A[R+1][S+1]),u(A[R+1][S]))}}function c(v){const w=new L;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const v=new L;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];const M=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(M,1-b)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const w=a[v+0],M=a[v+2],b=a[v+4],T=Math.max(w,M,b),A=Math.min(w,M,b);T>.9&&A<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,w){const M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function m(){const v=new L,w=new L,M=new L,b=new L,T=new _t,A=new _t,R=new _t;for(let y=0,S=0;y<r.length;y+=9,S+=6){v.set(r[y+0],r[y+1],r[y+2]),w.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),T.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),b.copy(v).add(w).add(M).divideScalar(3);const P=g(b);_(T,S+0,v,P),_(A,S+2,w,P),_(R,S+4,M,P)}}function _(v,w,M,b){b<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.vertices,t.indices,t.radius,t.detail)}}class ch extends To{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ch(t.radius,t.detail)}}class hh extends To{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hh(t.radius,t.detail)}}class _i extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let w=0;w<c;w++){const M=w*d-r;m.push(M,-v,0),_.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const w=v+c*p,M=v+c*(p+1),b=v+1+c*(p+1),T=v+1+c*p;f.push(w,M,T),f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}class oa extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,f=new L,m=new _t;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){const p=r+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<s;_++){const g=_*(i+1);for(let p=0;p<i;p++){const v=p+g,w=v,M=v+i+1,b=v+i+2,T=v+1;o.push(w,M,T),o.push(M,b,T)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class On extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,u=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const v=[],w=p/i;let M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const T=b/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+w*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(T+M,1-w),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const w=h[p][v+1],M=h[p][v],b=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(w,M,T),(p!==i-1||l<Math.PI)&&f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class la extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;a.push(_,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ou extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jn extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends jn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Yp extends Sn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new st(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Jp extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $p extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ll={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Zp{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Kp=new Zp;class dh{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}dh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ls=new WeakMap;class jp extends dh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=ll.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ls.get(a);d===void 0&&(d=[],Ls.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=Rr("img");function l(){h(),e&&e(this);const d=Ls.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Ls.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ll.remove(`image:${t}`);const u=Ls.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}Ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ll.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Qp extends dh{constructor(t){super(t)}load(t,e,i,s){const r=new je,a=new jp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Bu extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class tm extends Bu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const cl=new Ie,dd=new L,ud=new L;class em{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lh,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ao extends Lu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class im extends em{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nm extends Bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new im}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class sm extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class rm extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class am{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class bi{constructor(t){this.value=t}clone(){return new bi(this.value.clone===void 0?this.value:this.value.clone())}}class om extends ah{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const fd=new Ie;class lm{constructor(t,e,i=0,s=1/0){this.ray=new ra(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,i=[]){return Pc(t,this,i,e),i.sort(pd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Pc(t[s],this,i,e);return i.sort(pd),i}}function pd(n,t){return n.distance-t.distance}function Pc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Pc(r[a],t,e,!0)}}class md{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class cm extends hs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){kt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function gd(n,t,e,i){const s=hm(i);switch(e){case yu:return n*t;case xu:return n*t/s.components*s.byteLength;case Qc:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case th:return n*t*2/s.components*s.byteLength;case vu:return n*t*3/s.components*s.byteLength;case Ci:return n*t*4/s.components*s.byteLength;case eh:return n*t*4/s.components*s.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Jl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Zl:case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case _c:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(n){switch(n){case Ti:case pu:return{byteLength:1,components:1};case Hs:case mu:case mi:return{byteLength:2,components:1};case Kc:case jc:return{byteLength:2,components:4};case rn:case Zc:case $i:return{byteLength:4,components:1};case gu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ku(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dm(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,h0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,d0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:vm,batching_pars_vertex:xm,batching_vertex:Sm,begin_vertex:Mm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Rm,color_fragment:Dm,color_pars_fragment:Lm,color_pars_vertex:Im,color_vertex:Um,common:zm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:km,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Jm,fog_vertex:$m,fog_pars_vertex:Zm,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:i0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:u0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:_0,map_fragment:y0,map_pars_fragment:v0,map_particle_fragment:x0,map_particle_pars_fragment:S0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:R0,normal_pars_fragment:D0,normal_pars_vertex:L0,normal_vertex:I0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:Z0,skinbase_vertex:K0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ig,tonemapping_fragment:ng,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:dg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:_g,depth_frag:yg,distance_vert:vg,distance_frag:xg,equirect_vert:Sg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Eg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Rg,meshnormal_vert:Dg,meshnormal_frag:Lg,meshphong_vert:Ig,meshphong_frag:Ug,meshphysical_vert:zg,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:kg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Wg},pt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},qi={basic:{uniforms:li([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:li([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new st(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:li([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:li([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:li([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new st(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:li([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:li([pt.points,pt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:li([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:li([pt.common,pt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:li([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:li([pt.sprite,pt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:li([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:li([pt.lights,pt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};qi.physical={uniforms:li([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Oa={r:0,b:0,g:0},Jn=new Fn,Xg=new Ie;function qg(n,t,e,i,s,r,a){const o=new st(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1;const b=m(w);b===null?p(o,l):b&&b.isColor&&(p(b,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,M){const b=m(M);b&&(b.isCubeTexture||b.mapping===bo)?(h===void 0&&(h=new Nt(new aa(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:qs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jn.copy(M.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Jn)),h.material.toneMapped=ne.getTransfer(b.colorSpace)!==me,(d!==b||u!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=b,u=b.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Nt(new _i(2,2),new Ce({name:"BackgroundMaterial",uniforms:qs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(b.colorSpace)!==me,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,u=b.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(Oa,Du(n)),i.buffers.color.setClear(Oa.r,Oa.g,Oa.b,M,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:_,addToRenderList:g,dispose:v}}function Yg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(S,P,U,F,k){let O=!1;const G=d(F,U,P);r!==G&&(r=G,c(r.object)),O=f(S,F,U,k),O&&m(S,F,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(S,P,U,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,P,U){const F=U.wireframe===!0;let k=i[S.id];k===void 0&&(k={},i[S.id]=k);let O=k[P.id];O===void 0&&(O={},k[P.id]=O);let G=O[F];return G===void 0&&(G=u(l()),O[F]=G),G}function u(S){const P=[],U=[],F=[];for(let k=0;k<e;k++)P[k]=0,U[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function f(S,P,U,F){const k=r.attributes,O=P.attributes;let G=0;const B=U.getAttributes();for(const $ in B)if(B[$].location>=0){const tt=k[$];let nt=O[$];if(nt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function m(S,P,U,F){const k={},O=P.attributes;let G=0;const B=U.getAttributes();for(const $ in B)if(B[$].location>=0){let tt=O[$];tt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor));const nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),k[$]=nt,G++}r.attributes=k,r.attributesNum=G,r.index=F}function _(){const S=r.newAttributes;for(let P=0,U=S.length;P<U;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const U=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;U[S]=1,F[S]===0&&(n.enableVertexAttribArray(S),F[S]=1),k[S]!==P&&(n.vertexAttribDivisor(S,P),k[S]=P)}function v(){const S=r.newAttributes,P=r.enabledAttributes;for(let U=0,F=P.length;U<F;U++)P[U]!==S[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function w(S,P,U,F,k,O,G){G===!0?n.vertexAttribIPointer(S,P,U,k,O):n.vertexAttribPointer(S,P,U,F,k,O)}function M(S,P,U,F){_();const k=F.attributes,O=U.getAttributes(),G=P.defaultAttributeValues;for(const B in O){const $=O[B];if($.location>=0){let Z=k[B];if(Z===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){const tt=Z.normalized,nt=Z.itemSize,It=t.get(Z);if(It===void 0)continue;const Tt=It.buffer,te=It.type,Wt=It.bytesPerElement,q=te===n.INT||te===n.UNSIGNED_INT||Z.gpuType===Zc;if(Z.isInterleavedBufferAttribute){const J=Z.data,ot=J.stride,Rt=Z.offset;if(J.isInstancedInterleavedBuffer){for(let xt=0;xt<$.locationSize;xt++)p($.location+xt,J.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<$.locationSize;xt++)g($.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let xt=0;xt<$.locationSize;xt++)w($.location+xt,nt/$.locationSize,te,tt,ot*Wt,(Rt+nt/$.locationSize*xt)*Wt,q)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<$.locationSize;J++)p($.location+J,Z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<$.locationSize;J++)g($.location+J);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let J=0;J<$.locationSize;J++)w($.location+J,nt/$.locationSize,te,tt,nt*Wt,nt/$.locationSize*J*Wt,q)}}else if(G!==void 0){const tt=G[B];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv($.location,tt);break;case 3:n.vertexAttrib3fv($.location,tt);break;case 4:n.vertexAttrib4fv($.location,tt);break;default:n.vertexAttrib1fv($.location,tt)}}}}v()}function b(){R();for(const S in i){const P=i[S];for(const U in P){const F=P[U];for(const k in F)h(F[k].object),delete F[k];delete P[U]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const U in P){const F=P[U];for(const k in F)h(F[k].object),delete F[k];delete P[U]}delete i[S.id]}function A(S){for(const P in i){const U=i[P];if(U[S.id]===void 0)continue;const F=U[S.id];for(const k in F)h(F[k].object),delete F[k];delete U[S.id]}}function R(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Jg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ci&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$i&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:T}}function Zg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new mn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const v=r?0:i,w=v*4;let M=p.clippingState||null;l.value=M,M=h(m,u,w,f);for(let b=0;b!==w;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=f;w!==_;++w,M+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Kg(n){let t=new WeakMap;function e(a,o){return o===Vl?a.mapping=ss:o===Gl&&(a.mapping=Gs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vl||o===Gl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Uu(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ln=4,_d=[.125,.215,.35,.446,.526,.582],Qn=20,jg=256,xr=new Ao,yd=new st;let hl=null,dl=0,ul=0,fl=!1;const Qg=new L;class vd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Qg}=r;hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(hl,dl,ul),this._renderer.xr.enabled=fl,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:mi,format:Ci,colorSpace:Xs,depthBuffer:!1},s=xd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,e,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=t_(r)),this._blurMaterial=i_(r,t,e),this._ggxMaterial=e_(r,t,e)}return s}_compileMaterial(t){const e=new Nt(new ze,t);this._renderer.compile(e,xr)}_sceneToCubeUV(t,e,i,s,r){const l=new wi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(yd),d.toneMapping=en,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Nt(new aa,new pe({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(yd),p=!0);for(let w=0;w<6;w++){const M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const b=this._cubeSize;Is(s,M*b,w>2?b:0,b,b),d.setRenderTarget(s),p&&d.render(_,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ss||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Is(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,xr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,f=d*u,{_lodMax:m}=this,_=this._sizeLods[i],g=3*_*(i>m-Ln?i-m+Ln:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,Is(r,g,p,3*_,2*_),s.setRenderTarget(r),s.render(o,xr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,Is(t,g,p,3*_,2*_),s.setRenderTarget(t),s.render(o,xr)}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ie("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[s];d.material=c;const u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qn-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Qn;g>Qn&&kt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qn}`);const p=[];let v=0;for(let A=0;A<Qn;++A){const R=A/_,y=Math.exp(-R*R/2);p.push(y),A===0?v+=y:A<g&&(v+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:w}=this;u.dTheta.value=m,u.mipInt.value=w-i;const M=this._sizeLods[s],b=3*M*(s>w-Ln?s-w+Ln:0),T=4*(this._cubeSize-M);Is(e,b,T,3*M,2*M),l.setRenderTarget(e),l.render(d,xr)}}function t_(n){const t=[],e=[],i=[];let s=n;const r=n-Ln+1+_d.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ln?l=_d[a-n+Ln-1]:a===0&&(l=0),e.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),w=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(y,_*m*T),w.set(u,g*m*T);const S=[T,T,T,T,T,T];M.set(S,p*m*T)}const b=new ze;b.setAttribute("position",new ri(v,_)),b.setAttribute("uv",new ri(w,g)),b.setAttribute("faceIndex",new ri(M,p)),i.push(new Nt(b,null)),s>Ln&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function xd(n,t,e){const i=new si(n,t,e);return i.texture.mapping=bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Is(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function e_(n,t,e){return new Ce({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Co(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function i_(n,t,e){const i=new Float32Array(Qn),s=new L(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Co(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Sd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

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
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Md(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Co(){return`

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
	`}function n_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Vl||l===Gl,h=l===ss||l===Gs;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new vd(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new vd(n)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function s_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Dr("WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,t,e,i){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let w=0,M=v.length;w<M;w+=3){const b=v[w+0],T=v[w+1],A=v[w+2];u.push(b,T,T,A,A,b)}}else if(m!==void 0){const v=m.array;_=m.version;for(let w=0,M=v.length/3-1;w<M;w+=3){const b=w+0,T=w+1,A=w+2;u.push(b,T,T,A,A,b)}}else return;const g=new(Su(u)?Ru:Pu)(u,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function a_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function o_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,t,e){const i=new WeakMap,s=new Ve;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*T*4*d),R=new Tu(A,b,T,d);R.type=$i,R.needsUpdate=!0;const y=M*4;for(let P=0;P<d;P++){const U=p[P],F=v[P],k=w[P],O=b*T*4*P;for(let G=0;G<U.count;G++){const B=G*y;m===!0&&(s.fromBufferAttribute(U,G),A[O+B+0]=s.x,A[O+B+1]=s.y,A[O+B+2]=s.z,A[O+B+3]=0),_===!0&&(s.fromBufferAttribute(F,G),A[O+B+4]=s.x,A[O+B+5]=s.y,A[O+B+6]=s.z,A[O+B+7]=0),g===!0&&(s.fromBufferAttribute(k,G),A[O+B+8]=s.x,A[O+B+9]=s.y,A[O+B+10]=s.z,A[O+B+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new _t(b,T)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function c_(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const h_={[Hc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[qc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function d_(n,t,e,i,s){const r=new si(t,e,{type:n,depthBuffer:i,stencilBuffer:s}),a=new si(t,e,{type:mi,depthBuffer:!1,stencilBuffer:!1}),o=new ze;o.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ge([0,2,0,0,2,0],2));const l=new Ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Nt(o,l),h=new Ao(-1,1,1,-1,0,1);let d=null,u=null,f=!1,m,_=null,g=[],p=!1;this.setSize=function(v,w){r.setSize(v,w),a.setSize(v,w);for(let M=0;M<g.length;M++){const b=g[M];b.setSize&&b.setSize(v,w)}},this.setEffects=function(v){g=v,p=g.length>0&&g[0].isRenderPass===!0;const w=r.width,M=r.height;for(let b=0;b<g.length;b++){const T=g[b];T.setSize&&T.setSize(w,M)}},this.begin=function(v,w){if(f||v.toneMapping===en&&g.length===0)return!1;if(_=w,w!==null){const M=w.width,b=w.height;(r.width!==M||r.height!==b)&&this.setSize(M,b)}return p===!1&&v.setRenderTarget(r),m=v.toneMapping,v.toneMapping=en,!0},this.hasRenderPass=function(){return p},this.end=function(v,w){v.toneMapping=m,f=!0;let M=r,b=a;for(let T=0;T<g.length;T++){const A=g[T];if(A.enabled!==!1&&(A.render(v,b,M,w),A.needsSwap!==!1)){const R=M;M=b,b=R}}if(d!==v.outputColorSpace||u!==v.toneMapping){d=v.outputColorSpace,u=v.toneMapping,l.defines={},ne.getTransfer(d)===me&&(l.defines.SRGB_TRANSFER="");const T=h_[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(_),v.render(c,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}const Vu=new je,Rc=new Js(1,1),Gu=new Tu,Hu=new Sp,Wu=new Iu,bd=[],wd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function ar(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Po(n,t){let e=wd[t];e===void 0&&(e=new Int32Array(t),wd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function p_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function m_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function g_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),Ye(e,i)}}function __(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),Ye(e,i)}}function y_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ed.set(i),n.uniformMatrix4fv(this.addr,!1,Ed),Ye(e,i)}}function v_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function S_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function b_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function E_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function T_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function A_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rc.compareFunction=e.isReversedDepthBuffer()?sh:nh,r=Rc):r=Vu,e.setTexture2D(t||r,s)}function C_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hu,s)}function P_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wu,s)}function R_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gu,s)}function D_(n){switch(n){case 5126:return u_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return y_;case 5124:case 35670:return v_;case 35667:case 35671:return x_;case 35668:case 35672:return S_;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return R_}}function L_(n,t){n.uniform1fv(this.addr,t)}function I_(n,t){const e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function U_(n,t){const e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function z_(n,t){const e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function N_(n,t){const e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function F_(n,t){const e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O_(n,t){const e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function B_(n,t){n.uniform1iv(this.addr,t)}function k_(n,t){n.uniform2iv(this.addr,t)}function V_(n,t){n.uniform3iv(this.addr,t)}function G_(n,t){n.uniform4iv(this.addr,t)}function H_(n,t){n.uniform1uiv(this.addr,t)}function W_(n,t){n.uniform2uiv(this.addr,t)}function X_(n,t){n.uniform3uiv(this.addr,t)}function q_(n,t){n.uniform4uiv(this.addr,t)}function Y_(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rc:a=Vu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hu,r[a])}function $_(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wu,r[a])}function Z_(n,t,e){const i=this.cache,s=t.length,r=Po(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function K_(n){switch(n){case 5126:return L_;case 35664:return I_;case 35665:return U_;case 35666:return z_;case 35674:return N_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}class j_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}}class Q_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}}class ty{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const pl=/(\w+)(\])?(\[|\.)?/g;function Cd(n,t){n.seq.push(t),n.map[t.id]=t}function ey(n,t,e){const i=n.name,s=i.length;for(pl.lastIndex=0;;){const r=pl.exec(i),a=pl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cd(e,c===void 0?new j_(o,n,t):new Q_(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ty(o),Cd(e,d)),e=d}}}class io{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ey(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Pd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const iy=37297;let ny=0;function sy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Rd=new $t;function ry(n){ne._getMatrix(Rd,ne.workingColorSpace,n);const t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case oo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sy(n.getShaderSource(t),o)}else return r}function ay(n,t){const e=ry(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const oy={[Hc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[qc]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Yc]:"Custom"};function ly(n,t){const e=oy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ba=new L;function cy(){ne.getLuminanceCoefficients(Ba);const n=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function dy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Er(n){return n!==""}function Ld(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(fy,my)}const py=new Map;function my(n,t){let e=Xt[t];if(e===void 0){const i=py.get(t);if(i!==void 0)e=Xt[i],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dc(e)}const gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(n){return n.replace(gy,_y)}function _y(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const yy={[Za]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function vy(n){return yy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xy={[ss]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[bo]:"ENVMAP_TYPE_CUBE_UV"};function Sy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":xy[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const My={[Gs]:"ENVMAP_MODE_REFRACTION"};function by(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":My[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wy={[uu]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ty(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ay(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=vy(e),c=Sy(e),h=by(e),d=Ey(e),u=Ty(e),f=hy(e),m=dy(r),_=s.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(g=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?Xt.tonemapping_pars_fragment:"",e.toneMapping!==en?ly("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ay("linearToOutputTexel",e.outputColorSpace),cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Dc(a),a=Ld(a,e),a=Id(a,e),o=Dc(o),o=Ld(o,e),o=Id(o,e),a=Ud(a),o=Ud(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=v+g+a,M=v+p+o,b=Pd(s,s.VERTEX_SHADER,w),T=Pd(s,s.FRAGMENT_SHADER,M);s.attachShader(_,b),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",O=U.trim(),G=F.trim(),B=k.trim();let $=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,T);else{const tt=Dd(s,b,"vertex"),nt=Dd(s,T,"fragment");ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+tt+`
`+nt)}else O!==""?kt("WebGLProgram: Program Info Log:",O):(G===""||B==="")&&(Z=!1);Z&&(P.diagnostics={runnable:$,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(T),R=new io(s,_),y=uy(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,iy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let Cy=0;class Py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ry(t),e.set(t,i)),i}}class Ry{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}}function Dy(n,t,e,i,s,r,a){const o=new is,l=new Py,c=new Set,h=[],d=new Map,u=s.logarithmicDepthBuffer;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,U,F){const k=U.fog,O=F.geometry,G=y.isMeshStandardMaterial?U.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),$=B&&B.mapping===bo?B.image.height:null,Z=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,nt=tt!==void 0?tt.length:0;let It=0;O.morphAttributes.position!==void 0&&(It=1),O.morphAttributes.normal!==void 0&&(It=2),O.morphAttributes.color!==void 0&&(It=3);let Tt,te,Wt,q;if(Z){const ye=qi[Z];Tt=ye.vertexShader,te=ye.fragmentShader}else Tt=y.vertexShader,te=y.fragmentShader,l.update(y),Wt=l.getVertexShaderID(y),q=l.getFragmentShaderID(y);const J=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Rt=F.isInstancedMesh===!0,xt=F.isBatchedMesh===!0,Yt=!!y.map,de=!!y.matcap,Vt=!!B,se=!!y.aoMap,ue=!!y.lightMap,Ht=!!y.bumpMap,Re=!!y.normalMap,D=!!y.displacementMap,De=!!y.emissiveMap,ee=!!y.metalnessMap,oe=!!y.roughnessMap,bt=y.anisotropy>0,C=y.clearcoat>0,x=y.dispersion>0,z=y.iridescence>0,Y=y.sheen>0,K=y.transmission>0,X=bt&&!!y.anisotropyMap,wt=C&&!!y.clearcoatMap,Q=C&&!!y.clearcoatNormalMap,Ct=C&&!!y.clearcoatRoughnessMap,Bt=z&&!!y.iridescenceMap,it=z&&!!y.iridescenceThicknessMap,dt=Y&&!!y.sheenColorMap,At=Y&&!!y.sheenRoughnessMap,Pt=!!y.specularMap,ct=!!y.specularColorMap,Jt=!!y.specularIntensityMap,I=K&&!!y.transmissionMap,gt=K&&!!y.thicknessMap,rt=!!y.gradientMap,yt=!!y.alphaMap,et=y.alphaTest>0,j=!!y.alphaHash,lt=!!y.extensions;let Gt=en;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Gt=n.toneMapping);const Ee={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Tt,fragmentShader:te,defines:y.defines,customVertexShaderID:Wt,customFragmentShaderID:q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:xt,batchingColor:xt&&F._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&F.instanceColor!==null,instancingMorph:Rt&&F.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Xs,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:de,envMap:Vt,envMapMode:Vt&&B.mapping,envMapCubeUVHeight:$,aoMap:se,lightMap:ue,bumpMap:Ht,normalMap:Re,displacementMap:D,emissiveMap:De,normalMapObjectSpace:Re&&y.normalMapType===rp,normalMapTangentSpace:Re&&y.normalMapType===ih,metalnessMap:ee,roughnessMap:oe,anisotropy:bt,anisotropyMap:X,clearcoat:C,clearcoatMap:wt,clearcoatNormalMap:Q,clearcoatRoughnessMap:Ct,dispersion:x,iridescence:z,iridescenceMap:Bt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:At,specularMap:Pt,specularColorMap:ct,specularIntensityMap:Jt,transmission:K,transmissionMap:I,thicknessMap:gt,gradientMap:rt,opaque:y.transparent===!1&&y.blending===he&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:et,alphaHash:j,combine:y.combine,mapUv:Yt&&_(y.map.channel),aoMapUv:se&&_(y.aoMap.channel),lightMapUv:ue&&_(y.lightMap.channel),bumpMapUv:Ht&&_(y.bumpMap.channel),normalMapUv:Re&&_(y.normalMap.channel),displacementMapUv:D&&_(y.displacementMap.channel),emissiveMapUv:De&&_(y.emissiveMap.channel),metalnessMapUv:ee&&_(y.metalnessMap.channel),roughnessMapUv:oe&&_(y.roughnessMap.channel),anisotropyMapUv:X&&_(y.anisotropyMap.channel),clearcoatMapUv:wt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Q&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(y.sheenRoughnessMap.channel),specularMapUv:Pt&&_(y.specularMap.channel),specularColorMapUv:ct&&_(y.specularColorMap.channel),specularIntensityMapUv:Jt&&_(y.specularIntensityMap.channel),transmissionMapUv:I&&_(y.transmissionMap.channel),thicknessMapUv:gt&&_(y.thicknessMap.channel),alphaMapUv:yt&&_(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Re||bt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Yt||yt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:It,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===me,decodeVideoTextureEmissive:De&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ce,flipSided:y.side===hi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:lt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&y.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(S,y),w(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function w(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const S=m[y.type];let P;if(S){const U=qi[S];P=Lr.clone(U.uniforms)}else P=y.uniforms;return P}function b(y,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new Ay(n,S,y,r),h.push(P),d.set(S,P)),P}function T(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),d.delete(y.cacheKey),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:R}}function Ly(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Iy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,f,m,_,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Iy),i.length>1&&i.sort(u||Nd),s.length>1&&s.sort(u||Nd)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Uy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function zy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new st};break;case"SpotLight":e={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Ny(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Fy=0;function Oy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n){const t=new zy,e=Ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new Ie,a=new Ie;function o(c){let h=0,d=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,w=0,M=0,b=0,T=0,A=0;c.sort(Oy);for(let y=0,S=c.length;y<S;y++){const P=c[y],U=P.color,F=P.intensity,k=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ws?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*F,d+=U.g*F,u+=U.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],F);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,$=e.get(P);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=G,f++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[_]=G;const B=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=B.matrix,P.castShadow){const $=e.get(P);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=O,M++}_++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=G,g++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const B=P.shadow,$=e.get(P);$.shadowIntensity=B.intensity,$.shadowBias=B.bias,$.shadowNormalBias=B.normalBias,$.shadowRadius=B.radius,$.shadowMapSize=B.mapSize,$.shadowCameraNear=B.camera.near,$.shadowCameraFar=B.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=G,m++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[p]=G,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==w||R.numSpotShadows!==M||R.numSpotMaps!==b||R.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=w,R.numSpotShadows=M,R.numSpotMaps=b,R.numLightProbes=A,i.version=Fy++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const w=c[p];if(w.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(w.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(w.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(w.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function Od(n){const t=new By(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ky(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Od(n),t.set(s,[o])):r>=a.length?(o=new Od(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Hy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Wy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Bd=new Ie,Sr=new L,ml=new L;function Xy(n,t,e){let i=new lh;const s=new _t,r=new _t,a=new Ve,o=new Jp,l=new $p,c={},h=e.maxTextureSize,d={[Nn]:hi,[hi]:Nn,[ce]:ce},u=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Vy,fragmentShader:Gy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new ze;m.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Nt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let p=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;T.type===Nf&&(kt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=Za);const y=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(tn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==this.type;F&&A.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=T.length;k<O;k++){const G=T[k],B=G.shadow;if(B===void 0){kt("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const $=B.getFrameExtents();if(s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y)),B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===wr){if(G.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new si(s.x,s.y,{format:Ws,type:mi,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Js(s.x,s.y,$i),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=_n,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We}else{G.isPointLight?(B.map=new Uu(s.x),B.map.depthTexture=new Xp(s.x,rn)):(B.map=new si(s.x,s.y),B.map.depthTexture=new Js(s.x,s.y,rn)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=_n;const tt=n.state.buffers.depth.getReversed();this.type===Za?(B.map.depthTexture.compareFunction=tt?sh:nh,B.map.depthTexture.minFilter=Ze,B.map.depthTexture.magFilter=Ze):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We)}B.camera.updateProjectionMatrix()}const Z=B.map.isWebGLCubeRenderTarget?6:1;for(let tt=0;tt<Z;tt++){if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(B.map),n.clear());const nt=B.getViewport(tt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),U.viewport(a)}if(G.isPointLight){const nt=B.camera,It=B.matrix,Tt=G.distance||nt.far;Tt!==nt.far&&(nt.far=Tt,nt.updateProjectionMatrix()),Sr.setFromMatrixPosition(G.matrixWorld),nt.position.copy(Sr),ml.copy(nt.position),ml.add(Hy[tt]),nt.up.copy(Wy[tt]),nt.lookAt(ml),nt.updateMatrixWorld(),It.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Bd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Bd,nt.coordinateSystem,nt.reversedDepth)}else B.updateMatrices(G);i=B.getFrustum(),M(A,R,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===wr&&v(B,R),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,P)};function v(T,A){const R=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(s.x,s.y,{format:Ws,type:mi})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,f,_,null)}function w(T,A,R,y){let S=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,F=A.uuid;let k=c[U];k===void 0&&(k={},c[U]=k);let O=k[F];O===void 0&&(O=S.clone(),k[F]=O,A.addEventListener("dispose",b)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,y===wr?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=n.properties.get(S);U.light=R}return S}function M(T,A,R,y,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===wr)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const F=t.update(T),k=T.material;if(Array.isArray(k)){const O=F.groups;for(let G=0,B=O.length;G<B;G++){const $=O[G],Z=k[$.materialIndex];if(Z&&Z.visible){const tt=w(T,Z,y,S);T.onBeforeShadow(n,T,A,R,F,tt,$),n.renderBufferDirect(R,null,F,tt,T,$),T.onAfterShadow(n,T,A,R,F,tt,$)}}}else if(k.visible){const O=w(T,k,y,S);T.onBeforeShadow(n,T,A,R,F,O,null),n.renderBufferDirect(R,null,F,O,T,null),T.onAfterShadow(n,T,A,R,F,O,null)}}const U=T.children;for(let F=0,k=U.length;F<k;F++)M(U[F],A,R,y,S)}function b(T){T.target.removeEventListener("dispose",b);for(const R in c){const y=c[R],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const qy={[Ul]:zl,[Nl]:Bl,[Fl]:kl,[Vs]:Ol,[zl]:Ul,[Bl]:Nl,[kl]:Fl,[Ol]:Vs};function Yy(n,t){function e(){let I=!1;const gt=new Ve;let rt=null;const yt=new Ve(0,0,0,0);return{setMask:function(et){rt!==et&&!I&&(n.colorMask(et,et,et,et),rt=et)},setLocked:function(et){I=et},setClear:function(et,j,lt,Gt,Ee){Ee===!0&&(et*=Gt,j*=Gt,lt*=Gt),gt.set(et,j,lt,Gt),yt.equals(gt)===!1&&(n.clearColor(et,j,lt,Gt),yt.copy(gt))},reset:function(){I=!1,rt=null,yt.set(-1,0,0,0)}}}function i(){let I=!1,gt=!1,rt=null,yt=null,et=null;return{setReversed:function(j){if(gt!==j){const lt=t.get("EXT_clip_control");j?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),gt=j;const Gt=et;et=null,this.setClear(Gt)}},getReversed:function(){return gt},setTest:function(j){j?J(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(j){rt!==j&&!I&&(n.depthMask(j),rt=j)},setFunc:function(j){if(gt&&(j=qy[j]),yt!==j){switch(j){case Ul:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=j}},setLocked:function(j){I=j},setClear:function(j){et!==j&&(gt&&(j=1-j),n.clearDepth(j),et=j)},reset:function(){I=!1,rt=null,yt=null,et=null,gt=!1}}}function s(){let I=!1,gt=null,rt=null,yt=null,et=null,j=null,lt=null,Gt=null,Ee=null;return{setTest:function(ye){I||(ye?J(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(ye){gt!==ye&&!I&&(n.stencilMask(ye),gt=ye)},setFunc:function(ye,Gi,cn){(rt!==ye||yt!==Gi||et!==cn)&&(n.stencilFunc(ye,Gi,cn),rt=ye,yt=Gi,et=cn)},setOp:function(ye,Gi,cn){(j!==ye||lt!==Gi||Gt!==cn)&&(n.stencilOp(ye,Gi,cn),j=ye,lt=Gi,Gt=cn)},setLocked:function(ye){I=ye},setClear:function(ye){Ee!==ye&&(n.clearStencil(ye),Ee=ye)},reset:function(){I=!1,gt=null,rt=null,yt=null,et=null,j=null,lt=null,Gt=null,Ee=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,w=null,M=null,b=null,T=null,A=new st(0,0,0),R=0,y=!1,S=null,P=null,U=null,F=null,k=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec($)[1]),G=B>=1):$.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=B>=2);let Z=null,tt={};const nt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Tt=new Ve().fromArray(nt),te=new Ve().fromArray(It);function Wt(I,gt,rt,yt){const et=new Uint8Array(4),j=n.createTexture();n.bindTexture(I,j),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<rt;lt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(gt+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return j}const q={};q[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Vs),Ht(!1),Re(Fh),J(n.CULL_FACE),se(tn);function J(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function ot(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Rt(I,gt){return d[I]!==gt?(n.bindFramebuffer(I,gt),d[I]=gt,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=gt),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function xt(I,gt){let rt=f,yt=!1;if(I){rt=u.get(gt),rt===void 0&&(rt=[],u.set(gt,rt));const et=I.textures;if(rt.length!==et.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let j=0,lt=et.length;j<lt;j++)rt[j]=n.COLOR_ATTACHMENT0+j;rt.length=et.length,yt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(rt)}function Yt(I){return m!==I?(n.useProgram(I),m=I,!0):!1}const de={[Kn]:n.FUNC_ADD,[Of]:n.FUNC_SUBTRACT,[Bf]:n.FUNC_REVERSE_SUBTRACT};de[kf]=n.MIN,de[Vf]=n.MAX;const Vt={[Gf]:n.ZERO,[Hf]:n.ONE,[Wf]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[Zf]:n.SRC_ALPHA_SATURATE,[Jf]:n.DST_COLOR,[qf]:n.DST_ALPHA,[Xf]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[Yf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[jf]:n.ONE_MINUS_CONSTANT_COLOR,[Qf]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(I,gt,rt,yt,et,j,lt,Gt,Ee,ye){if(I===tn){_===!0&&(ot(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),I!==Ff){if(I!==g||ye!==y){if((p!==Kn||M!==Kn)&&(n.blendEquation(n.FUNC_ADD),p=Kn,M=Kn),ye)switch(I){case he:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ae:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ie("WebGLState: Invalid blending: ",I);break}else switch(I){case he:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ae:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",I);break}v=null,w=null,b=null,T=null,A.set(0,0,0),R=0,g=I,y=ye}return}et=et||gt,j=j||rt,lt=lt||yt,(gt!==p||et!==M)&&(n.blendEquationSeparate(de[gt],de[et]),p=gt,M=et),(rt!==v||yt!==w||j!==b||lt!==T)&&(n.blendFuncSeparate(Vt[rt],Vt[yt],Vt[j],Vt[lt]),v=rt,w=yt,b=j,T=lt),(Gt.equals(A)===!1||Ee!==R)&&(n.blendColor(Gt.r,Gt.g,Gt.b,Ee),A.copy(Gt),R=Ee),g=I,y=!1}function ue(I,gt){I.side===ce?ot(n.CULL_FACE):J(n.CULL_FACE);let rt=I.side===hi;gt&&(rt=!rt),Ht(rt),I.blending===he&&I.transparent===!1?se(tn):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const yt=I.stencilWrite;o.setTest(yt),yt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),De(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(I){S!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),S=I)}function Re(I){I!==Uf?(J(n.CULL_FACE),I!==P&&(I===Fh?n.cullFace(n.BACK):I===zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),P=I}function D(I){I!==U&&(G&&n.lineWidth(I),U=I)}function De(I,gt,rt){I?(J(n.POLYGON_OFFSET_FILL),(F!==gt||k!==rt)&&(n.polygonOffset(gt,rt),F=gt,k=rt)):ot(n.POLYGON_OFFSET_FILL)}function ee(I){I?J(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function oe(I){I===void 0&&(I=n.TEXTURE0+O-1),Z!==I&&(n.activeTexture(I),Z=I)}function bt(I,gt,rt){rt===void 0&&(Z===null?rt=n.TEXTURE0+O-1:rt=Z);let yt=tt[rt];yt===void 0&&(yt={type:void 0,texture:void 0},tt[rt]=yt),(yt.type!==I||yt.texture!==gt)&&(Z!==rt&&(n.activeTexture(rt),Z=rt),n.bindTexture(I,gt||q[I]),yt.type=I,yt.texture=gt)}function C(){const I=tt[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function Y(){try{n.texSubImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function K(){try{n.texSubImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function Q(){try{n.texStorage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function Ct(){try{n.texStorage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function Bt(){try{n.texImage2D(...arguments)}catch(I){ie("WebGLState:",I)}}function it(){try{n.texImage3D(...arguments)}catch(I){ie("WebGLState:",I)}}function dt(I){Tt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Tt.copy(I))}function At(I){te.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),te.copy(I))}function Pt(I,gt){let rt=c.get(gt);rt===void 0&&(rt=new WeakMap,c.set(gt,rt));let yt=rt.get(I);yt===void 0&&(yt=n.getUniformBlockIndex(gt,I.name),rt.set(I,yt))}function ct(I,gt){const yt=c.get(gt).get(I);l.get(gt)!==yt&&(n.uniformBlockBinding(gt,yt,I.__bindingPointIndex),l.set(gt,yt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Z=null,tt={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,w=null,M=null,b=null,T=null,A=new st(0,0,0),R=0,y=!1,S=null,P=null,U=null,F=null,k=null,Tt.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ot,bindFramebuffer:Rt,drawBuffers:xt,useProgram:Yt,setBlending:se,setMaterial:ue,setFlipSided:Ht,setCullFace:Re,setLineWidth:D,setPolygonOffset:De,setScissorTest:ee,activeTexture:oe,bindTexture:bt,unbindTexture:C,compressedTexImage2D:x,compressedTexImage3D:z,texImage2D:Bt,texImage3D:it,updateUBOMapping:Pt,uniformBlockBinding:ct,texStorage2D:Q,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:dt,viewport:At,reset:Jt}}function Jy(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,x){return f?new OffscreenCanvas(C,x):Rr("canvas")}function _(C,x,z){let Y=1;const K=bt(C);if((K.width>z||K.height>z)&&(Y=z/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(Y*K.width),wt=Math.floor(Y*K.height);d===void 0&&(d=m(X,wt));const Q=x?m(X,wt):d;return Q.width=X,Q.height=wt,Q.getContext("2d").drawImage(C,0,0,X,wt),kt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+wt+")."),Q}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,x,z,Y,K=!1){if(C!==null){if(n[C]!==void 0)return n[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=x;if(x===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),x===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),x===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),x===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),x===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),x===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),x===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),x===n.RGBA){const wt=K?oo:ne.getTransfer(Y);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=wt===me?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(C,x){let z;return C?x===null||x===rn||x===Pr?z=n.DEPTH24_STENCIL8:x===$i?z=n.DEPTH32F_STENCIL8:x===Hs&&(z=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===Pr?z=n.DEPTH_COMPONENT24:x===$i?z=n.DEPTH_COMPONENT32F:x===Hs&&(z=n.DEPTH_COMPONENT16),z}function b(C,x){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==Ze?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function T(C){const x=C.target;x.removeEventListener("dispose",T),R(x),x.isVideoTexture&&h.delete(x)}function A(C){const x=C.target;x.removeEventListener("dispose",A),S(x)}function R(C){const x=i.get(C);if(x.__webglInit===void 0)return;const z=C.source,Y=u.get(z);if(Y){const K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&y(C),Object.keys(Y).length===0&&u.delete(z)}i.remove(C)}function y(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const z=C.source,Y=u.get(z);delete Y[x.__cacheKey],a.memory.textures--}function S(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)n.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else n.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)n.deleteFramebuffer(x.__webglFramebuffer[Y]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=C.textures;for(let Y=0,K=z.length;Y<K;Y++){const X=i.get(z[Y]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(z[Y])}i.remove(C)}let P=0;function U(){P=0}function F(){const C=P;return C>=s.maxTextures&&kt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function k(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function O(C,x){const z=i.get(C);if(C.isVideoTexture&&ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const Y=C.image;if(Y===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,C,x);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+x)}function G(C,x){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){q(z,C,x);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+x)}function B(C,x){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){q(z,C,x);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+x)}function $(C,x){const z=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&z.__version!==C.version){J(z,C,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+x)}const Z={[Hl]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[Wl]:n.MIRRORED_REPEAT},tt={[We]:n.NEAREST,[np]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[Ze]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},nt={[ap]:n.NEVER,[dp]:n.ALWAYS,[op]:n.LESS,[nh]:n.LEQUAL,[lp]:n.EQUAL,[sh]:n.GEQUAL,[cp]:n.GREATER,[hp]:n.NOTEQUAL};function It(C,x){if(x.type===$i&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ze||x.magFilter===No||x.magFilter===fa||x.magFilter===ts||x.minFilter===Ze||x.minFilter===No||x.minFilter===fa||x.minFilter===ts)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Z[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Z[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Z[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,tt[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,tt[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===We||x.minFilter!==fa&&x.minFilter!==ts||x.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Tt(C,x){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",T));const Y=x.source;let K=u.get(Y);K===void 0&&(K={},u.set(Y,K));const X=k(x);if(X!==C.__cacheKey){K[X]===void 0&&(K[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[X].usedTimes++;const wt=K[C.__cacheKey];wt!==void 0&&(K[C.__cacheKey].usedTimes--,wt.usedTimes===0&&y(x)),C.__cacheKey=X,C.__webglTexture=K[X].texture}return z}function te(C,x,z){return Math.floor(Math.floor(C/z)/x)}function Wt(C,x,z,Y){const X=C.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,z,Y,x.data);else{X.sort((it,dt)=>it.start-dt.start);let wt=0;for(let it=1;it<X.length;it++){const dt=X[wt],At=X[it],Pt=dt.start+dt.count,ct=te(At.start,x.width,4),Jt=te(dt.start,x.width,4);At.start<=Pt+1&&ct===Jt&&te(At.start+At.count-1,x.width,4)===ct?dt.count=Math.max(dt.count,At.start+At.count-dt.start):(++wt,X[wt]=At)}X.length=wt+1;const Q=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let it=0,dt=X.length;it<dt;it++){const At=X[it],Pt=Math.floor(At.start/4),ct=Math.ceil(At.count/4),Jt=Pt%x.width,I=Math.floor(Pt/x.width),gt=ct,rt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,Jt,I,gt,rt,z,Y,x.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Q),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function q(C,x,z){let Y=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=n.TEXTURE_3D);const K=Tt(C,x),X=x.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+z);const wt=i.get(X);if(X.version!==wt.__version||K===!0){e.activeTexture(n.TEXTURE0+z);const Q=ne.getPrimaries(ne.workingColorSpace),Ct=x.colorSpace===Dn?null:ne.getPrimaries(x.colorSpace),Bt=x.colorSpace===Dn||Q===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let it=_(x.image,!1,s.maxTextureSize);it=oe(x,it);const dt=r.convert(x.format,x.colorSpace),At=r.convert(x.type);let Pt=w(x.internalFormat,dt,At,x.colorSpace,x.isVideoTexture);It(Y,x);let ct;const Jt=x.mipmaps,I=x.isVideoTexture!==!0,gt=wt.__version===void 0||K===!0,rt=X.dataReady,yt=b(x,it);if(x.isDepthTexture)Pt=M(x.format===es,x.type),gt&&(I?e.texStorage2D(n.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Pt,it.width,it.height,0,dt,At,null));else if(x.isDataTexture)if(Jt.length>0){I&&gt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,Jt[0].width,Jt[0].height);for(let et=0,j=Jt.length;et<j;et++)ct=Jt[et],I?rt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ct.width,ct.height,dt,At,ct.data):e.texImage2D(n.TEXTURE_2D,et,Pt,ct.width,ct.height,0,dt,At,ct.data);x.generateMipmaps=!1}else I?(gt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,it.width,it.height),rt&&Wt(x,it,dt,At)):e.texImage2D(n.TEXTURE_2D,0,Pt,it.width,it.height,0,dt,At,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){I&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,Jt[0].width,Jt[0].height,it.depth);for(let et=0,j=Jt.length;et<j;et++)if(ct=Jt[et],x.format!==Ci)if(dt!==null)if(I){if(rt)if(x.layerUpdates.size>0){const lt=gd(ct.width,ct.height,x.format,x.type);for(const Gt of x.layerUpdates){const Ee=ct.data.subarray(Gt*lt/ct.data.BYTES_PER_ELEMENT,(Gt+1)*lt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Gt,ct.width,ct.height,1,dt,Ee)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,dt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Pt,ct.width,ct.height,it.depth,0,ct.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,dt,At,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Pt,ct.width,ct.height,it.depth,0,dt,At,ct.data)}else{I&&gt&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,Jt[0].width,Jt[0].height);for(let et=0,j=Jt.length;et<j;et++)ct=Jt[et],x.format!==Ci?dt!==null?I?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Pt,ct.width,ct.height,0,ct.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?rt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ct.width,ct.height,dt,At,ct.data):e.texImage2D(n.TEXTURE_2D,et,Pt,ct.width,ct.height,0,dt,At,ct.data)}else if(x.isDataArrayTexture)if(I){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,it.width,it.height,it.depth),rt)if(x.layerUpdates.size>0){const et=gd(it.width,it.height,x.format,x.type);for(const j of x.layerUpdates){const lt=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,dt,At,lt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,At,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,dt,At,it.data);else if(x.isData3DTexture)I?(gt&&e.texStorage3D(n.TEXTURE_3D,yt,Pt,it.width,it.height,it.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,At,it.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,dt,At,it.data);else if(x.isFramebufferTexture){if(gt)if(I)e.texStorage2D(n.TEXTURE_2D,yt,Pt,it.width,it.height);else{let et=it.width,j=it.height;for(let lt=0;lt<yt;lt++)e.texImage2D(n.TEXTURE_2D,lt,Pt,et,j,0,dt,At,null),et>>=1,j>>=1}}else if(Jt.length>0){if(I&&gt){const et=bt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,yt,Pt,et.width,et.height)}for(let et=0,j=Jt.length;et<j;et++)ct=Jt[et],I?rt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,At,ct):e.texImage2D(n.TEXTURE_2D,et,Pt,dt,At,ct);x.generateMipmaps=!1}else if(I){if(gt){const et=bt(it);e.texStorage2D(n.TEXTURE_2D,yt,Pt,et.width,et.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,At,it)}else e.texImage2D(n.TEXTURE_2D,0,Pt,dt,At,it);g(x)&&p(Y),wt.__version=X.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function J(C,x,z){if(x.image.length!==6)return;const Y=Tt(C,x),K=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+z);const X=i.get(K);if(K.version!==X.__version||Y===!0){e.activeTexture(n.TEXTURE0+z);const wt=ne.getPrimaries(ne.workingColorSpace),Q=x.colorSpace===Dn?null:ne.getPrimaries(x.colorSpace),Ct=x.colorSpace===Dn||wt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Bt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Bt&&!it?dt[j]=_(x.image[j],!0,s.maxCubemapSize):dt[j]=it?x.image[j].image:x.image[j],dt[j]=oe(x,dt[j]);const At=dt[0],Pt=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),Jt=w(x.internalFormat,Pt,ct,x.colorSpace),I=x.isVideoTexture!==!0,gt=X.__version===void 0||Y===!0,rt=K.dataReady;let yt=b(x,At);It(n.TEXTURE_CUBE_MAP,x);let et;if(Bt){I&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Jt,At.width,At.height);for(let j=0;j<6;j++){et=dt[j].mipmaps;for(let lt=0;lt<et.length;lt++){const Gt=et[lt];x.format!==Ci?Pt!==null?I?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,0,0,Gt.width,Gt.height,Pt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,Jt,Gt.width,Gt.height,0,Gt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,0,0,Gt.width,Gt.height,Pt,ct,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt,Jt,Gt.width,Gt.height,0,Pt,ct,Gt.data)}}}else{if(et=x.mipmaps,I&&gt){et.length>0&&yt++;const j=bt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(it){I?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Pt,ct,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,dt[j].width,dt[j].height,0,Pt,ct,dt[j].data);for(let lt=0;lt<et.length;lt++){const Ee=et[lt].image[j].image;I?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,0,0,Ee.width,Ee.height,Pt,ct,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,Jt,Ee.width,Ee.height,0,Pt,ct,Ee.data)}}else{I?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Pt,ct,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Pt,ct,dt[j]);for(let lt=0;lt<et.length;lt++){const Gt=et[lt];I?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,0,0,Pt,ct,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,lt+1,Jt,Pt,ct,Gt.image[j])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function ot(C,x,z,Y,K,X){const wt=r.convert(z.format,z.colorSpace),Q=r.convert(z.type),Ct=w(z.internalFormat,wt,Q,z.colorSpace),Bt=i.get(x),it=i.get(z);if(it.__renderTarget=x,!Bt.__hasExternalTextures){const dt=Math.max(1,x.width>>X),At=Math.max(1,x.height>>X);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,X,Ct,dt,At,x.depth,0,wt,Q,null):e.texImage2D(K,X,Ct,dt,At,0,wt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,K,it.__webglTexture,0,D(x)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,K,it.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(C,x,z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,X=M(x.stencilBuffer,K),wt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D(x),X,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,D(x),X,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,X,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,C)}else{const Y=x.textures;for(let K=0;K<Y.length;K++){const X=Y[K],wt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),Ct=w(X.internalFormat,wt,Q,X.colorSpace);De(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D(x),Ct,x.width,x.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,D(x),Ct,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(C,x,z){const Y=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(x.depthTexture);if(K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y){if(K.__webglInit===void 0&&(K.__webglInit=!0,x.depthTexture.addEventListener("dispose",T)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),It(n.TEXTURE_CUBE_MAP,x.depthTexture);const Bt=r.convert(x.depthTexture.format),it=r.convert(x.depthTexture.type);let dt;x.depthTexture.format===_n?dt=n.DEPTH_COMPONENT24:x.depthTexture.format===es&&(dt=n.DEPTH24_STENCIL8);for(let At=0;At<6;At++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,dt,x.width,x.height,0,Bt,it,null)}}else O(x.depthTexture,0);const X=K.__webglTexture,wt=D(x),Q=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Ct=x.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===_n)De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Q,X,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Q,X,0);else if(x.depthTexture.format===es)De(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,Q,X,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,Q,X,0);else throw new Error("Unknown depthTexture format")}function Yt(C){const x=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Y=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let Y=0;Y<6;Y++)xt(x.__webglFramebuffer[Y],C,Y);else{const Y=C.texture.mipmaps;Y&&Y.length>0?xt(x.__webglFramebuffer[0],C,0):xt(x.__webglFramebuffer,C,0)}else if(z){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=n.createRenderbuffer(),Rt(x.__webglDepthbuffer[Y],C,!1);else{const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}else{const Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Rt(x.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,x,z){const Y=i.get(C);x!==void 0&&ot(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Yt(C)}function Vt(C){const x=C.texture,z=i.get(C),Y=i.get(x);C.addEventListener("dispose",A);const K=C.textures,X=C.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=x.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let Ct=0;Ct<x.mipmaps.length;Ct++)z.__webglFramebuffer[Q][Ct]=n.createFramebuffer()}else z.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)z.__webglFramebuffer[Q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let Q=0,Ct=K.length;Q<Ct;Q++){const Bt=i.get(K[Q]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&De(C)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<K.length;Q++){const Ct=K[Q];z.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const Bt=r.convert(Ct.format,Ct.colorSpace),it=r.convert(Ct.type),dt=w(Ct.internalFormat,Bt,it,Ct.colorSpace,C.isXRRenderTarget===!0),At=D(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,dt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),It(n.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)ot(z.__webglFramebuffer[Q][Ct],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct);else ot(z.__webglFramebuffer[Q],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let Q=0,Ct=K.length;Q<Ct;Q++){const Bt=K[Q],it=i.get(Bt);let dt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),It(dt,Bt),ot(z.__webglFramebuffer,C,Bt,n.COLOR_ATTACHMENT0+Q,dt,0),g(Bt)&&p(dt)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,Y.__webglTexture),It(Q,x),x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)ot(z.__webglFramebuffer[Ct],C,x,n.COLOR_ATTACHMENT0,Q,Ct);else ot(z.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,Q,0);g(x)&&p(Q),e.unbindTexture()}C.depthBuffer&&Yt(C)}function se(C){const x=C.textures;for(let z=0,Y=x.length;z<Y;z++){const K=x[z];if(g(K)){const X=v(C),wt=i.get(K).__webglTexture;e.bindTexture(X,wt),p(X),e.unbindTexture()}}}const ue=[],Ht=[];function Re(C){if(C.samples>0){if(De(C)===!1){const x=C.textures,z=C.width,Y=C.height;let K=n.COLOR_BUFFER_BIT;const X=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(C),Q=x.length>1;if(Q)for(let Bt=0;Bt<x.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Bt=0;Bt<x.length;Bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Bt]);const it=i.get(x[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,z,Y,0,0,z,Y,K,n.NEAREST),l===!0&&(ue.length=0,Ht.length=0,ue.push(n.COLOR_ATTACHMENT0+Bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ue.push(X),Ht.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Bt=0;Bt<x.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Bt]);const it=i.get(x[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function D(C){return Math.min(s.maxSamples,C.samples)}function De(C){const x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ee(C){const x=a.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function oe(C,x){const z=C.colorSpace,Y=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Xs&&z!==Dn&&(ne.getTransfer(z)===me?(Y!==Ci||K!==Ti)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",z)),x}function bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=$,this.rebindTextures=de,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function $y(n,t){function e(i,s=Dn){let r;const a=ne.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return n.BYTE;if(i===mu)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Zc)return n.INT;if(i===rn)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===vu)return n.RGB;if(i===Ci)return n.RGBA;if(i===_n)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===xu)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===th)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===to)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Zl||i===Kl||i===jl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Zl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tc)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===dc||i===uc||i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===_c||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===xc||i===Sc||i===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`;class jy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Fu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ce({vertexShader:Zy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qy extends hs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new jy,p={},v=e.getContextAttributes();let w=null,M=null;const b=[],T=[],A=new _t;let R=null;const y=new wi;y.viewport=new Ve;const S=new wi;S.viewport=new Ve;const P=[y,S],U=new rm;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=b[q];return J===void 0&&(J=new sl,b[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=b[q];return J===void 0&&(J=new sl,b[q]=J),J.getGripSpace()},this.getHand=function(q){let J=b[q];return J===void 0&&(J=new sl,b[q]=J),J.getHandSpace()};function O(q){const J=T.indexOf(q.inputSource);if(J===-1)return;const ot=b[J];ot!==void 0&&(ot.update(q.inputSource,q.frame,c||a),ot.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",B);for(let q=0;q<b.length;q++){const J=T[q];J!==null&&(T[q]=null,b[q].disconnect(J))}F=null,k=null,g.reset();for(const q in p)delete p[q];t.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Rt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?es:_n,Rt=v.stencil?Pr:rn);const Yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new si(u.textureWidth,u.textureHeight,{format:Ci,type:Ti,depthTexture:new Js(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new si(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(q){for(let J=0;J<q.removed.length;J++){const ot=q.removed[J],Rt=T.indexOf(ot);Rt>=0&&(T[Rt]=null,b[Rt].disconnect(ot))}for(let J=0;J<q.added.length;J++){const ot=q.added[J];let Rt=T.indexOf(ot);if(Rt===-1){for(let Yt=0;Yt<b.length;Yt++)if(Yt>=T.length){T.push(ot),Rt=Yt;break}else if(T[Yt]===null){T[Yt]=ot,Rt=Yt;break}if(Rt===-1)break}const xt=b[Rt];xt&&xt.connect(ot)}}const $=new L,Z=new L;function tt(q,J,ot){$.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(ot.matrixWorld);const Rt=$.distanceTo(Z),xt=J.projectionMatrix.elements,Yt=ot.projectionMatrix.elements,de=xt[14]/(xt[10]-1),Vt=xt[14]/(xt[10]+1),se=(xt[9]+1)/xt[5],ue=(xt[9]-1)/xt[5],Ht=(xt[8]-1)/xt[0],Re=(Yt[8]+1)/Yt[0],D=de*Ht,De=de*Re,ee=Rt/(-Ht+Re),oe=ee*-Ht;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oe),q.translateZ(ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xt[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const bt=de+ee,C=Vt+ee,x=D-oe,z=De+(Rt-oe),Y=se*Vt/C*bt,K=ue*Vt/C*bt;q.projectionMatrix.makePerspective(x,z,Y,K,bt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,ot=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),U.near=S.near=y.near=J,U.far=S.far=y.far=ot,(F!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,k=U.far),U.layers.mask=q.layers.mask|6,y.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Rt=q.parent,xt=U.cameras;nt(U,Rt);for(let Yt=0;Yt<xt.length;Yt++)nt(xt[Yt],Rt);xt.length===2?tt(U,y,S):U.projectionMatrix.copy(y.projectionMatrix),It(q,U,Rt)};function It(q,J,ot){ot===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ot.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ec*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let Tt=null;function te(q,J){if(h=J.getViewerPose(c||a),m=J,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Rt=!1;ot.length!==U.cameras.length&&(U.cameras.length=0,Rt=!0);for(let Vt=0;Vt<ot.length;Vt++){const se=ot[Vt];let ue=null;if(f!==null)ue=f.getViewport(se);else{const Re=d.getViewSubImage(u,se);ue=Re.viewport,Vt===0&&(t.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(M))}let Ht=P[Vt];Ht===void 0&&(Ht=new wi,Ht.layers.enable(Vt),Ht.viewport=new Ve,P[Vt]=Ht),Ht.matrix.fromArray(se.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(se.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ue.x,ue.y,ue.width,ue.height),Vt===0&&(U.matrix.copy(Ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Rt===!0&&U.cameras.push(Ht)}const xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const Vt=d.getDepthInformation(ot[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Vt=0;Vt<ot.length;Vt++){const se=ot[Vt].camera;if(se){let ue=p[se];ue||(ue=new Fu,p[se]=ue);const Ht=d.getCameraImage(se);ue.sourceTexture=Ht}}}}for(let ot=0;ot<b.length;ot++){const Rt=T[ot],xt=b[ot];Rt!==null&&xt!==void 0&&xt.update(Rt,J,c||a)}Tt&&Tt(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const Wt=new ku;Wt.setAnimationLoop(te),this.setAnimationLoop=function(q){Tt=q},this.dispose=function(){}}}const $n=new Fn,tv=new Ie;function ev(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Du(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),w=v.envMap,M=v.envMapRotation;w&&(g.envMap.value=w,$n.copy(M),$n.x*=-1,$n.y*=-1,$n.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),g.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler($n)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){const M=w.program;i.uniformBlockBinding(v,M)}function c(v,w){let M=s[v.id];M===void 0&&(m(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",g));const b=w.program;i.updateUBOMapping(v,b);const T=t.render.frame;r[v.id]!==T&&(u(v),r[v.id]=T)}function h(v){const w=d();v.__bindingPointIndex=w;const M=n.createBuffer(),b=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const w=s[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,A=M.length;T<A;T++){const R=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,S=R.length;y<S;y++){const P=R[y];if(f(P,T,y,b)===!0){const U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let O=0;O<F.length;O++){const G=F[O],B=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,U+k,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,w,M,b){const T=v.value,A=w+"_"+M;if(b[A]===void 0)return typeof T=="number"||typeof T=="boolean"?b[A]=T:b[A]=T.clone(),!0;{const R=b[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(v){const w=v.uniforms;let M=0;const b=16;for(let A=0,R=w.length;A<R;A++){const y=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,P=y.length;S<P;S++){const U=y[S],F=Array.isArray(U.value)?U.value:[U.value];for(let k=0,O=F.length;k<O;k++){const G=F[k],B=_(G),$=M%b,Z=$%B.boundary,tt=$+Z;M+=Z,tt!==0&&b-tt<B.storage&&(M+=b-tt),U.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=B.storage}}}const T=M%b;return T>0&&(M+=b-T),v.__size=M,v.__cache={},this}function _(v){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):kt("WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){const w=v.target;w.removeEventListener("dispose",g);const M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}const nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function sv(){return Hi===null&&(Hi=new oh(nv,16,16,Ws,mi),Hi.name="DFG_LUT",Hi.minFilter=Ze,Hi.magFilter=Ze,Hi.wrapS=Fi,Hi.wrapT=Fi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class rv{constructor(t={}){const{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=f,g=new Set([eh,th,Qc]),p=new Set([Ti,rn,Hs,Pr,Kc,jc]),v=new Uint32Array(4),w=new Int32Array(4);let M=null,b=null;const T=[],A=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let S=!1;this._outputColorSpace=ci;let P=0,U=0,F=null,k=-1,O=null;const G=new Ve,B=new Ve;let $=null;const Z=new st(0);let tt=0,nt=e.width,It=e.height,Tt=1,te=null,Wt=null;const q=new Ve(0,0,nt,It),J=new Ve(0,0,nt,It);let ot=!1;const Rt=new lh;let xt=!1,Yt=!1;const de=new Ie,Vt=new L,se=new Ve,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function Re(){return F===null?Tt:1}let D=i;function De(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",ye,!1),D===null){const N="webgl2";if(D=De(N,E),D===null)throw De(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw ie("WebGLRenderer: "+E.message),E}let ee,oe,bt,C,x,z,Y,K,X,wt,Q,Ct,Bt,it,dt,At,Pt,ct,Jt,I,gt,rt,yt,et;function j(){ee=new s_(D),ee.init(),rt=new $y(D,ee),oe=new $g(D,ee,t,rt),bt=new Yy(D,ee),oe.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),C=new o_(D),x=new Ly,z=new Jy(D,ee,bt,x,oe,rt,C),Y=new Kg(y),K=new n_(y),X=new dm(D),yt=new Yg(D,X),wt=new r_(D,X,C,yt),Q=new c_(D,wt,X,C),Jt=new l_(D,oe,z),At=new Zg(x),Ct=new Dy(y,Y,K,ee,oe,yt,At),Bt=new ev(y,x),it=new Uy,dt=new ky(ee),ct=new qg(y,Y,K,bt,Q,m,l),Pt=new Xy(y,Q,oe),et=new iv(D,C,oe,bt),I=new Jg(D,ee,C),gt=new a_(D,ee,C),C.programs=Ct.programs,y.capabilities=oe,y.extensions=ee,y.properties=x,y.renderLists=it,y.shadowMap=Pt,y.state=bt,y.info=C}j(),_!==Ti&&(R=new d_(_,e.width,e.height,s,r));const lt=new Qy(y,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(E){E!==void 0&&(Tt=E,this.setSize(nt,It,!1))},this.getSize=function(E){return E.set(nt,It)},this.setSize=function(E,N,W=!0){if(lt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=E,It=N,e.width=Math.floor(E*Tt),e.height=Math.floor(N*Tt),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(nt*Tt,It*Tt).floor()},this.setDrawingBufferSize=function(E,N,W){nt=E,It=N,Tt=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(_===Ti){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,N,W,H){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,N,W,H),bt.viewport(G.copy(q).multiplyScalar(Tt).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,N,W,H){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,N,W,H),bt.scissor(B.copy(J).multiplyScalar(Tt).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){bt.setScissorTest(ot=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){Wt=E},this.getClearColor=function(E){return E.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let H=0;if(E){let V=!1;if(F!==null){const ut=F.texture.format;V=g.has(ut)}if(V){const ut=F.texture.type,Mt=p.has(ut),mt=ct.getClearColor(),Et=ct.getClearAlpha(),Dt=mt.r,Ft=mt.g,Ut=mt.b;Mt?(v[0]=Dt,v[1]=Ft,v[2]=Ut,v[3]=Et,D.clearBufferuiv(D.COLOR,0,v)):(w[0]=Dt,w[1]=Ft,w[2]=Ut,w[3]=Et,D.clearBufferiv(D.COLOR,0,w))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),W&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),ct.dispose(),it.dispose(),dt.dispose(),x.dispose(),Y.dispose(),K.dispose(),Q.dispose(),yt.dispose(),et.dispose(),Ct.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Rh),lt.removeEventListener("sessionend",Dh),Gn.stop()};function Gt(E){E.preventDefault(),co("WebGLRenderer: Context Lost."),S=!0}function Ee(){co("WebGLRenderer: Context Restored."),S=!1;const E=C.autoReset,N=Pt.enabled,W=Pt.autoUpdate,H=Pt.needsUpdate,V=Pt.type;j(),C.autoReset=E,Pt.enabled=N,Pt.autoUpdate=W,Pt.needsUpdate=H,Pt.type=V}function ye(E){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Gi(E){const N=E.target;N.removeEventListener("dispose",Gi),cn(N)}function cn(E){wf(E),x.remove(E)}function wf(E){const N=x.get(E).programs;N!==void 0&&(N.forEach(function(W){Ct.releaseProgram(W)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,H,V,ut){N===null&&(N=ue);const Mt=V.isMesh&&V.matrixWorld.determinant()<0,mt=Tf(E,N,W,H,V);bt.setMaterial(H,Mt);let Et=W.index,Dt=1;if(H.wireframe===!0){if(Et=wt.getWireframeAttribute(W),Et===void 0)return;Dt=2}const Ft=W.drawRange,Ut=W.attributes.position;let Zt=Ft.start*Dt,Se=(Ft.start+Ft.count)*Dt;ut!==null&&(Zt=Math.max(Zt,ut.start*Dt),Se=Math.min(Se,(ut.start+ut.count)*Dt)),Et!==null?(Zt=Math.max(Zt,0),Se=Math.min(Se,Et.count)):Ut!=null&&(Zt=Math.max(Zt,0),Se=Math.min(Se,Ut.count));const Ne=Se-Zt;if(Ne<0||Ne===1/0)return;yt.setup(V,H,mt,W,Et);let Fe,we=I;if(Et!==null&&(Fe=X.get(Et),we=gt,we.setIndex(Fe)),V.isMesh)H.wireframe===!0?(bt.setLineWidth(H.wireframeLinewidth*Re()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(V.isLine){let zt=H.linewidth;zt===void 0&&(zt=1),bt.setLineWidth(zt*Re()),V.isLineSegments?we.setMode(D.LINES):V.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else V.isPoints?we.setMode(D.POINTS):V.isSprite&&we.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Dr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,ve=V._multiDrawCounts,le=V._multiDrawCount,yi=Et?X.get(Et).bytesPerElement:1,ps=x.get(H).currentProgram.getUniforms();for(let vi=0;vi<le;vi++)ps.setValue(D,"_gl_DrawID",vi),we.render(zt[vi]/yi,ve[vi])}else if(V.isInstancedMesh)we.renderInstances(Zt,Ne,V.count);else if(W.isInstancedBufferGeometry){const zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ve=Math.min(W.instanceCount,zt);we.renderInstances(Zt,Ne,ve)}else we.render(Zt,Ne)};function Ph(E,N,W){E.transparent===!0&&E.side===ce&&E.forceSinglePass===!1?(E.side=hi,E.needsUpdate=!0,ua(E,N,W),E.side=Nn,E.needsUpdate=!0,ua(E,N,W),E.side=ce):ua(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),b=dt.get(W),b.init(N),A.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights();const H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ut=V.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const mt=ut[Mt];Ph(mt,W,V),H.add(mt)}else Ph(ut,W,V),H.add(ut)}),b=A.pop(),H},this.compileAsync=function(E,N,W=null){const H=this.compile(E,N,W);return new Promise(V=>{function ut(){if(H.forEach(function(Mt){x.get(Mt).currentProgram.isReady()&&H.delete(Mt)}),H.size===0){V(E);return}setTimeout(ut,10)}ee.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Io=null;function Ef(E){Io&&Io(E)}function Rh(){Gn.stop()}function Dh(){Gn.start()}const Gn=new ku;Gn.setAnimationLoop(Ef),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(E){Io=E,lt.setAnimationLoop(E),E===null?Gn.stop():Gn.start()},lt.addEventListener("sessionstart",Rh),lt.addEventListener("sessionend",Dh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;const W=lt.enabled===!0&&lt.isPresenting===!0,H=R!==null&&(F===null||W)&&R.begin(y,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,N,F),b=dt.get(E,A.length),b.init(N),A.push(b),de.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Rt.setFromProjectionMatrix(de,Zi,N.reversedDepth),Yt=this.localClippingEnabled,xt=At.init(this.clippingPlanes,Yt),M=it.get(E,T.length),M.init(),T.push(M),lt.enabled===!0&&lt.isPresenting===!0){const Mt=y.xr.getDepthSensingMesh();Mt!==null&&Uo(Mt,N,-1/0,y.sortObjects)}Uo(E,N,0,y.sortObjects),M.finish(),y.sortObjects===!0&&M.sort(te,Wt),Ht=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ht&&ct.addToRenderList(M,E),this.info.render.frame++,xt===!0&&At.beginShadows();const V=b.state.shadowsArray;if(Pt.render(V,E,N),xt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&R.hasRenderPass())===!1){const Mt=M.opaque,mt=M.transmissive;if(b.setupLights(),N.isArrayCamera){const Et=N.cameras;if(mt.length>0)for(let Dt=0,Ft=Et.length;Dt<Ft;Dt++){const Ut=Et[Dt];Ih(Mt,mt,E,Ut)}Ht&&ct.render(E);for(let Dt=0,Ft=Et.length;Dt<Ft;Dt++){const Ut=Et[Dt];Lh(M,E,Ut,Ut.viewport)}}else mt.length>0&&Ih(Mt,mt,E,N),Ht&&ct.render(E),Lh(M,E,N)}F!==null&&U===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),H&&R.end(y),E.isScene===!0&&E.onAfterRender(y,E,N),yt.resetDefaultState(),k=-1,O=null,A.pop(),A.length>0?(b=A[A.length-1],xt===!0&&At.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function Uo(E,N,W,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Rt.intersectsSprite(E)){H&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);const Mt=Q.update(E),mt=E.material;mt.visible&&M.push(E,Mt,mt,W,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Rt.intersectsObject(E))){const Mt=Q.update(E),mt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),se.copy(Mt.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(mt)){const Et=Mt.groups;for(let Dt=0,Ft=Et.length;Dt<Ft;Dt++){const Ut=Et[Dt],Zt=mt[Ut.materialIndex];Zt&&Zt.visible&&M.push(E,Mt,Zt,W,se.z,Ut)}}else mt.visible&&M.push(E,Mt,mt,W,se.z,null)}}const ut=E.children;for(let Mt=0,mt=ut.length;Mt<mt;Mt++)Uo(ut[Mt],N,W,H)}function Lh(E,N,W,H){const{opaque:V,transmissive:ut,transparent:Mt}=E;b.setupLightsView(W),xt===!0&&At.setGlobalState(y.clippingPlanes,W),H&&bt.viewport(G.copy(H)),V.length>0&&da(V,N,W),ut.length>0&&da(ut,N,W),Mt.length>0&&da(Mt,N,W),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ih(E,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){const Zt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new si(1,1,{generateMipmaps:!0,type:Zt?mi:Ti,minFilter:ts,samples:oe.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace})}const ut=b.state.transmissionRenderTarget[H.id],Mt=H.viewport||G;ut.setSize(Mt.z*y.transmissionResolutionScale,Mt.w*y.transmissionResolutionScale);const mt=y.getRenderTarget(),Et=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(ut),y.getClearColor(Z),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&ct.render(W);const Ft=y.toneMapping;y.toneMapping=en;const Ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),xt===!0&&At.setGlobalState(y.clippingPlanes,H),da(E,W,H),z.updateMultisampleRenderTarget(ut),z.updateRenderTargetMipmap(ut),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Se=0,Ne=N.length;Se<Ne;Se++){const Fe=N[Se],{object:we,geometry:zt,material:ve,group:le}=Fe;if(ve.side===ce&&we.layers.test(H.layers)){const yi=ve.side;ve.side=hi,ve.needsUpdate=!0,Uh(we,W,H,zt,ve,le),ve.side=yi,ve.needsUpdate=!0,Zt=!0}}Zt===!0&&(z.updateMultisampleRenderTarget(ut),z.updateRenderTargetMipmap(ut))}y.setRenderTarget(mt,Et,Dt),y.setClearColor(Z,tt),Ut!==void 0&&(H.viewport=Ut),y.toneMapping=Ft}function da(E,N,W){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ut=E.length;V<ut;V++){const Mt=E[V],{object:mt,geometry:Et,group:Dt}=Mt;let Ft=Mt.material;Ft.allowOverride===!0&&H!==null&&(Ft=H),mt.layers.test(W.layers)&&Uh(mt,N,W,Et,Ft,Dt)}}function Uh(E,N,W,H,V,ut){E.onBeforeRender(y,N,W,H,V,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,N,W,H,E,ut),V.transparent===!0&&V.side===ce&&V.forceSinglePass===!1?(V.side=hi,V.needsUpdate=!0,y.renderBufferDirect(W,N,H,V,E,ut),V.side=Nn,V.needsUpdate=!0,y.renderBufferDirect(W,N,H,V,E,ut),V.side=ce):y.renderBufferDirect(W,N,H,V,E,ut),E.onAfterRender(y,N,W,H,V,ut)}function ua(E,N,W){N.isScene!==!0&&(N=ue);const H=x.get(E),V=b.state.lights,ut=b.state.shadowsArray,Mt=V.state.version,mt=Ct.getParameters(E,V.state,ut,N,W),Et=Ct.getProgramCacheKey(mt);let Dt=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?K:Y).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",Gi),Dt=new Map,H.programs=Dt);let Ft=Dt.get(Et);if(Ft!==void 0){if(H.currentProgram===Ft&&H.lightsStateVersion===Mt)return Nh(E,mt),Ft}else mt.uniforms=Ct.getUniforms(E),E.onBeforeCompile(mt,y),Ft=Ct.acquireProgram(mt,Et),Dt.set(Et,Ft),H.uniforms=mt.uniforms;const Ut=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=At.uniform),Nh(E,mt),H.needsLights=Cf(E),H.lightsStateVersion=Mt,H.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),H.currentProgram=Ft,H.uniformsList=null,Ft}function zh(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=io.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Nh(E,N){const W=x.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Tf(E,N,W,H,V){N.isScene!==!0&&(N=ue),z.resetTextureUnits();const ut=N.fog,Mt=H.isMeshStandardMaterial?N.environment:null,mt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Xs,Et=(H.isMeshStandardMaterial?K:Y).get(H.envMap||Mt),Dt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ft=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color;let Ne=en;H.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ne=y.toneMapping);const Fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=Fe!==void 0?Fe.length:0,zt=x.get(H),ve=b.state.lights;if(xt===!0&&(Yt===!0||E!==O)){const ai=E===O&&H.id===k;At.setState(H,E,ai)}let le=!1;H.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ve.state.version||zt.outputColorSpace!==mt||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==Et||H.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==At.numPlanes||zt.numIntersection!==At.numIntersection)||zt.vertexAlphas!==Dt||zt.vertexTangents!==Ft||zt.morphTargets!==Ut||zt.morphNormals!==Zt||zt.morphColors!==Se||zt.toneMapping!==Ne||zt.morphTargetsCount!==we)&&(le=!0):(le=!0,zt.__version=H.version);let yi=zt.currentProgram;le===!0&&(yi=ua(H,N,V));let ps=!1,vi=!1,dr=!1;const Te=yi.getUniforms(),ui=zt.uniforms;if(bt.useProgram(yi.program)&&(ps=!0,vi=!0,dr=!0),H.id!==k&&(k=H.id,vi=!0),ps||O!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(D,"projectionMatrix",E.projectionMatrix),Te.setValue(D,"viewMatrix",E.matrixWorldInverse);const fi=Te.map.cameraPosition;fi!==void 0&&fi.setValue(D,Vt.setFromMatrixPosition(E.matrixWorld)),oe.logarithmicDepthBuffer&&Te.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Te.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,vi=!0,dr=!0)}if(zt.needsLights&&(ve.state.directionalShadowMap.length>0&&Te.setValue(D,"directionalShadowMap",ve.state.directionalShadowMap,z),ve.state.spotShadowMap.length>0&&Te.setValue(D,"spotShadowMap",ve.state.spotShadowMap,z),ve.state.pointShadowMap.length>0&&Te.setValue(D,"pointShadowMap",ve.state.pointShadowMap,z)),V.isSkinnedMesh){Te.setOptional(D,V,"bindMatrix"),Te.setOptional(D,V,"bindMatrixInverse");const ai=V.skeleton;ai&&(ai.boneTexture===null&&ai.computeBoneTexture(),Te.setValue(D,"boneTexture",ai.boneTexture,z))}V.isBatchedMesh&&(Te.setOptional(D,V,"batchingTexture"),Te.setValue(D,"batchingTexture",V._matricesTexture,z),Te.setOptional(D,V,"batchingIdTexture"),Te.setValue(D,"batchingIdTexture",V._indirectTexture,z),Te.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(D,"batchingColorTexture",V._colorsTexture,z));const Di=W.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Jt.update(V,W,yi),(vi||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,Te.setValue(D,"receiveShadow",V.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ui.envMap.value=Et,ui.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(ui.envMapIntensity.value=N.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=sv()),vi&&(Te.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Af(ui,dr),ut&&H.fog===!0&&Bt.refreshFogUniforms(ui,ut),Bt.refreshMaterialUniforms(ui,H,Tt,It,b.state.transmissionRenderTarget[E.id]),io.upload(D,zh(zt),ui,z)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(io.upload(D,zh(zt),ui,z),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Te.setValue(D,"center",V.center),Te.setValue(D,"modelViewMatrix",V.modelViewMatrix),Te.setValue(D,"normalMatrix",V.normalMatrix),Te.setValue(D,"modelMatrix",V.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const ai=H.uniformsGroups;for(let fi=0,zo=ai.length;fi<zo;fi++){const Hn=ai[fi];et.update(Hn,yi),et.bind(Hn,yi)}}return yi}function Af(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Cf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,N,W){const H=x.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),x.get(E.texture).__webglTexture=N,x.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const W=x.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const Pf=D.createFramebuffer();this.setRenderTarget=function(E,N=0,W=0){F=E,P=N,U=W;let H=null,V=!1,ut=!1;if(E){const mt=x.get(E);if(mt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),G.copy(E.viewport),B.copy(E.scissor),$=E.scissorTest,bt.viewport(G),bt.scissor(B),bt.setScissorTest($),k=-1;return}else if(mt.__webglFramebuffer===void 0)z.setupRenderTarget(E);else if(mt.__hasExternalTextures)z.rebindTextures(E,x.get(E.texture).__webglTexture,x.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ft=E.depthTexture;if(mt.__boundDepthTexture!==Ft){if(Ft!==null&&x.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(E)}}const Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ut=!0);const Dt=x.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?H=Dt[N][W]:H=Dt[N],V=!0):E.samples>0&&z.useMultisampledRTT(E)===!1?H=x.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[W]:H=Dt,G.copy(E.viewport),B.copy(E.scissor),$=E.scissorTest}else G.copy(q).multiplyScalar(Tt).floor(),B.copy(J).multiplyScalar(Tt).floor(),$=ot;if(W!==0&&(H=Pf),bt.bindFramebuffer(D.FRAMEBUFFER,H)&&bt.drawBuffers(E,H),bt.viewport(G),bt.scissor(B),bt.setScissorTest($),V){const mt=x.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,W)}else if(ut){const mt=N;for(let Et=0;Et<E.textures.length;Et++){const Dt=x.get(E.textures[Et]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Et,Dt.__webglTexture,W,mt)}}else if(E!==null&&W!==0){const mt=x.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,W)}k=-1},this.readRenderTargetPixels=function(E,N,W,H,V,ut,Mt,mt=0){if(!(E&&E.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=x.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){bt.bindFramebuffer(D.FRAMEBUFFER,Et);try{const Dt=E.textures[mt],Ft=Dt.format,Ut=Dt.type;if(!oe.textureFormatReadable(Ft)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ut)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&W>=0&&W<=E.height-V&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt),D.readPixels(N,W,H,V,rt.convert(Ft),rt.convert(Ut),ut))}finally{const Dt=F!==null?x.get(F).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,H,V,ut,Mt,mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=x.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et)if(N>=0&&N<=E.width-H&&W>=0&&W<=E.height-V){bt.bindFramebuffer(D.FRAMEBUFFER,Et);const Dt=E.textures[mt],Ft=Dt.format,Ut=Dt.type;if(!oe.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt),D.readPixels(N,W,H,V,rt.convert(Ft),rt.convert(Ut),0);const Se=F!==null?x.get(F).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Se);const Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await fp(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(Zt),D.deleteSync(Ne),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){const H=Math.pow(2,-W),V=Math.floor(E.image.width*H),ut=Math.floor(E.image.height*H),Mt=N!==null?N.x:0,mt=N!==null?N.y:0;z.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Mt,mt,V,ut),bt.unbindTexture()};const Rf=D.createFramebuffer(),Df=D.createFramebuffer();this.copyTextureToTexture=function(E,N,W=null,H=null,V=0,ut=null){ut===null&&(V!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=V,V=0):ut=0);let Mt,mt,Et,Dt,Ft,Ut,Zt,Se,Ne;const Fe=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(W!==null)Mt=W.max.x-W.min.x,mt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Ft=W.min.y,Ut=W.isBox3?W.min.z:0;else{const Di=Math.pow(2,-V);Mt=Math.floor(Fe.width*Di),mt=Math.floor(Fe.height*Di),E.isDataArrayTexture?Et=Fe.depth:E.isData3DTexture?Et=Math.floor(Fe.depth*Di):Et=1,Dt=0,Ft=0,Ut=0}H!==null?(Zt=H.x,Se=H.y,Ne=H.z):(Zt=0,Se=0,Ne=0);const we=rt.convert(N.format),zt=rt.convert(N.type);let ve;N.isData3DTexture?(z.setTexture3D(N,0),ve=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(z.setTexture2DArray(N,0),ve=D.TEXTURE_2D_ARRAY):(z.setTexture2D(N,0),ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const le=D.getParameter(D.UNPACK_ROW_LENGTH),yi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=D.getParameter(D.UNPACK_SKIP_PIXELS),vi=D.getParameter(D.UNPACK_SKIP_ROWS),dr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Fe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);const Te=E.isDataArrayTexture||E.isData3DTexture,ui=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const Di=x.get(E),ai=x.get(N),fi=x.get(Di.__renderTarget),zo=x.get(ai.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,fi.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Hn=0;Hn<Et;Hn++)Te&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,x.get(E).__webglTexture,V,Ut+Hn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,x.get(N).__webglTexture,ut,Ne+Hn)),D.blitFramebuffer(Dt,Ft,Mt,mt,Zt,Se,Mt,mt,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||x.has(E)){const Di=x.get(E),ai=x.get(N);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Rf),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Df);for(let fi=0;fi<Et;fi++)Te?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Di.__webglTexture,V,Ut+fi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Di.__webglTexture,V),ui?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ai.__webglTexture,ut,Ne+fi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ai.__webglTexture,ut),V!==0?D.blitFramebuffer(Dt,Ft,Mt,mt,Zt,Se,Mt,mt,D.COLOR_BUFFER_BIT,D.NEAREST):ui?D.copyTexSubImage3D(ve,ut,Zt,Se,Ne+fi,Dt,Ft,Mt,mt):D.copyTexSubImage2D(ve,ut,Zt,Se,Dt,Ft,Mt,mt);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ui?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ve,ut,Zt,Se,Ne,Mt,mt,Et,we,zt,Fe.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ve,ut,Zt,Se,Ne,Mt,mt,Et,we,Fe.data):D.texSubImage3D(ve,ut,Zt,Se,Ne,Mt,mt,Et,we,zt,Fe):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,Zt,Se,Mt,mt,we,zt,Fe.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,Zt,Se,Fe.width,Fe.height,we,Fe.data):D.texSubImage2D(D.TEXTURE_2D,ut,Zt,Se,Mt,mt,we,zt,Fe);D.pixelStorei(D.UNPACK_ROW_LENGTH,le),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),D.pixelStorei(D.UNPACK_SKIP_ROWS,vi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,dr),ut===0&&N.generateMipmaps&&D.generateMipmap(ve),bt.unbindTexture()},this.initRenderTarget=function(E){x.get(E).__webglFramebuffer===void 0&&z.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?z.setTextureCube(E,0):E.isData3DTexture?z.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?z.setTexture2DArray(E,0):z.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){P=0,U=0,F=null,bt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const kd={type:"change"},uh={type:"start"},Xu={type:"end"},ka=new ra,Vd=new mn,av=Math.cos(70*mp.DEG2RAD),He=new L,pi=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gl=1e-6;class ov extends cm{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fs.ROTATE,MIDDLE:Fs.DOLLY,RIGHT:Fs.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new rs,this._lastTargetPosition=new L,this._quat=new rs().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new md,this._sphericalDelta=new md,this._scale=1,this._panOffset=new L,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new L,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=hv.bind(this),this._onContextMenu=_v.bind(this),this._onMouseWheel=fv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=dv.bind(this),this._onMouseMove=uv.bind(this),this._interceptControlDown=yv.bind(this),this._interceptControlUp=vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kd),this.update(),this.state=be.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pi:i>Math.PI&&(i-=pi),s<-Math.PI?s+=pi:s>Math.PI&&(s-=pi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=He.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ka.origin.copy(this.object.position),ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ka.direction))<av?this.object.lookAt(this.target):(Vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ka.intersectPlane(Vd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gl||this._lastTargetPosition.distanceToSquared(this.target)>gl?(this.dispatchEvent(kd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pi/60*this.autoRotateSpeed*t:pi/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pi*this._rotateDelta.x/e.clientHeight),this._rotateUp(pi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function lv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function cv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function hv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xu),this.state=be.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function dv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case Fs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case Fs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(uh)}function uv(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function fv(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Xu))}function pv(n){this.enabled!==!1&&this._handleKeyDown(n)}function mv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(uh)}function gv(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function _v(n){this.enabled!==!1&&n.preventDefault()}function yv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class nn{constructor(t,e,i,s,r="div"){this.parent=t,this.object=e,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),nn.nextNameID=nn.nextNameID||0,this.$name.id=`lil-gui-name-${++nn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",a=>a.stopPropagation()),this.domElement.addEventListener("keyup",a=>a.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(t){return this._name=t,this.$name.textContent=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled?this:(this._disabled=t,this.domElement.classList.toggle("disabled",t),this.$disable.toggleAttribute("disabled",t),this)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.getValue()!==t&&(this.object[this.property]=t,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class xv extends nn{constructor(t,e,i){super(t,e,i,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Lc(n){let t,e;return(t=n.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=n.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=n.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),e?"#"+e:!1}const Sv={isPrimitive:!0,match:n=>typeof n=="string",fromHexString:Lc,toHexString:Lc},Ir={isPrimitive:!0,match:n=>typeof n=="number",fromHexString:n=>parseInt(n.substring(1),16),toHexString:n=>"#"+n.toString(16).padStart(6,0)},Mv={isPrimitive:!1,match:n=>Array.isArray(n),fromHexString(n,t,e=1){const i=Ir.fromHexString(n);t[0]=(i>>16&255)/255*e,t[1]=(i>>8&255)/255*e,t[2]=(i&255)/255*e},toHexString([n,t,e],i=1){i=255/i;const s=n*i<<16^t*i<<8^e*i<<0;return Ir.toHexString(s)}},bv={isPrimitive:!1,match:n=>Object(n)===n,fromHexString(n,t,e=1){const i=Ir.fromHexString(n);t.r=(i>>16&255)/255*e,t.g=(i>>8&255)/255*e,t.b=(i&255)/255*e},toHexString({r:n,g:t,b:e},i=1){i=255/i;const s=n*i<<16^t*i<<8^e*i<<0;return Ir.toHexString(s)}},wv=[Sv,Ir,Mv,bv];function Ev(n){return wv.find(t=>t.match(n))}class Tv extends nn{constructor(t,e,i,s){super(t,e,i,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Ev(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=Lc(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class _l extends nn{constructor(t,e,i){super(t,e,i,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Av extends nn{constructor(t,e,i,s,r,a){super(t,e,i,"number"),this._initInput(),this.min(s),this.max(r);const o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=e*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=()=>{let v=parseFloat(this.$input.value);isNaN(v)||(this._stepExplicit&&(v=this._snap(v)),this.setValue(this._clamp(v)))},i=v=>{const w=parseFloat(this.$input.value);isNaN(w)||(this._snapClampSetValue(w+v),this.$input.value=this.getValue())},s=v=>{v.key==="Enter"&&this.$input.blur(),v.code==="ArrowUp"&&(v.preventDefault(),i(this._step*this._arrowKeyMultiplier(v))),v.code==="ArrowDown"&&(v.preventDefault(),i(this._step*this._arrowKeyMultiplier(v)*-1))},r=v=>{this._inputFocused&&(v.preventDefault(),i(this._step*this._normalizeMouseWheel(v)))};let a=!1,o,l,c,h,d;const u=5,f=v=>{o=v.clientX,l=c=v.clientY,a=!0,h=this.getValue(),d=0,window.addEventListener("mousemove",m),window.addEventListener("mouseup",_)},m=v=>{if(a){const w=v.clientX-o,M=v.clientY-l;Math.abs(M)>u?(v.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(w)>u&&_()}if(!a){const w=v.clientY-c;d-=w*this._step*this._arrowKeyMultiplier(v),h+d>this._max?d=this._max-h:h+d<this._min&&(d=this._min-h),this._snapClampSetValue(h+d)}c=v.clientY},_=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",m),window.removeEventListener("mouseup",_)},g=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const t=(p,v,w,M,b)=>(p-v)/(w-v)*(b-M)+M,e=p=>{const v=this.$slider.getBoundingClientRect();let w=t(p,v.left,v.right,this._min,this._max);this._snapClampSetValue(w)},i=p=>{this._setDraggingStyle(!0),e(p.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=p=>{e(p.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let a=!1,o,l;const c=p=>{p.preventDefault(),this._setDraggingStyle(!0),e(p.touches[0].clientX),a=!1},h=p=>{p.touches.length>1||(this._hasScrollBar?(o=p.touches[0].clientX,l=p.touches[0].clientY,a=!0):c(p),window.addEventListener("touchmove",d,{passive:!1}),window.addEventListener("touchend",u))},d=p=>{if(a){const v=p.touches[0].clientX-o,w=p.touches[0].clientY-l;Math.abs(v)>Math.abs(w)?c(p):(window.removeEventListener("touchmove",d),window.removeEventListener("touchend",u))}else p.preventDefault(),e(p.touches[0].clientX)},u=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",d),window.removeEventListener("touchend",u)},f=this._callOnFinishChange.bind(this),m=400;let _;const g=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const w=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+w),this.$input.value=this.getValue(),clearTimeout(_),_=setTimeout(f,m)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("active",t),document.body.classList.toggle("lil-gui-dragging",t),document.body.classList.toggle(`lil-gui-${e}`,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:i}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,i=-t.wheelDelta/120,i*=this._stepExplicit?1:10),e+-i}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){let e=0;return this._hasMin?e=this._min:this._hasMax&&(e=this._max),t-=e,t=Math.round(t/this._step)*this._step,t+=e,t=parseFloat(t.toPrecision(15)),t}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Cv extends nn{constructor(t,e,i,s){super(t,e,i,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(t){return this._values=Array.isArray(t)?t:Object.values(t),this._names=Array.isArray(t)?t:Object.keys(t),this.$select.replaceChildren(),this._names.forEach(e=>{const i=document.createElement("option");i.textContent=e,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.textContent=e===-1?t:this._names[e],this}}class Pv extends nn{constructor(t,e,i){super(t,e,i,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var Rv=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function Dv(n){const t=document.createElement("style");t.innerHTML=n;const e=document.querySelector("head link[rel=stylesheet], head style");e?document.head.insertBefore(t,e):document.head.appendChild(t)}let Gd=!1;class fh{constructor({parent:t,autoPlace:e=t===void 0,container:i,width:s,title:r="Controls",closeFolders:a=!1,injectStyles:o=!0,touchStyles:l=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),l&&this.domElement.classList.add("allow-touch-styles"),!Gd&&o&&(Dv(Rv),Gd=!0),i?i.appendChild(this.domElement):e&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=a}add(t,e,i,s,r){if(Object(i)===i)return new Cv(this,t,e,i);const a=t[e];switch(typeof a){case"number":return new Av(this,t,e,i,s,r);case"boolean":return new xv(this,t,e);case"string":return new Pv(this,t,e);case"function":return new _l(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,a)}addColor(t,e,i=1){return new Tv(this,t,e,i)}addFolder(t){const e=new fh({parent:this,title:t});return this.root._closeFolders&&e.close(),e}load(t,e=!0){return t.controllers&&this.controllers.forEach(i=>{i instanceof _l||i._name in t.controllers&&i.load(t.controllers[i._name])}),e&&t.folders&&this.folders.forEach(i=>{i._title in t.folders&&i.load(t.folders[i._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof _l)){if(i._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);e.controllers[i._name]=i.save()}}),t&&this.folders.forEach(i=>{if(i._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);e.folders[i._title]=i.save()}),e}open(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(t){this._closed!==t&&(this._closed=t,this._callOnOpenClose(this))}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("transition");const i=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const s=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!t),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(t){return this._title=t,this.$title.textContent=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onOpenClose(t){return this._onOpenClose=t,this}_callOnOpenClose(t){this.parent&&this.parent._callOnOpenClose(t),this._onOpenClose!==void 0&&this._onOpenClose.call(this,t)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hd=1234567;const qu=Math.PI/180,Yu=180/Math.PI;function Lv(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Yi(n,t,e){return Math.max(t,Math.min(e,n))}function Ju(n,t){return(n%t+t)%t}function Iv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Uv(n,t,e){return n!==t?(e-n)/(t-n):0}function $u(n,t,e){return(1-e)*n+e*t}function zv(n,t,e,i){return $u(n,t,1-Math.exp(-e*i))}function Nv(n,t=1){return t-Math.abs(Ju(n,t*2)-t)}function Fv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ov(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kv(n,t){return n+Math.random()*(t-n)}function Vv(n){return n*(.5-Math.random())}function Gv(n){n!==void 0&&(Hd=n);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hv(n){return n*qu}function Wv(n){return n*Yu}function Xv(n){return(n&n-1)===0&&n!==0}function qv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jv(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:console.warn("../math.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $v(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zv(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const or={DEG2RAD:qu,RAD2DEG:Yu,generateUUID:Lv,clamp:Yi,euclideanModulo:Ju,mapLinear:Iv,inverseLerp:Uv,lerp:$u,damp:zv,pingpong:Nv,smoothstep:Fv,smootherstep:Ov,randInt:Bv,randFloat:kv,randFloatSpread:Vv,seededRandom:Gv,degToRad:Hv,radToDeg:Wv,isPowerOfTwo:Xv,ceilPowerOfTwo:qv,floorPowerOfTwo:Yv,setQuaternionFromProperEuler:Jv,normalize:Zv,denormalize:$v};class fe{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*_,v=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const b=Math.sqrt(w),T=Math.atan2(b,p*v);g=Math.sin(g*T)/b,o=Math.sin(o*T)/b}const M=o*v;if(l=l*g+u*M,c=c*g+f*M,h=h*g+m*M,d=d*g+_*M,g===1-o){const b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new fe(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("../math.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yi(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class vt{constructor(t=0,e=0,i=0){this.isVector3=!0,vt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new vt(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Yi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}abs(){return this.x=Math.abs(this.x),this.y=Math.abs(this.y),this.z=Math.abs(this.z),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yl=new vt,Wd=new fe,Va=2e3,Xd=2001;class Bi{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g){this.isMatrix4=!0,Bi.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g)}extractPosition(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)}multiplyToArray(t,e,i){return console.error("THREE.Matrix4: .multiplyToArray() has been removed."),this}setRotationFromQuaternion(t){return this.makeRotationFromQuaternion(t)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bi().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kv,t,jv)}lookAt(t,e,i){const s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Pn.crossVectors(i,Mi),Pn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Pn.crossVectors(i,Mi)),Pn.normalize(),Ga.crossVectors(Mi,Pn),s[0]=Pn.x,s[4]=Ga.x,s[8]=Mi.x,s[1]=Pn.y,s[5]=Ga.y,s[9]=Mi.y,s[2]=Pn.z,s[6]=Ga.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],v=i[3],w=i[7],M=i[11],b=i[15],T=s[0],A=s[4],R=s[8],y=s[12],S=s[1],P=s[5],U=s[9],F=s[13],k=s[2],O=s[6],G=s[10],B=s[14],$=s[3],Z=s[7],tt=s[11],nt=s[15];return r[0]=a*T+o*S+l*k+c*$,r[4]=a*A+o*P+l*O+c*Z,r[8]=a*R+o*U+l*G+c*tt,r[12]=a*y+o*F+l*B+c*nt,r[1]=h*T+d*S+u*k+f*$,r[5]=h*A+d*P+u*O+f*Z,r[9]=h*R+d*U+u*G+f*tt,r[13]=h*y+d*F+u*B+f*nt,r[2]=m*T+_*S+g*k+p*$,r[6]=m*A+_*P+g*O+p*Z,r[10]=m*R+_*U+g*G+p*tt,r[14]=m*y+_*F+g*B+p*nt,r[3]=v*T+w*S+M*k+b*$,r[7]=v*A+w*P+M*O+b*Z,r[11]=v*R+w*U+M*G+b*tt,r[15]=v*y+w*F+M*B+b*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+g*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=d*g*c-_*u*c+_*l*f-o*g*f-d*l*p+o*u*p,w=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,M=h*_*c-m*d*c+m*o*f-a*_*f-h*o*p+a*d*p,b=m*d*l-h*_*l-m*o*u+a*_*u+h*o*g-a*d*g,T=e*v+i*w+s*M+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=v*A,t[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*p-i*u*p)*A,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*A,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*A,t[4]=w*A,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*A,t[8]=M*A,t[9]=(m*d*r-h*_*r-m*i*f+e*_*f+h*i*p-e*d*p)*A,t[10]=(a*_*r-m*o*r+m*i*c-e*_*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*A,t[12]=b*A,t[13]=(h*_*s-m*d*s+m*i*u-e*_*u-h*i*g+e*d*g)*A,t[14]=(m*o*s-a*_*s-m*i*l+e*_*l+a*i*g-e*o*g)*A,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,v=l*c,w=l*h,M=l*d,b=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*b,s[1]=(f+M)*b,s[2]=(m-w)*b,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+w)*A,s[9]=(g-v)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const a=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ni.copy(this);const c=1/r,h=1/a,d=1/o;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,e.setFromRotationMatrix(Ni),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Va){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,m;if(o===Va)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xd)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Va){const l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*c,f=(i+s)*h;let m,_;if(o===Va)m=(a+r)*d,_=-2*d;else if(o===Xd)m=r*d,_=-1*d;else throw new Error("../math.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Us=new vt,Ni=new Bi,Kv=new vt(0,0,0),jv=new vt(1,1,1),Pn=new vt,Ga=new vt,Mi=new vt,qd=new Bi,Yd=new fe;class Ur{constructor(t=0,e=0,i=0,s=Ur.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new Ur(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("../math.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(t){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ur.DEFAULT_ORDER="XYZ";class $s{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new $s(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Yi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}$s.isVector2=!0;class gi{constructor(t=0,e=0,i=0,s=1){gi.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new gi(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(f+1)/2,b=(p+1)/2,T=(h+u)/4,A=(d+_)/4,R=(m+g)/4;return w>M&&w>b?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=A/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class an{constructor(t,e,i,s,r,a,o,l,c){an.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],v=s[1],w=s[4],M=s[7],b=s[2],T=s[5],A=s[8];return r[0]=a*_+o*v+l*b,r[3]=a*g+o*w+l*T,r[6]=a*p+o*M+l*A,r[1]=c*_+h*v+d*b,r[4]=c*g+h*w+d*T,r[7]=c*p+h*M+d*A,r[2]=u*_+f*v+m*b,r[5]=u*g+f*w+m*T,r[8]=u*p+f*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vl.makeScale(t,e)),this}rotate(t){return this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new an().fromArray(this.elements)}}const vl=new an;var ni;(function(n){n[n.Random=0]="Random",n[n.Loop=1]="Loop",n[n.PingPong=2]="PingPong",n[n.Burst=3]="Burst"})(ni||(ni={}));function lr(n,t,e,i){let s;switch(ni.Random===n?t=Math.random():ni.Burst===n&&i.isBursting&&(t=i.burstParticleIndex/i.burstParticleCount),e>0?s=Math.floor(t/e)*e:s=t,n){case ni.Loop:s=s%1;break;case ni.PingPong:s=Math.abs(s%2-1);break}return s}class Oi{constructor(t,e,i,s){this.p=[t,e,i,s]}genValue(t){const e=t*t,i=t*t*t,s=1-t,r=s*s,a=r*s;return this.p[0]*a+this.p[1]*r*t*3+this.p[2]*s*e*3+this.p[3]*i}derivativeCoefficients(t){const e=[];for(let i=t,s=i.length-1;s>0;s--){const r=[];for(let a=0;a<s;a++){const o=s*(i[a+1]-i[a]);r.push(o)}e.push(r),i=r}return e}getSlope(t){const e=this.derivativeCoefficients(this.p)[0],i=1-t,s=i*i,r=i*t*2,a=t*t;return s*e[0]+r*e[1]+a*e[2]}controlCurve(t,e){this.p[1]=t/3+this.p[0],this.p[2]=this.p[3]-e/3}hull(t){let e=this.p,i=[],s,r=0,a=0,o=0;const l=[];for(l[r++]=e[0],l[r++]=e[1],l[r++]=e[2],l[r++]=e[3];e.length>1;){for(i=[],a=0,o=e.length-1;a<o;a++)s=t*e[a]+(1-t)*e[a+1],l[r++]=s,i.push(s);e=i}return l}split(t){const e=this.hull(t);return{left:new Oi(e[0],e[4],e[7],e[9]),right:new Oi(e[9],e[8],e[6],e[3]),span:e}}clone(){return new Oi(this.p[0],this.p[1],this.p[2],this.p[3])}toJSON(){return{p0:this.p[0],p1:this.p[1],p2:this.p[2],p3:this.p[3]}}static fromJSON(t){return new Oi(t.p0,t.p1,t.p2,t.p3)}}const zr=n=>({r:n.x,g:n.y,b:n.z,a:n.w}),Nr=n=>new gi(n.r,n.g,n.b,n.a),Qv=(n,t)=>{switch(t){case"Vector3":return new vt(n.x,n.y,n.z);case"Vector4":return new gi(n.x,n.y,n.z,n.w);case"Color":return new vt(n.r,n.g,n.b);case"Number":return n;default:return n}},tx=(n,t)=>{switch(t){case"Vector3":return{x:n.x,y:n.y,z:n.z};case"Vector4":return{x:n.x,y:n.y,z:n.z,w:n.w};case"Color":return{r:n.x,g:n.y,b:n.z};case"Number":return n;default:return n}};class po{constructor(t,e){this.a=t,this.b=e,this.type="value"}startGen(t){}genColor(t,e){const i=Math.random();return e.copy(this.a).lerp(this.b,i)}toJSON(){return{type:"RandomColor",a:zr(this.a),b:zr(this.b)}}static fromJSON(t){return new po(Nr(t.a),Nr(t.b))}clone(){return new po(this.a.clone(),this.b.clone())}}class as{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e){return this.indexCount===-1&&this.startGen(t),e.copy(this.a).lerp(this.b,t[this.indexCount])}toJSON(){return{type:"ColorRange",a:zr(this.a),b:zr(this.b)}}static fromJSON(t){return new as(Nr(t.a),Nr(t.b))}clone(){return new as(this.a.clone(),this.b.clone())}}class In{constructor(t,e){this.subType=e,this.type="function",this.keys=t}findKey(t){let e=0,i=0,s=this.keys.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let r=i;r<=s;r++)if(t>=this.getStartX(r)&&t<=this.getEndX(r))return r;return-1}getStartX(t){return this.keys[t][1]}getEndX(t){return t+1<this.keys.length?this.keys[t+1][1]:1}genValue(t,e){const i=this.findKey(e);return this.subType==="Number"?i===-1?this.keys[0][0]:i+1>=this.keys.length?this.keys[this.keys.length-1][0]:(this.keys[i+1][0]-this.keys[i][0])*((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))+this.keys[i][0]:i===-1?t.copy(this.keys[0][0]):i+1>=this.keys.length?t.copy(this.keys[this.keys.length-1][0]):t.copy(this.keys[i][0]).lerp(this.keys[i+1][0],(e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toJSON(){return this.keys[0][0].constructor.name,{type:"CLinearFunction",subType:this.subType,keys:this.keys.map(([t,e])=>({value:tx(t,this.subType),pos:e}))}}static fromJSON(t){return new In(t.keys.map(e=>[Qv(e.value,t.subType),e.pos]),t.subType)}clone(){return this.subType==="Number"?new In(this.keys.map(([t,e])=>[t,e]),this.subType):new In(this.keys.map(([t,e])=>[t.clone(),e]),this.subType)}}const Ha=new vt;class zn{constructor(t=[[new vt(0,0,0),0],[new vt(1,1,1),0]],e=[[1,0],[1,1]]){this.type="function",this.color=new In(t,"Color"),this.alpha=new In(e,"Number")}genColor(t,e,i){return this.color.genValue(Ha,i),e.set(Ha.x,Ha.y,Ha.z,this.alpha.genValue(1,i))}toJSON(){return{type:"Gradient",color:this.color.toJSON(),alpha:this.alpha.toJSON()}}static fromJSON(t){if(t.functions){const e=t.functions.map(i=>[as.fromJSON(i.function).a,i.start]);return t.functions.length>0&&e.push([as.fromJSON(t.functions[t.functions.length-1].function).b,1]),new zn(e.map(i=>[new vt(i[0].x,i[0].y,i[0].z),i[1]]),e.map(i=>[i[0].w,i[1]]))}else{const e=new zn;return e.alpha=In.fromJSON(t.alpha),e.color=In.fromJSON(t.color),e}}clone(){const t=new zn;return t.alpha=this.alpha.clone(),t.color=this.color.clone(),t}startGen(t){}}const xl=new gi;class mo{constructor(t,e){this.indexCount=0,this.type="function",this.gradient1=t,this.gradient2=e}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e,i){return this.gradient1.genColor(t,e,i),this.gradient2.genColor(t,xl,i),t&&t[this.indexCount]!==void 0?e.lerp(xl,t[this.indexCount]):e.lerp(xl,Math.random()),e}toJSON(){return{type:"RandomColorBetweenGradient",gradient1:this.gradient1.toJSON(),gradient2:this.gradient2.toJSON()}}static fromJSON(t){return new mo(zn.fromJSON(t.gradient1),zn.fromJSON(t.gradient2))}clone(){return new mo(this.gradient1.clone(),this.gradient2.clone())}}class Zs{constructor(t){this.color=t,this.type="value"}startGen(t){}genColor(t,e){return e.copy(this.color)}toJSON(){return{type:"ConstantColor",color:zr(this.color)}}static fromJSON(t){return new Zs(Nr(t.color))}clone(){return new Zs(this.color.clone())}}function ph(n){switch(n.type){case"ConstantColor":return Zs.fromJSON(n);case"ColorRange":return as.fromJSON(n);case"RandomColor":return po.fromJSON(n);case"Gradient":return zn.fromJSON(n);case"RandomColorBetweenGradient":return mo.fromJSON(n);default:return new Zs(new gi(1,1,1,1))}}class Ot{constructor(t){this.value=t,this.type="value"}startGen(t){}genValue(t){return this.value}toJSON(){return{type:"ConstantValue",value:this.value}}static fromJSON(t){return new Ot(t.value)}clone(){return new Ot(this.value)}}class Ei{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genValue(t){return this.indexCount===-1&&this.startGen(t),or.lerp(this.a,this.b,t[this.indexCount])}toJSON(){return{type:"IntervalValue",a:this.a,b:this.b}}static fromJSON(t){return new Ei(t.a,t.b)}clone(){return new Ei(this.a,this.b)}}class ex{constructor(){this.functions=new Array}findFunction(t){let e=0,i=0,s=this.functions.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let r=i;r<=s;r++)if(t>=this.functions[r][1]&&t<=this.getEndX(r))return r;return-1}getStartX(t){return this.functions[t][1]}setStartX(t,e){t>0&&(this.functions[t][1]=e)}getEndX(t){return t+1<this.functions.length?this.functions[t+1][1]:1}setEndX(t,e){t+1<this.functions.length&&(this.functions[t+1][1]=e)}insertFunction(t,e){const i=this.findFunction(t);this.functions.splice(i+1,0,[e,t])}removeFunction(t){return this.functions.splice(t,1)[0][0]}getFunction(t){return this.functions[t][0]}setFunction(t,e){this.functions[t][0]=e}get numOfFunctions(){return this.functions.length}}class Bn extends ex{constructor(t=[[new Oi(0,1/3,1/3*2,1),0]]){super(),this.type="function",this.functions=t}genValue(t,e=0){const i=this.findFunction(e);return i===-1?0:this.functions[i][0].genValue((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toSVG(t,e){if(e<1)return"";let i=["M",0,this.functions[0][0].p[0]].join(" ");for(let s=1/e;s<=1;s+=1/e)i=[i,"L",s*t,this.genValue(void 0,s)].join(" ");return i}toJSON(){return{type:"PiecewiseBezier",functions:this.functions.map(([t,e])=>({function:t.toJSON(),start:e}))}}static fromJSON(t){return new Bn(t.functions.map(e=>[Oi.fromJSON(e.function),e.start]))}clone(){return new Bn(this.functions.map(([t,e])=>[t.clone(),e]))}startGen(t){}}function Qt(n){switch(n.type){case"ConstantValue":return Ot.fromJSON(n);case"IntervalValue":return Ei.fromJSON(n);case"PiecewiseBezier":return Bn.fromJSON(n);default:return new Ot(0)}}class Fr{constructor(){this.indexCount=0,this.type="rotation"}startGen(t){this.indexCount=t.length,t.push(new fe);let e,i,s,r,a,o;do e=Math.random()*2-1,i=Math.random()*2-1,s=e*e+i*i;while(s>1);do r=Math.random()*2-1,a=Math.random()*2-1,o=r*r+a*a;while(o>1);const l=Math.sqrt((1-s)/o);t[this.indexCount].set(e,i,l*r,l*a)}genValue(t,e,i,s){return this.indexCount===-1&&this.startGen(t),e.copy(t[this.indexCount]),e}toJSON(){return{type:"RandomQuat"}}static fromJSON(t){return new Fr}clone(){return new Fr}}class Or{constructor(t,e){this.axis=t,this.angle=e,this.type="rotation"}startGen(t){this.angle.startGen(t)}genValue(t,e,i,s){return e.setFromAxisAngle(this.axis,this.angle.genValue(t,s)*i)}toJSON(){return{type:"AxisAngle",axis:{x:this.axis.x,y:this.axis.y,z:this.axis.z},angle:this.angle.toJSON()}}static fromJSON(t){return new Or(new vt(t.axis.x,t.axis.y,t.axis.z),Qt(t.angle))}clone(){return new Or(this.axis.clone(),this.angle.clone())}}class go{constructor(t,e,i,s){this.angleX=t,this.angleY=e,this.angleZ=i,this.type="rotation",this.eular=new Ur(0,0,0,s)}startGen(t){this.angleX.startGen(t),this.angleY.startGen(t),this.angleZ.startGen(t)}genValue(t,e,i,s){return this.eular.set(this.angleX.genValue(t,s)*i,this.angleY.genValue(t,s)*i,this.angleZ.genValue(t,s)*i),e.setFromEuler(this.eular)}toJSON(){return{type:"Euler",angleX:this.angleX.toJSON(),angleY:this.angleY.toJSON(),angleZ:this.angleZ.toJSON(),eulerOrder:this.eular.order}}static fromJSON(t){return new go(Qt(t.angleX),Qt(t.angleY),Qt(t.angleZ),t.eulerOrder)}clone(){return new go(this.angleX,this.angleY,this.angleZ,this.eular.order)}}function Zu(n){switch(n.type){case"AxisAngle":return Or.fromJSON(n);case"Euler":return go.fromJSON(n);case"RandomQuat":return Fr.fromJSON(n);default:return new Fr}}class os{constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="vec3function"}startGen(t){this.x.startGen(t),this.y.startGen(t),this.z.startGen(t)}genValue(t,e,i){return e.set(this.x.genValue(t,i),this.y.genValue(t,i),this.z.genValue(t,i))}toJSON(){return{type:"Vector3Function",x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new os(Qt(t.x),Qt(t.y),Qt(t.z))}clone(){return new os(this.x,this.y,this.z)}}function ix(n){switch(n.type){case"Vector3Function":return os.fromJSON(n);default:return new os(new Ot(0),new Ot(0),new Ot(0))}}function _o(n){switch(n.type){case"ConstantValue":case"IntervalValue":case"PiecewiseBezier":return Qt(n);case"AxisAngle":case"RandomQuat":case"Euler":return Zu(n);case"Vector3Function":return ix(n);default:return new Ot(0)}}class Ge{constructor(t={}){this.type="cone",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.angle=t.angle??Math.PI/6,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[]}update(t,e){ni.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=or.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,a=Math.sqrt(s),o=Math.sin(r),l=Math.cos(r);t.position.x=a*l,t.position.y=a*o,t.position.z=0;const c=this.angle*a;t.velocity.set(0,0,Math.cos(c)).addScaledVector(t.position,Math.sin(c)).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius)}toJSON(){return{type:"cone",radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Ge({radius:t.radius,arc:t.arc,thickness:t.thickness,angle:t.angle,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new Ge({radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class qt{constructor(t={}){this.type="circle",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[]}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=or.lerp(1-this.thickness,1,Math.random()),r=i*this.arc;t.position.x=Math.cos(r),t.position.y=Math.sin(r),t.position.z=0,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*s)}toJSON(){return{type:"circle",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new qt({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new qt({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}function Wa(n,t){return Math.floor(Math.random()*(t-n))+n}const ca=new vt(0,1,0),ha=new vt(0,0,0),nx=new vt(1,1,1),Jd=new vt(0,0,1);class vn{constructor(t={}){this.type="donut",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.donutRadius=t.donutRadius??this.radius*.2,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[],this._m1=new Bi}update(t,e){ni.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=or.lerp(1-this.thickness,1,Math.random()),a=i*this.arc,o=s*Math.PI*2,l=Math.sin(a),c=Math.cos(a);if(t.position.x=this.radius*c,t.position.y=this.radius*l,t.position.z=0,t.velocity.z=this.donutRadius*r*Math.sin(o),t.velocity.x=this.donutRadius*r*Math.cos(o)*c,t.velocity.y=this.donutRadius*r*Math.cos(o)*l,t.position.add(t.velocity),t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof fe){const h=t.rotation;h.x===0&&h.y===0&&h.z===0&&h.w===1&&(this._m1.lookAt(ha,t.velocity,ca),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"donut",radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new vn({radius:t.radius,arc:t.arc,thickness:t.thickness,donutRadius:t.donutRadius,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new vn({radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class xn{constructor(){this.type="point",this._m1=new Bi}update(t,e){}initialize(t){const e=Math.random(),i=Math.random(),s=e*Math.PI*2,r=Math.acos(2*i-1),a=Math.cbrt(Math.random()),o=Math.sin(s),l=Math.cos(s),c=Math.sin(r),h=Math.cos(r);if(t.velocity.x=a*c*l,t.velocity.y=a*c*o,t.velocity.z=a*h,t.velocity.multiplyScalar(t.startSpeed),t.position.setScalar(0),t.rotation instanceof fe){const d=t.rotation;d.x===0&&d.y===0&&d.z===0&&d.w===1&&(this._m1.lookAt(ha,t.velocity,ca),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"point"}}static fromJSON(t){return new xn}clone(){return new xn}}class xe{constructor(t={}){this.type="sphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[],this._m1=new Bi}update(t,e){ni.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=or.lerp(1-this.thickness,1,Math.random()),a=i*this.arc,o=Math.acos(2*s-1),l=Math.sin(a),c=Math.cos(a),h=Math.sin(o),d=Math.cos(o);if(t.position.x=h*c,t.position.y=h*l,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r),t.rotation instanceof fe){const u=t.rotation;u.x===0&&u.y===0&&u.z===0&&u.w===1&&(this._m1.lookAt(ha,t.position,ca),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"sphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new xe({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new xe({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class Br{constructor(t={}){this.type="hemisphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[],this._m1=new Bi}update(t,e){ni.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=or.lerp(1-this.thickness,1,Math.random()),a=i*this.arc,o=Math.acos(s),l=Math.sin(a),c=Math.cos(a),h=Math.sin(o),d=Math.cos(o);if(t.position.x=h*c,t.position.y=h*l,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r),t.rotation instanceof fe){const u=t.rotation;u.x===0&&u.y===0&&u.z===0&&u.w===1&&(this._m1.lookAt(ha,t.position,ca),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"hemisphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Br({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new Br({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}class kr{constructor(t={}){this.type="grid",this.width=t.width??1,this.height=t.height??1,this.column=t.column??10,this.row=t.row??10}initialize(t){const e=Math.floor(Math.random()*this.row),i=Math.floor(Math.random()*this.column);t.position.x=i*this.width/this.column-this.width/2,t.position.y=e*this.height/this.row-this.height/2,t.position.z=0,t.velocity.set(0,0,t.startSpeed)}toJSON(){return{type:"grid",width:this.width,height:this.height,column:this.column,row:this.row}}static fromJSON(t){return new kr(t)}clone(){return new kr({width:this.width,height:this.height,column:this.column,row:this.row})}update(t,e){}}class Vr{constructor(t={}){this.type="rectangle",this.currentValue=0,this.width=t.width??10,this.height=t.height??10,this.thickness=t.thickness??1,this.mode=t.mode??ni.Random,this.spread=t.spread??0,this.speed=t.speed??new Ot(1),this.memory=[],this._m1=new Bi}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){const i=lr(this.mode,this.currentValue,this.spread,e),s=2*(this.width+this.height),r=i*s;let a,o;r<this.width?(a=r-this.width/2,o=-this.height/2):r<this.width+this.height?(a=this.width/2,o=r-this.width-this.height/2):r<2*this.width+this.height?(a=this.width/2-(r-this.width-this.height),o=this.height/2):(a=-this.width/2,o=this.height/2-(r-2*this.width-this.height));const l=Math.random(),c=1-this.thickness*l;if(t.position.x=a*c,t.position.y=o*c,t.position.z=0,t.velocity.x=a,t.velocity.y=o,t.velocity.z=0,t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof fe){const h=t.rotation;h.x===0&&h.y===0&&h.z===0&&h.w===1&&(this._m1.lookAt(ha,t.velocity,ca),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"rectangle",width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new Vr({width:t.width,height:t.height,thickness:t.thickness,mode:t.mode,speed:t.speed?Qt(t.speed):void 0,spread:t.spread})}clone(){return new Vr({width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}}const Ic={circle:{type:"circle",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:qt,loadJSON:qt.fromJSON},cone:{type:"cone",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Ge,loadJSON:Ge.fromJSON},donut:{type:"donut",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["donutRadius",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:vn,loadJSON:vn.fromJSON},point:{type:"point",params:[],constructor:xn,loadJSON:xn.fromJSON},sphere:{type:"sphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:xe,loadJSON:xe.fromJSON},hemisphere:{type:"hemisphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Br,loadJSON:Br.fromJSON},grid:{type:"grid",params:[["width",["number"]],["height",["number"]],["rows",["number"]],["column",["number"]]],constructor:kr,loadJSON:kr.fromJSON},rectangle:{type:"rectangle",params:[["width",["number"]],["height",["number"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:Vr,loadJSON:Vr.fromJSON}};function sx(n,t){return Ic[n.type].loadJSON(n,t)}class Ks{constructor(t){this.color=t,this.type="ColorOverLife"}initialize(t){this.color.startGen(t.memory)}update(t,e){this.color.genColor(t.memory,t.color,t.age/t.life),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON()}}static fromJSON(t){return new Ks(ph(t.color))}clone(){return new Ks(this.color.clone())}reset(){}}class js{constructor(t){this.angularVelocity=t,this.type="RotationOverLife"}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){typeof t.rotation=="number"&&(t.rotation+=e*this.angularVelocity.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new js(Qt(t.angularVelocity))}frameUpdate(t){}clone(){return new js(this.angularVelocity.clone())}reset(){}}class Gr{constructor(t){this.angularVelocity=t,this.type="Rotation3DOverLife",this.tempQuat=new fe,this.tempQuat2=new fe}initialize(t){t.rotation instanceof fe&&(t.angularVelocity=new fe,this.angularVelocity.startGen(t.memory))}update(t,e){t.rotation instanceof fe&&(this.angularVelocity.genValue(t.memory,this.tempQuat,e,t.age/t.life),t.rotation.multiply(this.tempQuat))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new Gr(Zu(t.angularVelocity))}frameUpdate(t){}clone(){return new Gr(this.angularVelocity.clone())}reset(){}}class Hr{initialize(t,e){this.ps=e,this.x.startGen(t.memory),this.y.startGen(t.memory),this.z.startGen(t.memory)}constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="ForceOverLife",this._temp=new vt,this._tempScale=new vt,this._tempQ=new fe}update(t,e){this._temp.set(this.x.genValue(t.memory,t.age/t.life),this.y.genValue(t.memory,t.age/t.life),this.z.genValue(t.memory,t.age/t.life)),this.ps.worldSpace?t.velocity.addScaledVector(this._temp,e):(this._temp.multiply(this._tempScale).applyQuaternion(this._tempQ),t.velocity.addScaledVector(this._temp,e))}toJSON(){return{type:this.type,x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new Hr(Qt(t.x),Qt(t.y),Qt(t.z))}frameUpdate(t){if(this.ps&&!this.ps.worldSpace){const e=this._temp,i=this._tempQ,s=this._tempScale;this.ps.emitter.matrixWorld.decompose(e,i,s),i.invert(),s.set(1/s.x,1/s.y,1/s.z)}}clone(){return new Hr(this.x.clone(),this.y.clone(),this.z.clone())}reset(){}}class ls{initialize(t){this.size.startGen(t.memory)}constructor(t){this.size=t,this.type="SizeOverLife"}update(t){this.size instanceof os?this.size.genValue(t.memory,t.size,t.age/t.life).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,size:this.size.toJSON()}}static fromJSON(t){return new ls(_o(t.size))}frameUpdate(t){}clone(){return new ls(this.size.clone())}reset(){}}class Wr{initialize(t){this.speed.startGen(t.memory)}constructor(t){this.speed=t,this.type="SpeedOverLife"}update(t){t.speedModifier=this.speed.genValue(t.memory,t.age/t.life)}toJSON(){return{type:this.type,speed:this.speed.toJSON()}}static fromJSON(t){return new Wr(Qt(t.speed))}frameUpdate(t){}clone(){return new Wr(this.speed.clone())}reset(){}}class Xr{constructor(t){this.frame=t,this.type="FrameOverLife"}initialize(t){this.frame.startGen(t.memory)}update(t,e){this.frame instanceof Bn&&(t.uvTile=this.frame.genValue(t.memory,t.age/t.life))}frameUpdate(t){}toJSON(){return{type:this.type,frame:this.frame.toJSON()}}static fromJSON(t){return new Xr(Qt(t.frame))}clone(){return new Xr(this.frame.clone())}reset(){}}class Qs{constructor(t,e=new vt(0,1,0)){this.orbitSpeed=t,this.axis=e,this.type="OrbitOverLife",this.temp=new vt,this.rotation=new fe}initialize(t){this.orbitSpeed.startGen(t.memory)}update(t,e){this.temp.copy(t.position).projectOnVector(this.axis),this.rotation.setFromAxisAngle(this.axis,this.orbitSpeed.genValue(t.memory,t.age/t.life)*e),t.position.sub(this.temp),t.position.applyQuaternion(this.rotation),t.position.add(this.temp)}frameUpdate(t){}toJSON(){return{type:this.type,orbitSpeed:this.orbitSpeed.toJSON(),axis:[this.axis.x,this.axis.y,this.axis.z]}}static fromJSON(t){return new Qs(Qt(t.orbitSpeed),t.axis?new vt(t.axis[0],t.axis[1],t.axis[2]):void 0)}clone(){return new Qs(this.orbitSpeed.clone())}reset(){}}class Sl{constructor(t){this.data=t,this.next=null,this.prev=null}hasPrev(){return this.prev!==null}hasNext(){return this.next!==null}}class rx{constructor(){this.length=0,this.head=this.tail=null}isEmpty(){return this.head===null}clear(){this.length=0,this.head=this.tail=null}front(){return this.head===null?null:this.head.data}back(){return this.tail===null?null:this.tail.data}dequeue(){if(this.head){const t=this.head.data;return this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,t}}pop(){if(this.tail){const t=this.tail.data;return this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,t}}queue(t){const e=new Sl(t);this.tail||(this.tail=e),this.head&&(this.head.prev=e,e.next=this.head),this.head=e,this.length++}push(t){const e=new Sl(t);this.head||(this.head=e),this.tail&&(this.tail.next=e,e.prev=this.tail),this.tail=e,this.length++}insertBefore(t,e){const i=new Sl(e);i.next=t,i.prev=t.prev,i.prev!==null&&(i.prev.next=i),i.next.prev=i,t==this.head&&(this.head=i),this.length++}remove(t){if(this.head===null||this.tail===null)return;let e=this.head;for(t===this.head.data&&(this.head=this.head.next),t===this.tail.data&&(this.tail=this.tail.prev);e.next!==null&&e.data!==t;)e=e.next;e.data===t&&(e.prev!==null&&(e.prev.next=e.next),e.next!==null&&(e.next.prev=e.prev),this.length--)}*values(){let t=this.head;for(;t!==null;)yield t.data,t=t.next}}class ax{constructor(){this.startSpeed=0,this.startColor=new gi,this.startSize=new vt(1,1,1),this.position=new vt,this.velocity=new vt,this.age=0,this.life=1,this.size=new vt(1,1,1),this.speedModifier=1,this.rotation=0,this.color=new gi,this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0}}class ox{constructor(t,e,i){this.position=t,this.size=e,this.color=i}}class Uc{constructor(){this.startSpeed=0,this.startColor=new gi,this.startSize=new vt(1,1,1),this.position=new vt,this.velocity=new vt,this.age=0,this.life=1,this.size=new vt(1,1,1),this.length=100,this.speedModifier=1,this.color=new gi,this.previous=new rx,this.uvTile=0,this.memory=[]}update(){for(this.age<=this.life?this.previous.push(new ox(this.position.clone(),this.size.x,this.color.clone())):this.previous.length>0&&this.previous.dequeue();this.previous.length>this.length;)this.previous.dequeue()}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.previous.clear()}}class qr{initialize(t){this.width.startGen(t.memory)}constructor(t){this.width=t,this.type="WidthOverLength"}update(t){if(t instanceof Uc){const e=t.previous.values();for(let i=0;i<t.previous.length;i++){const s=e.next();s.value.size=this.width.genValue(t.memory,(t.previous.length-i)/t.length)}}}frameUpdate(t){}toJSON(){return{type:this.type,width:this.width.toJSON()}}static fromJSON(t){return new qr(Qt(t.width))}clone(){return new qr(this.width.clone())}reset(){}}class tr{constructor(t,e){this.direction=t,this.magnitude=e,this.type="ApplyForce",this.memory={data:[],dataCount:0},this.magnitudeValue=this.magnitude.genValue(this.memory)}initialize(t){}update(t,e){t.velocity.addScaledVector(this.direction,this.magnitudeValue*e)}frameUpdate(t){this.magnitudeValue=this.magnitude.genValue(this.memory)}toJSON(){return{type:this.type,direction:[this.direction.x,this.direction.y,this.direction.z],magnitude:this.magnitude.toJSON()}}static fromJSON(t){return new tr(new vt(t.direction[0],t.direction[1],t.direction[2]),Qt(t.magnitude??t.force))}clone(){return new tr(this.direction.clone(),this.magnitude.clone())}reset(){}}class Yr{constructor(t,e){this.center=t,this.magnitude=e,this.type="GravityForce",this.temp=new vt}initialize(t){}update(t,e){this.temp.copy(this.center).sub(t.position).normalize(),t.velocity.addScaledVector(this.temp,this.magnitude/t.position.distanceToSquared(this.center)*e)}frameUpdate(t){}toJSON(){return{type:this.type,center:[this.center.x,this.center.y,this.center.z],magnitude:this.magnitude}}static fromJSON(t){return new Yr(new vt(t.center[0],t.center[1],t.center[2]),t.magnitude)}clone(){return new Yr(this.center.clone(),this.magnitude)}reset(){}}class Jr{constructor(t){this.angle=t,this.type="ChangeEmitDirection",this._temp=new vt,this._q=new fe,this.memory={data:[],dataCount:0}}initialize(t){const e=t.velocity.length();e!=0&&(t.velocity.normalize(),t.velocity.x===0&&t.velocity.y===0?this._temp.set(0,t.velocity.z,0):this._temp.set(-t.velocity.y,t.velocity.x,0),this.angle.startGen(this.memory),this._q.setFromAxisAngle(this._temp.normalize(),this.angle.genValue(this.memory)),this._temp.copy(t.velocity),t.velocity.applyQuaternion(this._q),this._q.setFromAxisAngle(this._temp,Math.random()*Math.PI*2),t.velocity.applyQuaternion(this._q),t.velocity.setLength(e))}update(t,e){}frameUpdate(t){}toJSON(){return{type:this.type,angle:this.angle.toJSON()}}static fromJSON(t){return new Jr(Qt(t.angle))}clone(){return new Jr(this.angle)}reset(){}}var Ns;(function(n){n[n.Death=0]="Death",n[n.Birth=1]="Birth",n[n.Frame=2]="Frame"})(Ns||(Ns={}));class $r{constructor(t,e,i,s=Ns.Frame,r=1){this.particleSystem=t,this.useVelocityAsBasis=e,this.subParticleSystem=i,this.mode=s,this.emitProbability=r,this.type="EmitSubParticleSystem",this.q_=new fe,this.v_=new vt,this.v2_=new vt,this.subEmissions=new Array,this.subParticleSystem&&this.subParticleSystem.system&&(this.subParticleSystem.system.onlyUsedByOther=!0)}initialize(t){}update(t,e){this.mode===Ns.Frame?this.emit(t,e):this.mode===Ns.Birth&&t.age===0?this.emit(t,e):this.mode===Ns.Death&&t.age+e>=t.life&&this.emit(t,e)}emit(t,e){if(!this.subParticleSystem||Math.random()>this.emitProbability)return;const i=new Bi;this.setMatrixFromParticle(i,t),this.subEmissions.push({burstParticleCount:0,burstParticleIndex:0,isBursting:!1,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,matrix:i,travelDistance:0,particle:t})}frameUpdate(t){if(this.subParticleSystem)for(let e=0;e<this.subEmissions.length;e++)if(this.subEmissions[e].time>=this.subParticleSystem.system.duration)this.subEmissions[e]=this.subEmissions[this.subEmissions.length-1],this.subEmissions.length=this.subEmissions.length-1,e--;else{const i=this.subEmissions[e];i.particle&&i.particle.age<i.particle.life?this.setMatrixFromParticle(i.matrix,i.particle):i.particle=void 0,this.subParticleSystem.system.emit(t,i,i.matrix)}}toJSON(){return{type:this.type,subParticleSystem:this.subParticleSystem?this.subParticleSystem.uuid:"",useVelocityAsBasis:this.useVelocityAsBasis,mode:this.mode,emitProbability:this.emitProbability}}static fromJSON(t,e){return new $r(e,t.useVelocityAsBasis,t.subParticleSystem,t.mode,t.emitProbability)}clone(){return new $r(this.particleSystem,this.useVelocityAsBasis,this.subParticleSystem,this.mode,this.emitProbability)}reset(){}setMatrixFromParticle(t,e){let i;if(e.rotation===void 0||this.useVelocityAsBasis)if(e.velocity.x===0&&e.velocity.y===0&&(e.velocity.z===1||e.velocity.z===0))t.set(1,0,0,e.position.x,0,1,0,e.position.y,0,0,1,e.position.z,0,0,0,1);else{this.v_.copy(Jd).cross(e.velocity),this.v2_.copy(e.velocity).cross(this.v_);const s=this.v_.length(),r=this.v2_.length();t.set(this.v_.x/s,this.v2_.x/r,e.velocity.x,e.position.x,this.v_.y/s,this.v2_.y/r,e.velocity.y,e.position.y,this.v_.z/s,this.v2_.z/r,e.velocity.z,e.position.z,0,0,0,1)}else e.rotation instanceof fe?i=e.rotation:(this.q_.setFromAxisAngle(Jd,e.rotation),i=this.q_),t.compose(e.position,i,nx);this.particleSystem.worldSpace||t.multiplyMatrices(this.particleSystem.emitter.matrixWorld,t)}}const lx=.5*(Math.sqrt(3)-1),Mr=(3-Math.sqrt(3))/6,cx=1/3,Wi=1/6,hx=(Math.sqrt(5)-1)/4,Ke=(5-Math.sqrt(5))/20,$e=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),ke=new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]);class Ku{constructor(t=Math.random){const e=typeof t=="function"?t:ux(t);this.p=dx(e),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=this.p[i&255],this.permMod12[i]=this.perm[i]%12}noise2D(t,e){const i=this.permMod12,s=this.perm;let r=0,a=0,o=0;const l=(t+e)*lx,c=Math.floor(t+l),h=Math.floor(e+l),d=(c+h)*Mr,u=c-d,f=h-d,m=t-u,_=e-f;let g,p;m>_?(g=1,p=0):(g=0,p=1);const v=m-g+Mr,w=_-p+Mr,M=m-1+2*Mr,b=_-1+2*Mr,T=c&255,A=h&255;let R=.5-m*m-_*_;if(R>=0){const P=i[T+s[A]]*3;R*=R,r=R*R*($e[P]*m+$e[P+1]*_)}let y=.5-v*v-w*w;if(y>=0){const P=i[T+g+s[A+p]]*3;y*=y,a=y*y*($e[P]*v+$e[P+1]*w)}let S=.5-M*M-b*b;if(S>=0){const P=i[T+1+s[A+1]]*3;S*=S,o=S*S*($e[P]*M+$e[P+1]*b)}return 70*(r+a+o)}noise3D(t,e,i){const s=this.permMod12,r=this.perm;let a,o,l,c;const h=(t+e+i)*cx,d=Math.floor(t+h),u=Math.floor(e+h),f=Math.floor(i+h),m=(d+u+f)*Wi,_=d-m,g=u-m,p=f-m,v=t-_,w=e-g,M=i-p;let b,T,A,R,y,S;v>=w?w>=M?(b=1,T=0,A=0,R=1,y=1,S=0):v>=M?(b=1,T=0,A=0,R=1,y=0,S=1):(b=0,T=0,A=1,R=1,y=0,S=1):w<M?(b=0,T=0,A=1,R=0,y=1,S=1):v<M?(b=0,T=1,A=0,R=0,y=1,S=1):(b=0,T=1,A=0,R=1,y=1,S=0);const P=v-b+Wi,U=w-T+Wi,F=M-A+Wi,k=v-R+2*Wi,O=w-y+2*Wi,G=M-S+2*Wi,B=v-1+3*Wi,$=w-1+3*Wi,Z=M-1+3*Wi,tt=d&255,nt=u&255,It=f&255;let Tt=.6-v*v-w*w-M*M;if(Tt<0)a=0;else{const J=s[tt+r[nt+r[It]]]*3;Tt*=Tt,a=Tt*Tt*($e[J]*v+$e[J+1]*w+$e[J+2]*M)}let te=.6-P*P-U*U-F*F;if(te<0)o=0;else{const J=s[tt+b+r[nt+T+r[It+A]]]*3;te*=te,o=te*te*($e[J]*P+$e[J+1]*U+$e[J+2]*F)}let Wt=.6-k*k-O*O-G*G;if(Wt<0)l=0;else{const J=s[tt+R+r[nt+y+r[It+S]]]*3;Wt*=Wt,l=Wt*Wt*($e[J]*k+$e[J+1]*O+$e[J+2]*G)}let q=.6-B*B-$*$-Z*Z;if(q<0)c=0;else{const J=s[tt+1+r[nt+1+r[It+1]]]*3;q*=q,c=q*q*($e[J]*B+$e[J+1]*$+$e[J+2]*Z)}return 32*(a+o+l+c)}noise4D(t,e,i,s){const r=this.perm;let a,o,l,c,h;const d=(t+e+i+s)*hx,u=Math.floor(t+d),f=Math.floor(e+d),m=Math.floor(i+d),_=Math.floor(s+d),g=(u+f+m+_)*Ke,p=u-g,v=f-g,w=m-g,M=_-g,b=t-p,T=e-v,A=i-w,R=s-M;let y=0,S=0,P=0,U=0;b>T?y++:S++,b>A?y++:P++,b>R?y++:U++,T>A?S++:P++,T>R?S++:U++,A>R?P++:U++;const F=y>=3?1:0,k=S>=3?1:0,O=P>=3?1:0,G=U>=3?1:0,B=y>=2?1:0,$=S>=2?1:0,Z=P>=2?1:0,tt=U>=2?1:0,nt=y>=1?1:0,It=S>=1?1:0,Tt=P>=1?1:0,te=U>=1?1:0,Wt=b-F+Ke,q=T-k+Ke,J=A-O+Ke,ot=R-G+Ke,Rt=b-B+2*Ke,xt=T-$+2*Ke,Yt=A-Z+2*Ke,de=R-tt+2*Ke,Vt=b-nt+3*Ke,se=T-It+3*Ke,ue=A-Tt+3*Ke,Ht=R-te+3*Ke,Re=b-1+4*Ke,D=T-1+4*Ke,De=A-1+4*Ke,ee=R-1+4*Ke,oe=u&255,bt=f&255,C=m&255,x=_&255;let z=.6-b*b-T*T-A*A-R*R;if(z<0)a=0;else{const Q=r[oe+r[bt+r[C+r[x]]]]%32*4;z*=z,a=z*z*(ke[Q]*b+ke[Q+1]*T+ke[Q+2]*A+ke[Q+3]*R)}let Y=.6-Wt*Wt-q*q-J*J-ot*ot;if(Y<0)o=0;else{const Q=r[oe+F+r[bt+k+r[C+O+r[x+G]]]]%32*4;Y*=Y,o=Y*Y*(ke[Q]*Wt+ke[Q+1]*q+ke[Q+2]*J+ke[Q+3]*ot)}let K=.6-Rt*Rt-xt*xt-Yt*Yt-de*de;if(K<0)l=0;else{const Q=r[oe+B+r[bt+$+r[C+Z+r[x+tt]]]]%32*4;K*=K,l=K*K*(ke[Q]*Rt+ke[Q+1]*xt+ke[Q+2]*Yt+ke[Q+3]*de)}let X=.6-Vt*Vt-se*se-ue*ue-Ht*Ht;if(X<0)c=0;else{const Q=r[oe+nt+r[bt+It+r[C+Tt+r[x+te]]]]%32*4;X*=X,c=X*X*(ke[Q]*Vt+ke[Q+1]*se+ke[Q+2]*ue+ke[Q+3]*Ht)}let wt=.6-Re*Re-D*D-De*De-ee*ee;if(wt<0)h=0;else{const Q=r[oe+1+r[bt+1+r[C+1+r[x+1]]]]%32*4;wt*=wt,h=wt*wt*(ke[Q]*Re+ke[Q+1]*D+ke[Q+2]*De+ke[Q+3]*ee)}return 27*(a+o+l+c+h)}}function dx(n){const t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let e=0;e<255;e++){const i=e+~~(n()*(256-e)),s=t[e];t[e]=t[i],t[i]=s}return t}function ux(n){let t=0,e=0,i=0,s=1;const r=fx();return t=r(" "),e=r(" "),i=r(" "),t-=r(n),t<0&&(t+=1),e-=r(n),e<0&&(e+=1),i-=r(n),i<0&&(i+=1),function(){const a=2091639*t+s*23283064365386963e-26;return t=e,e=i,i=a-(s=a|0)}}function fx(){let n=4022871197;return function(t){t=t.toString();for(let e=0;e<t.length;e++){n+=t.charCodeAt(e);let i=.02519603282416938*n;n=i>>>0,i-=n,i*=n,n=i>>>0,i-=n,n+=i*4294967296}return(n>>>0)*23283064365386963e-26}}class er{constructor(t,e,i,s){this.scale=t,this.octaves=e,this.velocityMultiplier=i,this.timeScale=s,this.type="TurbulenceField",this.generator=new Ku,this.timeOffset=new vt,this.temp=new vt,this.temp2=new vt,this.timeOffset.x=Math.random()/this.scale.x*this.timeScale.x,this.timeOffset.y=Math.random()/this.scale.y*this.timeScale.y,this.timeOffset.z=Math.random()/this.scale.z*this.timeScale.z}initialize(t){}update(t,e){const i=t.position.x/this.scale.x,s=t.position.y/this.scale.y,r=t.position.z/this.scale.z;this.temp.set(0,0,0);let a=1;for(let o=0;o<this.octaves;o++)this.temp2.set(this.generator.noise4D(i*a,s*a,r*a,this.timeOffset.x*a)/a,this.generator.noise4D(i*a,s*a,r*a,this.timeOffset.y*a)/a,this.generator.noise4D(i*a,s*a,r*a,this.timeOffset.z*a)/a),this.temp.add(this.temp2),a*=2;this.temp.multiply(this.velocityMultiplier),t.velocity.addScaledVector(this.temp,e)}toJSON(){return{type:this.type,scale:[this.scale.x,this.scale.y,this.scale.z],octaves:this.octaves,velocityMultiplier:[this.velocityMultiplier.x,this.velocityMultiplier.y,this.velocityMultiplier.z],timeScale:[this.timeScale.x,this.timeScale.y,this.timeScale.z]}}frameUpdate(t){this.timeOffset.x+=t*this.timeScale.x,this.timeOffset.y+=t*this.timeScale.y,this.timeOffset.z+=t*this.timeScale.z}static fromJSON(t){return new er(new vt(t.scale[0],t.scale[1],t.scale[2]),t.octaves,new vt(t.velocityMultiplier[0],t.velocityMultiplier[1],t.velocityMultiplier[2]),new vt(t.timeScale[0],t.timeScale[1],t.timeScale[2]))}clone(){return new er(this.scale.clone(),this.octaves,this.velocityMultiplier.clone(),this.timeScale.clone())}reset(){}}const Xi=[],Ml=new vt,bl=new fe;class Zr{constructor(t,e,i=new Ot(1),s=new Ot(0)){if(this.frequency=t,this.power=e,this.positionAmount=i,this.rotationAmount=s,this.type="Noise",this.duration=0,Xi.length===0)for(let r=0;r<100;r++)Xi.push(new Ku)}initialize(t){t.lastPosNoise=new vt,typeof t.rotation=="number"?t.lastRotNoise=0:t.lastRotNoise=new fe,t.generatorIndex=[Wa(0,100),Wa(0,100),Wa(0,100),Wa(0,100)],this.positionAmount.startGen(t.memory),this.rotationAmount.startGen(t.memory),this.frequency.startGen(t.memory),this.power.startGen(t.memory)}update(t,e){let i=this.frequency.genValue(t.memory,t.age/t.life),s=this.power.genValue(t.memory,t.age/t.life),r=this.positionAmount.genValue(t.memory,t.age/t.life),a=this.rotationAmount.genValue(t.memory,t.age/t.life);r>0&&t.lastPosNoise!==void 0&&(t.position.sub(t.lastPosNoise),Ml.set(Xi[t.generatorIndex[0]].noise2D(0,t.age*i)*s*r,Xi[t.generatorIndex[1]].noise2D(0,t.age*i)*s*r,Xi[t.generatorIndex[2]].noise2D(0,t.age*i)*s*r),t.position.add(Ml),t.lastPosNoise.copy(Ml)),a>0&&t.lastRotNoise!==void 0&&(typeof t.rotation=="number"?(t.rotation-=t.lastRotNoise,t.rotation+=Xi[t.generatorIndex[3]].noise2D(0,t.age*i)*Math.PI*s*a):(t.lastRotNoise.invert(),t.rotation.multiply(t.lastRotNoise),bl.set(Xi[t.generatorIndex[0]].noise2D(0,t.age*i)*s*a,Xi[t.generatorIndex[1]].noise2D(0,t.age*i)*s*a,Xi[t.generatorIndex[2]].noise2D(0,t.age*i)*s*a,Xi[t.generatorIndex[3]].noise2D(0,t.age*i)*s*a).normalize(),t.rotation.multiply(bl),t.lastRotNoise.copy(bl)))}toJSON(){return{type:this.type,frequency:this.frequency.toJSON(),power:this.power.toJSON(),positionAmount:this.positionAmount.toJSON(),rotationAmount:this.rotationAmount.toJSON()}}frameUpdate(t){this.duration+=t}static fromJSON(t){return new Zr(Qt(t.frequency),Qt(t.power),Qt(t.positionAmount),Qt(t.rotationAmount))}clone(){return new Zr(this.frequency.clone(),this.power.clone(),this.positionAmount.clone(),this.rotationAmount.clone())}reset(){}}class Kr{constructor(t,e){this.color=t,this.speedRange=e,this.type="ColorBySpeed"}initialize(t){this.color.startGen(t.memory)}update(t,e){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.color.genColor(t.memory,t.color,i),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new Kr(ph(t.color),Ei.fromJSON(t.speedRange))}clone(){return new Kr(this.color.clone(),this.speedRange.clone())}reset(){}}class jr{initialize(t){this.size.startGen(t.memory)}constructor(t,e){this.size=t,this.speedRange=e,this.type="SizeBySpeed"}update(t){const e=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.size instanceof os?this.size.genValue(t.memory,t.size,e).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,e))}toJSON(){return{type:this.type,size:this.size.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new jr(_o(t.size),Ei.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new jr(this.size.clone(),this.speedRange.clone())}reset(){}}class Qr{constructor(t,e){this.angularVelocity=t,this.speedRange=e,this.type="RotationBySpeed",this.tempQuat=new fe}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){if(typeof t.rotation=="number"){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);t.rotation+=e*this.angularVelocity.genValue(t.memory,i)}}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new Qr(Qt(t.angularVelocity),Ei.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new Qr(this.angularVelocity.clone(),this.speedRange.clone())}reset(){}}class ta{initialize(t){this.speed.startGen(t.memory)}constructor(t,e){this.speed=t,this.dampen=e,this.type="LimitSpeedOverLife"}update(t,e){let i=t.velocity.length(),s=this.speed.genValue(t.memory,t.age/t.life);if(i>s){const r=(i-s)/i;t.velocity.multiplyScalar(1-r*this.dampen*e*20)}}toJSON(){return{type:this.type,speed:this.speed.toJSON(),dampen:this.dampen}}static fromJSON(t){return new ta(Qt(t.speed),t.dampen)}frameUpdate(t){}clone(){return new ta(this.speed.clone(),this.dampen)}reset(){}}const yo={ApplyForce:{type:"ApplyForce",constructor:tr,params:[["direction",["vec3"]],["magnitude",["value"]]],loadJSON:tr.fromJSON},Noise:{type:"Noise",constructor:Zr,params:[["frequency",["value"]],["power",["value"]],["positionAmount",["value"]],["rotationAmount",["value"]]],loadJSON:Zr.fromJSON},TurbulenceField:{type:"TurbulenceField",constructor:er,params:[["scale",["vec3"]],["octaves",["number"]],["velocityMultiplier",["vec3"]],["timeScale",["vec3"]]],loadJSON:er.fromJSON},GravityForce:{type:"GravityForce",constructor:Yr,params:[["center",["vec3"]],["magnitude",["number"]]],loadJSON:Yr.fromJSON},ColorOverLife:{type:"ColorOverLife",constructor:Ks,params:[["color",["colorFunc"]]],loadJSON:Ks.fromJSON},RotationOverLife:{type:"RotationOverLife",constructor:js,params:[["angularVelocity",["value","valueFunc"]]],loadJSON:js.fromJSON},Rotation3DOverLife:{type:"Rotation3DOverLife",constructor:Gr,params:[["angularVelocity",["rotationFunc"]]],loadJSON:Gr.fromJSON},SizeOverLife:{type:"SizeOverLife",constructor:ls,params:[["size",["value","valueFunc","vec3Func"]]],loadJSON:ls.fromJSON},ColorBySpeed:{type:"ColorBySpeed",constructor:Kr,params:[["color",["colorFunc"]],["speedRange",["range"]]],loadJSON:Kr.fromJSON},RotationBySpeed:{type:"RotationBySpeed",constructor:Qr,params:[["angularVelocity",["value","valueFunc"]],["speedRange",["range"]]],loadJSON:Qr.fromJSON},SizeBySpeed:{type:"SizeBySpeed",constructor:jr,params:[["size",["value","valueFunc","vec3Func"]],["speedRange",["range"]]],loadJSON:jr.fromJSON},SpeedOverLife:{type:"SpeedOverLife",constructor:Wr,params:[["speed",["value","valueFunc"]]],loadJSON:Wr.fromJSON},FrameOverLife:{type:"FrameOverLife",constructor:Xr,params:[["frame",["value","valueFunc"]]],loadJSON:Xr.fromJSON},ForceOverLife:{type:"ForceOverLife",constructor:Hr,params:[["x",["value","valueFunc"]],["y",["value","valueFunc"]],["z",["value","valueFunc"]]],loadJSON:Hr.fromJSON},OrbitOverLife:{type:"OrbitOverLife",constructor:Qs,params:[["orbitSpeed",["value","valueFunc"]],["axis",["vec3"]]],loadJSON:Qs.fromJSON},WidthOverLength:{type:"WidthOverLength",constructor:qr,params:[["width",["value","valueFunc"]]],loadJSON:qr.fromJSON},ChangeEmitDirection:{type:"ChangeEmitDirection",constructor:Jr,params:[["angle",["value"]]],loadJSON:Jr.fromJSON},EmitSubParticleSystem:{type:"EmitSubParticleSystem",constructor:$r,params:[["particleSystem",["self"]],["useVelocityAsBasis",["boolean"]],["subParticleSystem",["particleSystem"]],["mode",["number"]],["emitProbability",["number"]]],loadJSON:$r.fromJSON},LimitSpeedOverLife:{type:"LimitSpeedOverLife",constructor:ta,params:[["speed",["value","valueFunc"]],["dampen",["number"]]],loadJSON:ta.fromJSON}};function px(n,t){return yo[n.type]?yo[n.type].loadJSON(n,t):null}const mx=[];function gx(n){if(!mx.find(e=>e.id===n.id)){for(const e of n.emitterShapes)Ic[e.type]||(Ic[e.type]=e);for(const e of n.behaviors)yo[e.type]||(yo[e.type]=e)}}class ea{get geometry(){return this._geometry}set geometry(t){if(this._geometry=t,t===void 0||typeof t=="string")return;const e=new Ai;this._triangleIndexToArea.length=0;let i=0;if(!t.getIndex())return;const s=t.getIndex().array,r=s.length/3;this._triangleIndexToArea.push(0);for(let a=0;a<r;a++)e.setFromAttributeAndIndices(t.getAttribute("position"),s[a*3],s[a*3+1],s[a*3+2]),i+=e.getArea(),this._triangleIndexToArea.push(i);t.userData.triangleIndexToArea=this._triangleIndexToArea}constructor(t){this.type="mesh_surface",this._triangleIndexToArea=[],this._tempA=new L,this._tempB=new L,this._tempC=new L,t&&(this.geometry=t)}initialize(t){const e=this._geometry;if(!e||e.getIndex()===null){t.position.set(0,0,0),t.velocity.set(0,0,1).multiplyScalar(t.startSpeed);return}const i=this._triangleIndexToArea.length-1;let s=0,r=i;const a=Math.random()*this._triangleIndexToArea[i];for(;s+1<r;){const f=Math.floor((s+r)/2);a<this._triangleIndexToArea[f]?r=f:s=f}let o=Math.random(),l=Math.random();o+l>1&&(o=1-o,l=1-l);const c=e.getIndex().array[s*3],h=e.getIndex().array[s*3+1],d=e.getIndex().array[s*3+2],u=e.getAttribute("position");this._tempA.fromBufferAttribute(u,c),this._tempB.fromBufferAttribute(u,h),this._tempC.fromBufferAttribute(u,d),this._tempB.sub(this._tempA),this._tempC.sub(this._tempA),this._tempA.addScaledVector(this._tempB,o).addScaledVector(this._tempC,l),t.position.copy(this._tempA),this._tempA.copy(this._tempB).cross(this._tempC).normalize(),t.velocity.copy(this._tempA).normalize().multiplyScalar(t.startSpeed)}toJSON(){return{type:"mesh_surface",mesh:this._geometry?this._geometry.uuid:""}}static fromJSON(t,e){return new ea(e.geometries[t.geometry])}clone(){return new ea(this._geometry)}update(t,e){}}const _x={id:"three.quarks",emitterShapes:[{type:"mesh_surface",params:[["geometry",["geometry"]]],constructor:ea,loadJSON:ea.fromJSON}],behaviors:[]};var yx=`
#ifdef SOFT_PARTICLES

    /* #ifdef LOGDEPTH
    float distSample = linearize_depth_log(sampleDepth, near, far);
    #else
    float distSample = ortho ? linearize_depth_ortho(sampleDepth, near, far) : linearize_depth(sampleDepth, near, far);
    #endif */

    vec2 p2 = projPosition.xy / projPosition.w;
    
    p2 = 0.5 * p2 + 0.5;

    float readDepth = texture2D(depthTexture, p2.xy).r;
    float viewDepth = linearize_depth(readDepth);

    float softParticlesFade = saturate(SOFT_INV_FADE_DISTANCE * ((viewDepth - SOFT_NEAR_FADE) - linearDepth));
    
    gl_FragColor *= softParticlesFade;

    //gl_FragColor = vec4(softParticlesFade , 0, 0, 1);
#endif
`,vx=`
#ifdef SOFT_PARTICLES

    uniform sampler2D depthTexture;
    uniform vec4 projParams;
    uniform vec2 softParams;

    varying vec4 projPosition;
    varying float linearDepth;

    #define SOFT_NEAR_FADE softParams.x
    #define SOFT_INV_FADE_DISTANCE softParams.y

    #define zNear projParams.x
    #define zFar projParams.y

    float linearize_depth(float d)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }

#endif
`,xx=`
#ifdef SOFT_PARTICLES
    varying vec4 projPosition;
    varying float linearDepth;
#endif
`,Sx=`
#ifdef SOFT_PARTICLES
    projPosition = gl_Position;
    linearDepth = -mvPosition.z;
#endif
`,Mx=`
#ifdef USE_MAP
    vec4 texelColor = texture2D( map, vUv);
    #ifdef TILE_BLEND
        texelColor = mix( texelColor, texture2D( map, vUvNext ), vUvBlend );
    #endif
    diffuseColor *= texelColor;
#endif
`,bx=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,wx=`
#ifdef UV_TILE
    attribute float uvTile;
    uniform vec2 tileCount;
    
    mat3 makeTileTransform(float uvTile) {
        float col = mod(uvTile, tileCount.x);
        float row = (tileCount.y - floor(uvTile / tileCount.x) - 1.0);
        
        return mat3(
          1.0 / tileCount.x, 0.0, 0.0,
          0.0, 1.0 / tileCount.y, 0.0, 
          col / tileCount.x, row / tileCount.y, 1.0);
    }
#else
    mat3 makeTileTransform(float uvTile) {
        return mat3(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
    }
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,Ex=`
#ifdef UV_TILE
    mat3 tileTransform = makeTileTransform(floor(uvTile));
    #ifdef TILE_BLEND
        mat3 nextTileTransform = makeTileTransform(ceil(uvTile));
        vUvBlend = fract(uvTile);
    #endif
#else
    mat3 tileTransform = makeTileTransform(0.0);
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

vUv = (tileTransform *vec3( uv, 1 )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vUvNext = (nextTileTransform *vec3( uv, 1 )).xy;
#endif

#endif
#ifdef USE_MAP

vMapUv = ( tileTransform * (mapTransform * vec3( MAP_UV, 1 ) )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vMapUvNext = (nextTileTransform * (mapTransform * vec3( MAP_UV, 1 ))).xy;
#endif

#endif
#ifdef USE_ALPHAMAP

vAlphaMapUv = ( tileTransform * (alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) )).xy;
    
#endif
#ifdef USE_LIGHTMAP

vLightMapUv = ( tileTransform * (lightMapTransform * vec3( LIGHTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_AOMAP

vAoMapUv = ( tileTransform * (aoMapTransform * vec3( AOMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_BUMPMAP

vBumpMapUv = ( tileTransform * (bumpMapTransform * vec3( BUMPMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_NORMALMAP

vNormalMapUv = ( tileTransform * (normalMapTransform * vec3( NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

vDisplacementMapUv = ( tileTransform * (displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_EMISSIVEMAP

vEmissiveMapUv = ( tileTransform * (emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_METALNESSMAP

vMetalnessMapUv = ( tileTransform * (metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ROUGHNESSMAP

vRoughnessMapUv = ( tileTransform * (roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ANISOTROPYMAP

vAnisotropyMapUv = ( tileTransform * (anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOATMAP

vClearcoatMapUv = ( tileTransform * (clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

vClearcoatNormalMapUv = ( tileTransform * (clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

vClearcoatRoughnessMapUv = ( tileTransform * (clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

vIridescenceMapUv = ( tileTransform * (iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

vIridescenceThicknessMapUv = ( tileTransform * (iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

vSheenColorMapUv = ( tileTransform * (sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

vSheenRoughnessMapUv = ( tileTransform * (sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULARMAP

vSpecularMapUv = ( tileTransform * (specularMapTransform * vec3( SPECULARMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

vSpecularColorMapUv = ( tileTransform * (specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

vSpecularIntensityMapUv = ( tileTransform * (specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

vTransmissionMapUv = ( tileTransform * transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_THICKNESSMAP

vThicknessMapUv = ( tileTransform * thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) )).xy;

#endif

`;function Tx(){const n=Xt;n&&(n.tile_pars_vertex=wx,n.tile_vertex=Ex,n.tile_pars_fragment=bx,n.tile_fragment=Mx,n.soft_pars_vertex=xx,n.soft_vertex=Sx,n.soft_pars_fragment=vx,n.soft_fragment=yx)}class Ax extends Oe{constructor(t){super(),this.type="ParticleEmitter",this.system=t}clone(){const t=this.system.clone();return t.emitter.copy(this,!0),t.emitter}dispose(){}extractFromCache(t){const e=[];for(const i in t){const s=t[i];delete s.metadata,e.push(s)}return e}toJSON(t,e={}){const i=this.children;this.children=this.children.filter(r=>r.type!=="ParticleSystemPreview");const s=super.toJSON(t);return this.children=i,this.system!==null&&(s.object.ps=this.system.toJSON(t,e)),s}}var St;(function(n){n[n.BillBoard=0]="BillBoard",n[n.StretchedBillBoard=1]="StretchedBillBoard",n[n.Mesh=2]="Mesh",n[n.Trail=3]="Trail",n[n.HorizontalBillBoard=4]="HorizontalBillBoard",n[n.VerticalBillBoard=5]="VerticalBillBoard"})(St||(St={}));class ju extends Nt{constructor(t){super(),this.type="VFXBatch",this.visibleSystems_=[],this.maxParticles=1e3,this.systems=new Set;const e=new is;e.mask=t.layers.mask;const i=t.material.clone();i.defines={},Object.assign(i.defines,t.material.defines),this.settings={instancingGeometry:t.instancingGeometry,renderMode:t.renderMode,renderOrder:t.renderOrder,material:i,uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softNearFade:t.softNearFade,softFarFade:t.softFarFade,layers:e},this.frustumCulled=!1,this.renderOrder=this.settings.renderOrder}addSystem(t){this.systems.add(t)}removeSystem(t){this.systems.delete(t)}applyDepthTexture(t){const e=this.material.uniforms.depthTexture;e&&e.value!==t&&(e.value=t,this.material.needsUpdate=!0)}getVisibleSystems(){return Array.from(this.systems).filter(t=>t.emitter.visible)}collectVisibleSystems(){const t=this.visibleSystems_;t.length=0;for(const e of this.systems)e.emitter.visible&&t.push(e);return t}}const Cx=new vt(0,0,1),wl=new fe,Px=new vt,Rx=new vt;new vt;const $d=60,Xa=new _i(1,1,1,1);class vo{set time(t){this.emissionState.time=t}get time(){return this.emissionState.time}get layers(){return this.rendererSettings.layers}get texture(){return this.rendererSettings.material.map}set texture(t){this.rendererSettings.material.map=t,this.neededToUpdateRender=!0}get material(){return this.rendererSettings.material}set material(t){this.rendererSettings.material=t,this.neededToUpdateRender=!0}get uTileCount(){return this.rendererSettings.uTileCount}set uTileCount(t){this.rendererSettings.uTileCount=t,this.neededToUpdateRender=!0}get vTileCount(){return this.rendererSettings.vTileCount}set vTileCount(t){this.rendererSettings.vTileCount=t,this.neededToUpdateRender=!0}get blendTiles(){return this.rendererSettings.blendTiles}set blendTiles(t){this.rendererSettings.blendTiles=t,this.neededToUpdateRender=!0}get softParticles(){return this.rendererSettings.softParticles}set softParticles(t){this.rendererSettings.softParticles=t,this.neededToUpdateRender=!0}get softNearFade(){return this.rendererSettings.softNearFade}set softNearFade(t){this.rendererSettings.softNearFade=t,this.neededToUpdateRender=!0}get softFarFade(){return this.rendererSettings.softFarFade}set softFarFade(t){this.rendererSettings.softFarFade=t,this.neededToUpdateRender=!0}get instancingGeometry(){return this.rendererSettings.instancingGeometry}set instancingGeometry(t){this.restart(),this.particles.length=0,this.rendererSettings.instancingGeometry=t,this.neededToUpdateRender=!0}get renderMode(){return this.rendererSettings.renderMode}set renderMode(t){if(this.rendererSettings.renderMode!==t){let e=!1;switch(this.rendererSettings.renderMode===St.Trail&&(e=!0),this.rendererSettings.renderMode===St.Mesh&&(this.startRotation=new Ot(0)),t){case St.Trail:this.rendererEmitterSettings={startLength:new Ot(30),followLocalOrigin:!1},e=!0;break;case St.Mesh:this.rendererEmitterSettings={geometry:Xa},this.startRotation=new Or(new vt(0,1,0),new Ot(0));break;case St.StretchedBillBoard:this.rendererEmitterSettings={speedFactor:0,lengthFactor:2},this.rendererSettings.instancingGeometry=Xa;break;case St.BillBoard:case St.VerticalBillBoard:case St.HorizontalBillBoard:this.rendererEmitterSettings={},this.rendererSettings.instancingGeometry=Xa;break}this.rendererSettings.renderMode=t,e&&(this.restart(),this.particles.length=0),this.neededToUpdateRender=!0}}get renderOrder(){return this.rendererSettings.renderOrder}set renderOrder(t){this.rendererSettings.renderOrder=t,this.neededToUpdateRender=!0}get blending(){return this.rendererSettings.material.blending}set blending(t){this.rendererSettings.material.blending=t,this.neededToUpdateRender=!0}constructor(t){if(this.temp=new vt,this.travelDistance=0,this.normalMatrix=new an,this.memory=[],this.listeners={},this.firstTimeUpdate=!0,this.autoDestroy=t.autoDestroy===void 0?!1:t.autoDestroy,this.duration=t.duration??1,this.looping=t.looping===void 0?!0:t.looping,this.prewarm=t.prewarm===void 0?!1:t.prewarm,this.startLife=t.startLife??new Ot(5),this.startSpeed=t.startSpeed??new Ot(0),this.startRotation=t.startRotation??new Ot(0),this.startSize=t.startSize??new Ot(1),this.startColor=t.startColor??new Zs(new gi(1,1,1,1)),this.emissionOverTime=t.emissionOverTime??new Ot(10),this.emissionOverDistance=t.emissionOverDistance??new Ot(0),this.emissionBursts=t.emissionBursts??[],this.onlyUsedByOther=t.onlyUsedByOther??!1,this.emitterShape=t.shape??new xe,this.behaviors=t.behaviors??new Array,this.worldSpace=t.worldSpace??!1,this.rendererEmitterSettings=t.rendererEmitterSettings??{},t.renderMode===St.StretchedBillBoard){const e=this.rendererEmitterSettings;t.speedFactor!==void 0&&(e.speedFactor=t.speedFactor),e.speedFactor=e.speedFactor??0,e.lengthFactor=e.lengthFactor??0}this.rendererSettings={instancingGeometry:t.instancingGeometry??Xa,renderMode:t.renderMode??St.BillBoard,renderOrder:t.renderOrder??0,material:t.material,uTileCount:t.uTileCount??1,vTileCount:t.vTileCount??1,blendTiles:t.blendTiles??!1,softParticles:t.softParticles??!1,softNearFade:t.softNearFade??0,softFarFade:t.softFarFade??0,layers:t.layers??new is},this.neededToUpdateRender=!0,this.particles=new Array,this.startTileIndex=t.startTileIndex||new Ot(0),this.emitter=new Ax(this),this.paused=!1,this.particleNum=0,this.emissionState={isBursting:!1,burstParticleIndex:0,burstParticleCount:0,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,travelDistance:0},this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1}pause(){this.paused=!0}play(){this.paused=!1}stop(){this.restart(),this.pause()}spawn(t,e,i){wl.setFromRotationMatrix(i);const s=Px,r=wl,a=Rx;i.decompose(s,r,a);for(let o=0;o<t;o++){for(e.burstParticleIndex=o,this.particleNum++;this.particles.length<this.particleNum;)this.rendererSettings.renderMode===St.Trail?this.particles.push(new Uc):this.particles.push(new ax);const l=this.particles[this.particleNum-1];if(l.reset(),l.speedModifier=1,this.startColor.startGen(l.memory),this.startColor.genColor(l.memory,l.startColor,this.emissionState.time),l.color.copy(l.startColor),this.startSpeed.startGen(l.memory),l.startSpeed=this.startSpeed.genValue(l.memory,e.time/this.duration),this.startLife.startGen(l.memory),l.life=this.startLife.genValue(l.memory,e.time/this.duration),l.age=0,this.startSize.startGen(l.memory),this.startSize.type==="vec3function")this.startSize.genValue(l.memory,l.startSize,e.time/this.duration);else{const c=this.startSize.genValue(l.memory,e.time/this.duration);l.startSize.set(c,c,c)}if(this.startTileIndex.startGen(l.memory),l.uvTile=this.startTileIndex.genValue(l.memory),l.size.copy(l.startSize),this.rendererSettings.renderMode===St.Mesh||this.rendererSettings.renderMode===St.BillBoard||this.rendererSettings.renderMode===St.VerticalBillBoard||this.rendererSettings.renderMode===St.HorizontalBillBoard||this.rendererSettings.renderMode===St.StretchedBillBoard){const c=l;this.startRotation.startGen(l.memory),this.rendererSettings.renderMode===St.Mesh?(c.rotation instanceof fe||(c.rotation=new fe),this.startRotation.type==="rotation"?this.startRotation.genValue(l.memory,c.rotation,1,e.time/this.duration):c.rotation.setFromAxisAngle(Cx,this.startRotation.genValue(c.memory,e.time/this.duration))):this.startRotation.type==="rotation"?c.rotation=0:c.rotation=this.startRotation.genValue(c.memory,e.time/this.duration)}else if(this.rendererSettings.renderMode===St.Trail){const c=l;this.rendererEmitterSettings.startLength.startGen(c.memory),c.length=this.rendererEmitterSettings.startLength.genValue(c.memory,e.time/this.duration)}if(this.emitterShape.initialize(l,e),this.rendererSettings.renderMode===St.Trail&&this.rendererEmitterSettings.followLocalOrigin){const c=l;c.localPosition=new vt().copy(c.position)}this.worldSpace?(l.position.applyMatrix4(i),l.startSize.multiply(a).abs(),l.size.copy(l.startSize),l.velocity.multiply(a).applyMatrix3(this.normalMatrix),l.rotation&&l.rotation instanceof fe&&l.rotation.multiplyQuaternions(wl,l.rotation)):this.onlyUsedByOther&&(l.parentMatrix=i);for(let c=0;c<this.behaviors.length;c++)this.behaviors[c].initialize(l,this)}}endEmit(){this.emitEnded=!0,this.autoDestroy&&(this.markForDestroy=!0),this.fire({type:"emitEnd",particleSystem:this})}dispose(){this._renderer&&this._renderer.deleteSystem(this),this.emitter.dispose(),this.emitter.parent&&this.emitter.parent.remove(this.emitter),this.fire({type:"destroy",particleSystem:this})}restart(){this.memory.length=0,this.paused=!1,this.particleNum=0,this.emissionState.isBursting=!1,this.emissionState.burstIndex=0,this.emissionState.burstWaveIndex=0,this.emissionState.time=0,this.emissionState.waitEmiting=0,this.behaviors.forEach(t=>{t.reset()}),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1,this.emissionBursts.forEach(t=>t.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory)}update(t){if(this.paused)return;let e=this.emitter;for(;e.parent;)e=e.parent;if(e.type!=="Scene"){this.dispose();return}if(this.firstTimeUpdate&&(this.firstTimeUpdate=!1,this.emitter.updateWorldMatrix(!0,!1)),this.emitEnded&&this.particleNum===0){this.markForDestroy&&this.emitter.parent&&this.dispose();return}if(this.looping&&this.prewarm&&!this.prewarmed){this.prewarmed=!0;for(let i=0;i<this.duration*$d;i++)this.update(1/$d)}t>.1&&(t=.1),this.neededToUpdateRender&&(this._renderer&&this._renderer.updateSystem(this),this.neededToUpdateRender=!1),this.onlyUsedByOther||this.emit(t,this.emissionState,this.emitter.matrixWorld),this.emitterShape.update(this,t);for(let i=0;i<this.behaviors.length;i++){this.behaviors[i].frameUpdate(t);for(let s=0;s<this.particleNum;s++)this.particles[s].died||this.behaviors[i].update(this.particles[s],t)}for(let i=0;i<this.particleNum;i++)this.rendererEmitterSettings.followLocalOrigin&&this.particles[i].localPosition?(this.particles[i].position.copy(this.particles[i].localPosition),this.particles[i].parentMatrix?this.particles[i].position.applyMatrix4(this.particles[i].parentMatrix):this.particles[i].position.applyMatrix4(this.emitter.matrixWorld)):this.particles[i].position.addScaledVector(this.particles[i].velocity,t*this.particles[i].speedModifier),this.particles[i].age+=t;if(this.rendererSettings.renderMode===St.Trail)for(let i=0;i<this.particleNum;i++)this.particles[i].update();for(let i=0;i<this.particleNum;i++){const s=this.particles[i];s.died&&(!(s instanceof Uc)||s.previous.length===0)&&(this.particles[i]=this.particles[this.particleNum-1],this.particles[this.particleNum-1]=s,this.particleNum--,i--,this.fire({type:"particleDied",particleSystem:this,particle:s}))}}emit(t,e,i){e.time>this.duration&&(this.looping?(e.time-=this.duration,e.burstIndex=0,this.behaviors.forEach(r=>{r.reset()})):!this.emitEnded&&!this.onlyUsedByOther&&this.endEmit()),this.normalMatrix.getNormalMatrix(i);const s=Math.ceil(e.waitEmiting);for(this.spawn(s,e,i),e.waitEmiting-=s;e.burstIndex<this.emissionBursts.length&&this.emissionBursts[e.burstIndex].time<=e.time;){if(Math.random()<this.emissionBursts[e.burstIndex].probability){const r=this.emissionBursts[e.burstIndex].count.genValue(this.memory,this.time);e.isBursting=!0,e.burstParticleCount=r,this.spawn(r,e,i),e.isBursting=!1}e.burstIndex++}if(!this.emitEnded&&(e.waitEmiting+=t*this.emissionOverTime.genValue(this.memory,e.time/this.duration),e.previousWorldPos!=null)){this.temp.set(i.elements[12],i.elements[13],i.elements[14]),e.travelDistance+=e.previousWorldPos.distanceTo(this.temp);const r=this.emissionOverDistance.genValue(this.memory,e.time/this.duration);if(e.travelDistance*r>0){const a=Math.floor(e.travelDistance*r);e.travelDistance-=a/r,e.waitEmiting+=a}}e.previousWorldPos===void 0&&(e.previousWorldPos=new vt),e.previousWorldPos.set(i.elements[12],i.elements[13],i.elements[14]),e.time+=t}toJSON(t,e={}){var a;if((t===void 0||typeof t=="string")&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}}),t.materials[this.rendererSettings.material.uuid]=this.rendererSettings.material.toJSON(t),e.useUrlForImage&&((a=this.texture)==null?void 0:a.source)!==void 0){const o=this.texture.source;t.images[o.uuid]={uuid:o.uuid,url:this.texture.image.url}}let s;this.renderMode===St.Trail?s={startLength:this.rendererEmitterSettings.startLength.toJSON(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===St.Mesh?s={}:this.renderMode===St.StretchedBillBoard?s={speedFactor:this.rendererEmitterSettings.speedFactor,lengthFactor:this.rendererEmitterSettings.lengthFactor}:s={};const r=this.rendererSettings.instancingGeometry;return t.geometries&&!t.geometries[r.uuid]&&(t.geometries[r.uuid]=r.toJSON()),{version:"3.0",autoDestroy:this.autoDestroy,looping:this.looping,prewarm:this.prewarm,duration:this.duration,shape:this.emitterShape.toJSON(),startLife:this.startLife.toJSON(),startSpeed:this.startSpeed.toJSON(),startRotation:this.startRotation.toJSON(),startSize:this.startSize.toJSON(),startColor:this.startColor.toJSON(),emissionOverTime:this.emissionOverTime.toJSON(),emissionOverDistance:this.emissionOverDistance.toJSON(),emissionBursts:this.emissionBursts.map(o=>({time:o.time,count:o.count.toJSON(),probability:o.probability,interval:o.interval,cycle:o.cycle})),onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry.uuid,renderOrder:this.renderOrder,renderMode:this.renderMode,rendererEmitterSettings:s,material:this.rendererSettings.material.uuid,layers:this.layers.mask,startTileIndex:this.startTileIndex.toJSON(),uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.rendererSettings.softParticles,softFarFade:this.rendererSettings.softFarFade,softNearFade:this.rendererSettings.softNearFade,behaviors:this.behaviors.map(o=>o.toJSON()),worldSpace:this.worldSpace}}static fromJSON(t,e,i){var l;const s=sx(t.shape,e);let r;if(t.renderMode===St.Trail){const c=t.rendererEmitterSettings;r={startLength:c.startLength!=null?Qt(c.startLength):new Ot(30),followLocalOrigin:c.followLocalOrigin}}else t.renderMode===St.Mesh?r={}:t.renderMode===St.StretchedBillBoard?(r=t.rendererEmitterSettings,t.speedFactor!=null&&(r.speedFactor=t.speedFactor)):r={};const a=new is;t.layers&&(a.mask=t.layers);const o=new vo({autoDestroy:t.autoDestroy,looping:t.looping,prewarm:t.prewarm,duration:t.duration,shape:s,startLife:Qt(t.startLife),startSpeed:Qt(t.startSpeed),startRotation:_o(t.startRotation),startSize:_o(t.startSize),startColor:ph(t.startColor),emissionOverTime:Qt(t.emissionOverTime),emissionOverDistance:Qt(t.emissionOverDistance),emissionBursts:(l=t.emissionBursts)==null?void 0:l.map(c=>({time:c.time,count:typeof c.count=="number"?new Ot(c.count):Qt(c.count),probability:c.probability??1,interval:c.interval??.1,cycle:c.cycle??1})),onlyUsedByOther:t.onlyUsedByOther,instancingGeometry:e.geometries[t.instancingGeometry],renderMode:t.renderMode,rendererEmitterSettings:r,renderOrder:t.renderOrder,layers:a,material:t.material?e.materials[t.material]:t.texture?new pe({map:e.textures[t.texture],transparent:t.transparent??!0,blending:t.blending,side:ce}):new pe({color:16777215,transparent:!0,blending:ae,side:ce}),startTileIndex:typeof t.startTileIndex=="number"?new Ot(t.startTileIndex):Qt(t.startTileIndex),uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softFarFade:t.softFarFade,softNearFade:t.softNearFade,behaviors:[],worldSpace:t.worldSpace});return o.behaviors=t.behaviors.map(c=>{const h=px(c,o);return h&&h.type==="EmitSubParticleSystem"&&(i[c.subParticleSystem]=h),h}).filter(c=>c!==null),o}addBehavior(t){this.behaviors.push(t)}getRendererSettings(){return this.rendererSettings}addEventListener(t,e){this.listeners[t]||(this.listeners[t]=[]),this.listeners[t].push(e)}removeAllEventListeners(t){this.listeners[t]&&(this.listeners[t]=[])}removeEventListener(t,e){if(this.listeners[t]){const i=this.listeners[t].indexOf(e);i!==-1&&this.listeners[t].splice(i,1)}}fire(t){this.listeners[t.type]&&this.listeners[t.type].forEach(e=>e(t))}clone(){const t=[];for(const r of this.emissionBursts){const a={};Object.assign(a,r),t.push(a)}const e=[];for(const r of this.behaviors)e.push(r.clone());let i;this.renderMode===St.Trail?i={startLength:this.rendererEmitterSettings.startLength.clone(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===St.StretchedBillBoard?i={lengthFactor:this.rendererEmitterSettings.lengthFactor,speedFactor:this.rendererEmitterSettings.speedFactor}:i={};const s=new is;return s.mask=this.layers.mask,new vo({autoDestroy:this.autoDestroy,looping:this.looping,duration:this.duration,shape:this.emitterShape.clone(),startLife:this.startLife.clone(),startSpeed:this.startSpeed.clone(),startRotation:this.startRotation.clone(),startSize:this.startSize.clone(),startColor:this.startColor.clone(),emissionOverTime:this.emissionOverTime.clone(),emissionOverDistance:this.emissionOverDistance.clone(),emissionBursts:t,onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry,renderMode:this.renderMode,renderOrder:this.renderOrder,rendererEmitterSettings:i,material:this.rendererSettings.material,startTileIndex:this.startTileIndex,uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.softParticles,softFarFade:this.softFarFade,softNearFade:this.softNearFade,behaviors:e,worldSpace:this.worldSpace,layers:s})}}function cr(n,t){const e=n.reduce((i,s)=>i+s.stride*(s.half?2:4),0);return{buffers:n,bytesPerInstance:e,...t}}const Qu=cr([{stride:12,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"size",itemSize:3,offset:4},{name:"uvTile",itemSize:1,offset:7},{name:"color",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:null}),Dx=cr([{stride:16,half:!1,attributes:[...Qu.buffers[0].attributes,{name:"velocity",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:{buffer:0,offset:12}}),Lx=cr([{stride:16,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3},{name:"rotation",itemSize:4,offset:4},{name:"size",itemSize:3,offset:8},{name:"color",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:0,offset:4},rotationSize:4,size:{buffer:0,offset:8},color:{buffer:0,offset:12},velocity:null}),zc=cr([{stride:5,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"uvTile",itemSize:1,offset:4}]},{stride:8,half:!0,attributes:[{name:"color",itemSize:4,offset:0},{name:"size",itemSize:4,offset:4}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:null}),Ix=cr([zc.buffers[0],{stride:12,half:!0,attributes:[...zc.buffers[1].attributes,{name:"velocity",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:{buffer:1,offset:8}}),Ux=cr([{stride:4,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3}]},{stride:12,half:!0,attributes:[{name:"rotation",itemSize:4,offset:0},{name:"color",itemSize:4,offset:4},{name:"size",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:1,offset:0},rotationSize:4,color:{buffer:1,offset:4},size:{buffer:1,offset:8},velocity:null});function zx(){return typeof globalThis.Float16Array=="function"}function Zd(n,t={}){const e=t.halfFloat===!0&&zx();switch(n){case St.Mesh:return e?Ux:Lx;case St.StretchedBillBoard:return e?Ix:Dx;case St.BillBoard:case St.HorizontalBillBoard:case St.VerticalBillBoard:return e?zc:Qu;default:throw new Error("render mode unavailable")}}const Kd={stride:17,position:0,previous:3,next:6,side:9,width:10,uv:11,color:13,attributes:[{name:"position",itemSize:3,offset:0},{name:"previous",itemSize:3,offset:3},{name:"next",itemSize:3,offset:6},{name:"side",itemSize:1,offset:9},{name:"width",itemSize:1,offset:10},{name:"uv",itemSize:2,offset:11},{name:"color",itemSize:4,offset:13}]};class Nx extends ju{get instanceBuffer(){return this.instanceBuffers[0]}constructor(t){super(t),this.instanceBuffers=[],this.scratch_=null,this.repack_=null,this.vector_=new vt,this.vector2_=new vt,this.vector3_=new vt,this.quaternion_=new fe,this.quaternion2_=new fe,this.quaternion3_=new fe,this.rotationMat_=new an,this.rotationMat2_=new an,this.maxParticles=1e3,this.layout=Zd(t.renderMode)}get fullLayout(){return Zd(this.settings.renderMode)}buildExpandableBuffers(){this.instanceBuffers=this.layout.buffers.map(e=>{const i=this.maxParticles*e.stride,s=e.half?new globalThis.Float16Array(i):new Float32Array(i),r=new om(s,e.stride,1);r.setUsage(wc);for(const a of e.attributes)this.geometry.setAttribute(a.name,new Ys(r,a.itemSize,a.offset));return r});const t=this.fullLayout;if(this.layout!==t){this.scratch_=new Float32Array(this.maxParticles*t.buffers[0].stride);const e=t.buffers[0].attributes,i=[];this.layout.buffers.forEach((s,r)=>{for(const a of s.attributes){const o=e.find(l=>l.name===a.name);i.push(r,a.offset,o.offset,Math.min(a.itemSize,o.itemSize))}}),this.repack_=new Int32Array(i)}else this.scratch_=null,this.repack_=null}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new sm,this.geometry.instanceCount=0,this.geometry.setIndex(this.settings.instancingGeometry.getIndex()),this.settings.instancingGeometry.hasAttribute("normal")&&this.geometry.setAttribute("normal",this.settings.instancingGeometry.getAttribute("normal")),this.geometry.setAttribute("position",this.settings.instancingGeometry.getAttribute("position")),this.settings.instancingGeometry.hasAttribute("uv")&&this.geometry.setAttribute("uv",this.settings.instancingGeometry.getAttribute("uv")),this.buildExpandableBuffers()}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){const t=this.collectVisibleSystems();let e=0;for(let m=0;m<t.length;m++)e+=t[m].particleNum;e>this.maxParticles&&this.expandBuffers(e);const i=this.fullLayout,s=i.buffers[0].stride,r=i.offset.offset,a=i.rotation.offset,o=i.size.offset,l=i.uvTile.offset,c=i.color.offset,h=i.velocity?i.velocity.offset:-1,d=this.settings.renderMode===St.Mesh,u=this.scratch_??this.instanceBuffers[0].array;let f=0;for(let m=0;m<t.length;m++){const _=t[m],g=_.emitter;g.updateMatrixWorld&&(g.updateWorldMatrix(!0,!1),g.updateMatrixWorld(!0));const p=_.particles,v=_.particleNum,w=this.quaternion2_,M=this.vector2_,b=this.vector3_;_.emitter.matrixWorld.decompose(M,w,b),this.rotationMat_.setFromMatrix4(_.emitter.matrixWorld);const T=_.worldSpace,A=_.emitter.matrixWorld.elements,R=Math.abs(b.x),y=Math.abs(b.y),S=Math.abs(b.z);let P=0,U=0;h>=0&&(P=_.rendererEmitterSettings.speedFactor,P===0&&(P=.001),U=_.rendererEmitterSettings.lengthFactor);for(let F=0;F<v;F++,f++){const k=p[F],O=f*s;if(d){let Z;if(T)Z=k.rotation;else{let tt;k.parentMatrix?tt=this.quaternion3_.setFromRotationMatrix(k.parentMatrix):tt=w,Z=this.quaternion_,Z.copy(tt).multiply(k.rotation)}u[O+a]=Z.x,u[O+a+1]=Z.y,u[O+a+2]=Z.z,u[O+a+3]=Z.w}else u[O+a]=k.rotation;const G=k.position,B=k.size;if(T)u[O+r]=G.x,u[O+r+1]=G.y,u[O+r+2]=G.z,u[O+o]=B.x,u[O+o+1]=B.y,u[O+o+2]=B.z;else{const Z=k.parentMatrix?k.parentMatrix.elements:A,tt=G.x,nt=G.y,It=G.z,Tt=1/(Z[3]*tt+Z[7]*nt+Z[11]*It+Z[15]);u[O+r]=(Z[0]*tt+Z[4]*nt+Z[8]*It+Z[12])*Tt,u[O+r+1]=(Z[1]*tt+Z[5]*nt+Z[9]*It+Z[13])*Tt,u[O+r+2]=(Z[2]*tt+Z[6]*nt+Z[10]*It+Z[14])*Tt,k.parentMatrix?(u[O+o]=B.x,u[O+o+1]=B.y,u[O+o+2]=B.z):(u[O+o]=B.x*R,u[O+o+1]=B.y*y,u[O+o+2]=B.z*S)}const $=k.color;if(u[O+c]=$.x,u[O+c+1]=$.y,u[O+c+2]=$.z,u[O+c+3]=$.w,u[O+l]=k.uvTile,h>=0){let Z;T?Z=k.velocity:(Z=this.vector_,k.parentMatrix?(this.rotationMat2_.setFromMatrix4(k.parentMatrix),Z.copy(k.velocity).applyMatrix3(this.rotationMat2_)):Z.copy(k.velocity).applyMatrix3(this.rotationMat_)),u[O+h]=Z.x*P,u[O+h+1]=Z.y*P,u[O+h+2]=Z.z*P,u[O+h+3]=U}}}if(this.geometry.instanceCount=f,this.repack_!==null&&this.repack(f,s),f>0)for(let m=0;m<this.instanceBuffers.length;m++){const _=this.instanceBuffers[m];_.clearUpdateRanges(),_.addUpdateRange(0,f*this.layout.buffers[m].stride),_.needsUpdate=!0}}repack(t,e){const i=this.scratch_,s=this.repack_,r=this.layout.buffers;for(let a=0;a<s.length;a+=4){const o=s[a],l=this.instanceBuffers[o].array,c=r[o].stride,h=s[a+1],d=s[a+2],u=s[a+3];for(let f=0;f<t;f++){const m=f*c+h,_=f*e+d;for(let g=0;g<u;g++)l[m+g]=i[_+g]}}}dispose(){this.geometry.dispose()}}class Fx extends ju{constructor(t){super(t),this.vector_=new vt,this.vector2_=new vt,this.vector3_=new vt,this.quaternion_=new fe,this.maxParticles=1e4}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new ze,this.geometry.setDrawRange(0,0);const t=this.maxParticles*2,e=t<=65536?new Uint16Array(this.maxParticles*6):new Uint32Array(this.maxParticles*6);this.indexBuffer=new ri(e,1),this.indexBuffer.setUsage(wc),this.geometry.setIndex(this.indexBuffer);const i=Kd;this.vertexBuffer=new ah(new Float32Array(t*i.stride),i.stride),this.vertexBuffer.setUsage(wc);for(const s of i.attributes)this.geometry.setAttribute(s.name,new Ys(this.vertexBuffer,s.itemSize,s.offset))}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){let t=0,e=0,i=0;const s=this.collectVisibleSystems();for(let M=0;M<s.length;M++){const b=s[M];for(let T=0;T<b.particleNum;T++)i+=b.particles[T].previous.length*2}i>this.maxParticles&&this.expandBuffers(i);const r=Kd,a=r.stride,o=r.position,l=r.previous,c=r.next,h=r.side,d=r.width,u=r.uv,f=r.color,m=this.vertexBuffer.array,_=this.indexBuffer.array,g=this.settings.uTileCount,p=this.settings.vTileCount,v=1/g,w=1/p;for(let M=0;M<s.length;M++){const b=s[M],T=b.emitter;T.updateMatrixWorld&&(T.updateWorldMatrix(!0,!1),T.updateMatrixWorld(!0));const A=this.quaternion_,R=this.vector2_,y=this.vector3_;b.emitter.matrixWorld.decompose(R,A,y);const S=(Math.abs(y.x)+Math.abs(y.y)+Math.abs(y.z))/3,P=b.worldSpace,U=b.emitter.matrixWorld.elements,F=b.particles,k=b.particleNum;for(let O=0;O<k;O++){const G=F[O],B=G.uvTile%p,$=Math.floor(G.uvTile/p+.001),Z=P?null:G.parentMatrix?G.parentMatrix.elements:U,tt=P||G.parentMatrix?1:S,nt=G.previous.length,It=G.previous.values();let Tt=It.next(),te=Tt.value,Wt=te;Tt.done||(Tt=It.next());let q;Tt.value!==void 0?q=Tt.value:q=Wt;for(let J=0;J<nt;J++,t+=2){const ot=t*a,Rt=ot+a;El(m,ot+o,Rt+o,Wt.position,Z),El(m,ot+l,Rt+l,te.position,Z),El(m,ot+c,Rt+c,q.position,Z),m[ot+h]=1,m[Rt+h]=-1;const xt=Wt.size*tt;m[ot+d]=xt,m[Rt+d]=xt;const Yt=(J/nt+B)*v;m[ot+u]=Yt,m[ot+u+1]=(p-$-1)*w,m[Rt+u]=Yt,m[Rt+u+1]=(p-$)*w;const de=Wt.color;if(m[ot+f]=de.x,m[ot+f+1]=de.y,m[ot+f+2]=de.z,m[ot+f+3]=de.w,m[Rt+f]=de.x,m[Rt+f+1]=de.y,m[Rt+f+2]=de.z,m[Rt+f+3]=de.w,J+1<nt){const Vt=e*3;_[Vt]=t,_[Vt+1]=t+1,_[Vt+2]=t+2,_[Vt+3]=t+2,_[Vt+4]=t+1,_[Vt+5]=t+3,e+=2}te=Wt,Wt=q,Tt.done||(Tt=It.next(),Tt.value!==void 0&&(q=Tt.value))}}}this.vertexBuffer.clearUpdateRanges(),this.vertexBuffer.addUpdateRange(0,t*a),this.vertexBuffer.needsUpdate=!0,this.indexBuffer.clearUpdateRanges(),this.indexBuffer.addUpdateRange(0,e*3),this.indexBuffer.needsUpdate=!0,this.geometry.setDrawRange(0,e*3)}dispose(){this.geometry.dispose()}}function El(n,t,e,i,s){let r=i.x,a=i.y,o=i.z;if(s!==null){const l=1/(s[3]*r+s[7]*a+s[11]*o+s[15]),c=(s[0]*r+s[4]*a+s[8]*o+s[12])*l,h=(s[1]*r+s[5]*a+s[9]*o+s[13])*l,d=(s[2]*r+s[6]*a+s[10]*o+s[14])*l;r=c,a=h,o=d}n[t]=r,n[t+1]=a,n[t+2]=o,n[e]=r,n[e+1]=a,n[e+2]=o}var qa=`

#include <common>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <alphatest_pars_fragment>

#include <tile_pars_fragment>
#include <soft_pars_fragment>

void main() {

    #include <clipping_planes_fragment>
    
    vec3 outgoingLight = vec3( 0.0 );
    vec4 diffuseColor = vColor;
    
    #include <logdepthbuf_fragment>
    
    #include <tile_fragment>
    #include <alphatest_fragment>

    outgoingLight = diffuseColor.rgb;
    
    #ifdef USE_COLOR_AS_ALPHA
    gl_FragColor = vec4( outgoingLight, diffuseColor.r );
    #else
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    #endif
    
    #include <soft_fragment>
    #include <tonemapping_fragment>
}
`,Ox=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;

void main() {
	
    vec2 alignedPosition = position.xy * size.xy;
    
    vec2 rotatedPosition;
    rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
    rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
#ifdef HORIZONTAL
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.x += rotatedPosition.x;
    mvPosition.z -= rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
#elif defined(VERTICAL)
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.y += rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
    mvPosition.x += rotatedPosition.x;
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    mvPosition.xy += rotatedPosition;
#endif

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>

	#include <clipping_planes_vertex>

	#include <tile_vertex>
	#include <soft_vertex>
}
`,Bx=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
// attribute vec4 color;

void main() {

    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;
    
    mat4 matrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);
    
    vec4 mvPosition = modelViewMatrix * (matrix * vec4( position, 1.0 ));

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
    #include <tile_vertex>
    #include <soft_vertex>
}
`,mh=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
#include <tile_pars_vertex>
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

    #include <tile_vertex>
    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;

    mat4 particleMatrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);

#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>

#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>

	// replace defaultnormal_vertex
	vec3 transformedNormal = objectNormal;
    mat3 m = mat3( particleMatrix );
    transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
    transformedNormal = m * transformedNormal;
    transformedNormal = normalMatrix * transformedNormal;
    #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
    #endif
    #ifdef USE_TANGENT
        vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
        #ifdef FLIP_SIDED
        transformedTangent = - transformedTangent;
        #endif
    #endif

	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>

	// replace include <project_vertex>
  vec4 mvPosition = vec4( transformed, 1.0 );
  mvPosition = modelViewMatrix * (particleMatrix * mvPosition);
	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
	vViewPosition = - mvPosition.xyz;
	
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
    vWorldPosition = worldPosition.xyz;
#endif
}
`,kx=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;
attribute vec4 velocity;

uniform float speedFactor;

void main() {
    float lengthFactor = velocity.w;
    float avgSize = (size.x + size.y) * 0.5;
#ifdef USE_SKEW
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;

    vec3 scaledPos = vec3(position.xy * size.xy, position.z);
    float vlength = length(viewVelocity);
    vec3 projVelocity =  dot(scaledPos, viewVelocity) * viewVelocity / vlength;
    mvPosition.xyz += scaledPos + projVelocity * (speedFactor / avgSize + lengthFactor / vlength);
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;
    float vlength = length(viewVelocity); 
    mvPosition.xyz += position.y * normalize(cross(mvPosition.xyz, viewVelocity)) * avgSize; // switch the cross to  match unity implementation
    mvPosition.xyz -= (position.x + 0.5) * viewVelocity * (1.0 + lengthFactor / vlength) * avgSize; // minus position.x to match unity implementation
#endif
	vColor = color;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <tile_vertex>
	#include <soft_vertex>
}
`;function Nc(n){return n===0?"uv":`uv${n}`}class Vx extends jn{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=mh}}class Gx extends qp{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=mh}}class Hx extends Nx{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const t={},e={};this.settings.material.type!=="MeshStandardMaterial"&&this.settings.material.type!=="MeshPhysicalMaterial"&&(t.map=new bi(this.settings.material.map)),this.settings.material.alphaTest&&(e.USE_ALPHATEST="",t.alphaTest=new bi(this.settings.material.alphaTest)),e.USE_UV="";const i=this.settings.uTileCount,s=this.settings.vTileCount;(i>1||s>1)&&(e.UV_TILE="",t.tileCount=new bi(new $s(i,s))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.material.normalMap&&(e.USE_NORMALMAP="",e.NORMALMAP_UV=Nc(this.settings.material.normalMap.channel),t.normalMapTransform=new bi(new an().copy(this.settings.material.normalMap.matrix))),this.settings.material.map&&(e.USE_MAP="",this.settings.blendTiles&&(e.TILE_BLEND=""),e.MAP_UV=Nc(this.settings.material.map.channel),t.mapTransform=new bi(new an().copy(this.settings.material.map.matrix))),e.USE_COLOR_ALPHA="";let r;if(this.settings.softParticles){e.SOFT_PARTICLES="";const o=this.settings.softNearFade,l=1/(this.settings.softFarFade-this.settings.softNearFade);t.softParams=new bi(new $s(o,l)),t.depthTexture=new bi(null);const c=t.projParams=new bi(new gi);r=(h,d,u)=>{c.value.set(u.near,u.far,0,0)}}let a=!1;if(this.settings.renderMode===St.BillBoard||this.settings.renderMode===St.VerticalBillBoard||this.settings.renderMode===St.HorizontalBillBoard||this.settings.renderMode===St.Mesh){let o,l;this.settings.renderMode===St.Mesh?this.settings.material.type==="MeshStandardMaterial"||this.settings.material.type==="MeshPhysicalMaterial"?(e.USE_COLOR="",o=mh,l=qa,a=!0):(o=Bx,l=qa):(o=Ox,l=qa),this.settings.renderMode===St.VerticalBillBoard?e.VERTICAL="":this.settings.renderMode===St.HorizontalBillBoard&&(e.HORIZONTAL="");let c=!1;this.settings.renderMode===St.Mesh&&(this.settings.material.type==="MeshStandardMaterial"?(this.material=new Vx({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,c=!0):this.settings.material.type==="MeshPhysicalMaterial"&&(this.material=new Gx({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,c=!0)),c||(this.material=new Ce({uniforms:t,defines:e,vertexShader:o,fragmentShader:l,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest,lights:a}))}else if(this.settings.renderMode===St.StretchedBillBoard)t.speedFactor=new bi(1),this.material=new Ce({uniforms:t,defines:e,vertexShader:kx,fragmentShader:qa,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest});else throw new Error("render mode unavailable");this.material&&r&&(this.material.onBeforeRender=r)}}var Wx=`

#include <common>
#include <tile_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform sampler2D alphaMap;
uniform float useAlphaMap;
uniform float visibility;
uniform float alphaTest;

varying vec4 vColor;
    
void main() {
    #include <clipping_planes_fragment>
    #include <logdepthbuf_fragment>

    vec4 diffuseColor = vColor;
    
    #ifdef USE_MAP
    #include <tile_fragment>
    #ifndef USE_COLOR_AS_ALPHA
    #endif
    #endif
    if( useAlphaMap == 1. ) diffuseColor.a *= texture2D( alphaMap, vUv).a;
    if( diffuseColor.a < alphaTest ) discard;
    gl_FragColor = diffuseColor;

    #include <fog_fragment>
    #include <tonemapping_fragment>
}`,Xx=`
#include <common>
#include <tile_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <fog_pars_vertex>

attribute vec3 previous;
attribute vec3 next;
attribute float side;
attribute float width;

uniform vec2 resolution;
uniform float lineWidth;
uniform float sizeAttenuation;
    
vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
}
    
void main() {

    #include <tile_vertex>
    
    float aspect = resolution.x / resolution.y;

    vColor = color;

    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4( position, 1.0 );
    vec4 prevPos = m * vec4( previous, 1.0 );
    vec4 nextPos = m * vec4( next, 1.0 );

    vec2 currentP = fix( finalPosition, aspect );
    vec2 prevP = fix( prevPos, aspect );
    vec2 nextP = fix( nextPos, aspect );

    float w = lineWidth * width;

    vec2 dir;
    if( nextP == currentP ) dir = normalize( currentP - prevP );
    else if( prevP == currentP ) dir = normalize( nextP - currentP );
    else {
        vec2 dir1 = normalize( currentP - prevP );
        vec2 dir2 = normalize( nextP - currentP );
        dir = normalize( dir1 + dir2 );

        vec2 perp = vec2( -dir1.y, dir1.x );
        vec2 miter = vec2( -dir.y, dir.x );
        //w = clamp( w / dot( miter, perp ), 0., 4., * lineWidth * width );

    }

    //vec2 normal = ( cross( vec3( dir, 0. ) vec3( 0., 0., 1. ) ) ).xy;
    vec4 normal = vec4( -dir.y, dir.x, 0., 1. );
    normal.xy *= .5 * w;
    normal *= projectionMatrix;
    if( sizeAttenuation == 0. ) {
        normal.xy *= finalPosition.w;
        normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    }

    finalPosition.xy += normal.xy * side;

    gl_Position = finalPosition;

    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`;class qx extends Fx{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const t={lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},resolution:{value:new $s(1,1)},sizeAttenuation:{value:1},visibility:{value:1},alphaTest:{value:0}},e={};if(e.USE_UV="",e.USE_COLOR_ALPHA="",this.settings.material.map&&(e.USE_MAP="",e.MAP_UV=Nc(this.settings.material.map.channel),t.map=new bi(this.settings.material.map),t.mapTransform=new bi(new an().copy(this.settings.material.map.matrix))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.renderMode===St.Trail)this.material=new Ce({uniforms:t,defines:e,vertexShader:Xx,fragmentShader:Wx,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,side:this.settings.material.side,blending:this.settings.material.blending||ae,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha});else throw new Error("render mode unavailable")}}class gh extends Oe{constructor(){super(),this.batches=[],this.systemToBatchIndex=new Map,this.type="BatchedRenderer",this.depthTexture=null}static equals(t,e){return t.material.side===e.material.side&&t.material.blending===e.material.blending&&t.material.blendSrc===e.material.blendSrc&&t.material.blendDst===e.material.blendDst&&t.material.blendEquation===e.material.blendEquation&&t.material.premultipliedAlpha===e.material.premultipliedAlpha&&t.material.transparent===e.material.transparent&&t.material.depthTest===e.material.depthTest&&t.material.type===e.material.type&&t.material.alphaTest===e.material.alphaTest&&t.material.map===e.material.map&&t.renderMode===e.renderMode&&t.blendTiles===e.blendTiles&&t.softParticles===e.softParticles&&t.softFarFade===e.softFarFade&&t.softNearFade===e.softNearFade&&t.uTileCount===e.uTileCount&&t.vTileCount===e.vTileCount&&t.instancingGeometry===e.instancingGeometry&&t.renderOrder===e.renderOrder&&t.layers.mask===e.layers.mask}addSystem(t){t._renderer=this;const e=t.getRendererSettings();for(let s=0;s<this.batches.length;s++)if(gh.equals(this.batches[s].settings,e)){this.batches[s].addSystem(t),this.systemToBatchIndex.set(t,s);return}const i=this.createBatch(e);this.depthTexture&&i.applyDepthTexture(this.depthTexture),i.addSystem(t),this.batches.push(i),this.systemToBatchIndex.set(t,this.batches.length-1),this.add(i)}deleteSystem(t){const e=this.systemToBatchIndex.get(t);e!=null&&(this.batches[e].removeSystem(t),this.systemToBatchIndex.delete(t))}setDepthTexture(t){this.depthTexture=t;for(const e of this.batches)e.applyDepthTexture(t)}updateSystem(t){this.deleteSystem(t),this.addSystem(t)}update(t){this.systemToBatchIndex.forEach((e,i)=>{i.update(t)});for(let e=0;e<this.batches.length;e++)this.batches[e].update()}}class Yx extends gh{constructor(){super()}createBatch(t){switch(t.renderMode){case St.Trail:return new qx(t);case St.Mesh:case St.BillBoard:case St.VerticalBillBoard:case St.HorizontalBillBoard:case St.StretchedBillBoard:return new Hx(t)}throw new Error("render mode unavailable")}}Tx();gx(_x);console.log("%c Particle system powered by three.quarks. https://quarks.art/","font-size: 14px; font-weight: bold;");class xo{constructor(t={}){ft(this,"batchRenderer");ft(this,"systems",new Set);ft(this,"customUpdaters",new Set);ft(this,"qualityTier");ft(this,"highMaxParticles");ft(this,"lowMaxParticles");ft(this,"autoDowngrade");ft(this,"downgradeFrameMs");ft(this,"slowFrameStreak",0);ft(this,"throttledEmissions",0);ft(this,"activeEffectCounter",0);ft(this,"pooledEffectCounter",0);ft(this,"depthTexture",null);this.batchRenderer=new Yx,this.qualityTier=t.quality??"high",this.highMaxParticles=Math.max(100,t.maxTotalParticles??2e3),this.lowMaxParticles=Math.max(50,t.lowQualityMaxParticles??Math.round(this.highMaxParticles*.3)),this.autoDowngrade=t.autoDowngrade??!1,this.downgradeFrameMs=t.downgradeFrameMs??22}get quality(){return this.qualityTier}get maxParticles(){return this.qualityTier==="low"?this.lowMaxParticles:this.highMaxParticles}get hasDepthTexture(){return this.depthTexture!==null&&this.qualityTier==="high"}setDepthTexture(t){this.depthTexture=t,this.batchRenderer.setDepthTexture(this.qualityTier==="high"?t:null)}setQuality(t){this.qualityTier=t,this.slowFrameStreak=0,this.batchRenderer.setDepthTexture(t==="high"?this.depthTexture:null)}setMaxTotalParticles(t,e){this.highMaxParticles=Math.max(100,Math.floor(t)),this.lowMaxParticles=Math.max(50,Math.floor(e??this.highMaxParticles*.3))}getQualityMultiplier(){return this.qualityTier==="low"?.35:1}attachToScene(t){this.batchRenderer.parent!==t&&t.add(this.batchRenderer)}registerSystem(t){const e=t;this.systems.has(e)||(this.systems.add(e),this.batchRenderer.addSystem(e))}unregisterSystem(t){const e=t;this.systems.has(e)&&(this.systems.delete(e),this.batchRenderer.deleteSystem(e))}registerCustomUpdater(t){return this.customUpdaters.add(t),()=>{this.customUpdaters.delete(t)}}trackActiveEffect(t){this.activeEffectCounter=Math.max(0,this.activeEffectCounter+t)}trackPooledEffect(t){this.pooledEffectCounter=Math.max(0,this.pooledEffectCounter+t)}getActiveParticleCount(){let t=0;for(const e of this.systems)t+=e.particleNum||0;return t}requestParticleBudget(t,e="normal"){const i=Math.max(1,Math.round(t*this.getQualityMultiplier())),s=this.maxParticles,r=this.getActiveParticleCount(),a=r/s;if(a<.85)return Math.min(i,Math.max(1,s-r));if(a<1){this.throttledEmissions+=1;const o=Math.max(.2,(1-a)/.15);return Math.max(1,Math.round(i*o))}return this.throttledEmissions+=1,e==="high"?Math.min(i,10):0}update(t){const e=Math.min(.1,Math.max(0,t));this.autoDowngrade&&this.qualityTier==="high"&&(t*1e3>this.downgradeFrameMs?(this.slowFrameStreak+=1,this.slowFrameStreak>=20&&this.setQuality("low")):this.slowFrameStreak=Math.max(0,this.slowFrameStreak-1)),this.getActiveParticleCount()>=this.maxParticles&&(this.throttledEmissions+=1),this.batchRenderer.update(e);for(const s of this.customUpdaters)s(e)}getStats(){const t=this.getActiveParticleCount(),e=this.maxParticles;return{activeEffects:this.activeEffectCounter,activeParticles:t,maxParticles:e,quality:this.qualityTier,budgetRatio:e>0?t/e:0,pooledEffects:this.pooledEffectCounter,throttledEmissions:this.throttledEmissions,softParticlesActive:this.hasDepthTexture}}dispose(){for(const t of Array.from(this.systems))this.batchRenderer.deleteSystem(t),t.dispose();this.systems.clear(),this.customUpdaters.clear(),this.batchRenderer.parent&&this.batchRenderer.parent.remove(this.batchRenderer)}}let no=null;function Jx(){return no||(no=new xo),no}function $x(n){no=n}class Zx{constructor(t,e=12){ft(this,"buckets",new Map);ft(this,"maxPerEffect");ft(this,"factory");ft(this,"totalCreated",0);ft(this,"totalReused",0);this.factory=t,this.maxPerEffect=Math.max(1,e)}acquire(t,e){const i=this.buckets.get(t);if(i&&i.length>0){const s=i.pop();if(!s.isDisposed)return this.totalReused+=1,e&&(s.updateParams(e),e.position&&(Array.isArray(e.position)?s.setPosition(e.position[0],e.position[1],e.position[2]):s.setPosition(e.position.x,e.position.y,e.position.z))),s.root.visible=!0,(e==null?void 0:e.autoPlay)!==!1&&s.play(),s}return this.totalCreated+=1,this.factory(t,e)}release(t){if(t.isDisposed)return!1;t.stop({graceful:!1}),t.root.visible=!1;let e=this.buckets.get(t.name);return e||(e=[],this.buckets.set(t.name,e)),e.length>=this.maxPerEffect?(t.dispose(),!1):(e.push(t),!0)}trim(t){if(t){const e=this.buckets.get(t);if(!e)return;for(;e.length>0;)e.pop().dispose();this.buckets.delete(t);return}for(const e of this.buckets.values())for(;e.length>0;)e.pop().dispose();this.buckets.clear()}getStats(){const t={};let e=0;for(const[i,s]of this.buckets.entries())t[i]=s.length,e+=s.length;return{totalCreated:this.totalCreated,totalReused:this.totalReused,pooledByEffect:t,totalPooled:e}}}let _h="realistic";function tf(n){_h=n}function Lt(n,t){var r,a;const e={style:"realistic",color:"#ffe49e",secondaryColor:"#b8e1ff",scale:1,intensity:1,speed:1,lifetime:1,particleSize:1,opacity:.9,radius:1,loop:!0,blend:"additive",gravity:0,...n},i={color:e.color,secondaryColor:e.secondaryColor,particleSize:e.particleSize,opacity:e.opacity,blend:e.blend},s={color:(t==null?void 0:t.color)??e.color,secondaryColor:(t==null?void 0:t.secondaryColor)??e.secondaryColor,particleSize:(t==null?void 0:t.particleSize)??Number((e.particleSize*1.08).toFixed(2)),opacity:(t==null?void 0:t.opacity)??Math.min(1,Number((e.opacity+.06).toFixed(2))),blend:(t==null?void 0:t.blend)??"alpha"};return{...e,looks:{realistic:{...i,...((r=n.looks)==null?void 0:r.realistic)??{}},cartoon:{...s,...((a=n.looks)==null?void 0:a.cartoon)??{}}}}}const ef={combat:"战斗类",magic:"魔法类",elemental:"元素类",ambient:"场景类",feedback:"反馈类"},Ri={magic_aura:{name:"magic_aura",label:"魔法光环",category:"magic",description:"贴地旋转的星辉魔法阵与缓缓升腾的暖金星点",defaultDuration:4,estimatedParticles:65,realisticSource:"sprites/magic_aura.png (vinish 发光, additive) + three.quarks 星点",cartoonSource:"sprites/handdrawn/magic_aura.png (手绘, alpha, loop) + 硬边星点",defaultPreset:Lt({color:"#ffe08c",secondaryColor:"#9ee6ff",radius:1.35,speed:.8,lifetime:1.4,particleSize:1,opacity:.88,loop:!0,blend:"additive",gravity:.35},{color:"#ffd97d",secondaryColor:"#c8b6ff",blend:"alpha",opacity:.96})},portal:{name:"portal",label:"传送门",category:"magic",description:"漩涡星门光环与向心旋转的星云粒子",defaultDuration:4,estimatedParticles:95,realisticSource:"three.quarks 漩涡粒子 + 软粒子 + Bloom & 热扭曲",cartoonSource:"程序化卡通化：描边色阶星门环 + 硬边星星粒子",heatDistortion:!0,defaultPreset:Lt({color:"#9d8cff",secondaryColor:"#7ef2ff",radius:1.25,speed:1.1,lifetime:1.3,particleSize:1,opacity:.92,loop:!0,blend:"additive",gravity:0},{color:"#b39dff",secondaryColor:"#99f0ff",blend:"alpha",opacity:.96})},healing_motes:{name:"healing_motes",label:"治愈光点",category:"magic",description:"柔和薄荷绿与暖金星光螺旋上升，营造治愈氛围",defaultDuration:3.5,estimatedParticles:70,realisticSource:"sprites/heal_sparkles.png (vinish 发光, additive) + three.quarks",cartoonSource:"程序化卡通化：硬边描边薄荷圆点与暖金卡通星",defaultPreset:Lt({color:"#8ef5c8",secondaryColor:"#fff2a6",radius:1.1,speed:.75,lifetime:1.6,particleSize:1,opacity:.9,loop:!0,blend:"additive",gravity:.5},{color:"#7be8b8",secondaryColor:"#ffe87a",blend:"alpha",opacity:.96})},starburst:{name:"starburst",label:"闪光星芒爆发",category:"magic",description:"瞬时向外绽放的柔和星芒与辉光余韵",defaultDuration:1.6,estimatedParticles:75,realisticSource:"sprites/sparkle_burst.png (vinish 发光, additive) + three.quarks",cartoonSource:"sprites/handdrawn/sparkle_burst.png (手绘, alpha, 单次) + 硬边星",defaultPreset:Lt({color:"#fff1a8",secondaryColor:"#ffbadc",radius:.35,speed:1.3,lifetime:1,particleSize:1.1,opacity:.95,loop:!1,blend:"additive",gravity:-.4},{color:"#ffe57a",secondaryColor:"#ffaccf",blend:"alpha",opacity:.98})},fire:{name:"fire",label:"火焰",category:"elemental",description:"温暖的篝火感火焰，带柔和火星上升",defaultDuration:3,estimatedParticles:85,realisticSource:"three.quarks 程序化柔焰+火星 + 软粒子 + Bloom & 热扭曲",cartoonSource:"sprites/fire.png (vinish 平涂卡通, alpha) + 硬边火星",heatDistortion:!0,defaultPreset:Lt({color:"#ff9b54",secondaryColor:"#fff09c",radius:.42,speed:1,lifetime:.95,particleSize:1.1,opacity:.9,loop:!0,blend:"additive",gravity:.9},{color:"#ff7838",secondaryColor:"#ffe366",blend:"alpha",opacity:.98})},smoke:{name:"smoke",label:"烟雾",category:"elemental",description:"轻柔半透明烟缕缓缓扩散消散",defaultDuration:4,estimatedParticles:55,realisticSource:"three.quarks 程序化软烟云 + 软粒子深度渐隐",cartoonSource:"sprites/smoke_puff.png (vinish 卡通云团, alpha) + 描边云粒",defaultPreset:Lt({color:"#dce6f2",secondaryColor:"#9eb0c9",radius:.45,speed:.6,lifetime:2.2,particleSize:1.35,opacity:.48,loop:!0,blend:"alpha",gravity:.35},{color:"#f4f7fc",secondaryColor:"#c7d4e6",blend:"alpha",opacity:.85})},water_splash:{name:"water_splash",label:"水花",category:"elemental",description:"清澈水珠抛物线飞溅与水面涟漪",defaultDuration:1.4,estimatedParticles:70,realisticSource:"three.quarks 拉伸水珠 + 地面水环 + 软粒子",cartoonSource:"sprites/water_splash.png (vinish 卡通水冠, alpha) + 硬边水滴",defaultPreset:Lt({color:"#8ce2ff",secondaryColor:"#e6faff",radius:.3,speed:1.25,lifetime:.95,particleSize:.95,opacity:.85,loop:!1,blend:"alpha",gravity:-4.2},{color:"#68d2ff",secondaryColor:"#ffffff",blend:"alpha",opacity:.96})},lightning:{name:"lightning",label:"雷电",category:"elemental",description:"高频闪烁的电弧火花与冰蓝能量环",defaultDuration:1.8,estimatedParticles:65,realisticSource:"sprites/lightning.png (vinish 写实闪电, additive) + quarks 电火花 + Bloom & 热扭曲",cartoonSource:"sprites/handdrawn/lightning.png (手绘, alpha, 单次) + 硬边电星",heatDistortion:!0,defaultPreset:Lt({color:"#a8e6ff",secondaryColor:"#e3c7ff",radius:.6,speed:1.4,lifetime:.45,particleSize:1,opacity:.95,loop:!0,blend:"additive",gravity:0},{color:"#9ee3ff",secondaryColor:"#d6b8ff",blend:"alpha",opacity:.98})},ice_crystal:{name:"ice_crystal",label:"冰晶",category:"elemental",description:"六角冰晶旋转悬浮与寒霜薄雾",defaultDuration:3.5,estimatedParticles:65,realisticSource:"three.quarks 发光冰晶 + 软粒子寒霜雾",cartoonSource:"程序化卡通化：深蓝描边六角冰晶 + 卡通云霜",defaultPreset:Lt({color:"#b7f0ff",secondaryColor:"#ffffff",radius:1,speed:.65,lifetime:1.8,particleSize:1.05,opacity:.88,loop:!0,blend:"additive",gravity:-.18},{color:"#9ce6ff",secondaryColor:"#eefaff",blend:"alpha",opacity:.95})},sakura_petals:{name:"sakura_petals",label:"樱花花瓣飘落",category:"ambient",description:"粉白樱花花瓣随微风摆动飘落",defaultDuration:6,estimatedParticles:80,realisticSource:"three.quarks 立体柔和飘落花瓣 + 湍流微风",cartoonSource:"sprites/sakura_petals.png (vinish 飘落花瓣, alpha) + 硬边描边花瓣",defaultPreset:Lt({color:"#ffb8d2",secondaryColor:"#ffe8f0",radius:3.2,speed:.65,lifetime:4,particleSize:1,opacity:.92,loop:!0,blend:"alpha",gravity:-.55},{color:"#ffa3c6",secondaryColor:"#fff0f5",blend:"alpha",opacity:.98})},fireflies:{name:"fireflies",label:"萤火虫",category:"ambient",description:"夜空草坪间温柔呼吸闪烁的暖黄萤火虫",defaultDuration:6,estimatedParticles:55,realisticSource:"three.quarks 柔和辉光萤火虫 + Bloom",cartoonSource:"程序化卡通化：硬边暖黄描边光球",defaultPreset:Lt({color:"#e8ff8c",secondaryColor:"#ffd470",radius:2.8,speed:.45,lifetime:3.6,particleSize:.95,opacity:.92,loop:!0,blend:"additive",gravity:.08},{color:"#e6ff70",secondaryColor:"#ffc857",blend:"alpha",opacity:.96})},rain:{name:"rain",label:"雨",category:"ambient",description:"柔和斜落的细雨丝与微弱水汽",defaultDuration:5,estimatedParticles:120,realisticSource:"three.quarks 拉伸雨丝 + 软粒子",cartoonSource:"程序化卡通化：描边卡通水滴雨丝",defaultPreset:Lt({color:"#b7dcff",secondaryColor:"#e6f3ff",radius:3.6,speed:1.6,lifetime:1.2,particleSize:.9,opacity:.65,loop:!0,blend:"alpha",gravity:-6.5},{color:"#8ccfff",secondaryColor:"#ffffff",blend:"alpha",opacity:.88})},snow:{name:"snow",label:"雪",category:"ambient",description:"蓬松雪花轻盈盘旋飘落",defaultDuration:6,estimatedParticles:100,realisticSource:"three.quarks 柔光雪粒 + 湍流",cartoonSource:"程序化卡通化：硬边淡蓝描边雪球",defaultPreset:Lt({color:"#ffffff",secondaryColor:"#d6eeff",radius:3.5,speed:.5,lifetime:4.2,particleSize:.95,opacity:.88,loop:!0,blend:"alpha",gravity:-.45},{color:"#ffffff",secondaryColor:"#ccebff",blend:"alpha",opacity:.96})},cloud_mist:{name:"cloud_mist",label:"云雾",category:"ambient",description:"浮岛周围缓缓流淌的柔和云海雾气",defaultDuration:6,estimatedParticles:40,realisticSource:"three.quarks 软粒子云海雾气",cartoonSource:"程序化卡通化：双阶色块描边卡通云团",defaultPreset:Lt({color:"#eef6ff",secondaryColor:"#cde2ff",radius:3.2,speed:.35,lifetime:4.5,particleSize:1.6,opacity:.38,loop:!0,blend:"alpha",gravity:.04},{color:"#f6fbff",secondaryColor:"#d5e7ff",blend:"alpha",opacity:.72})},stardust_trail:{name:"stardust_trail",label:"星尘拖尾",category:"ambient",description:"沿轨道游走的星光主体与渐隐星尘尾巴",defaultDuration:4,estimatedParticles:85,realisticSource:"three.quarks 世界空间星尘拖尾 + Bloom",cartoonSource:"程序化卡通化：Toon 材质星核 + 硬边卡通星拖尾",defaultPreset:Lt({color:"#ffe799",secondaryColor:"#a6d8ff",radius:1.5,speed:1,lifetime:1.4,particleSize:.95,opacity:.92,loop:!0,blend:"additive",gravity:.05},{color:"#ffdd6b",secondaryColor:"#8cd0ff",blend:"alpha",opacity:.96})},ambient_dust:{name:"ambient_dust",label:"尘土",category:"ambient",description:"阳光中缓慢漂浮的细小尘埃与花粉光粒",defaultDuration:6,estimatedParticles:60,realisticSource:"three.quarks 柔和微尘粒子 + 软粒子",cartoonSource:"程序化卡通化：硬边暖米色小圆点",defaultPreset:Lt({color:"#fff3d1",secondaryColor:"#e6d8b5",radius:3,speed:.3,lifetime:4.5,particleSize:.75,opacity:.55,loop:!0,blend:"additive",gravity:.02},{color:"#ffefc0",secondaryColor:"#e6d3a3",blend:"alpha",opacity:.8})},click_ripple:{name:"click_ripple",label:"点击涟漪",category:"feedback",description:"点击地面时的双层水波纹与微星点反馈",defaultDuration:1.1,estimatedParticles:24,realisticSource:"three.quarks 水平柔光波纹 + 星点",cartoonSource:"程序化卡通化：硬边描边同心圆环 + 卡通星",defaultPreset:Lt({color:"#9ee8ff",secondaryColor:"#fff4b8",radius:.25,speed:1,lifetime:.85,particleSize:1,opacity:.9,loop:!1,blend:"additive",gravity:.2},{color:"#7ce0ff",secondaryColor:"#ffe97d",blend:"alpha",opacity:.96})},place_dust_stars:{name:"place_dust_stars",label:"放置落地尘土+星光",category:"feedback",description:"物件放下时底部泛起一圈柔和尘土并蹦出星光",defaultDuration:1.3,estimatedParticles:48,realisticSource:"three.quarks 环状柔烟 + 发光星点 + 软粒子",cartoonSource:"sprites/smoke_puff.png (vinish 卡通云团, alpha) + 硬边星光",defaultPreset:Lt({color:"#ffe8a3",secondaryColor:"#e8dec8",radius:.55,speed:1,lifetime:.95,particleSize:1,opacity:.88,loop:!1,blend:"additive",gravity:-.6},{color:"#ffe074",secondaryColor:"#f5eedc",blend:"alpha",opacity:.96})},level_up_pillar:{name:"level_up_pillar",label:"升级光柱",category:"feedback",description:"垂直冲天的柔金光柱与环绕上升星辉",defaultDuration:2.2,estimatedParticles:90,realisticSource:"sprites/levelup_pillar.png (vinish 发光, additive) + 光柱 + Bloom & 热扭曲",cartoonSource:"程序化卡通化：阶梯色带光柱 + 硬边暖金星辉",heatDistortion:!0,defaultPreset:Lt({color:"#ffe184",secondaryColor:"#fff9db",radius:.85,speed:1.2,lifetime:1.5,particleSize:1.1,opacity:.92,loop:!1,blend:"additive",gravity:1.1},{color:"#ffd85e",secondaryColor:"#fff6cc",blend:"alpha",opacity:.94})},collect_fly_ui:{name:"collect_fly_ui",label:"收集飞入 UI",category:"feedback",description:"星露/道具光粒从世界坐标弧线飞向屏幕 UI 目标点",defaultDuration:1.4,estimatedParticles:42,realisticSource:"three.quarks 贝塞尔星露光球与柔光尾迹",cartoonSource:"程序化卡通化：硬边描边卡通星露球与硬边尾迹",defaultPreset:Lt({color:"#ffe57f",secondaryColor:"#99f6e4",radius:.35,speed:1.15,lifetime:1.1,particleSize:1,opacity:.95,loop:!1,blend:"additive",gravity:0,extra:{targetX:2.4,targetY:2.2,targetZ:0}},{color:"#ffdc59",secondaryColor:"#75edd8",blend:"alpha",opacity:.98})},merge_shockwave:{name:"merge_shockwave",label:"合体冲击波",category:"feedback",description:"浮岛吸收漂浮巨石时的双层星能扩散冲击波与碎星",defaultDuration:1.8,estimatedParticles:110,realisticSource:"sprites/shockwave.png (vinish 发光, additive) + quarks 碎星 + Bloom & 热扭曲",cartoonSource:"sprites/handdrawn/shockwave.png (手绘, alpha, 单次) + 硬边星屑",heatDistortion:!0,defaultPreset:Lt({color:"#8ce8ff",secondaryColor:"#ffe394",radius:.45,speed:1.35,lifetime:1.3,particleSize:1.15,opacity:.95,loop:!1,blend:"additive",gravity:.25},{color:"#78dfff",secondaryColor:"#ffda6b",blend:"alpha",opacity:.98})},aurora_ribbon:{name:"aurora_ribbon",label:"极光星带",category:"ambient",description:"云端夜空轻柔摆动的蓝绿紫极光粒子幕",defaultDuration:6,estimatedParticles:75,realisticSource:"three.quarks 柔光极光幕 + 软粒子 + Bloom",cartoonSource:"程序化卡通化：色阶量化薄荷紫极光云带",defaultPreset:Lt({color:"#7ef5d8",secondaryColor:"#b89eff",radius:3,speed:.55,lifetime:3.2,particleSize:1.3,opacity:.65,loop:!0,blend:"additive",gravity:.12},{color:"#6beec8",secondaryColor:"#b394ff",blend:"alpha",opacity:.82})},wish_lantern:{name:"wish_lantern",label:"许愿星灯",category:"magic",description:"温暖的许愿光灯缓缓升空并洒下细碎金粉",defaultDuration:4.5,estimatedParticles:55,realisticSource:"three.quarks 柔光灯球 + 上升金粉 + Bloom",cartoonSource:"程序化卡通化：暖金描边星灯球 + 硬边金星",defaultPreset:Lt({color:"#ffcf7d",secondaryColor:"#fff3c4",radius:.85,speed:.6,lifetime:2.8,particleSize:1.05,opacity:.92,loop:!0,blend:"additive",gravity:.42},{color:"#ffc259",secondaryColor:"#fff0a8",blend:"alpha",opacity:.96})},sword_slash_trail:{name:"sword_slash_trail",label:"刀光剑气拖尾",category:"combat",description:"弧形挥砍带状剑气拖尾与飞溅剑意星火",defaultDuration:1.4,estimatedParticles:55,realisticSource:"程序化带状弧形拖尾网格 (additive) + three.quarks 剑气火花 + Bloom",cartoonSource:"程序化卡通化：硬边双层描边弧形刀光 + 硬边星火粒子",defaultPreset:Lt({color:"#7ae8ff",secondaryColor:"#ffffff",radius:1.35,speed:1.35,lifetime:.65,particleSize:1,opacity:.94,loop:!0,blend:"additive",gravity:0},{color:"#58d4ff",secondaryColor:"#fff4a8",blend:"alpha",opacity:.98})},hit_sparks:{name:"hit_sparks",label:"命中火花",category:"combat",description:"金属碰撞瞬间迸射的高速火花与中心闪光",defaultDuration:1.1,estimatedParticles:70,realisticSource:"three.quarks 高速放射火花 + 中心光晕 + Bloom",cartoonSource:"sprites/handdrawn/sparkle_burst.png (手绘, alpha) + 硬边火花粒",defaultPreset:Lt({color:"#ffcf66",secondaryColor:"#ff6b3d",radius:.25,speed:1.6,lifetime:.55,particleSize:.9,opacity:.96,loop:!0,blend:"additive",gravity:-4.2},{color:"#ffe156",secondaryColor:"#ff7847",blend:"alpha",opacity:.98})},explosion:{name:"explosion",label:"爆炸",category:"combat",description:"中心火球、翻涌浓烟与高速飞散碎屑三层复合爆炸",defaultDuration:2.2,estimatedParticles:110,realisticSource:"three.quarks 火球+浓烟+碎屑三层程序化粒子 + 软粒子 + Bloom & 热扭曲",cartoonSource:"sprites/fire.png + sprites/smoke_puff.png + sprites/handdrawn/shockwave.png + 硬边碎屑",heatDistortion:!0,defaultPreset:Lt({color:"#ff7b2e",secondaryColor:"#4f4a5c",radius:.55,speed:1.35,lifetime:1.1,particleSize:1.2,opacity:.95,loop:!0,blend:"additive",gravity:-3.2},{color:"#ff8c38",secondaryColor:"#7c748f",blend:"alpha",opacity:.98})},projectile_trail:{name:"projectile_trail",label:"子弹/箭矢拖尾",category:"combat",description:"高速弹道光核、连续尾迹带状网格与逸散火星",defaultDuration:1.8,estimatedParticles:60,realisticSource:"程序化弹道光核 + 动态带状拖尾网格 + three.quarks 尾迹火星",cartoonSource:"程序化卡通化：描边箭矢光核 + 硬边条带拖尾 + 硬边星点",defaultPreset:Lt({color:"#8ceeff",secondaryColor:"#ffd875",radius:1.45,speed:1.5,lifetime:.6,particleSize:.95,opacity:.94,loop:!0,blend:"additive",gravity:0},{color:"#68d8ff",secondaryColor:"#ffe46b",blend:"alpha",opacity:.98})},cross_slash:{name:"cross_slash",label:"斩击十字闪",category:"combat",description:"交叉双刃十字光痕瞬间绽放与残影火花",defaultDuration:1.2,estimatedParticles:55,realisticSource:"程序化双交叉发光刃面 + three.quarks 斩击星屑 + Bloom",cartoonSource:"程序化卡通化：硬边描边交叉刀痕 + sprites/handdrawn/sparkle_burst.png",defaultPreset:Lt({color:"#ffffff",secondaryColor:"#ff6e9c",radius:1.15,speed:1.3,lifetime:.65,particleSize:1.05,opacity:.96,loop:!0,blend:"additive",gravity:0},{color:"#fff7d1",secondaryColor:"#ff5c8d",blend:"alpha",opacity:.98})},crit_flash:{name:"crit_flash",label:"暴击闪光",category:"combat",description:"高能暴击星爆、放射光束与冲击环",defaultDuration:1.2,estimatedParticles:75,realisticSource:"程序化放射光束几何体 + three.quarks 金红星爆 + Bloom",cartoonSource:"sprites/handdrawn/sparkle_burst.png + sprites/handdrawn/shockwave.png + 硬边放射星芒",defaultPreset:Lt({color:"#ffe159",secondaryColor:"#ff4f5e",radius:.95,speed:1.5,lifetime:.6,particleSize:1.15,opacity:.98,loop:!0,blend:"additive",gravity:0},{color:"#ffea54",secondaryColor:"#ff4d6d",blend:"alpha",opacity:.99})},tornado:{name:"tornado",label:"龙卷风/旋风",category:"elemental",description:"由下至上螺旋攀升的气旋漏斗与卷起尘叶",defaultDuration:4,estimatedParticles:95,realisticSource:"three.quarks 螺旋漏斗气旋粒子 + 程序化半透明风环 + 软粒子",cartoonSource:"程序化卡通化：描边卡通风环 + 硬边云团与旋风条带",defaultPreset:Lt({color:"#d4e6f5",secondaryColor:"#9eb4c7",radius:.85,speed:1.35,lifetime:1.6,particleSize:1.05,opacity:.72,loop:!0,blend:"alpha",gravity:1.35},{color:"#e3f3ff",secondaryColor:"#99b9d6",blend:"alpha",opacity:.9})},poison_mist:{name:"poison_mist",label:"毒雾",category:"elemental",description:"贴地弥漫的幽绿毒雾与缓缓升腾的毒泡",defaultDuration:4,estimatedParticles:80,realisticSource:"three.quarks 柔和毒雾烟团 + 荧光毒泡 + 软粒子",cartoonSource:"sprites/smoke_puff.png (酸绿染色) + 硬边描边毒泡粒子",defaultPreset:Lt({color:"#6ee85a",secondaryColor:"#8b47d6",radius:1.45,speed:.65,lifetime:2.2,particleSize:1.25,opacity:.68,loop:!0,blend:"alpha",gravity:.25},{color:"#76f056",secondaryColor:"#9e57eb",blend:"alpha",opacity:.88})},rock_shatter:{name:"rock_shatter",label:"岩石碎裂",category:"elemental",description:"巨岩崩解迸射的碎石块与冲击烟尘",defaultDuration:1.8,estimatedParticles:85,realisticSource:"three.quarks 多边形岩块碎屑 + 尘埃烟团 + 重力回落",cartoonSource:"程序化卡通化：硬边描边岩块贴图 + sprites/smoke_puff.png",defaultPreset:Lt({color:"#9e948c",secondaryColor:"#d6c4ae",radius:.45,speed:1.35,lifetime:1.25,particleSize:1.05,opacity:.95,loop:!0,blend:"alpha",gravity:-6.2},{color:"#b0a296",secondaryColor:"#e6d2b8",blend:"alpha",opacity:.98})},lava_eruption:{name:"lava_eruption",label:"熔岩喷涌",category:"elemental",description:"炽热岩浆柱向上喷发并抛洒灼热熔滴与火山烟",defaultDuration:2.6,estimatedParticles:95,realisticSource:"three.quarks 熔岩喷射+灼热熔滴+黑烟 + Bloom & 热扭曲",cartoonSource:"sprites/fire.png (炽红染色) + 硬边描边熔岩滴与烟团",heatDistortion:!0,defaultPreset:Lt({color:"#ff5a1f",secondaryColor:"#ffd24c",radius:.42,speed:1.4,lifetime:1.35,particleSize:1.1,opacity:.95,loop:!0,blend:"additive",gravity:-5.4},{color:"#ff6629",secondaryColor:"#ffe054",blend:"alpha",opacity:.98})},sandstorm:{name:"sandstorm",label:"沙尘暴",category:"elemental",description:"强风横向席卷的漫天沙雾与高速沙砾",defaultDuration:4,estimatedParticles:110,realisticSource:"three.quarks 强风横向沙雾与沙砾双层粒子 + 软粒子",cartoonSource:"程序化卡通化：硬边黄沙云团 + 描边风沙颗粒",defaultPreset:Lt({color:"#e0b675",secondaryColor:"#b8894c",radius:2.2,speed:1.45,lifetime:1.5,particleSize:1.1,opacity:.65,loop:!0,blend:"alpha",gravity:-.15},{color:"#f0c882",secondaryColor:"#c99654",blend:"alpha",opacity:.85})},bubbles:{name:"bubbles",label:"泡泡",category:"elemental",description:"虹彩高光水泡摇曳上升并轻盈消散",defaultDuration:4,estimatedParticles:65,realisticSource:"three.quarks 高光透明泡泡程序纹理 + 轻盈浮力摆动",cartoonSource:"程序化卡通化：粗描边高光卡通泡泡粒子",defaultPreset:Lt({color:"#a8ecff",secondaryColor:"#f2c6ff",radius:1.1,speed:.75,lifetime:2.4,particleSize:1.05,opacity:.86,loop:!0,blend:"alpha",gravity:.55},{color:"#9ee8ff",secondaryColor:"#ffd1f9",blend:"alpha",opacity:.94})},acid_splash:{name:"acid_splash",label:"酸液飞溅",category:"elemental",description:"荧光酸液泼溅飞沫与地面腐蚀冒泡烟气",defaultDuration:1.6,estimatedParticles:80,realisticSource:"three.quarks 酸液水滴飞溅 + 腐蚀毒雾与气泡 + Bloom",cartoonSource:"sprites/water_splash.png (酸绿染色) + 硬边酸液滴与毒泡",defaultPreset:Lt({color:"#9cff2e",secondaryColor:"#48d658",radius:.48,speed:1.25,lifetime:.95,particleSize:1,opacity:.92,loop:!0,blend:"additive",gravity:-4.8},{color:"#a6ff3b",secondaryColor:"#4ee061",blend:"alpha",opacity:.96})},energy_shield:{name:"energy_shield",label:"能量护盾",category:"magic",description:"蜂窝能量穹顶护盾，支持 hit(point) 触发球面受击涟漪",defaultDuration:4,estimatedParticles:50,realisticSource:"程序化 Fresnel+蜂窝 Shader 球体（含受击涟漪）+ three.quarks 护盾微粒 + Bloom",cartoonSource:"程序化卡通化：色阶量化护盾 Shader + 描边外环 + 硬边能量星点",defaultPreset:Lt({color:"#5ce1ff",secondaryColor:"#a8ffff",radius:1.15,speed:1,lifetime:1.5,particleSize:.95,opacity:.82,loop:!0,blend:"additive",gravity:0},{color:"#54d6ff",secondaryColor:"#e0ffff",blend:"alpha",opacity:.9})},black_hole:{name:"black_hole",label:"黑洞漩涡",category:"magic",description:"吞噬光线的事件视界、旋转吸积盘与向心吸入星尘",defaultDuration:4,estimatedParticles:100,realisticSource:"程序化事件视界+吸积盘 Shader + three.quarks 向心漩涡粒子 + Bloom & 热扭曲",cartoonSource:"程序化卡通化：黑洞描边球 + 色阶硬边吸积环 + 硬边吸入粒子",heatDistortion:!0,defaultPreset:Lt({color:"#8f5bff",secondaryColor:"#ff9b54",radius:1.45,speed:1.25,lifetime:1.4,particleSize:.95,opacity:.95,loop:!0,blend:"additive",gravity:0},{color:"#9e6bff",secondaryColor:"#ffab5c",blend:"alpha",opacity:.98})},elemental_orb:{name:"elemental_orb",label:"元素法球",category:"magic",description:"可切换 fire/ice/lightning/poison 四元素的悬浮法球与环绕粒子",defaultDuration:4,estimatedParticles:75,realisticSource:"程序化核心法球+光晕 + three.quarks 元素专属环绕粒子 + Bloom",cartoonSource:"程序化卡通化：色阶描边法球 + 硬边元素粒子（支持四元素切换）",defaultPreset:Lt({color:"#ff7a33",secondaryColor:"#ffe07d",radius:.65,speed:1.1,lifetime:1.2,particleSize:1,opacity:.94,loop:!0,blend:"additive",gravity:.15,extra:{elementType:"fire"}},{color:"#ff853d",secondaryColor:"#ffeb85",blend:"alpha",opacity:.98})},orbiting_runes:{name:"orbiting_runes",label:"符文环绕",category:"magic",description:"多枚发光古符文沿轨道盘旋并拖曳星尘尾迹",defaultDuration:4,estimatedParticles:65,realisticSource:"程序化符文贴图环绕阵列 + three.quarks 轨道星尘 + Bloom",cartoonSource:"程序化卡通化：粗描边卡通符文片 + 硬边星尘粒子",defaultPreset:Lt({color:"#80e5ff",secondaryColor:"#c59cff",radius:1.25,speed:1,lifetime:1.5,particleSize:1,opacity:.92,loop:!0,blend:"additive",gravity:.1},{color:"#6ad8ff",secondaryColor:"#d1a8ff",blend:"alpha",opacity:.96})},revive_pillar:{name:"revive_pillar",label:"复活光柱",category:"magic",description:"圣洁金白复活光柱直冲天际，伴随盘旋圣羽与治愈光尘",defaultDuration:3,estimatedParticles:90,realisticSource:"sprites/levelup_pillar.png + sprites/heal_sparkles.png + three.quarks 圣光光柱与光羽 + Bloom",cartoonSource:"程序化卡通化：硬边色阶圣光柱与法环 + 硬边星芒粒子",heatDistortion:!0,defaultPreset:Lt({color:"#fff0a6",secondaryColor:"#8cffd6",radius:1.05,speed:1.15,lifetime:1.7,particleSize:1.1,opacity:.95,loop:!0,blend:"additive",gravity:1.2},{color:"#fff39c",secondaryColor:"#7ef5c9",blend:"alpha",opacity:.98})},freeze_thaw:{name:"freeze_thaw",label:"冰冻与解冻",category:"magic",description:"两阶段冰封特效：支持 triggerPhase('freeze'|'thaw'|'auto') 或时间轴自动循环",defaultDuration:3.2,estimatedParticles:85,realisticSource:"程序化冰晶簇生长/碎裂几何体 + three.quarks 寒霜与碎冰粒子",cartoonSource:"程序化卡通化：色阶硬边冰晶块 + 描边碎冰片粒子",defaultPreset:Lt({color:"#9beeff",secondaryColor:"#e6fbff",radius:.9,speed:1,lifetime:1.3,particleSize:1.05,opacity:.92,loop:!0,blend:"additive",gravity:-1.8,extra:{phase:"auto"}},{color:"#80e2ff",secondaryColor:"#ffffff",blend:"alpha",opacity:.96})},dizzy_stars:{name:"dizzy_stars",label:"眩晕星星绕头",category:"magic",description:"头顶倾斜椭圆轨道上旋转的眩晕星群与小光环",defaultDuration:3,estimatedParticles:45,realisticSource:"程序化倾斜轨道旋转星体 + three.quarks 细碎星尾 + Bloom",cartoonSource:"程序化卡通化：粗描边黄色卡通星星 + 倾斜眩晕轨迹环",defaultPreset:Lt({color:"#ffe359",secondaryColor:"#fff8c4",radius:.68,speed:1.3,lifetime:.9,particleSize:1,opacity:.95,loop:!0,blend:"additive",gravity:0},{color:"#ffea4f",secondaryColor:"#ffffff",blend:"alpha",opacity:.99})},teleport_phase:{name:"teleport_phase",label:"传送消散与出现",category:"magic",description:"两阶段传送特效：支持 triggerPhase('vanish'|'appear'|'auto') 或时间轴自动切换",defaultDuration:3,estimatedParticles:95,realisticSource:"程序化扫描传送光环 + three.quarks 解构升腾/汇聚粒子 + Bloom & 热扭曲",cartoonSource:"程序化卡通化：硬边扫描光圈 + 描边方块/星点传送粒子",heatDistortion:!0,defaultPreset:Lt({color:"#70e8ff",secondaryColor:"#b88cff",radius:.85,speed:1.2,lifetime:1.2,particleSize:1,opacity:.94,loop:!0,blend:"additive",gravity:.8,extra:{phase:"auto"}},{color:"#66dcff",secondaryColor:"#c494ff",blend:"alpha",opacity:.97})},falling_leaves:{name:"falling_leaves",label:"落叶",category:"ambient",description:"秋日暖橙与金黄叶片随风打转轻柔飘落",defaultDuration:4,estimatedParticles:65,realisticSource:"three.quarks 柔和叶脉程序纹理 + 旋转飘落轨迹",cartoonSource:"程序化卡通化：硬边描边秋叶贴图粒子",defaultPreset:Lt({color:"#f28c38",secondaryColor:"#ffd15c",radius:2.3,speed:.75,lifetime:3.2,particleSize:1.05,opacity:.94,loop:!0,blend:"alpha",gravity:-.55},{color:"#ff943d",secondaryColor:"#ffe066",blend:"alpha",opacity:.98})},dandelion_seeds:{name:"dandelion_seeds",label:"蒲公英",category:"ambient",description:"轻盈洁白的蒲公英绒毛种子随微风缓缓飘散",defaultDuration:4,estimatedParticles:55,realisticSource:"three.quarks 蒲公英绒毛程序纹理 + 柔光微风漂浮",cartoonSource:"程序化卡通化：硬边描边蒲公英绒球贴图粒子",defaultPreset:Lt({color:"#ffffff",secondaryColor:"#e6f4d8",radius:1.9,speed:.6,lifetime:3.6,particleSize:1.05,opacity:.9,loop:!0,blend:"alpha",gravity:.14},{color:"#ffffff",secondaryColor:"#dcf5c4",blend:"alpha",opacity:.96})},waterfall_mist:{name:"waterfall_mist",label:"瀑布水雾",category:"ambient",description:"飞瀑直泻而下的水帘流柱与底部腾起的清凉水雾",defaultDuration:4,estimatedParticles:110,realisticSource:"three.quarks 下坠水帘 + 底部扩散水雾双层粒子 + 软粒子",cartoonSource:"程序化卡通化：硬边水滴水帘 + 描边白色水雾云团",defaultPreset:Lt({color:"#d9f4ff",secondaryColor:"#8cd8ff",radius:.85,speed:1.35,lifetime:1.5,particleSize:1.15,opacity:.72,loop:!0,blend:"alpha",gravity:-4.2},{color:"#e6f8ff",secondaryColor:"#7ad0ff",blend:"alpha",opacity:.9})},campfire_embers:{name:"campfire_embers",label:"篝火火星",category:"ambient",description:"温暖篝火上方摇曳升空、明暗闪烁的橙红余烬火星",defaultDuration:4,estimatedParticles:70,realisticSource:"three.quarks 炽热火星余烬 + 微弱热烟 + Bloom",cartoonSource:"程序化卡通化：硬边橙金火星粒 + 卡通小火星",defaultPreset:Lt({color:"#ff8a33",secondaryColor:"#ffe07d",radius:.75,speed:.9,lifetime:2.2,particleSize:.85,opacity:.95,loop:!0,blend:"additive",gravity:.85},{color:"#ff943b",secondaryColor:"#ffea75",blend:"alpha",opacity:.98})},butterflies:{name:"butterflies",label:"蝴蝶",category:"ambient",description:"彩翼蝴蝶绕花丛盘旋飞舞并撒落细微磷粉",defaultDuration:4,estimatedParticles:50,realisticSource:"程序化扑翼蝴蝶网格集群 + three.quarks 微光磷粉",cartoonSource:"程序化卡通化：描边彩翼蝴蝶 + 硬边星点磷粉",defaultPreset:Lt({color:"#ffb3e6",secondaryColor:"#9ee8ff",radius:1.65,speed:.95,lifetime:2.8,particleSize:1.05,opacity:.95,loop:!0,blend:"alpha",gravity:.08},{color:"#ff9ce0",secondaryColor:"#7de0ff",blend:"alpha",opacity:.99})},meteor_shower:{name:"meteor_shower",label:"流星雨",category:"ambient",description:"划破夜空斜坠而下的璀璨流星与星尘拖尾",defaultDuration:4,estimatedParticles:95,realisticSource:"程序化斜坠流星光带 + three.quarks 璀璨星尾粒子 + Bloom",cartoonSource:"程序化卡通化：描边卡通流星头 + 硬边星尾与星星粒子",defaultPreset:Lt({color:"#a8e6ff",secondaryColor:"#ffe89e",radius:2.6,speed:1.5,lifetime:1.35,particleSize:1,opacity:.95,loop:!0,blend:"additive",gravity:-1.4},{color:"#80dcff",secondaryColor:"#ffeb78",blend:"alpha",opacity:.98})},fireworks:{name:"fireworks",label:"烟花",category:"ambient",description:"礼花弹高空球形绽放与多彩下坠流苏火星",defaultDuration:2.6,estimatedParticles:115,realisticSource:"three.quarks 升空尾焰 + 球形多色烟花礼花绽放 + Bloom",cartoonSource:"程序化卡通化：硬边多彩礼花星粒 + 描边闪光星芒",defaultPreset:Lt({color:"#ff7ab8",secondaryColor:"#ffd866",radius:.35,speed:1.35,lifetime:1.45,particleSize:1,opacity:.96,loop:!0,blend:"additive",gravity:-2.4},{color:"#ff66ad",secondaryColor:"#ffe352",blend:"alpha",opacity:.98})},ocean_foam:{name:"ocean_foam",label:"海浪泡沫",category:"ambient",description:"贴近海面拍岸涌动并退散的洁白浪花与泡沫",defaultDuration:4,estimatedParticles:85,realisticSource:"程序化涌动浪花带 + three.quarks 白色海沫与细水珠 + 软粒子",cartoonSource:"程序化卡通化：硬边色阶海浪条带 + 描边泡泡浪花",defaultPreset:Lt({color:"#eefaff",secondaryColor:"#7ad6f5",radius:1.8,speed:.9,lifetime:1.9,particleSize:1.15,opacity:.85,loop:!0,blend:"alpha",gravity:-.2},{color:"#ffffff",secondaryColor:"#66ccf0",blend:"alpha",opacity:.94})},coin_fountain:{name:"coin_fountain",label:"金币喷泉",category:"feedback",description:"向上喷涌并抛物线弹落的闪亮金币雨与金星",defaultDuration:2.2,estimatedParticles:85,realisticSource:"three.quarks 高光金币程序纹理 + 抛物线重力喷泉 + 金色星光 + Bloom",cartoonSource:"程序化卡通化：粗描边卡通金币贴图 + 硬边闪星粒子",defaultPreset:Lt({color:"#ffd84d",secondaryColor:"#fff6b8",radius:.35,speed:1.35,lifetime:1.5,particleSize:1.1,opacity:.96,loop:!0,blend:"alpha",gravity:-6.4},{color:"#ffe14a",secondaryColor:"#ffffff",blend:"alpha",opacity:.99})},treasure_chest_glow:{name:"treasure_chest_glow",label:"宝箱开启光芒",category:"feedback",description:"宝箱开启瞬间倾泻而出的扇形圣光束与盘旋金星",defaultDuration:2.8,estimatedParticles:80,realisticSource:"程序化扇形体积光锥 + three.quarks 升腾金星与光尘 + Bloom",cartoonSource:"程序化卡通化：色阶硬边扇形光束 + sprites/handdrawn/sparkle_burst.png",defaultPreset:Lt({color:"#ffde66",secondaryColor:"#fff8cc",radius:.85,speed:1,lifetime:1.6,particleSize:1.05,opacity:.94,loop:!0,blend:"additive",gravity:.9},{color:"#ffe55c",secondaryColor:"#ffffff",blend:"alpha",opacity:.98})},achievement_confetti:{name:"achievement_confetti",label:"成就彩带",category:"feedback",description:"庆祝成就解锁的多彩礼花纸片抛射与飘舞彩带",defaultDuration:2.6,estimatedParticles:105,realisticSource:"three.quarks 多色彩带纸片抛射 + 闪亮庆典星点",cartoonSource:"程序化卡通化：描边多彩礼花纸片 + 硬边庆典星星",defaultPreset:Lt({color:"#ff6ea8",secondaryColor:"#5ee0ff",radius:.45,speed:1.3,lifetime:2.1,particleSize:1.05,opacity:.96,loop:!0,blend:"alpha",gravity:-2.4},{color:"#ff5c9e",secondaryColor:"#4ad6ff",blend:"alpha",opacity:.99})},floating_hearts:{name:"floating_hearts",label:"心形飘升",category:"feedback",description:"粉暖爱心摇曳升起并伴随微光星点，适合好感与点赞反馈",defaultDuration:2.8,estimatedParticles:60,realisticSource:"three.quarks 柔光心形程序纹理 + 暖粉星尘 + Bloom",cartoonSource:"程序化卡通化：粗描边卡通爱心贴图 + 硬边闪星",defaultPreset:Lt({color:"#ff6b9d",secondaryColor:"#ffd1e3",radius:.85,speed:.85,lifetime:2.1,particleSize:1.1,opacity:.94,loop:!0,blend:"alpha",gravity:.65},{color:"#ff5c93",secondaryColor:"#ffe0ed",blend:"alpha",opacity:.98})}},Fc=Object.keys(Ri);function nf(n){return Fc.map(t=>Ri[t]).filter(t=>t.category===n)}function Oc(n,t){var i;const e=(i=n.looks)==null?void 0:i[t];return{color:(e==null?void 0:e.color)??n.color,secondaryColor:(e==null?void 0:e.secondaryColor)??n.secondaryColor,particleSize:(e==null?void 0:e.particleSize)??n.particleSize,opacity:(e==null?void 0:e.opacity)??n.opacity,blend:(e==null?void 0:e.blend)??n.blend}}function yh(n,t){var r,a,o;const e=(r=Ri[n])==null?void 0:r.defaultPreset;if(!e)throw new Error(`Unknown VFX effect: "${n}"`);const i=t??_h,s=Oc(e,i);return{...e,style:i,color:s.color,secondaryColor:s.secondaryColor,particleSize:s.particleSize,opacity:s.opacity,blend:s.blend,looks:{realistic:(a=e.looks)!=null&&a.realistic?{...e.looks.realistic}:void 0,cartoon:(o=e.looks)!=null&&o.cartoon?{...e.looks.cartoon}:void 0},extra:e.extra?{...e.extra}:void 0}}function Rn(n,t){var d,u,f,m;const e=(t==null?void 0:t.style)==="cartoon"||(t==null?void 0:t.style)==="realistic"?t.style:_h,i=yh(n,e);if(!t)return i;const s={realistic:{...((d=i.looks)==null?void 0:d.realistic)??{},...((u=t.looks)==null?void 0:u.realistic)??{}},cartoon:{...((f=i.looks)==null?void 0:f.cartoon)??{},...((m=t.looks)==null?void 0:m.cartoon)??{}}},r=s[e],a=t.color??r.color??i.color,o=t.secondaryColor??r.secondaryColor??i.secondaryColor,l=Zn(t.particleSize??r.particleSize??i.particleSize,.1,5),c=Zn(t.opacity??r.opacity??i.opacity,0,1),h=t.blend==="alpha"||t.blend==="additive"?t.blend:r.blend??i.blend;return s[e]={color:a,secondaryColor:o,particleSize:l,opacity:c,blend:h},{...i,...t,style:e,color:a,secondaryColor:o,scale:Zn(t.scale??i.scale,.05,10),intensity:Zn(t.intensity??i.intensity,.05,5),speed:Zn(t.speed??i.speed,.05,5),lifetime:Zn(t.lifetime??i.lifetime,.1,10),particleSize:l,opacity:c,radius:Zn(t.radius??i.radius,.02,20),blend:h,loop:typeof t.loop=="boolean"?t.loop:i.loop,gravity:typeof t.gravity=="number"&&Number.isFinite(t.gravity)?t.gravity:i.gravity,looks:s,extra:i.extra||t.extra?{...i.extra??{},...t.extra??{}}:void 0}}function Zn(n,t,e){return Number.isFinite(n)?Math.max(t,Math.min(e,n)):t}function sf(n,t){return JSON.stringify({schema:"cloudverse.vfx.preset/v1",effect:n,preset:t},null,2)}function rf(n,t){const e=JSON.parse(n);if(e&&typeof e=="object"&&"preset"in e&&typeof e.effect=="string"){const i=e.effect;if(!(i in Ri))throw new Error(`Unsupported effect in preset JSON: "${i}"`);return{effect:i,preset:Rn(i,e.preset)}}if(!t)throw new Error("Preset JSON missing 'effect' field and no fallbackEffect was provided.");return{effect:t,preset:Rn(t,e)}}const jd=new Map,Kx={softGlow:"toonCircle",sparkDot:"toonCircle",star4:"toonStar4",petal:"toonPetal",ring:"toonRing",magicRuneRing:"toonRing",smokeCloud:"toonCloud",iceCrystal:"toonCrystal",rainDrop:"toonDrop",lightningBolt:"toonBolt",leaf:"toonLeaf",dandelion:"toonDandelion",butterfly:"toonButterfly",heart:"toonHeart",coin:"toonCoin",confetti:"toonConfetti",bubble:"toonBubble",rock:"toonRock",slashArc:"toonSlashArc",runeGlyph:"toonRuneGlyph"};function Vn(n,t){return t==="cartoon"?Kx[n]??n:n}function Qd(){const n=new Uint8Array([255,255,255,255]),t=new oh(n,1,1,Ci);return t.needsUpdate=!0,t}function Kt(n,t){if(typeof document>"u")return Qd();const e=document.createElement("canvas");e.width=n,e.height=n;const i=e.getContext("2d");if(!i)return Qd();t(i,n);const s=new Wp(e);return s.colorSpace=ci,s.needsUpdate=!0,s}function on(n){const t=jd.get(n);if(t)return t;let e;switch(n){case"softGlow":e=Kt(128,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,0,r,r,r);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.28,"rgba(255,255,255,0.85)"),a.addColorStop(.65,"rgba(255,255,255,0.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,s,s)});break;case"sparkDot":e=Kt(64,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,0,r,r,r);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.45,"rgba(255,255,255,0.9)"),a.addColorStop(.75,"rgba(255,255,255,0.2)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,s,s)});break;case"star4":e=Kt(128,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,0,r,r,r*.65);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.45,"rgba(255,255,255,0.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,s,s),i.save(),i.translate(r,r),i.fillStyle="rgba(255,255,255,0.98)",i.beginPath(),i.moveTo(0,-r*.92),i.quadraticCurveTo(r*.1,-r*.1,r*.92,0),i.quadraticCurveTo(r*.1,r*.1,0,r*.92),i.quadraticCurveTo(-r*.1,r*.1,-r*.92,0),i.quadraticCurveTo(-r*.1,-r*.1,0,-r*.92),i.closePath(),i.fill(),i.restore()});break;case"petal":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.rotate(-.3);const a=i.createRadialGradient(0,-r*.1,4,0,0,r*.72);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.7,"rgba(255,235,244,0.95)"),a.addColorStop(1,"rgba(255,210,228,0.1)"),i.fillStyle=a,i.beginPath(),i.moveTo(0,r*.58),i.bezierCurveTo(-r*.56,r*.2,-r*.52,-r*.5,-r*.12,-r*.62),i.lineTo(0,-r*.42),i.lineTo(r*.12,-r*.62),i.bezierCurveTo(r*.52,-r*.5,r*.56,r*.2,0,r*.58),i.closePath(),i.fill(),i.restore()});break;case"ring":e=Kt(128,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,r*.52,r,r,r*.96);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.45,"rgba(255,255,255,0.95)"),a.addColorStop(.62,"rgba(255,255,255,0.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,s,s)});break;case"magicRuneRing":e=Kt(256,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,r*.68,r,r,r*.96);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.45,"rgba(255,255,255,0.95)"),a.addColorStop(.65,"rgba(255,255,255,0.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,s,s),i.strokeStyle="rgba(255,255,255,0.85)",i.lineWidth=3,i.beginPath(),i.arc(r,r,r*.64,0,Math.PI*2),i.stroke(),i.lineWidth=2,i.beginPath();for(let o=0;o<6;o++){const l=o*Math.PI/3,c=r+Math.cos(l)*r*.64,h=r+Math.sin(l)*r*.64;o===0?i.moveTo(c,h):i.lineTo(c,h)}i.closePath(),i.stroke()});break;case"smokeCloud":e=Kt(128,(i,s)=>{const r=[[.5,.5,.42],[.34,.52,.28],[.66,.52,.28],[.46,.36,.26],[.56,.62,.25]];for(const[a,o,l]of r){const c=i.createRadialGradient(a*s,o*s,0,a*s,o*s,l*s);c.addColorStop(0,"rgba(255,255,255,0.55)"),c.addColorStop(.6,"rgba(255,255,255,0.22)"),c.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=c,i.fillRect(0,0,s,s)}});break;case"iceCrystal":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.strokeStyle="rgba(255,255,255,0.96)",i.lineCap="round";for(let a=0;a<6;a++)i.save(),i.rotate(a*Math.PI/3),i.lineWidth=4.5,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-r*.84),i.stroke(),i.lineWidth=3,i.beginPath(),i.moveTo(0,-r*.45),i.lineTo(-r*.2,-r*.64),i.moveTo(0,-r*.45),i.lineTo(r*.2,-r*.64),i.stroke(),i.restore();i.restore()});break;case"rainDrop":e=Kt(64,(i,s)=>{const r=s/2,a=i.createLinearGradient(r,0,r,s);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.3,"rgba(255,255,255,0.85)"),a.addColorStop(.85,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.beginPath(),i.ellipse(r,r,s*.11,s*.46,0,0,Math.PI*2),i.fill()});break;case"lightningBolt":e=Kt(128,(i,s)=>{i.save(),i.shadowColor="rgba(200,240,255,1)",i.shadowBlur=14,i.strokeStyle="rgba(255,255,255,1)",i.lineWidth=6,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(s*.56,s*.06),i.lineTo(s*.36,s*.42),i.lineTo(s*.58,s*.48),i.lineTo(s*.4,s*.94),i.stroke(),i.restore()});break;case"toonCircle":e=Kt(128,(i,s)=>{const r=s/2;i.fillStyle="rgba(235,235,245,1)",i.strokeStyle="rgba(58,48,88,0.92)",i.lineWidth=8,i.beginPath(),i.arc(r,r,r*.72,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,1)",i.beginPath(),i.arc(r-r*.18,r-r*.2,r*.24,0,Math.PI*2),i.fill()});break;case"toonStar4":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(68,52,96,0.92)",i.lineWidth=7,i.lineJoin="round",i.beginPath(),i.moveTo(0,-r*.82),i.quadraticCurveTo(r*.18,-r*.18,r*.82,0),i.quadraticCurveTo(r*.18,r*.18,0,r*.82),i.quadraticCurveTo(-r*.18,r*.18,-r*.82,0),i.quadraticCurveTo(-r*.18,-r*.18,0,-r*.82),i.closePath(),i.fill(),i.stroke(),i.restore()});break;case"toonPetal":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.rotate(-.25),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(130,68,104,0.88)",i.lineWidth=7,i.lineJoin="round",i.beginPath(),i.moveTo(0,r*.56),i.bezierCurveTo(-r*.52,r*.2,-r*.48,-r*.46,-r*.12,-r*.58),i.lineTo(0,-r*.36),i.lineTo(r*.12,-r*.58),i.bezierCurveTo(r*.48,-r*.46,r*.52,r*.2,0,r*.56),i.closePath(),i.fill(),i.stroke(),i.restore()});break;case"toonRing":e=Kt(128,(i,s)=>{const r=s/2;i.strokeStyle="rgba(58,48,88,0.88)",i.lineWidth=22,i.beginPath(),i.arc(r,r,r*.72,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255,255,255,1)",i.lineWidth=12,i.beginPath(),i.arc(r,r,r*.72,0,Math.PI*2),i.stroke()});break;case"toonCloud":e=Kt(128,(i,s)=>{const r=[[.5,.55,.28],[.32,.56,.2],[.68,.56,.2],[.44,.38,.22],[.6,.42,.19]];i.fillStyle="rgba(74,84,118,0.85)";for(const[a,o,l]of r)i.beginPath(),i.arc(a*s,o*s,l*s+5,0,Math.PI*2),i.fill();i.fillStyle="rgba(225,234,248,1)";for(const[a,o,l]of r)i.beginPath(),i.arc(a*s,o*s,l*s,0,Math.PI*2),i.fill();i.fillStyle="rgba(255,255,255,1)";for(const[a,o,l]of r.slice(0,4))i.beginPath(),i.arc(a*s-3,o*s-5,l*s*.78,0,Math.PI*2),i.fill()});break;case"toonCrystal":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.fillStyle="rgba(235,248,255,1)",i.strokeStyle="rgba(56,88,136,0.92)",i.lineWidth=7,i.lineJoin="round",i.beginPath();for(let a=0;a<6;a++){const o=a*Math.PI/3-Math.PI/2,l=a%2===0?r*.8:r*.62;a===0?i.moveTo(Math.cos(o)*l,Math.sin(o)*l):i.lineTo(Math.cos(o)*l,Math.sin(o)*l)}i.closePath(),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,1)",i.beginPath(),i.moveTo(0,-r*.55),i.lineTo(r*.3,-r*.1),i.lineTo(-r*.25,-r*.05),i.closePath(),i.fill(),i.restore()});break;case"toonDrop":e=Kt(64,(i,s)=>{const r=s/2;i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(52,86,136,0.9)",i.lineWidth=5,i.beginPath(),i.ellipse(r,r,s*.18,s*.38,0,0,Math.PI*2),i.fill(),i.stroke()});break;case"toonBolt":e=Kt(128,(i,s)=>{i.save(),i.lineCap="round",i.lineJoin="round",i.strokeStyle="rgba(68,54,116,0.92)",i.lineWidth=18,i.beginPath(),i.moveTo(s*.58,s*.1),i.lineTo(s*.34,s*.45),i.lineTo(s*.58,s*.5),i.lineTo(s*.38,s*.9),i.stroke(),i.strokeStyle="rgba(255,255,255,1)",i.lineWidth=9,i.stroke(),i.restore()});break;case"leaf":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.rotate(-.35);const a=i.createLinearGradient(-r*.6,-r*.6,r*.6,r*.6);a.addColorStop(0,"rgba(255,255,255,0.98)"),a.addColorStop(.7,"rgba(235,235,235,0.92)"),a.addColorStop(1,"rgba(200,200,200,0.82)"),i.fillStyle=a,i.beginPath(),i.moveTo(0,-r*.72),i.quadraticCurveTo(r*.56,-r*.18,0,r*.72),i.quadraticCurveTo(-r*.56,-r*.18,0,-r*.72),i.closePath(),i.fill(),i.strokeStyle="rgba(180,180,180,0.65)",i.lineWidth=3,i.beginPath(),i.moveTo(0,-r*.58),i.lineTo(0,r*.65),i.stroke(),i.restore()});break;case"dandelion":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.strokeStyle="rgba(255,255,255,0.82)",i.lineWidth=2.5,i.beginPath(),i.moveTo(r,r*1.65),i.lineTo(r,r*.8),i.stroke(),i.fillStyle="rgba(255,255,255,0.95)",i.beginPath(),i.ellipse(r,r*1.66,4.5,8,0,0,Math.PI*2),i.fill();for(let o=0;o<12;o++){const l=-Math.PI*.9+o/11*Math.PI*.8;i.beginPath(),i.moveTo(r,r*.8),i.lineTo(r+Math.cos(l)*r*.68,r*.8+Math.sin(l)*r*.68),i.stroke()}const a=i.createRadialGradient(r,r*.58,2,r,r*.58,r*.65);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.beginPath(),i.arc(r,r*.58,r*.65,0,Math.PI*2),i.fill(),i.restore()});break;case"butterfly":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r);for(const a of[-1,1]){i.save(),i.scale(a,1);const o=i.createRadialGradient(r*.32,-r*.14,2,r*.32,-r*.14,r*.56);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.75,"rgba(240,240,255,0.88)"),o.addColorStop(1,"rgba(220,220,255,0.2)"),i.fillStyle=o,i.beginPath(),i.ellipse(r*.38,-r*.18,r*.42,r*.32,-.35,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(r*.28,r*.24,r*.28,r*.22,.35,0,Math.PI*2),i.fill(),i.restore()}i.fillStyle="rgba(255,255,255,0.95)",i.beginPath(),i.ellipse(0,0,4,r*.45,0,0,Math.PI*2),i.fill(),i.restore()});break;case"heart":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r*1.04);const a=i.createRadialGradient(-r*.18,-r*.24,4,0,0,r*.85);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.75,"rgba(255,235,242,0.92)"),a.addColorStop(1,"rgba(255,200,220,0.45)"),i.fillStyle=a,i.beginPath(),i.moveTo(0,r*.62),i.bezierCurveTo(-r*.9,r*.08,-r*.82,-r*.72,0,-r*.22),i.bezierCurveTo(r*.82,-r*.72,r*.9,r*.08,0,r*.62),i.closePath(),i.fill(),i.restore()});break;case"coin":e=Kt(128,(i,s)=>{const r=s/2,a=i.createRadialGradient(r*.76,r*.72,4,r,r,r*.82);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.55,"rgba(255,245,215,0.98)"),a.addColorStop(.88,"rgba(225,195,120,0.95)"),a.addColorStop(1,"rgba(225,195,120,0)"),i.fillStyle=a,i.beginPath(),i.arc(r,r,r*.8,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,255,255,0.85)",i.lineWidth=4,i.beginPath(),i.arc(r,r,r*.56,0,Math.PI*2),i.stroke()});break;case"confetti":e=Kt(64,(i,s)=>{i.fillStyle="rgba(255,255,255,0.96)",i.fillRect(s*.14,s*.26,s*.72,s*.48)});break;case"bubble":e=Kt(128,(i,s)=>{const r=s/2,a=i.createRadialGradient(r,r,r*.45,r,r,r*.82);a.addColorStop(0,"rgba(255,255,255,0.06)"),a.addColorStop(.75,"rgba(255,255,255,0.34)"),a.addColorStop(.94,"rgba(255,255,255,0.92)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.beginPath(),i.arc(r,r,r*.82,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255,255,255,0.95)",i.beginPath(),i.ellipse(r*.7,r*.66,r*.14,r*.08,-.6,0,Math.PI*2),i.fill()});break;case"rock":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r);const a=i.createLinearGradient(-r*.6,-r*.6,r*.6,r*.6);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.65,"rgba(190,190,200,0.98)"),a.addColorStop(1,"rgba(120,120,132,0.95)"),i.fillStyle=a,i.beginPath(),i.moveTo(-r*.62,-r*.25),i.lineTo(-r*.15,-r*.74),i.lineTo(r*.56,-r*.42),i.lineTo(r*.7,r*.28),i.lineTo(r*.08,r*.72),i.lineTo(-r*.64,r*.42),i.closePath(),i.fill(),i.restore()});break;case"slashArc":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.strokeStyle="rgba(255,255,255,0.95)",i.shadowColor="rgba(255,255,255,1)",i.shadowBlur=14,i.lineWidth=14,i.lineCap="round",i.beginPath(),i.arc(r,r*1.15,r*.78,Math.PI*1.16,Math.PI*1.84),i.stroke(),i.restore()});break;case"runeGlyph":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.strokeStyle="rgba(255,255,255,0.96)",i.shadowColor="rgba(255,255,255,0.95)",i.shadowBlur=10,i.lineWidth=6,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(r,s*.14),i.lineTo(r,s*.86),i.moveTo(r,s*.2),i.lineTo(s*.74,s*.42),i.lineTo(r,s*.56),i.moveTo(s*.28,s*.36),i.lineTo(s*.72,s*.72),i.stroke(),i.beginPath(),i.arc(r,r,r*.78,0,Math.PI*2),i.lineWidth=3,i.stroke(),i.restore()});break;case"toonLeaf":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.rotate(-.35),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(62,48,74,0.92)",i.lineWidth=8,i.lineJoin="round",i.beginPath(),i.moveTo(0,-r*.7),i.quadraticCurveTo(r*.54,-r*.14,0,r*.7),i.quadraticCurveTo(-r*.54,-r*.14,0,-r*.7),i.closePath(),i.fill(),i.stroke(),i.lineWidth=4,i.beginPath(),i.moveTo(0,-r*.5),i.lineTo(0,r*.55),i.stroke(),i.restore()});break;case"toonDandelion":e=Kt(128,(i,s)=>{const r=s/2;i.strokeStyle="rgba(64,68,94,0.9)",i.lineWidth=6,i.beginPath(),i.moveTo(r,r*1.62),i.lineTo(r,r*.75),i.stroke(),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(64,68,94,0.9)",i.lineWidth=6,i.beginPath(),i.arc(r,r*.56,r*.36,0,Math.PI*2),i.fill(),i.stroke()});break;case"toonButterfly":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(58,44,86,0.94)",i.lineWidth=7;for(const a of[-1,1])i.save(),i.scale(a,1),i.beginPath(),i.ellipse(r*.36,-r*.18,r*.38,r*.28,-.3,0,Math.PI*2),i.fill(),i.stroke(),i.beginPath(),i.ellipse(r*.26,r*.24,r*.24,r*.19,.3,0,Math.PI*2),i.fill(),i.stroke(),i.restore();i.fillStyle="rgba(58,44,86,0.95)",i.beginPath(),i.ellipse(0,0,5,r*.42,0,0,Math.PI*2),i.fill(),i.restore()});break;case"toonHeart":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r*1.04),i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(116,42,74,0.94)",i.lineWidth=8,i.lineJoin="round",i.beginPath(),i.moveTo(0,r*.6),i.bezierCurveTo(-r*.86,r*.08,-r*.78,-r*.68,0,-r*.2),i.bezierCurveTo(r*.78,-r*.68,r*.86,r*.08,0,r*.6),i.closePath(),i.fill(),i.stroke(),i.restore()});break;case"toonCoin":e=Kt(128,(i,s)=>{const r=s/2;i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(122,74,24,0.95)",i.lineWidth=9,i.beginPath(),i.arc(r,r,r*.74,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=5,i.beginPath(),i.arc(r,r,r*.46,0,Math.PI*2),i.stroke()});break;case"toonConfetti":e=Kt(64,(i,s)=>{i.fillStyle="rgba(255,255,255,1)",i.strokeStyle="rgba(52,44,80,0.9)",i.lineWidth=5,i.fillRect(s*.14,s*.24,s*.72,s*.52),i.strokeRect(s*.14,s*.24,s*.72,s*.52)});break;case"toonBubble":e=Kt(128,(i,s)=>{const r=s/2;i.fillStyle="rgba(235,248,255,0.45)",i.strokeStyle="rgba(62,102,156,0.94)",i.lineWidth=8,i.beginPath(),i.arc(r,r,r*.74,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,1)",i.beginPath(),i.arc(r*.72,r*.68,r*.14,0,Math.PI*2),i.fill()});break;case"toonRock":e=Kt(128,(i,s)=>{const r=s/2;i.save(),i.translate(r,r),i.fillStyle="rgba(235,235,240,1)",i.strokeStyle="rgba(54,48,66,0.96)",i.lineWidth=9,i.lineJoin="round",i.beginPath(),i.moveTo(-r*.58,-r*.24),i.lineTo(-r*.14,-r*.7),i.lineTo(r*.54,-r*.38),i.lineTo(r*.66,r*.26),i.lineTo(r*.08,r*.68),i.lineTo(-r*.6,r*.4),i.closePath(),i.fill(),i.stroke(),i.restore()});break;case"toonSlashArc":e=Kt(128,(i,s)=>{const r=s/2;i.lineCap="round",i.strokeStyle="rgba(52,44,86,0.94)",i.lineWidth=24,i.beginPath(),i.arc(r,r*1.15,r*.76,Math.PI*1.16,Math.PI*1.84),i.stroke(),i.strokeStyle="rgba(255,255,255,1)",i.lineWidth=12,i.beginPath(),i.arc(r,r*1.15,r*.76,Math.PI*1.16,Math.PI*1.84),i.stroke()});break;case"toonRuneGlyph":e=Kt(128,(i,s)=>{const r=s/2;i.lineCap="round",i.lineJoin="round",i.strokeStyle="rgba(56,42,96,0.94)",i.lineWidth=14,i.beginPath(),i.moveTo(r,s*.16),i.lineTo(r,s*.84),i.moveTo(r,s*.22),i.lineTo(s*.72,s*.44),i.lineTo(r,s*.56),i.stroke(),i.strokeStyle="rgba(255,255,255,1)",i.lineWidth=6,i.stroke()});break}return jd.set(n,e),e}const jx=["sprites/handdrawn","sprites"];function Bc(n,...t){const e=n.replace(/\/+$/,""),i=t.map(s=>s.replace(/^\/+|\/+$/g,"")).filter(Boolean);return!e||e==="."?"./"+i.join("/"):[e,...i].join("/")}function af(n){if(!n)return"alpha";const t=n.toLowerCase();return t==="additive"||t==="add"?"additive":"alpha"}function Qx(n,t,e,i="./",s=e,r){const a=Math.max(1,Math.floor(t.cols??t.columns??1)),o=Math.max(1,Math.floor(t.rows??1)),l=Math.max(1,Math.min(a*o,Math.floor(t.frames??t.frameCount??a*o))),c=Math.max(1,Number(t.fps??24)),h=t.image??t.file??`${n}.png`,u=/^(https?:|data:|blob:|\/|\.\/)/.test(h)||h.includes("/")?h:Bc(i,e,h);return{id:n,resolvedDir:e,metaDir:s,image:u,cols:a,rows:o,frames:l,fps:c,blend:(r==null?void 0:r.overrideBlend)??af(t.blend),loop:typeof(r==null?void 0:r.overrideLoop)=="boolean"?r.overrideLoop:t.loop??!0,randomStartFrame:t.randomStartFrame??!1,scale:t.scale,opacity:t.opacity,color:t.color,source:t.source,sourceId:t.sourceId,license:t.license}}const tS={async fetchJson(n){if(typeof fetch>"u")return null;try{const t=await fetch(n);if(!t.ok)return null;const e=t.headers.get("content-type")??"";return e&&!e.includes("json")&&!e.includes("text/plain")?null:await t.json()}catch{return null}},async existsAsset(n){if(typeof fetch>"u")return!1;try{return(await fetch(n,{method:"HEAD"})).ok}catch{return!1}}};class eS{constructor(t={}){ft(this,"searchDirs");ft(this,"baseUrl");ft(this,"probe");ft(this,"knownFiles");ft(this,"cache",new Map);this.searchDirs=[...t.searchDirs??jx],this.baseUrl=t.baseUrl??"./",this.probe=t.probe??tS,this.knownFiles=t.knownFiles?new Set(t.knownFiles):null}getSearchDirs(){return[...this.searchDirs]}setSearchDirs(t){this.searchDirs=[...t],this.cache.clear()}setBaseUrl(t){this.baseUrl=t,this.cache.clear()}setKnownFiles(t){this.knownFiles=t?new Set(t):null,this.cache.clear()}clearCache(){this.cache.clear()}async tryFetchJsonInDir(t,e){const i=t.replace(/^\/+|\/+$/g,""),s=`${i}/${e}.json`;return this.knownFiles&&!this.knownFiles.has(s)?null:this.probe.fetchJson(Bc(this.baseUrl,i,`${e}.json`))}async tryExistsPngInDir(t,e){const i=t.replace(/^\/+|\/+$/g,""),s=`${i}/${e}.png`;return this.knownFiles?this.knownFiles.has(s):this.probe.existsAsset?this.probe.existsAsset(Bc(this.baseUrl,i,`${e}.png`)):!1}async resolve(t,e={}){const i=e.searchDirs??this.searchDirs,s=`${t}|${i.join(",")}|b:${e.overrideBlend??""}|l:${e.overrideLoop??""}`;if(this.cache.has(s))return this.cache.get(s)??null;let r=null;for(const a of i){const o=await this.tryFetchJsonInDir(a,t);if(o){const l=r??a,c=r?{...o,file:`${t}.png`,image:void 0}:o,h=Qx(t,c,l,this.baseUrl,a,{overrideBlend:e.overrideBlend,overrideLoop:e.overrideLoop});return this.cache.set(s,h),h}!r&&await this.tryExistsPngInDir(a,t)&&(r=a)}return this.cache.set(s,null),null}async resolveMany(t,e={}){const i=await Promise.all(t.map(async s=>[s,await this.resolve(s,e)]));return Object.fromEntries(i)}}let Tl=null;function Ro(){return Tl||(Tl=new eS),Tl}function of(n){Ro().setSearchDirs(n)}function iS(n){Ro().setBaseUrl(n)}function tu(n,t){const e=Math.max(1,Math.floor(t.frames)),i=Math.max(.01,t.fps),s=(Math.floor(t.startFrame??0)%e+e)%e,r=Math.floor(Math.max(0,n)*i);return t.loop?{frame:(s+r)%e,finished:!1}:{frame:Math.min(e-1,s+r),finished:s+r>=e}}function nS(n,t,e){const i=Math.max(1,Math.floor(t)),s=Math.max(1,Math.floor(e)),r=Math.max(0,Math.min(i*s-1,Math.floor(n))),a=r%i,o=Math.floor(r/i),l=1/i,c=1/s,h=a*l,d=1-(o+1)*c;return{col:a,row:o,repeatX:l,repeatY:c,offsetX:h,offsetY:d}}const eu=typeof Image<"u"?new Qp:null,iu=new Map;function sS(n){const t=iu.get(n);if(t)return t;if(!eu){const i=new oh(new Uint8Array([0,0,0,0]),1,1,Ci);return i.needsUpdate=!0,i}const e=eu.load(n);return e.colorSpace=ci,e.wrapS=Fi,e.wrapT=Fi,e.minFilter=Ze,e.magFilter=Ze,e.generateMipmaps=!1,iu.set(n,e),e}class rS{constructor(t){ft(this,"object");ft(this,"descriptor");ft(this,"texture");ft(this,"material");ft(this,"elapsed",0);ft(this,"startFrame",0);ft(this,"playing",!0);ft(this,"finished",!1);ft(this,"baseSize");ft(this,"disposed",!1);const e=t.descriptor;this.descriptor={image:e.image,cols:Math.max(1,e.cols),rows:Math.max(1,e.rows),frames:Math.max(1,Math.min(e.cols*e.rows,e.frames)),fps:Math.max(1,e.fps),blend:af(e.blend),loop:e.loop??!0,randomStartFrame:e.randomStartFrame??!1};const i=t.texture??sS(this.descriptor.image);this.texture=i.clone(),this.texture.needsUpdate=!0,this.baseSize=t.size??e.scale??1.5;const s=this.descriptor.blend==="additive"?ae:he,r=new st(t.color??e.color??"#ffffff"),a=t.opacity??e.opacity??1;if(t.orientation==="horizontal"){this.material=new pe({map:this.texture,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:s,side:ce});const o=new _i(this.baseSize,this.baseSize);o.rotateX(-Math.PI/2);const l=new Nt(o,this.material);l.renderOrder=t.renderOrder??3,this.object=l}else{this.material=new wo({map:this.texture,color:r,opacity:a,transparent:!0,depthWrite:!1,blending:s});const o=new ho(this.material);o.scale.set(this.baseSize,this.baseSize,1),o.renderOrder=t.renderOrder??3,this.object=o}this.startFrame=this.descriptor.randomStartFrame?Math.floor(Math.random()*this.descriptor.frames):0,this.applyFrame(this.startFrame)}applyFrame(t){const e=nS(t,this.descriptor.cols,this.descriptor.rows);this.texture.repeat.set(e.repeatX,e.repeatY),this.texture.offset.set(e.offsetX,e.offsetY)}play(){this.disposed||(this.elapsed=0,this.finished=!1,this.playing=!0,this.startFrame=this.descriptor.randomStartFrame?Math.floor(Math.random()*this.descriptor.frames):0,this.object.visible=!0,this.applyFrame(this.startFrame))}seek(t,e=1){if(this.disposed)return;this.elapsed=Math.max(0,t)*Math.max(.05,e);const i=tu(this.elapsed,{frames:this.descriptor.frames,fps:this.descriptor.fps,loop:this.descriptor.loop,startFrame:this.startFrame});this.applyFrame(i.frame),i.finished&&!this.descriptor.loop?(this.finished=!0,this.playing=!1,this.object.visible=!1):(this.finished=!1,this.object.visible=!0)}stop(t=!1){this.playing=!1,t&&(this.object.visible=!1)}setStyle(t){if(t.color&&this.material.color.set(t.color),typeof t.opacity=="number"&&(this.material.opacity=t.opacity),t.blend&&(this.material.blending=t.blend==="additive"?ae:he,this.material.needsUpdate=!0),typeof t.scale=="number"){const e=this.baseSize*t.scale;this.object instanceof ho?this.object.scale.set(e,e,1):this.object.scale.set(t.scale,t.scale,t.scale)}}update(t,e=1){if(!this.playing||this.disposed)return;this.elapsed+=t*Math.max(.05,e);const i=tu(this.elapsed,{frames:this.descriptor.frames,fps:this.descriptor.fps,loop:this.descriptor.loop,startFrame:this.startFrame});this.applyFrame(i.frame),i.finished&&!this.descriptor.loop&&(this.finished=!0,this.playing=!1,this.object.visible=!1)}get isFinished(){return this.finished}dispose(){this.disposed||(this.disposed=!0,this.texture.dispose(),this.material.dispose(),this.object instanceof Nt&&this.object.geometry.dispose(),this.object.parent&&this.object.parent.remove(this.object))}}async function aS(n,t={}){const i=await(t.resolver??Ro()).resolve(n,{searchDirs:t.searchDirs,overrideBlend:t.overrideBlend,overrideLoop:t.overrideLoop});return i?new rS({...t,descriptor:i}):null}function oS(n,t,e,i){const s=Math.max(1,n.frames),r=Math.max(0,Math.min(s-1,Math.floor(t)));if(n.rects&&n.rects[r]){const u=n.rects[r];return{sx:u.x,sy:u.y,sw:u.w,sh:u.h}}const a=Math.max(1,n.cols),o=Math.max(1,n.rows),l=n.frameWidth??Math.floor(e/a),c=n.frameHeight??Math.floor(i/o),h=r%a,d=Math.floor(r/a);return{sx:h*l,sy:d*c,sw:l,sh:c}}function lS(n,t,e,i,s){const r=oS(e,i,t.width,t.height),a=s.scale??1,o=(s.width??r.sw)*a,l=(s.height??r.sh)*a,c=s.anchorX??.5,h=s.anchorY??.5;n.save(),n.translate(s.x,s.y),s.rotation&&n.rotate(s.rotation),typeof s.alpha=="number"&&(n.globalAlpha*=Math.max(0,Math.min(1,s.alpha))),e.blend==="additive"&&(n.globalCompositeOperation="lighter"),n.drawImage(t,r.sx,r.sy,r.sw,r.sh,-o*c,-l*h,o,l),n.restore()}class cS{constructor(t){ft(this,"meta");ft(this,"elapsed",0);ft(this,"currentFrame",0);ft(this,"playing",!0);ft(this,"finished",!1);this.meta={cols:Math.max(1,t.cols),rows:Math.max(1,t.rows),frames:Math.max(1,t.frames),fps:Math.max(1,t.fps),loop:t.loop??!0,blend:t.blend==="additive"?"additive":"alpha",frameWidth:t.frameWidth,frameHeight:t.frameHeight,rects:t.rects}}play(){this.elapsed=0,this.currentFrame=0,this.playing=!0,this.finished=!1}stop(){this.playing=!1}get frame(){return this.currentFrame}get isFinished(){return this.finished}update(t){if(!this.playing)return this.currentFrame;this.elapsed+=Math.max(0,t);const e=Math.floor(this.elapsed*this.meta.fps);return this.meta.loop?this.currentFrame=e%this.meta.frames:e>=this.meta.frames?(this.currentFrame=this.meta.frames-1,this.finished=!0,this.playing=!1):this.currentFrame=e,this.currentFrame}draw(t,e,i){this.finished&&!this.meta.loop||lS(t,e,this.meta,this.currentFrame,i)}}function hS(n,t,e,i=8){const s=Math.max(1,Math.floor(n)),r=Math.max(8,Math.floor(t)),a=Math.max(8,Math.floor(e)),o=Math.min(Math.max(1,Math.floor(i)),Math.ceil(Math.sqrt(s))),l=Math.ceil(s/o),c=[];for(let h=0;h<s;h++){const d=h%o,u=Math.floor(h/o);c.push({index:h,x:d*r,y:u*a,w:r,h:a})}return{cols:o,rows:l,width:o*r,height:l*a,rects:c}}function dS(n){const t=n.frames??16,e=n.frameWidth??128,i=n.frameHeight??128,s=n.fps??16,r=1/s,a=hS(t,e,i),o=document.createElement("canvas");o.width=a.width,o.height=a.height;const l=o.getContext("2d");if(!l)throw new Error("Failed to acquire 2D context for sprite sheet baking.");const c=new _t;n.renderer.getSize(c);const h=n.renderer.getPixelRatio(),d=new st;n.renderer.getClearColor(d);const u=n.renderer.getClearAlpha(),f=n.scene.background;try{n.scene.background=null,n.renderer.setPixelRatio(1),n.renderer.setSize(e,i,!1),n.renderer.setClearColor(0,0),n.effect.play();const _=n.warmupSeconds??(n.loop?.6:.04),g=Math.max(1,Math.round(_/r));for(let p=0;p<g;p++)n.manager.update(r);for(let p=0;p<t;p++){n.manager.update(r),n.renderer.clear(),n.renderer.render(n.scene,n.camera);const v=a.rects[p];l.drawImage(n.renderer.domElement,0,0,e,i,v.x,v.y,v.w,v.h)}}finally{n.scene.background=f,n.renderer.setPixelRatio(h),n.renderer.setSize(c.x,c.y,!1),n.renderer.setClearColor(d,u)}const m={version:"1.0",effectName:n.effectName,image:`${n.effectName}_baked.png`,width:a.width,height:a.height,frameWidth:e,frameHeight:i,cols:a.cols,rows:a.rows,frames:t,fps:s,loop:n.loop??n.effect.getPreset().loop,blend:n.blend??n.effect.getPreset().blend,rects:a.rects};return{pngDataUrl:o.toDataURL("image/png"),metadata:m,canvas:o}}let uS=1;class fS{constructor(t,e,i){ft(this,"id");ft(this,"name");ft(this,"category");ft(this,"root");ft(this,"manager");ft(this,"builder");ft(this,"preset");ft(this,"priority");ft(this,"systems",[]);ft(this,"extraMeshes",[]);ft(this,"spriteBillboards",[]);ft(this,"unregisterUpdater",null);ft(this,"customOnPlay",null);ft(this,"customOnDispose",null);ft(this,"customOnHit",null);ft(this,"customOnTriggerPhase",null);ft(this,"customGetPhase",null);ft(this,"playing",!1);ft(this,"disposed",!1);ft(this,"elapsedTime",0);ft(this,"buildVersion",0);const s=Ri[t];this.id=`vfx_${t}_${uS++}`,this.name=t,this.category=s.category,this.builder=e,this.manager=(i==null?void 0:i.manager)??Jx(),this.priority=(i==null?void 0:i.priority)??(s.category==="feedback"?"high":"normal"),this.preset=Rn(t,i),this.root=new Pe,this.root.name=this.id,this.root.scale.setScalar(this.preset.scale),i!=null&&i.position&&(Array.isArray(i.position)?this.root.position.set(i.position[0],i.position[1],i.position[2]):this.root.position.copy(i.position)),i!=null&&i.rotation&&this.root.rotation.set(i.rotation[0],i.rotation[1],i.rotation[2]),this.manager instanceof xo&&this.manager.trackActiveEffect(1),this.rebuild(!1),(i==null?void 0:i.autoPlay)!==!1?this.play():this.stop({graceful:!1})}get style(){return this.preset.style}get elapsed(){return this.elapsedTime}get isPlaying(){return this.playing}get isDisposed(){return this.disposed}getPreset(){return{...this.preset,looks:this.preset.looks?{realistic:this.preset.looks.realistic?{...this.preset.looks.realistic}:void 0,cartoon:this.preset.looks.cartoon?{...this.preset.looks.cartoon}:void 0}:void 0,extra:this.preset.extra?{...this.preset.extra}:void 0}}clearBuiltParts(){this.unregisterUpdater&&(this.unregisterUpdater(),this.unregisterUpdater=null),this.customOnDispose&&(this.customOnDispose(),this.customOnDispose=null);for(const t of this.systems)this.manager.unregisterSystem(t),t.emitter.parent===this.root&&this.root.remove(t.emitter),t.dispose();this.systems=[];for(const t of this.spriteBillboards)t.dispose();this.spriteBillboards=[];for(const t of this.extraMeshes)t.parent===this.root&&this.root.remove(t),t.traverse(e=>{(e instanceof Nt||e instanceof Hp||e instanceof Cc)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(i=>i.dispose()):e.material.dispose())});this.extraMeshes=[]}rebuild(t){const e=this.elapsedTime;this.clearBuiltParts(),this.buildVersion+=1;const i=this.buildVersion;this.root.scale.setScalar(this.preset.scale);const s=this.preset.style,r=this.builder({preset:this.preset,style:s,isCartoon:s==="cartoon",useSoftParticles:s==="realistic"&&this.manager.hasDepthTexture,manager:this.manager,priority:this.priority,budget:a=>this.manager.requestParticleBudget(a*this.preset.intensity,this.priority),isLowQuality:this.manager.quality==="low"});this.systems=r.systems;for(const a of this.systems)if(this.root.add(a.emitter),this.manager.registerSystem(a),t&&e>0){const o=Math.max(.1,a.duration||1);a.time=a.looping?e%o:Math.min(e,o)}if(r.meshes){this.extraMeshes=r.meshes;for(const a of this.extraMeshes)this.root.add(a)}if(this.customOnPlay=r.onPlay??null,this.customOnDispose=r.onDispose??null,this.customOnHit=r.onHit??null,this.customOnTriggerPhase=r.onTriggerPhase??null,this.customGetPhase=r.getPhase??null,r.sprites&&r.sprites.length>0)for(const a of r.sprites)aS(a.spriteId,{orientation:a.orientation??"billboard",size:(a.size??1.8)*this.preset.particleSize,color:a.tintByPrimary?this.preset.color:"#ffffff",opacity:Math.min(1,this.preset.opacity*(a.opacityScale??.94)),searchDirs:a.searchDirs,overrideBlend:a.overrideBlend,overrideLoop:a.overrideLoop}).then(o=>{if(!o||this.disposed||this.buildVersion!==i){o==null||o.dispose();return}a.offsetY&&(o.object.position.y=a.offsetY),this.root.add(o.object),this.spriteBillboards.push(o),this.playing?(o.play(),this.elapsedTime>0&&o.seek(this.elapsedTime,this.preset.speed)):o.stop(!0)});this.unregisterUpdater=this.manager.registerCustomUpdater(a=>{if(!this.disposed){this.playing&&(this.elapsedTime+=a);for(const o of this.spriteBillboards)o.update(a,this.preset.speed);r.onUpdate&&r.onUpdate(a,this.elapsedTime,this.preset,this.root)}})}setStyle(t){if(this.disposed||this.preset.style===t)return;const e=this.playing,i=this.elapsedTime,s=Oc(this.preset,t);if(this.preset=Rn(this.name,{...this.preset,style:t,color:s.color,secondaryColor:s.secondaryColor,particleSize:s.particleSize,opacity:s.opacity,blend:s.blend}),this.rebuild(!0),this.elapsedTime=i,e){this.playing=!0,this.root.visible=!0;for(const r of this.systems){r.play();const a=Math.max(.1,r.duration||1);r.time=r.looping?i%a:Math.min(i,a)}}else this.stop({graceful:!1})}updateParams(t){if(this.disposed)return;if(t.style&&t.style!==this.preset.style&&Object.keys(t).length===1){this.setStyle(t.style);return}const e=!!(t.style&&t.style!==this.preset.style),i=this.playing,s=this.elapsedTime,r=t.style??this.preset.style;if(e){const a=Oc(this.preset,r);this.preset=Rn(this.name,{...this.preset,...a,...t,style:r})}else this.preset=Rn(this.name,{...this.preset,...t});if(this.rebuild(e),e){if(this.elapsedTime=s,i){this.playing=!0,this.root.visible=!0;for(const a of this.systems){a.play();const o=Math.max(.1,a.duration||1);a.time=a.looping?s%o:Math.min(s,o)}}else this.stop({graceful:!1});return}i?this.play():this.stop({graceful:!1})}play(){var t;if(!this.disposed){this.playing=!0,this.elapsedTime=0,this.root.visible=!0;for(const e of this.systems)e.restart();for(const e of this.spriteBillboards)e.play();(t=this.customOnPlay)==null||t.call(this)}}stop(t={}){if(this.disposed)return;const e=t.graceful??!0;this.playing=!1;for(const i of this.systems)e?i.endEmit():i.stop();for(const i of this.spriteBillboards)i.stop(!e)}setPosition(t,e,i){this.root.position.set(t,e,i)}setScale(t){this.preset.scale=Math.max(.05,t),this.root.scale.setScalar(this.preset.scale)}getParticleCount(){let t=0;for(const e of this.systems)t+=e.particleNum||0;return t}hit(t){var e;this.disposed||(e=this.customOnHit)==null||e.call(this,t)}setElementType(t){if(this.disposed)return;const e=this.elapsedTime,i=this.playing;if(this.preset=Rn(this.name,{...this.preset,extra:{...this.preset.extra??{},elementType:t}}),this.rebuild(!0),this.elapsedTime=e,i){this.playing=!0,this.root.visible=!0;for(const s of this.systems){s.play();const r=Math.max(.1,s.duration||1);s.time=s.looping?e%r:Math.min(e,r)}}}getElementType(){var e;const t=(e=this.preset.extra)==null?void 0:e.elementType;if(t==="fire"||t==="ice"||t==="lightning"||t==="poison")return t}triggerPhase(t){this.disposed||(this.preset=Rn(this.name,{...this.preset,extra:{...this.preset.extra??{},phase:t}}),this.customOnTriggerPhase?this.customOnTriggerPhase(t):(this.rebuild(!0),this.playing&&this.play()))}getPhase(){var t;return this.customGetPhase?this.customGetPhase():String(((t=this.preset.extra)==null?void 0:t.phase)??"auto")}dispose(){this.disposed||(this.disposed=!0,this.playing=!1,this.clearBuiltParts(),this.root.parent&&this.root.parent.remove(this.root),this.manager instanceof xo&&this.manager.trackActiveEffect(-1))}}function nu(n,t=1){const e=new st(n);return new gi(e.r,e.g,e.b,t)}function pS(n,t,e=1,i="realistic"){const s=Vn(n,i);return new pe({map:on(s),blending:t==="additive"?ae:he,transparent:!0,depthWrite:!1,side:ce,opacity:e})}function _e(n=1){return new Bn([[new Oi(0,n*.85,n,n),0],[new Oi(n,n*.8,n*.2,0),.35]])}function Qe(n=.25,t=1.25){return new Bn([[new Oi(n,t*.75,t,t*1.1),0]])}function Ue(n=1,t=.05){return new Bn([[new Oi(n,n*.8,n*.35,t),0]])}function at(n){const t=[],e=n.style??"realistic",i=new st(n.colorA),s=new st(n.colorB),r=new zn([[new vt(i.r,i.g,i.b),0],[new vt(s.r,s.g,s.b),1]],e==="cartoon"?[[0,0],[n.opacity,.1],[n.opacity,.8],[0,1]]:[[0,0],[n.opacity,.18],[n.opacity*.85,.72],[0,1]]);t.push(new Ks(r)),n.sizeCurve?t.push(new ls(n.sizeCurve)):t.push(new ls(_e(1))),n.gravity&&Math.abs(n.gravity)>.001&&t.push(new tr(new vt(0,n.gravity,0),new Ot(1))),n.orbitSpeed&&Math.abs(n.orbitSpeed)>.001&&t.push(new Qs(new Ot(n.orbitSpeed))),n.rotationSpeed&&t.push(new js(new Ei(n.rotationSpeed[0],n.rotationSpeed[1]))),n.turbulence&&t.push(new er(new vt(n.turbulence.scale[0],n.turbulence.scale[1],n.turbulence.scale[2]),3,new vt(n.turbulence.power[0],n.turbulence.power[1],n.turbulence.power[2]),new vt(.4,.3,.4)));const a=pS(n.texture,n.blend,1,e);return new vo({duration:n.duration,looping:n.looping,autoDestroy:!1,startLife:new Ei(n.startLife[0],n.startLife[1]),startSpeed:new Ei(n.startSpeed[0],n.startSpeed[1]),startSize:new Ei(n.startSize[0],n.startSize[1]),startRotation:n.startRotation?new Ei(n.startRotation[0],n.startRotation[1]):new Ei(0,Math.PI*2),startColor:new as(nu(n.colorA,n.opacity),nu(n.colorB,n.opacity)),emissionOverTime:new Ot(n.emissionRate),emissionBursts:n.bursts??[],shape:n.shape,material:a,renderMode:n.renderMode??St.BillBoard,speedFactor:n.speedFactor??0,softParticles:!!(n.softParticles&&e==="realistic"),softNearFade:.15,softFarFade:.85,behaviors:t,worldSpace:n.worldSpace??!1,renderOrder:n.renderOrder??2})}function Pi(n,t=0){return{time:t,count:new Ot(Math.max(1,Math.round(n))),cycle:1,interval:.01,probability:1}}const mS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s,isLowQuality:r})=>{const a=Math.max(2,s(e?18:26)),o=[];let l=null,c=null;if(!e){const u=new _i(n.radius*2.2,n.radius*2.2);u.rotateX(-Math.PI/2),c=new pe({map:on("magicRuneRing"),color:new st(n.color),transparent:!0,opacity:n.opacity*.5,blending:ae,depthWrite:!1,side:ce}),l=new Nt(u,c),l.position.y=.04,o.push(l)}const h=at({duration:4,looping:n.loop,shape:new vn({radius:n.radius*.88,donutRadius:.12}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[1*n.lifetime,1.8*n.lifetime],startSpeed:[.35*n.speed,.85*n.speed],startSize:[.14*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:a,gravity:n.gravity,orbitSpeed:.9*n.speed,sizeCurve:_e(1)});h.emitter.rotation.x=-Math.PI/2,h.emitter.position.y=.08;const d=[h];if(!r&&!e){const u=at({duration:4,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.4}),texture:"softGlow",blend:"additive",style:t,softParticles:i,startLife:[1.2*n.lifetime,2*n.lifetime],startSpeed:[.2*n.speed,.5*n.speed],startSize:[.18*n.particleSize,.34*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.55,emissionRate:Math.max(2,s(14)),gravity:.35});u.emitter.rotation.x=-Math.PI/2,d.push(u)}return{systems:d,meshes:o,sprites:[{spriteId:"magic_aura",orientation:e?"billboard":"horizontal",size:e?n.radius*2.5:n.radius*2.4,offsetY:e?.55:.06,opacityScale:.98,searchDirs:e?void 0:["sprites"],overrideBlend:e?"alpha":"additive",overrideLoop:!0}],onUpdate:(u,f)=>{l&&c&&(l.rotation.y+=u*.45*n.speed,c.opacity=n.opacity*(.4+.16*Math.sin(f*2.2)))}}},gS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s,isLowQuality:r})=>{const a=new oa(n.radius*.72,n.radius*1.02,e?24:48),o=new pe({map:on(Vn("ring",t)),color:new st(n.color),transparent:!0,opacity:n.opacity*(e?.96:.85),blending:e?he:ae,depthWrite:!1,side:ce}),l=new Nt(a,o);l.position.y=n.radius*1.1;const c=new Eo(n.radius*.76,e?20:36),h=new pe({map:on(e?"toonCircle":"softGlow"),color:new st(n.secondaryColor),transparent:!0,opacity:n.opacity*(e?.68:.48),blending:e?he:ae,depthWrite:!1,side:ce}),d=new Nt(c,h);d.position.y=n.radius*1.1;const u=at({duration:4,looping:n.loop,shape:new vn({radius:n.radius*.95,donutRadius:.16}),texture:"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.9*n.lifetime,1.5*n.lifetime],startSpeed:[.25*n.speed,.7*n.speed],startSize:[.16*n.particleSize,.34*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(4,s(e?28:40)),orbitSpeed:2.2*n.speed,sizeCurve:Ue(1.1,.08)});u.emitter.position.y=n.radius*1.1;const f=[u];if(!r){const m=at({duration:4,looping:n.loop,shape:new qt({radius:n.radius*.85,thickness:.2}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.7*n.lifetime,1.2*n.lifetime],startSpeed:[.4*n.speed,1*n.speed],startSize:[.12*n.particleSize,.24*n.particleSize],colorA:"#ffffff",colorB:n.secondaryColor,opacity:n.opacity*.92,emissionRate:Math.max(2,s(18)),orbitSpeed:-1.8*n.speed});m.emitter.position.y=n.radius*1.1,f.push(m)}return{systems:f,meshes:[l,d],onUpdate:(m,_)=>{l.rotation.z-=m*1.4*n.speed;const g=1+.06*Math.sin(_*3.5);d.scale.setScalar(g)}}},_S=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.75}),texture:"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[1.3*n.lifetime,2.2*n.lifetime],startSpeed:[.35*n.speed,.75*n.speed],startSize:[.18*n.particleSize,.36*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(3,s(e?24:26)),gravity:n.gravity,orbitSpeed:1.1*n.speed});r.emitter.rotation.x=-Math.PI/2;const a=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*.85,thickness:.6}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[1*n.lifetime,1.7*n.lifetime],startSpeed:[.45*n.speed,.9*n.speed],startSize:[.14*n.particleSize,.28*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:Math.max(2,s(16)),gravity:n.gravity*1.1,orbitSpeed:-.8*n.speed});return a.emitter.rotation.x=-Math.PI/2,{systems:[r,a],sprites:e?[]:[{spriteId:"heal_sparkles",orientation:"billboard",size:n.radius*2.2,offsetY:.9,opacityScale:.9,searchDirs:["sprites"],overrideBlend:"additive"}]}},yS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=Math.max(6,s(e?24:42)),a=at({duration:1.6,looping:n.loop,shape:new xe({radius:n.radius,thickness:.4}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.55*n.lifetime,1.15*n.lifetime],startSpeed:[1.4*n.speed,3.2*n.speed],startSize:[.18*n.particleSize,.42*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[Pi(r,0)],gravity:n.gravity,rotationSpeed:[-2.5,2.5],sizeCurve:Ue(1.2,.02)});a.emitter.position.y=1;const o=[a];if(!e){const l=at({duration:1.6,looping:n.loop,shape:new xe({radius:.05,thickness:1}),texture:"softGlow",blend:"additive",style:t,softParticles:i,startLife:[.25*n.lifetime,.45*n.lifetime],startSpeed:[.05,.15],startSize:[1.4*n.particleSize,2*n.particleSize],colorA:"#ffffff",colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[Pi(3,0)],sizeCurve:Qe(.3,1.4)});l.emitter.position.y=1,o.push(l)}return{systems:o,sprites:[{spriteId:"sparkle_burst",orientation:"billboard",size:e?3:2.8,offsetY:1,opacityScale:.98,searchDirs:e?void 0:["sprites"],overrideBlend:e?"alpha":"additive",overrideLoop:!1}]}},vS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:4.5,looping:n.loop,shape:new Ge({radius:n.radius,angle:.25}),texture:"softGlow",blend:n.blend,style:t,softParticles:e,startLife:[2.2*n.lifetime,3.4*n.lifetime],startSpeed:[.45*n.speed,.9*n.speed],startSize:[.28*n.particleSize,.48*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(2,i(10)),gravity:n.gravity,turbulence:{scale:[.8,.8,.8],power:[.25,.1,.25]}});s.emitter.rotation.x=-Math.PI/2;const r=at({duration:4.5,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.8}),texture:"star4",blend:n.blend,style:t,softParticles:e,startLife:[1.2*n.lifetime,2*n.lifetime],startSpeed:[.25*n.speed,.6*n.speed],startSize:[.1*n.particleSize,.2*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.88,emissionRate:Math.max(3,i(18)),gravity:n.gravity*.7,renderMode:St.BillBoard});return r.emitter.rotation.x=-Math.PI/2,{systems:[s,r]}},xS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s,isLowQuality:r})=>{const a=at({duration:3,looping:n.loop,shape:new Ge({radius:n.radius,angle:.24}),texture:"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.6*n.lifetime,1.15*n.lifetime],startSpeed:[1.1*n.speed,2.1*n.speed],startSize:[.46*n.particleSize,.82*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*(e?.45:.88),emissionRate:Math.max(4,s(e?14:36)),gravity:n.gravity,sizeCurve:Ue(1.05,.12)});a.emitter.rotation.x=-Math.PI/2;const o=[a];if(!r){const l=at({duration:3,looping:n.loop,shape:new qt({radius:n.radius*.8,thickness:.8}),texture:"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.9*n.lifetime,1.6*n.lifetime],startSpeed:[1.2*n.speed,2.4*n.speed],startSize:[.08*n.particleSize,.16*n.particleSize],colorA:"#fff6bd",colorB:n.color,opacity:n.opacity,emissionRate:Math.max(2,s(e?12:22)),gravity:n.gravity*.8,turbulence:{scale:[1.2,1.2,1.2],power:[.55,.2,.55]}});l.emitter.rotation.x=-Math.PI/2,o.push(l)}return{systems:o,sprites:e?[{spriteId:"fire",orientation:"billboard",size:2,offsetY:.85,opacityScale:.98,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:!0}]:[]}},SS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:4,looping:n.loop,shape:new Ge({radius:n.radius,angle:.35}),texture:"smokeCloud",blend:n.blend,style:t,softParticles:i,startLife:[1.8*n.lifetime,2.9*n.lifetime],startSpeed:[.5*n.speed,1*n.speed],startSize:[.65*n.particleSize,1.25*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(2,s(e?12:20)),gravity:n.gravity,rotationSpeed:[-.6,.6],sizeCurve:Qe(.45,1.6)});return r.emitter.rotation.x=-Math.PI/2,{systems:[r],sprites:e?[{spriteId:"smoke_puff",orientation:"billboard",size:1.85,offsetY:.75,opacityScale:.92,searchDirs:["sprites"],overrideBlend:"alpha"}]:[]}},MS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.4,looping:n.loop,shape:new Ge({radius:n.radius,angle:.55}),texture:"sparkDot",blend:n.blend,style:t,softParticles:i,renderMode:e?St.BillBoard:St.StretchedBillBoard,speedFactor:e?0:.22,startLife:[.55*n.lifetime,1.05*n.lifetime],startSpeed:[2.2*n.speed,4*n.speed],startSize:[.14*n.particleSize,.26*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[Pi(Math.max(8,s(e?24:42)),0)],gravity:n.gravity,sizeCurve:Ue(1,.25)});r.emitter.rotation.x=-Math.PI/2;const a=at({duration:1.4,looping:n.loop,shape:new qt({radius:.05,thickness:1}),texture:"ring",blend:n.blend,style:t,softParticles:i,renderMode:St.HorizontalBillBoard,startLife:[.6*n.lifetime,.9*n.lifetime],startSpeed:[0,0],startSize:[1.6*n.particleSize,2.2*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.78,emissionRate:0,bursts:[Pi(2,.04)],sizeCurve:Qe(.25,1.45)});return a.emitter.position.y=.05,{systems:[r,a],sprites:e?[{spriteId:"water_splash",orientation:"billboard",size:2.2,offsetY:.85,opacityScale:.98,searchDirs:["sprites"],overrideBlend:"alpha"}]:[]}},bS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.8,looping:n.loop,shape:new xe({radius:n.radius*.5,thickness:.8}),texture:"lightningBolt",blend:n.blend,style:t,softParticles:i,startLife:[.18*n.lifetime,.36*n.lifetime],startSpeed:[.4*n.speed,1.2*n.speed],startSize:[.45*n.particleSize,.95*n.particleSize],colorA:"#ffffff",colorB:n.color,opacity:n.opacity*(e?.55:.9),emissionRate:Math.max(3,s(e?10:20)),sizeCurve:_e(1.05)});r.emitter.position.y=1.1;const a=at({duration:1.8,looping:n.loop,shape:new xe({radius:n.radius*.6,thickness:1}),texture:e?"star4":"sparkDot",blend:n.blend,style:t,softParticles:i,renderMode:e?St.BillBoard:St.StretchedBillBoard,speedFactor:e?0:.3,startLife:[.22*n.lifetime,.48*n.lifetime],startSpeed:[2.2*n.speed,4.4*n.speed],startSize:[.1*n.particleSize,.2*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(4,s(e?16:28)),gravity:-2.5});return a.emitter.position.y=.7,{systems:[r,a],sprites:[{spriteId:"lightning",orientation:"billboard",size:e?2.8:2.6,offsetY:1.25,opacityScale:.98,searchDirs:e?void 0:["sprites"],overrideBlend:e?"alpha":"additive",overrideLoop:!1}]}},wS=({preset:n,style:t,useSoftParticles:e,budget:i,isLowQuality:s})=>{const r=at({duration:3.5,looping:n.loop,shape:new xe({radius:n.radius,thickness:.7}),texture:"iceCrystal",blend:n.blend,style:t,softParticles:e,startLife:[1.4*n.lifetime,2.4*n.lifetime],startSpeed:[.2*n.speed,.55*n.speed],startSize:[.24*n.particleSize,.46*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:Math.max(3,i(20)),gravity:n.gravity,rotationSpeed:[-1.4,1.4],orbitSpeed:.65*n.speed});r.emitter.position.y=1;const a=[r];if(!s){const o=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.7}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:e,startLife:[1.6*n.lifetime,2.6*n.lifetime],startSpeed:[.12*n.speed,.32*n.speed],startSize:[.65*n.particleSize,1.15*n.particleSize],colorA:n.color,colorB:"#ffffff",opacity:n.opacity*.36,emissionRate:Math.max(2,i(10)),gravity:.05,sizeCurve:Qe(.5,1.35)});o.emitter.rotation.x=-Math.PI/2,o.emitter.position.y=.2,a.push(o)}return{systems:a}},ES=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:6,looping:n.loop,shape:new qt({radius:n.radius,thickness:1}),texture:"petal",blend:n.blend,style:t,softParticles:i,startLife:[2.8*n.lifetime,4.4*n.lifetime],startSpeed:[.25*n.speed,.65*n.speed],startSize:[.2*n.particleSize,.36*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(4,s(22)),gravity:n.gravity,rotationSpeed:[-1.8,1.8],turbulence:{scale:[.7,.7,.7],power:[.65,.15,.55]},sizeCurve:_e(1)});return r.emitter.rotation.x=Math.PI/2,r.emitter.position.y=3.2,{systems:[r],sprites:e?[{spriteId:"sakura_petals",orientation:"billboard",size:4.5,offsetY:1.8,opacityScale:.62,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:!0}]:[]}},TS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:6,looping:n.loop,shape:new xe({radius:n.radius,thickness:1}),texture:"softGlow",blend:n.blend,style:t,softParticles:e,startLife:[2.4*n.lifetime,4.2*n.lifetime],startSpeed:[.15*n.speed,.45*n.speed],startSize:[.14*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(3,i(16)),gravity:n.gravity,turbulence:{scale:[.9,.9,.9],power:[.5,.35,.5]},sizeCurve:_e(1.1)});return s.emitter.position.y=1.3,{systems:[s]}},AS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:5,looping:n.loop,shape:new qt({radius:n.radius,thickness:1}),texture:"rainDrop",blend:n.blend,style:t,softParticles:i,renderMode:e?St.BillBoard:St.StretchedBillBoard,speedFactor:e?0:.16,startLife:[.8*n.lifetime,1.3*n.lifetime],startSpeed:[3.2*n.speed,4.6*n.speed],startSize:[(e?.12:.06)*n.particleSize,(e?.2:.11)*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(8,s(80)),gravity:n.gravity,sizeCurve:_e(1)});return r.emitter.rotation.x=Math.PI/2,r.emitter.rotation.z=.14,r.emitter.position.y=4.2,{systems:[r]}},CS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:6,looping:n.loop,shape:new qt({radius:n.radius,thickness:1}),texture:"softGlow",blend:n.blend,style:t,softParticles:e,startLife:[3.2*n.lifetime,5.2*n.lifetime],startSpeed:[.2*n.speed,.5*n.speed],startSize:[.12*n.particleSize,.26*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(6,i(36)),gravity:n.gravity,turbulence:{scale:[.6,.6,.6],power:[.55,.1,.55]}});return s.emitter.rotation.x=Math.PI/2,s.emitter.position.y=3.6,{systems:[s]}},PS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:6,looping:n.loop,shape:new qt({radius:n.radius,thickness:.7}),texture:"smokeCloud",blend:n.blend,style:t,softParticles:e,startLife:[3.5*n.lifetime,5.5*n.lifetime],startSpeed:[.18*n.speed,.42*n.speed],startSize:[1.3*n.particleSize,2.3*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(2,i(9)),gravity:n.gravity,rotationSpeed:[-.25,.25],sizeCurve:Qe(.65,1.3)});return s.emitter.rotation.x=-Math.PI/2,s.emitter.position.y=.25,{systems:[s]}},RS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new On(.12*n.particleSize,12,12),a=e?new Yp({color:new st(n.color)}):new pe({color:new st(n.color),transparent:!0,opacity:n.opacity,blending:ae,depthWrite:!1}),o=new Nt(r,a),l=new wo({map:on(Vn("star4",t)),color:new st("#ffffff"),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1}),c=new ho(l);c.scale.setScalar(.58*n.particleSize),o.add(c);const h=at({duration:4,looping:n.loop,shape:new xn,texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.75*n.lifetime,1.45*n.lifetime],startSpeed:[.05,.22],startSize:[.14*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(6,s(52)),gravity:n.gravity,sizeCurve:Ue(1.1,.04),worldSpace:!0});return{systems:[h],meshes:[o],onUpdate:(d,u)=>{const f=u*1.9*n.speed,m=Math.cos(f)*n.radius,_=Math.sin(f*2)*n.radius*.55,g=1.15+Math.sin(f*1.5)*.45;o.position.set(m,g,_),h.emitter.position.set(m,g,_)},onDispose:()=>{l.dispose()}}},DS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:6,looping:n.loop,shape:new xe({radius:n.radius,thickness:1}),texture:"sparkDot",blend:n.blend,style:t,softParticles:e,startLife:[3.2*n.lifetime,5.5*n.lifetime],startSpeed:[.06*n.speed,.2*n.speed],startSize:[.08*n.particleSize,.16*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(3,i(18)),gravity:n.gravity,turbulence:{scale:[.5,.5,.5],power:[.22,.15,.22]}});return s.emitter.position.y=1.4,{systems:[s]}},LS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:6,looping:n.loop,shape:new qt({radius:n.radius,thickness:.25}),texture:"softGlow",blend:n.blend,style:t,softParticles:e,startLife:[2.2*n.lifetime,3.8*n.lifetime],startSpeed:[.22*n.speed,.55*n.speed],startSize:[.65*n.particleSize,1.3*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:Math.max(4,i(24)),gravity:n.gravity,orbitSpeed:.35*n.speed,turbulence:{scale:[.5,.8,.5],power:[.3,.4,.3]}});return s.emitter.rotation.x=-Math.PI/2,s.emitter.position.y=2,{systems:[s]}},IS=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:1.1,looping:n.loop,shape:new qt({radius:.04,thickness:1}),texture:"ring",blend:n.blend,style:t,softParticles:e,renderMode:St.HorizontalBillBoard,startLife:[.65*n.lifetime,.85*n.lifetime],startSpeed:[0,0],startSize:[1.4*n.particleSize,1.8*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[Pi(1,0),Pi(1,.14)],sizeCurve:Qe(.18,1.5)});s.emitter.position.y=.05;const r=at({duration:1.1,looping:n.loop,shape:new qt({radius:n.radius,thickness:.6}),texture:"star4",blend:n.blend,style:t,softParticles:e,startLife:[.45*n.lifetime,.8*n.lifetime],startSpeed:[.5*n.speed,1.2*n.speed],startSize:[.12*n.particleSize,.22*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[Pi(Math.max(4,i(14)),0)],gravity:n.gravity});return r.emitter.rotation.x=-Math.PI/2,r.emitter.position.y=.06,{systems:[s,r]}},US=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.3,looping:n.loop,shape:new vn({radius:n.radius*.75,donutRadius:.1}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[.55*n.lifetime,.95*n.lifetime],startSpeed:[.6*n.speed,1.35*n.speed],startSize:[.32*n.particleSize,.58*n.particleSize],colorA:n.secondaryColor,colorB:"#ffffff",opacity:n.opacity*.62,emissionRate:0,bursts:[Pi(Math.max(6,s(18)),0)],gravity:.15,sizeCurve:Qe(.45,1.4)});r.emitter.rotation.x=-Math.PI/2,r.emitter.position.y=.08;const a=at({duration:1.3,looping:n.loop,shape:new Ge({radius:n.radius*.65,angle:.65}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.55*n.lifetime,1*n.lifetime],startSpeed:[1.2*n.speed,2.3*n.speed],startSize:[.16*n.particleSize,.3*n.particleSize],colorA:n.color,colorB:"#ffffff",opacity:n.opacity,emissionRate:0,bursts:[Pi(Math.max(6,s(20)),.02)],gravity:n.gravity,sizeCurve:Ue(1.1,.05)});return a.emitter.rotation.x=-Math.PI/2,a.emitter.position.y=.1,{systems:[r,a],sprites:e?[{spriteId:"smoke_puff",orientation:"billboard",size:1.5,offsetY:.45,opacityScale:.85,searchDirs:["sprites"],overrideBlend:"alpha"}]:[]}},zS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new yn(n.radius*.68,n.radius*.92,3.6,e?12:24,1,!0),a=new pe({map:on(Vn("rainDrop",t)),color:new st(n.color),transparent:!0,opacity:n.opacity*(e?.42:.32),blending:e?he:ae,depthWrite:!1,side:ce}),o=new Nt(r,a);o.position.y=1.8;const l=at({duration:2.2,looping:n.loop,shape:new vn({radius:n.radius*.8,donutRadius:.14}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.9*n.lifetime,1.6*n.lifetime],startSpeed:[1.3*n.speed,2.6*n.speed],startSize:[.18*n.particleSize,.36*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:Math.max(4,s(36)),bursts:[Pi(Math.max(8,s(24)),0)],gravity:n.gravity,orbitSpeed:1.5*n.speed,sizeCurve:_e(1.1)});return l.emitter.rotation.x=-Math.PI/2,{systems:[l],meshes:[o],sprites:e?[]:[{spriteId:"levelup_pillar",orientation:"billboard",size:3.2,offsetY:1.55,opacityScale:.95,searchDirs:["sprites"],overrideBlend:"additive"}],onUpdate:(c,h)=>{o.rotation.y+=c*1.1*n.speed;const d=Math.min(1,h/2.2),u=n.loop?.32+.12*Math.sin(h*4):Math.sin(d*Math.PI)*.45;a.opacity=Math.max(0,n.opacity*u)}}},NS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{var m,_,g;const r=Number(((m=n.extra)==null?void 0:m.targetX)??2.4),a=Number(((_=n.extra)==null?void 0:_.targetY)??2.2),o=Number(((g=n.extra)==null?void 0:g.targetZ)??0),l=new Pe,c=Math.max(3,Math.min(7,Math.round(5*n.intensity))),h=[],d=new wo({map:on(Vn("star4",t)),color:new st(n.color),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1});for(let p=0;p<c;p++){const v=new ho(d);v.scale.setScalar(.34*n.particleSize),l.add(v),h.push({sprite:v,delay:p*.08,arcHeight:1.1+p%3*.35,lateral:(p-(c-1)/2)*.38})}const u=at({duration:1.4,looping:n.loop,shape:new xn,texture:"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.35*n.lifetime,.65*n.lifetime],startSpeed:[.1,.35],startSize:[.14*n.particleSize,.26*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.85,emissionRate:Math.max(4,s(28)),worldSpace:!0,sizeCurve:Ue(1,.05)}),f=1.05*n.lifetime/Math.max(.2,n.speed);return{systems:[u],meshes:[l],onUpdate:(p,v)=>{const w=n.loop?v%(f+.55):v;let M=0,b=.2,T=0;for(let A=0;A<h.length;A++){const R=h[A],y=(w-R.delay)/f;if(y<0||y>1){R.sprite.visible=!1;continue}R.sprite.visible=!0;const S=y*y*(3-2*y),P=1-S,U=r*.4+R.lateral,F=Math.max(a,.6)+R.arcHeight,k=o*.4+R.lateral*.5,O=2*P*S*U+S*S*r,G=P*P*.2+2*P*S*F+S*S*a,B=2*P*S*k+S*S*o;R.sprite.position.set(O,G,B);const $=(.28+.16*Math.sin(S*Math.PI))*n.particleSize;R.sprite.scale.setScalar($),A===0&&(M=O,b=G,T=B)}u.emitter.position.set(M,b,T)},onDispose:()=>{d.dispose()}}},FS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.8,looping:n.loop,shape:new qt({radius:.08,thickness:1}),texture:"ring",blend:n.blend,style:t,softParticles:i,renderMode:St.HorizontalBillBoard,startLife:[.85*n.lifetime,1.15*n.lifetime],startSpeed:[0,0],startSize:[3.2*n.particleSize,4.2*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*(e?.55:.95),emissionRate:0,bursts:[Pi(1,0),Pi(1,.16)],sizeCurve:Qe(.15,1.65)});r.emitter.position.y=.06;const a=at({duration:1.8,looping:n.loop,shape:new xe({radius:n.radius,thickness:.35}),texture:"star4",blend:n.blend,style:t,softParticles:i,startLife:[.75*n.lifetime,1.35*n.lifetime],startSpeed:[2.2*n.speed,4.5*n.speed],startSize:[.16*n.particleSize,.36*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[Pi(Math.max(12,s(e?32:56)),.02)],gravity:n.gravity,rotationSpeed:[-3,3],sizeCurve:Ue(1.2,.04)});return a.emitter.position.y=.35,{systems:[r,a],sprites:[{spriteId:"shockwave",orientation:e?"billboard":"horizontal",size:e?3.8:4.2,offsetY:e?.9:.08,opacityScale:.98,searchDirs:e?void 0:["sprites"],overrideBlend:e?"alpha":"additive",overrideLoop:!1}]}};function OS(n,t,e,i,s,r,a){const l=new Float32Array(174),c=new Float32Array(116),h=[];for(let f=0;f<=28;f++){const m=f/28,_=-e*.5+m*e,g=Math.sin(m*Math.PI),p=Math.max(.05,n-t*g),v=n+t*.25*g,w=Math.cos(_),M=Math.sin(_),b=f*2;if(l[b*3]=w*p,l[b*3+1]=0,l[b*3+2]=M*p,l[(b+1)*3]=w*v,l[(b+1)*3+1]=0,l[(b+1)*3+2]=M*v,c[b*2]=m,c[b*2+1]=0,c[(b+1)*2]=m,c[(b+1)*2+1]=1,f<28){const T=b,A=b+1,R=b+2,y=b+3;h.push(T,A,R,A,y,R)}}const d=new ze;d.setAttribute("position",new ri(l,3)),d.setAttribute("uv",new ri(c,2)),d.setIndex(h);const u=new Ce({transparent:!0,depthWrite:!1,side:ce,blending:a?he:ae,uniforms:{uColorA:{value:new st(i)},uColorB:{value:new st(s)},uOpacity:{value:r},uProgress:{value:0},uCartoon:{value:a?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      uniform float uProgress;
      uniform float uCartoon;
      varying vec2 vUv;

      void main() {
        float head = clamp(uProgress * 1.35, 0.0, 1.35);
        float tail = max(0.0, head - 0.85);
        float along = smoothstep(tail, head, vUv.x) * (1.0 - smoothstep(head, head + 0.08, vUv.x));
        float edge = sin(vUv.y * 3.14159265);
        float alpha = along * edge;
        if (alpha <= 0.01) discard;

        if (uCartoon > 0.5) {
          float hardAlpha = step(0.18, alpha);
          float outline = step(0.18, alpha) - step(0.36, alpha);
          float core = step(0.68, vUv.y);
          vec3 col = mix(uColorA, uColorB, core);
          col = mix(col, vec3(0.2, 0.16, 0.34), outline);
          gl_FragColor = vec4(col, hardAlpha * uOpacity);
        } else {
          vec3 col = mix(uColorA, uColorB, smoothstep(0.45, 0.95, vUv.y));
          gl_FragColor = vec4(col * 1.2, alpha * uOpacity);
        }
      }
    `});return new Nt(d,u)}const BS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=.95,r.rotation.z=-.28,r.rotation.x=.22;const a=OS(n.radius,.42*n.particleSize,Math.PI*1.25,n.color,n.secondaryColor,n.opacity,e);r.add(a);const o=at({duration:1.2,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.2,arc:Math.PI*1.2}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,renderMode:e?St.BillBoard:St.StretchedBillBoard,speedFactor:e?0:.35,startLife:[.25*n.lifetime,.55*n.lifetime],startSpeed:[.8*n.speed,2.2*n.speed],startSize:[.1*n.particleSize,.24*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:s(32),gravity:n.gravity,sizeCurve:Ue(1,.05)});return o.emitter.position.y=.95,o.emitter.rotation.x=-Math.PI/2+.22,{systems:[o],meshes:[r],onUpdate:(l,c,h)=>{const d=1.15/Math.max(.2,h.speed),u=h.loop?c%d/d:Math.min(1,c/d),f=a.material;f.uniforms.uProgress.value=u,r.rotation.y=-.7+u*1.65,r.visible=u<.98}}},kS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=Math.max(8,Math.round(s(e?24:44))),a=at({duration:1,looping:n.loop,shape:new xe({radius:n.radius,thickness:1}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,renderMode:e?St.BillBoard:St.StretchedBillBoard,speedFactor:e?0:.48,startLife:[.22*n.lifetime,.52*n.lifetime],startSpeed:[2.4*n.speed,5.2*n.speed],startSize:[.09*n.particleSize,.22*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(r),cycle:1,interval:.01,probability:1}],gravity:n.gravity,sizeCurve:Ue(1.1,.05)});a.emitter.position.y=.95;const o=at({duration:1,looping:n.loop,shape:new xn,texture:e?"toonRing":"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.18*n.lifetime,.28*n.lifetime],startSpeed:[0,.1],startSize:[.75*n.particleSize,1.05*n.particleSize],colorA:"#ffffff",colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(2),cycle:1,interval:.01,probability:1}],sizeCurve:Qe(.2,1.3)});return o.emitter.position.y=.95,{systems:[a,o],sprites:e?[{spriteId:"sparkle_burst",orientation:"billboard",size:1.65,offsetY:.95,tintByPrimary:!0,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},VS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:2,looping:n.loop,shape:new xe({radius:n.radius*.65,thickness:1}),texture:e?"toonCircle":"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.35*n.lifetime,.72*n.lifetime],startSpeed:[.9*n.speed,2.6*n.speed],startSize:[.55*n.particleSize,1.15*n.particleSize],colorA:"#fff3b0",colorB:n.color,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(8,Math.round(s(e?18:34)))),cycle:1,interval:.01,probability:1}],gravity:.6,sizeCurve:Qe(.25,1.4)});r.emitter.position.y=.65;const a=at({duration:2,looping:n.loop,shape:new xe({radius:n.radius*.9,thickness:.8}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[.85*n.lifetime,1.55*n.lifetime],startSpeed:[.6*n.speed,1.8*n.speed],startSize:[.75*n.particleSize,1.45*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.secondaryColor,colorB:"#2a2833",opacity:n.opacity*(e?.82:.62),emissionRate:0,bursts:[{time:.08,count:new Ot(Math.max(6,Math.round(s(e?14:26)))),cycle:1,interval:.01,probability:1}],gravity:1.1,rotationSpeed:[-1.2,1.2],sizeCurve:Qe(.35,1.55)});a.emitter.position.y=.72;const o=at({duration:2,looping:n.loop,shape:new Ge({radius:n.radius*.35,angle:.95}),texture:"rock",blend:"alpha",style:t,startLife:[.65*n.lifetime,1.25*n.lifetime],startSpeed:[2.6*n.speed,5.4*n.speed],startSize:[.12*n.particleSize,.28*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(6,Math.round(s(24)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,rotationSpeed:[-5,5],sizeCurve:Ue(1,.25)});return o.emitter.position.y=.55,o.emitter.rotation.x=-Math.PI/2,{systems:[r,a,o],sprites:e?[{spriteId:"fire",orientation:"billboard",size:2.2,offsetY:.78,tintByPrimary:!1,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:n.loop},{spriteId:"shockwave",orientation:"horizontal",size:2.5,offsetY:.06,tintByPrimary:!0,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},GS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe,a=new rr(.11*n.particleSize,.42*n.particleSize,e?6:12);a.rotateZ(-Math.PI/2);const o=new pe({color:new st(n.secondaryColor),transparent:!0,opacity:n.opacity}),l=new Nt(a,o);r.add(l);const c=1.65*n.radius,h=new _i(c,.22*n.particleSize,16,1);h.translate(-c*.5,0,0);const d=new Ce({transparent:!0,depthWrite:!1,side:ce,blending:e?he:ae,uniforms:{uColorA:{value:new st(n.color)},uColorB:{value:new st(n.secondaryColor)},uOpacity:{value:n.opacity},uCartoon:{value:e?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      uniform float uCartoon;
      varying vec2 vUv;
      void main() {
        float yMask = 1.0 - abs(vUv.y - 0.5) * 2.0;
        float xFade = pow(vUv.x, 1.3);
        float a = xFade * yMask;
        if (a <= 0.01) discard;
        if (uCartoon > 0.5) {
          float hard = step(0.22, a);
          float edge = hard - step(0.42, a);
          vec3 c = mix(uColorA, uColorB, step(0.65, vUv.x));
          c = mix(c, vec3(0.18, 0.16, 0.3), edge);
          gl_FragColor = vec4(c, hard * uOpacity);
        } else {
          vec3 c = mix(uColorA, uColorB, vUv.x);
          gl_FragColor = vec4(c * 1.25, a * uOpacity);
        }
      }
    `}),u=new Nt(h,d),f=new Nt(h.clone(),d.clone());f.rotation.x=Math.PI/2,r.add(u,f);const m=at({duration:1.8,looping:n.loop,shape:new xn,texture:e?"toonCircle":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.25*n.lifetime,.55*n.lifetime],startSpeed:[.15*n.speed,.65*n.speed],startSize:[.07*n.particleSize,.16*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.9,emissionRate:s(36),gravity:n.gravity,worldSpace:!0,sizeCurve:Ue(1,.05)});return r.add(m.emitter),{systems:[m],meshes:[r],onUpdate:(_,g,p)=>{const v=g*2.1*p.speed,w=p.radius*.95;r.position.set(Math.cos(v)*w,.95+Math.sin(v*2)*.22,Math.sin(v)*w),r.rotation.y=-v-Math.PI/2}}},HS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.05;const a=h=>{const d=new _i(2.2*n.radius,.24*n.particleSize),u=new Ce({transparent:!0,depthWrite:!1,side:ce,blending:e?he:ae,uniforms:{uColorA:{value:new st(n.color)},uColorB:{value:new st(n.secondaryColor)},uOpacity:{value:n.opacity},uFlash:{value:1},uCartoon:{value:e?1:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        uniform float uFlash;
        uniform float uCartoon;
        varying vec2 vUv;
        void main() {
          float dx = abs(vUv.x - 0.5) * 2.0;
          float dy = abs(vUv.y - 0.5) * 2.0;
          float shape = (1.0 - dx * dx) * (1.0 - dy);
          float a = clamp(shape * uFlash, 0.0, 1.0);
          if (a <= 0.01) discard;
          if (uCartoon > 0.5) {
            float hard = step(0.24, a);
            float rim = hard - step(0.48, a);
            vec3 c = mix(uColorB, uColorA, step(0.58, a));
            c = mix(c, vec3(0.22, 0.14, 0.3), rim);
            gl_FragColor = vec4(c, hard * uOpacity);
          } else {
            vec3 c = mix(uColorB, uColorA, smoothstep(0.25, 0.8, a));
            gl_FragColor = vec4(c * 1.4, a * uOpacity);
          }
        }
      `}),f=new Nt(d,u);return f.rotation.z=h,f},o=a(Math.PI*.25),l=a(-Math.PI*.25);r.add(o,l);const c=at({duration:1.1,looping:n.loop,shape:new xe({radius:.25,thickness:1}),texture:e?"toonStar4":"star4",blend:n.blend,style:t,softParticles:i,startLife:[.25*n.lifetime,.55*n.lifetime],startSpeed:[1.5*n.speed,3.6*n.speed],startSize:[.14*n.particleSize,.34*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(8,Math.round(s(28)))),cycle:1,interval:.01,probability:1}],sizeCurve:Ue(1.1,.05)});return c.emitter.position.y=1.05,{systems:[c],meshes:[r],sprites:e?[{spriteId:"sparkle_burst",orientation:"billboard",size:1.8,offsetY:1.05,tintByPrimary:!0,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0,onUpdate:(h,d,u)=>{const f=1.1/Math.max(.2,u.speed),m=u.loop?d%f/f:Math.min(1,d/f),_=Math.sin(Math.min(1,m*2.2)*Math.PI)*(1-m*.45),g=.55+m*.9;o.scale.set(g,.4+_*1.1,1),l.scale.set(g,.4+_*1.1,1),o.material.uniforms.uFlash.value=Math.max(0,_*1.4),l.material.uniforms.uFlash.value=Math.max(0,_*1.4)}}},WS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.05;const a=8,o=[];for(let c=0;c<a;c++){const h=new rr(.09*n.particleSize,1.35*n.radius,4);h.translate(0,.68*n.radius,0);const d=new pe({color:new st(c%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity*.9,blending:e?he:ae,depthWrite:!1,side:ce}),u=new Nt(h,d);u.rotation.z=c/a*Math.PI*2,r.add(u),o.push(u)}const l=at({duration:1.15,looping:n.loop,shape:new xe({radius:.2,thickness:1}),texture:e?"toonStar4":"star4",blend:n.blend,style:t,softParticles:i,startLife:[.28*n.lifetime,.6*n.lifetime],startSpeed:[2*n.speed,4.8*n.speed],startSize:[.18*n.particleSize,.42*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(10,Math.round(s(36)))),cycle:1,interval:.01,probability:1}],sizeCurve:_e(1.2)});return l.emitter.position.y=1.05,{systems:[l],meshes:[r],sprites:e?[{spriteId:"sparkle_burst",orientation:"billboard",size:2.1,offsetY:1.05,tintByPrimary:!0,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop},{spriteId:"shockwave",orientation:"billboard",size:2,offsetY:1.05,tintByPrimary:!1,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0,onUpdate:(c,h,d)=>{const u=1.15/Math.max(.2,d.speed),f=d.loop?h%u/u:Math.min(1,h/u),m=Math.sin(Math.min(1,f*2.4)*Math.PI);r.rotation.z=h*1.4*d.speed,r.scale.setScalar(.35+m*.95);for(const _ of o)_.material.opacity=Math.max(0,m*d.opacity)}}},XS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe,a=[];for(let c=0;c<5;c++){const h=c/4,d=n.radius*(.32+h*.92),u=new la(d,(e?.055:.035)*n.particleSize,8,28);u.rotateX(Math.PI/2);const f=new pe({color:new st(c%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity*(e?.72:.42),blending:e?he:ae,depthWrite:!1}),m=new Nt(u,f);m.position.y=.25+h*2.15,r.add(m),a.push(m)}const o=at({duration:3,looping:n.loop,shape:new Ge({radius:n.radius*.35,angle:.32}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[1*n.lifetime,1.8*n.lifetime],startSpeed:[1.2*n.speed,2.2*n.speed],startSize:[.38*n.particleSize,.82*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(34),gravity:n.gravity,orbitSpeed:5.2*n.speed,rotationSpeed:[-2,2],sizeCurve:Qe(.35,1.45)});o.emitter.rotation.x=-Math.PI/2;const l=at({duration:3,looping:n.loop,shape:new qt({radius:n.radius*.75,thickness:.5}),texture:"leaf",blend:"alpha",style:t,startLife:[1*n.lifetime,1.7*n.lifetime],startSpeed:[.8*n.speed,1.6*n.speed],startSize:[.12*n.particleSize,.24*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:s(18),gravity:n.gravity*.9,orbitSpeed:6*n.speed,rotationSpeed:[-4,4],sizeCurve:_e(1)});return l.emitter.rotation.x=-Math.PI/2,{systems:[o,l],meshes:[r],onUpdate:(c,h,d)=>{for(let u=0;u<a.length;u++){const f=a[u];f.rotation.y=h*(3.2+u*.7)*d.speed,f.position.x=Math.sin(h*2.5+u)*.08*(u+1)*.35,f.position.z=Math.cos(h*2.2+u)*.08*(u+1)*.35}}}},qS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.85}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[1.4*n.lifetime,2.4*n.lifetime],startSpeed:[.15*n.speed,.45*n.speed],startSize:[.75*n.particleSize,1.45*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(26),gravity:n.gravity,rotationSpeed:[-.8,.8],sizeCurve:Qe(.4,1.4),turbulence:{scale:[1.2,1.2,1.2],power:[.35,.2,.35]}});r.emitter.position.y=.2,r.emitter.rotation.x=-Math.PI/2;const a=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*.85,thickness:.9}),texture:"bubble",blend:e?"alpha":"additive",style:t,startLife:[.9*n.lifetime,1.6*n.lifetime],startSpeed:[.35*n.speed,.9*n.speed],startSize:[.12*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:"#d7ff8f",opacity:n.opacity,emissionRate:s(18),gravity:.35,sizeCurve:_e(1.1)});return a.emitter.position.y=.15,a.emitter.rotation.x=-Math.PI/2,{systems:[r,a],sprites:e?[{spriteId:"smoke_puff",orientation:"billboard",size:2,offsetY:.55,tintByPrimary:!0,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},YS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.8,looping:n.loop,shape:new Ge({radius:n.radius*.55,angle:.88}),texture:"rock",blend:"alpha",style:t,startLife:[.75*n.lifetime,1.35*n.lifetime],startSpeed:[2.4*n.speed,5.2*n.speed],startSize:[.18*n.particleSize,.42*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(8,Math.round(s(32)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,rotationSpeed:[-5.5,5.5],sizeCurve:Ue(1.05,.35)});r.emitter.position.y=.25,r.emitter.rotation.x=-Math.PI/2;const a=at({duration:1.8,looping:n.loop,shape:new qt({radius:n.radius*.8,thickness:.7}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[.6*n.lifetime,1.15*n.lifetime],startSpeed:[.5*n.speed,1.5*n.speed],startSize:[.45*n.particleSize,.95*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.65,emissionRate:0,bursts:[{time:.03,count:new Ot(Math.max(6,Math.round(s(18)))),cycle:1,interval:.01,probability:1}],gravity:.4,sizeCurve:Qe(.3,1.45)});return a.emitter.position.y=.2,a.emitter.rotation.x=-Math.PI/2,{systems:[r,a],sprites:e?[{spriteId:"smoke_puff",orientation:"billboard",size:1.7,offsetY:.45,tintByPrimary:!1,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},JS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:2.5,looping:n.loop,shape:new Ge({radius:n.radius*.5,angle:.36}),texture:e?"toonCircle":"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.65*n.lifetime,1.25*n.lifetime],startSpeed:[3.2*n.speed,5.6*n.speed],startSize:[.22*n.particleSize,.52*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:s(38),gravity:n.gravity,sizeCurve:Ue(1.15,.15)});r.emitter.position.y=.15,r.emitter.rotation.x=-Math.PI/2;const a=at({duration:2.5,looping:n.loop,shape:new qt({radius:n.radius*.65,thickness:.8}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[1.1*n.lifetime,1.8*n.lifetime],startSpeed:[.6*n.speed,1.4*n.speed],startSize:[.55*n.particleSize,1.1*n.particleSize],colorA:"#4a3c3c",colorB:"#1e1a20",opacity:n.opacity*.55,emissionRate:s(14),gravity:.9,sizeCurve:Qe(.35,1.5)});return a.emitter.position.y=.3,a.emitter.rotation.x=-Math.PI/2,{systems:[r,a],sprites:e?[{spriteId:"fire",orientation:"billboard",size:1.85,offsetY:.85,tintByPrimary:!0,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},$S=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:3.5,looping:n.loop,shape:new xe({radius:n.radius*.85,thickness:.7}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:i,startLife:[1*n.lifetime,1.8*n.lifetime],startSpeed:[2.2*n.speed,3.8*n.speed],startSize:[.8*n.particleSize,1.55*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(28),gravity:n.gravity,rotationSpeed:[-1.4,1.4],sizeCurve:_e(1.2),turbulence:{scale:[1.5,.8,1.5],power:[1.6,.35,.5]}});r.emitter.position.set(-n.radius*.65,1,0),r.emitter.rotation.y=Math.PI/2;const a=at({duration:3.5,looping:n.loop,shape:new xe({radius:n.radius,thickness:.9}),texture:e?"toonCircle":"sparkDot",blend:"alpha",style:t,startLife:[.7*n.lifetime,1.3*n.lifetime],startSpeed:[3.2*n.speed,5.5*n.speed],startSize:[.06*n.particleSize,.14*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.9,emissionRate:s(42),gravity:n.gravity,sizeCurve:_e(1)});return a.emitter.position.set(-n.radius*.65,1.05,0),a.emitter.rotation.y=Math.PI/2,{systems:[r,a]}},ZS=({preset:n,style:t,budget:e})=>{const i=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.95}),texture:"bubble",blend:"alpha",style:t,startLife:[1.6*n.lifetime,2.8*n.lifetime],startSpeed:[.25*n.speed,.65*n.speed],startSize:[.16*n.particleSize,.42*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:e(24),gravity:n.gravity,sizeCurve:_e(1.15),turbulence:{scale:[1.6,1.2,1.6],power:[.45,.15,.45]}});return i.emitter.position.y=.2,i.emitter.rotation.x=-Math.PI/2,{systems:[i]}},KS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:1.6,looping:n.loop,shape:new Ge({radius:n.radius*.4,angle:.85}),texture:"rainDrop",blend:n.blend,style:t,softParticles:i,startLife:[.5*n.lifetime,.95*n.lifetime],startSpeed:[2.2*n.speed,4.4*n.speed],startSize:[.14*n.particleSize,.32*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(8,Math.round(s(30)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,sizeCurve:Ue(1.1,.15)});r.emitter.position.y=.2,r.emitter.rotation.x=-Math.PI/2;const a=at({duration:1.6,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.9}),texture:"bubble",blend:n.blend,style:t,startLife:[.65*n.lifetime,1.15*n.lifetime],startSpeed:[.3*n.speed,.8*n.speed],startSize:[.12*n.particleSize,.26*n.particleSize],colorA:n.color,colorB:"#e6ff7a",opacity:n.opacity*.85,emissionRate:s(16),gravity:.45,sizeCurve:_e(1)});return a.emitter.position.y=.1,a.emitter.rotation.x=-Math.PI/2,{systems:[r,a],sprites:e?[{spriteId:"water_splash",orientation:"billboard",size:1.8,offsetY:.55,tintByPrimary:!0,searchDirs:["sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0}},jS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.05;const a=new On(n.radius,32,24),o=new Ce({transparent:!0,depthWrite:!1,side:ce,blending:e?he:ae,uniforms:{uColorA:{value:new st(n.color)},uColorB:{value:new st(n.secondaryColor)},uOpacity:{value:n.opacity},uTime:{value:0},uHitPoint:{value:new L(0,0,1)},uHitAge:{value:10},uCartoon:{value:e?1:0}},vertexShader:`
      varying vec3 vNormalDir;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = normalize(position);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalDir = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      uniform float uTime;
      uniform vec3 uHitPoint;
      uniform float uHitAge;
      uniform float uCartoon;
      varying vec3 vNormalDir;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalDir), normalize(vViewDir))), 2.1);
        float grid = abs(sin(vLocalPos.x * 16.0 + uTime * 0.8) * sin(vLocalPos.y * 16.0 - uTime * 0.6) * sin(vLocalPos.z * 16.0));
        float hexMask = smoothstep(0.55, 0.92, grid) * 0.45;

        // 球面受击涟漪
        float distToHit = acos(clamp(dot(normalize(vLocalPos), normalize(uHitPoint)), -1.0, 1.0));
        float waveRadius = uHitAge * 3.4;
        float ripple = exp(-abs(distToHit - waveRadius) * 9.5) * exp(-uHitAge * 2.2) * step(0.0, uHitAge);
        float hitFlash = exp(-distToHit * 4.5) * exp(-uHitAge * 5.0) * step(0.0, uHitAge);

        float intensity = clamp(fresnel * 0.92 + hexMask + ripple * 1.45 + hitFlash * 0.9, 0.0, 1.6);
        if (uCartoon > 0.5) {
          float cel = floor(intensity * 3.0) / 3.0;
          float rim = step(0.62, fresnel);
          vec3 col = mix(uColorA, uColorB, clamp(rim + ripple, 0.0, 1.0));
          float alpha = clamp(0.18 + cel * 0.62 + ripple * 0.75, 0.0, 1.0) * uOpacity;
          gl_FragColor = vec4(col, alpha);
        } else {
          vec3 col = mix(uColorA, uColorB, clamp(fresnel + ripple * 0.8 + hitFlash, 0.0, 1.0));
          float alpha = clamp(0.1 + intensity * 0.65, 0.0, 1.0) * uOpacity;
          gl_FragColor = vec4(col * (1.0 + ripple * 0.9), alpha);
        }
      }
    `}),l=new Nt(a,o);r.add(l);const c=at({duration:3,looping:n.loop,shape:new xe({radius:n.radius*1.04,thickness:.08}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.8*n.lifetime,1.5*n.lifetime],startSpeed:[.1*n.speed,.35*n.speed],startSize:[.08*n.particleSize,.18*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.9,emissionRate:s(20),orbitSpeed:.9*n.speed,sizeCurve:_e(1)});c.emitter.position.y=1.05;let h=-10,d=0;return{systems:[c],meshes:[r],onHit:u=>{const f=new L(0,.15,1);u&&(Array.isArray(u)?f.set(u[0],u[1]-1.05,u[2]):f.set(u.x,u.y-1.05,u.z),f.lengthSq()<1e-4&&f.set(0,0,1)),f.normalize(),o.uniforms.uHitPoint.value.copy(f),h=d,o.uniforms.uHitAge.value=.001},onUpdate:(u,f,m)=>{d=f,o.uniforms.uTime.value=f*m.speed;const _=h>=0?f-h:f%2.4;o.uniforms.uHitAge.value=_,l.rotation.y=f*.35*m.speed}}},QS=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.1;const a=new On(n.radius*.34,24,20),o=new pe({color:328458}),l=new Nt(a,o);r.add(l);const c=new oa(n.radius*.36,n.radius*1.18,48,2);c.rotateX(-Math.PI*.38);const h=new Ce({transparent:!0,depthWrite:!1,side:ce,blending:e?he:ae,uniforms:{uColorA:{value:new st(n.color)},uColorB:{value:new st(n.secondaryColor)},uOpacity:{value:n.opacity},uTime:{value:0},uCartoon:{value:e?1:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uCartoon;
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        float ang = atan(vPos.z, vPos.x);
        float r = vUv.y;
        float swirl = sin(ang * 5.0 - uTime * 4.5 + r * 10.0) * 0.5 + 0.5;
        float band = sin(r * 3.14159265);
        float a = band * (0.45 + swirl * 0.55);
        if (a <= 0.02) discard;
        if (uCartoon > 0.5) {
          float hard = step(0.3, a);
          float inner = step(0.5, 1.0 - r);
          vec3 col = mix(uColorA, uColorB, inner);
          gl_FragColor = vec4(col, hard * uOpacity);
        } else {
          vec3 col = mix(uColorA, uColorB, smoothstep(0.65, 0.1, r));
          gl_FragColor = vec4(col * 1.25, a * uOpacity);
        }
      }
    `}),d=new Nt(c,h);r.add(d);const u=at({duration:3,looping:n.loop,shape:new qt({radius:n.radius*1.05,thickness:.25}),texture:e?"toonCircle":"softGlow",blend:n.blend,style:t,softParticles:i,startLife:[.8*n.lifetime,1.45*n.lifetime],startSpeed:[-1.15*n.speed,-.55*n.speed],startSize:[.12*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(42),orbitSpeed:4.2*n.speed,sizeCurve:Ue(1.1,.05)});return u.emitter.position.y=1.1,u.emitter.rotation.x=-Math.PI*.38,{systems:[u],meshes:[r],onUpdate:(f,m,_)=>{h.uniforms.uTime.value=m*_.speed,d.rotation.y=m*1.6*_.speed}}},tM={fire:{color:"#ff6b2b",secondary:"#ffe270",texture:"softGlow",orbit:2.2},ice:{color:"#78e4ff",secondary:"#e6fbff",texture:"iceCrystal",orbit:1.6},lightning:{color:"#80c4ff",secondary:"#f0f9ff",texture:"lightningBolt",orbit:4.5},poison:{color:"#6ee852",secondary:"#a45cff",texture:"bubble",orbit:1.9}},eM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{var v;const r=String(((v=n.extra)==null?void 0:v.elementType)??"fire"),a=r==="ice"||r==="lightning"||r==="poison"?r:"fire",o=tM[a],l=a==="fire"?n.color:o.color,c=a==="fire"?n.secondaryColor:o.secondary,h=new Pe;h.position.y=1.1;const d=new On(n.radius*.44,e?16:28,e?12:20),u=new pe({color:new st(c),transparent:!0,opacity:n.opacity}),f=new Nt(d,u);h.add(f);const m=new On(n.radius*.62,24,18),_=new pe({color:new st(l),transparent:!0,opacity:n.opacity*(e?.42:.34),blending:e?he:ae,depthWrite:!1,side:hi}),g=new Nt(m,_);h.add(g);const p=at({duration:3,looping:n.loop,shape:new xe({radius:n.radius*.72,thickness:.4}),texture:o.texture,blend:n.blend,style:t,softParticles:i,startLife:[.65*n.lifetime,1.3*n.lifetime],startSpeed:[.35*n.speed,1.1*n.speed],startSize:[.16*n.particleSize,.36*n.particleSize],colorA:l,colorB:c,opacity:n.opacity,emissionRate:s(32),orbitSpeed:o.orbit*n.speed,gravity:n.gravity,sizeCurve:_e(1.1)});return p.emitter.position.y=1.1,{systems:[p],meshes:[h],onUpdate:(w,M,b)=>{h.position.y=1.1+Math.sin(M*2.4*b.speed)*.12,h.rotation.y=M*1.4*b.speed;const T=.94+Math.sin(M*4.2*b.speed)*.08;g.scale.setScalar(T)}}},iM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.05;const a=on(Vn("runeGlyph",t)),o=6,l=[];for(let h=0;h<o;h++){const d=new _i(.42*n.particleSize,.42*n.particleSize),u=new pe({map:a,color:new st(h%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1,side:ce}),f=new Nt(d,u);r.add(f),l.push(f)}const c=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.12}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.8*n.lifetime,1.5*n.lifetime],startSpeed:[.15*n.speed,.45*n.speed],startSize:[.09*n.particleSize,.2*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.85,emissionRate:s(26),orbitSpeed:1.8*n.speed,gravity:n.gravity,sizeCurve:_e(1)});return c.emitter.position.y=1.05,c.emitter.rotation.x=-Math.PI/2,{systems:[c],meshes:[r],onUpdate:(h,d,u)=>{for(let f=0;f<l.length;f++){const m=d*1.35*u.speed+f/o*Math.PI*2,_=l[f];_.position.set(Math.cos(m)*u.radius,Math.sin(m*2+f)*.24,Math.sin(m)*u.radius),_.rotation.y=-m+Math.PI/2}}}},nM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe,a=new yn(n.radius*.55,n.radius*.72,3.6,e?12:28,1,!0);a.translate(0,1.8,0);const o=new pe({color:new st(n.color),transparent:!0,opacity:n.opacity*(e?.52:.34),blending:e?he:ae,depthWrite:!1,side:ce}),l=new Nt(a,o);r.add(l);const c=new oa(n.radius*.65,n.radius*1.02,32);c.rotateX(-Math.PI/2);const h=new pe({color:new st(n.secondaryColor),transparent:!0,opacity:n.opacity*.85,blending:e?he:ae,depthWrite:!1,side:ce}),d=new Nt(c,h);d.position.y=.05,r.add(d);const u=at({duration:3,looping:n.loop,shape:new qt({radius:n.radius*.85,thickness:.75}),texture:e?"toonStar4":"star4",blend:n.blend,style:t,softParticles:i,startLife:[1.1*n.lifetime,2*n.lifetime],startSpeed:[1*n.speed,2.2*n.speed],startSize:[.14*n.particleSize,.34*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(36),gravity:n.gravity,orbitSpeed:1.8*n.speed,sizeCurve:_e(1.15)});return u.emitter.rotation.x=-Math.PI/2,{systems:[u],meshes:[r],sprites:e?void 0:[{spriteId:"levelup_pillar",orientation:"billboard",size:2.6,offsetY:1.4,tintByPrimary:!0,searchDirs:["sprites"],overrideBlend:"additive",overrideLoop:n.loop},{spriteId:"heal_sparkles",orientation:"billboard",size:2,offsetY:.9,tintByPrimary:!1,searchDirs:["sprites"],overrideBlend:"additive",overrideLoop:n.loop}],onUpdate:(f,m,_)=>{const g=.88+Math.sin(m*3.5*_.speed)*.14;l.scale.set(g,1,g),d.rotation.z=m*1.2*_.speed,d.scale.setScalar(.92+Math.sin(m*2.5*_.speed)*.1)}}},sM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{var m;const r=new Pe,a=[],o=[],l=7;for(let _=0;_<l;_++){const g=_/l*Math.PI*2,p=(_===0?1.55:.95+_%3*.25)*n.particleSize,v=(_===0?.36:.22)*n.radius,w=new rr(v,p,5);w.translate(0,p*.5,0);const M=new pe({color:new st(_%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity*(e?.88:.72),blending:e?he:ae,depthWrite:!1}),b=new Nt(w,M);_>0&&(b.position.set(Math.cos(g)*n.radius*.45,0,Math.sin(g)*n.radius*.45),b.rotation.z=-Math.cos(g)*.32,b.rotation.x=Math.sin(g)*.32),r.add(b),a.push(b),o.push(new L(Math.cos(g),.7,Math.sin(g)).normalize())}const c=at({duration:3,looping:n.loop,shape:new xe({radius:n.radius*.95,thickness:.75}),texture:"iceCrystal",blend:n.blend,style:t,softParticles:i,startLife:[.75*n.lifetime,1.45*n.lifetime],startSpeed:[.5*n.speed,1.8*n.speed],startSize:[.14*n.particleSize,.34*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(28),gravity:n.gravity*.35,rotationSpeed:[-2.5,2.5],sizeCurve:_e(1.1)});c.emitter.position.y=.75;let h=((m=n.extra)==null?void 0:m.phase)||"auto",d=0,u=0,f=h==="thaw"?"thaw":"freeze";return{systems:[c],meshes:[r],onTriggerPhase:_=>{h=_,d=u,(_==="freeze"||_==="thaw")&&(f=_)},getPhase:()=>f,onUpdate:(_,g,p)=>{u=g;const v=3.2/Math.max(.2,p.speed);let w=0;if(h==="auto"){const M=p.loop?g%v/v:Math.min(1,g/v);M<.52?(f="freeze",w=M/.52):(f="thaw",w=(M-.52)/.48)}else h==="freeze"?(f="freeze",w=Math.min(1,Math.max(0,(g-d)/(v*.5)))):(f="thaw",w=Math.min(1,Math.max(0,(g-d)/(v*.48))));for(let M=0;M<a.length;M++){const b=a[M],T=M/l*Math.PI*2,A=M===0?0:Math.cos(T)*p.radius*.45,R=M===0?0:Math.sin(T)*p.radius*.45,y=b.material;if(f==="freeze"){const S=Math.min(1,w*1.35);b.scale.set(.3+S*.7,.08+S*.92,.3+S*.7),b.position.set(A,0,R),y.opacity=p.opacity*(e?.88:.72)*(.35+S*.65)}else{const S=w,P=o[M],U=Math.max(.02,1-S*.92);b.scale.setScalar(U),b.position.set(A+P.x*S*.75,P.y*S*.45-S*S*.35,R+P.z*S*.75),y.opacity=p.opacity*(1-S)}}}}},rM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=1.65,r.rotation.z=.22;const a=new la(n.radius,(e?.028:.018)*n.particleSize,8,32);a.rotateX(Math.PI/2);const o=new pe({color:new st(n.secondaryColor),transparent:!0,opacity:n.opacity*.65,blending:e?he:ae,depthWrite:!1});r.add(new Nt(a,o));const l=on(Vn("star4",t)),c=4,h=[];for(let u=0;u<c;u++){const f=new _i(.34*n.particleSize,.34*n.particleSize),m=new pe({map:l,color:new st(n.color),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1,side:ce}),_=new Nt(f,m);r.add(_),h.push(_)}const d=at({duration:2.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.1}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.45*n.lifetime,.85*n.lifetime],startSpeed:[.05,.2],startSize:[.07*n.particleSize,.16*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.85,emissionRate:s(18),orbitSpeed:3.4*n.speed,sizeCurve:Ue(1,.05)});return d.emitter.position.y=1.65,d.emitter.rotation.x=-Math.PI/2,d.emitter.rotation.y=.22,{systems:[d],meshes:[r],onUpdate:(u,f,m)=>{for(let _=0;_<h.length;_++){const g=f*3.1*m.speed+_/c*Math.PI*2,p=h[_];p.position.set(Math.cos(g)*m.radius,Math.sin(g*2)*.06,Math.sin(g)*m.radius),p.rotation.z=f*3.5+_}}}},aM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{var p;const r=new Pe,a=new la(n.radius*.85,(e?.07:.045)*n.particleSize,10,32);a.rotateX(Math.PI/2);const o=new pe({color:new st(n.color),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1}),l=new Nt(a,o);r.add(l);const c=new yn(n.radius*.72,n.radius*.72,2,20,1,!0);c.translate(0,1,0);const h=new pe({color:new st(n.secondaryColor),transparent:!0,opacity:n.opacity*.25,blending:e?he:ae,depthWrite:!1,side:ce}),d=new Nt(c,h);r.add(d);const u=at({duration:3,looping:n.loop,shape:new qt({radius:n.radius*.8,thickness:.3}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.65*n.lifetime,1.25*n.lifetime],startSpeed:[.7*n.speed,1.8*n.speed],startSize:[.1*n.particleSize,.24*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(42),gravity:n.gravity,orbitSpeed:2.2*n.speed,sizeCurve:_e(1.1)});u.emitter.rotation.x=-Math.PI/2;let f=((p=n.extra)==null?void 0:p.phase)||"auto",m=0,_=0,g=f==="appear"?"appear":"vanish";return{systems:[u],meshes:[r],onTriggerPhase:v=>{f=v,m=_,(v==="vanish"||v==="appear")&&(g=v)},getPhase:()=>g,onUpdate:(v,w,M)=>{_=w;const b=3/Math.max(.2,M.speed);let T=0;if(f==="auto"){const A=M.loop?w%b/b:Math.min(1,w/b);A<.5?(g="vanish",T=A/.5):(g="appear",T=(A-.5)/.5)}else f==="vanish"?(g="vanish",T=Math.min(1,Math.max(0,(w-m)/(b*.5)))):(g="appear",T=Math.min(1,Math.max(0,(w-m)/(b*.5))));g==="vanish"?(l.position.y=.08+T*2.05,l.scale.setScalar(1-T*.35),d.scale.set(1,Math.max(.05,1-T),1),d.position.y=T*2,h.opacity=M.opacity*.32*(1-T)):(l.position.y=2.13-T*2.05,l.scale.setScalar(.65+T*.35),d.scale.set(1,Math.max(.05,T),1),d.position.y=0,h.opacity=M.opacity*.32*Math.sin(T*Math.PI)),l.rotation.z=w*2.8*M.speed,u.emitter.position.y=l.position.y}}},oM=({preset:n,style:t,budget:e})=>{const i=at({duration:4,looping:n.loop,shape:new qt({radius:n.radius,thickness:.95}),texture:"leaf",blend:"alpha",style:t,startLife:[2.2*n.lifetime,3.6*n.lifetime],startSpeed:[.15*n.speed,.45*n.speed],startSize:[.22*n.particleSize,.42*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:e(20),gravity:n.gravity,rotationSpeed:[-2.4,2.4],sizeCurve:_e(1.05),turbulence:{scale:[1.4,1,1.4],power:[.75,.15,.65]}});return i.emitter.position.y=3.1,i.emitter.rotation.x=Math.PI/2,{systems:[i]}},lM=({preset:n,style:t,budget:e})=>{const i=at({duration:4,looping:n.loop,shape:new xe({radius:n.radius*.75,thickness:.85}),texture:"dandelion",blend:"alpha",style:t,startLife:[2.5*n.lifetime,4*n.lifetime],startSpeed:[.2*n.speed,.55*n.speed],startSize:[.2*n.particleSize,.36*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:e(16),gravity:n.gravity,rotationSpeed:[-.8,.8],sizeCurve:_e(1.05),turbulence:{scale:[1.8,1.2,1.8],power:[.55,.25,.45]}});return i.emitter.position.y=.85,{systems:[i]}},cM=({preset:n,style:t,useSoftParticles:e,budget:i})=>{const s=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*.55,thickness:.6}),texture:"rainDrop",blend:"alpha",style:t,softParticles:e,startLife:[.75*n.lifetime,1.15*n.lifetime],startSpeed:[.6*n.speed,1.4*n.speed],startSize:[.22*n.particleSize,.45*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.88,emissionRate:i(44),gravity:n.gravity,sizeCurve:_e(1.1)});s.emitter.position.y=2.85,s.emitter.rotation.x=Math.PI/2;const r=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*1.1,thickness:.85}),texture:"smokeCloud",blend:"alpha",style:t,softParticles:e,startLife:[1*n.lifetime,1.8*n.lifetime],startSpeed:[.45*n.speed,1.1*n.speed],startSize:[.65*n.particleSize,1.35*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.68,emissionRate:i(26),gravity:.45,sizeCurve:Qe(.35,1.45)});return r.emitter.position.y=.12,r.emitter.rotation.x=-Math.PI/2,{systems:[s,r]}},hM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.85}),texture:e?"toonCircle":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[1.2*n.lifetime,2.4*n.lifetime],startSpeed:[.35*n.speed,.95*n.speed],startSize:[.08*n.particleSize,.18*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:s(30),gravity:n.gravity,sizeCurve:_e(1.05),turbulence:{scale:[1.8,1.4,1.8],power:[.65,.25,.65]}});return r.emitter.position.y=.25,r.emitter.rotation.x=-Math.PI/2,{systems:[r]}},dM=({preset:n,style:t,isCartoon:e,budget:i})=>{const s=new Pe,r=on(Vn("butterfly",t)),a=6,o=[];for(let c=0;c<a;c++){const h=new _i(.42*n.particleSize,.34*n.particleSize),d=new pe({map:r,color:new st(c%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity,depthWrite:!1,side:ce}),u=new Nt(h,d);s.add(u),o.push(u)}const l=at({duration:3.5,looping:n.loop,shape:new xe({radius:n.radius,thickness:.85}),texture:e?"toonStar4":"sparkDot",blend:e?"alpha":"additive",style:t,startLife:[1*n.lifetime,2*n.lifetime],startSpeed:[.08*n.speed,.25*n.speed],startSize:[.07*n.particleSize,.14*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity*.8,emissionRate:i(16),gravity:n.gravity,sizeCurve:_e(1)});return l.emitter.position.y=1.1,{systems:[l],meshes:[s],onUpdate:(c,h,d)=>{for(let u=0;u<o.length;u++){const f=u*1.15,m=h*(.85+u%3*.2)*d.speed+f,_=d.radius*(.45+u%3*.24),g=o[u];g.position.set(Math.cos(m)*_,.85+Math.sin(m*2.1+f)*.42,Math.sin(m)*_),g.rotation.y=-m;const p=.45+Math.abs(Math.sin(h*11*d.speed+f))*.65;g.scale.set(p,1,1)}}}},uM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe,a=5,o=[];for(let c=0;c<a;c++){const h=new Pe,d=new _i(1.15*n.particleSize,.09*n.particleSize);d.translate(-.55*n.particleSize,0,0);const u=new pe({color:new st(c%2===0?n.color:n.secondaryColor),transparent:!0,opacity:n.opacity,blending:e?he:ae,depthWrite:!1,side:ce}),f=new Nt(d,u),m=new On(.07*n.particleSize,10,8),_=new pe({color:16777215});h.add(f,new Nt(m,_)),h.rotation.z=-Math.PI*.3,r.add(h),o.push(h)}const l=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius,thickness:.9}),texture:e?"toonStar4":"star4",blend:n.blend,style:t,softParticles:i,startLife:[.65*n.lifetime,1.3*n.lifetime],startSpeed:[1.8*n.speed,3.2*n.speed],startSize:[.1*n.particleSize,.24*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(34),gravity:n.gravity,sizeCurve:Ue(1.1,.05)});return l.emitter.position.set(-1.1,3,0),l.emitter.rotation.z=-Math.PI*.3,{systems:[l],meshes:[r],onUpdate:(c,h,d)=>{for(let u=0;u<o.length;u++){const f=(1.1+u*.22)/Math.max(.2,d.speed),m=(h+u*.45)%f/f,_=-1.8+u%3*.95,g=u*1.37%2.4-1.2,p=o[u];p.position.set(_+m*2.8,3.4-m*3.1,g),p.scale.setScalar(Math.sin(m*Math.PI))}}}},fM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=at({duration:2.4,looping:n.loop,shape:new xe({radius:n.radius*.3,thickness:1}),texture:e?"toonStar4":"sparkDot",blend:n.blend,style:t,softParticles:i,startLife:[.9*n.lifetime,1.55*n.lifetime],startSpeed:[1.8*n.speed,3.8*n.speed],startSize:[.12*n.particleSize,.28*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:.1,count:new Ot(Math.max(12,Math.round(s(46)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,sizeCurve:Ue(1.15,.05)});r.emitter.position.set(0,2.05,0);const a=at({duration:2.4,looping:n.loop,shape:new xe({radius:n.radius*.25,thickness:1}),texture:e?"toonCircle":"star4",blend:n.blend,style:t,softParticles:i,startLife:[.85*n.lifetime,1.45*n.lifetime],startSpeed:[1.6*n.speed,3.4*n.speed],startSize:[.12*n.particleSize,.26*n.particleSize],colorA:"#78e8ff",colorB:n.secondaryColor,opacity:n.opacity,emissionRate:0,bursts:[{time:1.05,count:new Ot(Math.max(10,Math.round(s(36)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,sizeCurve:Ue(1.1,.05)});return a.emitter.position.set(.65,2.35,-.35),{systems:[r,a]}},pM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new _i(n.radius*2.2,.72*n.particleSize,24,2);r.rotateX(-Math.PI/2);const a=new Ce({transparent:!0,depthWrite:!1,side:ce,uniforms:{uColorA:{value:new st(n.color)},uColorB:{value:new st(n.secondaryColor)},uOpacity:{value:n.opacity},uTime:{value:0},uCartoon:{value:e?1:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.y += sin(p.x * 3.0 + uTime * 2.6) * 0.04;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uCartoon;
      varying vec2 vUv;
      void main() {
        float crest = sin(vUv.x * 18.0 + uTime * 2.2) * 0.08;
        float dist = abs(vUv.y - 0.5 + crest) * 2.0;
        float a = clamp(1.0 - dist, 0.0, 1.0);
        if (a <= 0.05) discard;
        if (uCartoon > 0.5) {
          float hard = step(0.28, a);
          vec3 col = mix(uColorB, uColorA, step(0.56, a));
          gl_FragColor = vec4(col, hard * uOpacity);
        } else {
          vec3 col = mix(uColorB, uColorA, smoothstep(0.2, 0.85, a));
          gl_FragColor = vec4(col, a * uOpacity);
        }
      }
    `}),o=new Nt(r,a);o.position.y=.06;const l=at({duration:3.5,looping:n.loop,shape:new qt({radius:n.radius*.9,thickness:.4}),texture:"bubble",blend:"alpha",style:t,softParticles:i,startLife:[.9*n.lifetime,1.8*n.lifetime],startSpeed:[.2*n.speed,.65*n.speed],startSize:[.16*n.particleSize,.38*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:s(32),gravity:n.gravity,sizeCurve:Qe(.3,1.3)});return l.emitter.position.y=.1,l.emitter.rotation.x=-Math.PI/2,{systems:[l],meshes:[o],onUpdate:(c,h,d)=>{a.uniforms.uTime.value=h*d.speed,o.position.z=Math.sin(h*1.4*d.speed)*.45,l.emitter.position.z=o.position.z}}},mM=({preset:n,style:t,isCartoon:e,budget:i})=>{const s=at({duration:2.2,looping:n.loop,shape:new Ge({radius:n.radius*.35,angle:.48}),texture:"coin",blend:"alpha",style:t,startLife:[1*n.lifetime,1.65*n.lifetime],startSpeed:[3.2*n.speed,5.4*n.speed],startSize:[.22*n.particleSize,.36*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:i(28),gravity:n.gravity,rotationSpeed:[-6.5,6.5],sizeCurve:_e(1.05)});s.emitter.position.y=.2,s.emitter.rotation.x=-Math.PI/2;const r=at({duration:2.2,looping:n.loop,shape:new Ge({radius:n.radius*.45,angle:.6}),texture:e?"toonStar4":"star4",blend:e?"alpha":"additive",style:t,startLife:[.45*n.lifetime,.9*n.lifetime],startSpeed:[1.8*n.speed,3.6*n.speed],startSize:[.12*n.particleSize,.26*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:i(18),gravity:n.gravity*.3,sizeCurve:Ue(1.1,.05)});return r.emitter.position.y=.25,r.emitter.rotation.x=-Math.PI/2,{systems:[s,r]}},gM=({preset:n,style:t,isCartoon:e,useSoftParticles:i,budget:s})=>{const r=new Pe;r.position.y=.35;const a=new yn(n.radius*1.45,n.radius*.38,2.45,e?10:28,1,!0);a.translate(0,1.22,0);const o=new pe({color:new st(n.color),transparent:!0,opacity:n.opacity*(e?.45:.32),blending:e?he:ae,depthWrite:!1,side:ce}),l=new Nt(a,o);r.add(l);const c=at({duration:2.8,looping:n.loop,shape:new Ge({radius:n.radius*.45,angle:.55}),texture:e?"toonStar4":"star4",blend:n.blend,style:t,softParticles:i,startLife:[.9*n.lifetime,1.7*n.lifetime],startSpeed:[.9*n.speed,2.2*n.speed],startSize:[.16*n.particleSize,.36*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity,emissionRate:s(32),gravity:n.gravity,orbitSpeed:1.2*n.speed,sizeCurve:_e(1.2)});return c.emitter.position.y=.35,c.emitter.rotation.x=-Math.PI/2,{systems:[c],meshes:[r],sprites:e?[{spriteId:"sparkle_burst",orientation:"billboard",size:2,offsetY:1.15,tintByPrimary:!0,searchDirs:["sprites/handdrawn","sprites"],overrideBlend:"alpha",overrideLoop:n.loop}]:void 0,onUpdate:(h,d,u)=>{const f=.85+Math.sin(d*3*u.speed)*.16;l.scale.set(f,1,f),r.rotation.y=d*.6*u.speed}}},_M=({preset:n,style:t,isCartoon:e,budget:i})=>{const s=at({duration:2.6,looping:n.loop,shape:new Ge({radius:n.radius*.45,angle:.72}),texture:"confetti",blend:"alpha",style:t,startLife:[1.3*n.lifetime,2.3*n.lifetime],startSpeed:[2.6*n.speed,4.8*n.speed],startSize:[.16*n.particleSize,.32*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.color,colorB:"#ffe156",opacity:n.opacity,emissionRate:0,bursts:[{time:0,count:new Ot(Math.max(12,Math.round(i(40)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,rotationSpeed:[-7,7],sizeCurve:_e(1.05),turbulence:{scale:[1.6,1.2,1.6],power:[.85,.25,.85]}});s.emitter.position.y=.35,s.emitter.rotation.x=-Math.PI/2;const r=at({duration:2.6,looping:n.loop,shape:new Ge({radius:n.radius*.45,angle:.72}),texture:e?"toonStar4":"confetti",blend:"alpha",style:t,startLife:[1.3*n.lifetime,2.2*n.lifetime],startSpeed:[2.4*n.speed,4.5*n.speed],startSize:[.16*n.particleSize,.3*n.particleSize],startRotation:[0,Math.PI*2],colorA:n.secondaryColor,colorB:"#8aff80",opacity:n.opacity,emissionRate:0,bursts:[{time:.08,count:new Ot(Math.max(10,Math.round(i(32)))),cycle:1,interval:.01,probability:1}],gravity:n.gravity,rotationSpeed:[-6,6],sizeCurve:_e(1.05),turbulence:{scale:[1.6,1.2,1.6],power:[.85,.25,.85]}});return r.emitter.position.y=.35,r.emitter.rotation.x=-Math.PI/2,{systems:[s,r]}},yM=({preset:n,style:t,isCartoon:e,budget:i})=>{const s=at({duration:2.8,looping:n.loop,shape:new qt({radius:n.radius,thickness:.85}),texture:"heart",blend:"alpha",style:t,startLife:[1.4*n.lifetime,2.4*n.lifetime],startSpeed:[.35*n.speed,.85*n.speed],startSize:[.24*n.particleSize,.44*n.particleSize],colorA:n.color,colorB:n.secondaryColor,opacity:n.opacity,emissionRate:i(20),gravity:n.gravity,sizeCurve:_e(1.15),turbulence:{scale:[1.4,1,1.4],power:[.45,.12,.45]}});s.emitter.position.y=.35,s.emitter.rotation.x=-Math.PI/2;const r=at({duration:2.8,looping:n.loop,shape:new xe({radius:n.radius*.9,thickness:.8}),texture:e?"toonStar4":"star4",blend:e?"alpha":"additive",style:t,startLife:[.7*n.lifetime,1.4*n.lifetime],startSpeed:[.2*n.speed,.55*n.speed],startSize:[.1*n.particleSize,.2*n.particleSize],colorA:n.secondaryColor,colorB:n.color,opacity:n.opacity*.85,emissionRate:i(14),gravity:n.gravity*.6,sizeCurve:Ue(1.05,.05)});return r.emitter.position.y=.8,{systems:[s,r]}},vM={sword_slash_trail:BS,hit_sparks:kS,explosion:VS,projectile_trail:GS,cross_slash:HS,crit_flash:WS,magic_aura:mS,portal:gS,healing_motes:_S,starburst:yS,wish_lantern:vS,energy_shield:jS,black_hole:QS,elemental_orb:eM,orbiting_runes:iM,revive_pillar:nM,freeze_thaw:sM,dizzy_stars:rM,teleport_phase:aM,fire:xS,smoke:SS,water_splash:MS,lightning:bS,ice_crystal:wS,tornado:XS,poison_mist:qS,rock_shatter:YS,lava_eruption:JS,sandstorm:$S,bubbles:ZS,acid_splash:KS,sakura_petals:ES,fireflies:TS,rain:AS,snow:CS,cloud_mist:PS,stardust_trail:RS,ambient_dust:DS,aurora_ribbon:LS,falling_leaves:oM,dandelion_seeds:lM,waterfall_mist:cM,campfire_embers:hM,butterflies:dM,meteor_shower:uM,fireworks:fM,ocean_foam:pM,click_ripple:IS,place_dust_stars:US,level_up_pillar:zS,collect_fly_ui:NS,merge_shockwave:FS,coin_fountain:mM,treasure_chest_glow:gM,achievement_confetti:_M,floating_hearts:yM},lf=new Zx((n,t)=>xM(n,t),12);function xM(n,t){const e=vM[n];if(!e)throw new Error(`Unknown effect name: "${n}"`);return new fS(n,e,t)}function So(n,t){return lf.acquire(n,t)}function Do(n){return lf.release(n)}const so={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class hr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SM=new Ao(-1,1,1,-1,0,1);class MM extends ze{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const bM=new MM;class vh{constructor(t){this._mesh=new Nt(bM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,SM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class cf extends hr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Lr.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vh(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class su extends hr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class wM extends hr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class EM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new _t);this._width=i.width,this._height=i.height,e=new si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cf(so),this.copyPass.material.blending=tn,this.clock=new am}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}su!==void 0&&(a instanceof su?i=!0:a instanceof wM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class TM extends hr{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new st}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const AM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ir extends hr{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new st(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new si(r,a,{type:mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new si(r,a,{type:mi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new si(r,a,{type:mi});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=AM;this.highPassUniforms=Lr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Lr.clone(so.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,premultipliedAlpha:!0,blending:ae,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new st,this._oldClearAlpha=1,this._basic=new pe,this._fsQuad=new vh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ir.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(i*i))/i);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ir.BlurDirectionX=new _t(1,0);ir.BlurDirectionY=new _t(0,1);const Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class CM extends hr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Lr.clone(Ya.uniforms),this.material=new Ou({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new vh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$c?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const PM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uStrength:{value:0},uCenter:{value:new _t(.5,.5)},uRadius:{value:.24}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uStrength;
    uniform vec2 uCenter;
    uniform float uRadius;
    varying vec2 vUv;

    void main() {
      vec2 delta = vUv - uCenter;
      float dist = length(delta);
      float mask = smoothstep(uRadius, 0.0, dist) * uStrength;
      if (mask <= 0.0001) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      float waveX = sin(vUv.y * 42.0 - uTime * 6.5) * 0.0055 * mask;
      float waveY = cos(vUv.x * 36.0 - uTime * 5.2) * 0.0045 * mask;
      vec2 uv = clamp(vUv + vec2(waveX, waveY), vec2(0.001), vec2(0.999));
      gl_FragColor = texture2D(tDiffuse, uv);
    }
  `};function Al(n,t){return{width:Math.max(1,Math.floor(n/2)),height:Math.max(1,Math.floor(t/2))}}function RM(n){const t=n.enabled&&n.quality==="high"&&n.style==="realistic";return{enabled:n.enabled,active:t,bloomActive:t,heatDistortionActive:t&&n.heatRequested,softParticlesActive:t}}class DM{constructor(t){ft(this,"renderer");ft(this,"scene");ft(this,"camera");ft(this,"manager");ft(this,"composer");ft(this,"renderTarget");ft(this,"depthTarget");ft(this,"bloomPass");ft(this,"heatPass");ft(this,"enabled");ft(this,"quality","high");ft(this,"style","realistic");ft(this,"heatRequested",!1);ft(this,"heatBaseStrength");ft(this,"elapsed",0);this.renderer=t.renderer,this.scene=t.scene,this.camera=t.camera,this.manager=t.manager??null,this.enabled=t.enabled??!0,this.heatBaseStrength=t.heatDistortionStrength??.65;const e=Math.max(1,t.width),i=Math.max(1,t.height);this.depthTarget=new si(e,i,{minFilter:We,magFilter:We}),this.depthTarget.depthTexture=new Js(e,i),this.depthTarget.depthTexture.type=Hs,this.renderTarget=new si(e,i,{type:mi,samples:0}),this.composer=new EM(this.renderer,this.renderTarget);const s=new TM(this.scene,this.camera),r=Al(e,i);this.bloomPass=new ir(new _t(r.width,r.height),t.bloomStrength??.45,t.bloomRadius??.52,t.bloomThreshold??.58);const a=this.bloomPass.setSize.bind(this.bloomPass);this.bloomPass.setSize=(o,l)=>{const c=this.renderer.getPixelRatio()||1,h=Al(o/c,l/c);this.bloomPass.resolution.set(h.width,h.height),a(h.width,h.height)},this.heatPass=new cf(PM),this.composer.addPass(s),this.composer.addPass(this.bloomPass),this.composer.addPass(this.heatPass),this.composer.addPass(new CM),this.syncManagerDepth()}setEnabled(t){this.enabled=t,this.syncManagerDepth()}setQuality(t){this.quality=t,this.syncManagerDepth()}setStyle(t){this.style=t,this.syncManagerDepth()}setHeatDistortionActive(t,e){this.heatRequested=t,e&&this.heatPass.uniforms.uCenter.value.set(e[0],e[1])}setSize(t,e){const i=Math.max(1,t),s=Math.max(1,e);this.depthTarget.setSize(i,s),this.composer.setSize(i,s);const r=Al(i,s);this.bloomPass.resolution.set(r.width,r.height)}getBloomResolution(){return{width:this.bloomPass.resolution.x,height:this.bloomPass.resolution.y}}getState(){return RM({enabled:this.enabled,quality:this.quality,style:this.style,heatRequested:this.heatRequested})}syncManagerDepth(){if(!this.manager)return;const t=this.getState();this.manager.setDepthTexture(t.softParticlesActive?this.depthTarget.depthTexture:null)}render(t){this.elapsed+=t;const e=this.getState();if(!e.active){this.renderer.render(this.scene,this.camera);return}if(this.manager&&e.softParticlesActive){const i=this.manager.batchRenderer.visible;this.manager.batchRenderer.visible=!1,this.renderer.setRenderTarget(this.depthTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.manager.batchRenderer.visible=i}this.bloomPass.enabled=e.bloomActive,this.heatPass.enabled=e.heatDistortionActive,this.heatPass.uniforms.uTime.value=this.elapsed,this.heatPass.uniforms.uStrength.value=e.heatDistortionActive?this.heatBaseStrength:0,this.composer.render(t)}dispose(){this.manager&&this.manager.setDepthTexture(null),this.bloomPass.dispose(),this.depthTarget.dispose(),this.renderTarget.dispose(),this.composer.dispose()}}function LM(){const n=new Pe;n.name="simple_floating_island";const t=new tm(14478335,3885160,1.15);n.add(t);const e=new nm(16773590,1);e.position.set(5,9,6),n.add(e);const i=new yn(3.4,3.1,.42,24),s=new jn({color:7260562,roughness:.85,metalness:.05,flatShading:!0}),r=new Nt(i,s);r.position.y=-.21,n.add(r);const a=new rr(3.05,2.5,10);a.rotateX(Math.PI);const o=new jn({color:8088973,roughness:.92,metalness:.05,flatShading:!0}),l=new Nt(a,o);l.position.y=-1.65,n.add(l);const c=[],h=[[4.4,-.3,-1.2,.55],[-4.1,.25,-1.8,.42]];for(const[y,S,P,U]of h){const F=new ch(U,0),k=new Nt(F,o);k.position.set(y,S,P),n.add(k),c.push(k)}const d=new jn({color:10187350,roughness:.9,flatShading:!0}),u=new jn({color:10018992,roughness:.8,flatShading:!0}),f=new jn({color:16758741,roughness:.8,flatShading:!0}),m=[[-2.4,-1.6,!0],[2.3,-1.8,!1]];for(const[y,S,P]of m){const U=new Pe,F=new Nt(new yn(.09,.13,.65,7),d);F.position.y=.32;const k=new Nt(new hh(.52,1),P?f:u);k.position.y=.88,U.add(F,k),U.position.set(y,0,S),n.add(U)}const _=new Eo(3.35,32);_.rotateX(-Math.PI/2);const g=new pe({visible:!1}),p=new Nt(_,g);p.position.y=.01,n.add(p);const v=320,w=new Float32Array(v*3),M=new Float32Array(v*3),b=[new st(16774348),new st(13428735),new st(16766699)];for(let y=0;y<v;y++){const S=18+Math.random()*24,P=Math.random()*Math.PI*2,U=Math.acos(2*Math.random()-1);w[y*3]=S*Math.sin(U)*Math.cos(P),w[y*3+1]=S*Math.cos(U),w[y*3+2]=S*Math.sin(U)*Math.sin(P);const F=b[y%b.length];M[y*3]=F.r,M[y*3+1]=F.g,M[y*3+2]=F.b}const T=new ze;T.setAttribute("position",new ri(w,3)),T.setAttribute("color",new ri(M,3));const A=new Nu({size:.24,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1}),R=new Cc(T,A);return n.add(R),{group:n,groundPlane:p,stars:R,update(y,S){R.rotation.y+=y*.015,c[0].position.y=-.3+Math.sin(S*1.1)*.14,c[1].position.y=.25+Math.cos(S*.9)*.16},setVisible(y){n.visible=y},dispose(){n.traverse(y=>{(y instanceof Nt||y instanceof Cc)&&(y.geometry.dispose(),Array.isArray(y.material)?y.material.forEach(S=>S.dispose()):y.material.dispose())})}}}function IM(n){const t=/Android|iPhone|iPad|iPod|Mobile|Windows Phone|HarmonyOS/i.test(n.userAgent),e=n.maxTouchPoints>0&&Math.min(n.width,n.height)<=768;return t||e||n.coarsePointer}function UM(n,t){const e=new URLSearchParams(n).get("quality");return e==="high"||e==="low"?e:t?"low":"high"}var ru=["sprites/fire.json","sprites/fire.png","sprites/handdrawn/lightning.json","sprites/handdrawn/lightning.png","sprites/handdrawn/magic_aura.json","sprites/handdrawn/magic_aura.png","sprites/handdrawn/shockwave.json","sprites/handdrawn/shockwave.png","sprites/handdrawn/sparkle_burst.json","sprites/handdrawn/sparkle_burst.png","sprites/heal_sparkles.json","sprites/heal_sparkles.png","sprites/levelup_pillar.json","sprites/levelup_pillar.png","sprites/lightning.json","sprites/lightning.png","sprites/magic_aura.json","sprites/magic_aura.png","sprites/sakura_petals.json","sprites/sakura_petals.png","sprites/shockwave.json","sprites/shockwave.png","sprites/smoke_puff.json","sprites/smoke_puff.png","sprites/sparkle_burst.json","sprites/sparkle_burst.png","sprites/sprites.json","sprites/water_splash.json","sprites/water_splash.png"];const ds=new URLSearchParams(window.location.search);ds.get("ui")==="0"&&document.body.classList.add("hide-ui");const zM=new URL("./",document.baseURI);iS("./");document.querySelectorAll("[data-asset-link]").forEach(n=>{n.href=new URL(n.dataset.assetLink,zM).href});var du;const xh=IM({userAgent:navigator.userAgent,maxTouchPoints:navigator.maxTouchPoints||0,width:window.innerWidth,height:window.innerHeight,coarsePointer:((du=window.matchMedia)==null?void 0:du.call(window,"(pointer: coarse)").matches)??!1}),nr=xh||window.innerWidth<=720;document.body.classList.toggle("mobile-layout",nr);if(nr){const n=document.getElementById("sidebar"),t=document.getElementById("hud-stats");document.getElementById("app").appendChild(t);const e=document.createElement("button");e.id="mobile-menu-toggle",e.className="btn",e.type="button",e.setAttribute("aria-controls","sidebar"),e.setAttribute("aria-expanded","false"),e.textContent="效果菜单",n.classList.add("mobile-collapsed"),e.addEventListener("click",()=>{const i=n.classList.toggle("mobile-collapsed");e.setAttribute("aria-expanded",String(!i)),e.textContent=i?"效果菜单":"收起菜单",!i&&typeof Ae<"u"&&Ae.close(),i||document.body.classList.remove("gui-open")}),document.getElementById("app").appendChild(e)}typeof ru<"u"&&Ro().setKnownFiles(ru);const NM=document.getElementById("vfx-canvas"),ln=new rv({canvas:NM,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});ln.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ln.setSize(window.innerWidth,window.innerHeight);ln.outputColorSpace=ci;const Mn=new Op,FM=new st(1120040),hf=new st(791334);Mn.background=hf;const Ki=new wi(46,window.innerWidth/window.innerHeight,.1,120);Ki.position.set(0,3.6,6.8);if(nr&&Ki.aspect<1){const n=new L(0,.9,0),t=Math.min(2.2,.95/Ki.aspect);Ki.position.copy(n.clone().add(Ki.position.clone().sub(n).multiplyScalar(t)))}const us=new ov(Ki,ln.domElement);us.enableDamping=!0;us.dampingFactor=.08;us.target.set(0,.9,0);us.minDistance=2.4;us.maxDistance=18;us.update();const Bs=LM();Mn.add(Bs.group);const df=UM(window.location.search,xh),Sh=ds.get("style")==="cartoon"?"cartoon":"realistic",uf=ds.get("post")!=="0";tf(Sh);const Xe=new xo({quality:df,maxTotalParticles:2e3,lowQualityMaxParticles:550,autoDowngrade:!1});$x(Xe);Xe.attachToScene(Mn);const ji=new DM({renderer:ln,scene:Mn,camera:Ki,manager:Xe,width:window.innerWidth,height:window.innerHeight,enabled:uf,bloomStrength:.42,bloomRadius:.5,bloomThreshold:.6,heatDistortionStrength:.65});ji.setQuality(df);ji.setStyle(Sh);let ki=Sh,kn=uf,kc="handdrawn_first",cs=ds.get("category")||"magic";cs in ef||(cs="magic");let Le=ds.get("effect")||"magic_aura";Le in Ri?cs=Ri[Le].category:Le="magic_aura";let ht=null,re=yh(Le,ki),Mo=ds.get("bg")==="solid"?"solid":"island",di=ds.get("stress")==="1",sr=[];const Tr=[],OM=document.getElementById("stat-fps"),BM=document.getElementById("stat-particles"),ff=document.getElementById("stat-cap"),au=document.getElementById("cat-tabs"),ou=document.getElementById("effect-list"),pf=document.getElementById("btn-style"),mf=document.getElementById("btn-post"),kM=document.getElementById("btn-play"),VM=document.getElementById("btn-stop"),gf=document.getElementById("btn-quality"),_f=document.getElementById("btn-bg"),Mh=document.getElementById("btn-stress"),GM=document.getElementById("btn-bake"),HM=document.getElementById("btn-export-preset"),WM=document.getElementById("btn-import-file"),XM=document.getElementById("btn-import-paste"),ro=document.getElementById("file-import-input"),Cl=document.getElementById("toast");let Pl=null;function Vi(n){Cl.textContent=n,Cl.hidden=!1,Pl!==null&&window.clearTimeout(Pl),Pl=window.setTimeout(()=>{Cl.hidden=!0},2400)}function sn(){const n=di?ki:re.style;ji.setEnabled(kn),ji.setQuality(Xe.quality),ji.setStyle(n);const t=di?n==="realistic":!!Ri[Le].heatDistortion;ji.setHeatDistortionActive(t),mf.textContent=kn?"后处理: 开":"后处理: 关",pf.textContent=ki==="realistic"?"风格: Realistic":"风格: Cartoon"}const qM=document.getElementById("gui-host"),Ae=new fh({container:qM,title:nr?"参数":"效果参数 (Preset)",width:nr?112:256});if(nr){Ae.close();const n=()=>{const t=!Ae._closed;if(document.body.classList.toggle("gui-open",t),t){document.getElementById("sidebar").classList.add("mobile-collapsed");const i=document.getElementById("mobile-menu-toggle");i==null||i.setAttribute("aria-expanded","false"),i&&(i.textContent="效果菜单")}};new MutationObserver(n).observe(Ae.$title,{attributes:!0,attributeFilter:["aria-expanded"]})}let Qi=!1;const Ja={spritePriority:kc,postProcess:kn};function Lo(){var t,e,i;for(const s of[...Ae.controllersRecursive()])s.destroy();Ja.spritePriority=kc,Ja.postProcess=kn;const n=()=>{Qi||!ht||(ht.updateParams({...re}),sn())};if(Ae.add(re,"style",["realistic","cartoon"]).name("单效果风格").onChange(s=>{Qi||!ht||(ht.setStyle(s),re=ht.getPreset(),sn(),Qi=!0,Lo(),Qi=!1)}),Ae.add(Ja,"spritePriority",{"手绘优先 (handdrawn)":"handdrawn_first","仅 vinish 原版":"vinish_only"}).name("卡通精灵目录").onChange(s=>{kc=s,of(s==="handdrawn_first"?["sprites/handdrawn","sprites"]:["sprites"]),ht&&ht.updateParams({...re}),Vi(s==="handdrawn_first"?"目录优先级: handdrawn → sprites":"目录优先级: 仅 sprites (vinish)")}),Ae.add(Ja,"postProcess").name("后处理 (Bloom+扭曲)").onChange(s=>{kn=s,sn()}),Ae.addColor(re,"color").name("主色").onChange(n),Ae.addColor(re,"secondaryColor").name("副色").onChange(n),Ae.add(re,"scale",.2,3,.05).name("整体缩放").onChange(n),Ae.add(re,"intensity",.2,3,.05).name("发射强度").onChange(n),Ae.add(re,"speed",.2,3,.05).name("速度倍率").onChange(n),Ae.add(re,"lifetime",.3,3,.05).name("生命周期").onChange(n),Ae.add(re,"particleSize",.3,2.5,.05).name("粒子尺寸").onChange(n),Ae.add(re,"opacity",.1,1,.02).name("透明度").onChange(n),Ae.add(re,"radius",.1,5,.05).name("发射半径").onChange(n),Ae.add(re,"gravity",-8,4,.05).name("重力/浮力").onChange(n),Ae.add(re,"loop").name("循环播放").onChange(n),Ae.add(re,"blend",["additive","alpha"]).name("混合模式").onChange(n),Le==="energy_shield"){const s={triggerHit:()=>{var o;const r=Math.random()*Math.PI*2,a=(Math.random()-.3)*.8;(o=ht==null?void 0:ht.hit)==null||o.call(ht,[Math.cos(r),1.05+a,Math.sin(r)]),Vi("已触发能量护盾受击涟漪")}};Ae.add(s,"triggerHit").name("⚡ 触发受击涟漪")}else if(Le==="elemental_orb"){const s={elementType:((t=re.extra)==null?void 0:t.elementType)||"fire"};Ae.add(s,"elementType",["fire","ice","lightning","poison"]).name("元素类型").onChange(r=>{var a;(a=ht==null?void 0:ht.setElementType)==null||a.call(ht,r),ht&&(re=ht.getPreset())})}else if(Le==="freeze_thaw"){const s={phase:((e=re.extra)==null?void 0:e.phase)||"auto"};Ae.add(s,"phase",["auto","freeze","thaw"]).name("冰冻/解冻阶段").onChange(r=>{var a;(a=ht==null?void 0:ht.triggerPhase)==null||a.call(ht,r),ht&&(re=ht.getPreset())})}else if(Le==="teleport_phase"){const s={phase:((i=re.extra)==null?void 0:i.phase)||"auto"};Ae.add(s,"phase",["auto","vanish","appear"]).name("传送阶段").onChange(r=>{var a;(a=ht==null?void 0:ht.triggerPhase)==null||a.call(ht,r),ht&&(re=ht.getPreset())})}}function yf(){for(const n of sr)n.root.parent&&n.root.parent.remove(n.root),Do(n);sr=[]}function fs(n,t){di&&(di=!1,Mh.classList.remove("active"),yf()),ht&&(ht.root.parent&&ht.root.parent.remove(ht.root),Do(ht),ht=null),Le=n,cs=Ri[n].category,re=t?{...t}:yh(n,ki),ht=So(n,{...re,position:[0,0,0],manager:Xe}),Mn.add(ht.root),sn(),Eh(),Th(),Qi=!0,Lo(),Qi=!1}function vf(n){if(ki=n,tf(n),di)for(const t of sr)t.setStyle(n);else ht&&(ht.setStyle(n),re=ht.getPreset(),Qi=!0,Lo(),Qi=!1);sn(),Vi(`已切换全局风格：${n==="realistic"?"Realistic（逼真）":"Cartoon（卡通）"}`)}function ia(n){if(di=n,Mh.classList.toggle("active",n),ht&&(ht.root.parent&&ht.root.parent.remove(ht.root),Do(ht),ht=null),yf(),!n){fs(Le);return}const t=Fc.length,e=[10,14,16,Math.max(1,t-40)],i=[1.05,1.9,2.75,3.55];let s=0;for(let r=0;r<e.length;r++){const a=Math.min(e[r],t-s),o=i[r];for(let l=0;l<a;l++){const c=Fc[s++],h=l/Math.max(1,a)*Math.PI*2+r*.25,d=Math.cos(h)*o,u=Math.sin(h)*o,f=So(c,{style:ki,position:[d,0,u],scale:.55,loop:!0,manager:Xe});Mn.add(f.root),sr.push(f)}}sn(),Vi(`已开启全效果同屏压力场景（${t} 个效果 · ${ki} · ${Xe.quality}）`)}function bh(){const n=Mo==="island";Bs.setVisible(n),Mn.background=n?hf:FM,_f.textContent=n?"场景: 浮岛":"场景: 纯色"}function wh(){gf.textContent=Xe.quality==="high"?"画质: High":"画质: Low",ff.textContent=String(Xe.maxParticles)}function Eh(){au.innerHTML="";const n=["magic","elemental","ambient","feedback"];for(const t of n){const e=document.createElement("button");e.className="cat-tab"+(t===cs?" active":""),e.textContent=ef[t],e.onclick=()=>{cs=t;const i=nf(t);i.length>0&&Ri[Le].category!==t?fs(i[0].name):(Eh(),Th())},au.appendChild(e)}}function Th(){ou.innerHTML="";const n=nf(cs);for(const t of n){const e=document.createElement("button");e.className="effect-item"+(t.name===Le&&!di?" active":""),e.innerHTML=`<div class="eff-name">${t.label}</div><div class="eff-desc">${t.description}</div>`,e.onclick=()=>fs(t.name),ou.appendChild(e)}}pf.onclick=()=>{vf(ki==="realistic"?"cartoon":"realistic")};mf.onclick=()=>{kn=!kn,sn(),Qi=!0,Lo(),Qi=!1};kM.onclick=()=>{if(di)for(const n of sr)n.play();else ht==null||ht.play()};VM.onclick=()=>{if(di)for(const n of sr)n.stop({graceful:!0});else ht==null||ht.stop({graceful:!0})};gf.onclick=()=>{const n=Xe.quality==="high"?"low":"high";Xe.setQuality(n),wh(),sn(),di?ia(!0):ht&&ht.updateParams({...re}),Vi(`已切换至 ${n.toUpperCase()} 画质档（上限 ${Xe.maxParticles} 粒子）`)};_f.onclick=()=>{Mo=Mo==="island"?"solid":"island",bh()};Mh.onclick=()=>{ia(!di)};function xf(n,t,e="application/json"){const i=new Blob([t],{type:e}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=n,r.click(),URL.revokeObjectURL(s)}HM.onclick=()=>{const n=sf(Le,re);xf(`${Le}-preset.json`,n),Vi(`已导出 ${Le}-preset.json`)};WM.onclick=()=>ro.click();ro.onchange=async()=>{var t;const n=(t=ro.files)==null?void 0:t[0];if(n)try{const e=await n.text(),i=rf(e,Le);fs(i.effect,i.preset),Vi(`已导入 Preset：${Ri[i.effect].label}`)}catch(e){Vi(`Preset 解析失败：${e.message}`)}finally{ro.value=""}};const Ah=document.getElementById("paste-modal"),Sf=document.getElementById("paste-textarea");document.getElementById("paste-close").onclick=()=>{Ah.hidden=!0};XM.onclick=()=>{Sf.value=sf(Le,re),Ah.hidden=!1};document.getElementById("btn-paste-apply").onclick=()=>{try{const n=rf(Sf.value,Le);fs(n.effect,n.preset),Ah.hidden=!0,Vi(`已应用粘贴的 Preset：${Ri[n.effect].label}`)}catch(n){Vi(`JSON 格式错误：${n.message}`)}};const Ch=document.getElementById("bake-modal"),br=document.getElementById("bake-preview-canvas"),YM=document.getElementById("bake-sheet-img"),JM=document.getElementById("bake-meta"),$M=document.getElementById("bake-title");let ns=null,Ar=null,ao=null;document.getElementById("bake-close").onclick=()=>{Ch.hidden=!0,Ar=null};document.getElementById("btn-dl-png").onclick=()=>{if(!ns)return;const n=document.createElement("a");n.href=ns.pngDataUrl,n.download=ns.metadata.image,n.click()};document.getElementById("btn-dl-json").onclick=()=>{ns&&xf(`${ns.metadata.effectName}_baked.json`,JSON.stringify(ns.metadata,null,2))};function Mf(){if(!ht)return null;const n=Bs.group.visible;Bs.setVisible(!1);try{const t=new wi(42,1,.1,60);t.position.set(0,2,4),t.lookAt(0,.7,0);const e=dS({effectName:Le,effect:ht,manager:Xe,scene:Mn,camera:t,renderer:ln,frames:16,frameWidth:128,frameHeight:128,fps:16,loop:re.loop,blend:re.blend});ns=e,$M.textContent=`Canvas 2D 烘焙预览 — ${Ri[Le].label} (${re.style})`,YM.src=e.pngDataUrl,JM.textContent=`尺寸 ${e.metadata.width}×${e.metadata.height}px · ${e.metadata.cols}×${e.metadata.rows} 网格（${e.metadata.frames} 帧 @ ${e.metadata.fps}fps · ${e.metadata.blend}）`;const i=new Image;return i.src=e.pngDataUrl,ao=i,Ar=new cS({...e.metadata,loop:!0}),Ch.hidden=!1,e}finally{Bs.setVisible(n)}}GM.onclick=()=>{if(di){Vi("请先退出全效果压力模式，再烘焙单个效果");return}Mf()};const lu=new lm,Rl=new _t;let Vc={x:0,y:0};ln.domElement.addEventListener("pointerdown",n=>{Vc={x:n.clientX,y:n.clientY}});ln.domElement.addEventListener("pointerup",n=>{if(Math.hypot(n.clientX-Vc.x,n.clientY-Vc.y)>6)return;const e=ln.domElement.getBoundingClientRect();Rl.x=(n.clientX-e.left)/e.width*2-1,Rl.y=-((n.clientY-e.top)/e.height)*2+1,lu.setFromCamera(Rl,Ki);const i=new mn(new L(0,1,0),0),s=new L;if(lu.ray.intersectPlane(i,s)&&s.length()<=4.5){const r=So("click_ripple",{style:ki,position:[s.x,.02,s.z],manager:Xe,priority:"high"}),a=So("place_dust_stars",{style:ki,position:[s.x,.02,s.z],scale:.8,manager:Xe,priority:"high"});Mn.add(r.root,a.root);const o=performance.now();Tr.push({handle:r,expireAt:o+1500}),Tr.push({handle:a,expireAt:o+1600})}});window.addEventListener("resize",()=>{Ki.aspect=window.innerWidth/window.innerHeight,Ki.updateProjectionMatrix(),ln.setSize(window.innerWidth,window.innerHeight),ji.setSize(window.innerWidth,window.innerHeight)});bh();wh();di?(Eh(),Th(),ia(!0)):fs(Le);let cu=performance.now(),hu=0,Dl=0,$a=0,Cr=60;const ks=[];function bf(n){requestAnimationFrame(bf);const t=(n-cu)/1e3;cu=n;const e=Math.min(.05,Math.max(.001,t));if(hu+=e,Dl+=1,$a+=t,$a>=.4){Cr=Math.round(Dl/$a),ks.push(Cr),ks.length>30&&ks.shift(),OM.textContent=String(Cr);const i=Xe.getStats();BM.textContent=String(i.activeParticles),ff.textContent=String(i.maxParticles),Dl=0,$a=0}for(let i=Tr.length-1;i>=0;i--)if(n>=Tr[i].expireAt){const s=Tr.splice(i,1)[0];s.handle.root.parent&&s.handle.root.parent.remove(s.handle.root),Do(s.handle)}if(us.update(),Bs.update(e,hu),Xe.update(e),ji.render(e),!Ch.hidden&&Ar&&ao&&ao.complete){const i=br.getContext("2d");i&&(i.clearRect(0,0,br.width,br.height),Ar.update(e),Ar.draw(i,ao,{x:br.width/2,y:br.height/2,width:220,height:220}))}}requestAnimationFrame(bf);window.__VFX_DEMO__={selectEffect:fs,setStyle:vf,setPostProcess:n=>{kn=n,sn()},setSpriteSearchDirs:of,enableStressScene:ia,setQuality:n=>{Xe.setQuality(n),wh(),sn(),di?ia(!0):ht==null||ht.updateParams({...re})},setBgMode:n=>{Mo=n,bh()},runBakeCurrentEffect:Mf,triggerHit:n=>{var t;return(t=ht==null?void 0:ht.hit)==null?void 0:t.call(ht,n)},setElementType:n=>{var t;return(t=ht==null?void 0:ht.setElementType)==null?void 0:t.call(ht,n)},triggerPhase:n=>{var t;return(t=ht==null?void 0:ht.triggerPhase)==null?void 0:t.call(ht,n)},getMetrics:()=>({fps:Cr,avgFps:ks.length>0?Math.round(ks.reduce((n,t)=>n+t,0)/ks.length):Cr,stats:Xe.getStats(),postState:ji.getState(),bloomResolution:ji.getBloomResolution(),mobileDevice:xh,guiClosed:Ae._closed,style:ki,effect:Le,stressMode:di})};
