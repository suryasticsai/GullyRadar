var ig=Object.defineProperty;var rg=(n,t,e)=>t in n?ig(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Yi=(n,t,e)=>rg(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Hu(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const Ae={},Ir=[],fi=()=>{},ap=()=>!1,el=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),nl=n=>n.startsWith("onUpdate:"),Ve=Object.assign,Gu=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},sg=Object.prototype.hasOwnProperty,ve=(n,t)=>sg.call(n,t),ee=Array.isArray,Or=n=>Os(n)==="[object Map]",Oc=n=>Os(n)==="[object Set]",lf=n=>Os(n)==="[object Date]",re=n=>typeof n=="function",ke=n=>typeof n=="string",ur=n=>typeof n=="symbol",Pe=n=>n!==null&&typeof n=="object",lp=n=>(Pe(n)||re(n))&&re(n.then)&&re(n.catch),og=Object.prototype.toString,Os=n=>og.call(n),ag=n=>Os(n).slice(8,-1),lg=n=>Os(n)==="[object Object]",Vu=n=>ke(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,co=Hu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),cg=1e4,il=n=>{let t=Object.create(null),e=0;return r=>{const s=t[r];return s!==void 0?s:(++e>cg&&(t=Object.create(null),e=1),t[r]=n(r))}},ug=/-\w/g,_n=il(n=>n.replace(ug,t=>t.slice(1).toUpperCase())),hg=/\B([A-Z])/g,Xr=il(n=>n.replace(hg,"-$1").toLowerCase()),rl=il(n=>n.charAt(0).toUpperCase()+n.slice(1)),kl=il(n=>n?`on${rl(n)}`:""),ui=(n,t)=>!Object.is(n,t),Hl=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},cp=(n,t,e,r=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:r,value:e})},fg=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let cf;const sl=()=>cf||(cf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ys(n){if(ee(n)){const t={};for(let e=0;e<n.length;e++){const r=n[e],s=ke(r)?_g(r):ys(r);if(s)for(const a in s)t[a]=s[a]}return t}else if(ke(n)||Pe(n))return n}const dg=/;(?![^(]*\))/g,pg=/:([^]+)/,mg=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function _g(n){const t={};return n.replace(mg,e=>e.startsWith("/*")?"":e).split(dg).forEach(e=>{if(e){const r=e.split(pg);r.length>1&&(t[r[0].trim()]=r[1].trim())}}),t}function xo(n){let t="";if(ke(n))t=n;else if(ee(n))for(let e=0;e<n.length;e++){const r=xo(n[e]);r&&(t+=r+" ")}else if(Pe(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const gg="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",vg=Hu(gg);function up(n){return!!n||n===""}function xg(n,t,e){if(n.length!==t.length)return!1;let r=!0;for(let s=0;r&&s<n.length;s++)r=ol(n[s],t[s],e);return r}function uf(n,t,e){if(n.size!==t.size)return!1;const r=Array.from(t),s=new Uint8Array(r.length);for(const a of n){let l=-1;for(let u=0;u<r.length;u++)if(!s[u]&&ol(a,r[u],e)){l=u;break}if(l<0)return!1;s[l]=1}return!0}function yg(n,t,e){let r=Or(n),s=Or(t);if(r||s||(r=Oc(n),s=Oc(t),r||s))return r&&s?uf(n,t,e):!1;const a=Object.keys(n).length,l=Object.keys(t).length;if(a!==l)return!1;for(const u in n){const h=ve(n,u),d=ve(t,u);if(h&&!d||!h&&d||!ol(n[u],t[u],e))return!1}return ff(n)===ff(t)}function hf(n,t,e,r){e||(e=[new Map,new Map]);const[s,a]=e;if(s.has(n)||a.has(t))return s.get(n)===t&&a.get(t)===n;s.set(n,t),a.set(t,n);const l=r(n,t,e);return s.delete(n),a.delete(t),l}function ol(n,t,e){if(n===t)return!0;let r=lf(n),s=lf(t);return r||s?r&&s?n.getTime()===t.getTime():!1:(r=ur(n),s=ur(t),r||s?n===t:(r=ee(n),s=ee(t),r||s?r&&s?hf(n,t,e,xg):!1:(r=Pe(n),s=Pe(t),r||s?!r||!s?!1:hf(n,t,e,yg):String(n)===String(t))))}function ff(n){return Object.getPrototypeOf(n)===null&&n[Symbol.toPrimitive]==null&&typeof n.toString!="function"&&typeof n.valueOf!="function"?Os(n):String(n)}/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let $e;class Mg{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&$e&&($e.active?(this.parent=$e,this.index=($e.scopes||($e.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes){const r=this.scopes.slice();for(t=0,e=r.length;t<e;t++)r[t].pause()}for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes){const s=this.scopes.slice();for(t=0,e=s.length;t<e;t++)s[t].resume()}const r=this.effects.slice();for(t=0,e=r.length;t<e;t++)r[t].resume()}}run(t){if(this._active){const e=$e;try{return $e=this,t()}finally{$e=e}}}on(){++this._on===1&&(this.prevScope=$e,$e=this)}off(){if(this._on>0&&--this._on===0){if($e===this)$e=this.prevScope;else{let t=$e;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,r;for(e=0,r=this.effects.length;e<r;e++)this.effects[e].stop();for(this.effects.length=0,e=0,r=this.cleanups.length;e<r;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(e=0,r=s.length;e<r;e++)s[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Sg(){return $e}let we;const Gl=new WeakSet;class hp{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,$e&&($e.active?$e.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Gl.has(this)&&(Gl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dp(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,df(this),pp(this);const t=we,e=Kn;we=this,Kn=!0;try{return this.fn()}finally{mp(this),we=t,Kn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)Zu(t);this.deps=this.depsTail=void 0,df(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Gl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Uc(this)&&this.run()}get dirty(){return Uc(this)}}let fp=0,uo,ho;function dp(n,t=!1){if(n.flags|=8,t){n.next=ho,ho=n;return}n.next=uo,uo=n}function Wu(){fp++}function Xu(){if(--fp>0)return;if(ho){let t=ho;for(ho=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;uo;){let t=uo;for(uo=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(r){n||(n=r)}t=e}}if(n)throw n}function pp(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function mp(n){let t,e=n.depsTail,r=e;for(;r;){const s=r.prevDep;r.version===-1?(r===e&&(e=s),Zu(r),Eg(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=s}n.deps=t,n.depsTail=e}function Uc(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(_p(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function _p(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===yo)||(n.globalVersion=yo,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Uc(n))))return;n.flags|=2;const t=n.dep,e=we,r=Kn;we=n,Kn=!0;try{pp(n);const s=n.fn(n._value);(t.version===0||ui(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{we=e,Kn=r,mp(n),n.flags&=-3}}function Zu(n,t=!1){const{dep:e,prevSub:r,nextSub:s}=n;if(r&&(r.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=r,n.nextSub=void 0),e.subs===n&&(e.subs=r,!r&&e.computed)){e.computed.flags&=-5;for(let a=e.computed.deps;a;a=a.nextDep)Zu(a,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function Eg(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Kn=!0;const gp=[];function pi(){gp.push(Kn),Kn=!1}function mi(){const n=gp.pop();Kn=n===void 0?!0:n}function df(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=we;we=void 0;try{t()}finally{we=e}}}let yo=0;class Tg{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class qu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!we||!Kn||we===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==we)e=this.activeLink=new Tg(we,this),we.deps?(e.prevDep=we.depsTail,we.depsTail.nextDep=e,we.depsTail=e):we.deps=we.depsTail=e,vp(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const r=e.nextDep;r.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=r),e.prevDep=we.depsTail,e.nextDep=void 0,we.depsTail.nextDep=e,we.depsTail=e,we.deps===e&&(we.deps=r)}return e}trigger(t){this.version++,yo++,this.notify(t)}notify(t){Wu();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Xu()}}}function vp(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let r=t.deps;r;r=r.nextDep)vp(r)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Fc=new WeakMap,Ur=Symbol(""),Bc=Symbol(""),Mo=Symbol("");function on(n,t,e){if(Kn&&we){let r=Fc.get(n);r||Fc.set(n,r=new Map);let s=r.get(e);s||(r.set(e,s=new qu),s.map=r,s.key=e),s.track()}}function Ii(n,t,e,r,s,a){const l=Fc.get(n);if(!l){yo++;return}const u=h=>{h&&h.trigger()};if(Wu(),t==="clear")l.forEach(u);else{const h=ee(n),d=h&&Vu(e);if(h&&e==="length"){const p=Number(r);l.forEach((m,_)=>{(_==="length"||_===Mo||!ur(_)&&_>=p)&&u(m)})}else switch((e!==void 0||l.has(void 0))&&u(l.get(e)),d&&u(l.get(Mo)),t){case"add":h?d&&u(l.get("length")):(u(l.get(Ur)),Or(n)&&u(l.get(Bc)));break;case"delete":h||(u(l.get(Ur)),Or(n)&&u(l.get(Bc)));break;case"set":Or(n)&&u(l.get(Ur));break}}Xu()}function es(n){const t=Se(n);return t===n||(on(t,"iterate",Mo),jn(n))?t:Bi(n)?Fr(n)?t.map(e=>Hr(_i(e))):t.map(Hr):t.map(_i)}function Yu(n){return on(n=Se(n),"iterate",Mo),n}function oi(n,t){return Bi(n)?Hr(Fr(n)?_i(t):t):_i(t)}const bg={__proto__:null,[Symbol.iterator](){return Vl(this,Symbol.iterator,n=>oi(this,n))},concat(...n){return es(this).concat(...n.map(t=>ee(t)?es(t):t))},entries(){return Vl(this,"entries",n=>(n[1]=oi(this,n[1]),n))},every(n,t){return Si(this,"every",n,t,void 0,arguments)},filter(n,t){return Si(this,"filter",n,t,e=>e.map(r=>oi(this,r)),arguments)},find(n,t){return Si(this,"find",n,t,e=>oi(this,e),arguments)},findIndex(n,t){return Si(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return Si(this,"findLast",n,t,e=>oi(this,e),arguments)},findLastIndex(n,t){return Si(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return Si(this,"forEach",n,t,void 0,arguments)},includes(...n){return Wl(this,"includes",n)},indexOf(...n){return Wl(this,"indexOf",n)},join(n){return es(this).join(n)},lastIndexOf(...n){return Wl(this,"lastIndexOf",n)},map(n,t){return Si(this,"map",n,t,void 0,arguments)},pop(){return $s(this,"pop")},push(...n){return $s(this,"push",n)},reduce(n,...t){return mf(this,"reduce",n,t)},reduceRight(n,...t){return mf(this,"reduceRight",n,t)},shift(){return $s(this,"shift")},some(n,t){return Si(this,"some",n,t,void 0,arguments)},splice(...n){return $s(this,"splice",n)},toReversed(){return es(this).toReversed()},toSorted(n){return es(this).toSorted(n)},toSpliced(...n){return es(this).toSpliced(...n)},unshift(...n){return $s(this,"unshift",n)},values(){return Vl(this,"values",n=>oi(this,n))}};function Vl(n,t,e){const r=Yu(n),s=r[t],a=s.call(r);if(r!==n&&!jn(n)){if(a[Symbol.toStringTag]==="Array Iterator"){const l=Object.create(Object.getPrototypeOf(a));return l.next=()=>pf(a.next(),e),s!==xp[t]&&Object.defineProperties(l,{return:{get(){const u=a.return;return typeof u=="function"?u.bind(a):u}},throw:{get(){const u=a.throw;return typeof u=="function"?u.bind(a):u}}}),l}a._next=a.next,a.next=()=>pf(a._next(),e)}return a}function pf(n,t){return n.done||(n.value=t(n.value)),n}const xp=Array.prototype;function Si(n,t,e,r,s,a){const l=Yu(n),u=l!==n&&!jn(n),h=l[t];if(h!==xp[t]){const m=h.apply(n,a);return u?_i(m):m}let d=e;l!==n&&(u?d=function(m,_){return e.call(this,oi(n,m),_,n)}:e.length>2&&(d=function(m,_){return e.call(this,m,_,n)}));const p=h.call(l,d,r);return u&&s?s(p):p}function mf(n,t,e,r){const s=Yu(n),a=s!==n&&!jn(n);let l=e,u=!1;s!==n&&(a?(u=r.length===0,l=function(d,p,m){return u&&(u=!1,d=oi(n,d)),e.call(this,d,oi(n,p),m,n)}):e.length>3&&(l=function(d,p,m){return e.call(this,d,p,m,n)}));const h=s[t](l,...r);return u?oi(n,h):h}function Wl(n,t,e){const r=Se(n);on(r,"iterate",Mo);const s=r[t](...e);return(s===-1||s===!1)&&$u(e[0])?(e[0]=Se(e[0]),r[t](...e)):s}function $s(n,t,e=[]){pi(),Wu();const r=Se(n)[t].apply(n,e);return Xu(),mi(),r}const wg=Hu("__proto__,__v_isRef,__isVue"),yp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(ur));function Ag(n){ur(n)||(n=String(n));const t=Se(this);return on(t,"has",n),t.hasOwnProperty(n)}class Mp{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,r){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,a=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return a;if(e==="__v_raw")return r===(s?a?Fg:bp:a?Tp:Ep).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(r)?t:void 0;const l=ee(t);if(!s){let h;if(l&&(h=bg[e]))return h;if(e==="hasOwnProperty")return Ag}const u=Reflect.get(t,e,ln(t)?t:r);if((ur(e)?yp.has(e):wg(e))||(s||on(t,"get",e),a))return u;if(ln(u)){const h=l&&Vu(e)?u:u.value;return s&&Pe(h)?kc(h):h}return Pe(u)?s?kc(u):al(u):u}}class Sp extends Mp{constructor(t=!1){super(!1,t)}set(t,e,r,s){let a=t[e];const l=ee(t)&&Vu(e);if(!this._isShallow){const d=Bi(a);if(!jn(r)&&!Bi(r)&&(a=Se(a),r=Se(r)),!l&&ln(a)&&!ln(r))return d||(a.value=r),!0}const u=l?Number(e)<t.length:ve(t,e),h=Reflect.set(t,e,r,ln(t)?t:s);return t===Se(s)&&h&&(u?ui(r,a)&&Ii(t,"set",e,r):Ii(t,"add",e,r)),h}deleteProperty(t,e){const r=ve(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&r&&Ii(t,"delete",e,void 0),s}has(t,e){const r=Reflect.has(t,e);return(!ur(e)||!yp.has(e))&&on(t,"has",e),r}ownKeys(t){return on(t,"iterate",ee(t)?"length":Ur),Reflect.ownKeys(t)}}class Pg extends Mp{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const Cg=new Sp,Rg=new Pg,Lg=new Sp(!0);const zc=n=>n,ea=n=>Reflect.getPrototypeOf(n);function Ig(n,t,e){return function(...r){const s=this.__v_raw,a=Se(s),l=Or(a),u=n==="entries"||n===Symbol.iterator&&l,h=n==="keys"&&l,d=s[n](...r),p=e?zc:t?Hr:_i;return!t&&on(a,"iterate",h?Bc:Ur),Ve(Object.create(d),{next(){const{value:m,done:_}=d.next();return _?{value:m,done:_}:{value:u?[p(m[0]),p(m[1])]:p(m),done:_}}})}}function na(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function Dg(n,t){const e={get(s){const a=this.__v_raw,l=Se(a),u=Se(s);n||(ui(s,u)&&on(l,"get",s),on(l,"get",u));const{has:h}=ea(l),d=t?zc:n?Hr:_i;if(h.call(l,s))return d(a.get(s));if(h.call(l,u))return d(a.get(u));a!==l&&a.get(s)},get size(){const s=this.__v_raw;return!n&&on(Se(s),"iterate",Ur),s.size},has(s){const a=this.__v_raw,l=Se(a),u=Se(s);return n||(ui(s,u)&&on(l,"has",s),on(l,"has",u)),s===u?a.has(s):a.has(s)||a.has(u)},forEach(s,a){const l=this,u=l.__v_raw,h=Se(u),d=t?zc:n?Hr:_i;return!n&&on(h,"iterate",Ur),u.forEach((p,m)=>s.call(a,d(p),d(m),l))}};return Ve(e,n?{add:na("add"),set:na("set"),delete:na("delete"),clear:na("clear")}:{add(s){const a=Se(this),l=ea(a),u=Se(s),h=!t&&!jn(s)&&!Bi(s)?u:s;return l.has.call(a,h)||ui(s,h)&&l.has.call(a,s)||ui(u,h)&&l.has.call(a,u)||(a.add(h),Ii(a,"add",h,h)),this},set(s,a){!t&&!jn(a)&&!Bi(a)&&(a=Se(a));const l=Se(this),{has:u,get:h}=ea(l);let d=u.call(l,s);d||(s=Se(s),d=u.call(l,s));const p=h.call(l,s);return l.set(s,a),d?ui(a,p)&&Ii(l,"set",s,a):Ii(l,"add",s,a),this},delete(s){const a=Se(this),{has:l,get:u}=ea(a);let h=l.call(a,s);h||(s=Se(s),h=l.call(a,s)),u&&u.call(a,s);const d=a.delete(s);return h&&Ii(a,"delete",s,void 0),d},clear(){const s=Se(this),a=s.size!==0,l=s.clear();return a&&Ii(s,"clear",void 0,void 0),l}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=Ig(s,n,t)}),e}function Ku(n,t){const e=Dg(n,t);return(r,s,a)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_isShallow"?t:s==="__v_raw"?r:Reflect.get(ve(e,s)&&s in r?e:r,s,a)}const Ng={get:Ku(!1,!1)},Og={get:Ku(!1,!0)},Ug={get:Ku(!0,!1)};const Ep=new WeakMap,Tp=new WeakMap,bp=new WeakMap,Fg=new WeakMap;function Bg(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function al(n){return Bi(n)?n:ju(n,!1,Cg,Ng,Ep)}function wp(n){return ju(n,!1,Lg,Og,Tp)}function kc(n){return ju(n,!0,Rg,Ug,bp)}function ju(n,t,e,r,s){if(!Pe(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const a=s.get(n);if(a)return a;const l=Bg(ag(n));if(l===0)return n;const u=new Proxy(n,l===2?r:e);return s.set(n,u),u}function Fr(n){return Bi(n)?Fr(n.__v_raw):!!(n&&n.__v_isReactive)}function Bi(n){return!!(n&&n.__v_isReadonly)}function jn(n){return!!(n&&n.__v_isShallow)}function $u(n){return n?!!n.__v_raw:!1}function Se(n){const t=n&&n.__v_raw;return t?Se(t):n}function zg(n){return!ve(n,"__v_skip")&&Object.isExtensible(n)&&cp(n,"__v_skip",!0),n}const _i=n=>Pe(n)?al(n):n,Hr=n=>Pe(n)?kc(n):n;function ln(n){return n?n.__v_isRef===!0:!1}function Je(n){return Ap(n,!1)}function kg(n){return Ap(n,!0)}function Ap(n,t){return ln(n)?n:new Hg(n,t)}class Hg{constructor(t,e){this.dep=new qu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:Se(t),this._value=e?t:_i(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,r=this.__v_isShallow||jn(t)||Bi(t);t=r?t:Se(t),ui(t,e)&&(this._rawValue=t,this._value=r?t:_i(t),this.dep.trigger())}}function Ms(n){return ln(n)?n.value:n}const Gg={get:(n,t,e)=>t==="__v_raw"?n:Ms(Reflect.get(n,t,e)),set:(n,t,e,r)=>{const s=n[t];return ln(s)&&!ln(e)?(s.value=e,!0):Reflect.set(n,t,e,r)}};function Pp(n){return Fr(n)?n:new Proxy(n,Gg)}class Vg{constructor(t,e,r){this.fn=t,this.setter=e,this._value=void 0,this.dep=new qu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=yo-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=r}notify(){if(this.flags|=16,!(this.flags&8)&&we!==this)return dp(this,!0),!0}get value(){const t=this.dep.track();return _p(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Wg(n,t,e=!1){let r,s;return re(n)?r=n:(r=n.get,s=n.set),new Vg(r,s,e)}const ia={},Ha=new WeakMap;let Ar;function Xg(n,t=!1,e=Ar){if(e){let r=Ha.get(e);r||Ha.set(e,r=[]),r.push(n)}}function Zg(n,t,e=Ae){const{immediate:r,deep:s,once:a,scheduler:l,augmentJob:u,call:h}=e,d=D=>s?D:jn(D)||s===!1||s===0?or(D,1):or(D);let p,m,_,x,M=!1,E=!1;if(ln(n)?(m=()=>n.value,M=jn(n)):Fr(n)?(m=()=>d(n),M=!0):ee(n)?(E=!0,M=n.some(D=>Fr(D)||jn(D)),m=()=>n.map(D=>{if(ln(D))return D.value;if(Fr(D))return d(D);if(re(D))return h?h(D,2):D()})):re(n)?t?m=h?()=>h(n,2):n:m=()=>{if(_){pi();try{_()}finally{mi()}}const D=Ar;Ar=p;try{return h?h(n,3,[x]):n(x)}finally{Ar=D}}:m=fi,t&&s){const D=m,X=s===!0?1/0:s;m=()=>or(D(),X)}const g=Sg(),y=()=>{p.stop(),g&&g.active&&Gu(g.effects,p)};if(a&&t){const D=t;t=(...X)=>{try{return D(...X)}finally{y()}}}let N=E?new Array(n.length).fill(ia):ia;const P=D=>{if(!(!(p.flags&1)||!p.dirty&&!D))if(t){const X=p.run();if(D||s||M||(E?X.some((z,U)=>ui(z,N[U])):ui(X,N))){const z=Ar;pi();try{_&&_(),Ar=p;const U=[X,N===ia?void 0:E&&N[0]===ia?[]:N,x];N=X,h?h(t,3,U):t(...U)}finally{Ar=z,mi()}}}else p.run()};return u&&u(P),p=new hp(m),p.scheduler=l?()=>l(P,!1):P,x=D=>Xg(D,!1,p),_=p.onStop=()=>{const D=Ha.get(p);if(D){if(h)h(D,4);else for(const X of D)X();Ha.delete(p)}},t?r?P(!0):N=p.run():l?l(P.bind(null,!0),!0):p.run(),y.pause=p.pause.bind(p),y.resume=p.resume.bind(p),y.stop=y,y}function or(n,t=1/0,e){if(t<=0||!Pe(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,ln(n))or(n.value,t,e);else if(ee(n))for(let r=0;r<n.length;r++)or(n[r],t,e);else if(Oc(n)||Or(n))n.forEach(r=>{or(r,t,e)});else if(lg(n)){for(const r in n)or(n[r],t,e);for(const r of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,r)&&or(n[r],t,e)}return n}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ro(n,t,e,r){try{return r?n(...r):n()}catch(s){ll(s,t,e)}}function $n(n,t,e,r){if(re(n)){const s=Ro(n,t,e,r);return s&&lp(s)&&s.catch(a=>{ll(a,t,e,void 0,!0)}),s}if(ee(n)){const s=[];for(let a=0;a<n.length;a++)s.push($n(n[a],t,e,r));return s}}function ll(n,t,e,r=!0,s=!1){const a=t?t.vnode:null,{errorHandler:l,throwUnhandledErrorInProduction:u}=t&&t.appContext.config||Ae;if(t){let h=t.parent;const d=t.proxy,p=`https://vuejs.org/error-reference/#runtime-${e}`;for(;h;){const m=h.ec;if(m&&!h.isUnmounted&&(!s||h.scope.active)){for(let _=0;_<m.length;_++)if(m[_](n,d,p)===!1)return}h=h.parent}if(l){pi(),Ro(l,null,10,[n,d,p]),mi();return}}qg(n,e,a,r,u)}function qg(n,t,e,r=!0,s=!1){if(s)throw n;console.error(n)}const pn=[];let Hn=-1;const ai=[];let ir=null,_s=0;const Cp=Promise.resolve();let Ga=null;function Va(n){const t=Ga||Cp;return n?t.then(this?n.bind(this):n):t}function Yg(n){let t=Hn+1,e=pn.length;for(;t<e;){const r=t+e>>>1,s=pn[r],a=So(s);a<n||a===n&&s.flags&2?t=r+1:e=r}return t}function Ju(n){if(!(n.flags&1)){const t=So(n),e=pn[pn.length-1];!e||!(n.flags&2)&&t>=So(e)?pn.push(n):pn.splice(Yg(t),0,n),n.flags|=1,Rp()}}function Rp(){Ga||(Ga=Cp.then(Dp))}function Kg(n){if(!ee(n))ir&&n.id===-1?ir.splice(_s+1,0,n):n.flags&1||(ai.push(n),n.flags|=1);else for(let t=0;t<n.length;t++)ai.push(n[t]);Rp()}function Lp(n,t,e,r=Hn+1){for(;r<pn.length;r++){const s=pn[r];if(s&&s.flags&2){if(n&&s.id!==n.uid||t!==void 0&&!(s.id>=t))continue;pn.splice(r,1),r=n?r-1:Hn,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function Ip(n,t,e=0){if(ai.length){let r=ai,s=0;if(t){r=[];for(let l=0;l<ai.length;l++){const u=ai[l];(u.i!==void 0?!u.i||u.i.uid<e:t.has(u))?ai[s++]=u:r.push(u)}}const a=[...new Set(r)].sort((l,u)=>So(l)-So(u));if(ai.length=s,ir){for(let l=0;l<a.length;l++)ir.push(a[l]);return}for(ir=a,_s=0;_s<ir.length;_s++){const l=ir[_s];l.flags&4&&(l.flags&=-2),l.flags&8||l(),l.flags&=-2}ir=null,_s=0}}let Xl=!1;function jg(n,t){if(Xl){n();return}const e=t===void 0?void 0:new Set(ai);n(),Xl=!0;try{Lp(void 0,t),Ip(void 0,e,t)}finally{Xl=!1}}const So=n=>n.id==null?n.flags&2?-1:1/0:n.id;function Dp(n){try{for(Hn=0;Hn<pn.length;Hn++){const t=pn[Hn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ro(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Hn<pn.length;Hn++){const t=pn[Hn];t&&(t.flags&=-2)}Hn=-1,pn.length=0,Ip(),Ga=null,(pn.length||ai.length)&&Dp()}}let Zn=null,Np=null;function Wa(n){const t=Zn;return Zn=n,Np=n&&n.type.__scopeId||null,t}function $g(n,t=Zn,e){if(!t||n._n)return n;const r=(...s)=>{r._d&&qa(-1);const a=Wa(t),l=Br.length;let u;try{u=n(...s)}finally{for(let h=Br.length;h>l;h--)rm();Wa(a),r._d&&qa(1)}return u};return r._n=!0,r._c=!0,r._d=!0,r}function xr(n,t,e,r){let s=n;if(r==="beforeMount")n._mount=n;else if(r==="beforeUpdate"){const u=t&&t._mount;u&&(u._latest=n,n._mount=u)}else if(r==="mounted"){const u=n._latest;n._mount=n._latest=void 0,u&&(s=u,u._mount=void 0)}const a=s.dirs,l=t&&t.dirs;for(let u=0;u<a.length;u++){let h=a[u];l?h.oldValue=l[u].value:r==="mounted"&&h.oldValue!==void 0&&(h=Ve({},h,{oldValue:void 0}));let d=h.dir[r];d&&(pi(),$n(d,e,8,[n.el,h,s,t]),mi())}}function La(n,t){if(an){let e=an.provides;const r=an.parent&&an.parent.provides;r===e&&(e=an.provides=Object.create(r)),e[n]=t}}function di(n,t,e=!1){const r=$v();if(r||Ss){let s=Ss?Ss._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&re(t)?t.call(r&&r.proxy):t}}const Jg=Symbol.for("v-scx"),Qg=()=>di(Jg);function hi(n,t,e){return Op(n,t,e)}function Op(n,t,e=Ae){const{immediate:r,deep:s,flush:a,once:l}=e,u=Ve({},e),h=t&&r||!t&&a!=="post";let d;if(Ao){if(a==="sync"){const x=Qg();d=x.__watcherHandles||(x.__watcherHandles=[])}else if(!h){const x=()=>{};return x.stop=fi,x.resume=fi,x.pause=fi,x}}const p=an;u.call=(x,M,E)=>$n(x,p,M,E);let m=!1;a==="post"?u.scheduler=x=>{x.i=p,hn(x,p&&p.suspense)}:a!=="sync"&&(m=!0,u.scheduler=(x,M)=>{M?x():Ju(x)}),u.augmentJob=x=>{t&&(x.flags|=4),m&&(x.flags|=2,p&&(x.id=p.uid,x.i=p))};const _=Zg(n,t,u);return Ao&&(d?d.push(_):h&&_()),_}function tv(n,t,e){const r=this.proxy,s=ke(n)?n.includes(".")?Up(r,n):()=>r[n]:n.bind(r,r);let a;re(t)?a=t:(a=t.handler,e=t);const l=Lo(this),u=Op(s,a.bind(r),e);return l(),u}function Up(n,t){const e=t.split(".");return()=>{let r=n;for(let s=0;s<e.length&&r;s++)r=r[e[s]];return r}}const ev=Symbol("_vte"),cl=n=>n.__isTeleport,Zl=Symbol("_leaveCb");function nv(n){let t=n[0];if(n.length>1){for(const e of n)if(e.type!==Jn){t=e;break}}return t}function Fp(n){if(!th(n))return cl(n.type)&&n.children?nv(n.children):n;if(n.component)return n.component.subTree;const{shapeFlag:t,children:e}=n;if(e){if(t&16)return e[0];if(t&32&&re(e.default))return e.default()}}function fo(n,t){if(n.shapeFlag&6&&n.component){n.transition=t;const e=n.component.subTree;fo(cl(e.type)&&Fp(e)||e,t)}else if(n.shapeFlag&128){const e=n.suspense;if(e){const r=e.isHydrating?e.pendingBranch:e.activeBranch;r&&fo(r,t.clone(r))}else n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)}else if(n.transition=t,n.type===Vn&&ee(n.children)){const e=Xp(n.children,!1);e&&fo(e,t)}}function Hc(n){if(n.component)return Hc(n.component.subTree);if(n.type===Vn){const t=ee(n.children)&&Xp(n.children,!1);return t?Hc(t):void 0}if(n.type!==Jn)return n}function Qu(n,t){return re(n)?Ve({name:n.name},t,{setup:n}):n}function Bp(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function _f(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Xa=new WeakMap;function po(n,t,e,r,s=!1){if(ee(n)){n.forEach((E,g)=>po(E,t&&(ee(t)?t[g]:t),e,r,s));return}if(mo(r)&&!s){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&po(n,t,e,r.component.subTree);return}const a=r.shapeFlag&4?oh(r.component):r.el,l=s?null:a,{i:u,r:h}=n,d=t&&t.r,p=u.refs===Ae?u.refs={}:u.refs,m=u.setupState,_=Se(m),x=m===Ae?ap:E=>_f(p,E)?!1:ve(_,E),M=(E,g)=>!(g&&_f(p,g));if(d!=null&&d!==h){if(gf(t),ke(d))p[d]=null,x(d)&&(m[d]=null);else if(ln(d)){const E=t;M(d,E.k)&&(d.value=null),E.k&&(p[E.k]=null)}}if(re(h))Ro(h,u,12,[l,p]);else{const E=ke(h),g=ln(h);if(E||g){const y=()=>{if(n.f){const N=E?x(h)?m[h]:p[h]:M()||!n.k?h.value:p[n.k];if(s)ee(N)&&Gu(N,a);else if(ee(N))N.includes(a)||N.push(a);else if(E)p[h]=[a],x(h)&&(m[h]=p[h]);else{const P=[a];M(h,n.k)&&(h.value=P),n.k&&(p[n.k]=P)}}else E?(p[h]=l,x(h)&&(m[h]=l)):g&&(M(h,n.k)&&(h.value=l),n.k&&(p[n.k]=l))};if(l){const N=()=>{y(),Xa.delete(n)};N.id=-1,Xa.set(n,N),hn(N,e)}else gf(n),y()}}}function gf(n){const t=Xa.get(n);t&&(t.flags|=8,Xa.delete(n))}sl().requestIdleCallback;sl().cancelIdleCallback;const mo=n=>!!n.type.__asyncLoader,th=n=>n.type.__isKeepAlive;function iv(n,t){zp(n,"a",t)}function rv(n,t){zp(n,"da",t)}function zp(n,t,e=an){const r=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(Eo(t,r,e),e){let s=e.parent;for(;s&&s.parent;)th(s.parent.vnode)&&sv(r,t,e,s),s=s.parent}}function sv(n,t,e,r){const s=Eo(t,n,r,!0),a=Eo("um",()=>Gu(r[t],s),e);a.flags=16}function Eo(n,t,e=an,r=!1){if(e){const s=e[n]||(e[n]=[]),a=t.__weh||(t.__weh=(...l)=>{pi();const u=Lo(e),h=$n(t,e,n,l);return u(),mi(),h});return r?s.unshift(a):s.push(a),a}}const Gi=n=>(t,e=an)=>{(!Ao||n==="sp")&&Eo(n,(...r)=>t(...r),e)},ov=Gi("bm"),eh=Gi("m"),av=Gi("bu"),lv=Gi("u"),nh=Gi("bum"),kp=Gi("um"),cv=Gi("sp"),uv=Gi("rtg"),hv=Gi("rtc");function fv(n,t=an){Eo("ec",n,t)}const dv="components";function pv(n,t){return _v(dv,n,!0,t)||n}const mv=Symbol.for("v-ndc");function _v(n,t,e=!0,r=!1){const s=Zn||an;if(s){const a=s.type;{const u=nx(a,!1);if(u&&(u===t||u===_n(t)||u===rl(_n(t))))return a}const l=vf(s[n]||a[n],t)||vf(s.appContext[n],t);return!l&&r?a:l}}function vf(n,t){return n&&(n[t]||n[_n(t)]||n[rl(_n(t))])}const Gc=n=>n?cm(n)?oh(n):Gc(n.parent):null,_o=Ve(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Gc(n.parent),$root:n=>Gc(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>Gp(n),$forceUpdate:n=>n.f||(n.f=()=>{Ju(n.update)}),$nextTick:n=>n.n||(n.n=Va.bind(n.proxy)),$watch:n=>tv.bind(n)}),ql=(n,t)=>n!==Ae&&!n.__isScriptSetup&&ve(n,t),gv={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:r,data:s,props:a,accessCache:l,type:u,appContext:h}=n;if(t[0]!=="$"){const _=l[t];if(_!==void 0)switch(_){case 1:return r[t];case 2:return s[t];case 4:return e[t];case 3:return a[t]}else{if(ql(r,t))return l[t]=1,r[t];if(s!==Ae&&ve(s,t))return l[t]=2,s[t];if(ve(a,t))return l[t]=3,a[t];if(e!==Ae&&ve(e,t))return l[t]=4,e[t];Vc&&(l[t]=0)}}const d=_o[t];let p,m;if(d)return t==="$attrs"&&on(n.attrs,"get",""),d(n);if((p=u.__cssModules)&&(p=p[t]))return p;if(e!==Ae&&ve(e,t))return l[t]=4,e[t];if(m=h.config.globalProperties,ve(m,t))return m[t]},set({_:n},t,e){const{data:r,setupState:s,ctx:a}=n;return ql(s,t)?(s[t]=e,!0):r!==Ae&&ve(r,t)?(r[t]=e,!0):ve(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(a[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:r,appContext:s,props:a,type:l}},u){let h;return!!(e[u]||n!==Ae&&u[0]!=="$"&&ve(n,u)||ql(t,u)||ve(a,u)||ve(r,u)||ve(_o,u)||ve(s.config.globalProperties,u)||(h=l.__cssModules)&&h[u])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:ve(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function xf(n){return ee(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let Vc=!0;function vv(n){const t=Gp(n),e=n.proxy,r=n.ctx;Vc=!1,t.beforeCreate&&yf(t.beforeCreate,n,"bc");const{data:s,computed:a,methods:l,watch:u,provide:h,inject:d,created:p,beforeMount:m,mounted:_,beforeUpdate:x,updated:M,activated:E,deactivated:g,beforeDestroy:y,beforeUnmount:N,destroyed:P,unmounted:D,render:X,renderTracked:z,renderTriggered:U,errorCaptured:j,serverPrefetch:bt,expose:T,inheritAttrs:C,components:tt,directives:it,filters:dt}=t;if(d&&xv(d,r,null),l)for(const rt in l){const k=l[rt];re(k)&&(r[rt]=k.bind(e))}if(s){const rt=s.call(e,e);Pe(rt)&&(n.data=al(rt))}if(Vc=!0,a)for(const rt in a){const k=a[rt],Dt=re(k)?k.bind(e,e):re(k.get)?k.get.bind(e,e):fi,mt=!re(k)&&re(k.set)?k.set.bind(e):fi,wt=me({get:Dt,set:mt});Object.defineProperty(r,rt,{enumerable:!0,configurable:!0,get:()=>wt.value,set:Ht=>wt.value=Ht})}if(u)for(const rt in u)Hp(u[rt],r,e,rt);if(h){const rt=re(h)?h.call(e):h;Reflect.ownKeys(rt).forEach(k=>{La(k,rt[k])})}p&&yf(p,n,"c");function W(rt,k){ee(k)?k.forEach(Dt=>rt(Dt.bind(e))):k&&rt(k.bind(e))}if(W(ov,m),W(eh,_),W(av,x),W(lv,M),W(iv,E),W(rv,g),W(fv,j),W(hv,z),W(uv,U),W(nh,N),W(kp,D),W(cv,bt),ee(T))if(T.length){const rt=n.exposed||(n.exposed={});T.forEach(k=>{Object.defineProperty(rt,k,{get:()=>e[k],set:Dt=>e[k]=Dt,enumerable:!0})})}else n.exposed||(n.exposed={});X&&n.render===fi&&(n.render=X),C!=null&&(n.inheritAttrs=C),tt&&(n.components=tt),it&&(n.directives=it),bt&&Bp(n)}function xv(n,t,e=fi){ee(n)&&(n=Wc(n));for(const r in n){const s=n[r];let a;Pe(s)?"default"in s?a=di(s.from||r,s.default,!0):a=di(s.from||r):a=di(s),ln(a)?Object.defineProperty(t,r,{enumerable:!0,configurable:!0,get:()=>a.value,set:l=>a.value=l}):t[r]=a}}function yf(n,t,e){$n(ee(n)?n.map(r=>r.bind(t.proxy)):n.bind(t.proxy),t,e)}function Hp(n,t,e,r){let s=r.includes(".")?Up(e,r):()=>e[r];if(ke(n)){const a=t[n];re(a)&&hi(s,a)}else if(re(n))hi(s,n.bind(e));else if(Pe(n))if(ee(n))n.forEach(a=>Hp(a,t,e,r));else{const a=re(n.handler)?n.handler.bind(e):t[n.handler];re(a)&&hi(s,a,n)}}function Gp(n){const t=n.type,{mixins:e,extends:r}=t,{mixins:s,optionsCache:a,config:{optionMergeStrategies:l}}=n.appContext,u=a.get(t);let h;return u?h=u:!s.length&&!e&&!r?h=t:(h={},s.length&&s.forEach(d=>Za(h,d,l,!0)),Za(h,t,l)),Pe(t)&&a.set(t,h),h}function Za(n,t,e,r=!1){const{mixins:s,extends:a}=t;a&&Za(n,a,e,!0),s&&s.forEach(l=>Za(n,l,e,!0));for(const l in t)if(!(r&&l==="expose")){const u=yv[l]||e&&e[l];n[l]=u?u(n[l],t[l]):t[l]}return n}const yv={data:Mf,props:Sf,emits:Sf,methods:oo,computed:oo,beforeCreate:un,created:un,beforeMount:un,mounted:un,beforeUpdate:un,updated:un,beforeDestroy:un,beforeUnmount:un,destroyed:un,unmounted:un,activated:un,deactivated:un,errorCaptured:un,serverPrefetch:un,components:oo,directives:oo,watch:Sv,provide:Mf,inject:Mv};function Mf(n,t){return t?n?function(){return Ve(re(n)?n.call(this,this):n,re(t)?t.call(this,this):t)}:t:n}function Mv(n,t){return oo(Wc(n),Wc(t))}function Wc(n){if(ee(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function un(n,t){return n?[...new Set([].concat(n,t))]:t}function oo(n,t){return n?Ve(Object.create(null),n,t):t}function Sf(n,t){return n?ee(n)&&ee(t)?[...new Set([...n,...t])]:Ve(Object.create(null),xf(n),xf(t??{})):t}function Sv(n,t){if(!n)return t;if(!t)return n;const e=Ve(Object.create(null),n);for(const r in t)e[r]=un(n[r],t[r]);return e}function Vp(){return{app:null,config:{isNativeTag:ap,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Ev=0;function Tv(n,t){return function(r,s=null){re(r)||(r=Ve({},r)),s!=null&&!Pe(s)&&(s=null);const a=Vp(),l=new WeakSet,u=[];let h=!1;const d=a.app={_uid:Ev++,_component:r,_props:s,_container:null,_context:a,_instance:null,version:rx,get config(){return a.config},set config(p){},use(p,...m){return l.has(p)||(p&&re(p.install)?(l.add(p),p.install(d,...m)):re(p)&&(l.add(p),p(d,...m))),d},mixin(p){return a.mixins.includes(p)||a.mixins.push(p),d},component(p,m){return m?(a.components[p]=m,d):a.components[p]},directive(p,m){return m?(a.directives[p]=m,d):a.directives[p]},mount(p,m,_){if(!h){const x=d._ceVNode||Qe(r,s);return x.appContext=a,_===!0?_="svg":_===!1&&(_=void 0),n(x,p,_),h=!0,d._container=p,p.__vue_app__=d,oh(x.component)}},onUnmount(p){u.push(p)},unmount(){h&&($n(u,d._instance,16),n(null,d._container),delete d._container.__vue_app__)},provide(p,m){return a.provides[p]=m,d},runWithContext(p){const m=Ss;Ss=d;try{return p()}finally{Ss=m}}};return d}}let Ss=null;const bv=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${_n(t)}Modifiers`]||n[`${Xr(t)}Modifiers`];function wv(n,t,...e){if(n.isUnmounted)return;const r=n.vnode.props||Ae;let s=e;const a=t.startsWith("update:"),l=a&&bv(r,t.slice(7));l&&(l.trim&&(s=e.map(p=>ke(p)?p.trim():p)),l.number&&(s=s.map(fg)));let u,h=r[u=kl(t)]||r[u=kl(_n(t))];!h&&a&&(h=r[u=kl(Xr(t))]),h&&$n(h,n,6,s);const d=r[u+"Once"];if(d){if(!n.emitted)n.emitted={};else if(n.emitted[u])return;n.emitted[u]=!0,$n(d,n,6,s)}}const Av=new WeakMap;function Wp(n,t,e=!1){const r=e?Av:t.emitsCache,s=r.get(n);if(s!==void 0)return s;const a=n.emits;let l={},u=!1;if(!re(n)){const h=d=>{const p=Wp(d,t,!0);p&&(u=!0,Ve(l,p))};!e&&t.mixins.length&&t.mixins.forEach(h),n.extends&&h(n.extends),n.mixins&&n.mixins.forEach(h)}return!a&&!u?(Pe(n)&&r.set(n,null),null):(ee(a)?a.forEach(h=>l[h]=null):Ve(l,a),Pe(n)&&r.set(n,l),l)}function ul(n,t){return!n||!el(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),ve(n,t[0].toLowerCase()+t.slice(1))||ve(n,Xr(t))||ve(n,t))}function Ef(n){const{type:t,vnode:e,proxy:r,withProxy:s,propsOptions:[a],slots:l,attrs:u,emit:h,render:d,renderCache:p,props:m,data:_,setupState:x,ctx:M,inheritAttrs:E}=n,g=Wa(n);let y,N;try{if(e.shapeFlag&4){const D=s||r,X=D;y=li(d.call(X,D,p,m,x,_,M)),N=u}else{const D=t;y=li(D.length>1?D(m,{attrs:u,slots:l,emit:h}):D(m,null)),N=t.props?u:Pv(u)}}catch(D){Br.length=0,ll(D,n,1),y=Qe(Jn)}let P=y;if(N&&E!==!1){const D=Object.keys(N),{shapeFlag:X}=P;D.length&&X&7&&(a&&D.some(nl)&&(N=Cv(N,a)),P=ws(P,N,!1,!0))}if(e.dirs&&(P=ws(P,null,!1,!0),P.dirs=P.dirs?P.dirs.concat(e.dirs):e.dirs),e.transition){const D=cl(P.type)&&Fp(P)||P;fo(D,e.transition)}return y=P,Wa(g),y}function Xp(n,t=!0){let e;for(let r=0;r<n.length;r++){const s=n[r];if(bo(s)){if(s.type!==Jn||s.children==="v-if"){if(e)return;e=s}}else return}return e}const Pv=n=>{let t;for(const e in n)(e==="class"||e==="style"||el(e))&&((t||(t={}))[e]=n[e]);return t},Cv=(n,t)=>{const e={};for(const r in n)(!nl(r)||!(r.slice(9)in t))&&(e[r]=n[r]);return e};function Rv(n,t,e){const{props:r,children:s,component:a}=n,{props:l,children:u,patchFlag:h}=t,d=a.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&h>=0){if(h&1024)return!0;if(h&16)return r?Tf(r,l,d):!!l;if(h&8){const p=t.dynamicProps;for(let m=0;m<p.length;m++){const _=p[m];if(Zp(l,r,_)&&!ul(d,_))return!0}}}else return(s||u)&&(!u||!u.$stable)?!0:r===l?!1:r?l?Tf(r,l,d):!0:!!l;return!1}function Tf(n,t,e){const r=Object.keys(t);if(r.length!==Object.keys(n).length)return!0;for(let s=0;s<r.length;s++){const a=r[s];if(!ve(n,a)||Zp(t,n,a)&&!ul(e,a))return!0}return!1}function Zp(n,t,e){const r=n[e],s=t[e];return e==="style"&&Pe(r)&&Pe(s)?!ol(r,s):r!==s}function Lv({vnode:n,parent:t,suspense:e},r){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=r,n=s),s===n)(n=t.vnode).el=r,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=r)}const qp={},Yp=()=>Object.create(qp),Kp=n=>Object.getPrototypeOf(n)===qp;function Iv(n,t,e,r=!1){const s={},a=Yp();n.propsDefaults=Object.create(null),jp(n,t,s,a);for(const l in n.propsOptions[0])l in s||(s[l]=void 0);e?n.props=r?s:wp(s):n.type.props?n.props=s:n.props=a,n.attrs=a}function Dv(n,t,e,r){const{props:s,attrs:a,vnode:{patchFlag:l}}=n,u=Se(s),[h]=n.propsOptions;let d=!1;if((r||l>0)&&!(l&16)){if(l&8){const p=n.vnode.dynamicProps;for(let m=0;m<p.length;m++){let _=p[m];if(ul(n.emitsOptions,_))continue;const x=t[_];if(h)if(ve(a,_))x!==a[_]&&(a[_]=x,d=!0);else{const M=_n(_);s[M]=Xc(h,u,M,x,n,!1)}else x!==a[_]&&(a[_]=x,d=!0)}}}else{jp(n,t,s,a)&&(d=!0);let p;for(const m in u)(!t||!ve(t,m)&&((p=Xr(m))===m||!ve(t,p)))&&(h?e&&(e[m]!==void 0||e[p]!==void 0)&&(s[m]=Xc(h,u,m,void 0,n,!0)):delete s[m]);if(a!==u)for(const m in a)(!t||!ve(t,m))&&(delete a[m],d=!0)}d&&Ii(n.attrs,"set","")}function jp(n,t,e,r){const[s,a]=n.propsOptions;let l=!1,u;if(t)for(let h in t){if(co(h))continue;const d=t[h];let p;s&&ve(s,p=_n(h))?!a||!a.includes(p)?e[p]=d:(u||(u={}))[p]=d:ul(n.emitsOptions,h)||(!(h in r)||d!==r[h])&&(r[h]=d,l=!0)}if(a){const h=Se(e),d=u||Ae;for(let p=0;p<a.length;p++){const m=a[p];e[m]=Xc(s,h,m,d[m],n,!ve(d,m))}}return l}function Xc(n,t,e,r,s,a){const l=n[e];if(l!=null){const u=ve(l,"default");if(u&&r===void 0){const h=l.default;if(l.type!==Function&&!l.skipFactory&&re(h)){const{propsDefaults:d}=s;if(e in d)r=d[e];else{const p=Lo(s);r=d[e]=h.call(null,t),p()}}else r=h;s.ce&&s.ce._setProp(e,r)}l[0]&&(a&&!u?r=!1:l[1]&&(r===""||r===Xr(e))&&(r=!0))}return r}const Nv=new WeakMap;function $p(n,t,e=!1){const r=e?Nv:t.propsCache,s=r.get(n);if(s)return s;const a=n.props,l={},u=[];let h=!1;if(!re(n)){const p=m=>{h=!0;const[_,x]=$p(m,t,!0);Ve(l,_),x&&u.push(...x)};!e&&t.mixins.length&&t.mixins.forEach(p),n.extends&&p(n.extends),n.mixins&&n.mixins.forEach(p)}if(!a&&!h)return Pe(n)&&r.set(n,Ir),Ir;if(ee(a))for(let p=0;p<a.length;p++){const m=_n(a[p]);bf(m)&&(l[m]=Ae)}else if(a)for(const p in a){const m=_n(p);if(bf(m)){const _=a[p],x=l[m]=ee(_)||re(_)?{type:_}:Ve({},_),M=x.type;let E=!1,g=!0;if(ee(M))for(let y=0;y<M.length;++y){const N=M[y],P=re(N)&&N.name;if(P==="Boolean"){E=!0;break}else P==="String"&&(g=!1)}else E=re(M)&&M.name==="Boolean";x[0]=E,x[1]=g,(E||ve(x,"default"))&&u.push(m)}}const d=[l,u];return Pe(n)&&r.set(n,d),d}function bf(n){return n[0]!=="$"&&!co(n)}const ih=n=>n==="_"||n==="_ctx"||n==="$stable",rh=n=>ee(n)?n.map(li):[li(n)],Ov=(n,t,e)=>{if(t._n)return t;const r=$g((...s)=>rh(t(...s)),e);return r._c=!1,r},Jp=(n,t,e)=>{const r=n._ctx;for(const s in n){if(ih(s))continue;const a=n[s];if(re(a))t[s]=Ov(s,a,r);else if(a!=null){const l=rh(a);t[s]=()=>l}}},Qp=(n,t)=>{const e=rh(t);n.slots.default=()=>e},tm=(n,t,e)=>{for(const r in t)(e||!ih(r))&&(n[r]=t[r])},Uv=(n,t,e)=>{const r=n.slots=Yp();if(n.vnode.shapeFlag&32){const s=t._;s?(tm(r,t,e),e&&cp(r,"_",s,!0)):Jp(t,r)}else t&&Qp(n,t)},Fv=(n,t,e)=>{const{vnode:r,slots:s}=n;let a=!0,l=Ae;if(r.shapeFlag&32){const u=t._;u?e&&u===1?a=!1:tm(s,t,e):(a=!t.$stable,Jp(t,s)),l=t}else t&&(Qp(n,t),l={default:1});if(a)for(const u in s)!ih(u)&&l[u]==null&&delete s[u]},hn=Vv;function Bv(n){return zv(n)}function zv(n,t){const e=sl();e.__VUE__=!0;const{insert:r,remove:s,patchProp:a,createElement:l,createText:u,createComment:h,setText:d,setElementText:p,parentNode:m,nextSibling:_,setScopeId:x=fi,insertStaticContent:M}=n,E=(R,O,w,J=null,Y=null,et=null,st=void 0,yt=null,ft=!!O.dynamicChildren)=>{if(R===O)return;R&&!Js(R,O)&&(J=H(R),Ht(R,Y,et,!0),R=null),O.patchFlag===-2&&(ft=!1,O.dynamicChildren=null),O.dynamicChildren&&R&&R.dynamicChildren&&R.dynamicChildren.hasOnce&&(O.dynamicChildren===Ir&&(O.dynamicChildren=[]),O.dynamicChildren.hasOnce=!0);const{type:b,ref:S,shapeFlag:F}=O;switch(b){case hl:g(R,O,w,J);break;case Jn:y(R,O,w,J);break;case Kl:R==null&&N(O,w,J,st);break;case Vn:tt(R,O,w,J,Y,et,st,yt,ft);break;default:F&1?X(R,O,w,J,Y,et,st,yt,ft):F&6?it(R,O,w,J,Y,et,st,yt,ft):(F&64||F&128)&&b.process(R,O,w,J,Y,et,st,yt,ft,$)}S!=null&&Y?po(S,R&&R.ref,et,O||R,!O):S==null&&R&&R.ref!=null&&po(R.ref,null,et,R,!0)},g=(R,O,w,J)=>{if(R==null)r(O.el=u(O.children),w,J);else{const Y=O.el=R.el;O.children!==R.children&&d(Y,O.children)}},y=(R,O,w,J)=>{R==null?r(O.el=h(O.children||""),w,J):O.el=R.el},N=(R,O,w,J)=>{[R.el,R.anchor]=M(R.children,O,w,J,R.el,R.anchor)},P=({el:R,anchor:O},w,J)=>{let Y;for(;R&&R!==O;)Y=_(R),r(R,w,J),R=Y;r(O,w,J)},D=({el:R,anchor:O})=>{let w;for(;R&&R!==O;)w=_(R),s(R),R=w;s(O)},X=(R,O,w,J,Y,et,st,yt,ft)=>{if(O.type==="svg"?st="svg":O.type==="math"&&(st="mathml"),R==null)z(O,w,J,Y,et,st,yt,ft);else{const b=R.el&&R.el._isVueCE?R.el:null;try{b&&b._beginPatch(),bt(R,O,Y,et,st,yt,ft)}finally{b&&b._endPatch()}}},z=(R,O,w,J,Y,et,st,yt)=>{let ft,b;const{props:S,shapeFlag:F,transition:q,dirs:lt}=R;if(ft=R.el=l(R.type,et,S&&S.is,S),F&8?p(ft,R.children):F&16&&j(R.children,ft,null,J,Y,Yl(R,et),st,yt),lt&&xr(R,null,J,"created"),U(ft,R,R.scopeId,st,J),S){for(const Pt in S)Pt!=="value"&&!co(Pt)&&a(ft,Pt,null,S[Pt],et,J);"value"in S&&a(ft,"value",null,S.value,et),(b=S.onVnodeBeforeMount)&&ri(b,J,R)}lt&&xr(R,null,J,"beforeMount");const Q=kv(Y,q);Q?q.beforeEnter(ft):q&&!q.persisted&&(ft[Gv]=!0),r(ft,O,w),((b=S&&S.onVnodeMounted)||Q||lt)&&hn(()=>{try{b&&ri(b,J,R),Q&&q.enter(ft),lt&&xr(R,null,J,"mounted")}finally{}},Y)},U=(R,O,w,J,Y)=>{if(w&&x(R,w),J)for(let et=0;et<J.length;et++)x(R,J[et]);if(Y){let et=Y.subTree;if(O===et||im(et.type)&&(et.ssContent===O||et.ssFallback===O)){const st=Y.vnode;U(R,st,st.scopeId,st.slotScopeIds,Y.parent)}}},j=(R,O,w,J,Y,et,st,yt,ft=0)=>{for(let b=ft;b<R.length;b++){const S=R[b]=yt?Li(R[b]):li(R[b]);E(null,S,O,w,J,Y,et,st,yt)}},bt=(R,O,w,J,Y,et,st)=>{const yt=O.el=R.el;let{patchFlag:ft,dynamicChildren:b,dirs:S}=O;ft|=R.patchFlag&16;const F=R.props||Ae,q=O.props||Ae;let lt;if(w&&yr(w,!1),(lt=q.onVnodeBeforeUpdate)&&ri(lt,w,O,R),S&&xr(O,R,w,"beforeUpdate"),w&&yr(w,!0),b&&(!R.dynamicChildren||R.dynamicChildren.length!==b.length)&&(ft=0,st=!1,b=null),(F.innerHTML&&q.innerHTML==null||F.textContent&&q.textContent==null)&&p(yt,""),b?T(R.dynamicChildren,b,yt,w,J,Yl(O,Y),et):st||k(R,O,yt,null,w,J,Yl(O,Y),et,!1),ft>0){if(ft&16)C(yt,F,q,w,Y);else if(ft&2&&F.class!==q.class&&a(yt,"class",null,q.class,Y),ft&4&&a(yt,"style",F.style,q.style,Y),ft&8){const Q=O.dynamicProps;for(let Pt=0;Pt<Q.length;Pt++){const Mt=Q[Pt],Ct=F[Mt],At=q[Mt];(At!==Ct||Mt==="value")&&a(yt,Mt,Ct,At,Y,w)}}ft&1&&R.children!==O.children&&p(yt,O.children)}else!st&&b==null&&C(yt,F,q,w,Y);((lt=q.onVnodeUpdated)||S)&&hn(()=>{lt&&ri(lt,w,O,R),S&&xr(O,R,w,"updated")},J)},T=(R,O,w,J,Y,et,st)=>{for(let yt=0;yt<O.length;yt++){const ft=R[yt],b=O[yt],S=ft.el||go(ft),F=S&&(ft.type===Vn||!Js(ft,b)||ft.shapeFlag&198)?m(S):w;E(ft,b,F,null,J,Y,et,st,!0)}},C=(R,O,w,J,Y)=>{if(O!==w){if(O!==Ae)for(const et in O)!co(et)&&!(et in w)&&a(R,et,O[et],null,Y,J);for(const et in w){if(co(et))continue;const st=w[et],yt=O[et];st!==yt&&et!=="value"&&a(R,et,yt,st,Y,J)}"value"in w&&a(R,"value",O.value,w.value,Y)}},tt=(R,O,w,J,Y,et,st,yt,ft)=>{const b=O.el=R?R.el:u(""),S=O.anchor=R?R.anchor:u("");let{patchFlag:F,dynamicChildren:q,slotScopeIds:lt}=O;lt&&(yt=yt?yt.concat(lt):lt),R==null?(r(b,w,J),r(S,w,J),j(O.children||[],w,S,Y,et,st,yt,ft)):F>0&&F&64&&q&&R.dynamicChildren&&R.dynamicChildren.length===q.length?(T(R.dynamicChildren,q,w,Y,et,st,yt),(O.key!=null||Y&&O===Y.subTree)&&em(R,O,!0)):k(R,O,w,S,Y,et,st,yt,ft)},it=(R,O,w,J,Y,et,st,yt,ft)=>{O.slotScopeIds=yt,R==null?O.shapeFlag&512?Y.ctx.activate(O,w,J,st,ft):dt(O,w,J,Y,et,st,ft):xt(R,O,ft)},dt=(R,O,w,J,Y,et,st)=>{const yt=R.component=jv(R,J,Y);if(th(R)&&(yt.ctx.renderer=$),Jv(yt,!1,st),yt.asyncDep){if(Y&&Y.registerDep(yt,W,st,et),!R.el){const ft=yt.subTree=Qe(Jn);y(null,ft,O,w),R.placeholder=ft.el}}else W(yt,R,O,w,Y,et,st)},xt=(R,O,w)=>{const J=O.component=R.component;if(Rv(R,O,w))if(J.asyncDep&&!J.asyncResolved){O.el=R.el,O.placeholder=R.placeholder,rt(J,O,w);return}else J.next=O,J.update();else O.el=R.el,O.placeholder=R.placeholder,J.vnode=O},W=(R,O,w,J,Y,et,st)=>{const yt=()=>{if(R.isMounted){let{next:F,bu:q,u:lt,parent:Q,vnode:Pt}=R;{const Rt=nm(R);if(Rt){F&&(F.el=Pt.el,rt(R,F,st)),Rt.asyncDep.then(()=>{const qt=()=>{R.job.flags&8||(Y&&Y.pendingBranch?hn(qt,Y):b())};qt.flags=48,hn(qt,Y)});return}}let Mt=F,Ct;yr(R,!1),F?(F.el=Pt.el,rt(R,F,st)):F=Pt,q&&Hl(q),(Ct=F.props&&F.props.onVnodeBeforeUpdate)&&ri(Ct,Q,F,Pt),yr(R,!0);const At=Ef(R),_t=R.subTree;R.subTree=At,E(_t,At,m(_t.el||go(_t)),H(_t),R,Y,et),F.el=At.el,Mt===null&&Lv(R,At.el),lt&&hn(lt,Y),(Ct=F.props&&F.props.onVnodeUpdated)&&hn(()=>ri(Ct,Q,F,Pt),Y)}else{let F;const{el:q,props:lt}=O,{bm:Q,m:Pt,parent:Mt,root:Ct,type:At}=R,_t=mo(O);yr(R,!1),Q&&Hl(Q),!_t&&(F=lt&&lt.onVnodeBeforeMount)&&ri(F,Mt,O),yr(R,!0);{Ct.ce&&Ct.ce._hasShadowRoot()&&Ct.ce._injectChildStyle(At,R.parent?R.parent.type:void 0);const Rt=R.subTree=Ef(R);E(null,Rt,w,J,R,Y,et),O.el=Rt.el}if(Pt&&hn(Pt,Y),!_t&&(F=lt&&lt.onVnodeMounted)){const Rt=O;hn(()=>ri(F,Mt,Rt),Y)}(O.shapeFlag&256||Mt&&mo(Mt.vnode)&&Mt.vnode.shapeFlag&256)&&R.a&&hn(R.a,Y),R.isMounted=!0,O=w=J=null}};R.scope.on();const ft=R.effect=new hp(yt);R.scope.off();const b=R.update=ft.run.bind(ft),S=R.job=ft.runIfDirty.bind(ft);S.i=R,S.id=R.uid,ft.scheduler=()=>Ju(S),yr(R,!0),b()},rt=(R,O,w)=>{O.component=R;const J=R.vnode.props;R.vnode=O,R.next=null,Dv(R,O.props,J,w),Fv(R,O.children,w),pi(),Lp(R),mi()},k=(R,O,w,J,Y,et,st,yt,ft=!1)=>{const b=R&&R.children,S=R?R.shapeFlag:0,F=O.children,{patchFlag:q,shapeFlag:lt}=O;if(q>0){if(q&128){mt(b,F,w,J,Y,et,st,yt,ft);return}else if(q&256){Dt(b,F,w,J,Y,et,st,yt,ft);return}}lt&8?(S&16&&vt(b,Y,et),F!==b&&p(w,F)):S&16?lt&16?mt(b,F,w,J,Y,et,st,yt,ft):vt(b,Y,et,!0):(S&8&&p(w,""),lt&16&&j(F,w,J,Y,et,st,yt,ft))},Dt=(R,O,w,J,Y,et,st,yt,ft)=>{R=R||Ir,O=O||Ir;const b=R.length,S=O.length,F=Math.min(b,S);let q;for(q=0;q<F;q++){const lt=O[q]=ft?Li(O[q]):li(O[q]);E(R[q],lt,w,null,Y,et,st,yt,ft)}b>S?vt(R,Y,et,!0,!1,F):j(O,w,J,Y,et,st,yt,ft,F)},mt=(R,O,w,J,Y,et,st,yt,ft)=>{let b=0;const S=O.length;let F=R.length-1,q=S-1;for(;b<=F&&b<=q;){const lt=R[b],Q=O[b]=ft?Li(O[b]):li(O[b]);if(Js(lt,Q))E(lt,Q,w,null,Y,et,st,yt,ft);else break;b++}for(;b<=F&&b<=q;){const lt=R[F],Q=O[q]=ft?Li(O[q]):li(O[q]);if(Js(lt,Q))E(lt,Q,w,null,Y,et,st,yt,ft);else break;F--,q--}if(b>F){if(b<=q){const lt=q+1,Q=lt<S?O[lt].el:J;for(;b<=q;)E(null,O[b]=ft?Li(O[b]):li(O[b]),w,Q,Y,et,st,yt,ft),b++}}else if(b>q)for(;b<=F;)Ht(R[b],Y,et,!0),b++;else{const lt=b,Q=b,Pt=new Map;for(b=Q;b<=q;b++){const Nt=O[b]=ft?Li(O[b]):li(O[b]);Nt.key!=null&&Pt.set(Nt.key,b)}let Mt,Ct=0;const At=q-Q+1;let _t=!1,Rt=0;const qt=new Array(At);for(b=0;b<At;b++)qt[b]=0;for(b=lt;b<=F;b++){const Nt=R[b];if(Ct>=At){Ht(Nt,Y,et,!0);continue}let $t;if(Nt.key!=null)$t=Pt.get(Nt.key);else for(Mt=Q;Mt<=q;Mt++)if(qt[Mt-Q]===0&&Js(Nt,O[Mt])){$t=Mt;break}$t===void 0?Ht(Nt,Y,et,!0):(qt[$t-Q]=b+1,$t>=Rt?Rt=$t:_t=!0,E(Nt,O[$t],w,null,Y,et,st,yt,ft),Ct++)}const Yt=_t?Hv(qt):Ir;for(Mt=Yt.length-1,b=At-1;b>=0;b--){const Nt=Q+b,$t=O[Nt],Qt=O[Nt+1],he=Nt+1<S?Qt.el||go(Qt):J;qt[b]===0?E(null,$t,w,he,Y,et,st,yt,ft):_t&&(Mt<0||b!==Yt[Mt]?wt($t,w,he,2):Mt--)}}},wt=(R,O,w,J,Y=null)=>{const{el:et,type:st,transition:yt,children:ft,shapeFlag:b}=R;if(b&6){wt(R.component.subTree,O,w,J);return}if(b&128){R.suspense.move(O,w,J);return}if(b&64){st.move(R,O,w,$);return}if(st===Vn){r(et,O,w);for(let F=0;F<ft.length;F++)wt(ft[F],O,w,J);r(R.anchor,O,w);return}if(st===Kl){P(R,O,w);return}if(J!==2&&b&1&&yt)if(J===0)yt.persisted&&!et[Zl]?r(et,O,w):(yt.beforeEnter(et),r(et,O,w),hn(()=>yt.enter(et),Y));else{const{leave:F,delayLeave:q,afterLeave:lt}=yt,Q=()=>{R.ctx.isUnmounted?s(et):r(et,O,w)},Pt=()=>{const Mt=et._isLeaving||!!et[Zl];et._isLeaving&&et[Zl](!0),yt.persisted&&!Mt?Q():F(et,()=>{Q(),lt&&lt()})};q?q(et,Q,Pt):Pt()}else r(et,O,w)},Ht=(R,O,w,J=!1,Y=!1)=>{const{type:et,props:st,ref:yt,children:ft,dynamicChildren:b,shapeFlag:S,patchFlag:F,dirs:q,cacheIndex:lt,memo:Q}=R;if((F===-2||b&&b.hasOnce)&&(Y=!1),yt!=null&&(pi(),po(yt,null,w,R,!0),mi()),lt!=null&&(!R.ctx||R.ctx===O)&&(O.renderCache[lt]=void 0),S&256&&O.ctx.deactivate(R))return;const Pt=S&1&&q,Mt=!mo(R);let Ct;if(Mt&&(Ct=st&&st.onVnodeBeforeUnmount)&&ri(Ct,O,R),S&6)ht(R.component,w,J);else{if(S&128){R.suspense.unmount(w,J);return}Pt&&xr(R,null,O,"beforeUnmount"),S&64?R.type.remove(R,O,w,$,J):b&&!b.hasOnce&&(et!==Vn||F>0&&F&64)?vt(b,O,w,!1,!0):(et===Vn&&F&384||!Y&&S&16)&&vt(ft,O,w),J&&Wt(R)}const At=Q!=null&&lt==null;(Mt&&(Ct=st&&st.onVnodeUnmounted)||Pt||At)&&hn(()=>{Ct&&ri(Ct,O,R),Pt&&xr(R,null,O,"unmounted"),At&&(R.el=null)},w)},Wt=R=>{const{type:O,el:w,anchor:J,transition:Y}=R,et=O===Vn;if(et&&!Y){at(w,J);return}if(O===Kl){D(R),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave();return}const st=et?Hc(R):R,yt=()=>{et?m(w)&&at(w,J):s(w),Y&&!Y.persisted&&Y.afterLeave&&Y.afterLeave()};if(st&&st.shapeFlag&1&&Y&&!Y.persisted){const{leave:ft,delayLeave:b}=Y,S=st.el,F=()=>ft(S,yt);b?b(S,yt,F):F()}else yt()},at=(R,O)=>{let w;for(;R!==O;)w=_(R),s(R),R=w;s(O)},ht=(R,O,w)=>{const{bum:J,scope:Y,job:et,subTree:st,um:yt,m:ft,a:b}=R;wf(ft),wf(b),J&&Hl(J),Y.stop(),et?(et.flags|=8,Ht(st,R,O,w)):st&&(st.transition=R.vnode.transition,Ht(st,R,O,w)),yt&&hn(yt,O);const S=()=>{R.isUnmounted=!0};S.flags=16,hn(S,O)},vt=(R,O,w,J=!1,Y=!1,et=0)=>{for(let st=et;st<R.length;st++)Ht(R[st],O,w,J,Y)},H=R=>{if(R.shapeFlag&6)return H(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const O=_(R.anchor||R.el),w=O&&O[ev];return w?_(w):O},gt=(R,O,w)=>{const J=R&&O._vnode?void 0:R&&R.component?R.component.uid:Kv();jg(()=>{R==null?O._vnode&&Ht(O._vnode,null,null,!0):E(O._vnode||null,R,O,null,null,null,w),O._vnode=R},J)},$={p:E,um:Ht,m:wt,r:Wt,mt:dt,mc:j,pc:k,pbc:T,n:H,o:n};return{render:gt,hydrate:void 0,createApp:Tv(gt)}}function Yl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function yr({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function kv(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function em(n,t,e=!1){const r=n.children,s=t.children;if(ee(r)&&ee(s))for(let a=0;a<r.length;a++){const l=r[a];let u=s[a];u.shapeFlag&1&&!u.dynamicChildren&&((u.patchFlag<=0||u.patchFlag===32)&&(u=s[a]=Li(s[a]),u.el=l.el),!e&&u.patchFlag!==-2&&em(l,u)),u.type===hl&&(u.patchFlag===-1&&(u=s[a]=Li(u)),u.el=l.el),u.type===Jn&&!u.el&&(u.el=l.el)}}function Hv(n){const t=n.slice(),e=[0];let r,s,a,l,u;const h=n.length;for(r=0;r<h;r++){const d=n[r];if(d!==0){if(s=e[e.length-1],n[s]<d){t[r]=s,e.push(r);continue}for(a=0,l=e.length-1;a<l;)u=a+l>>1,n[e[u]]<d?a=u+1:l=u;d<n[e[a]]&&(a>0&&(t[r]=e[a-1]),e[a]=r)}}for(a=e.length,l=e[a-1];a-- >0;)e[a]=l,l=t[l];return e}function nm(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:nm(t)}function wf(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function go(n){if(n.placeholder)return n.placeholder;const t=n.component;if(t)return go(t.subTree);const e=n.suspense;return e&&e.activeBranch?go(e.activeBranch):null}const im=n=>n.__isSuspense,Gv=Symbol("_deferredEnter");function Vv(n,t){t&&t.pendingBranch?ee(n)?t.effects.push(...n):t.effects.push(n):Kg(n)}const Vn=Symbol.for("v-fgt"),hl=Symbol.for("v-txt"),Jn=Symbol.for("v-cmt"),Kl=Symbol.for("v-stc"),Br=[];let Pn=null;function qn(n=!1){Br.push(Pn=n?null:[])}function rm(){Br.pop(),Pn=Br[Br.length-1]||null}let To=1;function qa(n,t=!1){To+=n,n<0&&Pn&&t&&(Pn.hasOnce=!0)}function sm(n){return n.dynamicChildren=To>0?Pn||Ir:null,rm(),To>0&&Pn&&Pn.push(n),n}function Ni(n,t,e,r,s,a){return sm(sh(n,t,e,r,s,a,!0))}function om(n,t,e,r,s){return sm(Qe(n,t,e,r,s,!0))}function bo(n){return n?n.__v_isVNode===!0:!1}function Js(n,t){return n.type===t.type&&n.key===t.key}const am=({key:n})=>n??null,Ia=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?ke(n)||ln(n)||re(n)?{i:Zn,r:n,k:t,f:!!e}:n:null);function sh(n,t=null,e=null,r=0,s=null,a=n===Vn?0:1,l=!1,u=!1){const h={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&am(t),ref:t&&Ia(t),scopeId:Np,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Zn};return u?(Ya(h,e),a&128&&n.normalize(h)):e&&(h.shapeFlag|=ke(e)?8:16),To>0&&!l&&Pn&&(h.patchFlag>0||a&6)&&h.patchFlag!==32&&Pn.push(h),h}const Qe=Wv;function Wv(n,t=null,e=null,r=0,s=null,a=!1){if((!n||n===mv)&&(n=Jn),bo(n)){const u=ws(n,t,!0);return e&&Ya(u,e),To>0&&!a&&Pn&&(u.shapeFlag&6?Pn[Pn.indexOf(n)]=u:Pn.push(u)),u.patchFlag=-2,u}if(ix(n)&&(n=n.__vccOpts),t){t=Xv(t);let{class:u,style:h}=t;u&&!ke(u)&&(t.class=xo(u)),Pe(h)&&($u(h)&&!ee(h)&&(h=Ve({},h)),t.style=ys(h))}const l=ke(n)?1:im(n)?128:cl(n)?64:Pe(n)?4:re(n)?2:0;return sh(n,t,e,r,s,l,a,!0)}function Xv(n){return n?$u(n)?Ve({},n):Kp(n)?Ve({},n[hm]||n):n:null}function ws(n,t,e=!1,r=!1){const{props:s,ref:a,patchFlag:l,children:u,transition:h}=n,d=t?qv(s||{},t):s,p={__v_isVNode:!0,__v_skip:!0,type:n.type,props:d,key:d&&am(d),ref:t&&t.ref?e&&a?ee(a)?a.concat(Ia(t)):[a,Ia(t)]:Ia(t):a,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:u,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Vn?l===-1?16:l|16:l,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:h,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&ws(n.ssContent),ssFallback:n.ssFallback&&ws(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce,cacheIndex:n.cacheIndex};return h&&r&&fo(p,h.clone(p)),p}function Zv(n=" ",t=0){return Qe(hl,null,n,t)}function jl(n="",t=!1){return t?(qn(),om(Jn,null,n)):Qe(Jn,null,n)}function li(n){return n==null||typeof n=="boolean"?Qe(Jn):ee(n)?Qe(Vn,null,n.slice()):bo(n)?Li(n):Qe(hl,null,String(n))}function Li(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:ws(n)}function Ya(n,t){let e=0;const{shapeFlag:r}=n;if(t==null)t=null;else if(ee(t))e=16;else if(typeof t=="object")if(r&65){const s=t.default;s&&(s._c&&(s._d=!1),Ya(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!Kp(t)?t._ctx=Zn:s===3&&Zn&&(Zn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else if(re(t)){if(r&65){Ya(n,{default:t});return}t={default:t,_ctx:Zn},e=32}else t=String(t),r&64?(e=16,t=[Zv(t)]):e=8;n.children=t,n.shapeFlag|=e}function qv(...n){const t={};for(let e=0;e<n.length;e++){const r=n[e];for(const s in r)if(s==="class")t.class!==r.class&&(t.class=xo([t.class,r.class]));else if(s==="style")t.style=ys([t.style,r.style]);else if(el(s)){const a=t[s],l=r[s];l&&a!==l&&!(ee(a)&&a.includes(l))?t[s]=a?[].concat(a,l):l:l==null&&a==null&&!nl(s)&&(t[s]=l)}else s!==""&&(t[s]=r[s])}return t}function ri(n,t,e,r=null){$n(n,t,7,[e,r])}const Yv=Vp();let lm=0;function Kv(){return lm}function jv(n,t,e){const r=n.type,s=(t?t.appContext:n.appContext)||Yv,a={uid:lm++,vnode:n,type:r,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Mg(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:$p(r,s),emitsOptions:Wp(r,s),emit:null,emitted:null,propsDefaults:Ae,inheritAttrs:r.inheritAttrs,ctx:Ae,data:Ae,props:Ae,attrs:Ae,slots:Ae,refs:Ae,setupState:Ae,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=wv.bind(null,a),n.ce&&n.ce(a),a}let an=null;const $v=()=>an||Zn;let Ka,wo;{const n=sl(),t=(e,r)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(r),a=>{s.length>1?s.forEach(l=>l(a)):s[0](a)}};Ka=t("__VUE_INSTANCE_SETTERS__",e=>an=e),wo=t("__VUE_SSR_SETTERS__",e=>Ao=e)}const Lo=n=>{const t=an;return Ka(n),n.scope.on(),()=>{n.scope.off(),Ka(t)}},Af=()=>{an&&an.scope.off(),Ka(null)};function cm(n){return n.vnode.shapeFlag&4}let Ao=!1;function Jv(n,t=!1,e=!1){t&&wo(t);const{props:r,children:s}=n.vnode,a=cm(n);Iv(n,r,a,t),Uv(n,s,e||t);const l=a?Qv(n,t):void 0;return t&&wo(!1),l}function Qv(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,gv);const{setup:r}=e;if(r){pi();const s=n.setupContext=r.length>1?ex(n):null,a=Lo(n),l=Ro(r,n,0,[n.props,s]),u=lp(l);if(mi(),a(),(u||n.sp)&&!mo(n)&&Bp(n),u){if(l.then(Af,Af),t)return l.then(h=>{wo(!0);try{Pf(n,h,t)}finally{wo(!1)}}).catch(h=>{ll(h,n,0,void 0,!0),n.ssrRender=(d,p)=>p("<!---->")});n.asyncDep=l}else Pf(n,l)}else um(n)}function Pf(n,t,e){re(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:Pe(t)&&(n.setupState=Pp(t)),um(n)}function um(n,t,e){const r=n.type;n.render||(n.render=r.render||fi);{const s=Lo(n);pi();try{vv(n)}finally{mi(),s()}}}const hm=Symbol(),tx={get(n,t){return on(n,"get",""),t===hm?n:n[t]}};function ex(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,tx),slots:n.slots,emit:n.emit,expose:t}}function oh(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Pp(zg(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in _o)return _o[e](n)},has(t,e){return e in t||e in _o}})):n.proxy}function nx(n,t=!0){return re(n)?n.displayName||n.name:n.name||t&&n.__name}function ix(n){return re(n)&&"__vccOpts"in n}const me=(n,t)=>Wg(n,t,Ao);function fm(n,t,e){try{qa(-1);const r=arguments.length;return r===2?Pe(t)&&!ee(t)?bo(t)?Qe(n,null,[t]):Qe(n,t):Qe(n,null,t):(r>3?e=Array.prototype.slice.call(arguments,2):r===3&&bo(e)&&(e=[e]),Qe(n,t,e))}finally{qa(1)}}const rx="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Zc;const Cf=typeof window<"u"&&window.trustedTypes;if(Cf)try{Zc=Cf.createPolicy("vue",{createHTML:n=>n})}catch{}const dm=Zc?n=>Zc.createHTML(n):n=>n,sx="http://www.w3.org/2000/svg",ox="http://www.w3.org/1998/Math/MathML",Ri=typeof document<"u"?document:null,Rf=Ri&&Ri.createElement("template"),ax={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,r)=>{const s=t==="svg"?Ri.createElementNS(sx,n):t==="mathml"?Ri.createElementNS(ox,n):e?Ri.createElement(n,{is:e}):Ri.createElement(n);return n==="select"&&r&&r.multiple!=null&&s.setAttribute("multiple",r.multiple),s},createText:n=>Ri.createTextNode(n),createComment:n=>Ri.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Ri.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,r,s,a){const l=e?e.previousSibling:t.lastChild;if(s&&(s===a||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===a||!(s=s.nextSibling)););else{Rf.innerHTML=dm(r==="svg"?`<svg>${n}</svg>`:r==="mathml"?`<math>${n}</math>`:n);const u=Rf.content;if(r==="svg"||r==="mathml"){const h=u.firstChild;for(;h.firstChild;)u.appendChild(h.firstChild);u.removeChild(h)}t.insertBefore(u,e)}return[l?l.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},lx=Symbol("_vtc");function cx(n,t,e){const r=n[lx];r&&(t=(t?[t,...r]:[...r]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const Lf=Symbol("_vod"),ux=Symbol("_vsh"),hx=Symbol(""),fx=/(?:^|;)\s*display\s*:/;function dx(n,t,e){const r=n.style,s=ke(e);let a=!1;if(e&&!s){if(t)if(ke(t))for(const l of t.split(";")){const u=l.slice(0,l.indexOf(":")).trim();e[u]==null&&ao(r,u,"")}else for(const l in t)e[l]==null&&ao(r,l,"");for(const l in e){l==="display"&&(a=!0);const u=e[l];u!=null?mx(n,l,!ke(t)&&t?t[l]:void 0,u)||ao(r,l,u):ao(r,l,"")}}else if(s){if(t!==e){const l=r[hx];l&&(e+=";"+l),r.cssText=e,a=fx.test(e)}}else t&&n.removeAttribute("style");Lf in n&&((!s||t!==e)&&(n[Lf]=a?r.display:""),n[ux]&&(r.display="none"))}const ra=/\s*!important$/;function ao(n,t,e){if(ee(e))e.forEach(r=>ao(n,t,r));else if(e==null&&(e=""),t.startsWith("--"))ra.test(e)?n.setProperty(t,e.replace(ra,""),"important"):n.setProperty(t,e);else{const r=px(n,t);ra.test(e)?n.setProperty(Xr(r),e.replace(ra,""),"important"):n[r]=e}}const If=["Webkit","Moz","ms"],$l={};function px(n,t){const e=$l[t];if(e)return e;let r=_n(t);if(r!=="filter"&&r in n)return $l[t]=r;r=rl(r);for(let s=0;s<If.length;s++){const a=If[s]+r;if(a in n)return $l[t]=a}return t}function mx(n,t,e,r){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&ke(r)&&e===r}const Df="http://www.w3.org/1999/xlink";function Nf(n,t,e,r,s,a=vg(t)){r&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(Df,t.slice(6,t.length)):n.setAttributeNS(Df,t,e):e==null||a&&!up(e)?n.removeAttribute(t):n.setAttribute(t,a?"":ur(e)?String(e):e)}function Of(n,t,e,r,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?dm(e):e);return}const a=n.tagName;if(t==="value"&&a!=="PROGRESS"&&!a.includes("-")){const u=a==="OPTION"?n.getAttribute("value")||"":n.value,h=e==null?n.type==="checkbox"?"on":"":String(e);(u!==h||!("_value"in n))&&(n.value=h),e==null&&n.removeAttribute(t),n._value=e;return}let l=!1;if(e===""||e==null){const u=typeof n[t];u==="boolean"?e=up(e):e==null&&u==="string"?(e="",l=!0):u==="number"&&(e=0,l=!0)}try{n[t]=e}catch{}l&&n.removeAttribute(s||t)}function _x(n,t,e,r){n.addEventListener(t,e,r)}function gx(n,t,e,r){n.removeEventListener(t,e,r)}const Uf=Symbol("_vei");function vx(n,t,e,r,s=null){const a=n[Uf]||(n[Uf]={}),l=a[t];if(r&&l)l.value=r;else{const[u,h]=Mx(t);if(r){const d=a[t]=Tx(r,s);_x(n,u,d,h)}else l&&(gx(n,u,l,h),a[t]=void 0)}}const xx=/(Once|Passive|Capture)$/,yx=/^on:?(?:Once|Passive|Capture)$/;function Mx(n){let t,e;for(;(e=n.match(xx))&&!yx.test(n);)t||(t={}),n=n.slice(0,n.length-e[1].length),t[e[1].toLowerCase()]=!0;return[n[2]===":"?n.slice(3):Xr(n.slice(2)),t]}let Jl=0;const Sx=Promise.resolve(),Ex=()=>Jl||(Sx.then(()=>Jl=0),Jl=Date.now());function Tx(n,t){const e=r=>{if(!r._vts)r._vts=Date.now();else if(r._vts<=e.attached)return;const s=e.value;if(ee(s)){const a=r.stopImmediatePropagation;r.stopImmediatePropagation=()=>{a.call(r),r._stopped=!0};const l=s.slice(),u=[r];for(let h=0;h<l.length&&!r._stopped;h++){const d=l[h];d&&$n(d,t,5,u)}}else $n(s,t,5,[r])};return e.value=n,e.attached=Ex(),e}const Ff=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,bx=(n,t,e,r,s,a)=>{const l=s==="svg";t==="class"?cx(n,r,l):t==="style"?dx(n,e,r):el(t)?nl(t)||vx(n,t,e,r,a):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):wx(n,t,r,l))?(Of(n,t,r),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&Nf(n,t,r,l,a,t!=="value")):n._isVueCE&&(Ax(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!ke(r)))?Of(n,_n(t),r,a,t):(t==="true-value"?n._trueValue=r:t==="false-value"&&(n._falseValue=r),Nf(n,t,r,l))};function wx(n,t,e,r){if(r)return!!(t==="innerHTML"||t==="textContent"||t in n&&Ff(t)&&re(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Ff(t)&&ke(e)?!1:t in n}function Ax(n,t){const e=n._def.props;if(!e)return!1;const r=_n(t);return Array.isArray(e)?e.some(s=>_n(s)===r):Object.keys(e).some(s=>_n(s)===r)}const Px=Ve({patchProp:bx},ax);let Bf;function Cx(){return Bf||(Bf=Bv(Px))}const Rx=(...n)=>{const t=Cx().createApp(...n),{mount:e}=t;return t.mount=r=>{const s=Ix(r);if(!s)return;const a=t._component;!re(a)&&!a.render&&!a.template&&(a.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const l=e(s,!1,Lx(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),l},t};function Lx(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Ix(n){return ke(n)?document.querySelector(n):n}const Dx={__name:"App",setup(n){return(t,e)=>{const r=pv("router-view");return qn(),om(r)}}};/*!
 * vue-router v4.6.5
 * (c) 2026 Eduardo San Martin Morote
 * @license MIT
 */const gs=typeof document<"u";function pm(n){return typeof n=="object"||"displayName"in n||"props"in n||"__vccOpts"in n}function Nx(n){return n.__esModule||n[Symbol.toStringTag]==="Module"||n.default&&pm(n.default)}const Me=Object.assign;function Ql(n,t){const e={};for(const r in t){const s=t[r];e[r]=Qn(s)?s.map(n):n(s)}return e}const vo=()=>{},Qn=Array.isArray;function zf(n,t){const e={};for(const r in n)e[r]=r in t?t[r]:n[r];return e}const mm=/#/g,Ox=/&/g,Ux=/\//g,Fx=/=/g,Bx=/\?/g,_m=/\+/g,zx=/%5B/g,kx=/%5D/g,gm=/%5E/g,Hx=/%60/g,vm=/%7B/g,Gx=/%7C/g,xm=/%7D/g,Vx=/%20/g;function ah(n){return n==null?"":encodeURI(""+n).replace(Gx,"|").replace(zx,"[").replace(kx,"]")}function Wx(n){return ah(n).replace(vm,"{").replace(xm,"}").replace(gm,"^")}function qc(n){return ah(n).replace(_m,"%2B").replace(Vx,"+").replace(mm,"%23").replace(Ox,"%26").replace(Hx,"`").replace(vm,"{").replace(xm,"}").replace(gm,"^")}function Xx(n){return qc(n).replace(Fx,"%3D")}function Zx(n){return ah(n).replace(mm,"%23").replace(Bx,"%3F")}function qx(n){return Zx(n).replace(Ux,"%2F")}function Po(n){if(n==null)return null;try{return decodeURIComponent(""+n)}catch{}return""+n}const Yx=/\/$/,Kx=n=>n.replace(Yx,"");function tc(n,t,e="/"){let r,s={},a="",l="";const u=t.indexOf("#");let h=t.indexOf("?");return h=u>=0&&h>u?-1:h,h>=0&&(r=t.slice(0,h),a=t.slice(h,u>0?u:t.length),s=n(a.slice(1))),u>=0&&(r=r||t.slice(0,u),l=t.slice(u,t.length)),r=Qx(r??t,e),{fullPath:r+a+l,path:r,query:s,hash:Po(l)}}function jx(n,t){const e=t.query?n(t.query):"";return t.path+(e&&"?")+e+(t.hash||"")}function kf(n,t){return!t||!n.toLowerCase().startsWith(t.toLowerCase())?n:n.slice(t.length)||"/"}function $x(n,t,e){const r=t.matched.length-1,s=e.matched.length-1;return r>-1&&r===s&&As(t.matched[r],e.matched[s])&&ym(t.params,e.params)&&n(t.query)===n(e.query)&&t.hash===e.hash}function As(n,t){return(n.aliasOf||n)===(t.aliasOf||t)}function ym(n,t){if(Object.keys(n).length!==Object.keys(t).length)return!1;for(var e in n)if(!Jx(n[e],t[e]))return!1;return!0}function Jx(n,t){return Qn(n)?Hf(n,t):Qn(t)?Hf(t,n):(n==null?void 0:n.valueOf())===(t==null?void 0:t.valueOf())}function Hf(n,t){return Qn(t)?n.length===t.length&&n.every((e,r)=>e===t[r]):n.length===1&&n[0]===t}function Qx(n,t){if(n.startsWith("/"))return n;if(!n)return t;const e=t.split("/"),r=n.split("/"),s=r[r.length-1];(s===".."||s===".")&&r.push("");let a=e.length-1,l,u;for(l=0;l<r.length;l++)if(u=r[l],u!==".")if(u==="..")a>1&&a--;else break;return e.slice(0,a).join("/")+"/"+r.slice(l).join("/")}const Ki={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let Yc=function(n){return n.pop="pop",n.push="push",n}({}),ec=function(n){return n.back="back",n.forward="forward",n.unknown="",n}({});function t0(n){if(!n)if(gs){const t=document.querySelector("base");n=t&&t.getAttribute("href")||"/",n=n.replace(/^\w+:\/\/[^\/]+/,"")}else n="/";return n[0]!=="/"&&n[0]!=="#"&&(n="/"+n),Kx(n)}const e0=/^[^#]+#/;function n0(n,t){return n.replace(e0,"#")+t}function i0(n,t){const e=document.documentElement.getBoundingClientRect(),r=n.getBoundingClientRect();return{behavior:t.behavior,left:r.left-e.left-(t.left||0),top:r.top-e.top-(t.top||0)}}const fl=()=>({left:window.scrollX,top:window.scrollY});function r0(n){let t;if("el"in n){const e=n.el,r=typeof e=="string"&&e.startsWith("#"),s=typeof e=="string"?r?document.getElementById(e.slice(1)):document.querySelector(e):e;if(!s)return;t=i0(s,n)}else t=n;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Gf(n,t){return(history.state?history.state.position-t:-1)+n}const Kc=new Map;function s0(n,t){Kc.set(n,t)}function o0(n){const t=Kc.get(n);return Kc.delete(n),t}function a0(n){return typeof n=="string"||n&&typeof n=="object"}function Mm(n){return typeof n=="string"||typeof n=="symbol"}let Ne=function(n){return n[n.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",n[n.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",n[n.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",n[n.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",n[n.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",n}({});const Sm=Symbol("");Ne.MATCHER_NOT_FOUND+"",Ne.NAVIGATION_GUARD_REDIRECT+"",Ne.NAVIGATION_ABORTED+"",Ne.NAVIGATION_CANCELLED+"",Ne.NAVIGATION_DUPLICATED+"";function Ps(n,t){return Me(new Error,{type:n,[Sm]:!0},t)}function Ei(n,t){return n instanceof Error&&Sm in n&&(t==null||!!(n.type&t))}const l0=["params","query","hash"];function c0(n){if(typeof n=="string")return n;if(n.path!=null)return n.path;const t={};for(const e of l0)e in n&&(t[e]=n[e]);return JSON.stringify(t,null,2)}function u0(n){const t={};if(n===""||n==="?")return t;const e=(n[0]==="?"?n.slice(1):n).split("&");for(let r=0;r<e.length;++r){const s=e[r].replace(_m," "),a=s.indexOf("="),l=Po(a<0?s:s.slice(0,a)),u=a<0?null:Po(s.slice(a+1));if(l in t){let h=t[l];Qn(h)||(h=t[l]=[h]),h.push(u)}else t[l]=u}return t}function Vf(n){let t="";for(let e in n){const r=n[e];if(e=Xx(e),r==null){r!==void 0&&(t+=(t.length?"&":"")+e);continue}(Qn(r)?r.map(s=>s&&qc(s)):[r&&qc(r)]).forEach(s=>{s!==void 0&&(t+=(t.length?"&":"")+e,s!=null&&(t+="="+s))})}return t}function h0(n){const t={};for(const e in n){const r=n[e];r!==void 0&&(t[e]=Qn(r)?r.map(s=>s==null?null:""+s):r==null?r:""+r)}return t}const f0=Symbol(""),Wf=Symbol(""),lh=Symbol(""),Em=Symbol(""),jc=Symbol("");function Qs(){let n=[];function t(r){return n.push(r),()=>{const s=n.indexOf(r);s>-1&&n.splice(s,1)}}function e(){n=[]}return{add:t,list:()=>n.slice(),reset:e}}function rr(n,t,e,r,s,a=l=>l()){const l=r&&(r.enterCallbacks[s]=r.enterCallbacks[s]||[]);return()=>new Promise((u,h)=>{const d=_=>{_===!1?h(Ps(Ne.NAVIGATION_ABORTED,{from:e,to:t})):_ instanceof Error?h(_):a0(_)?h(Ps(Ne.NAVIGATION_GUARD_REDIRECT,{from:t,to:_})):(l&&r.enterCallbacks[s]===l&&typeof _=="function"&&l.push(_),u())},p=a(()=>n.call(r&&r.instances[s],t,e,d));let m=Promise.resolve(p);n.length<3&&(m=m.then(d)),m.catch(_=>h(_))})}function nc(n,t,e,r,s=a=>a()){const a=[];for(const l of n)for(const u in l.components){let h=l.components[u];if(!(t!=="beforeRouteEnter"&&!l.instances[u]))if(pm(h)){const d=(h.__vccOpts||h)[t];d&&a.push(rr(d,e,r,l,u,s))}else{let d=h();a.push(()=>d.then(p=>{if(!p)throw new Error(`Couldn't resolve component "${u}" at "${l.path}"`);const m=Nx(p)?p.default:p;l.mods[u]=p,l.components[u]=m;const _=(m.__vccOpts||m)[t];return _&&rr(_,e,r,l,u,s)()}))}}return a}function d0(n,t){const e=[],r=[],s=[],a=Math.max(t.matched.length,n.matched.length);for(let l=0;l<a;l++){const u=t.matched[l];u&&(n.matched.find(d=>As(d,u))?r.push(u):e.push(u));const h=n.matched[l];h&&(t.matched.find(d=>As(d,h))||s.push(h))}return[e,r,s]}/*!
 * vue-router v4.6.5
 * (c) 2026 Eduardo San Martin Morote
 * @license MIT
 */let p0=()=>location.protocol+"//"+location.host;function Tm(n,t){const{pathname:e,search:r,hash:s}=t,a=n.indexOf("#");if(a>-1){let l=s.includes(n.slice(a))?n.slice(a).length:1,u=s.slice(l);return u[0]!=="/"&&(u="/"+u),kf(u,"")}return kf(e,n)+r+s}function m0(n,t,e,r){let s=[],a=[],l=null;const u=({state:_})=>{const x=Tm(n,location),M=e.value,E=t.value;let g=0;if(_){if(e.value=x,t.value=_,l&&l===M){l=null;return}g=E?_.position-E.position:0}else r(x);s.forEach(y=>{y(e.value,M,{delta:g,type:Yc.pop,direction:g?g>0?ec.forward:ec.back:ec.unknown})})};function h(){l=e.value}function d(_){s.push(_);const x=()=>{const M=s.indexOf(_);M>-1&&s.splice(M,1)};return a.push(x),x}function p(){if(document.visibilityState==="hidden"){const{history:_}=window;if(!_.state)return;_.replaceState(Me({},_.state,{scroll:fl()}),"")}}function m(){for(const _ of a)_();a=[],window.removeEventListener("popstate",u),window.removeEventListener("pagehide",p),document.removeEventListener("visibilitychange",p)}return window.addEventListener("popstate",u),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",p),{pauseListeners:h,listen:d,destroy:m}}function Xf(n,t,e,r=!1,s=!1){return{back:n,current:t,forward:e,replaced:r,position:window.history.length,scroll:s?fl():null}}function _0(n){const{history:t,location:e}=window,r={value:Tm(n,e)},s={value:t.state};s.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(h,d,p){const m=n.indexOf("#"),_=m>-1?(e.host&&document.querySelector("base")?n:n.slice(m))+h:p0()+n+h;try{t[p?"replaceState":"pushState"](d,"",_),s.value=d}catch(x){console.error(x),e[p?"replace":"assign"](_)}}function l(h,d){a(h,Me({},t.state,Xf(s.value.back,h,s.value.forward,!0),d,{position:s.value.position}),!0),r.value=h}function u(h,d){const p=Me({},s.value,t.state,{forward:h,scroll:fl()});a(p.current,p,!0),a(h,Me({},Xf(r.value,h,null),{position:p.position+1},d),!1),r.value=h}return{location:r,state:s,push:u,replace:l}}function g0(n){n=t0(n);const t=_0(n),e=m0(n,t.state,t.location,t.replace);function r(a,l=!0){l||e.pauseListeners(),history.go(a)}const s=Me({location:"",base:n,go:r,createHref:n0.bind(null,n)},t,e);return Object.defineProperty(s,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(s,"state",{enumerable:!0,get:()=>t.state.value}),s}function v0(n){return n=location.host?n||location.pathname+location.search:"",n.includes("#")||(n+="#"),g0(n)}let si=function(n){return n[n.Static=0]="Static",n[n.Param=1]="Param",n[n.Group=2]="Group",n}({});var Ge=function(n){return n[n.Static=0]="Static",n[n.Param=1]="Param",n[n.ParamRegExp=2]="ParamRegExp",n[n.ParamRegExpEnd=3]="ParamRegExpEnd",n[n.EscapeNext=4]="EscapeNext",n}(Ge||{});const x0={type:si.Static,value:""},y0=/[a-zA-Z0-9_]/;function M0(n){if(!n)return[[]];if(n==="/")return[[x0]];if(!n.startsWith("/"))throw new Error(`Invalid path "${n}"`);function t(x){throw new Error(`ERR (${e})/"${d}": ${x}`)}let e=Ge.Static,r=e;const s=[];let a;function l(){a&&s.push(a),a=[]}let u=0,h,d="",p="";function m(){d&&(e===Ge.Static?a.push({type:si.Static,value:d}):e===Ge.Param||e===Ge.ParamRegExp||e===Ge.ParamRegExpEnd?(a.length>1&&(h==="*"||h==="+")&&t(`A repeatable param (${d}) must be alone in its segment. eg: '/:ids+.`),a.push({type:si.Param,value:d,regexp:p,repeatable:h==="*"||h==="+",optional:h==="*"||h==="?"})):t("Invalid state to consume buffer"),d="")}function _(){d+=h}for(;u<n.length;){if(h=n[u++],h==="\\"&&e!==Ge.ParamRegExp){r=e,e=Ge.EscapeNext;continue}switch(e){case Ge.Static:h==="/"?(d&&m(),l()):h===":"?(m(),e=Ge.Param):_();break;case Ge.EscapeNext:_(),e=r;break;case Ge.Param:h==="("?e=Ge.ParamRegExp:y0.test(h)?_():(m(),e=Ge.Static,h!=="*"&&h!=="?"&&h!=="+"&&u--);break;case Ge.ParamRegExp:h===")"?p[p.length-1]=="\\"?p=p.slice(0,-1)+h:e=Ge.ParamRegExpEnd:p+=h;break;case Ge.ParamRegExpEnd:m(),e=Ge.Static,h!=="*"&&h!=="?"&&h!=="+"&&u--,p="";break;default:t("Unknown state");break}}return e===Ge.ParamRegExp&&t(`Unfinished custom RegExp for param "${d}"`),m(),l(),s}const Zf="[^/]+?",S0={sensitive:!1,strict:!1,start:!0,end:!0};var dn=function(n){return n[n._multiplier=10]="_multiplier",n[n.Root=90]="Root",n[n.Segment=40]="Segment",n[n.SubSegment=30]="SubSegment",n[n.Static=40]="Static",n[n.Dynamic=20]="Dynamic",n[n.BonusCustomRegExp=10]="BonusCustomRegExp",n[n.BonusWildcard=-50]="BonusWildcard",n[n.BonusRepeatable=-20]="BonusRepeatable",n[n.BonusOptional=-8]="BonusOptional",n[n.BonusStrict=.7000000000000001]="BonusStrict",n[n.BonusCaseSensitive=.25]="BonusCaseSensitive",n}(dn||{});const qf=/[.+*?^${}()[\]/\\|]/g;function E0(n,t){const e=Me({},S0,t),r=[];let s=e.start?"^":"";const a=[],l=n.some(p=>p.some(m=>m.type===si.Param&&/\\[1-9k]/.test(m.regexp||"")));for(const p of n){const m=p.length?[]:[dn.Root];e.strict&&!p.length&&(s+="/");for(let _=0;_<p.length;_++){const x=p[_];let M=dn.Segment+(e.sensitive?dn.BonusCaseSensitive:0);if(x.type===si.Static)_||(s+="/"),s+=x.value.replace(qf,"\\$&"),M+=dn.Static;else if(x.type===si.Param){const{value:E,repeatable:g,optional:y,regexp:N}=x;a.push({name:E,repeatable:g,optional:y});const P=N||Zf;if(P!==Zf){M+=dn.BonusCustomRegExp;try{`${P}`}catch(U){throw new Error(`Invalid custom RegExp for param "${E}" (${P}): `+U.message)}}let D=g?`((?:${P})(?:/(?:${P}))*)`:`(${P})`;const X=p[_+1],z=p[_+2];!l&&!N&&!g&&z&&z.type===si.Param&&!z.regexp&&X.type===si.Static&&(D=`([^/](?:(?!${X.value.replace(qf,"\\$&")})[^/])*)`),_||(D=y&&p.length<2?`(?:/${D})`:"/"+D),y&&(D+="?"),s+=D,M+=dn.Dynamic,y&&(M+=dn.BonusOptional),g&&(M+=dn.BonusRepeatable),P===".*"&&(M+=dn.BonusWildcard)}m.push(M)}r.push(m)}if(e.strict&&e.end){const p=r.length-1;r[p][r[p].length-1]+=dn.BonusStrict}e.strict||(s+="/?"),e.end?s+="$":e.strict&&!s.endsWith("/")&&(s+="(?:/|$)");const u=new RegExp(s,e.sensitive?"":"i");function h(p){const m=p.match(u),_={};if(!m)return null;for(let x=1;x<m.length;x++){const M=m[x]||"",E=a[x-1];_[E.name]=M&&E.repeatable?M.split("/"):M}return _}function d(p){let m="",_=!1;for(const x of n){(!_||!m.endsWith("/"))&&(m+="/"),_=!1;for(const M of x)if(M.type===si.Static)m+=M.value;else if(M.type===si.Param){const{value:E,repeatable:g,optional:y}=M,N=E in p?p[E]:"";if(Qn(N)&&!g)throw new Error(`Provided param "${E}" is an array but it is not repeatable (* or + modifiers)`);const P=Qn(N)?N.join("/"):N;if(!P)if(y)x.length<2&&(m.endsWith("/")?m=m.slice(0,-1):_=!0);else throw new Error(`Missing required param "${E}"`);m+=P}}return m||"/"}return{re:u,score:r,keys:a,parse:h,stringify:d}}function T0(n,t){let e=0;for(;e<n.length&&e<t.length;){const r=t[e]-n[e];if(r)return r;e++}return n.length<t.length?n.length===1&&n[0]===dn.Static+dn.Segment?-1:1:n.length>t.length?t.length===1&&t[0]===dn.Static+dn.Segment?1:-1:0}function bm(n,t){let e=0;const r=n.score,s=t.score;for(;e<r.length&&e<s.length;){const a=T0(r[e],s[e]);if(a)return a;e++}if(Math.abs(s.length-r.length)===1){if(Yf(r))return 1;if(Yf(s))return-1}return s.length-r.length}function Yf(n){const t=n[n.length-1];return n.length>0&&t[t.length-1]<0}const b0={strict:!1,end:!0,sensitive:!1};function w0(n,t,e){const r=E0(M0(n.path),e),s=Me(r,{record:n,parent:t,children:[],alias:[]});return t&&!s.record.aliasOf==!t.record.aliasOf&&t.children.push(s),s}function A0(n,t){const e=[],r=new Map;t=zf(b0,t);function s(m){return r.get(m)}function a(m,_,x){const M=!x,E=jf(m);E.aliasOf=x&&x.record;const g=zf(t,m),y=[E];if("alias"in m){const D=typeof m.alias=="string"?[m.alias]:m.alias;for(const X of D)y.push(jf(Me({},E,{components:x?x.record.components:E.components,path:X,aliasOf:x?x.record:E})))}let N,P;for(const D of y){const{path:X}=D;if(_&&X[0]!=="/"){const z=_.record.path,U=z[z.length-1]==="/"?"":"/";D.path=_.record.path+(X&&U+X)}if(N=w0(D,_,g),x?x.alias.push(N):(P=P||N,P!==N&&P.alias.push(N),M&&m.name&&!$f(N)&&l(m.name)),wm(N)&&h(N),E.children){const z=E.children;for(let U=0;U<z.length;U++)a(z[U],N,x&&x.children[U])}x=x||N}return P?()=>{l(P)}:vo}function l(m){if(Mm(m)){const _=r.get(m);_&&(r.delete(m),e.splice(e.indexOf(_),1),_.children.forEach(l),_.alias.forEach(l))}else{const _=e.indexOf(m);_>-1&&(e.splice(_,1),m.record.name&&r.delete(m.record.name),m.children.forEach(l),m.alias.forEach(l))}}function u(){return e}function h(m){const _=R0(m,e);e.splice(_,0,m),m.record.name&&!$f(m)&&r.set(m.record.name,m)}function d(m,_){let x,M={},E,g;if("name"in m&&m.name){if(x=r.get(m.name),!x)throw Ps(Ne.MATCHER_NOT_FOUND,{location:m});g=x.record.name,M=Me(Kf(_.params,x.keys.filter(P=>!P.optional).concat(x.parent?x.parent.keys.filter(P=>P.optional):[]).map(P=>P.name)),m.params&&Kf(m.params,x.keys.map(P=>P.name))),E=x.stringify(M)}else if(m.path!=null)E=m.path,x=e.find(P=>P.re.test(E)),x&&(M=x.parse(E),g=x.record.name);else{if(x=_.name?r.get(_.name):e.find(P=>P.re.test(_.path)),!x)throw Ps(Ne.MATCHER_NOT_FOUND,{location:m,currentLocation:_});g=x.record.name,M=Me({},_.params,m.params),E=x.stringify(M)}const y=[];let N=x;for(;N;)y.unshift(N.record),N=N.parent;return{name:g,path:E,params:M,matched:y,meta:C0(y)}}n.forEach(m=>a(m));function p(){e.length=0,r.clear()}return{addRoute:a,resolve:d,removeRoute:l,clearRoutes:p,getRoutes:u,getRecordMatcher:s}}function Kf(n,t){const e={};for(const r of t)r in n&&(e[r]=n[r]);return e}function jf(n){const t={path:n.path,redirect:n.redirect,name:n.name,meta:n.meta||{},aliasOf:n.aliasOf,beforeEnter:n.beforeEnter,props:P0(n),children:n.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in n?n.components||null:n.component&&{default:n.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function P0(n){const t={},e=n.props||!1;if("component"in n)t.default=e;else for(const r in n.components)t[r]=typeof e=="object"?e[r]:e;return t}function $f(n){for(;n;){if(n.record.aliasOf)return!0;n=n.parent}return!1}function C0(n){return n.reduce((t,e)=>Me(t,e.meta),{})}function R0(n,t){let e=0,r=t.length;for(;e!==r;){const a=e+r>>1;bm(n,t[a])<0?r=a:e=a+1}const s=L0(n);return s&&(r=t.lastIndexOf(s,r-1)),r}function L0(n){let t=n;for(;t=t.parent;)if(wm(t)&&bm(n,t)===0)return t}function wm({record:n}){return!!(n.name||n.components&&Object.keys(n.components).length||n.redirect)}function Jf(n){const t=di(lh),e=di(Em),r=me(()=>{const h=Ms(n.to);return t.resolve(h)}),s=me(()=>{const{matched:h}=r.value,{length:d}=h,p=h[d-1],m=e.matched;if(!p||!m.length)return-1;const _=m.findIndex(As.bind(null,p));if(_>-1)return _;const x=Qf(h[d-2]);return d>1&&Qf(p)===x&&m[m.length-1].path!==x?m.findIndex(As.bind(null,h[d-2])):_}),a=me(()=>s.value>-1&&U0(e.params,r.value.params)),l=me(()=>s.value>-1&&s.value===e.matched.length-1&&ym(e.params,r.value.params));function u(h={}){if(O0(h)){const d=t[Ms(n.replace)?"replace":"push"](Ms(n.to)).catch(vo);return n.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>d),d}return Promise.resolve()}return{route:r,href:me(()=>r.value.href),isActive:a,isExactActive:l,navigate:u}}function I0(n){return n.length===1?n[0]:n}const D0=Qu({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Jf,setup(n,{slots:t}){const e=al(Jf(n)),{options:r}=di(lh),s=me(()=>({[td(n.activeClass,r.linkActiveClass,"router-link-active")]:e.isActive,[td(n.exactActiveClass,r.linkExactActiveClass,"router-link-exact-active")]:e.isExactActive}));return()=>{const a=t.default&&I0(t.default(e));return n.custom?a:fm("a",{"aria-current":e.isExactActive?n.ariaCurrentValue:null,href:e.href,onClick:e.navigate,class:s.value},a)}}}),N0=D0;function O0(n){if(!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)&&!n.defaultPrevented&&!(n.button!==void 0&&n.button!==0)){if(n.currentTarget&&n.currentTarget.getAttribute){const t=n.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return n.preventDefault&&n.preventDefault(),!0}}function U0(n,t){for(const e in t){const r=t[e],s=n[e];if(typeof r=="string"){if(r!==s)return!1}else if(!Qn(s)||s.length!==r.length||r.some((a,l)=>a.valueOf()!==s[l].valueOf()))return!1}return!0}function Qf(n){return n?n.aliasOf?n.aliasOf.path:n.path:""}const td=(n,t,e)=>n??t??e,F0=Qu({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(n,{attrs:t,slots:e}){const r=di(jc),s=me(()=>n.route||r.value),a=di(Wf,0),l=me(()=>{let d=Ms(a);const{matched:p}=s.value;let m;for(;(m=p[d])&&!m.components;)d++;return d}),u=me(()=>s.value.matched[l.value]);La(Wf,me(()=>l.value+1)),La(f0,u),La(jc,s);const h=Je();return hi(()=>[h.value,u.value,n.name],([d,p,m],[_,x,M])=>{p&&(p.instances[m]=d,x&&x!==p&&d&&d===_&&(p.leaveGuards.size||(p.leaveGuards=x.leaveGuards),p.updateGuards.size||(p.updateGuards=x.updateGuards))),d&&p&&(!x||!As(p,x)||!_)&&(p.enterCallbacks[m]||[]).forEach(E=>E(d))},{flush:"post"}),()=>{const d=s.value,p=n.name,m=u.value,_=m&&m.components[p];if(!_)return ed(e.default,{Component:_,route:d});const x=m.props[p],M=x?x===!0?d.params:typeof x=="function"?x(d):x:null,g=fm(_,Me({},M,t,{onVnodeUnmounted:y=>{y.component.isUnmounted&&(m.instances[p]=null)},ref:h}));return ed(e.default,{Component:g,route:d})||g}}});function ed(n,t){if(!n)return null;const e=n(t);return e.length===1?e[0]:e}const B0=F0;function z0(n){const t=A0(n.routes,n),e=n.parseQuery||u0,r=n.stringifyQuery||Vf,s=n.history,a=Qs(),l=Qs(),u=Qs(),h=kg(Ki);let d=Ki;gs&&n.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const p=Ql.bind(null,H=>""+H),m=Ql.bind(null,qx),_=Ql.bind(null,Po);function x(H,gt){let $,Tt;return Mm(H)?($=t.getRecordMatcher(H),Tt=gt):Tt=H,t.addRoute(Tt,$)}function M(H){const gt=t.getRecordMatcher(H);gt&&t.removeRoute(gt)}function E(){return t.getRoutes().map(H=>H.record)}function g(H){return!!t.getRecordMatcher(H)}function y(H,gt){if(gt=Me({},gt||h.value),typeof H=="string"){const J=tc(e,H,gt.path),Y=t.resolve({path:J.path},gt),et=s.createHref(J.fullPath);return Me(J,Y,{params:_(Y.params),hash:Po(J.hash),redirectedFrom:void 0,href:et})}let $;if(H.path!=null)$=Me({},H,{path:tc(e,H.path,gt.path).path});else{const J=Me({},H.params);for(const Y in J)J[Y]==null&&delete J[Y];$=Me({},H,{params:m(J)}),gt.params=m(gt.params)}const Tt=t.resolve($,gt),R=H.hash||"";Tt.params=p(_(Tt.params));const O=jx(r,Me({},H,{hash:Wx(R),path:Tt.path})),w=s.createHref(O);return Me({fullPath:O,hash:R,query:r===Vf?h0(H.query):H.query||{}},Tt,{redirectedFrom:void 0,href:w})}function N(H){return typeof H=="string"?tc(e,H,h.value.path):Me({},H)}function P(H,gt){if(d!==H)return Ps(Ne.NAVIGATION_CANCELLED,{from:gt,to:H})}function D(H){return U(H)}function X(H){return D(Me(N(H),{replace:!0}))}function z(H,gt){const $=H.matched[H.matched.length-1];if($&&$.redirect){const{redirect:Tt}=$;let R=typeof Tt=="function"?Tt(H,gt):Tt;return typeof R=="string"&&(R=R.includes("?")||R.includes("#")?R=N(R):{path:R},R.params={}),Me({query:H.query,hash:H.hash,params:R.path!=null?{}:H.params},R)}}function U(H,gt){const $=d=y(H),Tt=h.value,R=H.state,O=H.force,w=H.replace===!0,J=z($,Tt);if(J)return U(Me(N(J),{state:typeof J=="object"?Me({},R,J.state):R,force:O,replace:w}),gt||$);const Y=$;Y.redirectedFrom=gt;let et;return!O&&$x(r,Tt,$)&&(et=Ps(Ne.NAVIGATION_DUPLICATED,{to:Y,from:Tt}),wt(Tt,Tt,!0,!1)),(et?Promise.resolve(et):T(Y,Tt)).catch(st=>Ei(st)?Ei(st,Ne.NAVIGATION_GUARD_REDIRECT)?st:mt(st):k(st,Y,Tt)).then(st=>{if(st){if(Ei(st,Ne.NAVIGATION_GUARD_REDIRECT))return U(Me({replace:w},N(st.to),{state:typeof st.to=="object"?Me({},R,st.to.state):R,force:O}),gt||Y)}else st=tt(Y,Tt,!0,w,R);return C(Y,Tt,st),st})}function j(H,gt){const $=P(H,gt);return $?Promise.reject($):Promise.resolve()}function bt(H){const gt=at.values().next().value;return gt&&typeof gt.runWithContext=="function"?gt.runWithContext(H):H()}function T(H,gt){let $;const[Tt,R,O]=d0(H,gt);$=nc(Tt.reverse(),"beforeRouteLeave",H,gt);for(const J of Tt)J.leaveGuards.forEach(Y=>{$.push(rr(Y,H,gt))});const w=j.bind(null,H,gt);return $.push(w),vt($).then(()=>{$=[];for(const J of a.list())$.push(rr(J,H,gt));return $.push(w),vt($)}).then(()=>{$=nc(R,"beforeRouteUpdate",H,gt);for(const J of R)J.updateGuards.forEach(Y=>{$.push(rr(Y,H,gt))});return $.push(w),vt($)}).then(()=>{$=[];for(const J of O)if(J.beforeEnter)if(Qn(J.beforeEnter))for(const Y of J.beforeEnter)$.push(rr(Y,H,gt));else $.push(rr(J.beforeEnter,H,gt));return $.push(w),vt($)}).then(()=>(H.matched.forEach(J=>J.enterCallbacks={}),$=nc(O,"beforeRouteEnter",H,gt,bt),$.push(w),vt($))).then(()=>{$=[];for(const J of l.list())$.push(rr(J,H,gt));return $.push(w),vt($)}).catch(J=>Ei(J,Ne.NAVIGATION_CANCELLED)?J:Promise.reject(J))}function C(H,gt,$){u.list().forEach(Tt=>bt(()=>Tt(H,gt,$)))}function tt(H,gt,$,Tt,R){const O=P(H,gt);if(O)return O;const w=gt===Ki,J=gs?history.state:{};$&&(Tt||w?s.replace(H.fullPath,Me({scroll:w&&J&&J.scroll},R)):s.push(H.fullPath,R)),h.value=H,wt(H,gt,$,w),mt()}let it;function dt(){it||(it=s.listen((H,gt,$)=>{if(!ht.listening)return;const Tt=y(H),R=z(Tt,ht.currentRoute.value);if(R){U(Me(R,{replace:!0,force:!0}),Tt).catch(vo);return}d=Tt;const O=h.value;gs&&s0(Gf(O.fullPath,$.delta),fl()),T(Tt,O).catch(w=>Ei(w,Ne.NAVIGATION_ABORTED|Ne.NAVIGATION_CANCELLED)?w:Ei(w,Ne.NAVIGATION_GUARD_REDIRECT)?(U(Me(N(w.to),{force:!0}),Tt).then(J=>{Ei(J,Ne.NAVIGATION_ABORTED|Ne.NAVIGATION_DUPLICATED)&&!$.delta&&$.type===Yc.pop&&s.go(-1,!1)}).catch(vo),Promise.reject()):($.delta&&s.go(-$.delta,!1),k(w,Tt,O))).then(w=>{w=w||tt(Tt,O,!1),w&&($.delta&&!Ei(w,Ne.NAVIGATION_CANCELLED)?s.go(-$.delta,!1):$.type===Yc.pop&&Ei(w,Ne.NAVIGATION_ABORTED|Ne.NAVIGATION_DUPLICATED)&&s.go(-1,!1)),C(Tt,O,w)}).catch(vo)}))}let xt=Qs(),W=Qs(),rt;function k(H,gt,$){mt(H);const Tt=W.list();return Tt.length?Tt.forEach(R=>R(H,gt,$)):console.error(H),Promise.reject(H)}function Dt(){return rt&&h.value!==Ki?Promise.resolve():new Promise((H,gt)=>{xt.add([H,gt])})}function mt(H){return rt||(rt=!H,dt(),xt.list().forEach(([gt,$])=>H?$(H):gt()),xt.reset()),H}function wt(H,gt,$,Tt){const{scrollBehavior:R}=n;if(!gs||!R)return Promise.resolve();const O=!$&&o0(Gf(H.fullPath,0))||(Tt||!$)&&history.state&&history.state.scroll||null;return Va().then(()=>R(H,gt,O)).then(w=>w&&r0(w)).catch(w=>k(w,H,gt))}const Ht=H=>s.go(H);let Wt;const at=new Set,ht={currentRoute:h,listening:!0,addRoute:x,removeRoute:M,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:E,resolve:y,options:n,push:D,replace:X,go:Ht,back:()=>Ht(-1),forward:()=>Ht(1),beforeEach:a.add,beforeResolve:l.add,afterEach:u.add,onError:W.add,isReady:Dt,install(H){H.component("RouterLink",N0),H.component("RouterView",B0),H.config.globalProperties.$router=ht,Object.defineProperty(H.config.globalProperties,"$route",{enumerable:!0,get:()=>Ms(h)}),gs&&!Wt&&h.value===Ki&&(Wt=!0,D(s.location).catch(Tt=>{}));const gt={};for(const Tt in Ki)Object.defineProperty(gt,Tt,{get:()=>h.value[Tt],enumerable:!0});H.provide(lh,ht),H.provide(Em,wp(gt)),H.provide(jc,h);const $=H.unmount;at.add(H),H.unmount=function(){at.delete(H),at.size<1&&(d=Ki,it&&it(),it=null,h.value=Ki,Wt=!1,rt=!1),$()}}};function vt(H){return H.reduce((gt,$)=>gt.then(()=>bt($)),Promise.resolve())}return ht}var k0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function H0(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var $c={exports:{}};/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */(function(n,t){(function(e,r){r(t)})(k0,function(e){var r="1.9.4";function s(i){var o,c,f,v;for(c=1,f=arguments.length;c<f;c++){v=arguments[c];for(o in v)i[o]=v[o]}return i}var a=Object.create||function(){function i(){}return function(o){return i.prototype=o,new i}}();function l(i,o){var c=Array.prototype.slice;if(i.bind)return i.bind.apply(i,c.call(arguments,1));var f=c.call(arguments,2);return function(){return i.apply(o,f.length?f.concat(c.call(arguments)):arguments)}}var u=0;function h(i){return"_leaflet_id"in i||(i._leaflet_id=++u),i._leaflet_id}function d(i,o,c){var f,v,A,B;return B=function(){f=!1,v&&(A.apply(c,v),v=!1)},A=function(){f?v=arguments:(i.apply(c,arguments),setTimeout(B,o),f=!0)},A}function p(i,o,c){var f=o[1],v=o[0],A=f-v;return i===f&&c?i:((i-v)%A+A)%A+v}function m(){return!1}function _(i,o){if(o===!1)return i;var c=Math.pow(10,o===void 0?6:o);return Math.round(i*c)/c}function x(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function M(i){return x(i).split(/\s+/)}function E(i,o){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?a(i.options):{});for(var c in o)i.options[c]=o[c];return i.options}function g(i,o,c){var f=[];for(var v in i)f.push(encodeURIComponent(c?v.toUpperCase():v)+"="+encodeURIComponent(i[v]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var y=/\{ *([\w_ -]+) *\}/g;function N(i,o){return i.replace(y,function(c,f){var v=o[f];if(v===void 0)throw new Error("No value provided for variable "+c);return typeof v=="function"&&(v=v(o)),v})}var P=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function D(i,o){for(var c=0;c<i.length;c++)if(i[c]===o)return c;return-1}var X="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function z(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var U=0;function j(i){var o=+new Date,c=Math.max(0,16-(o-U));return U=o+c,window.setTimeout(i,c)}var bt=window.requestAnimationFrame||z("RequestAnimationFrame")||j,T=window.cancelAnimationFrame||z("CancelAnimationFrame")||z("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function C(i,o,c){if(c&&bt===j)i.call(o);else return bt.call(window,l(i,o))}function tt(i){i&&T.call(window,i)}var it={__proto__:null,extend:s,create:a,bind:l,get lastId(){return u},stamp:h,throttle:d,wrapNum:p,falseFn:m,formatNum:_,trim:x,splitWords:M,setOptions:E,getParamString:g,template:N,isArray:P,indexOf:D,emptyImageUrl:X,requestFn:bt,cancelFn:T,requestAnimFrame:C,cancelAnimFrame:tt};function dt(){}dt.extend=function(i){var o=function(){E(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=o.__super__=this.prototype,f=a(c);f.constructor=o,o.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(o[v]=this[v]);return i.statics&&s(o,i.statics),i.includes&&(xt(i.includes),s.apply(null,[f].concat(i.includes))),s(f,i),delete f.statics,delete f.includes,f.options&&(f.options=c.options?a(c.options):{},s(f.options,i.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var A=0,B=f._initHooks.length;A<B;A++)f._initHooks[A].call(this)}},o},dt.include=function(i){var o=this.prototype.options;return s(this.prototype,i),i.options&&(this.prototype.options=o,this.mergeOptions(i.options)),this},dt.mergeOptions=function(i){return s(this.prototype.options,i),this},dt.addInitHook=function(i){var o=Array.prototype.slice.call(arguments,1),c=typeof i=="function"?i:function(){this[i].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function xt(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=P(i)?i:[i];for(var o=0;o<i.length;o++)i[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var W={on:function(i,o,c){if(typeof i=="object")for(var f in i)this._on(f,i[f],o);else{i=M(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],o,c)}return this},off:function(i,o,c){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var f in i)this._off(f,i[f],o);else{i=M(i);for(var v=arguments.length===1,A=0,B=i.length;A<B;A++)v?this._off(i[A]):this._off(i[A],o,c)}return this},_on:function(i,o,c,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(i,o,c)===!1){c===this&&(c=void 0);var v={fn:o,ctx:c};f&&(v.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(v)}},_off:function(i,o,c){var f,v,A;if(this._events&&(f=this._events[i],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,A=f.length;v<A;v++)f[v].fn=m;delete this._events[i];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var B=this._listens(i,o,c);if(B!==!1){var K=f[B];this._firingCount&&(K.fn=m,this._events[i]=f=f.slice()),f.splice(B,1)}}},fire:function(i,o,c){if(!this.listens(i,c))return this;var f=s({},o,{type:i,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var v=this._events[i];if(v){this._firingCount=this._firingCount+1||1;for(var A=0,B=v.length;A<B;A++){var K=v[A],ut=K.fn;K.once&&this.off(i,ut,K.ctx),ut.call(K.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(i,o,c,f){typeof i!="string"&&console.warn('"string" type argument expected');var v=o;typeof o!="function"&&(f=!!o,v=void 0,c=void 0);var A=this._events&&this._events[i];if(A&&A.length&&this._listens(i,v,c)!==!1)return!0;if(f){for(var B in this._eventParents)if(this._eventParents[B].listens(i,o,c,f))return!0}return!1},_listens:function(i,o,c){if(!this._events)return!1;var f=this._events[i]||[];if(!o)return!!f.length;c===this&&(c=void 0);for(var v=0,A=f.length;v<A;v++)if(f[v].fn===o&&f[v].ctx===c)return v;return!1},once:function(i,o,c){if(typeof i=="object")for(var f in i)this._on(f,i[f],o,!0);else{i=M(i);for(var v=0,A=i.length;v<A;v++)this._on(i[v],o,c,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[h(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[h(i)],this},_propagateEvent:function(i){for(var o in this._eventParents)this._eventParents[o].fire(i.type,s({layer:i.target,propagatedFrom:i.target},i),!0)}};W.addEventListener=W.on,W.removeEventListener=W.clearAllEventListeners=W.off,W.addOneTimeEventListener=W.once,W.fireEvent=W.fire,W.hasEventListeners=W.listens;var rt=dt.extend(W);function k(i,o,c){this.x=c?Math.round(i):i,this.y=c?Math.round(o):o}var Dt=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};k.prototype={clone:function(){return new k(this.x,this.y)},add:function(i){return this.clone()._add(mt(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(mt(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new k(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new k(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=Dt(this.x),this.y=Dt(this.y),this},distanceTo:function(i){i=mt(i);var o=i.x-this.x,c=i.y-this.y;return Math.sqrt(o*o+c*c)},equals:function(i){return i=mt(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=mt(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+_(this.x)+", "+_(this.y)+")"}};function mt(i,o,c){return i instanceof k?i:P(i)?new k(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new k(i.x,i.y):new k(i,o,c)}function wt(i,o){if(i)for(var c=o?[i,o]:i,f=0,v=c.length;f<v;f++)this.extend(c[f])}wt.prototype={extend:function(i){var o,c;if(!i)return this;if(i instanceof k||typeof i[0]=="number"||"x"in i)o=c=mt(i);else if(i=Ht(i),o=i.min,c=i.max,!o||!c)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=c.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(i){return mt((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return mt(this.min.x,this.max.y)},getTopRight:function(){return mt(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var o,c;return typeof i[0]=="number"||i instanceof k?i=mt(i):i=Ht(i),i instanceof wt?(o=i.min,c=i.max):o=c=i,o.x>=this.min.x&&c.x<=this.max.x&&o.y>=this.min.y&&c.y<=this.max.y},intersects:function(i){i=Ht(i);var o=this.min,c=this.max,f=i.min,v=i.max,A=v.x>=o.x&&f.x<=c.x,B=v.y>=o.y&&f.y<=c.y;return A&&B},overlaps:function(i){i=Ht(i);var o=this.min,c=this.max,f=i.min,v=i.max,A=v.x>o.x&&f.x<c.x,B=v.y>o.y&&f.y<c.y;return A&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var o=this.min,c=this.max,f=Math.abs(o.x-c.x)*i,v=Math.abs(o.y-c.y)*i;return Ht(mt(o.x-f,o.y-v),mt(c.x+f,c.y+v))},equals:function(i){return i?(i=Ht(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function Ht(i,o){return!i||i instanceof wt?i:new wt(i,o)}function Wt(i,o){if(i)for(var c=o?[i,o]:i,f=0,v=c.length;f<v;f++)this.extend(c[f])}Wt.prototype={extend:function(i){var o=this._southWest,c=this._northEast,f,v;if(i instanceof ht)f=i,v=i;else if(i instanceof Wt){if(f=i._southWest,v=i._northEast,!f||!v)return this}else return i?this.extend(vt(i)||at(i)):this;return!o&&!c?(this._southWest=new ht(f.lat,f.lng),this._northEast=new ht(v.lat,v.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),c.lat=Math.max(v.lat,c.lat),c.lng=Math.max(v.lng,c.lng)),this},pad:function(i){var o=this._southWest,c=this._northEast,f=Math.abs(o.lat-c.lat)*i,v=Math.abs(o.lng-c.lng)*i;return new Wt(new ht(o.lat-f,o.lng-v),new ht(c.lat+f,c.lng+v))},getCenter:function(){return new ht((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new ht(this.getNorth(),this.getWest())},getSouthEast:function(){return new ht(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof ht||"lat"in i?i=vt(i):i=at(i);var o=this._southWest,c=this._northEast,f,v;return i instanceof Wt?(f=i.getSouthWest(),v=i.getNorthEast()):f=v=i,f.lat>=o.lat&&v.lat<=c.lat&&f.lng>=o.lng&&v.lng<=c.lng},intersects:function(i){i=at(i);var o=this._southWest,c=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>=o.lat&&f.lat<=c.lat,B=v.lng>=o.lng&&f.lng<=c.lng;return A&&B},overlaps:function(i){i=at(i);var o=this._southWest,c=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),A=v.lat>o.lat&&f.lat<c.lat,B=v.lng>o.lng&&f.lng<c.lng;return A&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,o){return i?(i=at(i),this._southWest.equals(i.getSouthWest(),o)&&this._northEast.equals(i.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function at(i,o){return i instanceof Wt?i:new Wt(i,o)}function ht(i,o,c){if(isNaN(i)||isNaN(o))throw new Error("Invalid LatLng object: ("+i+", "+o+")");this.lat=+i,this.lng=+o,c!==void 0&&(this.alt=+c)}ht.prototype={equals:function(i,o){if(!i)return!1;i=vt(i);var c=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return c<=(o===void 0?1e-9:o)},toString:function(i){return"LatLng("+_(this.lat,i)+", "+_(this.lng,i)+")"},distanceTo:function(i){return gt.distance(this,vt(i))},wrap:function(){return gt.wrapLatLng(this)},toBounds:function(i){var o=180*i/40075017,c=o/Math.cos(Math.PI/180*this.lat);return at([this.lat-o,this.lng-c],[this.lat+o,this.lng+c])},clone:function(){return new ht(this.lat,this.lng,this.alt)}};function vt(i,o,c){return i instanceof ht?i:P(i)&&typeof i[0]!="object"?i.length===3?new ht(i[0],i[1],i[2]):i.length===2?new ht(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new ht(i.lat,"lng"in i?i.lng:i.lon,i.alt):o===void 0?null:new ht(i,o,c)}var H={latLngToPoint:function(i,o){var c=this.projection.project(i),f=this.scale(o);return this.transformation._transform(c,f)},pointToLatLng:function(i,o){var c=this.scale(o),f=this.transformation.untransform(i,c);return this.projection.unproject(f)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var o=this.projection.bounds,c=this.scale(i),f=this.transformation.transform(o.min,c),v=this.transformation.transform(o.max,c);return new wt(f,v)},infinite:!1,wrapLatLng:function(i){var o=this.wrapLng?p(i.lng,this.wrapLng,!0):i.lng,c=this.wrapLat?p(i.lat,this.wrapLat,!0):i.lat,f=i.alt;return new ht(c,o,f)},wrapLatLngBounds:function(i){var o=i.getCenter(),c=this.wrapLatLng(o),f=o.lat-c.lat,v=o.lng-c.lng;if(f===0&&v===0)return i;var A=i.getSouthWest(),B=i.getNorthEast(),K=new ht(A.lat-f,A.lng-v),ut=new ht(B.lat-f,B.lng-v);return new Wt(K,ut)}},gt=s({},H,{wrapLng:[-180,180],R:6371e3,distance:function(i,o){var c=Math.PI/180,f=i.lat*c,v=o.lat*c,A=Math.sin((o.lat-i.lat)*c/2),B=Math.sin((o.lng-i.lng)*c/2),K=A*A+Math.cos(f)*Math.cos(v)*B*B,ut=2*Math.atan2(Math.sqrt(K),Math.sqrt(1-K));return this.R*ut}}),$=6378137,Tt={R:$,MAX_LATITUDE:85.0511287798,project:function(i){var o=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,i.lat),-c),v=Math.sin(f*o);return new k(this.R*i.lng*o,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(i){var o=180/Math.PI;return new ht((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*o,i.x*o/this.R)},bounds:function(){var i=$*Math.PI;return new wt([-i,-i],[i,i])}()};function R(i,o,c,f){if(P(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=o,this._c=c,this._d=f}R.prototype={transform:function(i,o){return this._transform(i.clone(),o)},_transform:function(i,o){return o=o||1,i.x=o*(this._a*i.x+this._b),i.y=o*(this._c*i.y+this._d),i},untransform:function(i,o){return o=o||1,new k((i.x/o-this._b)/this._a,(i.y/o-this._d)/this._c)}};function O(i,o,c,f){return new R(i,o,c,f)}var w=s({},gt,{code:"EPSG:3857",projection:Tt,transformation:function(){var i=.5/(Math.PI*Tt.R);return O(i,.5,-i,.5)}()}),J=s({},w,{code:"EPSG:900913"});function Y(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function et(i,o){var c="",f,v,A,B,K,ut;for(f=0,A=i.length;f<A;f++){for(K=i[f],v=0,B=K.length;v<B;v++)ut=K[v],c+=(v?"L":"M")+ut.x+" "+ut.y;c+=o?Xt.svg?"z":"x":""}return c||"M0 0"}var st=document.documentElement.style,yt="ActiveXObject"in window,ft=yt&&!document.addEventListener,b="msLaunchUri"in navigator&&!("documentMode"in document),S=Tn("webkit"),F=Tn("android"),q=Tn("android 2")||Tn("android 3"),lt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Q=F&&Tn("Google")&&lt<537&&!("AudioNode"in window),Pt=!!window.opera,Mt=!b&&Tn("chrome"),Ct=Tn("gecko")&&!S&&!Pt&&!yt,At=!Mt&&Tn("safari"),_t=Tn("phantom"),Rt="OTransition"in st,qt=navigator.platform.indexOf("Win")===0,Yt=yt&&"transition"in st,Nt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!q,$t="MozPerspective"in st,Qt=!window.L_DISABLE_3D&&(Yt||Nt||$t)&&!Rt&&!_t,he=typeof orientation<"u"||Tn("mobile"),G=he&&S,zt=he&&Nt,pt=!window.PointerEvent&&window.MSPointerEvent,St=!!(window.PointerEvent||pt),Ft="ontouchstart"in window||!!window.TouchEvent,kt=!window.L_NO_TOUCH&&(Ft||St),fe=he&&Pt,De=he&&Ct,tn=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,_e=function(){var i=!1;try{var o=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",m,o),window.removeEventListener("testPassiveEventSupport",m,o)}catch{}return i}(),en=function(){return!!document.createElement("canvas").getContext}(),En=!!(document.createElementNS&&Y("svg").createSVGRect),Fo=!!En&&function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"}(),Bo=!En&&function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var o=i.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}}(),gi=navigator.platform.indexOf("Mac")===0,Fs=navigator.platform.indexOf("Linux")===0;function Tn(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var Xt={ie:yt,ielt9:ft,edge:b,webkit:S,android:F,android23:q,androidStock:Q,opera:Pt,chrome:Mt,gecko:Ct,safari:At,phantom:_t,opera12:Rt,win:qt,ie3d:Yt,webkit3d:Nt,gecko3d:$t,any3d:Qt,mobile:he,mobileWebkit:G,mobileWebkit3d:zt,msPointer:pt,pointer:St,touch:kt,touchNative:Ft,mobileOpera:fe,mobileGecko:De,retina:tn,passiveEvents:_e,canvas:en,svg:En,vml:Bo,inlineSvg:Fo,mac:gi,linux:Fs},dr=Xt.msPointer?"MSPointerDown":"pointerdown",Bs=Xt.msPointer?"MSPointerMove":"pointermove",pr=Xt.msPointer?"MSPointerUp":"pointerup",zs=Xt.msPointer?"MSPointerCancel":"pointercancel",qr={touchstart:dr,touchmove:Bs,touchend:pr,touchcancel:zs},zo={touchstart:Gt,touchmove:Ut,touchend:Ut,touchcancel:Ut},Wi={},ko=!1;function I(i,o,c){return o==="touchstart"&&It(),zo[o]?(c=zo[o].bind(this,c),i.addEventListener(qr[o],c,!1),c):(console.warn("wrong event specified:",o),m)}function V(i,o,c){if(!qr[o]){console.warn("wrong event specified:",o);return}i.removeEventListener(qr[o],c,!1)}function ot(i){Wi[i.pointerId]=i}function ct(i){Wi[i.pointerId]&&(Wi[i.pointerId]=i)}function Z(i){delete Wi[i.pointerId]}function It(){ko||(document.addEventListener(dr,ot,!0),document.addEventListener(Bs,ct,!0),document.addEventListener(pr,Z,!0),document.addEventListener(zs,Z,!0),ko=!0)}function Ut(i,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var c in Wi)o.touches.push(Wi[c]);o.changedTouches=[o],i(o)}}function Gt(i,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&je(o),Ut(i,o)}function Vt(i){var o={},c,f;for(f in i)c=i[f],o[f]=c&&c.bind?c.bind(i):c;return i=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var Kt=200;function Jt(i,o){i.addEventListener("dblclick",o);var c=0,f;function v(A){if(A.detail!==1){f=A.detail;return}if(!(A.pointerType==="mouse"||A.sourceCapabilities&&!A.sourceCapabilities.firesTouchEvents)){var B=Eh(A);if(!(B.some(function(ut){return ut instanceof HTMLLabelElement&&ut.attributes.for})&&!B.some(function(ut){return ut instanceof HTMLInputElement||ut instanceof HTMLSelectElement}))){var K=Date.now();K-c<=Kt?(f++,f===2&&o(Vt(A))):f=1,c=K}}}return i.addEventListener("click",v),{dblclick:o,simDblclick:v}}function Zt(i,o){i.removeEventListener("dblclick",o.dblclick),i.removeEventListener("click",o.simDblclick)}var ge=Yr(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ye=Yr(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Ce=ye==="webkitTransition"||ye==="OTransition"?ye+"End":"transitionend";function nn(i){return typeof i=="string"?document.getElementById(i):i}function ue(i,o){var c=i.style[o]||i.currentStyle&&i.currentStyle[o];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(i,null);c=f?f[o]:null}return c==="auto"?null:c}function Lt(i,o,c){var f=document.createElement(i);return f.className=o||"",c&&c.appendChild(f),f}function se(i){var o=i.parentNode;o&&o.removeChild(i)}function de(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function Ze(i){var o=i.parentNode;o&&o.lastChild!==i&&o.appendChild(i)}function bn(i){var o=i.parentNode;o&&o.firstChild!==i&&o.insertBefore(i,o.firstChild)}function Ke(i,o){if(i.classList!==void 0)return i.classList.contains(o);var c=Xi(i);return c.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(c)}function te(i,o){if(i.classList!==void 0)for(var c=M(o),f=0,v=c.length;f<v;f++)i.classList.add(c[f]);else if(!Ke(i,o)){var A=Xi(i);Rn(i,(A?A+" ":"")+o)}}function ne(i,o){i.classList!==void 0?i.classList.remove(o):Rn(i,x((" "+Xi(i)+" ").replace(" "+o+" "," ")))}function Rn(i,o){i.className.baseVal===void 0?i.className=o:i.className.baseVal=o}function Xi(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function Re(i,o){"opacity"in i.style?i.style.opacity=o:"filter"in i.style&&ks(i,o)}function ks(i,o){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=i.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),c?(c.Enabled=o!==100,c.Opacity=o):i.style.filter+=" progid:"+f+"(opacity="+o+")"}function Yr(i){for(var o=document.documentElement.style,c=0;c<i.length;c++)if(i[c]in o)return i[c];return!1}function ti(i,o,c){var f=o||new k(0,0);i.style[ge]=(Xt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function Fe(i,o){i._leaflet_pos=o,Xt.any3d?ti(i,o):(i.style.left=o.x+"px",i.style.top=o.y+"px")}function mr(i){return i._leaflet_pos||new k(0,0)}var Hs,Gs,vl;if("onselectstart"in document)Hs=function(){ie(window,"selectstart",je)},Gs=function(){be(window,"selectstart",je)};else{var Vs=Yr(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Hs=function(){if(Vs){var i=document.documentElement.style;vl=i[Vs],i[Vs]="none"}},Gs=function(){Vs&&(document.documentElement.style[Vs]=vl,vl=void 0)}}function xl(){ie(window,"dragstart",je)}function yl(){be(window,"dragstart",je)}var Ho,Ml;function Sl(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&(Go(),Ho=i,Ml=i.style.outlineStyle,i.style.outlineStyle="none",ie(window,"keydown",Go))}function Go(){Ho&&(Ho.style.outlineStyle=Ml,Ho=void 0,Ml=void 0,be(window,"keydown",Go))}function Mh(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function El(i){var o=i.getBoundingClientRect();return{x:o.width/i.offsetWidth||1,y:o.height/i.offsetHeight||1,boundingClientRect:o}}var c_={__proto__:null,TRANSFORM:ge,TRANSITION:ye,TRANSITION_END:Ce,get:nn,getStyle:ue,create:Lt,remove:se,empty:de,toFront:Ze,toBack:bn,hasClass:Ke,addClass:te,removeClass:ne,setClass:Rn,getClass:Xi,setOpacity:Re,testProp:Yr,setTransform:ti,setPosition:Fe,getPosition:mr,get disableTextSelection(){return Hs},get enableTextSelection(){return Gs},disableImageDrag:xl,enableImageDrag:yl,preventOutline:Sl,restoreOutline:Go,getSizedParentNode:Mh,getScale:El};function ie(i,o,c,f){if(o&&typeof o=="object")for(var v in o)bl(i,v,o[v],c);else{o=M(o);for(var A=0,B=o.length;A<B;A++)bl(i,o[A],c,f)}return this}var ei="_leaflet_events";function be(i,o,c,f){if(arguments.length===1)Sh(i),delete i[ei];else if(o&&typeof o=="object")for(var v in o)wl(i,v,o[v],c);else if(o=M(o),arguments.length===2)Sh(i,function(K){return D(o,K)!==-1});else for(var A=0,B=o.length;A<B;A++)wl(i,o[A],c,f);return this}function Sh(i,o){for(var c in i[ei]){var f=c.split(/\d/)[0];(!o||o(f))&&wl(i,f,null,null,c)}}var Tl={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function bl(i,o,c,f){var v=o+h(c)+(f?"_"+h(f):"");if(i[ei]&&i[ei][v])return this;var A=function(K){return c.call(f||i,K||window.event)},B=A;!Xt.touchNative&&Xt.pointer&&o.indexOf("touch")===0?A=I(i,o,A):Xt.touch&&o==="dblclick"?A=Jt(i,A):"addEventListener"in i?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?i.addEventListener(Tl[o]||o,A,Xt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(A=function(K){K=K||window.event,Pl(i,K)&&B(K)},i.addEventListener(Tl[o],A,!1)):i.addEventListener(o,B,!1):i.attachEvent("on"+o,A),i[ei]=i[ei]||{},i[ei][v]=A}function wl(i,o,c,f,v){v=v||o+h(c)+(f?"_"+h(f):"");var A=i[ei]&&i[ei][v];if(!A)return this;!Xt.touchNative&&Xt.pointer&&o.indexOf("touch")===0?V(i,o,A):Xt.touch&&o==="dblclick"?Zt(i,A):"removeEventListener"in i?i.removeEventListener(Tl[o]||o,A,!1):i.detachEvent("on"+o,A),i[ei][v]=null}function _r(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function Al(i){return bl(i,"wheel",_r),this}function Ws(i){return ie(i,"mousedown touchstart dblclick contextmenu",_r),i._leaflet_disable_click=!0,this}function je(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function gr(i){return je(i),_r(i),this}function Eh(i){if(i.composedPath)return i.composedPath();for(var o=[],c=i.target;c;)o.push(c),c=c.parentNode;return o}function Th(i,o){if(!o)return new k(i.clientX,i.clientY);var c=El(o),f=c.boundingClientRect;return new k((i.clientX-f.left)/c.x-o.clientLeft,(i.clientY-f.top)/c.y-o.clientTop)}var u_=Xt.linux&&Xt.chrome?window.devicePixelRatio:Xt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function bh(i){return Xt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/u_:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function Pl(i,o){var c=o.relatedTarget;if(!c)return!0;try{for(;c&&c!==i;)c=c.parentNode}catch{return!1}return c!==i}var h_={__proto__:null,on:ie,off:be,stopPropagation:_r,disableScrollPropagation:Al,disableClickPropagation:Ws,preventDefault:je,stop:gr,getPropagationPath:Eh,getMousePosition:Th,getWheelDelta:bh,isExternalTarget:Pl,addListener:ie,removeListener:be},wh=rt.extend({run:function(i,o,c,f){this.stop(),this._el=i,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=mr(i),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=C(this._animate,this),this._step()},_step:function(i){var o=+new Date-this._startTime,c=this._duration*1e3;o<c?this._runFrame(this._easeOut(o/c),i):(this._runFrame(1),this._complete())},_runFrame:function(i,o){var c=this._startPos.add(this._offset.multiplyBy(i));o&&c._round(),Fe(this._el,c),this.fire("step")},_complete:function(){tt(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),pe=rt.extend({options:{crs:w,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,o){o=E(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=l(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(vt(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ye&&Xt.any3d&&!Xt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ie(this._proxy,Ce,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,o,c){if(o=o===void 0?this._zoom:this._limitZoom(o),i=this._limitCenter(vt(i),o,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=s({animate:c.animate},c.zoom),c.pan=s({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,o,c.zoom):this._tryAnimatedPan(i,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(i,o,c.pan&&c.pan.noMoveStart),this},setZoom:function(i,o){return this._loaded?this.setView(this.getCenter(),i,{zoom:o}):(this._zoom=i,this)},zoomIn:function(i,o){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,o)},zoomOut:function(i,o){return i=i||(Xt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,o)},setZoomAround:function(i,o,c){var f=this.getZoomScale(o),v=this.getSize().divideBy(2),A=i instanceof k?i:this.latLngToContainerPoint(i),B=A.subtract(v).multiplyBy(1-1/f),K=this.containerPointToLatLng(v.add(B));return this.setView(K,o,{zoom:c})},_getBoundsCenterZoom:function(i,o){o=o||{},i=i.getBounds?i.getBounds():at(i);var c=mt(o.paddingTopLeft||o.padding||[0,0]),f=mt(o.paddingBottomRight||o.padding||[0,0]),v=this.getBoundsZoom(i,!1,c.add(f));if(v=typeof o.maxZoom=="number"?Math.min(o.maxZoom,v):v,v===1/0)return{center:i.getCenter(),zoom:v};var A=f.subtract(c).divideBy(2),B=this.project(i.getSouthWest(),v),K=this.project(i.getNorthEast(),v),ut=this.unproject(B.add(K).divideBy(2).add(A),v);return{center:ut,zoom:v}},fitBounds:function(i,o){if(i=at(i),!i.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(i,o);return this.setView(c.center,c.zoom,o)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,o){return this.setView(i,this._zoom,{pan:o})},panBy:function(i,o){if(i=mt(i).round(),o=o||{},!i.x&&!i.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new wh,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){te(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,c,o.duration||.25,o.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,o,c){if(c=c||{},c.animate===!1||!Xt.any3d)return this.setView(i,o,c);this._stop();var f=this.project(this.getCenter()),v=this.project(i),A=this.getSize(),B=this._zoom;i=vt(i),o=o===void 0?B:o;var K=Math.max(A.x,A.y),ut=K*this.getZoomScale(B,o),Et=v.distanceTo(f)||1,Bt=1.42,jt=Bt*Bt;function le(Be){var ta=Be?-1:1,Q_=Be?ut:K,tg=ut*ut-K*K+ta*jt*jt*Et*Et,eg=2*Q_*jt*Et,zl=tg/eg,af=Math.sqrt(zl*zl+1)-zl,ng=af<1e-9?-18:Math.log(af);return ng}function cn(Be){return(Math.exp(Be)-Math.exp(-Be))/2}function qe(Be){return(Math.exp(Be)+Math.exp(-Be))/2}function In(Be){return cn(Be)/qe(Be)}var gn=le(0);function ts(Be){return K*(qe(gn)/qe(gn+Bt*Be))}function K_(Be){return K*(qe(gn)*In(gn+Bt*Be)-cn(gn))/jt}function j_(Be){return 1-Math.pow(1-Be,1.5)}var $_=Date.now(),sf=(le(1)-gn)/Bt,J_=c.duration?1e3*c.duration:1e3*sf*.8;function of(){var Be=(Date.now()-$_)/J_,ta=j_(Be)*sf;Be<=1?(this._flyToFrame=C(of,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy(K_(ta)/Et)),B),this.getScaleZoom(K/ts(ta),B),{flyTo:!0})):this._move(i,o)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),of.call(this),this},flyToBounds:function(i,o){var c=this._getBoundsCenterZoom(i,o);return this.flyTo(c.center,c.zoom,o)},setMaxBounds:function(i){return i=at(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var o=this.options.minZoom;return this.options.minZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var o=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,o){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,at(i));return c.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(i,o){o=o||{};var c=mt(o.paddingTopLeft||o.padding||[0,0]),f=mt(o.paddingBottomRight||o.padding||[0,0]),v=this.project(this.getCenter()),A=this.project(i),B=this.getPixelBounds(),K=Ht([B.min.add(c),B.max.subtract(f)]),ut=K.getSize();if(!K.contains(A)){this._enforcingBounds=!0;var Et=A.subtract(K.getCenter()),Bt=K.extend(A).getSize().subtract(ut);v.x+=Et.x<0?-Bt.x:Bt.x,v.y+=Et.y<0?-Bt.y:Bt.y,this.panTo(this.unproject(v),o),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=s({animate:!1,pan:!0},i===!0?{animate:!0}:i);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=o.divideBy(2).round(),v=c.divideBy(2).round(),A=f.subtract(v);return!A.x&&!A.y?this:(i.animate&&i.pan?this.panBy(A):(i.pan&&this._rawPanBy(A),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(l(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=s({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=l(this._handleGeolocationResponse,this),c=l(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,c,i):navigator.geolocation.getCurrentPosition(o,c,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var o=i.code,c=i.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var o=i.coords.latitude,c=i.coords.longitude,f=new ht(o,c),v=f.toBounds(i.coords.accuracy*2),A=this._locateOptions;if(A.setView){var B=this.getBoundsZoom(v);this.setView(f,A.maxZoom?Math.min(B,A.maxZoom):B)}var K={latlng:f,bounds:v,timestamp:i.timestamp};for(var ut in i.coords)typeof i.coords[ut]=="number"&&(K[ut]=i.coords[ut]);this.fire("locationfound",K)}},addHandler:function(i,o){if(!o)return this;var c=this[i]=new o(this);return this._handlers.push(c),this.options[i]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),se(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(tt(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)se(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,o){var c="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),f=Lt("div",c,o||this._mapPane);return i&&(this._panes[i]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),o=this.unproject(i.getBottomLeft()),c=this.unproject(i.getTopRight());return new Wt(o,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,o,c){i=at(i),c=mt(c||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),A=this.getMaxZoom(),B=i.getNorthWest(),K=i.getSouthEast(),ut=this.getSize().subtract(c),Et=Ht(this.project(K,f),this.project(B,f)).getSize(),Bt=Xt.any3d?this.options.zoomSnap:1,jt=ut.x/Et.x,le=ut.y/Et.y,cn=o?Math.max(jt,le):Math.min(jt,le);return f=this.getScaleZoom(cn,f),Bt&&(f=Math.round(f/(Bt/100))*(Bt/100),f=o?Math.ceil(f/Bt)*Bt:Math.floor(f/Bt)*Bt),Math.max(v,Math.min(A,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new k(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,o){var c=this._getTopLeftPoint(i,o);return new wt(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,o){var c=this.options.crs;return o=o===void 0?this._zoom:o,c.scale(i)/c.scale(o)},getScaleZoom:function(i,o){var c=this.options.crs;o=o===void 0?this._zoom:o;var f=c.zoom(i*c.scale(o));return isNaN(f)?1/0:f},project:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(vt(i),o)},unproject:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(mt(i),o)},layerPointToLatLng:function(i){var o=mt(i).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(i){var o=this.project(vt(i))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(vt(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(at(i))},distance:function(i,o){return this.options.crs.distance(vt(i),vt(o))},containerPointToLayerPoint:function(i){return mt(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return mt(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var o=this.containerPointToLayerPoint(mt(i));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(vt(i)))},mouseEventToContainerPoint:function(i){return Th(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var o=this._container=nn(i);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ie(o,"scroll",this._onScroll,this),this._containerId=h(o)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&Xt.any3d,te(i,"leaflet-container"+(Xt.touch?" leaflet-touch":"")+(Xt.retina?" leaflet-retina":"")+(Xt.ielt9?" leaflet-oldie":"")+(Xt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=ue(i,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Fe(this._mapPane,new k(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(te(i.markerPane,"leaflet-zoom-hide"),te(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,o,c){Fe(this._mapPane,new k(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var v=this._zoom!==o;this._moveStart(v,c)._move(i,o)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(i,o){return i&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(i,o,c,f){o===void 0&&(o=this._zoom);var v=this._zoom!==o;return this._zoom=o,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),f?c&&c.pinch&&this.fire("zoom",c):((v||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return tt(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){Fe(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[h(this._container)]=this;var o=i?be:ie;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Xt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){tt(this._resizeRequest),this._resizeRequest=C(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,o){for(var c=[],f,v=o==="mouseout"||o==="mouseover",A=i.target||i.srcElement,B=!1;A;){if(f=this._targets[h(A)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){B=!0;break}if(f&&f.listens(o,!0)&&(v&&!Pl(A,i)||(c.push(f),v))||A===this._container)break;A=A.parentNode}return!c.length&&!B&&!v&&this.listens(o,!0)&&(c=[this]),c},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var o=i.target||i.srcElement;if(!(!this._loaded||o._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(o))){var c=i.type;c==="mousedown"&&Sl(o),this._fireDOMEvent(i,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,o,c){if(i.type==="click"){var f=s({},i);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var v=this._findEventTargets(i,o);if(c){for(var A=[],B=0;B<c.length;B++)c[B].listens(o,!0)&&A.push(c[B]);v=A.concat(v)}if(v.length){o==="contextmenu"&&je(i);var K=v[0],ut={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var Et=K.getLatLng&&(!K._radius||K._radius<=10);ut.containerPoint=Et?this.latLngToContainerPoint(K.getLatLng()):this.mouseEventToContainerPoint(i),ut.layerPoint=this.containerPointToLayerPoint(ut.containerPoint),ut.latlng=Et?K.getLatLng():this.layerPointToLatLng(ut.layerPoint)}for(B=0;B<v.length;B++)if(v[B].fire(o,ut,!0),ut.originalEvent._stopped||v[B].options.bubblingMouseEvents===!1&&D(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,o=this._handlers.length;i<o;i++)this._handlers[i].disable()},whenReady:function(i,o){return this._loaded?i.call(o||this,{target:this}):this.on("load",i,o),this},_getMapPanePos:function(){return mr(this._mapPane)||new k(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,o){var c=i&&o!==void 0?this._getNewPixelOrigin(i,o):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,o){var c=this.getSize()._divideBy(2);return this.project(i,o)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,o,c){var f=this._getNewPixelOrigin(c,o);return this.project(i,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(i,o,c){var f=this._getNewPixelOrigin(c,o);return Ht([this.project(i.getSouthWest(),o)._subtract(f),this.project(i.getNorthWest(),o)._subtract(f),this.project(i.getSouthEast(),o)._subtract(f),this.project(i.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,o,c){if(!c)return i;var f=this.project(i,o),v=this.getSize().divideBy(2),A=new wt(f.subtract(v),f.add(v)),B=this._getBoundsOffset(A,c,o);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?i:this.unproject(f.add(B),o)},_limitOffset:function(i,o){if(!o)return i;var c=this.getPixelBounds(),f=new wt(c.min.add(i),c.max.add(i));return i.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(i,o,c){var f=Ht(this.project(o.getNorthEast(),c),this.project(o.getSouthWest(),c)),v=f.min.subtract(i.min),A=f.max.subtract(i.max),B=this._rebound(v.x,-A.x),K=this._rebound(v.y,-A.y);return new k(B,K)},_rebound:function(i,o){return i+o>0?Math.round(i-o)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(o))},_limitZoom:function(i){var o=this.getMinZoom(),c=this.getMaxZoom(),f=Xt.any3d?this.options.zoomSnap:1;return f&&(i=Math.round(i/f)*f),Math.max(o,Math.min(c,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){ne(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,o){var c=this._getCenterOffset(i)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,o),!0)},_createAnimProxy:function(){var i=this._proxy=Lt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(o){var c=ge,f=this._proxy.style[c];ti(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){se(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),o=this.getZoom();ti(this._proxy,this.project(i,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,o,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),v=this._getCenterOffset(i)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(v)?!1:(C(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(i,o,!0)},this),!0)},_animateZoom:function(i,o,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=o,te(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(l(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&ne(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function f_(i,o){return new pe(i,o)}var Un=dt.extend({options:{position:"topright"},initialize:function(i){E(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var o=this._map;return o&&o.removeControl(this),this.options.position=i,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var o=this._container=this.onAdd(i),c=this.getPosition(),f=i._controlCorners[c];return te(o,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(se(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),Xs=function(i){return new Un(i)};pe.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},o="leaflet-",c=this._controlContainer=Lt("div",o+"control-container",this._container);function f(v,A){var B=o+v+" "+o+A;i[v+A]=Lt("div",B,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)se(this._controlCorners[i]);se(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Ah=Un.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,o,c,f){return c<f?-1:f<c?1:0}},initialize:function(i,o,c){E(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in i)this._addLayer(i[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return Un.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,o){return this._addLayer(i,o),this._map?this._update():this},addOverlay:function(i,o){return this._addLayer(i,o,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var o=this._getLayer(h(i));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){te(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(te(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):ne(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return ne(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",o=this._container=Lt("div",i),c=this.options.collapsed;o.setAttribute("aria-haspopup",!0),Ws(o),Al(o);var f=this._section=Lt("section",i+"-list");c&&(this._map.on("click",this.collapse,this),ie(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=Lt("a",i+"-toggle",o);v.href="#",v.title="Layers",v.setAttribute("role","button"),ie(v,{keydown:function(A){A.keyCode===13&&this._expandSafely()},click:function(A){je(A),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=Lt("div",i+"-base",f),this._separator=Lt("div",i+"-separator",f),this._overlaysList=Lt("div",i+"-overlays",f),o.appendChild(f)},_getLayer:function(i){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&h(this._layers[o].layer)===i)return this._layers[o]},_addLayer:function(i,o,c){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:o,overlay:c}),this.options.sortLayers&&this._layers.sort(l(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;de(this._baseLayersList),de(this._overlaysList),this._layerControlInputs=[];var i,o,c,f,v=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),o=o||f.overlay,i=i||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(i=i&&v>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=o&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var o=this._getLayer(h(i.target)),c=o.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;c&&this._map.fire(c,o)},_createRadioElement:function(i,o){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(i){var o=document.createElement("label"),c=this._map.hasLayer(i.layer),f;i.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+h(this),c),this._layerControlInputs.push(f),f.layerId=h(i.layer),ie(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+i.name;var A=document.createElement("span");o.appendChild(A),A.appendChild(f),A.appendChild(v);var B=i.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,o,c,f=[],v=[];this._handlingClick=!0;for(var A=i.length-1;A>=0;A--)o=i[A],c=this._getLayer(o.layerId).layer,o.checked?f.push(c):o.checked||v.push(c);for(A=0;A<v.length;A++)this._map.hasLayer(v[A])&&this._map.removeLayer(v[A]);for(A=0;A<f.length;A++)this._map.hasLayer(f[A])||this._map.addLayer(f[A]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,o,c,f=this._map.getZoom(),v=i.length-1;v>=0;v--)o=i[v],c=this._getLayer(o.layerId).layer,o.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,ie(i,"click",je),this.expand();var o=this;setTimeout(function(){be(i,"click",je),o._preventClick=!1})}}),d_=function(i,o,c){return new Ah(i,o,c)},Cl=Un.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var o="leaflet-control-zoom",c=Lt("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",c,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,o,c,f,v){var A=Lt("a",c,f);return A.innerHTML=i,A.href="#",A.title=o,A.setAttribute("role","button"),A.setAttribute("aria-label",o),Ws(A),ie(A,"click",gr),ie(A,"click",v,this),ie(A,"click",this._refocusOnMap,this),A},_updateDisabled:function(){var i=this._map,o="leaflet-disabled";ne(this._zoomInButton,o),ne(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(te(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(te(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});pe.mergeOptions({zoomControl:!0}),pe.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Cl,this.addControl(this.zoomControl))});var p_=function(i){return new Cl(i)},Ph=Un.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var o="leaflet-control-scale",c=Lt("div",o),f=this.options;return this._addScales(f,o+"-line",c),i.on(f.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),c},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,o,c){i.metric&&(this._mScale=Lt("div",o,c)),i.imperial&&(this._iScale=Lt("div",o,c))},_update:function(){var i=this._map,o=i.getSize().y/2,c=i.distance(i.containerPointToLatLng([0,o]),i.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(c)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var o=this._getRoundNum(i),c=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,c,o/i)},_updateImperial:function(i){var o=i*3.2808399,c,f,v;o>5280?(c=o/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(v=this._getRoundNum(o),this._updateScale(this._iScale,v+" ft",v/o))},_updateScale:function(i,o,c){i.style.width=Math.round(this.options.maxWidth*c)+"px",i.innerHTML=o},_getRoundNum:function(i){var o=Math.pow(10,(Math.floor(i)+"").length-1),c=i/o;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,o*c}}),m_=function(i){return new Ph(i)},__='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Rl=Un.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Xt.inlineSvg?__+" ":"")+"Leaflet</a>"},initialize:function(i){E(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=Lt("div","leaflet-control-attribution"),Ws(this._container);for(var o in i._layers)i._layers[o].getAttribution&&this.addAttribution(i._layers[o].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var o in this._attributions)this._attributions[o]&&i.push(o);var c=[];this.options.prefix&&c.push(this.options.prefix),i.length&&c.push(i.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});pe.mergeOptions({attributionControl:!0}),pe.addInitHook(function(){this.options.attributionControl&&new Rl().addTo(this)});var g_=function(i){return new Rl(i)};Un.Layers=Ah,Un.Zoom=Cl,Un.Scale=Ph,Un.Attribution=Rl,Xs.layers=d_,Xs.zoom=p_,Xs.scale=m_,Xs.attribution=g_;var ni=dt.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});ni.addTo=function(i,o){return i.addHandler(o,this),this};var v_={Events:W},Ch=Xt.touch?"touchstart mousedown":"mousedown",Zi=rt.extend({options:{clickTolerance:3},initialize:function(i,o,c,f){E(this,f),this._element=i,this._dragStartTarget=o||i,this._preventOutline=c},enable:function(){this._enabled||(ie(this._dragStartTarget,Ch,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Zi._dragging===this&&this.finishDrag(!0),be(this._dragStartTarget,Ch,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!Ke(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){Zi._dragging===this&&this.finishDrag();return}if(!(Zi._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&(Zi._dragging=this,this._preventOutline&&Sl(this._element),xl(),Hs(),!this._moving)){this.fire("down");var o=i.touches?i.touches[0]:i,c=Mh(this._element);this._startPoint=new k(o.clientX,o.clientY),this._startPos=mr(this._element),this._parentScale=El(c);var f=i.type==="mousedown";ie(document,f?"mousemove":"touchmove",this._onMove,this),ie(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var o=i.touches&&i.touches.length===1?i.touches[0]:i,c=new k(o.clientX,o.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,je(i),this._moved||(this.fire("dragstart"),this._moved=!0,te(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),te(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),Fe(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){ne(document.body,"leaflet-dragging"),this._lastTarget&&(ne(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),be(document,"mousemove touchmove",this._onMove,this),be(document,"mouseup touchend touchcancel",this._onUp,this),yl(),Gs();var o=this._moved&&this._moving;this._moving=!1,Zi._dragging=!1,o&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function Rh(i,o,c){var f,v=[1,4,2,8],A,B,K,ut,Et,Bt,jt,le;for(A=0,Bt=i.length;A<Bt;A++)i[A]._code=vr(i[A],o);for(K=0;K<4;K++){for(jt=v[K],f=[],A=0,Bt=i.length,B=Bt-1;A<Bt;B=A++)ut=i[A],Et=i[B],ut._code&jt?Et._code&jt||(le=Vo(Et,ut,jt,o,c),le._code=vr(le,o),f.push(le)):(Et._code&jt&&(le=Vo(Et,ut,jt,o,c),le._code=vr(le,o),f.push(le)),f.push(ut));i=f}return i}function Lh(i,o){var c,f,v,A,B,K,ut,Et,Bt;if(!i||i.length===0)throw new Error("latlngs not passed");Ln(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var jt=vt([0,0]),le=at(i),cn=le.getNorthWest().distanceTo(le.getSouthWest())*le.getNorthEast().distanceTo(le.getNorthWest());cn<1700&&(jt=Ll(i));var qe=i.length,In=[];for(c=0;c<qe;c++){var gn=vt(i[c]);In.push(o.project(vt([gn.lat-jt.lat,gn.lng-jt.lng])))}for(K=ut=Et=0,c=0,f=qe-1;c<qe;f=c++)v=In[c],A=In[f],B=v.y*A.x-A.y*v.x,ut+=(v.x+A.x)*B,Et+=(v.y+A.y)*B,K+=B*3;K===0?Bt=In[0]:Bt=[ut/K,Et/K];var ts=o.unproject(mt(Bt));return vt([ts.lat+jt.lat,ts.lng+jt.lng])}function Ll(i){for(var o=0,c=0,f=0,v=0;v<i.length;v++){var A=vt(i[v]);o+=A.lat,c+=A.lng,f++}return vt([o/f,c/f])}var x_={__proto__:null,clipPolygon:Rh,polygonCenter:Lh,centroid:Ll};function Ih(i,o){if(!o||!i.length)return i.slice();var c=o*o;return i=S_(i,c),i=M_(i,c),i}function Dh(i,o,c){return Math.sqrt(Zs(i,o,c,!0))}function y_(i,o,c){return Zs(i,o,c)}function M_(i,o){var c=i.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(c);v[0]=v[c-1]=1,Il(i,v,o,0,c-1);var A,B=[];for(A=0;A<c;A++)v[A]&&B.push(i[A]);return B}function Il(i,o,c,f,v){var A=0,B,K,ut;for(K=f+1;K<=v-1;K++)ut=Zs(i[K],i[f],i[v],!0),ut>A&&(B=K,A=ut);A>c&&(o[B]=1,Il(i,o,c,f,B),Il(i,o,c,B,v))}function S_(i,o){for(var c=[i[0]],f=1,v=0,A=i.length;f<A;f++)E_(i[f],i[v])>o&&(c.push(i[f]),v=f);return v<A-1&&c.push(i[A-1]),c}var Nh;function Oh(i,o,c,f,v){var A=f?Nh:vr(i,c),B=vr(o,c),K,ut,Et;for(Nh=B;;){if(!(A|B))return[i,o];if(A&B)return!1;K=A||B,ut=Vo(i,o,K,c,v),Et=vr(ut,c),K===A?(i=ut,A=Et):(o=ut,B=Et)}}function Vo(i,o,c,f,v){var A=o.x-i.x,B=o.y-i.y,K=f.min,ut=f.max,Et,Bt;return c&8?(Et=i.x+A*(ut.y-i.y)/B,Bt=ut.y):c&4?(Et=i.x+A*(K.y-i.y)/B,Bt=K.y):c&2?(Et=ut.x,Bt=i.y+B*(ut.x-i.x)/A):c&1&&(Et=K.x,Bt=i.y+B*(K.x-i.x)/A),new k(Et,Bt,v)}function vr(i,o){var c=0;return i.x<o.min.x?c|=1:i.x>o.max.x&&(c|=2),i.y<o.min.y?c|=4:i.y>o.max.y&&(c|=8),c}function E_(i,o){var c=o.x-i.x,f=o.y-i.y;return c*c+f*f}function Zs(i,o,c,f){var v=o.x,A=o.y,B=c.x-v,K=c.y-A,ut=B*B+K*K,Et;return ut>0&&(Et=((i.x-v)*B+(i.y-A)*K)/ut,Et>1?(v=c.x,A=c.y):Et>0&&(v+=B*Et,A+=K*Et)),B=i.x-v,K=i.y-A,f?B*B+K*K:new k(v,A)}function Ln(i){return!P(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function Uh(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Ln(i)}function Fh(i,o){var c,f,v,A,B,K,ut,Et;if(!i||i.length===0)throw new Error("latlngs not passed");Ln(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Bt=vt([0,0]),jt=at(i),le=jt.getNorthWest().distanceTo(jt.getSouthWest())*jt.getNorthEast().distanceTo(jt.getNorthWest());le<1700&&(Bt=Ll(i));var cn=i.length,qe=[];for(c=0;c<cn;c++){var In=vt(i[c]);qe.push(o.project(vt([In.lat-Bt.lat,In.lng-Bt.lng])))}for(c=0,f=0;c<cn-1;c++)f+=qe[c].distanceTo(qe[c+1])/2;if(f===0)Et=qe[0];else for(c=0,A=0;c<cn-1;c++)if(B=qe[c],K=qe[c+1],v=B.distanceTo(K),A+=v,A>f){ut=(A-f)/v,Et=[K.x-ut*(K.x-B.x),K.y-ut*(K.y-B.y)];break}var gn=o.unproject(mt(Et));return vt([gn.lat+Bt.lat,gn.lng+Bt.lng])}var T_={__proto__:null,simplify:Ih,pointToSegmentDistance:Dh,closestPointOnSegment:y_,clipSegment:Oh,_getEdgeIntersection:Vo,_getBitCode:vr,_sqClosestPointOnSegment:Zs,isFlat:Ln,_flat:Uh,polylineCenter:Fh},Dl={project:function(i){return new k(i.lng,i.lat)},unproject:function(i){return new ht(i.y,i.x)},bounds:new wt([-180,-90],[180,90])},Nl={R:6378137,R_MINOR:6356752314245179e-9,bounds:new wt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var o=Math.PI/180,c=this.R,f=i.lat*o,v=this.R_MINOR/c,A=Math.sqrt(1-v*v),B=A*Math.sin(f),K=Math.tan(Math.PI/4-f/2)/Math.pow((1-B)/(1+B),A/2);return f=-c*Math.log(Math.max(K,1e-10)),new k(i.lng*o*c,f)},unproject:function(i){for(var o=180/Math.PI,c=this.R,f=this.R_MINOR/c,v=Math.sqrt(1-f*f),A=Math.exp(-i.y/c),B=Math.PI/2-2*Math.atan(A),K=0,ut=.1,Et;K<15&&Math.abs(ut)>1e-7;K++)Et=v*Math.sin(B),Et=Math.pow((1-Et)/(1+Et),v/2),ut=Math.PI/2-2*Math.atan(A*Et)-B,B+=ut;return new ht(B*o,i.x*o/c)}},b_={__proto__:null,LonLat:Dl,Mercator:Nl,SphericalMercator:Tt},w_=s({},gt,{code:"EPSG:3395",projection:Nl,transformation:function(){var i=.5/(Math.PI*Nl.R);return O(i,.5,-i,.5)}()}),Bh=s({},gt,{code:"EPSG:4326",projection:Dl,transformation:O(1/180,1,-1/180,.5)}),A_=s({},H,{projection:Dl,transformation:O(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,o){var c=o.lng-i.lng,f=o.lat-i.lat;return Math.sqrt(c*c+f*f)},infinite:!0});H.Earth=gt,H.EPSG3395=w_,H.EPSG3857=w,H.EPSG900913=J,H.EPSG4326=Bh,H.Simple=A_;var Fn=rt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[h(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[h(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var o=i.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var c=this.getEvents();o.on(c,this),this.once("remove",function(){o.off(c,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});pe.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var o=h(i);return this._layers[o]?this:(this._layers[o]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var o=h(i);return this._layers[o]?(this._loaded&&i.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return h(i)in this._layers},eachLayer:function(i,o){for(var c in this._layers)i.call(o,this._layers[c]);return this},_addLayers:function(i){i=i?P(i)?i:[i]:[];for(var o=0,c=i.length;o<c;o++)this.addLayer(i[o])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[h(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var o=h(i);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,o=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;i=v.minZoom===void 0?i:Math.min(i,v.minZoom),o=v.maxZoom===void 0?o:Math.max(o,v.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=i===1/0?void 0:i,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Kr=Fn.extend({initialize:function(i,o){E(this,o),this._layers={};var c,f;if(i)for(c=0,f=i.length;c<f;c++)this.addLayer(i[c])},addLayer:function(i){var o=this.getLayerId(i);return this._layers[o]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var o=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(i){var o=typeof i=="number"?i:this.getLayerId(i);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var o=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[i]&&f[i].apply(f,o);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,o){for(var c in this._layers)i.call(o,this._layers[c]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return h(i)}}),P_=function(i,o){return new Kr(i,o)},vi=Kr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),Kr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),Kr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new Wt;for(var o in this._layers){var c=this._layers[o];i.extend(c.getBounds?c.getBounds():c.getLatLng())}return i}}),C_=function(i,o){return new vi(i,o)},jr=dt.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){E(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,o){var c=this._getIconUrl(i);if(!c){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(i,o){var c=this.options,f=c[o+"Size"];typeof f=="number"&&(f=[f,f]);var v=mt(f),A=mt(o==="shadow"&&c.shadowAnchor||c.iconAnchor||v&&v.divideBy(2,!0));i.className="leaflet-marker-"+o+" "+(c.className||""),A&&(i.style.marginLeft=-A.x+"px",i.style.marginTop=-A.y+"px"),v&&(i.style.width=v.x+"px",i.style.height=v.y+"px")},_createImg:function(i,o){return o=o||document.createElement("img"),o.src=i,o},_getIconUrl:function(i){return Xt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function R_(i){return new jr(i)}var qs=jr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof qs.imagePath!="string"&&(qs.imagePath=this._detectIconPath()),(this.options.imagePath||qs.imagePath)+jr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var o=function(c,f,v){var A=f.exec(c);return A&&A[v]};return i=o(i,/^url\((['"])?(.+)\1\)$/,2),i&&o(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=Lt("div","leaflet-default-icon-path",document.body),o=ue(i,"background-image")||ue(i,"backgroundImage");if(document.body.removeChild(i),o=this._stripUrl(o),o)return o;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),zh=ni.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new Zi(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),te(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&ne(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var o=this._marker,c=o._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,A=mr(o._icon),B=c.getPixelBounds(),K=c.getPixelOrigin(),ut=Ht(B.min._subtract(K).add(v),B.max._subtract(K).subtract(v));if(!ut.contains(A)){var Et=mt((Math.max(ut.max.x,A.x)-ut.max.x)/(B.max.x-ut.max.x)-(Math.min(ut.min.x,A.x)-ut.min.x)/(B.min.x-ut.min.x),(Math.max(ut.max.y,A.y)-ut.max.y)/(B.max.y-ut.max.y)-(Math.min(ut.min.y,A.y)-ut.min.y)/(B.min.y-ut.min.y)).multiplyBy(f);c.panBy(Et,{animate:!1}),this._draggable._newPos._add(Et),this._draggable._startPos._add(Et),Fe(o._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=C(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(tt(this._panRequest),this._panRequest=C(this._adjustPan.bind(this,i)))},_onDrag:function(i){var o=this._marker,c=o._shadow,f=mr(o._icon),v=o._map.layerPointToLatLng(f);c&&Fe(c,f),o._latlng=v,i.latlng=v,i.oldLatLng=this._oldLatLng,o.fire("move",i).fire("drag",i)},_onDragEnd:function(i){tt(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),Wo=Fn.extend({options:{icon:new qs,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,o){E(this,o),this._latlng=vt(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var o=this._latlng;return this._latlng=vt(i),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=i.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,i.title&&(c.title=i.title),c.tagName==="IMG"&&(c.alt=i.alt||"")),te(c,o),i.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ie(c,"focus",this._panOnFocus,this);var v=i.icon.createShadow(this._shadow),A=!1;v!==this._shadow&&(this._removeShadow(),A=!0),v&&(te(v,o),v.alt=""),this._shadow=v,i.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&A&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&be(this._icon,"focus",this._panOnFocus,this),se(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&se(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&Fe(this._icon,i),this._shadow&&Fe(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(te(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),zh)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new zh(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&Re(this._icon,i),this._shadow&&Re(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var o=this.options.icon.options,c=o.iconSize?mt(o.iconSize):mt(0,0),f=o.iconAnchor?mt(o.iconAnchor):mt(0,0);i.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function L_(i,o){return new Wo(i,o)}var qi=Fn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return E(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Xo=qi.extend({options:{fill:!0,radius:10},initialize:function(i,o){E(this,o),this._latlng=vt(i),this._radius=this.options.radius},setLatLng:function(i){var o=this._latlng;return this._latlng=vt(i),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var o=i&&i.radius||this._radius;return qi.prototype.setStyle.call(this,i),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,o=this._radiusY||i,c=this._clickTolerance(),f=[i+c,o+c];this._pxBounds=new wt(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function I_(i,o){return new Xo(i,o)}var Ol=Xo.extend({initialize:function(i,o,c){if(typeof o=="number"&&(o=s({},c,{radius:o})),E(this,o),this._latlng=vt(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new Wt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:qi.prototype.setStyle,_project:function(){var i=this._latlng.lng,o=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===gt.distance){var v=Math.PI/180,A=this._mRadius/gt.R/v,B=c.project([o+A,i]),K=c.project([o-A,i]),ut=B.add(K).divideBy(2),Et=c.unproject(ut).lat,Bt=Math.acos((Math.cos(A*v)-Math.sin(o*v)*Math.sin(Et*v))/(Math.cos(o*v)*Math.cos(Et*v)))/v;(isNaN(Bt)||Bt===0)&&(Bt=A/Math.cos(Math.PI/180*o)),this._point=ut.subtract(c.getPixelOrigin()),this._radius=isNaN(Bt)?0:ut.x-c.project([Et,i-Bt]).x,this._radiusY=ut.y-B.y}else{var jt=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(jt).x}this._updateBounds()}});function D_(i,o,c){return new Ol(i,o,c)}var xi=qi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,o){E(this,o),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var o=1/0,c=null,f=Zs,v,A,B=0,K=this._parts.length;B<K;B++)for(var ut=this._parts[B],Et=1,Bt=ut.length;Et<Bt;Et++){v=ut[Et-1],A=ut[Et];var jt=f(i,v,A,!0);jt<o&&(o=jt,c=f(i,v,A))}return c&&(c.distance=Math.sqrt(o)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Fh(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,o){return o=o||this._defaultShape(),i=vt(i),o.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new Wt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return Ln(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var o=[],c=Ln(i),f=0,v=i.length;f<v;f++)c?(o[f]=vt(i[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(i[f]);return o},_project:function(){var i=new wt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),o=new k(i,i);this._rawPxBounds&&(this._pxBounds=new wt([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(i,o,c){var f=i[0]instanceof ht,v=i.length,A,B;if(f){for(B=[],A=0;A<v;A++)B[A]=this._map.latLngToLayerPoint(i[A]),c.extend(B[A]);o.push(B)}else for(A=0;A<v;A++)this._projectLatlngs(i[A],o,c)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,c,f,v,A,B,K,ut;for(c=0,v=0,A=this._rings.length;c<A;c++)for(ut=this._rings[c],f=0,B=ut.length;f<B-1;f++)K=Oh(ut[f],ut[f+1],i,f,!0),K&&(o[v]=o[v]||[],o[v].push(K[0]),(K[1]!==ut[f+1]||f===B-2)&&(o[v].push(K[1]),v++))}},_simplifyPoints:function(){for(var i=this._parts,o=this.options.smoothFactor,c=0,f=i.length;c<f;c++)i[c]=Ih(i[c],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,o){var c,f,v,A,B,K,ut=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(c=0,A=this._parts.length;c<A;c++)for(K=this._parts[c],f=0,B=K.length,v=B-1;f<B;v=f++)if(!(!o&&f===0)&&Dh(i,K[v],K[f])<=ut)return!0;return!1}});function N_(i,o){return new xi(i,o)}xi._flat=Uh;var $r=xi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Lh(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var o=xi.prototype._convertLatLngs.call(this,i),c=o.length;return c>=2&&o[0]instanceof ht&&o[0].equals(o[c-1])&&o.pop(),o},_setLatLngs:function(i){xi.prototype._setLatLngs.call(this,i),Ln(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Ln(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,o=this.options.weight,c=new k(o,o);if(i=new wt(i.min.subtract(c),i.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,A;f<v;f++)A=Rh(this._rings[f],i,!0),A.length&&this._parts.push(A)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var o=!1,c,f,v,A,B,K,ut,Et;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(A=0,ut=this._parts.length;A<ut;A++)for(c=this._parts[A],B=0,Et=c.length,K=Et-1;B<Et;K=B++)f=c[B],v=c[K],f.y>i.y!=v.y>i.y&&i.x<(v.x-f.x)*(i.y-f.y)/(v.y-f.y)+f.x&&(o=!o);return o||xi.prototype._containsPoint.call(this,i,!0)}});function O_(i,o){return new $r(i,o)}var yi=vi.extend({initialize:function(i,o){E(this,o),this._layers={},i&&this.addData(i)},addData:function(i){var o=P(i)?i:i.features,c,f,v;if(o){for(c=0,f=o.length;c<f;c++)v=o[c],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var A=this.options;if(A.filter&&!A.filter(i))return this;var B=Zo(i,A);return B?(B.feature=Ko(i),B.defaultOptions=B.options,this.resetStyle(B),A.onEachFeature&&A.onEachFeature(i,B),this.addLayer(B)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=s({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(o){this._setLayerStyle(o,i)},this)},_setLayerStyle:function(i,o){i.setStyle&&(typeof o=="function"&&(o=o(i.feature)),i.setStyle(o))}});function Zo(i,o){var c=i.type==="Feature"?i.geometry:i,f=c?c.coordinates:null,v=[],A=o&&o.pointToLayer,B=o&&o.coordsToLatLng||Ul,K,ut,Et,Bt;if(!f&&!c)return null;switch(c.type){case"Point":return K=B(f),kh(A,i,K,o);case"MultiPoint":for(Et=0,Bt=f.length;Et<Bt;Et++)K=B(f[Et]),v.push(kh(A,i,K,o));return new vi(v);case"LineString":case"MultiLineString":return ut=qo(f,c.type==="LineString"?0:1,B),new xi(ut,o);case"Polygon":case"MultiPolygon":return ut=qo(f,c.type==="Polygon"?1:2,B),new $r(ut,o);case"GeometryCollection":for(Et=0,Bt=c.geometries.length;Et<Bt;Et++){var jt=Zo({geometry:c.geometries[Et],type:"Feature",properties:i.properties},o);jt&&v.push(jt)}return new vi(v);case"FeatureCollection":for(Et=0,Bt=c.features.length;Et<Bt;Et++){var le=Zo(c.features[Et],o);le&&v.push(le)}return new vi(v);default:throw new Error("Invalid GeoJSON object.")}}function kh(i,o,c,f){return i?i(o,c):new Wo(c,f&&f.markersInheritOptions&&f)}function Ul(i){return new ht(i[1],i[0],i[2])}function qo(i,o,c){for(var f=[],v=0,A=i.length,B;v<A;v++)B=o?qo(i[v],o-1,c):(c||Ul)(i[v]),f.push(B);return f}function Fl(i,o){return i=vt(i),i.alt!==void 0?[_(i.lng,o),_(i.lat,o),_(i.alt,o)]:[_(i.lng,o),_(i.lat,o)]}function Yo(i,o,c,f){for(var v=[],A=0,B=i.length;A<B;A++)v.push(o?Yo(i[A],Ln(i[A])?0:o-1,c,f):Fl(i[A],f));return!o&&c&&v.length>0&&v.push(v[0].slice()),v}function Jr(i,o){return i.feature?s({},i.feature,{geometry:o}):Ko(o)}function Ko(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var Bl={toGeoJSON:function(i){return Jr(this,{type:"Point",coordinates:Fl(this.getLatLng(),i)})}};Wo.include(Bl),Ol.include(Bl),Xo.include(Bl),xi.include({toGeoJSON:function(i){var o=!Ln(this._latlngs),c=Yo(this._latlngs,o?1:0,!1,i);return Jr(this,{type:(o?"Multi":"")+"LineString",coordinates:c})}}),$r.include({toGeoJSON:function(i){var o=!Ln(this._latlngs),c=o&&!Ln(this._latlngs[0]),f=Yo(this._latlngs,c?2:o?1:0,!0,i);return o||(f=[f]),Jr(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),Kr.include({toMultiPoint:function(i){var o=[];return this.eachLayer(function(c){o.push(c.toGeoJSON(i).geometry.coordinates)}),Jr(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(i){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(i);var c=o==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var A=v.toGeoJSON(i);if(c)f.push(A.geometry);else{var B=Ko(A);B.type==="FeatureCollection"?f.push.apply(f,B.features):f.push(B)}}}),c?Jr(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function Hh(i,o){return new yi(i,o)}var U_=Hh,jo=Fn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,o,c){this._url=i,this._bounds=at(o),E(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(te(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){se(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&Ze(this._image),this},bringToBack:function(){return this._map&&bn(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=at(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",o=this._image=i?this._url:Lt("img");if(te(o,"leaflet-image-layer"),this._zoomAnimated&&te(o,"leaflet-zoom-animated"),this.options.className&&te(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onload=l(this.fire,this,"load"),o.onerror=l(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(i){var o=this._map.getZoomScale(i.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;ti(this._image,c,o)},_reset:function(){var i=this._image,o=new wt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=o.getSize();Fe(i,o.min),i.style.width=c.x+"px",i.style.height=c.y+"px"},_updateOpacity:function(){Re(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),F_=function(i,o,c){return new jo(i,o,c)},Gh=jo.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",o=this._image=i?this._url:Lt("video");if(te(o,"leaflet-image-layer"),this._zoomAnimated&&te(o,"leaflet-zoom-animated"),this.options.className&&te(o,this.options.className),o.onselectstart=m,o.onmousemove=m,o.onloadeddata=l(this.fire,this,"load"),i){for(var c=o.getElementsByTagName("source"),f=[],v=0;v<c.length;v++)f.push(c[v].src);this._url=c.length>0?f:[o.src];return}P(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var A=0;A<this._url.length;A++){var B=Lt("source");B.src=this._url[A],o.appendChild(B)}}});function B_(i,o,c){return new Gh(i,o,c)}var Vh=jo.extend({_initImage:function(){var i=this._image=this._url;te(i,"leaflet-image-layer"),this._zoomAnimated&&te(i,"leaflet-zoom-animated"),this.options.className&&te(i,this.options.className),i.onselectstart=m,i.onmousemove=m}});function z_(i,o,c){return new Vh(i,o,c)}var ii=Fn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,o){i&&(i instanceof ht||P(i))?(this._latlng=vt(i),E(this,o)):(E(this,i),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&Re(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&Re(this._container,1),this.bringToFront(),this.options.interactive&&(te(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(Re(this._container,0),this._removeTimeout=setTimeout(l(se,void 0,this._container),200)):se(this._container),this.options.interactive&&(ne(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=vt(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&Ze(this._container),this},bringToBack:function(){return this._map&&bn(this._container),this},_prepareOpen:function(i){var o=this._source;if(!o._map)return!1;if(o instanceof vi){o=null;var c=this._source._layers;for(var f in c)if(c[f]._map){o=c[f];break}if(!o)return!1;this._source=o}if(!i)if(o.getCenter)i=o.getCenter();else if(o.getLatLng)i=o.getLatLng();else if(o.getBounds)i=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")i.innerHTML=o;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),o=mt(this.options.offset),c=this._getAnchor();this._zoomAnimated?Fe(this._container,i.add(c)):o=o.add(i).add(c);var f=this._containerBottom=-o.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});pe.include({_initOverlay:function(i,o,c,f){var v=o;return v instanceof i||(v=new i(f).setContent(o)),c&&v.setLatLng(c),v}}),Fn.include({_initOverlay:function(i,o,c,f){var v=c;return v instanceof i?(E(v,f),v._source=this):(v=o&&!f?o:new i(f,this),v.setContent(c)),v}});var $o=ii.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,ii.prototype.openOn.call(this,i)},onAdd:function(i){ii.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof qi||this._source.on("preclick",_r))},onRemove:function(i){ii.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof qi||this._source.off("preclick",_r))},getEvents:function(){var i=ii.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",o=this._container=Lt("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=Lt("div",i+"-content-wrapper",o);if(this._contentNode=Lt("div",i+"-content",c),Ws(o),Al(this._contentNode),ie(o,"contextmenu",_r),this._tipContainer=Lt("div",i+"-tip-container",o),this._tip=Lt("div",i+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=Lt("a",i+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',ie(f,"click",function(v){je(v),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,o=i.style;o.width="",o.whiteSpace="nowrap";var c=i.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),o.width=c+1+"px",o.whiteSpace="",o.height="";var f=i.offsetHeight,v=this.options.maxHeight,A="leaflet-popup-scrolled";v&&f>v?(o.height=v+"px",te(i,A)):ne(i,A),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),c=this._getAnchor();Fe(this._container,o.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,o=parseInt(ue(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+o,f=this._containerWidth,v=new k(this._containerLeft,-c-this._containerBottom);v._add(mr(this._container));var A=i.layerPointToContainerPoint(v),B=mt(this.options.autoPanPadding),K=mt(this.options.autoPanPaddingTopLeft||B),ut=mt(this.options.autoPanPaddingBottomRight||B),Et=i.getSize(),Bt=0,jt=0;A.x+f+ut.x>Et.x&&(Bt=A.x+f-Et.x+ut.x),A.x-Bt-K.x<0&&(Bt=A.x-K.x),A.y+c+ut.y>Et.y&&(jt=A.y+c-Et.y+ut.y),A.y-jt-K.y<0&&(jt=A.y-K.y),(Bt||jt)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Bt,jt]))}},_getAnchor:function(){return mt(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),k_=function(i,o){return new $o(i,o)};pe.mergeOptions({closePopupOnClick:!0}),pe.include({openPopup:function(i,o,c){return this._initOverlay($o,i,o,c).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Fn.include({bindPopup:function(i,o){return this._popup=this._initOverlay($o,this._popup,i,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof vi||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){gr(i);var o=i.layer||i.target;if(this._popup._source===o&&!(o instanceof qi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=o,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var Jo=ii.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){ii.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){ii.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=ii.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",o=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Lt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+h(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var o,c,f=this._map,v=this._container,A=f.latLngToContainerPoint(f.getCenter()),B=f.layerPointToContainerPoint(i),K=this.options.direction,ut=v.offsetWidth,Et=v.offsetHeight,Bt=mt(this.options.offset),jt=this._getAnchor();K==="top"?(o=ut/2,c=Et):K==="bottom"?(o=ut/2,c=0):K==="center"?(o=ut/2,c=Et/2):K==="right"?(o=0,c=Et/2):K==="left"?(o=ut,c=Et/2):B.x<A.x?(K="right",o=0,c=Et/2):(K="left",o=ut+(Bt.x+jt.x)*2,c=Et/2),i=i.subtract(mt(o,c,!0)).add(Bt).add(jt),ne(v,"leaflet-tooltip-right"),ne(v,"leaflet-tooltip-left"),ne(v,"leaflet-tooltip-top"),ne(v,"leaflet-tooltip-bottom"),te(v,"leaflet-tooltip-"+K),Fe(v,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&Re(this._container,i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(o)},_getAnchor:function(){return mt(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),H_=function(i,o){return new Jo(i,o)};pe.include({openTooltip:function(i,o,c){return this._initOverlay(Jo,i,o,c).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Fn.include({bindTooltip:function(i,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Jo,this._tooltip,i,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var o=i?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[o](c),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof vi||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&(ie(o,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),ie(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var o=i.latlng,c,f;this._tooltip.options.sticky&&i.originalEvent&&(c=this._map.mouseEventToContainerPoint(i.originalEvent),f=this._map.containerPointToLayerPoint(c),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var Wh=jr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var o=i&&i.tagName==="DIV"?i:document.createElement("div"),c=this.options;if(c.html instanceof Element?(de(o),o.appendChild(c.html)):o.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=mt(c.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function G_(i){return new Wh(i)}jr.Default=qs;var Ys=Fn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Xt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){E(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),se(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(Ze(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(bn(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=d(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof k?i:new k(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var o=this.getPane().children,c=-i(-1/0,1/0),f=0,v=o.length,A;f<v;f++)A=o[f].style.zIndex,o[f]!==this._container&&A&&(c=i(c,+A));isFinite(c)&&(this.options.zIndex=c+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Xt.ielt9){Re(this._container,this.options.opacity);var i=+new Date,o=!1,c=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var A=Math.min(1,(i-v.loaded)/200);Re(v.el,A),A<1?o=!0:(v.active?c=!0:this._onOpaqueTile(v),v.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),o&&(tt(this._fadeFrame),this._fadeFrame=C(this._updateOpacity,this))}},_onOpaqueTile:m,_initContainer:function(){this._container||(this._container=Lt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,o=this.options.maxZoom;if(i!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===i?(this._levels[c].el.style.zIndex=o-Math.abs(i-c),this._onUpdateLevel(c)):(se(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[i],v=this._map;return f||(f=this._levels[i]={},f.el=Lt("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=v.project(v.unproject(v.getPixelOrigin()),i).round(),f.zoom=i,this._setZoomTransform(f,v.getCenter(),v.getZoom()),m(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:m,_onRemoveLevel:m,_onCreateLevel:m,_pruneTiles:function(){if(this._map){var i,o,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)o=this._tiles[i],o.retain=o.current;for(i in this._tiles)if(o=this._tiles[i],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var o in this._tiles)this._tiles[o].coords.z===i&&this._removeTile(o)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)se(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,o,c,f){var v=Math.floor(i/2),A=Math.floor(o/2),B=c-1,K=new k(+v,+A);K.z=+B;var ut=this._tileCoordsToKey(K),Et=this._tiles[ut];return Et&&Et.active?(Et.retain=!0,!0):(Et&&Et.loaded&&(Et.retain=!0),B>f?this._retainParent(v,A,B,f):!1)},_retainChildren:function(i,o,c,f){for(var v=2*i;v<2*i+2;v++)for(var A=2*o;A<2*o+2;A++){var B=new k(v,A);B.z=c+1;var K=this._tileCoordsToKey(B),ut=this._tiles[K];if(ut&&ut.active){ut.retain=!0;continue}else ut&&ut.loaded&&(ut.retain=!0);c+1<f&&this._retainChildren(v,A,c+1,f)}},_resetView:function(i){var o=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var o=this.options;return o.minNativeZoom!==void 0&&i<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<i?o.maxNativeZoom:i},_setView:function(i,o,c,f){var v=Math.round(o);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var A=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||A)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(i),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(i,o)},_setZoomTransforms:function(i,o){for(var c in this._levels)this._setZoomTransform(this._levels[c],i,o)},_setZoomTransform:function(i,o,c){var f=this._map.getZoomScale(c,i.zoom),v=i.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,c)).round();Xt.any3d?ti(i.el,v,f):Fe(i.el,v)},_resetGrid:function(){var i=this._map,o=i.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,o.wrapLng[0]],f).x/c.x),Math.ceil(i.project([0,o.wrapLng[1]],f).x/c.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([o.wrapLat[0],0],f).y/c.x),Math.ceil(i.project([o.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var o=this._map,c=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(c,this._tileZoom),v=o.project(i,this._tileZoom).floor(),A=o.getSize().divideBy(f*2);return new wt(v.subtract(A),v.add(A))},_update:function(i){var o=this._map;if(o){var c=this._clampZoom(o.getZoom());if(i===void 0&&(i=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(i),v=this._pxBoundsToTileRange(f),A=v.getCenter(),B=[],K=this.options.keepBuffer,ut=new wt(v.getBottomLeft().subtract([K,-K]),v.getTopRight().add([K,-K]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var Et in this._tiles){var Bt=this._tiles[Et].coords;(Bt.z!==this._tileZoom||!ut.contains(new k(Bt.x,Bt.y)))&&(this._tiles[Et].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(i,c);return}for(var jt=v.min.y;jt<=v.max.y;jt++)for(var le=v.min.x;le<=v.max.x;le++){var cn=new k(le,jt);if(cn.z=this._tileZoom,!!this._isValidTile(cn)){var qe=this._tiles[this._tileCoordsToKey(cn)];qe?qe.current=!0:B.push(cn)}}if(B.sort(function(gn,ts){return gn.distanceTo(A)-ts.distanceTo(A)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var In=document.createDocumentFragment();for(le=0;le<B.length;le++)this._addTile(B[le],In);this._level.el.appendChild(In)}}}},_isValidTile:function(i){var o=this._map.options.crs;if(!o.infinite){var c=this._globalTileRange;if(!o.wrapLng&&(i.x<c.min.x||i.x>c.max.x)||!o.wrapLat&&(i.y<c.min.y||i.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(i);return at(this.options.bounds).overlaps(f)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var o=this._map,c=this.getTileSize(),f=i.scaleBy(c),v=f.add(c),A=o.unproject(f,i.z),B=o.unproject(v,i.z);return[A,B]},_tileCoordsToBounds:function(i){var o=this._tileCoordsToNwSe(i),c=new Wt(o[0],o[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var o=i.split(":"),c=new k(+o[0],+o[1]);return c.z=+o[2],c},_removeTile:function(i){var o=this._tiles[i];o&&(se(o.el),delete this._tiles[i],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){te(i,"leaflet-tile");var o=this.getTileSize();i.style.width=o.x+"px",i.style.height=o.y+"px",i.onselectstart=m,i.onmousemove=m,Xt.ielt9&&this.options.opacity<1&&Re(i,this.options.opacity)},_addTile:function(i,o){var c=this._getTilePos(i),f=this._tileCoordsToKey(i),v=this.createTile(this._wrapCoords(i),l(this._tileReady,this,i));this._initTile(v),this.createTile.length<2&&C(l(this._tileReady,this,i,null,v)),Fe(v,c),this._tiles[f]={el:v,coords:i,current:!0},o.appendChild(v),this.fire("tileloadstart",{tile:v,coords:i})},_tileReady:function(i,o,c){o&&this.fire("tileerror",{error:o,tile:c,coords:i});var f=this._tileCoordsToKey(i);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?(Re(c.el,0),tt(this._fadeFrame),this._fadeFrame=C(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),o||(te(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Xt.ielt9||!this._map._fadeAnimated?C(this._pruneTiles,this):setTimeout(l(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var o=new k(this._wrapX?p(i.x,this._wrapX):i.x,this._wrapY?p(i.y,this._wrapY):i.y);return o.z=i.z,o},_pxBoundsToTileRange:function(i){var o=this.getTileSize();return new wt(i.min.unscaleBy(o).floor(),i.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function V_(i){return new Ys(i)}var Qr=Ys.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,o){this._url=i,o=E(this,o),o.detectRetina&&Xt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,o){return this._url===i&&o===void 0&&(o=!0),this._url=i,o||this.redraw(),this},createTile:function(i,o){var c=document.createElement("img");return ie(c,"load",l(this._tileOnLoad,this,o,c)),ie(c,"error",l(this._tileOnError,this,o,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(i),c},getTileUrl:function(i){var o={r:Xt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-i.y;this.options.tms&&(o.y=c),o["-y"]=c}return N(this._url,s(o,this.options))},_tileOnLoad:function(i,o){Xt.ielt9?setTimeout(l(i,this,null,o),0):i(null,o)},_tileOnError:function(i,o,c){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),i(c,o)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,o=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(i=o-i),i+f},_getSubdomain:function(i){var o=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var i,o;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(o=this._tiles[i].el,o.onload=m,o.onerror=m,!o.complete)){o.src=X;var c=this._tiles[i].coords;se(o),delete this._tiles[i],this.fire("tileabort",{tile:o,coords:c})}},_removeTile:function(i){var o=this._tiles[i];if(o)return o.el.setAttribute("src",X),Ys.prototype._removeTile.call(this,i)},_tileReady:function(i,o,c){if(!(!this._map||c&&c.getAttribute("src")===X))return Ys.prototype._tileReady.call(this,i,o,c)}});function Xh(i,o){return new Qr(i,o)}var Zh=Qr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,o){this._url=i;var c=s({},this.defaultWmsParams);for(var f in o)f in this.options||(c[f]=o[f]);o=E(this,o);var v=o.detectRetina&&Xt.retina?2:1,A=this.getTileSize();c.width=A.x*v,c.height=A.y*v,this.wmsParams=c},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,Qr.prototype.onAdd.call(this,i)},getTileUrl:function(i){var o=this._tileCoordsToNwSe(i),c=this._crs,f=Ht(c.project(o[0]),c.project(o[1])),v=f.min,A=f.max,B=(this._wmsVersion>=1.3&&this._crs===Bh?[v.y,v.x,A.y,A.x]:[v.x,v.y,A.x,A.y]).join(","),K=Qr.prototype.getTileUrl.call(this,i);return K+g(this.wmsParams,K,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(i,o){return s(this.wmsParams,i),o||this.redraw(),this}});function W_(i,o){return new Zh(i,o)}Qr.WMS=Zh,Xh.wms=W_;var Mi=Fn.extend({options:{padding:.1},initialize:function(i){E(this,i),h(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),te(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,o){var c=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,o),A=f.multiplyBy(-c).add(v).subtract(this._map._getNewPixelOrigin(i,o));Xt.any3d?ti(this._container,A,c):Fe(this._container,A)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,o=this._map.getSize(),c=this._map.containerPointToLayerPoint(o.multiplyBy(-i)).round();this._bounds=new wt(c,c.add(o.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),qh=Mi.extend({options:{tolerance:0},getEvents:function(){var i=Mi.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Mi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");ie(i,"mousemove",this._onMouseMove,this),ie(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ie(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){tt(this._redrawRequest),delete this._ctx,se(this._container),be(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var o in this._layers)i=this._layers[o],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Mi.prototype._update.call(this);var i=this._bounds,o=this._container,c=i.getSize(),f=Xt.retina?2:1;Fe(o,i.min),o.width=f*c.x,o.height=f*c.y,o.style.width=c.x+"px",o.style.height=c.y+"px",Xt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){Mi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[h(i)]=i;var o=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var o=i._order,c=o.next,f=o.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete i._order,delete this._layers[h(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var o=i.options.dashArray.split(/[, ]+/),c=[],f,v;for(v=0;v<o.length;v++){if(f=Number(o[v]),isNaN(f))return;c.push(f)}i.options._dashArray=c}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||C(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var o=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new wt,this._redrawBounds.extend(i._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(i._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var o=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,o=this._redrawBounds;if(this._ctx.save(),o){var c=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)i=f.layer,(!o||i._pxBounds&&i._pxBounds.intersects(o))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,o){if(this._drawing){var c,f,v,A,B=i._parts,K=B.length,ut=this._ctx;if(K){for(ut.beginPath(),c=0;c<K;c++){for(f=0,v=B[c].length;f<v;f++)A=B[c][f],ut[f?"lineTo":"moveTo"](A.x,A.y);o&&ut.closePath()}this._fillStroke(ut,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var o=i._point,c=this._ctx,f=Math.max(Math.round(i._radius),1),v=(Math.max(Math.round(i._radiusY),1)||f)/f;v!==1&&(c.save(),c.scale(1,v)),c.beginPath(),c.arc(o.x,o.y/v,f,0,Math.PI*2,!1),v!==1&&c.restore(),this._fillStroke(c,i)}},_fillStroke:function(i,o){var c=o.options;c.fill&&(i.globalAlpha=c.fillOpacity,i.fillStyle=c.fillColor||c.color,i.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(i.setLineDash&&i.setLineDash(o.options&&o.options._dashArray||[]),i.globalAlpha=c.opacity,i.lineWidth=c.weight,i.strokeStyle=c.color,i.lineCap=c.lineCap,i.lineJoin=c.lineJoin,i.stroke())},_onClick:function(i){for(var o=this._map.mouseEventToLayerPoint(i),c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,o)}},_handleMouseOut:function(i){var o=this._hoveredLayer;o&&(ne(this._container,"leaflet-interactive"),this._fireEvent([o],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,o){if(!this._mouseHoverThrottled){for(var c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(i),f&&(te(this._container,"leaflet-interactive"),this._fireEvent([f],i,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(l(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,o,c){this._map._fireDOMEvent(o,c||o.type,i)},_bringToFront:function(i){var o=i._order;if(o){var c=o.next,f=o.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(i)}},_bringToBack:function(i){var o=i._order;if(o){var c=o.next,f=o.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(i)}}});function Yh(i){return Xt.canvas?new qh(i):null}var Ks=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),X_={_initContainer:function(){this._container=Lt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Mi.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var o=i._container=Ks("shape");te(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",i._path=Ks("path"),o.appendChild(i._path),this._updateStyle(i),this._layers[h(i)]=i},_addPath:function(i){var o=i._container;this._container.appendChild(o),i.options.interactive&&i.addInteractiveTarget(o)},_removePath:function(i){var o=i._container;se(o),i.removeInteractiveTarget(o),delete this._layers[h(i)]},_updateStyle:function(i){var o=i._stroke,c=i._fill,f=i.options,v=i._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(o||(o=i._stroke=Ks("stroke")),v.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=P(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(v.removeChild(o),i._stroke=null),f.fill?(c||(c=i._fill=Ks("fill")),v.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(v.removeChild(c),i._fill=null)},_updateCircle:function(i){var o=i._point.round(),c=Math.round(i._radius),f=Math.round(i._radiusY||c);this._setPath(i,i._empty()?"M0 0":"AL "+o.x+","+o.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(i,o){i._path.v=o},_bringToFront:function(i){Ze(i._container)},_bringToBack:function(i){bn(i._container)}},Qo=Xt.vml?Ks:Y,js=Mi.extend({_initContainer:function(){this._container=Qo("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Qo("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){se(this._container),be(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Mi.prototype._update.call(this);var i=this._bounds,o=i.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,c.setAttribute("width",o.x),c.setAttribute("height",o.y)),Fe(c,i.min),c.setAttribute("viewBox",[i.min.x,i.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(i){var o=i._path=Qo("path");i.options.className&&te(o,i.options.className),i.options.interactive&&te(o,"leaflet-interactive"),this._updateStyle(i),this._layers[h(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){se(i._path),i.removeInteractiveTarget(i._path),delete this._layers[h(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var o=i._path,c=i.options;o&&(c.stroke?(o.setAttribute("stroke",c.color),o.setAttribute("stroke-opacity",c.opacity),o.setAttribute("stroke-width",c.weight),o.setAttribute("stroke-linecap",c.lineCap),o.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?o.setAttribute("stroke-dasharray",c.dashArray):o.removeAttribute("stroke-dasharray"),c.dashOffset?o.setAttribute("stroke-dashoffset",c.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),c.fill?(o.setAttribute("fill",c.fillColor||c.color),o.setAttribute("fill-opacity",c.fillOpacity),o.setAttribute("fill-rule",c.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(i,o){this._setPath(i,et(i._parts,o))},_updateCircle:function(i){var o=i._point,c=Math.max(Math.round(i._radius),1),f=Math.max(Math.round(i._radiusY),1)||c,v="a"+c+","+f+" 0 1,0 ",A=i._empty()?"M0 0":"M"+(o.x-c)+","+o.y+v+c*2+",0 "+v+-c*2+",0 ";this._setPath(i,A)},_setPath:function(i,o){i._path.setAttribute("d",o)},_bringToFront:function(i){Ze(i._path)},_bringToBack:function(i){bn(i._path)}});Xt.vml&&js.include(X_);function Kh(i){return Xt.svg||Xt.vml?new js(i):null}pe.include({getRenderer:function(i){var o=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var o=this._paneRenderers[i];return o===void 0&&(o=this._createRenderer({pane:i}),this._paneRenderers[i]=o),o},_createRenderer:function(i){return this.options.preferCanvas&&Yh(i)||Kh(i)}});var jh=$r.extend({initialize:function(i,o){$r.prototype.initialize.call(this,this._boundsToLatLngs(i),o)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=at(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function Z_(i,o){return new jh(i,o)}js.create=Qo,js.pointsToPath=et,yi.geometryToLayer=Zo,yi.coordsToLatLng=Ul,yi.coordsToLatLngs=qo,yi.latLngToCoords=Fl,yi.latLngsToCoords=Yo,yi.getFeature=Jr,yi.asFeature=Ko,pe.mergeOptions({boxZoom:!0});var $h=ni.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){ie(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){be(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){se(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Hs(),xl(),this._startPoint=this._map.mouseEventToContainerPoint(i),ie(document,{contextmenu:gr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=Lt("div","leaflet-zoom-box",this._container),te(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var o=new wt(this._point,this._startPoint),c=o.getSize();Fe(this._box,o.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(se(this._box),ne(this._container,"leaflet-crosshair")),Gs(),yl(),be(document,{contextmenu:gr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(l(this._resetState,this),0);var o=new Wt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});pe.addInitHook("addHandler","boxZoom",$h),pe.mergeOptions({doubleClickZoom:!0});var Jh=ni.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var o=this._map,c=o.getZoom(),f=o.options.zoomDelta,v=i.originalEvent.shiftKey?c-f:c+f;o.options.doubleClickZoom==="center"?o.setZoom(v):o.setZoomAround(i.containerPoint,v)}});pe.addInitHook("addHandler","doubleClickZoom",Jh),pe.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Qh=ni.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new Zi(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}te(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){ne(this._map._container,"leaflet-grab"),ne(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=at(this._map.options.maxBounds);this._offsetLimit=Ht(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var o=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(o),this._prunePositions(o)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,o){return i-(i-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;i.x<o.min.x&&(i.x=this._viscousLimit(i.x,o.min.x)),i.y<o.min.y&&(i.y=this._viscousLimit(i.y,o.min.y)),i.x>o.max.x&&(i.x=this._viscousLimit(i.x,o.max.x)),i.y>o.max.y&&(i.y=this._viscousLimit(i.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,o=Math.round(i/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-o+c)%i+o-c,A=(f+o+c)%i-o-c,B=Math.abs(v+c)<Math.abs(A+c)?v:A;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(i){var o=this._map,c=o.options,f=!c.inertia||i.noInertia||this._times.length<2;if(o.fire("dragend",i),f)o.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),A=(this._lastTime-this._times[0])/1e3,B=c.easeLinearity,K=v.multiplyBy(B/A),ut=K.distanceTo([0,0]),Et=Math.min(c.inertiaMaxSpeed,ut),Bt=K.multiplyBy(Et/ut),jt=Et/(c.inertiaDeceleration*B),le=Bt.multiplyBy(-jt/2).round();!le.x&&!le.y?o.fire("moveend"):(le=o._limitOffset(le,o.options.maxBounds),C(function(){o.panBy(le,{duration:jt,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});pe.addInitHook("addHandler","dragging",Qh),pe.mergeOptions({keyboard:!0,keyboardPanDelta:80});var tf=ni.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),ie(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),be(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,o=document.documentElement,c=i.scrollTop||o.scrollTop,f=i.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var o=this._panKeys={},c=this.keyCodes,f,v;for(f=0,v=c.left.length;f<v;f++)o[c.left[f]]=[-1*i,0];for(f=0,v=c.right.length;f<v;f++)o[c.right[f]]=[i,0];for(f=0,v=c.down.length;f<v;f++)o[c.down[f]]=[0,i];for(f=0,v=c.up.length;f<v;f++)o[c.up[f]]=[0,-1*i]},_setZoomDelta:function(i){var o=this._zoomKeys={},c=this.keyCodes,f,v;for(f=0,v=c.zoomIn.length;f<v;f++)o[c.zoomIn[f]]=i;for(f=0,v=c.zoomOut.length;f<v;f++)o[c.zoomOut[f]]=-i},_addHooks:function(){ie(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){be(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var o=i.keyCode,c=this._map,f;if(o in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[o],i.shiftKey&&(f=mt(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(mt(f),c.options.maxBounds)),c.options.worldCopyJump){var v=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(v)}else c.panBy(f)}else if(o in this._zoomKeys)c.setZoom(c.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;gr(i)}}});pe.addInitHook("addHandler","keyboard",tf),pe.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var ef=ni.extend({addHooks:function(){ie(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){be(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var o=bh(i),c=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(l(this._performZoom,this),f),gr(i)},_performZoom:function(){var i=this._map,o=i.getZoom(),c=this._map.options.zoomSnap||0;i._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,A=c?Math.ceil(v/c)*c:v,B=i._limitZoom(o+(this._delta>0?A:-A))-o;this._delta=0,this._startTime=null,B&&(i.options.scrollWheelZoom==="center"?i.setZoom(o+B):i.setZoomAround(this._lastMousePos,o+B))}});pe.addInitHook("addHandler","scrollWheelZoom",ef);var q_=600;pe.mergeOptions({tapHold:Xt.touchNative&&Xt.safari&&Xt.mobile,tapTolerance:15});var nf=ni.extend({addHooks:function(){ie(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){be(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var o=i.touches[0];this._startPos=this._newPos=new k(o.clientX,o.clientY),this._holdTimeout=setTimeout(l(function(){this._cancel(),this._isTapValid()&&(ie(document,"touchend",je),ie(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),q_),ie(document,"touchend touchcancel contextmenu",this._cancel,this),ie(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){be(document,"touchend",je),be(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),be(document,"touchend touchcancel contextmenu",this._cancel,this),be(document,"touchmove",this._onMove,this)},_onMove:function(i){var o=i.touches[0];this._newPos=new k(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,o){var c=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});c._simulated=!0,o.target.dispatchEvent(c)}});pe.addInitHook("addHandler","tapHold",nf),pe.mergeOptions({touchZoom:Xt.touch,bounceAtZoomLimits:!0});var rf=ni.extend({addHooks:function(){te(this._map._container,"leaflet-touch-zoom"),ie(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){ne(this._map._container,"leaflet-touch-zoom"),be(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var o=this._map;if(!(!i.touches||i.touches.length!==2||o._animatingZoom||this._zooming)){var c=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),ie(document,"touchmove",this._onTouchMove,this),ie(document,"touchend touchcancel",this._onTouchEnd,this),je(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var o=this._map,c=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]),v=c.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(v,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&v<1||this._zoom>o.getMaxZoom()&&v>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var A=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&A.x===0&&A.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(A),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),tt(this._animRequest);var B=l(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=C(B,this,!0),je(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,tt(this._animRequest),be(document,"touchmove",this._onTouchMove,this),be(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});pe.addInitHook("addHandler","touchZoom",rf),pe.BoxZoom=$h,pe.DoubleClickZoom=Jh,pe.Drag=Qh,pe.Keyboard=tf,pe.ScrollWheelZoom=ef,pe.TapHold=nf,pe.TouchZoom=rf,e.Bounds=wt,e.Browser=Xt,e.CRS=H,e.Canvas=qh,e.Circle=Ol,e.CircleMarker=Xo,e.Class=dt,e.Control=Un,e.DivIcon=Wh,e.DivOverlay=ii,e.DomEvent=h_,e.DomUtil=c_,e.Draggable=Zi,e.Evented=rt,e.FeatureGroup=vi,e.GeoJSON=yi,e.GridLayer=Ys,e.Handler=ni,e.Icon=jr,e.ImageOverlay=jo,e.LatLng=ht,e.LatLngBounds=Wt,e.Layer=Fn,e.LayerGroup=Kr,e.LineUtil=T_,e.Map=pe,e.Marker=Wo,e.Mixin=v_,e.Path=qi,e.Point=k,e.PolyUtil=x_,e.Polygon=$r,e.Polyline=xi,e.Popup=$o,e.PosAnimation=wh,e.Projection=b_,e.Rectangle=jh,e.Renderer=Mi,e.SVG=js,e.SVGOverlay=Vh,e.TileLayer=Qr,e.Tooltip=Jo,e.Transformation=R,e.Util=it,e.VideoOverlay=Gh,e.bind=l,e.bounds=Ht,e.canvas=Yh,e.circle=D_,e.circleMarker=I_,e.control=Xs,e.divIcon=G_,e.extend=s,e.featureGroup=C_,e.geoJSON=Hh,e.geoJson=U_,e.gridLayer=V_,e.icon=R_,e.imageOverlay=F_,e.latLng=vt,e.latLngBounds=at,e.layerGroup=P_,e.map=f_,e.marker=L_,e.point=mt,e.polygon=O_,e.polyline=N_,e.popup=k_,e.rectangle=Z_,e.setOptions=E,e.stamp=h,e.svg=Kh,e.svgOverlay=z_,e.tileLayer=Xh,e.tooltip=H_,e.transformation=O,e.version=r,e.videoOverlay=B_;var Y_=window.L;e.noConflict=function(){return window.L=Y_,this},window.L=e})})($c,$c.exports);var G0=$c.exports;const ic=H0(G0),V0={__name:"LiveLayer",setup(n){return(t,e)=>(qn(),Ni("div"))}},W0={class:"pointer-events-none"},X0={__name:"POILayer",setup(n){return(t,e)=>(qn(),Ni("div",W0))}},ch=(n,t)=>{const e=n.__vccOpts||n;for(const[r,s]of t)e[r]=s;return e},Z0={__name:"PostLayer",setup(n){return(t,e)=>(qn(),Ni("div"))}},q0=ch(Z0,[["__scopeId","data-v-6b0b78bd"]]),Y0={__name:"RideLayer",setup(n){return(t,e)=>(qn(),Ni("div"))}},K0=ch(Y0,[["__scopeId","data-v-555b9c07"]]);function j0({ghost:n=Je(!1)}={}){const t=Je(null),e=Je(null);let r=null;function s(){if(!navigator.geolocation){e.value="Geolocation unsupported";return}r=navigator.geolocation.watchPosition(l=>{n.value||(t.value={lat:l.coords.latitude,lng:l.coords.longitude,accuracy:l.coords.accuracy,ts:Date.now()})},l=>e.value=l.message,{enableHighAccuracy:!0,maximumAge:5e3,timeout:1e4})}function a(){r&&navigator.geolocation.clearWatch(r),r=null}return kp(a),{coords:t,error:e,start:s,stop:a}}const $0={class:"relative h-screen w-full"},J0={__name:"MapShell",setup(n){let t=null;const e=Je(null),{coords:r,start:s,stop:a}=j0();return eh(()=>{t=ic.map("map").setView([0,0],13),ic.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors"}).addTo(t),s()}),hi(()=>r.value,l=>{if(!l)return;const{lat:u,lng:h}=l;e.value?e.value.setLatLng([u,h]):e.value=ic.marker([u,h],{title:"You"}).addTo(t),t.setView([u,h],15)}),nh(()=>{a(),t&&t.remove()}),(l,u)=>(qn(),Ni("div",$0,[u[0]||(u[0]=sh("div",{id:"map",class:"absolute inset-0"},null,-1)),Qe(V0),Qe(X0),Qe(q0),Qe(K0)]))}},Q0=ch(J0,[["__scopeId","data-v-f8aa1d50"]]),ty=[{path:"/",name:"Map",component:Q0}],ey=z0({history:v0(),routes:ty});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uh="169",Es={ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ny=0,nd=1,iy=2,Am=1,ry=2,Ci=3,hr=0,yn=1,Di=2,lr=0,zr=1,Jc=2,id=3,rd=4,sy=5,Rr=100,oy=101,ay=102,ly=103,cy=104,uy=200,hy=201,fy=202,dy=203,Qc=204,tu=205,py=206,my=207,_y=208,gy=209,vy=210,xy=211,yy=212,My=213,Sy=214,eu=0,nu=1,iu=2,Cs=3,ru=4,su=5,ou=6,au=7,Pm=0,Ey=1,Ty=2,cr=0,by=1,wy=2,Ay=3,Py=4,Cy=5,Ry=6,Ly=7,Cm=300,Rs=301,Ls=302,lu=303,cu=304,dl=306,uu=1e3,Dr=1001,hu=1002,On=1003,Iy=1004,sa=1005,Wn=1006,rc=1007,Nr=1008,zi=1009,Rm=1010,Lm=1011,Co=1012,hh=1013,Gr=1014,Oi=1015,Io=1016,fh=1017,dh=1018,Is=1020,Im=35902,Dm=1021,Nm=1022,Yn=1023,Om=1024,Um=1025,Ts=1026,Ds=1027,Fm=1028,ph=1029,Bm=1030,mh=1031,_h=1033,Da=33776,Na=33777,Oa=33778,Ua=33779,fu=35840,du=35841,pu=35842,mu=35843,_u=36196,gu=37492,vu=37496,xu=37808,yu=37809,Mu=37810,Su=37811,Eu=37812,Tu=37813,bu=37814,wu=37815,Au=37816,Pu=37817,Cu=37818,Ru=37819,Lu=37820,Iu=37821,Fa=36492,Du=36494,Nu=36495,zm=36283,Ou=36284,Uu=36285,Fu=36286,Dy=3200,Ny=3201,Oy=0,Uy=1,ar="",Gn="srgb",fr="srgb-linear",gh="display-p3",pl="display-p3-linear",ja="linear",Le="srgb",$a="rec709",Ja="p3",ns=7680,sd=519,Fy=512,By=513,zy=514,km=515,ky=516,Hy=517,Gy=518,Vy=519,od=35044,ad="300 es",Ui=2e3,Qa=2001;class Zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const r=this._listeners;return r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const r=this._listeners[t.type];if(r!==void 0){t.target=this;const s=r.slice(0);for(let a=0,l=s.length;a<l;a++)s[a].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=Math.PI/180,Bu=180/Math.PI;function Do(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function mn(n,t,e){return Math.max(t,Math.min(e,n))}function Wy(n,t){return(n%t+t)%t}function sc(n,t,e){return(1-e)*n+e*t}function to(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xy={DEG2RAD:Ba};class ce{constructor(t=0,e=0){ce.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,r=this.y,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6],this.y=s[1]*e+s[4]*r+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(e,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const r=this.dot(t)/e;return Math.acos(mn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const r=Math.cos(e),s=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*r-l*s+t.x,this.y=a*s+l*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,r,s,a,l,u,h,d){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,l,u,h,d)}set(t,e,r,s,a,l,u,h,d){const p=this.elements;return p[0]=t,p[1]=s,p[2]=u,p[3]=e,p[4]=a,p[5]=h,p[6]=r,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const r=t.elements,s=e.elements,a=this.elements,l=r[0],u=r[3],h=r[6],d=r[1],p=r[4],m=r[7],_=r[2],x=r[5],M=r[8],E=s[0],g=s[3],y=s[6],N=s[1],P=s[4],D=s[7],X=s[2],z=s[5],U=s[8];return a[0]=l*E+u*N+h*X,a[3]=l*g+u*P+h*z,a[6]=l*y+u*D+h*U,a[1]=d*E+p*N+m*X,a[4]=d*g+p*P+m*z,a[7]=d*y+p*D+m*U,a[2]=_*E+x*N+M*X,a[5]=_*g+x*P+M*z,a[8]=_*y+x*D+M*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],l=t[4],u=t[5],h=t[6],d=t[7],p=t[8];return e*l*p-e*u*d-r*a*p+r*u*h+s*a*d-s*l*h}invert(){const t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],l=t[4],u=t[5],h=t[6],d=t[7],p=t[8],m=p*l-u*d,_=u*h-p*a,x=d*a-l*h,M=e*m+r*_+s*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return t[0]=m*E,t[1]=(s*d-p*r)*E,t[2]=(u*r-s*l)*E,t[3]=_*E,t[4]=(p*e-s*h)*E,t[5]=(s*a-u*e)*E,t[6]=x*E,t[7]=(r*h-d*e)*E,t[8]=(l*e-r*a)*E,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,s,a,l,u){const h=Math.cos(a),d=Math.sin(a);return this.set(r*h,r*d,-r*(h*l+d*u)+l+t,-s*d,s*h,-s*(-d*l+h*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,r=t.elements;for(let s=0;s<9;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){const r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oc=new ae;function Hm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zy(){const n=tl("canvas");return n.style.display="block",n}const ld={};function za(n){n in ld||(ld[n]=!0,console.warn(n))}function qy(n,t,e){return new Promise(function(r,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}function Yy(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ky(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const cd=new ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ud=new ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[fr]:{transfer:ja,primaries:$a,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Gn]:{transfer:Le,primaries:$a,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[pl]:{transfer:ja,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(ud),fromReference:n=>n.applyMatrix3(cd)},[gh]:{transfer:Le,primaries:Ja,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(ud),fromReference:n=>n.applyMatrix3(cd).convertLinearToSRGB()}},jy=new Set([fr,pl]),Ee={enabled:!0,_workingColorSpace:fr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!jy.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const r=eo[t].toReference,s=eo[e].fromReference;return s(r(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return eo[n].primaries},getTransfer:function(n){return n===ar?ja:eo[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(eo[t].luminanceCoefficients)}};function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ac(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let is;class $y{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{is===void 0&&(is=tl("canvas")),is.width=t.width,is.height=t.height;const r=is.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),e=is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=tl("canvas");e.width=t.width,e.height=t.height;const r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const s=r.getImageData(0,0,t.width,t.height),a=s.data;for(let l=0;l<a.length;l++)a[l]=bs(a[l]/255)*255;return r.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(bs(e[r]/255)*255):e[r]=bs(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jy=0;class Gm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Do(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let l=0,u=s.length;l<u;l++)s[l].isDataTexture?a.push(lc(s[l].image)):a.push(lc(s[l]))}else a=lc(s);r.url=a}return e||(t.images[this.uuid]=r),r}}function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$y.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qy=0;class Mn extends Zr{constructor(t=Mn.DEFAULT_IMAGE,e=Mn.DEFAULT_MAPPING,r=Dr,s=Dr,a=Wn,l=Nr,u=Yn,h=zi,d=Mn.DEFAULT_ANISOTROPY,p=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Do(),this.name="",this.source=new Gm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=u,this.internalFormat=null,this.type=h,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uu:t.x=t.x-Math.floor(t.x);break;case Dr:t.x=t.x<0?0:1;break;case hu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uu:t.y=t.y-Math.floor(t.y);break;case Dr:t.y=t.y<0?0:1;break;case hu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Cm;Mn.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,r=0,s=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,s){return this.x=t,this.y=e,this.z=r,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,r=this.y,s=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*r+l[8]*s+l[12]*a,this.y=l[1]*e+l[5]*r+l[9]*s+l[13]*a,this.z=l[2]*e+l[6]*r+l[10]*s+l[14]*a,this.w=l[3]*e+l[7]*r+l[11]*s+l[15]*a,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,s,a;const h=t.elements,d=h[0],p=h[4],m=h[8],_=h[1],x=h[5],M=h[9],E=h[2],g=h[6],y=h[10];if(Math.abs(p-_)<.01&&Math.abs(m-E)<.01&&Math.abs(M-g)<.01){if(Math.abs(p+_)<.1&&Math.abs(m+E)<.1&&Math.abs(M+g)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(d+1)/2,D=(x+1)/2,X=(y+1)/2,z=(p+_)/4,U=(m+E)/4,j=(M+g)/4;return P>D&&P>X?P<.01?(r=0,s=.707106781,a=.707106781):(r=Math.sqrt(P),s=z/r,a=U/r):D>X?D<.01?(r=.707106781,s=0,a=.707106781):(s=Math.sqrt(D),r=z/s,a=j/s):X<.01?(r=.707106781,s=.707106781,a=0):(a=Math.sqrt(X),r=U/a,s=j/a),this.set(r,s,a,e),this}let N=Math.sqrt((g-M)*(g-M)+(m-E)*(m-E)+(_-p)*(_-p));return Math.abs(N)<.001&&(N=1),this.x=(g-M)/N,this.y=(m-E)/N,this.z=(_-p)/N,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(e,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tM extends Zr{constructor(t=1,e=1,r={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const s={width:t,height:e,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const a=new Mn(s,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];const l=r.count;for(let u=0;u<l;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=r;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let r=0,s=t.textures.length;r<s;r++)this.textures[r]=t.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vr extends tM{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}}class Vm extends Mn{constructor(t=null,e=1,r=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class eM extends Mn{constructor(t=null,e=1,r=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wr{constructor(t=0,e=0,r=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=s}static slerpFlat(t,e,r,s,a,l,u){let h=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];const _=a[l+0],x=a[l+1],M=a[l+2],E=a[l+3];if(u===0){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(u===1){t[e+0]=_,t[e+1]=x,t[e+2]=M,t[e+3]=E;return}if(m!==E||h!==_||d!==x||p!==M){let g=1-u;const y=h*_+d*x+p*M+m*E,N=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const X=Math.sqrt(P),z=Math.atan2(X,y*N);g=Math.sin(g*z)/X,u=Math.sin(u*z)/X}const D=u*N;if(h=h*g+_*D,d=d*g+x*D,p=p*g+M*D,m=m*g+E*D,g===1-u){const X=1/Math.sqrt(h*h+d*d+p*p+m*m);h*=X,d*=X,p*=X,m*=X}}t[e]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,r,s,a,l){const u=r[s],h=r[s+1],d=r[s+2],p=r[s+3],m=a[l],_=a[l+1],x=a[l+2],M=a[l+3];return t[e]=u*M+p*m+h*x-d*_,t[e+1]=h*M+p*_+d*m-u*x,t[e+2]=d*M+p*x+u*_-h*m,t[e+3]=p*M-u*m-h*_-d*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,s){return this._x=t,this._y=e,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const r=t._x,s=t._y,a=t._z,l=t._order,u=Math.cos,h=Math.sin,d=u(r/2),p=u(s/2),m=u(a/2),_=h(r/2),x=h(s/2),M=h(a/2);switch(l){case"XYZ":this._x=_*p*m+d*x*M,this._y=d*x*m-_*p*M,this._z=d*p*M+_*x*m,this._w=d*p*m-_*x*M;break;case"YXZ":this._x=_*p*m+d*x*M,this._y=d*x*m-_*p*M,this._z=d*p*M-_*x*m,this._w=d*p*m+_*x*M;break;case"ZXY":this._x=_*p*m-d*x*M,this._y=d*x*m+_*p*M,this._z=d*p*M+_*x*m,this._w=d*p*m-_*x*M;break;case"ZYX":this._x=_*p*m-d*x*M,this._y=d*x*m+_*p*M,this._z=d*p*M-_*x*m,this._w=d*p*m+_*x*M;break;case"YZX":this._x=_*p*m+d*x*M,this._y=d*x*m+_*p*M,this._z=d*p*M-_*x*m,this._w=d*p*m-_*x*M;break;case"XZY":this._x=_*p*m-d*x*M,this._y=d*x*m-_*p*M,this._z=d*p*M+_*x*m,this._w=d*p*m+_*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const r=e/2,s=Math.sin(r);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,r=e[0],s=e[4],a=e[8],l=e[1],u=e[5],h=e[9],d=e[2],p=e[6],m=e[10],_=r+u+m;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-h)*x,this._y=(a-d)*x,this._z=(l-s)*x}else if(r>u&&r>m){const x=2*Math.sqrt(1+r-u-m);this._w=(p-h)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(a+d)/x}else if(u>m){const x=2*Math.sqrt(1+u-r-m);this._w=(a-d)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(h+p)/x}else{const x=2*Math.sqrt(1+m-r-u);this._w=(l-s)/x,this._x=(a+d)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<Number.EPSILON?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){const r=this.angleTo(t);if(r===0)return this;const s=Math.min(1,e/r);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const r=t._x,s=t._y,a=t._z,l=t._w,u=e._x,h=e._y,d=e._z,p=e._w;return this._x=r*p+l*u+s*d-a*h,this._y=s*p+l*h+a*u-r*d,this._z=a*p+l*d+r*h-s*u,this._w=l*p-r*u-s*h-a*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const r=this._x,s=this._y,a=this._z,l=this._w;let u=l*t._w+r*t._x+s*t._y+a*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=l,this._x=r,this._y=s,this._z=a,this;const h=1-u*u;if(h<=Number.EPSILON){const x=1-e;return this._w=x*l+e*this._w,this._x=x*r+e*this._x,this._y=x*s+e*this._y,this._z=x*a+e*this._z,this.normalize(),this}const d=Math.sqrt(h),p=Math.atan2(d,u),m=Math.sin((1-e)*p)/d,_=Math.sin(e*p)/d;return this._w=l*m+this._w*_,this._x=r*m+this._x*_,this._y=s*m+this._y*_,this._z=a*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,e=0,r=0){nt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*s,this.y=a[1]*e+a[4]*r+a[7]*s,this.z=a[2]*e+a[5]*r+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,r=this.y,s=this.z,a=t.elements,l=1/(a[3]*e+a[7]*r+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*s+a[12])*l,this.y=(a[1]*e+a[5]*r+a[9]*s+a[13])*l,this.z=(a[2]*e+a[6]*r+a[10]*s+a[14])*l,this}applyQuaternion(t){const e=this.x,r=this.y,s=this.z,a=t.x,l=t.y,u=t.z,h=t.w,d=2*(l*s-u*r),p=2*(u*e-a*s),m=2*(a*r-l*e);return this.x=e+h*d+l*m-u*p,this.y=r+h*p+u*d-a*m,this.z=s+h*m+a*p-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*s,this.y=a[1]*e+a[5]*r+a[9]*s,this.z=a[2]*e+a[6]*r+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(e,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const r=t.x,s=t.y,a=t.z,l=e.x,u=e.y,h=e.z;return this.x=s*h-a*u,this.y=a*l-r*h,this.z=r*u-s*l,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const r=this.dot(t)/e;return Math.acos(mn(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,r=this.y-t.y,s=this.z-t.z;return e*e+r*r+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){const s=Math.sin(e)*t;return this.x=s*Math.sin(r),this.y=Math.cos(e)*t,this.z=s*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new nt,hd=new Wr;class No{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const r=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let l=0,u=a.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,Bn):Bn.fromBufferAttribute(a,l),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),oa.copy(r.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}const s=t.children;for(let a=0,l=s.length;a<l;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),aa.subVectors(this.max,no),rs.subVectors(t.a,no),ss.subVectors(t.b,no),os.subVectors(t.c,no),ji.subVectors(ss,rs),$i.subVectors(os,ss),Mr.subVectors(rs,os);let e=[0,-ji.z,ji.y,0,-$i.z,$i.y,0,-Mr.z,Mr.y,ji.z,0,-ji.x,$i.z,0,-$i.x,Mr.z,0,-Mr.x,-ji.y,ji.x,0,-$i.y,$i.x,0,-Mr.y,Mr.x,0];return!uc(e,rs,ss,os,aa)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,rs,ss,os,aa))?!1:(la.crossVectors(ji,$i),e=[la.x,la.y,la.z],uc(e,rs,ss,os,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ti=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Bn=new nt,oa=new No,rs=new nt,ss=new nt,os=new nt,ji=new nt,$i=new nt,Mr=new nt,no=new nt,aa=new nt,la=new nt,Sr=new nt;function uc(n,t,e,r,s){for(let a=0,l=n.length-3;a<=l;a+=3){Sr.fromArray(n,a);const u=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),h=t.dot(Sr),d=e.dot(Sr),p=r.dot(Sr);if(Math.max(-Math.max(h,d,p),Math.min(h,d,p))>u)return!1}return!0}const nM=new No,io=new nt,hc=new nt;class ml{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const r=this.center;e!==void 0?r.copy(e):nM.setFromPoints(t).getCenter(r);let s=0;for(let a=0,l=t.length;a<l;a++)s=Math.max(s,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);const e=io.lengthSq();if(e>this.radius*this.radius){const r=Math.sqrt(e),s=(r-this.radius)*.5;this.center.addScaledVector(io,s/r),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(hc)),this.expandByPoint(io.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new nt,fc=new nt,ca=new nt,Ji=new nt,dc=new nt,ua=new nt,pc=new nt;class vh{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,r,s){fc.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(fc);const a=t.distanceTo(e)*.5,l=-this.direction.dot(ca),u=Ji.dot(this.direction),h=-Ji.dot(ca),d=Ji.lengthSq(),p=Math.abs(1-l*l);let m,_,x,M;if(p>0)if(m=l*h-u,_=l*u-h,M=a*p,m>=0)if(_>=-M)if(_<=M){const E=1/p;m*=E,_*=E,x=m*(m+l*_+2*u)+_*(l*m+_+2*h)+d}else _=a,m=Math.max(0,-(l*_+u)),x=-m*m+_*(_+2*h)+d;else _=-a,m=Math.max(0,-(l*_+u)),x=-m*m+_*(_+2*h)+d;else _<=-M?(m=Math.max(0,-(-l*a+u)),_=m>0?-a:Math.min(Math.max(-a,-h),a),x=-m*m+_*(_+2*h)+d):_<=M?(m=0,_=Math.min(Math.max(-a,-h),a),x=_*(_+2*h)+d):(m=Math.max(0,-(l*a+u)),_=m>0?a:Math.min(Math.max(-a,-h),a),x=-m*m+_*(_+2*h)+d);else _=l>0?-a:a,m=Math.max(0,-(l*_+u)),x=-m*m+_*(_+2*h)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(fc).addScaledVector(ca,_),x}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const r=bi.dot(this.direction),s=bi.dot(bi)-r*r,a=t.radius*t.radius;if(s>a)return null;const l=Math.sqrt(a-s),u=r-l,h=r+l;return h<0?null:u<0?this.at(h,e):this.at(u,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){const r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,s,a,l,u,h;const d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,_=this.origin;return d>=0?(r=(t.min.x-_.x)*d,s=(t.max.x-_.x)*d):(r=(t.max.x-_.x)*d,s=(t.min.x-_.x)*d),p>=0?(a=(t.min.y-_.y)*p,l=(t.max.y-_.y)*p):(a=(t.max.y-_.y)*p,l=(t.min.y-_.y)*p),r>l||a>s||((a>r||isNaN(r))&&(r=a),(l<s||isNaN(s))&&(s=l),m>=0?(u=(t.min.z-_.z)*m,h=(t.max.z-_.z)*m):(u=(t.max.z-_.z)*m,h=(t.min.z-_.z)*m),r>h||u>s)||((u>r||r!==r)&&(r=u),(h<s||s!==s)&&(s=h),s<0)?null:this.at(r>=0?r:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,r,s,a){dc.subVectors(e,t),ua.subVectors(r,t),pc.crossVectors(dc,ua);let l=this.direction.dot(pc),u;if(l>0){if(s)return null;u=1}else if(l<0)u=-1,l=-l;else return null;Ji.subVectors(this.origin,t);const h=u*this.direction.dot(ua.crossVectors(Ji,ua));if(h<0)return null;const d=u*this.direction.dot(dc.cross(Ji));if(d<0||h+d>l)return null;const p=-u*Ji.dot(pc);return p<0?null:this.at(p/l,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,r,s,a,l,u,h,d,p,m,_,x,M,E,g){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,l,u,h,d,p,m,_,x,M,E,g)}set(t,e,r,s,a,l,u,h,d,p,m,_,x,M,E,g){const y=this.elements;return y[0]=t,y[4]=e,y[8]=r,y[12]=s,y[1]=a,y[5]=l,y[9]=u,y[13]=h,y[2]=d,y[6]=p,y[10]=m,y[14]=_,y[3]=x,y[7]=M,y[11]=E,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){const e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,r=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),a=1/as.setFromMatrixColumn(t,1).length(),l=1/as.setFromMatrixColumn(t,2).length();return e[0]=r[0]*s,e[1]=r[1]*s,e[2]=r[2]*s,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*l,e[9]=r[9]*l,e[10]=r[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,r=t.x,s=t.y,a=t.z,l=Math.cos(r),u=Math.sin(r),h=Math.cos(s),d=Math.sin(s),p=Math.cos(a),m=Math.sin(a);if(t.order==="XYZ"){const _=l*p,x=l*m,M=u*p,E=u*m;e[0]=h*p,e[4]=-h*m,e[8]=d,e[1]=x+M*d,e[5]=_-E*d,e[9]=-u*h,e[2]=E-_*d,e[6]=M+x*d,e[10]=l*h}else if(t.order==="YXZ"){const _=h*p,x=h*m,M=d*p,E=d*m;e[0]=_+E*u,e[4]=M*u-x,e[8]=l*d,e[1]=l*m,e[5]=l*p,e[9]=-u,e[2]=x*u-M,e[6]=E+_*u,e[10]=l*h}else if(t.order==="ZXY"){const _=h*p,x=h*m,M=d*p,E=d*m;e[0]=_-E*u,e[4]=-l*m,e[8]=M+x*u,e[1]=x+M*u,e[5]=l*p,e[9]=E-_*u,e[2]=-l*d,e[6]=u,e[10]=l*h}else if(t.order==="ZYX"){const _=l*p,x=l*m,M=u*p,E=u*m;e[0]=h*p,e[4]=M*d-x,e[8]=_*d+E,e[1]=h*m,e[5]=E*d+_,e[9]=x*d-M,e[2]=-d,e[6]=u*h,e[10]=l*h}else if(t.order==="YZX"){const _=l*h,x=l*d,M=u*h,E=u*d;e[0]=h*p,e[4]=E-_*m,e[8]=M*m+x,e[1]=m,e[5]=l*p,e[9]=-u*p,e[2]=-d*p,e[6]=x*m+M,e[10]=_-E*m}else if(t.order==="XZY"){const _=l*h,x=l*d,M=u*h,E=u*d;e[0]=h*p,e[4]=-m,e[8]=d*p,e[1]=_*m+E,e[5]=l*p,e[9]=x*m-M,e[2]=M*m-x,e[6]=u*p,e[10]=E*m+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iM,t,rM)}lookAt(t,e,r){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Qi.crossVectors(r,wn),Qi.lengthSq()===0&&(Math.abs(r.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Qi.crossVectors(r,wn)),Qi.normalize(),ha.crossVectors(wn,Qi),s[0]=Qi.x,s[4]=ha.x,s[8]=wn.x,s[1]=Qi.y,s[5]=ha.y,s[9]=wn.y,s[2]=Qi.z,s[6]=ha.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const r=t.elements,s=e.elements,a=this.elements,l=r[0],u=r[4],h=r[8],d=r[12],p=r[1],m=r[5],_=r[9],x=r[13],M=r[2],E=r[6],g=r[10],y=r[14],N=r[3],P=r[7],D=r[11],X=r[15],z=s[0],U=s[4],j=s[8],bt=s[12],T=s[1],C=s[5],tt=s[9],it=s[13],dt=s[2],xt=s[6],W=s[10],rt=s[14],k=s[3],Dt=s[7],mt=s[11],wt=s[15];return a[0]=l*z+u*T+h*dt+d*k,a[4]=l*U+u*C+h*xt+d*Dt,a[8]=l*j+u*tt+h*W+d*mt,a[12]=l*bt+u*it+h*rt+d*wt,a[1]=p*z+m*T+_*dt+x*k,a[5]=p*U+m*C+_*xt+x*Dt,a[9]=p*j+m*tt+_*W+x*mt,a[13]=p*bt+m*it+_*rt+x*wt,a[2]=M*z+E*T+g*dt+y*k,a[6]=M*U+E*C+g*xt+y*Dt,a[10]=M*j+E*tt+g*W+y*mt,a[14]=M*bt+E*it+g*rt+y*wt,a[3]=N*z+P*T+D*dt+X*k,a[7]=N*U+P*C+D*xt+X*Dt,a[11]=N*j+P*tt+D*W+X*mt,a[15]=N*bt+P*it+D*rt+X*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],r=t[4],s=t[8],a=t[12],l=t[1],u=t[5],h=t[9],d=t[13],p=t[2],m=t[6],_=t[10],x=t[14],M=t[3],E=t[7],g=t[11],y=t[15];return M*(+a*h*m-s*d*m-a*u*_+r*d*_+s*u*x-r*h*x)+E*(+e*h*x-e*d*_+a*l*_-s*l*x+s*d*p-a*h*p)+g*(+e*d*m-e*u*x-a*l*m+r*l*x+a*u*p-r*d*p)+y*(-s*u*p-e*h*m+e*u*_+s*l*m-r*l*_+r*h*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=r),this}invert(){const t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],l=t[4],u=t[5],h=t[6],d=t[7],p=t[8],m=t[9],_=t[10],x=t[11],M=t[12],E=t[13],g=t[14],y=t[15],N=m*g*d-E*_*d+E*h*x-u*g*x-m*h*y+u*_*y,P=M*_*d-p*g*d-M*h*x+l*g*x+p*h*y-l*_*y,D=p*E*d-M*m*d+M*u*x-l*E*x-p*u*y+l*m*y,X=M*m*h-p*E*h-M*u*_+l*E*_+p*u*g-l*m*g,z=e*N+r*P+s*D+a*X;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/z;return t[0]=N*U,t[1]=(E*_*a-m*g*a-E*s*x+r*g*x+m*s*y-r*_*y)*U,t[2]=(u*g*a-E*h*a+E*s*d-r*g*d-u*s*y+r*h*y)*U,t[3]=(m*h*a-u*_*a-m*s*d+r*_*d+u*s*x-r*h*x)*U,t[4]=P*U,t[5]=(p*g*a-M*_*a+M*s*x-e*g*x-p*s*y+e*_*y)*U,t[6]=(M*h*a-l*g*a-M*s*d+e*g*d+l*s*y-e*h*y)*U,t[7]=(l*_*a-p*h*a+p*s*d-e*_*d-l*s*x+e*h*x)*U,t[8]=D*U,t[9]=(M*m*a-p*E*a-M*r*x+e*E*x+p*r*y-e*m*y)*U,t[10]=(l*E*a-M*u*a+M*r*d-e*E*d-l*r*y+e*u*y)*U,t[11]=(p*u*a-l*m*a-p*r*d+e*m*d+l*r*x-e*u*x)*U,t[12]=X*U,t[13]=(p*E*s-M*m*s+M*r*_-e*E*_-p*r*g+e*m*g)*U,t[14]=(M*u*s-l*E*s-M*r*h+e*E*h+l*r*g-e*u*g)*U,t[15]=(l*m*s-p*u*s+p*r*h-e*m*h-l*r*_+e*u*_)*U,this}scale(t){const e=this.elements,r=t.x,s=t.y,a=t.z;return e[0]*=r,e[4]*=s,e[8]*=a,e[1]*=r,e[5]*=s,e[9]*=a,e[2]*=r,e[6]*=s,e[10]*=a,e[3]*=r,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,s))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const r=Math.cos(e),s=Math.sin(e),a=1-r,l=t.x,u=t.y,h=t.z,d=a*l,p=a*u;return this.set(d*l+r,d*u-s*h,d*h+s*u,0,d*u+s*h,p*u+r,p*h-s*l,0,d*h-s*u,p*h+s*l,a*h*h+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,s,a,l){return this.set(1,r,a,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,r){const s=this.elements,a=e._x,l=e._y,u=e._z,h=e._w,d=a+a,p=l+l,m=u+u,_=a*d,x=a*p,M=a*m,E=l*p,g=l*m,y=u*m,N=h*d,P=h*p,D=h*m,X=r.x,z=r.y,U=r.z;return s[0]=(1-(E+y))*X,s[1]=(x+D)*X,s[2]=(M-P)*X,s[3]=0,s[4]=(x-D)*z,s[5]=(1-(_+y))*z,s[6]=(g+N)*z,s[7]=0,s[8]=(M+P)*U,s[9]=(g-N)*U,s[10]=(1-(_+E))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,r){const s=this.elements;let a=as.set(s[0],s[1],s[2]).length();const l=as.set(s[4],s[5],s[6]).length(),u=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const d=1/a,p=1/l,m=1/u;return zn.elements[0]*=d,zn.elements[1]*=d,zn.elements[2]*=d,zn.elements[4]*=p,zn.elements[5]*=p,zn.elements[6]*=p,zn.elements[8]*=m,zn.elements[9]*=m,zn.elements[10]*=m,e.setFromRotationMatrix(zn),r.x=a,r.y=l,r.z=u,this}makePerspective(t,e,r,s,a,l,u=Ui){const h=this.elements,d=2*a/(e-t),p=2*a/(r-s),m=(e+t)/(e-t),_=(r+s)/(r-s);let x,M;if(u===Ui)x=-(l+a)/(l-a),M=-2*l*a/(l-a);else if(u===Qa)x=-l/(l-a),M=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=d,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=p,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,r,s,a,l,u=Ui){const h=this.elements,d=1/(e-t),p=1/(r-s),m=1/(l-a),_=(e+t)*d,x=(r+s)*p;let M,E;if(u===Ui)M=(l+a)*m,E=-2*m;else if(u===Qa)M=a*m,E=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*d,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,r=t.elements;for(let s=0;s<16;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){const r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}}const as=new nt,zn=new Ue,iM=new nt(0,0,0),rM=new nt(1,1,1),Qi=new nt,ha=new nt,wn=new nt,fd=new Ue,dd=new Wr;class ki{constructor(t=0,e=0,r=0,s=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,s=this._order){return this._x=t,this._y=e,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){const s=t.elements,a=s[0],l=s[4],u=s[8],h=s[1],d=s[5],p=s[9],m=s[2],_=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(mn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-mn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dd.setFromEuler(this),this.setFromQuaternion(dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class Wm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sM=0;const pd=new nt,ls=new Wr,wi=new Ue,fa=new nt,ro=new nt,oM=new nt,aM=new Wr,md=new nt(1,0,0),_d=new nt(0,1,0),gd=new nt(0,0,1),vd={type:"added"},lM={type:"removed"},cs={type:"childadded",child:null},mc={type:"childremoved",child:null};class Sn extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new nt,e=new ki,r=new Wr,s=new nt(1,1,1);function a(){r.setFromEuler(e,!1)}function l(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ae}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(gd,t)}translateOnAxis(t,e){return pd.copy(t).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?fa.copy(t):fa.set(t,e,r);const s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ro,fa,this.up):wi.lookAt(fa,ro,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(wi),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lM),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,s=this.children.length;r<s;r++){const l=this.children[r].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);const s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,oM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,aM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let d=0,p=h.length;d<p;d++){const m=h[d];a(t.shapes,m)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,d=this.material.length;h<d;h++)u.push(a(t.materials,this.material[h]));s.material=u}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];s.animations.push(a(t.animations,h))}}if(e){const u=l(t.geometries),h=l(t.materials),d=l(t.textures),p=l(t.images),m=l(t.shapes),_=l(t.skeletons),x=l(t.animations),M=l(t.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),p.length>0&&(r.images=p),m.length>0&&(r.shapes=m),_.length>0&&(r.skeletons=_),x.length>0&&(r.animations=x),M.length>0&&(r.nodes=M)}return r.object=s,r;function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){const s=t.children[r];this.add(s.clone())}return this}}Sn.DEFAULT_UP=new nt(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new nt,Ai=new nt,_c=new nt,Pi=new nt,us=new nt,hs=new nt,xd=new nt,gc=new nt,vc=new nt,xc=new nt,yc=new Oe,Mc=new Oe,Sc=new Oe;class Xn{constructor(t=new nt,e=new nt,r=new nt){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,s){s.subVectors(r,e),kn.subVectors(t,e),s.cross(kn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,r,s,a){kn.subVectors(s,e),Ai.subVectors(r,e),_c.subVectors(t,e);const l=kn.dot(kn),u=kn.dot(Ai),h=kn.dot(_c),d=Ai.dot(Ai),p=Ai.dot(_c),m=l*d-u*u;if(m===0)return a.set(0,0,0),null;const _=1/m,x=(d*h-u*p)*_,M=(l*p-u*h)*_;return a.set(1-x-M,M,x)}static containsPoint(t,e,r,s){return this.getBarycoord(t,e,r,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,r,s,a,l,u,h){return this.getBarycoord(t,e,r,s,Pi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Pi.x),h.addScaledVector(l,Pi.y),h.addScaledVector(u,Pi.z),h)}static getInterpolatedAttribute(t,e,r,s,a,l){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,r),Sc.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(yc,a.x),l.addScaledVector(Mc,a.y),l.addScaledVector(Sc,a.z),l}static isFrontFacing(t,e,r,s){return kn.subVectors(r,e),Ai.subVectors(t,e),kn.cross(Ai).dot(s)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,s){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,r,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),kn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,s,a){return Xn.getInterpolation(t,this.a,this.b,this.c,e,r,s,a)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const r=this.a,s=this.b,a=this.c;let l,u;us.subVectors(s,r),hs.subVectors(a,r),gc.subVectors(t,r);const h=us.dot(gc),d=hs.dot(gc);if(h<=0&&d<=0)return e.copy(r);vc.subVectors(t,s);const p=us.dot(vc),m=hs.dot(vc);if(p>=0&&m<=p)return e.copy(s);const _=h*m-p*d;if(_<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(r).addScaledVector(us,l);xc.subVectors(t,a);const x=us.dot(xc),M=hs.dot(xc);if(M>=0&&x<=M)return e.copy(a);const E=x*d-h*M;if(E<=0&&d>=0&&M<=0)return u=d/(d-M),e.copy(r).addScaledVector(hs,u);const g=p*M-x*m;if(g<=0&&m-p>=0&&x-M>=0)return xd.subVectors(a,s),u=(m-p)/(m-p+(x-M)),e.copy(s).addScaledVector(xd,u);const y=1/(g+E+_);return l=E*y,u=_*y,e.copy(r).addScaledVector(us,l).addScaledVector(hs,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},da={h:0,s:0,l:0};function Ec(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class xe{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,r,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=r,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,r,s=Ee.workingColorSpace){if(t=Wy(t,1),e=mn(e,0,1),r=mn(r,0,1),e===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+e):r+e-r*e,l=2*r-a;this.r=Ec(l,a,t+1/3),this.g=Ec(l,a,t),this.b=Ec(l,a,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Gn){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const l=s[1],u=s[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){const r=Xm[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=ac(t.r),this.g=ac(t.g),this.b=ac(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Ee.fromWorkingColorSpace(sn.copy(this),t),Math.round(mn(sn.r*255,0,255))*65536+Math.round(mn(sn.g*255,0,255))*256+Math.round(mn(sn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(sn.copy(this),e);const r=sn.r,s=sn.g,a=sn.b,l=Math.max(r,s,a),u=Math.min(r,s,a);let h,d;const p=(u+l)/2;if(u===l)h=0,d=0;else{const m=l-u;switch(d=p<=.5?m/(l+u):m/(2-l-u),l){case r:h=(s-a)/m+(s<a?6:0);break;case s:h=(a-r)/m+2;break;case a:h=(r-s)/m+4;break}h/=6}return t.h=h,t.s=d,t.l=p,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Gn){Ee.fromWorkingColorSpace(sn.copy(this),t);const e=sn.r,r=sn.g,s=sn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(t,e,r){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+e,tr.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(tr),t.getHSL(da);const r=sc(tr.h,da.h,e),s=sc(tr.s,da.s,e),a=sc(tr.l,da.l,e);return this.setHSL(r,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,r=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*s,this.g=a[1]*e+a[4]*r+a[7]*s,this.b=a[2]*e+a[5]*r+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new xe;xe.NAMES=Xm;let cM=0;class Oo extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=zr,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=tu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(r):s&&s.isVector3&&r&&r.isVector3?s.copy(r):this[e]=r}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(r.blending=this.blending),this.side!==hr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qc&&(r.blendSrc=this.blendSrc),this.blendDst!==tu&&(r.blendDst=this.blendDst),this.blendEquation!==Rr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function s(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}if(e){const a=s(t.textures),l=s(t.images);a.length>0&&(r.textures=a),l.length>0&&(r.images=l)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let r=null;if(e!==null){const s=e.length;r=new Array(s);for(let a=0;a!==s;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zm extends Oo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Pm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new nt,pa=new ce;class Cn{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=od,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[r+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=to(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=vn(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=to(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=to(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=to(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=to(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this}setXYZW(t,e,r,s,a){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),r=vn(r,this.array),s=vn(s,this.array),a=vn(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==od&&(t.usage=this.usage),t}}class qm extends Cn{constructor(t,e,r){super(new Uint16Array(t),e,r)}}class Ym extends Cn{constructor(t,e,r){super(new Uint32Array(t),e,r)}}class kr extends Cn{constructor(t,e,r){super(new Float32Array(t),e,r)}}let uM=0;const Dn=new Ue,Tc=new Sn,fs=new nt,An=new No,so=new No,Ye=new nt;class Vi extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hm(t)?Ym:qm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new ae().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,r){return Dn.makeTranslation(t,e,r),this.applyMatrix4(Dn),this}scale(t,e,r){return Dn.makeScale(t,e,r),this.applyMatrix4(Dn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];e.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new kr(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new No);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){const a=e[r];An.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ml);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){const r=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){const u=e[a];so.setFromBufferAttribute(u),this.morphTargetsRelative?(Ye.addVectors(An.min,so.min),An.expandByPoint(Ye),Ye.addVectors(An.max,so.max),An.expandByPoint(Ye)):(An.expandByPoint(so.min),An.expandByPoint(so.max))}An.getCenter(r);let s=0;for(let a=0,l=t.count;a<l;a++)Ye.fromBufferAttribute(t,a),s=Math.max(s,r.distanceToSquared(Ye));if(e)for(let a=0,l=e.length;a<l;a++){const u=e[a],h=this.morphTargetsRelative;for(let d=0,p=u.count;d<p;d++)Ye.fromBufferAttribute(u,d),h&&(fs.fromBufferAttribute(t,d),Ye.add(fs)),s=Math.max(s,r.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*r.count),4));const l=this.getAttribute("tangent"),u=[],h=[];for(let j=0;j<r.count;j++)u[j]=new nt,h[j]=new nt;const d=new nt,p=new nt,m=new nt,_=new ce,x=new ce,M=new ce,E=new nt,g=new nt;function y(j,bt,T){d.fromBufferAttribute(r,j),p.fromBufferAttribute(r,bt),m.fromBufferAttribute(r,T),_.fromBufferAttribute(a,j),x.fromBufferAttribute(a,bt),M.fromBufferAttribute(a,T),p.sub(d),m.sub(d),x.sub(_),M.sub(_);const C=1/(x.x*M.y-M.x*x.y);isFinite(C)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(m,-x.y).multiplyScalar(C),g.copy(m).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(C),u[j].add(E),u[bt].add(E),u[T].add(E),h[j].add(g),h[bt].add(g),h[T].add(g))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let j=0,bt=N.length;j<bt;++j){const T=N[j],C=T.start,tt=T.count;for(let it=C,dt=C+tt;it<dt;it+=3)y(t.getX(it+0),t.getX(it+1),t.getX(it+2))}const P=new nt,D=new nt,X=new nt,z=new nt;function U(j){X.fromBufferAttribute(s,j),z.copy(X);const bt=u[j];P.copy(bt),P.sub(X.multiplyScalar(X.dot(bt))).normalize(),D.crossVectors(z,bt);const C=D.dot(h[j])<0?-1:1;l.setXYZW(j,P.x,P.y,P.z,C)}for(let j=0,bt=N.length;j<bt;++j){const T=N[j],C=T.start,tt=T.count;for(let it=C,dt=C+tt;it<dt;it+=3)U(t.getX(it+0)),U(t.getX(it+1)),U(t.getX(it+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let _=0,x=r.count;_<x;_++)r.setXYZ(_,0,0,0);const s=new nt,a=new nt,l=new nt,u=new nt,h=new nt,d=new nt,p=new nt,m=new nt;if(t)for(let _=0,x=t.count;_<x;_+=3){const M=t.getX(_+0),E=t.getX(_+1),g=t.getX(_+2);s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,E),l.fromBufferAttribute(e,g),p.subVectors(l,a),m.subVectors(s,a),p.cross(m),u.fromBufferAttribute(r,M),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,g),u.add(p),h.add(p),d.add(p),r.setXYZ(M,u.x,u.y,u.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(g,d.x,d.y,d.z)}else for(let _=0,x=e.count;_<x;_+=3)s.fromBufferAttribute(e,_+0),a.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),p.subVectors(l,a),m.subVectors(s,a),p.cross(m),r.setXYZ(_+0,p.x,p.y,p.z),r.setXYZ(_+1,p.x,p.y,p.z),r.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(u,h){const d=u.array,p=u.itemSize,m=u.normalized,_=new d.constructor(h.length*p);let x=0,M=0;for(let E=0,g=h.length;E<g;E++){u.isInterleavedBufferAttribute?x=h[E]*u.data.stride+u.offset:x=h[E]*p;for(let y=0;y<p;y++)_[M++]=d[x++]}return new Cn(_,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vi,r=this.index.array,s=this.attributes;for(const u in s){const h=s[u],d=t(h,r);e.setAttribute(u,d)}const a=this.morphAttributes;for(const u in a){const h=[],d=a[u];for(let p=0,m=d.length;p<m;p++){const _=d[p],x=t(_,r);h.push(x)}e.morphAttributes[u]=h}e.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let u=0,h=l.length;u<h;u++){const d=l[u];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(t[d]=h[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const r=this.attributes;for(const h in r){const d=r[h];t.data.attributes[h]=d.toJSON(t.data)}const s={};let a=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],p=[];for(let m=0,_=d.length;m<_;m++){const x=d[m];p.push(x.toJSON(t.data))}p.length>0&&(s[h]=p,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));const u=this.boundingSphere;return u!==null&&(t.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(e));const s=t.attributes;for(const d in s){const p=s[d];this.setAttribute(d,p.clone(e))}const a=t.morphAttributes;for(const d in a){const p=[],m=a[d];for(let _=0,x=m.length;_<x;_++)p.push(m[_].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;const l=t.groups;for(let d=0,p=l.length;d<p;d++){const m=l[d];this.addGroup(m.start,m.count,m.materialIndex)}const u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yd=new Ue,Er=new vh,ma=new ml,Md=new nt,_a=new nt,ga=new nt,va=new nt,bc=new nt,xa=new nt,Sd=new nt,ya=new nt;class Fi extends Sn{constructor(t=new Vi,e=new Zm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){const s=e[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=s.length;a<l;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(t,e){const r=this.geometry,s=r.attributes.position,a=r.morphAttributes.position,l=r.morphTargetsRelative;e.fromBufferAttribute(s,t);const u=this.morphTargetInfluences;if(a&&u){xa.set(0,0,0);for(let h=0,d=a.length;h<d;h++){const p=u[h],m=a[h];p!==0&&(bc.fromBufferAttribute(m,t),l?xa.addScaledVector(bc,p):xa.addScaledVector(bc.sub(e),p))}e.add(xa)}return e}raycast(t,e){const r=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ma.copy(r.boundingSphere),ma.applyMatrix4(a),Er.copy(t.ray).recast(t.near),!(ma.containsPoint(Er.origin)===!1&&(Er.intersectSphere(ma,Md)===null||Er.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(yd.copy(a).invert(),Er.copy(t.ray).applyMatrix4(yd),!(r.boundingBox!==null&&Er.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,r){let s;const a=this.geometry,l=this.material,u=a.index,h=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,m=a.attributes.normal,_=a.groups,x=a.drawRange;if(u!==null)if(Array.isArray(l))for(let M=0,E=_.length;M<E;M++){const g=_[M],y=l[g.materialIndex],N=Math.max(g.start,x.start),P=Math.min(u.count,Math.min(g.start+g.count,x.start+x.count));for(let D=N,X=P;D<X;D+=3){const z=u.getX(D),U=u.getX(D+1),j=u.getX(D+2);s=Ma(this,y,t,r,d,p,m,z,U,j),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const M=Math.max(0,x.start),E=Math.min(u.count,x.start+x.count);for(let g=M,y=E;g<y;g+=3){const N=u.getX(g),P=u.getX(g+1),D=u.getX(g+2);s=Ma(this,l,t,r,d,p,m,N,P,D),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(l))for(let M=0,E=_.length;M<E;M++){const g=_[M],y=l[g.materialIndex],N=Math.max(g.start,x.start),P=Math.min(h.count,Math.min(g.start+g.count,x.start+x.count));for(let D=N,X=P;D<X;D+=3){const z=D,U=D+1,j=D+2;s=Ma(this,y,t,r,d,p,m,z,U,j),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const M=Math.max(0,x.start),E=Math.min(h.count,x.start+x.count);for(let g=M,y=E;g<y;g+=3){const N=g,P=g+1,D=g+2;s=Ma(this,l,t,r,d,p,m,N,P,D),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function hM(n,t,e,r,s,a,l,u){let h;if(t.side===yn?h=r.intersectTriangle(l,a,s,!0,u):h=r.intersectTriangle(s,a,l,t.side===hr,u),h===null)return null;ya.copy(u),ya.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(ya);return d<e.near||d>e.far?null:{distance:d,point:ya.clone(),object:n}}function Ma(n,t,e,r,s,a,l,u,h,d){n.getVertexPosition(u,_a),n.getVertexPosition(h,ga),n.getVertexPosition(d,va);const p=hM(n,t,e,r,_a,ga,va,Sd);if(p){const m=new nt;Xn.getBarycoord(Sd,_a,ga,va,m),s&&(p.uv=Xn.getInterpolatedAttribute(s,u,h,d,m,new ce)),a&&(p.uv1=Xn.getInterpolatedAttribute(a,u,h,d,m,new ce)),l&&(p.normal=Xn.getInterpolatedAttribute(l,u,h,d,m,new nt),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const _={a:u,b:h,c:d,normal:new nt,materialIndex:0};Xn.getNormal(_a,ga,va,_.normal),p.face=_,p.barycoord=m}return p}class Uo extends Vi{constructor(t=1,e=1,r=1,s=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:s,heightSegments:a,depthSegments:l};const u=this;s=Math.floor(s),a=Math.floor(a),l=Math.floor(l);const h=[],d=[],p=[],m=[];let _=0,x=0;M("z","y","x",-1,-1,r,e,t,l,a,0),M("z","y","x",1,-1,r,e,-t,l,a,1),M("x","z","y",1,1,t,r,e,s,l,2),M("x","z","y",1,-1,t,r,-e,s,l,3),M("x","y","z",1,-1,t,e,r,s,a,4),M("x","y","z",-1,-1,t,e,-r,s,a,5),this.setIndex(h),this.setAttribute("position",new kr(d,3)),this.setAttribute("normal",new kr(p,3)),this.setAttribute("uv",new kr(m,2));function M(E,g,y,N,P,D,X,z,U,j,bt){const T=D/U,C=X/j,tt=D/2,it=X/2,dt=z/2,xt=U+1,W=j+1;let rt=0,k=0;const Dt=new nt;for(let mt=0;mt<W;mt++){const wt=mt*C-it;for(let Ht=0;Ht<xt;Ht++){const Wt=Ht*T-tt;Dt[E]=Wt*N,Dt[g]=wt*P,Dt[y]=dt,d.push(Dt.x,Dt.y,Dt.z),Dt[E]=0,Dt[g]=0,Dt[y]=z>0?1:-1,p.push(Dt.x,Dt.y,Dt.z),m.push(Ht/U),m.push(1-mt/j),rt+=1}}for(let mt=0;mt<j;mt++)for(let wt=0;wt<U;wt++){const Ht=_+wt+xt*mt,Wt=_+wt+xt*(mt+1),at=_+(wt+1)+xt*(mt+1),ht=_+(wt+1)+xt*mt;h.push(Ht,Wt,ht),h.push(Wt,at,ht),k+=6}u.addGroup(x,k,bt),x+=k,_+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(n){const t={};for(const e in n){t[e]={};for(const r in n[e]){const s=n[e][r];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=s.clone():Array.isArray(s)?t[e][r]=s.slice():t[e][r]=s}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const r=Ns(n[e]);for(const s in r)t[s]=r[s]}return t}function fM(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Km(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const dM={clone:Ns,merge:fn};var pM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Oo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pM,this.fragmentShader=mM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=fM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const r={};for(const s in this.extensions)this.extensions[s]===!0&&(r[s]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}}class jm extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new nt,Ed=new ce,Td=new ce;class Nn extends jm{constructor(t=50,e=1,r=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bu*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,Td),e.subVectors(Td,Ed)}setViewOffset(t,e,r,s,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ba*.5*this.fov)/this.zoom,r=2*e,s=this.aspect*r,a=-.5*s;const l=this.view;if(this.view!==null&&this.view.enabled){const h=l.fullWidth,d=l.fullHeight;a+=l.offsetX*s/h,e-=l.offsetY*r/d,s*=l.width/h,r*=l.height/d}const u=this.filmOffset;u!==0&&(a+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-r,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class _M extends Sn{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(ds,ps,t,e);s.layers=this.layers,this.add(s);const a=new Nn(ds,ps,t,e);a.layers=this.layers,this.add(a);const l=new Nn(ds,ps,t,e);l.layers=this.layers,this.add(l);const u=new Nn(ds,ps,t,e);u.layers=this.layers,this.add(u);const h=new Nn(ds,ps,t,e);h.layers=this.layers,this.add(h);const d=new Nn(ds,ps,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[r,s,a,l,u,h]=e;for(const d of e)this.remove(d);if(t===Ui)r.up.set(0,1,0),r.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Qa)r.up.set(0,-1,0),r.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,l,u,h,d,p]=this.children,m=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,s),t.render(e,a),t.setRenderTarget(r,1,s),t.render(e,l),t.setRenderTarget(r,2,s),t.render(e,u),t.setRenderTarget(r,3,s),t.render(e,h),t.setRenderTarget(r,4,s),t.render(e,d),r.texture.generateMipmaps=E,t.setRenderTarget(r,5,s),t.render(e,p),t.setRenderTarget(m,_,x),t.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class $m extends Mn{constructor(t,e,r,s,a,l,u,h,d,p){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,r,s,a,l,u,h,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gM extends Vr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},s=[r,r,r,r,r,r];this.texture=new $m(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Uo(5,5,5),a=new Hi({name:"CubemapFromEquirect",uniforms:Ns(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:yn,blending:lr});a.uniforms.tEquirect.value=e;const l=new Fi(s,a),u=e.minFilter;return e.minFilter===Nr&&(e.minFilter=Wn),new _M(1,10,this).update(t,l),e.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(t,e,r,s){const a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,r,s);t.setRenderTarget(a)}}const wc=new nt,vM=new nt,xM=new ae;class sr{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,s){return this.normal.set(t,e,r),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){const s=wc.subVectors(r,e).cross(vM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const r=t.delta(wc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const r=e||xM.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new ml,Sa=new nt;class Jm{constructor(t=new sr,e=new sr,r=new sr,s=new sr,a=new sr,l=new sr){this.planes=[t,e,r,s,a,l]}set(t,e,r,s,a,l){const u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(r),u[3].copy(s),u[4].copy(a),u[5].copy(l),this}copy(t){const e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Ui){const r=this.planes,s=t.elements,a=s[0],l=s[1],u=s[2],h=s[3],d=s[4],p=s[5],m=s[6],_=s[7],x=s[8],M=s[9],E=s[10],g=s[11],y=s[12],N=s[13],P=s[14],D=s[15];if(r[0].setComponents(h-a,_-d,g-x,D-y).normalize(),r[1].setComponents(h+a,_+d,g+x,D+y).normalize(),r[2].setComponents(h+l,_+p,g+M,D+N).normalize(),r[3].setComponents(h-l,_-p,g-M,D-N).normalize(),r[4].setComponents(h-u,_-m,g-E,D-P).normalize(),e===Ui)r[5].setComponents(h+u,_+m,g+E,D+P).normalize();else if(e===Qa)r[5].setComponents(u,m,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){const e=this.planes,r=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let r=0;r<6;r++){const s=e[r];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qm(){let n=null,t=!1,e=null,r=null;function s(a,l){e(a,l),r=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(r=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function yM(n){const t=new WeakMap;function e(u,h){const d=u.array,p=u.usage,m=d.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,d,p),u.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)u.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,h,d){const p=h.array,m=h.updateRanges;if(n.bindBuffer(d,u),m.length===0)n.bufferSubData(d,0,p);else{m.sort((x,M)=>x.start-M.start);let _=0;for(let x=1;x<m.length;x++){const M=m[_],E=m[x];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++_,m[_]=E)}m.length=_+1;for(let x=0,M=m.length;x<M;x++){const E=m[x];n.bufferSubData(d,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=t.get(u);h&&(n.deleteBuffer(h.buffer),t.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=t.get(u);(!p||p.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const d=t.get(u);if(d===void 0)t.set(u,e(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,u,h),d.version=u.version}}return{get:s,remove:a,update:l}}class _l extends Vi{constructor(t=1,e=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:s};const a=t/2,l=e/2,u=Math.floor(r),h=Math.floor(s),d=u+1,p=h+1,m=t/u,_=e/h,x=[],M=[],E=[],g=[];for(let y=0;y<p;y++){const N=y*_-l;for(let P=0;P<d;P++){const D=P*m-a;M.push(D,-N,0),E.push(0,0,1),g.push(P/u),g.push(1-y/h)}}for(let y=0;y<h;y++)for(let N=0;N<u;N++){const P=N+d*y,D=N+d*(y+1),X=N+1+d*(y+1),z=N+1+d*y;x.push(P,D,z),x.push(D,X,z)}this.setIndex(x),this.setAttribute("position",new kr(M,3)),this.setAttribute("normal",new kr(E,3)),this.setAttribute("uv",new kr(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.width,t.height,t.widthSegments,t.heightSegments)}}var MM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,SM=`#ifdef USE_ALPHAHASH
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
#endif`,EM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AM=`#ifdef USE_AOMAP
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
#endif`,PM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CM=`#ifdef USE_BATCHING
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
#endif`,RM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NM=`#ifdef USE_IRIDESCENCE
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
#endif`,OM=`#ifdef USE_BUMPMAP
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
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,HM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,GM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,WM=`#define PI 3.141592653589793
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
} // validated`,XM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ZM=`vec3 transformedNormal = objectNormal;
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
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$M="gl_FragColor = linearToOutputTexel( gl_FragColor );",JM=`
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
}`,QM=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fS=`uniform bool receiveShadow;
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
#endif`,dS=`#ifdef USE_ENVMAP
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
#endif`,pS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_S=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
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
#endif`,xS=`struct PhysicalMaterial {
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
}`,yS=`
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RS=`#if defined( USE_POINTS_UV )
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
#endif`,LS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,FS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VS=`#ifdef USE_NORMALMAP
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
#endif`,WS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$S=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sE=`float getShadowMask() {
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
}`,oE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aE=`#ifdef USE_SKINNING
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
#endif`,lE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cE=`#ifdef USE_SKINNING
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
#endif`,uE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pE=`#ifdef USE_TRANSMISSION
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
#endif`,mE=`#ifdef USE_TRANSMISSION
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
#endif`,_E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ME=`uniform sampler2D t2D;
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
}`,SE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wE=`#include <common>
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
}`,AE=`#if DEPTH_PACKING == 3200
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
}`,PE=`#define DISTANCE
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
}`,CE=`#define DISTANCE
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
}`,RE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IE=`uniform float scale;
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
}`,DE=`uniform vec3 diffuse;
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
}`,NE=`#include <common>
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
}`,OE=`uniform vec3 diffuse;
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
}`,UE=`#define LAMBERT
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
}`,FE=`#define LAMBERT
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
}`,BE=`#define MATCAP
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
}`,zE=`#define MATCAP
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
}`,kE=`#define NORMAL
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
}`,HE=`#define NORMAL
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
}`,GE=`#define PHONG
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
}`,VE=`#define PHONG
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
}`,WE=`#define STANDARD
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
}`,XE=`#define STANDARD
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
}`,ZE=`#define TOON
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
}`,qE=`#define TOON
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
}`,YE=`uniform float size;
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
}`,KE=`uniform vec3 diffuse;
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
}`,jE=`#include <common>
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
}`,$E=`uniform vec3 color;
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
}`,JE=`uniform float rotation;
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
}`,QE=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:MM,alphahash_pars_fragment:SM,alphamap_fragment:EM,alphamap_pars_fragment:TM,alphatest_fragment:bM,alphatest_pars_fragment:wM,aomap_fragment:AM,aomap_pars_fragment:PM,batching_pars_vertex:CM,batching_vertex:RM,begin_vertex:LM,beginnormal_vertex:IM,bsdfs:DM,iridescence_fragment:NM,bumpmap_pars_fragment:OM,clipping_planes_fragment:UM,clipping_planes_pars_fragment:FM,clipping_planes_pars_vertex:BM,clipping_planes_vertex:zM,color_fragment:kM,color_pars_fragment:HM,color_pars_vertex:GM,color_vertex:VM,common:WM,cube_uv_reflection_fragment:XM,defaultnormal_vertex:ZM,displacementmap_pars_vertex:qM,displacementmap_vertex:YM,emissivemap_fragment:KM,emissivemap_pars_fragment:jM,colorspace_fragment:$M,colorspace_pars_fragment:JM,envmap_fragment:QM,envmap_common_pars_fragment:tS,envmap_pars_fragment:eS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:dS,envmap_vertex:iS,fog_vertex:rS,fog_pars_vertex:sS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:uS,lights_lambert_pars_fragment:hS,lights_pars_begin:fS,lights_toon_fragment:pS,lights_toon_pars_fragment:mS,lights_phong_fragment:_S,lights_phong_pars_fragment:gS,lights_physical_fragment:vS,lights_physical_pars_fragment:xS,lights_fragment_begin:yS,lights_fragment_maps:MS,lights_fragment_end:SS,logdepthbuf_fragment:ES,logdepthbuf_pars_fragment:TS,logdepthbuf_pars_vertex:bS,logdepthbuf_vertex:wS,map_fragment:AS,map_pars_fragment:PS,map_particle_fragment:CS,map_particle_pars_fragment:RS,metalnessmap_fragment:LS,metalnessmap_pars_fragment:IS,morphinstance_vertex:DS,morphcolor_vertex:NS,morphnormal_vertex:OS,morphtarget_pars_vertex:US,morphtarget_vertex:FS,normal_fragment_begin:BS,normal_fragment_maps:zS,normal_pars_fragment:kS,normal_pars_vertex:HS,normal_vertex:GS,normalmap_pars_fragment:VS,clearcoat_normal_fragment_begin:WS,clearcoat_normal_fragment_maps:XS,clearcoat_pars_fragment:ZS,iridescence_pars_fragment:qS,opaque_fragment:YS,packing:KS,premultiplied_alpha_fragment:jS,project_vertex:$S,dithering_fragment:JS,dithering_pars_fragment:QS,roughnessmap_fragment:tE,roughnessmap_pars_fragment:eE,shadowmap_pars_fragment:nE,shadowmap_pars_vertex:iE,shadowmap_vertex:rE,shadowmask_pars_fragment:sE,skinbase_vertex:oE,skinning_pars_vertex:aE,skinning_vertex:lE,skinnormal_vertex:cE,specularmap_fragment:uE,specularmap_pars_fragment:hE,tonemapping_fragment:fE,tonemapping_pars_fragment:dE,transmission_fragment:pE,transmission_pars_fragment:mE,uv_pars_fragment:_E,uv_pars_vertex:gE,uv_vertex:vE,worldpos_vertex:xE,background_vert:yE,background_frag:ME,backgroundCube_vert:SE,backgroundCube_frag:EE,cube_vert:TE,cube_frag:bE,depth_vert:wE,depth_frag:AE,distanceRGBA_vert:PE,distanceRGBA_frag:CE,equirect_vert:RE,equirect_frag:LE,linedashed_vert:IE,linedashed_frag:DE,meshbasic_vert:NE,meshbasic_frag:OE,meshlambert_vert:UE,meshlambert_frag:FE,meshmatcap_vert:BE,meshmatcap_frag:zE,meshnormal_vert:kE,meshnormal_frag:HE,meshphong_vert:GE,meshphong_frag:VE,meshphysical_vert:WE,meshphysical_frag:XE,meshtoon_vert:ZE,meshtoon_frag:qE,points_vert:YE,points_frag:KE,shadow_vert:jE,shadow_frag:$E,sprite_vert:JE,sprite_frag:QE},Ot={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ci={basic:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Ot.points,Ot.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Ot.common,Ot.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Ot.sprite,Ot.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:fn([Ot.common,Ot.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:fn([Ot.lights,Ot.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ci.physical={uniforms:fn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const Ea={r:0,b:0,g:0},br=new ki,tT=new Ue;function eT(n,t,e,r,s,a,l){const u=new xe(0);let h=a===!0?0:1,d,p,m=null,_=0,x=null;function M(N){let P=N.isScene===!0?N.background:null;return P&&P.isTexture&&(P=(N.backgroundBlurriness>0?e:t).get(P)),P}function E(N){let P=!1;const D=M(N);D===null?y(u,h):D&&D.isColor&&(y(D,1),P=!0);const X=n.xr.getEnvironmentBlendMode();X==="additive"?r.buffers.color.setClear(0,0,0,1,l):X==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,l),(n.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(N,P){const D=M(P);D&&(D.isCubeTexture||D.mapping===dl)?(p===void 0&&(p=new Fi(new Uo(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Ns(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(X,z,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),br.copy(P.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),p.material.uniforms.envMap.value=D,p.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(tT.makeRotationFromEuler(br)),p.material.toneMapped=Ee.getTransfer(D.colorSpace)!==Le,(m!==D||_!==D.version||x!==n.toneMapping)&&(p.material.needsUpdate=!0,m=D,_=D.version,x=n.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):D&&D.isTexture&&(d===void 0&&(d=new Fi(new _l(2,2),new Hi({name:"BackgroundMaterial",uniforms:Ns(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=D,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.toneMapped=Ee.getTransfer(D.colorSpace)!==Le,D.matrixAutoUpdate===!0&&D.updateMatrix(),d.material.uniforms.uvTransform.value.copy(D.matrix),(m!==D||_!==D.version||x!==n.toneMapping)&&(d.material.needsUpdate=!0,m=D,_=D.version,x=n.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function y(N,P){N.getRGB(Ea,Km(n)),r.buffers.color.setClear(Ea.r,Ea.g,Ea.b,P,l)}return{getClearColor:function(){return u},setClearColor:function(N,P=1){u.set(N),h=P,y(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,y(u,h)},render:E,addToRenderList:g}}function nT(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},s=_(null);let a=s,l=!1;function u(T,C,tt,it,dt){let xt=!1;const W=m(it,tt,C);a!==W&&(a=W,d(a.object)),xt=x(T,it,tt,dt),xt&&M(T,it,tt,dt),dt!==null&&t.update(dt,n.ELEMENT_ARRAY_BUFFER),(xt||l)&&(l=!1,D(T,C,tt,it),dt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function h(){return n.createVertexArray()}function d(T){return n.bindVertexArray(T)}function p(T){return n.deleteVertexArray(T)}function m(T,C,tt){const it=tt.wireframe===!0;let dt=r[T.id];dt===void 0&&(dt={},r[T.id]=dt);let xt=dt[C.id];xt===void 0&&(xt={},dt[C.id]=xt);let W=xt[it];return W===void 0&&(W=_(h()),xt[it]=W),W}function _(T){const C=[],tt=[],it=[];for(let dt=0;dt<e;dt++)C[dt]=0,tt[dt]=0,it[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:tt,attributeDivisors:it,object:T,attributes:{},index:null}}function x(T,C,tt,it){const dt=a.attributes,xt=C.attributes;let W=0;const rt=tt.getAttributes();for(const k in rt)if(rt[k].location>=0){const mt=dt[k];let wt=xt[k];if(wt===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(wt=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(wt=T.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;W++}return a.attributesNum!==W||a.index!==it}function M(T,C,tt,it){const dt={},xt=C.attributes;let W=0;const rt=tt.getAttributes();for(const k in rt)if(rt[k].location>=0){let mt=xt[k];mt===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(mt=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(mt=T.instanceColor));const wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),dt[k]=wt,W++}a.attributes=dt,a.attributesNum=W,a.index=it}function E(){const T=a.newAttributes;for(let C=0,tt=T.length;C<tt;C++)T[C]=0}function g(T){y(T,0)}function y(T,C){const tt=a.newAttributes,it=a.enabledAttributes,dt=a.attributeDivisors;tt[T]=1,it[T]===0&&(n.enableVertexAttribArray(T),it[T]=1),dt[T]!==C&&(n.vertexAttribDivisor(T,C),dt[T]=C)}function N(){const T=a.newAttributes,C=a.enabledAttributes;for(let tt=0,it=C.length;tt<it;tt++)C[tt]!==T[tt]&&(n.disableVertexAttribArray(tt),C[tt]=0)}function P(T,C,tt,it,dt,xt,W){W===!0?n.vertexAttribIPointer(T,C,tt,dt,xt):n.vertexAttribPointer(T,C,tt,it,dt,xt)}function D(T,C,tt,it){E();const dt=it.attributes,xt=tt.getAttributes(),W=C.defaultAttributeValues;for(const rt in xt){const k=xt[rt];if(k.location>=0){let Dt=dt[rt];if(Dt===void 0&&(rt==="instanceMatrix"&&T.instanceMatrix&&(Dt=T.instanceMatrix),rt==="instanceColor"&&T.instanceColor&&(Dt=T.instanceColor)),Dt!==void 0){const mt=Dt.normalized,wt=Dt.itemSize,Ht=t.get(Dt);if(Ht===void 0)continue;const Wt=Ht.buffer,at=Ht.type,ht=Ht.bytesPerElement,vt=at===n.INT||at===n.UNSIGNED_INT||Dt.gpuType===hh;if(Dt.isInterleavedBufferAttribute){const H=Dt.data,gt=H.stride,$=Dt.offset;if(H.isInstancedInterleavedBuffer){for(let Tt=0;Tt<k.locationSize;Tt++)y(k.location+Tt,H.meshPerAttribute);T.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Tt=0;Tt<k.locationSize;Tt++)g(k.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let Tt=0;Tt<k.locationSize;Tt++)P(k.location+Tt,wt/k.locationSize,at,mt,gt*ht,($+wt/k.locationSize*Tt)*ht,vt)}else{if(Dt.isInstancedBufferAttribute){for(let H=0;H<k.locationSize;H++)y(k.location+H,Dt.meshPerAttribute);T.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let H=0;H<k.locationSize;H++)g(k.location+H);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let H=0;H<k.locationSize;H++)P(k.location+H,wt/k.locationSize,at,mt,wt*ht,wt/k.locationSize*H*ht,vt)}}else if(W!==void 0){const mt=W[rt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(k.location,mt);break;case 3:n.vertexAttrib3fv(k.location,mt);break;case 4:n.vertexAttrib4fv(k.location,mt);break;default:n.vertexAttrib1fv(k.location,mt)}}}}N()}function X(){j();for(const T in r){const C=r[T];for(const tt in C){const it=C[tt];for(const dt in it)p(it[dt].object),delete it[dt];delete C[tt]}delete r[T]}}function z(T){if(r[T.id]===void 0)return;const C=r[T.id];for(const tt in C){const it=C[tt];for(const dt in it)p(it[dt].object),delete it[dt];delete C[tt]}delete r[T.id]}function U(T){for(const C in r){const tt=r[C];if(tt[T.id]===void 0)continue;const it=tt[T.id];for(const dt in it)p(it[dt].object),delete it[dt];delete tt[T.id]}}function j(){bt(),l=!0,a!==s&&(a=s,d(a.object))}function bt(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:j,resetDefaultState:bt,dispose:X,releaseStatesOfGeometry:z,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:g,disableUnusedAttributes:N}}function iT(n,t,e){let r;function s(d){r=d}function a(d,p){n.drawArrays(r,d,p),e.update(p,r,1)}function l(d,p,m){m!==0&&(n.drawArraysInstanced(r,d,p,m),e.update(p,r,m))}function u(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,p,0,m);let x=0;for(let M=0;M<m;M++)x+=p[M];e.update(x,r,1)}function h(d,p,m,_){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<d.length;M++)l(d[M],p[M],_[M]);else{x.multiDrawArraysInstancedWEBGL(r,d,0,p,0,_,0,m);let M=0;for(let E=0;E<m;E++)M+=p[E];for(let E=0;E<_.length;E++)e.update(M,r,_[E])}}this.setMode=s,this.render=a,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rT(n,t,e,r){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(U){return!(U!==Yn&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const j=U===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==zi&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Oi&&!j)}function h(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const p=h(d);p!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);const m=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(_===!0){const U=t.get("EXT_clip_control");U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT)}const x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),N=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),D=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),X=M>0,z=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:u,precision:d,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:N,maxVaryings:P,maxFragmentUniforms:D,vertexTextures:X,maxSamples:z}}function sT(n){const t=this;let e=null,r=0,s=!1,a=!1;const l=new sr,u=new ae,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const x=m.length!==0||_||r!==0||s;return s=_,r=m.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,_){e=p(m,_,0)},this.setState=function(m,_,x){const M=m.clippingPlanes,E=m.clipIntersection,g=m.clipShadows,y=n.get(m);if(!s||M===null||M.length===0||a&&!g)a?p(null):d();else{const N=a?0:r,P=N*4;let D=y.clippingState||null;h.value=D,D=p(M,_,P,x);for(let X=0;X!==P;++X)D[X]=e[X];y.clippingState=D,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=N}};function d(){h.value!==e&&(h.value=e,h.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(m,_,x,M){const E=m!==null?m.length:0;let g=null;if(E!==0){if(g=h.value,M!==!0||g===null){const y=x+E*4,N=_.matrixWorldInverse;u.getNormalMatrix(N),(g===null||g.length<y)&&(g=new Float32Array(y));for(let P=0,D=x;P!==E;++P,D+=4)l.copy(m[P]).applyMatrix4(N,u),l.normal.toArray(g,D),g[D+3]=l.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}function oT(n){let t=new WeakMap;function e(l,u){return u===lu?l.mapping=Rs:u===cu&&(l.mapping=Ls),l}function r(l){if(l&&l.isTexture){const u=l.mapping;if(u===lu||u===cu)if(t.has(l)){const h=t.get(l).texture;return e(h,l.mapping)}else{const h=l.image;if(h&&h.height>0){const d=new gM(h.height);return d.fromEquirectangularTexture(n,l),t.set(l,d),l.addEventListener("dispose",s),e(d.texture,l.mapping)}else return null}}return l}function s(l){const u=l.target;u.removeEventListener("dispose",s);const h=t.get(u);h!==void 0&&(t.delete(u),h.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}class aT extends jm{constructor(t=-1,e=1,r=1,s=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=s,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,s,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=r-t,l=r+t,u=s+e,h=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xs=4,bd=[.125,.215,.35,.446,.526,.582],Lr=20,Ac=new aT,wd=new xe;let Pc=null,Cc=0,Rc=0,Lc=!1;const Pr=(1+Math.sqrt(5))/2,ms=1/Pr,Ad=[new nt(-Pr,ms,0),new nt(Pr,ms,0),new nt(-ms,0,Pr),new nt(ms,0,Pr),new nt(0,Pr,-ms),new nt(0,Pr,ms),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)];class Pd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,s=100){Pc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,r,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Cc,Rc),this._renderer.xr.enabled=Lc,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Io,format:Yn,colorSpace:fr,depthBuffer:!1},s=Cd(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(t,e,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lT(a)),this._blurMaterial=cT(a,t,e)}return s}_compileMaterial(t){const e=new Fi(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,r,s){const u=new Nn(90,1,e,r),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,_=p.toneMapping;p.getClearColor(wd),p.toneMapping=cr,p.autoClear=!1;const x=new Zm({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),M=new Fi(new Uo,x);let E=!1;const g=t.background;g?g.isColor&&(x.color.copy(g),t.background=null,E=!0):(x.color.copy(wd),E=!0);for(let y=0;y<6;y++){const N=y%3;N===0?(u.up.set(0,h[y],0),u.lookAt(d[y],0,0)):N===1?(u.up.set(0,0,h[y]),u.lookAt(0,d[y],0)):(u.up.set(0,h[y],0),u.lookAt(0,0,d[y]));const P=this._cubeSize;Ta(s,N*P,y>2?P:0,P,P),p.setRenderTarget(s),E&&p.render(M,u),p.render(t,u)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=_,p.autoClear=m,t.background=g}_textureToCubeUV(t,e){const r=this._renderer,s=t.mapping===Rs||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());const a=s?this._cubemapMaterial:this._equirectMaterial,l=new Fi(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=t;const h=this._cubeSize;Ta(e,0,0,3*h,2*h),r.setRenderTarget(e),r.render(l,Ac)}_applyPMREM(t){const e=this._renderer,r=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const l=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Ad[(s-a-1)%Ad.length];this._blur(t,a-1,a,l,u)}e.autoClear=r}_blur(t,e,r,s,a){const l=this._pingPongRenderTarget;this._halfBlur(t,l,e,r,s,"latitudinal",a),this._halfBlur(l,t,r,r,s,"longitudinal",a)}_halfBlur(t,e,r,s,a,l,u){const h=this._renderer,d=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new Fi(this._lodPlanes[s],d),_=d.uniforms,x=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*x):2*Math.PI/(2*Lr-1),E=a/M,g=isFinite(a)?1+Math.floor(p*E):Lr;g>Lr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Lr}`);const y=[];let N=0;for(let U=0;U<Lr;++U){const j=U/E,bt=Math.exp(-j*j/2);y.push(bt),U===0?N+=bt:U<g&&(N+=2*bt)}for(let U=0;U<y.length;U++)y[U]=y[U]/N;_.envMap.value=t.texture,_.samples.value=g,_.weights.value=y,_.latitudinal.value=l==="latitudinal",u&&(_.poleAxis.value=u);const{_lodMax:P}=this;_.dTheta.value=M,_.mipInt.value=P-r;const D=this._sizeLods[s],X=3*D*(s>P-xs?s-P+xs:0),z=4*(this._cubeSize-D);Ta(e,X,z,3*D,2*D),h.setRenderTarget(e),h.render(m,Ac)}}function lT(n){const t=[],e=[],r=[];let s=n;const a=n-xs+1+bd.length;for(let l=0;l<a;l++){const u=Math.pow(2,s);e.push(u);let h=1/u;l>n-xs?h=bd[l-n+xs-1]:l===0&&(h=0),r.push(h);const d=1/(u-2),p=-d,m=1+d,_=[p,p,m,p,m,m,p,p,m,m,p,m],x=6,M=6,E=3,g=2,y=1,N=new Float32Array(E*M*x),P=new Float32Array(g*M*x),D=new Float32Array(y*M*x);for(let z=0;z<x;z++){const U=z%3*2/3-1,j=z>2?0:-1,bt=[U,j,0,U+2/3,j,0,U+2/3,j+1,0,U,j,0,U+2/3,j+1,0,U,j+1,0];N.set(bt,E*M*z),P.set(_,g*M*z);const T=[z,z,z,z,z,z];D.set(T,y*M*z)}const X=new Vi;X.setAttribute("position",new Cn(N,E)),X.setAttribute("uv",new Cn(P,g)),X.setAttribute("faceIndex",new Cn(D,y)),t.push(X),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function Cd(n,t,e){const r=new Vr(n,t,e);return r.texture.mapping=dl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ta(n,t,e,r,s){n.viewport.set(t,e,r,s),n.scissor.set(t,e,r,s)}function cT(n,t,e){const r=new Float32Array(Lr),s=new nt(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Rd(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Ld(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function uT(n){let t=new WeakMap,e=null;function r(u){if(u&&u.isTexture){const h=u.mapping,d=h===lu||h===cu,p=h===Rs||h===Ls;if(d||p){let m=t.get(u);const _=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return e===null&&(e=new Pd(n)),m=d?e.fromEquirectangular(u,m):e.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return d&&x&&x.height>0||p&&x&&s(x)?(e===null&&(e=new Pd(n)),m=d?e.fromEquirectangular(u):e.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",a),m.texture):null}}}return u}function s(u){let h=0;const d=6;for(let p=0;p<d;p++)u[p]!==void 0&&h++;return h===d}function a(u){const h=u.target;h.removeEventListener("dispose",a);const d=t.get(h);d!==void 0&&(t.delete(h),d.dispose())}function l(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:l}}function hT(n){const t={};function e(r){if(t[r]!==void 0)return t[r];let s;switch(r){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(r)}return t[r]=s,s}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){const s=e(r);return s===null&&za("THREE.WebGLRenderer: "+r+" extension not supported."),s}}}function fT(n,t,e,r){const s={},a=new WeakMap;function l(m){const _=m.target;_.index!==null&&t.remove(_.index);for(const M in _.attributes)t.remove(_.attributes[M]);for(const M in _.morphAttributes){const E=_.morphAttributes[M];for(let g=0,y=E.length;g<y;g++)t.remove(E[g])}_.removeEventListener("dispose",l),delete s[_.id];const x=a.get(_);x&&(t.remove(x),a.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(m,_){return s[_.id]===!0||(_.addEventListener("dispose",l),s[_.id]=!0,e.memory.geometries++),_}function h(m){const _=m.attributes;for(const M in _)t.update(_[M],n.ARRAY_BUFFER);const x=m.morphAttributes;for(const M in x){const E=x[M];for(let g=0,y=E.length;g<y;g++)t.update(E[g],n.ARRAY_BUFFER)}}function d(m){const _=[],x=m.index,M=m.attributes.position;let E=0;if(x!==null){const N=x.array;E=x.version;for(let P=0,D=N.length;P<D;P+=3){const X=N[P+0],z=N[P+1],U=N[P+2];_.push(X,z,z,U,U,X)}}else if(M!==void 0){const N=M.array;E=M.version;for(let P=0,D=N.length/3-1;P<D;P+=3){const X=P+0,z=P+1,U=P+2;_.push(X,z,z,U,U,X)}}else return;const g=new(Hm(_)?Ym:qm)(_,1);g.version=E;const y=a.get(m);y&&t.remove(y),a.set(m,g)}function p(m){const _=a.get(m);if(_){const x=m.index;x!==null&&_.version<x.version&&d(m)}else d(m);return a.get(m)}return{get:u,update:h,getWireframeAttribute:p}}function dT(n,t,e){let r;function s(_){r=_}let a,l;function u(_){a=_.type,l=_.bytesPerElement}function h(_,x){n.drawElements(r,x,a,_*l),e.update(x,r,1)}function d(_,x,M){M!==0&&(n.drawElementsInstanced(r,x,a,_*l,M),e.update(x,r,M))}function p(_,x,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,_,0,M);let g=0;for(let y=0;y<M;y++)g+=x[y];e.update(g,r,1)}function m(_,x,M,E){if(M===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<_.length;y++)d(_[y]/l,x[y],E[y]);else{g.multiDrawElementsInstancedWEBGL(r,x,0,a,_,0,E,0,M);let y=0;for(let N=0;N<M;N++)y+=x[N];for(let N=0;N<E.length;N++)e.update(y,r,E[N])}}this.setMode=s,this.setIndex=u,this.render=h,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function pT(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,l,u){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=u*(a/3);break;case n.LINES:e.lines+=u*(a/2);break;case n.LINE_STRIP:e.lines+=u*(a-1);break;case n.LINE_LOOP:e.lines+=u*a;break;case n.POINTS:e.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:r}}function mT(n,t,e){const r=new WeakMap,s=new Oe;function a(l,u,h){const d=l.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,m=p!==void 0?p.length:0;let _=r.get(u);if(_===void 0||_.count!==m){let T=function(){j.dispose(),r.delete(u),u.removeEventListener("dispose",T)};var x=T;_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,g=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],N=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let D=0;M===!0&&(D=1),E===!0&&(D=2),g===!0&&(D=3);let X=u.attributes.position.count*D,z=1;X>t.maxTextureSize&&(z=Math.ceil(X/t.maxTextureSize),X=t.maxTextureSize);const U=new Float32Array(X*z*4*m),j=new Vm(U,X,z,m);j.type=Oi,j.needsUpdate=!0;const bt=D*4;for(let C=0;C<m;C++){const tt=y[C],it=N[C],dt=P[C],xt=X*z*4*C;for(let W=0;W<tt.count;W++){const rt=W*bt;M===!0&&(s.fromBufferAttribute(tt,W),U[xt+rt+0]=s.x,U[xt+rt+1]=s.y,U[xt+rt+2]=s.z,U[xt+rt+3]=0),E===!0&&(s.fromBufferAttribute(it,W),U[xt+rt+4]=s.x,U[xt+rt+5]=s.y,U[xt+rt+6]=s.z,U[xt+rt+7]=0),g===!0&&(s.fromBufferAttribute(dt,W),U[xt+rt+8]=s.x,U[xt+rt+9]=s.y,U[xt+rt+10]=s.z,U[xt+rt+11]=dt.itemSize===4?s.w:1)}}_={count:m,texture:j,size:new ce(X,z)},r.set(u,_),u.addEventListener("dispose",T)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let M=0;for(let g=0;g<d.length;g++)M+=d[g];const E=u.morphTargetsRelative?1:1-M;h.getUniforms().setValue(n,"morphTargetBaseInfluence",E),h.getUniforms().setValue(n,"morphTargetInfluences",d)}h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:a}}function _T(n,t,e,r){let s=new WeakMap;function a(h){const d=r.render.frame,p=h.geometry,m=t.get(h,p);if(s.get(m)!==d&&(t.update(m),s.set(m,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==d&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,d))),h.isSkinnedMesh){const _=h.skeleton;s.get(_)!==d&&(_.update(),s.set(_,d))}return m}function l(){s=new WeakMap}function u(h){const d=h.target;d.removeEventListener("dispose",u),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}class t_ extends Mn{constructor(t,e,r,s,a,l,u,h,d,p=Ts){if(p!==Ts&&p!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===Ts&&(r=Gr),r===void 0&&p===Ds&&(r=Is),super(null,s,a,l,u,h,p,r,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=u!==void 0?u:On,this.minFilter=h!==void 0?h:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const e_=new Mn,Id=new t_(1,1),n_=new Vm,i_=new eM,r_=new $m,Dd=[],Nd=[],Od=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Us(n,t,e){const r=n[0];if(r<=0||r>0)return n;const s=t*e;let a=Dd[s];if(a===void 0&&(a=new Float32Array(s),Dd[s]=a),t!==0){r.toArray(a,0);for(let l=1,u=0;l!==t;++l)u+=e,n[l].toArray(a,u)}return a}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,r=n.length;e<r;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,r=t.length;e<r;e++)n[e]=t[e]}function gl(n,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let r=0;r!==t;++r)e[r]=n.allocateTextureUnit();return e}function gT(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function xT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function yT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function MT(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,r))return;Fd.set(r),n.uniformMatrix2fv(this.addr,!1,Fd),Xe(e,r)}}function ST(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,r))return;Ud.set(r),n.uniformMatrix3fv(this.addr,!1,Ud),Xe(e,r)}}function ET(n,t){const e=this.cache,r=t.elements;if(r===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,r))return;Od.set(r),n.uniformMatrix4fv(this.addr,!1,Od),Xe(e,r)}}function TT(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function wT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function AT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function PT(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function CT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function RT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function LT(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function IT(n,t,e){const r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Id.compareFunction=km,a=Id):a=e_,e.setTexture2D(t||a,s)}function DT(n,t,e){const r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTexture3D(t||i_,s)}function NT(n,t,e){const r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTextureCube(t||r_,s)}function OT(n,t,e){const r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(n.uniform1i(this.addr,s),r[0]=s),e.setTexture2DArray(t||n_,s)}function UT(n){switch(n){case 5126:return gT;case 35664:return vT;case 35665:return xT;case 35666:return yT;case 35674:return MT;case 35675:return ST;case 35676:return ET;case 5124:case 35670:return TT;case 35667:case 35671:return bT;case 35668:case 35672:return wT;case 35669:case 35673:return AT;case 5125:return PT;case 36294:return CT;case 36295:return RT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return NT;case 36289:case 36303:case 36311:case 36292:return OT}}function FT(n,t){n.uniform1fv(this.addr,t)}function BT(n,t){const e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function zT(n,t){const e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function kT(n,t){const e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function HT(n,t){const e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function GT(n,t){const e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function VT(n,t){const e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function WT(n,t){n.uniform1iv(this.addr,t)}function XT(n,t){n.uniform2iv(this.addr,t)}function ZT(n,t){n.uniform3iv(this.addr,t)}function qT(n,t){n.uniform4iv(this.addr,t)}function YT(n,t){n.uniform1uiv(this.addr,t)}function KT(n,t){n.uniform2uiv(this.addr,t)}function jT(n,t){n.uniform3uiv(this.addr,t)}function $T(n,t){n.uniform4uiv(this.addr,t)}function JT(n,t,e){const r=this.cache,s=t.length,a=gl(e,s);We(r,a)||(n.uniform1iv(this.addr,a),Xe(r,a));for(let l=0;l!==s;++l)e.setTexture2D(t[l]||e_,a[l])}function QT(n,t,e){const r=this.cache,s=t.length,a=gl(e,s);We(r,a)||(n.uniform1iv(this.addr,a),Xe(r,a));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||i_,a[l])}function tb(n,t,e){const r=this.cache,s=t.length,a=gl(e,s);We(r,a)||(n.uniform1iv(this.addr,a),Xe(r,a));for(let l=0;l!==s;++l)e.setTextureCube(t[l]||r_,a[l])}function eb(n,t,e){const r=this.cache,s=t.length,a=gl(e,s);We(r,a)||(n.uniform1iv(this.addr,a),Xe(r,a));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||n_,a[l])}function nb(n){switch(n){case 5126:return FT;case 35664:return BT;case 35665:return zT;case 35666:return kT;case 35674:return HT;case 35675:return GT;case 35676:return VT;case 5124:case 35670:return WT;case 35667:case 35671:return XT;case 35668:case 35672:return ZT;case 35669:case 35673:return qT;case 5125:return YT;case 36294:return KT;case 36295:return jT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}class ib{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=UT(e.type)}}class rb{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}}class sb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){const s=this.seq;for(let a=0,l=s.length;a!==l;++a){const u=s[a];u.setValue(t,e[u.id],r)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Bd(n,t){n.seq.push(t),n.map[t.id]=t}function ob(n,t,e){const r=n.name,s=r.length;for(Ic.lastIndex=0;;){const a=Ic.exec(r),l=Ic.lastIndex;let u=a[1];const h=a[2]==="]",d=a[3];if(h&&(u=u|0),d===void 0||d==="["&&l+2===s){Bd(e,d===void 0?new ib(u,n,t):new rb(u,n,t));break}else{let m=e.map[u];m===void 0&&(m=new sb(u),Bd(e,m)),e=m}}}class ka{constructor(t,e){this.seq=[],this.map={};const r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){const a=t.getActiveUniform(e,s),l=t.getUniformLocation(e,a.name);ob(a,l,this)}}setValue(t,e,r,s){const a=this.map[e];a!==void 0&&a.setValue(t,r,s)}setOptional(t,e,r){const s=e[r];s!==void 0&&this.setValue(t,r,s)}static upload(t,e,r,s){for(let a=0,l=e.length;a!==l;++a){const u=e[a],h=r[u.id];h.needsUpdate!==!1&&u.setValue(t,h.value,s)}}static seqWithValue(t,e){const r=[];for(let s=0,a=t.length;s!==a;++s){const l=t[s];l.id in e&&r.push(l)}return r}}function zd(n,t,e){const r=n.createShader(t);return n.shaderSource(r,e),n.compileShader(r),r}const ab=37297;let lb=0;function cb(n,t){const e=n.split(`
`),r=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=s;l<a;l++){const u=l+1;r.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return r.join(`
`)}function ub(n){const t=Ee.getPrimaries(Ee.workingColorSpace),e=Ee.getPrimaries(n);let r;switch(t===e?r="":t===Ja&&e===$a?r="LinearDisplayP3ToLinearSRGB":t===$a&&e===Ja&&(r="LinearSRGBToLinearDisplayP3"),n){case fr:case pl:return[r,"LinearTransferOETF"];case Gn:case gh:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[r,"LinearTransferOETF"]}}function kd(n,t,e){const r=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(r&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+cb(n.getShaderSource(t),l)}else return s}function hb(n,t){const e=ub(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fb(n,t){let e;switch(t){case by:e="Linear";break;case wy:e="Reinhard";break;case Ay:e="Cineon";break;case Py:e="ACESFilmic";break;case Ry:e="AgX";break;case Ly:e="Neutral";break;case Cy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new nt;function db(){Ee.getLuminanceCoefficients(ba);const n=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function mb(n){const t=[];for(const e in n){const r=n[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function _b(n,t){const e={},r=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<r;s++){const a=n.getActiveAttrib(t,s),l=a.name;let u=1;a.type===n.FLOAT_MAT2&&(u=2),a.type===n.FLOAT_MAT3&&(u=3),a.type===n.FLOAT_MAT4&&(u=4),e[l]={type:a.type,location:n.getAttribLocation(t,l),locationSize:u}}return e}function lo(n){return n!==""}function Hd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(n){return n.replace(gb,xb)}const vb=new Map;function xb(n,t){let e=oe[t];if(e===void 0){const r=vb.get(t);if(r!==void 0)e=oe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return zu(e)}const yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(yb,Mb)}function Mb(n,t,e,r){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Wd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Sb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Am?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ry?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Eb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Ls:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tb(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function bb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pm:t="ENVMAP_BLENDING_MULTIPLY";break;case Ey:t="ENVMAP_BLENDING_MIX";break;case Ty:t="ENVMAP_BLENDING_ADD";break}return t}function wb(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:r,maxMip:e}}function Ab(n,t,e,r){const s=n.getContext(),a=e.defines;let l=e.vertexShader,u=e.fragmentShader;const h=Sb(e),d=Eb(e),p=Tb(e),m=bb(e),_=wb(e),x=pb(e),M=mb(a),E=s.createProgram();let g,y,N=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(lo).join(`
`),g.length>0&&(g+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(lo).join(`
`),y.length>0&&(y+=`
`)):(g=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),y=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?oe.tonemapping_pars_fragment:"",e.toneMapping!==cr?fb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,hb("linearToOutputTexel",e.outputColorSpace),db(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),l=zu(l),l=Hd(l,e),l=Gd(l,e),u=zu(u),u=Hd(u,e),u=Gd(u,e),l=Vd(l),u=Vd(u),e.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,y=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=N+g+l,D=N+y+u,X=zd(s,s.VERTEX_SHADER,P),z=zd(s,s.FRAGMENT_SHADER,D);s.attachShader(E,X),s.attachShader(E,z),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function U(C){if(n.debug.checkShaderErrors){const tt=s.getProgramInfoLog(E).trim(),it=s.getShaderInfoLog(X).trim(),dt=s.getShaderInfoLog(z).trim();let xt=!0,W=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(xt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,E,X,z);else{const rt=kd(s,X,"vertex"),k=kd(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+tt+`
`+rt+`
`+k)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(it===""||dt==="")&&(W=!1);W&&(C.diagnostics={runnable:xt,programLog:tt,vertexShader:{log:it,prefix:g},fragmentShader:{log:dt,prefix:y}})}s.deleteShader(X),s.deleteShader(z),j=new ka(s,E),bt=_b(s,E)}let j;this.getUniforms=function(){return j===void 0&&U(this),j};let bt;this.getAttributes=function(){return bt===void 0&&U(this),bt};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(E,ab)),T},this.destroy=function(){r.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lb++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=X,this.fragmentShader=z,this}let Pb=0;class Cb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,r=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(r),l=this._getShaderCacheForMaterial(t);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){const e=this.shaderCache;let r=e.get(t);return r===void 0&&(r=new Rb(t),e.set(t,r)),r}}class Rb{constructor(t){this.id=Pb++,this.code=t,this.usedTimes=0}}function Lb(n,t,e,r,s,a,l){const u=new Wm,h=new Cb,d=new Set,p=[],m=s.logarithmicDepthBuffer,_=s.reverseDepthBuffer,x=s.vertexTextures;let M=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return d.add(T),T===0?"uv":`uv${T}`}function y(T,C,tt,it,dt){const xt=it.fog,W=dt.geometry,rt=T.isMeshStandardMaterial?it.environment:null,k=(T.isMeshStandardMaterial?e:t).get(T.envMap||rt),Dt=k&&k.mapping===dl?k.image.height:null,mt=E[T.type];T.precision!==null&&(M=s.getMaxPrecision(T.precision),M!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",M,"instead."));const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=wt!==void 0?wt.length:0;let Wt=0;W.morphAttributes.position!==void 0&&(Wt=1),W.morphAttributes.normal!==void 0&&(Wt=2),W.morphAttributes.color!==void 0&&(Wt=3);let at,ht,vt,H;if(mt){const en=ci[mt];at=en.vertexShader,ht=en.fragmentShader}else at=T.vertexShader,ht=T.fragmentShader,h.update(T),vt=h.getVertexShaderID(T),H=h.getFragmentShaderID(T);const gt=n.getRenderTarget(),$=dt.isInstancedMesh===!0,Tt=dt.isBatchedMesh===!0,R=!!T.map,O=!!T.matcap,w=!!k,J=!!T.aoMap,Y=!!T.lightMap,et=!!T.bumpMap,st=!!T.normalMap,yt=!!T.displacementMap,ft=!!T.emissiveMap,b=!!T.metalnessMap,S=!!T.roughnessMap,F=T.anisotropy>0,q=T.clearcoat>0,lt=T.dispersion>0,Q=T.iridescence>0,Pt=T.sheen>0,Mt=T.transmission>0,Ct=F&&!!T.anisotropyMap,At=q&&!!T.clearcoatMap,_t=q&&!!T.clearcoatNormalMap,Rt=q&&!!T.clearcoatRoughnessMap,qt=Q&&!!T.iridescenceMap,Yt=Q&&!!T.iridescenceThicknessMap,Nt=Pt&&!!T.sheenColorMap,$t=Pt&&!!T.sheenRoughnessMap,Qt=!!T.specularMap,he=!!T.specularColorMap,G=!!T.specularIntensityMap,zt=Mt&&!!T.transmissionMap,pt=Mt&&!!T.thicknessMap,St=!!T.gradientMap,Ft=!!T.alphaMap,kt=T.alphaTest>0,fe=!!T.alphaHash,De=!!T.extensions;let tn=cr;T.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(tn=n.toneMapping);const _e={shaderID:mt,shaderType:T.type,shaderName:T.name,vertexShader:at,fragmentShader:ht,defines:T.defines,customVertexShaderID:vt,customFragmentShaderID:H,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:M,batching:Tt,batchingColor:Tt&&dt._colorsTexture!==null,instancing:$,instancingColor:$&&dt.instanceColor!==null,instancingMorph:$&&dt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:fr,alphaToCoverage:!!T.alphaToCoverage,map:R,matcap:O,envMap:w,envMapMode:w&&k.mapping,envMapCubeUVHeight:Dt,aoMap:J,lightMap:Y,bumpMap:et,normalMap:st,displacementMap:x&&yt,emissiveMap:ft,normalMapObjectSpace:st&&T.normalMapType===Uy,normalMapTangentSpace:st&&T.normalMapType===Oy,metalnessMap:b,roughnessMap:S,anisotropy:F,anisotropyMap:Ct,clearcoat:q,clearcoatMap:At,clearcoatNormalMap:_t,clearcoatRoughnessMap:Rt,dispersion:lt,iridescence:Q,iridescenceMap:qt,iridescenceThicknessMap:Yt,sheen:Pt,sheenColorMap:Nt,sheenRoughnessMap:$t,specularMap:Qt,specularColorMap:he,specularIntensityMap:G,transmission:Mt,transmissionMap:zt,thicknessMap:pt,gradientMap:St,opaque:T.transparent===!1&&T.blending===zr&&T.alphaToCoverage===!1,alphaMap:Ft,alphaTest:kt,alphaHash:fe,combine:T.combine,mapUv:R&&g(T.map.channel),aoMapUv:J&&g(T.aoMap.channel),lightMapUv:Y&&g(T.lightMap.channel),bumpMapUv:et&&g(T.bumpMap.channel),normalMapUv:st&&g(T.normalMap.channel),displacementMapUv:yt&&g(T.displacementMap.channel),emissiveMapUv:ft&&g(T.emissiveMap.channel),metalnessMapUv:b&&g(T.metalnessMap.channel),roughnessMapUv:S&&g(T.roughnessMap.channel),anisotropyMapUv:Ct&&g(T.anisotropyMap.channel),clearcoatMapUv:At&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:$t&&g(T.sheenRoughnessMap.channel),specularMapUv:Qt&&g(T.specularMap.channel),specularColorMapUv:he&&g(T.specularColorMap.channel),specularIntensityMapUv:G&&g(T.specularIntensityMap.channel),transmissionMapUv:zt&&g(T.transmissionMap.channel),thicknessMapUv:pt&&g(T.thicknessMap.channel),alphaMapUv:Ft&&g(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(st||F),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!W.attributes.uv&&(R||Ft),fog:!!xt,useFog:T.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:_,skinning:dt.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:Wt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&tt.length>0,shadowMapType:n.shadowMap.type,toneMapping:tn,decodeVideoTexture:R&&T.map.isVideoTexture===!0&&Ee.getTransfer(T.map.colorSpace)===Le,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Di,flipSided:T.side===yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||Tt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _e.vertexUv1s=d.has(1),_e.vertexUv2s=d.has(2),_e.vertexUv3s=d.has(3),d.clear(),_e}function N(T){const C=[];if(T.shaderID?C.push(T.shaderID):(C.push(T.customVertexShaderID),C.push(T.customFragmentShaderID)),T.defines!==void 0)for(const tt in T.defines)C.push(tt),C.push(T.defines[tt]);return T.isRawShaderMaterial===!1&&(P(C,T),D(C,T),C.push(n.outputColorSpace)),C.push(T.customProgramCacheKey),C.join()}function P(T,C){T.push(C.precision),T.push(C.outputColorSpace),T.push(C.envMapMode),T.push(C.envMapCubeUVHeight),T.push(C.mapUv),T.push(C.alphaMapUv),T.push(C.lightMapUv),T.push(C.aoMapUv),T.push(C.bumpMapUv),T.push(C.normalMapUv),T.push(C.displacementMapUv),T.push(C.emissiveMapUv),T.push(C.metalnessMapUv),T.push(C.roughnessMapUv),T.push(C.anisotropyMapUv),T.push(C.clearcoatMapUv),T.push(C.clearcoatNormalMapUv),T.push(C.clearcoatRoughnessMapUv),T.push(C.iridescenceMapUv),T.push(C.iridescenceThicknessMapUv),T.push(C.sheenColorMapUv),T.push(C.sheenRoughnessMapUv),T.push(C.specularMapUv),T.push(C.specularColorMapUv),T.push(C.specularIntensityMapUv),T.push(C.transmissionMapUv),T.push(C.thicknessMapUv),T.push(C.combine),T.push(C.fogExp2),T.push(C.sizeAttenuation),T.push(C.morphTargetsCount),T.push(C.morphAttributeCount),T.push(C.numDirLights),T.push(C.numPointLights),T.push(C.numSpotLights),T.push(C.numSpotLightMaps),T.push(C.numHemiLights),T.push(C.numRectAreaLights),T.push(C.numDirLightShadows),T.push(C.numPointLightShadows),T.push(C.numSpotLightShadows),T.push(C.numSpotLightShadowsWithMaps),T.push(C.numLightProbes),T.push(C.shadowMapType),T.push(C.toneMapping),T.push(C.numClippingPlanes),T.push(C.numClipIntersection),T.push(C.depthPacking)}function D(T,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),T.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reverseDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.alphaToCoverage&&u.enable(20),T.push(u.mask)}function X(T){const C=E[T.type];let tt;if(C){const it=ci[C];tt=dM.clone(it.uniforms)}else tt=T.uniforms;return tt}function z(T,C){let tt;for(let it=0,dt=p.length;it<dt;it++){const xt=p[it];if(xt.cacheKey===C){tt=xt,++tt.usedTimes;break}}return tt===void 0&&(tt=new Ab(n,C,T,a),p.push(tt)),tt}function U(T){if(--T.usedTimes===0){const C=p.indexOf(T);p[C]=p[p.length-1],p.pop(),T.destroy()}}function j(T){h.remove(T)}function bt(){h.dispose()}return{getParameters:y,getProgramCacheKey:N,getUniforms:X,acquireProgram:z,releaseProgram:U,releaseShaderCache:j,programs:p,dispose:bt}}function Ib(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let u=n.get(l);return u===void 0&&(u={},n.set(l,u)),u}function r(l){n.delete(l)}function s(l,u,h){n.get(l)[u]=h}function a(){n=new WeakMap}return{has:t,get:e,remove:r,update:s,dispose:a}}function Db(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zd(){const n=[];let t=0;const e=[],r=[],s=[];function a(){t=0,e.length=0,r.length=0,s.length=0}function l(m,_,x,M,E,g){let y=n[t];return y===void 0?(y={id:m.id,object:m,geometry:_,material:x,groupOrder:M,renderOrder:m.renderOrder,z:E,group:g},n[t]=y):(y.id=m.id,y.object=m,y.geometry=_,y.material=x,y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=E,y.group=g),t++,y}function u(m,_,x,M,E,g){const y=l(m,_,x,M,E,g);x.transmission>0?r.push(y):x.transparent===!0?s.push(y):e.push(y)}function h(m,_,x,M,E,g){const y=l(m,_,x,M,E,g);x.transmission>0?r.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function d(m,_){e.length>1&&e.sort(m||Db),r.length>1&&r.sort(_||Xd),s.length>1&&s.sort(_||Xd)}function p(){for(let m=t,_=n.length;m<_;m++){const x=n[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:r,transparent:s,init:a,push:u,unshift:h,finish:p,sort:d}}function Nb(){let n=new WeakMap;function t(r,s){const a=n.get(r);let l;return a===void 0?(l=new Zd,n.set(r,[l])):s>=a.length?(l=new Zd,a.push(l)):l=a[s],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ob(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new xe};break;case"SpotLight":e={position:new nt,direction:new nt,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function Ub(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Fb=0;function Bb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zb(n){const t=new Ob,e=Ub(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new nt);const s=new nt,a=new Ue,l=new Ue;function u(d){let p=0,m=0,_=0;for(let bt=0;bt<9;bt++)r.probe[bt].set(0,0,0);let x=0,M=0,E=0,g=0,y=0,N=0,P=0,D=0,X=0,z=0,U=0;d.sort(Bb);for(let bt=0,T=d.length;bt<T;bt++){const C=d[bt],tt=C.color,it=C.intensity,dt=C.distance,xt=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)p+=tt.r*it,m+=tt.g*it,_+=tt.b*it;else if(C.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(C.sh.coefficients[W],it);U++}else if(C.isDirectionalLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const rt=C.shadow,k=e.get(C);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,r.directionalShadow[x]=k,r.directionalShadowMap[x]=xt,r.directionalShadowMatrix[x]=C.shadow.matrix,N++}r.directional[x]=W,x++}else if(C.isSpotLight){const W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(tt).multiplyScalar(it),W.distance=dt,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,r.spot[E]=W;const rt=C.shadow;if(C.map&&(r.spotLightMap[X]=C.map,X++,rt.updateMatrices(C),C.castShadow&&z++),r.spotLightMatrix[E]=rt.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,r.spotShadow[E]=k,r.spotShadowMap[E]=xt,D++}E++}else if(C.isRectAreaLight){const W=t.get(C);W.color.copy(tt).multiplyScalar(it),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),r.rectArea[g]=W,g++}else if(C.isPointLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const rt=C.shadow,k=e.get(C);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,r.pointShadow[M]=k,r.pointShadowMap[M]=xt,r.pointShadowMatrix[M]=C.shadow.matrix,P++}r.point[M]=W,M++}else if(C.isHemisphereLight){const W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(it),W.groundColor.copy(C.groundColor).multiplyScalar(it),r.hemi[y]=W,y++}}g>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ot.LTC_FLOAT_1,r.rectAreaLTC2=Ot.LTC_FLOAT_2):(r.rectAreaLTC1=Ot.LTC_HALF_1,r.rectAreaLTC2=Ot.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=_;const j=r.hash;(j.directionalLength!==x||j.pointLength!==M||j.spotLength!==E||j.rectAreaLength!==g||j.hemiLength!==y||j.numDirectionalShadows!==N||j.numPointShadows!==P||j.numSpotShadows!==D||j.numSpotMaps!==X||j.numLightProbes!==U)&&(r.directional.length=x,r.spot.length=E,r.rectArea.length=g,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=D+X-z,r.spotLightMap.length=X,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=U,j.directionalLength=x,j.pointLength=M,j.spotLength=E,j.rectAreaLength=g,j.hemiLength=y,j.numDirectionalShadows=N,j.numPointShadows=P,j.numSpotShadows=D,j.numSpotMaps=X,j.numLightProbes=U,r.version=Fb++)}function h(d,p){let m=0,_=0,x=0,M=0,E=0;const g=p.matrixWorldInverse;for(let y=0,N=d.length;y<N;y++){const P=d[y];if(P.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),m++}else if(P.isSpotLight){const D=r.spot[x];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(g),x++}else if(P.isRectAreaLight){const D=r.rectArea[M];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(g),l.identity(),a.copy(P.matrixWorld),a.premultiply(g),l.extractRotation(a),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(l),D.halfHeight.applyMatrix4(l),M++}else if(P.isPointLight){const D=r.point[_];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(g),_++}else if(P.isHemisphereLight){const D=r.hemi[E];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(g),E++}}}return{setup:u,setupView:h,state:r}}function qd(n){const t=new zb(n),e=[],r=[];function s(p){d.camera=p,e.length=0,r.length=0}function a(p){e.push(p)}function l(p){r.push(p)}function u(){t.setup(e)}function h(p){t.setupView(e,p)}const d={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function kb(n){let t=new WeakMap;function e(s,a=0){const l=t.get(s);let u;return l===void 0?(u=new qd(n),t.set(s,[u])):a>=l.length?(u=new qd(n),l.push(u)):u=l[a],u}function r(){t=new WeakMap}return{get:e,dispose:r}}class Hb extends Oo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gb extends Oo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`;function Xb(n,t,e){let r=new Jm;const s=new ce,a=new ce,l=new Oe,u=new Hb({depthPacking:Ny}),h=new Gb,d={},p=e.maxTextureSize,m={[hr]:yn,[yn]:hr,[Di]:Di},_=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Vb,fragmentShader:Wb}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const M=new Vi;M.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Fi(M,_),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Am;let y=this.type;this.render=function(z,U,j){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||z.length===0)return;const bt=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),tt=n.state;tt.setBlending(lr),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);const it=y!==Ci&&this.type===Ci,dt=y===Ci&&this.type!==Ci;for(let xt=0,W=z.length;xt<W;xt++){const rt=z[xt],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Dt=k.getFrameExtents();if(s.multiply(Dt),a.copy(k.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/Dt.x),s.x=a.x*Dt.x,k.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/Dt.y),s.y=a.y*Dt.y,k.mapSize.y=a.y)),k.map===null||it===!0||dt===!0){const wt=this.type!==Ci?{minFilter:On,magFilter:On}:{};k.map!==null&&k.map.dispose(),k.map=new Vr(s.x,s.y,wt),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const mt=k.getViewportCount();for(let wt=0;wt<mt;wt++){const Ht=k.getViewport(wt);l.set(a.x*Ht.x,a.y*Ht.y,a.x*Ht.z,a.y*Ht.w),tt.viewport(l),k.updateMatrices(rt,wt),r=k.getFrustum(),D(U,j,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===Ci&&N(k,j),k.needsUpdate=!1}y=this.type,g.needsUpdate=!1,n.setRenderTarget(bt,T,C)};function N(z,U){const j=t.update(E);_.defines.VSM_SAMPLES!==z.blurSamples&&(_.defines.VSM_SAMPLES=z.blurSamples,x.defines.VSM_SAMPLES=z.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Vr(s.x,s.y)),_.uniforms.shadow_pass.value=z.map.texture,_.uniforms.resolution.value=z.mapSize,_.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(U,null,j,_,E,null),x.uniforms.shadow_pass.value=z.mapPass.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(U,null,j,x,E,null)}function P(z,U,j,bt){let T=null;const C=j.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(C!==void 0)T=C;else if(T=j.isPointLight===!0?h:u,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const tt=T.uuid,it=U.uuid;let dt=d[tt];dt===void 0&&(dt={},d[tt]=dt);let xt=dt[it];xt===void 0&&(xt=T.clone(),dt[it]=xt,U.addEventListener("dispose",X)),T=xt}if(T.visible=U.visible,T.wireframe=U.wireframe,bt===Ci?T.side=U.shadowSide!==null?U.shadowSide:U.side:T.side=U.shadowSide!==null?U.shadowSide:m[U.side],T.alphaMap=U.alphaMap,T.alphaTest=U.alphaTest,T.map=U.map,T.clipShadows=U.clipShadows,T.clippingPlanes=U.clippingPlanes,T.clipIntersection=U.clipIntersection,T.displacementMap=U.displacementMap,T.displacementScale=U.displacementScale,T.displacementBias=U.displacementBias,T.wireframeLinewidth=U.wireframeLinewidth,T.linewidth=U.linewidth,j.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const tt=n.properties.get(T);tt.light=j}return T}function D(z,U,j,bt,T){if(z.visible===!1)return;if(z.layers.test(U.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&T===Ci)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,z.matrixWorld);const it=t.update(z),dt=z.material;if(Array.isArray(dt)){const xt=it.groups;for(let W=0,rt=xt.length;W<rt;W++){const k=xt[W],Dt=dt[k.materialIndex];if(Dt&&Dt.visible){const mt=P(z,Dt,bt,T);z.onBeforeShadow(n,z,U,j,it,mt,k),n.renderBufferDirect(j,null,it,mt,z,k),z.onAfterShadow(n,z,U,j,it,mt,k)}}}else if(dt.visible){const xt=P(z,dt,bt,T);z.onBeforeShadow(n,z,U,j,it,xt,null),n.renderBufferDirect(j,null,it,xt,z,null),z.onAfterShadow(n,z,U,j,it,xt,null)}}const tt=z.children;for(let it=0,dt=tt.length;it<dt;it++)D(tt[it],U,j,bt,T)}function X(z){z.target.removeEventListener("dispose",X);for(const j in d){const bt=d[j],T=z.target.uuid;T in bt&&(bt[T].dispose(),delete bt[T])}}}const Zb={[eu]:nu,[iu]:ou,[ru]:au,[Cs]:su,[nu]:eu,[ou]:iu,[au]:ru,[su]:Cs};function qb(n){function t(){let G=!1;const zt=new Oe;let pt=null;const St=new Oe(0,0,0,0);return{setMask:function(Ft){pt!==Ft&&!G&&(n.colorMask(Ft,Ft,Ft,Ft),pt=Ft)},setLocked:function(Ft){G=Ft},setClear:function(Ft,kt,fe,De,tn){tn===!0&&(Ft*=De,kt*=De,fe*=De),zt.set(Ft,kt,fe,De),St.equals(zt)===!1&&(n.clearColor(Ft,kt,fe,De),St.copy(zt))},reset:function(){G=!1,pt=null,St.set(-1,0,0,0)}}}function e(){let G=!1,zt=!1,pt=null,St=null,Ft=null;return{setReversed:function(kt){zt=kt},setTest:function(kt){kt?vt(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(kt){pt!==kt&&!G&&(n.depthMask(kt),pt=kt)},setFunc:function(kt){if(zt&&(kt=Zb[kt]),St!==kt){switch(kt){case eu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case ru:n.depthFunc(n.EQUAL);break;case su:n.depthFunc(n.GEQUAL);break;case ou:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=kt}},setLocked:function(kt){G=kt},setClear:function(kt){Ft!==kt&&(n.clearDepth(kt),Ft=kt)},reset:function(){G=!1,pt=null,St=null,Ft=null}}}function r(){let G=!1,zt=null,pt=null,St=null,Ft=null,kt=null,fe=null,De=null,tn=null;return{setTest:function(_e){G||(_e?vt(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(_e){zt!==_e&&!G&&(n.stencilMask(_e),zt=_e)},setFunc:function(_e,en,En){(pt!==_e||St!==en||Ft!==En)&&(n.stencilFunc(_e,en,En),pt=_e,St=en,Ft=En)},setOp:function(_e,en,En){(kt!==_e||fe!==en||De!==En)&&(n.stencilOp(_e,en,En),kt=_e,fe=en,De=En)},setLocked:function(_e){G=_e},setClear:function(_e){tn!==_e&&(n.clearStencil(_e),tn=_e)},reset:function(){G=!1,zt=null,pt=null,St=null,Ft=null,kt=null,fe=null,De=null,tn=null}}}const s=new t,a=new e,l=new r,u=new WeakMap,h=new WeakMap;let d={},p={},m=new WeakMap,_=[],x=null,M=!1,E=null,g=null,y=null,N=null,P=null,D=null,X=null,z=new xe(0,0,0),U=0,j=!1,bt=null,T=null,C=null,tt=null,it=null;const dt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let xt=!1,W=0;const rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(rt)[1]),xt=W>=1):rt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),xt=W>=2);let k=null,Dt={};const mt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Ht=new Oe().fromArray(mt),Wt=new Oe().fromArray(wt);function at(G,zt,pt,St){const Ft=new Uint8Array(4),kt=n.createTexture();n.bindTexture(G,kt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<pt;fe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(zt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(zt+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return kt}const ht={};ht[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),ht[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ht[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Cs),Y(!1),et(nd),vt(n.CULL_FACE),w(lr);function vt(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function H(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function gt(G,zt){return p[G]!==zt?(n.bindFramebuffer(G,zt),p[G]=zt,G===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=zt),G===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=zt),!0):!1}function $(G,zt){let pt=_,St=!1;if(G){pt=m.get(zt),pt===void 0&&(pt=[],m.set(zt,pt));const Ft=G.textures;if(pt.length!==Ft.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,fe=Ft.length;kt<fe;kt++)pt[kt]=n.COLOR_ATTACHMENT0+kt;pt.length=Ft.length,St=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,St=!0);St&&n.drawBuffers(pt)}function Tt(G){return x!==G?(n.useProgram(G),x=G,!0):!1}const R={[Rr]:n.FUNC_ADD,[oy]:n.FUNC_SUBTRACT,[ay]:n.FUNC_REVERSE_SUBTRACT};R[ly]=n.MIN,R[cy]=n.MAX;const O={[uy]:n.ZERO,[hy]:n.ONE,[fy]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[vy]:n.SRC_ALPHA_SATURATE,[_y]:n.DST_COLOR,[py]:n.DST_ALPHA,[dy]:n.ONE_MINUS_SRC_COLOR,[tu]:n.ONE_MINUS_SRC_ALPHA,[gy]:n.ONE_MINUS_DST_COLOR,[my]:n.ONE_MINUS_DST_ALPHA,[xy]:n.CONSTANT_COLOR,[yy]:n.ONE_MINUS_CONSTANT_COLOR,[My]:n.CONSTANT_ALPHA,[Sy]:n.ONE_MINUS_CONSTANT_ALPHA};function w(G,zt,pt,St,Ft,kt,fe,De,tn,_e){if(G===lr){M===!0&&(H(n.BLEND),M=!1);return}if(M===!1&&(vt(n.BLEND),M=!0),G!==sy){if(G!==E||_e!==j){if((g!==Rr||P!==Rr)&&(n.blendEquation(n.FUNC_ADD),g=Rr,P=Rr),_e)switch(G){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jc:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,N=null,D=null,X=null,z.set(0,0,0),U=0,E=G,j=_e}return}Ft=Ft||zt,kt=kt||pt,fe=fe||St,(zt!==g||Ft!==P)&&(n.blendEquationSeparate(R[zt],R[Ft]),g=zt,P=Ft),(pt!==y||St!==N||kt!==D||fe!==X)&&(n.blendFuncSeparate(O[pt],O[St],O[kt],O[fe]),y=pt,N=St,D=kt,X=fe),(De.equals(z)===!1||tn!==U)&&(n.blendColor(De.r,De.g,De.b,tn),z.copy(De),U=tn),E=G,j=!1}function J(G,zt){G.side===Di?H(n.CULL_FACE):vt(n.CULL_FACE);let pt=G.side===yn;zt&&(pt=!pt),Y(pt),G.blending===zr&&G.transparent===!1?w(lr):w(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const St=G.stencilWrite;l.setTest(St),St&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),yt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(G){bt!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),bt=G)}function et(G){G!==ny?(vt(n.CULL_FACE),G!==T&&(G===nd?n.cullFace(n.BACK):G===iy?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),T=G}function st(G){G!==C&&(xt&&n.lineWidth(G),C=G)}function yt(G,zt,pt){G?(vt(n.POLYGON_OFFSET_FILL),(tt!==zt||it!==pt)&&(n.polygonOffset(zt,pt),tt=zt,it=pt)):H(n.POLYGON_OFFSET_FILL)}function ft(G){G?vt(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function b(G){G===void 0&&(G=n.TEXTURE0+dt-1),k!==G&&(n.activeTexture(G),k=G)}function S(G,zt,pt){pt===void 0&&(k===null?pt=n.TEXTURE0+dt-1:pt=k);let St=Dt[pt];St===void 0&&(St={type:void 0,texture:void 0},Dt[pt]=St),(St.type!==G||St.texture!==zt)&&(k!==pt&&(n.activeTexture(pt),k=pt),n.bindTexture(G,zt||ht[G]),St.type=G,St.texture=zt)}function F(){const G=Dt[k];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){Ht.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Ht.copy(G))}function Nt(G){Wt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Wt.copy(G))}function $t(G,zt){let pt=h.get(zt);pt===void 0&&(pt=new WeakMap,h.set(zt,pt));let St=pt.get(G);St===void 0&&(St=n.getUniformBlockIndex(zt,G.name),pt.set(G,St))}function Qt(G,zt){const St=h.get(zt).get(G);u.get(zt)!==St&&(n.uniformBlockBinding(zt,St,G.__bindingPointIndex),u.set(zt,St))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},k=null,Dt={},p={},m=new WeakMap,_=[],x=null,M=!1,E=null,g=null,y=null,N=null,P=null,D=null,X=null,z=new xe(0,0,0),U=0,j=!1,bt=null,T=null,C=null,tt=null,it=null,Ht.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:vt,disable:H,bindFramebuffer:gt,drawBuffers:$,useProgram:Tt,setBlending:w,setMaterial:J,setFlipSided:Y,setCullFace:et,setLineWidth:st,setPolygonOffset:yt,setScissorTest:ft,activeTexture:b,bindTexture:S,unbindTexture:F,compressedTexImage2D:q,compressedTexImage3D:lt,texImage2D:Rt,texImage3D:qt,updateUBOMapping:$t,uniformBlockBinding:Qt,texStorage2D:At,texStorage3D:_t,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:Yt,viewport:Nt,reset:he}}function Yd(n,t,e,r){const s=Yb(r);switch(e){case Dm:return n*t;case Om:return n*t;case Um:return n*t*2;case Fm:return n*t/s.components*s.byteLength;case ph:return n*t/s.components*s.byteLength;case Bm:return n*t*2/s.components*s.byteLength;case mh:return n*t*2/s.components*s.byteLength;case Nm:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case _h:return n*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case du:case mu:return Math.max(n,16)*Math.max(t,8)/4;case fu:case pu:return Math.max(n,8)*Math.max(t,8)/2;case _u:case gu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Iu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fa:case Du:case Nu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zm:case Ou:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Uu:case Fu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yb(n){switch(n){case zi:case Rm:return{byteLength:1,components:1};case Co:case Lm:case Io:return{byteLength:2,components:1};case fh:case dh:return{byteLength:2,components:4};case Gr:case hh:case Oi:return{byteLength:4,components:1};case Im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Kb(n,t,e,r,s,a,l){const u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ce,p=new WeakMap;let m;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(b,S){return x?new OffscreenCanvas(b,S):tl("canvas")}function E(b,S,F){let q=1;const lt=ft(b);if((lt.width>F||lt.height>F)&&(q=F/Math.max(lt.width,lt.height)),q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Q=Math.floor(q*lt.width),Pt=Math.floor(q*lt.height);m===void 0&&(m=M(Q,Pt));const Mt=S?M(Q,Pt):m;return Mt.width=Q,Mt.height=Pt,Mt.getContext("2d").drawImage(b,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+Pt+")."),Mt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),b;return b}function g(b){return b.generateMipmaps&&b.minFilter!==On&&b.minFilter!==Wn}function y(b){n.generateMipmap(b)}function N(b,S,F,q,lt=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Q=S;if(S===n.RED&&(F===n.FLOAT&&(Q=n.R32F),F===n.HALF_FLOAT&&(Q=n.R16F),F===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Q=n.R8UI),F===n.UNSIGNED_SHORT&&(Q=n.R16UI),F===n.UNSIGNED_INT&&(Q=n.R32UI),F===n.BYTE&&(Q=n.R8I),F===n.SHORT&&(Q=n.R16I),F===n.INT&&(Q=n.R32I)),S===n.RG&&(F===n.FLOAT&&(Q=n.RG32F),F===n.HALF_FLOAT&&(Q=n.RG16F),F===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Q=n.RG8UI),F===n.UNSIGNED_SHORT&&(Q=n.RG16UI),F===n.UNSIGNED_INT&&(Q=n.RG32UI),F===n.BYTE&&(Q=n.RG8I),F===n.SHORT&&(Q=n.RG16I),F===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),F===n.UNSIGNED_INT&&(Q=n.RGB32UI),F===n.BYTE&&(Q=n.RGB8I),F===n.SHORT&&(Q=n.RGB16I),F===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),F===n.UNSIGNED_INT&&(Q=n.RGBA32UI),F===n.BYTE&&(Q=n.RGBA8I),F===n.SHORT&&(Q=n.RGBA16I),F===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),S===n.RGBA){const Pt=lt?ja:Ee.getTransfer(q);F===n.FLOAT&&(Q=n.RGBA32F),F===n.HALF_FLOAT&&(Q=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Q=Pt===Le?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function P(b,S){let F;return b?S===null||S===Gr||S===Is?F=n.DEPTH24_STENCIL8:S===Oi?F=n.DEPTH32F_STENCIL8:S===Co&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gr||S===Is?F=n.DEPTH_COMPONENT24:S===Oi?F=n.DEPTH_COMPONENT32F:S===Co&&(F=n.DEPTH_COMPONENT16),F}function D(b,S){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==On&&b.minFilter!==Wn?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function X(b){const S=b.target;S.removeEventListener("dispose",X),U(S),S.isVideoTexture&&p.delete(S)}function z(b){const S=b.target;S.removeEventListener("dispose",z),bt(S)}function U(b){const S=r.get(b);if(S.__webglInit===void 0)return;const F=b.source,q=_.get(F);if(q){const lt=q[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&j(b),Object.keys(q).length===0&&_.delete(F)}r.remove(b)}function j(b){const S=r.get(b);n.deleteTexture(S.__webglTexture);const F=b.source,q=_.get(F);delete q[S.__cacheKey],l.memory.textures--}function bt(b){const S=r.get(b);if(b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let lt=0;lt<S.__webglFramebuffer[q].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[q][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=b.textures;for(let q=0,lt=F.length;q<lt;q++){const Q=r.get(F[q]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),l.memory.textures--),r.remove(F[q])}r.remove(b)}let T=0;function C(){T=0}function tt(){const b=T;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),T+=1,b}function it(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function dt(b,S){const F=r.get(b);if(b.isVideoTexture&&st(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){const q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(F,b,S);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+S)}function xt(b,S){const F=r.get(b);if(b.version>0&&F.__version!==b.version){Wt(F,b,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+S)}function W(b,S){const F=r.get(b);if(b.version>0&&F.__version!==b.version){Wt(F,b,S);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+S)}function rt(b,S){const F=r.get(b);if(b.version>0&&F.__version!==b.version){at(F,b,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+S)}const k={[uu]:n.REPEAT,[Dr]:n.CLAMP_TO_EDGE,[hu]:n.MIRRORED_REPEAT},Dt={[On]:n.NEAREST,[Iy]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},mt={[Fy]:n.NEVER,[Vy]:n.ALWAYS,[By]:n.LESS,[km]:n.LEQUAL,[zy]:n.EQUAL,[Gy]:n.GEQUAL,[ky]:n.GREATER,[Hy]:n.NOTEQUAL};function wt(b,S){if(S.type===Oi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Wn||S.magFilter===rc||S.magFilter===sa||S.magFilter===Nr||S.minFilter===Wn||S.minFilter===rc||S.minFilter===sa||S.minFilter===Nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,k[S.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,k[S.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,k[S.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Dt[S.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Dt[S.minFilter]),S.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===On||S.minFilter!==sa&&S.minFilter!==Nr||S.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(b,S){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",X));const q=S.source;let lt=_.get(q);lt===void 0&&(lt={},_.set(q,lt));const Q=it(S);if(Q!==b.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,F=!0),lt[Q].usedTimes++;const Pt=lt[b.__cacheKey];Pt!==void 0&&(lt[b.__cacheKey].usedTimes--,Pt.usedTimes===0&&j(S)),b.__cacheKey=Q,b.__webglTexture=lt[Q].texture}return F}function Wt(b,S,F){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);const lt=Ht(b,S),Q=S.source;e.bindTexture(q,b.__webglTexture,n.TEXTURE0+F);const Pt=r.get(Q);if(Q.version!==Pt.__version||lt===!0){e.activeTexture(n.TEXTURE0+F);const Mt=Ee.getPrimaries(Ee.workingColorSpace),Ct=S.colorSpace===ar?null:Ee.getPrimaries(S.colorSpace),At=S.colorSpace===ar||Mt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let _t=E(S.image,!1,s.maxTextureSize);_t=yt(S,_t);const Rt=a.convert(S.format,S.colorSpace),qt=a.convert(S.type);let Yt=N(S.internalFormat,Rt,qt,S.colorSpace,S.isVideoTexture);wt(q,S);let Nt;const $t=S.mipmaps,Qt=S.isVideoTexture!==!0,he=Pt.__version===void 0||lt===!0,G=Q.dataReady,zt=D(S,_t);if(S.isDepthTexture)Yt=P(S.format===Ds,S.type),he&&(Qt?e.texStorage2D(n.TEXTURE_2D,1,Yt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Yt,_t.width,_t.height,0,Rt,qt,null));else if(S.isDataTexture)if($t.length>0){Qt&&he&&e.texStorage2D(n.TEXTURE_2D,zt,Yt,$t[0].width,$t[0].height);for(let pt=0,St=$t.length;pt<St;pt++)Nt=$t[pt],Qt?G&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Nt.width,Nt.height,Rt,qt,Nt.data):e.texImage2D(n.TEXTURE_2D,pt,Yt,Nt.width,Nt.height,0,Rt,qt,Nt.data);S.generateMipmaps=!1}else Qt?(he&&e.texStorage2D(n.TEXTURE_2D,zt,Yt,_t.width,_t.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t.width,_t.height,Rt,qt,_t.data)):e.texImage2D(n.TEXTURE_2D,0,Yt,_t.width,_t.height,0,Rt,qt,_t.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,Yt,$t[0].width,$t[0].height,_t.depth);for(let pt=0,St=$t.length;pt<St;pt++)if(Nt=$t[pt],S.format!==Yn)if(Rt!==null)if(Qt){if(G)if(S.layerUpdates.size>0){const Ft=Yd(Nt.width,Nt.height,S.format,S.type);for(const kt of S.layerUpdates){const fe=Nt.data.subarray(kt*Ft/Nt.data.BYTES_PER_ELEMENT,(kt+1)*Ft/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,kt,Nt.width,Nt.height,1,Rt,fe,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Nt.width,Nt.height,_t.depth,Rt,Nt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Yt,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Nt.width,Nt.height,_t.depth,Rt,qt,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Yt,Nt.width,Nt.height,_t.depth,0,Rt,qt,Nt.data)}else{Qt&&he&&e.texStorage2D(n.TEXTURE_2D,zt,Yt,$t[0].width,$t[0].height);for(let pt=0,St=$t.length;pt<St;pt++)Nt=$t[pt],S.format!==Yn?Rt!==null?Qt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Nt.width,Nt.height,Rt,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Yt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?G&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Nt.width,Nt.height,Rt,qt,Nt.data):e.texImage2D(n.TEXTURE_2D,pt,Yt,Nt.width,Nt.height,0,Rt,qt,Nt.data)}else if(S.isDataArrayTexture)if(Qt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,Yt,_t.width,_t.height,_t.depth),G)if(S.layerUpdates.size>0){const pt=Yd(_t.width,_t.height,S.format,S.type);for(const St of S.layerUpdates){const Ft=_t.data.subarray(St*pt/_t.data.BYTES_PER_ELEMENT,(St+1)*pt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,_t.width,_t.height,1,Rt,qt,Ft)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,qt,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,_t.width,_t.height,_t.depth,0,Rt,qt,_t.data);else if(S.isData3DTexture)Qt?(he&&e.texStorage3D(n.TEXTURE_3D,zt,Yt,_t.width,_t.height,_t.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,qt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,_t.width,_t.height,_t.depth,0,Rt,qt,_t.data);else if(S.isFramebufferTexture){if(he)if(Qt)e.texStorage2D(n.TEXTURE_2D,zt,Yt,_t.width,_t.height);else{let pt=_t.width,St=_t.height;for(let Ft=0;Ft<zt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Yt,pt,St,0,Rt,qt,null),pt>>=1,St>>=1}}else if($t.length>0){if(Qt&&he){const pt=ft($t[0]);e.texStorage2D(n.TEXTURE_2D,zt,Yt,pt.width,pt.height)}for(let pt=0,St=$t.length;pt<St;pt++)Nt=$t[pt],Qt?G&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Rt,qt,Nt):e.texImage2D(n.TEXTURE_2D,pt,Yt,Rt,qt,Nt);S.generateMipmaps=!1}else if(Qt){if(he){const pt=ft(_t);e.texStorage2D(n.TEXTURE_2D,zt,Yt,pt.width,pt.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,qt,_t)}else e.texImage2D(n.TEXTURE_2D,0,Yt,Rt,qt,_t);g(S)&&y(q),Pt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function at(b,S,F){if(S.image.length!==6)return;const q=Ht(b,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);const Q=r.get(lt);if(lt.version!==Q.__version||q===!0){e.activeTexture(n.TEXTURE0+F);const Pt=Ee.getPrimaries(Ee.workingColorSpace),Mt=S.colorSpace===ar?null:Ee.getPrimaries(S.colorSpace),Ct=S.colorSpace===ar||Pt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const At=S.isCompressedTexture||S.image[0].isCompressedTexture,_t=S.image[0]&&S.image[0].isDataTexture,Rt=[];for(let St=0;St<6;St++)!At&&!_t?Rt[St]=E(S.image[St],!0,s.maxCubemapSize):Rt[St]=_t?S.image[St].image:S.image[St],Rt[St]=yt(S,Rt[St]);const qt=Rt[0],Yt=a.convert(S.format,S.colorSpace),Nt=a.convert(S.type),$t=N(S.internalFormat,Yt,Nt,S.colorSpace),Qt=S.isVideoTexture!==!0,he=Q.__version===void 0||q===!0,G=lt.dataReady;let zt=D(S,qt);wt(n.TEXTURE_CUBE_MAP,S);let pt;if(At){Qt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,$t,qt.width,qt.height);for(let St=0;St<6;St++){pt=Rt[St].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){const kt=pt[Ft];S.format!==Yn?Yt!==null?Qt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,kt.width,kt.height,Yt,kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,$t,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,0,0,kt.width,kt.height,Yt,Nt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft,$t,kt.width,kt.height,0,Yt,Nt,kt.data)}}}else{if(pt=S.mipmaps,Qt&&he){pt.length>0&&zt++;const St=ft(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,$t,St.width,St.height)}for(let St=0;St<6;St++)if(_t){Qt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Rt[St].width,Rt[St].height,Yt,Nt,Rt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,$t,Rt[St].width,Rt[St].height,0,Yt,Nt,Rt[St].data);for(let Ft=0;Ft<pt.length;Ft++){const fe=pt[Ft].image[St].image;Qt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,fe.width,fe.height,Yt,Nt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,$t,fe.width,fe.height,0,Yt,Nt,fe.data)}}else{Qt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Yt,Nt,Rt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,$t,Yt,Nt,Rt[St]);for(let Ft=0;Ft<pt.length;Ft++){const kt=pt[Ft];Qt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,0,0,Yt,Nt,kt.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft+1,$t,Yt,Nt,kt.image[St])}}}g(S)&&y(n.TEXTURE_CUBE_MAP),Q.__version=lt.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ht(b,S,F,q,lt,Q){const Pt=a.convert(F.format,F.colorSpace),Mt=a.convert(F.type),Ct=N(F.internalFormat,Pt,Mt,F.colorSpace);if(!r.get(S).__hasExternalTextures){const _t=Math.max(1,S.width>>Q),Rt=Math.max(1,S.height>>Q);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,Ct,_t,Rt,S.depth,0,Pt,Mt,null):e.texImage2D(lt,Q,Ct,_t,Rt,0,Pt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),et(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,lt,r.get(F).__webglTexture,0,Y(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,lt,r.get(F).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(b,S,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),S.depthBuffer){const q=S.depthTexture,lt=q&&q.isDepthTexture?q.type:null,Q=P(S.stencilBuffer,lt),Pt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=Y(S);et(S)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,Q,S.width,S.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,b)}else{const q=S.textures;for(let lt=0;lt<q.length;lt++){const Q=q[lt],Pt=a.convert(Q.format,Q.colorSpace),Mt=a.convert(Q.type),Ct=N(Q.internalFormat,Pt,Mt,Q.colorSpace),At=Y(S);F&&et(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Ct,S.width,S.height):et(S)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(b,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),dt(S.depthTexture,0);const q=r.get(S.depthTexture).__webglTexture,lt=Y(S);if(S.depthTexture.format===Ts)et(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(S.depthTexture.format===Ds)et(S)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function gt(b){const S=r.get(b),F=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const q=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",lt)};q.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=q}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");H(S.__webglFramebuffer,b)}else if(F){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),vt(S.__webglDepthbuffer[q],b,!1);else{const lt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),vt(S.__webglDepthbuffer,b,!1);else{const q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(b,S,F){const q=r.get(b);S!==void 0&&ht(q.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&gt(b)}function Tt(b){const S=b.texture,F=r.get(b),q=r.get(S);b.addEventListener("dispose",z);const lt=b.textures,Q=b.isWebGLCubeRenderTarget===!0,Pt=lt.length>1;if(Pt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,l.memory.textures++),Q){F.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)F.__webglFramebuffer[Mt][Ct]=n.createFramebuffer()}else F.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)F.__webglFramebuffer[Mt]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){const At=r.get(lt[Mt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),l.memory.textures++)}if(b.samples>0&&et(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){const Ct=lt[Mt];F.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[Mt]);const At=a.convert(Ct.format,Ct.colorSpace),_t=a.convert(Ct.type),Rt=N(Ct.internalFormat,At,_t,Ct.colorSpace,b.isXRRenderTarget===!0),qt=Y(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Rt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,F.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(F.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),wt(n.TEXTURE_CUBE_MAP,S);for(let Mt=0;Mt<6;Mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ht(F.__webglFramebuffer[Mt][Ct],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else ht(F.__webglFramebuffer[Mt],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(S)&&y(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Mt=0,Ct=lt.length;Mt<Ct;Mt++){const At=lt[Mt],_t=r.get(At);e.bindTexture(n.TEXTURE_2D,_t.__webglTexture),wt(n.TEXTURE_2D,At),ht(F.__webglFramebuffer,b,At,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,0),g(At)&&y(n.TEXTURE_2D)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Mt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,q.__webglTexture),wt(Mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)ht(F.__webglFramebuffer[Ct],b,S,n.COLOR_ATTACHMENT0,Mt,Ct);else ht(F.__webglFramebuffer,b,S,n.COLOR_ATTACHMENT0,Mt,0);g(S)&&y(Mt),e.unbindTexture()}b.depthBuffer&&gt(b)}function R(b){const S=b.textures;for(let F=0,q=S.length;F<q;F++){const lt=S[F];if(g(lt)){const Q=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Pt=r.get(lt).__webglTexture;e.bindTexture(Q,Pt),y(Q),e.unbindTexture()}}}const O=[],w=[];function J(b){if(b.samples>0){if(et(b)===!1){const S=b.textures,F=b.width,q=b.height;let lt=n.COLOR_BUFFER_BIT;const Q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=r.get(b),Mt=S.length>1;if(Mt)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const At=r.get(S[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,F,q,0,0,F,q,lt,n.NEAREST),h===!0&&(O.length=0,w.length=0,O.push(n.COLOR_ATTACHMENT0+Ct),b.depthBuffer&&b.resolveDepthBuffer===!1&&(O.push(Q),w.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const At=r.get(S[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&h){const S=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Y(b){return Math.min(s.maxSamples,b.samples)}function et(b){const S=r.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function st(b){const S=l.render.frame;p.get(b)!==S&&(p.set(b,S),b.update())}function yt(b,S){const F=b.colorSpace,q=b.format,lt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==fr&&F!==ar&&(Ee.getTransfer(F)===Le?(q!==Yn||lt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function ft(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(d.width=b.naturalWidth||b.width,d.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(d.width=b.displayWidth,d.height=b.displayHeight):(d.width=b.width,d.height=b.height),d}this.allocateTextureUnit=tt,this.resetTextureUnits=C,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=W,this.setTextureCube=rt,this.rebindTextures=$,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=et}function jb(n,t){function e(r,s=ar){let a;const l=Ee.getTransfer(s);if(r===zi)return n.UNSIGNED_BYTE;if(r===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===dh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Im)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Rm)return n.BYTE;if(r===Lm)return n.SHORT;if(r===Co)return n.UNSIGNED_SHORT;if(r===hh)return n.INT;if(r===Gr)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Io)return n.HALF_FLOAT;if(r===Dm)return n.ALPHA;if(r===Nm)return n.RGB;if(r===Yn)return n.RGBA;if(r===Om)return n.LUMINANCE;if(r===Um)return n.LUMINANCE_ALPHA;if(r===Ts)return n.DEPTH_COMPONENT;if(r===Ds)return n.DEPTH_STENCIL;if(r===Fm)return n.RED;if(r===ph)return n.RED_INTEGER;if(r===Bm)return n.RG;if(r===mh)return n.RG_INTEGER;if(r===_h)return n.RGBA_INTEGER;if(r===Da||r===Na||r===Oa||r===Ua)if(l===Le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Da)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Da)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Na)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fu||r===du||r===pu||r===mu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===fu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===du)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_u||r===gu||r===vu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===_u||r===gu)return l===Le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xu||r===yu||r===Mu||r===Su||r===Eu||r===Tu||r===bu||r===wu||r===Au||r===Pu||r===Cu||r===Ru||r===Lu||r===Iu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Su)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Eu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Tu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Au)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Pu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ru)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Iu)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fa||r===Du||r===Nu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Fa)return l===Le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Du)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Nu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zm||r===Ou||r===Uu||r===Fu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Fa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ou)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Uu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Is?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:e}}class $b extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class wa extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jb={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let s=null,a=null,l=null;const u=this._targetRay,h=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(const E of t.hand.values()){const g=e.getJointPose(E,r),y=this._getHandJoint(d,E);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}const p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],_=p.position.distanceTo(m.position),x=.02,M=.005;d.inputState.pinching&&_>x+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&_<=x-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(s=e.getPose(t.targetRaySpace,r),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Jb)))}return u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const r=new wa;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}}const Qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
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

}`;class ew{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,r){if(this.texture===null){const s=new Mn,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=r.depthNear||e.depthFar!=r.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,r=new Hi({vertexShader:Qb,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fi(new _l(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nw extends Zr{constructor(t,e){super();const r=this;let s=null,a=1,l=null,u="local-floor",h=1,d=null,p=null,m=null,_=null,x=null,M=null;const E=new ew,g=e.getContextAttributes();let y=null,N=null;const P=[],D=[],X=new ce;let z=null;const U=new Nn;U.layers.enable(1),U.viewport=new Oe;const j=new Nn;j.layers.enable(2),j.viewport=new Oe;const bt=[U,j],T=new $b;T.layers.enable(1),T.layers.enable(2);let C=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ht=P[at];return ht===void 0&&(ht=new Dc,P[at]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(at){let ht=P[at];return ht===void 0&&(ht=new Dc,P[at]=ht),ht.getGripSpace()},this.getHand=function(at){let ht=P[at];return ht===void 0&&(ht=new Dc,P[at]=ht),ht.getHandSpace()};function it(at){const ht=D.indexOf(at.inputSource);if(ht===-1)return;const vt=P[ht];vt!==void 0&&(vt.update(at.inputSource,at.frame,d||l),vt.dispatchEvent({type:at.type,data:at.inputSource}))}function dt(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",dt),s.removeEventListener("inputsourceschange",xt);for(let at=0;at<P.length;at++){const ht=D[at];ht!==null&&(D[at]=null,P[at].disconnect(ht))}C=null,tt=null,E.reset(),t.setRenderTarget(y),x=null,_=null,m=null,s=null,N=null,Wt.stop(),r.isPresenting=!1,t.setPixelRatio(z),t.setSize(X.width,X.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){a=at,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){u=at,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(at){d=at},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",dt),s.addEventListener("inputsourceschange",xt),g.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(X),s.renderState.layers===void 0){const ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),N=new Vr(x.framebufferWidth,x.framebufferHeight,{format:Yn,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,vt=null,H=null;g.depth&&(H=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Ds:Ts,vt=g.stencil?Is:Gr);const gt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:a};m=new XRWebGLBinding(s,e),_=m.createProjectionLayer(gt),s.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),N=new Vr(_.textureWidth,_.textureHeight,{format:Yn,type:zi,depthTexture:new t_(_.textureWidth,_.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(h),d=null,l=await s.requestReferenceSpace(u),Wt.setContext(s),Wt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function xt(at){for(let ht=0;ht<at.removed.length;ht++){const vt=at.removed[ht],H=D.indexOf(vt);H>=0&&(D[H]=null,P[H].disconnect(vt))}for(let ht=0;ht<at.added.length;ht++){const vt=at.added[ht];let H=D.indexOf(vt);if(H===-1){for(let $=0;$<P.length;$++)if($>=D.length){D.push(vt),H=$;break}else if(D[$]===null){D[$]=vt,H=$;break}if(H===-1)break}const gt=P[H];gt&&gt.connect(vt)}}const W=new nt,rt=new nt;function k(at,ht,vt){W.setFromMatrixPosition(ht.matrixWorld),rt.setFromMatrixPosition(vt.matrixWorld);const H=W.distanceTo(rt),gt=ht.projectionMatrix.elements,$=vt.projectionMatrix.elements,Tt=gt[14]/(gt[10]-1),R=gt[14]/(gt[10]+1),O=(gt[9]+1)/gt[5],w=(gt[9]-1)/gt[5],J=(gt[8]-1)/gt[0],Y=($[8]+1)/$[0],et=Tt*J,st=Tt*Y,yt=H/(-J+Y),ft=yt*-J;if(ht.matrixWorld.decompose(at.position,at.quaternion,at.scale),at.translateX(ft),at.translateZ(yt),at.matrixWorld.compose(at.position,at.quaternion,at.scale),at.matrixWorldInverse.copy(at.matrixWorld).invert(),gt[10]===-1)at.projectionMatrix.copy(ht.projectionMatrix),at.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const b=Tt+yt,S=R+yt,F=et-ft,q=st+(H-ft),lt=O*R/S*b,Q=w*R/S*b;at.projectionMatrix.makePerspective(F,q,lt,Q,b,S),at.projectionMatrixInverse.copy(at.projectionMatrix).invert()}}function Dt(at,ht){ht===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ht.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let ht=at.near,vt=at.far;E.texture!==null&&(E.depthNear>0&&(ht=E.depthNear),E.depthFar>0&&(vt=E.depthFar)),T.near=j.near=U.near=ht,T.far=j.far=U.far=vt,(C!==T.near||tt!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,tt=T.far);const H=at.parent,gt=T.cameras;Dt(T,H);for(let $=0;$<gt.length;$++)Dt(gt[$],H);gt.length===2?k(T,U,j):T.projectionMatrix.copy(U.projectionMatrix),mt(at,T,H)};function mt(at,ht,vt){vt===null?at.matrix.copy(ht.matrixWorld):(at.matrix.copy(vt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ht.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ht.projectionMatrix),at.projectionMatrixInverse.copy(ht.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Bu*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(_===null&&x===null))return h},this.setFoveation=function(at){h=at,_!==null&&(_.fixedFoveation=at),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=at)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(T)};let wt=null;function Ht(at,ht){if(p=ht.getViewerPose(d||l),M=ht,p!==null){const vt=p.views;x!==null&&(t.setRenderTargetFramebuffer(N,x.framebuffer),t.setRenderTarget(N));let H=!1;vt.length!==T.cameras.length&&(T.cameras.length=0,H=!0);for(let $=0;$<vt.length;$++){const Tt=vt[$];let R=null;if(x!==null)R=x.getViewport(Tt);else{const w=m.getViewSubImage(_,Tt);R=w.viewport,$===0&&(t.setRenderTargetTextures(N,w.colorTexture,_.ignoreDepthValues?void 0:w.depthStencilTexture),t.setRenderTarget(N))}let O=bt[$];O===void 0&&(O=new Nn,O.layers.enable($),O.viewport=new Oe,bt[$]=O),O.matrix.fromArray(Tt.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Tt.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(R.x,R.y,R.width,R.height),$===0&&(T.matrix.copy(O.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),H===!0&&T.cameras.push(O)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){const $=m.getDepthInformation(vt[0]);$&&$.isValid&&$.texture&&E.init(t,$,s.renderState)}}for(let vt=0;vt<P.length;vt++){const H=D[vt],gt=P[vt];H!==null&&gt!==void 0&&gt.update(H,ht,d||l)}wt&&wt(at,ht),ht.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ht}),M=null}const Wt=new Qm;Wt.setAnimationLoop(Ht),this.setAnimationLoop=function(at){wt=at},this.dispose=function(){}}}const wr=new ki,iw=new Ue;function rw(n,t){function e(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function r(g,y){y.color.getRGB(g.fogColor.value,Km(n)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function s(g,y,N,P,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(g,y):y.isMeshToonMaterial?(a(g,y),m(g,y)):y.isMeshPhongMaterial?(a(g,y),p(g,y)):y.isMeshStandardMaterial?(a(g,y),_(g,y),y.isMeshPhysicalMaterial&&x(g,y,D)):y.isMeshMatcapMaterial?(a(g,y),M(g,y)):y.isMeshDepthMaterial?a(g,y):y.isMeshDistanceMaterial?(a(g,y),E(g,y)):y.isMeshNormalMaterial?a(g,y):y.isLineBasicMaterial?(l(g,y),y.isLineDashedMaterial&&u(g,y)):y.isPointsMaterial?h(g,y,N,P):y.isSpriteMaterial?d(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,e(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===yn&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,e(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===yn&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,e(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,e(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);const N=t.get(y),P=N.envMap,D=N.envMapRotation;P&&(g.envMap.value=P,wr.copy(D),wr.x*=-1,wr.y*=-1,wr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),g.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(wr)),g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,g.aoMapTransform))}function l(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform))}function u(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function h(g,y,N,P){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*N,g.scale.value=P*.5,y.map&&(g.map.value=y.map,e(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function d(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,e(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,e(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function p(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function m(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function _(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function x(g,y,N){g.ior.value=y.ior,y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===yn&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=N.texture,g.transmissionSamplerSize.value.set(N.width,N.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,y){y.matcap&&(g.matcap.value=y.matcap)}function E(g,y){const N=t.get(y).light;g.referencePosition.value.setFromMatrixPosition(N.matrixWorld),g.nearDistance.value=N.shadow.camera.near,g.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:s}}function sw(n,t,e,r){let s={},a={},l=[];const u=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(N,P){const D=P.program;r.uniformBlockBinding(N,D)}function d(N,P){let D=s[N.id];D===void 0&&(M(N),D=p(N),s[N.id]=D,N.addEventListener("dispose",g));const X=P.program;r.updateUBOMapping(N,X);const z=t.render.frame;a[N.id]!==z&&(_(N),a[N.id]=z)}function p(N){const P=m();N.__bindingPointIndex=P;const D=n.createBuffer(),X=N.__size,z=N.usage;return n.bindBuffer(n.UNIFORM_BUFFER,D),n.bufferData(n.UNIFORM_BUFFER,X,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,D),D}function m(){for(let N=0;N<u;N++)if(l.indexOf(N)===-1)return l.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const P=s[N.id],D=N.uniforms,X=N.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let z=0,U=D.length;z<U;z++){const j=Array.isArray(D[z])?D[z]:[D[z]];for(let bt=0,T=j.length;bt<T;bt++){const C=j[bt];if(x(C,z,bt,X)===!0){const tt=C.__offset,it=Array.isArray(C.value)?C.value:[C.value];let dt=0;for(let xt=0;xt<it.length;xt++){const W=it[xt],rt=E(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,tt+dt,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,dt),dt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,tt,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(N,P,D,X){const z=N.value,U=P+"_"+D;if(X[U]===void 0)return typeof z=="number"||typeof z=="boolean"?X[U]=z:X[U]=z.clone(),!0;{const j=X[U];if(typeof z=="number"||typeof z=="boolean"){if(j!==z)return X[U]=z,!0}else if(j.equals(z)===!1)return j.copy(z),!0}return!1}function M(N){const P=N.uniforms;let D=0;const X=16;for(let U=0,j=P.length;U<j;U++){const bt=Array.isArray(P[U])?P[U]:[P[U]];for(let T=0,C=bt.length;T<C;T++){const tt=bt[T],it=Array.isArray(tt.value)?tt.value:[tt.value];for(let dt=0,xt=it.length;dt<xt;dt++){const W=it[dt],rt=E(W),k=D%X,Dt=k%rt.boundary,mt=k+Dt;D+=Dt,mt!==0&&X-mt<rt.storage&&(D+=X-mt),tt.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=D,D+=rt.storage}}}const z=D%X;return z>0&&(D+=X-z),N.__size=D,N.__cache={},this}function E(N){const P={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(P.boundary=4,P.storage=4):N.isVector2?(P.boundary=8,P.storage=8):N.isVector3||N.isColor?(P.boundary=16,P.storage=12):N.isVector4?(P.boundary=16,P.storage=16):N.isMatrix3?(P.boundary=48,P.storage=48):N.isMatrix4?(P.boundary=64,P.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),P}function g(N){const P=N.target;P.removeEventListener("dispose",g);const D=l.indexOf(P.__bindingPointIndex);l.splice(D,1),n.deleteBuffer(s[P.id]),delete s[P.id],delete a[P.id]}function y(){for(const N in s)n.deleteBuffer(s[N]);l=[],s={},a={}}return{bind:h,update:d,dispose:y}}class ow{constructor(t={}){const{canvas:e=Zy(),context:r=null,depth:s=!0,stencil:a=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=l;const x=new Uint32Array(4),M=new Int32Array(4);let E=null,g=null;const y=[],N=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=cr,this.toneMappingExposure=1;const P=this;let D=!1,X=0,z=0,U=null,j=-1,bt=null;const T=new Oe,C=new Oe;let tt=null;const it=new xe(0);let dt=0,xt=e.width,W=e.height,rt=1,k=null,Dt=null;const mt=new Oe(0,0,xt,W),wt=new Oe(0,0,xt,W);let Ht=!1;const Wt=new Jm;let at=!1,ht=!1;const vt=new Ue,H=new Ue,gt=new nt,$=new Oe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function O(){return U===null?rt:1}let w=r;function J(I,V){return e.getContext(I,V)}try{const I={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uh}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",kt,!1),w===null){const V="webgl2";if(w=J(V,I),w===null)throw J(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Y,et,st,yt,ft,b,S,F,q,lt,Q,Pt,Mt,Ct,At,_t,Rt,qt,Yt,Nt,$t,Qt,he,G;function zt(){Y=new hT(w),Y.init(),Qt=new jb(w,Y),et=new rT(w,Y,t,Qt),st=new qb(w),et.reverseDepthBuffer&&st.buffers.depth.setReversed(!0),yt=new pT(w),ft=new Ib,b=new Kb(w,Y,st,ft,et,Qt,yt),S=new oT(P),F=new uT(P),q=new yM(w),he=new nT(w,q),lt=new fT(w,q,yt,he),Q=new _T(w,lt,q,yt),Yt=new mT(w,et,b),_t=new sT(ft),Pt=new Lb(P,S,F,Y,et,he,_t),Mt=new rw(P,ft),Ct=new Nb,At=new kb(Y),qt=new eT(P,S,F,st,Q,_,h),Rt=new Xb(P,Q,et),G=new sw(w,yt,et,st),Nt=new iT(w,Y,yt),$t=new dT(w,Y,yt),yt.programs=Pt.programs,P.capabilities=et,P.extensions=Y,P.properties=ft,P.renderLists=Ct,P.shadowMap=Rt,P.state=st,P.info=yt}zt();const pt=new nw(P,w);this.xr=pt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const I=Y.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Y.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(I){I!==void 0&&(rt=I,this.setSize(xt,W,!1))},this.getSize=function(I){return I.set(xt,W)},this.setSize=function(I,V,ot=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xt=I,W=V,e.width=Math.floor(I*rt),e.height=Math.floor(V*rt),ot===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(xt*rt,W*rt).floor()},this.setDrawingBufferSize=function(I,V,ot){xt=I,W=V,rt=ot,e.width=Math.floor(I*ot),e.height=Math.floor(V*ot),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(mt)},this.setViewport=function(I,V,ot,ct){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,V,ot,ct),st.viewport(T.copy(mt).multiplyScalar(rt).round())},this.getScissor=function(I){return I.copy(wt)},this.setScissor=function(I,V,ot,ct){I.isVector4?wt.set(I.x,I.y,I.z,I.w):wt.set(I,V,ot,ct),st.scissor(C.copy(wt).multiplyScalar(rt).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(I){st.setScissorTest(Ht=I)},this.setOpaqueSort=function(I){k=I},this.setTransparentSort=function(I){Dt=I},this.getClearColor=function(I){return I.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(I=!0,V=!0,ot=!0){let ct=0;if(I){let Z=!1;if(U!==null){const It=U.texture.format;Z=It===_h||It===mh||It===ph}if(Z){const It=U.texture.type,Ut=It===zi||It===Gr||It===Co||It===Is||It===fh||It===dh,Gt=qt.getClearColor(),Vt=qt.getClearAlpha(),Kt=Gt.r,Jt=Gt.g,Zt=Gt.b;Ut?(x[0]=Kt,x[1]=Jt,x[2]=Zt,x[3]=Vt,w.clearBufferuiv(w.COLOR,0,x)):(M[0]=Kt,M[1]=Jt,M[2]=Zt,M[3]=Vt,w.clearBufferiv(w.COLOR,0,M))}else ct|=w.COLOR_BUFFER_BIT}V&&(ct|=w.DEPTH_BUFFER_BIT,w.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ot&&(ct|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),Ct.dispose(),At.dispose(),ft.dispose(),S.dispose(),F.dispose(),Q.dispose(),he.dispose(),G.dispose(),Pt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Fo),pt.removeEventListener("sessionend",Bo),gi.stop()};function St(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const I=yt.autoReset,V=Rt.enabled,ot=Rt.autoUpdate,ct=Rt.needsUpdate,Z=Rt.type;zt(),yt.autoReset=I,Rt.enabled=V,Rt.autoUpdate=ot,Rt.needsUpdate=ct,Rt.type=Z}function kt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){const V=I.target;V.removeEventListener("dispose",fe),De(V)}function De(I){tn(I),ft.remove(I)}function tn(I){const V=ft.get(I).programs;V!==void 0&&(V.forEach(function(ot){Pt.releaseProgram(ot)}),I.isShaderMaterial&&Pt.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,ot,ct,Z,It){V===null&&(V=Tt);const Ut=Z.isMesh&&Z.matrixWorld.determinant()<0,Gt=zo(I,V,ot,ct,Z);st.setMaterial(ct,Ut);let Vt=ot.index,Kt=1;if(ct.wireframe===!0){if(Vt=lt.getWireframeAttribute(ot),Vt===void 0)return;Kt=2}const Jt=ot.drawRange,Zt=ot.attributes.position;let ge=Jt.start*Kt,ye=(Jt.start+Jt.count)*Kt;It!==null&&(ge=Math.max(ge,It.start*Kt),ye=Math.min(ye,(It.start+It.count)*Kt)),Vt!==null?(ge=Math.max(ge,0),ye=Math.min(ye,Vt.count)):Zt!=null&&(ge=Math.max(ge,0),ye=Math.min(ye,Zt.count));const Ce=ye-ge;if(Ce<0||Ce===1/0)return;he.setup(Z,ct,Gt,ot,Vt);let nn,ue=Nt;if(Vt!==null&&(nn=q.get(Vt),ue=$t,ue.setIndex(nn)),Z.isMesh)ct.wireframe===!0?(st.setLineWidth(ct.wireframeLinewidth*O()),ue.setMode(w.LINES)):ue.setMode(w.TRIANGLES);else if(Z.isLine){let Lt=ct.linewidth;Lt===void 0&&(Lt=1),st.setLineWidth(Lt*O()),Z.isLineSegments?ue.setMode(w.LINES):Z.isLineLoop?ue.setMode(w.LINE_LOOP):ue.setMode(w.LINE_STRIP)}else Z.isPoints?ue.setMode(w.POINTS):Z.isSprite&&ue.setMode(w.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ue.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Lt=Z._multiDrawStarts,se=Z._multiDrawCounts,de=Z._multiDrawCount,Ze=Vt?q.get(Vt).bytesPerElement:1,bn=ft.get(ct).currentProgram.getUniforms();for(let Ke=0;Ke<de;Ke++)bn.setValue(w,"_gl_DrawID",Ke),ue.render(Lt[Ke]/Ze,se[Ke])}else if(Z.isInstancedMesh)ue.renderInstances(ge,Ce,Z.count);else if(ot.isInstancedBufferGeometry){const Lt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,se=Math.min(ot.instanceCount,Lt);ue.renderInstances(ge,Ce,se)}else ue.render(ge,Ce)};function _e(I,V,ot){I.transparent===!0&&I.side===Di&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,pr(I,V,ot),I.side=hr,I.needsUpdate=!0,pr(I,V,ot),I.side=Di):pr(I,V,ot)}this.compile=function(I,V,ot=null){ot===null&&(ot=I),g=At.get(ot),g.init(V),N.push(g),ot.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),I!==ot&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();const ct=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const It=Z.material;if(It)if(Array.isArray(It))for(let Ut=0;Ut<It.length;Ut++){const Gt=It[Ut];_e(Gt,ot,Z),ct.add(Gt)}else _e(It,ot,Z),ct.add(It)}),N.pop(),g=null,ct},this.compileAsync=function(I,V,ot=null){const ct=this.compile(I,V,ot);return new Promise(Z=>{function It(){if(ct.forEach(function(Ut){ft.get(Ut).currentProgram.isReady()&&ct.delete(Ut)}),ct.size===0){Z(I);return}setTimeout(It,10)}Y.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let en=null;function En(I){en&&en(I)}function Fo(){gi.stop()}function Bo(){gi.start()}const gi=new Qm;gi.setAnimationLoop(En),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(I){en=I,pt.setAnimationLoop(I),I===null?gi.stop():gi.start()},pt.addEventListener("sessionstart",Fo),pt.addEventListener("sessionend",Bo),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(V),V=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,V,U),g=At.get(I,N.length),g.init(V),N.push(g),H.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Wt.setFromProjectionMatrix(H),ht=this.localClippingEnabled,at=_t.init(this.clippingPlanes,ht),E=Ct.get(I,y.length),E.init(),y.push(E),pt.enabled===!0&&pt.isPresenting===!0){const It=P.xr.getDepthSensingMesh();It!==null&&Fs(It,V,-1/0,P.sortObjects)}Fs(I,V,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(k,Dt),R=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,R&&qt.addToRenderList(E,I),this.info.render.frame++,at===!0&&_t.beginShadows();const ot=g.state.shadowsArray;Rt.render(ot,I,V),at===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=E.opaque,Z=E.transmissive;if(g.setupLights(),V.isArrayCamera){const It=V.cameras;if(Z.length>0)for(let Ut=0,Gt=It.length;Ut<Gt;Ut++){const Vt=It[Ut];Xt(ct,Z,I,Vt)}R&&qt.render(I);for(let Ut=0,Gt=It.length;Ut<Gt;Ut++){const Vt=It[Ut];Tn(E,I,Vt,Vt.viewport)}}else Z.length>0&&Xt(ct,Z,I,V),R&&qt.render(I),Tn(E,I,V);U!==null&&(b.updateMultisampleRenderTarget(U),b.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(P,I,V),he.resetDefaultState(),j=-1,bt=null,N.pop(),N.length>0?(g=N[N.length-1],at===!0&&_t.setGlobalState(P.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?E=y[y.length-1]:E=null};function Fs(I,V,ot,ct){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Wt.intersectsSprite(I)){ct&&$.setFromMatrixPosition(I.matrixWorld).applyMatrix4(H);const Ut=Q.update(I),Gt=I.material;Gt.visible&&E.push(I,Ut,Gt,ot,$.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Wt.intersectsObject(I))){const Ut=Q.update(I),Gt=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),$.copy(Ut.boundingSphere.center)),$.applyMatrix4(I.matrixWorld).applyMatrix4(H)),Array.isArray(Gt)){const Vt=Ut.groups;for(let Kt=0,Jt=Vt.length;Kt<Jt;Kt++){const Zt=Vt[Kt],ge=Gt[Zt.materialIndex];ge&&ge.visible&&E.push(I,Ut,ge,ot,$.z,Zt)}}else Gt.visible&&E.push(I,Ut,Gt,ot,$.z,null)}}const It=I.children;for(let Ut=0,Gt=It.length;Ut<Gt;Ut++)Fs(It[Ut],V,ot,ct)}function Tn(I,V,ot,ct){const Z=I.opaque,It=I.transmissive,Ut=I.transparent;g.setupLightsView(ot),at===!0&&_t.setGlobalState(P.clippingPlanes,ot),ct&&st.viewport(T.copy(ct)),Z.length>0&&dr(Z,V,ot),It.length>0&&dr(It,V,ot),Ut.length>0&&dr(Ut,V,ot),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Xt(I,V,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ct.id]===void 0&&(g.state.transmissionRenderTarget[ct.id]=new Vr(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Io:zi,minFilter:Nr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const It=g.state.transmissionRenderTarget[ct.id],Ut=ct.viewport||T;It.setSize(Ut.z,Ut.w);const Gt=P.getRenderTarget();P.setRenderTarget(It),P.getClearColor(it),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),R&&qt.render(ot);const Vt=P.toneMapping;P.toneMapping=cr;const Kt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),g.setupLightsView(ct),at===!0&&_t.setGlobalState(P.clippingPlanes,ct),dr(I,ot,ct),b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Zt=0,ge=V.length;Zt<ge;Zt++){const ye=V[Zt],Ce=ye.object,nn=ye.geometry,ue=ye.material,Lt=ye.group;if(ue.side===Di&&Ce.layers.test(ct.layers)){const se=ue.side;ue.side=yn,ue.needsUpdate=!0,Bs(Ce,ot,ct,nn,ue,Lt),ue.side=se,ue.needsUpdate=!0,Jt=!0}}Jt===!0&&(b.updateMultisampleRenderTarget(It),b.updateRenderTargetMipmap(It))}P.setRenderTarget(Gt),P.setClearColor(it,dt),Kt!==void 0&&(ct.viewport=Kt),P.toneMapping=Vt}function dr(I,V,ot){const ct=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,It=I.length;Z<It;Z++){const Ut=I[Z],Gt=Ut.object,Vt=Ut.geometry,Kt=ct===null?Ut.material:ct,Jt=Ut.group;Gt.layers.test(ot.layers)&&Bs(Gt,V,ot,Vt,Kt,Jt)}}function Bs(I,V,ot,ct,Z,It){I.onBeforeRender(P,V,ot,ct,Z,It),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(P,V,ot,ct,I,It),Z.transparent===!0&&Z.side===Di&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,P.renderBufferDirect(ot,V,ct,Z,I,It),Z.side=hr,Z.needsUpdate=!0,P.renderBufferDirect(ot,V,ct,Z,I,It),Z.side=Di):P.renderBufferDirect(ot,V,ct,Z,I,It),I.onAfterRender(P,V,ot,ct,Z,It)}function pr(I,V,ot){V.isScene!==!0&&(V=Tt);const ct=ft.get(I),Z=g.state.lights,It=g.state.shadowsArray,Ut=Z.state.version,Gt=Pt.getParameters(I,Z.state,It,V,ot),Vt=Pt.getProgramCacheKey(Gt);let Kt=ct.programs;ct.environment=I.isMeshStandardMaterial?V.environment:null,ct.fog=V.fog,ct.envMap=(I.isMeshStandardMaterial?F:S).get(I.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Kt===void 0&&(I.addEventListener("dispose",fe),Kt=new Map,ct.programs=Kt);let Jt=Kt.get(Vt);if(Jt!==void 0){if(ct.currentProgram===Jt&&ct.lightsStateVersion===Ut)return qr(I,Gt),Jt}else Gt.uniforms=Pt.getUniforms(I),I.onBeforeCompile(Gt,P),Jt=Pt.acquireProgram(Gt,Vt),Kt.set(Vt,Jt),ct.uniforms=Gt.uniforms;const Zt=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Zt.clippingPlanes=_t.uniform),qr(I,Gt),ct.needsLights=ko(I),ct.lightsStateVersion=Ut,ct.needsLights&&(Zt.ambientLightColor.value=Z.state.ambient,Zt.lightProbe.value=Z.state.probe,Zt.directionalLights.value=Z.state.directional,Zt.directionalLightShadows.value=Z.state.directionalShadow,Zt.spotLights.value=Z.state.spot,Zt.spotLightShadows.value=Z.state.spotShadow,Zt.rectAreaLights.value=Z.state.rectArea,Zt.ltc_1.value=Z.state.rectAreaLTC1,Zt.ltc_2.value=Z.state.rectAreaLTC2,Zt.pointLights.value=Z.state.point,Zt.pointLightShadows.value=Z.state.pointShadow,Zt.hemisphereLights.value=Z.state.hemi,Zt.directionalShadowMap.value=Z.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Zt.spotShadowMap.value=Z.state.spotShadowMap,Zt.spotLightMatrix.value=Z.state.spotLightMatrix,Zt.spotLightMap.value=Z.state.spotLightMap,Zt.pointShadowMap.value=Z.state.pointShadowMap,Zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ct.currentProgram=Jt,ct.uniformsList=null,Jt}function zs(I){if(I.uniformsList===null){const V=I.currentProgram.getUniforms();I.uniformsList=ka.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function qr(I,V){const ot=ft.get(I);ot.outputColorSpace=V.outputColorSpace,ot.batching=V.batching,ot.batchingColor=V.batchingColor,ot.instancing=V.instancing,ot.instancingColor=V.instancingColor,ot.instancingMorph=V.instancingMorph,ot.skinning=V.skinning,ot.morphTargets=V.morphTargets,ot.morphNormals=V.morphNormals,ot.morphColors=V.morphColors,ot.morphTargetsCount=V.morphTargetsCount,ot.numClippingPlanes=V.numClippingPlanes,ot.numIntersection=V.numClipIntersection,ot.vertexAlphas=V.vertexAlphas,ot.vertexTangents=V.vertexTangents,ot.toneMapping=V.toneMapping}function zo(I,V,ot,ct,Z){V.isScene!==!0&&(V=Tt),b.resetTextureUnits();const It=V.fog,Ut=ct.isMeshStandardMaterial?V.environment:null,Gt=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:fr,Vt=(ct.isMeshStandardMaterial?F:S).get(ct.envMap||Ut),Kt=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Jt=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Zt=!!ot.morphAttributes.position,ge=!!ot.morphAttributes.normal,ye=!!ot.morphAttributes.color;let Ce=cr;ct.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ce=P.toneMapping);const nn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ue=nn!==void 0?nn.length:0,Lt=ft.get(ct),se=g.state.lights;if(at===!0&&(ht===!0||I!==bt)){const Re=I===bt&&ct.id===j;_t.setState(ct,I,Re)}let de=!1;ct.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==se.state.version||Lt.outputColorSpace!==Gt||Z.isBatchedMesh&&Lt.batching===!1||!Z.isBatchedMesh&&Lt.batching===!0||Z.isBatchedMesh&&Lt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Lt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Lt.instancing===!1||!Z.isInstancedMesh&&Lt.instancing===!0||Z.isSkinnedMesh&&Lt.skinning===!1||!Z.isSkinnedMesh&&Lt.skinning===!0||Z.isInstancedMesh&&Lt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Lt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Lt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Lt.instancingMorph===!1&&Z.morphTexture!==null||Lt.envMap!==Vt||ct.fog===!0&&Lt.fog!==It||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==_t.numPlanes||Lt.numIntersection!==_t.numIntersection)||Lt.vertexAlphas!==Kt||Lt.vertexTangents!==Jt||Lt.morphTargets!==Zt||Lt.morphNormals!==ge||Lt.morphColors!==ye||Lt.toneMapping!==Ce||Lt.morphTargetsCount!==ue)&&(de=!0):(de=!0,Lt.__version=ct.version);let Ze=Lt.currentProgram;de===!0&&(Ze=pr(ct,V,Z));let bn=!1,Ke=!1,te=!1;const ne=Ze.getUniforms(),Rn=Lt.uniforms;if(st.useProgram(Ze.program)&&(bn=!0,Ke=!0,te=!0),ct.id!==j&&(j=ct.id,Ke=!0),bn||bt!==I){et.reverseDepthBuffer?(vt.copy(I.projectionMatrix),Yy(vt),Ky(vt),ne.setValue(w,"projectionMatrix",vt)):ne.setValue(w,"projectionMatrix",I.projectionMatrix),ne.setValue(w,"viewMatrix",I.matrixWorldInverse);const Re=ne.map.cameraPosition;Re!==void 0&&Re.setValue(w,gt.setFromMatrixPosition(I.matrixWorld)),et.logarithmicDepthBuffer&&ne.setValue(w,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ne.setValue(w,"isOrthographic",I.isOrthographicCamera===!0),bt!==I&&(bt=I,Ke=!0,te=!0)}if(Z.isSkinnedMesh){ne.setOptional(w,Z,"bindMatrix"),ne.setOptional(w,Z,"bindMatrixInverse");const Re=Z.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ne.setValue(w,"boneTexture",Re.boneTexture,b))}Z.isBatchedMesh&&(ne.setOptional(w,Z,"batchingTexture"),ne.setValue(w,"batchingTexture",Z._matricesTexture,b),ne.setOptional(w,Z,"batchingIdTexture"),ne.setValue(w,"batchingIdTexture",Z._indirectTexture,b),ne.setOptional(w,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ne.setValue(w,"batchingColorTexture",Z._colorsTexture,b));const Xi=ot.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&Yt.update(Z,ot,Ze),(Ke||Lt.receiveShadow!==Z.receiveShadow)&&(Lt.receiveShadow=Z.receiveShadow,ne.setValue(w,"receiveShadow",Z.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Rn.envMap.value=Vt,Rn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&V.environment!==null&&(Rn.envMapIntensity.value=V.environmentIntensity),Ke&&(ne.setValue(w,"toneMappingExposure",P.toneMappingExposure),Lt.needsLights&&Wi(Rn,te),It&&ct.fog===!0&&Mt.refreshFogUniforms(Rn,It),Mt.refreshMaterialUniforms(Rn,ct,rt,W,g.state.transmissionRenderTarget[I.id]),ka.upload(w,zs(Lt),Rn,b)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(ka.upload(w,zs(Lt),Rn,b),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ne.setValue(w,"center",Z.center),ne.setValue(w,"modelViewMatrix",Z.modelViewMatrix),ne.setValue(w,"normalMatrix",Z.normalMatrix),ne.setValue(w,"modelMatrix",Z.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Re=ct.uniformsGroups;for(let ks=0,Yr=Re.length;ks<Yr;ks++){const ti=Re[ks];G.update(ti,Ze),G.bind(ti,Ze)}}return Ze}function Wi(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function ko(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,V,ot){ft.get(I.texture).__webglTexture=V,ft.get(I.depthTexture).__webglTexture=ot;const ct=ft.get(I);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ot===void 0,ct.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,V){const ot=ft.get(I);ot.__webglFramebuffer=V,ot.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,ot=0){U=I,X=V,z=ot;let ct=!0,Z=null,It=!1,Ut=!1;if(I){const Vt=ft.get(I);if(Vt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(w.FRAMEBUFFER,null),ct=!1;else if(Vt.__webglFramebuffer===void 0)b.setupRenderTarget(I);else if(Vt.__hasExternalTextures)b.rebindTextures(I,ft.get(I.texture).__webglTexture,ft.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Zt=I.depthTexture;if(Vt.__boundDepthTexture!==Zt){if(Zt!==null&&ft.has(Zt)&&(I.width!==Zt.image.width||I.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(I)}}const Kt=I.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ut=!0);const Jt=ft.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[V])?Z=Jt[V][ot]:Z=Jt[V],It=!0):I.samples>0&&b.useMultisampledRTT(I)===!1?Z=ft.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?Z=Jt[ot]:Z=Jt,T.copy(I.viewport),C.copy(I.scissor),tt=I.scissorTest}else T.copy(mt).multiplyScalar(rt).floor(),C.copy(wt).multiplyScalar(rt).floor(),tt=Ht;if(st.bindFramebuffer(w.FRAMEBUFFER,Z)&&ct&&st.drawBuffers(I,Z),st.viewport(T),st.scissor(C),st.setScissorTest(tt),It){const Vt=ft.get(I.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,ot)}else if(Ut){const Vt=ft.get(I.texture),Kt=V||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Vt.__webglTexture,ot||0,Kt)}j=-1},this.readRenderTargetPixels=function(I,V,ot,ct,Z,It,Ut){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){st.bindFramebuffer(w.FRAMEBUFFER,Gt);try{const Vt=I.texture,Kt=Vt.format,Jt=Vt.type;if(!et.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-ct&&ot>=0&&ot<=I.height-Z&&w.readPixels(V,ot,ct,Z,Qt.convert(Kt),Qt.convert(Jt),It)}finally{const Vt=U!==null?ft.get(U).__webglFramebuffer:null;st.bindFramebuffer(w.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,V,ot,ct,Z,It,Ut){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=ft.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){const Vt=I.texture,Kt=Vt.format,Jt=Vt.type;if(!et.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=I.width-ct&&ot>=0&&ot<=I.height-Z){st.bindFramebuffer(w.FRAMEBUFFER,Gt);const Zt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Zt),w.bufferData(w.PIXEL_PACK_BUFFER,It.byteLength,w.STREAM_READ),w.readPixels(V,ot,ct,Z,Qt.convert(Kt),Qt.convert(Jt),0);const ge=U!==null?ft.get(U).__webglFramebuffer:null;st.bindFramebuffer(w.FRAMEBUFFER,ge);const ye=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await qy(w,ye,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Zt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,It),w.deleteBuffer(Zt),w.deleteSync(ye),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,V=null,ot=0){I.isTexture!==!0&&(za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,I=arguments[1]);const ct=Math.pow(2,-ot),Z=Math.floor(I.image.width*ct),It=Math.floor(I.image.height*ct),Ut=V!==null?V.x:0,Gt=V!==null?V.y:0;b.setTexture2D(I,0),w.copyTexSubImage2D(w.TEXTURE_2D,ot,0,0,Ut,Gt,Z,It),st.unbindTexture()},this.copyTextureToTexture=function(I,V,ot=null,ct=null,Z=0){I.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,I=arguments[1],V=arguments[2],Z=arguments[3]||0,ot=null);let It,Ut,Gt,Vt,Kt,Jt;ot!==null?(It=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,Gt=ot.min.x,Vt=ot.min.y):(It=I.image.width,Ut=I.image.height,Gt=0,Vt=0),ct!==null?(Kt=ct.x,Jt=ct.y):(Kt=0,Jt=0);const Zt=Qt.convert(V.format),ge=Qt.convert(V.type);b.setTexture2D(V,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment);const ye=w.getParameter(w.UNPACK_ROW_LENGTH),Ce=w.getParameter(w.UNPACK_IMAGE_HEIGHT),nn=w.getParameter(w.UNPACK_SKIP_PIXELS),ue=w.getParameter(w.UNPACK_SKIP_ROWS),Lt=w.getParameter(w.UNPACK_SKIP_IMAGES),se=I.isCompressedTexture?I.mipmaps[Z]:I.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,se.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,se.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Gt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Vt),I.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Z,Kt,Jt,It,Ut,Zt,ge,se.data):I.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Z,Kt,Jt,se.width,se.height,Zt,se.data):w.texSubImage2D(w.TEXTURE_2D,Z,Kt,Jt,It,Ut,Zt,ge,se),w.pixelStorei(w.UNPACK_ROW_LENGTH,ye),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ce),w.pixelStorei(w.UNPACK_SKIP_PIXELS,nn),w.pixelStorei(w.UNPACK_SKIP_ROWS,ue),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Lt),Z===0&&V.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(I,V,ot=null,ct=null,Z=0){I.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ct=arguments[1]||null,I=arguments[2],V=arguments[3],Z=arguments[4]||0);let It,Ut,Gt,Vt,Kt,Jt,Zt,ge,ye;const Ce=I.isCompressedTexture?I.mipmaps[Z]:I.image;ot!==null?(It=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,Gt=ot.max.z-ot.min.z,Vt=ot.min.x,Kt=ot.min.y,Jt=ot.min.z):(It=Ce.width,Ut=Ce.height,Gt=Ce.depth,Vt=0,Kt=0,Jt=0),ct!==null?(Zt=ct.x,ge=ct.y,ye=ct.z):(Zt=0,ge=0,ye=0);const nn=Qt.convert(V.format),ue=Qt.convert(V.type);let Lt;if(V.isData3DTexture)b.setTexture3D(V,0),Lt=w.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),Lt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment);const se=w.getParameter(w.UNPACK_ROW_LENGTH),de=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ze=w.getParameter(w.UNPACK_SKIP_PIXELS),bn=w.getParameter(w.UNPACK_SKIP_ROWS),Ke=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ce.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ce.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Vt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Kt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Jt),I.isDataTexture||I.isData3DTexture?w.texSubImage3D(Lt,Z,Zt,ge,ye,It,Ut,Gt,nn,ue,Ce.data):V.isCompressedArrayTexture?w.compressedTexSubImage3D(Lt,Z,Zt,ge,ye,It,Ut,Gt,nn,Ce.data):w.texSubImage3D(Lt,Z,Zt,ge,ye,It,Ut,Gt,nn,ue,Ce),w.pixelStorei(w.UNPACK_ROW_LENGTH,se),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,de),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ze),w.pixelStorei(w.UNPACK_SKIP_ROWS,bn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ke),Z===0&&V.generateMipmaps&&w.generateMipmap(Lt),st.unbindTexture()},this.initRenderTarget=function(I){ft.get(I).__webglFramebuffer===void 0&&b.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?b.setTextureCube(I,0):I.isData3DTexture?b.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?b.setTexture2DArray(I,0):b.setTexture2D(I,0),st.unbindTexture()},this.resetState=function(){X=0,z=0,U=null,st.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===gh?"display-p3":"srgb",e.unpackColorSpace=Ee.workingColorSpace===pl?"display-p3":"srgb"}}class aw extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lw extends Oo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kd=new Ue,ku=new vh,Aa=new ml,Pa=new nt;class cw extends Sn{constructor(t=new Vi,e=new lw){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const r=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,l=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Aa.copy(r.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=a,t.ray.intersectsSphere(Aa)===!1)return;Kd.copy(s).invert(),ku.copy(t.ray).applyMatrix4(Kd);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,d=r.index,m=r.attributes.position;if(d!==null){const _=Math.max(0,l.start),x=Math.min(d.count,l.start+l.count);for(let M=_,E=x;M<E;M++){const g=d.getX(M);Pa.fromBufferAttribute(m,g),jd(Pa,g,h,s,t,e,this)}}else{const _=Math.max(0,l.start),x=Math.min(m.count,l.start+l.count);for(let M=_,E=x;M<E;M++)Pa.fromBufferAttribute(m,M),jd(Pa,M,h,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){const s=e[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=s.length;a<l;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function jd(n,t,e,r,s,a,l){const u=ku.distanceSqToPoint(n);if(u<e){const h=new nt;ku.closestPointToPoint(n,h),h.applyMatrix4(r);const d=s.ray.origin.distanceTo(h);if(d<s.near||d>s.far)return;a.push({distance:d,distanceToRay:Math.sqrt(u),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}class $d{constructor(t=1,e=0,r=0){return this.radius=t,this.phi=e,this.theta=r,this}set(t,e,r){return this.radius=t,this.phi=e,this.theta=r,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,r){return this.radius=Math.sqrt(t*t+e*e+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,r),this.phi=Math.acos(mn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class uw extends Zr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uh);const Jd={type:"change"},yh={type:"start"},s_={type:"end"},Ca=new vh,Qd=new sr,hw=Math.cos(70*Xy.DEG2RAD),He=new nt,xn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6;class fw extends uw{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.enabled=!0,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Es.ROTATE,MIDDLE:Es.DOLLY,RIGHT:Es.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Wr,this._lastTargetPosition=new nt,this._quat=new Wr().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $d,this._sphericalDelta=new $d,this._scale=1,this._panOffset=new nt,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new nt,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pw.bind(this),this._onPointerDown=dw.bind(this),this._onPointerUp=mw.bind(this),this._onContextMenu=Sw.bind(this),this._onMouseWheel=vw.bind(this),this._onKeyDown=xw.bind(this),this._onTouchStart=yw.bind(this),this._onTouchMove=Mw.bind(this),this._onMouseDown=_w.bind(this),this._onMouseMove=gw.bind(this),this._interceptControlDown=Ew.bind(this),this._interceptControlUp=Tw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jd),this.update(),this.state=Te.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(r)&&isFinite(s)&&(r<-Math.PI?r+=xn:r>Math.PI&&(r-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),r<=s?this._spherical.theta=Math.max(r,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+s)/2?Math.max(r,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=l!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){const u=He.length();l=this._clampDistance(u*this._scale);const h=u-l;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){const u=new nt(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(u),this.object.updateMatrixWorld(),l=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Ca.origin.copy(this.object.position),Ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ca.direction))<hw?this.object.lookAt(this.target):(Qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ca.intersectPlane(Qd,this.target))))}else if(this.object.isOrthographicCamera){const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(Jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const r=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let a=He.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/r.clientHeight,this.object.matrix),this._panUp(2*e*a/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),s=t-r.left,a=e-r.top,l=r.width,u=r.height;this._mouse.x=s/l*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(r,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(r,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),r=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(r*r+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const r=this._getSecondPointerPosition(t),s=.5*(t.pageX+r.x),a=.5*(t.pageY+r.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),r=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(r,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),r=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(r*r+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const l=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(l,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ce,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,r={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function dw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function pw(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function mw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(s_),this.state=Te.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _w(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Te.DOLLY;break;case Es.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}break;case Es.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(yh)}function gw(n){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function vw(n){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(n.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(s_))}function xw(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function yw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Te.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Te.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(yh)}function Mw(n){switch(this._trackPointer(n),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Te.NONE}}function Sw(n){this.enabled!==!1&&n.preventDefault()}function Ew(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bw={name:"light",background:"#fdfaff",spinner:"rgba(180, 20, 140, 0.7)",starfield:["rgba(128, 0, 128, 0.5)","rgba(70, 20, 120, 0.45)","rgba(180, 20, 140, 0.38)","rgba(32, 32, 140, 0.35)","rgba(122, 40, 148, 0.4)","rgba(45, 20, 110, 0.3)"],sphere:{innerPoints:25e3,ringPoints:5e4,innerRadius:10,ringInnerRadius:10,ringOuterRadius:40,ringHeight:2,pointSize:.08,sizeMin:.3,sizeMax:1.4,opacity:.35,speed:.35,colorStart:"#500050",colorEnd:"#141464",blending:"normal"},particles:{count:70,minSize:2,maxSize:7,minDuration:8,maxDuration:20,glow:3.5,colors:["rgba(128, 0, 128, 0.72)","rgba(180, 20, 140, 0.62)","rgba(70, 20, 120, 0.58)","rgba(32, 32, 140, 0.62)","rgba(122, 40, 148, 0.55)"]}},ww={name:"dark",background:"#0d0618",spinner:"rgba(220, 84, 190, 0.75)",starfield:["rgba(220, 84, 190, 0.8)","rgba(240, 147, 251, 0.8)","rgba(67, 11, 245, 0.6)","rgba(102, 126, 234, 0.6)","rgba(220, 84, 190, 0.5)","rgba(240, 147, 251, 0.5)"],sphere:{innerPoints:25e3,ringPoints:5e4,innerRadius:10,ringInnerRadius:10,ringOuterRadius:40,ringHeight:2,pointSize:.125,sizeMin:.3,sizeMax:1.4,opacity:.5,speed:.4,colorStart:"#b44191",colorEnd:"#370ab4",blending:"additive"},particles:{count:70,minSize:2,maxSize:7,minDuration:8,maxDuration:20,glow:3.5,colors:["rgba(220, 84, 190, 0.9)","rgba(240, 147, 251, 0.8)","rgba(102, 126, 234, 0.7)","rgba(67, 11, 245, 0.8)","rgba(192, 38, 211, 0.7)","rgba(118, 75, 162, 0.6)"]}},Aw={light:bw,dark:ww};function Ie(n,t){return typeof n=="number"&&Number.isFinite(n)?n:t}function nr(n,t,e){return Math.min(e,Math.max(t,n))}function Pw(n){return{density:nr(Ie(n.density,1),.05,2),speed:nr(Ie(n.speed,1),0,4),brightness:nr(Ie(n.brightness,1),.1,3),maxPixelRatio:nr(Ie(n.maxPixelRatio,2),.5,3),verticalOffset:nr(Ie(n.verticalOffset,3),-20,20),targetFps:nr(Ie(n.targetFps,50),24,60),transitionDuration:nr(Ie(n.transitionDuration,400),0,3e3)}}function Cw(n,t){return n==="auto"?t?"dark":"light":n}function Rw(n,t){return n!=="auto"?n:t.width<768||t.hardwareConcurrency<=4?"low":t.width<1280||t.hardwareConcurrency<=8?"medium":"high"}function o_(n){return n==="low"?.3:n==="medium"?.6:1}function Lw(n,...t){const e=Aw[n],r={...e,starfield:[...e.starfield],sphere:{...e.sphere},particles:{...e.particles,colors:[...e.particles.colors]}};for(const l of t){if(!l)continue;const{sphere:u,particles:h,starfield:d,...p}=l;Object.assign(r,p),d&&(r.starfield=[...d]),u&&Object.assign(r.sphere,u),h&&(Object.assign(r.particles,h),h.colors&&(r.particles.colors=[...h.colors]))}r.name=n,r.background=r.background||e.background,r.spinner=r.spinner||e.spinner,r.starfield=r.starfield.filter(l=>typeof l=="string"&&l),r.starfield.length===0&&(r.starfield=[...e.starfield]);const s=r.sphere;s.innerPoints=Math.max(0,Math.round(Ie(s.innerPoints,e.sphere.innerPoints))),s.ringPoints=Math.max(0,Math.round(Ie(s.ringPoints,e.sphere.ringPoints))),s.innerRadius=Math.max(.1,Ie(s.innerRadius,e.sphere.innerRadius)),s.ringInnerRadius=Math.max(.1,Ie(s.ringInnerRadius,e.sphere.ringInnerRadius)),s.ringOuterRadius=Math.max(s.ringInnerRadius,Ie(s.ringOuterRadius,e.sphere.ringOuterRadius)),s.ringHeight=Math.max(0,Ie(s.ringHeight,e.sphere.ringHeight)),s.pointSize=Math.max(.001,Ie(s.pointSize,e.sphere.pointSize)),s.sizeMin=Math.max(.01,Ie(s.sizeMin,e.sphere.sizeMin)),s.sizeMax=Math.max(s.sizeMin,Ie(s.sizeMax,e.sphere.sizeMax)),s.opacity=nr(Ie(s.opacity,e.sphere.opacity),0,1),s.speed=Math.max(0,Ie(s.speed,e.sphere.speed));const a=r.particles;return a.count=Math.max(0,Math.round(Ie(a.count,e.particles.count))),a.minSize=Math.max(.1,Ie(a.minSize,e.particles.minSize)),a.maxSize=Math.max(a.minSize,Ie(a.maxSize,e.particles.maxSize)),a.minDuration=Math.max(.1,Ie(a.minDuration,e.particles.minDuration)),a.maxDuration=Math.max(a.minDuration,Ie(a.maxDuration,e.particles.maxDuration)),a.glow=Math.max(0,Ie(a.glow,e.particles.glow)),a.colors=a.colors.filter(l=>typeof l=="string"&&l.length>0),a.colors.length===0&&(a.colors=[...e.particles.colors]),r}const a_=Symbol("cosmic-background-options"),Ra=["low","medium","high"];class tp{constructor(t,e){Yi(this,"quality");Yi(this,"lowStreak",0);Yi(this,"highStreak",0);Yi(this,"targetFps");Yi(this,"maxQualityIndex");Yi(this,"lowSamples");Yi(this,"highSamples");this.quality=t,this.targetFps=e.targetFps,this.maxQualityIndex=Ra.indexOf(e.maxQuality??"high"),this.lowSamples=e.lowSamples??2,this.highSamples=e.highSamples??5}current(){return this.quality}reset(t){this.quality=t,this.lowStreak=0,this.highStreak=0}sample(t){if(!Number.isFinite(t)||t<=0)return;t<this.targetFps-8?(this.lowStreak+=1,this.highStreak=0):t>this.targetFps+5?(this.highStreak+=1,this.lowStreak=0):(this.lowStreak=0,this.highStreak=0);const e=Ra.indexOf(this.quality);if(this.lowStreak>=this.lowSamples&&e>0)return this.quality=Ra[e-1],this.lowStreak=0,this.quality;if(this.highStreak>=this.highSamples&&e<this.maxQualityIndex)return this.quality=Ra[e+1],this.highStreak=0,this.quality}}function Iw(n){const t=String(n);let e=2166136261;for(let r=0;r<t.length;r+=1)e^=t.charCodeAt(r),e=Math.imul(e,16777619);return e>>>0}function l_(n){if(n===void 0)return Math.random;let t=Iw(n);return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Cr(n,t,e){return n()*(e-t)+t}const Dw=`
  uniform float cosmicTime;
  uniform float pointSize;
  uniform float viewportHeight;
  uniform vec3 colorStart;
  uniform vec3 colorEnd;
  attribute float sizes;
  attribute vec4 shift;
  varying vec3 cosmicColor;

  void main() {
    vec3 transformed = position;
    float moveT = mod(shift.x + shift.z * cosmicTime, 6.28318530718);
    float moveS = mod(shift.y + shift.z * cosmicTime, 6.28318530718);
    transformed += vec3(
      cos(moveS) * sin(moveT),
      cos(moveT),
      sin(moveS) * sin(moveT)
    ) * shift.w;

    float distanceMix = clamp(
      length(abs(position) / vec3(40.0, 10.0, 40.0)),
      0.0,
      1.0
    );
    cosmicColor = mix(colorStart, colorEnd, distanceMix);

    vec4 viewPosition = modelViewMatrix * vec4(transformed, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = max(
      1.0,
      pointSize * sizes * viewportHeight * 0.5 / max(1.0, -viewPosition.z)
    );
  }
`,Nw=`
  uniform float opacity;
  uniform float brightness;
  varying vec3 cosmicColor;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.1, distanceToCenter) * opacity;
    if (alpha <= 0.001) discard;
    gl_FragColor = vec4(cosmicColor * brightness, alpha);
  }
`;function ep(n,t,e,r){return JSON.stringify([t,e,r??null,n.innerPoints,n.ringPoints,n.innerRadius,n.ringInnerRadius,n.ringOuterRadius,n.ringHeight,n.sizeMin,n.sizeMax])}function np(n,t,e,r){const s=o_(t)*e,a=Math.min(1e5,Math.max(300,Math.round(n.innerPoints*s))),l=Math.min(16e4,Math.max(600,Math.round(n.ringPoints*s))),u=a+l,h=new Float32Array(u*3),d=new Float32Array(u),p=new Float32Array(u*4),m=l_(r===void 0?void 0:`sphere:${r}`),_=(M,E,g,y)=>{const N=M*3,P=M*4;h[N]=E,h[N+1]=g,h[N+2]=y,d[M]=Cr(m,n.sizeMin,n.sizeMax),p[P]=m()*Math.PI,p[P+1]=m()*Math.PI*2,p[P+2]=(m()*.9+.1)*Math.PI*.1,p[P+3]=m()*.9+.1};for(let M=0;M<a;M+=1){const E=m()*2-1,g=m()*Math.PI*2,y=n.innerRadius-.5+m()*.5,N=Math.sqrt(1-E*E);_(M,Math.cos(g)*N*y,E*y,Math.sin(g)*N*y)}for(let M=0;M<l;M+=1){const E=a+M,g=Math.pow(m(),1.5),y=Math.sqrt(n.ringOuterRadius**2*g+(1-g)*n.ringInnerRadius**2),N=m()*Math.PI*2;_(E,Math.sin(N)*y,(m()-.5)*n.ringHeight,Math.cos(N)*y)}const x=new Vi;return x.setAttribute("position",new Cn(h,3)),x.setAttribute("sizes",new Cn(d,1)),x.setAttribute("shift",new Cn(p,4)),x.computeBoundingSphere(),x}function ip(n){return n==="additive"?Jc:zr}function Ow(n,t,e){const r=new aw,s=new Nn(60,1,1,1e3);s.position.set(0,4,21);const a=new ow({antialias:e.quality!=="low",alpha:!1,powerPreference:"high-performance"});a.outputColorSpace=Gn,a.domElement.className="cosmic-background__canvas",a.domElement.setAttribute("aria-hidden","true"),n.appendChild(a.domElement);const l=()=>{var $;($=g.onContextLost)==null||$.call(g,new Error("The WebGL rendering context was lost."))};a.domElement.addEventListener("webglcontextlost",l);const u={cosmicTime:{value:0},pointSize:{value:t.pointSize},viewportHeight:{value:1},colorStart:{value:new xe(t.colorStart)},colorEnd:{value:new xe(t.colorEnd)},opacity:{value:t.opacity},brightness:{value:e.brightness}},h=new Hi({uniforms:u,vertexShader:Dw,fragmentShader:Nw,transparent:!0,depthTest:!1,depthWrite:!1,blending:ip(t.blending)}),d=new xe(e.background),p=d.clone(),m=u.colorStart.value.clone(),_=u.colorEnd.value.clone();let x=t.opacity,M=e.brightness;r.background=d;let E=t,g=e,y=ep(E,g.quality,g.density,g.seed),N=np(E,g.quality,g.density,g.seed);const P=new cw(N,h);P.rotation.order="ZYX",P.rotation.z=.2,r.add(P);let D,X,z=!1,U=0,j=0,bt=0,T=0,C,tt=0,it,dt,xt=0,W=g.paused,rt=!1;const k=$=>{U=($.clientX/Math.max(1,window.innerWidth)-.5)*2,j=($.clientY/Math.max(1,window.innerHeight)-.5)*2},Dt=()=>{X!==g.interaction&&(D==null||D.dispose(),D=void 0,z&&(window.removeEventListener("pointermove",k),z=!1),g.interaction==="orbit"?(D=new fw(s,a.domElement),D.enableDamping=!0,D.dampingFactor=.05,D.enablePan=!1,D.minDistance=10,D.maxDistance=50):g.interaction==="pointer"&&(window.addEventListener("pointermove",k,{passive:!0}),z=!0),X=g.interaction)},mt=()=>{p.set(g.background),P.position.y=g.verticalOffset,u.pointSize.value=E.pointSize,m.set(E.colorStart),_.set(E.colorEnd),x=Math.min(1,E.opacity*g.brightness),M=g.brightness;const $=ip(E.blending);h.blending!==$&&(h.blending=$,h.needsUpdate=!0),(g.transitionDuration===0||W)&&wt(0,!0)},wt=($,Tt=!1)=>{const R=Tt||g.transitionDuration===0?1:1-Math.exp(-$*5e3/g.transitionDuration);d.lerp(p,R),u.colorStart.value.lerp(m,R),u.colorEnd.value.lerp(_,R),u.opacity.value+=(x-u.opacity.value)*R,u.brightness.value+=(M-u.brightness.value)*R},Ht=()=>{const $=ep(E,g.quality,g.density,g.seed);if($===y)return;const Tt=np(E,g.quality,g.density,g.seed);P.geometry=Tt,N.dispose(),N=Tt,y=$},Wt=()=>{const $=Math.max(1,n.clientWidth),Tt=Math.max(1,n.clientHeight);s.aspect=$/Tt,s.updateProjectionMatrix(),a.setPixelRatio(Math.min(window.devicePixelRatio||1,g.maxPixelRatio)),a.setSize($,Tt,!1),u.viewportHeight.value=a.domElement.height,a.render(r,s)},at=$=>{var O;if(C=void 0,rt||W||document.hidden)return;const Tt=it===void 0?0:Math.min(($-it)/1e3,.1);tt+=Tt*E.speed*g.speed,it=$,wt(Tt),u.cosmicTime.value=tt*Math.PI,P.rotation.y=tt*.04,g.interaction==="pointer"&&(bt+=(U-bt)*.025,T+=(j-T)*.025,P.rotation.x=T*.08,P.rotation.z=.2+bt*.08),D==null||D.update(),a.render(r,s),dt??(dt=$),xt+=1;const R=$-dt;R>=2e3&&((O=g.onPerformanceSample)==null||O.call(g,xt*1e3/R),dt=$,xt=0),C=requestAnimationFrame(at)},ht=()=>{rt||W||document.hidden||C!==void 0||(it=void 0,dt=void 0,xt=0,C=requestAnimationFrame(at))},vt=()=>{C!==void 0&&cancelAnimationFrame(C),C=void 0},H=()=>{document.hidden?vt():ht()},gt=typeof ResizeObserver>"u"?null:new ResizeObserver(Wt);return gt?gt.observe(n):window.addEventListener("resize",Wt),document.addEventListener("visibilitychange",H),Dt(),mt(),Wt(),W||ht(),{update($,Tt){E=$,g=Tt,W=g.paused,Ht(),mt(),Dt(),Wt(),W?vt():ht()},setPaused($){W=$,$?(vt(),wt(0,!0),a.render(r,s)):ht()},destroy(){rt||(rt=!0,vt(),document.removeEventListener("visibilitychange",H),gt?gt.disconnect():window.removeEventListener("resize",Wt),z&&window.removeEventListener("pointermove",k),D==null||D.dispose(),a.domElement.removeEventListener("webglcontextlost",l),r.remove(P),N.dispose(),h.dispose(),a.dispose(),a.domElement.remove())}}}function rp(n,t){return JSON.stringify([t.quality,t.density,t.seed??null,n.count,n.minSize,n.maxSize,n.minDuration,n.maxDuration])}function sp(n,t,e){const r=document.createDocumentFragment(),s=[],a=Math.min(300,Math.max(4,Math.round(t.count*o_(e.quality)*e.density))),l=l_(e.seed===void 0?void 0:`particles:${e.seed}`);for(let u=0;u<a;u+=1){const h=document.createElement("span"),d=Cr(l,t.minSize,t.maxSize),p=Cr(l,t.minDuration,t.maxDuration),m=l();h.className="cosmic-background__particle",h.style.setProperty("--cosmic-particle-size",`${d}px`),h.style.setProperty("--cosmic-particle-x",`${Cr(l,0,100)}%`),h.style.setProperty("--cosmic-particle-y",`${Cr(l,0,100)}%`),h.style.setProperty("--cosmic-particle-drift",`${Cr(l,-40,40)}vw`),h.style.setProperty("--cosmic-particle-duration",`${p}s`),h.style.setProperty("--cosmic-particle-delay",`${-Cr(l,0,p)}s`),r.appendChild(h),s.push({element:h,size:d,colorRatio:m})}return n.replaceChildren(r),s}function op(n,t,e,r){const s=e.colors.length>0?e.colors:["rgba(255, 255, 255, 0.65)"];for(const a of t){const l=Math.min(s.length-1,Math.floor(a.colorRatio*s.length)),u=s[l];a.element.style.setProperty("--cosmic-particle-color",u),a.element.style.setProperty("--cosmic-particle-glow",`${a.size*e.glow}px`)}n.style.setProperty("--cosmic-particle-brightness",String(r.brightness))}function Uw(n,t,e){let r=rp(t,e),s=sp(n,t,e);return op(n,s,t,e),{update(a,l){const u=rp(a,l);r!==u&&(s=sp(n,a,l),r=u),op(n,s,a,l)},destroy(){s=[],n.replaceChildren(),n.style.removeProperty("--cosmic-particle-brightness")}}}const Fw=["data-theme","data-quality","data-renderer"],Bw=Qu({name:"CosmicBackground",__name:"CosmicBackground",props:{theme:{},quality:{},sphere:{type:Boolean},particles:{type:Boolean},interaction:{},interactive:{type:Boolean},fixed:{type:Boolean},paused:{type:Boolean},respectReducedMotion:{type:Boolean},adaptivePerformance:{type:Boolean},targetFps:{},density:{},speed:{},brightness:{},maxPixelRatio:{},verticalOffset:{},transitionDuration:{},seed:{},fallback:{},zIndex:{},preset:{}},emits:["ready","error","fallback","themeChange","qualityChange","performance"],setup(n,{expose:t,emit:e}){const r=n,s=e,a=di(a_,{}),l=Je(),u=Je(),h=Je(),d=Je(!1),p=Je(!1),m=Je(!0),_=Je(!1),x=Je(1280),M=Je(8),E=Je("medium"),g=Je(!1),y=Je(!1);let N=!1,P,D,X,z,U,j=0,bt="",T=new tp("medium",{targetFps:50});const C=me(()=>r.theme??a.theme??"auto"),tt=me(()=>Cw(C.value,d.value)),it=me(()=>r.quality??a.quality??"auto"),dt=me(()=>Rw(it.value,{width:x.value,hardwareConcurrency:M.value})),xt=me(()=>it.value==="auto"?E.value:dt.value),W=me(()=>Pw({density:r.density??a.density,speed:r.speed??a.speed,brightness:r.brightness??a.brightness,maxPixelRatio:r.maxPixelRatio??a.maxPixelRatio,verticalOffset:r.verticalOffset??a.verticalOffset,targetFps:r.targetFps??a.targetFps,transitionDuration:r.transitionDuration??a.transitionDuration})),rt=me(()=>{var At;return Lw(tt.value,(At=a.presets)==null?void 0:At[tt.value],a.preset,r.preset)}),k=me(()=>r.sphere??a.sphere??!0),Dt=me(()=>r.particles??a.particles??!0),mt=me(()=>r.interactive??a.interactive??!1),wt=me(()=>r.interaction??a.interaction??(mt.value?"orbit":"none")),Ht=me(()=>r.fixed??a.fixed??!0),Wt=me(()=>r.respectReducedMotion??a.respectReducedMotion??!0),at=me(()=>r.adaptivePerformance??a.adaptivePerformance??!0),ht=me(()=>r.seed??a.seed),vt=me(()=>r.fallback??a.fallback??"css"),H=me(()=>(r.paused??a.paused??!1)||_.value||!m.value||Wt.value&&p.value),gt=me(()=>r.zIndex??a.zIndex??0),$=me(()=>y.value&&vt.value==="css"),Tt=me(()=>({"--cosmic-background-color":rt.value.background,"--cosmic-spinner-color":rt.value.spinner,"--cosmic-brightness":W.value.brightness,"--cosmic-transition-duration":`${W.value.transitionDuration}ms`,zIndex:gt.value})),R=me(()=>{const At=["20% 30%","60% 70%","50% 50%","80% 10%","90% 60%","33% 80%"];return{"--cosmic-starfield":rt.value.starfield.map((_t,Rt)=>`radial-gradient(${Rt%3===2?1:2}px ${Rt%3===2?1:2}px at ${At[Rt%At.length]}, ${_t}, transparent)`).join(", ")}}),O=me(()=>({quality:xt.value,background:rt.value.background,interaction:wt.value,paused:H.value,maxPixelRatio:W.value.maxPixelRatio,density:W.value.density,speed:W.value.speed,brightness:W.value.brightness,verticalOffset:W.value.verticalOffset,transitionDuration:W.value.transitionDuration,seed:ht.value,onPerformanceSample:ft,onContextLost:yt})),w=me(()=>({quality:xt.value,density:W.value.density,brightness:W.value.brightness,seed:ht.value}));function J(At){const _t=`${At}:${tt.value}:${xt.value}`;_t!==bt&&(bt=_t,s("ready",{theme:tt.value,quality:xt.value,renderer:At}))}function Y(){z==null||z.destroy(),z=void 0,g.value=!1}function et(){j+=1,Y()}function st(){U==null||U.destroy(),U=void 0}function yt(At){et(),y.value=!0,s("error",At),s("fallback",{error:At,renderer:vt.value}),vt.value==="css"&&J("css")}function ft(At){if(s("performance",{fps:At,quality:xt.value}),it.value!=="auto"||!at.value||H.value)return;const _t=T.sample(At);!_t||_t===E.value||(E.value=_t,s("qualityChange",{quality:_t,reason:"performance"}))}async function b(At=!1){if(!N)return;if(!k.value){et(),y.value=!1,J("css");return}const _t=j+1;if(j=_t,At&&Y(),y.value=!1,await Va(),!(!N||_t!==j||!u.value))try{if(z)z.update(rt.value.sphere,O.value);else{const Rt=Ow(u.value,rt.value.sphere,O.value);if(!N||_t!==j){Rt.destroy();return}z=Rt}g.value=!0,J("webgl")}catch(Rt){yt(Rt instanceof Error?Rt:new Error(String(Rt)))}}async function S(At=!1){if(N){if(!Dt.value){st(),k.value||J("css");return}await Va(),!(!N||!h.value)&&(At&&st(),U?U.update(rt.value.particles,w.value):U=Uw(h.value,rt.value.particles,w.value),(!k.value||$.value)&&J("css"))}}function F(){b(!0),S(!0)}function q(){_.value=!0}function lt(){_.value=!1}function Q(){d.value=(P==null?void 0:P.matches)??!1,p.value=(D==null?void 0:D.matches)??!1}function Pt(){x.value=window.innerWidth,M.value=navigator.hardwareConcurrency||8}function Mt(At,_t){typeof At.addEventListener=="function"?At.addEventListener("change",_t):At.addListener(_t)}function Ct(At,_t){At&&(typeof At.removeEventListener=="function"?At.removeEventListener("change",_t):At.removeListener(_t))}return hi(tt,(At,_t)=>{N&&At!==_t&&s("themeChange",At)}),hi([dt,()=>W.value.targetFps],([At])=>{T=new tp(At,{targetFps:W.value.targetFps,maxQuality:At}),E.value!==At&&(E.value=At,N&&s("qualityChange",{quality:At,reason:"environment"}))},{immediate:!0}),hi([k,rt,O],()=>{b()},{deep:!0,flush:"post"}),hi([Dt,rt,w],()=>{S()},{deep:!0,flush:"post"}),hi(H,At=>z==null?void 0:z.setPaused(At)),eh(()=>{N=!0,P=window.matchMedia("(prefers-color-scheme: dark)"),D=window.matchMedia("(prefers-reduced-motion: reduce)"),Mt(P,Q),Mt(D,Q),window.addEventListener("resize",Pt,{passive:!0}),Q(),Pt(),typeof IntersectionObserver<"u"&&l.value&&(X=new IntersectionObserver(([At])=>{m.value=(At==null?void 0:At.isIntersecting)??!0}),X.observe(l.value)),F()}),nh(()=>{N=!1,Ct(P,Q),Ct(D,Q),window.removeEventListener("resize",Pt),X==null||X.disconnect(),et(),st()}),t({refresh:F,pause:q,resume:lt,root:l}),(At,_t)=>(qn(),Ni("div",{ref_key:"root",ref:l,class:xo(["cosmic-background",{"cosmic-background--absolute":!Ht.value,"cosmic-background--interactive":wt.value==="orbit","cosmic-background--paused":H.value,"cosmic-background--fallback":$.value}]),"data-theme":tt.value,"data-quality":xt.value,"data-renderer":g.value?"webgl":y.value?vt.value:k.value?"loading":"css",style:ys(Tt.value),"aria-hidden":"true"},[k.value?(qn(),Ni("div",{key:0,ref_key:"sphereHost",ref:u,class:xo(["cosmic-background__sphere",{"cosmic-background__sphere--ready":g.value,"cosmic-background__sphere--failed":y.value}])},null,2)):jl("",!0),Dt.value?(qn(),Ni("div",{key:1,ref_key:"particleHost",ref:h,class:"cosmic-background__particles",style:ys(R.value)},null,4)):jl("",!0),$.value&&!Dt.value?(qn(),Ni("div",{key:2,class:"cosmic-background__fallback",style:ys(R.value)},null,4)):jl("",!0)],14,Fw))}});function zw(n={}){return{install(t){t.provide(a_,n),t.component(n.componentName??"CosmicBackground",Bw)}}}const kw={install(n,t={}){var e,r;(r=(e=zw(t)).install)==null||r.call(e,n)}};Rx(Dx).use(ey).use(kw,{theme:"dark",quality:"auto",interaction:"pointer",seed:"gullyradar"}).mount("#app");
