var Qx=Object.defineProperty;var Jx=(n,e,t)=>e in n?Qx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Qo=(n,e,t)=>Jx(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Oh(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const Wt={},ga=[],Vi=()=>{},eb=()=>!1,mc=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Fh=n=>n.startsWith("onUpdate:"),Dn=Object.assign,kh=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},tb=Object.prototype.hasOwnProperty,Ot=(n,e)=>tb.call(n,e),it=Array.isArray,va=n=>Lo(n)==="[object Map]",Fa=n=>Lo(n)==="[object Set]",Ad=n=>Lo(n)==="[object Date]",gt=n=>typeof n=="function",on=n=>typeof n=="string",Ii=n=>typeof n=="symbol",Xt=n=>n!==null&&typeof n=="object",Mg=n=>(Xt(n)||gt(n))&&gt(n.then)&&gt(n.catch),Sg=Object.prototype.toString,Lo=n=>Sg.call(n),nb=n=>Lo(n).slice(8,-1),Tg=n=>Lo(n)==="[object Object]",Bh=n=>on(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,co=Oh(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),gc=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},ib=/-(\w)/g,jr=gc(n=>n.replace(ib,(e,t)=>t?t.toUpperCase():"")),rb=/\B([A-Z])/g,Rs=gc(n=>n.replace(rb,"-$1").toLowerCase()),Eg=gc(n=>n.charAt(0).toUpperCase()+n.slice(1)),ou=gc(n=>n?`on${Eg(n)}`:""),Wr=(n,e)=>!Object.is(n,e),Hl=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},wg=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},Zl=n=>{const e=parseFloat(n);return isNaN(e)?n:e},sb=n=>{const e=on(n)?Number(n):NaN;return isNaN(e)?n:e};let Cd;const vc=()=>Cd||(Cd=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ti(n){if(it(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=on(i)?cb(i):ti(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(on(n)||Xt(n))return n}const ab=/;(?![^(]*\))/g,ob=/:([^]+)/,lb=/\/\*[^]*?\*\//g;function cb(n){const e={};return n.replace(lb,"").split(ab).forEach(t=>{if(t){const i=t.split(ob);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function Kt(n){let e="";if(on(n))e=n;else if(it(n))for(let t=0;t<n.length;t++){const i=Kt(n[t]);i&&(e+=i+" ")}else if(Xt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const ub="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",hb=Oh(ub);function Ag(n){return!!n||n===""}function fb(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=Es(n[i],e[i]);return t}function Es(n,e){if(n===e)return!0;let t=Ad(n),i=Ad(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=Ii(n),i=Ii(e),t||i)return n===e;if(t=it(n),i=it(e),t||i)return t&&i?fb(n,e):!1;if(t=Xt(n),i=Xt(e),t||i){if(!t||!i)return!1;const r=Object.keys(n).length,s=Object.keys(e).length;if(r!==s)return!1;for(const a in n){const o=n.hasOwnProperty(a),l=e.hasOwnProperty(a);if(o&&!l||!o&&l||!Es(n[a],e[a]))return!1}}return String(n)===String(e)}function zh(n,e){return n.findIndex(t=>Es(t,e))}const Cg=n=>!!(n&&n.__v_isRef===!0),Ve=n=>on(n)?n:n==null?"":it(n)||Xt(n)&&(n.toString===Sg||!gt(n.toString))?Cg(n)?Ve(n.value):JSON.stringify(n,Rg,2):String(n),Rg=(n,e)=>Cg(e)?Rg(n,e.value):va(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[lu(i,s)+" =>"]=r,t),{})}:Fa(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>lu(t))}:Ii(e)?lu(e):Xt(e)&&!it(e)&&!Tg(e)?String(e):e,lu=(n,e="")=>{var t;return Ii(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let si;class db{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=si,!e&&si&&(this.index=(si.scopes||(si.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=si;try{return si=this,e()}finally{si=t}}}on(){si=this}off(){si=this.parent}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function pb(){return si}let qt;const cu=new WeakSet;class Pg{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,si&&si.active&&si.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,cu.has(this)&&(cu.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Dg(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Rd(this),Ig(this);const e=qt,t=Pi;qt=this,Pi=!0;try{return this.fn()}finally{Ug(this),qt=e,Pi=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Gh(e);this.deps=this.depsTail=void 0,Rd(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?cu.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){sh(this)&&this.run()}get dirty(){return sh(this)}}let Lg=0,uo,ho;function Dg(n,e=!1){if(n.flags|=8,e){n.next=ho,ho=n;return}n.next=uo,uo=n}function Hh(){Lg++}function Vh(){if(--Lg>0)return;if(ho){let e=ho;for(ho=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;uo;){let e=uo;for(uo=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Ig(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Ug(n){let e,t=n.depsTail,i=t;for(;i;){const r=i.prevDep;i.version===-1?(i===t&&(t=r),Gh(i),mb(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}n.deps=e,n.depsTail=t}function sh(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ng(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Ng(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===xo))return;n.globalVersion=xo;const e=n.dep;if(n.flags|=2,e.version>0&&!n.isSSR&&n.deps&&!sh(n)){n.flags&=-3;return}const t=qt,i=Pi;qt=n,Pi=!0;try{Ig(n);const r=n.fn(n._value);(e.version===0||Wr(r,n._value))&&(n._value=r,e.version++)}catch(r){throw e.version++,r}finally{qt=t,Pi=i,Ug(n),n.flags&=-3}}function Gh(n,e=!1){const{dep:t,prevSub:i,nextSub:r}=n;if(i&&(i.nextSub=r,n.prevSub=void 0),r&&(r.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)Gh(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function mb(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let Pi=!0;const Og=[];function Zr(){Og.push(Pi),Pi=!1}function Qr(){const n=Og.pop();Pi=n===void 0?!0:n}function Rd(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=qt;qt=void 0;try{e()}finally{qt=t}}}let xo=0;class gb{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Wh{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!qt||!Pi||qt===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==qt)t=this.activeLink=new gb(qt,this),qt.deps?(t.prevDep=qt.depsTail,qt.depsTail.nextDep=t,qt.depsTail=t):qt.deps=qt.depsTail=t,Fg(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=qt.depsTail,t.nextDep=void 0,qt.depsTail.nextDep=t,qt.depsTail=t,qt.deps===t&&(qt.deps=i)}return t}trigger(e){this.version++,xo++,this.notify(e)}notify(e){Hh();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{Vh()}}}function Fg(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Fg(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const ah=new WeakMap,Ms=Symbol(""),oh=Symbol(""),bo=Symbol("");function Nn(n,e,t){if(Pi&&qt){let i=ah.get(n);i||ah.set(n,i=new Map);let r=i.get(t);r||(i.set(t,r=new Wh),r.map=i,r.key=t),r.track()}}function lr(n,e,t,i,r,s){const a=ah.get(n);if(!a){xo++;return}const o=l=>{l&&l.trigger()};if(Hh(),e==="clear")a.forEach(o);else{const l=it(n),c=l&&Bh(t);if(l&&t==="length"){const u=Number(i);a.forEach((h,f)=>{(f==="length"||f===bo||!Ii(f)&&f>=u)&&o(h)})}else switch((t!==void 0||a.has(void 0))&&o(a.get(t)),c&&o(a.get(bo)),e){case"add":l?c&&o(a.get("length")):(o(a.get(Ms)),va(n)&&o(a.get(oh)));break;case"delete":l||(o(a.get(Ms)),va(n)&&o(a.get(oh)));break;case"set":va(n)&&o(a.get(Ms));break}}Vh()}function Ws(n){const e=It(n);return e===n?e:(Nn(e,"iterate",bo),vi(n)?e:e.map(On))}function _c(n){return Nn(n=It(n),"iterate",bo),n}const vb={__proto__:null,[Symbol.iterator](){return uu(this,Symbol.iterator,On)},concat(...n){return Ws(this).concat(...n.map(e=>it(e)?Ws(e):e))},entries(){return uu(this,"entries",n=>(n[1]=On(n[1]),n))},every(n,e){return Zi(this,"every",n,e,void 0,arguments)},filter(n,e){return Zi(this,"filter",n,e,t=>t.map(On),arguments)},find(n,e){return Zi(this,"find",n,e,On,arguments)},findIndex(n,e){return Zi(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return Zi(this,"findLast",n,e,On,arguments)},findLastIndex(n,e){return Zi(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return Zi(this,"forEach",n,e,void 0,arguments)},includes(...n){return hu(this,"includes",n)},indexOf(...n){return hu(this,"indexOf",n)},join(n){return Ws(this).join(n)},lastIndexOf(...n){return hu(this,"lastIndexOf",n)},map(n,e){return Zi(this,"map",n,e,void 0,arguments)},pop(){return qa(this,"pop")},push(...n){return qa(this,"push",n)},reduce(n,...e){return Pd(this,"reduce",n,e)},reduceRight(n,...e){return Pd(this,"reduceRight",n,e)},shift(){return qa(this,"shift")},some(n,e){return Zi(this,"some",n,e,void 0,arguments)},splice(...n){return qa(this,"splice",n)},toReversed(){return Ws(this).toReversed()},toSorted(n){return Ws(this).toSorted(n)},toSpliced(...n){return Ws(this).toSpliced(...n)},unshift(...n){return qa(this,"unshift",n)},values(){return uu(this,"values",On)}};function uu(n,e,t){const i=_c(n),r=i[e]();return i!==n&&!vi(n)&&(r._next=r.next,r.next=()=>{const s=r._next();return s.value&&(s.value=t(s.value)),s}),r}const _b=Array.prototype;function Zi(n,e,t,i,r,s){const a=_c(n),o=a!==n&&!vi(n),l=a[e];if(l!==_b[e]){const h=l.apply(n,s);return o?On(h):h}let c=t;a!==n&&(o?c=function(h,f){return t.call(this,On(h),f,n)}:t.length>2&&(c=function(h,f){return t.call(this,h,f,n)}));const u=l.call(a,c,i);return o&&r?r(u):u}function Pd(n,e,t,i){const r=_c(n);let s=t;return r!==n&&(vi(n)?t.length>3&&(s=function(a,o,l){return t.call(this,a,o,l,n)}):s=function(a,o,l){return t.call(this,a,On(o),l,n)}),r[e](s,...i)}function hu(n,e,t){const i=It(n);Nn(i,"iterate",bo);const r=i[e](...t);return(r===-1||r===!1)&&jh(t[0])?(t[0]=It(t[0]),i[e](...t)):r}function qa(n,e,t=[]){Zr(),Hh();const i=It(n)[e].apply(n,t);return Vh(),Qr(),i}const yb=Oh("__proto__,__v_isRef,__isVue"),kg=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Ii));function xb(n){Ii(n)||(n=String(n));const e=It(this);return Nn(e,"has",n),e.hasOwnProperty(n)}class Bg{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?Pb:Gg:s?Vg:Hg).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const a=it(e);if(!r){let l;if(a&&(l=vb[t]))return l;if(t==="hasOwnProperty")return xb}const o=Reflect.get(e,t,Bn(e)?e:i);return(Ii(t)?kg.has(t):yb(t))||(r||Nn(e,"get",t),s)?o:Bn(o)?a&&Bh(t)?o:o.value:Xt(o)?r?Wg(o):yr(o):o}}class zg extends Bg{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];if(!this._isShallow){const l=ws(s);if(!vi(i)&&!ws(i)&&(s=It(s),i=It(i)),!it(e)&&Bn(s)&&!Bn(i))return l?!1:(s.value=i,!0)}const a=it(e)&&Bh(t)?Number(t)<e.length:Ot(e,t),o=Reflect.set(e,t,i,Bn(e)?e:r);return e===It(r)&&(a?Wr(i,s)&&lr(e,"set",t,i):lr(e,"add",t,i)),o}deleteProperty(e,t){const i=Ot(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&lr(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Ii(t)||!kg.has(t))&&Nn(e,"has",t),i}ownKeys(e){return Nn(e,"iterate",it(e)?"length":Ms),Reflect.ownKeys(e)}}class bb extends Bg{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Mb=new zg,Sb=new bb,Tb=new zg(!0);const lh=n=>n,Jo=n=>Reflect.getPrototypeOf(n);function Eb(n,e,t){return function(...i){const r=this.__v_raw,s=It(r),a=va(s),o=n==="entries"||n===Symbol.iterator&&a,l=n==="keys"&&a,c=r[n](...i),u=t?lh:e?ch:On;return!e&&Nn(s,"iterate",l?oh:Ms),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:o?[u(h[0]),u(h[1])]:u(h),done:f}},[Symbol.iterator](){return this}}}}function el(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function wb(n,e){const t={get(r){const s=this.__v_raw,a=It(s),o=It(r);n||(Wr(r,o)&&Nn(a,"get",r),Nn(a,"get",o));const{has:l}=Jo(a),c=e?lh:n?ch:On;if(l.call(a,r))return c(s.get(r));if(l.call(a,o))return c(s.get(o));s!==a&&s.get(r)},get size(){const r=this.__v_raw;return!n&&Nn(It(r),"iterate",Ms),Reflect.get(r,"size",r)},has(r){const s=this.__v_raw,a=It(s),o=It(r);return n||(Wr(r,o)&&Nn(a,"has",r),Nn(a,"has",o)),r===o?s.has(r):s.has(r)||s.has(o)},forEach(r,s){const a=this,o=a.__v_raw,l=It(o),c=e?lh:n?ch:On;return!n&&Nn(l,"iterate",Ms),o.forEach((u,h)=>r.call(s,c(u),c(h),a))}};return Dn(t,n?{add:el("add"),set:el("set"),delete:el("delete"),clear:el("clear")}:{add(r){!e&&!vi(r)&&!ws(r)&&(r=It(r));const s=It(this);return Jo(s).has.call(s,r)||(s.add(r),lr(s,"add",r,r)),this},set(r,s){!e&&!vi(s)&&!ws(s)&&(s=It(s));const a=It(this),{has:o,get:l}=Jo(a);let c=o.call(a,r);c||(r=It(r),c=o.call(a,r));const u=l.call(a,r);return a.set(r,s),c?Wr(s,u)&&lr(a,"set",r,s):lr(a,"add",r,s),this},delete(r){const s=It(this),{has:a,get:o}=Jo(s);let l=a.call(s,r);l||(r=It(r),l=a.call(s,r)),o&&o.call(s,r);const c=s.delete(r);return l&&lr(s,"delete",r,void 0),c},clear(){const r=It(this),s=r.size!==0,a=r.clear();return s&&lr(r,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{t[r]=Eb(r,n,e)}),t}function $h(n,e){const t=wb(n,e);return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_raw"?i:Reflect.get(Ot(t,r)&&r in i?t:i,r,s)}const Ab={get:$h(!1,!1)},Cb={get:$h(!1,!0)},Rb={get:$h(!0,!1)};const Hg=new WeakMap,Vg=new WeakMap,Gg=new WeakMap,Pb=new WeakMap;function Lb(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Db(n){return n.__v_skip||!Object.isExtensible(n)?0:Lb(nb(n))}function yr(n){return ws(n)?n:Xh(n,!1,Mb,Ab,Hg)}function Ib(n){return Xh(n,!1,Tb,Cb,Vg)}function Wg(n){return Xh(n,!0,Sb,Rb,Gg)}function Xh(n,e,t,i,r){if(!Xt(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=r.get(n);if(s)return s;const a=Db(n);if(a===0)return n;const o=new Proxy(n,a===2?i:t);return r.set(n,o),o}function _a(n){return ws(n)?_a(n.__v_raw):!!(n&&n.__v_isReactive)}function ws(n){return!!(n&&n.__v_isReadonly)}function vi(n){return!!(n&&n.__v_isShallow)}function jh(n){return n?!!n.__v_raw:!1}function It(n){const e=n&&n.__v_raw;return e?It(e):n}function Ub(n){return!Ot(n,"__v_skip")&&Object.isExtensible(n)&&wg(n,"__v_skip",!0),n}const On=n=>Xt(n)?yr(n):n,ch=n=>Xt(n)?Wg(n):n;function Bn(n){return n?n.__v_isRef===!0:!1}function ct(n){return $g(n,!1)}function tl(n){return $g(n,!0)}function $g(n,e){return Bn(n)?n:new Nb(n,e)}class Nb{constructor(e,t){this.dep=new Wh,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:It(e),this._value=t?e:On(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||vi(e)||ws(e);e=i?e:It(e),Wr(e,t)&&(this._rawValue=e,this._value=i?e:On(e),this.dep.trigger())}}function Q(n){return Bn(n)?n.value:n}const Ob={get:(n,e,t)=>e==="__v_raw"?n:Q(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return Bn(r)&&!Bn(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function Xg(n){return _a(n)?n:new Proxy(n,Ob)}class Fb{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Wh(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&qt!==this)return Dg(this,!0),!0}get value(){const e=this.dep.track();return Ng(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function kb(n,e,t=!1){let i,r;return gt(n)?i=n:(i=n.get,r=n.set),new Fb(i,r,t)}const nl={},Ql=new WeakMap;let gs;function Bb(n,e=!1,t=gs){if(t){let i=Ql.get(t);i||Ql.set(t,i=[]),i.push(n)}}function zb(n,e,t=Wt){const{immediate:i,deep:r,once:s,scheduler:a,augmentJob:o,call:l}=t,c=A=>r?A:vi(A)||r===!1||r===0?cr(A,1):cr(A);let u,h,f,d,_=!1,v=!1;if(Bn(n)?(h=()=>n.value,_=vi(n)):_a(n)?(h=()=>c(n),_=!0):it(n)?(v=!0,_=n.some(A=>_a(A)||vi(A)),h=()=>n.map(A=>{if(Bn(A))return A.value;if(_a(A))return c(A);if(gt(A))return l?l(A,2):A()})):gt(n)?e?h=l?()=>l(n,2):n:h=()=>{if(f){Zr();try{f()}finally{Qr()}}const A=gs;gs=u;try{return l?l(n,3,[d]):n(d)}finally{gs=A}}:h=Vi,e&&r){const A=h,C=r===!0?1/0:r;h=()=>cr(A(),C)}const g=pb(),m=()=>{u.stop(),g&&g.active&&kh(g.effects,u)};if(s&&e){const A=e;e=(...C)=>{A(...C),m()}}let P=v?new Array(n.length).fill(nl):nl;const M=A=>{if(!(!(u.flags&1)||!u.dirty&&!A))if(e){const C=u.run();if(r||_||(v?C.some((x,E)=>Wr(x,P[E])):Wr(C,P))){f&&f();const x=gs;gs=u;try{const E=[C,P===nl?void 0:v&&P[0]===nl?[]:P,d];l?l(e,3,E):e(...E),P=C}finally{gs=x}}}else u.run()};return o&&o(M),u=new Pg(h),u.scheduler=a?()=>a(M,!1):M,d=A=>Bb(A,!1,u),f=u.onStop=()=>{const A=Ql.get(u);if(A){if(l)l(A,4);else for(const C of A)C();Ql.delete(u)}},e?i?M(!0):P=u.run():a?a(M.bind(null,!0),!0):u.run(),m.pause=u.pause.bind(u),m.resume=u.resume.bind(u),m.stop=m,m}function cr(n,e=1/0,t){if(e<=0||!Xt(n)||n.__v_skip||(t=t||new Set,t.has(n)))return n;if(t.add(n),e--,Bn(n))cr(n.value,e,t);else if(it(n))for(let i=0;i<n.length;i++)cr(n[i],e,t);else if(Fa(n)||va(n))n.forEach(i=>{cr(i,e,t)});else if(Tg(n)){for(const i in n)cr(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&cr(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Do(n,e,t,i){try{return i?n(...i):n()}catch(r){yc(r,e,t)}}function Ui(n,e,t,i){if(gt(n)){const r=Do(n,e,t,i);return r&&Mg(r)&&r.catch(s=>{yc(s,e,t)}),r}if(it(n)){const r=[];for(let s=0;s<n.length;s++)r.push(Ui(n[s],e,t,i));return r}}function yc(n,e,t,i=!0){const r=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Wt;if(e){let o=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;o;){const u=o.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}o=o.parent}if(s){Zr(),Do(s,null,10,[n,l,c]),Qr();return}}Hb(n,t,r,i,a)}function Hb(n,e,t,i=!0,r=!1){if(r)throw n;console.error(n)}const $n=[];let Fi=-1;const ya=[];let Nr=null,fa=0;const jg=Promise.resolve();let Jl=null;function Io(n){const e=Jl||jg;return n?e.then(this?n.bind(this):n):e}function Vb(n){let e=Fi+1,t=$n.length;for(;e<t;){const i=e+t>>>1,r=$n[i],s=Mo(r);s<n||s===n&&r.flags&2?e=i+1:t=i}return e}function qh(n){if(!(n.flags&1)){const e=Mo(n),t=$n[$n.length-1];!t||!(n.flags&2)&&e>=Mo(t)?$n.push(n):$n.splice(Vb(e),0,n),n.flags|=1,qg()}}function qg(){Jl||(Jl=jg.then(Yg))}function Gb(n){it(n)?ya.push(...n):Nr&&n.id===-1?Nr.splice(fa+1,0,n):n.flags&1||(ya.push(n),n.flags|=1),qg()}function Ld(n,e,t=Fi+1){for(;t<$n.length;t++){const i=$n[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;$n.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Kg(n){if(ya.length){const e=[...new Set(ya)].sort((t,i)=>Mo(t)-Mo(i));if(ya.length=0,Nr){Nr.push(...e);return}for(Nr=e,fa=0;fa<Nr.length;fa++){const t=Nr[fa];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}Nr=null,fa=0}}const Mo=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Yg(n){try{for(Fi=0;Fi<$n.length;Fi++){const e=$n[Fi];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Do(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Fi<$n.length;Fi++){const e=$n[Fi];e&&(e.flags&=-2)}Fi=-1,$n.length=0,Kg(),Jl=null,($n.length||ya.length)&&Yg()}}let Pn=null,Zg=null;function ec(n){const e=Pn;return Pn=n,Zg=n&&n.type.__scopeId||null,e}function xc(n,e=Pn,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&Wd(-1);const s=ec(e);let a;try{a=n(...r)}finally{ec(s),i._d&&Wd(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function tt(n,e){if(Pn===null)return n;const t=Ec(Pn),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,a,o,l=Wt]=e[r];s&&(gt(s)&&(s={mounted:s,updated:s}),s.deep&&cr(a),i.push({dir:s,instance:t,value:a,oldValue:void 0,arg:o,modifiers:l}))}return n}function as(n,e,t,i){const r=n.dirs,s=e&&e.dirs;for(let a=0;a<r.length;a++){const o=r[a];s&&(o.oldValue=s[a].value);let l=o.dir[i];l&&(Zr(),Ui(l,t,8,[n.el,o,n,e]),Qr())}}const Qg=Symbol("_vte"),Jg=n=>n.__isTeleport,fo=n=>n&&(n.disabled||n.disabled===""),Dd=n=>n&&(n.defer||n.defer===""),Id=n=>typeof SVGElement<"u"&&n instanceof SVGElement,Ud=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,uh=(n,e)=>{const t=n&&n.to;return on(t)?e?e(t):null:t},e0={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,a,o,l,c){const{mc:u,pc:h,pbc:f,o:{insert:d,querySelector:_,createText:v,createComment:g}}=c,m=fo(e.props);let{shapeFlag:P,children:M,dynamicChildren:A}=e;if(n==null){const C=e.el=v(""),x=e.anchor=v("");d(C,t,i),d(x,t,i);const E=(b,L)=>{P&16&&(r&&r.isCE&&(r.ce._teleportTarget=b),u(M,b,L,r,s,a,o,l))},N=()=>{const b=e.target=uh(e.props,_),L=t0(b,e,v,d);b&&(a!=="svg"&&Id(b)?a="svg":a!=="mathml"&&Ud(b)&&(a="mathml"),m||(E(b,L),Vl(e,!1)))};m&&(E(t,x),Vl(e,!0)),Dd(e.props)?Wn(()=>{N(),e.el.__isMounted=!0},s):N()}else{if(Dd(e.props)&&!n.el.__isMounted){Wn(()=>{e0.process(n,e,t,i,r,s,a,o,l,c),delete n.el.__isMounted},s);return}e.el=n.el,e.targetStart=n.targetStart;const C=e.anchor=n.anchor,x=e.target=n.target,E=e.targetAnchor=n.targetAnchor,N=fo(n.props),b=N?t:x,L=N?C:E;if(a==="svg"||Id(x)?a="svg":(a==="mathml"||Ud(x))&&(a="mathml"),A?(f(n.dynamicChildren,A,b,r,s,a,o),Yh(n,e,!0)):l||h(n,e,b,L,r,s,a,o,!1),m)N?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):il(e,t,C,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const X=e.target=uh(e.props,_);X&&il(e,X,null,c,0)}else N&&il(e,x,E,c,1);Vl(e,m)}},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:a,children:o,anchor:l,targetStart:c,targetAnchor:u,target:h,props:f}=n;if(h&&(r(c),r(u)),s&&r(l),a&16){const d=s||!fo(f);for(let _=0;_<o.length;_++){const v=o[_];i(v,e,t,d,!!v.dynamicChildren)}}},move:il,hydrate:Wb};function il(n,e,t,{o:{insert:i},m:r},s=2){s===0&&i(n.targetAnchor,e,t);const{el:a,anchor:o,shapeFlag:l,children:c,props:u}=n,h=s===2;if(h&&i(a,e,t),(!h||fo(u))&&l&16)for(let f=0;f<c.length;f++)r(c[f],e,t,2);h&&i(o,e,t)}function Wb(n,e,t,i,r,s,{o:{nextSibling:a,parentNode:o,querySelector:l,insert:c,createText:u}},h){const f=e.target=uh(e.props,l);if(f){const d=fo(e.props),_=f._lpa||f.firstChild;if(e.shapeFlag&16)if(d)e.anchor=h(a(n),e,o(n),t,i,r,s),e.targetStart=_,e.targetAnchor=_&&a(_);else{e.anchor=a(n);let v=_;for(;v;){if(v&&v.nodeType===8){if(v.data==="teleport start anchor")e.targetStart=v;else if(v.data==="teleport anchor"){e.targetAnchor=v,f._lpa=e.targetAnchor&&a(e.targetAnchor);break}}v=a(v)}e.targetAnchor||t0(f,e,u,c),h(_&&a(_),e,f,t,i,r,s)}Vl(e,d)}return e.anchor&&a(e.anchor)}const $b=e0;function Vl(n,e){const t=n.ctx;if(t&&t.ut){let i,r;for(e?(i=n.el,r=n.anchor):(i=n.targetStart,r=n.targetAnchor);i&&i!==r;)i.nodeType===1&&i.setAttribute("data-v-owner",t.uid),i=i.nextSibling;t.ut()}}function t0(n,e,t,i){const r=e.targetStart=t(""),s=e.targetAnchor=t("");return r[Qg]=s,n&&(i(r,n),i(s,n)),s}const Or=Symbol("_leaveCb"),rl=Symbol("_enterCb");function Xb(){const n={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Jr(()=>{n.isMounted=!0}),br(()=>{n.isUnmounting=!0}),n}const hi=[Function,Array],n0={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:hi,onEnter:hi,onAfterEnter:hi,onEnterCancelled:hi,onBeforeLeave:hi,onLeave:hi,onAfterLeave:hi,onLeaveCancelled:hi,onBeforeAppear:hi,onAppear:hi,onAfterAppear:hi,onAppearCancelled:hi},i0=n=>{const e=n.subTree;return e.component?i0(e.component):e},jb={name:"BaseTransition",props:n0,setup(n,{slots:e}){const t=WM(),i=Xb();return()=>{const r=e.default&&a0(e.default(),!0);if(!r||!r.length)return;const s=r0(r),a=It(n),{mode:o}=a;if(i.isLeaving)return fu(s);const l=Nd(s);if(!l)return fu(s);let c=hh(l,a,i,t,h=>c=h);l.type!==Xn&&So(l,c);let u=t.subTree&&Nd(t.subTree);if(u&&u.type!==Xn&&!_s(l,u)&&i0(t).type!==Xn){let h=hh(u,a,i,t);if(So(u,h),o==="out-in"&&l.type!==Xn)return i.isLeaving=!0,h.afterLeave=()=>{i.isLeaving=!1,t.job.flags&8||t.update(),delete h.afterLeave,u=void 0},fu(s);o==="in-out"&&l.type!==Xn?h.delayLeave=(f,d,_)=>{const v=s0(i,u);v[String(u.key)]=u,f[Or]=()=>{d(),f[Or]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{_(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function r0(n){let e=n[0];if(n.length>1){for(const t of n)if(t.type!==Xn){e=t;break}}return e}const qb=jb;function s0(n,e){const{leavingVNodes:t}=n;let i=t.get(e.type);return i||(i=Object.create(null),t.set(e.type,i)),i}function hh(n,e,t,i,r){const{appear:s,mode:a,persisted:o=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:h,onBeforeLeave:f,onLeave:d,onAfterLeave:_,onLeaveCancelled:v,onBeforeAppear:g,onAppear:m,onAfterAppear:P,onAppearCancelled:M}=e,A=String(n.key),C=s0(t,n),x=(b,L)=>{b&&Ui(b,i,9,L)},E=(b,L)=>{const X=L[1];x(b,L),it(b)?b.every($=>$.length<=1)&&X():b.length<=1&&X()},N={mode:a,persisted:o,beforeEnter(b){let L=l;if(!t.isMounted)if(s)L=g||l;else return;b[Or]&&b[Or](!0);const X=C[A];X&&_s(n,X)&&X.el[Or]&&X.el[Or](),x(L,[b])},enter(b){let L=c,X=u,$=h;if(!t.isMounted)if(s)L=m||c,X=P||u,$=M||h;else return;let re=!1;const F=b[rl]=Y=>{re||(re=!0,Y?x($,[b]):x(X,[b]),N.delayedLeave&&N.delayedLeave(),b[rl]=void 0)};L?E(L,[b,F]):F()},leave(b,L){const X=String(n.key);if(b[rl]&&b[rl](!0),t.isUnmounting)return L();x(f,[b]);let $=!1;const re=b[Or]=F=>{$||($=!0,L(),F?x(v,[b]):x(_,[b]),b[Or]=void 0,C[X]===n&&delete C[X])};C[X]=n,d?E(d,[b,re]):re()},clone(b){const L=hh(b,e,t,i,r);return r&&r(L),L}};return N}function fu(n){if(bc(n))return n=qr(n),n.children=null,n}function Nd(n){if(!bc(n))return Jg(n.type)&&n.children?r0(n.children):n;const{shapeFlag:e,children:t}=n;if(t){if(e&16)return t[0];if(e&32&&gt(t.default))return t.default()}}function So(n,e){n.shapeFlag&6&&n.component?(n.transition=e,So(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function a0(n,e=!1,t){let i=[],r=0;for(let s=0;s<n.length;s++){let a=n[s];const o=t==null?a.key:String(t)+String(a.key!=null?a.key:s);a.type===wt?(a.patchFlag&128&&r++,i=i.concat(a0(a.children,e,o))):(e||a.type!==Xn)&&i.push(o!=null?qr(a,{key:o}):a)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function o0(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function tc(n,e,t,i,r=!1){if(it(n)){n.forEach((_,v)=>tc(_,e&&(it(e)?e[v]:e),t,i,r));return}if(xa(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&tc(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?Ec(i.component):i.el,a=r?null:s,{i:o,r:l}=n,c=e&&e.r,u=o.refs===Wt?o.refs={}:o.refs,h=o.setupState,f=It(h),d=h===Wt?()=>!1:_=>Ot(f,_);if(c!=null&&c!==l&&(on(c)?(u[c]=null,d(c)&&(h[c]=null)):Bn(c)&&(c.value=null)),gt(l))Do(l,o,12,[a,u]);else{const _=on(l),v=Bn(l);if(_||v){const g=()=>{if(n.f){const m=_?d(l)?h[l]:u[l]:l.value;r?it(m)&&kh(m,s):it(m)?m.includes(s)||m.push(s):_?(u[l]=[s],d(l)&&(h[l]=u[l])):(l.value=[s],n.k&&(u[n.k]=l.value))}else _?(u[l]=a,d(l)&&(h[l]=a)):v&&(l.value=a,n.k&&(u[n.k]=a))};a?(g.id=-1,Wn(g,t)):g()}}}vc().requestIdleCallback;vc().cancelIdleCallback;const xa=n=>!!n.type.__asyncLoader,bc=n=>n.type.__isKeepAlive;function Kb(n,e){l0(n,"a",e)}function Yb(n,e){l0(n,"da",e)}function l0(n,e,t=Fn){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(Mc(e,i,t),t){let r=t.parent;for(;r&&r.parent;)bc(r.parent.vnode)&&Zb(i,e,t,r),r=r.parent}}function Zb(n,e,t,i){const r=Mc(e,n,i,!0);c0(()=>{kh(i[e],r)},t)}function Mc(n,e,t=Fn,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...a)=>{Zr();const o=Uo(t),l=Ui(e,t,n,a);return o(),Qr(),l});return i?r.unshift(s):r.push(s),s}}const xr=n=>(e,t=Fn)=>{(!wo||n==="sp")&&Mc(n,(...i)=>e(...i),t)},Qb=xr("bm"),Jr=xr("m"),Jb=xr("bu"),eM=xr("u"),br=xr("bum"),c0=xr("um"),tM=xr("sp"),nM=xr("rtg"),iM=xr("rtc");function rM(n,e=Fn){Mc("ec",n,e)}const sM=Symbol.for("v-ndc");function Rn(n,e,t,i){let r;const s=t,a=it(n);if(a||on(n)){const o=a&&_a(n);let l=!1;o&&(l=!vi(n),n=_c(n)),r=new Array(n.length);for(let c=0,u=n.length;c<u;c++)r[c]=e(l?On(n[c]):n[c],c,void 0,s)}else if(typeof n=="number"){r=new Array(n);for(let o=0;o<n;o++)r[o]=e(o+1,o,void 0,s)}else if(Xt(n))if(n[Symbol.iterator])r=Array.from(n,(o,l)=>e(o,l,void 0,s));else{const o=Object.keys(n);r=new Array(o.length);for(let l=0,c=o.length;l<c;l++){const u=o[l];r[l]=e(n[u],u,l,s)}}else r=[];return r}function aM(n,e,t={},i,r){if(Pn.ce||Pn.parent&&xa(Pn.parent)&&Pn.parent.ce)return De(),Wi(wt,null,[Lt("slot",t,i)],64);let s=n[e];s&&s._c&&(s._d=!1),De();const a=s&&u0(s(t)),o=t.key||a&&a.key,l=Wi(wt,{key:(o&&!Ii(o)?o:`_${e}`)+""},a||[],a&&n._===1?64:-2);return s&&s._c&&(s._d=!0),l}function u0(n){return n.some(e=>Eo(e)?!(e.type===Xn||e.type===wt&&!u0(e.children)):!0)?n:null}const fh=n=>n?P0(n)?Ec(n):fh(n.parent):null,po=Dn(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>fh(n.parent),$root:n=>fh(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>f0(n),$forceUpdate:n=>n.f||(n.f=()=>{qh(n.update)}),$nextTick:n=>n.n||(n.n=Io.bind(n.proxy)),$watch:n=>CM.bind(n)}),du=(n,e)=>n!==Wt&&!n.__isScriptSetup&&Ot(n,e),oM={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:a,type:o,appContext:l}=n;let c;if(e[0]!=="$"){const d=a[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(du(i,e))return a[e]=1,i[e];if(r!==Wt&&Ot(r,e))return a[e]=2,r[e];if((c=n.propsOptions[0])&&Ot(c,e))return a[e]=3,s[e];if(t!==Wt&&Ot(t,e))return a[e]=4,t[e];dh&&(a[e]=0)}}const u=po[e];let h,f;if(u)return e==="$attrs"&&Nn(n.attrs,"get",""),u(n);if((h=o.__cssModules)&&(h=h[e]))return h;if(t!==Wt&&Ot(t,e))return a[e]=4,t[e];if(f=l.config.globalProperties,Ot(f,e))return f[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return du(r,e)?(r[e]=t,!0):i!==Wt&&Ot(i,e)?(i[e]=t,!0):Ot(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,propsOptions:s}},a){let o;return!!t[a]||n!==Wt&&Ot(n,a)||du(e,a)||(o=s[0])&&Ot(o,a)||Ot(i,a)||Ot(po,a)||Ot(r.config.globalProperties,a)},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:Ot(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Od(n){return it(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let dh=!0;function lM(n){const e=f0(n),t=n.proxy,i=n.ctx;dh=!1,e.beforeCreate&&Fd(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:a,watch:o,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:d,updated:_,activated:v,deactivated:g,beforeDestroy:m,beforeUnmount:P,destroyed:M,unmounted:A,render:C,renderTracked:x,renderTriggered:E,errorCaptured:N,serverPrefetch:b,expose:L,inheritAttrs:X,components:$,directives:re,filters:F}=e;if(c&&cM(c,i,null),a)for(const J in a){const me=a[J];gt(me)&&(i[J]=me.bind(t))}if(r){const J=r.call(t,t);Xt(J)&&(n.data=yr(J))}if(dh=!0,s)for(const J in s){const me=s[J],ae=gt(me)?me.bind(t,t):gt(me.get)?me.get.bind(t,t):Vi,ge=!gt(me)&&gt(me.set)?me.set.bind(t):Vi,q=Ht({get:ae,set:ge});Object.defineProperty(i,J,{enumerable:!0,configurable:!0,get:()=>q.value,set:se=>q.value=se})}if(o)for(const J in o)h0(o[J],i,t,J);if(l){const J=gt(l)?l.call(t):l;Reflect.ownKeys(J).forEach(me=>{mM(me,J[me])})}u&&Fd(u,n,"c");function te(J,me){it(me)?me.forEach(ae=>J(ae.bind(t))):me&&J(me.bind(t))}if(te(Qb,h),te(Jr,f),te(Jb,d),te(eM,_),te(Kb,v),te(Yb,g),te(rM,N),te(iM,x),te(nM,E),te(br,P),te(c0,A),te(tM,b),it(L))if(L.length){const J=n.exposed||(n.exposed={});L.forEach(me=>{Object.defineProperty(J,me,{get:()=>t[me],set:ae=>t[me]=ae})})}else n.exposed||(n.exposed={});C&&n.render===Vi&&(n.render=C),X!=null&&(n.inheritAttrs=X),$&&(n.components=$),re&&(n.directives=re),b&&o0(n)}function cM(n,e,t=Vi){it(n)&&(n=ph(n));for(const i in n){const r=n[i];let s;Xt(r)?"default"in r?s=Gl(r.from||i,r.default,!0):s=Gl(r.from||i):s=Gl(r),Bn(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:a=>s.value=a}):e[i]=s}}function Fd(n,e,t){Ui(it(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function h0(n,e,t,i){let r=i.includes(".")?E0(t,i):()=>t[i];if(on(n)){const s=e[n];gt(s)&&ci(r,s)}else if(gt(n))ci(r,n.bind(t));else if(Xt(n))if(it(n))n.forEach(s=>h0(s,e,t,i));else{const s=gt(n.handler)?n.handler.bind(t):e[n.handler];gt(s)&&ci(r,s,n)}}function f0(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:a}}=n.appContext,o=s.get(e);let l;return o?l=o:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>nc(l,c,a,!0)),nc(l,e,a)),Xt(e)&&s.set(e,l),l}function nc(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&nc(n,s,t,!0),r&&r.forEach(a=>nc(n,a,t,!0));for(const a in e)if(!(i&&a==="expose")){const o=uM[a]||t&&t[a];n[a]=o?o(n[a],e[a]):e[a]}return n}const uM={data:kd,props:Bd,emits:Bd,methods:ao,computed:ao,beforeCreate:Vn,created:Vn,beforeMount:Vn,mounted:Vn,beforeUpdate:Vn,updated:Vn,beforeDestroy:Vn,beforeUnmount:Vn,destroyed:Vn,unmounted:Vn,activated:Vn,deactivated:Vn,errorCaptured:Vn,serverPrefetch:Vn,components:ao,directives:ao,watch:fM,provide:kd,inject:hM};function kd(n,e){return e?n?function(){return Dn(gt(n)?n.call(this,this):n,gt(e)?e.call(this,this):e)}:e:n}function hM(n,e){return ao(ph(n),ph(e))}function ph(n){if(it(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Vn(n,e){return n?[...new Set([].concat(n,e))]:e}function ao(n,e){return n?Dn(Object.create(null),n,e):e}function Bd(n,e){return n?it(n)&&it(e)?[...new Set([...n,...e])]:Dn(Object.create(null),Od(n),Od(e??{})):e}function fM(n,e){if(!n)return e;if(!e)return n;const t=Dn(Object.create(null),n);for(const i in e)t[i]=Vn(n[i],e[i]);return t}function d0(){return{app:null,config:{isNativeTag:eb,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let dM=0;function pM(n,e){return function(i,r=null){gt(i)||(i=Dn({},i)),r!=null&&!Xt(r)&&(r=null);const s=d0(),a=new WeakSet,o=[];let l=!1;const c=s.app={_uid:dM++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:ZM,get config(){return s.config},set config(u){},use(u,...h){return a.has(u)||(u&&gt(u.install)?(a.add(u),u.install(c,...h)):gt(u)&&(a.add(u),u(c,...h))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,h){return h?(s.components[u]=h,c):s.components[u]},directive(u,h){return h?(s.directives[u]=h,c):s.directives[u]},mount(u,h,f){if(!l){const d=c._ceVNode||Lt(i,r);return d.appContext=s,f===!0?f="svg":f===!1&&(f=void 0),n(d,u,f),l=!0,c._container=u,u.__vue_app__=c,Ec(d.component)}},onUnmount(u){o.push(u)},unmount(){l&&(Ui(o,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return s.provides[u]=h,c},runWithContext(u){const h=ba;ba=c;try{return u()}finally{ba=h}}};return c}}let ba=null;function mM(n,e){if(Fn){let t=Fn.provides;const i=Fn.parent&&Fn.parent.provides;i===t&&(t=Fn.provides=Object.create(i)),t[n]=e}}function Gl(n,e,t=!1){const i=Fn||Pn;if(i||ba){const r=ba?ba._context.provides:i?i.parent==null?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&n in r)return r[n];if(arguments.length>1)return t&&gt(e)?e.call(i&&i.proxy):e}}const p0={},m0=()=>Object.create(p0),g0=n=>Object.getPrototypeOf(n)===p0;function gM(n,e,t,i=!1){const r={},s=m0();n.propsDefaults=Object.create(null),v0(n,e,r,s);for(const a in n.propsOptions[0])a in r||(r[a]=void 0);t?n.props=i?r:Ib(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function vM(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:a}}=n,o=It(r),[l]=n.propsOptions;let c=!1;if((i||a>0)&&!(a&16)){if(a&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(Sc(n.emitsOptions,f))continue;const d=e[f];if(l)if(Ot(s,f))d!==s[f]&&(s[f]=d,c=!0);else{const _=jr(f);r[_]=mh(l,o,_,d,n,!1)}else d!==s[f]&&(s[f]=d,c=!0)}}}else{v0(n,e,r,s)&&(c=!0);let u;for(const h in o)(!e||!Ot(e,h)&&((u=Rs(h))===h||!Ot(e,u)))&&(l?t&&(t[h]!==void 0||t[u]!==void 0)&&(r[h]=mh(l,o,h,void 0,n,!0)):delete r[h]);if(s!==o)for(const h in s)(!e||!Ot(e,h))&&(delete s[h],c=!0)}c&&lr(n.attrs,"set","")}function v0(n,e,t,i){const[r,s]=n.propsOptions;let a=!1,o;if(e)for(let l in e){if(co(l))continue;const c=e[l];let u;r&&Ot(r,u=jr(l))?!s||!s.includes(u)?t[u]=c:(o||(o={}))[u]=c:Sc(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,a=!0)}if(s){const l=It(t),c=o||Wt;for(let u=0;u<s.length;u++){const h=s[u];t[h]=mh(r,l,h,c[h],n,!Ot(c,h))}}return a}function mh(n,e,t,i,r,s){const a=n[t];if(a!=null){const o=Ot(a,"default");if(o&&i===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&gt(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=Uo(r);i=c[t]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(t,i)}a[0]&&(s&&!o?i=!1:a[1]&&(i===""||i===Rs(t))&&(i=!0))}return i}const _M=new WeakMap;function _0(n,e,t=!1){const i=t?_M:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,a={},o=[];let l=!1;if(!gt(n)){const u=h=>{l=!0;const[f,d]=_0(h,e,!0);Dn(a,f),d&&o.push(...d)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return Xt(n)&&i.set(n,ga),ga;if(it(s))for(let u=0;u<s.length;u++){const h=jr(s[u]);zd(h)&&(a[h]=Wt)}else if(s)for(const u in s){const h=jr(u);if(zd(h)){const f=s[u],d=a[h]=it(f)||gt(f)?{type:f}:Dn({},f),_=d.type;let v=!1,g=!0;if(it(_))for(let m=0;m<_.length;++m){const P=_[m],M=gt(P)&&P.name;if(M==="Boolean"){v=!0;break}else M==="String"&&(g=!1)}else v=gt(_)&&_.name==="Boolean";d[0]=v,d[1]=g,(v||Ot(d,"default"))&&o.push(h)}}const c=[a,o];return Xt(n)&&i.set(n,c),c}function zd(n){return n[0]!=="$"&&!co(n)}const y0=n=>n[0]==="_"||n==="$stable",Kh=n=>it(n)?n.map(ki):[ki(n)],yM=(n,e,t)=>{if(e._n)return e;const i=xc((...r)=>Kh(e(...r)),t);return i._c=!1,i},x0=(n,e,t)=>{const i=n._ctx;for(const r in n){if(y0(r))continue;const s=n[r];if(gt(s))e[r]=yM(r,s,i);else if(s!=null){const a=Kh(s);e[r]=()=>a}}},b0=(n,e)=>{const t=Kh(e);n.slots.default=()=>t},M0=(n,e,t)=>{for(const i in e)(t||i!=="_")&&(n[i]=e[i])},xM=(n,e,t)=>{const i=n.slots=m0();if(n.vnode.shapeFlag&32){const r=e._;r?(M0(i,e,t),t&&wg(i,"_",r,!0)):x0(e,i)}else e&&b0(n,e)},bM=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,a=Wt;if(i.shapeFlag&32){const o=e._;o?t&&o===1?s=!1:M0(r,e,t):(s=!e.$stable,x0(e,r)),a=e}else e&&(b0(n,e),a={default:1});if(s)for(const o in r)!y0(o)&&a[o]==null&&delete r[o]},Wn=NM;function MM(n){return SM(n)}function SM(n,e){const t=vc();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:a,createText:o,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:d=Vi,insertStaticContent:_}=n,v=(w,H,j,oe=null,ne=null,de=null,_e=void 0,fe=null,ve=!!H.dynamicChildren)=>{if(w===H)return;w&&!_s(w,H)&&(oe=et(w),se(w,ne,de,!0),w=null),H.patchFlag===-2&&(ve=!1,H.dynamicChildren=null);const{type:ye,ref:ke,shapeFlag:R}=H;switch(ye){case Tc:g(w,H,j,oe);break;case Xn:m(w,H,j,oe);break;case Wl:w==null&&P(H,j,oe,_e);break;case wt:$(w,H,j,oe,ne,de,_e,fe,ve);break;default:R&1?C(w,H,j,oe,ne,de,_e,fe,ve):R&6?re(w,H,j,oe,ne,de,_e,fe,ve):(R&64||R&128)&&ye.process(w,H,j,oe,ne,de,_e,fe,ve,Ct)}ke!=null&&ne&&tc(ke,w&&w.ref,de,H||w,!H)},g=(w,H,j,oe)=>{if(w==null)i(H.el=o(H.children),j,oe);else{const ne=H.el=w.el;H.children!==w.children&&c(ne,H.children)}},m=(w,H,j,oe)=>{w==null?i(H.el=l(H.children||""),j,oe):H.el=w.el},P=(w,H,j,oe)=>{[w.el,w.anchor]=_(w.children,H,j,oe,w.el,w.anchor)},M=({el:w,anchor:H},j,oe)=>{let ne;for(;w&&w!==H;)ne=f(w),i(w,j,oe),w=ne;i(H,j,oe)},A=({el:w,anchor:H})=>{let j;for(;w&&w!==H;)j=f(w),r(w),w=j;r(H)},C=(w,H,j,oe,ne,de,_e,fe,ve)=>{H.type==="svg"?_e="svg":H.type==="math"&&(_e="mathml"),w==null?x(H,j,oe,ne,de,_e,fe,ve):b(w,H,ne,de,_e,fe,ve)},x=(w,H,j,oe,ne,de,_e,fe)=>{let ve,ye;const{props:ke,shapeFlag:R,transition:T,dirs:W}=w;if(ve=w.el=a(w.type,de,ke&&ke.is,ke),R&8?u(ve,w.children):R&16&&N(w.children,ve,null,oe,ne,pu(w,de),_e,fe),W&&as(w,null,oe,"created"),E(ve,w,w.scopeId,_e,oe),ke){for(const ce in ke)ce!=="value"&&!co(ce)&&s(ve,ce,null,ke[ce],de,oe);"value"in ke&&s(ve,"value",null,ke.value,de),(ye=ke.onVnodeBeforeMount)&&Oi(ye,oe,w)}W&&as(w,null,oe,"beforeMount");const le=TM(ne,T);le&&T.beforeEnter(ve),i(ve,H,j),((ye=ke&&ke.onVnodeMounted)||le||W)&&Wn(()=>{ye&&Oi(ye,oe,w),le&&T.enter(ve),W&&as(w,null,oe,"mounted")},ne)},E=(w,H,j,oe,ne)=>{if(j&&d(w,j),oe)for(let de=0;de<oe.length;de++)d(w,oe[de]);if(ne){let de=ne.subTree;if(H===de||A0(de.type)&&(de.ssContent===H||de.ssFallback===H)){const _e=ne.vnode;E(w,_e,_e.scopeId,_e.slotScopeIds,ne.parent)}}},N=(w,H,j,oe,ne,de,_e,fe,ve=0)=>{for(let ye=ve;ye<w.length;ye++){const ke=w[ye]=fe?Fr(w[ye]):ki(w[ye]);v(null,ke,H,j,oe,ne,de,_e,fe)}},b=(w,H,j,oe,ne,de,_e)=>{const fe=H.el=w.el;let{patchFlag:ve,dynamicChildren:ye,dirs:ke}=H;ve|=w.patchFlag&16;const R=w.props||Wt,T=H.props||Wt;let W;if(j&&os(j,!1),(W=T.onVnodeBeforeUpdate)&&Oi(W,j,H,w),ke&&as(H,w,j,"beforeUpdate"),j&&os(j,!0),(R.innerHTML&&T.innerHTML==null||R.textContent&&T.textContent==null)&&u(fe,""),ye?L(w.dynamicChildren,ye,fe,j,oe,pu(H,ne),de):_e||me(w,H,fe,null,j,oe,pu(H,ne),de,!1),ve>0){if(ve&16)X(fe,R,T,j,ne);else if(ve&2&&R.class!==T.class&&s(fe,"class",null,T.class,ne),ve&4&&s(fe,"style",R.style,T.style,ne),ve&8){const le=H.dynamicProps;for(let ce=0;ce<le.length;ce++){const pe=le[ce],Ne=R[pe],Me=T[pe];(Me!==Ne||pe==="value")&&s(fe,pe,Ne,Me,ne,j)}}ve&1&&w.children!==H.children&&u(fe,H.children)}else!_e&&ye==null&&X(fe,R,T,j,ne);((W=T.onVnodeUpdated)||ke)&&Wn(()=>{W&&Oi(W,j,H,w),ke&&as(H,w,j,"updated")},oe)},L=(w,H,j,oe,ne,de,_e)=>{for(let fe=0;fe<H.length;fe++){const ve=w[fe],ye=H[fe],ke=ve.el&&(ve.type===wt||!_s(ve,ye)||ve.shapeFlag&70)?h(ve.el):j;v(ve,ye,ke,null,oe,ne,de,_e,!0)}},X=(w,H,j,oe,ne)=>{if(H!==j){if(H!==Wt)for(const de in H)!co(de)&&!(de in j)&&s(w,de,H[de],null,ne,oe);for(const de in j){if(co(de))continue;const _e=j[de],fe=H[de];_e!==fe&&de!=="value"&&s(w,de,fe,_e,ne,oe)}"value"in j&&s(w,"value",H.value,j.value,ne)}},$=(w,H,j,oe,ne,de,_e,fe,ve)=>{const ye=H.el=w?w.el:o(""),ke=H.anchor=w?w.anchor:o("");let{patchFlag:R,dynamicChildren:T,slotScopeIds:W}=H;W&&(fe=fe?fe.concat(W):W),w==null?(i(ye,j,oe),i(ke,j,oe),N(H.children||[],j,ke,ne,de,_e,fe,ve)):R>0&&R&64&&T&&w.dynamicChildren?(L(w.dynamicChildren,T,j,ne,de,_e,fe),(H.key!=null||ne&&H===ne.subTree)&&Yh(w,H,!0)):me(w,H,j,ke,ne,de,_e,fe,ve)},re=(w,H,j,oe,ne,de,_e,fe,ve)=>{H.slotScopeIds=fe,w==null?H.shapeFlag&512?ne.ctx.activate(H,j,oe,_e,ve):F(H,j,oe,ne,de,_e,ve):Y(w,H,ve)},F=(w,H,j,oe,ne,de,_e)=>{const fe=w.component=GM(w,oe,ne);if(bc(w)&&(fe.ctx.renderer=Ct),$M(fe,!1,_e),fe.asyncDep){if(ne&&ne.registerDep(fe,te,_e),!w.el){const ve=fe.subTree=Lt(Xn);m(null,ve,H,j)}}else te(fe,w,H,j,ne,de,_e)},Y=(w,H,j)=>{const oe=H.component=w.component;if(IM(w,H,j))if(oe.asyncDep&&!oe.asyncResolved){J(oe,H,j);return}else oe.next=H,oe.update();else H.el=w.el,oe.vnode=H},te=(w,H,j,oe,ne,de,_e)=>{const fe=()=>{if(w.isMounted){let{next:R,bu:T,u:W,parent:le,vnode:ce}=w;{const k=S0(w);if(k){R&&(R.el=ce.el,J(w,R,_e)),k.asyncDep.then(()=>{w.isUnmounted||fe()});return}}let pe=R,Ne;os(w,!1),R?(R.el=ce.el,J(w,R,_e)):R=ce,T&&Hl(T),(Ne=R.props&&R.props.onVnodeBeforeUpdate)&&Oi(Ne,le,R,ce),os(w,!0);const Me=Vd(w),Pe=w.subTree;w.subTree=Me,v(Pe,Me,h(Pe.el),et(Pe),w,ne,de),R.el=Me.el,pe===null&&UM(w,Me.el),W&&Wn(W,ne),(Ne=R.props&&R.props.onVnodeUpdated)&&Wn(()=>Oi(Ne,le,R,ce),ne)}else{let R;const{el:T,props:W}=H,{bm:le,m:ce,parent:pe,root:Ne,type:Me}=w,Pe=xa(H);os(w,!1),le&&Hl(le),!Pe&&(R=W&&W.onVnodeBeforeMount)&&Oi(R,pe,H),os(w,!0);{Ne.ce&&Ne.ce._injectChildStyle(Me);const k=w.subTree=Vd(w);v(null,k,j,oe,w,ne,de),H.el=k.el}if(ce&&Wn(ce,ne),!Pe&&(R=W&&W.onVnodeMounted)){const k=H;Wn(()=>Oi(R,pe,k),ne)}(H.shapeFlag&256||pe&&xa(pe.vnode)&&pe.vnode.shapeFlag&256)&&w.a&&Wn(w.a,ne),w.isMounted=!0,H=j=oe=null}};w.scope.on();const ve=w.effect=new Pg(fe);w.scope.off();const ye=w.update=ve.run.bind(ve),ke=w.job=ve.runIfDirty.bind(ve);ke.i=w,ke.id=w.uid,ve.scheduler=()=>qh(ke),os(w,!0),ye()},J=(w,H,j)=>{H.component=w;const oe=w.vnode.props;w.vnode=H,w.next=null,vM(w,H.props,oe,j),bM(w,H.children,j),Zr(),Ld(w),Qr()},me=(w,H,j,oe,ne,de,_e,fe,ve=!1)=>{const ye=w&&w.children,ke=w?w.shapeFlag:0,R=H.children,{patchFlag:T,shapeFlag:W}=H;if(T>0){if(T&128){ge(ye,R,j,oe,ne,de,_e,fe,ve);return}else if(T&256){ae(ye,R,j,oe,ne,de,_e,fe,ve);return}}W&8?(ke&16&&Qe(ye,ne,de),R!==ye&&u(j,R)):ke&16?W&16?ge(ye,R,j,oe,ne,de,_e,fe,ve):Qe(ye,ne,de,!0):(ke&8&&u(j,""),W&16&&N(R,j,oe,ne,de,_e,fe,ve))},ae=(w,H,j,oe,ne,de,_e,fe,ve)=>{w=w||ga,H=H||ga;const ye=w.length,ke=H.length,R=Math.min(ye,ke);let T;for(T=0;T<R;T++){const W=H[T]=ve?Fr(H[T]):ki(H[T]);v(w[T],W,j,null,ne,de,_e,fe,ve)}ye>ke?Qe(w,ne,de,!0,!1,R):N(H,j,oe,ne,de,_e,fe,ve,R)},ge=(w,H,j,oe,ne,de,_e,fe,ve)=>{let ye=0;const ke=H.length;let R=w.length-1,T=ke-1;for(;ye<=R&&ye<=T;){const W=w[ye],le=H[ye]=ve?Fr(H[ye]):ki(H[ye]);if(_s(W,le))v(W,le,j,null,ne,de,_e,fe,ve);else break;ye++}for(;ye<=R&&ye<=T;){const W=w[R],le=H[T]=ve?Fr(H[T]):ki(H[T]);if(_s(W,le))v(W,le,j,null,ne,de,_e,fe,ve);else break;R--,T--}if(ye>R){if(ye<=T){const W=T+1,le=W<ke?H[W].el:oe;for(;ye<=T;)v(null,H[ye]=ve?Fr(H[ye]):ki(H[ye]),j,le,ne,de,_e,fe,ve),ye++}}else if(ye>T)for(;ye<=R;)se(w[ye],ne,de,!0),ye++;else{const W=ye,le=ye,ce=new Map;for(ye=le;ye<=T;ye++){const $e=H[ye]=ve?Fr(H[ye]):ki(H[ye]);$e.key!=null&&ce.set($e.key,ye)}let pe,Ne=0;const Me=T-le+1;let Pe=!1,k=0;const Ee=new Array(Me);for(ye=0;ye<Me;ye++)Ee[ye]=0;for(ye=W;ye<=R;ye++){const $e=w[ye];if(Ne>=Me){se($e,ne,de,!0);continue}let Ge;if($e.key!=null)Ge=ce.get($e.key);else for(pe=le;pe<=T;pe++)if(Ee[pe-le]===0&&_s($e,H[pe])){Ge=pe;break}Ge===void 0?se($e,ne,de,!0):(Ee[Ge-le]=ye+1,Ge>=k?k=Ge:Pe=!0,v($e,H[Ge],j,null,ne,de,_e,fe,ve),Ne++)}const be=Pe?EM(Ee):ga;for(pe=be.length-1,ye=Me-1;ye>=0;ye--){const $e=le+ye,Ge=H[$e],Ze=$e+1<ke?H[$e+1].el:oe;Ee[ye]===0?v(null,Ge,j,Ze,ne,de,_e,fe,ve):Pe&&(pe<0||ye!==be[pe]?q(Ge,j,Ze,2):pe--)}}},q=(w,H,j,oe,ne=null)=>{const{el:de,type:_e,transition:fe,children:ve,shapeFlag:ye}=w;if(ye&6){q(w.component.subTree,H,j,oe);return}if(ye&128){w.suspense.move(H,j,oe);return}if(ye&64){_e.move(w,H,j,Ct);return}if(_e===wt){i(de,H,j);for(let R=0;R<ve.length;R++)q(ve[R],H,j,oe);i(w.anchor,H,j);return}if(_e===Wl){M(w,H,j);return}if(oe!==2&&ye&1&&fe)if(oe===0)fe.beforeEnter(de),i(de,H,j),Wn(()=>fe.enter(de),ne);else{const{leave:R,delayLeave:T,afterLeave:W}=fe,le=()=>i(de,H,j),ce=()=>{R(de,()=>{le(),W&&W()})};T?T(de,le,ce):ce()}else i(de,H,j)},se=(w,H,j,oe=!1,ne=!1)=>{const{type:de,props:_e,ref:fe,children:ve,dynamicChildren:ye,shapeFlag:ke,patchFlag:R,dirs:T,cacheIndex:W}=w;if(R===-2&&(ne=!1),fe!=null&&tc(fe,null,j,w,!0),W!=null&&(H.renderCache[W]=void 0),ke&256){H.ctx.deactivate(w);return}const le=ke&1&&T,ce=!xa(w);let pe;if(ce&&(pe=_e&&_e.onVnodeBeforeUnmount)&&Oi(pe,H,w),ke&6)ze(w.component,j,oe);else{if(ke&128){w.suspense.unmount(j,oe);return}le&&as(w,null,H,"beforeUnmount"),ke&64?w.type.remove(w,H,j,Ct,oe):ye&&!ye.hasOnce&&(de!==wt||R>0&&R&64)?Qe(ye,H,j,!1,!0):(de===wt&&R&384||!ne&&ke&16)&&Qe(ve,H,j),oe&&Re(w)}(ce&&(pe=_e&&_e.onVnodeUnmounted)||le)&&Wn(()=>{pe&&Oi(pe,H,w),le&&as(w,null,H,"unmounted")},j)},Re=w=>{const{type:H,el:j,anchor:oe,transition:ne}=w;if(H===wt){Ie(j,oe);return}if(H===Wl){A(w);return}const de=()=>{r(j),ne&&!ne.persisted&&ne.afterLeave&&ne.afterLeave()};if(w.shapeFlag&1&&ne&&!ne.persisted){const{leave:_e,delayLeave:fe}=ne,ve=()=>_e(j,de);fe?fe(w.el,de,ve):ve()}else de()},Ie=(w,H)=>{let j;for(;w!==H;)j=f(w),r(w),w=j;r(H)},ze=(w,H,j)=>{const{bum:oe,scope:ne,job:de,subTree:_e,um:fe,m:ve,a:ye}=w;Hd(ve),Hd(ye),oe&&Hl(oe),ne.stop(),de&&(de.flags|=8,se(_e,w,H,j)),fe&&Wn(fe,H),Wn(()=>{w.isUnmounted=!0},H),H&&H.pendingBranch&&!H.isUnmounted&&w.asyncDep&&!w.asyncResolved&&w.suspenseId===H.pendingId&&(H.deps--,H.deps===0&&H.resolve())},Qe=(w,H,j,oe=!1,ne=!1,de=0)=>{for(let _e=de;_e<w.length;_e++)se(w[_e],H,j,oe,ne)},et=w=>{if(w.shapeFlag&6)return et(w.component.subTree);if(w.shapeFlag&128)return w.suspense.next();const H=f(w.anchor||w.el),j=H&&H[Qg];return j?f(j):H};let je=!1;const ot=(w,H,j)=>{w==null?H._vnode&&se(H._vnode,null,null,!0):v(H._vnode||null,w,H,null,null,null,j),H._vnode=w,je||(je=!0,Ld(),Kg(),je=!1)},Ct={p:v,um:se,m:q,r:Re,mt:F,mc:N,pc:me,pbc:L,n:et,o:n};return{render:ot,hydrate:void 0,createApp:pM(ot)}}function pu({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function os({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function TM(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Yh(n,e,t=!1){const i=n.children,r=e.children;if(it(i)&&it(r))for(let s=0;s<i.length;s++){const a=i[s];let o=r[s];o.shapeFlag&1&&!o.dynamicChildren&&((o.patchFlag<=0||o.patchFlag===32)&&(o=r[s]=Fr(r[s]),o.el=a.el),!t&&o.patchFlag!==-2&&Yh(a,o)),o.type===Tc&&(o.el=a.el)}}function EM(n){const e=n.slice(),t=[0];let i,r,s,a,o;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,a=t.length-1;s<a;)o=s+a>>1,n[t[o]]<c?s=o+1:a=o;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,a=t[s-1];s-- >0;)t[s]=a,a=e[a];return t}function S0(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:S0(e)}function Hd(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}const wM=Symbol.for("v-scx"),AM=()=>Gl(wM);function ci(n,e,t){return T0(n,e,t)}function T0(n,e,t=Wt){const{immediate:i,deep:r,flush:s,once:a}=t,o=Dn({},t),l=e&&i||!e&&s!=="post";let c;if(wo){if(s==="sync"){const d=AM();c=d.__watcherHandles||(d.__watcherHandles=[])}else if(!l){const d=()=>{};return d.stop=Vi,d.resume=Vi,d.pause=Vi,d}}const u=Fn;o.call=(d,_,v)=>Ui(d,u,_,v);let h=!1;s==="post"?o.scheduler=d=>{Wn(d,u&&u.suspense)}:s!=="sync"&&(h=!0,o.scheduler=(d,_)=>{_?d():qh(d)}),o.augmentJob=d=>{e&&(d.flags|=4),h&&(d.flags|=2,u&&(d.id=u.uid,d.i=u))};const f=zb(n,e,o);return wo&&(c?c.push(f):l&&f()),f}function CM(n,e,t){const i=this.proxy,r=on(n)?n.includes(".")?E0(i,n):()=>i[n]:n.bind(i,i);let s;gt(e)?s=e:(s=e.handler,t=e);const a=Uo(this),o=T0(r,s.bind(i),t);return a(),o}function E0(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}const RM=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${jr(e)}Modifiers`]||n[`${Rs(e)}Modifiers`];function PM(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||Wt;let r=t;const s=e.startsWith("update:"),a=s&&RM(i,e.slice(7));a&&(a.trim&&(r=t.map(u=>on(u)?u.trim():u)),a.number&&(r=t.map(Zl)));let o,l=i[o=ou(e)]||i[o=ou(jr(e))];!l&&s&&(l=i[o=ou(Rs(e))]),l&&Ui(l,n,6,r);const c=i[o+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[o])return;n.emitted[o]=!0,Ui(c,n,6,r)}}function w0(n,e,t=!1){const i=e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let a={},o=!1;if(!gt(n)){const l=c=>{const u=w0(c,e,!0);u&&(o=!0,Dn(a,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!o?(Xt(n)&&i.set(n,null),null):(it(s)?s.forEach(l=>a[l]=null):Dn(a,s),Xt(n)&&i.set(n,a),a)}function Sc(n,e){return!n||!mc(e)?!1:(e=e.slice(2).replace(/Once$/,""),Ot(n,e[0].toLowerCase()+e.slice(1))||Ot(n,Rs(e))||Ot(n,e))}function Vd(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:a,attrs:o,emit:l,render:c,renderCache:u,props:h,data:f,setupState:d,ctx:_,inheritAttrs:v}=n,g=ec(n);let m,P;try{if(t.shapeFlag&4){const A=r||i,C=A;m=ki(c.call(C,A,u,h,d,f,_)),P=o}else{const A=e;m=ki(A.length>1?A(h,{attrs:o,slots:a,emit:l}):A(h,null)),P=e.props?o:LM(o)}}catch(A){mo.length=0,yc(A,n,1),m=Lt(Xn)}let M=m;if(P&&v!==!1){const A=Object.keys(P),{shapeFlag:C}=M;A.length&&C&7&&(s&&A.some(Fh)&&(P=DM(P,s)),M=qr(M,P,!1,!0))}return t.dirs&&(M=qr(M,null,!1,!0),M.dirs=M.dirs?M.dirs.concat(t.dirs):t.dirs),t.transition&&So(M,t.transition),m=M,ec(g),m}const LM=n=>{let e;for(const t in n)(t==="class"||t==="style"||mc(t))&&((e||(e={}))[t]=n[t]);return e},DM=(n,e)=>{const t={};for(const i in n)(!Fh(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function IM(n,e,t){const{props:i,children:r,component:s}=n,{props:a,children:o,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?Gd(i,a,c):!!a;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(a[f]!==i[f]&&!Sc(c,f))return!0}}}else return(r||o)&&(!o||!o.$stable)?!0:i===a?!1:i?a?Gd(i,a,c):!0:!!a;return!1}function Gd(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(e[s]!==n[s]&&!Sc(t,s))return!0}return!1}function UM({vnode:n,parent:e},t){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=e.vnode).el=t,e=e.parent;else break}}const A0=n=>n.__isSuspense;function NM(n,e){e&&e.pendingBranch?it(n)?e.effects.push(...n):e.effects.push(n):Gb(n)}const wt=Symbol.for("v-fgt"),Tc=Symbol.for("v-txt"),Xn=Symbol.for("v-cmt"),Wl=Symbol.for("v-stc"),mo=[];let ai=null;function De(n=!1){mo.push(ai=n?null:[])}function OM(){mo.pop(),ai=mo[mo.length-1]||null}let To=1;function Wd(n,e=!1){To+=n,n<0&&ai&&e&&(ai.hasOnce=!0)}function C0(n){return n.dynamicChildren=To>0?ai||ga:null,OM(),To>0&&ai&&ai.push(n),n}function Be(n,e,t,i,r,s){return C0(D(n,e,t,i,r,s,!0))}function Wi(n,e,t,i,r){return C0(Lt(n,e,t,i,r,!0))}function Eo(n){return n?n.__v_isVNode===!0:!1}function _s(n,e){return n.type===e.type&&n.key===e.key}const R0=({key:n})=>n??null,$l=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?on(n)||Bn(n)||gt(n)?{i:Pn,r:n,k:e,f:!!t}:n:null);function D(n,e=null,t=null,i=0,r=null,s=n===wt?0:1,a=!1,o=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&R0(e),ref:e&&$l(e),scopeId:Zg,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Pn};return o?(Zh(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=on(t)?8:16),To>0&&!a&&ai&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&ai.push(l),l}const Lt=FM;function FM(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===sM)&&(n=Xn),Eo(n)){const o=qr(n,e,!0);return t&&Zh(o,t),To>0&&!s&&ai&&(o.shapeFlag&6?ai[ai.indexOf(n)]=o:ai.push(o)),o.patchFlag=-2,o}if(KM(n)&&(n=n.__vccOpts),e){e=kM(e);let{class:o,style:l}=e;o&&!on(o)&&(e.class=Kt(o)),Xt(l)&&(jh(l)&&!it(l)&&(l=Dn({},l)),e.style=ti(l))}const a=on(n)?1:A0(n)?128:Jg(n)?64:Xt(n)?4:gt(n)?2:0;return D(n,e,t,i,r,a,s,!0)}function kM(n){return n?jh(n)||g0(n)?Dn({},n):n:null}function qr(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:a,children:o,transition:l}=n,c=e?zM(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&R0(c),ref:e&&e.ref?t&&s?it(s)?s.concat($l(e)):[s,$l(e)]:$l(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:o,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==wt?a===-1?16:a|16:a,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&qr(n.ssContent),ssFallback:n.ssFallback&&qr(n.ssFallback),el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&So(u,l.clone(u)),u}function oi(n=" ",e=0){return Lt(Tc,null,n,e)}function BM(n,e){const t=Lt(Wl,null,n);return t.staticCount=e,t}function Jt(n="",e=!1){return e?(De(),Wi(Xn,null,n)):Lt(Xn,null,n)}function ki(n){return n==null||typeof n=="boolean"?Lt(Xn):it(n)?Lt(wt,null,n.slice()):Eo(n)?Fr(n):Lt(Tc,null,String(n))}function Fr(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:qr(n)}function Zh(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(it(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),Zh(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!g0(e)?e._ctx=Pn:r===3&&Pn&&(Pn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else gt(e)?(e={default:e,_ctx:Pn},t=32):(e=String(e),i&64?(t=16,e=[oi(e)]):t=8);n.children=e,n.shapeFlag|=t}function zM(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=Kt([e.class,i.class]));else if(r==="style")e.style=ti([e.style,i.style]);else if(mc(r)){const s=e[r],a=i[r];a&&s!==a&&!(it(s)&&s.includes(a))&&(e[r]=s?[].concat(s,a):a)}else r!==""&&(e[r]=i[r])}return e}function Oi(n,e,t,i=null){Ui(n,e,7,[t,i])}const HM=d0();let VM=0;function GM(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||HM,s={uid:VM++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new db(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:_0(i,r),emitsOptions:w0(i,r),emit:null,emitted:null,propsDefaults:Wt,inheritAttrs:i.inheritAttrs,ctx:Wt,data:Wt,props:Wt,attrs:Wt,slots:Wt,refs:Wt,setupState:Wt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=PM.bind(null,s),n.ce&&n.ce(s),s}let Fn=null;const WM=()=>Fn||Pn;let ic,gh;{const n=vc(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(a=>a(s)):r[0](s)}};ic=e("__VUE_INSTANCE_SETTERS__",t=>Fn=t),gh=e("__VUE_SSR_SETTERS__",t=>wo=t)}const Uo=n=>{const e=Fn;return ic(n),n.scope.on(),()=>{n.scope.off(),ic(e)}},$d=()=>{Fn&&Fn.scope.off(),ic(null)};function P0(n){return n.vnode.shapeFlag&4}let wo=!1;function $M(n,e=!1,t=!1){e&&gh(e);const{props:i,children:r}=n.vnode,s=P0(n);gM(n,i,s,e),xM(n,r,t);const a=s?XM(n,e):void 0;return e&&gh(!1),a}function XM(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,oM);const{setup:i}=t;if(i){Zr();const r=n.setupContext=i.length>1?qM(n):null,s=Uo(n),a=Do(i,n,0,[n.props,r]),o=Mg(a);if(Qr(),s(),(o||n.sp)&&!xa(n)&&o0(n),o){if(a.then($d,$d),e)return a.then(l=>{Xd(n,l)}).catch(l=>{yc(l,n,0)});n.asyncDep=a}else Xd(n,a)}else L0(n)}function Xd(n,e,t){gt(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:Xt(e)&&(n.setupState=Xg(e)),L0(n)}function L0(n,e,t){const i=n.type;n.render||(n.render=i.render||Vi);{const r=Uo(n);Zr();try{lM(n)}finally{Qr(),r()}}}const jM={get(n,e){return Nn(n,"get",""),n[e]}};function qM(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,jM),slots:n.slots,emit:n.emit,expose:e}}function Ec(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Xg(Ub(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in po)return po[t](n)},has(e,t){return t in e||t in po}})):n.proxy}function KM(n){return gt(n)&&"__vccOpts"in n}const Ht=(n,e)=>kb(n,e,wo);function YM(n,e,t){const i=arguments.length;return i===2?Xt(e)&&!it(e)?Eo(e)?Lt(n,null,[e]):Lt(n,e):Lt(n,null,e):(i>3?t=Array.prototype.slice.call(arguments,2):i===3&&Eo(t)&&(t=[t]),Lt(n,e,t))}const ZM="3.5.13";/**
* @vue/runtime-dom v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let vh;const jd=typeof window<"u"&&window.trustedTypes;if(jd)try{vh=jd.createPolicy("vue",{createHTML:n=>n})}catch{}const D0=vh?n=>vh.createHTML(n):n=>n,QM="http://www.w3.org/2000/svg",JM="http://www.w3.org/1998/Math/MathML",or=typeof document<"u"?document:null,qd=or&&or.createElement("template"),eS={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?or.createElementNS(QM,n):e==="mathml"?or.createElementNS(JM,n):t?or.createElement(n,{is:t}):or.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>or.createTextNode(n),createComment:n=>or.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>or.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const a=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{qd.innerHTML=D0(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const o=qd.content;if(i==="svg"||i==="mathml"){const l=o.firstChild;for(;l.firstChild;)o.appendChild(l.firstChild);o.removeChild(l)}e.insertBefore(o,t)}return[a?a.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Ar="transition",Ka="animation",Ao=Symbol("_vtc"),I0={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},tS=Dn({},n0,I0),nS=n=>(n.displayName="Transition",n.props=tS,n),iS=nS((n,{slots:e})=>YM(qb,rS(n),e)),ls=(n,e=[])=>{it(n)?n.forEach(t=>t(...e)):n&&n(...e)},Kd=n=>n?it(n)?n.some(e=>e.length>1):n.length>1:!1;function rS(n){const e={};for(const $ in n)$ in I0||(e[$]=n[$]);if(n.css===!1)return e;const{name:t="v",type:i,duration:r,enterFromClass:s=`${t}-enter-from`,enterActiveClass:a=`${t}-enter-active`,enterToClass:o=`${t}-enter-to`,appearFromClass:l=s,appearActiveClass:c=a,appearToClass:u=o,leaveFromClass:h=`${t}-leave-from`,leaveActiveClass:f=`${t}-leave-active`,leaveToClass:d=`${t}-leave-to`}=n,_=sS(r),v=_&&_[0],g=_&&_[1],{onBeforeEnter:m,onEnter:P,onEnterCancelled:M,onLeave:A,onLeaveCancelled:C,onBeforeAppear:x=m,onAppear:E=P,onAppearCancelled:N=M}=e,b=($,re,F,Y)=>{$._enterCancelled=Y,cs($,re?u:o),cs($,re?c:a),F&&F()},L=($,re)=>{$._isLeaving=!1,cs($,h),cs($,d),cs($,f),re&&re()},X=$=>(re,F)=>{const Y=$?E:P,te=()=>b(re,$,F);ls(Y,[re,te]),Yd(()=>{cs(re,$?l:s),Qi(re,$?u:o),Kd(Y)||Zd(re,i,v,te)})};return Dn(e,{onBeforeEnter($){ls(m,[$]),Qi($,s),Qi($,a)},onBeforeAppear($){ls(x,[$]),Qi($,l),Qi($,c)},onEnter:X(!1),onAppear:X(!0),onLeave($,re){$._isLeaving=!0;const F=()=>L($,re);Qi($,h),$._enterCancelled?(Qi($,f),ep()):(ep(),Qi($,f)),Yd(()=>{$._isLeaving&&(cs($,h),Qi($,d),Kd(A)||Zd($,i,g,F))}),ls(A,[$,F])},onEnterCancelled($){b($,!1,void 0,!0),ls(M,[$])},onAppearCancelled($){b($,!0,void 0,!0),ls(N,[$])},onLeaveCancelled($){L($),ls(C,[$])}})}function sS(n){if(n==null)return null;if(Xt(n))return[mu(n.enter),mu(n.leave)];{const e=mu(n);return[e,e]}}function mu(n){return sb(n)}function Qi(n,e){e.split(/\s+/).forEach(t=>t&&n.classList.add(t)),(n[Ao]||(n[Ao]=new Set)).add(e)}function cs(n,e){e.split(/\s+/).forEach(i=>i&&n.classList.remove(i));const t=n[Ao];t&&(t.delete(e),t.size||(n[Ao]=void 0))}function Yd(n){requestAnimationFrame(()=>{requestAnimationFrame(n)})}let aS=0;function Zd(n,e,t,i){const r=n._endId=++aS,s=()=>{r===n._endId&&i()};if(t!=null)return setTimeout(s,t);const{type:a,timeout:o,propCount:l}=oS(n,e);if(!a)return i();const c=a+"end";let u=0;const h=()=>{n.removeEventListener(c,f),s()},f=d=>{d.target===n&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},o+1),n.addEventListener(c,f)}function oS(n,e){const t=window.getComputedStyle(n),i=_=>(t[_]||"").split(", "),r=i(`${Ar}Delay`),s=i(`${Ar}Duration`),a=Qd(r,s),o=i(`${Ka}Delay`),l=i(`${Ka}Duration`),c=Qd(o,l);let u=null,h=0,f=0;e===Ar?a>0&&(u=Ar,h=a,f=s.length):e===Ka?c>0&&(u=Ka,h=c,f=l.length):(h=Math.max(a,c),u=h>0?a>c?Ar:Ka:null,f=u?u===Ar?s.length:l.length:0);const d=u===Ar&&/\b(transform|all)(,|$)/.test(i(`${Ar}Property`).toString());return{type:u,timeout:h,propCount:f,hasTransform:d}}function Qd(n,e){for(;n.length<e.length;)n=n.concat(n);return Math.max(...e.map((t,i)=>Jd(t)+Jd(n[i])))}function Jd(n){return n==="auto"?0:Number(n.slice(0,-1).replace(",","."))*1e3}function ep(){return document.body.offsetHeight}function lS(n,e,t){const i=n[Ao];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const rc=Symbol("_vod"),U0=Symbol("_vsh"),wc={beforeMount(n,{value:e},{transition:t}){n[rc]=n.style.display==="none"?"":n.style.display,t&&e?t.beforeEnter(n):Ya(n,e)},mounted(n,{value:e},{transition:t}){t&&e&&t.enter(n)},updated(n,{value:e,oldValue:t},{transition:i}){!e!=!t&&(i?e?(i.beforeEnter(n),Ya(n,!0),i.enter(n)):i.leave(n,()=>{Ya(n,!1)}):Ya(n,e))},beforeUnmount(n,{value:e}){Ya(n,e)}};function Ya(n,e){n.style.display=e?n[rc]:"none",n[U0]=!e}const cS=Symbol(""),uS=/(^|;)\s*display\s*:/;function hS(n,e,t){const i=n.style,r=on(t);let s=!1;if(t&&!r){if(e)if(on(e))for(const a of e.split(";")){const o=a.slice(0,a.indexOf(":")).trim();t[o]==null&&Xl(i,o,"")}else for(const a in e)t[a]==null&&Xl(i,a,"");for(const a in t)a==="display"&&(s=!0),Xl(i,a,t[a])}else if(r){if(e!==t){const a=i[cS];a&&(t+=";"+a),i.cssText=t,s=uS.test(t)}}else e&&n.removeAttribute("style");rc in n&&(n[rc]=s?i.display:"",n[U0]&&(i.display="none"))}const tp=/\s*!important$/;function Xl(n,e,t){if(it(t))t.forEach(i=>Xl(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=fS(n,e);tp.test(t)?n.setProperty(Rs(i),t.replace(tp,""),"important"):n[i]=t}}const np=["Webkit","Moz","ms"],gu={};function fS(n,e){const t=gu[e];if(t)return t;let i=jr(e);if(i!=="filter"&&i in n)return gu[e]=i;i=Eg(i);for(let r=0;r<np.length;r++){const s=np[r]+i;if(s in n)return gu[e]=s}return e}const ip="http://www.w3.org/1999/xlink";function rp(n,e,t,i,r,s=hb(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(ip,e.slice(6,e.length)):n.setAttributeNS(ip,e,t):t==null||s&&!Ag(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Ii(t)?String(t):t)}function sp(n,e,t,i,r){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?D0(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const o=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(o!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let a=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=Ag(t):t==null&&o==="string"?(t="",a=!0):o==="number"&&(t=0,a=!0)}try{n[e]=t}catch{}a&&n.removeAttribute(r||e)}function ur(n,e,t,i){n.addEventListener(e,t,i)}function dS(n,e,t,i){n.removeEventListener(e,t,i)}const ap=Symbol("_vei");function pS(n,e,t,i,r=null){const s=n[ap]||(n[ap]={}),a=s[e];if(i&&a)a.value=i;else{const[o,l]=mS(e);if(i){const c=s[e]=_S(i,r);ur(n,o,c,l)}else a&&(dS(n,o,a,l),s[e]=void 0)}}const op=/(?:Once|Passive|Capture)$/;function mS(n){let e;if(op.test(n)){e={};let i;for(;i=n.match(op);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Rs(n.slice(2)),e]}let vu=0;const gS=Promise.resolve(),vS=()=>vu||(gS.then(()=>vu=0),vu=Date.now());function _S(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;Ui(yS(i,t.value),e,5,[i])};return t.value=n,t.attached=vS(),t}function yS(n,e){if(it(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const lp=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,xS=(n,e,t,i,r,s)=>{const a=r==="svg";e==="class"?lS(n,i,a):e==="style"?hS(n,t,i):mc(e)?Fh(e)||pS(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):bS(n,e,i,a))?(sp(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&rp(n,e,i,a,s,e!=="value")):n._isVueCE&&(/[A-Z]/.test(e)||!on(i))?sp(n,jr(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),rp(n,e,i,a))};function bS(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&lp(e)&&gt(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return lp(e)&&on(t)?!1:e in n}const Kr=n=>{const e=n.props["onUpdate:modelValue"]||!1;return it(e)?t=>Hl(e,t):e};function MS(n){n.target.composing=!0}function cp(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const _i=Symbol("_assign"),ft={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n[_i]=Kr(r);const s=i||r.props&&r.props.type==="number";ur(n,e?"change":"input",a=>{if(a.target.composing)return;let o=n.value;t&&(o=o.trim()),s&&(o=Zl(o)),n[_i](o)}),t&&ur(n,"change",()=>{n.value=n.value.trim()}),e||(ur(n,"compositionstart",MS),ur(n,"compositionend",cp),ur(n,"change",cp))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},a){if(n[_i]=Kr(a),n.composing)return;const o=(s||n.type==="number")&&!/^0\d/.test(n.value)?Zl(n.value):n.value,l=e??"";o!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l))}},_h={deep:!0,created(n,e,t){n[_i]=Kr(t),ur(n,"change",()=>{const i=n._modelValue,r=wa(n),s=n.checked,a=n[_i];if(it(i)){const o=zh(i,r),l=o!==-1;if(s&&!l)a(i.concat(r));else if(!s&&l){const c=[...i];c.splice(o,1),a(c)}}else if(Fa(i)){const o=new Set(i);s?o.add(r):o.delete(r),a(o)}else a(N0(n,s))})},mounted:up,beforeUpdate(n,e,t){n[_i]=Kr(t),up(n,e,t)}};function up(n,{value:e,oldValue:t},i){n._modelValue=e;let r;if(it(e))r=zh(e,i.props.value)>-1;else if(Fa(e))r=e.has(i.props.value);else{if(e===t)return;r=Es(e,N0(n,!0))}n.checked!==r&&(n.checked=r)}const hp={created(n,{value:e},t){n.checked=Es(e,t.props.value),n[_i]=Kr(t),ur(n,"change",()=>{n[_i](wa(n))})},beforeUpdate(n,{value:e,oldValue:t},i){n[_i]=Kr(i),e!==t&&(n.checked=Es(e,i.props.value))}},_u={deep:!0,created(n,{value:e,modifiers:{number:t}},i){const r=Fa(e);ur(n,"change",()=>{const s=Array.prototype.filter.call(n.options,a=>a.selected).map(a=>t?Zl(wa(a)):wa(a));n[_i](n.multiple?r?new Set(s):s:s[0]),n._assigning=!0,Io(()=>{n._assigning=!1})}),n[_i]=Kr(i)},mounted(n,{value:e}){fp(n,e)},beforeUpdate(n,e,t){n[_i]=Kr(t)},updated(n,{value:e}){n._assigning||fp(n,e)}};function fp(n,e){const t=n.multiple,i=it(e);if(!(t&&!i&&!Fa(e))){for(let r=0,s=n.options.length;r<s;r++){const a=n.options[r],o=wa(a);if(t)if(i){const l=typeof o;l==="string"||l==="number"?a.selected=e.some(c=>String(c)===String(o)):a.selected=zh(e,o)>-1}else a.selected=e.has(o);else if(Es(wa(a),e)){n.selectedIndex!==r&&(n.selectedIndex=r);return}}!t&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function wa(n){return"_value"in n?n._value:n.value}function N0(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const SS=["ctrl","shift","alt","meta"],TS={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>SS.some(t=>n[`${t}Key`]&&!e.includes(t))},gr=(n,e)=>{const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(r,...s)=>{for(let a=0;a<e.length;a++){const o=TS[e[a]];if(o&&o(r,e))return}return n(r,...s)})},ES=Dn({patchProp:xS},eS);let dp;function wS(){return dp||(dp=MM(ES))}const AS=(...n)=>{const e=wS().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=RS(i);if(!r)return;const s=e._component;!gt(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const a=t(r,!1,CS(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),a},e};function CS(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function RS(n){return on(n)?document.querySelector(n):n}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qh="157",$s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},PS=0,pp=1,LS=2,Jh=1,DS=2,ar=3,vr=0,qn=1,pi=2,xn=0,Ma=1,yh=2,mp=3,gp=4,ef=5,zi=100,IS=101,US=102,vp=103,_p=104,Co=200,O0=201,NS=202,OS=203,F0=204,k0=205,B0=206,FS=207,tf=208,kS=209,BS=210,zS=0,HS=1,VS=2,xh=3,GS=4,WS=5,$S=6,XS=7,z0=0,jS=1,qS=2,Gi=0,H0=1,V0=2,G0=3,W0=4,KS=5,$0=300,Aa=301,Ca=302,sc=303,bh=304,Ac=306,_r=1e3,Jn=1001,ac=1002,rn=1003,Mh=1004,jl=1005,dn=1006,X0=1007,Yr=1008,$r=1009,YS=1010,ZS=1011,nf=1012,j0=1013,Hr=1014,li=1015,kn=1016,q0=1017,K0=1018,Xr=1020,QS=1021,mi=1023,Y0=1024,JS=1025,Ss=1026,As=1027,Z0=1028,Q0=1029,e1=1030,J0=1031,ev=1033,yu=33776,xu=33777,bu=33778,Mu=33779,yp=35840,xp=35841,bp=35842,Mp=35843,t1=36196,Sp=37492,Tp=37496,Ep=37808,wp=37809,Ap=37810,Cp=37811,Rp=37812,Pp=37813,Lp=37814,Dp=37815,Ip=37816,Up=37817,Np=37818,Op=37819,Fp=37820,kp=37821,Su=36492,Bp=36494,zp=36495,n1=36283,Hp=36284,Vp=36285,Gp=36286,Ro=2300,Ra=2301,Tu=2302,Wp=2400,$p=2401,Xp=2402,i1=2500,r1=0,tv=1,Sh=2,nv=3e3,Ts=3001,s1=3200,iv=3201,rf=0,a1=1,gi="",sn="srgb",Sn="srgb-linear",sf="display-p3",Cc="display-p3-linear",oc="linear",Yt="srgb",lc="rec709",cc="p3",Eu=7680,o1=519,l1=512,c1=513,u1=514,h1=515,f1=516,d1=517,p1=518,m1=519,Th=35044,jp="300 es",Eh=1035,fr=2e3,uc=2001;class Ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qp=1234567;const go=Math.PI/180,Pa=180/Math.PI;function Li(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function bn(n,e,t){return Math.max(e,Math.min(t,n))}function af(n,e){return(n%e+e)%e}function g1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function v1(n,e,t){return n!==e?(t-n)/(e-n):0}function vo(n,e,t){return(1-t)*n+t*e}function _1(n,e,t,i){return vo(n,e,1-Math.exp(-t*i))}function y1(n,e=1){return e-Math.abs(af(n,e*2)-e)}function x1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function b1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function M1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function S1(n,e){return n+Math.random()*(e-n)}function T1(n){return n*(.5-Math.random())}function E1(n){n!==void 0&&(qp=n);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function w1(n){return n*go}function A1(n){return n*Pa}function wh(n){return(n&n-1)===0&&n!==0}function rv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function C1(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ln={DEG2RAD:go,RAD2DEG:Pa,generateUUID:Li,clamp:bn,euclideanModulo:af,mapLinear:g1,inverseLerp:v1,lerp:vo,damp:_1,pingpong:y1,smoothstep:x1,smootherstep:b1,randInt:M1,randFloat:S1,randFloatSpread:T1,seededRandom:E1,degToRad:w1,radToDeg:A1,isPowerOfTwo:wh,ceilPowerOfTwo:rv,floorPowerOfTwo:hc,setQuaternionFromProperEuler:C1,normalize:zt,denormalize:Hi};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class St{constructor(e,t,i,r,s,a,o,l,c){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],_=i[8],v=r[0],g=r[3],m=r[6],P=r[1],M=r[4],A=r[7],C=r[2],x=r[5],E=r[8];return s[0]=a*v+o*P+l*C,s[3]=a*g+o*M+l*x,s[6]=a*m+o*A+l*E,s[1]=c*v+u*P+h*C,s[4]=c*g+u*M+h*x,s[7]=c*m+u*A+h*E,s[2]=f*v+d*P+_*C,s[5]=f*g+d*M+_*x,s[8]=f*m+d*A+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,_=t*h+i*f+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wu.makeScale(e,t)),this}rotate(e){return this.premultiply(wu.makeRotation(-e)),this}translate(e,t){return this.premultiply(wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wu=new St;function sv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R1(){const n=Po("canvas");return n.style.display="block",n}const Kp={};function _o(n){n in Kp||(Kp[n]=!0,console.warn(n))}const Yp=new St().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zp=new St().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sl={[Sn]:{transfer:oc,primaries:lc,toReference:n=>n,fromReference:n=>n},[sn]:{transfer:Yt,primaries:lc,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Cc]:{transfer:oc,primaries:cc,toReference:n=>n.applyMatrix3(Zp),fromReference:n=>n.applyMatrix3(Yp)},[sf]:{transfer:Yt,primaries:cc,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Zp),fromReference:n=>n.applyMatrix3(Yp).convertLinearToSRGB()}},P1=new Set([Sn,Cc]),Ft={enabled:!0,_workingColorSpace:Sn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!P1.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=sl[e].toReference,r=sl[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return sl[n].primaries},getTransfer:function(n){return n===gi?oc:sl[n].transfer}};function Sa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Au(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let js;class av{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=Po("canvas")),js.width=e.width,js.height=e.height;const i=js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Po("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Sa(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sa(t[i]/255)*255):t[i]=Sa(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L1=0;class ov{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Li(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Cu(r[a].image)):s.push(Cu(r[a]))}else s=Cu(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?av.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let D1=0;class Ln extends Ps{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=Jn,r=Jn,s=dn,a=Yr,o=mi,l=$r,c=Ln.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Li(),this.name="",this.source=new ov(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(_o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ts?sn:gi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===sn?Ts:nv}set encoding(e){_o("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ts?sn:gi}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=$0;Ln.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,i=0,r=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,A=(d+1)/2,C=(m+1)/2,x=(u+f)/4,E=(h+v)/4,N=(_+g)/4;return M>A&&M>C?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=x/i,s=E/i):A>C?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=x/r,s=N/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=E/s,r=N/s),this.set(i,r,s,t),this}let P=Math.sqrt((g-_)*(g-_)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(P)<.001&&(P=1),this.x=(g-_)/P,this.y=(h-v)/P,this.z=(f-u)/P,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class I1 extends Ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(_o("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ts?sn:gi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ln(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ov(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends I1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lv extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class U1 extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],d=s[a+1],_=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=v;return}if(h!==v||l!==f||c!==d||u!==_){let g=1-o;const m=l*f+c*d+u*_+h*v,P=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const C=Math.sqrt(M),x=Math.atan2(C,m*P);g=Math.sin(g*x)/C,o=Math.sin(o*x)/C}const A=o*P;if(l=l*g+f*A,c=c*g+d*A,u=u*g+_*A,h=h*g+v*A,g===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],d=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-o*d,e[t+2]=c*_+u*d+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),d=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=l*t+a*r-o*i,u=l*i+o*t-s*r,h=l*r+s*i-a*t,f=-s*t-a*i-o*r;return this.x=c*l+f*-s+u*-o-h*-a,this.y=u*l+f*-a+h*-s-c*-o,this.z=h*l+f*-o+c*-a-u*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ru=new z,Qp=new Mn;class yi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){if(e.updateWorldMatrix(!1,!1),e.boundingBox!==void 0)e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox),qs.applyMatrix4(e.matrixWorld),this.union(qs);else{const r=e.geometry;if(r!==void 0)if(t&&r.attributes!==void 0&&r.attributes.position!==void 0){const s=r.attributes.position;for(let a=0,o=s.count;a<o;a++)er.fromBufferAttribute(s,a).applyMatrix4(e.matrixWorld),this.expandByPoint(er)}else r.boundingBox===null&&r.computeBoundingBox(),qs.copy(r.boundingBox),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),al.subVectors(this.max,Za),Ks.subVectors(e.a,Za),Ys.subVectors(e.b,Za),Zs.subVectors(e.c,Za),Cr.subVectors(Ys,Ks),Rr.subVectors(Zs,Ys),us.subVectors(Ks,Zs);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-us.z,us.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,us.z,0,-us.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-us.y,us.x,0];return!Pu(t,Ks,Ys,Zs,al)||(t=[1,0,0,0,1,0,0,0,1],!Pu(t,Ks,Ys,Zs,al))?!1:(ol.crossVectors(Cr,Rr),t=[ol.x,ol.y,ol.z],Pu(t,Ks,Ys,Zs,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ji=[new z,new z,new z,new z,new z,new z,new z,new z],er=new z,qs=new yi,Ks=new z,Ys=new z,Zs=new z,Cr=new z,Rr=new z,us=new z,Za=new z,al=new z,ol=new z,hs=new z;function Pu(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){hs.fromArray(n,s);const o=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const N1=new yi,Qa=new z,Lu=new z;class Xi{constructor(e=new z,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):N1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const t=Qa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(Lu)),this.expandByPoint(Qa.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const tr=new z,Du=new z,ll=new z,Pr=new z,Iu=new z,cl=new z,Uu=new z;class ka{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Du.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Du);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ll),o=Pr.dot(this.direction),l=-Pr.dot(ll),c=Pr.lengthSq(),u=Math.abs(1-a*a);let h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=s*u,h>=0)if(f>=-_)if(f<=_){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Du).addScaledVector(ll,f),d}intersectSphere(e,t){tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){Iu.subVectors(t,e),cl.subVectors(i,e),Uu.crossVectors(Iu,cl);let a=this.direction.dot(Uu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pr.subVectors(this.origin,e);const l=o*this.direction.dot(cl.crossVectors(Pr,cl));if(l<0)return null;const c=o*this.direction.dot(Iu.cross(Pr));if(c<0||l+c>a)return null;const u=-o*Pr.dot(Uu);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,r,s,a,o,l,c,u,h,f,d,_,v,g){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,f,d,_,v,g)}set(e,t,i,r,s,a,o,l,c,u,h,f,d,_,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Qs.setFromMatrixColumn(e,0).length(),s=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,d=a*h,_=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,_=c*u,v=c*h;t[0]=f+v*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,_=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,_=o*u,v=o*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=_*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-v*h}else if(e.order==="XZY"){const f=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O1,e,F1)}lookAt(e,t,i){const r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Lr.crossVectors(i,ii),Lr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Lr.crossVectors(i,ii)),Lr.normalize(),ul.crossVectors(ii,Lr),r[0]=Lr.x,r[4]=ul.x,r[8]=ii.x,r[1]=Lr.y,r[5]=ul.y,r[9]=ii.y,r[2]=Lr.z,r[6]=ul.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],_=i[2],v=i[6],g=i[10],m=i[14],P=i[3],M=i[7],A=i[11],C=i[15],x=r[0],E=r[4],N=r[8],b=r[12],L=r[1],X=r[5],$=r[9],re=r[13],F=r[2],Y=r[6],te=r[10],J=r[14],me=r[3],ae=r[7],ge=r[11],q=r[15];return s[0]=a*x+o*L+l*F+c*me,s[4]=a*E+o*X+l*Y+c*ae,s[8]=a*N+o*$+l*te+c*ge,s[12]=a*b+o*re+l*J+c*q,s[1]=u*x+h*L+f*F+d*me,s[5]=u*E+h*X+f*Y+d*ae,s[9]=u*N+h*$+f*te+d*ge,s[13]=u*b+h*re+f*J+d*q,s[2]=_*x+v*L+g*F+m*me,s[6]=_*E+v*X+g*Y+m*ae,s[10]=_*N+v*$+g*te+m*ge,s[14]=_*b+v*re+g*J+m*q,s[3]=P*x+M*L+A*F+C*me,s[7]=P*E+M*X+A*Y+C*ae,s[11]=P*N+M*$+A*te+C*ge,s[15]=P*b+M*re+A*J+C*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],v=e[7],g=e[11],m=e[15];return _*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*d-i*l*d)+v*(+t*l*d-t*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+g*(+t*c*h-t*o*d-s*a*h+i*a*d+s*o*u-i*c*u)+m*(-r*o*u-t*l*h+t*o*f+r*a*h-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],v=e[13],g=e[14],m=e[15],P=h*g*c-v*f*c+v*l*d-o*g*d-h*l*m+o*f*m,M=_*f*c-u*g*c-_*l*d+a*g*d+u*l*m-a*f*m,A=u*v*c-_*h*c+_*o*d-a*v*d-u*o*m+a*h*m,C=_*h*l-u*v*l-_*o*f+a*v*f+u*o*g-a*h*g,x=t*P+i*M+r*A+s*C;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/x;return e[0]=P*E,e[1]=(v*f*s-h*g*s-v*r*d+i*g*d+h*r*m-i*f*m)*E,e[2]=(o*g*s-v*l*s+v*r*c-i*g*c-o*r*m+i*l*m)*E,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*d-i*l*d)*E,e[4]=M*E,e[5]=(u*g*s-_*f*s+_*r*d-t*g*d-u*r*m+t*f*m)*E,e[6]=(_*l*s-a*g*s-_*r*c+t*g*c+a*r*m-t*l*m)*E,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*d+t*l*d)*E,e[8]=A*E,e[9]=(_*h*s-u*v*s-_*i*d+t*v*d+u*i*m-t*h*m)*E,e[10]=(a*v*s-_*o*s+_*i*c-t*v*c-a*i*m+t*o*m)*E,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*d-t*o*d)*E,e[12]=C*E,e[13]=(u*v*r-_*h*r+_*i*f-t*v*f-u*i*g+t*h*g)*E,e[14]=(_*o*r-a*v*r-_*i*l+t*v*l+a*i*g-t*o*g)*E,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*f+t*o*f)*E,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,_=s*h,v=a*u,g=a*h,m=o*h,P=l*c,M=l*u,A=l*h,C=i.x,x=i.y,E=i.z;return r[0]=(1-(v+m))*C,r[1]=(d+A)*C,r[2]=(_-M)*C,r[3]=0,r[4]=(d-A)*x,r[5]=(1-(f+m))*x,r[6]=(g+P)*x,r[7]=0,r[8]=(_+M)*E,r[9]=(g-P)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Qs.set(r[0],r[1],r[2]).length();const a=Qs.set(r[4],r[5],r[6]).length(),o=Qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);const c=1/s,u=1/a,h=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=fr){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let d,_;if(o===fr)d=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===uc)d=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=fr){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(a-s),f=(t+e)*c,d=(i+r)*u;let _,v;if(o===fr)_=(a+s)*h,v=-2*h;else if(o===uc)_=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qs=new z,Ei=new vt,O1=new z(0,0,0),F1=new z(1,1,1),Lr=new z,ul=new z,ii=new z,Jp=new vt,em=new Mn;class No{constructor(e=0,t=0,i=0,r=No.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(bn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return em.setFromEuler(this),this.setFromQuaternion(em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}No.DEFAULT_ORDER="XYZ";class of{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let k1=0;const tm=new z,Js=new Mn,nr=new vt,hl=new z,Ja=new z,B1=new z,z1=new Mn,nm=new z(1,0,0),im=new z(0,1,0),rm=new z(0,0,1),H1={type:"added"},V1={type:"removed"};class en extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new z,t=new No,i=new Mn,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new St}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(nm,e)}rotateY(e){return this.rotateOnAxis(im,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return tm.copy(e).applyQuaternion(this.quaternion),this.position.add(tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nm,e)}translateY(e){return this.translateOnAxis(im,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hl.copy(e):hl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Ja,hl,this.up):nr.lookAt(hl,Ja,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Js.setFromRotationMatrix(nr),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(H1)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V1)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let i=[];this[e]===t&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const a=this.children[r].getObjectsByProperty(e,t);a.length>0&&(i=i.concat(a))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,B1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,z1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}en.DEFAULT_UP=new z(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new z,ir=new z,Nu=new z,rr=new z,ea=new z,ta=new z,sm=new z,Ou=new z,Fu=new z,ku=new z;let fl=!1;class Ai{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),ir.subVectors(i,t),Nu.subVectors(e,t);const a=wi.dot(wi),o=wi.dot(ir),l=wi.dot(Nu),c=ir.dot(ir),u=ir.dot(Nu),h=a*c-o*o;if(h===0)return s.set(-2,-1,-1);const f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr),rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getUV(e,t,i,r,s,a,o,l){return fl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fl=!0),this.getInterpolation(e,t,i,r,s,a,o,l)}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,rr),l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(o,rr.z),l}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),ir.subVectors(e,t),wi.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),wi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return fl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fl=!0),Ai.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ea.subVectors(r,i),ta.subVectors(s,i),Ou.subVectors(e,i);const l=ea.dot(Ou),c=ta.dot(Ou);if(l<=0&&c<=0)return t.copy(i);Fu.subVectors(e,r);const u=ea.dot(Fu),h=ta.dot(Fu);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(ea,a);ku.subVectors(e,s);const d=ea.dot(ku),_=ta.dot(ku);if(_>=0&&d<=_)return t.copy(s);const v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(ta,o);const g=u*_-d*h;if(g<=0&&h-u>=0&&d-_>=0)return sm.subVectors(s,r),o=(h-u)/(h-u+(d-_)),t.copy(r).addScaledVector(sm,o);const m=1/(g+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let G1=0;class Di extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Ma,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F0,this.blendDst=k0,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=xh,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eu,this.stencilZFail=Eu,this.stencilZPass=Eu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ma&&(i.blending=this.blending),this.side!==vr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.stencilWrite=this.stencilWrite,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const cv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Bu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class at{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=af(e,1),t=bn(t,0,1),i=bn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Bu(a,s,e+1/3),this.g=Bu(a,s,e),this.b=Bu(a,s,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const i=cv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=Au(e.r),this.g=Au(e.g),this.b=Au(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Ft.fromWorkingColorSpace(Un.copy(this),e),Math.round(bn(Un.r*255,0,255))*65536+Math.round(bn(Un.g*255,0,255))*256+Math.round(bn(Un.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(Un.copy(this),t);const i=Un.r,r=Un.g,s=Un.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=sn){Ft.fromWorkingColorSpace(Un.copy(this),e);const t=Un.r,i=Un.g,r=Un.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(dl);const i=vo(Dr.h,dl.h,t),r=vo(Dr.s,dl.s,t),s=vo(Dr.l,dl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new at;at.NAMES=cv;class dr extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hr=W1();function W1(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function $1(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=bn(n,-65504,65504),hr.floatView[0]=n;const e=hr.uint32View[0],t=e>>23&511;return hr.baseTable[t]+((e&8388607)>>hr.shiftTable[t])}function X1(n){const e=n>>10;return hr.uint32View[0]=hr.mantissaTable[hr.offsetTable[e]+(n&1023)]+hr.exponentTable[e],hr.floatView[0]}const pl={toHalfFloat:$1,fromHalfFloat:X1},fn=new z,ml=new Ye;class Yn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRange={offset:0,count:-1},this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class uv extends Yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class hv extends Yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class jn extends Yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let j1=0;const fi=new vt,zu=new en,na=new z,ri=new yi,eo=new yi,_n=new z;class xi extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sv(e)?hv:uv)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new St().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new jn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(ri.min,eo.min),ri.expandByPoint(_n),_n.addVectors(ri.max,eo.max),ri.expandByPoint(_n)):(ri.expandByPoint(eo.min),ri.expandByPoint(eo.max))}ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_n.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(e,c),_n.add(na)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let L=0;L<o;L++)c[L]=new z,u[L]=new z;const h=new z,f=new z,d=new z,_=new Ye,v=new Ye,g=new Ye,m=new z,P=new z;function M(L,X,$){h.fromArray(r,L*3),f.fromArray(r,X*3),d.fromArray(r,$*3),_.fromArray(a,L*2),v.fromArray(a,X*2),g.fromArray(a,$*2),f.sub(h),d.sub(h),v.sub(_),g.sub(_);const re=1/(v.x*g.y-g.x*v.y);isFinite(re)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-v.y).multiplyScalar(re),P.copy(d).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(re),c[L].add(m),c[X].add(m),c[$].add(m),u[L].add(P),u[X].add(P),u[$].add(P))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let L=0,X=A.length;L<X;++L){const $=A[L],re=$.start,F=$.count;for(let Y=re,te=re+F;Y<te;Y+=3)M(i[Y+0],i[Y+1],i[Y+2])}const C=new z,x=new z,E=new z,N=new z;function b(L){E.fromArray(s,L*3),N.copy(E);const X=c[L];C.copy(X),C.sub(E.multiplyScalar(E.dot(X))).normalize(),x.crossVectors(N,X);const re=x.dot(u[L])<0?-1:1;l[L*4]=C.x,l[L*4+1]=C.y,l[L*4+2]=C.z,l[L*4+3]=re}for(let L=0,X=A.length;L<X;++L){const $=A[L],re=$.start,F=$.count;for(let Y=re,te=re+F;Y<te;Y+=3)b(i[Y+0]),b(i[Y+1]),b(i[Y+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[_++]=c[d++]}return new Yn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xi,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const am=new vt,fs=new ka,gl=new Xi,om=new z,ia=new z,ra=new z,sa=new z,Hu=new z,vl=new z,_l=new Ye,yl=new Ye,xl=new Ye,lm=new z,cm=new z,um=new z,bl=new z,Ml=new z;class ei extends en{constructor(e=new xi,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){vl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Hu.fromBufferAttribute(h,e),a?vl.addScaledVector(Hu,u):vl.addScaledVector(Hu.sub(t),u))}t.add(vl)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(gl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(gl,om)===null||fs.origin.distanceToSquared(om)>(e.far-e.near)**2))&&(am.copy(s).invert(),fs.copy(e.ray).applyMatrix4(am),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const g=f[_],m=a[g.materialIndex],P=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let A=P,C=M;A<C;A+=3){const x=o.getX(A),E=o.getX(A+1),N=o.getX(A+2);r=Sl(this,m,e,i,c,u,h,x,E,N),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=_,m=v;g<m;g+=3){const P=o.getX(g),M=o.getX(g+1),A=o.getX(g+2);r=Sl(this,a,e,i,c,u,h,P,M,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){const g=f[_],m=a[g.materialIndex],P=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let A=P,C=M;A<C;A+=3){const x=A,E=A+1,N=A+2;r=Sl(this,m,e,i,c,u,h,x,E,N),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=_,m=v;g<m;g+=3){const P=g,M=g+1,A=g+2;r=Sl(this,a,e,i,c,u,h,P,M,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function q1(n,e,t,i,r,s,a,o){let l;if(e.side===qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===vr,o),l===null)return null;Ml.copy(o),Ml.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,ia),n.getVertexPosition(l,ra),n.getVertexPosition(c,sa);const u=q1(n,e,t,i,ia,ra,sa,bl);if(u){r&&(_l.fromBufferAttribute(r,o),yl.fromBufferAttribute(r,l),xl.fromBufferAttribute(r,c),u.uv=Ai.getInterpolation(bl,ia,ra,sa,_l,yl,xl,new Ye)),s&&(_l.fromBufferAttribute(s,o),yl.fromBufferAttribute(s,l),xl.fromBufferAttribute(s,c),u.uv1=Ai.getInterpolation(bl,ia,ra,sa,_l,yl,xl,new Ye),u.uv2=u.uv1),a&&(lm.fromBufferAttribute(a,o),cm.fromBufferAttribute(a,l),um.fromBufferAttribute(a,c),u.normal=Ai.getInterpolation(bl,ia,ra,sa,lm,cm,um,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new z,materialIndex:0};Ai.getNormal(ia,ra,sa,h.normal),u.face=h}return u}class Oo extends xi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new jn(c,3)),this.setAttribute("normal",new jn(u,3)),this.setAttribute("uv",new jn(h,2));function _(v,g,m,P,M,A,C,x,E,N,b){const L=A/E,X=C/N,$=A/2,re=C/2,F=x/2,Y=E+1,te=N+1;let J=0,me=0;const ae=new z;for(let ge=0;ge<te;ge++){const q=ge*X-re;for(let se=0;se<Y;se++){const Re=se*L-$;ae[v]=Re*P,ae[g]=q*M,ae[m]=F,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[g]=0,ae[m]=x>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(se/E),h.push(1-ge/N),J+=1}}for(let ge=0;ge<N;ge++)for(let q=0;q<E;q++){const se=f+q+Y*ge,Re=f+q+Y*(ge+1),Ie=f+(q+1)+Y*(ge+1),ze=f+(q+1)+Y*ge;l.push(se,Re,ze),l.push(Re,Ie,ze),me+=6}o.addGroup(d,me,b),d+=me,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function La(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=La(n[t]);for(const r in i)e[r]=i[r]}return e}function K1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fv(n){return n.getRenderTarget()===null?n.outputColorSpace:Ft.workingColorSpace}const pr={clone:La,merge:Gn};var Y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y1,this.fragmentShader=Z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class dv extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=fr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class cn extends dv{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(go*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const aa=-90,oa=1;class Q1 extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(aa,oa,e,t);r.layers=this.layers,this.add(r);const s=new cn(aa,oa,e,t);s.layers=this.layers,this.add(s);const a=new cn(aa,oa,e,t);a.layers=this.layers,this.add(a);const o=new cn(aa,oa,e,t);o.layers=this.layers,this.add(o);const l=new cn(aa,oa,e,t);l.layers=this.layers,this.add(l);const c=new cn(aa,oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===fr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class pv extends Ln{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Aa,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class J1 extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(_o("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ts?sn:gi),this.texture=new pv(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oo(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:La(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:xn});s.uniforms.tEquirect.value=t;const a=new ei(r,s),o=t.minFilter;return t.minFilter===Yr&&(t.minFilter=dn),new Q1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Vu=new z,eT=new z,tT=new St;class kr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Vu.subVectors(i,t).cross(eT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||tT.getNormalMatrix(e),r=this.coplanarPoint(Vu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new Xi,Tl=new z;class lf{constructor(e=new kr,t=new kr,i=new kr,r=new kr,s=new kr,a=new kr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fr){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],_=r[9],v=r[10],g=r[11],m=r[12],P=r[13],M=r[14],A=r[15];if(i[0].setComponents(l-s,f-c,g-d,A-m).normalize(),i[1].setComponents(l+s,f+c,g+d,A+m).normalize(),i[2].setComponents(l+a,f+u,g+_,A+P).normalize(),i[3].setComponents(l-a,f-u,g-_,A-P).normalize(),i[4].setComponents(l-o,f-h,g-v,A-M).normalize(),t===fr)i[5].setComponents(l+o,f+h,g+v,A+M).normalize();else if(t===uc)i[5].setComponents(o,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mv(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nT(n,e){const t=e.isWebGL2,i=new WeakMap;function r(c,u){const h=c.array,f=c.usage,d=n.createBuffer();n.bindBuffer(u,d),n.bufferData(u,h,f),c.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,h){const f=u.array,d=u.updateRange;n.bindBuffer(h,c),d.count===-1?n.bufferSubData(h,0,f):(t?n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h===void 0?i.set(c,r(c,u)):h.version<c.version&&(s(h.buffer,c,u),h.version=c.version)}return{get:a,remove:o,update:l}}class cf extends xi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],_=[],v=[],g=[];for(let m=0;m<u;m++){const P=m*f-a;for(let M=0;M<c;M++){const A=M*h-s;_.push(A,-P,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let P=0;P<o;P++){const M=P+c*m,A=P+c*(m+1),C=P+1+c*(m+1),x=P+1+c*m;d.push(M,A,x),d.push(A,C,x)}this.setIndex(d),this.setAttribute("position",new jn(_,3)),this.setAttribute("normal",new jn(v,3)),this.setAttribute("uv",new jn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cf(e.width,e.height,e.widthSegments,e.heightSegments)}}var iT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rT=`#ifdef USE_ALPHAHASH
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
#endif`,sT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oT=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,lT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pT=`#ifdef USE_IRIDESCENCE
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
#endif`,mT=`#ifdef USE_BUMPMAP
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
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,vT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,MT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ST=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,TT=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ET=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,wT=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,AT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LT="gl_FragColor = linearToOutputTexel( gl_FragColor );",DT=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,IT=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,UT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NT=`#ifdef USE_ENVMAP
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
#endif`,OT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FT=`#ifdef USE_ENVMAP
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
#endif`,kT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,VT=`#ifdef USE_GRADIENTMAP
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
}`,GT=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,WT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$T=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jT=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,qT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,KT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JT=`PhysicalMaterial material;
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,eE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
}`,tE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,nE=`#if defined( RE_IndirectDiffuse )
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
#endif`,iE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,oE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,lE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hE=`#if defined( USE_POINTS_UV )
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
#endif`,fE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,gE=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,vE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,_E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ME=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,SE=`#ifdef USE_NORMALMAP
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
#endif`,TE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,EE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,PE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,VE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GE=`#ifdef USE_SKINNING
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
#endif`,WE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$E=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jE=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qE=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,KE=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tw=`uniform sampler2D t2D;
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
}`,nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aw=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,ow=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,lw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,cw=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pw=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,mw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,vw=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_w=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,yw=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,xw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bw=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,Sw=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Tw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Ew=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ww=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Aw=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cw=`uniform float size;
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
}`,Rw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pw=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,Lw=`uniform vec3 color;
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
}`,Dw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Iw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yt={alphahash_fragment:iT,alphahash_pars_fragment:rT,alphamap_fragment:sT,alphamap_pars_fragment:aT,alphatest_fragment:oT,alphatest_pars_fragment:lT,aomap_fragment:cT,aomap_pars_fragment:uT,begin_vertex:hT,beginnormal_vertex:fT,bsdfs:dT,iridescence_fragment:pT,bumpmap_pars_fragment:mT,clipping_planes_fragment:gT,clipping_planes_pars_fragment:vT,clipping_planes_pars_vertex:_T,clipping_planes_vertex:yT,color_fragment:xT,color_pars_fragment:bT,color_pars_vertex:MT,color_vertex:ST,common:TT,cube_uv_reflection_fragment:ET,defaultnormal_vertex:wT,displacementmap_pars_vertex:AT,displacementmap_vertex:CT,emissivemap_fragment:RT,emissivemap_pars_fragment:PT,colorspace_fragment:LT,colorspace_pars_fragment:DT,envmap_fragment:IT,envmap_common_pars_fragment:UT,envmap_pars_fragment:NT,envmap_pars_vertex:OT,envmap_physical_pars_fragment:qT,envmap_vertex:FT,fog_vertex:kT,fog_pars_vertex:BT,fog_fragment:zT,fog_pars_fragment:HT,gradientmap_pars_fragment:VT,lightmap_fragment:GT,lightmap_pars_fragment:WT,lights_lambert_fragment:$T,lights_lambert_pars_fragment:XT,lights_pars_begin:jT,lights_toon_fragment:KT,lights_toon_pars_fragment:YT,lights_phong_fragment:ZT,lights_phong_pars_fragment:QT,lights_physical_fragment:JT,lights_physical_pars_fragment:eE,lights_fragment_begin:tE,lights_fragment_maps:nE,lights_fragment_end:iE,logdepthbuf_fragment:rE,logdepthbuf_pars_fragment:sE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:oE,map_fragment:lE,map_pars_fragment:cE,map_particle_fragment:uE,map_particle_pars_fragment:hE,metalnessmap_fragment:fE,metalnessmap_pars_fragment:dE,morphcolor_vertex:pE,morphnormal_vertex:mE,morphtarget_pars_vertex:gE,morphtarget_vertex:vE,normal_fragment_begin:_E,normal_fragment_maps:yE,normal_pars_fragment:xE,normal_pars_vertex:bE,normal_vertex:ME,normalmap_pars_fragment:SE,clearcoat_normal_fragment_begin:TE,clearcoat_normal_fragment_maps:EE,clearcoat_pars_fragment:wE,iridescence_pars_fragment:AE,opaque_fragment:CE,packing:RE,premultiplied_alpha_fragment:PE,project_vertex:LE,dithering_fragment:DE,dithering_pars_fragment:IE,roughnessmap_fragment:UE,roughnessmap_pars_fragment:NE,shadowmap_pars_fragment:OE,shadowmap_pars_vertex:FE,shadowmap_vertex:kE,shadowmask_pars_fragment:BE,skinbase_vertex:zE,skinning_pars_vertex:HE,skinning_vertex:VE,skinnormal_vertex:GE,specularmap_fragment:WE,specularmap_pars_fragment:$E,tonemapping_fragment:XE,tonemapping_pars_fragment:jE,transmission_fragment:qE,transmission_pars_fragment:KE,uv_pars_fragment:YE,uv_pars_vertex:ZE,uv_vertex:QE,worldpos_vertex:JE,background_vert:ew,background_frag:tw,backgroundCube_vert:nw,backgroundCube_frag:iw,cube_vert:rw,cube_frag:sw,depth_vert:aw,depth_frag:ow,distanceRGBA_vert:lw,distanceRGBA_frag:cw,equirect_vert:uw,equirect_frag:hw,linedashed_vert:fw,linedashed_frag:dw,meshbasic_vert:pw,meshbasic_frag:mw,meshlambert_vert:gw,meshlambert_frag:vw,meshmatcap_vert:_w,meshmatcap_frag:yw,meshnormal_vert:xw,meshnormal_frag:bw,meshphong_vert:Mw,meshphong_frag:Sw,meshphysical_vert:Tw,meshphysical_frag:Ew,meshtoon_vert:ww,meshtoon_frag:Aw,points_vert:Cw,points_frag:Rw,shadow_vert:Pw,shadow_frag:Lw,sprite_vert:Dw,sprite_frag:Iw},Fe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Bi={basic:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Gn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Gn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Gn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new at(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Gn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Gn([Fe.points,Fe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Gn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Gn([Fe.common,Fe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Gn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Gn([Fe.sprite,Fe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Gn([Fe.common,Fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Gn([Fe.lights,Fe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Bi.physical={uniforms:Gn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const El={r:0,b:0,g:0};function Uw(n,e,t,i,r,s,a){const o=new at(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function _(g,m){let P=!1,M=m.isScene===!0?m.background:null;M&&M.isTexture&&(M=(m.backgroundBlurriness>0?t:e).get(M)),M===null?v(o,l):M&&M.isColor&&(v(M,1),P=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||P)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Ac)?(u===void 0&&(u=new ei(new Oo(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:La(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Yt,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ei(new cf(2,2),new an({name:"BackgroundMaterial",uniforms:La(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,m){g.getRGB(El,fv(n)),i.buffers.color.setClear(El.r,El.g,El.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:_}}function Nw(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=g(null);let c=l,u=!1;function h(F,Y,te,J,me){let ae=!1;if(a){const ge=v(J,te,Y);c!==ge&&(c=ge,d(c.object)),ae=m(F,J,te,me),ae&&P(F,J,te,me)}else{const ge=Y.wireframe===!0;(c.geometry!==J.id||c.program!==te.id||c.wireframe!==ge)&&(c.geometry=J.id,c.program=te.id,c.wireframe=ge,ae=!0)}me!==null&&t.update(me,n.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,N(F,Y,te,J),me!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(me).buffer))}function f(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(F){return i.isWebGL2?n.bindVertexArray(F):s.bindVertexArrayOES(F)}function _(F){return i.isWebGL2?n.deleteVertexArray(F):s.deleteVertexArrayOES(F)}function v(F,Y,te){const J=te.wireframe===!0;let me=o[F.id];me===void 0&&(me={},o[F.id]=me);let ae=me[Y.id];ae===void 0&&(ae={},me[Y.id]=ae);let ge=ae[J];return ge===void 0&&(ge=g(f()),ae[J]=ge),ge}function g(F){const Y=[],te=[],J=[];for(let me=0;me<r;me++)Y[me]=0,te[me]=0,J[me]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:te,attributeDivisors:J,object:F,attributes:{},index:null}}function m(F,Y,te,J){const me=c.attributes,ae=Y.attributes;let ge=0;const q=te.getAttributes();for(const se in q)if(q[se].location>=0){const Ie=me[se];let ze=ae[se];if(ze===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(ze=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(ze=F.instanceColor)),Ie===void 0||Ie.attribute!==ze||ze&&Ie.data!==ze.data)return!0;ge++}return c.attributesNum!==ge||c.index!==J}function P(F,Y,te,J){const me={},ae=Y.attributes;let ge=0;const q=te.getAttributes();for(const se in q)if(q[se].location>=0){let Ie=ae[se];Ie===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(Ie=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(Ie=F.instanceColor));const ze={};ze.attribute=Ie,Ie&&Ie.data&&(ze.data=Ie.data),me[se]=ze,ge++}c.attributes=me,c.attributesNum=ge,c.index=J}function M(){const F=c.newAttributes;for(let Y=0,te=F.length;Y<te;Y++)F[Y]=0}function A(F){C(F,0)}function C(F,Y){const te=c.newAttributes,J=c.enabledAttributes,me=c.attributeDivisors;te[F]=1,J[F]===0&&(n.enableVertexAttribArray(F),J[F]=1),me[F]!==Y&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,Y),me[F]=Y)}function x(){const F=c.newAttributes,Y=c.enabledAttributes;for(let te=0,J=Y.length;te<J;te++)Y[te]!==F[te]&&(n.disableVertexAttribArray(te),Y[te]=0)}function E(F,Y,te,J,me,ae,ge){ge===!0?n.vertexAttribIPointer(F,Y,te,me,ae):n.vertexAttribPointer(F,Y,te,J,me,ae)}function N(F,Y,te,J){if(i.isWebGL2===!1&&(F.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();const me=J.attributes,ae=te.getAttributes(),ge=Y.defaultAttributeValues;for(const q in ae){const se=ae[q];if(se.location>=0){let Re=me[q];if(Re===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Re=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Re=F.instanceColor)),Re!==void 0){const Ie=Re.normalized,ze=Re.itemSize,Qe=t.get(Re);if(Qe===void 0)continue;const et=Qe.buffer,je=Qe.type,ot=Qe.bytesPerElement,Ct=i.isWebGL2===!0&&(je===n.INT||je===n.UNSIGNED_INT||Re.gpuType===j0);if(Re.isInterleavedBufferAttribute){const dt=Re.data,w=dt.stride,H=Re.offset;if(dt.isInstancedInterleavedBuffer){for(let j=0;j<se.locationSize;j++)C(se.location+j,dt.meshPerAttribute);F.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let j=0;j<se.locationSize;j++)A(se.location+j);n.bindBuffer(n.ARRAY_BUFFER,et);for(let j=0;j<se.locationSize;j++)E(se.location+j,ze/se.locationSize,je,Ie,w*ot,(H+ze/se.locationSize*j)*ot,Ct)}else{if(Re.isInstancedBufferAttribute){for(let dt=0;dt<se.locationSize;dt++)C(se.location+dt,Re.meshPerAttribute);F.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let dt=0;dt<se.locationSize;dt++)A(se.location+dt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let dt=0;dt<se.locationSize;dt++)E(se.location+dt,ze/se.locationSize,je,Ie,ze*ot,ze/se.locationSize*dt*ot,Ct)}}else if(ge!==void 0){const Ie=ge[q];if(Ie!==void 0)switch(Ie.length){case 2:n.vertexAttrib2fv(se.location,Ie);break;case 3:n.vertexAttrib3fv(se.location,Ie);break;case 4:n.vertexAttrib4fv(se.location,Ie);break;default:n.vertexAttrib1fv(se.location,Ie)}}}}x()}function b(){$();for(const F in o){const Y=o[F];for(const te in Y){const J=Y[te];for(const me in J)_(J[me].object),delete J[me];delete Y[te]}delete o[F]}}function L(F){if(o[F.id]===void 0)return;const Y=o[F.id];for(const te in Y){const J=Y[te];for(const me in J)_(J[me].object),delete J[me];delete Y[te]}delete o[F.id]}function X(F){for(const Y in o){const te=o[Y];if(te[F.id]===void 0)continue;const J=te[F.id];for(const me in J)_(J[me].object),delete J[me];delete te[F.id]}}function $(){re(),u=!0,c!==l&&(c=l,d(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:$,resetDefaultState:re,dispose:b,releaseStatesOfGeometry:L,releaseStatesOfProgram:X,initAttributes:M,enableAttribute:A,disableUnusedAttributes:x}}function Ow(n,e,t,i){const r=i.isWebGL2;let s;function a(c){s=c}function o(c,u){n.drawArrays(s,c,u),t.update(u,s,1)}function l(c,u,h){if(h===0)return;let f,d;if(r)f=n,d="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](s,c,u,h),t.update(u,s,h)}this.setMode=a,this.render=o,this.renderInstances=l}function Fw(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),P=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=f>0,A=a||e.has("OES_texture_float"),C=M&&A,x=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:P,vertexTextures:M,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:x}}function kw(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new kr,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||_===null||_.length===0||s&&!g)s?u(null):c();else{const P=s?0:i,M=P*4;let A=m.clippingState||null;l.value=A,A=u(_,f,M,d);for(let C=0;C!==M;++C)A[C]=t[C];m.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=P}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,_){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const m=d+v*4,P=f.matrixWorldInverse;o.getNormalMatrix(P),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,A=d;M!==v;++M,A+=4)a.copy(h[M]).applyMatrix4(P,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Bw(n){let e=new WeakMap;function t(a,o){return o===sc?a.mapping=Aa:o===bh&&(a.mapping=Ca),a}function i(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===sc||o===bh)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new J1(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Rc extends dv{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const pa=4,hm=[.125,.215,.35,.446,.526,.582],ys=20,Gu=new Rc,fm=new at;let Wu=null;const vs=(1+Math.sqrt(5))/2,la=1/vs,dm=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,vs,la),new z(0,vs,-la),new z(la,0,vs),new z(-la,0,vs),new z(vs,la,0),new z(-vs,la,0)];class pm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Wu=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wu),e.scissorTest=!1,wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Aa||e.mapping===Ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wu=this._renderer.getRenderTarget();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:kn,format:mi,colorSpace:Sn,depthBuffer:!1},r=mm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zw(s)),this._blurMaterial=Hw(s,e,t)}return r}_compileMaterial(e){const t=new ei(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,i,r){const o=new cn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(fm),u.toneMapping=Gi,u.autoClear=!1;const d=new dr({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),_=new ei(new Oo,d);let v=!1;const g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(fm),v=!0);for(let m=0;m<6;m++){const P=m%3;P===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):P===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const M=this._cubeSize;wl(r,P*M,m>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Aa||e.mapping===Ca;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ei(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;wl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Gu)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dm[(r-1)%dm.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ei(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ys-1),v=s/_,g=isFinite(s)?1+Math.floor(u*v):ys;g>ys&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);const m=[];let P=0;for(let E=0;E<ys;++E){const N=E/v,b=Math.exp(-N*N/2);m.push(b),E===0?P+=b:E<g&&(P+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/P;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-i;const A=this._sizeLods[r],C=3*A*(r>M-pa?r-M+pa:0),x=4*(this._cubeSize-A);wl(t,C,x,3*A,2*A),l.setRenderTarget(t),l.render(h,Gu)}}function zw(n){const e=[],t=[],i=[];let r=n;const s=n-pa+1+hm.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-pa?l=hm[a-n+pa-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,v=3,g=2,m=1,P=new Float32Array(v*_*d),M=new Float32Array(g*_*d),A=new Float32Array(m*_*d);for(let x=0;x<d;x++){const E=x%3*2/3-1,N=x>2?0:-1,b=[E,N,0,E+2/3,N,0,E+2/3,N+1,0,E,N,0,E+2/3,N+1,0,E,N+1,0];P.set(b,v*_*x),M.set(f,g*_*x);const L=[x,x,x,x,x,x];A.set(L,m*_*x)}const C=new xi;C.setAttribute("position",new Yn(P,v)),C.setAttribute("uv",new Yn(M,g)),C.setAttribute("faceIndex",new Yn(A,m)),e.push(C),r>pa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mm(n,e,t){const i=new Kn(n,e,t);return i.texture.mapping=Ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Hw(n,e,t){const i=new Float32Array(ys),r=new z(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uf(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function gm(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function vm(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function Vw(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===sc||l===bh,u=l===Aa||l===Ca;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new pm(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{const h=o.image;if(c&&h&&h.height>0||u&&h&&r(h)){t===null&&(t=new pm(n));const f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",s),f.texture}else return null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Gw(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ww(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const v=f.morphAttributes[_];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const d=h.morphAttributes;for(const _ in d){const v=d[_];for(let g=0,m=v.length;g<m;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,_=h.attributes.position;let v=0;if(d!==null){const P=d.array;v=d.version;for(let M=0,A=P.length;M<A;M+=3){const C=P[M+0],x=P[M+1],E=P[M+2];f.push(C,x,x,E,E,C)}}else if(_!==void 0){const P=_.array;v=_.version;for(let M=0,A=P.length/3-1;M<A;M+=3){const C=M+0,x=M+1,E=M+2;f.push(C,x,x,E,E,C)}}else return;const g=new(sv(f)?hv:uv)(f,1);g.version=v;const m=s.get(h);m&&e.remove(m),s.set(h,g)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function $w(n,e,t,i){const r=i.isWebGL2;let s;function a(f){s=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function u(f,d){n.drawElements(s,d,o,f*l),t.update(d,s,1)}function h(f,d,_){if(_===0)return;let v,g;if(r)v=n,g="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[g](s,d,o,f*l,_),t.update(d,s,_)}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h}function Xw(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function jw(n,e){return n[0]-e[0]}function qw(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Kw(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,a=new $t,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=d!==void 0?d.length:0;let v=s.get(u);if(v===void 0||v.count!==_){let F=function(){$.dispose(),s.delete(u),u.removeEventListener("dispose",F)};v!==void 0&&v.texture.dispose();const P=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],x=u.morphAttributes.normal||[],E=u.morphAttributes.color||[];let N=0;P===!0&&(N=1),M===!0&&(N=2),A===!0&&(N=3);let b=u.attributes.position.count*N,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const X=new Float32Array(b*L*4*_),$=new lv(X,b,L,_);$.type=li,$.needsUpdate=!0;const re=N*4;for(let Y=0;Y<_;Y++){const te=C[Y],J=x[Y],me=E[Y],ae=b*L*4*Y;for(let ge=0;ge<te.count;ge++){const q=ge*re;P===!0&&(a.fromBufferAttribute(te,ge),X[ae+q+0]=a.x,X[ae+q+1]=a.y,X[ae+q+2]=a.z,X[ae+q+3]=0),M===!0&&(a.fromBufferAttribute(J,ge),X[ae+q+4]=a.x,X[ae+q+5]=a.y,X[ae+q+6]=a.z,X[ae+q+7]=0),A===!0&&(a.fromBufferAttribute(me,ge),X[ae+q+8]=a.x,X[ae+q+9]=a.y,X[ae+q+10]=a.z,X[ae+q+11]=me.itemSize===4?a.w:1)}}v={count:_,texture:$,size:new Ye(b,L)},s.set(u,v),u.addEventListener("dispose",F)}let g=0;for(let P=0;P<f.length;P++)g+=f[P];const m=u.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{const d=f===void 0?0:f.length;let _=i[u.id];if(_===void 0||_.length!==d){_=[];for(let M=0;M<d;M++)_[M]=[M,0];i[u.id]=_}for(let M=0;M<d;M++){const A=_[M];A[0]=M,A[1]=f[M]}_.sort(qw);for(let M=0;M<8;M++)M<d&&_[M][1]?(o[M][0]=_[M][0],o[M][1]=_[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(jw);const v=u.morphAttributes.position,g=u.morphAttributes.normal;let m=0;for(let M=0;M<8;M++){const A=o[M],C=A[0],x=A[1];C!==Number.MAX_SAFE_INTEGER&&x?(v&&u.getAttribute("morphTarget"+M)!==v[C]&&u.setAttribute("morphTarget"+M,v[C]),g&&u.getAttribute("morphNormal"+M)!==g[C]&&u.setAttribute("morphNormal"+M,g[C]),r[M]=x,m+=x):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),g&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),r[M]=0)}const P=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",P),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Yw(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const gv=new Ln,vv=new lv,_v=new U1,yv=new pv,_m=[],ym=[],xm=new Float32Array(16),bm=new Float32Array(9),Mm=new Float32Array(4);function Ba(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_m[r];if(s===void 0&&(s=new Float32Array(r),_m[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pc(n,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zw(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Jw(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function eA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function tA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Mm.set(i),n.uniformMatrix2fv(this.addr,!1,Mm),mn(t,i)}}function nA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),mn(t,i)}}function iA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;xm.set(i),n.uniformMatrix4fv(this.addr,!1,xm),mn(t,i)}}function rA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function aA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function oA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function lA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function uA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function hA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function fA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2D(e||gv,r)}function dA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_v,r)}function pA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||yv,r)}function mA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vv,r)}function gA(n){switch(n){case 5126:return Zw;case 35664:return Qw;case 35665:return Jw;case 35666:return eA;case 35674:return tA;case 35675:return nA;case 35676:return iA;case 5124:case 35670:return rA;case 35667:case 35671:return sA;case 35668:case 35672:return aA;case 35669:case 35673:return oA;case 5125:return lA;case 36294:return cA;case 36295:return uA;case 36296:return hA;case 35678:case 36198:case 36298:case 36306:case 35682:return fA;case 35679:case 36299:case 36307:return dA;case 35680:case 36300:case 36308:case 36293:return pA;case 36289:case 36303:case 36311:case 36292:return mA}}function vA(n,e){n.uniform1fv(this.addr,e)}function _A(n,e){const t=Ba(e,this.size,2);n.uniform2fv(this.addr,t)}function yA(n,e){const t=Ba(e,this.size,3);n.uniform3fv(this.addr,t)}function xA(n,e){const t=Ba(e,this.size,4);n.uniform4fv(this.addr,t)}function bA(n,e){const t=Ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function MA(n,e){const t=Ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SA(n,e){const t=Ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function TA(n,e){n.uniform1iv(this.addr,e)}function EA(n,e){n.uniform2iv(this.addr,e)}function wA(n,e){n.uniform3iv(this.addr,e)}function AA(n,e){n.uniform4iv(this.addr,e)}function CA(n,e){n.uniform1uiv(this.addr,e)}function RA(n,e){n.uniform2uiv(this.addr,e)}function PA(n,e){n.uniform3uiv(this.addr,e)}function LA(n,e){n.uniform4uiv(this.addr,e)}function DA(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||gv,s[a])}function IA(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_v,s[a])}function UA(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||yv,s[a])}function NA(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vv,s[a])}function OA(n){switch(n){case 5126:return vA;case 35664:return _A;case 35665:return yA;case 35666:return xA;case 35674:return bA;case 35675:return MA;case 35676:return SA;case 5124:case 35670:return TA;case 35667:case 35671:return EA;case 35668:case 35672:return wA;case 35669:case 35673:return AA;case 5125:return CA;case 36294:return RA;case 36295:return PA;case 36296:return LA;case 35678:case 36198:case 36298:case 36306:case 35682:return DA;case 35679:case 36299:case 36307:return IA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return NA}}class FA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.setValue=gA(t.type)}}class kA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.size=t.size,this.setValue=OA(t.type)}}class BA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const $u=/(\w+)(\])?(\[|\.)?/g;function Sm(n,e){n.seq.push(e),n.map[e.id]=e}function zA(n,e,t){const i=n.name,r=i.length;for($u.lastIndex=0;;){const s=$u.exec(i),a=$u.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sm(t,c===void 0?new FA(o,n,e):new kA(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new BA(o),Sm(t,h)),t=h}}}class ql{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);zA(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Tm(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}let HA=0;function VA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function GA(n){const e=Ft.getPrimaries(Ft.workingColorSpace),t=Ft.getPrimaries(n);let i;switch(e===t?i="":e===cc&&t===lc?i="LinearDisplayP3ToLinearSRGB":e===lc&&t===cc&&(i="LinearSRGBToLinearDisplayP3"),n){case Sn:case Cc:return[i,"LinearTransferOETF"];case sn:case sf:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Em(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+VA(n.getShaderSource(e),a)}else return r}function WA(n,e){const t=GA(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $A(n,e){let t;switch(e){case H0:t="Linear";break;case V0:t="Reinhard";break;case G0:t="OptimizedCineon";break;case W0:t="ACESFilmic";break;case KS:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function XA(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(oo).join(`
`)}function jA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function oo(n){return n!==""}function wm(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Am(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(KA,ZA)}const YA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ZA(n,e){let t=yt[e];if(t===void 0){const i=YA.get(e);if(i!==void 0)t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}const QA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(n){return n.replace(QA,JA)}function JA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rm(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function e2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===DS?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function t2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Aa:case Ca:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ca:e="ENVMAP_MODE_REFRACTION";break}return e}function i2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case z0:e="ENVMAP_BLENDING_MULTIPLY";break;case jS:e="ENVMAP_BLENDING_MIX";break;case qS:e="ENVMAP_BLENDING_ADD";break}return e}function r2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function s2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=e2(t),c=t2(t),u=n2(t),h=i2(t),f=r2(t),d=t.isWebGL2?"":XA(t),_=jA(s),v=r.createProgram();let g,m,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oo).join(`
`),g.length>0&&(g+=`
`),m=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(g=[Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[d,Rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?$A("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,WA("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=Ah(a),a=wm(a,t),a=Am(a,t),o=Ah(o),o=wm(o,t),o=Am(o,t),a=Cm(a),o=Cm(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=P+g+a,A=P+m+o,C=Tm(r,r.VERTEX_SHADER,M),x=Tm(r,r.FRAGMENT_SHADER,A);if(r.attachShader(v,C),r.attachShader(v,x),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),n.debug.checkShaderErrors){const b=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(C).trim(),X=r.getShaderInfoLog(x).trim();let $=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,C,x);else{const F=Em(r,C,"vertex"),Y=Em(r,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Program Info Log: `+b+`
`+F+`
`+Y)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(L===""||X==="")&&(re=!1);re&&(this.diagnostics={runnable:$,programLog:b,vertexShader:{log:L,prefix:g},fragmentShader:{log:X,prefix:m}})}r.deleteShader(C),r.deleteShader(x);let E;this.getUniforms=function(){return E===void 0&&(E=new ql(r,v)),E};let N;return this.getAttributes=function(){return N===void 0&&(N=qA(r,v)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HA++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=x,this}let a2=0;class o2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new l2(e),t.set(e,i)),i}}class l2{constructor(e){this.id=a2++,this.code=e,this.usedTimes=0}}function c2(n,e,t,i,r,s,a){const o=new of,l=new o2,c=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function g(b,L,X,$,re){const F=$.fog,Y=re.geometry,te=b.isMeshStandardMaterial?$.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||te),me=J&&J.mapping===Ac?J.image.height:null,ae=_[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=ge!==void 0?ge.length:0;let se=0;Y.morphAttributes.position!==void 0&&(se=1),Y.morphAttributes.normal!==void 0&&(se=2),Y.morphAttributes.color!==void 0&&(se=3);let Re,Ie,ze,Qe;if(ae){const Vt=Bi[ae];Re=Vt.vertexShader,Ie=Vt.fragmentShader}else Re=b.vertexShader,Ie=b.fragmentShader,l.update(b),ze=l.getVertexShaderID(b),Qe=l.getFragmentShaderID(b);const et=n.getRenderTarget(),je=re.isInstancedMesh===!0,ot=!!b.map,Ct=!!b.matcap,dt=!!J,w=!!b.aoMap,H=!!b.lightMap,j=!!b.bumpMap,oe=!!b.normalMap,ne=!!b.displacementMap,de=!!b.emissiveMap,_e=!!b.metalnessMap,fe=!!b.roughnessMap,ve=b.anisotropy>0,ye=b.clearcoat>0,ke=b.iridescence>0,R=b.sheen>0,T=b.transmission>0,W=ve&&!!b.anisotropyMap,le=ye&&!!b.clearcoatMap,ce=ye&&!!b.clearcoatNormalMap,pe=ye&&!!b.clearcoatRoughnessMap,Ne=ke&&!!b.iridescenceMap,Me=ke&&!!b.iridescenceThicknessMap,Pe=R&&!!b.sheenColorMap,k=R&&!!b.sheenRoughnessMap,Ee=!!b.specularMap,be=!!b.specularColorMap,$e=!!b.specularIntensityMap,Ge=T&&!!b.transmissionMap,Ze=T&&!!b.thicknessMap,We=!!b.gradientMap,O=!!b.alphaMap,Le=b.alphaTest>0,Ce=!!b.alphaHash,Oe=!!b.extensions,Ue=!!Y.attributes.uv1,Se=!!Y.attributes.uv2,Je=!!Y.attributes.uv3;let st=Gi;return b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(st=n.toneMapping),{isWebGL2:u,shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Re,fragmentShader:Ie,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Qe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,instancing:je,instancingColor:je&&re.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Sn,map:ot,matcap:Ct,envMap:dt,envMapMode:dt&&J.mapping,envMapCubeUVHeight:me,aoMap:w,lightMap:H,bumpMap:j,normalMap:oe,displacementMap:f&&ne,emissiveMap:de,normalMapObjectSpace:oe&&b.normalMapType===a1,normalMapTangentSpace:oe&&b.normalMapType===rf,metalnessMap:_e,roughnessMap:fe,anisotropy:ve,anisotropyMap:W,clearcoat:ye,clearcoatMap:le,clearcoatNormalMap:ce,clearcoatRoughnessMap:pe,iridescence:ke,iridescenceMap:Ne,iridescenceThicknessMap:Me,sheen:R,sheenColorMap:Pe,sheenRoughnessMap:k,specularMap:Ee,specularColorMap:be,specularIntensityMap:$e,transmission:T,transmissionMap:Ge,thicknessMap:Ze,gradientMap:We,opaque:b.transparent===!1&&b.blending===Ma,alphaMap:O,alphaTest:Le,alphaHash:Ce,combine:b.combine,mapUv:ot&&v(b.map.channel),aoMapUv:w&&v(b.aoMap.channel),lightMapUv:H&&v(b.lightMap.channel),bumpMapUv:j&&v(b.bumpMap.channel),normalMapUv:oe&&v(b.normalMap.channel),displacementMapUv:ne&&v(b.displacementMap.channel),emissiveMapUv:de&&v(b.emissiveMap.channel),metalnessMapUv:_e&&v(b.metalnessMap.channel),roughnessMapUv:fe&&v(b.roughnessMap.channel),anisotropyMapUv:W&&v(b.anisotropyMap.channel),clearcoatMapUv:le&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:k&&v(b.sheenRoughnessMap.channel),specularMapUv:Ee&&v(b.specularMap.channel),specularColorMapUv:be&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:Ge&&v(b.transmissionMap.channel),thicknessMapUv:Ze&&v(b.thicknessMap.channel),alphaMapUv:O&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(oe||ve),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Se,vertexUv3s:Je,pointsUvs:re.isPoints===!0&&!!Y.attributes.uv&&(ot||O),fog:!!F,useFog:b.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:re.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:se,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ot&&b.map.isVideoTexture===!0&&Ft.getTransfer(b.map.colorSpace)===Yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pi,flipSided:b.side===qn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Oe&&b.extensions.derivatives===!0,extensionFragDepth:Oe&&b.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&b.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){const L=[];if(b.shaderID?L.push(b.shaderID):(L.push(b.customVertexShaderID),L.push(b.customFragmentShaderID)),b.defines!==void 0)for(const X in b.defines)L.push(X),L.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(P(L,b),M(L,b),L.push(n.outputColorSpace)),L.push(b.customProgramCacheKey),L.join()}function P(b,L){b.push(L.precision),b.push(L.outputColorSpace),b.push(L.envMapMode),b.push(L.envMapCubeUVHeight),b.push(L.mapUv),b.push(L.alphaMapUv),b.push(L.lightMapUv),b.push(L.aoMapUv),b.push(L.bumpMapUv),b.push(L.normalMapUv),b.push(L.displacementMapUv),b.push(L.emissiveMapUv),b.push(L.metalnessMapUv),b.push(L.roughnessMapUv),b.push(L.anisotropyMapUv),b.push(L.clearcoatMapUv),b.push(L.clearcoatNormalMapUv),b.push(L.clearcoatRoughnessMapUv),b.push(L.iridescenceMapUv),b.push(L.iridescenceThicknessMapUv),b.push(L.sheenColorMapUv),b.push(L.sheenRoughnessMapUv),b.push(L.specularMapUv),b.push(L.specularColorMapUv),b.push(L.specularIntensityMapUv),b.push(L.transmissionMapUv),b.push(L.thicknessMapUv),b.push(L.combine),b.push(L.fogExp2),b.push(L.sizeAttenuation),b.push(L.morphTargetsCount),b.push(L.morphAttributeCount),b.push(L.numDirLights),b.push(L.numPointLights),b.push(L.numSpotLights),b.push(L.numSpotLightMaps),b.push(L.numHemiLights),b.push(L.numRectAreaLights),b.push(L.numDirLightShadows),b.push(L.numPointLightShadows),b.push(L.numSpotLightShadows),b.push(L.numSpotLightShadowsWithMaps),b.push(L.numLightProbes),b.push(L.shadowMapType),b.push(L.toneMapping),b.push(L.numClippingPlanes),b.push(L.numClipIntersection),b.push(L.depthPacking)}function M(b,L){o.disableAll(),L.isWebGL2&&o.enable(0),L.supportsVertexTextures&&o.enable(1),L.instancing&&o.enable(2),L.instancingColor&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),b.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.skinning&&o.enable(4),L.morphTargets&&o.enable(5),L.morphNormals&&o.enable(6),L.morphColors&&o.enable(7),L.premultipliedAlpha&&o.enable(8),L.shadowMapEnabled&&o.enable(9),L.useLegacyLights&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function A(b){const L=_[b.type];let X;if(L){const $=Bi[L];X=pr.clone($.uniforms)}else X=b.uniforms;return X}function C(b,L){let X;for(let $=0,re=c.length;$<re;$++){const F=c[$];if(F.cacheKey===L){X=F,++X.usedTimes;break}}return X===void 0&&(X=new s2(n,L,b,s),c.push(X)),X}function x(b){if(--b.usedTimes===0){const L=c.indexOf(b);c[L]=c[c.length-1],c.pop(),b.destroy()}}function E(b){l.remove(b)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:A,acquireProgram:C,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:N}}function u2(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function h2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lm(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,d,_,v,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:v,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=v,m.group=g),e++,m}function o(h,f,d,_,v,g){const m=a(h,f,d,_,v,g);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,_,v,g){const m=a(h,f,d,_,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||h2),i.length>1&&i.sort(f||Pm),r.length>1&&r.sort(f||Pm)}function u(){for(let h=e,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function f2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Lm,n.set(i,[a])):r>=s.length?(a=new Lm,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function d2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new at};break;case"SpotLight":t={position:new z,direction:new z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function p2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let m2=0;function g2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v2(n,e){const t=new d2,i=p2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new z);const s=new z,a=new vt,o=new vt;function l(u,h){let f=0,d=0,_=0;for(let $=0;$<9;$++)r.probe[$].set(0,0,0);let v=0,g=0,m=0,P=0,M=0,A=0,C=0,x=0,E=0,N=0,b=0;u.sort(g2);const L=h===!0?Math.PI:1;for(let $=0,re=u.length;$<re;$++){const F=u[$],Y=F.color,te=F.intensity,J=F.distance,me=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=Y.r*te*L,d+=Y.g*te*L,_+=Y.b*te*L;else if(F.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(F.sh.coefficients[ae],te);b++}else if(F.isDirectionalLight){const ae=t.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity*L),F.castShadow){const ge=F.shadow,q=i.get(F);q.shadowBias=ge.bias,q.shadowNormalBias=ge.normalBias,q.shadowRadius=ge.radius,q.shadowMapSize=ge.mapSize,r.directionalShadow[v]=q,r.directionalShadowMap[v]=me,r.directionalShadowMatrix[v]=F.shadow.matrix,A++}r.directional[v]=ae,v++}else if(F.isSpotLight){const ae=t.get(F);ae.position.setFromMatrixPosition(F.matrixWorld),ae.color.copy(Y).multiplyScalar(te*L),ae.distance=J,ae.coneCos=Math.cos(F.angle),ae.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ae.decay=F.decay,r.spot[m]=ae;const ge=F.shadow;if(F.map&&(r.spotLightMap[E]=F.map,E++,ge.updateMatrices(F),F.castShadow&&N++),r.spotLightMatrix[m]=ge.matrix,F.castShadow){const q=i.get(F);q.shadowBias=ge.bias,q.shadowNormalBias=ge.normalBias,q.shadowRadius=ge.radius,q.shadowMapSize=ge.mapSize,r.spotShadow[m]=q,r.spotShadowMap[m]=me,x++}m++}else if(F.isRectAreaLight){const ae=t.get(F);ae.color.copy(Y).multiplyScalar(te),ae.halfWidth.set(F.width*.5,0,0),ae.halfHeight.set(0,F.height*.5,0),r.rectArea[P]=ae,P++}else if(F.isPointLight){const ae=t.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity*L),ae.distance=F.distance,ae.decay=F.decay,F.castShadow){const ge=F.shadow,q=i.get(F);q.shadowBias=ge.bias,q.shadowNormalBias=ge.normalBias,q.shadowRadius=ge.radius,q.shadowMapSize=ge.mapSize,q.shadowCameraNear=ge.camera.near,q.shadowCameraFar=ge.camera.far,r.pointShadow[g]=q,r.pointShadowMap[g]=me,r.pointShadowMatrix[g]=F.shadow.matrix,C++}r.point[g]=ae,g++}else if(F.isHemisphereLight){const ae=t.get(F);ae.skyColor.copy(F.color).multiplyScalar(te*L),ae.groundColor.copy(F.groundColor).multiplyScalar(te*L),r.hemi[M]=ae,M++}}P>0&&(e.isWebGL2||n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=d,r.ambient[2]=_;const X=r.hash;(X.directionalLength!==v||X.pointLength!==g||X.spotLength!==m||X.rectAreaLength!==P||X.hemiLength!==M||X.numDirectionalShadows!==A||X.numPointShadows!==C||X.numSpotShadows!==x||X.numSpotMaps!==E||X.numLightProbes!==b)&&(r.directional.length=v,r.spot.length=m,r.rectArea.length=P,r.point.length=g,r.hemi.length=M,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=x,r.spotShadowMap.length=x,r.directionalShadowMatrix.length=A,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=x+E-N,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=b,X.directionalLength=v,X.pointLength=g,X.spotLength=m,X.rectAreaLength=P,X.hemiLength=M,X.numDirectionalShadows=A,X.numPointShadows=C,X.numSpotShadows=x,X.numSpotMaps=E,X.numLightProbes=b,r.version=m2++)}function c(u,h){let f=0,d=0,_=0,v=0,g=0;const m=h.matrixWorldInverse;for(let P=0,M=u.length;P<M;P++){const A=u[P];if(A.isDirectionalLight){const C=r.directional[f];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(A.isSpotLight){const C=r.spot[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),_++}else if(A.isRectAreaLight){const C=r.rectArea[v];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),o.identity(),a.copy(A.matrixWorld),a.premultiply(m),o.extractRotation(a),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){const C=r.point[d];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),d++}else if(A.isHemisphereLight){const C=r.hemi[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:r}}function Dm(n,e){const t=new v2(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function a(h){i.push(h)}function o(h){r.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _2(n,e){let t=new WeakMap;function i(s,a=0){const o=t.get(s);let l;return o===void 0?(l=new Dm(n,e),t.set(s,[l])):a>=o.length?(l=new Dm(n,e),o.push(l)):l=o[a],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class xv extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class y2 extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b2=`uniform sampler2D shadow_pass;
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
}`;function M2(n,e,t){let i=new lf;const r=new Ye,s=new Ye,a=new $t,o=new xv({depthPacking:iv}),l=new y2,c={},u=t.maxTextureSize,h={[vr]:qn,[qn]:vr,[pi]:pi},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:x2,fragmentShader:b2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new xi;_.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ei(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let m=this.type;this.render=function(C,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const N=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),X=n.state;X.setBlending(xn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const $=m!==ar&&this.type===ar,re=m===ar&&this.type!==ar;for(let F=0,Y=C.length;F<Y;F++){const te=C[F],J=te.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const me=J.getFrameExtents();if(r.multiply(me),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/me.x),r.x=s.x*me.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/me.y),r.y=s.y*me.y,J.mapSize.y=s.y)),J.map===null||$===!0||re===!0){const ge=this.type!==ar?{minFilter:rn,magFilter:rn}:{};J.map!==null&&J.map.dispose(),J.map=new Kn(r.x,r.y,ge),J.map.texture.name=te.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const ae=J.getViewportCount();for(let ge=0;ge<ae;ge++){const q=J.getViewport(ge);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),X.viewport(a),J.updateMatrices(te,ge),i=J.getFrustum(),A(x,E,J.camera,te,this.type)}J.isPointLightShadow!==!0&&this.type===ar&&P(J,E),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(N,b,L)};function P(C,x){const E=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Kn(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,E,d,v,null)}function M(C,x,E,N){let b=null;const L=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)b=L;else if(b=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){const X=b.uuid,$=x.uuid;let re=c[X];re===void 0&&(re={},c[X]=re);let F=re[$];F===void 0&&(F=b.clone(),re[$]=F),b=F}if(b.visible=x.visible,b.wireframe=x.wireframe,N===ar?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:h[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const X=n.properties.get(b);X.light=E}return b}function A(C,x,E,N,b){if(C.visible===!1)return;if(C.layers.test(x.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===ar)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const $=e.update(C),re=C.material;if(Array.isArray(re)){const F=$.groups;for(let Y=0,te=F.length;Y<te;Y++){const J=F[Y],me=re[J.materialIndex];if(me&&me.visible){const ae=M(C,me,N,b);n.renderBufferDirect(E,null,$,ae,C,J)}}}else if(re.visible){const F=M(C,re,N,b);n.renderBufferDirect(E,null,$,F,C,null)}}const X=C.children;for(let $=0,re=X.length;$<re;$++)A(X[$],x,E,N,b)}}function S2(n,e,t){const i=t.isWebGL2;function r(){let O=!1;const Le=new $t;let Ce=null;const Oe=new $t(0,0,0,0);return{setMask:function(Ue){Ce!==Ue&&!O&&(n.colorMask(Ue,Ue,Ue,Ue),Ce=Ue)},setLocked:function(Ue){O=Ue},setClear:function(Ue,Se,Je,st,nn){nn===!0&&(Ue*=st,Se*=st,Je*=st),Le.set(Ue,Se,Je,st),Oe.equals(Le)===!1&&(n.clearColor(Ue,Se,Je,st),Oe.copy(Le))},reset:function(){O=!1,Ce=null,Oe.set(-1,0,0,0)}}}function s(){let O=!1,Le=null,Ce=null,Oe=null;return{setTest:function(Ue){Ue?et(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(Ue){Le!==Ue&&!O&&(n.depthMask(Ue),Le=Ue)},setFunc:function(Ue){if(Ce!==Ue){switch(Ue){case zS:n.depthFunc(n.NEVER);break;case HS:n.depthFunc(n.ALWAYS);break;case VS:n.depthFunc(n.LESS);break;case xh:n.depthFunc(n.LEQUAL);break;case GS:n.depthFunc(n.EQUAL);break;case WS:n.depthFunc(n.GEQUAL);break;case $S:n.depthFunc(n.GREATER);break;case XS:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Ue}},setLocked:function(Ue){O=Ue},setClear:function(Ue){Oe!==Ue&&(n.clearDepth(Ue),Oe=Ue)},reset:function(){O=!1,Le=null,Ce=null,Oe=null}}}function a(){let O=!1,Le=null,Ce=null,Oe=null,Ue=null,Se=null,Je=null,st=null,nn=null;return{setTest:function(Vt){O||(Vt?et(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function(Vt){Le!==Vt&&!O&&(n.stencilMask(Vt),Le=Vt)},setFunc:function(Vt,ui,Tn){(Ce!==Vt||Oe!==ui||Ue!==Tn)&&(n.stencilFunc(Vt,ui,Tn),Ce=Vt,Oe=ui,Ue=Tn)},setOp:function(Vt,ui,Tn){(Se!==Vt||Je!==ui||st!==Tn)&&(n.stencilOp(Vt,ui,Tn),Se=Vt,Je=ui,st=Tn)},setLocked:function(Vt){O=Vt},setClear:function(Vt){nn!==Vt&&(n.clearStencil(Vt),nn=Vt)},reset:function(){O=!1,Le=null,Ce=null,Oe=null,Ue=null,Se=null,Je=null,st=null,nn=null}}}const o=new r,l=new s,c=new a,u=new WeakMap,h=new WeakMap;let f={},d={},_=new WeakMap,v=[],g=null,m=!1,P=null,M=null,A=null,C=null,x=null,E=null,N=null,b=!1,L=null,X=null,$=null,re=null,F=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,J=0;const me=n.getParameter(n.VERSION);me.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(me)[1]),te=J>=1):me.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(me)[1]),te=J>=2);let ae=null,ge={};const q=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Re=new $t().fromArray(q),Ie=new $t().fromArray(se);function ze(O,Le,Ce,Oe){const Ue=new Uint8Array(4),Se=n.createTexture();n.bindTexture(O,Se),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<Ce;Je++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(Le,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Le+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return Se}const Qe={};Qe[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Qe[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Qe[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qe[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),et(n.DEPTH_TEST),l.setFunc(xh),ne(!1),de(pp),et(n.CULL_FACE),j(xn);function et(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function je(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function ot(O,Le){return d[O]!==Le?(n.bindFramebuffer(O,Le),d[O]=Le,i&&(O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Le),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Le)),!0):!1}function Ct(O,Le){let Ce=v,Oe=!1;if(O)if(Ce=_.get(Le),Ce===void 0&&(Ce=[],_.set(Le,Ce)),O.isWebGLMultipleRenderTargets){const Ue=O.texture;if(Ce.length!==Ue.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Je=Ue.length;Se<Je;Se++)Ce[Se]=n.COLOR_ATTACHMENT0+Se;Ce.length=Ue.length,Oe=!0}}else Ce[0]!==n.COLOR_ATTACHMENT0&&(Ce[0]=n.COLOR_ATTACHMENT0,Oe=!0);else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Oe=!0);Oe&&(t.isWebGL2?n.drawBuffers(Ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ce))}function dt(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const w={[zi]:n.FUNC_ADD,[IS]:n.FUNC_SUBTRACT,[US]:n.FUNC_REVERSE_SUBTRACT};if(i)w[vp]=n.MIN,w[_p]=n.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(w[vp]=O.MIN_EXT,w[_p]=O.MAX_EXT)}const H={[Co]:n.ZERO,[O0]:n.ONE,[NS]:n.SRC_COLOR,[F0]:n.SRC_ALPHA,[BS]:n.SRC_ALPHA_SATURATE,[tf]:n.DST_COLOR,[B0]:n.DST_ALPHA,[OS]:n.ONE_MINUS_SRC_COLOR,[k0]:n.ONE_MINUS_SRC_ALPHA,[kS]:n.ONE_MINUS_DST_COLOR,[FS]:n.ONE_MINUS_DST_ALPHA};function j(O,Le,Ce,Oe,Ue,Se,Je,st){if(O===xn){m===!0&&(je(n.BLEND),m=!1);return}if(m===!1&&(et(n.BLEND),m=!0),O!==ef){if(O!==P||st!==b){if((M!==zi||x!==zi)&&(n.blendEquation(n.FUNC_ADD),M=zi,x=zi),st)switch(O){case Ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.ONE,n.ONE);break;case mp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}A=null,C=null,E=null,N=null,P=O,b=st}return}Ue=Ue||Le,Se=Se||Ce,Je=Je||Oe,(Le!==M||Ue!==x)&&(n.blendEquationSeparate(w[Le],w[Ue]),M=Le,x=Ue),(Ce!==A||Oe!==C||Se!==E||Je!==N)&&(n.blendFuncSeparate(H[Ce],H[Oe],H[Se],H[Je]),A=Ce,C=Oe,E=Se,N=Je),P=O,b=!1}function oe(O,Le){O.side===pi?je(n.CULL_FACE):et(n.CULL_FACE);let Ce=O.side===qn;Le&&(Ce=!Ce),ne(Ce),O.blending===Ma&&O.transparent===!1?j(xn):j(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);const Oe=O.stencilWrite;c.setTest(Oe),Oe&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function de(O){O!==PS?(et(n.CULL_FACE),O!==X&&(O===pp?n.cullFace(n.BACK):O===LS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),X=O}function _e(O){O!==$&&(te&&n.lineWidth(O),$=O)}function fe(O,Le,Ce){O?(et(n.POLYGON_OFFSET_FILL),(re!==Le||F!==Ce)&&(n.polygonOffset(Le,Ce),re=Le,F=Ce)):je(n.POLYGON_OFFSET_FILL)}function ve(O){O?et(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function ye(O){O===void 0&&(O=n.TEXTURE0+Y-1),ae!==O&&(n.activeTexture(O),ae=O)}function ke(O,Le,Ce){Ce===void 0&&(ae===null?Ce=n.TEXTURE0+Y-1:Ce=ae);let Oe=ge[Ce];Oe===void 0&&(Oe={type:void 0,texture:void 0},ge[Ce]=Oe),(Oe.type!==O||Oe.texture!==Le)&&(ae!==Ce&&(n.activeTexture(Ce),ae=Ce),n.bindTexture(O,Le||Qe[O]),Oe.type=O,Oe.texture=Le)}function R(){const O=ge[ae];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(O){Re.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Re.copy(O))}function $e(O){Ie.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ie.copy(O))}function Ge(O,Le){let Ce=h.get(Le);Ce===void 0&&(Ce=new WeakMap,h.set(Le,Ce));let Oe=Ce.get(O);Oe===void 0&&(Oe=n.getUniformBlockIndex(Le,O.name),Ce.set(O,Oe))}function Ze(O,Le){const Oe=h.get(Le).get(O);u.get(Le)!==Oe&&(n.uniformBlockBinding(Le,Oe,O.__bindingPointIndex),u.set(Le,Oe))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ae=null,ge={},d={},_=new WeakMap,v=[],g=null,m=!1,P=null,M=null,A=null,C=null,x=null,E=null,N=null,b=!1,L=null,X=null,$=null,re=null,F=null,Re.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:et,disable:je,bindFramebuffer:ot,drawBuffers:Ct,useProgram:dt,setBlending:j,setMaterial:oe,setFlipSided:ne,setCullFace:de,setLineWidth:_e,setPolygonOffset:fe,setScissorTest:ve,activeTexture:ye,bindTexture:ke,unbindTexture:R,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:k,texImage3D:Ee,updateUBOMapping:Ge,uniformBlockBinding:Ze,texStorage2D:Me,texStorage3D:Pe,texSubImage2D:le,texSubImage3D:ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ne,scissor:be,viewport:$e,reset:We}}function T2(n,e,t,i,r,s,a){const o=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,h=r.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new WeakMap;let v;const g=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(R,T){return m?new OffscreenCanvas(R,T):Po("canvas")}function M(R,T,W,le){let ce=1;if((R.width>le||R.height>le)&&(ce=le/Math.max(R.width,R.height)),ce<1||T===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const pe=T?hc:Math.floor,Ne=pe(ce*R.width),Me=pe(ce*R.height);v===void 0&&(v=P(Ne,Me));const Pe=W?P(Ne,Me):v;return Pe.width=Ne,Pe.height=Me,Pe.getContext("2d").drawImage(R,0,0,Ne,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ne+"x"+Me+")."),Pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function A(R){return wh(R.width)&&wh(R.height)}function C(R){return o?!1:R.wrapS!==Jn||R.wrapT!==Jn||R.minFilter!==rn&&R.minFilter!==dn}function x(R,T){return R.generateMipmaps&&T&&R.minFilter!==rn&&R.minFilter!==dn}function E(R){n.generateMipmap(R)}function N(R,T,W,le,ce=!1){if(o===!1)return T;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe=T;if(T===n.RED&&(W===n.FLOAT&&(pe=n.R32F),W===n.HALF_FLOAT&&(pe=n.R16F),W===n.UNSIGNED_BYTE&&(pe=n.R8)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(pe=n.R8UI),W===n.UNSIGNED_SHORT&&(pe=n.R16UI),W===n.UNSIGNED_INT&&(pe=n.R32UI),W===n.BYTE&&(pe=n.R8I),W===n.SHORT&&(pe=n.R16I),W===n.INT&&(pe=n.R32I)),T===n.RG&&(W===n.FLOAT&&(pe=n.RG32F),W===n.HALF_FLOAT&&(pe=n.RG16F),W===n.UNSIGNED_BYTE&&(pe=n.RG8)),T===n.RGBA){const Ne=ce?oc:Ft.getTransfer(le);W===n.FLOAT&&(pe=n.RGBA32F),W===n.HALF_FLOAT&&(pe=n.RGBA16F),W===n.UNSIGNED_BYTE&&(pe=Ne===Yt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function b(R,T,W){return x(R,W)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){return R===rn||R===Mh||R===jl?n.NEAREST:n.LINEAR}function X(R){const T=R.target;T.removeEventListener("dispose",X),re(T),T.isVideoTexture&&_.delete(T)}function $(R){const T=R.target;T.removeEventListener("dispose",$),Y(T)}function re(R){const T=i.get(R);if(T.__webglInit===void 0)return;const W=R.source,le=g.get(W);if(le){const ce=le[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(R),Object.keys(le).length===0&&g.delete(W)}i.remove(R)}function F(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const W=R.source,le=g.get(W);delete le[T.__cacheKey],a.memory.textures--}function Y(R){const T=R.texture,W=i.get(R),le=i.get(T);if(le.__webglTexture!==void 0&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(W.__webglFramebuffer[ce]))for(let pe=0;pe<W.__webglFramebuffer[ce].length;pe++)n.deleteFramebuffer(W.__webglFramebuffer[ce][pe]);else n.deleteFramebuffer(W.__webglFramebuffer[ce]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[ce])}else{if(Array.isArray(W.__webglFramebuffer))for(let ce=0;ce<W.__webglFramebuffer.length;ce++)n.deleteFramebuffer(W.__webglFramebuffer[ce]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ce=0;ce<W.__webglColorRenderbuffer.length;ce++)W.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[ce]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ce=0,pe=T.length;ce<pe;ce++){const Ne=i.get(T[ce]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),a.memory.textures--),i.remove(T[ce])}i.remove(T),i.remove(R)}let te=0;function J(){te=0}function me(){const R=te;return R>=l&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+l),te+=1,R}function ae(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ge(R,T){const W=i.get(R);if(R.isVideoTexture&&ye(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const le=R.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(W,R,T);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function q(R,T){const W=i.get(R);if(R.version>0&&W.__version!==R.version){ot(W,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function se(R,T){const W=i.get(R);if(R.version>0&&W.__version!==R.version){ot(W,R,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function Re(R,T){const W=i.get(R);if(R.version>0&&W.__version!==R.version){Ct(W,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}const Ie={[_r]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},ze={[rn]:n.NEAREST,[Mh]:n.NEAREST_MIPMAP_NEAREST,[jl]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[X0]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},Qe={[l1]:n.NEVER,[m1]:n.ALWAYS,[c1]:n.LESS,[h1]:n.LEQUAL,[u1]:n.EQUAL,[p1]:n.GEQUAL,[f1]:n.GREATER,[d1]:n.NOTEQUAL};function et(R,T,W){if(W?(n.texParameteri(R,n.TEXTURE_WRAP_S,Ie[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ie[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ie[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ze[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ze[T.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==Jn||T.wrapT!==Jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,L(T.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,L(T.minFilter)),T.minFilter!==rn&&T.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const le=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===rn||T.minFilter!==jl&&T.minFilter!==Yr||T.type===li&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===kn&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(R,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function je(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",X));const le=T.source;let ce=g.get(le);ce===void 0&&(ce={},g.set(le,ce));const pe=ae(T);if(pe!==R.__cacheKey){ce[pe]===void 0&&(ce[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ce[pe].usedTimes++;const Ne=ce[R.__cacheKey];Ne!==void 0&&(ce[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&F(T)),R.__cacheKey=pe,R.__webglTexture=ce[pe].texture}return W}function ot(R,T,W){let le=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(le=n.TEXTURE_3D);const ce=je(R,T),pe=T.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+W);const Ne=i.get(pe);if(pe.version!==Ne.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);const Me=Ft.getPrimaries(Ft.workingColorSpace),Pe=T.colorSpace===gi?null:Ft.getPrimaries(T.colorSpace),k=T.colorSpace===gi||Me===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const Ee=C(T)&&A(T.image)===!1;let be=M(T.image,Ee,!1,u);be=ke(T,be);const $e=A(be)||o,Ge=s.convert(T.format,T.colorSpace);let Ze=s.convert(T.type),We=N(T.internalFormat,Ge,Ze,T.colorSpace,T.isVideoTexture);et(le,T,$e);let O;const Le=T.mipmaps,Ce=o&&T.isVideoTexture!==!0,Oe=Ne.__version===void 0||ce===!0,Ue=b(T,be,$e);if(T.isDepthTexture)We=n.DEPTH_COMPONENT,o?T.type===li?We=n.DEPTH_COMPONENT32F:T.type===Hr?We=n.DEPTH_COMPONENT24:T.type===Xr?We=n.DEPTH24_STENCIL8:We=n.DEPTH_COMPONENT16:T.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Ss&&We===n.DEPTH_COMPONENT&&T.type!==nf&&T.type!==Hr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Hr,Ze=s.convert(T.type)),T.format===As&&We===n.DEPTH_COMPONENT&&(We=n.DEPTH_STENCIL,T.type!==Xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Xr,Ze=s.convert(T.type))),Oe&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,We,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ge,Ze,null));else if(T.isDataTexture)if(Le.length>0&&$e){Ce&&Oe&&t.texStorage2D(n.TEXTURE_2D,Ue,We,Le[0].width,Le[0].height);for(let Se=0,Je=Le.length;Se<Je;Se++)O=Le[Se],Ce?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,O.width,O.height,Ge,Ze,O.data):t.texImage2D(n.TEXTURE_2D,Se,We,O.width,O.height,0,Ge,Ze,O.data);T.generateMipmaps=!1}else Ce?(Oe&&t.texStorage2D(n.TEXTURE_2D,Ue,We,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,be.width,be.height,Ge,Ze,be.data)):t.texImage2D(n.TEXTURE_2D,0,We,be.width,be.height,0,Ge,Ze,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,We,Le[0].width,Le[0].height,be.depth);for(let Se=0,Je=Le.length;Se<Je;Se++)O=Le[Se],T.format!==mi?Ge!==null?Ce?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,O.width,O.height,be.depth,Ge,O.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,We,O.width,O.height,be.depth,0,O.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,O.width,O.height,be.depth,Ge,Ze,O.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,We,O.width,O.height,be.depth,0,Ge,Ze,O.data)}else{Ce&&Oe&&t.texStorage2D(n.TEXTURE_2D,Ue,We,Le[0].width,Le[0].height);for(let Se=0,Je=Le.length;Se<Je;Se++)O=Le[Se],T.format!==mi?Ge!==null?Ce?t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,O.width,O.height,Ge,O.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,We,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,O.width,O.height,Ge,Ze,O.data):t.texImage2D(n.TEXTURE_2D,Se,We,O.width,O.height,0,Ge,Ze,O.data)}else if(T.isDataArrayTexture)Ce?(Oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,We,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ge,Ze,be.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,be.width,be.height,be.depth,0,Ge,Ze,be.data);else if(T.isData3DTexture)Ce?(Oe&&t.texStorage3D(n.TEXTURE_3D,Ue,We,be.width,be.height,be.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ge,Ze,be.data)):t.texImage3D(n.TEXTURE_3D,0,We,be.width,be.height,be.depth,0,Ge,Ze,be.data);else if(T.isFramebufferTexture){if(Oe)if(Ce)t.texStorage2D(n.TEXTURE_2D,Ue,We,be.width,be.height);else{let Se=be.width,Je=be.height;for(let st=0;st<Ue;st++)t.texImage2D(n.TEXTURE_2D,st,We,Se,Je,0,Ge,Ze,null),Se>>=1,Je>>=1}}else if(Le.length>0&&$e){Ce&&Oe&&t.texStorage2D(n.TEXTURE_2D,Ue,We,Le[0].width,Le[0].height);for(let Se=0,Je=Le.length;Se<Je;Se++)O=Le[Se],Ce?t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ge,Ze,O):t.texImage2D(n.TEXTURE_2D,Se,We,Ge,Ze,O);T.generateMipmaps=!1}else Ce?(Oe&&t.texStorage2D(n.TEXTURE_2D,Ue,We,be.width,be.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,Ze,be)):t.texImage2D(n.TEXTURE_2D,0,We,Ge,Ze,be);x(T,$e)&&E(le),Ne.__version=pe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ct(R,T,W){if(T.image.length!==6)return;const le=je(R,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);const pe=i.get(ce);if(ce.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+W);const Ne=Ft.getPrimaries(Ft.workingColorSpace),Me=T.colorSpace===gi?null:Ft.getPrimaries(T.colorSpace),Pe=T.colorSpace===gi||Ne===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const k=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,be=[];for(let Se=0;Se<6;Se++)!k&&!Ee?be[Se]=M(T.image[Se],!1,!0,c):be[Se]=Ee?T.image[Se].image:T.image[Se],be[Se]=ke(T,be[Se]);const $e=be[0],Ge=A($e)||o,Ze=s.convert(T.format,T.colorSpace),We=s.convert(T.type),O=N(T.internalFormat,Ze,We,T.colorSpace),Le=o&&T.isVideoTexture!==!0,Ce=pe.__version===void 0||le===!0;let Oe=b(T,$e,Ge);et(n.TEXTURE_CUBE_MAP,T,Ge);let Ue;if(k){Le&&Ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,O,$e.width,$e.height);for(let Se=0;Se<6;Se++){Ue=be[Se].mipmaps;for(let Je=0;Je<Ue.length;Je++){const st=Ue[Je];T.format!==mi?Ze!==null?Le?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,0,0,st.width,st.height,Ze,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,O,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,0,0,st.width,st.height,Ze,We,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je,O,st.width,st.height,0,Ze,We,st.data)}}}else{Ue=T.mipmaps,Le&&Ce&&(Ue.length>0&&Oe++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,O,be[0].width,be[0].height));for(let Se=0;Se<6;Se++)if(Ee){Le?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be[Se].width,be[Se].height,Ze,We,be[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,O,be[Se].width,be[Se].height,0,Ze,We,be[Se].data);for(let Je=0;Je<Ue.length;Je++){const nn=Ue[Je].image[Se].image;Le?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,0,0,nn.width,nn.height,Ze,We,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,O,nn.width,nn.height,0,Ze,We,nn.data)}}else{Le?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ze,We,be[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,O,Ze,We,be[Se]);for(let Je=0;Je<Ue.length;Je++){const st=Ue[Je];Le?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,0,0,Ze,We,st.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Je+1,O,Ze,We,st.image[Se])}}}x(T,Ge)&&E(n.TEXTURE_CUBE_MAP),pe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function dt(R,T,W,le,ce,pe){const Ne=s.convert(W.format,W.colorSpace),Me=s.convert(W.type),Pe=N(W.internalFormat,Ne,Me,W.colorSpace);if(!i.get(T).__hasExternalTextures){const Ee=Math.max(1,T.width>>pe),be=Math.max(1,T.height>>pe);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,pe,Pe,Ee,be,T.depth,0,Ne,Me,null):t.texImage2D(ce,pe,Pe,Ee,be,0,Ne,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ce,i.get(W).__webglTexture,0,fe(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ce,i.get(W).__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function w(R,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer&&!T.stencilBuffer){let le=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||ve(T)){const ce=T.depthTexture;ce&&ce.isDepthTexture&&(ce.type===li?le=n.DEPTH_COMPONENT32F:ce.type===Hr&&(le=n.DEPTH_COMPONENT24));const pe=fe(T);ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,le,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,le,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,le,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(T.depthBuffer&&T.stencilBuffer){const le=fe(T);W&&ve(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,T.width,T.height):ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{const le=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ce=0;ce<le.length;ce++){const pe=le[ce],Ne=s.convert(pe.format,pe.colorSpace),Me=s.convert(pe.type),Pe=N(pe.internalFormat,Ne,Me,pe.colorSpace),k=fe(T);W&&ve(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,k,Pe,T.width,T.height):ve(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,k,Pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ge(T.depthTexture,0);const le=i.get(T.depthTexture).__webglTexture,ce=fe(T);if(T.depthTexture.format===Ss)ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(T.depthTexture.format===As)ve(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function j(R){const T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");H(T.__webglFramebuffer,R)}else if(W){T.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[le]),T.__webglDepthbuffer[le]=n.createRenderbuffer(),w(T.__webglDepthbuffer[le],R,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),w(T.__webglDepthbuffer,R,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(R,T,W){const le=i.get(R);T!==void 0&&dt(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&j(R)}function ne(R){const T=R.texture,W=i.get(R),le=i.get(T);R.addEventListener("dispose",$),R.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=T.version,a.memory.textures++);const ce=R.isWebGLCubeRenderTarget===!0,pe=R.isWebGLMultipleRenderTargets===!0,Ne=A(R)||o;if(ce){W.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(o&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[Me]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)W.__webglFramebuffer[Me][Pe]=n.createFramebuffer()}else W.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)W.__webglFramebuffer[Me]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)if(r.drawBuffers){const Me=R.texture;for(let Pe=0,k=Me.length;Pe<k;Pe++){const Ee=i.get(Me[Pe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ve(R)===!1){const Me=pe?T:[T];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Me.length;Pe++){const k=Me[Pe];W.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Pe]);const Ee=s.convert(k.format,k.colorSpace),be=s.convert(k.type),$e=N(k.internalFormat,Ee,be,k.colorSpace,R.isXRRenderTarget===!0),Ge=fe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,$e,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,W.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),w(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),et(n.TEXTURE_CUBE_MAP,T,Ne);for(let Me=0;Me<6;Me++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)dt(W.__webglFramebuffer[Me][Pe],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe);else dt(W.__webglFramebuffer[Me],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);x(T,Ne)&&E(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){const Me=R.texture;for(let Pe=0,k=Me.length;Pe<k;Pe++){const Ee=Me[Pe],be=i.get(Ee);t.bindTexture(n.TEXTURE_2D,be.__webglTexture),et(n.TEXTURE_2D,Ee,Ne),dt(W.__webglFramebuffer,R,Ee,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),x(Ee,Ne)&&E(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?Me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Me,le.__webglTexture),et(Me,T,Ne),o&&T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)dt(W.__webglFramebuffer[Pe],R,T,n.COLOR_ATTACHMENT0,Me,Pe);else dt(W.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,Me,0);x(T,Ne)&&E(Me),t.unbindTexture()}R.depthBuffer&&j(R)}function de(R){const T=A(R)||o,W=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let le=0,ce=W.length;le<ce;le++){const pe=W[le];if(x(pe,T)){const Ne=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Me=i.get(pe).__webglTexture;t.bindTexture(Ne,Me),E(Ne),t.unbindTexture()}}}function _e(R){if(o&&R.samples>0&&ve(R)===!1){const T=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],W=R.width,le=R.height;let ce=n.COLOR_BUFFER_BIT;const pe=[],Ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),Pe=R.isWebGLMultipleRenderTargets===!0;if(Pe)for(let k=0;k<T.length;k++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let k=0;k<T.length;k++){pe.push(n.COLOR_ATTACHMENT0+k),R.depthBuffer&&pe.push(Ne);const Ee=Me.__ignoreDepthValues!==void 0?Me.__ignoreDepthValues:!1;if(Ee===!1&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[k]),Ee===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ne]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ne])),Pe){const be=i.get(T[k]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,W,le,0,0,W,le,ce,n.NEAREST),d&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let k=0;k<T.length;k++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,Me.__webglColorRenderbuffer[k]);const Ee=i.get(T[k]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}}function fe(R){return Math.min(h,R.samples)}function ve(R){const T=i.get(R);return o&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(R){const T=a.render.frame;_.get(R)!==T&&(_.set(R,T),R.update())}function ke(R,T){const W=R.colorSpace,le=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Eh||W!==Sn&&W!==gi&&(Ft.getTransfer(W)===Yt?o===!1?e.has("EXT_sRGB")===!0&&le===mi?(R.format=Eh,R.minFilter=dn,R.generateMipmaps=!1):T=av.sRGBToLinear(T):(le!==mi||ce!==$r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}this.allocateTextureUnit=me,this.resetTextureUnits=J,this.setTexture2D=ge,this.setTexture2DArray=q,this.setTexture3D=se,this.setTextureCube=Re,this.rebindTextures=oe,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ve}function E2(n,e,t){const i=t.isWebGL2;function r(s,a=gi){let o;const l=Ft.getTransfer(a);if(s===$r)return n.UNSIGNED_BYTE;if(s===q0)return n.UNSIGNED_SHORT_4_4_4_4;if(s===K0)return n.UNSIGNED_SHORT_5_5_5_1;if(s===YS)return n.BYTE;if(s===ZS)return n.SHORT;if(s===nf)return n.UNSIGNED_SHORT;if(s===j0)return n.INT;if(s===Hr)return n.UNSIGNED_INT;if(s===li)return n.FLOAT;if(s===kn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===QS)return n.ALPHA;if(s===mi)return n.RGBA;if(s===Y0)return n.LUMINANCE;if(s===JS)return n.LUMINANCE_ALPHA;if(s===Ss)return n.DEPTH_COMPONENT;if(s===As)return n.DEPTH_STENCIL;if(s===Eh)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Z0)return n.RED;if(s===Q0)return n.RED_INTEGER;if(s===e1)return n.RG;if(s===J0)return n.RG_INTEGER;if(s===ev)return n.RGBA_INTEGER;if(s===yu||s===xu||s===bu||s===Mu)if(l===Yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===yu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===yu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yp||s===xp||s===bp||s===Mp)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===yp)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xp)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===bp)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mp)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===t1)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Sp||s===Tp)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Sp)return l===Yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Tp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ep||s===wp||s===Ap||s===Cp||s===Rp||s===Pp||s===Lp||s===Dp||s===Ip||s===Up||s===Np||s===Op||s===Fp||s===kp)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Ep)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===wp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Rp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Pp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Lp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ip)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Up)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Np)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Op)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Fp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===kp)return l===Yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Su||s===Bp||s===zp)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Su)return l===Yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===zp)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===n1||s===Hp||s===Vp||s===Gp)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Su)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vp)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Xr?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class w2 extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}let Vr=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}};const A2={type:"move"};class Xu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A2)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class bv extends Ln{constructor(e,t,i,r,s,a,o,l,c,u){if(u=u!==void 0?u:Ss,u!==Ss&&u!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ss&&(i=Hr),i===void 0&&u===As&&(i=Xr),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class C2 extends Ps{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const v=t.getContextAttributes();let g=null,m=null;const P=[],M=[],A=new cn;A.layers.enable(1),A.viewport=new $t;const C=new cn;C.layers.enable(2),C.viewport=new $t;const x=[A,C],E=new w2;E.layers.enable(1),E.layers.enable(2);let N=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=P[q];return se===void 0&&(se=new Xu,P[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=P[q];return se===void 0&&(se=new Xu,P[q]=se),se.getGripSpace()},this.getHand=function(q){let se=P[q];return se===void 0&&(se=new Xu,P[q]=se),se.getHandSpace()};function L(q){const se=M.indexOf(q.inputSource);if(se===-1)return;const Re=P[se];Re!==void 0&&(Re.update(q.inputSource,q.frame,c||a),Re.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",$);for(let q=0;q<P.length;q++){const se=M[q];se!==null&&(M[q]=null,P[q].disconnect(se))}N=null,b=null,e.setRenderTarget(g),d=null,f=null,h=null,r=null,m=null,ge.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",X),r.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const se={antialias:r.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:d}),m=new Kn(d.framebufferWidth,d.framebufferHeight,{format:mi,type:$r,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let se=null,Re=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?As:Ss,Re=v.stencil?Xr:Hr);const ze={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),m=new Kn(f.textureWidth,f.textureHeight,{format:mi,type:$r,depthTexture:new bv(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});const Qe=e.properties.get(m);Qe.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function $(q){for(let se=0;se<q.removed.length;se++){const Re=q.removed[se],Ie=M.indexOf(Re);Ie>=0&&(M[Ie]=null,P[Ie].disconnect(Re))}for(let se=0;se<q.added.length;se++){const Re=q.added[se];let Ie=M.indexOf(Re);if(Ie===-1){for(let Qe=0;Qe<P.length;Qe++)if(Qe>=M.length){M.push(Re),Ie=Qe;break}else if(M[Qe]===null){M[Qe]=Re,Ie=Qe;break}if(Ie===-1)break}const ze=P[Ie];ze&&ze.connect(Re)}}const re=new z,F=new z;function Y(q,se,Re){re.setFromMatrixPosition(se.matrixWorld),F.setFromMatrixPosition(Re.matrixWorld);const Ie=re.distanceTo(F),ze=se.projectionMatrix.elements,Qe=Re.projectionMatrix.elements,et=ze[14]/(ze[10]-1),je=ze[14]/(ze[10]+1),ot=(ze[9]+1)/ze[5],Ct=(ze[9]-1)/ze[5],dt=(ze[8]-1)/ze[0],w=(Qe[8]+1)/Qe[0],H=et*dt,j=et*w,oe=Ie/(-dt+w),ne=oe*-dt;se.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ne),q.translateZ(oe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const de=et+oe,_e=je+oe,fe=H-ne,ve=j+(Ie-ne),ye=ot*je/_e*de,ke=Ct*je/_e*de;q.projectionMatrix.makePerspective(fe,ve,ye,ke,de,_e),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function te(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;E.near=C.near=A.near=q.near,E.far=C.far=A.far=q.far,(N!==E.near||b!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,b=E.far);const se=q.parent,Re=E.cameras;te(E,se);for(let Ie=0;Ie<Re.length;Ie++)te(Re[Ie],se);Re.length===2?Y(E,A,C):E.projectionMatrix.copy(A.projectionMatrix),J(q,E,se)};function J(q,se,Re){Re===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(Re.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Pa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)};let me=null;function ae(q,se){if(u=se.getViewerPose(c||a),_=se,u!==null){const Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ie=!1;Re.length!==E.cameras.length&&(E.cameras.length=0,Ie=!0);for(let ze=0;ze<Re.length;ze++){const Qe=Re[ze];let et=null;if(d!==null)et=d.getViewport(Qe);else{const ot=h.getViewSubImage(f,Qe);et=ot.viewport,ze===0&&(e.setRenderTargetTextures(m,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(m))}let je=x[ze];je===void 0&&(je=new cn,je.layers.enable(ze),je.viewport=new $t,x[ze]=je),je.matrix.fromArray(Qe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Qe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(et.x,et.y,et.width,et.height),ze===0&&(E.matrix.copy(je.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ie===!0&&E.cameras.push(je)}}for(let Re=0;Re<P.length;Re++){const Ie=M[Re],ze=P[Re];Ie!==null&&ze!==void 0&&ze.update(Ie,se,c||a)}me&&me(q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),_=null}const ge=new mv;ge.setAnimationLoop(ae),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}}function R2(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,fv(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,P,M,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,A)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,P,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const P=e.get(m).envMap;if(P&&(g.envMap.value=P,g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*M,t(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,P,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*P,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),e.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,P){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=P.texture,g.transmissionSamplerSize.value.set(P.width,P.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const P=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(P.matrixWorld),g.nearDistance.value=P.shadow.camera.near,g.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function P2(n,e,t,i){let r={},s={},a=[];const o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(P,M){const A=M.program;i.uniformBlockBinding(P,A)}function c(P,M){let A=r[P.id];A===void 0&&(_(P),A=u(P),r[P.id]=A,P.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(P,C);const x=e.render.frame;s[P.id]!==x&&(f(P),s[P.id]=x)}function u(P){const M=h();P.__bindingPointIndex=M;const A=n.createBuffer(),C=P.__size,x=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,C,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,A),A}function h(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){const M=r[P.id],A=P.uniforms,C=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let x=0,E=A.length;x<E;x++){const N=A[x];if(d(N,x,C)===!0){const b=N.__offset,L=Array.isArray(N.value)?N.value:[N.value];let X=0;for(let $=0;$<L.length;$++){const re=L[$],F=v(re);typeof re=="number"?(N.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,b+X,N.__data)):re.isMatrix3?(N.__data[0]=re.elements[0],N.__data[1]=re.elements[1],N.__data[2]=re.elements[2],N.__data[3]=re.elements[0],N.__data[4]=re.elements[3],N.__data[5]=re.elements[4],N.__data[6]=re.elements[5],N.__data[7]=re.elements[0],N.__data[8]=re.elements[6],N.__data[9]=re.elements[7],N.__data[10]=re.elements[8],N.__data[11]=re.elements[0]):(re.toArray(N.__data,X),X+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,N.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(P,M,A){const C=P.value;if(A[M]===void 0){if(typeof C=="number")A[M]=C;else{const x=Array.isArray(C)?C:[C],E=[];for(let N=0;N<x.length;N++)E.push(x[N].clone());A[M]=E}return!0}else if(typeof C=="number"){if(A[M]!==C)return A[M]=C,!0}else{const x=Array.isArray(A[M])?A[M]:[A[M]],E=Array.isArray(C)?C:[C];for(let N=0;N<x.length;N++){const b=x[N];if(b.equals(E[N])===!1)return b.copy(E[N]),!0}}return!1}function _(P){const M=P.uniforms;let A=0;const C=16;let x=0;for(let E=0,N=M.length;E<N;E++){const b=M[E],L={boundary:0,storage:0},X=Array.isArray(b.value)?b.value:[b.value];for(let $=0,re=X.length;$<re;$++){const F=X[$],Y=v(F);L.boundary+=Y.boundary,L.storage+=Y.storage}if(b.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=A,E>0){x=A%C;const $=C-x;x!==0&&$-L.boundary<0&&(A+=C-x,b.__offset=A)}A+=L.storage}return x=A%C,x>0&&(A+=C-x),P.__size=A,P.__cache={},this}function v(P){const M={boundary:0,storage:0};return typeof P=="number"?(M.boundary=4,M.storage=4):P.isVector2?(M.boundary=8,M.storage=8):P.isVector3||P.isColor?(M.boundary=16,M.storage=12):P.isVector4?(M.boundary=16,M.storage=16):P.isMatrix3?(M.boundary=48,M.storage=48):P.isMatrix4?(M.boundary=64,M.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),M}function g(P){const M=P.target;M.removeEventListener("dispose",g);const A=a.indexOf(M.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(const P in r)n.deleteBuffer(r[P]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}class Ch{constructor(e={}){const{canvas:t=R1(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const d=new Uint32Array(4),_=new Int32Array(4);let v=null,g=null;const m=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;const M=this;let A=!1,C=0,x=0,E=null,N=-1,b=null;const L=new $t,X=new $t;let $=null;const re=new at(0);let F=0,Y=t.width,te=t.height,J=1,me=null,ae=null;const ge=new $t(0,0,Y,te),q=new $t(0,0,Y,te);let se=!1;const Re=new lf;let Ie=!1,ze=!1,Qe=null;const et=new vt,je=new Ye,ot=new z,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function dt(){return E===null?J:1}let w=i;function H(I,ee){for(let ue=0;ue<I.length;ue++){const ie=I[ue],he=t.getContext(ie,ee);if(he!==null)return he}return null}try{const I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qh}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),w===null){const ee=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&ee.shift(),w=H(ee,I),w===null)throw H(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let j,oe,ne,de,_e,fe,ve,ye,ke,R,T,W,le,ce,pe,Ne,Me,Pe,k,Ee,be,$e,Ge,Ze;function We(){j=new Gw(w),oe=new Fw(w,j,e),j.init(oe),$e=new E2(w,j,oe),ne=new S2(w,j,oe),de=new Xw(w),_e=new u2,fe=new T2(w,j,ne,_e,oe,$e,de),ve=new Bw(M),ye=new Vw(M),ke=new nT(w,oe),Ge=new Nw(w,j,ke,oe),R=new Ww(w,ke,de,Ge),T=new Yw(w,R,ke,de),k=new Kw(w,oe,fe),Ne=new kw(_e),W=new c2(M,ve,ye,j,oe,Ge,Ne),le=new R2(M,_e),ce=new f2,pe=new _2(j,oe),Pe=new Uw(M,ve,ye,ne,T,f,l),Me=new M2(M,T,oe),Ze=new P2(w,de,oe,ne),Ee=new Ow(w,j,de,oe),be=new $w(w,j,de,oe),de.programs=W.programs,M.capabilities=oe,M.extensions=j,M.properties=_e,M.renderLists=ce,M.shadowMap=Me,M.state=ne,M.info=de}We();const O=new C2(M,w);this.xr=O,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const I=j.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=j.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(I){I!==void 0&&(J=I,this.setSize(Y,te,!1))},this.getSize=function(I){return I.set(Y,te)},this.setSize=function(I,ee,ue=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=I,te=ee,t.width=Math.floor(I*J),t.height=Math.floor(ee*J),ue===!0&&(t.style.width=I+"px",t.style.height=ee+"px"),this.setViewport(0,0,I,ee)},this.getDrawingBufferSize=function(I){return I.set(Y*J,te*J).floor()},this.setDrawingBufferSize=function(I,ee,ue){Y=I,te=ee,J=ue,t.width=Math.floor(I*ue),t.height=Math.floor(ee*ue),this.setViewport(0,0,I,ee)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(ge)},this.setViewport=function(I,ee,ue,ie){I.isVector4?ge.set(I.x,I.y,I.z,I.w):ge.set(I,ee,ue,ie),ne.viewport(L.copy(ge).multiplyScalar(J).floor())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,ee,ue,ie){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,ee,ue,ie),ne.scissor(X.copy(q).multiplyScalar(J).floor())},this.getScissorTest=function(){return se},this.setScissorTest=function(I){ne.setScissorTest(se=I)},this.setOpaqueSort=function(I){me=I},this.setTransparentSort=function(I){ae=I},this.getClearColor=function(I){return I.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(I=!0,ee=!0,ue=!0){let ie=0;if(I){let he=!1;if(E!==null){const qe=E.texture.format;he=qe===ev||qe===J0||qe===Q0}if(he){const qe=E.texture.type,nt=qe===$r||qe===Hr||qe===nf||qe===Xr||qe===q0||qe===K0,ut=Pe.getClearColor(),ht=Pe.getClearAlpha(),_t=ut.r,lt=ut.g,mt=ut.b;nt?(d[0]=_t,d[1]=lt,d[2]=mt,d[3]=ht,w.clearBufferuiv(w.COLOR,0,d)):(_[0]=_t,_[1]=lt,_[2]=mt,_[3]=ht,w.clearBufferiv(w.COLOR,0,_))}else ie|=w.COLOR_BUFFER_BIT}ee&&(ie|=w.DEPTH_BUFFER_BIT),ue&&(ie|=w.STENCIL_BUFFER_BIT),w.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ce.dispose(),pe.dispose(),_e.dispose(),ve.dispose(),ye.dispose(),T.dispose(),Ge.dispose(),Ze.dispose(),W.dispose(),O.dispose(),O.removeEventListener("sessionstart",Vt),O.removeEventListener("sessionend",ui),Qe&&(Qe.dispose(),Qe=null),Tn.stop()};function Le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=de.autoReset,ee=Me.enabled,ue=Me.autoUpdate,ie=Me.needsUpdate,he=Me.type;We(),de.autoReset=I,Me.enabled=ee,Me.autoUpdate=ue,Me.needsUpdate=ie,Me.type=he}function Oe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ue(I){const ee=I.target;ee.removeEventListener("dispose",Ue),Se(ee)}function Se(I){Je(I),_e.remove(I)}function Je(I){const ee=_e.get(I).programs;ee!==void 0&&(ee.forEach(function(ue){W.releaseProgram(ue)}),I.isShaderMaterial&&W.releaseShaderCache(I))}this.renderBufferDirect=function(I,ee,ue,ie,he,qe){ee===null&&(ee=Ct);const nt=he.isMesh&&he.matrixWorld.determinant()<0,ut=Ic(I,ee,ue,ie,he);ne.setMaterial(ie,nt);let ht=ue.index,_t=1;if(ie.wireframe===!0){if(ht=R.getWireframeAttribute(ue),ht===void 0)return;_t=2}const lt=ue.drawRange,mt=ue.attributes.position;let Zt=lt.start*_t,tn=(lt.start+lt.count)*_t;qe!==null&&(Zt=Math.max(Zt,qe.start*_t),tn=Math.min(tn,(qe.start+qe.count)*_t)),ht!==null?(Zt=Math.max(Zt,0),tn=Math.min(tn,ht.count)):mt!=null&&(Zt=Math.max(Zt,0),tn=Math.min(tn,mt.count));const Zn=tn-Zt;if(Zn<0||Zn===1/0)return;Ge.setup(he,ie,ut,ue,ht);let bi,Qt=Ee;if(ht!==null&&(bi=ke.get(ht),Qt=be,Qt.setIndex(bi)),he.isMesh)ie.wireframe===!0?(ne.setLineWidth(ie.wireframeLinewidth*dt()),Qt.setMode(w.LINES)):Qt.setMode(w.TRIANGLES);else if(he.isLine){let pt=ie.linewidth;pt===void 0&&(pt=1),ne.setLineWidth(pt*dt()),he.isLineSegments?Qt.setMode(w.LINES):he.isLineLoop?Qt.setMode(w.LINE_LOOP):Qt.setMode(w.LINE_STRIP)}else he.isPoints?Qt.setMode(w.POINTS):he.isSprite&&Qt.setMode(w.TRIANGLES);if(he.isInstancedMesh)Qt.renderInstances(Zt,Zn,he.count);else if(ue.isInstancedBufferGeometry){const pt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,ts=Math.min(ue.instanceCount,pt);Qt.renderInstances(Zt,Zn,ts)}else Qt.render(Zt,Zn)},this.compile=function(I,ee){function ue(ie,he,qe){ie.transparent===!0&&ie.side===pi&&ie.forceSinglePass===!1?(ie.side=qn,ie.needsUpdate=!0,Us(ie,he,qe),ie.side=vr,ie.needsUpdate=!0,Us(ie,he,qe),ie.side=pi):Us(ie,he,qe)}g=pe.get(I),g.init(),P.push(g),I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))}),g.setupLights(M._useLegacyLights),I.traverse(function(ie){const he=ie.material;if(he)if(Array.isArray(he))for(let qe=0;qe<he.length;qe++){const nt=he[qe];ue(nt,I,ie)}else ue(he,I,ie)}),P.pop(),g=null};let st=null;function nn(I){st&&st(I)}function Vt(){Tn.stop()}function ui(){Tn.start()}const Tn=new mv;Tn.setAnimationLoop(nn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(I){st=I,O.setAnimationLoop(I),I===null?Tn.stop():Tn.start()},O.addEventListener("sessionstart",Vt),O.addEventListener("sessionend",ui),this.render=function(I,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(ee),ee=O.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,ee,E),g=pe.get(I,P.length),g.init(),P.push(g),et.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Re.setFromProjectionMatrix(et),ze=this.localClippingEnabled,Ie=Ne.init(this.clippingPlanes,ze),v=ce.get(I,m.length),v.init(),m.push(v),ko(I,ee,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(me,ae),this.info.render.frame++,Ie===!0&&Ne.beginShadows();const ue=g.state.shadowsArray;if(Me.render(ue,I,ee),Ie===!0&&Ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pe.render(v,I),g.setupLights(M._useLegacyLights),ee.isArrayCamera){const ie=ee.cameras;for(let he=0,qe=ie.length;he<qe;he++){const nt=ie[he];Va(v,I,nt,nt.viewport)}}else Va(v,I,ee);E!==null&&(fe.updateMultisampleRenderTarget(E),fe.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(M,I,ee),Ge.resetDefaultState(),N=-1,b=null,P.pop(),P.length>0?g=P[P.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ko(I,ee,ue,ie){if(I.visible===!1)return;if(I.layers.test(ee.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ee);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Re.intersectsSprite(I)){ie&&ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(et);const nt=T.update(I),ut=I.material;ut.visible&&v.push(I,nt,ut,ue,ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Re.intersectsObject(I))){const nt=T.update(I),ut=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ot.copy(I.boundingSphere.center)):(nt.boundingSphere===null&&nt.computeBoundingSphere(),ot.copy(nt.boundingSphere.center)),ot.applyMatrix4(I.matrixWorld).applyMatrix4(et)),Array.isArray(ut)){const ht=nt.groups;for(let _t=0,lt=ht.length;_t<lt;_t++){const mt=ht[_t],Zt=ut[mt.materialIndex];Zt&&Zt.visible&&v.push(I,nt,Zt,ue,ot.z,mt)}}else ut.visible&&v.push(I,nt,ut,ue,ot.z,null)}}const qe=I.children;for(let nt=0,ut=qe.length;nt<ut;nt++)ko(qe[nt],ee,ue,ie)}function Va(I,ee,ue,ie){const he=I.opaque,qe=I.transmissive,nt=I.transparent;g.setupLightsView(ue),Ie===!0&&Ne.setGlobalState(M.clippingPlanes,ue),qe.length>0&&Bo(he,qe,ee,ue),ie&&ne.viewport(L.copy(ie)),he.length>0&&Is(he,ee,ue),qe.length>0&&Is(qe,ee,ue),nt.length>0&&Is(nt,ee,ue),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Bo(I,ee,ue,ie){const he=oe.isWebGL2;Qe===null&&(Qe=new Kn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?kn:$r,minFilter:Yr,samples:he?4:0})),M.getDrawingBufferSize(je),he?Qe.setSize(je.x,je.y):Qe.setSize(hc(je.x),hc(je.y));const qe=M.getRenderTarget();M.setRenderTarget(Qe),M.getClearColor(re),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear();const nt=M.toneMapping;M.toneMapping=Gi,Is(I,ue,ie),fe.updateMultisampleRenderTarget(Qe),fe.updateRenderTargetMipmap(Qe);let ut=!1;for(let ht=0,_t=ee.length;ht<_t;ht++){const lt=ee[ht],mt=lt.object,Zt=lt.geometry,tn=lt.material,Zn=lt.group;if(tn.side===pi&&mt.layers.test(ie.layers)){const bi=tn.side;tn.side=qn,tn.needsUpdate=!0,zo(mt,ue,ie,Zt,tn,Zn),tn.side=bi,tn.needsUpdate=!0,ut=!0}}ut===!0&&(fe.updateMultisampleRenderTarget(Qe),fe.updateRenderTargetMipmap(Qe)),M.setRenderTarget(qe),M.setClearColor(re,F),M.toneMapping=nt}function Is(I,ee,ue){const ie=ee.isScene===!0?ee.overrideMaterial:null;for(let he=0,qe=I.length;he<qe;he++){const nt=I[he],ut=nt.object,ht=nt.geometry,_t=ie===null?nt.material:ie,lt=nt.group;ut.layers.test(ue.layers)&&zo(ut,ee,ue,ht,_t,lt)}}function zo(I,ee,ue,ie,he,qe){I.onBeforeRender(M,ee,ue,ie,he,qe),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),he.onBeforeRender(M,ee,ue,ie,I,qe),he.transparent===!0&&he.side===pi&&he.forceSinglePass===!1?(he.side=qn,he.needsUpdate=!0,M.renderBufferDirect(ue,ee,ie,he,I,qe),he.side=vr,he.needsUpdate=!0,M.renderBufferDirect(ue,ee,ie,he,I,qe),he.side=pi):M.renderBufferDirect(ue,ee,ie,he,I,qe),I.onAfterRender(M,ee,ue,ie,he,qe)}function Us(I,ee,ue){ee.isScene!==!0&&(ee=Ct);const ie=_e.get(I),he=g.state.lights,qe=g.state.shadowsArray,nt=he.state.version,ut=W.getParameters(I,he.state,qe,ee,ue),ht=W.getProgramCacheKey(ut);let _t=ie.programs;ie.environment=I.isMeshStandardMaterial?ee.environment:null,ie.fog=ee.fog,ie.envMap=(I.isMeshStandardMaterial?ye:ve).get(I.envMap||ie.environment),_t===void 0&&(I.addEventListener("dispose",Ue),_t=new Map,ie.programs=_t);let lt=_t.get(ht);if(lt!==void 0){if(ie.currentProgram===lt&&ie.lightsStateVersion===nt)return es(I,ut),lt}else ut.uniforms=W.getUniforms(I),I.onBuild(ue,ut,M),I.onBeforeCompile(ut,M),lt=W.acquireProgram(ut,ht),_t.set(ht,lt),ie.uniforms=ut.uniforms;const mt=ie.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(mt.clippingPlanes=Ne.uniform),es(I,ut),ie.needsLights=Uc(I),ie.lightsStateVersion=nt,ie.needsLights&&(mt.ambientLightColor.value=he.state.ambient,mt.lightProbe.value=he.state.probe,mt.directionalLights.value=he.state.directional,mt.directionalLightShadows.value=he.state.directionalShadow,mt.spotLights.value=he.state.spot,mt.spotLightShadows.value=he.state.spotShadow,mt.rectAreaLights.value=he.state.rectArea,mt.ltc_1.value=he.state.rectAreaLTC1,mt.ltc_2.value=he.state.rectAreaLTC2,mt.pointLights.value=he.state.point,mt.pointLightShadows.value=he.state.pointShadow,mt.hemisphereLights.value=he.state.hemi,mt.directionalShadowMap.value=he.state.directionalShadowMap,mt.directionalShadowMatrix.value=he.state.directionalShadowMatrix,mt.spotShadowMap.value=he.state.spotShadowMap,mt.spotLightMatrix.value=he.state.spotLightMatrix,mt.spotLightMap.value=he.state.spotLightMap,mt.pointShadowMap.value=he.state.pointShadowMap,mt.pointShadowMatrix.value=he.state.pointShadowMatrix);const Zt=lt.getUniforms(),tn=ql.seqWithValue(Zt.seq,mt);return ie.currentProgram=lt,ie.uniformsList=tn,lt}function es(I,ee){const ue=_e.get(I);ue.outputColorSpace=ee.outputColorSpace,ue.instancing=ee.instancing,ue.instancingColor=ee.instancingColor,ue.skinning=ee.skinning,ue.morphTargets=ee.morphTargets,ue.morphNormals=ee.morphNormals,ue.morphColors=ee.morphColors,ue.morphTargetsCount=ee.morphTargetsCount,ue.numClippingPlanes=ee.numClippingPlanes,ue.numIntersection=ee.numClipIntersection,ue.vertexAlphas=ee.vertexAlphas,ue.vertexTangents=ee.vertexTangents,ue.toneMapping=ee.toneMapping}function Ic(I,ee,ue,ie,he){ee.isScene!==!0&&(ee=Ct),fe.resetTextureUnits();const qe=ee.fog,nt=ie.isMeshStandardMaterial?ee.environment:null,ut=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Sn,ht=(ie.isMeshStandardMaterial?ye:ve).get(ie.envMap||nt),_t=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,lt=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),mt=!!ue.morphAttributes.position,Zt=!!ue.morphAttributes.normal,tn=!!ue.morphAttributes.color;let Zn=Gi;ie.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Zn=M.toneMapping);const bi=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Qt=bi!==void 0?bi.length:0,pt=_e.get(ie),ts=g.state.lights;if(Ie===!0&&(ze===!0||I!==b)){const zn=I===b&&ie.id===N;Ne.setState(ie,I,zn)}let Gt=!1;ie.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==ts.state.version||pt.outputColorSpace!==ut||he.isInstancedMesh&&pt.instancing===!1||!he.isInstancedMesh&&pt.instancing===!0||he.isSkinnedMesh&&pt.skinning===!1||!he.isSkinnedMesh&&pt.skinning===!0||he.isInstancedMesh&&pt.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&pt.instancingColor===!1&&he.instanceColor!==null||pt.envMap!==ht||ie.fog===!0&&pt.fog!==qe||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ne.numPlanes||pt.numIntersection!==Ne.numIntersection)||pt.vertexAlphas!==_t||pt.vertexTangents!==lt||pt.morphTargets!==mt||pt.morphNormals!==Zt||pt.morphColors!==tn||pt.toneMapping!==Zn||oe.isWebGL2===!0&&pt.morphTargetsCount!==Qt)&&(Gt=!0):(Gt=!0,pt.__version=ie.version);let qi=pt.currentProgram;Gt===!0&&(qi=Us(ie,ee,he));let Vo=!1,ns=!1,Ga=!1;const En=qi.getUniforms(),Ni=pt.uniforms;if(ne.useProgram(qi.program)&&(Vo=!0,ns=!0,Ga=!0),ie.id!==N&&(N=ie.id,ns=!0),Vo||b!==I){En.setValue(w,"projectionMatrix",I.projectionMatrix),En.setValue(w,"viewMatrix",I.matrixWorldInverse);const zn=En.map.cameraPosition;zn!==void 0&&zn.setValue(w,ot.setFromMatrixPosition(I.matrixWorld)),oe.logarithmicDepthBuffer&&En.setValue(w,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&En.setValue(w,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,ns=!0,Ga=!0)}if(he.isSkinnedMesh){En.setOptional(w,he,"bindMatrix"),En.setOptional(w,he,"bindMatrixInverse");const zn=he.skeleton;zn&&(oe.floatVertexTextures?(zn.boneTexture===null&&zn.computeBoneTexture(),En.setValue(w,"boneTexture",zn.boneTexture,fe),En.setValue(w,"boneTextureSize",zn.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Ns=ue.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0&&oe.isWebGL2===!0)&&k.update(he,ue,qi),(ns||pt.receiveShadow!==he.receiveShadow)&&(pt.receiveShadow=he.receiveShadow,En.setValue(w,"receiveShadow",he.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ni.envMap.value=ht,Ni.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),ns&&(En.setValue(w,"toneMappingExposure",M.toneMappingExposure),pt.needsLights&&Ho(Ni,Ga),qe&&ie.fog===!0&&le.refreshFogUniforms(Ni,qe),le.refreshMaterialUniforms(Ni,ie,J,te,Qe),ql.upload(w,pt.uniformsList,Ni,fe)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ql.upload(w,pt.uniformsList,Ni,fe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&En.setValue(w,"center",he.center),En.setValue(w,"modelViewMatrix",he.modelViewMatrix),En.setValue(w,"normalMatrix",he.normalMatrix),En.setValue(w,"modelMatrix",he.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const zn=ie.uniformsGroups;for(let Wa=0,Nc=zn.length;Wa<Nc;Wa++)if(oe.isWebGL2){const Go=zn[Wa];Ze.update(Go,qi),Ze.bind(Go,qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qi}function Ho(I,ee){I.ambientLightColor.needsUpdate=ee,I.lightProbe.needsUpdate=ee,I.directionalLights.needsUpdate=ee,I.directionalLightShadows.needsUpdate=ee,I.pointLights.needsUpdate=ee,I.pointLightShadows.needsUpdate=ee,I.spotLights.needsUpdate=ee,I.spotLightShadows.needsUpdate=ee,I.rectAreaLights.needsUpdate=ee,I.hemisphereLights.needsUpdate=ee}function Uc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,ee,ue){_e.get(I.texture).__webglTexture=ee,_e.get(I.depthTexture).__webglTexture=ue;const ie=_e.get(I);ie.__hasExternalTextures=!0,ie.__hasExternalTextures&&(ie.__autoAllocateDepthBuffer=ue===void 0,ie.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,ee){const ue=_e.get(I);ue.__webglFramebuffer=ee,ue.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(I,ee=0,ue=0){E=I,C=ee,x=ue;let ie=!0,he=null,qe=!1,nt=!1;if(I){const ht=_e.get(I);ht.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(w.FRAMEBUFFER,null),ie=!1):ht.__webglFramebuffer===void 0?fe.setupRenderTarget(I):ht.__hasExternalTextures&&fe.rebindTextures(I,_e.get(I.texture).__webglTexture,_e.get(I.depthTexture).__webglTexture);const _t=I.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(nt=!0);const lt=_e.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(lt[ee])?he=lt[ee][ue]:he=lt[ee],qe=!0):oe.isWebGL2&&I.samples>0&&fe.useMultisampledRTT(I)===!1?he=_e.get(I).__webglMultisampledFramebuffer:Array.isArray(lt)?he=lt[ue]:he=lt,L.copy(I.viewport),X.copy(I.scissor),$=I.scissorTest}else L.copy(ge).multiplyScalar(J).floor(),X.copy(q).multiplyScalar(J).floor(),$=se;if(ne.bindFramebuffer(w.FRAMEBUFFER,he)&&oe.drawBuffers&&ie&&ne.drawBuffers(I,he),ne.viewport(L),ne.scissor(X),ne.setScissorTest($),qe){const ht=_e.get(I.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ht.__webglTexture,ue)}else if(nt){const ht=_e.get(I.texture),_t=ee||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,ht.__webglTexture,ue||0,_t)}N=-1},this.readRenderTargetPixels=function(I,ee,ue,ie,he,qe,nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&nt!==void 0&&(ut=ut[nt]),ut){ne.bindFramebuffer(w.FRAMEBUFFER,ut);try{const ht=I.texture,_t=ht.format,lt=ht.type;if(_t!==mi&&$e.convert(_t)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const mt=lt===kn&&(j.has("EXT_color_buffer_half_float")||oe.isWebGL2&&j.has("EXT_color_buffer_float"));if(lt!==$r&&$e.convert(lt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(lt===li&&(oe.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=I.width-ie&&ue>=0&&ue<=I.height-he&&w.readPixels(ee,ue,ie,he,$e.convert(_t),$e.convert(lt),qe)}finally{const ht=E!==null?_e.get(E).__webglFramebuffer:null;ne.bindFramebuffer(w.FRAMEBUFFER,ht)}}},this.copyFramebufferToTexture=function(I,ee,ue=0){const ie=Math.pow(2,-ue),he=Math.floor(ee.image.width*ie),qe=Math.floor(ee.image.height*ie);fe.setTexture2D(ee,0),w.copyTexSubImage2D(w.TEXTURE_2D,ue,0,0,I.x,I.y,he,qe),ne.unbindTexture()},this.copyTextureToTexture=function(I,ee,ue,ie=0){const he=ee.image.width,qe=ee.image.height,nt=$e.convert(ue.format),ut=$e.convert(ue.type);fe.setTexture2D(ue,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,ue.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,ue.unpackAlignment),ee.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ie,I.x,I.y,he,qe,nt,ut,ee.image.data):ee.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ie,I.x,I.y,ee.mipmaps[0].width,ee.mipmaps[0].height,nt,ee.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,ie,I.x,I.y,nt,ut,ee.image),ie===0&&ue.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(I,ee,ue,ie,he=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const qe=I.max.x-I.min.x+1,nt=I.max.y-I.min.y+1,ut=I.max.z-I.min.z+1,ht=$e.convert(ie.format),_t=$e.convert(ie.type);let lt;if(ie.isData3DTexture)fe.setTexture3D(ie,0),lt=w.TEXTURE_3D;else if(ie.isDataArrayTexture)fe.setTexture2DArray(ie,0),lt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,ie.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,ie.unpackAlignment);const mt=w.getParameter(w.UNPACK_ROW_LENGTH),Zt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),tn=w.getParameter(w.UNPACK_SKIP_PIXELS),Zn=w.getParameter(w.UNPACK_SKIP_ROWS),bi=w.getParameter(w.UNPACK_SKIP_IMAGES),Qt=ue.isCompressedTexture?ue.mipmaps[0]:ue.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,Qt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Qt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,I.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,I.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,I.min.z),ue.isDataTexture||ue.isData3DTexture?w.texSubImage3D(lt,he,ee.x,ee.y,ee.z,qe,nt,ut,ht,_t,Qt.data):ue.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(lt,he,ee.x,ee.y,ee.z,qe,nt,ut,ht,Qt.data)):w.texSubImage3D(lt,he,ee.x,ee.y,ee.z,qe,nt,ut,ht,_t,Qt),w.pixelStorei(w.UNPACK_ROW_LENGTH,mt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Zt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,tn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Zn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,bi),he===0&&ie.generateMipmaps&&w.generateMipmap(lt),ne.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?fe.setTextureCube(I,0):I.isData3DTexture?fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?fe.setTexture2DArray(I,0):fe.setTexture2D(I,0),ne.unbindTexture()},this.resetState=function(){C=0,x=0,E=null,ne.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===sf?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Cc?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===sn?Ts:nv}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ts?sn:Sn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class L2 extends Ch{}L2.prototype.isWebGL1Renderer=!0;class Im extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class D2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Hn=new z;class hf{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=zt(t,this.array),i=zt(i,this.array),r=zt(r,this.array),s=zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Um=new z,Nm=new $t,Om=new $t,I2=new z,Fm=new vt,ca=new z,ju=new Xi,km=new vt,qu=new ka;class U2 extends ei{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)ca.fromBufferAttribute(t,i),this.applyBoneTransform(i,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)ca.fromBufferAttribute(t,i),this.applyBoneTransform(i,ca),this.boundingSphere.expandByPoint(ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ju.copy(this.boundingSphere),ju.applyMatrix4(r),e.ray.intersectsSphere(ju)!==!1&&(km.copy(r).invert(),qu.copy(e.ray).applyMatrix4(km),!(this.boundingBox!==null&&qu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $t,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;Nm.fromBufferAttribute(r.attributes.skinIndex,e),Om.fromBufferAttribute(r.attributes.skinWeight,e),Um.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Om.getComponent(s);if(a!==0){const o=Nm.getComponent(s);Fm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(I2.copy(Um).applyMatrix4(Fm),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Mv extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ff extends Ln{constructor(e=null,t=1,i=1,r,s,a,o,l,c=rn,u=rn,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bm=new vt,N2=new vt;class df{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new vt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:N2;Bm.multiplyMatrices(o,t[s]),Bm.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new df(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=rv(e),e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new ff(t,e,e,mi,li);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this.boneTextureSize=e,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Mv),this.bones.push(a),this.boneInverses.push(new vt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const a=t[r];e.bones.push(a.uuid);const o=i[r];e.boneInverses.push(o.toArray())}return e}}class zm extends Yn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ua=new vt,Hm=new vt,Al=[],Vm=new yi,O2=new vt,to=new ei,no=new Xi;class F2 extends ei{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zm(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,O2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Vm.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(Vm)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),no.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(i),e.ray.intersectsSphere(no)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ua),Hm.multiplyMatrices(i,ua),to.matrixWorld=Hm,to.raycast(e,Al);for(let a=0,o=Al.length;a<o;a++){const l=Al[a];l.instanceId=s,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zm(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Sv extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gm=new z,Wm=new z,$m=new vt,Ku=new ka,Cl=new Xi;class pf extends en{constructor(e=new xi,t=new Sv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Gm.fromBufferAttribute(t,r-1),Wm.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Gm.distanceTo(Wm);e.setAttribute("lineDistance",new jn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;$m.copy(r).invert(),Ku.copy(e.ray).applyMatrix4($m);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new z,u=new z,h=new z,f=new z,d=this.isLineSegments?2:1,_=i.index,g=i.attributes.position;if(_!==null){const m=Math.max(0,a.start),P=Math.min(_.count,a.start+a.count);for(let M=m,A=P-1;M<A;M+=d){const C=_.getX(M),x=_.getX(M+1);if(c.fromBufferAttribute(g,C),u.fromBufferAttribute(g,x),Ku.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);const N=e.ray.origin.distanceTo(f);N<e.near||N>e.far||t.push({distance:N,point:h.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,a.start),P=Math.min(g.count,a.start+a.count);for(let M=m,A=P-1;M<A;M+=d){if(c.fromBufferAttribute(g,M),u.fromBufferAttribute(g,M+1),Ku.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);const x=e.ray.origin.distanceTo(f);x<e.near||x>e.far||t.push({distance:x,point:h.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}const Xm=new z,jm=new z;class k2 extends pf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Xm.fromBufferAttribute(t,r),jm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Xm.distanceTo(jm);e.setAttribute("lineDistance",new jn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class B2 extends pf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Tv extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qm=new vt,Rh=new ka,Rl=new Xi,Pl=new z;class Ev extends en{constructor(e=new xi,t=new Tv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;qm.copy(r).invert(),Rh.copy(e.ray).applyMatrix4(qm);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,v=d;_<v;_++){const g=c.getX(_);Pl.fromBufferAttribute(h,g),Km(Pl,g,l,r,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=f,v=d;_<v;_++)Pl.fromBufferAttribute(h,_),Km(Pl,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Km(n,e,t,i,r,s,a){const o=Rh.distanceSqToPoint(n);if(o<t){const l=new z;Rh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}class mf extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mr extends mf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class z2 extends Di{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function Ll(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function H2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function V2(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Ym(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=n[o+l]}return r}function wv(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=n[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=n[r++];while(s!==void 0)}class Fo{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class G2 extends Fo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wp,endingEnd:Wp}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case $p:s=e,o=2*t-i;break;case Xp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $p:a=e,l=2*i-t;break;case Xp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(i-t)/(r-t),v=_*_,g=v*_,m=-f*g+2*f*v-f*_,P=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*_+1,M=(-1-d)*g+(1.5+d)*v+.5*_,A=d*g-d*v;for(let C=0;C!==o;++C)s[C]=m*a[u+C]+P*a[c+C]+M*a[l+C]+A*a[h+C];return s}}class W2 extends Fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}}class $2 extends Fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class ji{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ll(t,this.TimeBufferType),this.values=Ll(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ll(e.times,Array),values:Ll(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new W2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new G2(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case Tu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&H2(r))for(let o=0,l=r.length;o!==l;++o){const c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tu,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{const h=o*i,f=h-i,d=h+i;for(let _=0;_!==i;++_){const v=t[h+_];if(v!==t[f+_]||v!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Ra;class za extends ji{}za.prototype.ValueTypeName="bool";za.prototype.ValueBufferType=Array;za.prototype.DefaultInterpolation=Ro;za.prototype.InterpolantFactoryMethodLinear=void 0;za.prototype.InterpolantFactoryMethodSmooth=void 0;class Av extends ji{}Av.prototype.ValueTypeName="color";class Da extends ji{}Da.prototype.ValueTypeName="number";class X2 extends Fo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Mn.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Cs extends ji{InterpolantFactoryMethodLinear(e){return new X2(this.times,this.values,this.getValueSize(),e)}}Cs.prototype.ValueTypeName="quaternion";Cs.prototype.DefaultInterpolation=Ra;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ha extends ji{}Ha.prototype.ValueTypeName="string";Ha.prototype.ValueBufferType=Array;Ha.prototype.DefaultInterpolation=Ro;Ha.prototype.InterpolantFactoryMethodLinear=void 0;Ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Ia extends ji{}Ia.prototype.ValueTypeName="vector";class j2{constructor(e,t=-1,i,r=i1){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(K2(i[a]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(ji.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const u=V2(l);l=Ym(l,1,u),c=Ym(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Da(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let f=r[h];f||(r[h]=f=[]),f.push(c)}}const a=[];for(const o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(h,f,d,_,v){if(d.length!==0){const g=[],m=[];wv(d,g,m,_),g.length!==0&&v.push(new h(f,g,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let _;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let v=0;v<f[_].morphTargets.length;v++)d[f[_].morphTargets[v]]=-1;for(const v in d){const g=[],m=[];for(let P=0;P!==f[_].morphTargets.length;++P){const M=f[_];g.push(M.time),m.push(M.morphTarget===v?1:0)}r.push(new Da(".morphTargetInfluence["+v+"]",g,m))}l=d.length*a}else{const d=".bones["+t[h].name+"]";i(Ia,d+".position",f,"pos",r),i(Cs,d+".quaternion",f,"rot",r),i(Ia,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function q2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Da;case"vector":case"vector2":case"vector3":case"vector4":return Ia;case"color":return Av;case"quaternion":return Cs;case"bool":case"boolean":return za;case"string":return Ha}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function K2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=q2(n.type);if(n.times===void 0){const t=[],i=[];wv(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Ua={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Y2{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null}}}const Z2=new Y2;class Ls{constructor(e){this.manager=e!==void 0?e:Z2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const sr={};class Q2 extends Error{constructor(e,t){super(e),this.response=t}}class gf extends Ls{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ua.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(sr[e]!==void 0){sr[e].push({onLoad:t,onProgress:i,onError:r});return}sr[e]=[],sr[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=sr[e],h=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,_=d!==0;let v=0;const g=new ReadableStream({start(m){P();function P(){h.read().then(({done:M,value:A})=>{if(M)m.close();else{v+=A.byteLength;const C=new ProgressEvent("progress",{lengthComputable:_,loaded:v,total:d});for(let x=0,E=u.length;x<E;x++){const N=u[x];N.onProgress&&N.onProgress(C)}m.enqueue(A),P()}})}}});return new Response(g)}else throw new Q2(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{Ua.add(e,c);const u=sr[e];delete sr[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=sr[e];if(u===void 0)throw this.manager.itemError(e),c;delete sr[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class J2 extends Ls{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ua.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Po("img");function l(){u(),Ua.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class eC extends Ls{constructor(e){super(e)}load(e,t,i,r){const s=this,a=new ff,o=new gf(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Jn,a.wrapT=c.wrapT!==void 0?c.wrapT:Jn,a.magFilter=c.magFilter!==void 0?c.magFilter:dn,a.minFilter=c.minFilter!==void 0?c.minFilter:dn,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?a.colorSpace=c.colorSpace:c.encoding!==void 0&&(a.encoding=c.encoding),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Yr),c.mipmapCount===1&&(a.minFilter=dn),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},i,r),a}}class tC extends Ls{constructor(e){super(e)}load(e,t,i,r){const s=new Ln,a=new J2(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Lc extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Yu=new vt,Zm=new z,Qm=new z;class vf{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lf,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zm),Qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qm),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nC extends vf{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Pa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class iC extends Lc{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new nC}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Jm=new vt,io=new z,Zu=new z;class rC extends vf{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),io.setFromMatrixPosition(e.matrixWorld),i.position.copy(io),Zu.copy(i.position),Zu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Zu),i.updateMatrixWorld(),r.makeTranslation(-io.x,-io.y,-io.z),Jm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jm)}}class sC extends Lc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new rC}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class aC extends vf{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cv extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new aC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oC extends Lc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ph{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class lC extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Ua.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Ua.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}class Rv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=eg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function eg(){return(typeof performance>"u"?Date:performance).now()}const _f="\\[\\]\\.:\\/",cC=new RegExp("["+_f+"]","g"),yf="[^"+_f+"]",uC="[^"+_f.replace("\\.","")+"]",hC=/((?:WC+[\/:])*)/.source.replace("WC",yf),fC=/(WCOD+)?/.source.replace("WCOD",uC),dC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),pC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),mC=new RegExp("^"+hC+fC+dC+pC+"$"),gC=["material","materials","bones","map"];class vC{constructor(e,t,i){const r=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Bt{constructor(e,t,i){this.path=t,this.parsedPath=i||Bt.parseTrackName(t),this.node=Bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Bt.Composite(e,t,i):new Bt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cC,"")}static parseTrackName(e){const t=mC.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);gC.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[r];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Bt.Composite=vC;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _C{constructor(e,t,i=0,r=1/0){this.ray=new ka(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new of,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Lh(e,this,i,t),i.sort(tg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Lh(e[r],this,i,t);return i.sort(tg),i}}function tg(n,e){return n.distance-e.distance}function Lh(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Lh(r[s],e,t,!0)}}class ng{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(bn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qh);function ig(n,e){if(e===r1)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Sh||e===tv){let t=n.getIndex();if(t===null){const a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===Sh)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class rg extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new SC(t)}),this.register(function(t){return new LC(t)}),this.register(function(t){return new DC(t)}),this.register(function(t){return new IC(t)}),this.register(function(t){return new EC(t)}),this.register(function(t){return new wC(t)}),this.register(function(t){return new AC(t)}),this.register(function(t){return new CC(t)}),this.register(function(t){return new MC(t)}),this.register(function(t){return new RC(t)}),this.register(function(t){return new TC(t)}),this.register(function(t){return new PC(t)}),this.register(function(t){return new xC(t)}),this.register(function(t){return new UC(t)}),this.register(function(t){return new NC(t)})}load(e,t,i,r){const s=this;let a;this.resourcePath!==""?a=this.resourcePath:this.path!==""?a=this.path:a=Ph.extractUrlBase(e),this.manager.itemStart(e);const o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new gf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Pv){try{a[At.KHR_BINARY_GLTF]=new OC(e)}catch(h){r&&r(h);return}s=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new KC(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case At.KHR_MATERIALS_UNLIT:a[h]=new bC;break;case At.KHR_DRACO_MESH_COMPRESSION:a[h]=new FC(s,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[h]=new kC;break;case At.KHR_MESH_QUANTIZATION:a[h]=new BC;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function yC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xC{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new at(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Sn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cv(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new sC(u),c.distance=h;break;case"spot":c=new iC(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Br(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class bC{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return dr}extendParams(e,t,i){const r=[];e.color=new at(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Sn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,sn))}return Promise.all(r)}}class MC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class SC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(o,o)}return Promise.all(s)}}class TC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class EC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new at(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Sn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,sn)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class wC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class AC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new at().setRGB(o[0],o[1],o[2],Sn),Promise.all(s)}}class CC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class RC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new at().setRGB(o[0],o[1],o[2],Sn),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,sn)),Promise.all(s)}}class PC{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Mr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class LC{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class DC{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class IC{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class UC{constructor(e){this.name=At.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}}class NC{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const _ of h){const v=new vt,g=new z,m=new Mn,P=new z(1,1,1),M=new F2(_.geometry,_.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&P.fromBufferAttribute(l.SCALE,A),M.setMatrixAt(A,v.compose(g,m,P));for(const A in l)A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&_.geometry.setAttribute(A,l[A]);en.prototype.copy.call(M,_),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Pv="glTF",ro=12,sg={JSON:1313821514,BIN:5130562};class OC{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ro),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Pv)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-ro,s=new DataView(e,ro);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===sg.JSON){const c=new Uint8Array(e,ro+a,o);this.content=i.decode(c)}else if(l===sg.BIN){const c=ro+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class FC{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Dh[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Dh[u]||u.toLowerCase();if(a[u]!==void 0){const f=i.accessors[e.attributes[u]],d=Ta[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h){r.decodeDracoFile(u,function(f){for(const d in f.attributes){const _=f.attributes[d],v=l[d];v!==void 0&&(_.normalized=v)}h(f)},o,c)})})}}class kC{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class BC{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class Lv extends Fo{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(i-t)/u,f=h*h,d=f*h,_=e*c,v=_-c,g=-2*d+3*f,m=d-f,P=1-g,M=m-f+h;for(let A=0;A!==o;A++){const C=a[v+A+o],x=a[v+A+l]*u,E=a[_+A+o],N=a[_+A]*u;s[A]=P*C+M*x+g*E+m*N}return s}}const zC=new Mn;class HC extends Lv{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return zC.fromArray(s).normalize().toArray(s),s}}const di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ag={9728:rn,9729:dn,9984:Mh,9985:X0,9986:jl,9987:Yr},og={33071:Jn,33648:ac,10497:_r},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},VC={CUBICSPLINE:void 0,LINEAR:Ra,STEP:Ro},Ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function GC(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new mf({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vr})),n.DefaultMaterial}function ps(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Br(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function WC(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(i){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(f)}if(r){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(f)}if(s){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=h),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function $C(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function XC(n){let e;const t=n.extensions&&n.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eh(t.attributes):e=n.indices+":"+eh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+eh(n.targets[i]);return e}function eh(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Ih(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jC(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const qC=new vt;class KC{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=!1,s=-1;typeof navigator<"u"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||i||r&&s<98?this.textureLoader=new tC(this.options.manager):this.textureLoader=new lC(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:i,userData:{}};return ps(s,o,r),Br(o,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){i.load(Ph.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Qu[r.type],o=Ta[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Yn(c,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Qu[r.type],c=Ta[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0;let v,g;if(d&&d!==h){const m=Math.floor(f/d),P="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let M=t.cache.get(P);M||(v=new c(o,m*d,r.count*d/u),M=new D2(v,d/u),t.cache.add(P,M)),g=new hf(M,l,f%d/u,_)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),g=new Yn(v,l,_);if(r.sparse!==void 0){const m=Qu.SCALAR,P=Ta[r.sparse.indices.componentType],M=r.sparse.indices.byteOffset||0,A=r.sparse.values.byteOffset||0,C=new P(a[1],M,r.sparse.count*m),x=new c(a[2],A,r.sparse.count*l);o!==null&&(g=new Yn(g.array.slice(),g.itemSize,g.normalized));for(let E=0,N=C.length;E<N;E++){const b=C[E];if(g.setX(b,x[E*l]),l>=2&&g.setY(b,x[E*l+1]),l>=3&&g.setZ(b,x[E*l+2]),l>=4&&g.setW(b,x[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return u.magFilter=ag[f.magFilter]||dn,u.minFilter=ag[f.minFilter]||Yr,u.wrapS=og[f.wrapS]||_r,u.wrapT=og[f.wrapT]||_r,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(v){const g=new Ln(v);g.needsUpdate=!0,f(g)}),t.load(Ph.resolveURL(h,s.path),_,void 0,d)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),h.userData.mimeType=a.mimeType||jC(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[At.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Tv,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Sv,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(r||s||a){let o="ClonedMaterial:"+i.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return mf}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){const h=r[At.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new at(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Sn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,sn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=pi);const u=s.alphaMode||Ju.OPAQUE;if(u===Ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ju.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==dr&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ye(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==dr&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==dr){const h=s.emissiveFactor;o.emissive=new at().setRGB(h[0],h[1],h[2],Sn)}return s.emissiveTexture!==void 0&&a!==dr&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,sn)),Promise.all(c).then(function(){const h=new a(o);return s.name&&(h.name=s.name),Br(h,s),t.associations.set(h,{materials:e}),s.extensions&&ps(r,h,s),h})}createUniqueName(e){const t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(o){return i[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lg(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=XC(c),h=r[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=lg(new xi,c,t),r[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?GC(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,_=u.length;d<_;d++){const v=u[d],g=a[d];let m;const P=c[d];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new U2(v,P):new ei(v,P),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===di.TRIANGLE_STRIP?m.geometry=ig(m.geometry,tv):g.mode===di.TRIANGLE_FAN&&(m.geometry=ig(m.geometry,Sh));else if(g.mode===di.LINES)m=new k2(v,P);else if(g.mode===di.LINE_STRIP)m=new pf(v,P);else if(g.mode===di.LINE_LOOP)m=new B2(v,P);else if(g.mode===di.POINTS)m=new Ev(v,P);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&$C(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Br(m,s),g.extensions&&ps(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&ps(r,h[0],s),h[0];const f=new Vr;s.extensions&&ps(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new cn(ln.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Rc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Br(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new vt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new df(o,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){const d=r.channels[h],_=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[_.input]:_.input,P=r.parameters!==void 0?r.parameters[_.output]:_.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",P)),c.push(_),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],_=h[2],v=h[3],g=h[4],m=[];for(let P=0,M=f.length;P<M;P++){const A=f[P],C=d[P],x=_[P],E=v[P],N=g[P];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const b=i._createAnimationTracks(A,C,x,E,N);if(b)for(let L=0;L<b.length;L++)m.push(b[L])}return new j2(s,void 0,m)})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,qC)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Mv:c.length>1?u=new Vr:c.length===1?u=c[0]:u=new en,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Br(u,s),s.extensions&&ps(i,u,s),s.matrix!==void 0){const h=new vt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Vr;i.name&&(s.name=r.createUniqueName(i.name)),Br(s,i),i.extensions&&ps(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);const c=u=>{const h=new Map;for(const[f,d]of r.associations)(f instanceof Di||f instanceof Ln)&&h.set(f,d);return u.traverse(f=>{const d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];Ir[s.path]===Ir.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Ir[s.path]){case Ir.weights:c=Da;break;case Ir.rotation:c=Cs;break;case Ir.position:case Ir.scale:c=Ia;break;default:switch(i.itemSize){case 1:c=Da;break;case 2:case 3:default:c=Ia;break}break}const u=r.interpolation!==void 0?VC[r.interpolation]:Ra,h=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){const _=new c(l[f]+"."+Ir[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Ih(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Cs?HC:Lv;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function YC(n,e,t){const i=e.attributes,r=new yi;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),o.normalized){const u=Ih(Ta[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new z,l=new z;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){const v=Ih(Ta[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}n.boundingBox=r;const a=new Xi;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=a}function lg(n,e,t){const i=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(const a in i){const o=Dh[a]||a.toLowerCase();o in n.attributes||r.push(s(i[a],o))}if(e.indices!==void 0&&!n.index){const a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});r.push(a)}return Ft.workingColorSpace!==Sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ft.workingColorSpace}" not supported.`),Br(n,e),YC(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?WC(n,e.targets,t):n})}class ZC extends eC{constructor(e){super(e),this.type=kn}parse(e){const a=function(N,b){switch(N){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},u=`
`,h=function(N,b,L){b=b||1024;let $=N.pos,re=-1,F=0,Y="",te=String.fromCharCode.apply(null,new Uint16Array(N.subarray($,$+128)));for(;0>(re=te.indexOf(u))&&F<b&&$<N.byteLength;)Y+=te,F+=te.length,$+=128,te+=String.fromCharCode.apply(null,new Uint16Array(N.subarray($,$+128)));return-1<re?(N.pos+=F+re+1,Y+te.slice(0,re)):!1},f=function(N){const b=/^#\?(\S+)/,L=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,X=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,$=/^\s*FORMAT=(\S+)\s*$/,re=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let Y,te;for((N.pos>=N.byteLength||!(Y=h(N)))&&a(1,"no header found"),(te=Y.match(b))||a(3,"bad initial token"),F.valid|=1,F.programtype=te[1],F.string+=Y+`
`;Y=h(N),Y!==!1;){if(F.string+=Y+`
`,Y.charAt(0)==="#"){F.comments+=Y+`
`;continue}if((te=Y.match(L))&&(F.gamma=parseFloat(te[1])),(te=Y.match(X))&&(F.exposure=parseFloat(te[1])),(te=Y.match($))&&(F.valid|=2,F.format=te[1]),(te=Y.match(re))&&(F.valid|=4,F.height=parseInt(te[1],10),F.width=parseInt(te[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||a(3,"missing format specifier"),F.valid&4||a(3,"missing image size specifier"),F},d=function(N,b,L){const X=b;if(X<8||X>32767||N[0]!==2||N[1]!==2||N[2]&128)return new Uint8Array(N);X!==(N[2]<<8|N[3])&&a(3,"wrong scanline width");const $=new Uint8Array(4*b*L);$.length||a(4,"unable to allocate buffer space");let re=0,F=0;const Y=4*X,te=new Uint8Array(4),J=new Uint8Array(Y);let me=L;for(;me>0&&F<N.byteLength;){F+4>N.byteLength&&a(1),te[0]=N[F++],te[1]=N[F++],te[2]=N[F++],te[3]=N[F++],(te[0]!=2||te[1]!=2||(te[2]<<8|te[3])!=X)&&a(3,"bad rgbe scanline format");let ae=0,ge;for(;ae<Y&&F<N.byteLength;){ge=N[F++];const se=ge>128;if(se&&(ge-=128),(ge===0||ae+ge>Y)&&a(3,"bad scanline data"),se){const Re=N[F++];for(let Ie=0;Ie<ge;Ie++)J[ae++]=Re}else J.set(N.subarray(F,F+ge),ae),ae+=ge,F+=ge}const q=X;for(let se=0;se<q;se++){let Re=0;$[re]=J[se+Re],Re+=X,$[re+1]=J[se+Re],Re+=X,$[re+2]=J[se+Re],Re+=X,$[re+3]=J[se+Re],re+=4}me--}return $},_=function(N,b,L,X){const $=N[b+3],re=Math.pow(2,$-128)/255;L[X+0]=N[b+0]*re,L[X+1]=N[b+1]*re,L[X+2]=N[b+2]*re,L[X+3]=1},v=function(N,b,L,X){const $=N[b+3],re=Math.pow(2,$-128)/255;L[X+0]=pl.toHalfFloat(Math.min(N[b+0]*re,65504)),L[X+1]=pl.toHalfFloat(Math.min(N[b+1]*re,65504)),L[X+2]=pl.toHalfFloat(Math.min(N[b+2]*re,65504)),L[X+3]=pl.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const m=f(g),P=m.width,M=m.height,A=d(g.subarray(g.pos),P,M);let C,x,E;switch(this.type){case li:E=A.length/4;const N=new Float32Array(E*4);for(let L=0;L<E;L++)_(A,L*4,N,L*4);C=N,x=li;break;case kn:E=A.length/4;const b=new Uint16Array(E*4);for(let L=0;L<E;L++)v(A,L*4,b,L*4);C=b,x=kn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:P,height:M,data:C,header:m.string,gamma:m.gamma,exposure:m.exposure,type:x}}setDataType(e){return this.type=e,this}load(e,t,i,r){function s(a,o){switch(a.type){case li:case kn:a.colorSpace=Sn,a.minFilter=dn,a.magFilter=dn,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,i,r)}}const cg={type:"change"},th={type:"start"},ug={type:"end"},Dl=new ka,hg=new kr,QC=Math.cos(70*ln.DEG2RAD);class fg extends Ps{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(k){k.addEventListener("keydown",T),this._domElementKeyEvents=k},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",T),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(cg),i.update(),s=r.NONE},this.update=function(){const k=new z,Ee=new Mn().setFromUnitVectors(e.up,new z(0,1,0)),be=Ee.clone().invert(),$e=new z,Ge=new Mn,Ze=new z,We=2*Math.PI;return function(Le=null){const Ce=i.object.position;k.copy(Ce).sub(i.target),k.applyQuaternion(Ee),o.setFromVector3(k),i.autoRotate&&s===r.NONE&&X(b(Le)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Oe=i.minAzimuthAngle,Ue=i.maxAzimuthAngle;isFinite(Oe)&&isFinite(Ue)&&(Oe<-Math.PI?Oe+=We:Oe>Math.PI&&(Oe-=We),Ue<-Math.PI?Ue+=We:Ue>Math.PI&&(Ue-=We),Oe<=Ue?o.theta=Math.max(Oe,Math.min(Ue,o.theta)):o.theta=o.theta>(Oe+Ue)/2?Math.max(Oe,o.theta):Math.min(Ue,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.zoomToCursor&&x||i.object.isOrthographicCamera?o.radius=ae(o.radius):o.radius=ae(o.radius*c),k.setFromSpherical(o),k.applyQuaternion(be),Ce.copy(i.target).add(k),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let Se=!1;if(i.zoomToCursor&&x){let Je=null;if(i.object.isPerspectiveCamera){const st=k.length();Je=ae(st*c);const nn=st-Je;i.object.position.addScaledVector(A,nn),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const st=new z(C.x,C.y,0);st.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Se=!0;const nn=new z(C.x,C.y,0);nn.unproject(i.object),i.object.position.sub(nn).add(st),i.object.updateMatrixWorld(),Je=k.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Je!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Je).add(i.object.position):(Dl.origin.copy(i.object.position),Dl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Dl.direction))<QC?e.lookAt(i.target):(hg.setFromNormalAndCoplanarPoint(i.object.up,i.target),Dl.intersectPlane(hg,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Se=!0);return c=1,x=!1,Se||$e.distanceToSquared(i.object.position)>a||8*(1-Ge.dot(i.object.quaternion))>a||Ze.distanceToSquared(i.target)>0?(i.dispatchEvent(cg),$e.copy(i.object.position),Ge.copy(i.object.quaternion),Ze.copy(i.target),Se=!1,!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ce),i.domElement.removeEventListener("pointerdown",_e),i.domElement.removeEventListener("pointercancel",ve),i.domElement.removeEventListener("wheel",R),i.domElement.removeEventListener("pointermove",fe),i.domElement.removeEventListener("pointerup",ve),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",T),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const a=1e-6,o=new ng,l=new ng;let c=1;const u=new z,h=new Ye,f=new Ye,d=new Ye,_=new Ye,v=new Ye,g=new Ye,m=new Ye,P=new Ye,M=new Ye,A=new z,C=new Ye;let x=!1;const E=[],N={};function b(k){return k!==null?2*Math.PI/60*i.autoRotateSpeed*k:2*Math.PI/60/60*i.autoRotateSpeed}function L(){return Math.pow(.95,i.zoomSpeed)}function X(k){l.theta-=k}function $(k){l.phi-=k}const re=function(){const k=new z;return function(be,$e){k.setFromMatrixColumn($e,0),k.multiplyScalar(-be),u.add(k)}}(),F=function(){const k=new z;return function(be,$e){i.screenSpacePanning===!0?k.setFromMatrixColumn($e,1):(k.setFromMatrixColumn($e,0),k.crossVectors(i.object.up,k)),k.multiplyScalar(be),u.add(k)}}(),Y=function(){const k=new z;return function(be,$e){const Ge=i.domElement;if(i.object.isPerspectiveCamera){const Ze=i.object.position;k.copy(Ze).sub(i.target);let We=k.length();We*=Math.tan(i.object.fov/2*Math.PI/180),re(2*be*We/Ge.clientHeight,i.object.matrix),F(2*$e*We/Ge.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(re(be*(i.object.right-i.object.left)/i.object.zoom/Ge.clientWidth,i.object.matrix),F($e*(i.object.top-i.object.bottom)/i.object.zoom/Ge.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function te(k){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=k:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function J(k){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=k:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function me(k){if(!i.zoomToCursor)return;x=!0;const Ee=i.domElement.getBoundingClientRect(),be=k.clientX-Ee.left,$e=k.clientY-Ee.top,Ge=Ee.width,Ze=Ee.height;C.x=be/Ge*2-1,C.y=-($e/Ze)*2+1,A.set(C.x,C.y,1).unproject(i.object).sub(i.object.position).normalize()}function ae(k){return Math.max(i.minDistance,Math.min(i.maxDistance,k))}function ge(k){h.set(k.clientX,k.clientY)}function q(k){me(k),m.set(k.clientX,k.clientY)}function se(k){_.set(k.clientX,k.clientY)}function Re(k){f.set(k.clientX,k.clientY),d.subVectors(f,h).multiplyScalar(i.rotateSpeed);const Ee=i.domElement;X(2*Math.PI*d.x/Ee.clientHeight),$(2*Math.PI*d.y/Ee.clientHeight),h.copy(f),i.update()}function Ie(k){P.set(k.clientX,k.clientY),M.subVectors(P,m),M.y>0?te(L()):M.y<0&&J(L()),m.copy(P),i.update()}function ze(k){v.set(k.clientX,k.clientY),g.subVectors(v,_).multiplyScalar(i.panSpeed),Y(g.x,g.y),_.copy(v),i.update()}function Qe(k){me(k),k.deltaY<0?J(L()):k.deltaY>0&&te(L()),i.update()}function et(k){let Ee=!1;switch(k.code){case i.keys.UP:k.ctrlKey||k.metaKey||k.shiftKey?$(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,i.keyPanSpeed),Ee=!0;break;case i.keys.BOTTOM:k.ctrlKey||k.metaKey||k.shiftKey?$(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(0,-i.keyPanSpeed),Ee=!0;break;case i.keys.LEFT:k.ctrlKey||k.metaKey||k.shiftKey?X(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(i.keyPanSpeed,0),Ee=!0;break;case i.keys.RIGHT:k.ctrlKey||k.metaKey||k.shiftKey?X(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):Y(-i.keyPanSpeed,0),Ee=!0;break}Ee&&(k.preventDefault(),i.update())}function je(){if(E.length===1)h.set(E[0].pageX,E[0].pageY);else{const k=.5*(E[0].pageX+E[1].pageX),Ee=.5*(E[0].pageY+E[1].pageY);h.set(k,Ee)}}function ot(){if(E.length===1)_.set(E[0].pageX,E[0].pageY);else{const k=.5*(E[0].pageX+E[1].pageX),Ee=.5*(E[0].pageY+E[1].pageY);_.set(k,Ee)}}function Ct(){const k=E[0].pageX-E[1].pageX,Ee=E[0].pageY-E[1].pageY,be=Math.sqrt(k*k+Ee*Ee);m.set(0,be)}function dt(){i.enableZoom&&Ct(),i.enablePan&&ot()}function w(){i.enableZoom&&Ct(),i.enableRotate&&je()}function H(k){if(E.length==1)f.set(k.pageX,k.pageY);else{const be=Pe(k),$e=.5*(k.pageX+be.x),Ge=.5*(k.pageY+be.y);f.set($e,Ge)}d.subVectors(f,h).multiplyScalar(i.rotateSpeed);const Ee=i.domElement;X(2*Math.PI*d.x/Ee.clientHeight),$(2*Math.PI*d.y/Ee.clientHeight),h.copy(f)}function j(k){if(E.length===1)v.set(k.pageX,k.pageY);else{const Ee=Pe(k),be=.5*(k.pageX+Ee.x),$e=.5*(k.pageY+Ee.y);v.set(be,$e)}g.subVectors(v,_).multiplyScalar(i.panSpeed),Y(g.x,g.y),_.copy(v)}function oe(k){const Ee=Pe(k),be=k.pageX-Ee.x,$e=k.pageY-Ee.y,Ge=Math.sqrt(be*be+$e*$e);P.set(0,Ge),M.set(0,Math.pow(P.y/m.y,i.zoomSpeed)),te(M.y),m.copy(P)}function ne(k){i.enableZoom&&oe(k),i.enablePan&&j(k)}function de(k){i.enableZoom&&oe(k),i.enableRotate&&H(k)}function _e(k){i.enabled!==!1&&(E.length===0&&(i.domElement.setPointerCapture(k.pointerId),i.domElement.addEventListener("pointermove",fe),i.domElement.addEventListener("pointerup",ve)),pe(k),k.pointerType==="touch"?W(k):ye(k))}function fe(k){i.enabled!==!1&&(k.pointerType==="touch"?le(k):ke(k))}function ve(k){Ne(k),E.length===0&&(i.domElement.releasePointerCapture(k.pointerId),i.domElement.removeEventListener("pointermove",fe),i.domElement.removeEventListener("pointerup",ve)),i.dispatchEvent(ug),s=r.NONE}function ye(k){let Ee;switch(k.button){case 0:Ee=i.mouseButtons.LEFT;break;case 1:Ee=i.mouseButtons.MIDDLE;break;case 2:Ee=i.mouseButtons.RIGHT;break;default:Ee=-1}switch(Ee){case $s.DOLLY:if(i.enableZoom===!1)return;q(k),s=r.DOLLY;break;case $s.ROTATE:if(k.ctrlKey||k.metaKey||k.shiftKey){if(i.enablePan===!1)return;se(k),s=r.PAN}else{if(i.enableRotate===!1)return;ge(k),s=r.ROTATE}break;case $s.PAN:if(k.ctrlKey||k.metaKey||k.shiftKey){if(i.enableRotate===!1)return;ge(k),s=r.ROTATE}else{if(i.enablePan===!1)return;se(k),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(th)}function ke(k){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;Re(k);break;case r.DOLLY:if(i.enableZoom===!1)return;Ie(k);break;case r.PAN:if(i.enablePan===!1)return;ze(k);break}}function R(k){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(k.preventDefault(),i.dispatchEvent(th),Qe(k),i.dispatchEvent(ug))}function T(k){i.enabled===!1||i.enablePan===!1||et(k)}function W(k){switch(Me(k),E.length){case 1:switch(i.touches.ONE){case Xs.ROTATE:if(i.enableRotate===!1)return;je(),s=r.TOUCH_ROTATE;break;case Xs.PAN:if(i.enablePan===!1)return;ot(),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case Xs.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;dt(),s=r.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;w(),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(th)}function le(k){switch(Me(k),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;H(k),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;j(k),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ne(k),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;de(k),i.update();break;default:s=r.NONE}}function ce(k){i.enabled!==!1&&k.preventDefault()}function pe(k){E.push(k)}function Ne(k){delete N[k.pointerId];for(let Ee=0;Ee<E.length;Ee++)if(E[Ee].pointerId==k.pointerId){E.splice(Ee,1);return}}function Me(k){let Ee=N[k.pointerId];Ee===void 0&&(Ee=new Ye,N[k.pointerId]=Ee),Ee.set(k.pageX,k.pageY)}function Pe(k){const Ee=k.pointerId===E[0].pointerId?E[1]:E[0];return N[Ee.pointerId]}i.domElement.addEventListener("contextmenu",ce),i.domElement.addEventListener("pointerdown",_e),i.domElement.addEventListener("pointercancel",ve),i.domElement.addEventListener("wheel",R,{passive:!1}),this.update()}}const JC=.06,eR=.6,tR=1.2,nR=`
	attribute float size;
	attribute float seed;
	uniform float uScale;		// half the drawing buffer height, like PointsMaterial's size attenuation
	varying float vSeed;
	void main() {
		vSeed = seed;
		vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
		gl_PointSize = size * uScale / -mvPosition.z;
		gl_Position = projectionMatrix * mvPosition;
	}
`,iR=`
	uniform float uTime;
	uniform float uSpin;
	varying float vSeed;
	void main() {
		// point coords -> -1..1, spun by a per-flake amount
		vec2 p = gl_PointCoord * 2.0 - 1.0;
		float ang = vSeed * 6.2831 + uTime * uSpin * (fract(vSeed * 7.31) - 0.5) * 2.0;
		float c = cos(ang), s = sin(ang);
		p = mat2(c, -s, s, c) * p;

		// lumpy outline: a circle with a few random wobbles around its edge
		float a = atan(p.y, p.x);
		float edge = 0.78
			+ 0.10 * sin(a * 3.0 + vSeed * 40.0)
			+ 0.07 * sin(a * 5.0 + vSeed * 91.0)
			+ 0.04 * sin(a * 8.0 + vSeed * 13.0);
		float alpha = 1.0 - smoothstep(edge * 0.45, edge, length(p));
		alpha *= 0.7 + 0.3 * fract(vSeed * 3.17);	// some flakes a bit fainter
		if (alpha < 0.02) discard;
		gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
	}
`;class rR extends en{constructor(e,t,i,r){super(),this.particleCount=e,this.radius=t,this.camera=i,this.controls=r,this.particles=new Vr,this.initParticles(),this.add(this.particles),this.previousCameraPosition=new z().copy(i.position),r.addEventListener("change",this.onControlsChange.bind(this))}initParticles(){const e=new xi,t=[],i=[],r=[],s=[];for(let c=0;c<this.particleCount;c++){const u=new z((Math.random()*2-1)*this.radius,(Math.random()*2-1)*this.radius,(Math.random()*2-1)*this.radius);u.length()>this.radius&&u.normalize().multiplyScalar(this.radius),t.push(u.x,u.y,u.z),i.push((Math.random()-.5)*.1,-Math.random()*.02,(Math.random()-.5)*.1),r.push(JC*(1+(Math.random()*2-1)*eR)),s.push(Math.random())}e.setAttribute("position",new jn(t,3)),e.setAttribute("velocity",new jn(i,3)),e.setAttribute("size",new jn(r,1)),e.setAttribute("seed",new jn(s,1));const a=new an({uniforms:{uScale:{value:400},uTime:{value:0},uSpin:{value:tR}},vertexShader:nR,fragmentShader:iR,transparent:!0,depthWrite:!1});this.particleSystem=new Ev(e,a),this.particleSystem.renderOrder=-1;const o=new Ye,l=performance.now();this.particleSystem.onBeforeRender=c=>{c.getDrawingBufferSize(o),a.uniforms.uScale.value=o.y*.5,a.uniforms.uTime.value=(performance.now()-l)/1e3},this.particles.add(this.particleSystem),this.stirUpParticles(.1)}onControlsChange(){const t=this.camera.position.clone().sub(this.previousCameraPosition).length()*.05;this.stirUpParticles(t),this.previousCameraPosition.copy(this.camera.position)}stirUpParticles(e){const t=this.particleSystem.geometry.attributes.position,i=this.particleSystem.geometry.attributes.velocity;for(let r=0;r<t.count;r++)i.setY(r,i.getY(r)+e*(Math.random()-.5)),i.setX(r,i.getX(r)+(Math.random()-.5)*.001),i.setZ(r,i.getZ(r)+(Math.random()-.5)*.001),i.getY(r)>.1&&i.setY(r,.1);i.needsUpdate=!0}update(){const e=this.particleSystem.geometry.attributes.position,t=this.particleSystem.geometry.attributes.velocity,i=e.array,r=t.array,s=this.radius,a=-s*.995;for(let o=0;o<this.particleCount;o++){const l=o*3;let c=i[l]+r[l],u=i[l+1]+r[l+1],h=i[l+2]+r[l+2];const f=Math.sqrt(c*c+u*u+h*h);if(f>s){const d=s/f;c*=d,u*=d,h*=d}i[l]=c,i[l+1]=u,i[l+2]=h,u<a?r[l+1]=0:r[l+1]-=5e-5}e.needsUpdate=!0}}const yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sR=new Rc(-1,1,1,-1,0,1),xf=new xi;xf.setAttribute("position",new jn([-1,3,0,-1,-1,0,3,-1,0],3));xf.setAttribute("uv",new jn([0,2,0,0,2,0],2));class Dc{constructor(e){this._mesh=new ei(xf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Dv extends Ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pr.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Dc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dg extends Ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class aR extends Ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ye);this._width=i.width,this._height=i.height,t=new Kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dv(yo),this.copyPass.material.blending=xn,this.clock=new Rv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dg!==void 0&&(a instanceof dg?i=!0:a instanceof aR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lR extends Ds{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new at}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const cR={shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Na extends Ds{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ye(e.x,e.y):new Ye(256,256),this.clearColor=new at(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kn(s,a,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Kn(s,a,{type:kn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Kn(s,a,{type:kn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=cR;this.highPassUniforms=pr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ye(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=yo;this.copyUniforms=pr.clone(u.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:yh,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new at,this.oldClearAlpha=1,this.basic=new dr,this.fsQuad=new Dc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ye(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Na.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Na.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ye(.5,.5)},direction:{value:new Ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Na.BlurDirectionX=new Ye(1,0);Na.BlurDirectionY=new Ye(0,1);class uR{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,i){return e[0]*t+e[1]*i}dot3(e,t,i,r){return e[0]*t+e[1]*i+e[2]*r}dot4(e,t,i,r,s){return e[0]*t+e[1]*i+e[2]*r+e[3]*s}noise(e,t){let i,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,_=e-f,v=t-d;let g,m;_>v?(g=1,m=0):(g=0,m=1);const P=_-g+u,M=v-m+u,A=_-1+2*u,C=v-1+2*u,x=l&255,E=c&255,N=this.perm[x+this.perm[E]]%12,b=this.perm[x+g+this.perm[E+m]]%12,L=this.perm[x+1+this.perm[E+1]]%12;let X=.5-_*_-v*v;X<0?i=0:(X*=X,i=X*X*this.dot(this.grad3[N],_,v));let $=.5-P*P-M*M;$<0?r=0:($*=$,r=$*$*this.dot(this.grad3[b],P,M));let re=.5-A*A-C*C;return re<0?s=0:(re*=re,s=re*re*this.dot(this.grad3[L],A,C)),70*(i+r+s)}noise3d(e,t,i){let r,s,a,o;const c=(e+t+i)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(i+c),d=1/6,_=(u+h+f)*d,v=u-_,g=h-_,m=f-_,P=e-v,M=t-g,A=i-m;let C,x,E,N,b,L;P>=M?M>=A?(C=1,x=0,E=0,N=1,b=1,L=0):P>=A?(C=1,x=0,E=0,N=1,b=0,L=1):(C=0,x=0,E=1,N=1,b=0,L=1):M<A?(C=0,x=0,E=1,N=0,b=1,L=1):P<A?(C=0,x=1,E=0,N=0,b=1,L=1):(C=0,x=1,E=0,N=1,b=1,L=0);const X=P-C+d,$=M-x+d,re=A-E+d,F=P-N+2*d,Y=M-b+2*d,te=A-L+2*d,J=P-1+3*d,me=M-1+3*d,ae=A-1+3*d,ge=u&255,q=h&255,se=f&255,Re=this.perm[ge+this.perm[q+this.perm[se]]]%12,Ie=this.perm[ge+C+this.perm[q+x+this.perm[se+E]]]%12,ze=this.perm[ge+N+this.perm[q+b+this.perm[se+L]]]%12,Qe=this.perm[ge+1+this.perm[q+1+this.perm[se+1]]]%12;let et=.6-P*P-M*M-A*A;et<0?r=0:(et*=et,r=et*et*this.dot3(this.grad3[Re],P,M,A));let je=.6-X*X-$*$-re*re;je<0?s=0:(je*=je,s=je*je*this.dot3(this.grad3[Ie],X,$,re));let ot=.6-F*F-Y*Y-te*te;ot<0?a=0:(ot*=ot,a=ot*ot*this.dot3(this.grad3[ze],F,Y,te));let Ct=.6-J*J-me*me-ae*ae;return Ct<0?o=0:(Ct*=Ct,o=Ct*Ct*this.dot3(this.grad3[Qe],J,me,ae)),32*(r+s+a+o)}noise4d(e,t,i,r){const s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,h,f,d,_;const v=(e+t+i+r)*l,g=Math.floor(e+v),m=Math.floor(t+v),P=Math.floor(i+v),M=Math.floor(r+v),A=(g+m+P+M)*c,C=g-A,x=m-A,E=P-A,N=M-A,b=e-C,L=t-x,X=i-E,$=r-N,re=b>L?32:0,F=b>X?16:0,Y=L>X?8:0,te=b>$?4:0,J=L>$?2:0,me=X>$?1:0,ae=re+F+Y+te+J+me,ge=a[ae][0]>=3?1:0,q=a[ae][1]>=3?1:0,se=a[ae][2]>=3?1:0,Re=a[ae][3]>=3?1:0,Ie=a[ae][0]>=2?1:0,ze=a[ae][1]>=2?1:0,Qe=a[ae][2]>=2?1:0,et=a[ae][3]>=2?1:0,je=a[ae][0]>=1?1:0,ot=a[ae][1]>=1?1:0,Ct=a[ae][2]>=1?1:0,dt=a[ae][3]>=1?1:0,w=b-ge+c,H=L-q+c,j=X-se+c,oe=$-Re+c,ne=b-Ie+2*c,de=L-ze+2*c,_e=X-Qe+2*c,fe=$-et+2*c,ve=b-je+3*c,ye=L-ot+3*c,ke=X-Ct+3*c,R=$-dt+3*c,T=b-1+4*c,W=L-1+4*c,le=X-1+4*c,ce=$-1+4*c,pe=g&255,Ne=m&255,Me=P&255,Pe=M&255,k=o[pe+o[Ne+o[Me+o[Pe]]]]%32,Ee=o[pe+ge+o[Ne+q+o[Me+se+o[Pe+Re]]]]%32,be=o[pe+Ie+o[Ne+ze+o[Me+Qe+o[Pe+et]]]]%32,$e=o[pe+je+o[Ne+ot+o[Me+Ct+o[Pe+dt]]]]%32,Ge=o[pe+1+o[Ne+1+o[Me+1+o[Pe+1]]]]%32;let Ze=.6-b*b-L*L-X*X-$*$;Ze<0?u=0:(Ze*=Ze,u=Ze*Ze*this.dot4(s[k],b,L,X,$));let We=.6-w*w-H*H-j*j-oe*oe;We<0?h=0:(We*=We,h=We*We*this.dot4(s[Ee],w,H,j,oe));let O=.6-ne*ne-de*de-_e*_e-fe*fe;O<0?f=0:(O*=O,f=O*O*this.dot4(s[be],ne,de,_e,fe));let Le=.6-ve*ve-ye*ye-ke*ke-R*R;Le<0?d=0:(Le*=Le,d=Le*Le*this.dot4(s[$e],ve,ye,ke,R));let Ce=.6-T*T-W*W-le*le-ce*ce;return Ce<0?_=0:(Ce*=Ce,_=Ce*Ce*this.dot4(s[Ge],T,W,le,ce)),27*(u+h+f+d+_)}}const Il={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Ye},cameraProjectionMatrix:{value:new vt},cameraInverseProjectionMatrix:{value:new vt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == 1.0 ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background
				
			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},Ul={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Nl={uniforms:{tDiffuse:{value:null},resolution:{value:new Ye}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class zr extends Ds{constructor(e,t,i,r,s=32){super(),this.width=i!==void 0?i:512,this.height=r!==void 0?r:512,this.clear=!0,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(s),this.generateRandomKernelRotations();const a=new bv;a.format=As,a.type=Xr,this.normalRenderTarget=new Kn(this.width,this.height,{minFilter:rn,magFilter:rn,type:kn,depthTexture:a}),this.ssaoRenderTarget=new Kn(this.width,this.height,{type:kn}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new an({defines:Object.assign({},Il.defines),uniforms:pr.clone(Il.uniforms),vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader,blending:xn}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new z2,this.normalMaterial.blending=xn,this.blurMaterial=new an({defines:Object.assign({},Nl.defines),uniforms:pr.clone(Nl.uniforms),vertexShader:Nl.vertexShader,fragmentShader:Nl.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new an({defines:Object.assign({},Ul.defines),uniforms:pr.clone(Ul.uniforms),vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader,blending:xn}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new an({uniforms:pr.clone(yo.uniforms),vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:tf,blendDst:Co,blendEquation:zi,blendSrcAlpha:B0,blendDstAlpha:Co,blendEquationAlpha:zi}),this.fsQuad=new Dc(null),this.originalClearColor=new at}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t,i){switch(e.capabilities.isWebGL2===!1&&(this.noiseTexture.format=Y0),this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case zr.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=xn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case zr.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=xn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case zr.OUTPUT.Depth:this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case zr.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=xn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case zr.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=xn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ef,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(e,t,i,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,i,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}generateSampleKernel(e){const t=this.kernel;for(let i=0;i<e;i++){const r=new z;r.x=Math.random()*2-1,r.y=Math.random()*2-1,r.z=Math.random(),r.normalize();let s=i/e;s=ln.lerp(.1,1,s*s),r.multiplyScalar(s),t.push(r)}}generateRandomKernelRotations(){const i=new uR,r=4*4,s=new Float32Array(r);for(let a=0;a<r;a++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;s[a]=i.noise3d(o,l,c)}this.noiseTexture=new ff(s,4,4,Z0,li),this.noiseTexture.wrapS=_r,this.noiseTexture.wrapT=_r,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){t.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){const r=t.get(i);i.visible=r}),t.clear()}}zr.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const Iv="lightingSettings_v1",bf=Object.freeze([{file:"venice_sunset_1k.hdr",label:"Venice sunset (original)"},{file:"christmas_photo_studio_01_2k.hdr",label:"Christmas photo studio 01"},{file:"christmas_photo_studio_05_2k.hdr",label:"Christmas photo studio 05"},{file:"christmas_is_here_2k.hdr",label:"Christmas is here"}]),hR=Object.freeze([{id:0,label:"None (original)"},{id:1,label:"Linear"},{id:2,label:"Reinhard"},{id:3,label:"Cineon"},{id:4,label:"ACES Filmic"},{id:5,label:"AgX (Blender 4 default)"}]),xs=Object.freeze({hdri:"christmas_is_here_2k.hdr",envIntensity:1.7,ambient:.85,toneMapping:5,exposure:1.55,baseSmoothness:.91,avatarsUnlit:!0,vignetteStrength:.25,vignetteSize:.55,vignetteSoftness:.45,vignetteColor:"#000000",snowLift:.29,snowThreshold:0,snowMaxSaturation:1,snowLiftMaterials:["ChimneyTop","Crate","Misc_Snow","Painted","PaintedSnow","PeachPink","Roof","Snow","SnowyAwning"],aoStrength:1,aoRadius:.4,aoMaxDistance:.4,aoSkipMaterials:["Standees"],sharpen:.35,msaa:0,gradeContrast:1.6,gradeSaturation:.99,gradeWarmth:.18,gradeBrightness:0,sunStrength:2.35,sunAzimuth:45,sunElevation:55,sunColor:"#fff2df",shadowSoftness:7.5,glassReflections:.5,glassRefraction:!1,glassThickness:0,glassIOR:1.34,bloomStrength:0,bloomRadius:.4,bloomThreshold:.9,dofAperture:.005,dofMaxBlur:.003,dofFocusOffset:1.15,celBands:0,inkStrength:0,inkThreshold:.15,animeToon:!1,animeShadowColor:"#b47e95",animeShadowStrength:.45,animeThreshold:.5,animeSoftness:.04,animeBrightness:1,animeRim:.35,animeRimWidth:.3,animeSpec:.25,animeSpecSize:.04,animeOcclusion:.3,animeOutline:1,animeOutlineDarken:.45});function fR(){const n={...xs};try{const e=JSON.parse(localStorage.getItem(Iv)||"{}");Object.keys(n).forEach(t=>{e[t]!==void 0&&typeof e[t]==typeof xs[t]&&Array.isArray(e[t])===Array.isArray(xs[t])&&(n[t]=e[t]),Array.isArray(n[t])&&(n[t]=[...n[t]])}),bf.find(t=>t.file===n.hdri)||(n.hdri=xs.hdri)}catch{}return n}const Ci=yr(fR());ci(Ci,n=>{try{localStorage.setItem(Iv,JSON.stringify(n))}catch{}},{deep:!0});function dR(){Object.entries(xs).forEach(([n,e])=>{Ci[n]=Array.isArray(e)?[...e]:e})}function pR(n){const e=JSON.parse(n);if(!e||typeof e!="object"||Array.isArray(e))throw new Error("expected a JSON object");let t=0;return Object.keys(xs).forEach(i=>{const r=e[i],s=xs[i];r===void 0||typeof r!=typeof s||Array.isArray(r)!==Array.isArray(s)||i==="hdri"&&!bf.find(a=>a.file===r)||(Ci[i]=Array.isArray(r)?r.filter(a=>typeof a=="string"):r,t++)}),t}function Uh(n){return(n||"").replace(/\.\d{3}$/,"")}const Uv=yr({names:[]}),mR=`
	varying vec2 vUv;
	void main() {
		vUv = uv;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
	}
`,gR=`
	uniform sampler2D map;
	uniform float useMap;
	uniform float alphaTest;
	uniform float white;
	varying vec2 vUv;
	void main() {
		if (useMap > 0.5 && texture2D(map, vUv).a < alphaTest) discard;
		gl_FragColor = vec4(vec3(white), 1.0);
	}
`;class vR extends zr{constructor(e,t,i,r){super(e,t,i,r,32),this.strength=1,this.radius=.15,this.maxDistanceUnits=.15,this.skipMaterials=new Set,this.maskRenderTarget=new Kn(i,r),this.maskMaterials=new WeakMap,this.blackMaskMaterial=new an({uniforms:{map:{value:null},useMap:{value:0},alphaTest:{value:0},white:{value:0}},vertexShader:mR,fragmentShader:gR,side:pi}),this.applyMaterial=new an({uniforms:{tDiffuse:{value:null},tMask:{value:null},useMask:{value:0},strength:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
				}
			`,fragmentShader:`
				uniform sampler2D tDiffuse;
				uniform sampler2D tMask;
				uniform float useMask;
				uniform float strength;
				varying vec2 vUv;
				void main() {
					float ao = texture2D(tDiffuse, vUv).r;
					if (useMask > 0.5)
						ao = mix(ao, 1.0, texture2D(tMask, vUv).r);
					gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);
				}
			`,transparent:!0,depthTest:!1,depthWrite:!1,blending:ef,blendSrc:tf,blendDst:Co,blendEquation:zi,blendSrcAlpha:Co,blendDstAlpha:O0,blendEquationAlpha:zi})}isSkipped(e){return/^avatar/i.test(e.name)||this.skipMaterials.has(Uh(e.name))}overrideVisibility(){super.overrideVisibility(),this.scene.traverse(e=>{if(!e.isMesh||!e.material)return;(Array.isArray(e.material)?e.material:[e.material]).some(i=>i.transparent||i.transmission>0||this.isSkipped(i))&&(e.visible=!1)})}getMaskMaterial(e){let t=this.maskMaterials.get(e);return t||(t=this.blackMaskMaterial.clone(),t.uniforms.white.value=1,t.uniforms.map.value=e.map||null,t.uniforms.useMap.value=e.map&&e.alphaTest>0?1:0,t.uniforms.alphaTest.value=e.alphaTest||0,this.maskMaterials.set(e,t)),t}renderMask(e){const t=[];let i=!1;if(this.scene.traverse(r=>{if(r.isPoints||r.isLine||r.isSprite){t.push([r,r.material,r.visible]),r.visible=!1;return}if(!r.isMesh||!r.material)return;const s=Array.isArray(r.material)?r.material:[r.material];if(t.push([r,r.material,r.visible]),s.some(o=>o.transparent||o.transmission>0)){r.visible=!1;return}const a=s.find(o=>this.isSkipped(o));a&&(i=!0),r.material=a?this.getMaskMaterial(a):this.blackMaskMaterial}),i){const r=this.scene.background;this.scene.background=null;const s=e.getClearColor(new at),a=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.maskRenderTarget),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.camera),e.setClearColor(s,a),e.autoClear=o,this.scene.background=r}return t.forEach(([r,s,a])=>{r.material=s,r.visible=a}),i}setSize(e,t){var i;super.setSize(e,t),(i=this.maskRenderTarget)==null||i.setSize(e,t)}render(e,t,i){const r=this.camera,s=this.ssaoMaterial.uniforms;s.cameraNear.value=r.near,s.cameraFar.value=r.far,s.cameraProjectionMatrix.value.copy(r.projectionMatrix),s.cameraInverseProjectionMatrix.value.copy(r.projectionMatrixInverse),this.kernelRadius=this.radius,this.minDistance=1e-5/(r.far-r.near)*100,this.maxDistance=this.maxDistanceUnits/(r.far-r.near),this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),s.kernelRadius.value=this.kernelRadius,s.minDistance.value=this.minDistance,s.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget);const a=this.renderToScreen?null:t;this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=xn,this.renderPass(e,this.copyMaterial,a),this.applyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.applyMaterial.uniforms.strength.value=this.strength,this.applyMaterial.uniforms.useMask.value=this.renderMask(e)?1:0,this.applyMaterial.uniforms.tMask.value=this.maskRenderTarget.texture,this.renderPass(e,this.applyMaterial,a)}}const _R={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class yR extends Ds{constructor(e,t,i){super(),this.scene=e,this.camera=t;const r=i.focus!==void 0?i.focus:1,s=i.aspect!==void 0?i.aspect:t.aspect,a=i.aperture!==void 0?i.aperture:.025,o=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new Kn(1,1,{minFilter:rn,magFilter:rn,type:kn}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new xv,this.materialDepth.depthPacking=iv,this.materialDepth.blending=xn;const l=_R,c=pr.clone(l.uniforms);c.tDepth.value=this.renderTargetDepth.texture,c.focus.value=r,c.aspect.value=s,c.aperture.value=a,c.maxblur.value=o,c.nearClip.value=t.near,c.farClip.value=t.far,this.materialBokeh=new an({defines:Object.assign({},l.defines),uniforms:c,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.uniforms=c,this.fsQuad=new Dc(this.materialBokeh),this._oldClearColor=new at}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const r=e.getClearAlpha(),s=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(r),e.autoClear=s}setSize(e,t){this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}class xR extends yR{constructor(e,t){super(e,t,{focus:5,aperture:.02,maxblur:.01}),this.materialBokeh.fragmentShader=this.materialBokeh.fragmentShader.replace("gl_FragColor.a = 1.0;",""),this.materialBokeh.needsUpdate=!0,this.focusPoint=new z,this.focusOffset=0,this._tmp=new z}render(e,t,i){const r=this.camera;this.uniforms.aspect.value=r.aspect,this.uniforms.focus.value=Math.max(.01,r.position.distanceTo(this.focusPoint)-this.focusOffset);const s=[];this.scene.traverse(l=>{if(!l.visible)return;const c=l.material?Array.isArray(l.material)?l.material:[l.material]:[];(l.isPoints||l.isLine||l.isSprite||l.isMesh&&c.some(u=>u.transparent||u.transmission>0))&&(l.visible=!1,s.push(l))}),this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,r),this.scene.overrideMaterial=null,s.forEach(l=>l.visible=!0),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=r.near,this.uniforms.farClip.value=r.far,e.setRenderTarget(this.renderToScreen?null:t),e.setClearColor(0,0),e.clear(),this.fsQuad.render(e),e.setClearColor(this._oldClearColor),e.setClearAlpha(a),e.autoClear=o}}const Mf=.35,bR={uniforms:{tDiffuse:{value:null},texel:{value:new Ye(1/1024,1/1024)},amount:{value:Mf},uToneMapping:{value:0},uExposure:{value:1},uGrade:{value:0},uContrast:{value:1},uSaturation:{value:1},uWarmth:{value:0},uBrightness:{value:0},tBloom:{value:null},uBloom:{value:0},uInk:{value:0},uInkThreshold:{value:.15}},vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
		}
	`,fragmentShader:`
		uniform sampler2D tDiffuse;
		uniform vec2 texel;
		uniform float amount;
		uniform int uToneMapping;
		uniform float uExposure;
		uniform float uGrade;
		uniform float uContrast;
		uniform float uSaturation;
		uniform float uWarmth;
		uniform float uBrightness;
		uniform sampler2D tBloom;
		uniform float uBloom;
		uniform float uInk;
		uniform float uInkThreshold;
		varying vec2 vUv;

		vec3 sg_RRTAndODTFit(vec3 v) {
			vec3 a = v * (v + 0.0245786) - 0.000090537;
			vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
			return a / b;
		}

		// AgX (three.js r160's port of Blender's AgX)
		vec3 sg_agxContrast(vec3 x) {
			vec3 x2 = x * x;
			vec3 x4 = x2 * x2;
			return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
		}
		vec3 sg_agx(vec3 color) {
			const mat3 toRec2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
			const mat3 fromRec2020 = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
			const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
			const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
			const float minEv = -12.47393;
			const float maxEv = 4.026069;
			color = inset * (toRec2020 * color);
			color = max(color, 1e-10);
			color = clamp((log2(color) - minEv) / (maxEv - minEv), 0.0, 1.0);
			color = sg_agxContrast(color);
			color = outset * color;
			color = pow(max(vec3(0.0), color), vec3(2.2));
			return clamp(fromRec2020 * color, 0.0, 1.0);
		}

		vec3 sg_toneMap(vec3 c) {
			if (uToneMapping == 1) return uExposure * c;
			if (uToneMapping == 2) { c *= uExposure; return c / (vec3(1.0) + c); }
			if (uToneMapping == 3) {
				c *= uExposure;
				c = max(vec3(0.0), c - 0.004);
				return pow((c * (6.2 * c + 0.5)) / (c * (6.2 * c + 1.7) + 0.06), vec3(2.2));
			}
			if (uToneMapping == 4) {
				const mat3 inMat = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
				const mat3 outMat = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
				c *= uExposure / 0.6;
				c = outMat * sg_RRTAndODTFit(inMat * c);
			}
			if (uToneMapping == 5) return sg_agx(c * uExposure);
			return c;
		}

		vec3 sg_srgb(vec3 c) {
			return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
		}

		// premultiplied linear -> tone mapped, graded, STRAIGHT (not premultiplied) sRGB + alpha
		vec4 toSRGB(vec4 p) {
			if (p.a <= 0.0001) return vec4(0.0);
			vec3 c = clamp(sg_toneMap(p.rgb / p.a), 0.0, 1.0);
			c = sg_srgb(c);
			if (uGrade > 0.5) {
				c = (c - 0.5) * uContrast + 0.5 + uBrightness;
				float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
				c = mix(vec3(l), c, uSaturation);
				c *= vec3(1.0 + uWarmth * 0.12, 1.0 + uWarmth * 0.02, 1.0 - uWarmth * 0.12);
				c = clamp(c, 0.0, 1.0);
			}
			return vec4(c, p.a);
		}

		void main() {
			vec4 c = toSRGB(texture2D(tDiffuse, vUv));
			vec4 n = toSRGB(texture2D(tDiffuse, vUv + vec2(0.0, texel.y)));
			vec4 s = toSRGB(texture2D(tDiffuse, vUv - vec2(0.0, texel.y)));
			vec4 e = toSRGB(texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)));
			vec4 w = toSRGB(texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)));

			// empty / see-through neighbours count as the centre's colour, so silhouettes don't get a halo
			vec3 nn = mix(c.rgb, n.rgb, n.a);
			vec3 ss = mix(c.rgb, s.rgb, s.a);
			vec3 ee = mix(c.rgb, e.rgb, e.a);
			vec3 ww = mix(c.rgb, w.rgb, w.a);

			vec3 rgb = clamp(c.rgb * (1.0 + 4.0 * amount) - (nn + ss + ee + ww) * amount, 0.0, 1.0);
			float alpha = c.a;

			// cel shading ink: darken where colour (or coverage) changes sharply
			if (uInk > 0.0) {
				const vec3 L = vec3(0.2126, 0.7152, 0.0722);
				float gx = dot(e.rgb * e.a - w.rgb * w.a, L) + (e.a - w.a);
				float gy = dot(n.rgb * n.a - s.rgb * s.a, L) + (n.a - s.a);
				float edge = smoothstep(uInkThreshold, uInkThreshold * 2.0, length(vec2(gx, gy)));
				rgb *= 1.0 - edge * uInk;
				alpha = max(alpha, edge * uInk * max(max(n.a, s.a), max(e.a, w.a)));
			}

			vec3 outRgb = rgb * alpha;

			// bloom: added on top as light (premultiplied, so it also glows over the CSS background)
			if (uBloom > 0.5) {
				vec3 glow = texture2D(tBloom, vUv).rgb * uExposure;
				outRgb += sg_srgb(clamp(vec3(1.0) - exp(-glow), 0.0, 1.0));
			}

			gl_FragColor = vec4(outRgb, alpha);
		}
	`};class MR{constructor(e,t,i,r=Mf){this.renderer=e,this.composer=new oR(e);const s=i||new cn;this.renderPass=new lR(t,s),this.composer.addPass(this.renderPass);const a=e.getDrawingBufferSize(new Ye);this.aoPass=new vR(t,s,a.x,a.y),this.aoPass.enabled=!1,this.composer.addPass(this.aoPass),this.dofPass=new xR(t,s),this.dofPass.enabled=!1,this.composer.addPass(this.dofPass),this.bloomPass=new Na(new Ye(a.x,a.y),.5,.4,.9),this.bloomPass.blendMaterial.colorWrite=!1,this.bloomPass.blendMaterial.depthWrite=!1,this.bloomPass.enabled=!1,this.composer.addPass(this.bloomPass),this.finalPass=new Dv(bR),this.finalPass.uniforms.amount.value=r,this.finalPass.uniforms.tBloom.value=this.bloomPass.renderTargetsHorizontal[0].texture,this.finalPass.material.toneMapped=!1,this.composer.addPass(this.finalPass),this.sharpenPass=this.finalPass,this.msaa=0,this.updateTexel()}set amount(e){this.finalPass.uniforms.amount.value=e}get amount(){return this.finalPass.uniforms.amount.value}setMSAA(e){e=e|0,e!==this.msaa&&(this.msaa=e,[this.composer.renderTarget1,this.composer.renderTarget2].forEach(t=>{t.samples=e,t.dispose()}))}setAO(e,t,i){this.aoPass.enabled=e>0,this.aoPass.strength=e,this.aoPass.radius=t,this.aoPass.maxDistanceUnits=i}setDOF(e,t,i,r){this.dofPass.enabled=e>0,this.dofPass.uniforms.aperture.value=e,this.dofPass.uniforms.maxblur.value=t,i&&this.dofPass.focusPoint.copy(i),this.dofPass.focusOffset=r}setBloom(e,t,i){this.bloomPass.enabled=e>0,this.bloomPass.strength=e,this.bloomPass.radius=t,this.bloomPass.threshold=i,this.finalPass.uniforms.uBloom.value=e>0?1:0}setGrade(e,t,i,r){const s=this.finalPass.uniforms;s.uContrast.value=e,s.uSaturation.value=t,s.uWarmth.value=i,s.uBrightness.value=r,s.uGrade.value=e!==1||t!==1||i!==0||r!==0?1:0}setInk(e,t){this.finalPass.uniforms.uInk.value=e,this.finalPass.uniforms.uInkThreshold.value=t}setToneMapping(e,t){this.finalPass.uniforms.uToneMapping.value=e,this.finalPass.uniforms.uExposure.value=t}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),this.finalPass.uniforms.tBloom.value=this.bloomPass.renderTargetsHorizontal[0].texture,this.updateTexel()}updateTexel(){const e=this.renderer.getDrawingBufferSize(new Ye);this.finalPass.uniforms.texel.value.set(1/e.x,1/e.y)}render(e,t){this.renderPass.scene=e,this.renderPass.camera=t,this.aoPass.scene=e,this.aoPass.camera=t,this.dofPass.scene=e,this.dofPass.camera=t,this.composer.render()}}const ha=[1,.85,.7,.6,.5],SR=48,pg=55,TR=1e3,ER=2,nh=8e3,wR=12e4,AR=1.15,CR=1e3,Gr=yr({enabled:new URLSearchParams(window.location.search).has("autores"),scale:1,gaveUp:!1});class RR{constructor(){this.step=0,this.raiseAfter=nh,this.restart()}restart(){this.fullFps=null,this.justRaised=!1,Gr.gaveUp=!1,this.clearMeasurements()}clearMeasurements(){this.lastTime=null,this.frames=[],this.elapsed=0,this.slowWindows=0,this.fastMs=0}update(e){if(Gr.gaveUp)return null;const t=this.lastTime===null?null:e-this.lastTime;if(this.lastTime=e,t===null)return null;if(t>CR)return this.clearMeasurements(),null;if(this.frames.push(t),this.elapsed+=t,this.elapsed<TR)return null;this.frames.sort((s,a)=>s-a);const i=1e3/this.frames[this.frames.length>>1],r=this.elapsed;return this.frames=[],this.elapsed=0,i<SR?(this.fastMs=0,this.slowWindows++,this.slowWindows>=ER?this.lower(i):null):(this.slowWindows=0,this.fastMs=i>=pg?this.fastMs+r:0,this.fastMs>=this.raiseAfter&&this.step>0?(this.justRaised=!0,this.setStep(this.step-1)):(this.justRaised&&this.fastMs>=nh/2&&(this.justRaised=!1,this.raiseAfter=nh),null))}lower(e){if(this.step===0&&(this.fullFps=e),this.step===ha.length-1)return this.fullFps===null||e>=this.fullFps*AR?null:(Gr.gaveUp=!0,this.setStep(0));if(this.justRaised)return this.justRaised=!1,this.raiseAfter=Math.min(this.raiseAfter*2,wR),this.setStep(this.step+1);const t=ha[this.step]*Math.sqrt(e/pg);let i=this.step+1;for(;i<ha.length-1&&ha[i]>t;)i++;return this.setStep(i)}setStep(e){return this.step=e,this.clearMeasurements(),Gr.scale=ha[e],ha[e]}}const Nv="normalMapSettings_v1";function mg(n,e=1){return{strength:n,repeatX:e,repeatY:e,offsetX:0,offsetY:0,rotation:0}}const fc=Object.freeze({glass:Object.freeze(mg(.15,2.2)),base:Object.freeze(mg(4))});function PR(){const n={glass:{...fc.glass},base:{...fc.base}};try{const e=JSON.parse(localStorage.getItem(Nv)||"{}");["glass","base"].forEach(t=>{Object.keys(n[t]).forEach(i=>{var r;typeof((r=e==null?void 0:e[t])==null?void 0:r[i])=="number"&&(n[t][i]=e[t][i])})})}catch{}return n}const Oa=yr(PR());ci(Oa,n=>{try{localStorage.setItem(Nv,JSON.stringify(n))}catch{}},{deep:!0});function LR(){Object.assign(Oa.glass,fc.glass),Object.assign(Oa.base,fc.base)}const da={uCelBands:{value:0},uSnowLift:{value:0},uSnowThreshold:{value:.45},uSnowMaxSat:{value:.25},uAnime:{value:0},uAnimeLightDir:{value:new z(.5,.8,.5).normalize()},uAnimeShadowColor:{value:new at(11828885)},uAnimeShadowStrength:{value:.45},uAnimeThreshold:{value:.5},uAnimeSoftness:{value:.04},uAnimeBrightness:{value:1},uAnimeRim:{value:.35},uAnimeRimWidth:{value:.3},uAnimeSpec:{value:.25},uAnimeSpecSize:{value:.04},uAnimeOcclusion:{value:.3}};function DR(n){n.userData.snowLiftPatched=!0,n.userData.snowLiftOn={value:0},n.onBeforeCompile=e=>{Object.assign(e.uniforms,da,{uSnowOn:n.userData.snowLiftOn}),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
				uniform float uSnowLift;
				uniform float uSnowThreshold;
				uniform float uSnowMaxSat;
				uniform float uSnowOn;
				uniform float uCelBands;
				uniform float uAnime;
				uniform vec3 uAnimeLightDir;
				uniform vec3 uAnimeShadowColor;
				uniform float uAnimeShadowStrength;
				uniform float uAnimeThreshold;
				uniform float uAnimeSoftness;
				uniform float uAnimeBrightness;
				uniform float uAnimeRim;
				uniform float uAnimeRimWidth;
				uniform float uAnimeSpec;
				uniform float uAnimeSpecSize;
				uniform float uAnimeOcclusion;`).replace("#include <opaque_fragment>",`
				if (uCelBands > 0.5) {
					// cel shading: how lit this pixel is relative to its own colour, snapped into bands
					float celBase = max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.02);
					float celLit = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) / celBase;
					float celBand = max(floor(celLit * uCelBands + 0.5), 1.0) / uCelBands;
					outgoingLight = diffuseColor.rgb * celBand;
				}
				if (uAnime > 0.5) {
					// anime toon: flat albedo, one hard light/shadow step (shadows tinted, not just darker),
					// a rim light on the edges facing away from the camera, and a small sharp highlight
					vec3 anN = normalize(normal);
					vec3 anV = normalize(vViewPosition);
					vec3 anL = normalize((viewMatrix * vec4(uAnimeLightDir, 0.0)).xyz);
					float anHalfLambert = dot(anN, anL) * 0.5 + 0.5;
					float anLit = smoothstep(uAnimeThreshold - uAnimeSoftness, uAnimeThreshold + uAnimeSoftness, anHalfLambert);
					// keep the scene's own darkness (inside the base's hole, under things, sun shadows):
					// where the normal lighting was dim, force the shadow side; where it was ~black, stay dark
					float anOrig = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)) / max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.02);
					float anDeep = 1.0;
					if (uAnimeOcclusion > 0.0) {
						anLit *= smoothstep(uAnimeOcclusion * 0.6, uAnimeOcclusion, anOrig);
						anDeep = smoothstep(0.0, uAnimeOcclusion * 0.5, anOrig);
					}
					vec3 anShade = mix(vec3(1.0), uAnimeShadowColor, uAnimeShadowStrength);
					vec3 anCol = diffuseColor.rgb * mix(anShade, vec3(1.0), anLit) * uAnimeBrightness;
					float anRim = smoothstep(1.0 - uAnimeRimWidth, 1.0 - uAnimeRimWidth + 0.08, 1.0 - max(dot(anN, anV), 0.0));
					anCol += diffuseColor.rgb * anRim * uAnimeRim * (0.35 + 0.65 * anLit);
					float anNH = max(dot(anN, normalize(anL + anV)), 0.0);
					anCol += vec3(step(1.0 - uAnimeSpecSize, anNH)) * uAnimeSpec * anLit;
					outgoingLight = anCol * anDeep + totalEmissiveRadiance;
				}
				#include <opaque_fragment>`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
				if (uSnowLift > 0.0 && uSnowOn > 0.5) {
					float slMax = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
					float slMin = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
					float slSat = slMax > 0.0 ? (slMax - slMin) / slMax : 0.0;
					float slLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
					float slMask = smoothstep(uSnowThreshold, 1.0, slLum) * (1.0 - smoothstep(uSnowMaxSat * 0.5, uSnowMaxSat, slSat));
					totalEmissiveRadiance += diffuseColor.rgb * slMask * uSnowLift;
				}`)},n.customProgramCacheKey=()=>"snowLift",n.needsUpdate=!0}class IR{constructor(){this.isReady=!1,this.readyListeners=[],this.sceneObjectsByID=new Map,this.sceneObjectsByClass=new Map,this.cameraToUse=null,this.initBaseScene(),ci(Oa,()=>this.applyNormalMapSettings(),{deep:!0}),ci(()=>Ci.hdri,async e=>{this.reflectionMap&&(await this.loadReflectionMap(e),this.applyLightingSettings())}),ci(Ci,()=>this.applyLightingSettings(),{deep:!0})}async initBaseScene(){this.scene=new Im,this.renderer=new Ch({alpha:!0}),this.fullPixelRatio=Math.min(window.devicePixelRatio||1,2),this.renderer.setPixelRatio(this.fullPixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.renderer.shadowMap.autoUpdate=!1,this.renderer.domElement.addEventListener("webglcontextrestored",()=>this.updateShadows());const e=parseFloat(new URLSearchParams(window.location.search).get("sharpen"));this.sharpenOverride=isNaN(e)?null:e,this.sharpen=new MR(this.renderer,this.scene,null,this.sharpenOverride??Ci.sharpen??Mf),this.autoResolution=Gr.enabled?new RR:null,this.camera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3);const t=.75;this.camera.position.z=10*t,this.camera.position.y=7*t,this.cameraToUse=this.camera,this.pullCamera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3),this.pullCamera.position.z=10,this.pullCamera.position.y=7,this.capsuleCamera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3),this.capsuleCamera.position.z=5,this.capsuleCamera.position.y=0,this.controls=new fg(this.camera,this.renderer.domElement),this.controls.target.set(0,0,0),this.controls.update(),await this.loadReflectionMap(Ci.hdri),this.setUpLights(),this.applyLightingSettings(),this.animate()}async loadLevel(e){var i;this.isReady=!1,this.gltfScene&&this.scene.remove(this.gltfScene.scene),this.particleSystem&&(this.scene.remove(this.particleSystem),this.particleSystem=null),this.sceneObjectsByID.clear(),this.sceneObjectsByClass.clear();const t=new rg;this.gltfScene=await new Promise((r,s)=>{t.load(`assets/models/${e}`,r,void 0,s)}),this.scene.add(this.gltfScene.scene),this.parseSceneObjects(),this.applyMaterialTweaks(),this.buildParticleSystem(),(i=this.autoResolution)==null||i.restart(),this.setSceneReady()}async buildThreeScene(){this.scene=new Im,this.renderer=new Ch({alpha:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,0),this.camera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3);const e=.75;this.camera.position.z=10*e,this.camera.position.y=7*e,this.cameraToUse=this.camera,this.pullCamera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3),this.pullCamera.position.z=10,this.pullCamera.position.y=7,this.capsuleCamera=new cn(75,window.innerWidth/window.innerHeight,.1,1e3),this.capsuleCamera.position.z=5,this.capsuleCamera.position.y=0,this.controls=new fg(this.camera,this.renderer.domElement),this.controls.target.set(0,0,0),this.controls.update(),await this.loadReflectionMap(),await this.loadSceneAssets(),this.parseSceneObjects(),this.applyMaterialTweaks(),this.setUpLights(),this.buildParticleSystem(),this.setSceneReady()}async loadReflectionMap(e="venice_sunset_1k.hdr"){const t=new ZC,i=this.reflectionMap,r=await new Promise((s,a)=>{t.load(`assets/hdr/${e}`,s,void 0,a)});r.mapping=sc,this.reflectionMap=r,this.scene.environment=this.reflectionMap,i&&i!==r&&(this.scene.traverse(s=>{(s.material?Array.isArray(s.material)?s.material:[s.material]:[]).forEach(o=>{o.envMap===i&&(o.envMap=r,o.needsUpdate=!0)})}),i.dispose())}async loadSceneAssets(){const e=new rg;this.gltfScene=await new Promise((t,i)=>{e.load("assets/models/snow_globe_scene.glb",t,void 0,i)}),this.scene.add(this.gltfScene.scene)}buildParticleSystem(){const e=this.$("#GlobeGlass"),t=new z;e.getWorldPosition(t);const r=new yi().setFromObject(e).getSize(new z).length()/3.5,s=parseInt(new URLSearchParams(window.location.search).get("snow"))||12e3;this.particleSystem=new rR(s,r,this.camera,this.controls),this.scene.add(this.particleSystem),this.particleSystem.position.copy(t)}parseSceneObjects(){const e=t=>{t.children.forEach(i=>{(i.userData.name?i.userData.name:i.name).split(" ").forEach(a=>{if(a.startsWith("#")){const o=a.substring(1);this.sceneObjectsByID.set(o,i)}else if(a.startsWith(".")){const o=a.substring(1).replace(/\.\d{3}$/,"");this.sceneObjectsByClass.has(o)||this.sceneObjectsByClass.set(o,[]),this.sceneObjectsByClass.get(o).push(i)}}),e(i)})};e(this.gltfScene.scene)}applyMaterialTweaks(){var a;const e=this.$("#GlobeBase").children[0].material;e.envMap=this.reflectionMap,e.envMapIntensity=1,e.roughness=.2,e.needsUpdate=!0;const t=this.$("#GlobeBase").children[1].material;t.envMap=null,t.roughness=10,t.envMapIntensity=0,(a=t.color)==null||a.setRGB(0,0,0),t.metalness=0;const i=this.$("#GlobeGlass").material;i.envMap=this.reflectionMap,i.envMapIntensity=20;const r=.05;i.color.r=r,i.color.g=r,i.color.b=r,i.roughness=0,i.needsUpdate=!0;const s=this.$("#WindShield");if(s){const o=s.material;o.roughness=0,o.envMapIntensity=1,o.opacity=.5}this.applyStandeeTweaks(),this.applyNormalMapSettings(),this.gltfScene.scene.traverse(o=>{const l=o.isMesh&&o.material;l&&l.name==="Windows"&&!l.map&&l.metalness===1&&(l.color.setRGB(0,0,0),l.metalness=0,l.roughness=1,l.needsUpdate=!0)}),this.applyLightingSettings(),this.render()}applyStandeeTweaks(){this.gltfScene.scene.traverse(e=>{if(!e.isMesh||!e.material||e.material.name!=="Standees")return;const t=e.material;t.transparent=!1,t.alphaTest=.5,t.depthWrite=!0,t.depthTest=!0,t.side=pi,t.metalness=0,t.roughness=1,t.needsUpdate=!0})}applyLightingSettings(){var o,l,c;const e=Ci,t=[Gi,H0,V0,G0,W0];this.renderer.toneMapping=t[e.toneMapping]??Gi,this.renderer.toneMappingExposure=e.exposure,this.sharpen&&(this.sharpen.setToneMapping(e.toneMapping,e.exposure),this.sharpen.setAO(e.aoStrength,e.aoRadius,e.aoMaxDistance),this.sharpen.aoPass.skipMaterials=new Set(e.aoSkipMaterials),this.sharpen.amount=this.sharpenOverride??e.sharpen,this.sharpen.setMSAA(e.msaa),this.sharpen.setGrade(e.gradeContrast,e.gradeSaturation,e.gradeWarmth,e.gradeBrightness),this.sharpen.setBloom(e.bloomStrength,e.bloomRadius,e.bloomThreshold),this.sharpen.setInk(e.inkStrength,e.inkThreshold),this.sharpen.setDOF(e.dofAperture,e.dofMaxBlur,this.globeCenter,e.dofFocusOffset)),da.uCelBands.value=e.celBands;const i=da;i.uAnime.value=e.animeToon?1:0;{const u=ln.degToRad(e.sunAzimuth),h=ln.degToRad(e.sunElevation);i.uAnimeLightDir.value.set(Math.cos(h)*Math.sin(u),Math.sin(h),Math.cos(h)*Math.cos(u))}if(i.uAnimeShadowColor.value.set(e.animeShadowColor),i.uAnimeShadowStrength.value=e.animeShadowStrength,i.uAnimeThreshold.value=e.animeThreshold,i.uAnimeSoftness.value=e.animeSoftness,i.uAnimeBrightness.value=e.animeBrightness,i.uAnimeRim.value=e.animeRim,i.uAnimeRimWidth.value=e.animeRimWidth,i.uAnimeSpec.value=e.animeSpec,i.uAnimeSpecSize.value=e.animeSpecSize,i.uAnimeOcclusion.value=e.animeOcclusion,da.uSnowLift.value=e.snowLift,da.uSnowThreshold.value=e.snowThreshold,da.uSnowMaxSat.value=e.snowMaxSaturation,this.ambientLight&&(this.ambientLight.intensity=e.ambient),!this.gltfScene)return;this.applySunAndGlass(e),this.applyAnimeOutlines(e);const r=(c=(l=(o=this.$("#GlobeBase"))==null?void 0:o.children)==null?void 0:l[0])==null?void 0:c.material;r&&(r.roughness=1-e.baseSmoothness);const s=new Set(e.snowLiftMaterials),a=new Set;this.gltfScene.scene.traverse(u=>{if(!u.isMesh||!u.material||u.userData.isOutline)return;const h=u.userData.litMaterial||u.material;h.isMeshStandardMaterial&&!h.transparent&&!(h.transmission>0)&&(h.userData.snowLiftPatched||DR(h),h.userData.snowLiftOn.value=s.has(Uh(h.name))?1:0,/^avatar/i.test(h.name)||a.add(Uh(h.name))),h.userData.baseEnvIntensity===void 0&&(h.userData.baseEnvIntensity=h.envMapIntensity??1),h.userData.skipEnvKnob||(h.envMapIntensity=h.userData.baseEnvIntensity*e.envIntensity),/^avatar/i.test(h.name)&&(e.avatarsUnlit&&!u.userData.litMaterial?(u.userData.litMaterial=u.material,u.material=new dr({map:h.map,side:h.side,name:h.name})):!e.avatarsUnlit&&u.userData.litMaterial&&(u.material.dispose(),u.material=u.userData.litMaterial,delete u.userData.litMaterial))}),Uv.names=[...a].sort((u,h)=>u.localeCompare(h))}applyAnimeOutlines(e){var i;const t=e.animeToon&&e.animeOutline>0;if(this.animeOutlineUniforms||(this.animeOutlineUniforms={uWidth:{value:1},uDarken:{value:.45}}),this.animeOutlineUniforms.uWidth.value=e.animeOutline,this.animeOutlineUniforms.uDarken.value=e.animeOutlineDarken,t&&this._outlinesFor!==this.gltfScene){this._outlinesFor=this.gltfScene;const r=new Map,s=[],a=new Set;(i=this.$("#Capsule"))==null||i.traverse(o=>a.add(o)),this.gltfScene.scene.traverse(o=>{var c,u;if(a.has(o)||!o.isMesh||!o.material||o.userData.isOutline||Array.isArray(o.material))return;const l=o.userData.litMaterial||o.material;l.transparent||l.alphaTest>0||/^avatar/i.test(l.name)||l.name==="Glass"||(u=(c=o.geometry)==null?void 0:c.attributes)!=null&&u.normal&&s.push(o)}),s.forEach(o=>{const l=o.userData.litMaterial||o.material;let c=r.get(l);c||(c=new an({uniforms:{...this.animeOutlineUniforms,map:{value:l.map||null},useMap:{value:l.map?1:0},color:{value:(l.color||new at(1,1,1)).clone()}},vertexShader:`
							uniform float uWidth;
							varying vec2 vUv;
							void main() {
								vUv = uv;
								vec4 mv = modelViewMatrix * vec4(position, 1.0);
								vec3 n = normalize(normalMatrix * normal);
								// roughly constant thickness on screen
								mv.xyz += n * uWidth * 0.0018 * max(-mv.z, 0.1);
								gl_Position = projectionMatrix * mv;
							}
						`,fragmentShader:`
							uniform sampler2D map;
							uniform float useMap;
							uniform vec3 color;
							uniform float uDarken;
							varying vec2 vUv;
							void main() {
								vec3 c = color;
								if (useMap > 0.5) c *= texture2D(map, vUv).rgb;
								gl_FragColor = vec4(c * uDarken, 1.0);
							}
						`,side:qn}),r.set(l,c));const u=new ei(o.geometry,c);u.userData.isOutline=!0,u.userData.forScene=this.gltfScene,u.castShadow=!1,u.receiveShadow=!1,u.raycast=()=>{},o.add(u),(this.animeOutlines=this.animeOutlines||[]).push(u)})}this.animeOutlines=(this.animeOutlines||[]).filter(r=>{const s=r.parent&&r.userData.forScene===this.gltfScene;return s?r.visible=t:r.removeFromParent(),s})}applySunAndGlass(e){const t=this.$("#GlobeGlass");if(t&&this._globeFor!==this.gltfScene){this._globeFor=this.gltfScene;const l=new yi().setFromObject(t);this.globeCenter=l.getCenter(new z),this.globeRadius=l.getSize(new z).length()/2,this.sharpen&&this.sharpen.dofPass.focusPoint.copy(this.globeCenter),this.gltfScene.scene.traverse(c=>{var f;if(!c.isMesh||!c.material)return;const h=(Array.isArray(c.material)?c.material:[c.material]).some(d=>d.transparent)||c===t||((f=c.userData)==null?void 0:f.name)==="#Capsule";c.castShadow=!h,c.receiveShadow=!h})}const i=this.globeCenter||new z,r=this.globeRadius||1.5,s=e.sunStrength>0;if(s&&!this.sunLight&&(this.sunLight=new Cv(16777215,0),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.01,this.scene.add(this.sunLight,this.sunLight.target)),this.sunLight){this.sunLight.visible=s,this.sunLight.intensity=e.sunStrength,this.sunLight.color.set(e.sunColor);const l=ln.degToRad(e.sunAzimuth),c=ln.degToRad(e.sunElevation),u=r*3;this.sunLight.position.set(i.x+Math.cos(c)*Math.sin(l)*u,i.y+Math.sin(c)*u,i.z+Math.cos(c)*Math.cos(l)*u),this.sunLight.target.position.copy(i);const h=this.sunLight.shadow.camera;h.left=h.bottom=-r,h.right=h.top=r,h.near=.1,h.far=u+r*2,h.updateProjectionMatrix(),this.sunLight.shadow.radius=e.shadowSoftness}if(this.renderer.shadowMap.enabled!==s&&(this.renderer.shadowMap.enabled=s,this.renderer.shadowMap.type=Jh,this.scene.traverse(l=>{(l.material?Array.isArray(l.material)?l.material:[l.material]:[]).forEach(u=>u.needsUpdate=!0)})),this.updateShadows(),!t)return;t.userData.standardGlass||(t.userData.standardGlass=t.material);const a=t.userData.standardGlass;if(e.glassRefraction){if(!t.userData.physicalGlass){const c=new Mr({name:a.name,color:16777215,metalness:0,roughness:0,transmission:1,envMap:a.envMap,normalMap:a.normalMap,normalScale:a.normalScale.clone()});c.userData.normalMapOriginalScale=a.userData.normalMapOriginalScale,c.userData.baseEnvIntensity=1,t.userData.physicalGlass=c}const l=t.userData.physicalGlass;l.envMap=a.envMap,l.thickness=e.glassThickness,l.ior=e.glassIOR,t.material=l}else t.material=a;const o=t.material;o.userData.baseEnvIntensity===void 0&&(o.userData.baseEnvIntensity=o.envMapIntensity??1),o.envMapIntensity=o.userData.baseEnvIntensity*e.envIntensity*e.glassReflections,o.userData.skipEnvKnob=!0}updateShadows(){this.renderer.shadowMap.needsUpdate=!0}applyNormalMapSettings(){var t,i,r,s;if(!this.gltfScene)return;const e={glass:(t=this.$("#GlobeGlass"))==null?void 0:t.material,base:(s=(r=(i=this.$("#GlobeBase"))==null?void 0:i.children)==null?void 0:r[0])==null?void 0:s.material};Object.entries(e).forEach(([a,o])=>{if(!o||!o.normalMap)return;o.userData.normalMapOriginalScale||(o.normalMap=o.normalMap.clone(),o.normalMap.needsUpdate=!0,o.userData.normalMapOriginalScale=o.normalScale.clone(),o.needsUpdate=!0);const l=Oa[a],c=o.normalMap;o.normalScale.copy(o.userData.normalMapOriginalScale).multiplyScalar(l.strength),c.wrapS=c.wrapT=_r,c.center.set(.5,.5),c.repeat.set(l.repeatX,l.repeatY),c.offset.set(l.offsetX,l.offsetY),c.rotation=ln.degToRad(l.rotation)})}$(e){if(e.startsWith("#")){const t=e.substring(1);return this.sceneObjectsByID.get(t)}else if(e.startsWith(".")){const t=e.substring(1);return this.sceneObjectsByClass.get(t)}else return null}setUpLights(){this.ambientLight=new oC(16777215,Ci.ambient),this.scene.add(this.ambientLight)}printObjects(e=!1){console.log("Objects by ID:"),this.sceneObjectsByID.forEach((t,i)=>{e==!1?console.log(`#${i}`):console.log(`#${i}`,t)}),console.log("Objects by Class:"),this.sceneObjectsByClass.forEach((t,i)=>{e==!1?console.log(`.${i}`):console.log(`.${i}`,t)})}mountSceneToDOM(e){this.ifOrWhenSceneIsReady(()=>{this.renderContainer=e,e.appendChild(this.renderer.domElement),this.buildResizeObserver(e)})}buildResizeObserver(e){this.resizeObserver=new ResizeObserver(t=>{for(let i of t){const r=i.contentRect;this.renderer.setSize(r.width,r.height),this.sharpen&&this.sharpen.setSize(r.width,r.height),this.camera.aspect=r.width/r.height,this.camera.updateProjectionMatrix(),this.render(),this.pullCamera.aspect=r.width/r.height,this.pullCamera.updateProjectionMatrix(),this.capsuleCamera.aspect=r.width/r.height,this.capsuleCamera.updateProjectionMatrix()}}),this.resizeObserver.observe(e)}ifOrWhenSceneIsReady(e){this.isReady?e():this.readyListeners.push(e)}setSceneReady(){this.isReady=!0,this.readyListeners.forEach(e=>e())}animate(){requestAnimationFrame(()=>this.animate()),this.particleSystem&&this.particleSystem.update(),this.updateAutoResolution(),this.render()}updateAutoResolution(){if(!this.autoResolution||!this.isReady)return;const e=this.autoResolution.update(performance.now());if(e===null)return;const t=this.renderer.getSize(new Ye);this.renderer.setPixelRatio(this.fullPixelRatio*e),this.sharpen.setSize(t.x,t.y)}setCamera(e){this.cameraToUse=e}render(){const e=this.cameraToUse;let t=!1;this.cameraShake&&(this._shakeSavedPos=(this._shakeSavedPos||e.position.clone()).copy(e.position),this._shakeSavedQuat=(this._shakeSavedQuat||e.quaternion.clone()).copy(e.quaternion),this.cameraShake(e)===!1?this.cameraShake=null:t=!0),this.sharpen?this.sharpen.render(this.scene,e):this.renderer.render(this.scene,e),t&&(e.position.copy(this._shakeSavedPos),e.quaternion.copy(this._shakeSavedQuat))}}const UR=5,NR=12;class Ov{constructor(e){this.threeScene=e,this.enabled=!0,this.raycaster=new _C,this.mouse=new Ye,this.listeners=[],this.filter=null,this.occlusion=!1,this.clickThroughIDs=new Set,this.clickThroughMaterials=new Set,this.press=null,this.handlers={pointerdown:this.onPointerDown.bind(this),pointermove:this.onPointerMove.bind(this),pointercancel:this.onPointerCancel.bind(this),wheel:this.onWheel.bind(this),click:this.onClick.bind(this)},this.threeScene.ifOrWhenSceneIsReady(this.onReady.bind(this))}onReady(){if(!(this.destroyed||this.container)){this.scene=this.threeScene.scene,this.camera=this.threeScene.camera,this.renderer=this.threeScene.renderer,this.container=this.threeScene.renderContainer;for(const[e,t]of Object.entries(this.handlers))this.container.addEventListener(e,t,{passive:!0})}}onPointerDown(e){if(!e.isPrimary){this.press&&(this.press.isClick=!1);return}this.press={id:e.pointerId,x:e.clientX,y:e.clientY,slop:e.pointerType==="mouse"?UR:NR,isClick:!0}}onPointerMove(e){const t=this.press;!t||t.id!==e.pointerId||Math.hypot(e.clientX-t.x,e.clientY-t.y)>t.slop&&(t.isClick=!1)}onPointerCancel(){this.press&&(this.press.isClick=!1)}onWheel(){this.press&&(this.press.isClick=!1)}onClick(e){const t=this.press;if(this.press=null,!t||!t.isClick||!this.enabled)return;const i=this.container.getBoundingClientRect();this.mouse.x=(e.clientX-i.left)/i.width*2-1,this.mouse.y=-((e.clientY-i.top)/i.height)*2+1;const r=this.pick(this.mouse);if(r)for(const s of[...this.listeners])s(r)}pick(e){this.raycaster.setFromCamera(e,this.camera);for(const t of this.raycaster.intersectObjects(this.scene.children)){if(!this.filter||this.filter.has(t.object))return t;if(this.occlusion&&this.blocksClicks(t))return null}return null}blocksClicks(e){if(!e.object.isMesh)return!1;for(let i=e.object;i;i=i.parent){if(!i.visible)return!1;const r=(i.userData.name||i.name).split(" ")[0];if(this.clickThroughIDs.has(r))return!1}let t=e.object.material;return Array.isArray(t)&&(t=t[e.face.materialIndex]),this.clickThroughMaterials.has(t.name)?!1:t.alphaTest>0&&t.map&&e.uv?this.textureAlpha(t.map,e.uv)>=t.alphaTest:!0}textureAlpha(e,t){const i=e.image,{x:r,y:s}=e.transformUv(t.clone()),a=document.createElement("canvas");a.width=a.height=1;const o=a.getContext("2d");return o.drawImage(i,-Math.min(Math.floor(r*i.width),i.width-1),-Math.min(Math.floor(s*i.height),i.height-1)),o.getImageData(0,0,1,1).data[3]/255}setFilter(e){this.filter=new Set;for(const t of[e].flat())t.traverse(i=>this.filter.add(i))}setOcclusion(e=[]){const t="material:";this.occlusion=!0,this.clickThroughIDs=new Set(e.filter(i=>!i.startsWith(t))),this.clickThroughMaterials=new Set(e.filter(i=>i.startsWith(t)).map(i=>i.slice(t.length)))}onHit(e){if(typeof e=="function")this.listeners.push(e);else throw new Error("Callback must be a function.")}destroy(){if(this.destroyed=!0,this.container)for(const[e,t]of Object.entries(this.handlers))this.container.removeEventListener(e,t);this.listeners=[]}}class OR{constructor(e,t){this.toastLength=e*1e3,this.bgmPlayer=t,this.currentMessage=ct({message:"",title:""}),this.showToast=ct(!1),this.messageQueue=[],this.timerId=null}showToastMsg(e,t=""){const i={message:e,title:t};this.showToast.value===!1?this.setCurrentMessage(i):this.messageQueue.push(i)}setCurrentMessage(e){this.currentMessage.value=e,this.showToast.value=!0,setTimeout(()=>{this.bgmPlayer&&this.bgmPlayer.playSFX("assets/sfx/ding.mp3")},100),this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout(()=>{this.clearCurrentMessage()},this.toastLength)}clearCurrentMessage(){this.showToast.value=!1,this.messageQueue.length>0&&setTimeout(()=>{this.setCurrentMessage(this.messageQueue.shift())},500)}}class FR{constructor(e,t,i,r){this.threeScene=t,this.presentObjs=e,this.bgmPlayer=i,this.onComplete=r,this.currentStep=0,this.isAnimating=!1,this.unwrappingSound=new Audio("assets/sfx/unwrap.mp3"),this.gatchaWoosh=new Audio("assets/sfx/gatcha_woosh.mp3"),this.steps=[{key:"Bow_Off",duration:.6},{key:["Ribbon_A_1","Ribbon_A_2"],duration:[.3,.5],sequential:!0},{key:["Ribbon_B_1","Ribbon_B_2"],duration:[.3,.5],sequential:!0},{key:"Lid_Off",duration:.7},{key:"Box_Off",duration:.7}],this.buildPresentRaycaster()}buildPresentRaycaster(){this.raycaster=new Ov(this.threeScene);const e=[this.threeScene.$("#GiftBox")];this.raycaster.setFilter(e),this.raycaster.onHit(t=>{let i=t.object.userData.name;for(;!i&&(t.object=t.object.parent,i=t.object.userData.name,!!t.object.parent););i&&(i=i.split(" ")[0].replace("#","").toLowerCase(),i==="giftbox"&&this.nextStep())})}nextStep(){if(this.isAnimating||this.currentStep>=this.steps.length)return;this.isAnimating=!0,this.currentStep===this.steps.length-1&&this.zoomIn(1,()=>{}),this.bgmPlayer&&this.bgmPlayer.playSFX(this.unwrappingSound);const e=this.steps[this.currentStep],t=i=>{const r=e.key[i],s=e.duration[i]*1e3;let a=Date.now();const o=()=>{const l=Date.now()-a,c=Math.min(l/s,1);this.presentObjs.forEach(u=>{const h=u.morphTargetDictionary[r];h!==void 0&&(u.morphTargetInfluences[h]=c)}),this.threeScene.updateShadows(),c<1?requestAnimationFrame(o):i+1<e.key.length?t(i+1):(this.isAnimating=!1,this.currentStep++,this.currentStep===this.steps.length&&this.onComplete&&this.onComplete())};o()};if(e.sequential)t(0);else{const i=Array.isArray(e.key)?e.key:[e.key],r=Array.isArray(e.duration)?e.duration[0]*1e3:e.duration*1e3;let s=Date.now();const a=()=>{const o=Date.now()-s,l=Math.min(o/r,1);i.forEach((c,u)=>{this.presentObjs.forEach(h=>{const f=h.morphTargetDictionary[c];f!==void 0&&(h.morphTargetInfluences[f]=l)})}),this.threeScene.updateShadows(),l<1?requestAnimationFrame(a):(this.isAnimating=!1,this.currentStep++,this.currentStep===this.steps.length&&this.onComplete&&this.onComplete())};a()}}destroy(){this.raycaster&&(this.raycaster.destroy(),this.raycaster=null)}reset(){this.currentStep=0,this.isAnimating=!1}zoomIn(e,t){this.bgmPlayer&&this.bgmPlayer.playSFX(this.gatchaWoosh);const i=this.threeScene.camera.zoom,r=i*2,s=Date.now(),a=()=>{const l=Date.now()-s;if(l<e*1e3){const c=ln.smoothstep(l/(e*1e3),0,1);let u=i+(r-i)*c;this.threeScene.camera.zoom=u,this.threeScene.camera.updateProjectionMatrix(),this.threeScene.controls.update(),requestAnimationFrame(a)}else this.threeScene.camera.zoom=r,this.threeScene.camera.updateProjectionMatrix(),this.threeScene.controls.update(),t&&t()};requestAnimationFrame(a)}}function kR(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Kl={exports:{}};/**
 * chroma.js - JavaScript library for color conversions
 *
 * Copyright (c) 2011-2019, Gregor Aisch
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice, this
 * list of conditions and the following disclaimer.
 *
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 * this list of conditions and the following disclaimer in the documentation
 * and/or other materials provided with the distribution.
 *
 * 3. The name Gregor Aisch may not be used to endorse or promote products
 * derived from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL GREGOR AISCH OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT,
 * INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
 * BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
 * OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
 * NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
 * EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * -------------------------------------------------------
 *
 * chroma.js includes colors from colorbrewer2.org, which are released under
 * the following license:
 *
 * Copyright (c) 2002 Cynthia Brewer, Mark Harrower,
 * and The Pennsylvania State University.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND,
 * either express or implied. See the License for the specific
 * language governing permissions and limitations under the License.
 *
 * ------------------------------------------------------
 *
 * Named colors are taken from X11 Color Names.
 * http://www.w3.org/TR/css3-color/#svg-color
 *
 * @preserve
 */var BR=Kl.exports,gg;function zR(){return gg||(gg=1,function(n,e){(function(t,i){n.exports=i()})(BR,function(){for(var t=function(p,y,S){return y===void 0&&(y=0),S===void 0&&(S=1),p<y?y:p>S?S:p},i=t,r=function(p){p._clipped=!1,p._unclipped=p.slice(0);for(var y=0;y<=3;y++)y<3?((p[y]<0||p[y]>255)&&(p._clipped=!0),p[y]=i(p[y],0,255)):y===3&&(p[y]=i(p[y],0,1));return p},s={},a=0,o=["Boolean","Number","String","Function","Array","Date","RegExp","Undefined","Null"];a<o.length;a+=1){var l=o[a];s["[object "+l+"]"]=l.toLowerCase()}var c=function(p){return s[Object.prototype.toString.call(p)]||"object"},u=c,h=function(p,y){return y===void 0&&(y=null),p.length>=3?Array.prototype.slice.call(p):u(p[0])=="object"&&y?y.split("").filter(function(S){return p[0][S]!==void 0}).map(function(S){return p[0][S]}):p[0]},f=c,d=function(p){if(p.length<2)return null;var y=p.length-1;return f(p[y])=="string"?p[y].toLowerCase():null},_=Math.PI,v={clip_rgb:r,limit:t,type:c,unpack:h,last:d,PI:_,TWOPI:_*2,PITHIRD:_/3,DEG2RAD:_/180,RAD2DEG:180/_},g={format:{},autodetect:[]},m=v.last,P=v.clip_rgb,M=v.type,A=g,C=function(){for(var y=[],S=arguments.length;S--;)y[S]=arguments[S];var U=this;if(M(y[0])==="object"&&y[0].constructor&&y[0].constructor===this.constructor)return y[0];var V=m(y),G=!1;if(!V){G=!0,A.sorted||(A.autodetect=A.autodetect.sort(function(Te,He){return He.p-Te.p}),A.sorted=!0);for(var B=0,K=A.autodetect;B<K.length;B+=1){var Z=K[B];if(V=Z.test.apply(Z,y),V)break}}if(A.format[V]){var xe=A.format[V].apply(null,G?y:y.slice(0,-1));U._rgb=P(xe)}else throw new Error("unknown format: "+y);U._rgb.length===3&&U._rgb.push(1)};C.prototype.toString=function(){return M(this.hex)=="function"?this.hex():"["+this._rgb.join(",")+"]"};var x=C,E=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(E.Color,[null].concat(p)))};E.Color=x,E.version="2.4.2";var N=E,b=v.unpack,L=Math.max,X=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=b(p,"rgb"),U=S[0],V=S[1],G=S[2];U=U/255,V=V/255,G=G/255;var B=1-L(U,L(V,G)),K=B<1?1/(1-B):0,Z=(1-U-B)*K,xe=(1-V-B)*K,Te=(1-G-B)*K;return[Z,xe,Te,B]},$=X,re=v.unpack,F=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=re(p,"cmyk");var S=p[0],U=p[1],V=p[2],G=p[3],B=p.length>4?p[4]:1;return G===1?[0,0,0,B]:[S>=1?0:255*(1-S)*(1-G),U>=1?0:255*(1-U)*(1-G),V>=1?0:255*(1-V)*(1-G),B]},Y=F,te=N,J=x,me=g,ae=v.unpack,ge=v.type,q=$;J.prototype.cmyk=function(){return q(this._rgb)},te.cmyk=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(J,[null].concat(p,["cmyk"])))},me.format.cmyk=Y,me.autodetect.push({p:2,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=ae(p,"cmyk"),ge(p)==="array"&&p.length===4)return"cmyk"}});var se=v.unpack,Re=v.last,Ie=function(p){return Math.round(p*100)/100},ze=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=se(p,"hsla"),U=Re(p)||"lsa";return S[0]=Ie(S[0]||0),S[1]=Ie(S[1]*100)+"%",S[2]=Ie(S[2]*100)+"%",U==="hsla"||S.length>3&&S[3]<1?(S[3]=S.length>3?S[3]:1,U="hsla"):S.length=3,U+"("+S.join(",")+")"},Qe=ze,et=v.unpack,je=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=et(p,"rgba");var S=p[0],U=p[1],V=p[2];S/=255,U/=255,V/=255;var G=Math.min(S,U,V),B=Math.max(S,U,V),K=(B+G)/2,Z,xe;return B===G?(Z=0,xe=Number.NaN):Z=K<.5?(B-G)/(B+G):(B-G)/(2-B-G),S==B?xe=(U-V)/(B-G):U==B?xe=2+(V-S)/(B-G):V==B&&(xe=4+(S-U)/(B-G)),xe*=60,xe<0&&(xe+=360),p.length>3&&p[3]!==void 0?[xe,Z,K,p[3]]:[xe,Z,K]},ot=je,Ct=v.unpack,dt=v.last,w=Qe,H=ot,j=Math.round,oe=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=Ct(p,"rgba"),U=dt(p)||"rgb";return U.substr(0,3)=="hsl"?w(H(S),U):(S[0]=j(S[0]),S[1]=j(S[1]),S[2]=j(S[2]),(U==="rgba"||S.length>3&&S[3]<1)&&(S[3]=S.length>3?S[3]:1,U="rgba"),U+"("+S.slice(0,U==="rgb"?3:4).join(",")+")")},ne=oe,de=v.unpack,_e=Math.round,fe=function(){for(var p,y=[],S=arguments.length;S--;)y[S]=arguments[S];y=de(y,"hsl");var U=y[0],V=y[1],G=y[2],B,K,Z;if(V===0)B=K=Z=G*255;else{var xe=[0,0,0],Te=[0,0,0],He=G<.5?G*(1+V):G+V-G*V,we=2*G-He,Ke=U/360;xe[0]=Ke+1/3,xe[1]=Ke,xe[2]=Ke-1/3;for(var Xe=0;Xe<3;Xe++)xe[Xe]<0&&(xe[Xe]+=1),xe[Xe]>1&&(xe[Xe]-=1),6*xe[Xe]<1?Te[Xe]=we+(He-we)*6*xe[Xe]:2*xe[Xe]<1?Te[Xe]=He:3*xe[Xe]<2?Te[Xe]=we+(He-we)*(2/3-xe[Xe])*6:Te[Xe]=we;p=[_e(Te[0]*255),_e(Te[1]*255),_e(Te[2]*255)],B=p[0],K=p[1],Z=p[2]}return y.length>3?[B,K,Z,y[3]]:[B,K,Z,1]},ve=fe,ye=ve,ke=g,R=/^rgb\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/,T=/^rgba\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*([01]|[01]?\.\d+)\)$/,W=/^rgb\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/,le=/^rgba\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,ce=/^hsl\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/,pe=/^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,Ne=Math.round,Me=function(p){p=p.toLowerCase().trim();var y;if(ke.format.named)try{return ke.format.named(p)}catch{}if(y=p.match(R)){for(var S=y.slice(1,4),U=0;U<3;U++)S[U]=+S[U];return S[3]=1,S}if(y=p.match(T)){for(var V=y.slice(1,5),G=0;G<4;G++)V[G]=+V[G];return V}if(y=p.match(W)){for(var B=y.slice(1,4),K=0;K<3;K++)B[K]=Ne(B[K]*2.55);return B[3]=1,B}if(y=p.match(le)){for(var Z=y.slice(1,5),xe=0;xe<3;xe++)Z[xe]=Ne(Z[xe]*2.55);return Z[3]=+Z[3],Z}if(y=p.match(ce)){var Te=y.slice(1,4);Te[1]*=.01,Te[2]*=.01;var He=ye(Te);return He[3]=1,He}if(y=p.match(pe)){var we=y.slice(1,4);we[1]*=.01,we[2]*=.01;var Ke=ye(we);return Ke[3]=+y[4],Ke}};Me.test=function(p){return R.test(p)||T.test(p)||W.test(p)||le.test(p)||ce.test(p)||pe.test(p)};var Pe=Me,k=N,Ee=x,be=g,$e=v.type,Ge=ne,Ze=Pe;Ee.prototype.css=function(p){return Ge(this._rgb,p)},k.css=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Ee,[null].concat(p,["css"])))},be.format.css=Ze,be.autodetect.push({p:5,test:function(p){for(var y=[],S=arguments.length-1;S-- >0;)y[S]=arguments[S+1];if(!y.length&&$e(p)==="string"&&Ze.test(p))return"css"}});var We=x,O=N,Le=g,Ce=v.unpack;Le.format.gl=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=Ce(p,"rgba");return S[0]*=255,S[1]*=255,S[2]*=255,S},O.gl=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(We,[null].concat(p,["gl"])))},We.prototype.gl=function(){var p=this._rgb;return[p[0]/255,p[1]/255,p[2]/255,p[3]]};var Oe=v.unpack,Ue=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=Oe(p,"rgb"),U=S[0],V=S[1],G=S[2],B=Math.min(U,V,G),K=Math.max(U,V,G),Z=K-B,xe=Z*100/255,Te=B/(255-Z)*100,He;return Z===0?He=Number.NaN:(U===K&&(He=(V-G)/Z),V===K&&(He=2+(G-U)/Z),G===K&&(He=4+(U-V)/Z),He*=60,He<0&&(He+=360)),[He,xe,Te]},Se=Ue,Je=v.unpack,st=Math.floor,nn=function(){for(var p,y,S,U,V,G,B=[],K=arguments.length;K--;)B[K]=arguments[K];B=Je(B,"hcg");var Z=B[0],xe=B[1],Te=B[2],He,we,Ke;Te=Te*255;var Xe=xe*255;if(xe===0)He=we=Ke=Te;else{Z===360&&(Z=0),Z>360&&(Z-=360),Z<0&&(Z+=360),Z/=60;var xt=st(Z),Tt=Z-xt,Rt=Te*(1-xe),Dt=Rt+Xe*(1-Tt),wn=Rt+Xe*Tt,vn=Rt+Xe;switch(xt){case 0:p=[vn,wn,Rt],He=p[0],we=p[1],Ke=p[2];break;case 1:y=[Dt,vn,Rt],He=y[0],we=y[1],Ke=y[2];break;case 2:S=[Rt,vn,wn],He=S[0],we=S[1],Ke=S[2];break;case 3:U=[Rt,Dt,vn],He=U[0],we=U[1],Ke=U[2];break;case 4:V=[wn,Rt,vn],He=V[0],we=V[1],Ke=V[2];break;case 5:G=[vn,Rt,Dt],He=G[0],we=G[1],Ke=G[2];break}}return[He,we,Ke,B.length>3?B[3]:1]},Vt=nn,ui=v.unpack,Tn=v.type,ko=N,Va=x,Bo=g,Is=Se;Va.prototype.hcg=function(){return Is(this._rgb)},ko.hcg=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Va,[null].concat(p,["hcg"])))},Bo.format.hcg=Vt,Bo.autodetect.push({p:1,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=ui(p,"hcg"),Tn(p)==="array"&&p.length===3)return"hcg"}});var zo=v.unpack,Us=v.last,es=Math.round,Ic=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=zo(p,"rgba"),U=S[0],V=S[1],G=S[2],B=S[3],K=Us(p)||"auto";B===void 0&&(B=1),K==="auto"&&(K=B<1?"rgba":"rgb"),U=es(U),V=es(V),G=es(G);var Z=U<<16|V<<8|G,xe="000000"+Z.toString(16);xe=xe.substr(xe.length-6);var Te="0"+es(B*255).toString(16);switch(Te=Te.substr(Te.length-2),K.toLowerCase()){case"rgba":return"#"+xe+Te;case"argb":return"#"+Te+xe;default:return"#"+xe}},Ho=Ic,Uc=/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,I=/^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/,ee=function(p){if(p.match(Uc)){(p.length===4||p.length===7)&&(p=p.substr(1)),p.length===3&&(p=p.split(""),p=p[0]+p[0]+p[1]+p[1]+p[2]+p[2]);var y=parseInt(p,16),S=y>>16,U=y>>8&255,V=y&255;return[S,U,V,1]}if(p.match(I)){(p.length===5||p.length===9)&&(p=p.substr(1)),p.length===4&&(p=p.split(""),p=p[0]+p[0]+p[1]+p[1]+p[2]+p[2]+p[3]+p[3]);var G=parseInt(p,16),B=G>>24&255,K=G>>16&255,Z=G>>8&255,xe=Math.round((G&255)/255*100)/100;return[B,K,Z,xe]}throw new Error("unknown hex color: "+p)},ue=ee,ie=N,he=x,qe=v.type,nt=g,ut=Ho;he.prototype.hex=function(p){return ut(this._rgb,p)},ie.hex=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(he,[null].concat(p,["hex"])))},nt.format.hex=ue,nt.autodetect.push({p:4,test:function(p){for(var y=[],S=arguments.length-1;S-- >0;)y[S]=arguments[S+1];if(!y.length&&qe(p)==="string"&&[3,4,5,6,7,8,9].indexOf(p.length)>=0)return"hex"}});var ht=v.unpack,_t=v.TWOPI,lt=Math.min,mt=Math.sqrt,Zt=Math.acos,tn=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=ht(p,"rgb"),U=S[0],V=S[1],G=S[2];U/=255,V/=255,G/=255;var B,K=lt(U,V,G),Z=(U+V+G)/3,xe=Z>0?1-K/Z:0;return xe===0?B=NaN:(B=(U-V+(U-G))/2,B/=mt((U-V)*(U-V)+(U-G)*(V-G)),B=Zt(B),G>V&&(B=_t-B),B/=_t),[B*360,xe,Z]},Zn=tn,bi=v.unpack,Qt=v.limit,pt=v.TWOPI,ts=v.PITHIRD,Gt=Math.cos,qi=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=bi(p,"hsi");var S=p[0],U=p[1],V=p[2],G,B,K;return isNaN(S)&&(S=0),isNaN(U)&&(U=0),S>360&&(S-=360),S<0&&(S+=360),S/=360,S<1/3?(K=(1-U)/3,G=(1+U*Gt(pt*S)/Gt(ts-pt*S))/3,B=1-(K+G)):S<2/3?(S-=1/3,G=(1-U)/3,B=(1+U*Gt(pt*S)/Gt(ts-pt*S))/3,K=1-(G+B)):(S-=2/3,B=(1-U)/3,K=(1+U*Gt(pt*S)/Gt(ts-pt*S))/3,G=1-(B+K)),G=Qt(V*G*3),B=Qt(V*B*3),K=Qt(V*K*3),[G*255,B*255,K*255,p.length>3?p[3]:1]},Vo=qi,ns=v.unpack,Ga=v.type,En=N,Ni=x,Ns=g,zn=Zn;Ni.prototype.hsi=function(){return zn(this._rgb)},En.hsi=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Ni,[null].concat(p,["hsi"])))},Ns.format.hsi=Vo,Ns.autodetect.push({p:2,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=ns(p,"hsi"),Ga(p)==="array"&&p.length===3)return"hsi"}});var Wa=v.unpack,Nc=v.type,Go=N,Tf=x,Ef=g,Hv=ot;Tf.prototype.hsl=function(){return Hv(this._rgb)},Go.hsl=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Tf,[null].concat(p,["hsl"])))},Ef.format.hsl=ve,Ef.autodetect.push({p:2,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=Wa(p,"hsl"),Nc(p)==="array"&&p.length===3)return"hsl"}});var Vv=v.unpack,Gv=Math.min,Wv=Math.max,$v=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=Vv(p,"rgb");var S=p[0],U=p[1],V=p[2],G=Gv(S,U,V),B=Wv(S,U,V),K=B-G,Z,xe,Te;return Te=B/255,B===0?(Z=Number.NaN,xe=0):(xe=K/B,S===B&&(Z=(U-V)/K),U===B&&(Z=2+(V-S)/K),V===B&&(Z=4+(S-U)/K),Z*=60,Z<0&&(Z+=360)),[Z,xe,Te]},Xv=$v,jv=v.unpack,qv=Math.floor,Kv=function(){for(var p,y,S,U,V,G,B=[],K=arguments.length;K--;)B[K]=arguments[K];B=jv(B,"hsv");var Z=B[0],xe=B[1],Te=B[2],He,we,Ke;if(Te*=255,xe===0)He=we=Ke=Te;else{Z===360&&(Z=0),Z>360&&(Z-=360),Z<0&&(Z+=360),Z/=60;var Xe=qv(Z),xt=Z-Xe,Tt=Te*(1-xe),Rt=Te*(1-xe*xt),Dt=Te*(1-xe*(1-xt));switch(Xe){case 0:p=[Te,Dt,Tt],He=p[0],we=p[1],Ke=p[2];break;case 1:y=[Rt,Te,Tt],He=y[0],we=y[1],Ke=y[2];break;case 2:S=[Tt,Te,Dt],He=S[0],we=S[1],Ke=S[2];break;case 3:U=[Tt,Rt,Te],He=U[0],we=U[1],Ke=U[2];break;case 4:V=[Dt,Tt,Te],He=V[0],we=V[1],Ke=V[2];break;case 5:G=[Te,Tt,Rt],He=G[0],we=G[1],Ke=G[2];break}}return[He,we,Ke,B.length>3?B[3]:1]},Yv=Kv,Zv=v.unpack,Qv=v.type,Jv=N,wf=x,Af=g,e_=Xv;wf.prototype.hsv=function(){return e_(this._rgb)},Jv.hsv=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(wf,[null].concat(p,["hsv"])))},Af.format.hsv=Yv,Af.autodetect.push({p:2,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=Zv(p,"hsv"),Qv(p)==="array"&&p.length===3)return"hsv"}});var Wo={Kn:18,Xn:.95047,Yn:1,Zn:1.08883,t0:.137931034,t1:.206896552,t2:.12841855,t3:.008856452},Os=Wo,t_=v.unpack,Cf=Math.pow,n_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=t_(p,"rgb"),U=S[0],V=S[1],G=S[2],B=i_(U,V,G),K=B[0],Z=B[1],xe=B[2],Te=116*Z-16;return[Te<0?0:Te,500*(K-Z),200*(Z-xe)]},Oc=function(p){return(p/=255)<=.04045?p/12.92:Cf((p+.055)/1.055,2.4)},Fc=function(p){return p>Os.t3?Cf(p,1/3):p/Os.t2+Os.t0},i_=function(p,y,S){p=Oc(p),y=Oc(y),S=Oc(S);var U=Fc((.4124564*p+.3575761*y+.1804375*S)/Os.Xn),V=Fc((.2126729*p+.7151522*y+.072175*S)/Os.Yn),G=Fc((.0193339*p+.119192*y+.9503041*S)/Os.Zn);return[U,V,G]},Rf=n_,Fs=Wo,r_=v.unpack,s_=Math.pow,a_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=r_(p,"lab");var S=p[0],U=p[1],V=p[2],G,B,K,Z,xe,Te;return B=(S+16)/116,G=isNaN(U)?B:B+U/500,K=isNaN(V)?B:B-V/200,B=Fs.Yn*Bc(B),G=Fs.Xn*Bc(G),K=Fs.Zn*Bc(K),Z=kc(3.2404542*G-1.5371385*B-.4985314*K),xe=kc(-.969266*G+1.8760108*B+.041556*K),Te=kc(.0556434*G-.2040259*B+1.0572252*K),[Z,xe,Te,p.length>3?p[3]:1]},kc=function(p){return 255*(p<=.00304?12.92*p:1.055*s_(p,1/2.4)-.055)},Bc=function(p){return p>Fs.t1?p*p*p:Fs.t2*(p-Fs.t0)},Pf=a_,o_=v.unpack,l_=v.type,c_=N,Lf=x,Df=g,u_=Rf;Lf.prototype.lab=function(){return u_(this._rgb)},c_.lab=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Lf,[null].concat(p,["lab"])))},Df.format.lab=Pf,Df.autodetect.push({p:2,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=o_(p,"lab"),l_(p)==="array"&&p.length===3)return"lab"}});var h_=v.unpack,f_=v.RAD2DEG,d_=Math.sqrt,p_=Math.atan2,m_=Math.round,g_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=h_(p,"lab"),U=S[0],V=S[1],G=S[2],B=d_(V*V+G*G),K=(p_(G,V)*f_+360)%360;return m_(B*1e4)===0&&(K=Number.NaN),[U,B,K]},If=g_,v_=v.unpack,__=Rf,y_=If,x_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=v_(p,"rgb"),U=S[0],V=S[1],G=S[2],B=__(U,V,G),K=B[0],Z=B[1],xe=B[2];return y_(K,Z,xe)},b_=x_,M_=v.unpack,S_=v.DEG2RAD,T_=Math.sin,E_=Math.cos,w_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=M_(p,"lch"),U=S[0],V=S[1],G=S[2];return isNaN(G)&&(G=0),G=G*S_,[U,E_(G)*V,T_(G)*V]},Uf=w_,A_=v.unpack,C_=Uf,R_=Pf,P_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=A_(p,"lch");var S=p[0],U=p[1],V=p[2],G=C_(S,U,V),B=G[0],K=G[1],Z=G[2],xe=R_(B,K,Z),Te=xe[0],He=xe[1],we=xe[2];return[Te,He,we,p.length>3?p[3]:1]},Nf=P_,L_=v.unpack,D_=Nf,I_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=L_(p,"hcl").reverse();return D_.apply(void 0,S)},U_=I_,N_=v.unpack,O_=v.type,Of=N,$o=x,zc=g,Ff=b_;$o.prototype.lch=function(){return Ff(this._rgb)},$o.prototype.hcl=function(){return Ff(this._rgb).reverse()},Of.lch=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply($o,[null].concat(p,["lch"])))},Of.hcl=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply($o,[null].concat(p,["hcl"])))},zc.format.lch=Nf,zc.format.hcl=U_,["lch","hcl"].forEach(function(p){return zc.autodetect.push({p:2,test:function(){for(var y=[],S=arguments.length;S--;)y[S]=arguments[S];if(y=N_(y,p),O_(y)==="array"&&y.length===3)return p}})});var F_={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflower:"#6495ed",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",laserlemon:"#ffff54",lavender:"#e6e6fa",lavenderblush:"#fff0f5",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrod:"#fafad2",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",maroon2:"#7f0000",maroon3:"#b03060",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",purple2:"#7f007f",purple3:"#a020f0",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"},kf=F_,k_=x,Bf=g,B_=v.type,$a=kf,z_=ue,H_=Ho;k_.prototype.name=function(){for(var p=H_(this._rgb,"rgb"),y=0,S=Object.keys($a);y<S.length;y+=1){var U=S[y];if($a[U]===p)return U.toLowerCase()}return p},Bf.format.named=function(p){if(p=p.toLowerCase(),$a[p])return z_($a[p]);throw new Error("unknown color name: "+p)},Bf.autodetect.push({p:5,test:function(p){for(var y=[],S=arguments.length-1;S-- >0;)y[S]=arguments[S+1];if(!y.length&&B_(p)==="string"&&$a[p.toLowerCase()])return"named"}});var V_=v.unpack,G_=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=V_(p,"rgb"),U=S[0],V=S[1],G=S[2];return(U<<16)+(V<<8)+G},W_=G_,$_=v.type,X_=function(p){if($_(p)=="number"&&p>=0&&p<=16777215){var y=p>>16,S=p>>8&255,U=p&255;return[y,S,U,1]}throw new Error("unknown num color: "+p)},j_=X_,q_=N,zf=x,Hf=g,K_=v.type,Y_=W_;zf.prototype.num=function(){return Y_(this._rgb)},q_.num=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(zf,[null].concat(p,["num"])))},Hf.format.num=j_,Hf.autodetect.push({p:5,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p.length===1&&K_(p[0])==="number"&&p[0]>=0&&p[0]<=16777215)return"num"}});var Z_=N,Hc=x,Vf=g,Gf=v.unpack,Wf=v.type,$f=Math.round;Hc.prototype.rgb=function(p){return p===void 0&&(p=!0),p===!1?this._rgb.slice(0,3):this._rgb.slice(0,3).map($f)},Hc.prototype.rgba=function(p){return p===void 0&&(p=!0),this._rgb.slice(0,4).map(function(y,S){return S<3?p===!1?y:$f(y):y})},Z_.rgb=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Hc,[null].concat(p,["rgb"])))},Vf.format.rgb=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=Gf(p,"rgba");return S[3]===void 0&&(S[3]=1),S},Vf.autodetect.push({p:3,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=Gf(p,"rgba"),Wf(p)==="array"&&(p.length===3||p.length===4&&Wf(p[3])=="number"&&p[3]>=0&&p[3]<=1))return"rgb"}});var Xo=Math.log,Q_=function(p){var y=p/100,S,U,V;return y<66?(S=255,U=y<6?0:-155.25485562709179-.44596950469579133*(U=y-2)+104.49216199393888*Xo(U),V=y<20?0:-254.76935184120902+.8274096064007395*(V=y-10)+115.67994401066147*Xo(V)):(S=351.97690566805693+.114206453784165*(S=y-55)-40.25366309332127*Xo(S),U=325.4494125711974+.07943456536662342*(U=y-50)-28.0852963507957*Xo(U),V=255),[S,U,V,1]},Xf=Q_,J_=Xf,ey=v.unpack,ty=Math.round,ny=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];for(var S=ey(p,"rgb"),U=S[0],V=S[2],G=1e3,B=4e4,K=.4,Z;B-G>K;){Z=(B+G)*.5;var xe=J_(Z);xe[2]/xe[0]>=V/U?B=Z:G=Z}return ty(Z)},iy=ny,Vc=N,jo=x,Gc=g,ry=iy;jo.prototype.temp=jo.prototype.kelvin=jo.prototype.temperature=function(){return ry(this._rgb)},Vc.temp=Vc.kelvin=Vc.temperature=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(jo,[null].concat(p,["temp"])))},Gc.format.temp=Gc.format.kelvin=Gc.format.temperature=Xf;var sy=v.unpack,Wc=Math.cbrt,ay=Math.pow,oy=Math.sign,ly=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=sy(p,"rgb"),U=S[0],V=S[1],G=S[2],B=[$c(U/255),$c(V/255),$c(G/255)],K=B[0],Z=B[1],xe=B[2],Te=Wc(.4122214708*K+.5363325363*Z+.0514459929*xe),He=Wc(.2119034982*K+.6806995451*Z+.1073969566*xe),we=Wc(.0883024619*K+.2817188376*Z+.6299787005*xe);return[.2104542553*Te+.793617785*He-.0040720468*we,1.9779984951*Te-2.428592205*He+.4505937099*we,.0259040371*Te+.7827717662*He-.808675766*we]},jf=ly;function $c(p){var y=Math.abs(p);return y<.04045?p/12.92:(oy(p)||1)*ay((y+.055)/1.055,2.4)}var cy=v.unpack,qo=Math.pow,uy=Math.sign,hy=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=cy(p,"lab");var S=p[0],U=p[1],V=p[2],G=qo(S+.3963377774*U+.2158037573*V,3),B=qo(S-.1055613458*U-.0638541728*V,3),K=qo(S-.0894841775*U-1.291485548*V,3);return[255*Xc(4.0767416621*G-3.3077115913*B+.2309699292*K),255*Xc(-1.2684380046*G+2.6097574011*B-.3413193965*K),255*Xc(-.0041960863*G-.7034186147*B+1.707614701*K),p.length>3?p[3]:1]},qf=hy;function Xc(p){var y=Math.abs(p);return y>.0031308?(uy(p)||1)*(1.055*qo(y,1/2.4)-.055):p*12.92}var fy=v.unpack,dy=v.type,py=N,Kf=x,Yf=g,my=jf;Kf.prototype.oklab=function(){return my(this._rgb)},py.oklab=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Kf,[null].concat(p,["oklab"])))},Yf.format.oklab=qf,Yf.autodetect.push({p:3,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=fy(p,"oklab"),dy(p)==="array"&&p.length===3)return"oklab"}});var gy=v.unpack,vy=jf,_y=If,yy=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];var S=gy(p,"rgb"),U=S[0],V=S[1],G=S[2],B=vy(U,V,G),K=B[0],Z=B[1],xe=B[2];return _y(K,Z,xe)},xy=yy,by=v.unpack,My=Uf,Sy=qf,Ty=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];p=by(p,"lch");var S=p[0],U=p[1],V=p[2],G=My(S,U,V),B=G[0],K=G[1],Z=G[2],xe=Sy(B,K,Z),Te=xe[0],He=xe[1],we=xe[2];return[Te,He,we,p.length>3?p[3]:1]},Ey=Ty,wy=v.unpack,Ay=v.type,Cy=N,Zf=x,Qf=g,Ry=xy;Zf.prototype.oklch=function(){return Ry(this._rgb)},Cy.oklch=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];return new(Function.prototype.bind.apply(Zf,[null].concat(p,["oklch"])))},Qf.format.oklch=Ey,Qf.autodetect.push({p:3,test:function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];if(p=wy(p,"oklch"),Ay(p)==="array"&&p.length===3)return"oklch"}});var Jf=x,Py=v.type;Jf.prototype.alpha=function(p,y){return y===void 0&&(y=!1),p!==void 0&&Py(p)==="number"?y?(this._rgb[3]=p,this):new Jf([this._rgb[0],this._rgb[1],this._rgb[2],p],"rgb"):this._rgb[3]};var Ly=x;Ly.prototype.clipped=function(){return this._rgb._clipped||!1};var is=x,Dy=Wo;is.prototype.darken=function(p){p===void 0&&(p=1);var y=this,S=y.lab();return S[0]-=Dy.Kn*p,new is(S,"lab").alpha(y.alpha(),!0)},is.prototype.brighten=function(p){return p===void 0&&(p=1),this.darken(-p)},is.prototype.darker=is.prototype.darken,is.prototype.brighter=is.prototype.brighten;var Iy=x;Iy.prototype.get=function(p){var y=p.split("."),S=y[0],U=y[1],V=this[S]();if(U){var G=S.indexOf(U)-(S.substr(0,2)==="ok"?2:0);if(G>-1)return V[G];throw new Error("unknown channel "+U+" in mode "+S)}else return V};var ks=x,Uy=v.type,Ny=Math.pow,Oy=1e-7,Fy=20;ks.prototype.luminance=function(p){if(p!==void 0&&Uy(p)==="number"){if(p===0)return new ks([0,0,0,this._rgb[3]],"rgb");if(p===1)return new ks([255,255,255,this._rgb[3]],"rgb");var y=this.luminance(),S="rgb",U=Fy,V=function(B,K){var Z=B.interpolate(K,.5,S),xe=Z.luminance();return Math.abs(p-xe)<Oy||!U--?Z:xe>p?V(B,Z):V(Z,K)},G=(y>p?V(new ks([0,0,0]),this):V(this,new ks([255,255,255]))).rgb();return new ks(G.concat([this._rgb[3]]))}return ky.apply(void 0,this._rgb.slice(0,3))};var ky=function(p,y,S){return p=jc(p),y=jc(y),S=jc(S),.2126*p+.7152*y+.0722*S},jc=function(p){return p/=255,p<=.03928?p/12.92:Ny((p+.055)/1.055,2.4)},ni={},ed=x,td=v.type,Ko=ni,nd=function(p,y,S){S===void 0&&(S=.5);for(var U=[],V=arguments.length-3;V-- >0;)U[V]=arguments[V+3];var G=U[0]||"lrgb";if(!Ko[G]&&!U.length&&(G=Object.keys(Ko)[0]),!Ko[G])throw new Error("interpolation mode "+G+" is not defined");return td(p)!=="object"&&(p=new ed(p)),td(y)!=="object"&&(y=new ed(y)),Ko[G](p,y,S).alpha(p.alpha()+S*(y.alpha()-p.alpha()))},id=x,By=nd;id.prototype.mix=id.prototype.interpolate=function(p,y){y===void 0&&(y=.5);for(var S=[],U=arguments.length-2;U-- >0;)S[U]=arguments[U+2];return By.apply(void 0,[this,p,y].concat(S))};var rd=x;rd.prototype.premultiply=function(p){p===void 0&&(p=!1);var y=this._rgb,S=y[3];return p?(this._rgb=[y[0]*S,y[1]*S,y[2]*S,S],this):new rd([y[0]*S,y[1]*S,y[2]*S,S],"rgb")};var qc=x,zy=Wo;qc.prototype.saturate=function(p){p===void 0&&(p=1);var y=this,S=y.lch();return S[1]+=zy.Kn*p,S[1]<0&&(S[1]=0),new qc(S,"lch").alpha(y.alpha(),!0)},qc.prototype.desaturate=function(p){return p===void 0&&(p=1),this.saturate(-p)};var sd=x,ad=v.type;sd.prototype.set=function(p,y,S){S===void 0&&(S=!1);var U=p.split("."),V=U[0],G=U[1],B=this[V]();if(G){var K=V.indexOf(G)-(V.substr(0,2)==="ok"?2:0);if(K>-1){if(ad(y)=="string")switch(y.charAt(0)){case"+":B[K]+=+y;break;case"-":B[K]+=+y;break;case"*":B[K]*=+y.substr(1);break;case"/":B[K]/=+y.substr(1);break;default:B[K]=+y}else if(ad(y)==="number")B[K]=y;else throw new Error("unsupported value for Color.set");var Z=new sd(B,V);return S?(this._rgb=Z._rgb,this):Z}throw new Error("unknown channel "+G+" in mode "+V)}else return B};var Hy=x,Vy=function(p,y,S){var U=p._rgb,V=y._rgb;return new Hy(U[0]+S*(V[0]-U[0]),U[1]+S*(V[1]-U[1]),U[2]+S*(V[2]-U[2]),"rgb")};ni.rgb=Vy;var Gy=x,Kc=Math.sqrt,Bs=Math.pow,Wy=function(p,y,S){var U=p._rgb,V=U[0],G=U[1],B=U[2],K=y._rgb,Z=K[0],xe=K[1],Te=K[2];return new Gy(Kc(Bs(V,2)*(1-S)+Bs(Z,2)*S),Kc(Bs(G,2)*(1-S)+Bs(xe,2)*S),Kc(Bs(B,2)*(1-S)+Bs(Te,2)*S),"rgb")};ni.lrgb=Wy;var $y=x,Xy=function(p,y,S){var U=p.lab(),V=y.lab();return new $y(U[0]+S*(V[0]-U[0]),U[1]+S*(V[1]-U[1]),U[2]+S*(V[2]-U[2]),"lab")};ni.lab=Xy;var od=x,zs=function(p,y,S,U){var V,G,B,K;U==="hsl"?(B=p.hsl(),K=y.hsl()):U==="hsv"?(B=p.hsv(),K=y.hsv()):U==="hcg"?(B=p.hcg(),K=y.hcg()):U==="hsi"?(B=p.hsi(),K=y.hsi()):U==="lch"||U==="hcl"?(U="hcl",B=p.hcl(),K=y.hcl()):U==="oklch"&&(B=p.oklch().reverse(),K=y.oklch().reverse());var Z,xe,Te,He,we,Ke;(U.substr(0,1)==="h"||U==="oklch")&&(V=B,Z=V[0],Te=V[1],we=V[2],G=K,xe=G[0],He=G[1],Ke=G[2]);var Xe,xt,Tt,Rt;return!isNaN(Z)&&!isNaN(xe)?(xe>Z&&xe-Z>180?Rt=xe-(Z+360):xe<Z&&Z-xe>180?Rt=xe+360-Z:Rt=xe-Z,xt=Z+S*Rt):isNaN(Z)?isNaN(xe)?xt=Number.NaN:(xt=xe,(we==1||we==0)&&U!="hsv"&&(Xe=He)):(xt=Z,(Ke==1||Ke==0)&&U!="hsv"&&(Xe=Te)),Xe===void 0&&(Xe=Te+S*(He-Te)),Tt=we+S*(Ke-we),U==="oklch"?new od([Tt,Xe,xt],U):new od([xt,Xe,Tt],U)},jy=zs,ld=function(p,y,S){return jy(p,y,S,"lch")};ni.lch=ld,ni.hcl=ld;var qy=x,Ky=function(p,y,S){var U=p.num(),V=y.num();return new qy(U+S*(V-U),"num")};ni.num=Ky;var Yy=zs,Zy=function(p,y,S){return Yy(p,y,S,"hcg")};ni.hcg=Zy;var Qy=zs,Jy=function(p,y,S){return Qy(p,y,S,"hsi")};ni.hsi=Jy;var ex=zs,tx=function(p,y,S){return ex(p,y,S,"hsl")};ni.hsl=tx;var nx=zs,ix=function(p,y,S){return nx(p,y,S,"hsv")};ni.hsv=ix;var rx=x,sx=function(p,y,S){var U=p.oklab(),V=y.oklab();return new rx(U[0]+S*(V[0]-U[0]),U[1]+S*(V[1]-U[1]),U[2]+S*(V[2]-U[2]),"oklab")};ni.oklab=sx;var ax=zs,ox=function(p,y,S){return ax(p,y,S,"oklch")};ni.oklch=ox;var Yc=x,lx=v.clip_rgb,Zc=Math.pow,Qc=Math.sqrt,Jc=Math.PI,cd=Math.cos,ud=Math.sin,cx=Math.atan2,ux=function(p,y,S){y===void 0&&(y="lrgb"),S===void 0&&(S=null);var U=p.length;S||(S=Array.from(new Array(U)).map(function(){return 1}));var V=U/S.reduce(function(xt,Tt){return xt+Tt});if(S.forEach(function(xt,Tt){S[Tt]*=V}),p=p.map(function(xt){return new Yc(xt)}),y==="lrgb")return hx(p,S);for(var G=p.shift(),B=G.get(y),K=[],Z=0,xe=0,Te=0;Te<B.length;Te++)if(B[Te]=(B[Te]||0)*S[0],K.push(isNaN(B[Te])?0:S[0]),y.charAt(Te)==="h"&&!isNaN(B[Te])){var He=B[Te]/180*Jc;Z+=cd(He)*S[0],xe+=ud(He)*S[0]}var we=G.alpha()*S[0];p.forEach(function(xt,Tt){var Rt=xt.get(y);we+=xt.alpha()*S[Tt+1];for(var Dt=0;Dt<B.length;Dt++)if(!isNaN(Rt[Dt]))if(K[Dt]+=S[Tt+1],y.charAt(Dt)==="h"){var wn=Rt[Dt]/180*Jc;Z+=cd(wn)*S[Tt+1],xe+=ud(wn)*S[Tt+1]}else B[Dt]+=Rt[Dt]*S[Tt+1]});for(var Ke=0;Ke<B.length;Ke++)if(y.charAt(Ke)==="h"){for(var Xe=cx(xe/K[Ke],Z/K[Ke])/Jc*180;Xe<0;)Xe+=360;for(;Xe>=360;)Xe-=360;B[Ke]=Xe}else B[Ke]=B[Ke]/K[Ke];return we/=U,new Yc(B,y).alpha(we>.99999?1:we,!0)},hx=function(p,y){for(var S=p.length,U=[0,0,0,0],V=0;V<p.length;V++){var G=p[V],B=y[V]/S,K=G._rgb;U[0]+=Zc(K[0],2)*B,U[1]+=Zc(K[1],2)*B,U[2]+=Zc(K[2],2)*B,U[3]+=K[3]*B}return U[0]=Qc(U[0]),U[1]=Qc(U[1]),U[2]=Qc(U[2]),U[3]>.9999999&&(U[3]=1),new Yc(lx(U))},Mi=N,Hs=v.type,fx=Math.pow,eu=function(p){var y="rgb",S=Mi("#ccc"),U=0,V=[0,1],G=[],B=[0,0],K=!1,Z=[],xe=!1,Te=0,He=1,we=!1,Ke={},Xe=!0,xt=1,Tt=function(Ae){if(Ae=Ae||["#fff","#000"],Ae&&Hs(Ae)==="string"&&Mi.brewer&&Mi.brewer[Ae.toLowerCase()]&&(Ae=Mi.brewer[Ae.toLowerCase()]),Hs(Ae)==="array"){Ae.length===1&&(Ae=[Ae[0],Ae[0]]),Ae=Ae.slice(0);for(var rt=0;rt<Ae.length;rt++)Ae[rt]=Mi(Ae[rt]);G.length=0;for(var Mt=0;Mt<Ae.length;Mt++)G.push(Mt/(Ae.length-1))}return Qn(),Z=Ae},Rt=function(Ae){if(K!=null){for(var rt=K.length-1,Mt=0;Mt<rt&&Ae>=K[Mt];)Mt++;return Mt-1}return 0},Dt=function(Ae){return Ae},wn=function(Ae){return Ae},vn=function(Ae,rt){var Mt,bt;if(rt==null&&(rt=!1),isNaN(Ae)||Ae===null)return S;if(rt)bt=Ae;else if(K&&K.length>2){var An=Rt(Ae);bt=An/(K.length-2)}else He!==Te?bt=(Ae-Te)/(He-Te):bt=1;bt=wn(bt),rt||(bt=Dt(bt)),xt!==1&&(bt=fx(bt,xt)),bt=B[0]+bt*(1-B[0]-B[1]),bt=Math.min(1,Math.max(0,bt));var jt=Math.floor(bt*1e4);if(Xe&&Ke[jt])Mt=Ke[jt];else{if(Hs(Z)==="array")for(var Pt=0;Pt<G.length;Pt++){var Ut=G[Pt];if(bt<=Ut){Mt=Z[Pt];break}if(bt>=Ut&&Pt===G.length-1){Mt=Z[Pt];break}if(bt>Ut&&bt<G[Pt+1]){bt=(bt-Ut)/(G[Pt+1]-Ut),Mt=Mi.interpolate(Z[Pt],Z[Pt+1],bt,y);break}}else Hs(Z)==="function"&&(Mt=Z(bt));Xe&&(Ke[jt]=Mt)}return Mt},Qn=function(){return Ke={}};Tt(p);var Et=function(Ae){var rt=Mi(vn(Ae));return xe&&rt[xe]?rt[xe]():rt};return Et.classes=function(Ae){if(Ae!=null){if(Hs(Ae)==="array")K=Ae,V=[Ae[0],Ae[Ae.length-1]];else{var rt=Mi.analyze(V);Ae===0?K=[rt.min,rt.max]:K=Mi.limits(rt,"e",Ae)}return Et}return K},Et.domain=function(Ae){if(!arguments.length)return V;Te=Ae[0],He=Ae[Ae.length-1],G=[];var rt=Z.length;if(Ae.length===rt&&Te!==He)for(var Mt=0,bt=Array.from(Ae);Mt<bt.length;Mt+=1){var An=bt[Mt];G.push((An-Te)/(He-Te))}else{for(var jt=0;jt<rt;jt++)G.push(jt/(rt-1));if(Ae.length>2){var Pt=Ae.map(function(Nt,kt){return kt/(Ae.length-1)}),Ut=Ae.map(function(Nt){return(Nt-Te)/(He-Te)});Ut.every(function(Nt,kt){return Pt[kt]===Nt})||(wn=function(Nt){if(Nt<=0||Nt>=1)return Nt;for(var kt=0;Nt>=Ut[kt+1];)kt++;var Ti=(Nt-Ut[kt])/(Ut[kt+1]-Ut[kt]),Er=Pt[kt]+Ti*(Pt[kt+1]-Pt[kt]);return Er})}}return V=[Te,He],Et},Et.mode=function(Ae){return arguments.length?(y=Ae,Qn(),Et):y},Et.range=function(Ae,rt){return Tt(Ae),Et},Et.out=function(Ae){return xe=Ae,Et},Et.spread=function(Ae){return arguments.length?(U=Ae,Et):U},Et.correctLightness=function(Ae){return Ae==null&&(Ae=!0),we=Ae,Qn(),we?Dt=function(rt){for(var Mt=vn(0,!0).lab()[0],bt=vn(1,!0).lab()[0],An=Mt>bt,jt=vn(rt,!0).lab()[0],Pt=Mt+(bt-Mt)*rt,Ut=jt-Pt,Nt=0,kt=1,Ti=20;Math.abs(Ut)>.01&&Ti-- >0;)(function(){return An&&(Ut*=-1),Ut<0?(Nt=rt,rt+=(kt-rt)*.5):(kt=rt,rt+=(Nt-rt)*.5),jt=vn(rt,!0).lab()[0],Ut=jt-Pt})();return rt}:Dt=function(rt){return rt},Et},Et.padding=function(Ae){return Ae!=null?(Hs(Ae)==="number"&&(Ae=[Ae,Ae]),B=Ae,Et):B},Et.colors=function(Ae,rt){arguments.length<2&&(rt="hex");var Mt=[];if(arguments.length===0)Mt=Z.slice(0);else if(Ae===1)Mt=[Et(.5)];else if(Ae>1){var bt=V[0],An=V[1]-bt;Mt=dx(0,Ae).map(function(kt){return Et(bt+kt/(Ae-1)*An)})}else{p=[];var jt=[];if(K&&K.length>2)for(var Pt=1,Ut=K.length,Nt=1<=Ut;Nt?Pt<Ut:Pt>Ut;Nt?Pt++:Pt--)jt.push((K[Pt-1]+K[Pt])*.5);else jt=V;Mt=jt.map(function(kt){return Et(kt)})}return Mi[rt]&&(Mt=Mt.map(function(kt){return kt[rt]()})),Mt},Et.cache=function(Ae){return Ae!=null?(Xe=Ae,Et):Xe},Et.gamma=function(Ae){return Ae!=null?(xt=Ae,Et):xt},Et.nodata=function(Ae){return Ae!=null?(S=Mi(Ae),Et):S},Et};function dx(p,y,S){for(var U=[],V=p<y,G=y,B=p;V?B<G:B>G;V?B++:B--)U.push(B);return U}var Xa=x,px=eu,mx=function(p){for(var y=[1,1],S=1;S<p;S++){for(var U=[1],V=1;V<=y.length;V++)U[V]=(y[V]||0)+y[V-1];y=U}return y},gx=function(p){var y,S,U,V,G,B,K;if(p=p.map(function(we){return new Xa(we)}),p.length===2)y=p.map(function(we){return we.lab()}),G=y[0],B=y[1],V=function(we){var Ke=[0,1,2].map(function(Xe){return G[Xe]+we*(B[Xe]-G[Xe])});return new Xa(Ke,"lab")};else if(p.length===3)S=p.map(function(we){return we.lab()}),G=S[0],B=S[1],K=S[2],V=function(we){var Ke=[0,1,2].map(function(Xe){return(1-we)*(1-we)*G[Xe]+2*(1-we)*we*B[Xe]+we*we*K[Xe]});return new Xa(Ke,"lab")};else if(p.length===4){var Z;U=p.map(function(we){return we.lab()}),G=U[0],B=U[1],K=U[2],Z=U[3],V=function(we){var Ke=[0,1,2].map(function(Xe){return(1-we)*(1-we)*(1-we)*G[Xe]+3*(1-we)*(1-we)*we*B[Xe]+3*(1-we)*we*we*K[Xe]+we*we*we*Z[Xe]});return new Xa(Ke,"lab")}}else if(p.length>=5){var xe,Te,He;xe=p.map(function(we){return we.lab()}),He=p.length-1,Te=mx(He),V=function(we){var Ke=1-we,Xe=[0,1,2].map(function(xt){return xe.reduce(function(Tt,Rt,Dt){return Tt+Te[Dt]*Math.pow(Ke,He-Dt)*Math.pow(we,Dt)*Rt[xt]},0)});return new Xa(Xe,"lab")}}else throw new RangeError("No point in running bezier with only one color.");return V},vx=function(p){var y=gx(p);return y.scale=function(){return px(y)},y},tu=N,Si=function(p,y,S){if(!Si[S])throw new Error("unknown blend mode "+S);return Si[S](p,y)},Sr=function(p){return function(y,S){var U=tu(S).rgb(),V=tu(y).rgb();return tu.rgb(p(U,V))}},Tr=function(p){return function(y,S){var U=[];return U[0]=p(y[0],S[0]),U[1]=p(y[1],S[1]),U[2]=p(y[2],S[2]),U}},_x=function(p){return p},yx=function(p,y){return p*y/255},xx=function(p,y){return p>y?y:p},bx=function(p,y){return p>y?p:y},Mx=function(p,y){return 255*(1-(1-p/255)*(1-y/255))},Sx=function(p,y){return y<128?2*p*y/255:255*(1-2*(1-p/255)*(1-y/255))},Tx=function(p,y){return 255*(1-(1-y/255)/(p/255))},Ex=function(p,y){return p===255?255:(p=255*(y/255)/(1-p/255),p>255?255:p)};Si.normal=Sr(Tr(_x)),Si.multiply=Sr(Tr(yx)),Si.screen=Sr(Tr(Mx)),Si.overlay=Sr(Tr(Sx)),Si.darken=Sr(Tr(xx)),Si.lighten=Sr(Tr(bx)),Si.dodge=Sr(Tr(Ex)),Si.burn=Sr(Tr(Tx));for(var wx=Si,nu=v.type,Ax=v.clip_rgb,Cx=v.TWOPI,Rx=Math.pow,Px=Math.sin,Lx=Math.cos,hd=N,Dx=function(p,y,S,U,V){p===void 0&&(p=300),y===void 0&&(y=-1.5),S===void 0&&(S=1),U===void 0&&(U=1),V===void 0&&(V=[0,1]);var G=0,B;nu(V)==="array"?B=V[1]-V[0]:(B=0,V=[V,V]);var K=function(Z){var xe=Cx*((p+120)/360+y*Z),Te=Rx(V[0]+B*Z,U),He=G!==0?S[0]+Z*G:S,we=He*Te*(1-Te)/2,Ke=Lx(xe),Xe=Px(xe),xt=Te+we*(-.14861*Ke+1.78277*Xe),Tt=Te+we*(-.29227*Ke-.90649*Xe),Rt=Te+we*(1.97294*Ke);return hd(Ax([xt*255,Tt*255,Rt*255,1]))};return K.start=function(Z){return Z==null?p:(p=Z,K)},K.rotations=function(Z){return Z==null?y:(y=Z,K)},K.gamma=function(Z){return Z==null?U:(U=Z,K)},K.hue=function(Z){return Z==null?S:(S=Z,nu(S)==="array"?(G=S[1]-S[0],G===0&&(S=S[1])):G=0,K)},K.lightness=function(Z){return Z==null?V:(nu(Z)==="array"?(V=Z,B=Z[1]-Z[0]):(V=[Z,Z],B=0),K)},K.scale=function(){return hd.scale(K)},K.hue(S),K},Ix=x,Ux="0123456789abcdef",Nx=Math.floor,Ox=Math.random,Fx=function(){for(var p="#",y=0;y<6;y++)p+=Ux.charAt(Nx(Ox()*16));return new Ix(p,"hex")},iu=c,fd=Math.log,kx=Math.pow,Bx=Math.floor,zx=Math.abs,dd=function(p,y){y===void 0&&(y=null);var S={min:Number.MAX_VALUE,max:Number.MAX_VALUE*-1,sum:0,values:[],count:0};return iu(p)==="object"&&(p=Object.values(p)),p.forEach(function(U){y&&iu(U)==="object"&&(U=U[y]),U!=null&&!isNaN(U)&&(S.values.push(U),S.sum+=U,U<S.min&&(S.min=U),U>S.max&&(S.max=U),S.count+=1)}),S.domain=[S.min,S.max],S.limits=function(U,V){return pd(S,U,V)},S},pd=function(p,y,S){y===void 0&&(y="equal"),S===void 0&&(S=7),iu(p)=="array"&&(p=dd(p));var U=p.min,V=p.max,G=p.values.sort(function(su,au){return su-au});if(S===1)return[U,V];var B=[];if(y.substr(0,1)==="c"&&(B.push(U),B.push(V)),y.substr(0,1)==="e"){B.push(U);for(var K=1;K<S;K++)B.push(U+K/S*(V-U));B.push(V)}else if(y.substr(0,1)==="l"){if(U<=0)throw new Error("Logarithmic scales are only possible for values > 0");var Z=Math.LOG10E*fd(U),xe=Math.LOG10E*fd(V);B.push(U);for(var Te=1;Te<S;Te++)B.push(kx(10,Z+Te/S*(xe-Z)));B.push(V)}else if(y.substr(0,1)==="q"){B.push(U);for(var He=1;He<S;He++){var we=(G.length-1)*He/S,Ke=Bx(we);if(Ke===we)B.push(G[Ke]);else{var Xe=we-Ke;B.push(G[Ke]*(1-Xe)+G[Ke+1]*Xe)}}B.push(V)}else if(y.substr(0,1)==="k"){var xt,Tt=G.length,Rt=new Array(Tt),Dt=new Array(S),wn=!0,vn=0,Qn=null;Qn=[],Qn.push(U);for(var Et=1;Et<S;Et++)Qn.push(U+Et/S*(V-U));for(Qn.push(V);wn;){for(var Ae=0;Ae<S;Ae++)Dt[Ae]=0;for(var rt=0;rt<Tt;rt++)for(var Mt=G[rt],bt=Number.MAX_VALUE,An=void 0,jt=0;jt<S;jt++){var Pt=zx(Qn[jt]-Mt);Pt<bt&&(bt=Pt,An=jt),Dt[An]++,Rt[rt]=An}for(var Ut=new Array(S),Nt=0;Nt<S;Nt++)Ut[Nt]=null;for(var kt=0;kt<Tt;kt++)xt=Rt[kt],Ut[xt]===null?Ut[xt]=G[kt]:Ut[xt]+=G[kt];for(var Ti=0;Ti<S;Ti++)Ut[Ti]*=1/Dt[Ti];wn=!1;for(var Er=0;Er<S;Er++)if(Ut[Er]!==Qn[Er]){wn=!0;break}Qn=Ut,vn++,vn>200&&(wn=!1)}for(var wr={},Vs=0;Vs<S;Vs++)wr[Vs]=[];for(var Gs=0;Gs<Tt;Gs++)xt=Rt[Gs],wr[xt].push(G[Gs]);for(var Yi=[],rs=0;rs<S;rs++)Yi.push(wr[rs][0]),Yi.push(wr[rs][wr[rs].length-1]);Yi=Yi.sort(function(su,au){return su-au}),B.push(Yi[0]);for(var ja=1;ja<Yi.length;ja+=2){var ss=Yi[ja];!isNaN(ss)&&B.indexOf(ss)===-1&&B.push(ss)}}return B},md={analyze:dd,limits:pd},gd=x,Hx=function(p,y){p=new gd(p),y=new gd(y);var S=p.luminance(),U=y.luminance();return S>U?(S+.05)/(U+.05):(U+.05)/(S+.05)},vd=x,Ki=Math.sqrt,hn=Math.pow,Vx=Math.min,Gx=Math.max,_d=Math.atan2,yd=Math.abs,Yo=Math.cos,xd=Math.sin,Wx=Math.exp,bd=Math.PI,$x=function(p,y,S,U,V){S===void 0&&(S=1),U===void 0&&(U=1),V===void 0&&(V=1);var G=function(ss){return 360*ss/(2*bd)},B=function(ss){return 2*bd*ss/360};p=new vd(p),y=new vd(y);var K=Array.from(p.lab()),Z=K[0],xe=K[1],Te=K[2],He=Array.from(y.lab()),we=He[0],Ke=He[1],Xe=He[2],xt=(Z+we)/2,Tt=Ki(hn(xe,2)+hn(Te,2)),Rt=Ki(hn(Ke,2)+hn(Xe,2)),Dt=(Tt+Rt)/2,wn=.5*(1-Ki(hn(Dt,7)/(hn(Dt,7)+hn(25,7)))),vn=xe*(1+wn),Qn=Ke*(1+wn),Et=Ki(hn(vn,2)+hn(Te,2)),Ae=Ki(hn(Qn,2)+hn(Xe,2)),rt=(Et+Ae)/2,Mt=G(_d(Te,vn)),bt=G(_d(Xe,Qn)),An=Mt>=0?Mt:Mt+360,jt=bt>=0?bt:bt+360,Pt=yd(An-jt)>180?(An+jt+360)/2:(An+jt)/2,Ut=1-.17*Yo(B(Pt-30))+.24*Yo(B(2*Pt))+.32*Yo(B(3*Pt+6))-.2*Yo(B(4*Pt-63)),Nt=jt-An;Nt=yd(Nt)<=180?Nt:jt<=An?Nt+360:Nt-360,Nt=2*Ki(Et*Ae)*xd(B(Nt)/2);var kt=we-Z,Ti=Ae-Et,Er=1+.015*hn(xt-50,2)/Ki(20+hn(xt-50,2)),wr=1+.045*rt,Vs=1+.015*rt*Ut,Gs=30*Wx(-hn((Pt-275)/25,2)),Yi=2*Ki(hn(rt,7)/(hn(rt,7)+hn(25,7))),rs=-Yi*xd(2*B(Gs)),ja=Ki(hn(kt/(S*Er),2)+hn(Ti/(U*wr),2)+hn(Nt/(V*Vs),2)+rs*(Ti/(U*wr))*(Nt/(V*Vs)));return Gx(0,Vx(100,ja))},Md=x,Xx=function(p,y,S){S===void 0&&(S="lab"),p=new Md(p),y=new Md(y);var U=p.get(S),V=y.get(S),G=0;for(var B in U){var K=(U[B]||0)-(V[B]||0);G+=K*K}return Math.sqrt(G)},jx=x,qx=function(){for(var p=[],y=arguments.length;y--;)p[y]=arguments[y];try{return new(Function.prototype.bind.apply(jx,[null].concat(p))),!0}catch{return!1}},Sd=N,Td=eu,Kx={cool:function(){return Td([Sd.hsl(180,1,.9),Sd.hsl(250,.7,.4)])},hot:function(){return Td(["#000","#f00","#ff0","#fff"]).mode("rgb")}},Zo={OrRd:["#fff7ec","#fee8c8","#fdd49e","#fdbb84","#fc8d59","#ef6548","#d7301f","#b30000","#7f0000"],PuBu:["#fff7fb","#ece7f2","#d0d1e6","#a6bddb","#74a9cf","#3690c0","#0570b0","#045a8d","#023858"],BuPu:["#f7fcfd","#e0ecf4","#bfd3e6","#9ebcda","#8c96c6","#8c6bb1","#88419d","#810f7c","#4d004b"],Oranges:["#fff5eb","#fee6ce","#fdd0a2","#fdae6b","#fd8d3c","#f16913","#d94801","#a63603","#7f2704"],BuGn:["#f7fcfd","#e5f5f9","#ccece6","#99d8c9","#66c2a4","#41ae76","#238b45","#006d2c","#00441b"],YlOrBr:["#ffffe5","#fff7bc","#fee391","#fec44f","#fe9929","#ec7014","#cc4c02","#993404","#662506"],YlGn:["#ffffe5","#f7fcb9","#d9f0a3","#addd8e","#78c679","#41ab5d","#238443","#006837","#004529"],Reds:["#fff5f0","#fee0d2","#fcbba1","#fc9272","#fb6a4a","#ef3b2c","#cb181d","#a50f15","#67000d"],RdPu:["#fff7f3","#fde0dd","#fcc5c0","#fa9fb5","#f768a1","#dd3497","#ae017e","#7a0177","#49006a"],Greens:["#f7fcf5","#e5f5e0","#c7e9c0","#a1d99b","#74c476","#41ab5d","#238b45","#006d2c","#00441b"],YlGnBu:["#ffffd9","#edf8b1","#c7e9b4","#7fcdbb","#41b6c4","#1d91c0","#225ea8","#253494","#081d58"],Purples:["#fcfbfd","#efedf5","#dadaeb","#bcbddc","#9e9ac8","#807dba","#6a51a3","#54278f","#3f007d"],GnBu:["#f7fcf0","#e0f3db","#ccebc5","#a8ddb5","#7bccc4","#4eb3d3","#2b8cbe","#0868ac","#084081"],Greys:["#ffffff","#f0f0f0","#d9d9d9","#bdbdbd","#969696","#737373","#525252","#252525","#000000"],YlOrRd:["#ffffcc","#ffeda0","#fed976","#feb24c","#fd8d3c","#fc4e2a","#e31a1c","#bd0026","#800026"],PuRd:["#f7f4f9","#e7e1ef","#d4b9da","#c994c7","#df65b0","#e7298a","#ce1256","#980043","#67001f"],Blues:["#f7fbff","#deebf7","#c6dbef","#9ecae1","#6baed6","#4292c6","#2171b5","#08519c","#08306b"],PuBuGn:["#fff7fb","#ece2f0","#d0d1e6","#a6bddb","#67a9cf","#3690c0","#02818a","#016c59","#014636"],Viridis:["#440154","#482777","#3f4a8a","#31678e","#26838f","#1f9d8a","#6cce5a","#b6de2b","#fee825"],Spectral:["#9e0142","#d53e4f","#f46d43","#fdae61","#fee08b","#ffffbf","#e6f598","#abdda4","#66c2a5","#3288bd","#5e4fa2"],RdYlGn:["#a50026","#d73027","#f46d43","#fdae61","#fee08b","#ffffbf","#d9ef8b","#a6d96a","#66bd63","#1a9850","#006837"],RdBu:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#f7f7f7","#d1e5f0","#92c5de","#4393c3","#2166ac","#053061"],PiYG:["#8e0152","#c51b7d","#de77ae","#f1b6da","#fde0ef","#f7f7f7","#e6f5d0","#b8e186","#7fbc41","#4d9221","#276419"],PRGn:["#40004b","#762a83","#9970ab","#c2a5cf","#e7d4e8","#f7f7f7","#d9f0d3","#a6dba0","#5aae61","#1b7837","#00441b"],RdYlBu:["#a50026","#d73027","#f46d43","#fdae61","#fee090","#ffffbf","#e0f3f8","#abd9e9","#74add1","#4575b4","#313695"],BrBG:["#543005","#8c510a","#bf812d","#dfc27d","#f6e8c3","#f5f5f5","#c7eae5","#80cdc1","#35978f","#01665e","#003c30"],RdGy:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#ffffff","#e0e0e0","#bababa","#878787","#4d4d4d","#1a1a1a"],PuOr:["#7f3b08","#b35806","#e08214","#fdb863","#fee0b6","#f7f7f7","#d8daeb","#b2abd2","#8073ac","#542788","#2d004b"],Set2:["#66c2a5","#fc8d62","#8da0cb","#e78ac3","#a6d854","#ffd92f","#e5c494","#b3b3b3"],Accent:["#7fc97f","#beaed4","#fdc086","#ffff99","#386cb0","#f0027f","#bf5b17","#666666"],Set1:["#e41a1c","#377eb8","#4daf4a","#984ea3","#ff7f00","#ffff33","#a65628","#f781bf","#999999"],Set3:["#8dd3c7","#ffffb3","#bebada","#fb8072","#80b1d3","#fdb462","#b3de69","#fccde5","#d9d9d9","#bc80bd","#ccebc5","#ffed6f"],Dark2:["#1b9e77","#d95f02","#7570b3","#e7298a","#66a61e","#e6ab02","#a6761d","#666666"],Paired:["#a6cee3","#1f78b4","#b2df8a","#33a02c","#fb9a99","#e31a1c","#fdbf6f","#ff7f00","#cab2d6","#6a3d9a","#ffff99","#b15928"],Pastel2:["#b3e2cd","#fdcdac","#cbd5e8","#f4cae4","#e6f5c9","#fff2ae","#f1e2cc","#cccccc"],Pastel1:["#fbb4ae","#b3cde3","#ccebc5","#decbe4","#fed9a6","#ffffcc","#e5d8bd","#fddaec","#f2f2f2"]},ru=0,Ed=Object.keys(Zo);ru<Ed.length;ru+=1){var wd=Ed[ru];Zo[wd.toLowerCase()]=Zo[wd]}var Yx=Zo,gn=N;gn.average=ux,gn.bezier=vx,gn.blend=wx,gn.cubehelix=Dx,gn.mix=gn.interpolate=nd,gn.random=Fx,gn.scale=eu,gn.analyze=md.analyze,gn.contrast=Hx,gn.deltaE=$x,gn.distance=Xx,gn.limits=md.limits,gn.valid=qx,gn.scales=Kx,gn.colors=kf,gn.brewer=Yx;var Zx=gn;return Zx})}(Kl)),Kl.exports}var HR=zR();const VR=kR(HR);var Ea=Object.freeze({Linear:Object.freeze({None:function(n){return n},In:function(n){return n},Out:function(n){return n},InOut:function(n){return n}}),Quadratic:Object.freeze({In:function(n){return n*n},Out:function(n){return n*(2-n)},InOut:function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)}}),Cubic:Object.freeze({In:function(n){return n*n*n},Out:function(n){return--n*n*n+1},InOut:function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)}}),Quartic:Object.freeze({In:function(n){return n*n*n*n},Out:function(n){return 1- --n*n*n*n},InOut:function(n){return(n*=2)<1?.5*n*n*n*n:-.5*((n-=2)*n*n*n-2)}}),Quintic:Object.freeze({In:function(n){return n*n*n*n*n},Out:function(n){return--n*n*n*n*n+1},InOut:function(n){return(n*=2)<1?.5*n*n*n*n*n:.5*((n-=2)*n*n*n*n+2)}}),Sinusoidal:Object.freeze({In:function(n){return 1-Math.sin((1-n)*Math.PI/2)},Out:function(n){return Math.sin(n*Math.PI/2)},InOut:function(n){return .5*(1-Math.sin(Math.PI*(.5-n)))}}),Exponential:Object.freeze({In:function(n){return n===0?0:Math.pow(1024,n-1)},Out:function(n){return n===1?1:1-Math.pow(2,-10*n)},InOut:function(n){return n===0?0:n===1?1:(n*=2)<1?.5*Math.pow(1024,n-1):.5*(-Math.pow(2,-10*(n-1))+2)}}),Circular:Object.freeze({In:function(n){return 1-Math.sqrt(1-n*n)},Out:function(n){return Math.sqrt(1- --n*n)},InOut:function(n){return(n*=2)<1?-.5*(Math.sqrt(1-n*n)-1):.5*(Math.sqrt(1-(n-=2)*n)+1)}}),Elastic:Object.freeze({In:function(n){return n===0?0:n===1?1:-Math.pow(2,10*(n-1))*Math.sin((n-1.1)*5*Math.PI)},Out:function(n){return n===0?0:n===1?1:Math.pow(2,-10*n)*Math.sin((n-.1)*5*Math.PI)+1},InOut:function(n){return n===0?0:n===1?1:(n*=2,n<1?-.5*Math.pow(2,10*(n-1))*Math.sin((n-1.1)*5*Math.PI):.5*Math.pow(2,-10*(n-1))*Math.sin((n-1.1)*5*Math.PI)+1)}}),Back:Object.freeze({In:function(n){var e=1.70158;return n===1?1:n*n*((e+1)*n-e)},Out:function(n){var e=1.70158;return n===0?0:--n*n*((e+1)*n+e)+1},InOut:function(n){var e=2.5949095;return(n*=2)<1?.5*(n*n*((e+1)*n-e)):.5*((n-=2)*n*((e+1)*n+e)+2)}}),Bounce:Object.freeze({In:function(n){return 1-Ea.Bounce.Out(1-n)},Out:function(n){return n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375},InOut:function(n){return n<.5?Ea.Bounce.In(n*2)*.5:Ea.Bounce.Out(n*2-1)*.5+.5}}),generatePow:function(n){return n===void 0&&(n=4),n=n<Number.EPSILON?Number.EPSILON:n,n=n>1e4?1e4:n,{In:function(e){return Math.pow(e,n)},Out:function(e){return 1-Math.pow(1-e,n)},InOut:function(e){return e<.5?Math.pow(e*2,n)/2:(1-Math.pow(2-e*2,n))/2+.5}}}}),ma=function(){return performance.now()},Fv=function(){function n(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];this._tweens={},this._tweensAddedDuringUpdate={},this.add.apply(this,e)}return n.prototype.getAll=function(){var e=this;return Object.keys(this._tweens).map(function(t){return e._tweens[t]})},n.prototype.removeAll=function(){this._tweens={}},n.prototype.add=function(){for(var e,t=[],i=0;i<arguments.length;i++)t[i]=arguments[i];for(var r=0,s=t;r<s.length;r++){var a=s[r];(e=a._group)===null||e===void 0||e.remove(a),a._group=this,this._tweens[a.getId()]=a,this._tweensAddedDuringUpdate[a.getId()]=a}},n.prototype.remove=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];for(var i=0,r=e;i<r.length;i++){var s=r[i];s._group=void 0,delete this._tweens[s.getId()],delete this._tweensAddedDuringUpdate[s.getId()]}},n.prototype.allStopped=function(){return this.getAll().every(function(e){return!e.isPlaying()})},n.prototype.update=function(e,t){e===void 0&&(e=ma()),t===void 0&&(t=!0);var i=Object.keys(this._tweens);if(i.length!==0)for(;i.length>0;){this._tweensAddedDuringUpdate={};for(var r=0;r<i.length;r++){var s=this._tweens[i[r]],a=!t;s&&s.update(e,a)===!1&&!t&&this.remove(s)}i=Object.keys(this._tweensAddedDuringUpdate)}},n}(),bs={Linear:function(n,e){var t=n.length-1,i=t*e,r=Math.floor(i),s=bs.Utils.Linear;return e<0?s(n[0],n[1],i):e>1?s(n[t],n[t-1],t-i):s(n[r],n[r+1>t?t:r+1],i-r)},Bezier:function(n,e){for(var t=0,i=n.length-1,r=Math.pow,s=bs.Utils.Bernstein,a=0;a<=i;a++)t+=r(1-e,i-a)*r(e,a)*n[a]*s(i,a);return t},CatmullRom:function(n,e){var t=n.length-1,i=t*e,r=Math.floor(i),s=bs.Utils.CatmullRom;return n[0]===n[t]?(e<0&&(r=Math.floor(i=t*(1+e))),s(n[(r-1+t)%t],n[r],n[(r+1)%t],n[(r+2)%t],i-r)):e<0?n[0]-(s(n[0],n[0],n[1],n[1],-i)-n[0]):e>1?n[t]-(s(n[t],n[t],n[t-1],n[t-1],i-t)-n[t]):s(n[r?r-1:0],n[r],n[t<r+1?t:r+1],n[t<r+2?t:r+2],i-r)},Utils:{Linear:function(n,e,t){return(e-n)*t+n},Bernstein:function(n,e){var t=bs.Utils.Factorial;return t(n)/t(e)/t(n-e)},Factorial:function(){var n=[1];return function(e){var t=1;if(n[e])return n[e];for(var i=e;i>1;i--)t*=i;return n[e]=t,t}}(),CatmullRom:function(n,e,t,i,r){var s=(t-n)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*t+s+a)*l+(-3*e+3*t-2*s-a)*o+s*r+e}}},Sf=function(){function n(){}return n.nextId=function(){return n._nextId++},n._nextId=0,n}(),Nh=new Fv,GR=function(){function n(e,t){this._isPaused=!1,this._pauseStart=0,this._valuesStart={},this._valuesEnd={},this._valuesStartRepeat={},this._duration=1e3,this._isDynamic=!1,this._initialRepeat=0,this._repeat=0,this._yoyo=!1,this._isPlaying=!1,this._reversed=!1,this._delayTime=0,this._startTime=0,this._easingFunction=Ea.Linear.None,this._interpolationFunction=bs.Linear,this._chainedTweens=[],this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._id=Sf.nextId(),this._isChainStopped=!1,this._propertiesAreSetUp=!1,this._goToEnd=!1,this._object=e,typeof t=="object"?(this._group=t,t.add(this)):t===!0&&(this._group=Nh,Nh.add(this))}return n.prototype.getId=function(){return this._id},n.prototype.isPlaying=function(){return this._isPlaying},n.prototype.isPaused=function(){return this._isPaused},n.prototype.getDuration=function(){return this._duration},n.prototype.to=function(e,t){if(t===void 0&&(t=1e3),this._isPlaying)throw new Error("Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.");return this._valuesEnd=e,this._propertiesAreSetUp=!1,this._duration=t<0?0:t,this},n.prototype.duration=function(e){return e===void 0&&(e=1e3),this._duration=e<0?0:e,this},n.prototype.dynamic=function(e){return e===void 0&&(e=!1),this._isDynamic=e,this},n.prototype.start=function(e,t){if(e===void 0&&(e=ma()),t===void 0&&(t=!1),this._isPlaying)return this;if(this._repeat=this._initialRepeat,this._reversed){this._reversed=!1;for(var i in this._valuesStartRepeat)this._swapEndStartRepeatValues(i),this._valuesStart[i]=this._valuesStartRepeat[i]}if(this._isPlaying=!0,this._isPaused=!1,this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._isChainStopped=!1,this._startTime=e,this._startTime+=this._delayTime,!this._propertiesAreSetUp||t){if(this._propertiesAreSetUp=!0,!this._isDynamic){var r={};for(var s in this._valuesEnd)r[s]=this._valuesEnd[s];this._valuesEnd=r}this._setupProperties(this._object,this._valuesStart,this._valuesEnd,this._valuesStartRepeat,t)}return this},n.prototype.startFromCurrentValues=function(e){return this.start(e,!0)},n.prototype._setupProperties=function(e,t,i,r,s){for(var a in i){var o=e[a],l=Array.isArray(o),c=l?"array":typeof o,u=!l&&Array.isArray(i[a]);if(!(c==="undefined"||c==="function")){if(u){var h=i[a];if(h.length===0)continue;for(var f=[o],d=0,_=h.length;d<_;d+=1){var v=this._handleRelativeValue(o,h[d]);if(isNaN(v)){u=!1,console.warn("Found invalid interpolation list. Skipping.");break}f.push(v)}u&&(i[a]=f)}if((c==="object"||l)&&o&&!u){t[a]=l?[]:{};var g=o;for(var m in g)t[a][m]=g[m];r[a]=l?[]:{};var h=i[a];if(!this._isDynamic){var P={};for(var m in h)P[m]=h[m];i[a]=h=P}this._setupProperties(g,t[a],h,r[a],s)}else(typeof t[a]>"u"||s)&&(t[a]=o),l||(t[a]*=1),u?r[a]=i[a].slice().reverse():r[a]=t[a]||0}}},n.prototype.stop=function(){return this._isChainStopped||(this._isChainStopped=!0,this.stopChainedTweens()),this._isPlaying?(this._isPlaying=!1,this._isPaused=!1,this._onStopCallback&&this._onStopCallback(this._object),this):this},n.prototype.end=function(){return this._goToEnd=!0,this.update(this._startTime+this._duration),this},n.prototype.pause=function(e){return e===void 0&&(e=ma()),this._isPaused||!this._isPlaying?this:(this._isPaused=!0,this._pauseStart=e,this)},n.prototype.resume=function(e){return e===void 0&&(e=ma()),!this._isPaused||!this._isPlaying?this:(this._isPaused=!1,this._startTime+=e-this._pauseStart,this._pauseStart=0,this)},n.prototype.stopChainedTweens=function(){for(var e=0,t=this._chainedTweens.length;e<t;e++)this._chainedTweens[e].stop();return this},n.prototype.group=function(e){return e?(e.add(this),this):(console.warn("tween.group() without args has been removed, use group.add(tween) instead."),this)},n.prototype.remove=function(){var e;return(e=this._group)===null||e===void 0||e.remove(this),this},n.prototype.delay=function(e){return e===void 0&&(e=0),this._delayTime=e,this},n.prototype.repeat=function(e){return e===void 0&&(e=0),this._initialRepeat=e,this._repeat=e,this},n.prototype.repeatDelay=function(e){return this._repeatDelayTime=e,this},n.prototype.yoyo=function(e){return e===void 0&&(e=!1),this._yoyo=e,this},n.prototype.easing=function(e){return e===void 0&&(e=Ea.Linear.None),this._easingFunction=e,this},n.prototype.interpolation=function(e){return e===void 0&&(e=bs.Linear),this._interpolationFunction=e,this},n.prototype.chain=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return this._chainedTweens=e,this},n.prototype.onStart=function(e){return this._onStartCallback=e,this},n.prototype.onEveryStart=function(e){return this._onEveryStartCallback=e,this},n.prototype.onUpdate=function(e){return this._onUpdateCallback=e,this},n.prototype.onRepeat=function(e){return this._onRepeatCallback=e,this},n.prototype.onComplete=function(e){return this._onCompleteCallback=e,this},n.prototype.onStop=function(e){return this._onStopCallback=e,this},n.prototype.update=function(e,t){var i=this,r;if(e===void 0&&(e=ma()),t===void 0&&(t=n.autoStartOnUpdate),this._isPaused)return!0;var s;if(!this._goToEnd&&!this._isPlaying)if(t)this.start(e,!0);else return!1;if(this._goToEnd=!1,e<this._startTime)return!0;this._onStartCallbackFired===!1&&(this._onStartCallback&&this._onStartCallback(this._object),this._onStartCallbackFired=!0),this._onEveryStartCallbackFired===!1&&(this._onEveryStartCallback&&this._onEveryStartCallback(this._object),this._onEveryStartCallbackFired=!0);var a=e-this._startTime,o=this._duration+((r=this._repeatDelayTime)!==null&&r!==void 0?r:this._delayTime),l=this._duration+this._repeat*o,c=function(){if(i._duration===0||a>l)return 1;var v=Math.trunc(a/o),g=a-v*o,m=Math.min(g/i._duration,1);return m===0&&a===i._duration?1:m},u=c(),h=this._easingFunction(u);if(this._updateProperties(this._object,this._valuesStart,this._valuesEnd,h),this._onUpdateCallback&&this._onUpdateCallback(this._object,u),this._duration===0||a>=this._duration)if(this._repeat>0){var f=Math.min(Math.trunc((a-this._duration)/o)+1,this._repeat);isFinite(this._repeat)&&(this._repeat-=f);for(s in this._valuesStartRepeat)!this._yoyo&&typeof this._valuesEnd[s]=="string"&&(this._valuesStartRepeat[s]=this._valuesStartRepeat[s]+parseFloat(this._valuesEnd[s])),this._yoyo&&this._swapEndStartRepeatValues(s),this._valuesStart[s]=this._valuesStartRepeat[s];return this._yoyo&&(this._reversed=!this._reversed),this._startTime+=o*f,this._onRepeatCallback&&this._onRepeatCallback(this._object),this._onEveryStartCallbackFired=!1,!0}else{this._onCompleteCallback&&this._onCompleteCallback(this._object);for(var d=0,_=this._chainedTweens.length;d<_;d++)this._chainedTweens[d].start(this._startTime+this._duration,!1);return this._isPlaying=!1,!1}return!0},n.prototype._updateProperties=function(e,t,i,r){for(var s in i)if(t[s]!==void 0){var a=t[s]||0,o=i[s],l=Array.isArray(e[s]),c=Array.isArray(o),u=!l&&c;u?e[s]=this._interpolationFunction(o,r):typeof o=="object"&&o?this._updateProperties(e[s],a,o,r):(o=this._handleRelativeValue(a,o),typeof o=="number"&&(e[s]=a+(o-a)*r))}},n.prototype._handleRelativeValue=function(e,t){return typeof t!="string"?t:t.charAt(0)==="+"||t.charAt(0)==="-"?e+parseFloat(t):parseFloat(t)},n.prototype._swapEndStartRepeatValues=function(e){var t=this._valuesStartRepeat[e],i=this._valuesEnd[e];typeof i=="string"?this._valuesStartRepeat[e]=this._valuesStartRepeat[e]+parseFloat(i):this._valuesStartRepeat[e]=this._valuesEnd[e],this._valuesEnd[e]=t},n.autoStartOnUpdate=!1,n}(),WR="25.0.0",$R=Sf.nextId,$i=Nh,XR=$i.getAll.bind($i),jR=$i.removeAll.bind($i),qR=$i.add.bind($i),KR=$i.remove.bind($i),YR=$i.update.bind($i),dc={Easing:Ea,Group:Fv,Interpolation:bs,now:ma,Sequence:Sf,nextId:$R,Tween:GR,VERSION:WR,getAll:XR,removeAll:jR,add:qR,remove:KR,update:YR};class ZR{constructor(e,t,i){this.threeScene=t,this.objects=e,this.cloneMaterials(),this.onComplete=i,this.clock=new Rv(!1),this.animations=[{key:"Shrink",from:1,to:0,start:0,duration:.5},{key:"Move_Up",from:0,to:1,start:.5,duration:.3},{key:"Open",from:0,to:1.05,start:.8,duration:.3},{key:"Unfold_AY",from:0,to:1,start:1.1,duration:.2,easing:"inOut"},{key:"Unfold_AY",from:1,to:0,start:1.3,duration:.2,easing:"inOut"},{key:"Unfold_AX",from:0,to:1,start:1.1,duration:.4},{key:"Unfold_BY",from:0,to:1,start:1.5,duration:.2,easing:"inOut"},{key:"Unfold_BY",from:1,to:0,start:1.7,duration:.2,easing:"inOut"},{key:"Unfold_BZ",from:0,to:1,start:1.5,duration:.4},{key:"Center_Paper",from:0,to:1.5,start:1.1,duration:.8}],this.totalDuration=1.8}cloneMaterials(){this.objects.forEach(e=>{e.material=e.material.clone()})}animate(){const e=this.clock.getElapsedTime();if(e>this.totalDuration){this.setMorpthTargetValue("Shrink",0),this.setMorpthTargetValue("Unfold_AY",0),this.setMorpthTargetValue("Unfold_AX",1),this.setMorpthTargetValue("Unfold_BY",.6),this.setMorpthTargetValue("Unfold_BZ",.7),this.setMorpthTargetValue("Center_Paper",1.35),this.threeScene.updateShadows(),this.onComplete(),this.clock.stop();return}this.animations.forEach(t=>{this.applyAnimation(t,e)}),this.threeScene.updateShadows(),requestAnimationFrame(this.animate.bind(this))}setMorpthTargetValue(e,t){this.objects.forEach(i=>{i.morphTargetDictionary&&i.morphTargetDictionary[e]!==void 0&&(i.morphTargetInfluences[i.morphTargetDictionary[e]]=t)})}applyAnimation(e,t){const i=t-e.start;if(i>=0&&i<=e.duration){const r=i/e.duration,s=e.easing==="inOut"?ln.smoothstep(r,0,1):r,a=ln.lerp(e.from,e.to,s);this.objects.forEach(o=>{o.morphTargetDictionary&&o.morphTargetDictionary[e.key]!==void 0&&(o.morphTargetInfluences[o.morphTargetDictionary[e.key]]=a)})}}start(e=null,t=null){this.onComplete=e||this.onComplete;const i=VR.hsl(Math.random()*360,.75,.5).hex();this.objects[1].material.color.set(i),this.zoomOut(2,t),this.clock.start(),requestAnimationFrame(this.animate.bind(this))}resetAnimations(){this.animations.forEach(e=>{const t=e.key==="Shrink"?1:0;this.objects.forEach(i=>{i.morphTargetDictionary&&i.morphTargetDictionary[e.key]!==void 0&&(i.morphTargetInfluences[i.morphTargetDictionary[e.key]]=t)})}),this.threeScene.updateShadows()}getCameraStartPos(){return this.capsuleCameraEndPos||(this.capsuleCameraEndPos=this.threeScene.capsuleCamera.position.clone()),this.capsuleCameraStartPos||(this.capsuleCameraStartPos=this.capsuleCameraEndPos.clone().add(new z(0,0,1))),this.capsuleCameraStartPos}zoomOut(e,t=null){this.getCameraStartPos(),t===null&&(t=(Math.random()<.5?-1:1)*(7*Math.PI/180));const i=0;this.threeScene.capsuleCamera.position.copy(this.capsuleCameraStartPos),this.threeScene.capsuleCamera.rotation.z=t;const r=new dc.Tween({zr:t,x:this.capsuleCameraStartPos.x,y:this.capsuleCameraStartPos.y,z:this.capsuleCameraStartPos.z}).to({zr:i,x:this.capsuleCameraEndPos.x,y:this.capsuleCameraEndPos.y,z:this.capsuleCameraEndPos.z},e*1e3).onUpdate(a=>{this.threeScene.capsuleCamera.position.set(a.x,a.y,a.z),this.threeScene.capsuleCamera.rotation.z=a.zr}).easing(dc.Easing.Cubic.Out).start(),s=()=>{requestAnimationFrame(s),r.update()};s()}}class QR{constructor(e,t,i,r,s){this.camera=e,this.targets=t,this.sweepCount=i,this.startScale=s,this.targets.sort(()=>Math.random()-.5),this.sweepLength=r*1e3,this.lastTargetIndex=-1,this.currentSweep=0,this.animating=!1,this.activeTweens=[]}start(e){this.onComplete=e,this.currentSweep=0,this.animating=!0,this.nextSweep(),this.animate()}getRandomTarget(){this.lastTargetIndex++,this.lastTargetIndex>=this.targets.length&&(this.lastTargetIndex=0,this.targets.sort(()=>Math.random()-.5));const e=this.targets[this.lastTargetIndex],t=Math.floor(Math.random()*e.children.length),i=e.children[t];return{target:e,child:i}}nextSweep(){if(this.currentSweep<this.sweepCount){const{target:e,child:t}=this.getRandomTarget(),i=new z;e.getWorldPosition(i);const r=new z;t.getWorldPosition(r);const s=new z().subVectors(i,r),a=new z().subVectors(i,s.multiplyScalar(this.startScale)),o=r;this.camera.position.copy(a),this.camera.lookAt(i);const l=this.camera.rotation.clone(),c=7,u=Math.random()>.5?l.z+ln.degToRad(c):l.z-ln.degToRad(c),h=new dc.Tween(this.camera.rotation).to({z:u},this.sweepLength).yoyo(!0).repeat(1),f=new dc.Tween(this.camera.position).to({x:o.x,y:o.y,z:o.z},this.sweepLength).onComplete(()=>{this.currentSweep++,this.nextSweep()});this.activeTweens.push(h,f),h.start(),f.start()}else this.animating=!1,this.activeTweens=[],this.onComplete&&this.onComplete()}animate(){const e=()=>{this.animating&&(requestAnimationFrame(e),this.activeTweens.forEach(t=>t.update()))};e()}}const kv="pullPanSettings_v1",pc=Object.freeze({mode1Strategy:"speed",panCount:2,cameraSpeed:3.8,distanceScaling:1,mode2Wiggle:.3,peakZoom:2.6,centerBias:1,rollJitter:7,rumbleStart:.63,rumbleEnd:.2,rumbleIntensity:1,snowStir:.04,dingTime:8.95}),Yl=Object.freeze({musicStart:.75,cameraStart:1.4,capsuleOpenAt:.8});function Bv(n=yn){return n.dingTime-(Yl.cameraStart-Yl.musicStart)-Yl.capsuleOpenAt}function JR(){try{const n=JSON.parse(localStorage.getItem(kv)||"{}"),e={};return Object.keys(pc).forEach(t=>{n[t]!==void 0&&typeof n[t]==typeof pc[t]&&(e[t]=n[t])}),e}catch{return{}}}const yn=yr({...pc,...JR()}),lo=yr({plan:null,table:null});ci(yn,n=>{try{localStorage.setItem(kv,JSON.stringify(n))}catch{}},{deep:!0});function eP(){Object.assign(yn,pc)}const ms=48,vg=400,tP=6,nP=.5,Ur=new z,Ol=new z,_g=new z,so=new Mn,Fl=new Mn,kl=new vt,ih=new Mn,Bl=new z(0,1,0),iP=new z(0,0,1),zl=new No,yg=n=>-(Math.cos(Math.PI*n)-1)/2,rh=n=>n[Math.floor(Math.random()*n.length)];class rP{constructor(e,t,i){this.threeScene=i.threeScene,this.camera=e,this.center=i.globeCenter.clone(),this.globeRadius=i.globeRadius,this.endPosition=i.endPosition.clone(),this.endRotation=i.endRotation.clone(),this.poses=[],t.forEach(r=>{const s=r.getWorldPosition(new z);r.children.forEach(a=>{this.poses.push({id:`${r.userData.name||r.name} / ${a.userData.name||a.name}`,target:r,lookAt:s,position:a.getWorldPosition(new z)})})}),this.endPose={id:"front (capsule camera)",target:null,lookAt:null,position:this.endPosition},this.pairLengthCache=new Map,this.cacheZoom=null,this.endRoll=0,this.animating=!1,this.plan=null,this.buildEndTable()}get peakRadius(){return yn.peakZoom*this.globeRadius}pathPosition(e,t,i,r,s=null){const a=s||this.makePanGeometry(e,t);so.copy(ih).slerp(a.swing,i),r.copy(a.dirA).applyQuaternion(so);const o=ln.lerp(a.rA,a.rB,i),l=Math.sin(Math.PI*i)**2,c=ln.lerp(o,a.peak,l);return r.multiplyScalar(c).add(this.center)}makePanGeometry(e,t){const i=new z().subVectors(e.position,this.center),r=new z().subVectors(t.position,this.center),s=i.length(),a=r.length();i.normalize(),r.normalize();const o=new Mn;i.dot(r)<-.999?o.setFromAxisAngle(Bl,Math.PI):o.setFromUnitVectors(i,r);const l=Math.max(this.peakRadius,s,a);return{dirA:i,dirB:r,rA:s,rB:a,swing:o,peak:l}}pathLength(e,t){const i=this.makePanGeometry(e,t),s=this.arcTable(e,t,i)[ms],a=this.makeSegment(this.baseNode(e),this.baseNode(t),0,1,0,0),o=a.relA.angleTo(a.relMid)+a.relMid.angleTo(a.relB);return s+o*nP*this.globeRadius}distanceWeight(e){const t=Math.max(e.distanceTo(this.center),.5*this.globeRadius);return Math.pow(2*this.globeRadius/t,yn.distanceScaling)}arcTable(e,t,i){const r=new Float64Array(ms+1);this.pathPosition(e,t,0,Ur,i);for(let s=1;s<=ms;s++)this.pathPosition(e,t,s/ms,Ol,i),_g.addVectors(Ur,Ol).multiplyScalar(.5),r[s]=r[s-1]+Ur.distanceTo(Ol)*this.distanceWeight(_g),Ur.copy(Ol);return r}arcToU(e,t){const i=e[ms];if(i<=1e-9)return t;const r=t*i;let s=1;for(;s<ms&&e[s]<r;)s++;const a=e[s]-e[s-1],o=a>1e-12?(r-e[s-1])/a:0;return(s-1+o)/ms}baseNode(e){return e===this.endPose?this.endNodeNoRoll||(this.endNodeNoRoll={pose:e,position:e.position,quaternion:new Mn().setFromEuler(this.endRotation)}):(e.baseNode||(e.baseNode=this.makeNode(e,0)),e.baseNode)}cacheKey(){return`${yn.peakZoom}|${yn.centerBias}|${yn.distanceScaling}`}checkCaches(){this.cacheZoom!==this.cacheKey()&&(this.pairLengthCache.clear(),this.buildEndTable())}pairLength(e,t){const i=`${e.id}|${t.id}`;return this.pairLengthCache.has(i)||this.pairLengthCache.set(i,this.pathLength(e,t)),this.pairLengthCache.get(i)}buildEndTable(){this.cacheZoom=this.cacheKey(),this.endTable=this.poses.map(e=>({pose:e,length:this.pathLength(e,this.endPose)})).sort((e,t)=>e.length-t.length),lo.table=this.endTable.map(e=>({id:e.pose.id,length:e.length}))}endLength(e){return this.endTable.find(t=>t.pose===e).length}makeNode(e,t=yn.rollJitter){const i=new Mn;kl.lookAt(e.position,e.lookAt,Bl),i.setFromRotationMatrix(kl);const r=ln.degToRad((Math.random()*2-1)*t);return i.multiply(Fl.setFromAxisAngle(iP,r)),{pose:e,position:e.position,quaternion:i}}makeEndNode(){return this.endRoll=(Math.random()<.5?-1:1)*ln.degToRad(7),zl.set(this.endRotation.x,this.endRotation.y,this.endRoll,this.endRotation.order),{pose:this.endPose,position:this.endPosition,quaternion:new Mn().setFromEuler(zl)}}pathOrientation(e,t,i,r){return this.radialFrame(e,t,i,r),t<.5?Fl.copy(e.relA).slerp(e.relMid,Math.sin(t*Math.PI)):Fl.copy(e.relMid).slerp(e.relB,1-Math.cos((t*2-1)*Math.PI/2)),r.multiply(Fl)}radialFrame(e,t,i,r){return so.copy(ih).slerp(e.geometry.swing,t),Ur.copy(e.up0).applyQuaternion(so),kl.lookAt(i,this.center,Ur),r.setFromRotationMatrix(kl)}randomChain(e){const t=[rh(this.poses)],i=new Set([t[0].target]);for(let r=0;r<e;r++){const s=t[t.length-1];let a=this.poses.filter(l=>l.target!==s.target&&!i.has(l.target));a.length===0&&(a=this.poses.filter(l=>l.target!==s.target));const o=rh(a);t.push(o),i.add(o.target)}return t}measureChain(e){const t=[];for(let s=0;s<e.length-1;s++)t.push(this.pairLength(e[s],e[s+1]));const i=this.endLength(e[e.length-1]),r=t.reduce((s,a)=>s+a,0);return{chain:e,mode1Lengths:t,mode1Total:r,mode2Length:i}}makePlan(){this.checkCaches();const e=yn,t=Bv(e);let i=null,r,s="";if(e.mode1Strategy==="count"){let u=null;for(let h=0;h<24;h++){const f=this.measureChain(this.randomChain(Math.max(0,Math.round(e.panCount))));f.speed=(f.mode1Total+f.mode2Length)/t,f.score=Math.abs(Math.log(f.speed/e.cameraSpeed)),(!u||f.score<u.score)&&(u=f)}i=u,r=i.speed,s=`fixed ${i.mode1Lengths.length} pans, solved speed ${i.speed.toFixed(2)}`}else{const u=e.cameraSpeed,h=e.mode2Wiggle,f=[];let d=null;for(let _=0;_<vg;_++){const v=1+Math.floor(Math.random()*tP),g=this.measureChain(this.randomChain(v)),m=g.mode1Total/u,P=t-m;if(P<=.05)continue;g.mode2Factor=g.mode2Length/u/P,g.mode2Time=P,g.mode2Factor>=1-h&&g.mode2Factor<=1+h&&f.push(g);const M=Math.abs(Math.log(g.mode2Factor));(!d||M<d.score)&&(g.score=M,d=g)}if(f.length){const _=f.filter(v=>Math.abs(v.mode2Factor-1)<=h/2);i=rh(_.length?_:f),s=`${f.length}/${vg} random plans fit`}else if(d)i=d,s=`nothing fit the wiggle room, mode 2 forced to ${(d.mode2Factor*100).toFixed(0)}% speed`;else{i=this.measureChain(this.randomChain(1));const _=(i.mode1Total+i.mode2Length)/t;i.mode2Factor=_/u,s=`speed too slow for even one pan, ran everything at ${_.toFixed(2)}`,r=_}r===void 0&&(r=u,u*i.mode2Factor)}const a=i.chain.map(u=>this.makeNode(u));a.push(this.makeEndNode());const o=[];let l=0;for(let u=0;u<a.length-1;u++){const h=u===a.length-2,f=h?i.mode2Length:i.mode1Lengths[u],d=h?t-l:f/r;o.push(this.makeSegment(a[u],a[u+1],l,d,f,h?2:1)),l+=d}const c={budget:t,strategy:e.mode1Strategy,mode1Speed:r,mode2Speed:o[o.length-1].length/o[o.length-1].duration,note:s,segments:o};return lo.plan={budget:t,note:s,mode1Speed:r,mode2Speed:c.mode2Speed,segments:o.map(u=>({mode:u.mode,from:u.a.pose.id,to:u.b.pose.id,length:u.length,start:u.start,duration:u.duration}))},c}makeSegment(e,t,i,r,s,a){const o=this.makePanGeometry(e,t),l={a:e,b:t,start:i,duration:r,length:s,mode:a,geometry:o};a!==0&&(l.arc=this.arcTable(e,t,o)),l.up0=Bl.clone().addScaledVector(o.dirA,-Bl.dot(o.dirA)),l.up0.lengthSq()<1e-6&&l.up0.set(0,0,-1).addScaledVector(o.dirA,- -o.dirA.z),l.up0.normalize();const c=new Mn;return l.relA=this.radialFrame(l,0,e.position,c).clone().invert().multiply(e.quaternion),l.relB=this.radialFrame(l,1,t.position,c).clone().invert().multiply(t.quaternion),l.relMid=l.relA.clone().slerp(l.relB,.5).slerp(ih,yn.centerBias),l}start(e){this.onComplete=e,this.plan=this.makePlan(),this.animating=!0,this.startTime=performance.now(),this.applyTime(0),this.animate(),this.startRumble()}startRumble(){if(!this.threeScene)return;const e=this.plan.segments[this.plan.segments.length-1],t=e.start+ln.clamp(yn.rumbleStart,0,1)*e.duration,i=this.plan.budget+Yl.capsuleOpenAt+yn.rumbleEnd;if(this.plan.rumble={from:t,to:i},lo.plan&&(lo.plan.rumble={from:t,to:i}),i-t<.05){this.threeScene.cameraShake=null;return}const r=Array.from({length:6},()=>Math.random()*Math.PI*2),s=this.startTime,a=o=>{const l=(performance.now()-s)/1e3;if(l>=i)return!1;if(l<t)return!0;const c=(l-t)/(i-t),u=ln.smoothstep(Math.min(c,1-c)*2,0,1);return this.applyRumble(o,l,u*yn.rumbleIntensity,r),this.threeScene.particleSystem&&yn.snowStir>0&&this.threeScene.particleSystem.stirUpParticles(u*yn.rumbleIntensity*yn.snowStir),!0};this.threeScene.cameraShake=a}animate(){const e=()=>{if(!this.animating)return;const t=(performance.now()-this.startTime)/1e3;if(t>=this.plan.budget){this.finish();return}this.applyTime(t),requestAnimationFrame(e)};requestAnimationFrame(e)}applyTime(e){const t=this.plan.segments;let i=t.find(a=>e<a.start+a.duration)||t[t.length-1];const r=ln.clamp((e-i.start)/i.duration,0,1),s=i.arc?this.arcToU(i.arc,yg(r)):yg(r);this.pathPosition(i.a,i.b,s,this.camera.position,i.geometry),this.pathOrientation(i,s,this.camera.position,this.camera.quaternion)}applyRumble(e,t,i,r){if(i<=0)return;const s=(l,c,u,h)=>.6*Math.sin(t*Math.PI*2*l+u)+.4*Math.sin(t*Math.PI*2*c+h),a=.04*this.globeRadius*i,o=ln.degToRad(1.2)*i;Ur.set(s(13,29,r[0],r[1]),s(17,31,r[2],r[3]),0).multiplyScalar(a).applyQuaternion(e.quaternion),e.position.add(Ur),zl.set(s(11,23,r[4],r[0])*o,s(14,27,r[5],r[2])*o,s(9,19,r[1],r[3])*o*.5),e.quaternion.multiply(so.setFromEuler(zl))}finish(){this.animating=!1;const e=this.plan.segments[this.plan.segments.length-1];this.camera.position.copy(e.b.position),this.camera.quaternion.copy(e.b.quaternion),this.onComplete&&this.onComplete()}stop(){this.animating=!1,this.threeScene&&(this.threeScene.cameraShake=null)}}const sP=[{name:"Cookie",icon:"2024/01_cookie.png",object:"Cookie"},{name:"Front",icon:"2024/12_front.png",object:"FrontKitteh"},{name:"Chimney",icon:"2024/02_chimney.png",object:"ChimneyKitteh"},{name:"Trash",icon:"2024/03_trash.png",object:"TrashKitteh"},{name:"Fence",icon:"2024/04_fence.png",object:"FenceKitteh"},{name:"Window",icon:"2024/05_window.png",object:"WindowKitteh"},{name:"Ladder",icon:"2024/06_ladder.png",object:"LadderKitteh"},{name:"Truck",icon:"2024/07_truck.png",object:"TruckKitteh"},{name:"Front Door",icon:"2024/08_front_door.png",object:"FrontDoorKitteh"},{name:"Upper Tree Kitteh",icon:"2024/09_tree_upper.png",object:"TopTreeKitteh"},{name:"Under Tree Kitteh",icon:"2024/10_tree_lower.png",object:"UnderTreeKitteh"},{name:"Mailbox",icon:"2024/11_mailbox.png",object:"MailKitteh"}],aP=[{name:"Cookie",icon:"2025/01_cookie.png",object:"Cookie"},{name:"Bushes",icon:"2025/02_bushes.png",object:"FrontKitteh"},{name:"Vents",icon:"2025/03_vents.png",object:"ChimneyKitteh"},{name:"Trash",icon:"2025/04_trash.png",object:"TrashKitteh"},{name:"Employee",icon:"2025/05_employee.png",object:"FenceKitteh"},{name:"Front",icon:"2025/06_front.png",object:"WindowKitteh"},{name:"Dumpster",icon:"2025/07_dumpster.png",object:"LadderKitteh"},{name:"Car",icon:"2025/08_car.png",object:"TruckKitteh"},{name:"Tractor Beam",icon:"2025/09_tractor.png",object:"FrontDoorKitteh"},{name:"Lounge",icon:"2025/10_lounge.png",object:"TopTreeKitteh"},{name:"Menu",icon:"2025/11_menu.png",object:"UnderTreeKitteh"},{name:"Trash 2",icon:"2025/12_trash2.png",object:"MailKitteh"}],oP=[{name:"Cookie Cat",icon:"2026/01_cookie.png",object:"Cookie"},{name:"Understairs Cat",icon:"2026/02_understairs.png",object:"WindowKitteh"},{name:"Trash Kitty",icon:"2026/03_trash.png",object:"ChimneyKitteh"},{name:"Scooter Kitty",icon:"2026/04_scooter.png",object:"MailKitteh"},{name:"Rear Door Kitty",icon:"2026/05_rear_door.png",object:"FrontDoorKitteh"},{name:"AC Cat",icon:"2026/06_ac.png",object:"TruckKitteh"},{name:"Crate Cat",icon:"2026/07_crate.png",object:"TrashKitteh"},{name:"Telephone Pole Cat",icon:"2026/08_telephone_pole.png",object:"LadderKitteh"},{name:"Sign Kitty",icon:"2026/09_sign.png",object:"TopTreeKitteh"},{name:"Awning Cat",icon:"2026/10_awning.png",object:"FrontKitteh"},{name:"Attic Cat",icon:"2026/11_attic.png",object:"FenceKitteh"},{name:"Peewee Kitty",icon:"2026/12_peewee.png",object:"PeeweeKitteh"},{name:"Rider Kitty",icon:"2026/13_rider.png",object:"RiderKitteh"},{name:"Wire Kitty",icon:"2026/14_wire.png",object:"WireKitteh"},{name:"Awning Kitty",icon:"2026/15_awning2.png",object:"AwningKitteh2"},{name:"Front Table Cat",icon:"2026/16_front_table.png",object:"FrontTableKitteh"},{name:"Milk Crate Cat",icon:"2026/17_milk_crate.png",object:"MilkCrateKitteh"},{name:"Rear Window Cat",icon:"2026/18_rear_window.png",object:"RearWindowKitteh2"},{name:"Aurelinaut Kitty",icon:"2026/19_aurelinaut.png",object:"AurelinautKitteh"},{name:"Aurelinaut Lap Kitty",icon:"2026/20_aurelinaut_lap.png",object:"AurelinautLapKitteh"},{name:"Mohawk Kitty",icon:"2026/21_mohawk.png",object:"MohawkKitteh"}],Ri={2024:{year:"2024",model:"snow_globe_scene_2024.glb",pullMusic:"zbot_gatcha.mp3",bgmMusic:"zbot_theme.mp3",background:{gradient:"linear-gradient(180deg, #4E2A77 0%, #1A1A3A 100%)",image:"reli_xmas_bg_pattern.png",color:"#4E2A77"},pullCount:2,cats:sP,clickThrough:["#GlobeGlass","#WindShield"],quotes:[{from:"Orokro",text:"The scuff in this xMas gatcha is real"},{from:"Orokro",text:"Last rizzmas I gave you my Gyatt. This rizzmas ILL FN DO IT AGAIN"},{from:"Cookie",text:"Meowy Christmas!"},{from:"Cookie",text:"Feed me mother!"},{from:"Orokro",text:"I herd u liek snow globes. Merry Crimmas!",force_first:!0},{from:"Don",text:"Imperial Units"},{from:"Don",text:"What the fuck is a kilometer"},{from:"Don",text:`"I'm just a little catboy" ~Reli in cosplay at AWA" - Lucina`},{from:"Araziel",text:`"It's jiggling because it's a fake chest" Said by Reli`},{from:"Araziel",text:'"I am 1.03125 Relis tall on a Tuesday” -Drewus Maximus'},{from:"Araziel",text:'"Imagine being an alien residing in the land of horny measurements and not being allowed to be sekushii"'},{from:"Araziel",text:"Women love me, Fish fear me, Childe wants me"},{from:"Araziel",text:"Wow Aurelia encourages unsafe driving smh my head"},{from:"Araziel",text:"Assiopeia should be the NSFW tag"},{from:"Rennova",text:"I first followed you on Christmas day a year ago, and do not regret it. Thanks for this past year, Aurelia. Hope to get to know you more in the future."},{from:"Rennova",text:"Have a cosmic Christmas!"},{from:"Fiend",text:"Stopped binging alcohol to watch the Space Lady"},{from:"Fiend",text:"The V-Moe girls distracted me long enough for the Dunkin Donuts employee I was holding at gun point to run away"},{from:"Lotus the Ghost",text:"Merry Christmas Reli! I hope you're able to reach your goals and have fun in the new year!"},{from:"Lotus the Ghost",text:"help i'm stuck in a website"},{from:"Zach M",text:"Happy Holidays Aurelia, I just wanted to use this opportunity to say thank you for being your: awesome, funny, lighthearted, sometimes lewd, always crazy, kind, incredible costume-making, amazing, self. I’m so glad to have discovered you, and look forward to giving you my continued support. Happy holidays!!! P.S. Don’t tell Allen, but you’re actually my number one favorite twerking alien."},{from:"Zach M",text:"Aurelia, My last two brain cells were so busy competing for third place that they both came in fourth, trying to write this message; Anyways………..HERES TO CELEBRATING SOME HAPPY HOLIDAYS AND TO MANY MORE!!!!! 🍺"},{from:"Drewus Maximus",text:"MERRY CHRISTMAS TO OUR BESTEST IDOL ALIEN! Hope you have a nice holiday and all your dreams come true next year 💜"},{from:"Drewus Maximus",text:"Skibidi Reli in Fortnite"},{from:"Drewus Maximus",text:"cookie when she heard what Santa eats"},{from:"Wooderson",text:'“I love chicken katsu, on a bed of rice, that shit slaps my nuts." -Aurelia Cassiopeia, 2024'},{from:"Wooderson",text:"Merry Christmas to the greatest space alien, idol, maid(failure)"},{from:"Abysmal",text:"Reliiiiii!! While I haven't been here long, it's been extremely entertaining watching you and your community grow. Anytime I catch you or a VOD I know I'm in for a good laugh and a great time. Thanks for sharing that golden personality with us! ✌️😁 I'll always be wishing you the best!"},{from:"TomtheIronMan",text:"“Oh man, I’m gonna be #FreakinIt” - every time playing RE2"},{from:"TomtheIronMan",text:'"All my cards are ASS"'},{from:"ZbotZero",text:"I like porple"},{from:"ZbotZero",text:"“She’s gonna cry happy again”"},{from:"ZbotZero",text:"We pulling out the big tears every time"},{from:"Lethia",text:"Dear Aurelia, THANK YOU FOR BEING SUCH A FANTASTIC GENMATE!!! You are so freaking talented, and I am floored by both the caliber of your content and how many talents you have. Singing? ✅  Sewing? ✅ Being V-Moe's lil freak? ✅ ✅ ✅  I could not imagine Moe-Kyun without you my dear alien. HERE'S TO MORE SHENANIGANS YIPPEE!!!! 🥳 🥳"},{from:"Lethia",text:"What's an alien's favorite holiday treat? Hot cocoa with martian-mellows!!! 👽 ☕"}]},2025:{year:"2025",model:"snow_globe_scene_2025.glb",pullMusic:"zbot_gatcha_2025.mp3",bgmMusic:"zbot_theme_2025.mp3",background:{gradient:"linear-gradient(180deg,rgb(184, 236, 63) 0%,rgb(8, 56, 22) 100%)",image:"reli_xmas_bg_pattern.png",color:"#D35400"},pullCount:10,cats:aP,clickThrough:["#GlobeGlass","#WindShield","material:TractorBeam"],quotes:[{from:"Orokro",text:"Did you PAY for all that Taco Bell though?",force_first:!0},{from:"Orokro",text:"Let me teach you about the Earth tradition of The mistletoe"},{from:"Fiend",text:"Merry Chrimbo space critter! Thanks for making a community of awesome people and giving us laughs. Everyday is Christmas with you around!"},{from:"Pan",text:"No matter how hard your life is, stay alive."},{from:"Baku",text:"SPAAAAAAACCCCCCEEEEE"},{from:"Loto",text:"Big Bodacious Bonkers"},{from:"Loto",text:"IBARK BARK BARK BARK BARK 🧎‍♀️"},{from:"Alba",text:"Results unclear, pull again later."},{from:"Araziel",text:"Ant Queen sends her regards and hopes you'll go become her toy soon ♥"},{from:"Araziel",text:"I hope my favorite nighttime host has an 👍Umazing! holiday season and 2026. 💜gs"},{from:"Q",text:"Feliz Navidad Reli~! You're an everlasting sunshine in this community and im so happy i can call you a friend. I can't wait to see how much further you go and what new things await next year~! <3"},{from:"Mar",text:"Merry Christmas! Wishing y'all happy holidays and looking forward to all the fun we'll have in 2026! ☆*:;;;:*Ｍｅｒｒｙヽ(*ﾟ∀ﾟ)人(ﾟ∀ﾟ*)ﾉＸ’ｍａｓ*:;;;:*☆"},{from:"ayoubmd18",text:"the silliest alien shall takeover the world this crimmas!!!"},{from:"andrew688k",text:'"AW SHART"'},{from:"andrew688k",text:`"Don't worry kitten, daddy will get your stuffy kitten"`},{from:"Allen's alien lawyer",text:"Allen is currently seeking legal counsel about the work injury in his lower back..."},{from:"Peewee",text:"where are my balls mother"},{from:"andrew688k",text:`"I'm sorry I'll go to bed right now!"- Reli (Hour 2 of a 5 Hour stream)`},{from:"n/a",text:'"Is it Ball shaver or balls haver?"'},{from:"Anonymous Cow",text:'"IM NOT A COW FUCKER"'},{from:"ballshaver",text:"merry chrimbus! may you guys' christmas toxic mpreg yaoi be juicy and your taco bell bags heavy! "},{from:"Orokro",text:`Steam Key for Shashingo: EG2LT-T7L32-4DI2I
`}]},2026:{year:"2026",model:"snow_globe_scene_2026.glb",pullMusic:"zbot_gatcha_2026.mp3",bgmMusic:"zbot_theme_2026.mp3",background:{gradient:"linear-gradient(180deg, #FFD8BE 0%, #E8866A 100%)",image:"reli_xmas_bg_pattern.png",color:"#FFB894"},pullCount:10,pullAnimation:"pans",cats:oP,clickThrough:["#GlobeGlass","#attic_vent"],quotes:[{from:"Seira",text:"Bakushin cover when (:3"},{from:"Seira",text:"Thank you for all the wonderful streams this year, Reli!"},{from:"lethia_live",text:"MURY KRIMIS WIFE MUAH MUAH MUAH!!! It has been such a joy getting to grow the cafe with you, and I can't wait to see what next year brings! Love you lots Reli!! 💜"},{from:"Altarix",text:'"I did go in raw" - in the discord server main channel'},{from:"Altarix",text:"Gimmie dem Titties"},{from:"Altarix",text:"My wish is for Reli to get all the gacha luck she needs for her pulls (She needs it)"},{from:"Zach Matts",text:"May you spend the holidays doing the things you love with the people you love"},{from:"Zach Matts",text:"Keep being a source of light and good in the world as the amazing star and  idol that i know you are"},{from:"Zach Matts",text:"May the community keep growing as more people learn of how great and fun you are"},{from:"Zach Matts",text:"May we be able to celebrate the holidays and such for many years to come!!!"},{from:"Zach Matts",text:"Keep flying high Aurelicopter Crashopeia"},{from:"Zach Matts",text:"Keep being the Gamba Queen we know you are Aurulettia Casinopeia"},{from:"Fuwa",text:"2 billion copies of yaoi"},{from:"Fuwa",text:"I’m gonna blow up and act like I don’t know nobody"},{from:"Fuwa",text:"I HOPE YOU FEEL SO HOLLY AND JOLLY RN"},{from:"Loto",text:"Merry Christmas Reli!"},{from:"Loto",text:"Merry Christmas to the rest of the Aurelinauts!"},{from:"Loto",text:"Cheers to another fun year!"},{from:"Some freak who likes maids",text:"A job"},{from:"Some freak who likes maids",text:"Money for signed chekis"},{from:"Some freak who likes maids",text:"For Reli to have a nice Crimmas"},{from:"Loto",text:"My regulars, you gotta request other maids and throw the games so I always win"},{from:"nicobaka",text:"the Xmas summer"},{from:"nicobaka",text:"the fireworks"},{from:"nicobaka",text:"food and fresh drinks"},{from:"lidurts",text:"bitchs like cannons"},{from:"lidurts",text:"Ave Dominus"},{from:"lidurts",text:"a cat drawing"},{from:"Loto",text:"Wet! It's so wet! Stop being wet!"},{from:"Zach",text:"I'd never ship Lightning McQueen and Tow Mater, that's just not my cup of tea"},{from:"RennovaMOCs",text:"I wish to be able to meet you at a convention at some point."},{from:"RennovaMOCs",text:'"I want a space blaster!"'},{from:"RennovaMOCs",text:"The fact that I came across you on Christmas 2 years ago."},{from:"Thunderslap21",text:"Life can be dream"},{from:"Thunderslap21",text:"Country girls make do"},{from:"Thunderslap21",text:"Here's to wishing you and all of vmoe a great 2027 full of fun memories!!!"},{from:"ZbotZero",text:`"You miss every shot you don't take, so keep shooting for the stars."`},{from:"ZbotZero",text:"If I had a nickel for every time I made BGM for this bit, I'd have 3 nickels. Which isn't much, but it's pretty nice I've done it that many times."},{from:"ZbotZero",text:"I RETCONNED THE AURELIA MOTIF, IT'S CANNON NOW!"},{from:"anonymous",text:"Dandruff isn't meant to be green, is it?... Oh wait, I know why-"},{from:"anonymous",text:"Baja Blast? more like Baja Blasting Deez Nuts."},{from:"anonymous",text:"Did you remember to feed Cookie today?"},{from:"Loto",text:"Ow! That was my butt! ....Why does it go to my butt? ....DON'T TOUCH MY BUTT!"},{from:"Natsu",text:"Wishing you health and happiness always~ 🌺"},{from:"Natsu",text:"2027 is the year of THINGS and I'm so exciteddddd 🤩"},{from:"Natsu",text:'One time you screamed "MY RED BALLS" during a Kingdom Hearts stream and that really stuck with me. 🔴'},{from:"Alba",text:"Happy Crimmas to Reli and The Aurelinauts. If Reli celebrates christmas does that mean that theres a space jesus?"},{from:"Alba",text:`*After dying and getting knocked into lava by a falling zombie ambush, right after she threated another zombie with her sword* "Oh my god I'm going to fucking explode" - 2026/01/30 -【 Minecraft】 I've got that dog in me and it wants to mine and craft`},{from:"Alba",text:`"Why do i have streamer mode on? Oh, because I'm streaming" - 2026/12/13 -【Handcam】 Cheki Deco for the V-Moe Giveaway!`},{from:"Alba",text:'"Where did my iron golems go?" - 2026/07/07 - 【V-Moe Minecraft SMP Adventure: Day 4】 We must venture forth!!! To the unknown!!! ⚔️'},{from:"Alba",text:`"Someone's scared bitch! Get in the pool!" *Shoves a guy off a diving board and launches him headfirst into the edge of a pool"  - 2026/09/07 - 【Waterpark Simulator】 We're totally gonna run a good and honest waterpark trust`},{from:"einiota",text:"Christmas is the season of giving. But you don’t have to take everything to heart. Just because someone hurls an insult at you, it doesn’t mean you have to accept it or carry it around with you."},{from:"einiota",text:"I wish you to stay in good health and lively"},{from:"einiota",text:"Jolly Christmas and Time with loved ones"},{from:"andrew688k",text:"Thanks for a great year reli!!!! You've worked so hard this year, so YOU have some good rest and good sleep and good food Oughhhh"},{from:"andrew688k",text:"Second 3D concert PLEASE I wanna be there for one im on my knees"},{from:"andrew688k",text:"Hi there have you met this brand new vtuber Kora Aurora (0 connection to another kora btw)"},{from:"Koihai",text:"reli happiness 5ever"},{from:"Jehemoth",text:"Whoops! Bad Gacha roll. Fight 1 small dog sized mosquito or 100 regular sized mosquitos!"},{from:"Jehemoth",text:"I wish I could have 1 million dollars!!"},{from:"nothing206-i3v",text:"i only been with the community   for almost mouth and its been fun too watch your Kingdom Hearts  play through and your streams have been fun too watch and they make my day when  I'm feeling down and this community   have made feel like home so thank you and i  hope too be here for more fun"},{from:"nothing206-i3v",text:'That was too close. You were almost a Jill sandwich." from Resident Evi'},{from:"nothing206-i3v",text:`"I'm going to be a one-man cheeseburger apocalypse." — Coach, Left 4 Dead 2`},{from:"orokro",text:"Moewy Crimmus! Another year, another snow globe!!",force_first:!0},{from:"orokro",text:"Steam Key (Scrambled, Real one in Discord) 3MGMQ-QZFBG-KQYPK"},{from:"orokro",text:"Stay strong, Gacha's strongest soldier"},{from:"Eduji",text:"Aw beans"},{from:"Eduji",text:"*Reli-mobile noises*"},{from:"Eduji",text:"Aristotle Constantinople"},{from:"Araziel",text:"For you to keep reaching and shining on the best stages!"},{from:"Araziel",text:"For Ant Queen to catch and play with you~"},{from:"Araziel",text:"For you to keep being the cutest greatest alien idol 💜 gs"},{from:"Melody",text:"It's been wonderful meeting you and the aurelinauts! I wish for more V-Moe concerts in 2027!"},{from:"Axel MF Crank",text:"For crimmis i wish really bad for auwelia to have a sucessful year with all her endeavors and make a santas bag full of MONEY"},{from:"Axel MF Crank",text:"i love u"},{from:"Axel MF Crank",text:"im also in ur walls and will get you"}]}},Cn=class Cn{constructor(e,t,i,r){this.scene=e,this.toastManager=t,this.modalManager=i,this.bgmPlayer=r,this.heySound=new Audio("assets/sfx/hey.mp3"),this.yaySound=new Audio("assets/sfx/yay.mp3"),this.gatchaWoosh=new Audio("assets/sfx/gatcha_woosh.mp3"),this.woosh=new Audio("assets/sfx/unwrap.mp3"),this.mode=ct(Cn.MODE.LOADING),this.foundCats=tl([]),this.gatchaQuotesSeen=tl([]),this.catsMenuOpen=ct(!1),this.gatchaMenuOpen=ct(!1),this.allCatsFound=ct(!1),this.allGatchaQuotesFound=ct(!1),this.catsMenuCount=ct(0),this.gatchaMenuCount=ct(0),this.gatchaPulls=ct(0),this.gatchaUnlocked=ct(!1),this.doingPull=ct(!1),this.hideUI=ct(!1),this.doingPullCameraAnimation=ct(!1),this.doingCapsuleAnimation=ct(!1),this.pickedQuote=tl(null),this.pickedQuotes=tl([]),this.pullSize=ct(1);const a=new URLSearchParams(window.location.search).get("year");let o="2026";a&&Ri[a]&&(o=a),this.currentLevelKey=ct(o),this.currentLevelData=Ht(()=>Ri[this.currentLevelKey.value]),this.isTransitioning=ct(!1),this.loadLevel(this.currentLevelKey.value)}async loadLevel(e){const t=this.mode.value===Cn.MODE.LOADING;this.currentLevelKey.value=e;const i=Ri[e];this.bgmPlayer&&i.pullMusic&&this.bgmPlayer.setGatchaTrack(`assets/sfx/${i.pullMusic}`),this.bgmPlayer&&i.bgmMusic&&this.bgmPlayer.setBGMTrack(`assets/sfx/${i.bgmMusic}`),this.initGameData(i),await this.scene.loadLevel(i.model),this.beginGame(!t)}switchLevel(e){if(this.isTransitioning.value||e===this.currentLevelKey.value)return;this.isTransitioning.value=!0;const t=new URL(window.location);t.searchParams.set("year",e),window.history.pushState({},"",t),setTimeout(async()=>{await this.loadLevel(e),setTimeout(()=>{this.isTransitioning.value=!1},500)},1e3)}initGameData(e){this.foundCats.value=e.cats.map((i,r)=>({...i,id:`cat_${r}`,found:!1}));let t=e.quotes.map((i,r)=>({...i,id:`quote_${r}`,found:!1}));t=t.sort(()=>Math.random()-.5),this.gatchaQuotesSeen.value=t,this.allCatsFound.value=!1,this.allGatchaQuotesFound.value=!1,this.catsMenuCount.value=0,this.gatchaMenuCount.value=0,this.gatchaPulls.value=0,this.gatchaUnlocked.value=!1,this.doingPull.value=!1}playSound(e){this.bgmPlayer&&this.bgmPlayer.playSFX(e)}beginGame(e=!1){this.presentUnboxing&&(this.presentUnboxing.destroy(),this.presentUnboxing=null),this.buildKittehRaycaster();const t=this.scene.$("#Capsule");t&&(this.capsuleAnimator=new ZR(t.children,this.scene,()=>{}));const i=Ri[this.currentLevelKey.value];if(i.pullAnimation==="pans"&&this.capsuleAnimator){const r=this.scene.$("#GlobeGlass"),s=r.getWorldPosition(new z),a=new yi().setFromObject(r).getSize(new z).x/2;this.pullCameraAnimator=new rP(this.scene.pullCamera,this.scene.$(".f_targ"),{globeCenter:s,globeRadius:a,endPosition:this.capsuleAnimator.getCameraStartPos(),endRotation:this.scene.capsuleCamera.rotation,threeScene:this.scene})}else this.pullCameraAnimator=new QR(this.scene.pullCamera,this.scene.$(".f_targ"),i.pullCount,.75,1.2);if(e){console.log("Skipping Unboxing"),this.mode.value=Cn.MODE.PLAYING;const r=this.scene.$("#GiftBox");r&&(r.visible=!1),this.scene.updateShadows(),this.scene.particleSystem&&this.scene.particleSystem.stirUpParticles(.5)}else{console.log("First Load Unboxing"),this.mode.value=Cn.MODE.UNPACKING;const r=this.scene.$("#GiftBox");r?(r.visible=!0,this.scene.updateShadows(),this.presentUnboxing=new FR(r.children,this.scene,this.bgmPlayer,()=>{this.mode.value=Cn.MODE.PLAYING,this.scene.particleSystem.stirUpParticles(.2),r.visible=!1,this.scene.updateShadows(),this.playSound(this.heySound),this.modalManager.showModal("Find some hidden kitties!","Hey You!")})):(console.warn("No #GiftBox found."),this.mode.value=Cn.MODE.PLAYING),this.playSound(this.heySound),this.modalManager.showModal("Click the present to unwrap it!","Hey You!")}this.isTransitioning.value=!1}buildKittehRaycaster(){this.catRaycaster&&this.catRaycaster.destroy(),this.catRaycaster=new Ov(this.scene);const e=[...this.scene.$(".cat")];this.catRaycaster.setFilter(e),this.catRaycaster.setOcclusion(this.currentLevelData.value.clickThrough),this.catRaycaster.onHit(t=>{if(this.mode.value!==Cn.MODE.PLAYING||this.doingPull.value)return;let i=t.object.userData.name;for(;!i&&(t.object=t.object.parent,i=t.object.userData.name,!!t.object.parent););i&&(i=i.split(" ")[0].replace("#","").toLowerCase(),this.currentLevelData.value.cats.find(s=>s.object.toLowerCase()===i)&&this.findCat(i))})}showMenu(e){if(this.playSound(this.woosh),e===Cn.MENU.CATS&&this.catsMenuOpen.value){this.catsMenuOpen.value=!1;return}if(e===Cn.MENU.GATCHA&&this.gatchaMenuOpen.value){this.gatchaMenuOpen.value=!1;return}(this.catsMenuOpen.value||this.gatchaMenuOpen.value)&&(this.catsMenuOpen.value=!1,this.gatchaMenuOpen.value=!1),e===Cn.MENU.CATS?(this.catsMenuOpen.value=!0,this.catsMenuCount.value=0):e===Cn.MENU.GATCHA&&(this.gatchaMenuOpen.value=!0,this.gatchaMenuCount.value=0)}findCat(e){e=e.split(" ")[0].replace("#","").toLowerCase();const t=this.foundCats.value,i=t.find(l=>l.object.toLowerCase()===e);if(i.found)return;i.found=!0,this.foundCats.value=[...t],this.allCatsFound.value=t.every(l=>l.found),this.catsMenuOpen.value===!1&&this.catsMenuCount.value++,this.playSound("assets/sfx/meow.mp3");const r=Ri[this.currentLevelKey.value].quotes.length,s=Math.max(12,Ri[this.currentLevelKey.value].cats.length);let a=Math.floor(r/s);if(this.gatchaPulls.value+=a,this.gatchaUnlocked.value=!0,this.allCatsFound.value){this.playSound(this.yaySound),this.modalManager.showModal("You found all the kittehs!","Congratulations!");const c=this.gatchaQuotesSeen.value.filter(u=>!u.found);a=c.length-this.gatchaPulls.value,c.length>this.gatchaPulls.value&&(this.gatchaPulls.value=c.length)}const o=/(cat|kitty|kitteh|kitten)$/i.test(i.name)?i.name:`${i.name} Kitteh`;this.toastManager.showToastMsg(`You found ${o}!`,`+${a} Gatcha Pulls!`),this.allGatchaQuotesFound.value&&(this.gatchaPulls.value=0)}unseenQuoteCount(){return this.gatchaQuotesSeen.value.filter(e=>!e.found).length}canMultiPull(){const e=Cn.MULTI_PULL_SIZE;return this.gatchaPulls.value>=e&&this.unseenQuoteCount()>=e}doPull(e=1){this.doingPull.value||(e=Math.min(e,this.gatchaPulls.value,Math.max(1,this.unseenQuoteCount())),!(e<1)&&(this.playSound(this.gatchaWoosh),this.gatchaPulls.value-=e,this.pullSize.value=e,this.doingPull.value=!0,setTimeout(()=>{this.bgmPlayer.playGatchaTheme()},750),setTimeout(()=>{this.hideUI.value=!0},1e3),setTimeout(()=>{this.doingPullCameraAnimation.value=!0,this.scene.setCamera(this.scene.pullCamera),this.pullCameraAnimator.start(()=>{this.doingPullCameraAnimation.value=!1,this.scene.setCamera(this.scene.capsuleCamera),this.doingCapsuleAnimation.value=!0,this.capsuleAnimator.start(()=>{this.doingCapsuleAnimation.value=!1,this.pickRandomQuotes(this.pullSize.value)},this.pullCameraAnimator.endRoll??null)})},1400)))}debugAddPulls(e=1){this.gatchaPulls.value+=e,this.gatchaUnlocked.value=!0}pickRandomQuote(){const e=this.gatchaQuotesSeen.value;let t=e.find(i=>i.force_first&&!i.found);if(!t){const i=e.filter(r=>!r.found);t=i[Math.floor(Math.random()*i.length)]}return t?(t.found=!0,this.gatchaMenuOpen.value===!1&&this.gatchaMenuCount.value++,t):null}pickRandomQuotes(e=1){const t=this.gatchaQuotesSeen.value,i=[];for(let r=0;r<e;r++){const s=this.pickRandomQuote();if(!s)break;i.push(s)}i.length!==0&&(this.gatchaQuotesSeen.value=[...t],this.pickedQuotes.value=i,this.pickedQuote.value=i[0],this.allGatchaQuotesFound.value=t.every(r=>r.found),this.allGatchaQuotesFound.value&&(this.playSound(this.yaySound),this.modalManager.showModal("You found all the quotes!","Congratulations!"),this.gatchaPulls.value=0))}completePull(){this.capsuleAnimator.resetAnimations(),this.doingPull.value=!1,this.hideUI.value=!1,this.scene.setCamera(this.scene.camera),this.pickedQuote.value=null,this.pickedQuotes.value=[],this.pullSize.value=1}};Qo(Cn,"MODE",{LOADING:0,UNPACKING:10,PLAYING:20}),Qo(Cn,"MENU",{CATS:0,GATCHA:10}),Qo(Cn,"MULTI_PULL_SIZE",5);let mr=Cn;const un=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},lP={class:"bgLayers"},cP=250,uP=60,hP={__name:"BackgroundLayers",props:{gameState:Object},setup(n){const e=n,t=Ht(()=>{const v=e.gameState.currentLevelKey.value;return Ri[v].background}),i=Ht(()=>{const v=e.gameState.mode.value==mr.MODE.LOADING,g=e.gameState.mode.value==mr.MODE.UNPACKING;return v||g}),r=[0,24,46,75,125,160,185,208,235,270,300,332],s=Ht(()=>e.gameState.doingCapsuleAnimation.value||e.gameState.doingPullCameraAnimation.value),a=ct("");let o=null,l=[],c=null;const u=(v,g)=>v+Math.random()*(g-v),h=(v,g)=>{const m=Math.abs(v-g)%360;return Math.min(m,360-m)};function f(){l.length===0&&(l=[...r]);const v=l.filter(P=>c===null||h(P,c)>=uP),g=v.length?v:l,m=g[Math.floor(Math.random()*g.length)];return l.splice(l.indexOf(m),1),c=m,m}function d(){const v=f()+u(-6,6),g=v+u(20,50)*(Math.random()<.5?-1:1),m=`hsl(${v}, ${u(75,100)}%, ${u(48,62)}%)`,P=`hsl(${g}, ${u(75,100)}%, ${u(36,50)}%)`;a.value=`linear-gradient(${u(0,360)}deg, ${m} 0%, ${P} 100%)`}function _(){clearInterval(o),o=null}return ci(s,v=>{_(),v&&(d(),o=setInterval(d,cP))},{immediate:!0}),br(_),(v,g)=>(De(),Be("div",lP,[D("div",{class:"gradientLayer",style:ti({background:t.value.gradient})},null,4),s.value?(De(),Be("div",{key:0,class:"gatchaLayer",style:ti({background:a.value})},null,4)):Jt("",!0),g[0]||(g[0]=D("div",{class:"imageLayer"},null,-1)),D("div",{class:Kt(["blackFade",{hide:i.value==!1}])},null,2)]))}},fP=un(hP,[["__scopeId","data-v-fd165e61"]]),dP={__name:"ThreeSceneLayer",props:{scene:Object},setup(n){const e=ct(null),t=n;return Jr(()=>{t.scene&&(window.s=t.scene,t.scene.mountSceneToDOM(e.value))}),(i,r)=>(De(),Be("div",{ref_key:"sceneWrapper",ref:e,class:"threeSceneWrapper"},null,512))}},pP=un(dP,[["__scopeId","data-v-872ce6cb"]]),mP={__name:"VignetteLayer",setup(n){const e=Ci;function t(r,s){const a=parseInt((r||"#000000").slice(1),16)||0;return`rgba(${a>>16&255}, ${a>>8&255}, ${a&255}, ${s})`}const i=Ht(()=>{const r=Math.max(0,Math.min(1,e.vignetteSize))*100,s=r+Math.max(.01,e.vignetteSoftness)*100;return`radial-gradient(ellipse at center, ${t(e.vignetteColor,0)} ${r}%, ${t(e.vignetteColor,e.vignetteStrength)} ${s}%)`});return(r,s)=>Q(e).vignetteStrength>0?(De(),Be("div",{key:0,class:"vignetteLayer",style:ti({background:i.value})},null,4)):Jt("",!0)}},gP=un(mP,[["__scopeId","data-v-30a7d537"]]),vP=["src"],_P={key:0,class:"notificationCount"},yP={__name:"MenuIcon",props:{left:{type:Number,default:30},icon:{type:String,default:"cat_menu_icon"},notificationCount:{type:Number,default:0}},setup(n){const e=n;return(t,i)=>(De(),Be("div",{class:"menuIcon",style:ti({left:e.left+"px"})},[D("img",{src:`assets/img/icons/${e.icon}.png`,alt:"Hidden Cats"},null,8,vP),e.notificationCount>0?(De(),Be("div",_P,[D("span",null,Ve(e.notificationCount),1)])):Jt("",!0)],4))}},xg=un(yP,[["__scopeId","data-v-3084b956"]]),xP={__name:"MenuPanel",props:{isOpen:{type:Boolean,default:!1},size:{type:Number,default:300},position:{type:Object,default:()=>({top:0,left:0})},tabLocation:{type:Number,default:0}},setup(n){const e=n;return(t,i)=>(De(),Be("div",{class:Kt(["mainMenuBox",{isOpen:e.isOpen}]),style:ti({width:e.size+"px",maxWidth:`calc(100vw - ${e.position.left+10}px)`,top:e.position.top+"px",left:e.position.left+"px"})},[D("div",{class:"tab",style:ti({left:e.tabLocation+"px"})},null,4),D("div",{class:"menuScroll",style:ti({maxHeight:`calc(100vh - ${e.position.top+10}px)`})},[aM(t.$slots,"default",{},void 0)],4)],6))}},zv=un(xP,[["__scopeId","data-v-2b0b2f31"]]),bP=["title"],MP={__name:"HiddenCatIcon",props:{cat:{type:Object,default:()=>({name:"Unknown Cat",icon:"00_mystery.png",object:"Unknown",found:!1})}},setup(n){const e=n,t=Ht(()=>e.cat.found==!0?{backgroundImage:`url(assets/img/hidden_cat_icons/${e.cat.icon})`,text:e.cat.name}:{backgroundImage:"url(assets/img/hidden_cat_icons/00_mystery.png)",text:"Find Me!"});return(i,r)=>(De(),Be("div",{class:"iconBox",style:ti({backgroundImage:t.value.backgroundImage}),title:t.value.text},null,12,bP))}},SP=un(MP,[["__scopeId","data-v-7b8b99ea"]]),TP={class:"catMenuIcons"},EP={__name:"CatsMenu",props:{isOpen:{type:Boolean,default:!1},gameState:Object},setup(n){return(e,t)=>(De(),Wi(zv,{isOpen:n.isOpen,size:470,position:{top:130,left:10},tabLocation:21},{default:xc(()=>[D("h1",null,Ve(n.gameState.allCatsFound.value?"All Cats Found!":"Find Hidden Cats to get Gatcha Pulls!"),1),D("div",TP,[(De(!0),Be(wt,null,Rn(n.gameState.foundCats.value,i=>(De(),Wi(SP,{key:i.id+i.found,catFound:i.found,cat:i},null,8,["catFound","cat"]))),128))])]),_:1},8,["isOpen"]))}},wP=un(EP,[["__scopeId","data-v-4a7cd816"]]),AP={class:"worst"},CP={key:0,class:"worst"},RP={__name:"FpsCounter",setup(n){const e=ct(new URLSearchParams(window.location.search).has("fps")),t=ct(0),i=ct(0),r=Ht(()=>t.value>=55?"good":t.value>=30?"ok":"bad");let s=0,a=0,o=0,l=0,c=0;function u(_){l&&(c=Math.max(c,_-l)),l=_,a++,o||(o=_),_-o>=500&&(t.value=Math.round(a*1e3/(_-o)),i.value=Math.round(c),a=0,c=0,o=_),s=requestAnimationFrame(u)}function h(){a=0,o=0,l=0,c=0,s=requestAnimationFrame(u)}function f(){cancelAnimationFrame(s),s=0}ci(e,_=>_?h():f());function d(_){var v;/^(INPUT|TEXTAREA|SELECT)$/.test((v=_.target)==null?void 0:v.tagName)||_.key==="~"&&!_.repeat&&(e.value=!e.value)}return Jr(()=>{window.addEventListener("keydown",d),e.value&&h()}),br(()=>{window.removeEventListener("keydown",d),f()}),(_,v)=>e.value?(De(),Be("div",{key:0,class:Kt(["fpsCounter",r.value])},[D("strong",null,Ve(t.value),1),v[0]||(v[0]=oi(" fps ")),D("span",AP,Ve(i.value)+" ms max",1),Q(Gr).enabled?(De(),Be("span",CP,"res "+Ve(Math.round(Q(Gr).scale*100))+"%"+Ve(Q(Gr).gaveUp?" (auto off)":""),1)):Jt("",!0)],2)):Jt("",!0)}},PP=un(RP,[["__scopeId","data-v-8bc3d17f"]]),LP=["title"],DP={key:0,class:"author"},IP={__name:"GatchaRow",props:{quote:{type:Object,default:()=>({from:"Unknown Aurelinaut",text:"Meow",found:!1})}},setup(n){const e=n,t=Ht(()=>e.quote.found==!0?{from:e.quote.from,text:e.quote.text,found:!0}:{from:"",text:"???",found:!1});return(i,r)=>(De(),Be("div",{class:"quoteRow",title:t.value.text},[t.value.from!=""?(De(),Be("div",DP,Ve(t.value.from),1)):Jt("",!0),D("div",{class:Kt(["quote",{unFound:!t.value.found}])},Ve(t.value.text),3)],8,LP))}},UP=un(IP,[["__scopeId","data-v-977b1f0f"]]),NP={class:"quotesList scrollable-element"},OP={__name:"GatchaMenu",props:{isOpen:{type:Boolean,default:!1},gameState:Object},setup(n){return(e,t)=>(De(),Wi(zv,{isOpen:n.isOpen,size:470,position:{top:130,left:10},tabLocation:121},{default:xc(()=>[D("h1",null,Ve(n.gameState.allGatchaQuotesFound.value?"All Quotes Found!":"Pull for Merry Quotes!"),1),D("div",NP,[(De(!0),Be(wt,null,Rn(n.gameState.gatchaQuotesSeen.value,i=>(De(),Wi(UP,{key:i.id+i.found,quoteFound:i.found,quote:i},null,8,["quoteFound","quote"]))),128))])]),_:1},8,["isOpen"]))}},FP=un(OP,[["__scopeId","data-v-d5966be7"]]),kP=["title"],BP={class:"shadow"},zP={class:"top"},HP={class:"text"},VP={__name:"GatchaButton",props:{gameState:Object,pullSize:{type:Number,default:1}},setup(n){const e=n,t=Ht(()=>e.pullSize>1),i=Ht(()=>t.value&&e.gameState.canMultiPull());function r(){t.value&&!i.value||e.gameState.doPull(e.pullSize)}return(s,a)=>(De(),Be("div",{class:Kt(["gatchaButtonBox",{multi:t.value,noPullsLeft:!t.value&&n.gameState.gatchaPulls.value===0,gatchaEnabled:!n.gameState.doingPull.value&&(t.value?i.value:n.gameState.gatchaUnlocked.value)}]),title:t.value?`Spend ${n.pullSize} pulls at once!`:"Lets gooooooooo!",onClick:r},[D("div",BP,[D("div",zP,[D("div",HP,Ve(t.value?`Pull x${n.pullSize}!`:"Pull!"),1),D("div",{class:Kt(["pullsLeft",{noPullsLeft:n.gameState.gatchaPulls.value===0}])},[t.value?(De(),Be(wt,{key:0},[oi("Spends "+Ve(n.pullSize)+" pulls",1)],64)):(De(),Be(wt,{key:1},[oi("Pulls Left: "+Ve(n.gameState.gatchaPulls.value),1)],64))],2)])])],10,kP))}},bg=un(VP,[["__scopeId","data-v-892dd865"]]),GP=""+new URL("reli_ship-s6Gga_-B.png",import.meta.url).href,WP={key:0,class:"notesBoardWrap"},$P={class:"quote"},XP={class:"author"},jP={key:0,class:"reliPointing"},qP={class:"boardCloseRow"},KP={key:1,class:"quoteBox"},YP={class:"quote"},ZP={class:"author"},QP={class:"closeButtonRow"},JP={__name:"GatchaPullOverlay",props:{gameState:Object},setup(n){const e={START:0,HORIZONTAL:1,VERTICAL:2,END:3},t=ct(e.START),i=n,r=Ht(()=>{var u;return((u=i.gameState.pickedQuotes)==null?void 0:u.value)??[]}),s=Ht(()=>{const u=r.value,h=u.length<=6?3:4,f=Math.ceil(u.length/h),d=Math.ceil(u.length/f),_=[];return u.forEach((v,g)=>{const m=Math.floor(g/d);_[m]=_[m]||[],_[m].push({quote:v,index:g,tilt:Math.random()*6-3})}),_}),a=Ht(()=>{const u=s.value;return u.length?u[u.length-1][0].index:-1}),o=ct(null),l=ct(1);function c(){const u=o.value;if(!u)return;const h=window.innerWidth*.9/u.offsetWidth,f=window.innerHeight*.75/u.offsetHeight;l.value=Math.min(1,h,f)}return ci(r,async()=>{await Io(),c()}),window.addEventListener("resize",c),br(()=>window.removeEventListener("resize",c)),Jr(()=>{setTimeout(()=>{t.value=e.HORIZONTAL},1),setTimeout(()=>{t.value=e.VERTICAL},1200)}),(u,h)=>(De(),Be("div",{class:Kt(["gatchaPullOverlay",{horizontal:t.value===e.HORIZONTAL,vertical:t.value===e.VERTICAL}])},[h[3]||(h[3]=BM('<div class="curtain curtain1" data-v-0fb9fc58><div class="letter" data-v-0fb9fc58>P</div></div><div class="curtain curtain2" data-v-0fb9fc58><div class="letter" data-v-0fb9fc58>U</div></div><div class="curtain curtain3" data-v-0fb9fc58><div class="letter" data-v-0fb9fc58>L</div></div><div class="curtain curtain4" data-v-0fb9fc58><div class="letter" data-v-0fb9fc58>L</div></div><div class="curtain curtain5" data-v-0fb9fc58><div class="letter" data-v-0fb9fc58>!</div></div><div class="reli" data-v-0fb9fc58><img src="'+GP+'" alt="Reli" data-v-0fb9fc58></div>',6)),r.value.length>1?(De(),Be("div",WP,[D("div",{ref_key:"boardEl",ref:o,class:"notesBoard",style:ti({transform:`scale(${l.value})`})},[(De(!0),Be(wt,null,Rn(s.value,(f,d)=>(De(),Be("div",{key:d,class:"noteRow"},[(De(!0),Be(wt,null,Rn(f,_=>(De(),Be("div",{key:_.quote.id,class:Kt(["noteCard",{pointedAt:_.index===a.value}]),style:ti({"--tilt":`${_.tilt}deg`,"animation-delay":`${.15*_.index}s`})},[D("div",$P,Ve(_.quote.text),1),D("div",XP,"From: "+Ve(_.quote.from),1),_.index===a.value?(De(),Be("div",jP)):Jt("",!0)],6))),128))]))),128)),D("div",qP,[D("button",{onClick:h[0]||(h[0]=f=>n.gameState.completePull())},"Close")])],4)])):n.gameState.pickedQuote.value!=null?(De(),Be("div",KP,[D("div",YP,Ve(n.gameState.pickedQuote.value.text),1),D("div",ZP,"From: "+Ve(n.gameState.pickedQuote.value.from),1),D("div",QP,[D("button",{onClick:h[1]||(h[1]=f=>n.gameState.completePull())},"Close")]),h[2]||(h[2]=D("div",{class:"reliPointing"},null,-1))])):Jt("",!0)],2))}},eL=un(JP,[["__scopeId","data-v-0fb9fc58"]]),tL=""+new URL("control_icons-B_Q2l5r4.png",import.meta.url).href,nL={class:"names"},iL={key:0,class:"sub"},rL=45,sL=3e3,aL={__name:"CreditsRoll",props:{open:{type:Boolean,default:!1}},emits:["close"],setup(n,{emit:e}){const t=n,i=e,r=/^(anonymous|anon|n\/a|none|-|)$/i,s=Ht(()=>Object.keys(Ri).sort((M,A)=>A.localeCompare(M)).map(M=>{const A=new Set,C=[];return(Ri[M].quotes||[]).forEach(x=>{const E=(x.from||"").trim();r.test(E)||A.has(E.toLowerCase())||(A.add(E.toLowerCase()),C.push(E))}),{year:M,names:C}}).filter(M=>M.names.length)),a=Ht(()=>Object.values(Ri).some(M=>(M.quotes||[]).some(A=>r.test((A.from||"").trim())))),o=ct(null);let l=0,c=0,u=0,h=0,f=0;function d(M){const A=o.value;if(!A)return;const C=c?Math.min(.1,(M-c)/1e3):0;if(c=M,performance.now()>=h){Math.abs(A.scrollTop-u)>2&&(u=A.scrollTop);const x=A.scrollHeight-A.clientHeight;u=Math.min(u+rL*C,x),A.scrollTop=u,u>=x-1&&!f&&(f=setTimeout(g,800))}l=requestAnimationFrame(d)}function _(){h=performance.now()+sL}function v(M){M.offsetX<=M.currentTarget.clientWidth&&g()}function g(){i("close")}function m(M){M.key==="Escape"&&g()}function P(){clearTimeout(f),f=0,cancelAnimationFrame(l),l=0,window.removeEventListener("keydown",m)}return ci(()=>t.open,async M=>{P(),M&&(await Io(),u=0,c=0,h=0,o.value&&(o.value.scrollTop=0),window.addEventListener("keydown",m),l=requestAnimationFrame(d))},{immediate:!0}),br(P),(M,A)=>(De(),Wi($b,{to:"body"},[Lt(iS,{name:"creditsFade"},{default:xc(()=>[n.open?(De(),Be("div",{key:0,class:"creditsOverlay",onWheel:A[1]||(A[1]=gr(()=>{},["stop"]))},[D("button",{class:"closeBtn",onClick:g,title:"Close (Esc)"},"×"),D("div",{ref_key:"scroller",ref:o,class:"scroller",onWheel:_,onTouchstart:_,onPointerdown:_,onClick:gr(v,["self"])},[D("div",{class:"roll",onClick:A[0]||(A[0]=gr(()=>{},["stop"]))},[A[4]||(A[4]=D("h1",null,"Credits",-1)),A[5]||(A[5]=D("section",null,[D("h2",null,"Programming & 3D Modeling"),D("p",{class:"name"},"Greg Miller"),D("p",{class:"aka"},"Orokro / RlySrsBiz"),D("p",{class:"links"},[D("a",{href:"http://gmiller.net",target:"_blank",rel:"noopener"},"gmiller.net"),D("a",{href:"https://x.com/RlySrsBiz",target:"_blank",rel:"noopener"},"@RlySrsBiz")])],-1)),A[6]||(A[6]=D("section",null,[D("h2",null,"Music"),D("p",{class:"name"},"ZbotZero"),D("p",{class:"links"},[D("a",{href:"https://discord.com/invite/yZyNufZcAh",target:"_blank",rel:"noopener"},"Discord Server"),D("a",{href:"https://soundcloud.com/zbotzero",target:"_blank",rel:"noopener"},"SoundCloud"),D("a",{href:"https://www.youtube.com/@ZbotZero",target:"_blank",rel:"noopener"},"YouTube")])],-1)),A[7]||(A[7]=D("section",null,[D("h2",null,"Additional Art"),D("p",null,"2D/3D assets modeled by Greg Miller"),D("p",null,"Additional models from Free3D & Sketchfab")],-1)),D("section",null,[A[2]||(A[2]=D("h2",null,"Quotes & Wishes",-1)),A[3]||(A[3]=D("p",{class:"sub"},"Thanks to everyone who contributed",-1)),(De(!0),Be(wt,null,Rn(s.value,C=>(De(),Be("div",{key:C.year,class:"yearBlock"},[D("h3",null,Ve(C.year),1),D("div",nL,[(De(!0),Be(wt,null,Rn(C.names,x=>(De(),Be("span",{key:x},Ve(x),1))),128))])]))),128)),a.value?(De(),Be("p",iL,"...and everyone who stayed anonymous")):Jt("",!0)]),A[8]||(A[8]=D("section",{class:"end"},[D("p",{class:"thanks"},"Thanks for playing!"),D("p",{class:"sub"},"Merry Christmas & Happy New Year")],-1))])],544)],32)):Jt("",!0)]),_:1})]))}},oL=un(aL,[["__scopeId","data-v-d4103ced"]]),lL={class:"controlsBox"},cL={class:"audioRow"},uL={class:"sliderContainer"},hL={class:"muteContainer"},fL={__name:"ControlsPanel",props:{modalManager:Object,bgmPlayer:Object},setup(n){const e=n,t=ct(.75),i=ct(!1);function r(){e.bgmPlayer&&e.bgmPlayer.setVolume(t.value)}function s(){e.bgmPlayer&&e.bgmPlayer.toggleMute(i.value)}const a=ct(!1),o=()=>{a.value=!0};return(l,c)=>(De(),Be("div",lL,[c[5]||(c[5]=D("img",{src:tL,class:"controlsImage"},null,-1)),c[6]||(c[6]=D("div",{class:"row row_1"},[D("span",null,"Left Mouse"),oi(" to Rotate")],-1)),c[7]||(c[7]=D("div",{class:"row row_2"},[D("span",null,"Scroll"),oi(" to Zoom In/Out")],-1)),c[8]||(c[8]=D("div",{class:"row row_3"},[D("span",null,"Right Mouse"),oi(" to Pan")],-1)),D("div",cL,[D("div",uL,[c[3]||(c[3]=D("label",null,"Vol:",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":c[0]||(c[0]=u=>t.value=u),onInput:r},null,544),[[ft,t.value]])]),D("div",hL,[D("label",null,[tt(D("input",{type:"checkbox","onUpdate:modelValue":c[1]||(c[1]=u=>i.value=u),onChange:s},null,544),[[_h,i.value]]),c[4]||(c[4]=oi(" Mute "))])])]),D("div",{class:"row row_4 creditsRow"},[D("span",{onClick:o},"Credits")]),Lt(oL,{open:a.value,onClose:c[2]||(c[2]=u=>a.value=!1)},null,8,["open"])]))}},dL=un(fL,[["__scopeId","data-v-34e17693"]]),pL={class:"content"},mL={class:"snowflake",viewBox:"-50 -50 100 100","aria-hidden":"true"},gL=["transform"],vL={class:"loadingText"},_L={__name:"LevelTransition",props:{active:Boolean,direction:String,targetYear:String},setup(n){const e=n,t=Ht(()=>e.targetYear==="2026"?{background:"radial-gradient(circle, #FFD8BE 0%, #E8866A 100%)",boxShadow:"0 0 50px #FFB894"}:e.targetYear==="2025"?{background:"radial-gradient(circle, rgb(184, 236, 63) 0%,rgb(8, 56, 22) 100%)",boxShadow:"0 0 50px #ff8e42"}:{background:"radial-gradient(circle, #a16eff 0%, #2f105e 100%)",boxShadow:"0 0 50px #a16eff"});return(i,r)=>(De(),Be("div",{class:Kt(["levelTransition",{active:n.active,goLeft:n.direction==="left",goRight:n.direction==="right"}])},[D("div",{class:"transitionShape",style:ti(t.value)},[D("div",pL,[(De(),Be("svg",mL,[(De(),Be(wt,null,Rn(6,s=>D("g",{key:s,transform:`rotate(${s*60})`},r[0]||(r[0]=[D("path",{d:"M0 0V-45M-11 -41L0 -30L11 -41M-13 -27L0 -14L13 -27"},null,-1)]),8,gL)),64))])),D("div",vL," Traveling to "+Ve(n.targetYear)+"... ",1)])],4)],2))}},yL=un(_L,[["__scopeId","data-v-8bf61976"]]),xL={class:"header"},bL={class:"body"},ML={class:"row"},SL={class:"radio"},TL={class:"radio"},EL={class:"row"},wL={class:"row"},AL={class:"row"},CL={class:"row"},RL={class:"row"},PL={class:"row"},LL={class:"row"},DL={class:"row"},IL={class:"row"},UL={class:"row"},NL={class:"row buttons"},OL={key:0,class:"plan"},FL={key:0},kL={key:1,class:"plan"},BL={__name:"PullDebugPanel",props:{gameState:Object},setup(n){const e=n,t=yn,i=lo,r=ct(new URLSearchParams(window.location.search).has("pulldebug")),s=ct(!1),a=Ht(()=>{var u,h,f;return((f=(h=(u=e.gameState)==null?void 0:u.currentLevelData)==null?void 0:h.value)==null?void 0:f.pullAnimation)==="pans"}),o=Ht(()=>Bv(t)),l=Ht(()=>{const u=i.table;return!u||!u.length?"":`${(u[0].length/t.cameraSpeed).toFixed(2)}–${(u[u.length-1].length/t.cameraSpeed).toFixed(2)}s`});function c(u){}return Jr(()=>window.addEventListener("keydown",c)),br(()=>window.removeEventListener("keydown",c)),(u,h)=>r.value&&a.value?(De(),Be("div",{key:0,class:"pullDebugPanel",onPointerdown:h[19]||(h[19]=gr(()=>{},["stop"])),onWheel:h[20]||(h[20]=gr(()=>{},["stop"]))},[D("div",xL,[h[21]||(h[21]=D("strong",null,"Pull camera debug",-1)),D("button",{onClick:h[0]||(h[0]=f=>s.value=!s.value)},Ve(s.value?"+":"−"),1),D("button",{onClick:h[1]||(h[1]=f=>r.value=!1)},"×")]),tt(D("div",bL,[D("div",ML,[h[24]||(h[24]=D("label",null,"Mode 1",-1)),D("label",SL,[tt(D("input",{type:"radio",value:"speed","onUpdate:modelValue":h[2]||(h[2]=f=>Q(t).mode1Strategy=f)},null,512),[[hp,Q(t).mode1Strategy]]),h[22]||(h[22]=oi(" camera speed"))]),D("label",TL,[tt(D("input",{type:"radio",value:"count","onUpdate:modelValue":h[3]||(h[3]=f=>Q(t).mode1Strategy=f)},null,512),[[hp,Q(t).mode1Strategy]]),h[23]||(h[23]=oi(" pan count"))])]),D("div",{class:Kt(["row",{dim:Q(t).mode1Strategy!=="count"}])},[h[25]||(h[25]=D("label",null,"Mode 1 pans",-1)),tt(D("input",{type:"range",min:"0",max:"6",step:"1","onUpdate:modelValue":h[4]||(h[4]=f=>Q(t).panCount=f)},null,512),[[ft,Q(t).panCount,void 0,{number:!0}]]),D("span",null,Ve(Q(t).panCount),1)],2),D("div",EL,[h[26]||(h[26]=D("label",null,"Camera speed",-1)),tt(D("input",{type:"range",min:"0.5",max:"15",step:"0.1","onUpdate:modelValue":h[5]||(h[5]=f=>Q(t).cameraSpeed=f)},null,512),[[ft,Q(t).cameraSpeed,void 0,{number:!0}]]),D("span",null,Ve(Q(t).cameraSpeed.toFixed(1))+" u/s",1)]),D("div",wL,[h[27]||(h[27]=D("label",null,"Speed by distance",-1)),tt(D("input",{type:"range",min:"0",max:"1.5",step:"0.05","onUpdate:modelValue":h[6]||(h[6]=f=>Q(t).distanceScaling=f)},null,512),[[ft,Q(t).distanceScaling,void 0,{number:!0}]]),D("span",null,Ve(Math.round(Q(t).distanceScaling*100))+"%",1)]),D("div",{class:Kt(["row",{dim:Q(t).mode1Strategy!=="speed"}])},[h[28]||(h[28]=D("label",null,"Mode 2 wiggle",-1)),tt(D("input",{type:"range",min:"0",max:"0.75",step:"0.01","onUpdate:modelValue":h[7]||(h[7]=f=>Q(t).mode2Wiggle=f)},null,512),[[ft,Q(t).mode2Wiggle,void 0,{number:!0}]]),D("span",null,"±"+Ve(Math.round(Q(t).mode2Wiggle*100))+"%",1)],2),D("div",AL,[h[29]||(h[29]=D("label",null,"Peak zoom out",-1)),tt(D("input",{type:"range",min:"1",max:"5",step:"0.05","onUpdate:modelValue":h[8]||(h[8]=f=>Q(t).peakZoom=f)},null,512),[[ft,Q(t).peakZoom,void 0,{number:!0}]]),D("span",null,Ve(Q(t).peakZoom.toFixed(2))+" × r",1)]),D("div",CL,[h[30]||(h[30]=D("label",null,"Face center at peak",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.05","onUpdate:modelValue":h[9]||(h[9]=f=>Q(t).centerBias=f)},null,512),[[ft,Q(t).centerBias,void 0,{number:!0}]]),D("span",null,Ve(Math.round(Q(t).centerBias*100))+"%",1)]),D("div",RL,[h[31]||(h[31]=D("label",null,"Random roll",-1)),tt(D("input",{type:"range",min:"0",max:"25",step:"1","onUpdate:modelValue":h[10]||(h[10]=f=>Q(t).rollJitter=f)},null,512),[[ft,Q(t).rollJitter,void 0,{number:!0}]]),D("span",null,"±"+Ve(Q(t).rollJitter)+"°",1)]),D("div",PL,[h[32]||(h[32]=D("label",null,"Rumble starts",-1)),tt(D("input",{type:"range",min:"0",max:"0.99",step:"0.01","onUpdate:modelValue":h[11]||(h[11]=f=>Q(t).rumbleStart=f)},null,512),[[ft,Q(t).rumbleStart,void 0,{number:!0}]]),D("span",null,Ve(Math.round(Q(t).rumbleStart*100))+"% of mode 2",1)]),D("div",LL,[h[33]||(h[33]=D("label",null,"Rumble ends",-1)),tt(D("input",{type:"range",min:"-2",max:"1",step:"0.05","onUpdate:modelValue":h[12]||(h[12]=f=>Q(t).rumbleEnd=f)},null,512),[[ft,Q(t).rumbleEnd,void 0,{number:!0}]]),D("span",null,Ve(Q(t).rumbleEnd>=0?"+":"")+Ve(Q(t).rumbleEnd.toFixed(2))+"s vs ding",1)]),D("div",DL,[h[34]||(h[34]=D("label",null,"Max rumble",-1)),tt(D("input",{type:"range",min:"0",max:"4",step:"0.05","onUpdate:modelValue":h[13]||(h[13]=f=>Q(t).rumbleIntensity=f)},null,512),[[ft,Q(t).rumbleIntensity,void 0,{number:!0}]]),D("span",null,Ve(Q(t).rumbleIntensity.toFixed(2))+"×",1)]),D("div",IL,[h[35]||(h[35]=D("label",null,"Snow stir",-1)),tt(D("input",{type:"range",min:"0",max:"0.2",step:"0.005","onUpdate:modelValue":h[14]||(h[14]=f=>Q(t).snowStir=f)},null,512),[[ft,Q(t).snowStir,void 0,{number:!0}]]),D("span",null,Ve(Q(t).snowStir.toFixed(3)),1)]),D("div",UL,[h[36]||(h[36]=D("label",null,"Ding (song time)",-1)),tt(D("input",{type:"range",min:"6",max:"11",step:"0.05","onUpdate:modelValue":h[15]||(h[15]=f=>Q(t).dingTime=f)},null,512),[[ft,Q(t).dingTime,void 0,{number:!0}]]),D("span",null,Ve(Q(t).dingTime.toFixed(2))+"s → "+Ve(o.value.toFixed(2))+"s camera",1)]),D("div",NL,[D("button",{onClick:h[16]||(h[16]=f=>n.gameState.debugAddPulls(5))},"+5 pulls"),D("button",{onClick:h[17]||(h[17]=f=>n.gameState.doPull())},"Pull"),D("button",{onClick:h[18]||(h[18]=f=>Q(eP)())},"Reset")]),Q(i).plan?(De(),Be("div",OL,[D("div",null,[h[37]||(h[37]=D("strong",null,"Last pull",-1)),oi(": "+Ve(Q(i).plan.note),1)]),D("div",null,"mode 1 "+Ve(Q(i).plan.mode1Speed.toFixed(2))+" u/s, mode 2 "+Ve(Q(i).plan.mode2Speed.toFixed(2))+" u/s",1),Q(i).plan.rumble?(De(),Be("div",FL,"rumble "+Ve(Q(i).plan.rumble.from.toFixed(2))+"s → "+Ve(Q(i).plan.rumble.to.toFixed(2))+"s (capsule at "+Ve(Q(i).plan.budget.toFixed(2))+"s, ding at "+Ve((Q(i).plan.budget+.8).toFixed(2))+"s)",1)):Jt("",!0),D("table",null,[D("tbody",null,[h[38]||(h[38]=D("tr",null,[D("th",null,"mode"),D("th",null,"start"),D("th",null,"dur"),D("th",null,"len"),D("th",null,"to")],-1)),(De(!0),Be(wt,null,Rn(Q(i).plan.segments,(f,d)=>(De(),Be("tr",{key:d},[D("td",null,Ve(f.mode),1),D("td",null,Ve(f.start.toFixed(2)),1),D("td",null,Ve(f.duration.toFixed(2)),1),D("td",null,Ve(f.length.toFixed(1)),1),D("td",null,Ve(f.to),1)]))),128))])])])):Jt("",!0),Q(i).table?(De(),Be("details",kL,[D("summary",null,"Mode 2 table ("+Ve(Q(i).table.length)+" poses, "+Ve(l.value)+")",1),D("table",null,[D("tbody",null,[h[39]||(h[39]=D("tr",null,[D("th",null,"pose"),D("th",null,"len"),D("th",null,"time @ speed")],-1)),(De(!0),Be(wt,null,Rn(Q(i).table,f=>(De(),Be("tr",{key:f.id},[D("td",null,Ve(f.id),1),D("td",null,Ve(f.length.toFixed(1)),1),D("td",null,Ve((f.length/Q(t).cameraSpeed).toFixed(2))+"s",1)]))),128))])])])):Jt("",!0)],512),[[wc,!s.value]])],32)):Jt("",!0)}},zL=un(BL,[["__scopeId","data-v-8689ef21"]]),HL={class:"header"},VL={class:"body"},GL={class:"section"},WL=["min","max","step","onUpdate:modelValue"],$L=["step","onUpdate:modelValue"],XL={class:"row buttons"},jL={class:"values"},qL={__name:"NormalMapDebugPanel",setup(n){const e=Oa,t=[{key:"glass",label:"Globe glass"},{key:"base",label:"Globe base"}],i=[{key:"strength",label:"Strength",min:0,max:10,step:.05},{key:"repeatX",label:"Repeat U",min:.05,max:10,step:.05},{key:"repeatY",label:"Repeat V",min:.05,max:10,step:.05},{key:"offsetX",label:"Offset U",min:0,max:1,step:.01},{key:"offsetY",label:"Offset V",min:0,max:1,step:.01},{key:"rotation",label:"Rotation °",min:-180,max:180,step:1}],r=ct(new URLSearchParams(window.location.search).has("normaldebug")),s=ct(!1),a=Ht(()=>JSON.stringify(e,null,1)),o=ct(!1);async function l(){try{await navigator.clipboard.writeText(a.value),o.value=!0,setTimeout(()=>o.value=!1,1500)}catch{}}function c(u){}return Jr(()=>window.addEventListener("keydown",c)),br(()=>window.removeEventListener("keydown",c)),(u,h)=>r.value?(De(),Be("div",{key:0,class:"normalDebugPanel",onPointerdown:h[3]||(h[3]=gr(()=>{},["stop"])),onWheel:h[4]||(h[4]=gr(()=>{},["stop"]))},[D("div",HL,[h[5]||(h[5]=D("strong",null,"Globe normal maps",-1)),D("button",{onClick:h[0]||(h[0]=f=>s.value=!s.value)},Ve(s.value?"+":"−"),1),D("button",{onClick:h[1]||(h[1]=f=>r.value=!1)},"×")]),tt(D("div",VL,[(De(),Be(wt,null,Rn(t,f=>(De(),Be(wt,{key:f.key},[D("div",GL,Ve(f.label),1),(De(),Be(wt,null,Rn(i,d=>D("div",{key:f.key+d.key,class:"row"},[D("label",null,Ve(d.label),1),tt(D("input",{type:"range",min:d.min,max:d.max,step:d.step,"onUpdate:modelValue":_=>Q(e)[f.key][d.key]=_},null,8,WL),[[ft,Q(e)[f.key][d.key],void 0,{number:!0}]]),tt(D("input",{type:"number",step:d.step,"onUpdate:modelValue":_=>Q(e)[f.key][d.key]=_},null,8,$L),[[ft,Q(e)[f.key][d.key],void 0,{number:!0}]])])),64))],64))),64)),D("div",XL,[D("button",{onClick:l},Ve(o.value?"Copied!":"Copy values"),1),D("button",{onClick:h[2]||(h[2]=f=>Q(LR)())},"Reset")]),D("pre",jL,Ve(a.value),1)],512),[[wc,!s.value]])],32)):Jt("",!0)}},KL=un(qL,[["__scopeId","data-v-ae84ddf8"]]),YL={class:"header"},ZL={class:"body"},QL={class:"row"},JL=["value"],eD={class:"row"},tD={class:"row"},nD={class:"row"},iD=["value"],rD={class:"row"},sD={class:"row"},aD={class:"row"},oD={class:"row"},lD={class:"section"},cD={class:"hint"},uD=["onUpdate:modelValue"],hD=["value"],fD=["onUpdate:modelValue"],dD=["onUpdate:modelValue"],pD=["min","max","step","onUpdate:modelValue"],mD=["step","onUpdate:modelValue"],gD={class:"row"},vD={class:"matList"},_D=["title"],yD=["checked","onChange"],xD=["checked","onChange"],bD={class:"row"},MD={class:"row buttons"},SD={key:0,class:"pasteBox"},TD={class:"row buttons"},ED={class:"values"},wD={__name:"LightingDebugPanel",setup(n){const e=Ci,t=ct(new URLSearchParams(window.location.search).has("lightdebug")),i=ct(!1),r=C=>C.sunStrength>0,s=C=>C.animeToon,a=[{title:"Quality",hint:"",knobs:[{key:"sharpen",label:"Sharpen",min:0,max:1.5,step:.01},{key:"msaa",label:"Anti-aliasing",type:"select",options:[{v:0,t:"Off"},{v:2,t:"MSAA 2x"},{v:4,t:"MSAA 4x"},{v:8,t:"MSAA 8x"}]}]},{title:"Colour grade",hint:"(1 / 1 / 0 / 0 = off)",knobs:[{key:"gradeContrast",label:"Contrast",min:.5,max:1.8,step:.01},{key:"gradeSaturation",label:"Saturation",min:0,max:2,step:.01},{key:"gradeWarmth",label:"Warmth",min:-1,max:1,step:.01},{key:"gradeBrightness",label:"Brightness",min:-.3,max:.3,step:.005}]},{title:"Sun & shadows",hint:"(strength 0 = off)",knobs:[{key:"sunStrength",label:"Sun strength",min:0,max:6,step:.05},{key:"sunAzimuth",label:"Sun direction",min:0,max:360,step:1,dimUnless:C=>r(C)||C.animeToon},{key:"sunElevation",label:"Sun height",min:5,max:90,step:1,dimUnless:C=>r(C)||C.animeToon},{key:"sunColor",label:"Sun colour",type:"color",dimUnless:r},{key:"shadowSoftness",label:"Shadow softness",min:0,max:10,step:.1,dimUnless:r}]},{title:"Glass",hint:"",knobs:[{key:"glassReflections",label:"Glass reflections",min:0,max:4,step:.05},{key:"glassRefraction",label:"Refraction",type:"check"},{key:"glassThickness",label:"Thickness",min:0,max:.5,step:.005,dimUnless:C=>C.glassRefraction},{key:"glassIOR",label:"IOR",min:1,max:2.3,step:.01,dimUnless:C=>C.glassRefraction}]},{title:"Bloom",hint:"(strength 0 = off)",knobs:[{key:"bloomStrength",label:"Bloom strength",min:0,max:3,step:.01},{key:"bloomRadius",label:"Bloom radius",min:0,max:1,step:.01,dimUnless:C=>C.bloomStrength>0},{key:"bloomThreshold",label:"Bloom from",min:0,max:3,step:.01,dimUnless:C=>C.bloomStrength>0}]},{title:"Depth of field",hint:"(aperture 0 = off)",knobs:[{key:"dofAperture",label:"Aperture",min:0,max:.5,step:.005},{key:"dofMaxBlur",label:"Max blur",min:0,max:.05,step:.001,dimUnless:C=>C.dofAperture>0},{key:"dofFocusOffset",label:"Focus offset",min:-2,max:2,step:.01,dimUnless:C=>C.dofAperture>0}]},{title:"Cel shading",hint:"(0 = off)",knobs:[{key:"celBands",label:"Light bands",min:0,max:8,step:1},{key:"inkStrength",label:"Ink outlines",min:0,max:1,step:.01},{key:"inkThreshold",label:"Ink threshold",min:.02,max:.6,step:.01,dimUnless:C=>C.inkStrength>0}]},{title:"Anime shading",hint:"(Genshin-ish; light dir = sun dir/height)",knobs:[{key:"animeToon",label:"Anime shading",type:"check"},{key:"animeShadowColor",label:"Shadow tint",type:"color",dimUnless:s},{key:"animeShadowStrength",label:"Shadow strength",min:0,max:1,step:.01,dimUnless:s},{key:"animeThreshold",label:"Shadow line",min:0,max:1,step:.01,dimUnless:s},{key:"animeSoftness",label:"Line softness",min:0,max:.3,step:.005,dimUnless:s},{key:"animeBrightness",label:"Brightness",min:.3,max:2,step:.01,dimUnless:s},{key:"animeRim",label:"Rim light",min:0,max:1.5,step:.01,dimUnless:s},{key:"animeRimWidth",label:"Rim width",min:.05,max:.8,step:.01,dimUnless:s},{key:"animeSpec",label:"Highlight",min:0,max:1,step:.01,dimUnless:s},{key:"animeSpecSize",label:"Highlight size",min:.005,max:.3,step:.005,dimUnless:s},{key:"animeOcclusion",label:"Keep dark areas",min:0,max:1,step:.01,dimUnless:s},{key:"animeOutline",label:"Outline width",min:0,max:4,step:.05,dimUnless:s},{key:"animeOutlineDarken",label:"Outline colour",min:0,max:1,step:.01,dimUnless:s}]}],o=ct(""),l=Ht(()=>{const C=o.value.trim().toLowerCase();return Uv.names.filter(x=>!C||x.toLowerCase().includes(C))});function c(C,x){const E=e[C],N=E.indexOf(x);N>=0?E.splice(N,1):E.push(x),E.sort((b,L)=>b.localeCompare(L))}const u=Ht(()=>JSON.stringify(e,null,1)),h=ct(!1);async function f(){try{await navigator.clipboard.writeText(u.value),h.value=!0,setTimeout(()=>h.value=!1,1500)}catch{}}const d=ct(!1),_=ct(""),v=ct(null),g=ct(""),m=ct(!1);function P(C){try{const x=pR(C);g.value=`Applied ${x} setting${x===1?"":"s"}.`,m.value=x===0,d.value=!1,_.value=""}catch(x){g.value=`Couldn't read that JSON: ${x.message}`,m.value=!0}setTimeout(()=>g.value="",4e3)}async function M(){try{P(await navigator.clipboard.readText())}catch{d.value=!0,Io(()=>{var x;return(x=v.value)==null?void 0:x.focus()})}}function A(C){var x;/^(INPUT|TEXTAREA|SELECT)$/.test((x=C.target)==null?void 0:x.tagName)}return Jr(()=>window.addEventListener("keydown",A)),br(()=>window.removeEventListener("keydown",A)),(C,x)=>t.value?(De(),Be("div",{key:0,class:"lightDebugPanel",onPointerdown:x[37]||(x[37]=gr(()=>{},["stop"])),onWheel:x[38]||(x[38]=gr(()=>{},["stop"]))},[D("div",YL,[x[39]||(x[39]=D("strong",null,"Lighting",-1)),D("button",{onClick:x[0]||(x[0]=E=>i.value=!i.value)},Ve(i.value?"+":"−"),1),D("button",{onClick:x[1]||(x[1]=E=>t.value=!1)},"×")]),tt(D("div",ZL,[D("div",QL,[x[40]||(x[40]=D("label",null,"HDRI",-1)),tt(D("select",{"onUpdate:modelValue":x[2]||(x[2]=E=>Q(e).hdri=E)},[(De(!0),Be(wt,null,Rn(Q(bf),E=>(De(),Be("option",{key:E.file,value:E.file},Ve(E.label),9,JL))),128))],512),[[_u,Q(e).hdri]])]),D("div",eD,[x[41]||(x[41]=D("label",null,"Reflections",-1)),tt(D("input",{type:"range",min:"0",max:"5",step:"0.05","onUpdate:modelValue":x[3]||(x[3]=E=>Q(e).envIntensity=E)},null,512),[[ft,Q(e).envIntensity,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.05","onUpdate:modelValue":x[4]||(x[4]=E=>Q(e).envIntensity=E)},null,512),[[ft,Q(e).envIntensity,void 0,{number:!0}]])]),D("div",tD,[x[42]||(x[42]=D("label",null,"Ambient light",-1)),tt(D("input",{type:"range",min:"0",max:"5",step:"0.05","onUpdate:modelValue":x[5]||(x[5]=E=>Q(e).ambient=E)},null,512),[[ft,Q(e).ambient,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.05","onUpdate:modelValue":x[6]||(x[6]=E=>Q(e).ambient=E)},null,512),[[ft,Q(e).ambient,void 0,{number:!0}]])]),D("div",nD,[x[43]||(x[43]=D("label",null,"Tone mapping",-1)),tt(D("select",{"onUpdate:modelValue":x[7]||(x[7]=E=>Q(e).toneMapping=E)},[(De(!0),Be(wt,null,Rn(Q(hR),E=>(De(),Be("option",{key:E.id,value:E.id},Ve(E.label),9,iD))),128))],512),[[_u,Q(e).toneMapping,void 0,{number:!0}]])]),D("div",{class:Kt(["row",{dim:Q(e).toneMapping===0}])},[x[44]||(x[44]=D("label",null,"Exposure",-1)),tt(D("input",{type:"range",min:"0.1",max:"4",step:"0.05","onUpdate:modelValue":x[8]||(x[8]=E=>Q(e).exposure=E)},null,512),[[ft,Q(e).exposure,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.05","onUpdate:modelValue":x[9]||(x[9]=E=>Q(e).exposure=E)},null,512),[[ft,Q(e).exposure,void 0,{number:!0}]])],2),D("div",rD,[x[45]||(x[45]=D("label",null,"Base smoothness",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":x[10]||(x[10]=E=>Q(e).baseSmoothness=E)},null,512),[[ft,Q(e).baseSmoothness,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[11]||(x[11]=E=>Q(e).baseSmoothness=E)},null,512),[[ft,Q(e).baseSmoothness,void 0,{number:!0}]])]),D("div",sD,[x[46]||(x[46]=D("label",null,"Vignette",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":x[12]||(x[12]=E=>Q(e).vignetteStrength=E)},null,512),[[ft,Q(e).vignetteStrength,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[13]||(x[13]=E=>Q(e).vignetteStrength=E)},null,512),[[ft,Q(e).vignetteStrength,void 0,{number:!0}]])]),D("div",{class:Kt(["row",{dim:Q(e).vignetteStrength===0}])},[x[47]||(x[47]=D("label",null,"Vignette size",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":x[14]||(x[14]=E=>Q(e).vignetteSize=E)},null,512),[[ft,Q(e).vignetteSize,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[15]||(x[15]=E=>Q(e).vignetteSize=E)},null,512),[[ft,Q(e).vignetteSize,void 0,{number:!0}]])],2),D("div",{class:Kt(["row",{dim:Q(e).vignetteStrength===0}])},[x[48]||(x[48]=D("label",null,"Vignette softness",-1)),tt(D("input",{type:"range",min:"0.01",max:"1",step:"0.01","onUpdate:modelValue":x[16]||(x[16]=E=>Q(e).vignetteSoftness=E)},null,512),[[ft,Q(e).vignetteSoftness,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[17]||(x[17]=E=>Q(e).vignetteSoftness=E)},null,512),[[ft,Q(e).vignetteSoftness,void 0,{number:!0}]])],2),D("div",{class:Kt(["row",{dim:Q(e).vignetteStrength===0}])},[x[49]||(x[49]=D("label",null,"Vignette colour",-1)),tt(D("input",{type:"color","onUpdate:modelValue":x[18]||(x[18]=E=>Q(e).vignetteColor=E)},null,512),[[ft,Q(e).vignetteColor]])],2),x[58]||(x[58]=D("div",{class:"section"},"Snow lift",-1)),D("div",aD,[x[50]||(x[50]=D("label",null,"Snow lift",-1)),tt(D("input",{type:"range",min:"0",max:"1.5",step:"0.01","onUpdate:modelValue":x[19]||(x[19]=E=>Q(e).snowLift=E)},null,512),[[ft,Q(e).snowLift,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[20]||(x[20]=E=>Q(e).snowLift=E)},null,512),[[ft,Q(e).snowLift,void 0,{number:!0}]])]),D("div",{class:Kt(["row",{dim:Q(e).snowLift===0}])},[x[51]||(x[51]=D("label",null,"Brightness from",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":x[21]||(x[21]=E=>Q(e).snowThreshold=E)},null,512),[[ft,Q(e).snowThreshold,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[22]||(x[22]=E=>Q(e).snowThreshold=E)},null,512),[[ft,Q(e).snowThreshold,void 0,{number:!0}]])],2),D("div",{class:Kt(["row",{dim:Q(e).snowLift===0}])},[x[52]||(x[52]=D("label",null,"Max colour",-1)),tt(D("input",{type:"range",min:"0.01",max:"1",step:"0.01","onUpdate:modelValue":x[23]||(x[23]=E=>Q(e).snowMaxSaturation=E)},null,512),[[ft,Q(e).snowMaxSaturation,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[24]||(x[24]=E=>Q(e).snowMaxSaturation=E)},null,512),[[ft,Q(e).snowMaxSaturation,void 0,{number:!0}]])],2),x[59]||(x[59]=D("div",{class:"section"},"Ambient occlusion (experimental)",-1)),D("div",oD,[x[53]||(x[53]=D("label",null,"AO strength",-1)),tt(D("input",{type:"range",min:"0",max:"1",step:"0.01","onUpdate:modelValue":x[25]||(x[25]=E=>Q(e).aoStrength=E)},null,512),[[ft,Q(e).aoStrength,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[26]||(x[26]=E=>Q(e).aoStrength=E)},null,512),[[ft,Q(e).aoStrength,void 0,{number:!0}]])]),D("div",{class:Kt(["row",{dim:Q(e).aoStrength===0}])},[x[54]||(x[54]=D("label",null,"AO radius",-1)),tt(D("input",{type:"range",min:"0.01",max:"1",step:"0.01","onUpdate:modelValue":x[27]||(x[27]=E=>Q(e).aoRadius=E)},null,512),[[ft,Q(e).aoRadius,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[28]||(x[28]=E=>Q(e).aoRadius=E)},null,512),[[ft,Q(e).aoRadius,void 0,{number:!0}]])],2),D("div",{class:Kt(["row",{dim:Q(e).aoStrength===0}])},[x[55]||(x[55]=D("label",null,"AO max distance",-1)),tt(D("input",{type:"range",min:"0.01",max:"1",step:"0.01","onUpdate:modelValue":x[29]||(x[29]=E=>Q(e).aoMaxDistance=E)},null,512),[[ft,Q(e).aoMaxDistance,void 0,{number:!0}]]),tt(D("input",{type:"number",step:"0.01","onUpdate:modelValue":x[30]||(x[30]=E=>Q(e).aoMaxDistance=E)},null,512),[[ft,Q(e).aoMaxDistance,void 0,{number:!0}]])],2),(De(),Be(wt,null,Rn(a,E=>(De(),Be(wt,{key:E.title},[D("div",lD,[oi(Ve(E.title)+" ",1),D("span",cD,Ve(E.hint),1)]),(De(!0),Be(wt,null,Rn(E.knobs,N=>(De(),Be("div",{key:N.key,class:Kt(["row",{dim:N.dimUnless&&!N.dimUnless(Q(e))}])},[D("label",null,Ve(N.label),1),N.type==="select"?tt((De(),Be("select",{key:0,"onUpdate:modelValue":b=>Q(e)[N.key]=b},[(De(!0),Be(wt,null,Rn(N.options,b=>(De(),Be("option",{key:b.v,value:b.v},Ve(b.t),9,hD))),128))],8,uD)),[[_u,Q(e)[N.key],void 0,{number:!0}]]):N.type==="check"?tt((De(),Be("input",{key:1,type:"checkbox","onUpdate:modelValue":b=>Q(e)[N.key]=b},null,8,fD)),[[_h,Q(e)[N.key]]]):N.type==="color"?tt((De(),Be("input",{key:2,type:"color","onUpdate:modelValue":b=>Q(e)[N.key]=b},null,8,dD)),[[ft,Q(e)[N.key]]]):(De(),Be(wt,{key:3},[tt(D("input",{type:"range",min:N.min,max:N.max,step:N.step,"onUpdate:modelValue":b=>Q(e)[N.key]=b},null,8,pD),[[ft,Q(e)[N.key],void 0,{number:!0}]]),tt(D("input",{type:"number",step:N.step,"onUpdate:modelValue":b=>Q(e)[N.key]=b},null,8,mD),[[ft,Q(e)[N.key],void 0,{number:!0}]])],64))],2))),128))],64))),64)),x[60]||(x[60]=D("div",{class:"section"},[oi("Materials "),D("span",{class:"hint"},"(this year's; names shared across years)")],-1)),D("div",gD,[tt(D("input",{class:"filter",type:"text",placeholder:"filter...","onUpdate:modelValue":x[31]||(x[31]=E=>o.value=E)},null,512),[[ft,o.value]])]),D("div",vD,[x[56]||(x[56]=D("div",{class:"matRow head"},[D("span",null,"material"),D("span",{title:"gets snow lift"},"snow"),D("span",{title:"AO leaves it alone"},"no AO")],-1)),(De(!0),Be(wt,null,Rn(l.value,E=>(De(),Be("div",{key:E,class:"matRow"},[D("span",{class:"matName",title:E},Ve(E),9,_D),D("input",{type:"checkbox",checked:Q(e).snowLiftMaterials.includes(E),onChange:N=>c("snowLiftMaterials",E)},null,40,yD),D("input",{type:"checkbox",checked:Q(e).aoSkipMaterials.includes(E),onChange:N=>c("aoSkipMaterials",E)},null,40,xD)]))),128))]),D("div",bD,[x[57]||(x[57]=D("label",null,"Avatars unlit",-1)),tt(D("input",{type:"checkbox","onUpdate:modelValue":x[32]||(x[32]=E=>Q(e).avatarsUnlit=E)},null,512),[[_h,Q(e).avatarsUnlit]])]),D("div",MD,[D("button",{onClick:f},Ve(h.value?"Copied!":"Copy values"),1),D("button",{onClick:M},"Paste values"),D("button",{onClick:x[33]||(x[33]=E=>Q(dR)())},"Reset")]),d.value?(De(),Be("div",SD,[tt(D("textarea",{ref_key:"pasteArea",ref:v,"onUpdate:modelValue":x[34]||(x[34]=E=>_.value=E),placeholder:"paste the JSON here (Ctrl+V)",rows:"6"},null,512),[[ft,_.value]]),D("div",TD,[D("button",{onClick:x[35]||(x[35]=E=>P(_.value))},"Apply"),D("button",{onClick:x[36]||(x[36]=E=>d.value=!1)},"Cancel")])])):Jt("",!0),g.value?(De(),Be("div",{key:1,class:Kt(["pasteMsg",{bad:m.value}])},Ve(g.value),3)):Jt("",!0),D("pre",ED,Ve(u.value),1)],512),[[wc,!i.value]])],32)):Jt("",!0)}},AD=un(wD,[["__scopeId","data-v-7effadc5"]]),CD={class:"gameUILayer"},RD={__name:"GameUILayer",props:{scene:Object,gameState:Object},setup(n){const e=n,t=ct(""),i=ct("right"),r=Object.keys(Ri).sort(),s=Ht(()=>{var d,_;return r.indexOf((_=(d=e.gameState)==null?void 0:d.currentLevelKey)==null?void 0:_.value)}),a=Ht(()=>{const d=s.value;return d>0?r[d-1]:null}),o=Ht(()=>{const d=s.value;return d>=0&&d<r.length-1?r[d+1]:null}),l=Ht(()=>{if(!e.gameState)return!1;const d=!e.gameState.hideUI.value,_=e.gameState.mode.value===mr.MODE.PLAYING;return d&&_}),c=Ht(()=>{var d;return e.gameState?((d=e.gameState.isTransitioning)==null?void 0:d.value)===!0:!1});function u(d){i.value=d<e.gameState.currentLevelKey.value?"left":"right",t.value=d,e.gameState.switchLevel(d)}function h(){e.gameState.showMenu(mr.MENU.CATS)}function f(){e.gameState.showMenu(mr.MENU.GATCHA)}return(d,_)=>{var v;return De(),Be("div",CD,[tt(D("div",null,[a.value?(De(),Be("div",{key:0,class:"navArrow left",onClick:_[0]||(_[0]=g=>u(a.value))},[_[2]||(_[2]=D("svg",{viewBox:"0 0 100 100",class:"arrowIcon"},[D("path",{d:"M 25 20 L 85 50 L 25 80 Z",fill:"none",stroke:"white","stroke-width":"10","stroke-linejoin":"round"}),D("path",{d:"M 25 20 L 85 50 L 25 80 Z",fill:"white",stroke:"black","stroke-width":"6","stroke-linejoin":"round"})],-1)),D("span",null,Ve(a.value),1)])):Jt("",!0),o.value?(De(),Be("div",{key:1,class:"navArrow right",onClick:_[1]||(_[1]=g=>u(o.value))},[_[3]||(_[3]=D("svg",{viewBox:"0 0 100 100",class:"arrowIcon"},[D("path",{d:"M 25 20 L 85 50 L 25 80 Z",fill:"none",stroke:"white","stroke-width":"10","stroke-linejoin":"round"}),D("path",{d:"M 25 20 L 85 50 L 25 80 Z",fill:"white",stroke:"black","stroke-width":"6","stroke-linejoin":"round"})],-1)),D("span",null,Ve(o.value),1)])):Jt("",!0),Lt(wP,{isOpen:n.gameState.catsMenuOpen.value,gameState:n.gameState},null,8,["isOpen","gameState"]),Lt(FP,{isOpen:n.gameState.gatchaMenuOpen.value,gameState:n.gameState},null,8,["isOpen","gameState"]),Lt(xg,{icon:"cat_menu_icon",left:30,notificationCount:n.gameState.catsMenuCount.value,onClick:h},null,8,["notificationCount"]),Lt(xg,{icon:"gatcha_menu_icon",left:130,notificationCount:n.gameState.gatchaMenuCount.value,onClick:f},null,8,["notificationCount"]),Lt(dL,{modalManager:n.gameState.modalManager,bgmPlayer:n.gameState.bgmPlayer},null,8,["modalManager","bgmPlayer"]),Lt(bg,{gameState:n.gameState},null,8,["gameState"]),Lt(bg,{gameState:n.gameState,pullSize:Q(mr).MULTI_PULL_SIZE},null,8,["gameState","pullSize"])],512),[[wc,l.value]]),c.value?(De(),Wi(yL,{key:0,active:((v=n.gameState.isTransitioning)==null?void 0:v.value)||!1,direction:i.value,targetYear:t.value},null,8,["active","direction","targetYear"])):Jt("",!0),n.gameState.doingPull.value?(De(),Wi(eL,{key:1,gameState:n.gameState},null,8,["gameState"])):Jt("",!0),Lt(zL,{gameState:n.gameState},null,8,["gameState"]),Lt(KL),Lt(AD),Lt(PP)])}}},PD=un(RD,[["__scopeId","data-v-4317949d"]]),LD={key:0,class:"toastTitle"},DD={class:"toastMessage"},ID={__name:"ToastMsg",props:{toastManager:Object},setup(n){const e=n;return(t,i)=>(De(),Be("div",{class:Kt(["toastBody",{show:e.toastManager.showToast.value}])},[e.toastManager.currentMessage.value.title!=""?(De(),Be("div",LD,Ve(e.toastManager.currentMessage.value.title),1)):Jt("",!0),D("div",DD,Ve(e.toastManager.currentMessage.value.message),1)],2))}},UD=un(ID,[["__scopeId","data-v-1f554532"]]),ND={class:"modalBody"},OD={key:0,class:"modalTitle"},FD=["innerHTML"],kD={class:"closeButtonRow"},BD={__name:"ModalMsg",props:{modalManager:Object},setup(n){const e=n;return(t,i)=>(De(),Be("div",{class:Kt(["modalLayer",{show:e.modalManager.modalIsOpen.value}])},[D("div",ND,[e.modalManager.currentMessage.value.title!=""?(De(),Be("div",OD,Ve(e.modalManager.currentMessage.value.title),1)):Jt("",!0),D("div",{innerHTML:e.modalManager.currentMessage.value.message,class:"modalMessage"},null,8,FD),D("div",kD,[D("button",{onClick:i[0]||(i[0]=(...r)=>e.modalManager.closeModal&&e.modalManager.closeModal(...r))}," K ")])])],2))}},zD=un(BD,[["__scopeId","data-v-cdea9a92"]]);class HD{constructor(){this.currentMessage=ct({message:"",title:""}),this.modalIsOpen=ct(!1),this.modalQueue=[],this.currentCallback=null}showModal(e,t="",i=null){const r={message:e,title:t,callback:i};this.modalIsOpen.value?this.modalQueue.push(r):this.setCurrentModal(r)}setCurrentModal(e){this.currentMessage.value={message:e.message,title:e.title},this.currentCallback=e.callback,this.modalIsOpen.value=!0}closeModal(e){this.currentCallback&&this.currentCallback(e),this.modalIsOpen.value=!1,this.modalQueue.length>0&&setTimeout(()=>{this.setCurrentModal(this.modalQueue.shift())},500)}}class VD{constructor(){this.masterVolume=.5,this.isMuted=!1,this.initialized=!1,this.bgm=new Audio("assets/sfx/zbot_theme.mp3"),this.bgm.loop=!0,this.gatcha=new Audio("assets/sfx/zbot_gatcha.mp3"),this.gatcha.loop=!1,this.fadeRaf=null,this.isFading=!1,window.addEventListener("click",()=>{this.initialized||(this.initialized=!0,this.playBGM())},{once:!0})}playBGM(){this.initialized&&(this.bgm.paused&&(this.bgm.volume=0,this.bgm.play().catch(e=>console.warn("Audio play blocked",e))),this.crossFade(this.gatcha,this.bgm,1500))}playGatchaTheme(){this.initialized&&(this.gatcha.pause(),this.gatcha.currentTime=0,this.gatcha.onended=null,this.fadeOut(this.bgm,1e3,()=>{this.gatcha.currentTime=0,this.gatcha.volume=this.isMuted?0:this.masterVolume,this.gatcha.play().catch(e=>console.warn("Audio play blocked",e)),this.gatcha.onended=()=>{this.playBGM()}}))}setBGMTrack(e){if(this.bgm.src.includes(e))return;const t=!this.bgm.paused;this.bgm.pause(),this.bgm.src=e,this.bgm.load(),t&&this.bgm.play().catch(i=>console.warn("BGM update blocked",i))}setGatchaTrack(e){this.gatcha.pause(),this.gatcha.currentTime=0,this.gatcha.onended=null,this.gatcha.src=e,this.gatcha.load(),this.playBGM()}fadeOut(e,t,i){this.fadeRaf&&cancelAnimationFrame(this.fadeRaf),this.isFading=!0;const r=performance.now(),s=e.volume,a=o=>{const l=o-r,c=Math.max(0,Math.min(1,l/t));e.volume=Math.max(0,s*(1-c)),c<1?this.fadeRaf=requestAnimationFrame(a):(this.isFading=!1,this.fadeRaf=null,e.pause(),e.currentTime=0,i&&i())};this.fadeRaf=requestAnimationFrame(a)}crossFade(e,t,i){this.fadeRaf&&cancelAnimationFrame(this.fadeRaf),this.isFading=!0;const r=performance.now(),s=e.volume,a=t.volume,o=l=>{const c=l-r,u=Math.max(0,Math.min(1,c/i)),h=this.isMuted?0:this.masterVolume;e.volume=Math.max(0,s*(1-u)),t.volume=a+(h-a)*u,u<1?this.fadeRaf=requestAnimationFrame(o):(this.isFading=!1,this.fadeRaf=null,e.pause(),e.currentTime=0,t.volume=h)};this.fadeRaf=requestAnimationFrame(o)}setVolume(e){this.masterVolume=Math.max(0,Math.min(1,parseFloat(e))),this.isFading||this.applyVolume()}toggleMute(e){this.isMuted=e,this.isFading||this.applyVolume()}applyVolume(){const e=this.isMuted?0:this.masterVolume;this.bgm.paused||(this.bgm.volume=e),this.gatcha.paused||(this.gatcha.volume=e)}playSFX(e){if(this.isMuted)return;let t=e;typeof e=="string"&&(t=new Audio(e)),t.currentTime=0,t.volume=this.masterVolume,t.play().catch(i=>console.warn("SFX blocked",i))}}const GD={__name:"App",setup(n){const e=new IR,t=new VD,i=new OR(3,t),r=new HD,s=new mr(e,i,r,t);return window.b=t,window.s=e,window.t=i,window.m=r,window.g=s,(a,o)=>(De(),Be("main",null,[Lt(fP,{gameState:Q(s)},null,8,["gameState"]),Lt(pP,{scene:Q(e)},null,8,["scene"]),Lt(gP),Lt(PD,{scene:Q(e),gameState:Q(s)},null,8,["scene","gameState"]),Lt(UD,{toastManager:Q(i)},null,8,["toastManager"]),Lt(zD,{modalManager:Q(r)},null,8,["modalManager"])]))}};AS(GD).mount("#app");
