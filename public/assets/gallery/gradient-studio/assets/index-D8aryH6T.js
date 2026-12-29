var qE=Object.defineProperty;var WE=(a,e,i)=>e in a?qE(a,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[e]=i;var Zu=(a,e,i)=>WE(a,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Mp={exports:{}},Ql={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty;function ZE(){if(ty)return Ql;ty=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Ql.Fragment=e,Ql.jsx=i,Ql.jsxs=i,Ql}var ny;function KE(){return ny||(ny=1,Mp.exports=ZE()),Mp.exports}var A=KE(),Ep={exports:{}},Jl={},Tp={exports:{}},Ap={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iy;function QE(){return iy||(iy=1,(function(a){function e(N,L){var q=N.length;N.push(L);e:for(;0<q;){var te=q-1>>>1,Q=N[te];if(0<l(Q,L))N[te]=L,N[q]=Q,q=te;else break e}}function i(N){return N.length===0?null:N[0]}function s(N){if(N.length===0)return null;var L=N[0],q=N.pop();if(q!==L){N[0]=q;e:for(var te=0,Q=N.length,le=Q>>>1;te<le;){var Re=2*(te+1)-1,Ie=N[Re],V=Re+1,ue=N[V];if(0>l(Ie,q))V<Q&&0>l(ue,Ie)?(N[te]=ue,N[V]=q,te=V):(N[te]=Ie,N[Re]=q,te=Re);else if(V<Q&&0>l(ue,q))N[te]=ue,N[V]=q,te=V;else break e}}return L}function l(N,L){var q=N.sortIndex-L.sortIndex;return q!==0?q:N.id-L.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();a.unstable_now=function(){return f.now()-h}}var p=[],g=[],v=1,m=null,x=3,_=!1,M=!1,w=!1,S=!1,b=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function R(N){for(var L=i(g);L!==null;){if(L.callback===null)s(g);else if(L.startTime<=N)s(g),L.sortIndex=L.expirationTime,e(p,L);else break;L=i(g)}}function I(N){if(w=!1,R(N),!M)if(i(p)!==null)M=!0,z||(z=!0,$());else{var L=i(g);L!==null&&Y(I,L.startTime-N)}}var z=!1,O=-1,E=5,P=-1;function j(){return S?!0:!(a.unstable_now()-P<E)}function X(){if(S=!1,z){var N=a.unstable_now();P=N;var L=!0;try{e:{M=!1,w&&(w=!1,F(O),O=-1),_=!0;var q=x;try{t:{for(R(N),m=i(p);m!==null&&!(m.expirationTime>N&&j());){var te=m.callback;if(typeof te=="function"){m.callback=null,x=m.priorityLevel;var Q=te(m.expirationTime<=N);if(N=a.unstable_now(),typeof Q=="function"){m.callback=Q,R(N),L=!0;break t}m===i(p)&&s(p),R(N)}else s(p);m=i(p)}if(m!==null)L=!0;else{var le=i(g);le!==null&&Y(I,le.startTime-N),L=!1}}break e}finally{m=null,x=q,_=!1}L=void 0}}finally{L?$():z=!1}}}var $;if(typeof B=="function")$=function(){B(X)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,K=ie.port2;ie.port1.onmessage=X,$=function(){K.postMessage(null)}}else $=function(){b(X,0)};function Y(N,L){O=b(function(){N(a.unstable_now())},L)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(N){N.callback=null},a.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<N?Math.floor(1e3/N):5},a.unstable_getCurrentPriorityLevel=function(){return x},a.unstable_next=function(N){switch(x){case 1:case 2:case 3:var L=3;break;default:L=x}var q=x;x=L;try{return N()}finally{x=q}},a.unstable_requestPaint=function(){S=!0},a.unstable_runWithPriority=function(N,L){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var q=x;x=N;try{return L()}finally{x=q}},a.unstable_scheduleCallback=function(N,L,q){var te=a.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?te+q:te):q=te,N){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=q+Q,N={id:v++,callback:L,priorityLevel:N,startTime:q,expirationTime:Q,sortIndex:-1},q>te?(N.sortIndex=q,e(g,N),i(p)===null&&N===i(g)&&(w?(F(O),O=-1):w=!0,Y(I,q-te))):(N.sortIndex=Q,e(p,N),M||_||(M=!0,z||(z=!0,$()))),N},a.unstable_shouldYield=j,a.unstable_wrapCallback=function(N){var L=x;return function(){var q=x;x=L;try{return N.apply(this,arguments)}finally{x=q}}}})(Ap)),Ap}var ay;function JE(){return ay||(ay=1,Tp.exports=QE()),Tp.exports}var wp={exports:{}},Tt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ry;function $E(){if(ry)return Tt;ry=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),_=Symbol.iterator;function M(V){return V===null||typeof V!="object"?null:(V=_&&V[_]||V["@@iterator"],typeof V=="function"?V:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,b={};function F(V,ue,Ue){this.props=V,this.context=ue,this.refs=b,this.updater=Ue||w}F.prototype.isReactComponent={},F.prototype.setState=function(V,ue){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,ue,"setState")},F.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function B(){}B.prototype=F.prototype;function R(V,ue,Ue){this.props=V,this.context=ue,this.refs=b,this.updater=Ue||w}var I=R.prototype=new B;I.constructor=R,S(I,F.prototype),I.isPureReactComponent=!0;var z=Array.isArray;function O(){}var E={H:null,A:null,T:null,S:null},P=Object.prototype.hasOwnProperty;function j(V,ue,Ue){var J=Ue.ref;return{$$typeof:a,type:V,key:ue,ref:J!==void 0?J:null,props:Ue}}function X(V,ue){return j(V.type,ue,V.props)}function $(V){return typeof V=="object"&&V!==null&&V.$$typeof===a}function ie(V){var ue={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(Ue){return ue[Ue]})}var K=/\/+/g;function Y(V,ue){return typeof V=="object"&&V!==null&&V.key!=null?ie(""+V.key):ue.toString(36)}function N(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(O,O):(V.status="pending",V.then(function(ue){V.status==="pending"&&(V.status="fulfilled",V.value=ue)},function(ue){V.status==="pending"&&(V.status="rejected",V.reason=ue)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function L(V,ue,Ue,J,ce){var Ae=typeof V;(Ae==="undefined"||Ae==="boolean")&&(V=null);var Oe=!1;if(V===null)Oe=!0;else switch(Ae){case"bigint":case"string":case"number":Oe=!0;break;case"object":switch(V.$$typeof){case a:case e:Oe=!0;break;case v:return Oe=V._init,L(Oe(V._payload),ue,Ue,J,ce)}}if(Oe)return ce=ce(V),Oe=J===""?"."+Y(V,0):J,z(ce)?(Ue="",Oe!=null&&(Ue=Oe.replace(K,"$&/")+"/"),L(ce,ue,Ue,"",function(ut){return ut})):ce!=null&&($(ce)&&(ce=X(ce,Ue+(ce.key==null||V&&V.key===ce.key?"":(""+ce.key).replace(K,"$&/")+"/")+Oe)),ue.push(ce)),1;Oe=0;var xe=J===""?".":J+":";if(z(V))for(var we=0;we<V.length;we++)J=V[we],Ae=xe+Y(J,we),Oe+=L(J,ue,Ue,Ae,ce);else if(we=M(V),typeof we=="function")for(V=we.call(V),we=0;!(J=V.next()).done;)J=J.value,Ae=xe+Y(J,we++),Oe+=L(J,ue,Ue,Ae,ce);else if(Ae==="object"){if(typeof V.then=="function")return L(N(V),ue,Ue,J,ce);throw ue=String(V),Error("Objects are not valid as a React child (found: "+(ue==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":ue)+"). If you meant to render a collection of children, use an array instead.")}return Oe}function q(V,ue,Ue){if(V==null)return V;var J=[],ce=0;return L(V,J,"","",function(Ae){return ue.call(Ue,Ae,ce++)}),J}function te(V){if(V._status===-1){var ue=V._result,Ue=ue();Ue.then(function(J){(V._status===0||V._status===-1)&&(V._status=1,V._result=J,Ue.status===void 0&&(Ue.status="fulfilled",Ue.value=J))},function(J){(V._status===0||V._status===-1)&&(V._status=2,V._result=J,Ue.status===void 0&&(Ue.status="rejected",Ue.reason=J))}),V._status===-1&&(V._status=0,V._result=Ue)}if(V._status===1)return V._result.default;throw V._result}var Q=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ue=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(ue))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function le(V){var ue=E.T,Ue={};Ue.types=ue!==null?ue.types:null,E.T=Ue;try{var J=V(),ce=E.S;ce!==null&&ce(Ue,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(O,Q)}catch(Ae){Q(Ae)}finally{ue!==null&&Ue.types!==null&&(ue.types=Ue.types),E.T=ue}}function Re(V){var ue=E.T;if(ue!==null){var Ue=ue.types;Ue===null?ue.types=[V]:Ue.indexOf(V)===-1&&Ue.push(V)}else le(Re.bind(null,V))}var Ie={map:q,forEach:function(V,ue,Ue){q(V,function(){ue.apply(this,arguments)},Ue)},count:function(V){var ue=0;return q(V,function(){ue++}),ue},toArray:function(V){return q(V,function(ue){return ue})||[]},only:function(V){if(!$(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return Tt.Activity=m,Tt.Children=Ie,Tt.Component=F,Tt.Fragment=i,Tt.Profiler=l,Tt.PureComponent=R,Tt.StrictMode=s,Tt.Suspense=p,Tt.ViewTransition=x,Tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,Tt.__COMPILER_RUNTIME={__proto__:null,c:function(V){return E.H.useMemoCache(V)}},Tt.addTransitionType=Re,Tt.cache=function(V){return function(){return V.apply(null,arguments)}},Tt.cacheSignal=function(){return null},Tt.cloneElement=function(V,ue,Ue){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var J=S({},V.props),ce=V.key;if(ue!=null)for(Ae in ue.key!==void 0&&(ce=""+ue.key),ue)!P.call(ue,Ae)||Ae==="key"||Ae==="__self"||Ae==="__source"||Ae==="ref"&&ue.ref===void 0||(J[Ae]=ue[Ae]);var Ae=arguments.length-2;if(Ae===1)J.children=Ue;else if(1<Ae){for(var Oe=Array(Ae),xe=0;xe<Ae;xe++)Oe[xe]=arguments[xe+2];J.children=Oe}return j(V.type,ce,J)},Tt.createContext=function(V){return V={$$typeof:f,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:c,_context:V},V},Tt.createElement=function(V,ue,Ue){var J,ce={},Ae=null;if(ue!=null)for(J in ue.key!==void 0&&(Ae=""+ue.key),ue)P.call(ue,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ce[J]=ue[J]);var Oe=arguments.length-2;if(Oe===1)ce.children=Ue;else if(1<Oe){for(var xe=Array(Oe),we=0;we<Oe;we++)xe[we]=arguments[we+2];ce.children=xe}if(V&&V.defaultProps)for(J in Oe=V.defaultProps,Oe)ce[J]===void 0&&(ce[J]=Oe[J]);return j(V,Ae,ce)},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(V){return{$$typeof:h,render:V}},Tt.isValidElement=$,Tt.lazy=function(V){return{$$typeof:v,_payload:{_status:-1,_result:V},_init:te}},Tt.memo=function(V,ue){return{$$typeof:g,type:V,compare:ue===void 0?null:ue}},Tt.startTransition=le,Tt.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},Tt.use=function(V){return E.H.use(V)},Tt.useActionState=function(V,ue,Ue){return E.H.useActionState(V,ue,Ue)},Tt.useCallback=function(V,ue){return E.H.useCallback(V,ue)},Tt.useContext=function(V){return E.H.useContext(V)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(V,ue){return E.H.useDeferredValue(V,ue)},Tt.useEffect=function(V,ue){return E.H.useEffect(V,ue)},Tt.useEffectEvent=function(V){return E.H.useEffectEvent(V)},Tt.useId=function(){return E.H.useId()},Tt.useImperativeHandle=function(V,ue,Ue){return E.H.useImperativeHandle(V,ue,Ue)},Tt.useInsertionEffect=function(V,ue){return E.H.useInsertionEffect(V,ue)},Tt.useLayoutEffect=function(V,ue){return E.H.useLayoutEffect(V,ue)},Tt.useMemo=function(V,ue){return E.H.useMemo(V,ue)},Tt.useOptimistic=function(V,ue){return E.H.useOptimistic(V,ue)},Tt.useReducer=function(V,ue,Ue){return E.H.useReducer(V,ue,Ue)},Tt.useRef=function(V){return E.H.useRef(V)},Tt.useState=function(V){return E.H.useState(V)},Tt.useSyncExternalStore=function(V,ue,Ue){return E.H.useSyncExternalStore(V,ue,Ue)},Tt.useTransition=function(){return E.H.useTransition()},Tt.version="19.3.1",Tt}var sy;function _0(){return sy||(sy=1,wp.exports=$E()),wp.exports}var Cp={exports:{}},Qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oy;function eT(){if(oy)return Qn;oy=1;var a=_0();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function h(v,m,x){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:_===f?f:""+_,children:v,containerInfo:m,implementation:x}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Qn.browser=function(v){return{$$typeof:c,_reason:v}},Qn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(v,m,null,x)},Qn.flushSync=function(v){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=x,s.d.f()}},Qn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Qn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Qn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,_=g(x,m.crossOrigin),M=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:M,fetchPriority:w}):x==="script"&&s.d.X(v,{crossOrigin:_,integrity:M,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Qn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Qn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,_=g(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Qn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Qn.requestFormReset=function(v){s.d.r(v)},Qn.unstable_batchedUpdates=function(v,m){return v(m)},Qn.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},Qn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Qn.version="19.3.1",Qn}var ly;function tT(){if(ly)return Cp.exports;ly=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Cp.exports=eT(),Cp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cy;function nT(){if(cy)return Jl;cy=1;var a=JE(),e=_0(),i=tT();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,r=n;r&&!r.alternate;)n=r,(n.flags&4098)!==0&&(t=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var r=t,o=n;;){var u=r.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===r)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=d;else{for(var y=!1,U=u.child;U;){if(U===r){y=!0,r=u,o=d;break}if(U===o){y=!0,o=u,r=d;break}U=U.sibling}if(!y){for(U=d.child;U;){if(U===r){y=!0,r=d,o=u;break}if(U===o){y=!0,o=d,r=u;break}U=U.sibling}if(!y)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,r,o,u,d){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,d)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,r,o,u,d))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function _(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function M(t){var n=[null,null],r=x(t);return r===null||w(n,t,r.child,{foundSelf:!1}),n}function w(t,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&w(t,n,r.child,o))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var b=null,F=null;function B(t,n,r){return t===r?!0:t===n?(b=t,!0):!1}function R(t,n,r){return t===r?(F=t,!1):t===n?(F!==null&&(b=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var d=n;d;d=r(d))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)n=r(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=r(t),n=r(n)}return null}var O=Object.assign,E=Symbol.for("react.element"),P=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),ie=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),le=Symbol.for("react.activity"),Re=Symbol.for("react.legacy_hidden"),Ie=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),ue=Symbol.for("react.recoverable"),Ue=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=Ue&&t[Ue]||t["@@iterator"],typeof t=="function"?t:null)}var ce=Symbol.for("react.client.reference");function Ae(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ce?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case ie:return"Profiler";case $:return"StrictMode";case L:return"Suspense";case q:return"SuspenseList";case le:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case j:return"Portal";case Y:return t.displayName||"Context";case K:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case te:return n=t.displayName||null,n!==null?n:Ae(t.type)||"Memo";case Q:n=t._payload,t=t._init;try{return Ae(t(n))}catch{}}return null}var Oe=Array.isArray,xe=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ut={pending:!1,data:null,method:null,action:null},lt=[],xt=-1;function yt(t){return{current:t}}function ct(t){0>xt||(t.current=lt[xt],lt[xt]=null,xt--)}function ot(t,n){xt++,lt[xt]=t.current,t.current=n}var Nt=yt(null),Me=yt(null),Xe=yt(null),mt=yt(null);function W(t,n){switch(ot(Xe,n),ot(Me,t),ot(Nt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?u_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=u_(n),t=f_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ct(Nt),ot(Nt,t)}function ft(){ct(Nt),ct(Me),ct(Xe)}function nt(t){var n=t.memoizedState;n!==null&&(wo._currentValue=n.memoizedState,ot(mt,t)),n=Nt.current;var r=f_(n,t.type);n!==r&&(ot(Me,t),ot(Nt,r))}function k(t){Me.current===t&&(ct(Nt),ct(Me)),mt.current===t&&(ct(mt),wo._currentValue=ut)}var T,ee;function se(t){if(T===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);T=n&&n[1]||"",ee=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+T+t+ee}var Ee=!1;function Pe(t,n){if(!t||Ee)return"";Ee=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var De=function(){throw Error()};if(Object.defineProperty(De.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(De,[])}catch(Ze){var oe=Ze}Reflect.construct(t,[],De)}else{try{De.call()}catch(Ze){oe=Ze}De=!1;try{var ve=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),De=!0,new t}finally{De&&(ve!==void 0?Object.defineProperty(t.prototype,"props",ve):delete t.prototype.props)}}}else{try{throw Error()}catch(Ze){oe=Ze}(De=t())&&typeof De.catch=="function"&&De.catch(function(){})}}catch(Ze){if(Ze&&oe&&typeof Ze.stack=="string")return[Ze.stack,oe.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],U=d[1];if(y&&U){var Z=y.split(`
`),de=U.split(`
`);for(u=o=0;o<Z.length&&!Z[o].includes("DetermineComponentFrameRoot");)o++;for(;u<de.length&&!de[u].includes("DetermineComponentFrameRoot");)u++;if(o===Z.length||u===de.length)for(o=Z.length-1,u=de.length-1;1<=o&&0<=u&&Z[o]!==de[u];)u--;for(;1<=o&&0<=u;o--,u--)if(Z[o]!==de[u]){if(o!==1||u!==1)do if(o--,u--,0>u||Z[o]!==de[u]){var Se=`
`+Z[o].replace(" at new "," at ");return t.displayName&&Se.includes("<anonymous>")&&(Se=Se.replace("<anonymous>",t.displayName)),Se}while(1<=o&&0<=u);break}}}finally{Ee=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?se(r):""}function ze(t,n){switch(t.tag){case 26:case 27:case 5:return se(t.type);case 16:return se("Lazy");case 13:return t.child!==n&&n!==null?se("Suspense Fallback"):se("Suspense");case 19:return se("SuspenseList");case 0:case 15:return Pe(t.type,!1);case 11:return Pe(t.type.render,!1);case 1:return Pe(t.type,!0);case 31:return se("Activity");case 30:return se("ViewTransition");default:return""}}function _e(t){try{var n="",r=null;do n+=ze(t,r),r=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Te=Object.prototype.hasOwnProperty,Ve=a.unstable_scheduleCallback,et=a.unstable_cancelCallback,He=a.unstable_shouldYield,Fe=a.unstable_requestPaint,je=a.unstable_now,dt=a.unstable_getCurrentPriorityLevel,St=a.unstable_ImmediatePriority,re=a.unstable_UserBlockingPriority,Ge=a.unstable_NormalPriority,G=a.unstable_LowPriority,ke=a.unstable_IdlePriority,qe=a.log,Le=a.unstable_setDisableYieldValue,rt=null,We=null;function Ot(t){if(typeof qe=="function"&&Le(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(rt,t)}catch{}}var bt=Math.clz32?Math.clz32:ba,ti=Math.log,zn=Math.LN2;function ba(t){return t>>>=0,t===0?32:31-(ti(t)/zn|0)|0}var mr=256,ni=262144,ci=4194304;function In(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function qi(t,n,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var U=o&134217727;return U!==0?(o=U&~d,o!==0?u=In(o):(y&=U,y!==0?u=In(y):r||(r=U&~t,r!==0&&(u=In(r))))):(U=o&~d,U!==0?u=In(U):y!==0?u=In(y):r||(r=o&~t,r!==0&&(u=In(r)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:u}function mn(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function gt(t,n){(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var o=31-bt(r),u=1<<o;n|=t[o],r&=~u}return n}function gr(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vr(){var t=ci;return ci<<=1,(ci&62914560)===0&&(ci=4194304),t}function Ni(t){for(var n=[],r=0;31>r;r++)n.push(t);return n}function Wi(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Si(t,n,r,o,u,d){var y=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var U=t.entanglements,Z=t.expirationTimes,de=t.hiddenUpdates;for(r=y&~r;0<r;){var Se=31-bt(r),De=1<<Se;U[Se]=0,Z[Se]=-1;var oe=de[Se];if(oe!==null)for(de[Se]=null,Se=0;Se<oe.length;Se++){var ve=oe[Se];ve!==null&&(ve.lane&=-536870913)}r&=~De}o!==0&&Ma(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(y&~n))}function Ma(t,n,r){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-bt(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function xr(t,n){var r=t.entangledLanes|=n;for(t=t.entanglements;r;){var o=31-bt(r),u=1<<o;u&n|t[o]&n&&(t[o]|=n),r&=~u}}function Ft(t,n){var r=n&-n;return r=(r&42)!==0?1:_r(r),(r&(t.suspendedLanes|n))!==0?0:r}function _r(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function is(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function as(){var t=we.p;return t!==0?t:(t=window.event,t===void 0?32:W_(t.type))}function Va(t,n){var r=we.p;try{return we.p=t,n()}finally{we.p=r}}var ii=Math.random().toString(36).slice(2),D="__reactFiber$"+ii,ne="__reactProps$"+ii,ye="__reactContainer$"+ii,pe="__reactEvents$"+ii,ge="__reactListeners$"+ii,Ke="__reactHandles$"+ii,$e="__reactResources$"+ii,Ye="__reactMarker$"+ii,tt="__reactLoad$"+ii;function at(t){delete t[D],delete t[ne],delete t[ge],delete t[Ke]}function C(t){var n;if(n=t[D])return n;for(var r=t.parentNode;r;){if(n=r[ye]||r[D]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(t=C_(t);t!==null;){if(r=t[D])return r;t=C_(t)}return n}t=r,r=t.parentNode}return null}function H(t){if(t=t[D]||t[ye]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function be(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Be(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ht(t){t[Ye]=!0}function Pt(t){t[tt]=void 0}var jt=new Set,_n={};function Qe(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(_n[t]=n,t=0;t<n.length;t++)jt.add(n[t])}var Rt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fn={},ui={};function fi(t){return Te.call(ui,t)?!0:Te.call(Fn,t)?!1:Rt.test(t)?ui[t]=!0:(Fn[t]=!0,!1)}var Ut=!1;function Qt(){var t=Ut;return Ut=!1,t}function un(t,n,r){if(fi(n))if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,r)}}function Ui(t,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,r)}}function Ht(t,n,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(n,r,o)}}function yn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Xa(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Dc(t,n,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){r=""+y,d.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function $f(t){if(!t._valueTracker){var n=Xa(t)?"checked":"value";t._valueTracker=Dc(t,n,""+t[n])}}function J0(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return t&&(o=Xa(t)?t.checked?"true":"false":t.value),t=o,t!==r?(n.setValue(t),!0):!1}var pb=/[\n"\\]/g;function Zi(t){return t.replace(pb,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ed(t,n,r,o,u,d,y,U){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+yn(n)):t.value!==""+yn(n)&&(t.value=""+yn(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?td(t,yn(t.value)):td(t,yn(n)):r!=null?td(t,yn(r)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?t.name=""+yn(U):t.removeAttribute("name")}function $0(t,n,r,o,u,d,y,U){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){$f(t);return}r=r!=null?""+yn(r):"",n=n!=null?""+yn(n):r,U||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=U?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),$f(t)}function td(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Xs(t,n,r,o){if(t=t.options,n){n={};for(var u=0;u<r.length;u++)n["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=n.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+yn(r),n=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function eg(t,n,r){if(n!=null&&(n=""+yn(n),n!==t.value&&(t.value=n),r==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=r!=null?""+yn(r):""}function tg(t,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(s(92));if(Oe(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=yn(n),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),$f(t)}function js(t,n){if(n){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=n;return}}t.textContent=n}var mb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ng(t,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,r):typeof r!="number"||r===0||mb.has(n)?n==="float"?t.cssFloat=r:t[n]=(""+r).trim():t[n]=r+"px"}function ig(t,n,r){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Ut=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&r[u]!==o&&(ng(t,u,o),Ut=!0)}else for(var d in n)n.hasOwnProperty(d)&&ng(t,d,n[d])}function nd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nc(t){return vb.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ea(){}var id=null;function ad(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ys=null,qs=null;function ag(t){var n=H(t);if(n&&(t=n.stateNode)){var r=t[ne]||null;e:switch(t=n.stateNode,n.type){case"input":if(ed(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Zi(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==t&&o.form===t.form){var u=o[ne]||null;if(!u)throw Error(s(90));ed(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===t.form&&J0(o)}break e;case"textarea":eg(t,r.value,r.defaultValue);break e;case"select":n=r.value,n!=null&&Xs(t,!!r.multiple,n,!1)}}}var rd=!1;function rg(t,n,r){if(rd)return t(n,r);rd=!0;try{var o=t(n);return o}finally{if(rd=!1,(Ys!==null||qs!==null)&&(Nu(),Ys&&(n=Ys,t=qs,qs=Ys=null,ag(n),t)))for(n=0;n<t.length;n++)ag(t[n])}}function cl(t,n){var r=t.stateNode;if(r===null)return null;var o=r[ne]||null;if(o===null)return null;r=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(s(231,n,typeof r));return r}var ja=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sd=!1;if(ja)try{var ul={};Object.defineProperty(ul,"passive",{get:function(){sd=!0}}),window.addEventListener("test",ul,ul),window.removeEventListener("test",ul,ul)}catch{sd=!1}var yr=null,od=null,Uc=null;function sg(){if(Uc)return Uc;var t,n=od,r=n.length,o,u="value"in yr?yr.value:yr.textContent,d=u.length;for(t=0;t<r&&n[t]===u[t];t++);var y=r-t;for(o=1;o<=y&&n[r-o]===u[d-o];o++);return Uc=u.slice(t,1<o?1-o:void 0)}function Lc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Oc(){return!0}function og(){return!1}function di(t){function n(r,o,u,d,y){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(r=t[U],this[U]=r?r(d):d[U]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Oc:og,this.isPropagationStopped=og,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Oc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Oc)},persist:function(){},isPersistent:Oc}),n}var Sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pc=di(Sr),fl=O({},Sr,{view:0,detail:0}),xb=di(fl),ld,cd,dl,zc=O({},fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==dl&&(dl&&t.type==="mousemove"?(ld=t.screenX-dl.screenX,cd=t.screenY-dl.screenY):cd=ld=0,dl=t),ld)},movementY:function(t){return"movementY"in t?t.movementY:cd}}),lg=di(zc),_b=O({},zc,{dataTransfer:0}),yb=di(_b),Sb=O({},fl,{relatedTarget:0}),ud=di(Sb),bb=O({},Sr,{animationName:0,elapsedTime:0,pseudoElement:0}),Mb=di(bb),Eb=O({},Sr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Tb=di(Eb),Ab=O({},Sr,{data:0}),cg=di(Ab),wb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Db(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Rb[t])?!!n[t]:!1}function fd(){return Db}var Nb=O({},fl,{key:function(t){if(t.key){var n=wb[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Lc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Cb[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fd,charCode:function(t){return t.type==="keypress"?Lc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Lc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ub=di(Nb),Lb=O({},zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ug=di(Lb),Ob=O({},Sr,{submitter:0}),Pb=di(Ob),zb=O({},fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fd}),Ib=di(zb),Fb=O({},Sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bb=di(Fb),kb=O({},zc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hb=di(kb),Gb=O({},Sr,{newState:0,oldState:0,source:0}),Vb=di(Gb),Xb=[9,13,27,32],dd=ja&&"CompositionEvent"in window,hl=null;ja&&"documentMode"in document&&(hl=document.documentMode);var jb=ja&&"TextEvent"in window&&!hl,fg=ja&&(!dd||hl&&8<hl&&11>=hl),dg=" ",hg=!1;function pg(t,n){switch(t){case"keyup":return Xb.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function mg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ws=!1;function Yb(t,n){switch(t){case"compositionend":return mg(n);case"keypress":return n.which!==32?null:(hg=!0,dg);case"textInput":return t=n.data,t===dg&&hg?null:t;default:return null}}function qb(t,n){if(Ws)return t==="compositionend"||!dd&&pg(t,n)?(t=sg(),Uc=od=yr=null,Ws=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return fg&&n.locale!=="ko"?null:n.data;default:return null}}var Wb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gg(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Wb[t.type]:n==="textarea"}function vg(t,n,r,o){Ys?qs?qs.push(o):qs=[o]:Ys=o,n=Iu(n,"onChange"),0<n.length&&(r=new Pc("onChange","change",null,r,o),t.push({event:r,listeners:n}))}var pl=null,ml=null;function Zb(t){a_(t,0)}function Ic(t){var n=be(t);if(J0(n))return t}function xg(t,n){if(t==="change")return n}var _g=!1;if(ja){var hd;if(ja){var pd="oninput"in document;if(!pd){var yg=document.createElement("div");yg.setAttribute("oninput","return;"),pd=typeof yg.oninput=="function"}hd=pd}else hd=!1;_g=hd&&(!document.documentMode||9<document.documentMode)}function Sg(){pl&&(pl.detachEvent("onpropertychange",bg),ml=pl=null)}function bg(t){if(t.propertyName==="value"&&Ic(ml)){var n=[];vg(n,ml,t,ad(t)),rg(Zb,n)}}function Kb(t,n,r){t==="focusin"?(Sg(),pl=n,ml=r,pl.attachEvent("onpropertychange",bg)):t==="focusout"&&Sg()}function Qb(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ic(ml)}function Jb(t,n){if(t==="click")return Ic(n)}function $b(t,n){if(t==="input"||t==="change")return Ic(n)}function eM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Li=typeof Object.is=="function"?Object.is:eM;function gl(t,n){if(Li(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var r=Object.keys(t),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!Te.call(n,u)||!Li(t[u],n[u]))return!1}return!0}function md(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Eg(t,n){var r=Mg(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=n&&o>=n)return{node:r,offset:n-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Mg(r)}}function Tg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Tg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ag(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=md(t.document);n instanceof t.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)t=n.contentWindow;else break;n=md(t.document)}return n}function gd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var tM=ja&&"documentMode"in document&&11>=document.documentMode,Zs=null,vd=null,vl=null,xd=!1;function wg(t,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;xd||Zs==null||Zs!==md(o)||(o=Zs,"selectionStart"in o&&gd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),vl&&gl(vl,o)||(vl=o,o=Iu(vd,"onSelect"),0<o.length&&(n=new Pc("onSelect","select",null,n,r),t.push({event:n,listeners:o}),n.target=Zs)))}function rs(t,n){var r={};return r[t.toLowerCase()]=n.toLowerCase(),r["Webkit"+t]="webkit"+n,r["Moz"+t]="moz"+n,r}var Ks={animationend:rs("Animation","AnimationEnd"),animationiteration:rs("Animation","AnimationIteration"),animationstart:rs("Animation","AnimationStart"),transitionrun:rs("Transition","TransitionRun"),transitionstart:rs("Transition","TransitionStart"),transitioncancel:rs("Transition","TransitionCancel"),transitionend:rs("Transition","TransitionEnd")},_d={},Cg={};ja&&(Cg=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function ss(t){if(_d[t])return _d[t];if(!Ks[t])return t;var n=Ks[t],r;for(r in n)if(n.hasOwnProperty(r)&&r in Cg)return _d[t]=n[r];return t}var Rg=ss("animationend"),Dg=ss("animationiteration"),Ng=ss("animationstart"),nM=ss("transitionrun"),iM=ss("transitionstart"),aM=ss("transitioncancel"),Ug=ss("transitionend"),Lg=new Map,yd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yd.push("scrollEnd");function ua(t,n){Lg.set(t,n),Qe(n,[t])}var rM=0;function Ya(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=pa.identifierPrefix;var r=rM++;return t="_"+t+"t_"+r.toString(32)+"_",n.autoName=t}function Og(t){if(t==null||typeof t=="string")return t;var n=null,r=vo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function qa(t,n){return t=Og(t),n=Og(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ki=[],Qs=0,Sd=0;function Bc(){for(var t=Qs,n=Sd=Qs=0;n<t;){var r=Ki[n];Ki[n++]=null;var o=Ki[n];Ki[n++]=null;var u=Ki[n];Ki[n++]=null;var d=Ki[n];if(Ki[n++]=null,o!==null&&u!==null){var y=o.pending;y===null?u.next=u:(u.next=y.next,y.next=u),o.pending=u}d!==0&&Pg(r,u,d)}}function kc(t,n,r,o){Ki[Qs++]=t,Ki[Qs++]=n,Ki[Qs++]=r,Ki[Qs++]=o,Sd|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function bd(t,n,r,o){return kc(t,n,r,o),Hc(t)}function os(t,n){return kc(t,null,null,n),Hc(t)}function Pg(t,n,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,d=t.return;d!==null;)d.childLanes|=r,o=d.alternate,o!==null&&(o.childLanes|=r),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-bt(r),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=r|536870912),d):null}function Hc(t){if(50<Bl)throw Bl=0,Du=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Js={};function sM(t,n,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(t,n,r,o){return new sM(t,n,r,o)}function Md(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Wa(t,n){var r=t.alternate;return r===null?(r=bi(t.tag,n,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=n,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,n=t.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function zg(t,n){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,n=r.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Gc(t,n,r,o,u,d){var y=0;if(o=t,typeof o=="function")Md(o)&&(y=1);else if(typeof o=="string")y=OE(t,r,Nt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case le:return t=bi(31,r,n,u),t.elementType=le,t.lanes=d,t;case X:return ls(r.children,u,d,n);case $:y=8,u|=24;break;case ie:return t=bi(12,r,n,u|2),t.elementType=ie,t.lanes=d,t;case L:return t=bi(13,r,n,u),t.elementType=L,t.lanes=d,t;case q:return t=bi(19,r,n,u),t.elementType=q,t.lanes=d,t;case Re:case V:return t=u|32,t=bi(30,r,n,t),t.elementType=V,t.lanes=d,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case Y:y=10;break e;case K:y=9;break e;case N:y=11;break e;case te:y=14;break e;case Q:y=16,o=null;break e}y=29,r=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=bi(y,r,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function ls(t,n,r,o){return t=bi(7,t,o,n),t.lanes=r,t}function Ed(t,n,r){return t=bi(6,t,null,n),t.lanes=r,t}function Ig(t){var n=bi(18,null,null,0);return n.stateNode=t,n}function Td(t,n,r){return n=bi(4,t.children!==null?t.children:[],t.key,n),n.lanes=r,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Fg=new WeakMap;function Qi(t,n){if(typeof t=="object"&&t!==null){var r=Fg.get(t);return r!==void 0?r:(n={value:t,source:n,stack:_e(n)},Fg.set(t,n),n)}return{value:t,source:n,stack:_e(n)}}var $s=[],eo=0,Vc=null,xl=0,Ji=[],$i=0,br=null,Ta=1,Aa="";function Za(t,n){$s[eo++]=xl,$s[eo++]=Vc,Vc=t,xl=n}function Bg(t,n,r){Ji[$i++]=Ta,Ji[$i++]=Aa,Ji[$i++]=br,br=t;var o=Ta;t=Aa;var u=32-bt(o)-1;o&=~(1<<u),r+=1;var d=32-bt(n)+u;if(30<d){var y=u-u%5;d=(o&(1<<y)-1).toString(32),o>>=y,u-=y,Ta=1<<32-bt(n)+u|r<<u|o,Aa=d+t}else Ta=1<<d|r<<u|o,Aa=t}function Xc(t){t.return!==null&&(Za(t,1),Bg(t,1,0))}function Ad(t){for(;t===Vc;)Vc=$s[--eo],$s[eo]=null,xl=$s[--eo],$s[eo]=null;for(;t===br;)br=Ji[--$i],Ji[$i]=null,Aa=Ji[--$i],Ji[$i]=null,Ta=Ji[--$i],Ji[$i]=null}function kg(t,n){Ji[$i++]=Ta,Ji[$i++]=Aa,Ji[$i++]=br,Ta=n.id,Aa=n.overflow,br=t}var Bn=null,fn=null,Lt=!1,Mr=null,ea=!1,wd=Error(s(519));function Er(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _l(Qi(n,t)),wd}function Hg(t){var n=t.stateNode,r=t.type,o=t.memoizedProps;switch(n[D]=t,n[ne]=o,r){case"dialog":kt("cancel",n),kt("close",n);break;case"iframe":case"object":case"embed":kt("load",n);break;case"video":case"audio":for(r=0;r<Hl.length;r++)kt(Hl[r],n);break;case"source":kt("error",n);break;case"img":case"image":case"link":kt("error",n),kt("load",n);break;case"details":kt("toggle",n);break;case"input":kt("invalid",n),$0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":kt("invalid",n);break;case"textarea":kt("invalid",n),tg(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||l_(n.textContent,r)?(o.popover!=null&&(kt("beforetoggle",n),kt("toggle",n)),o.onScroll!=null&&kt("scroll",n),o.onScrollEnd!=null&&kt("scrollend",n),o.onClick!=null&&(n.onclick=Ea),n=!0):n=!1,n||Er(t,!0)}function jc(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:ea=!1;return;case 27:case 3:ea=!0;return;default:Bn=Bn.return}}function to(t){if(t!==Bn)return!1;if(!Lt)return jc(t),Lt=!0,!1;var n=t.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||ip(t.type,t.memoizedProps)),r=!r),r&&fn&&Er(t),jc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=w_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=w_(t)}else n===27?(n=fn,kr(t.type)?(t=dp,dp=null,fn=t):fn=n):fn=Bn?na(t.stateNode.nextSibling):null;return!0}function cs(){fn=Bn=null,Lt=!1}function Cd(){var t=Mr;return t!==null&&(Ti===null?Ti=t:Ti.push.apply(Ti,t),Mr=null),t}function _l(t){Mr===null?Mr=[t]:Mr.push(t)}var Rd=yt(null),us=null,Ka=null;function Tr(t,n,r){ot(Rd,n._currentValue),n._currentValue=r}function Qa(t){t._currentValue=Rd.current,ct(Rd)}function Yc(t,n,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===r)break;t=t.return}}function Dd(t,n,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var y=u.child;d=d.firstContext;e:for(;d!==null;){var U=d;d=u;for(var Z=0;Z<n.length;Z++)if(U.context===n[Z]){d.lanes|=r,U=d.alternate,U!==null&&(U.lanes|=r),Yc(d.return,r,t),o||(y=null);break e}d=U.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=r,d=y.alternate,d!==null&&(d.lanes|=r),Yc(y,r,t),y=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,y=u.alternate,y!==null&&(y.lanes|=r),Yc(u.return,r,t),y=u.child,y=y!==null?y.sibling:null):y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===t){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function fs(t,n,r,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var U=u.type;Li(u.pendingProps.value,y.value)||(t!==null?t.push(U):t=[U])}}else if(u===mt.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(wo):t=[wo])}u=u.return}return t!==null&&Dd(n,t,r,o),n.flags|=262144,t!==null}function qc(t){for(t=t.firstContext;t!==null;){if(!Li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ds(t){us=t,Ka=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Yn(t){return Gg(us,t)}function Wc(t,n){return us===null&&ds(t),Gg(t,n)}function Gg(t,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},Ka===null){if(t===null)throw Error(s(308));Ka=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ka=Ka.next=n;return r}var oM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(r){return r()})}},lM=a.unstable_scheduleCallback,cM=a.unstable_NormalPriority,wn={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nd(){return{controller:new oM,data:new Map,refCount:0}}function yl(t){t.refCount--,t.refCount===0&&lM(cM,function(){t.controller.abort()})}function Vg(t,n){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];r.indexOf(o)===-1&&r.push(o)}}}var Sl=null;function uM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var bl=null,Ud=0,hs=0,no=null;function fM(t,n){if(bl===null){var r=bl=[];Ud=0,hs=Wh(),no={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Ud++,n.then(Xg,Xg),n}function Xg(){if(--Ud===0&&(Sl=null,bl!==null)){no!==null&&(no.status="fulfilled");var t=bl;bl=null,hs=0,no=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function dM(t,n){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<r.length;u++)(0,r[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var jg=xe.S;xe.S=function(t,n){if(Ix=je(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fM(t,n),Sl!==null)for(var r=So;r!==null;)Vg(r,Sl),r=r.next;if(r=t.types,r!==null){for(var o=So;o!==null;)Vg(o,r),o=o.next;if(hs!==0){o=Sl,o===null&&(o=Sl=[]);for(var u=0;u<r.length;u++){var d=r[u];o.indexOf(d)===-1&&o.push(d)}}}jg!==null&&jg(t,n)};var ps=yt(null);function Ld(){var t=ps.current;return t!==null?t:ln.pooledCache}function Zc(t,n){n===null?ot(ps,ps.current):ot(ps,n.pool)}function Yg(){var t=Ld();return t===null?null:{parent:wn._currentValue,pool:t}}var io=Error(s(460)),Od=Error(s(474)),Kc=Error(s(542)),Qc={then:function(){}};function qg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Wg(t,n,r){switch(r=t[r],r===void 0?t.push(n):r!==n&&(n.then(Ea,Ea),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Kg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ea,Ea);else{if(t=ln,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Kg(t),t}throw gs=n,io}}function ms(t){try{var n=t._init;return n(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(gs=r,io):r}}var gs=null;function Zg(){if(gs===null)throw Error(s(459));var t=gs;return gs=null,t}function Kg(t){if(t===io||t===Kc)throw Error(s(483))}var ao=null,Ml=0;function Jc(t){var n=Ml;return Ml+=1,ao===null&&(ao=[]),Wg(ao,t,n)}function Ar(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $c(t,n){throw n.$$typeof===E?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Qg(t){function n(fe,ae){if(t){var me=fe.deletions;me===null?(fe.deletions=[ae],fe.flags|=16):me.push(ae)}}function r(fe,ae){if(!t)return null;for(;ae!==null;)n(fe,ae),ae=ae.sibling;return null}function o(fe){for(var ae=new Map;fe!==null;)fe.key===null?ae.set(fe.index,fe):ae.set(fe.key,fe),fe=fe.sibling;return ae}function u(fe,ae){return fe=Wa(fe,ae),fe.index=0,fe.sibling=null,fe}function d(fe,ae,me){return fe.index=me,t?(me=fe.alternate,me!==null?(me=me.index,me<ae?(fe.flags|=2,ae):me):(fe.flags|=134217730,ae)):(fe.flags|=1048576,ae)}function y(fe){return t&&fe.alternate===null&&(fe.flags|=134217730),fe}function U(fe,ae,me,Ce){return ae===null||ae.tag!==6?(ae=Ed(me,fe.mode,Ce),ae.return=fe,ae):(ae=u(ae,me),ae.return=fe,ae)}function Z(fe,ae,me,Ce){var it=me.type;return it===X?(fe=Se(fe,ae,me.props.children,Ce,me.key),Ar(fe,me),fe):ae!==null&&(ae.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===Q&&ms(it)===ae.type)?(ae=u(ae,me.props),Ar(ae,me),ae.return=fe,ae):(ae=Gc(me.type,me.key,me.props,null,fe.mode,Ce),Ar(ae,me),ae.return=fe,ae)}function de(fe,ae,me,Ce){return ae===null||ae.tag!==4||ae.stateNode.containerInfo!==me.containerInfo||ae.stateNode.implementation!==me.implementation?(ae=Td(me,fe.mode,Ce),ae.return=fe,ae):(ae=u(ae,me.children||[]),ae.return=fe,ae)}function Se(fe,ae,me,Ce,it){return ae===null||ae.tag!==7?(ae=ls(me,fe.mode,Ce,it),ae.return=fe,ae):(ae=u(ae,me),ae.return=fe,ae)}function De(fe,ae,me){if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return ae=Ed(""+ae,fe.mode,me),ae.return=fe,ae;if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case P:return me=Gc(ae.type,ae.key,ae.props,null,fe.mode,me),Ar(me,ae),me.return=fe,me;case j:return ae=Td(ae,fe.mode,me),ae.return=fe,ae;case Q:return ae=ms(ae),De(fe,ae,me)}if(Oe(ae)||J(ae))return ae=ls(ae,fe.mode,me,null),ae.return=fe,ae;if(typeof ae.then=="function")return De(fe,Jc(ae),me);if(ae.$$typeof===Y)return De(fe,Wc(fe,ae),me);$c(fe,ae)}return null}function oe(fe,ae,me,Ce){var it=ae!==null?ae.key:null;if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return it!==null?null:U(fe,ae,""+me,Ce);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case P:return me.key===it?Z(fe,ae,me,Ce):null;case j:return me.key===it?de(fe,ae,me,Ce):null;case Q:return me=ms(me),oe(fe,ae,me,Ce)}if(Oe(me)||J(me))return it!==null?null:Se(fe,ae,me,Ce,null);if(typeof me.then=="function")return oe(fe,ae,Jc(me),Ce);if(me.$$typeof===Y)return oe(fe,ae,Wc(fe,me),Ce);$c(fe,me)}return null}function ve(fe,ae,me,Ce,it){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number"||typeof Ce=="bigint")return fe=fe.get(me)||null,U(ae,fe,""+Ce,it);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case P:return fe=fe.get(Ce.key===null?me:Ce.key)||null,Z(ae,fe,Ce,it);case j:return fe=fe.get(Ce.key===null?me:Ce.key)||null,de(ae,fe,Ce,it);case Q:return Ce=ms(Ce),ve(fe,ae,me,Ce,it)}if(Oe(Ce)||J(Ce))return fe=fe.get(me)||null,Se(ae,fe,Ce,it,null);if(typeof Ce.then=="function")return ve(fe,ae,me,Jc(Ce),it);if(Ce.$$typeof===Y)return ve(fe,ae,me,Wc(ae,Ce),it);$c(ae,Ce)}return null}function Ze(fe,ae,me,Ce){for(var it=null,Vt=null,pt=ae,_t=ae=0,Dn=null;pt!==null&&_t<me.length;_t++){pt.index>_t?(Dn=pt,pt=null):Dn=pt.sibling;var qt=oe(fe,pt,me[_t],Ce);if(qt===null){pt===null&&(pt=Dn);break}t&&pt&&qt.alternate===null&&n(fe,pt),ae=d(qt,ae,_t),Vt===null?it=qt:Vt.sibling=qt,Vt=qt,pt=Dn}if(_t===me.length)return r(fe,pt),Lt&&Za(fe,_t),it;if(pt===null){for(;_t<me.length;_t++)pt=De(fe,me[_t],Ce),pt!==null&&(ae=d(pt,ae,_t),Vt===null?it=pt:Vt.sibling=pt,Vt=pt);return Lt&&Za(fe,_t),it}for(pt=o(pt);_t<me.length;_t++)Dn=ve(pt,fe,_t,me[_t],Ce),Dn!==null&&(t&&(qt=Dn.alternate,qt!==null&&pt.delete(qt.key===null?_t:qt.key)),ae=d(Dn,ae,_t),Vt===null?it=Dn:Vt.sibling=Dn,Vt=Dn);return t&&pt.forEach(function(jr){return n(fe,jr)}),Lt&&Za(fe,_t),it}function st(fe,ae,me,Ce){if(me==null)throw Error(s(151));for(var it=null,Vt=null,pt=ae,_t=ae=0,Dn=null,qt=me.next();pt!==null&&!qt.done;_t++,qt=me.next()){pt.index>_t?(Dn=pt,pt=null):Dn=pt.sibling;var jr=oe(fe,pt,qt.value,Ce);if(jr===null){pt===null&&(pt=Dn);break}t&&pt&&jr.alternate===null&&n(fe,pt),ae=d(jr,ae,_t),Vt===null?it=jr:Vt.sibling=jr,Vt=jr,pt=Dn}if(qt.done)return r(fe,pt),Lt&&Za(fe,_t),it;if(pt===null){for(;!qt.done;_t++,qt=me.next())qt=De(fe,qt.value,Ce),qt!==null&&(ae=d(qt,ae,_t),Vt===null?it=qt:Vt.sibling=qt,Vt=qt);return Lt&&Za(fe,_t),it}for(pt=o(pt);!qt.done;_t++,qt=me.next())qt=ve(pt,fe,_t,qt.value,Ce),qt!==null&&(t&&(Dn=qt.alternate,Dn!==null&&pt.delete(Dn.key===null?_t:Dn.key)),ae=d(qt,ae,_t),Vt===null?it=qt:Vt.sibling=qt,Vt=qt);return t&&pt.forEach(function(YE){return n(fe,YE)}),Lt&&Za(fe,_t),it}function Ct(fe,ae,me,Ce){if(typeof me=="object"&&me!==null&&me.type===X&&me.key===null&&me.props.ref===void 0&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case P:e:{for(var it=me.key;ae!==null;){if(ae.key===it){if(it=me.type,it===X){if(ae.tag===7){r(fe,ae.sibling),Ce=u(ae,me.props.children),Ar(Ce,me),Ce.return=fe,fe=Ce;break e}}else if(ae.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===Q&&ms(it)===ae.type){r(fe,ae.sibling),Ce=u(ae,me.props),Ar(Ce,me),Ce.return=fe,fe=Ce;break e}r(fe,ae);break}else n(fe,ae);ae=ae.sibling}me.type===X?(Ce=ls(me.props.children,fe.mode,Ce,me.key),Ar(Ce,me),Ce.return=fe,fe=Ce):(Ce=Gc(me.type,me.key,me.props,null,fe.mode,Ce),Ar(Ce,me),Ce.return=fe,fe=Ce)}return y(fe);case j:e:{for(it=me.key;ae!==null;){if(ae.key===it)if(ae.tag===4&&ae.stateNode.containerInfo===me.containerInfo&&ae.stateNode.implementation===me.implementation){r(fe,ae.sibling),Ce=u(ae,me.children||[]),Ce.return=fe,fe=Ce;break e}else{r(fe,ae);break}else n(fe,ae);ae=ae.sibling}Ce=Td(me,fe.mode,Ce),Ce.return=fe,fe=Ce}return y(fe);case Q:return me=ms(me),Ct(fe,ae,me,Ce)}if(Oe(me))return Ze(fe,ae,me,Ce);if(J(me)){if(it=J(me),typeof it!="function")throw Error(s(150));return me=it.call(me),st(fe,ae,me,Ce)}if(typeof me.then=="function")return Ct(fe,ae,Jc(me),Ce);if(me.$$typeof===Y)return Ct(fe,ae,Wc(fe,me),Ce);$c(fe,me)}return typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint"?(me=""+me,ae!==null&&ae.tag===6?(r(fe,ae.sibling),Ce=u(ae,me),Ce.return=fe,fe=Ce):(r(fe,ae),Ce=Ed(me,fe.mode,Ce),Ce.return=fe,fe=Ce),y(fe)):r(fe,ae)}return function(fe,ae,me,Ce){try{Ml=0;var it=Ct(fe,ae,me,Ce);return ao=null,it}catch(pt){if(pt===io||pt===Kc)throw pt;var Vt=bi(29,pt,null,fe.mode);return Vt.lanes=Ce,Vt.return=fe,Vt}finally{}}}var vs=Qg(!0),Jg=Qg(!1),wr=!1;function Pd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Cr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Rr(t,n,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Jt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Hc(t),Pg(t,null,r),n}return kc(t,o,n,r),Hc(t)}function El(t,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,xr(t,r)}}function Id(t,n){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?u=d=y:d=d.next=y,r=r.next}while(r!==null);d===null?u=d=n:d=d.next=n}else u=d=n;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=n:t.next=n,r.lastBaseUpdate=n}var Fd=!1;function Tl(){if(Fd){var t=no;if(t!==null)throw t}}function Al(t,n,r,o){Fd=!1;var u=t.updateQueue;wr=!1;var d=u.firstBaseUpdate,y=u.lastBaseUpdate,U=u.shared.pending;if(U!==null){u.shared.pending=null;var Z=U,de=Z.next;Z.next=null,y===null?d=de:y.next=de,y=Z;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,U=Se.lastBaseUpdate,U!==y&&(U===null?Se.firstBaseUpdate=de:U.next=de,Se.lastBaseUpdate=Z))}if(d!==null){var De=u.baseState;y=0,Se=de=Z=null,U=d;do{var oe=U.lane&-536870913,ve=oe!==U.lane;if(ve?(Gt&oe)===oe:(o&oe)===oe){oe!==0&&oe===hs&&(Fd=!0),Se!==null&&(Se=Se.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var Ze=t,st=U;oe=n;var Ct=r;switch(st.tag){case 1:if(Ze=st.payload,typeof Ze=="function"){De=Ze.call(Ct,De,oe);break e}De=Ze;break e;case 3:Ze.flags=Ze.flags&-65537|128;case 0:if(Ze=st.payload,oe=typeof Ze=="function"?Ze.call(Ct,De,oe):Ze,oe==null)break e;De=O({},De,oe);break e;case 2:wr=!0}}oe=U.callback,oe!==null&&(t.flags|=64,ve&&(t.flags|=8192),ve=u.callbacks,ve===null?u.callbacks=[oe]:ve.push(oe))}else ve={lane:oe,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Se===null?(de=Se=ve,Z=De):Se=Se.next=ve,y|=oe;if(U=U.next,U===null){if(U=u.shared.pending,U===null)break;ve=U,U=ve.next,ve.next=null,u.lastBaseUpdate=ve,u.shared.pending=null}}while(!0);Se===null&&(Z=De),u.baseState=Z,u.firstBaseUpdate=de,u.lastBaseUpdate=Se,d===null&&(u.shared.lanes=0),zr|=y,t.lanes=y,t.memoizedState=De}}function $g(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function ev(t,n){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)$g(r[t],n)}var Dr=yt(null),eu=yt(0);function tv(t,n){t=nr,ot(eu,t),ot(Dr,n),nr=t|n.baseLanes}function Bd(){ot(eu,nr),ot(Dr,Dr.current)}function kd(){nr=eu.current,ct(Dr),ct(eu)}var qn=yt(null),ai=null;function Nr(t){var n=t.alternate;ot(Wn,Wn.current&1),ot(qn,t),ai===null&&(n===null||Dr.current!==null||n.memoizedState!==null)&&(ai=t)}function Hd(t){ot(Wn,Wn.current),ot(qn,t),ai===null&&(ai=t)}function nv(t){t.tag===22?(ot(Wn,Wn.current),ot(qn,t),ai===null&&(ai=t)):Ur()}function Ur(){ot(Wn,Wn.current),ot(qn,qn.current)}function Oi(t){ct(qn),ai===t&&(ai=null),ct(Wn)}var Wn=yt(0);function wl(t,n){ot(qn,qn.current),ot(Wn,n)}function Gd(t){ct(Wn),ct(qn),ai===t&&(ai=null)}function tu(t){for(var n=t;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||up(r)||fp(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ja=0,wt=null,on=null,Cn=null,nu=!1,ro=!1,xs=!1,iu=0,Cl=0,so=null,hM=0;function Sn(){throw Error(s(321))}function Vd(t,n){if(n===null)return!1;for(var r=0;r<n.length&&r<t.length;r++)if(!Li(t[r],n[r]))return!1;return!0}function Xd(t,n,r,o,u,d){return Ja=d,wt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xe.H=t===null||t.memoizedState===null?Bv:kv,xs=!1,d=r(o,u),xs=!1,ro&&(d=av(n,r,o,u)),iv(t),d}function iv(t){xe.H=uu;var n=on!==null&&on.next!==null;if(Ja=0,Cn=on=wt=null,nu=!1,Cl=0,so=null,n)throw Error(s(300));t===null||Rn||(t=t.dependencies,t!==null&&qc(t)&&(Rn=!0))}function av(t,n,r,o){wt=t;var u=0;do{if(ro&&(so=null),Cl=0,ro=!1,25<=u)throw Error(s(301));if(u+=1,Cn=on=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}xe.H=SM,d=n(r,o)}while(ro);return d}function pM(){var t=xe.H,n=t.useState()[0];return n=typeof n.then=="function"?Rl(n):n,t=t.useState()[0],(on!==null?on.memoizedState:null)!==t&&(wt.flags|=1024),n}function jd(){var t=iu!==0;return iu=0,t}function Yd(t,n,r){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~r}function qd(t){if(nu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nu=!1}Ja=0,Cn=on=wt=null,ro=!1,Cl=iu=0,so=null}function hi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?wt.memoizedState=Cn=t:Cn=Cn.next=t,Cn}function En(){if(on===null){var t=wt.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var n=Cn===null?wt.memoizedState:Cn.next;if(n!==null)Cn=n,on=t;else{if(t===null)throw wt.alternate===null?Error(s(467)):Error(s(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},Cn===null?wt.memoizedState=Cn=t:Cn=Cn.next=t}return Cn}function au(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rl(t){var n=Cl;return Cl+=1,so===null&&(so=[]),t=Wg(so,t,n),n=wt,(Cn===null?n.memoizedState:Cn.next)===null&&(n=n.alternate,xe.H=n===null||n.memoizedState===null?Bv:kv),t}function ru(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Rl(t);if(t.$$typeof===ue)return;if(t.$$typeof===Y)return Yn(t)}throw Error(s(438,String(t)))}function Wd(t){var n=null,r=wt.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=wt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=au(),wt.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(t),o=0;o<t;o++)r[o]=Ie;return n.index++,r}function $a(t,n){return typeof n=="function"?n(t):n}function su(t){var n=En();return Zd(n,on,t)}function Zd(t,n,r){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var y=u.next;u.next=d.next,d.next=y}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var U=y=null,Z=null,de=n,Se=!1;do{var De=de.lane&-536870913;if(De!==de.lane?(Gt&De)===De:(Ja&De)===De){var oe=de.revertLane;if(oe===0)Z!==null&&(Z=Z.next={lane:0,revertLane:0,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),De===hs&&(Se=!0);else if((Ja&oe)===oe){de=de.next,oe===hs&&(Se=!0);continue}else De={lane:0,revertLane:de.revertLane,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},Z===null?(U=Z=De,y=d):Z=Z.next=De,wt.lanes|=oe,zr|=oe;De=de.action,xs&&r(d,De),d=de.hasEagerState?de.eagerState:r(d,De)}else oe={lane:De,revertLane:de.revertLane,gesture:de.gesture,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},Z===null?(U=Z=oe,y=d):Z=Z.next=oe,wt.lanes|=De,zr|=De;de=de.next}while(de!==null&&de!==n);if(Z===null?y=d:Z.next=U,!Li(d,t.memoizedState)&&(Rn=!0,Se&&(r=no,r!==null)))throw r;t.memoizedState=d,t.baseState=y,t.baseQueue=Z,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Kd(t){var n=En(),r=n.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,d=n.memoizedState;if(u!==null){r.pending=null;var y=u=u.next;do d=t(d,y.action),y=y.next;while(y!==u);Li(d,n.memoizedState)||(Rn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,o]}function rv(t,n,r){var o=wt,u=En(),d=Lt;if(d){if(r===void 0)throw Error(s(407));r=r()}else r=n();var y=!Li((on||u).memoizedState,r);if(y&&(u.memoizedState=r,Rn=!0),u=u.queue,$d(lv.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||y||Cn!==null&&(Cn.memoizedState.tag&1)!==0,oo(t?9:8,{destroy:void 0},ov.bind(null,o,u,r,n),null),t){if(o.flags|=2048,ln===null)throw Error(s(349));d||(Ja&127)!==0||sv(o,n,r)}return r}function sv(t,n,r){t.flags|=16384,t={getSnapshot:n,value:r},n=wt.updateQueue,n===null?(n=au(),wt.updateQueue=n,n.stores=[t]):(r=n.stores,r===null?n.stores=[t]:r.push(t))}function ov(t,n,r,o){n.value=r,n.getSnapshot=o,cv(n)&&uv(t)}function lv(t,n,r){return r(function(){cv(n)&&uv(t)})}function cv(t){var n=t.getSnapshot;t=t.value;try{var r=n();return!Li(t,r)}catch{return!0}}function uv(t){var n=os(t,2);n!==null&&Ai(n,t,2)}function Qd(t){var n=hi();if(typeof t=="function"){var r=t;if(t=r(),xs){Ot(!0);try{r()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:t},n}function fv(t,n,r,o){return t.baseState=r,Zd(t,on,typeof o=="function"?o:$a)}function mM(t,n,r,o,u){if(cu(t))throw Error(s(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};xe.T!==null?r(!0):d.isTransition=!1,o(d),r=n.pending,r===null?(d.next=n.pending=d,dv(n,d)):(d.next=r.next,n.pending=r.next=d)}}function dv(t,n){var r=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=xe.T,y={};y.types=d!==null?d.types:null,xe.T=y;try{var U=r(u,o),Z=xe.S;Z!==null&&Z(y,U),hv(t,n,U)}catch(de){Jd(t,n,de)}finally{d!==null&&y.types!==null&&(d.types=y.types),xe.T=d}}else try{d=r(u,o),hv(t,n,d)}catch(de){Jd(t,n,de)}}function hv(t,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){pv(t,n,o)},function(o){return Jd(t,n,o)}):pv(t,n,r)}function pv(t,n,r){n.status="fulfilled",n.value=r,mv(n),t.state=r,n=t.pending,n!==null&&(r=n.next,r===n?t.pending=null:(r=r.next,n.next=r,dv(t,r)))}function Jd(t,n,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,mv(n),n=n.next;while(n!==o)}t.action=null}function mv(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function gv(t,n){return n}function vv(t,n){if(Lt){var r=ln.formState;if(r!==null){e:{var o=wt;if(Lt){if(fn){t:{for(var u=fn,d=ea;u.nodeType!==8;){if(!d){u=null;break t}if(u=na(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){fn=na(u.nextSibling),o=u.data==="F!";break e}}Er(o)}o=!1}o&&(n=r[0])}}return r=hi(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gv,lastRenderedState:n},r.queue=o,r=zv.bind(null,wt,o),o.dispatch=r,o=Qd(!1),d=ah.bind(null,wt,!1,o.queue),o=hi(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,r=mM.bind(null,wt,u,d,r),u.dispatch=r,o.memoizedState=t,[n,r,!1]}function xv(t){var n=En();return _v(n,on,t)}function _v(t,n,r){if(n=Zd(t,n,gv)[0],t=su($a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Rl(n)}catch(y){throw y===io?Kc:y}else o=n;n=En();var u=n.queue,d=u.dispatch;return r!==n.memoizedState&&(wt.flags|=2048,oo(9,{destroy:void 0},gM.bind(null,u,r),null)),[o,d,t]}function gM(t,n){t.action=n}function yv(t){var n=En(),r=on;if(r!==null)return _v(n,r,t);En(),n=n.memoizedState,r=En();var o=r.queue.dispatch;return r.memoizedState=t,[n,o,!1]}function oo(t,n,r,o){return t={tag:t,create:r,deps:o,inst:n,next:null},n=wt.updateQueue,n===null&&(n=au(),wt.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,n.lastEffect=t),t}function Sv(){return En().memoizedState}function ou(t,n,r,o){var u=hi();wt.flags|=t,u.memoizedState=oo(1|n,{destroy:void 0},r,o===void 0?null:o)}function lu(t,n,r,o){var u=En();o=o===void 0?null:o;var d=u.memoizedState.inst;on!==null&&o!==null&&Vd(o,on.memoizedState.deps)?u.memoizedState=oo(n,d,r,o):(wt.flags|=t,u.memoizedState=oo(1|n,d,r,o))}function bv(t,n){ou(8390656,8,t,n)}function $d(t,n){lu(2048,8,t,n)}function vM(t){wt.flags|=4;var n=wt.updateQueue;if(n===null)n=au(),wt.updateQueue=n,n.events=[t];else{var r=n.events;r===null?n.events=[t]:r.push(t)}}function Mv(t){var n=En().memoizedState;return vM({ref:n,nextImpl:t}),function(){if((Jt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Ev(t,n){return lu(4,2,t,n)}function Tv(t,n){return lu(4,4,t,n)}function Av(t,n){if(typeof n=="function"){t=t();var r=n(t);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function wv(t,n,r){r=r!=null?r.concat([t]):null,lu(4,4,Av.bind(null,n,t),r)}function eh(){}function Cv(t,n){var r=En();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&Vd(n,o[1])?o[0]:(r.memoizedState=[t,n],t)}function Rv(t,n){var r=En();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&Vd(n,o[1]))return o[0];if(o=t(),xs){Ot(!0);try{t()}finally{Ot(!1)}}return r.memoizedState=[o,n],o}function th(t,n,r){return r===void 0||(Ja&1073741824)!==0&&(Gt&261930)===0?t.memoizedState=n:(t.memoizedState=r,t=Bx(),wt.lanes|=t,zr|=t,r)}function Dv(t,n,r,o){return Li(r,n)?r:Dr.current!==null?(t=th(t,r,o),Li(t,n)||(Rn=!0),t):(Ja&106)===0||(Ja&1073741824)!==0&&(Gt&261930)===0?(Rn=!0,t.memoizedState=r):(t=Bx(),wt.lanes|=t,zr|=t,n)}function Nv(t,n,r,o,u){var d=we.p;we.p=d!==0&&8>d?d:8;var y=xe.T,U={};U.types=y!==null?y.types:null,xe.T=U,ah(t,!1,n,r);try{var Z=u(),de=xe.S;if(de!==null&&de(U,Z),Z!==null&&typeof Z=="object"&&typeof Z.then=="function"){var Se=dM(Z,o);Dl(t,n,Se,Fi(t))}else Dl(t,n,o,Fi(t))}catch(De){Dl(t,n,{then:function(){},status:"rejected",reason:De},Fi())}finally{we.p=d,y!==null&&U.types!==null&&(y.types=U.types),xe.T=y}}function xM(){}function nh(t,n,r,o){if(t.tag!==5)throw Error(s(476));var u=Uv(t).queue;Nv(t,u,n,ut,r===null?xM:function(){return Lv(t),r(o)})}function Uv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ut,baseState:ut,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:ut},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:r},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Lv(t){var n=Uv(t);n.next===null&&(n=t.alternate.memoizedState),Dl(t,n.next.queue,{},Fi())}function ih(){return Yn(wo)}function Ov(){return En().memoizedState}function Pv(){return En().memoizedState}function _M(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var r=Fi();t=Cr(r);var o=Rr(n,t,r);o!==null&&(Ai(o,n,r),El(o,n,r)),n={cache:Nd()},t.payload=n;return}n=n.return}}function yM(t,n,r){var o=Fi();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cu(t)?Iv(n,r):(r=bd(t,n,r,o),r!==null&&(Ai(r,t,o),Fv(r,n,o)))}function zv(t,n,r){var o=Fi();Dl(t,n,r,o)}function Dl(t,n,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(cu(t))Iv(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,U=d(y,r);if(u.hasEagerState=!0,u.eagerState=U,Li(U,y))return kc(t,n,u,0),ln===null&&Bc(),!1}catch{}finally{}if(r=bd(t,n,u,o),r!==null)return Ai(r,t,o),Fv(r,n,o),!0}return!1}function ah(t,n,r,o){if(o={lane:2,revertLane:Wh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},cu(t)){if(n)throw Error(s(479))}else n=bd(t,r,o,2),n!==null&&Ai(n,t,2)}function cu(t){var n=t.alternate;return t===wt||n!==null&&n===wt}function Iv(t,n){ro=nu=!0;var r=t.pending;r===null?n.next=n:(n.next=r.next,r.next=n),t.pending=n}function Fv(t,n,r){if((r&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,xr(t,r)}}var uu={readContext:Yn,use:ru,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},Bv={readContext:Yn,use:ru,useCallback:function(t,n){return hi().memoizedState=[t,n===void 0?null:n],t},useContext:Yn,useEffect:bv,useImperativeHandle:function(t,n,r){r=r!=null?r.concat([t]):null,ou(4194308,4,Av.bind(null,n,t),r)},useLayoutEffect:function(t,n){return ou(4194308,4,t,n)},useInsertionEffect:function(t,n){ou(4,2,t,n)},useMemo:function(t,n){var r=hi();n=n===void 0?null:n;var o=t();if(xs){Ot(!0);try{t()}finally{Ot(!1)}}return r.memoizedState=[o,n],o},useReducer:function(t,n,r){var o=hi();if(r!==void 0){var u=r(n);if(xs){Ot(!0);try{r(n)}finally{Ot(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=yM.bind(null,wt,t),[o.memoizedState,t]},useRef:function(t){var n=hi();return t={current:t},n.memoizedState=t},useState:function(t){t=Qd(t);var n=t.queue,r=zv.bind(null,wt,n);return n.dispatch=r,[t.memoizedState,r]},useDebugValue:eh,useDeferredValue:function(t,n){var r=hi();return th(r,t,n)},useTransition:function(){var t=Qd(!1);return t=Nv.bind(null,wt,t.queue,!0,!1),hi().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,r){var o=wt,u=hi();if(Lt){if(r===void 0)throw Error(s(407));r=r()}else{if(r=n(),ln===null)throw Error(s(349));(Gt&127)!==0||sv(o,n,r)}u.memoizedState=r;var d={value:r,getSnapshot:n};return u.queue=d,bv(lv.bind(null,o,d,t),[t]),o.flags|=2048,oo(9,{destroy:void 0},ov.bind(null,o,d,r,n),null),r},useId:function(){var t=hi(),n=ln.identifierPrefix;if(Lt){var r=Aa,o=Ta;r=(o&~(1<<32-bt(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=iu++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=hM++,n="_"+n+"r_"+r.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ih,useFormState:vv,useActionState:vv,useOptimistic:function(t){var n=hi();n.memoizedState=n.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=ah.bind(null,wt,!0,r),r.dispatch=n,[t,n]},useMemoCache:Wd,useCacheRefresh:function(){return hi().memoizedState=_M.bind(null,wt)},useEffectEvent:function(t){var n=hi(),r={impl:t};return n.memoizedState=r,function(){if((Jt&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},kv={readContext:Yn,use:ru,useCallback:Cv,useContext:Yn,useEffect:$d,useImperativeHandle:wv,useInsertionEffect:Ev,useLayoutEffect:Tv,useMemo:Rv,useReducer:su,useRef:Sv,useState:function(){return su($a)},useDebugValue:eh,useDeferredValue:function(t,n){var r=En();return Dv(r,on.memoizedState,t,n)},useTransition:function(){var t=su($a)[0],n=En().memoizedState;return[typeof t=="boolean"?t:Rl(t),n]},useSyncExternalStore:rv,useId:Ov,useHostTransitionStatus:ih,useFormState:xv,useActionState:xv,useOptimistic:function(t,n){var r=En();return fv(r,on,t,n)},useMemoCache:Wd,useCacheRefresh:Pv,useEffectEvent:Mv},SM={readContext:Yn,use:ru,useCallback:Cv,useContext:Yn,useEffect:$d,useImperativeHandle:wv,useInsertionEffect:Ev,useLayoutEffect:Tv,useMemo:Rv,useReducer:Kd,useRef:Sv,useState:function(){return Kd($a)},useDebugValue:eh,useDeferredValue:function(t,n){var r=En();return on===null?th(r,t,n):Dv(r,on.memoizedState,t,n)},useTransition:function(){var t=Kd($a)[0],n=En().memoizedState;return[typeof t=="boolean"?t:Rl(t),n]},useSyncExternalStore:rv,useId:Ov,useHostTransitionStatus:ih,useFormState:yv,useActionState:yv,useOptimistic:function(t,n){var r=En();return on!==null?fv(r,on,t,n):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:Wd,useCacheRefresh:Pv,useEffectEvent:Mv};function rh(t,n,r,o){n=t.memoizedState,r=r(o,n),r=r==null?n:O({},n,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var sh={enqueueSetState:function(t,n,r){t=t._reactInternals;var o=Fi(),u=Cr(o);u.payload=n,r!=null&&(u.callback=r),n=Rr(t,u,o),n!==null&&(Ai(n,t,o),El(n,t,o))},enqueueReplaceState:function(t,n,r){t=t._reactInternals;var o=Fi(),u=Cr(o);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=Rr(t,u,o),n!==null&&(Ai(n,t,o),El(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var r=Fi(),o=Cr(r);o.tag=2,n!=null&&(o.callback=n),n=Rr(t,o,r),n!==null&&(Ai(n,t,r),El(n,t,r))}};function Hv(t,n,r,o,u,d,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!gl(r,o)||!gl(u,d):!0}function Gv(t,n,r,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==t&&sh.enqueueReplaceState(n,n.state,null)}function _s(t,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(t=t.defaultProps){r===n&&(r=O({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function Vv(t){Fc(t)}function Xv(t){console.error(t)}function jv(t){Fc(t)}function fu(t,n){try{var r=t.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Yv(t,n,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function oh(t,n,r){return r=Cr(r),r.tag=3,r.payload={element:null},r.callback=function(){fu(t,n)},r}function qv(t){return t=Cr(t),t.tag=3,t}function Wv(t,n,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){Yv(n,r,o)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Yv(n,r,o),typeof u!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var U=o.stack;this.componentDidCatch(o.value,{componentStack:U!==null?U:""})})}function bM(t,n,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&fs(n,r,u,!0),r=qn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ai===null?Uu():r.alternate===null&&bn===0&&(bn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===Qc?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),jh(t,o,u)),!1;case 22:return r.flags|=65536,o===Qc?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),jh(t,o,u)),!1}throw Error(s(435,r.tag))}return jh(t,o,u),Uu(),!1}if(Lt)return n=qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==wd&&(t=Error(s(422),{cause:o}),_l(Qi(t,r)))):(o!==wd&&(n=Error(s(423),{cause:o}),_l(Qi(n,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Qi(o,r),u=oh(t.stateNode,o,u),Id(t,u),bn!==4&&(bn=2)),!1;var d=Error(s(520),{cause:o});if(d=Qi(d,r),Fl===null?Fl=[d]:Fl.push(d),bn!==4&&(bn=2),n===null)return!0;o=Qi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=oh(r.stateNode,o,t),Id(r,t),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ir===null||!Ir.has(d))))return r.flags|=65536,u&=-u,r.lanes|=u,u=qv(u),Wv(u,t,r,o),Id(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var lh=Error(s(461)),Rn=!1;function Un(t,n,r,o){n.child=t===null?Jg(n,null,r,o):vs(n,t.child,r,o)}function Zv(t,n,r,o,u){r=r.render;var d=n.ref;if("ref"in o){var y={};for(var U in o)U!=="ref"&&(y[U]=o[U])}else y=o;return ds(n),o=Xd(t,n,r,y,d,u),U=jd(),t!==null&&!Rn?(Yd(t,n,u),er(t,n,u)):(Lt&&U&&Xc(n),n.flags|=1,Un(t,n,o,u),n.child)}function Kv(t,n,r,o,u){if(t===null){var d=r.type;return typeof d=="function"&&!Md(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,Qv(t,n,d,o,u)):(t=Gc(r.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!gh(t,u)){var y=d.memoizedProps;if(r=r.compare,r=r!==null?r:gl,r(y,o)&&t.ref===n.ref)return er(t,n,u)}return n.flags|=1,t=Wa(d,o),t.ref=n.ref,t.return=n,n.child=t}function Qv(t,n,r,o,u){if(t!==null){var d=t.memoizedProps;if(gl(d,o)&&t.ref===n.ref)if(Rn=!1,n.pendingProps=o=d,gh(t,u))(t.flags&131072)!==0&&(Rn=!0);else return n.lanes=t.lanes,er(t,n,u)}return ch(t,n,r,o,u)}function Jv(t,n,r,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return $v(t,n,d,r,o)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zc(n,d!==null?d.cachePool:null),d!==null?tv(n,d):Bd(),nv(n);else return o=n.lanes=536870912,$v(t,n,d!==null?d.baseLanes|r:r,r,o)}else d!==null?(Zc(n,d.cachePool),tv(n,d),Ur(),n.memoizedState=null):(t!==null&&Zc(n,null),Bd(),Ur());return Un(t,n,u,r),n.child}function Nl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function $v(t,n,r,o,u){var d=Ld();return d=d===null?null:{parent:wn._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},t!==null&&Zc(n,null),Bd(),nv(n),t!==null&&fs(t,n,o,!0),n.childLanes=u,null}function du(t,n){return n=hu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ex(t,n,r){return vs(n,t.child,null,r),t=du(n,n.pendingProps),t.flags|=2,Oi(n),n.memoizedState=null,t}function MM(t,n,r){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Lt){if(o.mode==="hidden")return t=du(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Nl(null,t);if(Hd(n),(t=fn)?(t=A_(t,ea),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:br!==null?{id:Ta,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},r=Ig(t),r.return=n,n.child=r,Bn=n,fn=null)):t=null,t===null)throw Er(n);return n.lanes=536870912,null}return du(n,o)}var d=t.memoizedState;if(d!==null){var y=d.dehydrated;if(Hd(n),u)if(n.flags&256)n.flags&=-257,n=ex(t,n,r);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Rn||fs(t,n,r,!1),u=(r&t.childLanes)!==0,Rn||u){if(Dr.current===null){if(o=ln,o!==null&&(y=Ft(o,r),y!==0&&y!==d.retryLane))throw d.retryLane=y,os(t,y),Ai(o,t,y),lh;Uu()}n=ex(t,n,r)}else t=d.treeContext,fn=na(y.nextSibling),Bn=n,Lt=!0,Mr=null,ea=!1,t!==null&&kg(n,t),n=du(n,o),n.flags|=134221824;return n}return t=Wa(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function lo(t,n){var r=n.ref;if(r===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(t===null||t.ref!==r)&&(n.flags|=4194816)}}function ch(t,n,r,o,u){return ds(n),r=Xd(t,n,r,o,void 0,u),o=jd(),t!==null&&!Rn?(Yd(t,n,u),er(t,n,u)):(Lt&&o&&Xc(n),n.flags|=1,Un(t,n,r,u),n.child)}function tx(t,n,r,o,u,d){return ds(n),n.updateQueue=null,r=av(n,o,r,u),iv(t),o=jd(),t!==null&&!Rn?(Yd(t,n,d),er(t,n,d)):(Lt&&o&&Xc(n),n.flags|=1,Un(t,n,r,d),n.child)}function nx(t,n,r,o,u){if(ds(n),n.stateNode===null){var d=Js,y=r.contextType;typeof y=="object"&&y!==null&&(d=Yn(y)),d=new r(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=sh,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Pd(n),y=r.contextType,d.context=typeof y=="object"&&y!==null?Yn(y):Js,d.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(rh(n,r,y,o),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&sh.enqueueReplaceState(d,d.state,null),Al(n,o,d,u),Tl(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var U=n.memoizedProps,Z=_s(r,U);d.props=Z;var de=d.context,Se=r.contextType;y=Js,typeof Se=="object"&&Se!==null&&(y=Yn(Se));var De=r.getDerivedStateFromProps;Se=typeof De=="function"||typeof d.getSnapshotBeforeUpdate=="function",U=n.pendingProps!==U,Se||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(U||de!==y)&&Gv(n,d,o,y),wr=!1;var oe=n.memoizedState;d.state=oe,Al(n,o,d,u),Tl(),de=n.memoizedState,U||oe!==de||wr?(typeof De=="function"&&(rh(n,r,De,o),de=n.memoizedState),(Z=wr||Hv(n,r,Z,o,oe,de,y))?(Se||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=de),d.props=o,d.state=de,d.context=y,o=Z):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,zd(t,n),y=n.memoizedProps,Se=_s(r,y),d.props=Se,De=n.pendingProps,oe=d.context,de=r.contextType,Z=Js,typeof de=="object"&&de!==null&&(Z=Yn(de)),U=r.getDerivedStateFromProps,(de=typeof U=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==De||oe!==Z)&&Gv(n,d,o,Z),wr=!1,oe=n.memoizedState,d.state=oe,Al(n,o,d,u),Tl();var ve=n.memoizedState;y!==De||oe!==ve||wr||t!==null&&t.dependencies!==null&&qc(t.dependencies)?(typeof U=="function"&&(rh(n,r,U,o),ve=n.memoizedState),(Se=wr||Hv(n,r,Se,o,oe,ve,Z)||t!==null&&t.dependencies!==null&&qc(t.dependencies))?(de||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ve,Z),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ve,Z)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ve),d.props=o,d.state=ve,d.context=Z,o=Se):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,lo(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=vs(n,t.child,null,u),n.child=vs(n,null,r,u)):Un(t,n,r,u),n.memoizedState=d.state,t=n.child):t=er(t,n,u),t}function ix(t,n,r,o){return cs(),n.flags|=256,Un(t,n,r,o),n.child}var uh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fh(t){return{baseLanes:t,cachePool:Yg()}}function dh(t,n,r){return t=t!==null?t.childLanes&~r:0,n&&(t|=Ii),t}function ax(t,n,r){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=t!==null&&t.memoizedState===null?!1:(Wn.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(Lt){if(u?Nr(n):Ur(),(t=fn)?(t=A_(t,ea),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:br!==null?{id:Ta,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},r=Ig(t),r.return=n,n.child=r,Bn=n,fn=null)):t=null,t===null)throw Er(n);return fp(t)?n.lanes=32:n.lanes=536870912,null}return d=o.children,o=o.fallback,u?(Ur(),u=n.mode,d=hu({mode:"hidden",children:d},u),o=ls(o,u,r,null),d.return=n,o.return=n,d.sibling=o,n.child=d,o=n.child,o.memoizedState=fh(r),o.childLanes=dh(t,y,r),n.memoizedState=uh,Nl(null,o)):(Nr(n),hh(n,d))}var U=t.memoizedState;if(U!==null){var Z=U.dehydrated;if(Z!==null)return EM(t,n,d,y,o,Z,U,r)}return u?(Ur(),u=o.fallback,d=n.mode,U=t.child,Z=U.sibling,o=Wa(U,{mode:"hidden",children:o.children}),o.subtreeFlags=U.subtreeFlags&1206910976,Z!==null?u=Wa(Z,u):(u=ls(u,d,r,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Nl(null,o),o=n.child,u=t.child.memoizedState,u===null?u=fh(r):(d=u.cachePool,d!==null?(U=wn._currentValue,d=d.parent!==U?{parent:U,pool:U}:d):d=Yg(),u={baseLanes:u.baseLanes|r,cachePool:d}),o.memoizedState=u,o.childLanes=dh(t,y,r),n.memoizedState=uh,Nl(t.child,o)):(Nr(n),r=t.child,t=r.sibling,r=Wa(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=r,n.memoizedState=null,r)}function hh(t,n){return n=hu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function hu(t,n){return t=bi(22,t,null,n),t.lanes=0,t}function pu(t,n,r){return vs(n,t.child,null,r),t=hh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function EM(t,n,r,o,u,d,y,U){if(r)return n.flags&256?(Nr(n),n.flags&=-257,pu(t,n,U)):n.memoizedState!==null?(Ur(),n.child=t.child,n.flags|=128,null):(Ur(),d=u.fallback,y=n.mode,u=hu({mode:"visible",children:u.children},y),d=ls(d,y,U,null),d.flags|=2,u.return=n,d.return=n,u.sibling=d,n.child=u,vs(n,t.child,null,U),u=n.child,u.memoizedState=fh(U),u.childLanes=dh(t,o,U),n.memoizedState=uh,Nl(null,u));if(Nr(n),fp(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var Z=o.dgst;return o=Z,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,_l({value:u,source:null,stack:null})),pu(t,n,U)}if(Rn||fs(t,n,U,!1),o=(U&t.childLanes)!==0,Rn||o){if(Dr.current!==null)return pu(t,n,U);if(o=ln,o!==null&&(u=Ft(o,U),u!==0&&u!==y.retryLane))throw y.retryLane=u,os(t,u),Ai(o,t,u),lh;return up(d)||Uu(),pu(t,n,U)}return up(d)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,fn=na(d.nextSibling),Bn=n,Lt=!0,Mr=null,ea=!1,t!==null&&kg(n,t),n=hh(n,u.children),n.flags|=134221824,n)}function rx(t,n,r){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Yc(t.return,n,r)}function sx(t){for(var n=null;t!==null;){var r=t.alternate;r!==null&&tu(r)===null&&(n=t),t=t.sibling}return n}function mu(t,n,r,o,u,d){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=r,y.tailMode=u,y.treeForkCount=d)}function ph(t){var n=t.child;for(t.child=null;n!==null;){var r=n.sibling;n.sibling=t.child,t.child=n,n=r}}function mh(t,n,r){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var y=Wn.current;if(n.flags&128)return wl(n,y),null;var U=(y&2)!==0;if(U?(y=y&1|2,n.flags|=128):y&=1,wl(n,y),u==="backwards"&&t!==null?(ph(t),Un(t,n,o,r),ph(t)):Un(t,n,o,r),o=Lt?xl:0,!U&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rx(t,r,n);else if(t.tag===19)rx(t,r,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=sx(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null,ph(n)),mu(n,!0,u,null,d,o);break;case"unstable_legacy-backwards":for(r=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}mu(n,!0,r,null,d,o);break;case"together":mu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=sx(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null),mu(n,!1,u,r,d,o)}return n.child}function ox(t,n,r){var o=n.pendingProps;return Tr(n,n.type,o.value),Un(t,n,o.children,r),n.child}function er(t,n,r){if(t!==null&&(n.dependencies=t.dependencies),zr|=n.lanes,(r&n.childLanes)===0)if(t!==null){if(fs(t,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,r=Wa(t,t.pendingProps),n.child=r,r.return=n;t.sibling!==null;)t=t.sibling,r=r.sibling=Wa(t,t.pendingProps),r.return=n;r.sibling=null}return n.child}function gh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&qc(t)))}function TM(t,n,r){switch(n.tag){case 3:W(n,n.stateNode.containerInfo),Tr(n,wn,t.memoizedState.cache),cs();break;case 27:case 5:nt(n);break;case 4:W(n,n.stateNode.containerInfo);break;case 10:Tr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Hd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Nr(n),n.flags|=128,null;o=fs(t,n,r,!1);var u=n.child.childLanes;return o||(r&u)!==0?ax(t,n,r):(Nr(n),t=er(t,n,r),t!==null?t.sibling:null)}Nr(n);break;case 19:if(n.flags&128)return mh(t,n,r);if(u=(t.flags&128)!==0,o=(r&n.childLanes)!==0,o||(fs(t,n,r,!1),o=(r&n.childLanes)!==0),u){if(o)return mh(t,n,r);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),wl(n,Wn.current),o)break;return null;case 22:return n.lanes=0,Jv(t,n,r,n.pendingProps);case 24:Tr(n,wn,t.memoizedState.cache)}return er(t,n,r)}function lx(t,n,r){if(t!==null)if(t.memoizedProps!==n.pendingProps)Rn=!0;else{if(!gh(t,r)&&(n.flags&128)===0)return Rn=!1,TM(t,n,r);Rn=(t.flags&131072)!==0}else Rn=!1,Lt&&(n.flags&1048576)!==0&&Bg(n,xl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ms(n.elementType),n.type=t,typeof t=="function")Md(t)?(o=_s(t,o),n.tag=1,n=nx(null,n,t,o,r)):(n.tag=0,n=ch(null,n,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=Zv(null,n,t,o,r);break e}else if(u===te){n.tag=14,n=Kv(null,n,t,o,r);break e}else if(u===Y){n.tag=10,n.type=t,n=ox(null,n,r);break e}}throw n=Ae(t)||t,Error(s(306,n,""))}}return n;case 0:return ch(t,n,n.type,n.pendingProps,r);case 1:return o=n.type,u=_s(o,n.pendingProps),nx(t,n,o,u,r);case 3:e:{if(W(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,zd(t,n),Al(n,o,null,r);var y=n.memoizedState;if(o=y.cache,Tr(n,wn,o),o!==d.cache&&Dd(n,[wn],r,!0),Tl(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=ix(t,n,o,r);break e}else if(o!==u){u=Qi(Error(s(424)),n),_l(u),n=ix(t,n,o,r);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(fn=na(t.firstChild),Bn=n,Lt=!0,Mr=null,ea=!0,r=Jg(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(cs(),o===u){n=er(t,n,r);break e}Un(t,n,o,r)}n=n.child}return n;case 26:return lo(t,n),t===null?(r=L_(n.type,null,n.pendingProps,null))?n.memoizedState=r:Lt||(n.stateNode=d_(n.type,n.pendingProps,Xe.current,n)):n.memoizedState=L_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&Lt&&(o=n.stateNode=R_(n.type,n.pendingProps,Xe.current),Bn=n,ea=!0,u=fn,kr(n.type)?(dp=u,fn=na(o.firstChild)):fn=u),Un(t,n,n.pendingProps.children,r),lo(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Lt&&((u=o=fn)&&(o=_E(o,n.type,n.pendingProps,ea),o!==null?(n.stateNode=o,Bn=n,fn=na(o.firstChild),ea=!1,u=!0):u=!1),u||Er(n)),nt(n),u=n.type,d=n.pendingProps,y=t!==null?t.memoizedProps:null,o=d.children,ip(u,d)?o=null:y!==null&&ip(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Xd(t,n,pM,null,null,r),wo._currentValue=u),lo(t,n),Un(t,n,o,r),n.child;case 6:return t===null&&Lt&&((t=r=fn)&&(r=yE(r,n.pendingProps,ea),r!==null?(n.stateNode=r,Bn=n,fn=null,t=!0):t=!1),t||Er(n)),null;case 13:return ax(t,n,r);case 4:return W(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=vs(n,null,o,r):Un(t,n,o,r),n.child;case 11:return Zv(t,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,lo(t,n),Un(t,n,o,r),n.child;case 8:return Un(t,n,n.pendingProps.children,r),n.child;case 12:return Un(t,n,n.pendingProps.children,r),n.child;case 10:return ox(t,n,r);case 9:return u=n.type._context,o=n.pendingProps.children,ds(n),u=Yn(u),o=o(u),n.flags|=1,Un(t,n,o,r),n.child;case 14:return Kv(t,n,n.type,n.pendingProps,r);case 15:return Qv(t,n,n.type,n.pendingProps,r);case 19:return mh(t,n,r);case 31:return MM(t,n,r);case 22:return Jv(t,n,r,n.pendingProps);case 24:return ds(n),o=Yn(wn),t===null?(u=Ld(),u===null&&(u=ln,d=Nd(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=r),u=d),n.memoizedState={parent:o,cache:u},Pd(n),Tr(n,wn,u)):((t.lanes&r)!==0&&(zd(t,n),Al(n,null,null,r),Tl()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Tr(n,wn,o)):(o=d.cache,Tr(n,wn,o),o!==u.cache&&Dd(n,[wn],r,!0))),Un(t,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Lt&&Xc(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:lo(t,n),Un(t,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function tr(t){t.flags|=4}function vh(t,n,r,o,u){var d;if((d=(t.mode&32)!==0)&&(d=r===null?I_(n,o):I_(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),d){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(Vx())t.flags|=8192;else throw gs=Qc,Od}else t.flags&=-16777217}function cx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!F_(n))if(Vx())t.flags|=8192;else throw gs=Qc,Od}function gu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?vr():536870912,t.lanes|=n,po|=n)}function Ul(t,n){if(!Lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t.tail=null:r.sibling=null}}function dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(n)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,n}function AM(t,n,r){var o=n.pendingProps;switch(Ad(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return r=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Qa(wn),ft(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(to(n)?tr(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Cd())),dn(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(tr(n),d!==null?(dn(n),cx(n,d)):(dn(n),vh(n,u,null,o,r))):d?d!==t.memoizedState?(tr(n),dn(n),cx(n,d)):(dn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&tr(n),dn(n),vh(n,u,t,o,r)),null;case 27:if(k(n),r=Xe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&tr(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}t=Nt.current,to(n)?Hg(n):(t=R_(u,o,r),n.stateNode=t,tr(n))}return dn(n),n.subtreeFlags&=-33554433,null;case 5:if(k(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&tr(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}if(d=Nt.current,to(n))Hg(n);else{var y=Vl(Xe.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(u,{is:o.is}):y.createElement(u)}}d[D]=n,d[ne]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;e:switch(Kn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&tr(n)}}return dn(n),n.subtreeFlags&=-33554433,vh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,r),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&tr(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Xe.current,to(n)){if(t=n.stateNode,r=n.memoizedProps,o=null,u=Bn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[D]=n,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||l_(t.nodeValue,r)),t||Er(n,!0)}else t=Vl(t).createTextNode(o),t[D]=n,n.stateNode=t}return dn(n),null;case 31:if(r=n.memoizedState,t===null||t.memoizedState!==null){if(o=to(n),r!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[D]=n}else cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),t=!1}else r=Cd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return n.flags&256?(Oi(n),n):(Oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return dn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=to(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[D]=n}else cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),u=!1}else u=Cd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Oi(n),n):(Oi(n),null)}return Oi(n),(n.flags&128)!==0?(n.lanes=r,n):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),r!==t&&r&&(n.child.flags|=8192),gu(n,n.updateQueue),dn(n),null);case 4:return ft(),t===null&&Jh(n.stateNode.containerInfo),n.flags|=67108864,dn(n),null;case 10:return Qa(n.type),dn(n),null;case 19:if(Gd(n),o=n.memoizedState,o===null)return dn(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)Ul(o,!1);else{if(bn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=tu(t),d!==null){for(n.flags|=128,Ul(o,!1),t=d.updateQueue,n.updateQueue=t,gu(n,t),n.subtreeFlags=0,t=r,r=n.child;r!==null;)zg(r,t),r=r.sibling;return wl(n,Wn.current&1|2),Lt&&Za(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&je()>Cu&&(n.flags|=128,u=!0,Ul(o,!1),n.lanes=4194304)}else{if(!u)if(t=tu(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,gu(n,t),Ul(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!d.alternate&&!Lt)return dn(n),null}else 2*je()-o.renderingStartTime>Cu&&r!==536870912&&(n.flags|=128,u=!0,Ul(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=je(),t.sibling=null,d=Wn.current,d=u?d&1|2:d&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||Lt?wl(n,d):(r=d,ot(qn,n),ot(Wn,r),ai===null&&(ai=n)),Lt&&Za(n,o.treeForkCount),t}return dn(n),null;case 22:case 23:return Oi(n),kd(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(r&536870912)!==0&&(n.flags&128)===0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),r=n.updateQueue,r!==null&&gu(n,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),t!==null&&ct(ps),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Qa(wn),dn(n),null;case 25:return null;case 30:return n.flags|=33554432,dn(n),null}throw Error(s(156,n.tag))}function wM(t,n){switch(Ad(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Qa(wn),ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return k(n),null;case 31:if(n.memoizedState!==null){if(Oi(n),n.alternate===null)throw Error(s(340));cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));cs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Gd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return ft(),null;case 10:return Qa(n.type),null;case 22:case 23:return Oi(n),kd(),t!==null&&ct(ps),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Qa(wn),null;case 25:return null;default:return null}}function ux(t,n){switch(Ad(n),n.tag){case 3:Qa(wn),ft();break;case 26:case 27:case 5:k(n);break;case 4:ft();break;case 31:n.memoizedState!==null&&Oi(n);break;case 13:Oi(n);break;case 19:Gd(n);break;case 10:Qa(n.type);break;case 22:case 23:Oi(n),kd(),t!==null&&ct(ps);break;case 24:Qa(wn)}}function Ll(t,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var d=r.create,y=r.inst;o=d(),y.destroy=o}r=r.next}while(r!==u)}}catch(U){tn(n,n.return,U)}}function Lr(t,n,r){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var y=o.inst,U=y.destroy;if(U!==void 0){y.destroy=void 0,u=n;var Z=r,de=U;try{de()}catch(Se){tn(u,Z,Se)}}}o=o.next}while(o!==d)}}catch(Se){tn(n,n.return,Se)}}function fx(t){var n=t.updateQueue;if(n!==null){var r=t.stateNode;try{ev(n,r)}catch(o){tn(t,t.return,o)}}}function dx(t,n,r){r.props=_s(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){tn(t,n,o)}}function wa(t,n){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,d=Ya(t.memoizedProps,u);(u.ref===null||u.ref.name!==d)&&(u.ref=__(d)),o=u.ref;break;case 7:if(t.stateNode===null){var y=new Bi(t);m(t.child,!1,vE,y,void 0,void 0),t.stateNode=y}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(U){tn(t,n,U)}}function Zn(t,n){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){tn(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){tn(t,n,u)}else r.current=null}function vu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var r=0;r<n.length;r++)T_(t.stateNode,n[r])}function hx(t){for(var n=t.return;n!==null&&(_h(n)&&T_(t.stateNode,n.stateNode),!xh(n));)n=n.return}function Ol(t){for(var n=t.return;n!==null&&(_h(n)&&xE(t.stateNode,n.stateNode),!xh(n));)n=n.return}function xh(t){return t.tag===5||t.tag===3||t.tag===27}function _h(t){return t&&t.tag===7&&t.stateNode!==null}function yh(t){var n=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){tn(t,t.return,u)}}function Sh(t,n,r){try{var o=t.stateNode;$M(o,t.type,r,n),o[ne]=n}catch(u){tn(t,t.return,u)}}function px(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&kr(t.type)||t.tag===4}function bh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||px(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&kr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mh(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(u),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ea)),vu(t,o),Ut=!0;else if(u!==4&&(u===27&&(vu(t,o),o=null,kr(t.type)&&(r=t.stateNode,n=null)),t=t.child,t!==null))for(Mh(t,n,r,o),t=t.sibling;t!==null;)Mh(t,n,r,o),t=t.sibling}function xu(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?r.insertBefore(u,n):r.appendChild(u),vu(t,o),Ut=!0;else if(u!==4&&(u===27&&(vu(t,o),o=null,kr(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(xu(t,n,r,o),t=t.sibling;t!==null;)xu(t,n,r,o),t=t.sibling}function mx(t){var n=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Kn(n,o,r),n[D]=t,n[ne]=r}catch(d){tn(t,t.return,d)}}var _u=!1,Pi=null;function gx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(_u=!0)}var Ca=null;function vx(){var t=Ca;return Ca=null,t}var Mi=0;function co(t,n,r,o,u){return Mi=0,xx(t.child,n,r,o,u)}function xx(t,n,r,o,u){for(var d=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(o!==null){var U=sp(y);o.push(U),U.view&&(d=!0)}else d||sp(y).view&&(d=!0);_u=!0,v_(y,Mi===0?n:n+"_"+Mi,r),Mi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||xx(t.child,n,r,o,u)&&(d=!0));t=t.sibling}return d}function Ra(t,n){for(;t!==null;)t.tag===5?x_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ra(t.child,n)),t=t.sibling}function yu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var r=n.name;n=qa(n.default,n.share),n!=="none"&&(co(t,r,n,null,!1)||Ra(t.child,!1))}t=t.sibling}}function Eh(t,n){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=Ya(o,r),d=qa(o.default,r.paired?o.share:o.enter);d!=="none"?co(t,u,d,null,!1)?(yu(t),r.paired||n||xo(t,o.onEnter)):Ra(t.child,!1):yu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eh(t,n),t=t.sibling;else yu(t)}function Th(t){if(Pi!==null&&Pi.size!==0){var n=Pi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var d=qa(r.default,r.share);if(d!=="none"&&(co(t,o,d,null,!1)?(d=t.stateNode,u.paired=d,d.paired=u,xo(t,r.onShare)):Ra(t.child,!1)),n.delete(o),n.size===0)break}}}Th(t)}t=t.sibling}}}function Ah(t){if(t.tag===30){var n=t.memoizedProps,r=Ya(n,t.stateNode),o=Pi!==null?Pi.get(r):void 0,u=qa(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(co(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,Pi.delete(r),xo(t,n.onShare)):xo(t,n.onExit):Ra(t.child,!1)),Pi!==null&&Th(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ah(t),t=t.sibling;else Pi!==null&&Th(t)}function _x(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,r=Ya(n,t.stateNode);n=qa(n.default,n.update),t.flags&=-5,n!=="none"&&co(t,r,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&_x(t);t=t.sibling}}function wh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ra(t.child,!1))}wh(t)}t=t.sibling}}function Su(t){if(t.tag===30)t.stateNode.paired=null,Ra(t.child,!1),wh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Su(t),t=t.sibling;else wh(t)}function yx(t){for(t=t.child;t!==null;)t.tag===30?Ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&yx(t),t=t.sibling}function Ch(t,n,r,o,u,d,y){for(var U=!1;n!==null;){if(n.tag===5){var Z=n.stateNode;if(d!==null&&Mi<d.length){var de=d[Mi],Se=sp(Z);(de.view||Se.view)&&(U=!0);var De;if(De=(t.flags&4)===0)if(Se.clip)De=!0;else{De=de.rect;var oe=Se.rect;De=De.y!==oe.y||De.x!==oe.x||De.height!==oe.height||De.width!==oe.width}De&&(t.flags|=4),Se.abs?Se=!de.abs:(de=de.rect,Se=Se.rect,Se=de.height!==Se.height||de.width!==Se.width),Se&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&v_(Z,Mi===0?r:r+"_"+Mi,u),U&&(t.flags&4)!==0||(Ca===null&&(Ca=[]),Ca.push(Z,Mi===0?o:o+"_"+Mi,n.memoizedProps)),Mi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:Ch(t,n.child,r,o,u,d,y)&&(U=!0));n=n.sibling}return U}function Sx(t,n){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=Ya(r,o),d=qa(r.default,r.update),y;y=t.memoizedState,t.memoizedState=null,o=t;var U=t.child;Mi=0,u=Ch(o,U,u,u,d,y,!1),(t.flags&4)!==0&&u&&xo(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Sx(t);t=t.sibling}}var kn=!1,$t=!1,Da=!1,Rh=!1,bx=typeof WeakSet=="function"?WeakSet:Set,Hn=null,Na=!1,Pl=!1,bu=!1,Dh=!1;function CM(t,n,r){if(t=t.containerInfo,tp=Co,t=Ag(t),gd(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var d=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var U=0,Z=-1,de=-1,Se=0,De=0,oe=t,ve=null;t:for(;;){for(var Ze;oe!==o||d!==0&&oe.nodeType!==3||(Z=U+d),oe!==y||u!==0&&oe.nodeType!==3||(de=U+u),oe.nodeType===3&&(U+=oe.nodeValue.length),(Ze=oe.firstChild)!==null;)ve=oe,oe=Ze;for(;;){if(oe===t)break t;if(ve===o&&++Se===d&&(Z=U),ve===y&&++De===u&&(de=U),(Ze=oe.nextSibling)!==null)break;oe=ve,ve=oe.parentNode}oe=Ze}o=Z===-1||de===-1?null:{start:Z,end:de}}else o=null}o=o||{start:0,end:0}}else o=null;for(np={focusedElem:t,selectionRange:o},Co=!1,r=(r&335544064)===r,Hn=n,n=r?9270:1024;Hn!==null;){if(t=Hn,r&&(o=t.deletions,o!==null))for(d=0;d<o.length;d++)r&&Ah(o[d]);if(t.alternate===null&&(t.flags&2)!==0)r&&gx(t),Mu(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Ah(o),Mu(r);continue}else if(o!==null&&o.memoizedState!==null){r&&gx(t),Mu(r);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,Hn=o):(r&&_x(t),Mu(r))}}Pi=null}function Mu(t){for(;Hn!==null;){var n=Hn,r=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var d=n.stateNode;try{var y=_s(n.type,u);r=d.getSnapshotBeforeUpdate(y,o),d.__reactInternalSnapshotBeforeUpdate=r}catch(U){tn(n,n.return,U)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)cp(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":cp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=Ya(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=qa(u.default,u.update),u!=="none"&&co(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Hn=o;break}Hn=n.return}}function Mx(t,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:Ua(t,r),o&4&&Ll(5,r);break;case 1:if(Ua(t,r),o&4)if(t=r.stateNode,n===null)try{t.componentDidMount()}catch(y){tn(r,r.return,y)}else{var u=_s(r.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){tn(r,r.return,y)}}o&64&&fx(r),o&512&&wa(r,r.return);break;case 3:if(Ua(t,r),o&64&&(t=r.updateQueue,t!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{ev(t,n)}catch(y){tn(r,r.return,y)}}break;case 27:n===null&&o&4&&mx(r);case 26:case 5:Ua(t,r),n===null&&o&4&&yh(r),o&512&&wa(r,r.return);break;case 12:Ua(t,r);break;case 31:Ua(t,r),o&4&&wx(t,r);break;case 13:Ua(t,r),o&4&&Cx(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=kM.bind(null,r),SE(t,r))));break;case 22:if(o=r.memoizedState!==null||kn,!o){var d=n!==null&&n.memoizedState!==null||$t;n=kn,u=$t,kn=o,($t=d)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),ha(t,r,o)):Ua(t,r),kn=n,$t=u}break;case 30:Ua(t,r),o&512&&wa(r,r.return);break;case 7:o&512&&wa(r,r.return);default:Ua(t,r)}}function Nh(t,n){for(t=t.child;t!==null;)Ex(t,n),t=t.sibling}function Ex(t,n){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,d=t.memoizedProps.style,y=d!=null&&d.hasOwnProperty("display")?d.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(Z){tn(t,t.return,Z)}Uh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ut=!0}catch(Z){tn(t,t.return,Z)}break;case 18:try{var U=t.stateNode;n?g_(U,!0):g_(t.stateNode,!1)}catch(Z){tn(t,t.return,Z)}break;case 22:case 23:t.memoizedState===null&&Nh(t,n);break;default:Nh(t,n)}}function Uh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=n;switch(r.tag){case 4:Ex(r,o);break e;case 22:r.memoizedState===null&&Uh(r,o);break e;default:Uh(r,o)}}t=t.sibling}}function Tx(t){var n=t.alternate;n!==null&&(t.alternate=null,Tx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&at(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var gn=null,Ei=!1;function fa(t,n,r){for(r=r.child;r!==null;)Ax(t,n,r),r=r.sibling}function Ax(t,n,r){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(rt,r)}catch{}switch(r.tag){case 26:$t||Zn(r,n),fa(t,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!$t&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:$t||Zn(r,n),Ol(r);var o=gn,u=Ei;kr(r.type)&&(gn=r.stateNode,Ei=!1),fa(t,n,r),D_(r.stateNode,r.type,r.memoizedProps),gn=o,Ei=u;break;case 5:$t||Zn(r,n),Ol(r);case 6:if(r.tag===6&&Ol(r),o=gn,u=Ei,gn=null,fa(t,n,r),gn=o,Ei=u,gn!==null)if(Ei)try{(gn.nodeType===9?gn.body:gn.nodeName==="HTML"?gn.ownerDocument.body:gn).removeChild(r.stateNode),Ut=!0}catch(d){tn(r,n,d)}else try{gn.removeChild(r.stateNode),Ut=!0}catch(d){tn(r,n,d)}break;case 18:gn!==null&&(Ei?(t=gn,m_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Ro(t)):m_(gn,r.stateNode));break;case 4:o=gn,u=Ei,gn=r.stateNode.containerInfo,Ei=!0,fa(t,n,r),gn=o,Ei=u;break;case 0:case 11:case 14:case 15:Lr(2,r,n),$t||Lr(4,r,n),fa(t,n,r);break;case 1:$t||(Zn(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&dx(r,n,o)),fa(t,n,r);break;case 21:fa(t,n,r);break;case 22:$t=(o=$t)||r.memoizedState!==null,fa(t,n,r),$t=o;break;case 30:Zn(r,n),fa(t,n,r);break;case 7:$t||Zn(r,n),fa(t,n,r);break;default:fa(t,n,r)}}function wx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ro(t)}catch(r){tn(n,n.return,r)}}}function Cx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ro(t)}catch(r){tn(n,n.return,r)}}function RM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new bx),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new bx),n;default:throw Error(s(435,t.tag))}}function Eu(t,n){var r=RM(t);n.forEach(function(o){if(!r.has(o)){r.add(o);var u=HM.bind(null,t,o);o.then(u,u)}})}function pi(t,n,r){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var d=o[u],y=t,U=n,Z=U;e:for(;Z!==null;){switch(Z.tag){case 27:if(kr(Z.type)){gn=Z.stateNode,Ei=!1;break e}break;case 5:gn=Z.stateNode,Ei=!1;break e;case 3:case 4:gn=Z.stateNode.containerInfo,Ei=!0;break e}Z=Z.return}if(gn===null)throw Error(s(160));Ax(y,U,d),gn=null,Ei=!1,y=d.alternate,y!==null&&(y.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Rx(n,t,r),n=n.sibling}var da=null;function Rx(t,n,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var d=0;d<o.length;d++){var y=o[d];y.ref.impl=y.nextImpl}pi(n,t,r),mi(t),u&4&&(Lr(3,t,t.return),Ll(3,t),Lr(5,t,t.return));break;case 1:pi(n,t,r),mi(t),u&512&&($t||o===null||Zn(o,o.return)),u&64&&kn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(d=da,pi(n,t,r),mi(t),u&512&&($t||o===null||Zn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(kn)t.stateNode=d_(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,r=t.memoizedProps,u=d.ownerDocument||d;t:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ye]||o[D]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Kn(o,n,r),o[D]=t,ht(o),n=o;break e;case"link":if(d=z_("link","href",u).get(n+(r.href||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){d.splice(y,1);break t}}o=u.createElement(n),Kn(o,n,r),u.head.appendChild(o);break;case"meta":if(d=z_("meta","content",u).get(n+(r.content||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){d.splice(y,1);break t}}o=u.createElement(n),Kn(o,n,r),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[D]=t,ht(o),n=o}t.stateNode=n}else kn||gp(d,t.type,t.stateNode);else t.stateNode=P_(d,r,t.memoizedProps);else u!==r?(u===null?(n=o.stateNode,n===null||$t||n.parentNode.removeChild(n)):u.count--,r===null?kn||gp(d,t.type,t.stateNode):P_(d,r,t.memoizedProps)):r===null&&t.stateNode!==null&&Sh(t,t.memoizedProps,o.memoizedProps);break;case 27:pi(n,t,r),mi(t),u&512&&($t||o===null||Zn(o,o.return)),o!==null&&u&4&&Sh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(d=Da,Da=!1,pi(n,t,r),Da=d,mi(t),u&512&&($t||o===null||Zn(o,o.return)),t.flags&32){n=t.stateNode;try{js(n,""),Ut=!0}catch(Se){tn(t,t.return,Se)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Sh(t,n,o!==null?o.memoizedProps:n)),u&1024&&(Rh=!0);break;case 6:if(pi(n,t,r),mi(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,r=t.stateNode;try{r.nodeValue=n,Ut=!0}catch(Se){tn(t,t.return,Se)}}break;case 3:if(Ut=!1,Bu=null,d=da,da=Xl(n.containerInfo),pi(n,t,r),da=d,mi(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ro(n.containerInfo)}catch(Se){tn(t,t.return,Se)}Rh&&(Rh=!1,Dx(t)),Ut=!1;break;case 4:u=Da,Da=kn,o=Qt(),d=da,da=Xl(t.stateNode.containerInfo),pi(n,t,r),mi(t),da=d,Ut&&Pl&&(bu=!0),Ut=o,Da=u;break;case 12:pi(n,t,r),mi(t);break;case 31:pi(n,t,r),mi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 13:pi(n,t,r),mi(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(wu=je()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 22:d=t.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var U=kn,Z=$t,de=Da;kn=U||d,Da=de||d,$t=Z||y,pi(n,t,r),$t=Z,Da=de,kn=U,mi(t),u&8192&&(n=t.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||o===null||y||kn||$t||(n=y||$t,r=kn,o=$t,kn=d||kn,$t=n,Or(t,2),kn=r,$t=o),!d&&Da||Nh(t,d)),u&4&&(n=t.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,Eu(t,r))));break;case 19:pi(n,t,r),mi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Eu(t,n)));break;case 30:u&512&&($t||o===null||Zn(o,o.return)),u=Qt(),d=Pl,y=(r&335544064)===r,U=t.memoizedProps,Pl=y&&qa(U.default,U.update)!=="none",pi(n,t,r),mi(t),y&&o!==null&&Ut&&(t.flags|=4),Pl=d,Ut=u;break;case 21:break;case 7:u&512&&($t||o===null||Zn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:pi(n,t,r),mi(t)}}function mi(t){var n=t.flags;if(n&2){try{for(var r,o=t.return;o!==null;){if(px(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(_h(u)){var d=u.stateNode;o===null?o=[d]:o.push(d)}if(xh(u))break;u=u.return}var y=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var U=r.stateNode,Z=bh(t);xu(t,Z,U,y);break;case 5:var de=r.stateNode;r.flags&32&&(js(de,""),r.flags&=-33);var Se=bh(t);xu(t,Se,de,y);break;case 3:case 4:var De=r.stateNode.containerInfo,oe=bh(t);Mh(t,oe,De,y);break;default:throw Error(s(161))}}catch(ve){tn(t,t.return,ve)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Dx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Dx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Co=!0,n.reset(),Co=!1),t=t.sibling}}function uo(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Nx(n,t),n=n.sibling;else Sx(n)}function Nx(t,n){var r=t.alternate;if(r===null)Eh(t,!1);else switch(t.tag){case 3:if(Dh=Na=!1,vx(),uo(n,t),!Na&&!bu){if(t=Ca,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];x_(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dh=!0}Ca=null;break;case 5:uo(n,t);break;case 4:o=Na,Na=!1,uo(n,t),Na&&(bu=!0),Na=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?Eh(t,!1):uo(n,t));break;case 30:o=Na,u=vx(),Na=!1,uo(n,t),Na&&(t.flags|=4);var d=t.memoizedProps,y=t.stateNode;n=Ya(d,y),y=Ya(r.memoizedProps,y);var U=qa(d.default,d.update);U==="none"?n=!1:(d=r.memoizedState,r.memoizedState=null,r=t.child,Mi=0,n=Ch(t,r,n,y,U,d,!0),Mi!==(d===null?0:d.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(xo(t,t.memoizedProps.onUpdate),Ca=u):u!==null&&(u.push.apply(u,Ca),Ca=u),Na=(t.flags&32)!==0?!0:o;break;default:uo(n,t)}}function Ua(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mx(t,n.alternate,n),n=n.sibling}function Or(t,n){for(t=t.child;t!==null;){var r=t,o=n;switch(r.tag){case 0:case 11:case 14:case 15:Lr(4,r,r.return),Or(r,o);break;case 1:Zn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&dx(r,r.return,u),Or(r,o);break;case 27:(o&2)!==0&&D_(r.stateNode,r.type,r.memoizedProps);case 5:Zn(r,r.return),r.tag!==5&&r.tag!==27||Ol(r),Or(r,o);break;case 6:Ol(r);break;case 26:Zn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||$t||u.parentNode.removeChild(u),Or(r,o);break;case 22:r.memoizedState===null&&Or(r,o);break;case 30:Zn(r,r.return),Or(r,o);break;case 7:Zn(r,r.return);default:Or(r,o)}t=t.sibling}}function ha(t,n,r){for(r=(n.subtreeFlags&8772)!==0?r:r&-2,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,y=d.flags,U=(r&1)!==0;switch(d.tag){case 0:case 11:case 15:ha(u,d,r),Ll(4,d);break;case 1:if(ha(u,d,r),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(Se){tn(o,o.return,Se)}if(o=d,u=o.updateQueue,u!==null){var Z=o.stateNode;try{var de=u.shared.hiddenCallbacks;if(de!==null)for(u.shared.hiddenCallbacks=null,u=0;u<de.length;u++)$g(de[u],Z)}catch(Se){tn(o,o.return,Se)}}U&&y&64&&fx(d),wa(d,d.return);break;case 27:(r&2)!==0&&mx(d);case 5:d.tag!==5&&d.tag!==27||hx(d),ha(u,d,r),U&&o===null&&y&4&&yh(d),wa(d,d.return);break;case 6:hx(d);break;case 26:Z=d.stateNode,d.memoizedState!==null||Z===null||kn||gp(Xl(Z.ownerDocument),d.type,Z),ha(u,d,r),U&&o===null&&y&4&&yh(d),wa(d,d.return);break;case 12:ha(u,d,r);break;case 31:ha(u,d,r),U&&y&4&&wx(u,d);break;case 13:ha(u,d,r),U&&y&4&&Cx(u,d);break;case 22:d.memoizedState===null&&ha(u,d,r),wa(d,d.return);break;case 30:ha(u,d,r),wa(d,d.return);break;case 7:wa(d,d.return);default:ha(u,d,r)}n=n.sibling}}function Lh(t,n){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&yl(r))}function Oh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&yl(t))}function ta(t,n,r,o){var u=(r&335544064)===r;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Ux(t,n,r,o),n=n.sibling;else u&&yx(n)}function Ux(t,n,r,o){var u=(r&335544064)===r;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Su(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:ta(t,n,r,o),d&2048&&Ll(9,n);break;case 1:ta(t,n,r,o);break;case 3:ta(t,n,r,o),u&&Dh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&yl(d)));break;case 12:if(d&2048){ta(t,n,r,o),d=n.stateNode;try{var y=n.memoizedProps,U=y.id,Z=y.onPostCommit;typeof Z=="function"&&Z(U,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(de){tn(n,n.return,de)}}else ta(t,n,r,o);break;case 31:ta(t,n,r,o);break;case 13:ta(t,n,r,o);break;case 23:break;case 22:y=n.stateNode,U=n.alternate,n.memoizedState!==null?(u&&U!==null&&U.memoizedState===null&&Su(U),y._visibility&2?ta(t,n,r,o):zl(t,n)):(u&&U!==null&&U.memoizedState!==null&&Su(n),y._visibility&2?ta(t,n,r,o):(y._visibility|=2,fo(t,n,r,o,(n.subtreeFlags&10256)!==0||!1))),d&2048&&Lh(U,n);break;case 24:ta(t,n,r,o),d&2048&&Oh(n.alternate,n);break;case 30:u&&(d=n.alternate,d!==null&&(Ra(d.child,!0),Ra(n.child,!0))),ta(t,n,r,o);break;default:ta(t,n,r,o)}}function fo(t,n,r,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,y=n,U=r,Z=o,de=y.flags;switch(y.tag){case 0:case 11:case 15:fo(d,y,U,Z,u),Ll(8,y);break;case 23:break;case 22:var Se=y.stateNode;y.memoizedState!==null?Se._visibility&2?fo(d,y,U,Z,u):zl(d,y):(Se._visibility|=2,fo(d,y,U,Z,u)),u&&de&2048&&Lh(y.alternate,y);break;case 24:fo(d,y,U,Z,u),u&&de&2048&&Oh(y.alternate,y);break;default:fo(d,y,U,Z,u)}n=n.sibling}}function zl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=t,o=n,u=o.flags;switch(o.tag){case 22:zl(r,o),u&2048&&Lh(o.alternate,o);break;case 24:zl(r,o),u&2048&&Oh(o.alternate,o);break;default:zl(r,o)}n=n.sibling}}var ys=8192;function Ss(t,n,r){if(t.subtreeFlags&ys)for(t=t.child;t!==null;)Lx(t,n,r),t=t.sibling}function Lx(t,n,r){switch(t.tag){case 26:Ss(t,n,r),t.flags&ys&&(t.memoizedState!==null?PE(r,da,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&k_(r,t)));break;case 5:Ss(t,n,r),t.flags&ys&&(t=t.stateNode,(n&335544128)===n&&k_(r,t));break;case 3:case 4:var o=da;da=Xl(t.stateNode.containerInfo),Ss(t,n,r),da=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=ys,ys=16777216,Ss(t,n,r),ys=o):Ss(t,n,r));break;case 30:if((t.flags&ys)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,Pi===null&&(Pi=new Map),Pi.set(o,u)}Ss(t,n,r);break;default:Ss(t,n,r)}}function Ox(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Il(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Hn=o,zx(o,t)}Ox(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Px(t),t=t.sibling}function Px(t){switch(t.tag){case 0:case 11:case 15:Il(t),t.flags&2048&&Lr(9,t,t.return);break;case 3:Il(t);break;case 12:Il(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tu(t)):Il(t);break;default:Il(t)}}function Tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];Hn=o,zx(o,t)}Ox(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Lr(8,n,n.return),Tu(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Tu(n));break;default:Tu(n)}t=t.sibling}}function zx(t,n){for(;Hn!==null;){var r=Hn;switch(r.tag){case 0:case 11:case 15:Lr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:yl(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Hn=o;else e:for(r=t;Hn!==null;){o=Hn;var u=o.sibling,d=o.return;if(Tx(o),o===r){Hn=null;break e}if(u!==null){u.return=d,Hn=u;break e}Hn=d}}}var DM={getCacheForType:function(t){var n=Yn(wn),r=n.data.get(t);return r===void 0&&(r=t(),n.data.set(t,r)),r},cacheSignal:function(){return Yn(wn).controller.signal}},NM=typeof WeakMap=="function"?WeakMap:Map,Jt=0,ln=null,Bt=null,Gt=0,en=0,zi=null,Pr=!1,ho=!1,Ph=!1,nr=0,bn=0,zr=0,bs=0,Au=0,Ii=0,po=0,Fl=null,Ti=null,zh=!1,wu=0,Ix=0,Cu=1/0,Ru=null,Ir=null,vn=0,pa=null,Ms=null,La=0,Ih=0,Fh=null,Fx=null,mo=null,go=null,vo=null,Bl=0,Du=null;function Fi(){return(Jt&2)!==0&&Gt!==0?Gt&-Gt:xe.T!==null?Wh():as()}function Bx(){if(Ii===0)if((Gt&536870912)===0||Lt){var t=ni;ni<<=1,(ni&3932160)===0&&(ni=262144),Ii=t}else Ii=536870912;return t=qn.current,t!==null&&(t.flags|=32),Ii}function xo(t,n){if(n!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=__(Ya(t.memoizedProps,r))),go===null&&(go=[]),go.push(n.bind(null,o))}}function Ai(t,n,r){(t===ln&&(en===2||en===9)||t.cancelPendingCommit!==null)&&(_o(t,0),Fr(t,Gt,Ii,!1)),Wi(t,r),((Jt&2)===0||t!==ln)&&(t===ln&&((Jt&2)===0&&(bs|=r),bn===4&&Fr(t,Gt,Ii,!1)),Oa(t))}function kx(t,n,r){if((Jt&6)!==0)throw Error(s(327));var o=!r&&(n&127)===0&&(n&t.expiredLanes)===0||mn(t,n),u=o?OM(t,n):kh(t,n,!0),d=o;do{if(u===0){ho&&!o&&Fr(t,n,0,!1);break}else{if(r=t.current.alternate,d&&!UM(r)){u=kh(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var U=t;u=Fl;var Z=U.current.memoizedState.isDehydrated;if(Z&&(_o(U,y).flags|=256),y=kh(U,y,!1),y!==2&&y!==6){if(Ph&&!Z){U.errorRecoveryDisabledLanes|=d,bs|=d,u=4;break e}d=Ti,Ti=u,d!==null&&(Ti===null?Ti=d:Ti.push.apply(Ti,d))}u=y}if(d=!1,u!==2)continue}}if(u===1){_o(t,0),Fr(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Fr(o,n,Ii,!Pr);break e;case 2:Ti=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=wu+300-je(),10<u)){if(Fr(o,n,Ii,!Pr),qi(o,0,!0)!==0)break e;La=n,o.timeoutHandle=rp(Hx.bind(null,o,r,Ti,Ru,zh,n,Ii,bs,po,Pr,d,"Throttled",-0,0),u);break e}Hx(o,r,Ti,Ru,zh,n,Ii,bs,po,Pr,d,null,-0,0)}}break}while(!0);Oa(t)}function Hx(t,n,r,o,u,d,y,U,Z,de,Se,De,oe,ve){t.timeoutHandle=-1;var Ze=n.subtreeFlags,st=(d&335544064)===d;if(De=null,(st||Ze&8192||(Ze&16785408)===16785408)&&(De={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ea},Pi=null,Lx(n,d,De),st&&(Ze=De,st=t.containerInfo,st=(st.nodeType===9?st:st.ownerDocument).__reactViewTransition,st!=null&&(Ze.count++,Ze.waitingForViewTransition=!0,Ze=ql.bind(Ze),st.finished.then(Ze,Ze))),Ze=(d&62914560)===d?wu-je():(d&4194048)===d?Ix-je():0,Ze=zE(De,Ze),Ze!==null)){La=d,t.cancelPendingCommit=Ze(Zx.bind(null,t,n,d,r,o,u,y,U,Z,de,Se,De,null,oe,ve)),Fr(t,d,y,!de);return}Zx(t,n,d,r,o,u,y,U,Z,de,Se,De)}function UM(t){for(var n=t;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],d=u.getSnapshot;u=u.value;try{if(!Li(d(),u))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Fr(t,n,r,o){n=gt(t,n),n&=~Au,n&=~bs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-bt(u),y=1<<d;o[d]=-1,u&=~y}r!==0&&Ma(t,r,n)}function Nu(){return(Jt&6)===0?(kl(0),!1):!0}function Bh(){if(Bt!==null){if(en===0)var t=Bt.return;else t=Bt,Ka=us=null,qd(t),ao=null,Ml=0,t=Bt;for(;t!==null;)ux(t.alternate,t),t=t.return;Bt=null}}function _o(t,n){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,nE(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),La=0,Bh(),ln=t,Bt=r=Wa(t.current,null),Gt=n,en=0,zi=null,Pr=!1,ho=mn(t,n),Ph=!1,po=Ii=Au=bs=zr=bn=0,Ti=Fl=null,zh=!1,nr=gt(t,n),Bc(),r}function Gx(t,n){wt=null,xe.H=uu,n===io||n===Kc?(n=Zg(),en=3):n===Od?(n=Zg(),en=4):en=n===lh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,zi=n,Bt===null&&(bn=1,fu(t,Qi(n,t.current)))}function Vx(){var t=qn.current;return t===null?!0:(Gt&4194048)===Gt?ai===null:(Gt&62914560)===Gt||(Gt&536870912)!==0?t===ai:!1}function Xx(){var t=xe.H;return xe.H=uu,t===null?uu:t}function jx(){var t=xe.A;return xe.A=DM,t}function Uu(){bn=4,Pr||(Gt&4194048)!==Gt&&qn.current!==null||(ho=!0),(zr&134217727)===0&&(bs&134217727)===0||ln===null||Fr(ln,Gt,Ii,!1)}function kh(t,n,r){var o=Jt;Jt|=2;var u=Xx(),d=jx();(ln!==t||Gt!==n)&&(Ru=null,_o(t,n)),n=!1;var y=bn;e:do try{if(en!==0&&Bt!==null){var U=Bt,Z=zi;switch(en){case 8:Bh(),y=6;break e;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var de=en;if(en=0,zi=null,yo(t,U,Z,de),r&&ho){y=0;break e}break;default:de=en,en=0,zi=null,yo(t,U,Z,de)}}LM(),y=bn;break}catch(Se){Gx(t,Se)}while(!0);return n&&t.shellSuspendCounter++,Ka=us=null,Jt=o,xe.H=u,xe.A=d,Bt===null&&(ln=null,Gt=0,Bc()),y}function LM(){for(;Bt!==null;)Yx(Bt)}function OM(t,n){var r=Jt;Jt|=2;var o=Xx(),u=jx();ln!==t||Gt!==n?(Ru=null,Cu=je()+500,_o(t,n)):ho=mn(t,n);e:do try{if(en!==0&&Bt!==null){n=Bt;var d=zi;t:switch(en){case 1:en=0,zi=null,yo(t,n,d,1);break;case 2:case 9:if(qg(d)){en=0,zi=null,qx(n);break}n=function(){en!==2&&en!==9||ln!==t||(en=7),Oa(t)},d.then(n,n);break e;case 3:en=7;break e;case 4:en=5;break e;case 7:qg(d)?(en=0,zi=null,qx(n)):(en=0,zi=null,yo(t,n,d,7));break;case 5:var y=null;switch(Bt.tag){case 26:y=Bt.memoizedState;case 5:case 27:var U=Bt;if(y?F_(y):U.stateNode.complete){en=0,zi=null;var Z=U.sibling;if(Z!==null)Bt=Z;else{var de=U.return;de!==null?(Bt=de,Lu(de)):Bt=null}break t}}en=0,zi=null,yo(t,n,d,5);break;case 6:en=0,zi=null,yo(t,n,d,6);break;case 8:Bh(),bn=6;break e;default:throw Error(s(462))}}PM();break}catch(Se){Gx(t,Se)}while(!0);return Ka=us=null,xe.H=o,xe.A=u,Jt=r,Bt!==null?0:(ln=null,Gt=0,Bc(),bn)}function PM(){for(;Bt!==null&&!He();)Yx(Bt)}function Yx(t){var n=lx(t.alternate,t,nr);t.memoizedProps=t.pendingProps,n===null?Lu(t):Bt=n}function qx(t){var n=t,r=n.alternate;switch(n.tag){case 15:case 0:n=tx(r,n,n.pendingProps,n.type,void 0,Gt);break;case 11:n=tx(r,n,n.pendingProps,n.type.render,n.ref,Gt);break;case 5:qd(n);var o=n;o===Bn&&(Lt?(jc(o),o.tag===5&&o.stateNode!=null&&(fn=o.stateNode)):(jc(o),Lt=!0));default:ux(r,n),n=Bt=zg(n,nr),n=lx(r,n,nr)}t.memoizedProps=t.pendingProps,n===null?Lu(t):Bt=n}function yo(t,n,r,o){Ka=us=null,qd(n),ao=null,Ml=0;var u=n.return;try{if(bM(t,u,n,r,Gt)){bn=1,fu(t,Qi(r,t.current)),Bt=null;return}}catch(d){if(u!==null)throw Bt=u,d;bn=1,fu(t,Qi(r,t.current)),Bt=null;return}n.flags&32768?(Lt||o===1?t=!0:ho||(Gt&536870912)!==0?t=!1:(Pr=t=!0,(o===2||o===9||o===3||o===6)&&(o=qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Wx(n,t)):Lu(n)}function Lu(t){var n=t;do{if((n.flags&32768)!==0){Wx(n,Pr);return}t=n.return;var r=AM(n.alternate,n,nr);if(r!==null){Bt=r;return}if(n=n.sibling,n!==null){Bt=n;return}Bt=n=t}while(n!==null);bn===0&&(bn=5)}function Wx(t,n){do{var r=wM(t.alternate,t);if(r!==null){r.flags&=32767,Bt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(t=t.sibling,t!==null)){Bt=t;return}Bt=t=r}while(t!==null);bn=6,Bt=null}function Zx(t,n,r,o,u,d,y,U,Z,de,Se,De){t.cancelPendingCommit=null;do Ou();while(vn!==0);if((Jt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ln&&(Bt=ln=null,Gt=0),Ms=n,pa=t,La=r,Fh=u,Fx=o,zM(t,n,r,y,U,Z,De)}}function zM(t,n,r,o,u,d,y){var U=n.lanes|n.childLanes;if(Ih=U,U|=Sd,Si(t,r,U,o,u,d),go=null,(r&335544064)===r?(vo=uM(t),o=10262):(vo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,GM(Ge,function(){return Xh(),null})):(t.callbackNode=null,t.callbackPriority=0),_u=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=xe.T,xe.T=null,u=we.p,we.p=2,d=Jt,Jt|=4;try{CM(t,n,r)}finally{Jt=d,we.p=u,xe.T=o}}vn=1,_u?mo=lE(y,t.containerInfo,vo,Hh,Gh,FM,Vh,Xh,IM):(Hh(),Gh(),Vh())}function IM(t){if(vn!==0){var n=pa.onRecoverableError;n(t,{componentStack:null})}}function FM(){vn===3&&(vn=0,Nx(Ms,pa),vn=4)}function Hh(){if(vn===1){vn=0;var t=pa,n=Ms,r=La,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=xe.T,xe.T=null;var u=we.p;we.p=2;var d=Jt;Jt|=4;try{Pl=bu=!1,Rx(n,t,r),r=np;var y=Ag(t.containerInfo),U=r.focusedElem,Z=r.selectionRange;if(y!==U&&U&&U.ownerDocument&&Tg(U.ownerDocument.documentElement,U)){if(Z!==null&&gd(U)){var de=Z.start,Se=Z.end;if(Se===void 0&&(Se=de),"selectionStart"in U)U.selectionStart=de,U.selectionEnd=Math.min(Se,U.value.length);else{var De=U.ownerDocument||document,oe=De&&De.defaultView||window;if(oe.getSelection){var ve=oe.getSelection(),Ze=U.textContent.length,st=Math.min(Z.start,Ze),Ct=Z.end===void 0?st:Math.min(Z.end,Ze);!ve.extend&&st>Ct&&(y=Ct,Ct=st,st=y);var fe=Eg(U,st),ae=Eg(U,Ct);if(fe&&ae&&(ve.rangeCount!==1||ve.anchorNode!==fe.node||ve.anchorOffset!==fe.offset||ve.focusNode!==ae.node||ve.focusOffset!==ae.offset)){var me=De.createRange();me.setStart(fe.node,fe.offset),ve.removeAllRanges(),st>Ct?(ve.addRange(me),ve.extend(ae.node,ae.offset)):(me.setEnd(ae.node,ae.offset),ve.addRange(me))}}}}for(De=[],ve=U;ve=ve.parentNode;)ve.nodeType===1&&De.push({element:ve,left:ve.scrollLeft,top:ve.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<De.length;U++){var Ce=De[U];Ce.element.scrollLeft=Ce.left,Ce.element.scrollTop=Ce.top}}Co=!!tp,np=tp=null}finally{Jt=d,we.p=u,xe.T=o}}t.current=n,vn=2}}function Gh(){if(vn===2){vn=0;var t=pa,n=Ms,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=xe.T,xe.T=null;var o=we.p;we.p=2;var u=Jt;Jt|=4;try{Mx(t,n.alternate,n)}finally{Jt=u,we.p=o,xe.T=r}}vn=3}}function Vh(){if(vn===4||vn===3){vn=0;var t=mo;mo=null,Fe();var n=pa,r=Ms,o=La,u=Fx,d=(o&335544064)===o?10262:10256;if((r.subtreeFlags&d)!==0||(r.flags&d)!==0?vn=5:(vn=0,Ms=pa=null,Kx(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(Ir=null),is(o),r=r.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(rt,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=xe.T,d=we.p,we.p=2,xe.T=null;try{for(var y=n.onRecoverableError,U=0;U<u.length;U++){var Z=u[U];y(Z.value,{componentStack:Z.stack})}}finally{xe.T=r,we.p=d}}if(u=go,y=vo,vo=null,u!==null&&(go=null,y===null&&(y=[]),t!==null))for(Z=0;Z<u.length;Z++)r=(0,u[Z])(y),r!==void 0&&t.finished.finally(r);(La&3)!==0&&Ou(),Oa(n),d=n.pendingLanes,(o&261930)!==0&&(d&42)!==0?n===Du?Bl++:(Bl=0,Du=n):(Bl=0,Du=null),kl(0)}}function Kx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,yl(n)))}function Ou(){return mo!==null&&(mo.skipTransition(),mo=null),Hh(),Gh(),Vh(),Xh()}function Xh(){if(vn!==5)return!1;var t=pa,n=Ih;Ih=0;var r=is(La),o=xe.T,u=we.p;try{we.p=32>r?32:r,xe.T=null,r=Fh,Fh=null;var d=pa,y=La;if(vn=0,Ms=pa=null,La=0,(Jt&6)!==0)throw Error(s(331));var U=Jt;if(Jt|=4,Px(d.current),Ux(d,d.current,y,r),Jt=U,kl(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(rt,d)}catch{}return!0}finally{we.p=u,xe.T=o,Kx(t,n)}}function Qx(t,n,r){n=Qi(r,n),n=oh(t.stateNode,n,2),t=Rr(t,n,2),t!==null&&(Wi(t,2),Oa(t))}function tn(t,n,r){if(t.tag===3)Qx(t,t,r);else for(;n!==null;){if(n.tag===3){Qx(n,t,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ir===null||!Ir.has(o))){t=Qi(r,t),r=qv(2),o=Rr(n,r,2),o!==null&&(Wv(r,o,n,t),Wi(o,2),Oa(o));break}}n=n.return}}function jh(t,n,r){var o=t.pingCache;if(o===null){o=t.pingCache=new NM;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(r)||(Ph=!0,u.add(r),t=BM.bind(null,t,n,r),n.then(t,t))}function BM(t,n,r){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,ln===t&&(Gt&r)===r&&((bn===4||bn===3&&(Gt&62914560)===Gt&&300>je()-wu)&&(Jt&2)===0?_o(t,0):Au|=r,po===Gt&&(po=0)),Oa(t)}function Jx(t,n){n===0&&(n=vr()),t=os(t,n),t!==null&&(Wi(t,n),Oa(t))}function kM(t){var n=t.memoizedState,r=0;n!==null&&(r=n.retryLane),Jx(t,r)}function HM(t,n){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Jx(t,r)}function GM(t,n){return Ve(t,n)}var So=null,bo=null,Yh=!1,Pu=!1,qh=!1,Br=0;function Oa(t){t!==bo&&t.next===null&&(bo===null?So=bo=t:bo=bo.next=t),Pu=!0,Yh||(Yh=!0,XM())}function kl(t,n){if(!qh&&Pu){qh=!0;do for(var r=!1,o=So;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var y=o.suspendedLanes,U=o.pingedLanes;d=(1<<31-bt(42|t)+1)-1,d&=u&~(y&~U),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,n_(o,d))}else d=Gt,d=qi(o,o===ln?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||mn(o,d)||(r=!0,n_(o,d));o=o.next}while(r);qh=!1}}function VM(){$x()}function $x(){Pu=Yh=!1;var t=0;Br!==0&&tE()&&(t=Br);for(var n=je(),r=null,o=So;o!==null;){var u=o.next,d=e_(o,n);d===0?(o.next=null,r===null?So=u:r.next=u,u===null&&(bo=r)):(r=o,(t!==0||(d&3)!==0)&&(Pu=!0)),o=u}vn!==0&&vn!==5||kl(t),Br!==0&&(Br=0)}function e_(t,n){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var y=31-bt(d),U=1<<y,Z=u[y];Z===-1?((U&r)===0||(U&o)!==0)&&(u[y]=gr(U,n)):Z<=n&&(t.expiredLanes|=U),d&=~U}if(n=ln,r=Gt,r=qi(t,t===n?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===n&&(en===2||en===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&et(o),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||mn(t,r)){if(n=r&-r,n===t.callbackPriority)return n;switch(o!==null&&et(o),is(r)){case 2:case 8:r=re;break;case 32:r=Ge;break;case 268435456:r=ke;break;default:r=Ge}return o=t_.bind(null,t),r=Ve(r,o),t.callbackPriority=n,t.callbackNode=r,n}return o!==null&&o!==null&&et(o),t.callbackPriority=2,t.callbackNode=null,2}function t_(t,n){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Ou()&&t.callbackNode!==r)return null;var o=Gt;return o=qi(t,t===ln?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(kx(t,o,n),e_(t,je()),t.callbackNode!=null&&t.callbackNode===r?t_.bind(null,t):null)}function n_(t,n){if(Ou())return null;kx(t,n,!0)}function XM(){iE(function(){(Jt&6)!==0?Ve(St,VM):$x()})}function Wh(){if(Br===0){var t=hs;t===0&&(t=mr,mr<<=1,(mr&261888)===0&&(mr=256)),Br=t}return Br}function i_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Nc(t)}function jM(t,n,r,o,u){if(n==="submit"&&r&&r.stateNode===u){var d=i_((u[ne]||null).action),y=o.submitter;y&&(n=(n=y[ne]||null)?i_(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var U=new Pc("action","action",null,o,u);t.push({event:U,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Br!==0){var Z=new FormData(u,y);nh(r,{pending:!0,data:Z,method:u.method,action:d},null,Z)}}else typeof d=="function"&&(U.preventDefault(),Z=new FormData(u,y),nh(r,{pending:!0,data:Z,method:u.method,action:d},d,Z))},currentTarget:u}]})}}for(var Zh=0;Zh<yd.length;Zh++){var Kh=yd[Zh],YM=Kh.toLowerCase(),qM=Kh[0].toUpperCase()+Kh.slice(1);ua(YM,"on"+qM)}ua(Rg,"onAnimationEnd"),ua(Dg,"onAnimationIteration"),ua(Ng,"onAnimationStart"),ua("dblclick","onDoubleClick"),ua("focusin","onFocus"),ua("focusout","onBlur"),ua(nM,"onTransitionRun"),ua(iM,"onTransitionStart"),ua(aM,"onTransitionCancel"),ua(Ug,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Qe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hl));function a_(t,n){n=(n&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var U=o[y],Z=U.instance,de=U.currentTarget;if(U=U.listener,Z!==d&&u.isPropagationStopped())break e;d=U,u.currentTarget=de;try{d(u)}catch(Se){Fc(Se)}u.currentTarget=null,d=Z}else for(y=0;y<o.length;y++){if(U=o[y],Z=U.instance,de=U.currentTarget,U=U.listener,Z!==d&&u.isPropagationStopped())break e;d=U,u.currentTarget=de;try{d(u)}catch(Se){Fc(Se)}u.currentTarget=null,d=Z}}}}function kt(t,n){var r=n[pe];r===void 0&&(r=n[pe]=new Set);var o=t+"__bubble";r.has(o)||(r_(n,t,2,!1),r.add(o))}function Qh(t,n,r){var o=0;n&&(o|=4),r_(r,t,o,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Jh(t){if(!t[zu]){t[zu]=!0,jt.forEach(function(r){r!=="selectionchange"&&(WM.has(r)||Qh(r,!1,t),Qh(r,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zu]||(n[zu]=!0,Qh("selectionchange",!1,n))}}function r_(t,n,r,o){switch(W_(n)){case 2:var u=kE;break;case 8:u=HE;break;default:u=xp}r=u.bind(null,n,r,t),u=void 0,!sd||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,r,{capture:!0,passive:u}):t.addEventListener(n,r,!0):u!==void 0?t.addEventListener(n,r,{passive:u}):t.addEventListener(n,r,!1)}function $h(t,n,r,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var U=o.stateNode.containerInfo;if(U===u)break;if(y===4)for(y=o.return;y!==null;){var Z=y.tag;if((Z===3||Z===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;U!==null;){if(y=C(U),y===null)return;if(Z=y.tag,Z===5||Z===6||Z===26||Z===27){o=d=y;continue e}U=U.parentNode}}o=o.return}rg(function(){var de=d,Se=ad(r),De=[];e:{var oe=Lg.get(t);if(oe!==void 0){var ve=Pc,Ze=t;switch(t){case"keypress":if(Lc(r)===0)break e;case"keydown":case"keyup":ve=Ub;break;case"focusin":Ze="focus",ve=ud;break;case"focusout":Ze="blur",ve=ud;break;case"beforeblur":case"afterblur":ve=ud;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=lg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=yb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=Ib;break;case Rg:case Dg:case Ng:ve=Mb;break;case Ug:ve=Bb;break;case"scroll":case"scrollend":ve=xb;break;case"wheel":ve=Hb;break;case"copy":case"cut":case"paste":ve=Tb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=ug;break;case"submit":ve=Pb;break;case"toggle":case"beforetoggle":ve=Vb}var st=(n&4)!==0,Ct=!st&&(t==="scroll"||t==="scrollend"),fe=st?oe!==null?oe+"Capture":null:oe;st=[];for(var ae=de,me;ae!==null;){var Ce=ae;if(me=Ce.stateNode,Ce=Ce.tag,Ce!==5&&Ce!==26&&Ce!==27||me===null||fe===null||(Ce=cl(ae,fe),Ce!=null&&st.push(Gl(ae,Ce,me))),Ct)break;ae=ae.return}0<st.length&&(oe=new ve(oe,Ze,null,r,Se),De.push({event:oe,listeners:st}))}}if((n&7)===0){e:{if(ve=t==="mouseover"||t==="pointerover",oe=t==="mouseout"||t==="pointerout",ve&&r!==id&&(Ze=r.relatedTarget||r.fromElement)&&(C(Ze)||Ze[ye]))break e;(oe||ve)&&(Ze=Se.window===Se?Se:(ve=Se.ownerDocument)?ve.defaultView||ve.parentWindow:window,oe?(ve=r.relatedTarget||r.toElement,oe=de,ve=ve?C(ve):null,ve!==null&&(Ct=c(ve),st=ve.tag,ve!==Ct||st!==5&&st!==27&&st!==6)&&(ve=null)):(oe=null,ve=de),oe!==ve&&(st=lg,Ce="onMouseLeave",fe="onMouseEnter",ae="mouse",(t==="pointerout"||t==="pointerover")&&(st=ug,Ce="onPointerLeave",fe="onPointerEnter",ae="pointer"),Ct=oe==null?Ze:be(oe),me=ve==null?Ze:be(ve),Ze=new st(Ce,ae+"leave",oe,r,Se),Ze.target=Ct,Ze.relatedTarget=me,Ce=null,C(Se)===de&&(st=new st(fe,ae+"enter",ve,r,Se),st.target=me,st.relatedTarget=Ct,Ce=st),Ct=Ce,st=oe&&ve?z(oe,ve,ZM):null,oe!==null&&s_(De,Ze,oe,st,!1),ve!==null&&Ct!==null&&s_(De,Ct,ve,st,!0)))}e:{if(oe=de?be(de):window,ve=oe.nodeName&&oe.nodeName.toLowerCase(),ve==="select"||ve==="input"&&oe.type==="file")var it=xg;else if(gg(oe))if(_g)it=$b;else{it=Qb;var Vt=Kb}else ve=oe.nodeName,!ve||ve.toLowerCase()!=="input"||oe.type!=="checkbox"&&oe.type!=="radio"?de&&nd(de.elementType)&&(it=xg):it=Jb;if(it&&(it=it(t,de))){vg(De,it,r,Se);break e}Vt&&Vt(t,oe,de)}switch(Vt=de?be(de):window,t){case"focusin":(gg(Vt)||Vt.contentEditable==="true")&&(Zs=Vt,vd=de,vl=null);break;case"focusout":vl=vd=Zs=null;break;case"mousedown":xd=!0;break;case"contextmenu":case"mouseup":case"dragend":xd=!1,wg(De,r,Se);break;case"selectionchange":if(tM)break;case"keydown":case"keyup":wg(De,r,Se)}var pt;if(dd)e:{switch(t){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ws?pg(t,r)&&(_t="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(_t="onCompositionStart");_t&&(fg&&r.locale!=="ko"&&(Ws||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ws&&(pt=sg()):(yr=Se,od="value"in yr?yr.value:yr.textContent,Ws=!0)),Vt=Iu(de,_t),0<Vt.length&&(_t=new cg(_t,t,null,r,Se),De.push({event:_t,listeners:Vt}),pt?_t.data=pt:(pt=mg(r),pt!==null&&(_t.data=pt)))),(pt=jb?Yb(t,r):qb(t,r))&&(_t=Iu(de,"onBeforeInput"),0<_t.length&&(Vt=new cg("onBeforeInput","beforeinput",null,r,Se),De.push({event:Vt,listeners:_t}),Vt.data=pt)),jM(De,t,de,r,Se)}a_(De,n)})}function Gl(t,n,r){return{instance:t,listener:n,currentTarget:r}}function Iu(t,n){for(var r=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=cl(t,r),u!=null&&o.unshift(Gl(t,u,d)),u=cl(t,n),u!=null&&o.push(Gl(t,u,d))),t.tag===3)return o;t=t.return}return[]}function ZM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function s_(t,n,r,o,u){for(var d=n._reactName,y=[];r!==null&&r!==o;){var U=r,Z=U.alternate,de=U.stateNode;if(U=U.tag,Z!==null&&Z===o)break;U!==5&&U!==26&&U!==27||de===null||(Z=de,u?(de=cl(r,d),de!=null&&y.unshift(Gl(r,de,Z))):u||(de=cl(r,d),de!=null&&y.push(Gl(r,de,Z)))),r=r.return}y.length!==0&&t.push({event:n,listeners:y})}var KM=/\r\n?/g,QM=/\u0000|\uFFFD/g;function o_(t){return(typeof t=="string"?t:""+t).replace(KM,`
`).replace(QM,"")}function l_(t,n){return n=o_(n),o_(t)===n}function nn(t,n,r,o,u,d){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||js(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&js(t,""+o);else return;break;case"className":Ui(t,"class",o);break;case"tabIndex":Ui(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ui(t,r,o);break;case"style":ig(t,o,d);return;case"data":if(n!=="object"){Ui(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Nc(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&nn(t,n,"name",u.name,u,null),nn(t,n,"formEncType",u.formEncType,u,null),nn(t,n,"formMethod",u.formMethod,u,null),nn(t,n,"formTarget",u.formTarget,u,null)):(nn(t,n,"encType",u.encType,u,null),nn(t,n,"method",u.method,u,null),nn(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Nc(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=Ea);return;case"onScroll":o!=null&&kt("scroll",t);return;case"onScrollEnd":o!=null&&kt("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=Nc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":kt("beforetoggle",t),kt("toggle",t),un(t,"popover",o);break;case"xlinkActuate":Ht(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ht(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ht(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ht(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ht(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ht(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":un(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=gb.get(r)||r,un(t,r,o);else return}Ut=!0}function ep(t,n,r,o,u,d){switch(r){case"style":ig(t,o,d);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")js(t,o);else if(typeof o=="number"||typeof o=="bigint")js(t,""+o);else return;break;case"onScroll":o!=null&&kt("scroll",t);return;case"onScrollEnd":o!=null&&kt("scrollend",t);return;case"onClick":o!=null&&(t.onclick=Ea);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!_n.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),d=r.slice(2,u?r.length-7:void 0),n=t[ne]||null,n=n!=null?n[r]:null,typeof n=="function"&&t.removeEventListener(d,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(d,o,u);break e}Ut=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):un(t,r,o)}return}Ut=!0}function Kn(t,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":kt("error",t),kt("load",t);var o=!1,u=!1,d;for(d in r)if(r.hasOwnProperty(d)){var y=r[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,d,y,r,null)}}u&&nn(t,n,"srcSet",r.srcSet,r,null),o&&nn(t,n,"src",r.src,r,null);return;case"input":kt("invalid",t);var U=d=y=u=null,Z=null,de=null;for(o in r)if(r.hasOwnProperty(o)){var Se=r[o];if(Se!=null)switch(o){case"name":u=Se;break;case"type":y=Se;break;case"checked":Z=Se;break;case"defaultChecked":de=Se;break;case"value":d=Se;break;case"defaultValue":U=Se;break;case"children":case"dangerouslySetInnerHTML":if(Se!=null)throw Error(s(137,n));break;default:nn(t,n,o,Se,r,null)}}$0(t,d,U,Z,de,y,u,!1);return;case"select":kt("invalid",t),o=y=d=null;for(u in r)if(r.hasOwnProperty(u)&&(U=r[u],U!=null))switch(u){case"value":d=U;break;case"defaultValue":y=U;break;case"multiple":o=U;default:nn(t,n,u,U,r,null)}n=d,r=y,t.multiple=!!o,n!=null?Xs(t,!!o,n,!1):r!=null&&Xs(t,!!o,r,!0);return;case"textarea":kt("invalid",t),d=u=o=null;for(y in r)if(r.hasOwnProperty(y)&&(U=r[y],U!=null))switch(y){case"value":o=U;break;case"defaultValue":u=U;break;case"children":d=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(91));break;default:nn(t,n,y,U,r,null)}tg(t,o,u,d);return;case"option":for(Z in r)if(r.hasOwnProperty(Z)&&(o=r[Z],o!=null))switch(Z){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:nn(t,n,Z,o,r,null)}return;case"dialog":kt("beforetoggle",t),kt("toggle",t),kt("cancel",t),kt("close",t);break;case"iframe":case"object":kt("load",t);break;case"video":case"audio":for(o=0;o<Hl.length;o++)kt(Hl[o],t);break;case"image":kt("error",t),kt("load",t);break;case"details":kt("toggle",t);break;case"embed":case"source":case"link":kt("error",t),kt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(de in r)if(r.hasOwnProperty(de)&&(o=r[de],o!=null))switch(de){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,de,o,r,null)}return;default:if(nd(n)){for(Se in r)r.hasOwnProperty(Se)&&(o=r[Se],o!==void 0&&ep(t,n,Se,o,r,void 0));return}}for(U in r)r.hasOwnProperty(U)&&(o=r[U],o!=null&&nn(t,n,U,o,r,null))}var JM={};function $M(t,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,y=null,U=null,Z=null,de=null,Se=null;for(ve in r){var De=r[ve];if(r.hasOwnProperty(ve)&&De!=null)switch(ve){case"checked":break;case"value":break;case"defaultValue":Z=De;default:o.hasOwnProperty(ve)||nn(t,n,ve,null,o,De)}}for(var oe in o){var ve=o[oe];if(De=r[oe],o.hasOwnProperty(oe)&&(ve!=null||De!=null))switch(oe){case"type":ve!==De&&(Ut=!0),d=ve;break;case"name":ve!==De&&(Ut=!0),u=ve;break;case"checked":ve!==De&&(Ut=!0),de=ve;break;case"defaultChecked":ve!==De&&(Ut=!0),Se=ve;break;case"value":ve!==De&&(Ut=!0),y=ve;break;case"defaultValue":ve!==De&&(Ut=!0),U=ve;break;case"children":case"dangerouslySetInnerHTML":if(ve!=null)throw Error(s(137,n));break;default:ve!==De&&nn(t,n,oe,ve,o,De)}}ed(t,y,U,Z,de,Se,d,u);return;case"select":ve=y=U=oe=null;for(d in r)if(Z=r[d],r.hasOwnProperty(d)&&Z!=null)switch(d){case"value":break;case"multiple":ve=Z;default:o.hasOwnProperty(d)||nn(t,n,d,null,o,Z)}for(u in o)if(d=o[u],Z=r[u],o.hasOwnProperty(u)&&(d!=null||Z!=null))switch(u){case"value":d!==Z&&(Ut=!0),oe=d;break;case"defaultValue":d!==Z&&(Ut=!0),U=d;break;case"multiple":d!==Z&&(Ut=!0),y=d;default:d!==Z&&nn(t,n,u,d,o,Z)}n=U,r=y,o=ve,oe!=null?Xs(t,!!r,oe,!1):!!o!=!!r&&(n!=null?Xs(t,!!r,n,!0):Xs(t,!!r,r?[]:"",!1));return;case"textarea":ve=oe=null;for(U in r)if(u=r[U],r.hasOwnProperty(U)&&u!=null&&!o.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:nn(t,n,U,null,o,u)}for(y in o)if(u=o[y],d=r[y],o.hasOwnProperty(y)&&(u!=null||d!=null))switch(y){case"value":u!==d&&(Ut=!0),oe=u;break;case"defaultValue":u!==d&&(Ut=!0),ve=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&nn(t,n,y,u,o,d)}eg(t,oe,ve);return;case"option":for(var Ze in r)if(oe=r[Ze],r.hasOwnProperty(Ze)&&oe!=null&&!o.hasOwnProperty(Ze))switch(Ze){case"selected":t.selected=!1;break;default:nn(t,n,Ze,null,o,oe)}for(Z in o)if(oe=o[Z],ve=r[Z],o.hasOwnProperty(Z)&&oe!==ve&&(oe!=null||ve!=null))switch(Z){case"selected":oe!==ve&&(Ut=!0),t.selected=oe&&typeof oe!="function"&&typeof oe!="symbol";break;default:nn(t,n,Z,oe,o,ve)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var st in r)oe=r[st],r.hasOwnProperty(st)&&oe!=null&&!o.hasOwnProperty(st)&&nn(t,n,st,null,o,oe);for(de in o)if(oe=o[de],ve=r[de],o.hasOwnProperty(de)&&oe!==ve&&(oe!=null||ve!=null))switch(de){case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(s(137,n));break;default:nn(t,n,de,oe,o,ve)}return;default:if(nd(n)){for(var Ct in r)oe=r[Ct],r.hasOwnProperty(Ct)&&oe!==void 0&&!o.hasOwnProperty(Ct)&&ep(t,n,Ct,void 0,o,oe);for(Se in o)oe=o[Se],ve=r[Se],!o.hasOwnProperty(Se)||oe===ve||oe===void 0&&ve===void 0||ep(t,n,Se,oe,o,ve);return}}for(var fe in r)oe=r[fe],r.hasOwnProperty(fe)&&oe!=null&&!o.hasOwnProperty(fe)&&nn(t,n,fe,null,o,oe);for(De in o)oe=o[De],ve=r[De],!o.hasOwnProperty(De)||oe===ve||oe==null&&ve==null||nn(t,n,De,oe,o,ve)}function c_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function eE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],d=u.transferSize,y=u.initiatorType,U=u.duration;if(d&&U&&c_(y)){for(y=0,U=u.responseEnd,o+=1;o<r.length;o++){var Z=r[o],de=Z.startTime;if(de>U)break;var Se=Z.transferSize,De=Z.initiatorType;Se&&c_(De)&&(Z=Z.responseEnd,y+=Se*(Z<U?1:(U-de)/(Z-de)))}if(--o,n+=8*(d+y)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var tp=null,np=null;function Vl(t){return t.nodeType===9?t:t.ownerDocument}function u_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function f_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function d_(t,n,r,o){return r=Vl(r).createElement(t),r[D]=o,r[ne]=n,Kn(r,t,n),ht(r),r}function ip(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ap=null;function tE(){var t=window.event;return t&&t.type==="popstate"?t===ap?!1:(ap=t,!0):(ap=null,!1)}var rp=typeof setTimeout=="function"?setTimeout:void 0,nE=typeof clearTimeout=="function"?clearTimeout:void 0,h_=typeof Promise=="function"?Promise:void 0,p_=typeof requestAnimationFrame=="function"?requestAnimationFrame:rp,iE=typeof queueMicrotask=="function"?queueMicrotask:typeof h_<"u"?function(t){return h_.resolve(null).then(t).catch(aE)}:rp;function aE(t){setTimeout(function(){throw t})}function kr(t){return t==="head"}function m_(t,n){var r=n,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),Ro(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")hp(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,hp(r);for(var d=r.firstChild;d;){var y=d.nextSibling,U=d.nodeName;d[Ye]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=y}}else r==="body"&&hp(t.ownerDocument.body);r=u}while(r);Ro(n)}function g_(t,n){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function v_(t,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var d=n[u];0<d.width&&0<d.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function x_(t,n){t=t.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(r=n.display,t.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?t.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function rE(t,n,r){return r=r.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function sp(t){var n=t.getBoundingClientRect(),r=getComputedStyle(t);return rE(n,r,t)}function sE(t){return t.documentElement.clientHeight}function oE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function lE(t,n,r,o,u,d,y,U,Z){var de=n.nodeType===9?n:n.ownerDocument;try{var Se=de.startViewTransition({update:function(){var oe=de.defaultView,ve=oe.navigation&&oe.navigation.transition,Ze=de.fonts.status;o();var st=[];if(Ze==="loaded"&&(sE(de),de.fonts.status==="loading"&&st.push(de.fonts.ready)),Ze=st.length,t!==null)for(var Ct=t.suspenseyImages,fe=0,ae=0;ae<Ct.length;ae++){var me=Ct[ae];if(!me.complete){var Ce=me.getBoundingClientRect();if(0<Ce.bottom&&0<Ce.right&&Ce.top<oe.innerHeight&&Ce.left<oe.innerWidth){if(fe+=B_(me),fe>ku){st.length=Ze;break}me=new Promise(oE.bind(me)),st.push(me)}}}if(0<st.length)return oe=Promise.race([Promise.all(st),new Promise(function(it){return setTimeout(it,500)})]).then(u,u),(ve?Promise.allSettled([ve.finished,oe]):oe).then(d,d);if(u(),ve)return ve.finished.then(d,d);d()},types:r});de.__reactViewTransition=Se;var De=[];return Se.ready.then(function(){for(var oe=de.documentElement.getAnimations({subtree:!0}),ve=0;ve<oe.length;ve++){var Ze=oe[ve],st=Ze.effect,Ct=st.pseudoElement;if(Ct!=null&&Ct.startsWith("::view-transition")){De.push(Ze),Ze=st.getKeyframes();for(var fe=Ct=void 0,ae=!0,me=0;me<Ze.length;me++){var Ce=Ze[me],it=Ce.width;if(Ct===void 0)Ct=it;else if(Ct!==it){ae=!1;break}if(it=Ce.height,fe===void 0)fe=it;else if(fe!==it){ae=!1;break}delete Ce.width,delete Ce.height,Ce.transform==="none"&&delete Ce.transform}ae&&Ct!==void 0&&fe!==void 0&&(st.setKeyframes(Ze),ae=getComputedStyle(st.target,st.pseudoElement),ae.width!==Ct||ae.height!==fe)&&(ae=Ze[0],ae.width=Ct,ae.height=fe,ae=Ze[Ze.length-1],ae.width=Ct,ae.height=fe,st.setKeyframes(Ze))}}y()},function(oe){de.__reactViewTransition===Se&&(de.__reactViewTransition=null);try{if(typeof oe=="object"&&oe!==null)switch(oe.name){case"InvalidStateError":(oe.message==="View transition was skipped because document visibility state is hidden."||oe.message==="Skipping view transition because document visibility state has become hidden."||oe.message==="Skipping view transition because viewport size changed."||oe.message==="Transition was aborted because of invalid state")&&(oe=null)}oe!==null&&Z(oe)}finally{o(),u(),y()}}),Se.finished.finally(function(){for(var oe=0;oe<De.length;oe++)De[oe].cancel();de.__reactViewTransition===Se&&(de.__reactViewTransition=null),U()}),Se}catch{return o(),u(),y(),null}}function Es(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Es.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Es.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var d=r[u].effect;d!==null&&d.target===t&&d.pseudoElement===n&&o.push(r[u])}return o},Es.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function __(t){return{name:t,group:new Es("group",t),imagePair:new Es("image-pair",t),old:new Es("old",t),new:new Es("new",t)}}function Bi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Bi.prototype.addEventListener=function(t,n,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(S_(d,t,n,r)===-1){var y=this,U=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(U=function(Z){y.removeEventListener(t,n,r),typeof n=="function"?n.call(this,Z):n.handleEvent(Z)}),o!==null&&(u=y.removeEventListener.bind(y,t,n,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=Mo(r),d.push({type:t,listener:n,optionsOrUseCapture:r,attachedListener:U,cleanup:u}),m(this._fragmentFiber.child,!1,cE,t,U,o)}this._eventListeners=d}};function cE(t,n,r,o){return S(t).addEventListener(n,r,o),!1}Bi.prototype.removeEventListener=function(t,n,r){var o=this._eventListeners;if(o!==null&&(n=S_(o,t,n,r),n!==-1)){var u=o[n];r=u.attachedListener;var d=u.cleanup;u=Mo(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,uE,t,r,u),o.splice(n,1),d!==null&&d()}};function uE(t,n,r,o){return S(t).removeEventListener(n,r,o),!1}function Mo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function y_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function S_(t,n,r,o){if(t.length===0)return-1;o=y_(o);for(var u=0;u<t.length;u++){var d=t[u];if(d.type===n&&d.listener===r&&y_(d.optionsOrUseCapture)===o)return u}return-1}Bi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var d=r[u];o.addEventListener(d.type,d.attachedListener,Mo(d.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)d=r[u],o.removeEventListener(d.type,d.attachedListener,Mo(d.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Bi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,b_,t,void 0,void 0)};function b_(t,n){return t.tag===6?!1:(t=S(t),bE(t,n))}Bi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,op,n,void 0,void 0);for(var r=n.length-1;0<=r&&!b_(n[r],t);r--);};function op(t,n){return n.push(t),!1}Bi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Vl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,fE,t,void 0,void 0))};function fE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Bi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,dE,t,void 0,void 0)};function dE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Bi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,hE,t,void 0,void 0);for(var r=n=0;r<ma.length;r++){var o=ma[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):ma[n++]=o}ma.length=n}};function hE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var ma=[],lp=!1;function pE(t,n,r){ma.push({fragmentInstance:t,observer:n,instance:r}),lp||(lp=!0,ME(function(){lp=!1;var o=ma;ma=[];for(var u=0;u<o.length;u++){var d=o[u];d.observer.unobserve(d.instance)}}))}Bi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,mE,t,void 0,void 0),t};function mE(t,n){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),n.push.apply(n,r.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Bi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Bi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];m(this._fragmentFiber.child,!1,op,r,void 0,void 0);var o=S(n);if(r.length===0){if(r=o,_(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=M(n)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(r[0]),u=S(r[r.length-1]);var d=_(this._fragmentFiber)?n.parentElement:o;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),U=u.compareDocumentPosition(t),Z=y&Node.DOCUMENT_POSITION_CONTAINED_BY||U&Node.DOCUMENT_POSITION_CONTAINED_BY;return U=o&&d&&y&Node.DOCUMENT_POSITION_FOLLOWING&&U&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||d&&u===t||Z||U?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!d&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||gE(n,this._fragmentFiber,r[0],r[r.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function gE(t,n,r,o,u){var d=C(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!d)e:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){r=!0;break e}d=d.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=u.ownerDocument,u===d||u===d.documentElement||u===d.body;e:{for(d=n,n=x(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break e}d=d.return}d=!1}return d}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===r)&&(n=z(r,d,I),n===null?n=!1:(m(n,!0,B,d,r),d=b,b=null,n=d!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===o)&&(n=z(o,d,I),n===null?n=!1:(m(n,!0,R,d,o),d=b,F=b=null,n=d!==null)),n):!1}function M_(t,n){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Bi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,op,n,void 0,void 0);var r=t!==!1;if(n.length===0){var o=M(this._fragmentFiber);if(o=r?o[1]||o[0]||x(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),M_(t,r);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var u=n[o];u.tag===6?(u=S(u),M_(u,r)):S(u).scrollIntoView(t),o+=r?-1:1}};function vE(t,n){return t=S(t),E_(t,n),!1}function E_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function T_(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,Mo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){for(var y=0,U=0;U<ma.length;U++){var Z=ma[U];(Z.fragmentInstance!==n||Z.observer!==d||Z.instance!==t)&&(ma[y++]=Z)}ma.length=y,d.observe(t)}),E_(t,n))}function xE(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,Mo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){typeof d.rootMargin=="string"?pE(n,d,t):d.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function cp(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":cp(r),at(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function _E(t,n,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=na(t.nextSibling),t===null)break}return null}function yE(t,n,r){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=na(t.nextSibling),t===null))return null;return t}function A_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=na(t.nextSibling),t===null))return null;return t}function up(t){return t.data==="$?"||t.data==="$~"}function fp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SE(t,n){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function na(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var dp=null;function w_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(n===0)return na(t.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}t=t.nextSibling}return null}function C_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return t;n--}else r!=="/$"&&r!=="/&"||n++}t=t.previousSibling}return null}function bE(t,n){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function ME(t){p_(function(){p_(function(n){return t(n)})})}function R_(t,n,r){switch(n=Vl(r),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function D_(t,n,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&nn(t,n,o,null,JM,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ea&&(t.onclick=null),at(t)}function hp(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);at(t)}var ia=new Map,N_=new Set;function Xl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ir=we.d;we.d={f:EE,r:TE,D:AE,C:wE,L:CE,m:RE,X:NE,S:DE,M:UE};function EE(){var t=ir.f(),n=Nu();return t||n}function TE(t){var n=H(t);n!==null&&n.tag===5&&n.type==="form"?Lv(n):ir.r(t)}var Eo=typeof document>"u"?null:document;function U_(t,n,r){var o=Eo;if(o&&typeof n=="string"&&n){var u=Zi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),N_.has(u)||(N_.add(u),t={rel:t,crossOrigin:r,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Kn(n,"link",t),ht(n),o.head.appendChild(n)))}}function AE(t){ir.D(t),U_("dns-prefetch",t,null)}function wE(t,n){ir.C(t,n),U_("preconnect",t,n)}function CE(t,n,r){ir.L(t,n,r);var o=Eo;if(o&&t&&n){var u='link[rel="preload"][as="'+Zi(n)+'"]';n==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+Zi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+Zi(r.imageSizes)+'"]')):u+='[href="'+Zi(t)+'"]';var d=u;switch(n){case"style":d=To(t);break;case"script":d=Ao(t)}if(!(ia.has(d)||(t=O({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:t,as:n},r),ia.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(jl(d))||n==="script"&&o.querySelector(Yl(d))))){var y=o.createElement("link");Kn(y,"link",t),n==="style"&&(y[tt]=!0,y.onload=y.onerror=function(){Pt(y)}),ht(y),o.head.appendChild(y)}}}function RE(t,n){ir.m(t,n);var r=Eo;if(r&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Zi(o)+'"][href="'+Zi(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ao(t)}if(!ia.has(d)&&(t=O({rel:"modulepreload",href:t},n),ia.set(d,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Yl(d)))return}o=r.createElement("link"),Kn(o,"link",t),ht(o),r.head.appendChild(o)}}}function DE(t,n,r){ir.S(t,n,r);var o=Eo;if(o&&t){var u=Be(o).hoistableStyles,d=To(t);n=n||"default";var y=u.get(d);if(!y){var U={loading:0,preload:null};if(y=o.querySelector(jl(d)))U.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},r),(r=ia.get(d))&&pp(t,r);var Z=y=o.createElement("link");ht(Z),Kn(Z,"link",t),Z._p=new Promise(function(de,Se){Z.onload=de,Z.onerror=Se}),Z.addEventListener("load",function(){U.loading|=1}),Z.addEventListener("error",function(){U.loading|=2}),U.loading|=4,Fu(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:U},u.set(d,y)}}}function NE(t,n){ir.X(t,n);var r=Eo;if(r&&t){var o=Be(r).hoistableScripts,u=Ao(t),d=o.get(u);d||(d=r.querySelector(Yl(u)),d||(t=O({src:t,async:!0},n),(n=ia.get(u))&&mp(t,n),d=r.createElement("script"),ht(d),Kn(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function UE(t,n){ir.M(t,n);var r=Eo;if(r&&t){var o=Be(r).hoistableScripts,u=Ao(t),d=o.get(u);d||(d=r.querySelector(Yl(u)),d||(t=O({src:t,async:!0,type:"module"},n),(n=ia.get(u))&&mp(t,n),d=r.createElement("script"),ht(d),Kn(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function L_(t,n,r,o){var u=(u=Xe.current)?Xl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=To(r.href),n=Be(u).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=To(r.href);var d=Be(u).hoistableStyles,y=d.get(t);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,y),(d=u.querySelector(jl(t)))?d._p||(y.instance=d,y.state.loading=5):(d=ia.get(t),d||(d={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ia.set(t,d)),LE(u,t,d,y.state))),n&&o===null)throw Error(s(528,""));return y}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Ao(r),n=Be(u).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function To(t){return'href="'+Zi(t)+'"'}function jl(t){return'link[rel="stylesheet"]['+t+"]"}function O_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function LE(t,n,r,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[tt]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[tt]=!0,n.onload=n.onerror=Pt.bind(null,n),Kn(n,"link",r),ht(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Ao(t){return'[src="'+Zi(t)+'"]'}function Yl(t){return"script[async]"+t}function P_(t,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Zi(r.href)+'"]');if(o)return n.instance=o,ht(o),o;var u=O({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ht(o),Kn(o,"style",u),Fu(o,r.precedence,t),n.instance=o;case"stylesheet":u=To(r.href);var d=t.querySelector(jl(u));if(d)return n.state.loading|=4,n.instance=d,ht(d),d;o=O_(r),(u=ia.get(u))&&pp(o,u),d=(t.ownerDocument||t).createElement("link"),ht(d);var y=d;return y._p=new Promise(function(U,Z){y.onload=U,y.onerror=Z}),Kn(d,"link",o),n.state.loading|=4,Fu(d,r.precedence,t),n.instance=d;case"script":return d=Ao(r.src),(u=t.querySelector(Yl(d)))?(n.instance=u,ht(u),u):(o=r,(u=ia.get(d))&&(o=O({},r),mp(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),ht(u),Kn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Fu(o,r.precedence,t));return n.instance}function Fu(t,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,y=0;y<o.length;y++){var U=o[y];if(U.dataset.precedence===n)d=U;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(t,n.firstChild))}function pp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function mp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Bu=null;function z_(t,n,r){if(Bu===null){var o=new Map,u=Bu=new Map;u.set(r,o)}else u=Bu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var d=r[u];if(!(d[Ye]||d[D]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=t+y;var U=o.get(y);U?U.push(d):o.set(y,[d])}}return o}function gp(t,n,r){t=t.ownerDocument||t,t.head.insertBefore(r,n==="title"?t.querySelector("head > title"):null)}function OE(t,n,r){if(r===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function I_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function F_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function B_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function k_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=B_(n),t.suspenseyImages.push(n)),t=IE.bind(t),n.decode().then(t,t))}function PE(t,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=To(o.href),d=n.querySelector(jl(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ql.bind(t),n.then(t,t)),r.state.loading|=4,r.instance=d,ht(d);return}d=n.ownerDocument||n,o=O_(o),(u=ia.get(u))&&pp(o,u),d=d.createElement("link"),ht(d);var y=d;y._p=new Promise(function(U,Z){y.onload=U,y.onerror=Z}),Kn(d,"link",o),r.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=ql.bind(t),n.addEventListener("load",r),n.addEventListener("error",r))}}var ku=0;function zE(t,n){return t.stylesheets&&t.count===0&&Gu(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&ku===0&&(ku=62500*eE());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gu(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>ku?50:800)+n);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function H_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Gu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ql(){this.count--,H_(this)}function IE(){this.imgCount--,H_(this)}var Hu=null;function Gu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Hu=new Map,n.forEach(FE,t),Hu=null,ql.call(t))}function FE(t,n){if(!(n.state.loading&4)){var r=Hu.get(t);if(r)var o=r.get(null);else{r=new Map,Hu.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var y=u[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),o=y)}o&&r.set(null,o)}u=n.instance,y=u.getAttribute("data-precedence"),d=r.get(y)||o,d===o&&r.set(null,u),r.set(y,u),this.count++,o=ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var wo={$$typeof:Y,Provider:null,Consumer:null,_currentValue:ut,_currentValue2:ut,_threadCount:0};function BE(t,n,r,o,u,d,y,U,Z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ni(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ni(0),this.hiddenUpdates=Ni(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=Z,this.transitionTypes=null,this.incompleteTransitions=new Map}function G_(t,n,r,o,u,d,y,U,Z,de,Se,De){return t=new BE(t,n,r,y,Z,de,Se,De,U),n=1,d===!0&&(n|=24),d=bi(3,null,null,n),t.current=d,d.stateNode=t,n=Nd(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:r,cache:n},Pd(d),t}function V_(t){return t?(t=Js,t):Js}function X_(t,n,r,o,u,d){u=V_(u),o.context===null?o.context=u:o.pendingContext=u,o=Cr(n),o.payload={element:r},d=d===void 0?null:d,d!==null&&(o.callback=d),r=Rr(t,o,n),r!==null&&(Ai(r,t,n),El(r,t,n))}function j_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<n?r:n}}function vp(t,n){j_(t,n),(t=t.alternate)&&j_(t,n)}function Y_(t){if(t.tag===13||t.tag===31){var n=os(t,67108864);n!==null&&Ai(n,t,67108864),vp(t,67108864)}}function q_(t){if(t.tag===13||t.tag===31){var n=Fi();n=_r(n);var r=os(t,n);r!==null&&Ai(r,t,n),vp(t,n)}}var Co=!0;function kE(t,n,r,o){var u=xe.T;xe.T=null;var d=we.p;try{we.p=2,xp(t,n,r,o)}finally{we.p=d,xe.T=u}}function HE(t,n,r,o){var u=xe.T;xe.T=null;var d=we.p;try{we.p=8,xp(t,n,r,o)}finally{we.p=d,xe.T=u}}function xp(t,n,r,o){if(Co){var u=_p(o);if(u===null)$h(t,n,o,Vu,r),Z_(t,o);else if(VE(u,t,n,r,o))o.stopPropagation();else if(Z_(t,o),n&4&&-1<GE.indexOf(t)){for(;u!==null;){var d=H(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=In(d.pendingLanes);if(y!==0){var U=d;for(U.pendingLanes|=2,U.entangledLanes|=2;y;){var Z=1<<31-bt(y);U.entanglements[1]|=Z,y&=~Z}Oa(d),(Jt&6)===0&&(Cu=je()+500,kl(0))}}break;case 31:case 13:U=os(d,2),U!==null&&Ai(U,d,2),Nu(),vp(d,2)}if(d=_p(o),d===null&&$h(t,n,o,Vu,r),d===u)break;u=d}u!==null&&o.stopPropagation()}else $h(t,n,o,null,r)}}function _p(t){return t=ad(t),yp(t)}var Vu=null;function yp(t){if(Vu=null,t=C(t),t!==null){var n=c(t);if(n===null)t=null;else{var r=n.tag;if(r===13){if(t=f(n),t!==null)return t;t=null}else if(r===31){if(t=h(n),t!==null)return t;t=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Vu=t,null}function W_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dt()){case St:return 2;case re:return 8;case Ge:case G:return 32;case ke:return 268435456;default:return 32}default:return 32}}var Sp=!1,Hr=null,Gr=null,Vr=null,Wl=new Map,Zl=new Map,Xr=[],GE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Z_(t,n){switch(t){case"focusin":case"focusout":Hr=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":Vr=null;break;case"pointerover":case"pointerout":Wl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zl.delete(n.pointerId)}}function Kl(t,n,r,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=H(n),n!==null&&Y_(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function VE(t,n,r,o,u){switch(n){case"focusin":return Hr=Kl(Hr,t,n,r,o,u),!0;case"dragenter":return Gr=Kl(Gr,t,n,r,o,u),!0;case"mouseover":return Vr=Kl(Vr,t,n,r,o,u),!0;case"pointerover":var d=u.pointerId;return Wl.set(d,Kl(Wl.get(d)||null,t,n,r,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Zl.set(d,Kl(Zl.get(d)||null,t,n,r,o,u)),!0}return!1}function K_(t){var n=C(t.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=f(r),n!==null){t.blockedOn=n,Va(t.priority,function(){q_(r)});return}}else if(n===31){if(n=h(r),n!==null){t.blockedOn=n,Va(t.priority,function(){q_(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var r=_p(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);id=o,r.target.dispatchEvent(o),id=null}else return n=H(r),n!==null&&Y_(n),t.blockedOn=r,!1;n.shift()}return!0}function Q_(t,n,r){Xu(t)&&r.delete(n)}function XE(){Sp=!1,Hr!==null&&Xu(Hr)&&(Hr=null),Gr!==null&&Xu(Gr)&&(Gr=null),Vr!==null&&Xu(Vr)&&(Vr=null),Wl.forEach(Q_),Zl.forEach(Q_)}function ju(t,n){t.blockedOn===n&&(t.blockedOn=null,Sp||(Sp=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,XE)))}var Yu=null;function J_(t){Yu!==t&&(Yu=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Yu===t&&(Yu=null);for(var n=0;n<t.length;n+=3){var r=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(yp(o||r)===null)continue;break}var d=H(r);d!==null&&(t.splice(n,3),n-=3,nh(d,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function Ro(t){function n(Z){return ju(Z,t)}Hr!==null&&ju(Hr,t),Gr!==null&&ju(Gr,t),Vr!==null&&ju(Vr,t),Wl.forEach(n),Zl.forEach(n);for(var r=0;r<Xr.length;r++){var o=Xr[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Xr.length&&(r=Xr[0],r.blockedOn===null);)K_(r),r.blockedOn===null&&Xr.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],d=r[o+1],y=u[ne]||null;if(typeof d=="function")y||J_(r);else if(y){var U=null;if(d&&d.hasAttribute("formAction")){if(u=d,y=d[ne]||null)U=y.formAction;else if(yp(u)!==null)continue}else U=y.action;typeof U=="function"?r[o+1]=U:(r.splice(o,3),o-=3),J_(r)}}}function $_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function bp(t){this._internalRoot=t}qu.prototype.render=bp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var r=n.current,o=Fi();X_(r,o,t,n,null,null)},qu.prototype.unmount=bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;X_(t.current,2,null,t,null,null),Nu(),n[ye]=null}};function qu(t){this._internalRoot=t}qu.prototype.unstable_scheduleHydration=function(t){if(t){var n=as();t={blockedOn:null,target:t,priority:n};for(var r=0;r<Xr.length&&n!==0&&n<Xr[r].priority;r++);Xr.splice(r,0,t),r===0&&K_(t)}};var ey=e.version;if(ey!=="19.3.1")throw Error(s(527,ey,"19.3.1"));we.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var jE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wu.isDisabled&&Wu.supportsFiber)try{rt=Wu.inject(jE),We=Wu}catch{}}return Jl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var r=!1,o="",u=Vv,d=Xv,y=jv;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=G_(t,1,!1,null,null,r,o,null,u,d,y,$_),t[ye]=n.current,Jh(t),new bp(n)},Jl.hydrateRoot=function(t,n,r){if(!l(t))throw Error(s(299));var o=!1,u="",d=Vv,y=Xv,U=jv,Z=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(U=r.onRecoverableError),r.formState!==void 0&&(Z=r.formState)),n=G_(t,1,!0,n,r??null,o,u,Z,d,y,U,$_),n.context=V_(null),r=n.current,o=Fi(),o=_r(o),u=Cr(o),u.callback=null,Rr(r,u,o),r=o,n.current.lanes=r,Wi(n,r),Oa(n),t[ye]=n.current,Jh(t),new qu(n)},Jl.version="19.3.1",Jl}var uy;function iT(){if(uy)return Ep.exports;uy=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Ep.exports=nT(),Ep.exports}var aT=iT();const rT="modulepreload",sT=function(a){return"/assets/gallery/gradient-studio/"+a},fy={},Pf=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let f=function(g){return Promise.all(g.map(v=>Promise.resolve(v).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),p=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));l=f(i.map(g=>{if(g=sT(g),g in fy)return;fy[g]=!0;const v=g.endsWith(".css"),m=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${m}`))return;const x=document.createElement("link");if(x.rel=v?"stylesheet":rT,v||(x.as="script"),x.crossOrigin="",x.href=g,p&&x.setAttribute("nonce",p),document.head.appendChild(x),v)return new Promise((_,M)=>{x.addEventListener("load",_),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function c(f){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=f,window.dispatchEvent(h),!h.defaultPrevented)throw f}return l.then(f=>{for(const h of f||[])h.status==="rejected"&&c(h.reason);return e().catch(c)})};var Ne=_0();function oT(){const a=Ne.useRef(null),e=Ne.useRef(null),[i,s]=Ne.useState(!1),[l,c]=Ne.useState(!0),f=Ne.useRef(void 0),h=Ne.useRef(!1);function p(){clearTimeout(f.current),c(!0),f.current=setTimeout(()=>c(!1),2200)}function g(){const m=a.current;m&&(h.current=!0,s(!0),document.fullscreenEnabled&&m.requestFullscreen&&m.requestFullscreen().catch(()=>{}))}function v(){h.current=!1,a.current&&document.fullscreenElement===a.current?document.exitFullscreen().catch(p):s(!1)}return Ne.useEffect(()=>{let m=!1;function x(){a.current&&document.fullscreenElement===a.current?(m=!0,h.current||document.exitFullscreen().catch(p)):m&&(m=!1,h.current=!1,s(!1))}return document.addEventListener("fullscreenchange",x),()=>document.removeEventListener("fullscreenchange",x)},[]),Ne.useLayoutEffect(()=>{var x;if(!i)return;const m=e.current;return(x=a.current)==null||x.focus({preventScroll:!0}),p(),()=>{clearTimeout(f.current),m==null||m.focus({preventScroll:!0})}},[i]),{stage:a,trigger:e,active:i,controlsVisible:l,enter:g,exit:v,revealControls:p}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),V1=(...a)=>a.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=Ne.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:f,...h},p)=>Ne.createElement("svg",{ref:p,...cT,width:e,height:e,stroke:a,strokeWidth:s?Number(i)*24/Number(e):i,className:V1("lucide",l),...h},[...f.map(([g,v])=>Ne.createElement(g,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=(a,e)=>{const i=Ne.forwardRef(({className:s,...l},c)=>Ne.createElement(uT,{ref:c,iconNode:e,className:V1(`lucide-${lT(a)}`,s),...l}));return i.displayName=`${a}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=Xt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dT=Xt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=Xt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=Xt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=Xt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pT=Xt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mT=Xt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gT=Xt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=Xt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vT=Xt("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=Xt("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xT=Xt("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _T=Xt("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yT=Xt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ST=Xt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bT=Xt("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MT=Xt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ET=Xt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TT=Xt("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AT=Xt("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wT=Xt("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CT=Xt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RT=Xt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ts=Xt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DT=Xt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=Xt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NT=Xt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UT=Xt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LT=Xt("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=Xt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OT=Xt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=Xt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PT=Xt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=Xt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zT=Xt("Waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=Xt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Gi=["soft","smoke","silk","ribbed-glass","halftone","pixels","tiles","dither","organic-lines","straight-lines","hatching"],IT={soft:"Soft field",halftone:"Halftone",tiles:"Tiles",dither:"Dither",smoke:"Smoke","ribbed-glass":"Ribbed glass",silk:"Silk",pixels:"Pixels","organic-lines":"Organic lines","straight-lines":"Straight lines",hatching:"Hatching"};function Np(a){return a==="organic-lines"||a==="straight-lines"||a==="hatching"}function j1(a){return a==="halftone"||a==="tiles"||a==="dither"||a==="pixels"}function FT(a){return a==="smoke"||a==="ribbed-glass"||a==="silk"}function vm(a){return a.kind==="pixels"?"pixelSize":a.kind==="halftone"&&a.halftoneMode==="bands"?"bandSpacing":"spacing"}const Yo={textureScale:1,textureStrength:1,textureAngle:0,pixelSize:42,bandSpacing:16},Y1=.5,q1=-30,W1=1,_c={layers:8,points:16,samples:3600},oi=()=>crypto.randomUUID(),Tn=a=>structuredClone(a);function y0(a="mesh"){const e=["#23285c","#8a9fbb","#f0b598","#e36944"],i=[.6,.48,.48,.4];return{id:oi(),name:a==="mesh"?"Color field":a==="linear"?"Linear gradient":"Radial glow",kind:a,visible:!0,locked:!1,opacity:1,blend:"normal",start:{x:.15,y:.8},end:{x:.85,y:.2},center:{x:.5,y:.5},radius:{x:.55,y:.55},stops:[{id:oi(),color:e[0],opacity:1,position:0},{id:oi(),color:e[2],opacity:1,position:1}],points:e.map((s,l)=>({id:oi(),color:s,opacity:1,x:[.14,.66,.33,.83][l],y:[.24,.12,.72,.8][l],radius:i[l],radiusY:i[l],rotation:0,influence:1,falloff:2})),motion:{spin:0,drift:.13,wave:0,ripple:0,stir:.24,flow:0,scale:2,direction:1,phase:0},interaction:{radius:.27,strength:.8,decay:1},surface:{kind:"soft",halftoneMode:"bands",...Yo,dotSize:.84,ink:Y1,lineAngle:q1,spacingResponse:W1,grain:.025,dither:1,glow:.05,edge:.12,minCell:4,maxCell:32,detail:.6,blackCutoff:.04,spacing:6,contrast:.55,retention:1,gap:1.5,numerals:!1},gesture:[]}}function S0(){return{version:3,variation:"free",id:oi(),name:"Untitled study",seed:421,aspect:4/3,duration:12,background:null,layers:[]}}function b0(a){const e=y0(a);return e.points=[{...e.points[0],x:.35,y:.5,color:"#808080",radius:.36,radiusY:.36}],e.stops[0].color="#444444",e.stops[1].color="#cccccc",e.motion={...e.motion,stir:0,drift:0},e.surface={...e.surface,grain:0,dither:0,glow:0,edge:0},e}function Ns(){return{...S0(),background:"#11131c",layers:[y0()]}}function Ri(a,e){if(!a||typeof a!="object"||Array.isArray(a))throw Error(`${e} must be an object.`);return a}function Mt(a,e,i,s){if(typeof a!="number"||!Number.isFinite(a)||a<e||a>i)throw Error(`${s} must be between ${e} and ${i}.`);return a}function Up(a,e,i=120){if(typeof a!="string"||!a.trim()||a.length>i)throw Error(`${e} is missing or too long.`);return a}function Qu(a){if(typeof a!="boolean")throw Error("Invalid boolean setting.");return a}function $l(a,e){if(!e.includes(a))throw Error(`Unsupported setting: ${String(a).slice(0,40)}.`);return a}function Lp(a){if(typeof a!="string"||!/^#[\da-f]{6}$/i.test(a))throw Error("Colors must be six-digit hex values.");return a.toLowerCase()}function Do(a,e=-2,i=3){const s=Ri(a,"Position");return{x:Mt(s.x,e,i,"X"),y:Mt(s.y,e,i,"Y")}}function Wo(a,e,i,s){if(!Array.isArray(a)||a.length<e||a.length>i)throw Error(`${s} must contain ${e}–${i} items.`);return a}function BT(a){const e=Ri(a,"Project");if(e.version!==1&&e.version!==2)return a;const i=Tn(e);return i.version=3,i.variation="free",i.layers=Wo(i.layers,1,_c.layers,"Layers").map(s=>{const l=Ri(s,"Layer"),c=Ri(l.motion,"Motion"),f=Ri(l.surface,"Surface");let h=f;if(e.version===1){const{folds:p,depth:g,...v}=f;h={...v,kind:f.kind==="fold"?"soft":f.kind,minCell:4,maxCell:32,detail:.6,blackCutoff:.04,gap:Math.min(3.2,Number(f.gap)*Number(f.spacing))}}return{...l,motion:e.version===1?{...c,flow:0}:c,points:Wo(l.points,1,_c.points,"Mesh points").map(p=>{const g=Ri(p,"Point");return{...g,radiusY:g.radius,rotation:0,influence:1}}),surface:{...h,halftoneMode:f.kind==="halftone"?"overlay":"dots",dotSize:.84}}}),i}function xm(a){return!!a&&typeof a=="object"&&[1,2].includes(a.version)}function zf(a){const e=Ri(BT(a),"Project");if(e.version!==3)throw Error("Unsupported project version. Expected version 1, 2 or 3.");const i=new Set,s=l=>{const c=Up(l,"ID");if(i.has(c))throw Error("Duplicate project object ID.");return i.add(c),c};return{version:3,variation:$l(e.variation,["free","bounded"]),id:s(e.id),name:Up(e.name,"Project name"),seed:Mt(e.seed,0,2147483647,"Seed"),aspect:Mt(e.aspect,.25,4,"Aspect ratio"),duration:Mt(e.duration,2,60,"Duration"),background:e.background===null?null:Lp(e.background),layers:Wo(e.layers,0,_c.layers,"Layers").map(l=>{const c=Ri(l,"Layer"),f=Ri(c.motion,"Motion"),h=Ri(c.surface,"Surface"),p=Ri(c.interaction,"Interaction");let g=-1;return{id:s(c.id),name:Up(c.name,"Layer name"),kind:$l(c.kind,["linear","radial","mesh"]),visible:Qu(c.visible),locked:Qu(c.locked),opacity:Mt(c.opacity,0,1,"Opacity"),blend:$l(c.blend,["normal","multiply","screen","overlay"]),start:Do(c.start),end:Do(c.end),center:Do(c.center),radius:Do(c.radius,.01,3),stops:Wo(c.stops,2,8,"Color stops").map(v=>{const m=Ri(v,"Stop");return{id:s(m.id),color:Lp(m.color),opacity:Mt(m.opacity,0,1,"Stop opacity"),position:Mt(m.position,0,1,"Stop position")}}).sort((v,m)=>v.position-m.position),points:Wo(c.points,1,16,"Mesh points").map(v=>{const m=Ri(v,"Point");return{id:s(m.id),...Do(m),color:Lp(m.color),opacity:Mt(m.opacity,0,1,"Point opacity"),radius:Mt(m.radius,.01,2,"Horizontal spread"),radiusY:Mt(m.radiusY,.01,2,"Vertical spread"),rotation:Mt(m.rotation,-180,180,"Point rotation"),influence:Mt(m.influence,.1,8,"Point influence"),falloff:Mt(m.falloff,.3,6,"Point falloff")}}),motion:{spin:Mt(f.spin,-1,1,"Spin"),drift:Mt(f.drift,0,1,"Drift"),wave:Mt(f.wave,0,1,"Wave"),ripple:Mt(f.ripple,0,1,"Ripple"),stir:Mt(f.stir,0,1,"Stir"),flow:Mt(f.flow,0,1,"Flow"),scale:Mt(f.scale,.5,10,"Scale"),direction:Mt(f.direction,-1,1,"Direction"),phase:Mt(f.phase,0,1,"Phase")},interaction:{radius:Mt(p.radius,.03,1,"Brush radius"),strength:Mt(p.strength,0,2,"Brush strength"),decay:Mt(p.decay,.1,3,"Decay")},surface:{kind:$l(h.kind,Gi),ink:Mt(h.ink===void 0?Y1:h.ink,.05,1,"Ink amount"),lineAngle:Mt(h.lineAngle===void 0?q1:h.lineAngle,-180,180,"Line angle"),spacingResponse:Mt(h.spacingResponse===void 0?W1:h.spacingResponse,0,1,"Spacing response"),halftoneMode:$l(h.halftoneMode,["bands","dots","overlay"]),textureScale:Mt(h.textureScale===void 0?Yo.textureScale:h.textureScale,.25,3,"Texture scale"),textureStrength:Mt(h.textureStrength===void 0?Yo.textureStrength:h.textureStrength,0,2,"Texture strength"),textureAngle:Mt(h.textureAngle===void 0?Yo.textureAngle:h.textureAngle,-180,180,"Texture angle"),pixelSize:Mt(h.pixelSize===void 0?Yo.pixelSize:h.pixelSize,2,128,"Pixel size"),bandSpacing:Mt(h.bandSpacing===void 0?Yo.bandSpacing:h.bandSpacing,2,40,"Color band spacing"),dotSize:Mt(h.dotSize,.1,.98,"Dot diameter"),grain:Mt(h.grain,0,.3,"Grain"),dither:Mt(h.dither,0,1,"Dither"),glow:Mt(h.glow,0,.5,"Glow"),edge:Mt(h.edge,0,1,"Edge"),minCell:Mt(h.minCell,2,32,"Minimum cell size"),maxCell:Mt(h.maxCell,Number(h.minCell),128,"Maximum cell size"),detail:Mt(h.detail,.01,1,"Subdivision detail"),blackCutoff:Mt(h.blackCutoff,0,.5,"Black cutoff"),spacing:Mt(h.spacing,2,40,"Spacing"),contrast:Mt(h.contrast,0,1,"Contrast"),retention:Mt(h.retention,0,1,"Color retention"),gap:Mt(h.gap,0,Math.min(8,Number(h.minCell)*.8),"Gap"),numerals:Qu(h.numerals)},gesture:Wo(c.gesture,0,_c.samples,"Gesture samples").map(v=>{const m=Ri(v,"Gesture sample"),x=Mt(m.t,0,1,"Gesture time");if(x<g)throw Error("Gesture samples must be chronological.");return g=x,{...Do(m,0,1),t:x,pressure:Mt(m.pressure,0,1,"Pressure"),active:Qu(m.active)}})}})}}function tl(a){const e=Tn(a);return e.id=oi(),e.layers.forEach(i=>{i.id=oi(),i.points.forEach(s=>s.id=oi()),i.stops.forEach(s=>s.id=oi())}),e}function kT(a){const e=Tn(a);return e.id=oi(),e.name=`${a.name} copy`.slice(0,120),e.points.forEach(i=>i.id=oi()),e.stops.forEach(i=>i.id=oi()),e}function gy(a){let e=a>>>0;return()=>{e+=1831565813;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function HT(a){const e=Tn(a);e.seed=(e.seed+7919)%2147483647;const i=gy(e.seed),s=gy(a.seed),l=(c,f,h)=>Math.max(f,Math.min(h,c));return e.layers.filter(c=>!c.locked).forEach(c=>{c.points.forEach(f=>{let h;if(e.variation==="bounded"){const p=.04*Math.min(1,f.radius/f.radiusY),g=.04*Math.min(1,f.radiusY/f.radius),v=f.x<0||f.x>1?[-2,3]:[0,1],m=f.y<0||f.y>1?[-2,3]:[0,1];f.x=l(f.x+(i()-s())*p,v[0],v[1]),f.y=l(f.y+(i()-s())*g,m[0],m[1]),h=(.96+.08*i())/(.96+.08*s());const x=Math.min(f.radius,f.radiusY)/Math.max(f.radius,f.radiusY),_=Math.min(4,12*x);f.rotation=l(f.rotation+(i()-s())*_,-180,180),f.falloff=l(f.falloff+(i()-s())*.35,.3,6)}else f.x=i(),f.y=i(),h=(.25+i()*.5)/Math.max(f.radius,f.radiusY);h=l(h,.01/Math.min(f.radius,f.radiusY),2/Math.max(f.radius,f.radiusY)),f.radius=l(f.radius*h,.01,2),f.radiusY=l(f.radiusY*h,.01,2)}),e.variation==="free"&&(c.start={x:i(),y:i()},c.end={x:i(),y:i()},c.center={x:.2+i()*.6,y:.2+i()*.6}),c.motion.phase=i(),e.variation==="bounded"&&s()}),e}class GT{constructor(){Zu(this,"past",[]);Zu(this,"future",[]);Zu(this,"before")}begin(e){this.before===void 0&&(this.before=Tn(e))}commit(e){this.before!==void 0&&JSON.stringify(this.before)!==JSON.stringify(e)&&(this.past.push(this.before),this.past.length>80&&this.past.shift(),this.future=[]),this.before=void 0}cancel(){const e=this.before;return this.before=void 0,e}undo(e){this.before=void 0;const i=this.past.pop();return i?(this.future.push(Tn(e)),Tn(i)):e}redo(e){const i=this.future.pop();return i?(this.past.push(Tn(e)),Tn(i)):e}clear(){this.past=[],this.future=[],this.before=void 0}}const VT="gradient-studio-v1";function XT(){return new Promise((a,e)=>{const i=indexedDB.open(VT,2);i.onupgradeneeded=()=>{for(const s of["projects","presets","meta","handoffs","backups"])i.result.objectStoreNames.contains(s)||i.result.createObjectStore(s)},i.onsuccess=()=>a(i.result),i.onerror=()=>e(Error("Browser storage is unavailable. Export a project file to keep your work."))})}async function Jn(a,e,i){const s=await XT();return new Promise((l,c)=>{const f=s.transaction(a,e);let h;const p=i(f.objectStore(a));p.onsuccess=()=>h=p.result,f.oncomplete=()=>{s.close(),l(h)},f.onerror=()=>{s.close(),c(Error("Could not save to browser storage. Export your project for backup."))},f.onabort=()=>{s.close(),c(Error("Storage operation was interrupted."))}})}let _m=0;async function Jr(a){const e=zf(a);if(xm(a)){const i=JSON.stringify(a),s=await Jn("backups","readonly",h=>h.get(e.id));if(s&&JSON.stringify(s.original)===i)return e;const l=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(i)),c=Array.from(new Uint8Array(l),h=>h.toString(16).padStart(2,"0")).join("");await Jn("backups","readonly",h=>h.getKey(c))||(await Jn("backups","readwrite",h=>h.put({id:c,name:e.name,original:Tn(a)},c)),_m++)}return e}const Op=()=>_m?(_m=0,"Updated older artwork to version 3. Original JSON is available in My projects → Original backups."):"",wi={async save(a){const e=await Jn("projects","readonly",i=>i.get(a.id));xm(e)&&await Jr(e),await Jn("projects","readwrite",i=>i.put(Tn(a),a.id)),await Jn("meta","readwrite",i=>i.put(a.id,"last"))},async list(){return Promise.all((await Jn("projects","readonly",a=>a.getAll())).map(Jr))},async last(){const a=await Jn("meta","readonly",i=>i.get("last"));if(!a)return null;const e=await Jn("projects","readonly",i=>i.get(a));return e?Jr(e):null},async presets(){return Promise.all((await Jn("presets","readonly",a=>a.getAll())).map(Jr))},async preset(a){const e=tl(a);return await Jn("presets","readwrite",i=>i.put(e,e.id)),e},async setDefault(a){const e=await Jn("meta","readonly",i=>i.get("default"));xm(e)&&await Jr(e),await Jn("meta","readwrite",i=>i.put(Tn(a),"default"))},async default(){const a=await Jn("meta","readonly",e=>e.get("default"));return a?tl(await Jr(a)):null},async importProject(a){if(a.length>2e6)throw Error("Project exceeds the 2 MB limit.");return Jr(JSON.parse(a))},async backups(){return Jn("backups","readonly",a=>a.getAll())},async remove(a,e="projects"){await Jn(e,"readwrite",i=>i.delete(a))}};async function jT(a){const e=await Jn("handoffs","readonly",i=>i.get(a));if(!e)throw Error("This studio handoff is unavailable in this browser. Import a project file instead.");return tl(await Jr(e.document))}const YT=3,qT="free",WT="f0d55f6b-7700-4957-a0a1-e9f3fd158d50",ZT="Chromatic code",KT=809,QT=1,JT=12,$T="#000000",e2=[{id:"96a04557-139d-4c99-ac7c-4598fa3ea40b",name:"Chromatic code",kind:"mesh",visible:!0,locked:!1,opacity:1,blend:"normal",start:{x:.15,y:.8},end:{x:.85,y:.2},center:{x:.5,y:.5},radius:{x:.55,y:.55},stops:[{id:"3906db3d-e6ab-4da3-b67f-5dff6071445e",color:"#11124b",opacity:1,position:0},{id:"c2ac9532-d69b-4a98-88fd-15826518ae04",color:"#eef2c1",opacity:1,position:1}],points:[{id:"c782b28d-7607-4165-b254-bd5cf7732b3b",x:.08,y:.1,color:"#4d22b3",radius:.4,radiusY:.4,influence:1,rotation:0,falloff:5,opacity:1},{id:"8f13ef17-616a-4fb9-b71b-fe26d4a4cdcc",x:.4,y:.05,color:"#0061ff",radius:.3,radiusY:.3,influence:1,rotation:0,falloff:5,opacity:1},{id:"99fb8afd-ddfd-4b7d-8ec8-f10191857f33",x:.7,y:.15,color:"#be38f3",radius:.32,radiusY:.32,influence:1,rotation:0,falloff:5,opacity:1},{id:"a6daacc2-ed8b-4c1a-a910-9830f41a68ee",x:.95,y:.45,color:"#ff4013",radius:.3,radiusY:.3,influence:1,rotation:0,falloff:5,opacity:1},{id:"35916021-8b3c-45c3-b14a-8dcd82fa8353",x:.75,y:.8,color:"#ffb43f",radius:.4,radiusY:.4,influence:1,rotation:0,falloff:5,opacity:1},{id:"6d5e70c5-e4cc-4b26-b5ed-31099cde245f",x:.2,y:.85,color:"#9a244f",radius:.35,radiusY:.35,influence:1,rotation:0,falloff:5,opacity:1},{id:"fa30c1f9-25ae-4d23-b9f7-68dd0ae5e8f7",x:.1,y:.5,color:"#000000",radius:.45,radiusY:.45,influence:1,rotation:0,falloff:5,opacity:1},{id:"1ab32aa0-4e30-4aad-8714-d8ea7f2e259a",x:.52,y:.5,color:"#000000",radius:.5,radiusY:.5,influence:1,rotation:0,falloff:5,opacity:1},{id:"bd5f65db-ff08-47e9-a5ed-173c5d9a80dc",x:.95,y:.98,color:"#000000",radius:.35,radiusY:.35,influence:1,rotation:0,falloff:5,opacity:1}],motion:{spin:0,drift:.15,wave:.12,ripple:0,stir:.12,flow:.75,scale:4,direction:1,phase:0},interaction:{radius:.27,strength:.8,decay:1},surface:{kind:"tiles",halftoneMode:"dots",dotSize:.84,grain:0,dither:1,glow:0,edge:0,minCell:4,maxCell:32,detail:.9,blackCutoff:.14,spacing:6,contrast:.55,retention:.85,gap:1.3,numerals:!0},gesture:[]}],Z1={version:YT,variation:qT,id:WT,name:ZT,seed:KT,aspect:QT,duration:JT,background:$T,layers:e2},$r=[{name:"Afterglow",colors:["#23285c","#8a9fbb","#f0b598","#e36944"]},{name:"Tidal",colors:["#101a32","#297d91","#a5d6c5","#e9e0a3"]},{name:"Orchid",colors:["#291d4a","#8d63ac","#e597c5","#f3dbc3"]},{name:"Solar",colors:["#341739","#c63c3a","#f4a34d","#f7e4b8"]},{name:"Electric",colors:["#11124b","#5358ec","#95e4cb","#eef2c1"]},{name:"Graphite",colors:["#111315","#50545a","#a3a4a1","#f0eee5"]}];function K1(a,e){a.points.forEach((i,s)=>i.color=e[s%e.length]),a.stops.forEach((i,s)=>i.color=e[Math.round(s/(a.stops.length-1)*(e.length-1))])}const t2=[{name:"Afterglow",description:"A slow conversation in color",colors:$r[0].colors,setup:()=>{}},{name:"Undertow",description:"Pull a current through the field",colors:$r[1].colors,setup:a=>{a.motion.stir=.65,a.motion.wave=.18,a.motion.drift=.2}},{name:"Orbit",description:"Color turning around a quiet center",colors:$r[2].colors,setup:a=>{a.motion.spin=.7,a.motion.stir=0,a.motion.drift=.18}},{name:"Soft signal",description:"A field of color, printed in dots",colors:$r[2].colors,setup:a=>{a.surface.kind="halftone",a.surface.halftoneMode="dots",a.surface.spacing=18,a.surface.dotSize=.9,a.surface.contrast=.64,a.surface.retention=1,a.surface.grain=0,a.surface.edge=0,a.motion.drift=.3,a.motion.stir=.15}},{name:"Chromatic code",description:"A mosaic of little signals",colors:Z1.layers[0].points.map(a=>a.color),setup:()=>{}},{name:"Daybreak",description:"A simple horizon, softly moving",colors:$r[3].colors,setup:a=>{a.kind="linear",a.motion={...a.motion,stir:0,drift:0,wave:.12},a.stops=[{...a.stops[0],color:"#23285c"},{...a.stops[1],color:"#f4b893"}]}},{name:"Pulse",description:"Ripples from a luminous center",colors:$r[1].colors,setup:a=>{a.kind="radial",a.motion.stir=0,a.motion.drift=0,a.motion.ripple=.45}}];function $n(a,e,i,s,l,c=0,f=1,h=2){return{id:oi(),x:a,y:e,color:i,radius:s,radiusY:l,rotation:c,influence:f,falloff:h,opacity:1}}function n2(a){const e=Ns();e.aspect=3/4,e.variation="bounded",e.name=a?"Ember Window":"Spectral Window";const i=e.layers[0];i.name=e.name,i.surface={...i.surface,grain:.006,glow:.025,edge:0},i.motion={...i.motion,drift:0,stir:0,wave:.021,scale:1.6};const s=a?{crown:"#516c87",upper:"#809bb1",mist:"#b5b4ad",center:"#ff8e43",lower:"#f56347",foot:"#f15c9c",left:"#def57b",right:"#d9eb5b",rim:"#322638"}:{crown:"#111734",upper:"#304c77",mist:"#38bed5",center:"#c0dfb7",lower:"#ed57cc",foot:"#dc277c",left:"#d9f575",right:"#dded68",rim:"#0a0b21"};return i.points=[$n(.48,.035,s.crown,.75,.14,-1,1.4),$n(.46,.18,s.upper,.69,.16,-2),$n(.54,a?.28:.365,s.mist,.69,a?.09:.16,2),$n(.45,a?.48:.57,s.center,.72,a?.24:.115,-2,1.1),$n(.55,a?.68:.77,s.lower,.68,.2,2),$n(.49,.95,s.foot,.7,.16,-1,1.2),$n(.053,.52,s.left,.038,.62,-.6,3.3,2.7),$n(.953,.58,s.right,.032,.59,.5,3.1,2.7),$n(.007,.5,s.rim,.021,.95,0,6,3),$n(.993,.52,s.rim,.018,.97,0,6,3),$n(.47,.009,s.rim,.66,.03,0,a?.85:3.3),$n(.51,.995,s.rim,.65,.026,0,a?.8:1.6)],e}function i2(){const a=Ns(),e=b0("mesh");return a.layers=[e],a.name=e.name="Organic lines",a.aspect=1,a.seed=421,e.points=[$n(.224,.5,"#ffdc8b",.32,.32,0,2.7),$n(.12,.1,"#6686ed",.56,.56),$n(.83,.17,"#cd92fc",.54,.54),$n(.12,.78,"#ef699d",.49,.49),$n(.78,.9,"#fe634e",.53,.53)],e.surface={...e.surface,kind:"organic-lines",spacing:13,spacingResponse:1,ink:.46,lineAngle:-18,blackCutoff:.04},e.motion.spin=.04,{id:"organic-lines",name:a.name,description:"Move the gold point to gather the lines around it",colors:e.points.map(i=>i.color),document:a}}function No({id:a,name:e,description:i,gradient:s,stops:l,motion:c,surface:f}){const h=S0(),p=b0(s.kind);h.name=p.name=e,h.layers=[p],h.variation="bounded",Object.assign(p,s),p.stops=l.map(([v,m])=>({id:oi(),position:v,color:m,opacity:1}));const g=p.stops.map(v=>v.color);return h.background=s.kind==="radial"?g[g.length-1]:g[0],Object.assign(p.motion,c),Object.assign(p.surface,f,{kind:a==="paper-halftone"?"halftone":a}),{id:a,name:e,description:i,colors:g,document:h}}const nl=[...t2.map((a,e)=>{const i=Ns();return i.name=a.name,i.seed=421+e*97,K1(i.layers[0],a.colors),a.setup(i.layers[0]),i.layers[0].name=a.name,a.name==="Soft signal"&&(i.background="#11101e"),a.name==="Chromatic code"&&Object.assign(i,zf(Z1)),{id:a.name.toLowerCase().replace(/ /g,"-"),name:a.name,description:a.description,colors:a.colors,document:i}}),...[!1,!0].map(a=>{const e=n2(a);return{id:a?"ember-window":"spectral-window",name:e.name,description:a?"A coral field held in luminous edges":"Cyan, lime, and magenta in a soft dark frame",colors:[...new Set(e.layers[0].points.map(i=>i.color))],document:e}}),i2(),No({id:"halftone",name:"Color halftone",description:"Citron and mint dots curl through deep green ink",gradient:{kind:"linear",start:{x:.2,y:.12},end:{x:.77,y:.83}},stops:[[0,"#051d22"],[.22,"#007e79"],[.39,"#5dffce"],[.53,"#062120"],[.71,"#e5ff2b"],[.9,"#00b56e"],[1,"#044337"]],motion:{phase:.17,stir:.54,drift:.2,wave:.38,scale:1.8},surface:{bandSpacing:21,contrast:.14}}),No({id:"paper-halftone",name:"Paper halftone",description:"A saffron sun dissolves into vermilion dots on cream paper",gradient:{kind:"radial",center:{x:.58,y:.38},radius:{x:.48,y:.65}},stops:[[0,"#fffbac"],[.21,"#ffba1a"],[.4,"#ff7212"],[.55,"#ff3518"],[.7,"#ce1435"],[1,"#fff0d2"]],motion:{phase:.39,wave:.12,drift:.37,ripple:.24,scale:1.25},surface:{bandSpacing:20,contrast:.06,grain:.038}}),No({id:"smoke",name:"Iris smoke",description:"A pale lilac plume rises through deep violet",gradient:{kind:"linear",start:{x:.18,y:.4},end:{x:.84,y:.59}},stops:[[0,"#08071d"],[.25,"#230869"],[.43,"#683bff"],[.54,"#c798ff"],[.61,"#d3fbff"],[.68,"#4242d9"],[.84,"#110c54"],[1,"#030412"]],motion:{phase:.25,flow:.32,stir:.32,drift:.34,wave:.28,scale:2.1},surface:{textureScale:.86,textureStrength:1.64}}),No({id:"ribbed-glass",name:"Ribbed glass",description:"Arctic blue and turquoise light through tilted glass",gradient:{kind:"radial",center:{x:.45,y:.49},radius:{x:.55,y:.71}},stops:[[0,"#dcfff5"],[.23,"#76ffe5"],[.36,"#04e9de"],[.48,"#0862f3"],[.65,"#021150"],[.8,"#0d68e5"],[.91,"#7dfce9"],[1,"#e4fff9"]],motion:{phase:.6,stir:.19,wave:.44,drift:.36,scale:1.3},surface:{textureScale:.9,textureStrength:1.19,textureAngle:-16}}),No({id:"silk",name:"Rose silk",description:"Pearl highlights spill across folds of rose and burgundy",gradient:{kind:"linear",start:{x:.16,y:.9},end:{x:.91,y:.16}},stops:[[0,"#280721"],[.22,"#8a1036"],[.34,"#ff586b"],[.44,"#ffbb9b"],[.55,"#e22f5d"],[.69,"#570622"],[.87,"#f37c99"],[1,"#6a062e"]],motion:{phase:.57,wave:.42,drift:.2,flow:.23,stir:.24,scale:1.4},surface:{textureScale:1.13,textureAngle:66,textureStrength:1.3}}),No({id:"pixels",name:"Arcade pixels",description:"Blocks of hot pink, tangerine and electric purple",gradient:{kind:"radial",center:{x:.54,y:.46},radius:{x:.68,y:.85}},stops:[[0,"#fcff73"],[.13,"#ffe419"],[.25,"#ff5320"],[.42,"#ff30ac"],[.57,"#8449ff"],[.73,"#220757"],[.93,"#6e45ff"],[1,"#83edff"]],motion:{phase:.31,flow:.69,wave:.22,drift:.15,scale:3.32},surface:{pixelSize:39}})],a2=a=>{const e=typeof a=="number"?nl[a]:nl.find(i=>i.id===a);if(!e)throw Error("Unknown preset.");return tl(e.document)};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const M0="186",Qo={ROTATE:0,DOLLY:1,PAN:2},Zo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},r2=0,vy=1,s2=2,Rf=1,o2=2,cc=3,Is=0,Di=1,_a=2,ji=0,mc=1,xy=2,_y=3,yy=4,l2=5,qo=100,c2=101,u2=102,f2=103,d2=104,h2=200,p2=201,m2=202,g2=203,Q1=204,J1=205,v2=206,x2=207,_2=208,y2=209,S2=210,b2=211,M2=212,E2=213,T2=214,ym=0,Sm=1,bm=2,yc=3,Mm=4,Em=5,Tm=6,Am=7,$1=0,A2=1,w2=2,ka=0,eS=1,tS=2,nS=3,iS=4,aS=5,rS=6,sS=7,oS=300,Fs=301,il=302,Pp=303,zp=304,Wf=306,wm=1e3,fr=1001,Cm=1002,Mn=1003,C2=1004,Ju=1005,Vn=1006,Ip=1007,Us=1008,oa=1009,lS=1010,cS=1011,Sc=1012,E0=1013,Ha=1014,Sa=1015,Ga=1016,T0=1017,A0=1018,bc=1020,uS=35902,fS=35899,dS=1021,hS=1022,Vi=1023,pr=1026,Ls=1027,pS=1028,w0=1029,Bs=1030,C0=1031,R0=1033,Df=33776,Nf=33777,Uf=33778,Lf=33779,Rm=35840,Dm=35841,Nm=35842,Um=35843,Lm=36196,Om=37492,Pm=37496,zm=37488,Im=37489,If=37490,Fm=37491,Bm=37808,km=37809,Hm=37810,Gm=37811,Vm=37812,Xm=37813,jm=37814,Ym=37815,qm=37816,Wm=37817,Zm=37818,Km=37819,Qm=37820,Jm=37821,$m=36492,e0=36494,t0=36495,n0=36283,i0=36284,Ff=36285,a0=36286,R2=3200,Sy=0,D2=1,es="",ra="srgb",al="srgb-linear",Bf="linear",an="srgb",Fp=7680,N2=519,U2=512,L2=513,O2=514,D0=515,P2=516,z2=517,N0=518,I2=519,mS=35044,by="300 es",Ba=2e3,kf=2001;function F2(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Hf(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function B2(){const a=Hf("canvas");return a.style.display="block",a}const My={};function Gf(...a){const e="THREE."+a.shift();console.log(e,...a)}function gS(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=a[1];i&&i.isStackTrace?a[0]+=" "+i.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Et(...a){a=gS(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...a)}}function Wt(...a){a=gS(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...a)}}function Jo(...a){const e=a.join(" ");e in My||(My[e]=!0,Et(...a))}function k2(a,e,i){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const H2={[ym]:Sm,[bm]:Tm,[Mm]:Am,[yc]:Em,[Sm]:ym,[Tm]:bm,[Am]:Mm,[Em]:yc};class ns{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ey=1234567;const gc=Math.PI/180,Mc=180/Math.PI;function dr(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ri[a&255]+ri[a>>8&255]+ri[a>>16&255]+ri[a>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[i&63|128]+ri[i>>8&255]+"-"+ri[i>>16&255]+ri[i>>24&255]+ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]).toLowerCase()}function It(a,e,i){return Math.max(e,Math.min(i,a))}function U0(a,e){return(a%e+e)%e}function G2(a,e,i,s,l){return s+(a-e)*(l-s)/(i-e)}function V2(a,e,i){return a!==e?(i-a)/(e-a):0}function vc(a,e,i){return(1-i)*a+i*e}function X2(a,e,i,s){return vc(a,e,1-Math.exp(-i*s))}function j2(a,e=1){return e-Math.abs(U0(a,e*2)-e)}function Y2(a,e,i){return a<=e?0:a>=i?1:(a=(a-e)/(i-e),a*a*(3-2*a))}function q2(a,e,i){return a<=e?0:a>=i?1:(a=(a-e)/(i-e),a*a*a*(a*(a*6-15)+10))}function W2(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Z2(a,e){return a+Math.random()*(e-a)}function K2(a){return a*(.5-Math.random())}function Q2(a){a!==void 0&&(Ey=a);let e=Ey+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J2(a){return a*gc}function $2(a){return a*Mc}function eA(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function tA(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function nA(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function iA(a,e,i,s,l){const c=Math.cos,f=Math.sin,h=c(i/2),p=f(i/2),g=c((e+s)/2),v=f((e+s)/2),m=c((e-s)/2),x=f((e-s)/2),_=c((s-e)/2),M=f((s-e)/2);switch(l){case"XYX":a.set(h*v,p*m,p*x,h*g);break;case"YZY":a.set(p*x,h*v,p*m,h*g);break;case"ZXZ":a.set(p*m,p*x,h*v,h*g);break;case"XZX":a.set(h*v,p*M,p*_,h*g);break;case"YXY":a.set(p*_,h*v,p*M,h*g);break;case"ZYZ":a.set(p*M,p*_,h*v,h*g);break;default:Et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function ya(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:case Uint8ClampedArray:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function rn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const vS={DEG2RAD:gc,RAD2DEG:Mc,generateUUID:dr,clamp:It,euclideanModulo:U0,mapLinear:G2,inverseLerp:V2,lerp:vc,damp:X2,pingpong:j2,smoothstep:Y2,smootherstep:q2,randInt:W2,randFloat:Z2,randFloatSpread:K2,seededRandom:Q2,degToRad:J2,radToDeg:$2,isPowerOfTwo:eA,ceilPowerOfTwo:tA,floorPowerOfTwo:nA,setQuaternionFromProperEuler:iA,normalize:rn,denormalize:ya},q0=class q0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(It(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*s-f*l+e.x,this.y=c*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};q0.prototype.isVector2=!0;let vt=q0;class ts{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,f,h){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3],x=c[f+0],_=c[f+1],M=c[f+2],w=c[f+3];if(m!==w||p!==x||g!==_||v!==M){let S=p*x+g*_+v*M+m*w;S<0&&(x=-x,_=-_,M=-M,w=-w,S=-S);let b=1-h;if(S<.9995){const F=Math.acos(S),B=Math.sin(F);b=Math.sin(b*F)/B,h=Math.sin(h*F)/B,p=p*b+x*h,g=g*b+_*h,v=v*b+M*h,m=m*b+w*h}else{p=p*b+x*h,g=g*b+_*h,v=v*b+M*h,m=m*b+w*h;const F=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=F,g*=F,v*=F,m*=F}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,c,f){const h=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=c[f],x=c[f+1],_=c[f+2],M=c[f+3];return e[i]=h*M+v*m+p*_-g*x,e[i+1]=p*M+v*x+g*m-h*_,e[i+2]=g*M+v*_+h*x-p*m,e[i+3]=v*M-h*m-p*x-g*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,p=Math.sin,g=h(s/2),v=h(l/2),m=h(c/2),x=p(s/2),_=p(l/2),M=p(c/2);switch(f){case"XYZ":this._x=x*v*m+g*_*M,this._y=g*_*m-x*v*M,this._z=g*v*M+x*_*m,this._w=g*v*m-x*_*M;break;case"YXZ":this._x=x*v*m+g*_*M,this._y=g*_*m-x*v*M,this._z=g*v*M-x*_*m,this._w=g*v*m+x*_*M;break;case"ZXY":this._x=x*v*m-g*_*M,this._y=g*_*m+x*v*M,this._z=g*v*M+x*_*m,this._w=g*v*m-x*_*M;break;case"ZYX":this._x=x*v*m-g*_*M,this._y=g*_*m+x*v*M,this._z=g*v*M-x*_*m,this._w=g*v*m+x*_*M;break;case"YZX":this._x=x*v*m+g*_*M,this._y=g*_*m+x*v*M,this._z=g*v*M-x*_*m,this._w=g*v*m-x*_*M;break;case"XZY":this._x=x*v*m-g*_*M,this._y=g*_*m-x*v*M,this._z=g*v*M+x*_*m,this._w=g*v*m+x*_*M;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],f=i[1],h=i[5],p=i[9],g=i[2],v=i[6],m=i[10],x=s+h+m;if(x>0){const _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(v-p)*_,this._y=(c-g)*_,this._z=(f-l)*_}else if(s>h&&s>m){const _=2*Math.sqrt(1+s-h-m);this._w=(v-p)/_,this._x=.25*_,this._y=(l+f)/_,this._z=(c+g)/_}else if(h>m){const _=2*Math.sqrt(1+h-s-m);this._w=(c-g)/_,this._x=(l+f)/_,this._y=.25*_,this._z=(p+v)/_}else{const _=2*Math.sqrt(1+m-s-h);this._w=(f-l)/_,this._x=(c+g)/_,this._y=(p+v)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,f=e._w,h=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+f*h+l*g-c*p,this._y=l*v+f*p+c*h-s*g,this._z=c*v+f*g+s*p-l*h,this._w=f*v-s*h-l*p-c*g,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,f=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,c=-c,f=-f,h=-h);let p=1-i;if(h<.9995){const g=Math.acos(h),v=Math.sin(g);p=Math.sin(p*g)/v,i=Math.sin(i*g)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const W0=class W0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Ty.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Ty.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,f=e.y,h=e.z,p=e.w,g=2*(f*l-h*s),v=2*(h*i-c*l),m=2*(c*s-f*i);return this.x=i+p*g+f*m-h*v,this.y=s+p*v+h*g-c*m,this.z=l+p*m+c*v-f*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this.z=It(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this.z=It(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,f=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*f-s*p,this.z=s*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Bp.copy(this).projectOnVector(e),this.sub(Bp)}reflect(e){return this.sub(Bp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(It(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};W0.prototype.isVector3=!0;let he=W0;const Bp=new he,Ty=new ts,Z0=class Z0{constructor(e,i,s,l,c,f,h,p,g){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,g)}set(e,i,s,l,c,f,h,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=f,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[3],p=s[6],g=s[1],v=s[4],m=s[7],x=s[2],_=s[5],M=s[8],w=l[0],S=l[3],b=l[6],F=l[1],B=l[4],R=l[7],I=l[2],z=l[5],O=l[8];return c[0]=f*w+h*F+p*I,c[3]=f*S+h*B+p*z,c[6]=f*b+h*R+p*O,c[1]=g*w+v*F+m*I,c[4]=g*S+v*B+m*z,c[7]=g*b+v*R+m*O,c[2]=x*w+_*F+M*I,c[5]=x*S+_*B+M*z,c[8]=x*b+_*R+M*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8];return i*f*v-i*h*g-s*c*v+s*h*p+l*c*g-l*f*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=v*f-h*g,x=h*p-v*c,_=g*c-f*p,M=i*m+s*x+l*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=m*w,e[1]=(l*g-v*s)*w,e[2]=(h*s-l*f)*w,e[3]=x*w,e[4]=(v*i-l*p)*w,e[5]=(l*c-h*i)*w,e[6]=_*w,e[7]=(s*p-g*i)*w,e[8]=(f*i-s*c)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,f,h){const p=Math.cos(c),g=Math.sin(c);return this.set(s*p,s*g,-s*(p*f+g*h)+f+e,-l*g,l*p,-l*(-g*f+p*h)+h+i,0,0,1),this}scale(e,i){return Jo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kp.makeScale(e,i)),this}rotate(e){return Jo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kp.makeRotation(-e)),this}translate(e,i){return Jo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Z0.prototype.isMatrix3=!0;let At=Z0;const kp=new At,Ay=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wy=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function aA(){const a={enabled:!0,workingColorSpace:al,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===an&&(l.r=hr(l.r),l.g=hr(l.g),l.b=hr(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===an&&(l.r=$o(l.r),l.g=$o(l.g),l.b=$o(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===es?Bf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Jo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Jo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[al]:{primaries:e,whitePoint:s,transfer:Bf,toXYZ:Ay,fromXYZ:wy,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ra},outputColorSpaceConfig:{drawingBufferColorSpace:ra}},[ra]:{primaries:e,whitePoint:s,transfer:an,toXYZ:Ay,fromXYZ:wy,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ra}}}),a}const Yt=aA();function hr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function $o(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Uo;class rA{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Uo===void 0&&(Uo=Hf("canvas")),Uo.width=e.width,Uo.height=e.height;const l=Uo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Uo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Hf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=hr(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(hr(i[s]/255)*255):i[s]=hr(i[s]);return{data:i,width:e.width,height:e.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sA=0;class L0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(Hp(l[f].image)):c.push(Hp(l[f]))}else c=Hp(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Hp(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?rA.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}let oA=0;const Gp=new he;class xi extends ns{constructor(e=xi.DEFAULT_IMAGE,i=xi.DEFAULT_MAPPING,s=fr,l=fr,c=Vn,f=Us,h=Vi,p=oa,g=xi.DEFAULT_ANISOTROPY,v=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oA++}),this.uuid=dr(),this.name="",this.source=new L0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Gp).x}get height(){return this.source.getSize(Gp).y}get depth(){return this.source.getSize(Gp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){Et(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Et(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wm:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case Cm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wm:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case Cm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=oS;xi.DEFAULT_ANISOTROPY=1;const K0=class K0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,g=p[0],v=p[4],m=p[8],x=p[1],_=p[5],M=p[9],w=p[2],S=p[6],b=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+w)<.1&&Math.abs(M+S)<.1&&Math.abs(g+_+b-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(g+1)/2,R=(_+1)/2,I=(b+1)/2,z=(v+x)/4,O=(m+w)/4,E=(M+S)/4;return B>R&&B>I?B<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(B),l=z/s,c=O/s):R>I?R<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(R),s=z/l,c=E/l):I<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),s=O/c,l=E/c),this.set(s,l,c,i),this}let F=Math.sqrt((S-M)*(S-M)+(m-w)*(m-w)+(x-v)*(x-v));return Math.abs(F)<.001&&(F=1),this.x=(S-M)/F,this.y=(m-w)/F,this.z=(x-v)/F,this.w=Math.acos((g+_+b-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=It(this.x,e.x,i.x),this.y=It(this.y,e.y,i.y),this.z=It(this.z,e.z,i.z),this.w=It(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=It(this.x,e,i),this.y=It(this.y,e,i),this.z=It(this.z,e,i),this.w=It(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(It(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};K0.prototype.isVector4=!0;let zt=K0;class lA extends ns{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new zt(0,0,e,i),this.scissorTest=!1,this.viewport=new zt(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new xi(l),f=s.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new L0(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends lA{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class xS extends xi{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cA extends xi{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qf=class qf{constructor(e,i,s,l,c,f,h,p,g,v,m,x,_,M,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,g,v,m,x,_,M,w,S)}set(e,i,s,l,c,f,h,p,g,v,m,x,_,M,w,S){const b=this.elements;return b[0]=e,b[4]=i,b[8]=s,b[12]=l,b[1]=c,b[5]=f,b[9]=h,b[13]=p,b[2]=g,b[6]=v,b[10]=m,b[14]=x,b[3]=_,b[7]=M,b[11]=w,b[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/Lo.setFromMatrixColumn(e,0).length(),c=1/Lo.setFromMatrixColumn(e,1).length(),f=1/Lo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,f=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const x=f*v,_=f*m,M=h*v,w=h*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=_+M*g,i[5]=x-w*g,i[9]=-h*p,i[2]=w-x*g,i[6]=M+_*g,i[10]=f*p}else if(e.order==="YXZ"){const x=p*v,_=p*m,M=g*v,w=g*m;i[0]=x+w*h,i[4]=M*h-_,i[8]=f*g,i[1]=f*m,i[5]=f*v,i[9]=-h,i[2]=_*h-M,i[6]=w+x*h,i[10]=f*p}else if(e.order==="ZXY"){const x=p*v,_=p*m,M=g*v,w=g*m;i[0]=x-w*h,i[4]=-f*m,i[8]=M+_*h,i[1]=_+M*h,i[5]=f*v,i[9]=w-x*h,i[2]=-f*g,i[6]=h,i[10]=f*p}else if(e.order==="ZYX"){const x=f*v,_=f*m,M=h*v,w=h*m;i[0]=p*v,i[4]=M*g-_,i[8]=x*g+w,i[1]=p*m,i[5]=w*g+x,i[9]=_*g-M,i[2]=-g,i[6]=h*p,i[10]=f*p}else if(e.order==="YZX"){const x=f*p,_=f*g,M=h*p,w=h*g;i[0]=p*v,i[4]=w-x*m,i[8]=M*m+_,i[1]=m,i[5]=f*v,i[9]=-h*v,i[2]=-g*v,i[6]=_*m+M,i[10]=x-w*m}else if(e.order==="XZY"){const x=f*p,_=f*g,M=h*p,w=h*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=x*m+w,i[5]=f*v,i[9]=_*m-M,i[2]=M*m-_,i[6]=h*v,i[10]=w*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uA,e,fA)}lookAt(e,i,s){const l=this.elements;return ki.subVectors(e,i),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Yr.crossVectors(s,ki),Yr.lengthSq()===0&&(Math.abs(s.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Yr.crossVectors(s,ki)),Yr.normalize(),$u.crossVectors(ki,Yr),l[0]=Yr.x,l[4]=$u.x,l[8]=ki.x,l[1]=Yr.y,l[5]=$u.y,l[9]=ki.y,l[2]=Yr.z,l[6]=$u.z,l[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[4],p=s[8],g=s[12],v=s[1],m=s[5],x=s[9],_=s[13],M=s[2],w=s[6],S=s[10],b=s[14],F=s[3],B=s[7],R=s[11],I=s[15],z=l[0],O=l[4],E=l[8],P=l[12],j=l[1],X=l[5],$=l[9],ie=l[13],K=l[2],Y=l[6],N=l[10],L=l[14],q=l[3],te=l[7],Q=l[11],le=l[15];return c[0]=f*z+h*j+p*K+g*q,c[4]=f*O+h*X+p*Y+g*te,c[8]=f*E+h*$+p*N+g*Q,c[12]=f*P+h*ie+p*L+g*le,c[1]=v*z+m*j+x*K+_*q,c[5]=v*O+m*X+x*Y+_*te,c[9]=v*E+m*$+x*N+_*Q,c[13]=v*P+m*ie+x*L+_*le,c[2]=M*z+w*j+S*K+b*q,c[6]=M*O+w*X+S*Y+b*te,c[10]=M*E+w*$+S*N+b*Q,c[14]=M*P+w*ie+S*L+b*le,c[3]=F*z+B*j+R*K+I*q,c[7]=F*O+B*X+R*Y+I*te,c[11]=F*E+B*$+R*N+I*Q,c[15]=F*P+B*ie+R*L+I*le,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],f=e[1],h=e[5],p=e[9],g=e[13],v=e[2],m=e[6],x=e[10],_=e[14],M=e[3],w=e[7],S=e[11],b=e[15],F=p*_-g*x,B=h*_-g*m,R=h*x-p*m,I=f*_-g*v,z=f*x-p*v,O=f*m-h*v;return i*(w*F-S*B+b*R)-s*(M*F-S*I+b*z)+l*(M*B-w*I+b*O)-c*(M*R-w*z+S*O)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],f=e[5],h=e[9],p=e[2],g=e[6],v=e[10];return i*(f*v-h*g)-s*(c*v-h*p)+l*(c*g-f*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=e[9],x=e[10],_=e[11],M=e[12],w=e[13],S=e[14],b=e[15],F=i*h-s*f,B=i*p-l*f,R=i*g-c*f,I=s*p-l*h,z=s*g-c*h,O=l*g-c*p,E=v*w-m*M,P=v*S-x*M,j=v*b-_*M,X=m*S-x*w,$=m*b-_*w,ie=x*b-_*S,K=F*ie-B*$+R*X+I*j-z*P+O*E;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/K;return e[0]=(h*ie-p*$+g*X)*Y,e[1]=(l*$-s*ie-c*X)*Y,e[2]=(w*O-S*z+b*I)*Y,e[3]=(x*z-m*O-_*I)*Y,e[4]=(p*j-f*ie-g*P)*Y,e[5]=(i*ie-l*j+c*P)*Y,e[6]=(S*R-M*O-b*B)*Y,e[7]=(v*O-x*R+_*B)*Y,e[8]=(f*$-h*j+g*E)*Y,e[9]=(s*j-i*$-c*E)*Y,e[10]=(M*z-w*R+b*F)*Y,e[11]=(m*R-v*z-_*F)*Y,e[12]=(h*P-f*X-p*E)*Y,e[13]=(i*X-s*P+l*E)*Y,e[14]=(w*B-M*I-S*F)*Y,e[15]=(v*I-m*B+x*F)*Y,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=e.x,h=e.y,p=e.z,g=c*f,v=c*h;return this.set(g*f+s,g*h-l*p,g*p+l*h,0,g*h+l*p,v*h+s,v*p-l*f,0,g*p-l*h,v*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,f){return this.set(1,s,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,f=i._y,h=i._z,p=i._w,g=c+c,v=f+f,m=h+h,x=c*g,_=c*v,M=c*m,w=f*v,S=f*m,b=h*m,F=p*g,B=p*v,R=p*m,I=s.x,z=s.y,O=s.z;return l[0]=(1-(w+b))*I,l[1]=(_+R)*I,l[2]=(M-B)*I,l[3]=0,l[4]=(_-R)*z,l[5]=(1-(x+b))*z,l[6]=(S+F)*z,l[7]=0,l[8]=(M+B)*O,l[9]=(S-F)*O,l[10]=(1-(x+w))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let f=Lo.set(l[0],l[1],l[2]).length();const h=Lo.set(l[4],l[5],l[6]).length(),p=Lo.set(l[8],l[9],l[10]).length();c<0&&(f=-f),ga.copy(this);const g=1/f,v=1/h,m=1/p;return ga.elements[0]*=g,ga.elements[1]*=g,ga.elements[2]*=g,ga.elements[4]*=v,ga.elements[5]*=v,ga.elements[6]*=v,ga.elements[8]*=m,ga.elements[9]*=m,ga.elements[10]*=m,i.setFromRotationMatrix(ga),s.x=f,s.y=h,s.z=p,this}makePerspective(e,i,s,l,c,f,h=Ba,p=!1){const g=this.elements,v=2*c/(i-e),m=2*c/(s-l),x=(i+e)/(i-e),_=(s+l)/(s-l);let M,w;if(p)M=c/(f-c),w=f*c/(f-c);else if(h===Ba)M=-(f+c)/(f-c),w=-2*f*c/(f-c);else if(h===kf)M=-f/(f-c),w=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=m,g[9]=_,g[13]=0,g[2]=0,g[6]=0,g[10]=M,g[14]=w,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,i,s,l,c,f,h=Ba,p=!1){const g=this.elements,v=2/(i-e),m=2/(s-l),x=-(i+e)/(i-e),_=-(s+l)/(s-l);let M,w;if(p)M=1/(f-c),w=f/(f-c);else if(h===Ba)M=-2/(f-c),w=-(f+c)/(f-c);else if(h===kf)M=-1/(f-c),w=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=m,g[9]=0,g[13]=_,g[2]=0,g[6]=0,g[10]=M,g[14]=w,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};qf.prototype.isMatrix4=!0;let An=qf;const Lo=new he,ga=new An,uA=new he(0,0,0),fA=new he(1,1,1),Yr=new he,$u=new he,ki=new he,Cy=new An,Ry=new ts;class ks{constructor(e=0,i=0,s=0,l=ks.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],g=l[5],v=l[9],m=l[2],x=l[6],_=l[10];switch(i){case"XYZ":this._y=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,_),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-It(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(It(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-f,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-It(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,g));break;case"YZX":this._z=Math.asin(It(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,_),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Cy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cy,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Ry.setFromEuler(this),this.setFromQuaternion(Ry,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ks.DEFAULT_ORDER="XYZ";class O0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dA=0;const Dy=new he,Oo=new ts,ar=new An,ef=new he,ec=new he,hA=new he,pA=new ts,Ny=new he(1,0,0),Uy=new he(0,1,0),Ly=new he(0,0,1),Oy={type:"added"},mA={type:"removed"},Po={type:"childadded",child:null},Vp={type:"childremoved",child:null};class Yi extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yi.DEFAULT_UP.clone();const e=new he,i=new ks,s=new ts,l=new he(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new An},normalMatrix:{value:new At}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=Yi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new O0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Oo.setFromAxisAngle(e,i),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,i){return Oo.setFromAxisAngle(e,i),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(Ny,e)}rotateY(e){return this.rotateOnAxis(Uy,e)}rotateZ(e){return this.rotateOnAxis(Ly,e)}translateOnAxis(e,i){return Dy.copy(e).applyQuaternion(this.quaternion),this.position.add(Dy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Ny,e)}translateY(e){return this.translateOnAxis(Uy,e)}translateZ(e){return this.translateOnAxis(Ly,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ef.copy(e):ef.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ec.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(ec,ef,this.up):ar.lookAt(ef,ec,this.up),this.quaternion.setFromRotationMatrix(ar),l&&(ar.extractRotation(l.matrixWorld),Oo.setFromRotationMatrix(ar),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oy),Po.child=e,this.dispatchEvent(Po),Po.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(mA),Vp.child=e,this.dispatchEvent(Vp),Vp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oy),Po.child=e,this.dispatchEvent(Po),Po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ec,e,hA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ec,pA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];c(e.shapes,m)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=f(e.geometries),p=f(e.materials),g=f(e.textures),v=f(e.images),m=f(e.shapes),x=f(e.skeletons),_=f(e.animations),M=f(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),_.length>0&&(s.animations=_),M.length>0&&(s.nodes=M)}return s.object=l,s;function f(h){const p=[];for(const g in h){const v=h[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yi.DEFAULT_UP=new he(0,1,0);Yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tf extends Yi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gA={type:"move"};class Xp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,f=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){f=!0;for(const w of e.hand.values()){const S=i.getJointPose(w,s),b=this._getHandJoint(g,w);S!==null&&(b.matrix.fromArray(S.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=S.radius),b.visible=S!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=v.position.distanceTo(m.position),_=.02,M=.005;g.inputState.pinching&&x>_+M?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=_-M&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(gA)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new tf;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const _S={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},nf={h:0,s:0,l:0};function jp(a,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?a+(e-a)*6*i:i<1/2?e:i<2/3?a+(e-a)*6*(2/3-i):a}let Zt=class{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ra){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Yt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Yt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Yt.workingColorSpace){if(e=U0(e,1),i=It(i,0,1),s=It(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=jp(f,c,e+1/3),this.g=jp(f,c,e),this.b=jp(f,c,e-1/3)}return Yt.colorSpaceToWorking(this,l),this}setStyle(e,i=ra){function s(c){c!==void 0&&parseFloat(c)<1&&Et("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Et("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);Et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ra){const s=_S[e.toLowerCase()];return s!==void 0?this.setHex(s,i):Et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ra){return Yt.workingToColorSpace(si.copy(this),e),Math.round(It(si.r*255,0,255))*65536+Math.round(It(si.g*255,0,255))*256+Math.round(It(si.b*255,0,255))}getHexString(e=ra){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Yt.workingColorSpace){Yt.workingToColorSpace(si.copy(this),i);const s=si.r,l=si.g,c=si.b,f=Math.max(s,l,c),h=Math.min(s,l,c);let p,g;const v=(h+f)/2;if(h===f)p=0,g=0;else{const m=f-h;switch(g=v<=.5?m/(f+h):m/(2-f-h),f){case s:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-s)/m+2;break;case c:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Yt.workingColorSpace){return Yt.workingToColorSpace(si.copy(this),i),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=ra){Yt.workingToColorSpace(si.copy(this),e);const i=si.r,s=si.g,l=si.b;return e!==ra?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+i,qr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(qr),e.getHSL(nf);const s=vc(qr.h,nf.h,i),l=vc(qr.s,nf.s,i),c=vc(qr.l,nf.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const si=new Zt;Zt.NAMES=_S;class r0 extends Yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const va=new he,rr=new he,Yp=new he,sr=new he,zo=new he,Io=new he,Py=new he,qp=new he,Wp=new he,Zp=new he,Kp=new zt,Qp=new zt,Jp=new zt;class la{constructor(e=new he,i=new he,s=new he){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),va.subVectors(e,i),l.cross(va);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){va.subVectors(l,i),rr.subVectors(s,i),Yp.subVectors(e,i);const f=va.dot(va),h=va.dot(rr),p=va.dot(Yp),g=rr.dot(rr),v=rr.dot(Yp),m=f*g-h*h;if(m===0)return c.set(0,0,0),null;const x=1/m,_=(g*p-h*v)*x,M=(f*v-h*p)*x;return c.set(1-_-M,M,_)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,i,s,l,c,f,h,p){return this.getBarycoord(e,i,s,l,sr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,sr.x),p.addScaledVector(f,sr.y),p.addScaledVector(h,sr.z),p)}static getInterpolatedAttribute(e,i,s,l,c,f){return Kp.setScalar(0),Qp.setScalar(0),Jp.setScalar(0),Kp.fromBufferAttribute(e,i),Qp.fromBufferAttribute(e,s),Jp.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Kp,c.x),f.addScaledVector(Qp,c.y),f.addScaledVector(Jp,c.z),f}static isFrontFacing(e,i,s,l){return va.subVectors(s,i),rr.subVectors(e,i),va.cross(rr).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return va.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),va.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return la.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return la.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return la.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return la.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return la.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let f,h;zo.subVectors(l,s),Io.subVectors(c,s),qp.subVectors(e,s);const p=zo.dot(qp),g=Io.dot(qp);if(p<=0&&g<=0)return i.copy(s);Wp.subVectors(e,l);const v=zo.dot(Wp),m=Io.dot(Wp);if(v>=0&&m<=v)return i.copy(l);const x=p*m-v*g;if(x<=0&&p>=0&&v<=0)return f=p/(p-v),i.copy(s).addScaledVector(zo,f);Zp.subVectors(e,c);const _=zo.dot(Zp),M=Io.dot(Zp);if(M>=0&&_<=M)return i.copy(c);const w=_*g-p*M;if(w<=0&&g>=0&&M<=0)return h=g/(g-M),i.copy(s).addScaledVector(Io,h);const S=v*M-_*m;if(S<=0&&m-v>=0&&_-M>=0)return Py.subVectors(c,l),h=(m-v)/(m-v+(_-M)),i.copy(l).addScaledVector(Py,h);const b=1/(S+w+x);return f=w*b,h=x*b,i.copy(s).addScaledVector(zo,f).addScaledVector(Io,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Cc{constructor(e=new he(1/0,1/0,1/0),i=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(xa.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(xa.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=xa.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,xa):xa.fromBufferAttribute(c,f),xa.applyMatrix4(e.matrixWorld),this.expandByPoint(xa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),af.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),af.copy(s.boundingBox)),af.applyMatrix4(e.matrixWorld),this.union(af)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xa),xa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tc),rf.subVectors(this.max,tc),Fo.subVectors(e.a,tc),Bo.subVectors(e.b,tc),ko.subVectors(e.c,tc),Wr.subVectors(Bo,Fo),Zr.subVectors(ko,Bo),As.subVectors(Fo,ko);let i=[0,-Wr.z,Wr.y,0,-Zr.z,Zr.y,0,-As.z,As.y,Wr.z,0,-Wr.x,Zr.z,0,-Zr.x,As.z,0,-As.x,-Wr.y,Wr.x,0,-Zr.y,Zr.x,0,-As.y,As.x,0];return!$p(i,Fo,Bo,ko,rf)||(i=[1,0,0,0,1,0,0,0,1],!$p(i,Fo,Bo,ko,rf))?!1:(sf.crossVectors(Wr,Zr),i=[sf.x,sf.y,sf.z],$p(i,Fo,Bo,ko,rf))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const or=[new he,new he,new he,new he,new he,new he,new he,new he],xa=new he,af=new Cc,Fo=new he,Bo=new he,ko=new he,Wr=new he,Zr=new he,As=new he,tc=new he,rf=new he,sf=new he,ws=new he;function $p(a,e,i,s,l){for(let c=0,f=a.length-3;c<=f;c+=3){ws.fromArray(a,c);const h=l.x*Math.abs(ws.x)+l.y*Math.abs(ws.y)+l.z*Math.abs(ws.z),p=e.dot(ws),g=i.dot(ws),v=s.dot(ws);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>h)return!1}return!0}const Nn=new he,of=new vt;let vA=0;class li extends ns{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vA++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=mS,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)of.fromBufferAttribute(this,i),of.applyMatrix3(e),this.setXY(i,of.x,of.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=ya(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=rn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ya(i,this.array)),i}setX(e,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ya(i,this.array)),i}setY(e,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ya(i,this.array)),i}setZ(e,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ya(i,this.array)),i}setW(e,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array),l=rn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array),l=rn(l,this.array),c=rn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class yS extends li{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class SS extends li{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class pn extends li{constructor(e,i,s){super(new Float32Array(e),i,s)}}const xA=new Cc,nc=new he,em=new he;class P0{constructor(e=new he,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):xA.setFromPoints(e).getCenter(s);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nc.subVectors(e,this.center);const i=nc.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(nc,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(em.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nc.copy(e.center).add(em)),this.expandByPoint(nc.copy(e.center).sub(em))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _A=0;const aa=new An,tm=new Yi,Ho=new he,Hi=new Cc,ic=new Cc,Gn=new he;class jn extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_A++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F2(e)?SS:yS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new At().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return aa.makeRotationFromQuaternion(e),this.applyMatrix4(aa),this}rotateX(e){return aa.makeRotationX(e),this.applyMatrix4(aa),this}rotateY(e){return aa.makeRotationY(e),this.applyMatrix4(aa),this}rotateZ(e){return aa.makeRotationZ(e),this.applyMatrix4(aa),this}translate(e,i,s){return aa.makeTranslation(e,i,s),this.applyMatrix4(aa),this}scale(e,i,s){return aa.makeScale(e,i,s),this.applyMatrix4(aa),this}lookAt(e){return tm.lookAt(e),tm.updateMatrix(),this.applyMatrix4(tm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new pn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Hi.setFromBufferAttribute(c),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new P0);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){const s=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];ic.setFromBufferAttribute(h),this.morphTargetsRelative?(Gn.addVectors(Hi.min,ic.min),Hi.expandByPoint(Gn),Gn.addVectors(Hi.max,ic.max),Hi.expandByPoint(Gn)):(Hi.expandByPoint(ic.min),Hi.expandByPoint(ic.max))}Hi.getCenter(s);let l=0;for(let c=0,f=e.count;c<f;c++)Gn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Gn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],p=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Gn.fromBufferAttribute(h,g),p&&(Ho.fromBufferAttribute(e,g),Gn.add(Ho)),l=Math.max(l,s.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new li(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));const h=[],p=[];for(let E=0;E<s.count;E++)h[E]=new he,p[E]=new he;const g=new he,v=new he,m=new he,x=new vt,_=new vt,M=new vt,w=new he,S=new he;function b(E,P,j){g.fromBufferAttribute(s,E),v.fromBufferAttribute(s,P),m.fromBufferAttribute(s,j),x.fromBufferAttribute(c,E),_.fromBufferAttribute(c,P),M.fromBufferAttribute(c,j),v.sub(g),m.sub(g),_.sub(x),M.sub(x);const X=1/(_.x*M.y-M.x*_.y);isFinite(X)&&(w.copy(v).multiplyScalar(M.y).addScaledVector(m,-_.y).multiplyScalar(X),S.copy(m).multiplyScalar(_.x).addScaledVector(v,-M.x).multiplyScalar(X),h[E].add(w),h[P].add(w),h[j].add(w),p[E].add(S),p[P].add(S),p[j].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let E=0,P=F.length;E<P;++E){const j=F[E],X=j.start,$=j.count;for(let ie=X,K=X+$;ie<K;ie+=3)b(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}const B=new he,R=new he,I=new he,z=new he;function O(E){I.fromBufferAttribute(l,E),z.copy(I);const P=h[E];B.copy(P),B.sub(I.multiplyScalar(I.dot(P))).normalize(),R.crossVectors(z,P);const X=R.dot(p[E])<0?-1:1;f.setXYZW(E,B.x,B.y,B.z,X)}for(let E=0,P=F.length;E<P;++E){const j=F[E],X=j.start,$=j.count;for(let ie=X,K=X+$;ie<K;ie+=3)O(e.getX(ie+0)),O(e.getX(ie+1)),O(e.getX(ie+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new li(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,_=s.count;x<_;x++)s.setXYZ(x,0,0,0);const l=new he,c=new he,f=new he,h=new he,p=new he,g=new he,v=new he,m=new he;if(e)for(let x=0,_=e.count;x<_;x+=3){const M=e.getX(x+0),w=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),v.subVectors(f,c),m.subVectors(l,c),v.cross(m),h.fromBufferAttribute(s,M),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),h.add(v),p.add(v),g.add(v),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,_=i.count;x<_;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),v.subVectors(f,c),m.subVectors(l,c),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Gn.fromBufferAttribute(e,i),Gn.normalize(),e.setXYZ(i,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(h,p){const g=h.array,v=h.itemSize,m=h.normalized,x=new g.constructor(p.length*v);let _=0,M=0;for(let w=0,S=p.length;w<S;w++){h.isInterleavedBufferAttribute?_=p[w]*h.data.stride+h.offset:_=p[w]*v;for(let b=0;b<v;b++)x[M++]=g[_++]}return new li(x,v,m)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jn,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,s);i.setAttribute(h,g)}const c=this.morphAttributes;for(const h in c){const p=[],g=c[h];for(let v=0,m=g.length;v<m;v++){const x=g[v],_=e(x,s);p.push(_)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const g=f[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,x=g.length;m<x;m++){const _=g[m];v.push(_.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],m=c[g];for(let x=0,_=m.length;x<_;x++)v.push(m[x].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let g=0,v=f.length;g<v;g++){const m=f[g];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class MU{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=mS,this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const i={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}const gi=new he;class bS{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)gi.fromBufferAttribute(this,i),gi.applyMatrix4(e),this.setXYZ(i,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)gi.fromBufferAttribute(this,i),gi.applyNormalMatrix(e),this.setXYZ(i,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)gi.fromBufferAttribute(this,i),gi.transformDirection(e),this.setXYZ(i,gi.x,gi.y,gi.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=ya(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=rn(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=ya(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=ya(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=ya(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=ya(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array),l=rn(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=rn(i,this.array),s=rn(s,this.array),l=rn(l,this.array),c=rn(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){Gf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new li(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bS(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const nm=new he,yA=new he,SA=new At;class ur{constructor(e=new he(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=nm.subVectors(s,i).cross(yA.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(nm),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||SA.getNormalMatrix(e),l=this.coplanarPoint(nm).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bA=0;class Zf extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bA++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=mc,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Q1,this.blendDst=J1,this.blendEquation=qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=yc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fp,this.stencilZFail=Fp,this.stencilZPass=Fp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){Et(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Et(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new ur().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new vt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const lr=new he,im=new he,lf=new he,cf=new he;class z0{constructor(e=new he,i=new he(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=lr.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,i),lr.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){im.copy(e).add(i).multiplyScalar(.5),lf.copy(i).sub(e).normalize(),cf.copy(this.origin).sub(im);const c=e.distanceTo(i)*.5,f=-this.direction.dot(lf),h=cf.dot(this.direction),p=-cf.dot(lf),g=cf.lengthSq(),v=Math.abs(1-f*f);let m,x,_,M;if(v>0)if(m=f*p-h,x=f*h-p,M=c*v,m>=0)if(x>=-M)if(x<=M){const w=1/v;m*=w,x*=w,_=m*(m+f*x+2*h)+x*(f*m+x+2*p)+g}else x=c,m=Math.max(0,-(f*x+h)),_=-m*m+x*(x+2*p)+g;else x=-c,m=Math.max(0,-(f*x+h)),_=-m*m+x*(x+2*p)+g;else x<=-M?(m=Math.max(0,-(-f*c+h)),x=m>0?-c:Math.min(Math.max(-c,-p),c),_=-m*m+x*(x+2*p)+g):x<=M?(m=0,x=Math.min(Math.max(-c,-p),c),_=x*(x+2*p)+g):(m=Math.max(0,-(f*c+h)),x=m>0?c:Math.min(Math.max(-c,-p),c),_=-m*m+x*(x+2*p)+g);else x=f>0?-c:c,m=Math.max(0,-(f*x+h)),_=-m*m+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(im).addScaledVector(lf,x),_}intersectSphere(e,i){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);const s=lr.dot(this.direction),l=lr.dot(lr)-s*s,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=s-f,p=s+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,f,h,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),v>=0?(c=(e.min.y-x.y)*v,f=(e.max.y-x.y)*v):(c=(e.max.y-x.y)*v,f=(e.min.y-x.y)*v),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),m>=0?(h=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(h=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,i,s,l,c){const f=this.origin,h=this.direction,p=h.x,g=h.y,v=h.z,m=e.x-f.x,x=e.y-f.y,_=e.z-f.z,M=i.x-f.x,w=i.y-f.y,S=i.z-f.z,b=s.x-f.x,F=s.y-f.y,B=s.z-f.z,R=Math.abs(p),I=Math.abs(g),z=Math.abs(v);let O,E,P,j,X,$,ie,K,Y,N,L,q;if(R>=I&&R>=z?(P=p,$=m,Y=M,q=b,p>=0?(O=g,E=v,j=x,X=_,ie=w,K=S,N=F,L=B):(O=v,E=g,j=_,X=x,ie=S,K=w,N=B,L=F)):I>=z?(P=g,$=x,Y=w,q=F,g>=0?(O=v,E=p,j=_,X=m,ie=S,K=M,N=B,L=b):(O=p,E=v,j=m,X=_,ie=M,K=S,N=b,L=B)):(P=v,$=_,Y=S,q=B,v>=0?(O=p,E=g,j=m,X=x,ie=M,K=w,N=b,L=F):(O=g,E=p,j=x,X=m,ie=w,K=M,N=F,L=b)),P===0)return null;const te=O/P,Q=E/P,le=1/P,Re=j-te*$,Ie=X-Q*$,V=ie-te*Y,ue=K-Q*Y,Ue=N-te*q,J=L-Q*q,ce=Ue*ue-J*V,Ae=Re*J-Ie*Ue,Oe=V*Ie-ue*Re;if(l){if(ce<0||Ae<0||Oe<0)return null}else if((ce<0||Ae<0||Oe<0)&&(ce>0||Ae>0||Oe>0))return null;const xe=ce+Ae+Oe;if(xe===0)return null;const we=le*(ce*$+Ae*Y+Oe*q);return(xe>0?we<0:we>0)?null:this.at(we/xe,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class MS extends Zf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=$1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zy=new An,Cs=new z0,uf=new P0,Iy=new he,ff=new he,df=new he,hf=new he,am=new he,pf=new he,Fy=new he,mf=new he;class ca extends Yi{constructor(e=new jn,i=new MS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){pf.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=h[p],m=c[p];v!==0&&(am.fromBufferAttribute(m,e),f?pf.addScaledVector(am,v):pf.addScaledVector(am.sub(i),v))}i.add(pf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),uf.copy(s.boundingSphere),uf.applyMatrix4(c),Cs.copy(e.ray).recast(e.near),!(uf.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(uf,Iy)===null||Cs.origin.distanceToSquared(Iy)>(e.far-e.near)**2))&&(zy.copy(c).invert(),Cs.copy(e.ray).applyMatrix4(zy),!(s.boundingBox!==null&&Cs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Cs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,x=c.groups,_=c.drawRange;if(h!==null)if(Array.isArray(f))for(let M=0,w=x.length;M<w;M++){const S=x[M],b=f[S.materialIndex],F=Math.max(S.start,_.start),B=Math.min(h.count,Math.min(S.start+S.count,_.start+_.count));for(let R=F,I=B;R<I;R+=3){const z=h.getX(R),O=h.getX(R+1),E=h.getX(R+2);l=gf(this,b,e,s,g,v,m,z,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,_.start),w=Math.min(h.count,_.start+_.count);for(let S=M,b=w;S<b;S+=3){const F=h.getX(S),B=h.getX(S+1),R=h.getX(S+2);l=gf(this,f,e,s,g,v,m,F,B,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let M=0,w=x.length;M<w;M++){const S=x[M],b=f[S.materialIndex],F=Math.max(S.start,_.start),B=Math.min(p.count,Math.min(S.start+S.count,_.start+_.count));for(let R=F,I=B;R<I;R+=3){const z=R,O=R+1,E=R+2;l=gf(this,b,e,s,g,v,m,z,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const M=Math.max(0,_.start),w=Math.min(p.count,_.start+_.count);for(let S=M,b=w;S<b;S+=3){const F=S,B=S+1,R=S+2;l=gf(this,f,e,s,g,v,m,F,B,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function MA(a,e,i,s,l,c,f,h){let p;if(e.side===Di?p=s.intersectTriangle(f,c,l,!0,h):p=s.intersectTriangle(l,c,f,e.side===Is,h),p===null)return null;mf.copy(h),mf.applyMatrix4(a.matrixWorld);const g=i.ray.origin.distanceTo(mf);return g<i.near||g>i.far?null:{distance:g,point:mf.clone(),object:a}}function gf(a,e,i,s,l,c,f,h,p,g){a.getVertexPosition(h,ff),a.getVertexPosition(p,df),a.getVertexPosition(g,hf);const v=MA(a,e,i,s,ff,df,hf,Fy);if(v){const m=new he;la.getBarycoord(Fy,ff,df,hf,m),l&&(v.uv=la.getInterpolatedAttribute(l,h,p,g,m,new vt)),c&&(v.uv1=la.getInterpolatedAttribute(c,h,p,g,m,new vt)),f&&(v.normal=la.getInterpolatedAttribute(f,h,p,g,m,new he),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:p,c:g,normal:new he,materialIndex:0};la.getNormal(ff,df,hf,x.normal),v.face=x,v.barycoord=m}return v}class I0 extends xi{constructor(e=null,i=1,s=1,l,c,f,h,p,g=Mn,v=Mn,m,x){super(null,f,h,p,g,v,l,c,m,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rs=new P0,EA=new vt(.5,.5),vf=new he;class ES{constructor(e=new ur,i=new ur,s=new ur,l=new ur,c=new ur,f=new ur){this.planes=[e,i,s,l,c,f]}set(e,i,s,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ba,s=!1){const l=this.planes,c=e.elements,f=c[0],h=c[1],p=c[2],g=c[3],v=c[4],m=c[5],x=c[6],_=c[7],M=c[8],w=c[9],S=c[10],b=c[11],F=c[12],B=c[13],R=c[14],I=c[15];if(l[0].setComponents(g-f,_-v,b-M,I-F).normalize(),l[1].setComponents(g+f,_+v,b+M,I+F).normalize(),l[2].setComponents(g+h,_+m,b+w,I+B).normalize(),l[3].setComponents(g-h,_-m,b-w,I-B).normalize(),s)l[4].setComponents(p,x,S,R).normalize(),l[5].setComponents(g-p,_-x,b-S,I-R).normalize();else if(l[4].setComponents(g-p,_-x,b-S,I-R).normalize(),i===Ba)l[5].setComponents(g+p,_+x,b+S,I+R).normalize();else if(i===kf)l[5].setComponents(p,x,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const i=EA.distanceTo(e.center);return Rs.radius=.7071067811865476+i,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(vf.x=l.normal.x>0?e.max.x:e.min.x,vf.y=l.normal.y>0?e.max.y:e.min.y,vf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(vf)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class TS extends xi{constructor(e=[],i=Fs,s,l,c,f,h,p,g,v){super(e,i,s,l,c,f,h,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ec extends xi{constructor(e,i,s=Ha,l,c,f,h=Mn,p=Mn,g,v=pr,m=1){if(v!==pr&&v!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:m};super(x,l,c,f,h,p,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new L0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class TA extends Ec{constructor(e,i=Ha,s=Fs,l,c,f=Mn,h=Mn,p,g=pr){const v={width:e,height:e,depth:1},m=[v,v,v,v,v,v];super(e,e,i,s,l,c,f,h,p,g),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class AS extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hs extends jn{constructor(e=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],g=[],v=[],m=[];let x=0,_=0;M("z","y","x",-1,-1,s,i,e,f,c,0),M("z","y","x",1,-1,s,i,-e,f,c,1),M("x","z","y",1,1,e,s,i,l,f,2),M("x","z","y",1,-1,e,s,-i,l,f,3),M("x","y","z",1,-1,e,i,s,l,c,4),M("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(m,2));function M(w,S,b,F,B,R,I,z,O,E,P){const j=R/O,X=I/E,$=R/2,ie=I/2,K=z/2,Y=O+1,N=E+1;let L=0,q=0;const te=new he;for(let Q=0;Q<N;Q++){const le=Q*X-ie;for(let Re=0;Re<Y;Re++){const Ie=Re*j-$;te[w]=Ie*F,te[S]=le*B,te[b]=K,g.push(te.x,te.y,te.z),te[w]=0,te[S]=0,te[b]=z>0?1:-1,v.push(te.x,te.y,te.z),m.push(Re/O),m.push(1-Q/E),L+=1}}for(let Q=0;Q<E;Q++)for(let le=0;le<O;le++){const Re=x+le+Y*Q,Ie=x+le+Y*(Q+1),V=x+(le+1)+Y*(Q+1),ue=x+(le+1)+Y*Q;p.push(Re,Ie,ue),p.push(Ie,V,ue),q+=6}h.addGroup(_,q,P),_+=q,x+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class rl extends jn{constructor(e=1,i=1,s=1,l=32,c=1,f=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),c=Math.floor(c);const v=[],m=[],x=[],_=[];let M=0;const w=[],S=s/2;let b=0;F(),f===!1&&(e>0&&B(!0),i>0&&B(!1)),this.setIndex(v),this.setAttribute("position",new pn(m,3)),this.setAttribute("normal",new pn(x,3)),this.setAttribute("uv",new pn(_,2));function F(){const R=new he,I=new he;let z=0;const O=(i-e)/s;for(let E=0;E<=c;E++){const P=[],j=E/c,X=j*(i-e)+e;for(let $=0;$<=l;$++){const ie=$/l,K=ie*p+h,Y=Math.sin(K),N=Math.cos(K);I.x=X*Y,I.y=-j*s+S,I.z=X*N,m.push(I.x,I.y,I.z),R.set(Y,O,N).normalize(),x.push(R.x,R.y,R.z),_.push(ie,1-j),P.push(M++)}w.push(P)}for(let E=0;E<l;E++)for(let P=0;P<c;P++){const j=w[P][E],X=w[P+1][E],$=w[P+1][E+1],ie=w[P][E+1];(e>0||P!==0)&&(v.push(j,X,ie),z+=3),(i>0||P!==c-1)&&(v.push(X,$,ie),z+=3)}g.addGroup(b,z,0),b+=z}function B(R){const I=M,z=new vt,O=new he;let E=0;const P=R===!0?e:i,j=R===!0?1:-1;for(let $=1;$<=l;$++)m.push(0,S*j,0),x.push(0,j,0),_.push(.5,.5),M++;const X=M;for(let $=0;$<=l;$++){const K=$/l*p+h,Y=Math.cos(K),N=Math.sin(K);O.x=P*N,O.y=S*j,O.z=P*Y,m.push(O.x,O.y,O.z),x.push(0,j,0),z.x=Y*.5+.5,z.y=N*.5*j+.5,_.push(z.x,z.y),M++}for(let $=0;$<l;$++){const ie=I+$,K=X+$;R===!0?v.push(K,K+1,ie):v.push(K+1,K,ie),E+=3}g.addGroup(b,E,R===!0?1:2),b+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class F0 extends rl{constructor(e=1,i=1,s=32,l=1,c=!1,f=0,h=Math.PI*2){super(0,e,i,s,l,c,f,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:f,thetaLength:h}}static fromJSON(e){return new F0(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function AA(a,e,i=2){const s=e&&e.length,l=s?e[0]*i:a.length;let c=wS(a,0,l,i,!0);const f=[];if(!c||c.next===c.prev)return f;let h,p,g;if(s&&(c=NA(a,e,c,i)),a.length>80*i){h=a[0],p=a[1];let v=h,m=p;for(let x=i;x<l;x+=i){const _=a[x],M=a[x+1];_<h&&(h=_),M<p&&(p=M),_>v&&(v=_),M>m&&(m=M)}g=Math.max(v-h,m-p),g=g!==0?32767/g:0}return Tc(c,f,i,h,p,g,0),f}function wS(a,e,i,s,l){let c;if(l===GA(a,e,i,s)>0)for(let f=e;f<i;f+=s)c=By(f/s|0,a[f],a[f+1],c);else for(let f=i-s;f>=e;f-=s)c=By(f/s|0,a[f],a[f+1],c);return c&&sl(c,c.next)&&(wc(c),c=c.next),c}function Gs(a,e){if(!a)return a;e||(e=a);let i=a,s;do if(s=!1,!i.steiner&&(sl(i,i.next)||xn(i.prev,i,i.next)===0)){if(wc(i),i=e=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==e);return e}function Tc(a,e,i,s,l,c,f){if(!a)return;!f&&c&&zA(a,s,l,c);let h=a;for(;a.prev!==a.next;){const p=a.prev,g=a.next;if(c?CA(a,s,l,c):wA(a)){e.push(p.i,a.i,g.i),wc(a),a=g.next,h=g.next;continue}if(a=g,a===h){f?f===1?(a=RA(Gs(a),e),Tc(a,e,i,s,l,c,2)):f===2&&DA(a,e,i,s,l,c):Tc(Gs(a),e,i,s,l,c,1);break}}}function wA(a){const e=a.prev,i=a,s=a.next;if(xn(e,i,s)>=0)return!1;const l=e.x,c=i.x,f=s.x,h=e.y,p=i.y,g=s.y,v=Math.min(l,c,f),m=Math.min(h,p,g),x=Math.max(l,c,f),_=Math.max(h,p,g);let M=s.next;for(;M!==e;){if(M.x>=v&&M.x<=x&&M.y>=m&&M.y<=_&&uc(l,h,c,p,f,g,M.x,M.y)&&xn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function CA(a,e,i,s){const l=a.prev,c=a,f=a.next;if(xn(l,c,f)>=0)return!1;const h=l.x,p=c.x,g=f.x,v=l.y,m=c.y,x=f.y,_=Math.min(h,p,g),M=Math.min(v,m,x),w=Math.max(h,p,g),S=Math.max(v,m,x),b=s0(_,M,e,i,s),F=s0(w,S,e,i,s);let B=a.prevZ,R=a.nextZ;for(;B&&B.z>=b&&R&&R.z<=F;){if(B.x>=_&&B.x<=w&&B.y>=M&&B.y<=S&&B!==l&&B!==f&&uc(h,v,p,m,g,x,B.x,B.y)&&xn(B.prev,B,B.next)>=0||(B=B.prevZ,R.x>=_&&R.x<=w&&R.y>=M&&R.y<=S&&R!==l&&R!==f&&uc(h,v,p,m,g,x,R.x,R.y)&&xn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;B&&B.z>=b;){if(B.x>=_&&B.x<=w&&B.y>=M&&B.y<=S&&B!==l&&B!==f&&uc(h,v,p,m,g,x,B.x,B.y)&&xn(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;R&&R.z<=F;){if(R.x>=_&&R.x<=w&&R.y>=M&&R.y<=S&&R!==l&&R!==f&&uc(h,v,p,m,g,x,R.x,R.y)&&xn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function RA(a,e){let i=a;do{const s=i.prev,l=i.next.next;!sl(s,l)&&RS(s,i,i.next,l)&&Ac(s,l)&&Ac(l,s)&&(e.push(s.i,i.i,l.i),wc(i),wc(i.next),i=a=l),i=i.next}while(i!==a);return Gs(i)}function DA(a,e,i,s,l,c){let f=a;do{let h=f.next.next;for(;h!==f.prev;){if(f.i!==h.i&&BA(f,h)){let p=DS(f,h);f=Gs(f,f.next),p=Gs(p,p.next),Tc(f,e,i,s,l,c,0),Tc(p,e,i,s,l,c,0);return}h=h.next}f=f.next}while(f!==a)}function NA(a,e,i,s){const l=[];for(let c=0,f=e.length;c<f;c++){const h=e[c]*s,p=c<f-1?e[c+1]*s:a.length,g=wS(a,h,p,s,!1);g===g.next&&(g.steiner=!0),l.push(FA(g))}l.sort(UA);for(let c=0;c<l.length;c++)i=LA(l[c],i);return i}function UA(a,e){let i=a.x-e.x;if(i===0&&(i=a.y-e.y,i===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),l=(e.next.y-e.y)/(e.next.x-e.x);i=s-l}return i}function LA(a,e){const i=OA(a,e);if(!i)return e;const s=DS(i,a);return Gs(s,s.next),Gs(i,i.next)}function OA(a,e){let i=e;const s=a.x,l=a.y;let c=-1/0,f;if(sl(a,i))return i;do{if(sl(a,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const m=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(m<=s&&m>c&&(c=m,f=i.x<i.next.x?i:i.next,m===s))return f}i=i.next}while(i!==e);if(!f)return null;const h=f,p=f.x,g=f.y;let v=1/0;i=f;do{if(s>=i.x&&i.x>=p&&s!==i.x&&CS(l<g?s:c,l,p,g,l<g?c:s,l,i.x,i.y)){const m=Math.abs(l-i.y)/(s-i.x);Ac(i,a)&&(m<v||m===v&&(i.x>f.x||i.x===f.x&&PA(f,i)))&&(f=i,v=m)}i=i.next}while(i!==h);return f}function PA(a,e){return xn(a.prev,a,e.prev)<0&&xn(e.next,a,a.next)<0}function zA(a,e,i,s){let l=a;do l.z===0&&(l.z=s0(l.x,l.y,e,i,s)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==a);l.prevZ.nextZ=null,l.prevZ=null,IA(l)}function IA(a){let e,i=1;do{let s=a,l;a=null;let c=null;for(e=0;s;){e++;let f=s,h=0;for(let g=0;g<i&&(h++,f=f.nextZ,!!f);g++);let p=i;for(;h>0||p>0&&f;)h!==0&&(p===0||!f||s.z<=f.z)?(l=s,s=s.nextZ,h--):(l=f,f=f.nextZ,p--),c?c.nextZ=l:a=l,l.prevZ=c,c=l;s=f}c.nextZ=null,i*=2}while(e>1);return a}function s0(a,e,i,s,l){return a=(a-i)*l|0,e=(e-s)*l|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function FA(a){let e=a,i=a;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==a);return i}function CS(a,e,i,s,l,c,f,h){return(l-f)*(e-h)>=(a-f)*(c-h)&&(a-f)*(s-h)>=(i-f)*(e-h)&&(i-f)*(c-h)>=(l-f)*(s-h)}function uc(a,e,i,s,l,c,f,h){return!(a===f&&e===h)&&CS(a,e,i,s,l,c,f,h)}function BA(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!kA(a,e)&&(Ac(a,e)&&Ac(e,a)&&HA(a,e)&&(xn(a.prev,a,e.prev)||xn(a,e.prev,e))||sl(a,e)&&xn(a.prev,a,a.next)>0&&xn(e.prev,e,e.next)>0)}function xn(a,e,i){return(e.y-a.y)*(i.x-e.x)-(e.x-a.x)*(i.y-e.y)}function sl(a,e){return a.x===e.x&&a.y===e.y}function RS(a,e,i,s){const l=_f(xn(a,e,i)),c=_f(xn(a,e,s)),f=_f(xn(i,s,a)),h=_f(xn(i,s,e));return!!(l!==c&&f!==h||l===0&&xf(a,i,e)||c===0&&xf(a,s,e)||f===0&&xf(i,a,s)||h===0&&xf(i,e,s))}function xf(a,e,i){return e.x<=Math.max(a.x,i.x)&&e.x>=Math.min(a.x,i.x)&&e.y<=Math.max(a.y,i.y)&&e.y>=Math.min(a.y,i.y)}function _f(a){return a>0?1:a<0?-1:0}function kA(a,e){let i=a;do{if(i.i!==a.i&&i.next.i!==a.i&&i.i!==e.i&&i.next.i!==e.i&&RS(i,i.next,a,e))return!0;i=i.next}while(i!==a);return!1}function Ac(a,e){return xn(a.prev,a,a.next)<0?xn(a,e,a.next)>=0&&xn(a,a.prev,e)>=0:xn(a,e,a.prev)<0||xn(a,a.next,e)<0}function HA(a,e){let i=a,s=!1;const l=(a.x+e.x)/2,c=(a.y+e.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&l<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==a);return s}function DS(a,e){const i=o0(a.i,a.x,a.y),s=o0(e.i,e.x,e.y),l=a.next,c=e.prev;return a.next=e,e.prev=a,i.next=l,l.prev=i,s.next=i,i.prev=s,c.next=s,s.prev=c,s}function By(a,e,i,s){const l=o0(a,e,i);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function wc(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function o0(a,e,i){return{i:a,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function GA(a,e,i,s){let l=0;for(let c=e,f=i-s;c<i;c+=s)l+=(a[f]-a[c])*(a[c+1]+a[f+1]),f=c;return l}class VA{static triangulate(e,i,s=2){return AA(e,i,s)}}class NS{static area(e){const i=e.length;let s=0;for(let l=i-1,c=0;c<i;l=c++)s+=e[l].x*e[c].y-e[c].x*e[l].y;return s*.5}static isClockWise(e){return NS.area(e)<0}static triangulateShape(e,i){const s=[],l=[],c=[];ky(e),Hy(s,e);let f=e.length;i.forEach(ky);for(let p=0;p<i.length;p++)l.push(f),f+=i[p].length,Hy(s,i[p]);const h=VA.triangulate(s,l);for(let p=0;p<h.length;p+=3)c.push(h.slice(p,p+3));return c}}function ky(a){const e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function Hy(a,e){for(let i=0;i<e.length;i++)a.push(e[i].x),a.push(e[i].y)}class Rc extends jn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,v=p+1,m=e/h,x=i/p,_=[],M=[],w=[],S=[];for(let b=0;b<v;b++){const F=b*x-f;for(let B=0;B<g;B++){const R=B*m-c;M.push(R,-F,0),w.push(0,0,1),S.push(B/h),S.push(1-b/p)}}for(let b=0;b<p;b++)for(let F=0;F<h;F++){const B=F+g*b,R=F+g*(b+1),I=F+1+g*(b+1),z=F+1+g*b;_.push(B,R,z),_.push(R,I,z)}this.setIndex(_),this.setAttribute("position",new pn(M,3)),this.setAttribute("normal",new pn(w,3)),this.setAttribute("uv",new pn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vf extends jn{constructor(e=.5,i=1,s=32,l=1,c=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:f},s=Math.max(3,s),l=Math.max(1,l);const h=[],p=[],g=[],v=[];let m=e;const x=(i-e)/l,_=new he,M=new vt;for(let w=0;w<=l;w++){for(let S=0;S<=s;S++){const b=c+S/s*f;_.x=m*Math.cos(b),_.y=m*Math.sin(b),p.push(_.x,_.y,_.z),g.push(0,0,1),M.x=(_.x/i+1)/2,M.y=(_.y/i+1)/2,v.push(M.x,M.y)}m+=x}for(let w=0;w<l;w++){const S=w*(s+1);for(let b=0;b<s;b++){const F=b+S,B=F,R=F+s+1,I=F+s+2,z=F+1;h.push(B,R,z),h.push(R,I,z)}}this.setIndex(h),this.setAttribute("position",new pn(p,3)),this.setAttribute("normal",new pn(g,3)),this.setAttribute("uv",new pn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xf extends jn{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+h,Math.PI);let g=0;const v=[],m=new he,x=new he,_=[],M=[],w=[],S=[];for(let b=0;b<=s;b++){const F=[],B=b/s,R=f+B*h,I=e*Math.cos(R),z=Math.sqrt(e*e-I*I);let O=0;b===0&&f===0?O=.5/i:b===s&&p===Math.PI&&(O=-.5/i);for(let E=0;E<=i;E++){const P=E/i,j=l+P*c;m.x=-z*Math.cos(j),m.y=I,m.z=z*Math.sin(j),M.push(m.x,m.y,m.z),x.copy(m).normalize(),w.push(x.x,x.y,x.z),S.push(P+O,1-B),F.push(g++)}v.push(F)}for(let b=0;b<s;b++)for(let F=0;F<i;F++){const B=v[b][F+1],R=v[b][F],I=v[b+1][F],z=v[b+1][F+1];(b!==0||f>0)&&_.push(B,R,z),(b!==s-1||p<Math.PI)&&_.push(R,I,z)}this.setIndex(_),this.setAttribute("position",new pn(M,3)),this.setAttribute("normal",new pn(w,3)),this.setAttribute("uv",new pn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class B0 extends jn{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2,f=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:f,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],g=[],v=[],m=[],x=new he,_=new he,M=new he;for(let w=0;w<=s;w++){const S=f+w/s*h;for(let b=0;b<=l;b++){const F=b/l*c;_.x=(e+i*Math.cos(S))*Math.cos(F),_.y=(e+i*Math.cos(S))*Math.sin(F),_.z=i*Math.sin(S),g.push(_.x,_.y,_.z),x.x=e*Math.cos(F),x.y=e*Math.sin(F),M.subVectors(_,x).normalize(),v.push(M.x,M.y,M.z),m.push(b/l),m.push(w/s)}}for(let w=1;w<=s;w++)for(let S=1;S<=l;S++){const b=(l+1)*w+S-1,F=(l+1)*(w-1)+S-1,B=(l+1)*(w-1)+S,R=(l+1)*w+S;p.push(b,F,R),p.push(F,B,R)}this.setIndex(p),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new B0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ol(a){const e={};for(const i in a){e[i]={};for(const s in a[i]){const l=a[i][s];if(Gy(l))l.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(Gy(l[0])){const c=[];for(let f=0,h=l.length;f<h;f++)c[f]=l[f].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function vi(a){const e={};for(let i=0;i<a.length;i++){const s=ol(a[i]);for(const l in s)e[l]=s[l]}return e}function Gy(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function XA(a){const e=[];for(let i=0;i<a.length;i++)e.push(a[i].clone());return e}function US(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}const jA={clone:ol,merge:vi};var YA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Zf{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YA,this.fragmentShader=qA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ol(e.uniforms),this.uniformsGroups=XA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Zt().setHex(l.value);break;case"v2":this.uniforms[s].value=new vt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new he().fromArray(l.value);break;case"v4":this.uniforms[s].value=new zt().fromArray(l.value);break;case"m3":this.uniforms[s].value=new At().fromArray(l.value);break;case"m4":this.uniforms[s].value=new An().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class WA extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ZA extends Zf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class KA extends Zf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yf=new he,Sf=new ts,Pa=new he;class k0 extends Yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=Ba,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,Sf,Pa),Pa.x===1&&Pa.y===1&&Pa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,Sf,Pa.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(yf,Sf,Pa),Pa.x===1&&Pa.y===1&&Pa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,Sf,Pa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Kr=new he,Vy=new vt,Xy=new vt;class sa extends k0{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Mc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,i){return this.getViewBounds(e,Vy,Xy),i.subVectors(Xy,Vy)}setViewOffset(e,i,s,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,g=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/g,l*=f.width/p,s*=f.height/g}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class LS extends k0{constructor(e=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,f=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,f=c+g*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Go=-90,Vo=1;class QA extends Yi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new sa(Go,Vo,e,i);l.layers=this.layers,this.add(l);const c=new sa(Go,Vo,e,i);c.layers=this.layers,this.add(c);const f=new sa(Go,Vo,e,i);f.layers=this.layers,this.add(f);const h=new sa(Go,Vo,e,i);h.layers=this.layers,this.add(h);const p=new sa(Go,Vo,e,i);p.layers=this.layers,this.add(p);const g=new sa(Go,Vo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,h,p]=i;for(const g of i)this.remove(g);if(e===Ba)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===kf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,g,v]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(m,x,_),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class JA extends sa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const jy=new An;class $A{constructor(e,i,s=0,l=1/0){this.ray=new z0(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new O0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Wt("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return jy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jy),this}intersectObject(e,i=!0,s=[]){return l0(e,this,s,i),s.sort(Yy),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)l0(e[l],this,s,i);return s.sort(Yy),s}}function Yy(a,e){return a.distance-e.distance}function l0(a,e,i,s){let l=!0;if(a.layers.test(e.layers)&&a.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=a.children;for(let f=0,h=c.length;f<h;f++)l0(c[f],e,i,!0)}}class qy{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=It(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(It(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Q0=class Q0{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};Q0.prototype.isMatrix2=!0;let Wy=Q0;class e3 extends ns{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Zy(a,e,i,s){const l=t3(s);switch(i){case dS:return a*e;case pS:return a*e/l.components*l.byteLength;case w0:return a*e/l.components*l.byteLength;case Bs:return a*e*2/l.components*l.byteLength;case C0:return a*e*2/l.components*l.byteLength;case hS:return a*e*3/l.components*l.byteLength;case Vi:return a*e*4/l.components*l.byteLength;case R0:return a*e*4/l.components*l.byteLength;case Df:case Nf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Uf:case Lf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Dm:case Um:return Math.max(a,16)*Math.max(e,8)/4;case Rm:case Nm:return Math.max(a,8)*Math.max(e,8)/2;case Lm:case Om:case zm:case Im:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Pm:case If:case Fm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case km:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Hm:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Gm:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Vm:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Xm:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case jm:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Ym:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case qm:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Wm:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Zm:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Km:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Qm:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Jm:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case $m:case e0:case t0:return Math.ceil(a/4)*Math.ceil(e/4)*16;case n0:case i0:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Ff:case a0:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function t3(a){switch(a){case oa:case lS:return{byteLength:1,components:1};case Sc:case cS:case Ga:return{byteLength:2,components:1};case T0:case A0:return{byteLength:2,components:4};case Ha:case E0:case Sa:return{byteLength:4,components:1};case uS:case fS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:M0}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=M0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function OS(){let a=null,e=!1,i=null,s=null;function l(c,f){s=a.requestAnimationFrame(l),i(c,f)}return{start:function(){e!==!0&&i!==null&&a!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){a=c}}}function n3(a){const e=new WeakMap;function i(h,p){const g=h.array,v=h.usage,m=g.byteLength,x=a.createBuffer();a.bindBuffer(p,x),a.bufferData(p,g,v),h.onUploadCallback();let _;if(g instanceof Float32Array)_=a.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=a.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?_=a.HALF_FLOAT:_=a.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=a.SHORT;else if(g instanceof Uint32Array)_=a.UNSIGNED_INT;else if(g instanceof Int32Array)_=a.INT;else if(g instanceof Int8Array)_=a.BYTE;else if(g instanceof Uint8Array)_=a.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,p,g){const v=p.array,m=p.updateRanges;if(a.bindBuffer(g,h),m.length===0)a.bufferSubData(g,0,v);else{m.sort((_,M)=>_.start-M.start);let x=0;for(let _=1;_<m.length;_++){const M=m[x],w=m[_];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++x,m[x]=w)}m.length=x+1;for(let _=0,M=m.length;_<M;_++){const w=m[_];a.bufferSubData(g,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(a.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:c,update:f}}var i3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a3=`#ifdef USE_ALPHAHASH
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
#endif`,r3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c3=`#ifdef USE_AOMAP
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
#endif`,u3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f3=`#ifdef USE_BATCHING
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
#endif`,d3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g3=`#ifdef USE_IRIDESCENCE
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
#endif`,v3=`#ifdef USE_BUMPMAP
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A3=`#define PI 3.141592653589793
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
} // validated`,w3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C3=`vec3 transformedNormal = objectNormal;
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
#endif`,R3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L3="gl_FragColor = linearToOutputTexel( gl_FragColor );",O3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P3=`#ifdef USE_ENVMAP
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
#endif`,z3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,I3=`#ifdef USE_ENVMAP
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
#endif`,F3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B3=`#ifdef USE_ENVMAP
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
#endif`,k3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X3=`#ifdef USE_GRADIENTMAP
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
}`,j3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ew=`PhysicalMaterial material;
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
#endif`,tw=`uniform sampler2D dfgLUT;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
}`,nw=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,aw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rw=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,sw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ow=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hw=`#if defined( USE_POINTS_UV )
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
#endif`,pw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_w=`#ifdef USE_MORPHTARGETS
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
#endif`,yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Aw=`#ifdef USE_NORMALMAP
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
#endif`,ww=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ow=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,kw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gw=`float getShadowMask() {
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
}`,Vw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xw=`#ifdef USE_SKINNING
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
#endif`,jw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yw=`#ifdef USE_SKINNING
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
#endif`,qw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ww=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qw=`#ifdef USE_TRANSMISSION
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
#endif`,Jw=`#ifdef USE_TRANSMISSION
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
#endif`,$w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aC=`uniform sampler2D t2D;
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
}`,rC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sC=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cC=`#include <common>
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
}`,uC=`#if DEPTH_PACKING == 3200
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
}`,fC=`#define DISTANCE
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
}`,dC=`#define DISTANCE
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
}`,hC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mC=`uniform float scale;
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
}`,gC=`uniform vec3 diffuse;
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
}`,vC=`#include <common>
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
}`,xC=`uniform vec3 diffuse;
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
}`,_C=`#define LAMBERT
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
}`,yC=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,SC=`#define MATCAP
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
}`,bC=`#define MATCAP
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
}`,MC=`#define NORMAL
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
}`,EC=`#define NORMAL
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
}`,TC=`#define PHONG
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
}`,AC=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,wC=`#define STANDARD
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
}`,CC=`#define STANDARD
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
}`,RC=`#define TOON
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
}`,DC=`#define TOON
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
}`,NC=`uniform float size;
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
}`,UC=`uniform vec3 diffuse;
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
}`,LC=`#include <common>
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
}`,OC=`uniform vec3 color;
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
}`,PC=`uniform float rotation;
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
}`,zC=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:i3,alphahash_pars_fragment:a3,alphamap_fragment:r3,alphamap_pars_fragment:s3,alphatest_fragment:o3,alphatest_pars_fragment:l3,aomap_fragment:c3,aomap_pars_fragment:u3,batching_pars_vertex:f3,batching_vertex:d3,begin_vertex:h3,beginnormal_vertex:p3,bsdfs:m3,iridescence_fragment:g3,bumpmap_pars_fragment:v3,clipping_planes_fragment:x3,clipping_planes_pars_fragment:_3,clipping_planes_pars_vertex:y3,clipping_planes_vertex:S3,color_fragment:b3,color_pars_fragment:M3,color_pars_vertex:E3,color_vertex:T3,common:A3,cube_uv_reflection_fragment:w3,defaultnormal_vertex:C3,displacementmap_pars_vertex:R3,displacementmap_vertex:D3,emissivemap_fragment:N3,emissivemap_pars_fragment:U3,colorspace_fragment:L3,colorspace_pars_fragment:O3,envmap_fragment:P3,envmap_common_pars_fragment:z3,envmap_pars_fragment:I3,envmap_pars_vertex:F3,envmap_physical_pars_fragment:Z3,envmap_vertex:B3,fog_vertex:k3,fog_pars_vertex:H3,fog_fragment:G3,fog_pars_fragment:V3,gradientmap_pars_fragment:X3,lightmap_pars_fragment:j3,lights_lambert_fragment:Y3,lights_lambert_pars_fragment:q3,lights_pars_begin:W3,lights_toon_fragment:K3,lights_toon_pars_fragment:Q3,lights_phong_fragment:J3,lights_phong_pars_fragment:$3,lights_physical_fragment:ew,lights_physical_pars_fragment:tw,lights_fragment_begin:nw,lights_fragment_maps:iw,lights_fragment_end:aw,lightprobes_pars_fragment:rw,logdepthbuf_fragment:sw,logdepthbuf_pars_fragment:ow,logdepthbuf_pars_vertex:lw,logdepthbuf_vertex:cw,map_fragment:uw,map_pars_fragment:fw,map_particle_fragment:dw,map_particle_pars_fragment:hw,metalnessmap_fragment:pw,metalnessmap_pars_fragment:mw,morphinstance_vertex:gw,morphcolor_vertex:vw,morphnormal_vertex:xw,morphtarget_pars_vertex:_w,morphtarget_vertex:yw,normal_fragment_begin:Sw,normal_fragment_maps:bw,normal_pars_fragment:Mw,normal_pars_vertex:Ew,normal_vertex:Tw,normalmap_pars_fragment:Aw,clearcoat_normal_fragment_begin:ww,clearcoat_normal_fragment_maps:Cw,clearcoat_pars_fragment:Rw,iridescence_pars_fragment:Dw,opaque_fragment:Nw,packing:Uw,premultiplied_alpha_fragment:Lw,project_vertex:Ow,dithering_fragment:Pw,dithering_pars_fragment:zw,roughnessmap_fragment:Iw,roughnessmap_pars_fragment:Fw,shadowmap_pars_fragment:Bw,shadowmap_pars_vertex:kw,shadowmap_vertex:Hw,shadowmask_pars_fragment:Gw,skinbase_vertex:Vw,skinning_pars_vertex:Xw,skinning_vertex:jw,skinnormal_vertex:Yw,specularmap_fragment:qw,specularmap_pars_fragment:Ww,tonemapping_fragment:Zw,tonemapping_pars_fragment:Kw,transmission_fragment:Qw,transmission_pars_fragment:Jw,uv_pars_fragment:$w,uv_pars_vertex:eC,uv_vertex:tC,worldpos_vertex:nC,background_vert:iC,background_frag:aC,backgroundCube_vert:rC,backgroundCube_frag:sC,cube_vert:oC,cube_frag:lC,depth_vert:cC,depth_frag:uC,distance_vert:fC,distance_frag:dC,equirect_vert:hC,equirect_frag:pC,linedashed_vert:mC,linedashed_frag:gC,meshbasic_vert:vC,meshbasic_frag:xC,meshlambert_vert:_C,meshlambert_frag:yC,meshmatcap_vert:SC,meshmatcap_frag:bC,meshnormal_vert:MC,meshnormal_frag:EC,meshphong_vert:TC,meshphong_frag:AC,meshphysical_vert:wC,meshphysical_frag:CC,meshtoon_vert:RC,meshtoon_frag:DC,points_vert:NC,points_frag:UC,shadow_vert:LC,shadow_frag:OC,sprite_vert:PC,sprite_frag:zC},Je={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new he},probesMax:{value:new he},probesResolution:{value:new he}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Ia={basic:{uniforms:vi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:vi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:vi([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:vi([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:vi([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:vi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:vi([Je.points,Je.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:vi([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:vi([Je.common,Je.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:vi([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:vi([Je.sprite,Je.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:vi([Je.common,Je.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:vi([Je.lights,Je.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Ia.physical={uniforms:vi([Ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const bf={r:0,b:0,g:0},IC=new An,PS=new At;PS.set(-1,0,0,0,1,0,0,0,1);function FC(a,e,i,s,l,c){const f=new Zt(0);let h=l===!0?0:1,p,g,v=null,m=0,x=null;function _(F){let B=F.isScene===!0?F.background:null;if(B&&B.isTexture){const R=F.backgroundBlurriness>0;B=e.get(B,R)}return B}function M(F){let B=!1;const R=_(F);R===null?S(f,h):R&&R.isColor&&(S(R,1),B=!0);const I=a.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(a.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function w(F,B){const R=_(B);R&&(R.isCubeTexture||R.mapping===Wf)?(g===void 0&&(g=new ca(new Hs(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:ol(Ia.backgroundCube.uniforms),vertexShader:Ia.backgroundCube.vertexShader,fragmentShader:Ia.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=R,g.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(IC.makeRotationFromEuler(B.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(PS),g.material.toneMapped=Yt.getTransfer(R.colorSpace)!==an,(v!==R||m!==R.version||x!==a.toneMapping)&&(g.material.needsUpdate=!0,v=R,m=R.version,x=a.toneMapping),g.layers.enableAll(),F.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new ca(new Rc(2,2),new _i({name:"BackgroundMaterial",uniforms:ol(Ia.background.uniforms),vertexShader:Ia.background.vertexShader,fragmentShader:Ia.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=Yt.getTransfer(R.colorSpace)!==an,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||m!==R.version||x!==a.toneMapping)&&(p.material.needsUpdate=!0,v=R,m=R.version,x=a.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null))}function S(F,B){F.getRGB(bf,US(a)),i.buffers.color.setClear(bf.r,bf.g,bf.b,B,c)}function b(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(F,B=1){f.set(F),h=B,S(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(F){h=F,S(f,h)},render:M,addToRenderList:w,dispose:b}}function BC(a,e){const i=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,f=!1;function h(X,$,ie,K,Y){let N=!1;const L=m(X,K,ie,$);c!==L&&(c=L,g(c.object)),N=_(X,K,ie,Y),N&&M(X,K,ie,Y),Y!==null&&e.update(Y,a.ELEMENT_ARRAY_BUFFER),(N||f)&&(f=!1,R(X,$,ie,K),Y!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function p(){return a.createVertexArray()}function g(X){return a.bindVertexArray(X)}function v(X){return a.deleteVertexArray(X)}function m(X,$,ie,K){const Y=K.wireframe===!0;let N=s[$.id];N===void 0&&(N={},s[$.id]=N);const L=X.isInstancedMesh===!0?X.id:0;let q=N[L];q===void 0&&(q={},N[L]=q);let te=q[ie.id];te===void 0&&(te={},q[ie.id]=te);let Q=te[Y];return Q===void 0&&(Q=x(p()),te[Y]=Q),Q}function x(X){const $=[],ie=[],K=[];for(let Y=0;Y<i;Y++)$[Y]=0,ie[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:ie,attributeDivisors:K,object:X,attributes:{},index:null}}function _(X,$,ie,K){const Y=c.attributes,N=$.attributes;let L=0;const q=ie.getAttributes();for(const te in q)if(q[te].location>=0){const le=Y[te];let Re=N[te];if(Re===void 0&&(te==="instanceMatrix"&&X.instanceMatrix&&(Re=X.instanceMatrix),te==="instanceColor"&&X.instanceColor&&(Re=X.instanceColor)),le===void 0||le.attribute!==Re||Re&&le.data!==Re.data)return!0;L++}return c.attributesNum!==L||c.index!==K}function M(X,$,ie,K){const Y={},N=$.attributes;let L=0;const q=ie.getAttributes();for(const te in q)if(q[te].location>=0){let le=N[te];le===void 0&&(te==="instanceMatrix"&&X.instanceMatrix&&(le=X.instanceMatrix),te==="instanceColor"&&X.instanceColor&&(le=X.instanceColor));const Re={};Re.attribute=le,le&&le.data&&(Re.data=le.data),Y[te]=Re,L++}c.attributes=Y,c.attributesNum=L,c.index=K}function w(){const X=c.newAttributes;for(let $=0,ie=X.length;$<ie;$++)X[$]=0}function S(X){b(X,0)}function b(X,$){const ie=c.newAttributes,K=c.enabledAttributes,Y=c.attributeDivisors;ie[X]=1,K[X]===0&&(a.enableVertexAttribArray(X),K[X]=1),Y[X]!==$&&(a.vertexAttribDivisor(X,$),Y[X]=$)}function F(){const X=c.newAttributes,$=c.enabledAttributes;for(let ie=0,K=$.length;ie<K;ie++)$[ie]!==X[ie]&&(a.disableVertexAttribArray(ie),$[ie]=0)}function B(X,$,ie,K,Y,N,L){L===!0?a.vertexAttribIPointer(X,$,ie,Y,N):a.vertexAttribPointer(X,$,ie,K,Y,N)}function R(X,$,ie,K){w();const Y=K.attributes,N=ie.getAttributes(),L=$.defaultAttributeValues;for(const q in N){const te=N[q];if(te.location>=0){let Q=Y[q];if(Q===void 0&&(q==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),q==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),Q!==void 0){const le=Q.normalized,Re=Q.itemSize,Ie=e.get(Q);if(Ie===void 0)continue;const V=Ie.buffer,ue=Ie.type,Ue=Ie.bytesPerElement,J=ue===a.INT||ue===a.UNSIGNED_INT||Q.gpuType===E0;if(Q.isInterleavedBufferAttribute){const ce=Q.data,Ae=ce.stride,Oe=Q.offset;if(ce.isInstancedInterleavedBuffer){for(let xe=0;xe<te.locationSize;xe++)b(te.location+xe,ce.meshPerAttribute);X.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<te.locationSize;xe++)S(te.location+xe);a.bindBuffer(a.ARRAY_BUFFER,V);for(let xe=0;xe<te.locationSize;xe++)B(te.location+xe,Re/te.locationSize,ue,le,Ae*Ue,(Oe+Re/te.locationSize*xe)*Ue,J)}else{if(Q.isInstancedBufferAttribute){for(let ce=0;ce<te.locationSize;ce++)b(te.location+ce,Q.meshPerAttribute);X.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<te.locationSize;ce++)S(te.location+ce);a.bindBuffer(a.ARRAY_BUFFER,V);for(let ce=0;ce<te.locationSize;ce++)B(te.location+ce,Re/te.locationSize,ue,le,Re*Ue,Re/te.locationSize*ce*Ue,J)}}else if(L!==void 0){const le=L[q];if(le!==void 0)switch(le.length){case 2:a.vertexAttrib2fv(te.location,le);break;case 3:a.vertexAttrib3fv(te.location,le);break;case 4:a.vertexAttrib4fv(te.location,le);break;default:a.vertexAttrib1fv(te.location,le)}}}}F()}function I(){P();for(const X in s){const $=s[X];for(const ie in $){const K=$[ie];for(const Y in K){const N=K[Y];for(const L in N)v(N[L].object),delete N[L];delete K[Y]}}delete s[X]}}function z(X){if(s[X.id]===void 0)return;const $=s[X.id];for(const ie in $){const K=$[ie];for(const Y in K){const N=K[Y];for(const L in N)v(N[L].object),delete N[L];delete K[Y]}}delete s[X.id]}function O(X){for(const $ in s){const ie=s[$];for(const K in ie){const Y=ie[K];if(Y[X.id]===void 0)continue;const N=Y[X.id];for(const L in N)v(N[L].object),delete N[L];delete Y[X.id]}}}function E(X){for(const $ in s){const ie=s[$],K=X.isInstancedMesh===!0?X.id:0,Y=ie[K];if(Y!==void 0){for(const N in Y){const L=Y[N];for(const q in L)v(L[q].object),delete L[q];delete Y[N]}delete ie[K],Object.keys(ie).length===0&&delete s[$]}}}function P(){j(),f=!0,c!==l&&(c=l,g(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:P,resetDefaultState:j,dispose:I,releaseStatesOfGeometry:z,releaseStatesOfObject:E,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:S,disableUnusedAttributes:F}}function kC(a,e,i){let s;function l(p){s=p}function c(p,g){a.drawArrays(s,p,g),i.update(g,s,1)}function f(p,g,v){v!==0&&(a.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function h(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let x=0;for(let _=0;_<v;_++)x+=g[_];i.update(x,s,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h}function HC(a,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(O){return!(O!==Vi&&s.convert(O)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const E=O===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==oa&&O!==Sa&&!E&&s.convert(O)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function p(O){if(O==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(Et("WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&x===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const _=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),M=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=a.getParameter(a.MAX_TEXTURE_SIZE),S=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),b=a.getParameter(a.MAX_VERTEX_ATTRIBS),F=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),B=a.getParameter(a.MAX_VARYING_VECTORS),R=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=a.getParameter(a.MAX_SAMPLES),z=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:b,maxVertexUniforms:F,maxVaryings:B,maxFragmentUniforms:R,maxSamples:I,samples:z}}function GC(a){const e=this;let i=null,s=0,l=!1,c=!1;const f=new ur,h=new At,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const _=m.length!==0||x||s!==0||l;return l=x,s=m.length,_},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,x){i=v(m,x,0)},this.setState=function(m,x,_){const M=m.clippingPlanes,w=m.clipIntersection,S=m.clipShadows,b=a.get(m);if(!l||M===null||M.length===0||c&&!S)c?v(null):g();else{const F=c?0:s,B=F*4;let R=b.clippingState||null;p.value=R,R=v(M,x,B,_);for(let I=0;I!==B;++I)R[I]=i[I];b.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=F}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,x,_,M){const w=m!==null?m.length:0;let S=null;if(w!==0){if(S=p.value,M!==!0||S===null){const b=_+w*4,F=x.matrixWorldInverse;h.getNormalMatrix(F),(S===null||S.length<b)&&(S=new Float32Array(b));for(let B=0,R=_;B!==w;++B,R+=4)f.copy(m[B]).applyMatrix4(F,h),f.normal.toArray(S,R),S[R+3]=f.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}const Ko=4,VC=6,XC=20,jC=256,ac=new LS,Ky=new Zt;let rm=null,sm=0,om=0,lm=!1;const YC=new he,Ds=new he;class Qy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:f=256,position:h=YC}=c;rm=this._renderer.getRenderTarget(),sm=this._renderer.getActiveCubeFace(),om=this._renderer.getActiveMipmapLevel(),lm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$y(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(rm,sm,om),this._renderer.xr.enabled=lm,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Fs||e.mapping===il?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rm=this._renderer.getRenderTarget(),sm=this._renderer.getActiveCubeFace(),om=this._renderer.getActiveMipmapLevel(),lm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ga,format:Vi,colorSpace:al,depthBuffer:!1},l=Jy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jy(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=qC(c)),this._blurMaterial=ZC(c,e,i),this._ggxMaterial=WC(c,e,i)}return l}_compileMaterial(e){const i=new ca(new jn,e);this._renderer.compile(i,ac)}_sceneToCubeUV(e,i,s,l,c){const p=new sa(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,_=m.toneMapping;m.getClearColor(Ky),m.toneMapping=ka,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ca(new Hs,new MS({name:"PMREM.Background",side:Di,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,S=w.material;let b=!1;const F=e.background;F?F.isColor&&(S.color.copy(F),e.background=null,b=!0):(S.color.copy(Ky),b=!0);for(let B=0;B<6;B++){const R=B%3;R===0?(p.up.set(0,g[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[B],c.y,c.z)):R===1?(p.up.set(0,0,g[B]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[B],c.z)):(p.up.set(0,g[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[B]));const I=this._cubeSize;Xo(l,R*I,B>2?I:0,I,I),m.setRenderTarget(l),b&&m.render(w,p),m.render(e,p)}m.toneMapping=_,m.autoClear=x,e.background=F}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Fs||e.mapping===il;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=e1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$y());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Xo(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,ac)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,h=this._lodMeshes[s];h.material=f;const p=f.uniforms,g=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(g*g-v*v),x=g*1.25,_=m*x,{_lodMax:M}=this,w=this._sizeLods[s],S=3*w*(s>M-Ko?s-M+Ko:0),b=4*(this._cubeSize-w);p.envMap.value=e.texture,p.roughness.value=_,p.mipInt.value=M-i,Xo(c,S,b,3*w,2*w),l.setRenderTarget(c),l.render(h,ac),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=M-s,Xo(e,S,b,3*w,2*w),l.setRenderTarget(e),l.render(h,ac)}_blur(e,i,s,l){const c=this._pingPongRenderTarget,f=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(e,c,i,s,f),this._blurPass(c,e,s,s,f)}_blurPass(e,i,s,l,c){const f=this._renderer,h=this._blurMaterial,p=this._lodMeshes[l];p.material=h;const g=h.uniforms;g.envMap.value=e.texture,g.sigma.value=c,g.mipInt.value=this._lodMax-s;const v=this._sizeLods[l],m=3*v*(l>this._lodMax-Ko?l-this._lodMax+Ko:0),x=4*(this._cubeSize-v);Xo(i,m,x,3*v,2*v),f.setRenderTarget(i),f.render(p,ac)}}function qC(a){const e=[],i=[];let s=a;const l=a-Ko+1+VC;for(let c=0;c<l;c++){const f=Math.pow(2,s);e.push(f);const h=1/(f-2),p=-h,g=1+h,v=[p,p,g,p,g,g,p,p,g,g,p,g],m=6,x=6,_=3,M=new Float32Array(_*x*m),w=new Float32Array(_*x*m);for(let b=0;b<m;b++){const F=b%3*2/3-1,B=b>2?0:-1,R=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];M.set(R,_*x*b);for(let I=0;I<x;I++){const z=v[I*2]*2-1,O=v[I*2+1]*2-1;b===0?Ds.set(1,O,z):b===1?Ds.set(-z,1,-O):b===2?Ds.set(-z,O,1):b===3?Ds.set(-1,O,-z):b===4?Ds.set(-z,-1,O):Ds.set(z,O,-1),Ds.toArray(w,(b*x+I)*_)}}const S=new jn;S.setAttribute("position",new li(M,_)),S.setAttribute("outputDirection",new li(w,_)),i.push(new ca(S,null)),s>Ko&&s--}return{lodMeshes:i,sizeLods:e}}function Jy(a,e,i){const s=new Xn(a,e,i);return s.texture.mapping=Wf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Xo(a,e,i,s,l){a.viewport.set(e,i,s,l),a.scissor.set(e,i,s,l)}function WC(a,e,i){return new _i({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:jC,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Kf(),fragmentShader:`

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

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ZC(a,e,i){return new _i({name:"SphericalGaussianBlur",defines:{SAMPLES:XC,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Kf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function $y(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function e1(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Kf(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class zS extends Xn{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new TS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Hs(5,5,5),c=new _i({name:"CubemapFromEquirect",uniforms:ol(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Di,blending:ji});c.uniforms.tEquirect.value=i;const f=new ca(l,c),h=i.minFilter;return i.minFilter===Us&&(i.minFilter=Vn),new QA(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,s,l);e.setRenderTarget(c)}}function KC(a){let e=new WeakMap,i=new WeakMap,s=null;function l(x,_=!1){return x==null?null:_?f(x):c(x)}function c(x){if(x&&x.isTexture){const _=x.mapping;if(_===Pp||_===zp)if(e.has(x)){const M=e.get(x).texture;return h(M,x.mapping)}else{const M=x.image;if(M&&M.height>0){const w=new zS(M.height);return w.fromEquirectangularTexture(a,x),e.set(x,w),x.addEventListener("dispose",g),h(w.texture,x.mapping)}else return null}}return x}function f(x){if(x&&x.isTexture){const _=x.mapping,M=_===Pp||_===zp,w=_===Fs||_===il;if(M||w){let S=i.get(x);const b=S!==void 0?S.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==b)return s===null&&(s=new Qy(a)),S=M?s.fromEquirectangular(x,S):s.fromCubemap(x,S),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),S.texture;if(S!==void 0)return S.texture;{const F=x.image;return M&&F&&F.height>0||w&&F&&p(F)?(s===null&&(s=new Qy(a)),S=M?s.fromEquirectangular(x):s.fromCubemap(x),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),x.addEventListener("dispose",v),S.texture):null}}}return x}function h(x,_){return _===Pp?x.mapping=Fs:_===zp&&(x.mapping=il),x}function p(x){let _=0;const M=6;for(let w=0;w<M;w++)x[w]!==void 0&&_++;return _===M}function g(x){const _=x.target;_.removeEventListener("dispose",g);const M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function v(x){const _=x.target;_.removeEventListener("dispose",v);const M=i.get(_);M!==void 0&&(i.delete(_),M.dispose())}function m(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:m}}function QC(a){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=a.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Jo("WebGLRenderer: "+s+" extension not supported."),l}}}function JC(a,e,i,s){const l={},c=new WeakMap;function f(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",f),delete l[x.id];const _=c.get(x);_&&(e.remove(_),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(m,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const _ in x)e.update(x[_],a.ARRAY_BUFFER)}function g(m){const x=[],_=m.index,M=m.attributes.position;let w=0;if(M===void 0)return;if(_!==null){const F=_.array;w=_.version;for(let B=0,R=F.length;B<R;B+=3){const I=F[B+0],z=F[B+1],O=F[B+2];x.push(I,z,z,O,O,I)}}else{const F=M.array;w=M.version;for(let B=0,R=F.length/3-1;B<R;B+=3){const I=B+0,z=B+1,O=B+2;x.push(I,z,z,O,O,I)}}const S=new(M.count>=65535?SS:yS)(x,1);S.version=w;const b=c.get(m);b&&e.remove(b),c.set(m,S)}function v(m){const x=c.get(m);if(x){const _=m.index;_!==null&&x.version<_.version&&g(m)}else g(m);return c.get(m)}return{get:h,update:p,getWireframeAttribute:v}}function $C(a,e,i){let s;function l(m){s=m}let c,f;function h(m){c=m.type,f=m.bytesPerElement}function p(m,x){a.drawElements(s,x,c,m*f),i.update(x,s,1)}function g(m,x,_){_!==0&&(a.drawElementsInstanced(s,x,c,m*f,_),i.update(x,s,_))}function v(m,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,c,m,0,_);let w=0;for(let S=0;S<_;S++)w+=x[S];i.update(w,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=v}function eR(a){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,h){switch(i.calls++,f){case a.TRIANGLES:i.triangles+=h*(c/3);break;case a.LINES:i.lines+=h*(c/2);break;case a.LINE_STRIP:i.lines+=h*(c-1);break;case a.LINE_LOOP:i.lines+=h*c;break;case a.POINTS:i.points+=h*c;break;default:Wt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function tR(a,e,i){const s=new WeakMap,l=new zt;function c(f,h,p){const g=f.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==m){let P=function(){O.dispose(),s.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();const _=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let B=0;_===!0&&(B=1),M===!0&&(B=2),w===!0&&(B=3);let R=h.attributes.position.count*B,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const z=new Float32Array(R*I*4*m),O=new xS(z,R,I,m);O.type=Sa,O.needsUpdate=!0;const E=B*4;for(let j=0;j<m;j++){const X=S[j],$=b[j],ie=F[j],K=R*I*4*j;for(let Y=0;Y<X.count;Y++){const N=Y*E;_===!0&&(l.fromBufferAttribute(X,Y),z[K+N+0]=l.x,z[K+N+1]=l.y,z[K+N+2]=l.z,z[K+N+3]=0),M===!0&&(l.fromBufferAttribute($,Y),z[K+N+4]=l.x,z[K+N+5]=l.y,z[K+N+6]=l.z,z[K+N+7]=0),w===!0&&(l.fromBufferAttribute(ie,Y),z[K+N+8]=l.x,z[K+N+9]=l.y,z[K+N+10]=l.z,z[K+N+11]=ie.itemSize===4?l.w:1)}}x={count:m,texture:O,size:new vt(R,I)},s.set(h,x),h.addEventListener("dispose",P)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",f.morphTexture,i);else{let _=0;for(let w=0;w<g.length;w++)_+=g[w];const M=h.morphTargetsRelative?1:1-_;p.getUniforms().setValue(a,"morphTargetBaseInfluence",M),p.getUniforms().setValue(a,"morphTargetInfluences",g)}p.getUniforms().setValue(a,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(a,"morphTargetsTextureSize",x.size)}return{update:c}}function nR(a,e,i,s,l){let c=new WeakMap;function f(g){const v=l.render.frame,m=g.geometry,x=e.get(g,m);if(c.get(x)!==v&&(e.update(x),c.set(x,v)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),c.get(g)!==v&&(i.update(g.instanceMatrix,a.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,a.ARRAY_BUFFER),c.set(g,v))),g.isSkinnedMesh){const _=g.skeleton;c.get(_)!==v&&(_.update(),c.set(_,v))}return x}function h(){c=new WeakMap}function p(g){const v=g.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:h}}const iR={[eS]:"LINEAR_TONE_MAPPING",[tS]:"REINHARD_TONE_MAPPING",[nS]:"CINEON_TONE_MAPPING",[iS]:"ACES_FILMIC_TONE_MAPPING",[rS]:"AGX_TONE_MAPPING",[sS]:"NEUTRAL_TONE_MAPPING",[aS]:"CUSTOM_TONE_MAPPING"};function aR(a,e,i,s,l,c){const f=new Xn(e,i,{type:a,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null;const g=new jn;g.setAttribute("position",new pn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new pn([0,2,0,0,2,0],2));const v=new WA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ca(g,v),x=new LS(-1,1,1,-1,0,1);let _=null,M=null,w=!1,S,b=null,F=[],B=!1;this.setSize=function(R,I){f.setSize(R,I),h!==null&&h.setSize(R,I),p!==null&&p.setSize(R,I);for(let z=0;z<F.length;z++){const O=F[z];O.setSize&&O.setSize(R,I)}},this.setEffects=function(R){F=R,B=F.length>0&&F[0].isRenderPass===!0;const I=f.width,z=f.height;F.length>0&&h===null&&(h=new Xn(I,z,{type:Ga,depthBuffer:!1,stencilBuffer:!1}),p=new Xn(I,z,{type:Ga,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<F.length;O++){const E=F[O];E.setSize&&E.setSize(I,z)}},this.begin=function(R,I){if(w||R.toneMapping===ka&&F.length===0)return!1;if(b=I,I!==null){const z=I.width,O=I.height;(f.width!==z||f.height!==O)&&this.setSize(z,O)}return B===!1&&R.setRenderTarget(f),S=R.toneMapping,R.toneMapping=ka,!0},this.hasRenderPass=function(){return B},this.end=function(R,I){R.toneMapping=S,w=!0;let z=f,O=h;for(let E=0;E<F.length;E++){const P=F[E];P.enabled!==!1&&(P.render(R,O,z,I),P.needsSwap!==!1&&(z=O,O=O===h?p:h))}if(_!==R.outputColorSpace||M!==R.toneMapping){_=R.outputColorSpace,M=R.toneMapping,v.defines={},Yt.getTransfer(_)===an&&(v.defines.SRGB_TRANSFER="");const E=iR[M];E&&(v.defines[E]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=z.texture,R.setRenderTarget(b),R.render(m,x),b=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){f.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),v.dispose()}}const IS=new xi,c0=new Ec(1,1),FS=new xS,BS=new cA,kS=new TS,t1=[],n1=[],i1=new Float32Array(16),a1=new Float32Array(9),r1=new Float32Array(4);function ll(a,e,i){const s=a[0];if(s<=0||s>0)return a;const l=e*i;let c=t1[l];if(c===void 0&&(c=new Float32Array(l),t1[l]=c),e!==0){s.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,a[f].toArray(c,h)}return c}function On(a,e){if(a.length!==e.length)return!1;for(let i=0,s=a.length;i<s;i++)if(a[i]!==e[i])return!1;return!0}function Pn(a,e){for(let i=0,s=e.length;i<s;i++)a[i]=e[i]}function Qf(a,e){let i=n1[e];i===void 0&&(i=new Int32Array(e),n1[e]=i);for(let s=0;s!==e;++s)i[s]=a.allocateTextureUnit();return i}function rR(a,e){const i=this.cache;i[0]!==e&&(a.uniform1f(this.addr,e),i[0]=e)}function sR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(On(i,e))return;a.uniform2fv(this.addr,e),Pn(i,e)}}function oR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(On(i,e))return;a.uniform3fv(this.addr,e),Pn(i,e)}}function lR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(On(i,e))return;a.uniform4fv(this.addr,e),Pn(i,e)}}function cR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(On(i,e))return;a.uniformMatrix2fv(this.addr,!1,e),Pn(i,e)}else{if(On(i,s))return;r1.set(s),a.uniformMatrix2fv(this.addr,!1,r1),Pn(i,s)}}function uR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(On(i,e))return;a.uniformMatrix3fv(this.addr,!1,e),Pn(i,e)}else{if(On(i,s))return;a1.set(s),a.uniformMatrix3fv(this.addr,!1,a1),Pn(i,s)}}function fR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(On(i,e))return;a.uniformMatrix4fv(this.addr,!1,e),Pn(i,e)}else{if(On(i,s))return;i1.set(s),a.uniformMatrix4fv(this.addr,!1,i1),Pn(i,s)}}function dR(a,e){const i=this.cache;i[0]!==e&&(a.uniform1i(this.addr,e),i[0]=e)}function hR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(On(i,e))return;a.uniform2iv(this.addr,e),Pn(i,e)}}function pR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(On(i,e))return;a.uniform3iv(this.addr,e),Pn(i,e)}}function mR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(On(i,e))return;a.uniform4iv(this.addr,e),Pn(i,e)}}function gR(a,e){const i=this.cache;i[0]!==e&&(a.uniform1ui(this.addr,e),i[0]=e)}function vR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(On(i,e))return;a.uniform2uiv(this.addr,e),Pn(i,e)}}function xR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(On(i,e))return;a.uniform3uiv(this.addr,e),Pn(i,e)}}function _R(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(On(i,e))return;a.uniform4uiv(this.addr,e),Pn(i,e)}}function yR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(c0.compareFunction=i.isReversedDepthBuffer()?N0:D0,c=c0):c=IS,i.setTexture2D(e||c,l)}function SR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||BS,l)}function bR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||kS,l)}function MR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||FS,l)}function ER(a){switch(a){case 5126:return rR;case 35664:return sR;case 35665:return oR;case 35666:return lR;case 35674:return cR;case 35675:return uR;case 35676:return fR;case 5124:case 35670:return dR;case 35667:case 35671:return hR;case 35668:case 35672:return pR;case 35669:case 35673:return mR;case 5125:return gR;case 36294:return vR;case 36295:return xR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return yR;case 35679:case 36299:case 36307:return SR;case 35680:case 36300:case 36308:case 36293:return bR;case 36289:case 36303:case 36311:case 36292:return MR}}function TR(a,e){a.uniform1fv(this.addr,e)}function AR(a,e){const i=ll(e,this.size,2);a.uniform2fv(this.addr,i)}function wR(a,e){const i=ll(e,this.size,3);a.uniform3fv(this.addr,i)}function CR(a,e){const i=ll(e,this.size,4);a.uniform4fv(this.addr,i)}function RR(a,e){const i=ll(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,i)}function DR(a,e){const i=ll(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,i)}function NR(a,e){const i=ll(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,i)}function UR(a,e){a.uniform1iv(this.addr,e)}function LR(a,e){a.uniform2iv(this.addr,e)}function OR(a,e){a.uniform3iv(this.addr,e)}function PR(a,e){a.uniform4iv(this.addr,e)}function zR(a,e){a.uniform1uiv(this.addr,e)}function IR(a,e){a.uniform2uiv(this.addr,e)}function FR(a,e){a.uniform3uiv(this.addr,e)}function BR(a,e){a.uniform4uiv(this.addr,e)}function kR(a,e,i){const s=this.cache,l=e.length,c=Qf(i,l);On(s,c)||(a.uniform1iv(this.addr,c),Pn(s,c));let f;this.type===a.SAMPLER_2D_SHADOW?f=c0:f=IS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||f,c[h])}function HR(a,e,i){const s=this.cache,l=e.length,c=Qf(i,l);On(s,c)||(a.uniform1iv(this.addr,c),Pn(s,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||BS,c[f])}function GR(a,e,i){const s=this.cache,l=e.length,c=Qf(i,l);On(s,c)||(a.uniform1iv(this.addr,c),Pn(s,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||kS,c[f])}function VR(a,e,i){const s=this.cache,l=e.length,c=Qf(i,l);On(s,c)||(a.uniform1iv(this.addr,c),Pn(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||FS,c[f])}function XR(a){switch(a){case 5126:return TR;case 35664:return AR;case 35665:return wR;case 35666:return CR;case 35674:return RR;case 35675:return DR;case 35676:return NR;case 5124:case 35670:return UR;case 35667:case 35671:return LR;case 35668:case 35672:return OR;case 35669:case 35673:return PR;case 5125:return zR;case 36294:return IR;case 36295:return FR;case 36296:return BR;case 35678:case 36198:case 36298:case 36306:case 35682:return kR;case 35679:case 36299:case 36307:return HR;case 35680:case 36300:case 36308:case 36293:return GR;case 36289:case 36303:case 36311:case 36292:return VR}}class jR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=ER(i.type)}}class YR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=XR(i.type)}}class qR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const cm=/(\w+)(\])?(\[|\.)?/g;function s1(a,e){a.seq.push(e),a.map[e.id]=e}function WR(a,e,i){const s=a.name,l=s.length;for(cm.lastIndex=0;;){const c=cm.exec(s),f=cm.lastIndex;let h=c[1];const p=c[2]==="]",g=c[3];if(p&&(h=h|0),g===void 0||g==="["&&f+2===l){s1(i,g===void 0?new jR(h,a,e):new YR(h,a,e));break}else{let m=i.map[h];m===void 0&&(m=new qR(h),s1(i,m)),i=m}}}class Of{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const h=e.getActiveUniform(i,f),p=e.getUniformLocation(i,h.name);WR(h,p,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&s.push(f)}return s}}function o1(a,e,i){const s=a.createShader(e);return a.shaderSource(s,i),a.compileShader(s),s}const ZR=37297;let KR=0;function QR(a,e){const i=a.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;s.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return s.join(`
`)}const l1=new At;function JR(a){Yt._getMatrix(l1,Yt.workingColorSpace,a);const e=`mat3( ${l1.elements.map(i=>i.toFixed(4))} )`;switch(Yt.getTransfer(a)){case Bf:return[e,"LinearTransferOETF"];case an:return[e,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function c1(a,e,i){const s=a.getShaderParameter(e,a.COMPILE_STATUS),c=(a.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+QR(a.getShaderSource(e),h)}else return c}function $R(a,e){const i=JR(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const eD={[eS]:"Linear",[tS]:"Reinhard",[nS]:"Cineon",[iS]:"ACESFilmic",[rS]:"AgX",[sS]:"Neutral",[aS]:"Custom"};function tD(a,e){const i=eD[e];return i===void 0?(Et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mf=new he;function nD(){Yt.getLuminanceCoefficients(Mf);const a=Mf.x.toFixed(4),e=Mf.y.toFixed(4),i=Mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iD(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function aD(a){const e=[];for(const i in a){const s=a[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function rD(a,e){const i={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(e,l),f=c.name;let h=1;c.type===a.FLOAT_MAT2&&(h=2),c.type===a.FLOAT_MAT3&&(h=3),c.type===a.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:a.getAttribLocation(e,f),locationSize:h}}return i}function fc(a){return a!==""}function u1(a,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f1(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sD=/^[ \t]*#include +<([\w\d./]+)>/gm;function u0(a){return a.replace(sD,lD)}const oD=new Map;function lD(a,e){let i=Dt[e];if(i===void 0){const s=oD.get(e);if(s!==void 0)i=Dt[s],Et('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return u0(i)}const cD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d1(a){return a.replace(cD,uD)}function uD(a,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function h1(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const fD={[Rf]:"SHADOWMAP_TYPE_PCF",[cc]:"SHADOWMAP_TYPE_VSM"};function dD(a){return fD[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hD={[Fs]:"ENVMAP_TYPE_CUBE",[il]:"ENVMAP_TYPE_CUBE",[Wf]:"ENVMAP_TYPE_CUBE_UV"};function pD(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":hD[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const mD={[il]:"ENVMAP_MODE_REFRACTION"};function gD(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":mD[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vD={[$1]:"ENVMAP_BLENDING_MULTIPLY",[A2]:"ENVMAP_BLENDING_MIX",[w2]:"ENVMAP_BLENDING_ADD"};function xD(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":vD[a.combine]||"ENVMAP_BLENDING_NONE"}function _D(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function yD(a,e,i,s){const l=a.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=dD(i),g=pD(i),v=gD(i),m=xD(i),x=_D(i),_=iD(i),M=aD(c),w=l.createProgram();let S,b,F=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(fc).join(`
`),S.length>0&&(S+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(fc).join(`
`),b.length>0&&(b+=`
`)):(S=[h1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),b=[h1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ka?"#define TONE_MAPPING":"",i.toneMapping!==ka?Dt.tonemapping_pars_fragment:"",i.toneMapping!==ka?tD("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,$R("linearToOutputTexel",i.outputColorSpace),nD(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(fc).join(`
`)),f=u0(f),f=u1(f,i),f=f1(f,i),h=u0(h),h=u1(h,i),h=f1(h,i),f=d1(f),h=d1(h),i.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,S=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,b=["#define varying in",i.glslVersion===by?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===by?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const B=F+S+f,R=F+b+h,I=o1(l,l.VERTEX_SHADER,B),z=o1(l,l.FRAGMENT_SHADER,R);l.attachShader(w,I),l.attachShader(w,z),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(X){if(a.debug.checkShaderErrors){const $=l.getProgramInfoLog(w)||"",ie=l.getShaderInfoLog(I)||"",K=l.getShaderInfoLog(z)||"",Y=$.trim(),N=ie.trim(),L=K.trim();let q=!0,te=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,w,I,z);else{const Q=c1(l,I,"vertex"),le=c1(l,z,"fragment");Wt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+Y+`
`+Q+`
`+le)}else Y!==""?Et("WebGLProgram: Program Info Log:",Y):(N===""||L==="")&&(te=!1);te&&(X.diagnostics={runnable:q,programLog:Y,vertexShader:{log:N,prefix:S},fragmentShader:{log:L,prefix:b}})}l.deleteShader(I),l.deleteShader(z),E=new Of(l,w),P=rD(l,w)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let j=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=l.getProgramParameter(w,ZR)),j},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=KR++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=z,this}let SD=0;class bD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new MD(e),i.set(e,s)),s}}class MD{constructor(e){this.id=SD++,this.code=e,this.usedTimes=0}}function ED(a){return a===Bs||a===If||a===Ff}function TD(a,e,i,s,l,c){const f=new O0,h=new bD,p=new Set,g=[],v=new Map,m=s.logarithmicDepthBuffer;let x=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return p.add(E),E===0?"uv":`uv${E}`}function w(E,P,j,X,$,ie){const K=X.fog,Y=$.geometry,N=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,L=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,q=e.get(E.envMap||N,L),te=q&&q.mapping===Wf?q.image.height:null,Q=_[E.type];E.precision!==null&&(x=s.getMaxPrecision(E.precision),x!==E.precision&&Et("WebGLProgram.getParameters:",E.precision,"not supported, using",x,"instead."));const le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Re=le!==void 0?le.length:0;let Ie=0;Y.morphAttributes.position!==void 0&&(Ie=1),Y.morphAttributes.normal!==void 0&&(Ie=2),Y.morphAttributes.color!==void 0&&(Ie=3);let V,ue,Ue,J;if(Q){const Ot=Ia[Q];V=Ot.vertexShader,ue=Ot.fragmentShader}else{V=E.vertexShader,ue=E.fragmentShader;const Ot=h.getVertexShaderStage(E),bt=h.getFragmentShaderStage(E);h.update(E,Ot,bt),Ue=Ot.id,J=bt.id}const ce=a.getRenderTarget(),Ae=a.state.buffers.depth.getReversed(),Oe=$.isInstancedMesh===!0,xe=$.isBatchedMesh===!0,we=!!E.map,ut=!!E.matcap,lt=!!q,xt=!!E.aoMap,yt=!!E.lightMap,ct=!!E.bumpMap&&E.wireframe===!1,ot=!!E.normalMap,Nt=!!E.displacementMap,Me=!!E.emissiveMap,Xe=!!E.metalnessMap,mt=!!E.roughnessMap,W=E.anisotropy>0,ft=E.clearcoat>0,nt=E.dispersion>0,k=E.retroreflectivity>0,T=E.iridescence>0,ee=E.sheen>0,se=E.transmission>0,Ee=W&&!!E.anisotropyMap,Pe=ft&&!!E.clearcoatMap,ze=ft&&!!E.clearcoatNormalMap,_e=ft&&!!E.clearcoatRoughnessMap,Te=T&&!!E.iridescenceMap,Ve=T&&!!E.iridescenceThicknessMap,et=ee&&!!E.sheenColorMap,He=ee&&!!E.sheenRoughnessMap,Fe=!!E.specularMap,je=!!E.specularColorMap,dt=!!E.specularIntensityMap,St=se&&!!E.transmissionMap,re=se&&!!E.thicknessMap,Ge=!!E.gradientMap,G=!!E.alphaMap,ke=E.alphaTest>0,qe=!!E.alphaHash,Le=!!E.extensions;let rt=ka;E.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(rt=a.toneMapping);const We={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:V,fragmentShader:ue,defines:E.defines,customVertexShaderID:Ue,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:x,batching:xe,batchingColor:xe&&$._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&$.instanceColor!==null,instancingMorph:Oe&&$.morphTexture!==null,outputColorSpace:ce===null?a.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:ut,envMap:lt,envMapMode:lt&&q.mapping,envMapCubeUVHeight:te,aoMap:xt,lightMap:yt,bumpMap:ct,normalMap:ot,displacementMap:Nt,emissiveMap:Me,normalMapObjectSpace:ot&&E.normalMapType===D2,normalMapTangentSpace:ot&&E.normalMapType===Sy,packedNormalMap:ot&&E.normalMapType===Sy&&ED(E.normalMap.format),metalnessMap:Xe,roughnessMap:mt,anisotropy:W,anisotropyMap:Ee,clearcoat:ft,clearcoatMap:Pe,clearcoatNormalMap:ze,clearcoatRoughnessMap:_e,dispersion:nt,retroreflection:k,iridescence:T,iridescenceMap:Te,iridescenceThicknessMap:Ve,sheen:ee,sheenColorMap:et,sheenRoughnessMap:He,specularMap:Fe,specularColorMap:je,specularIntensityMap:dt,transmission:se,transmissionMap:St,thicknessMap:re,gradientMap:Ge,opaque:E.transparent===!1&&E.blending===mc&&E.alphaToCoverage===!1,alphaMap:G,alphaTest:ke,alphaHash:qe,combine:E.combine,mapUv:we&&M(E.map.channel),aoMapUv:xt&&M(E.aoMap.channel),lightMapUv:yt&&M(E.lightMap.channel),bumpMapUv:ct&&M(E.bumpMap.channel),normalMapUv:ot&&M(E.normalMap.channel),displacementMapUv:Nt&&M(E.displacementMap.channel),emissiveMapUv:Me&&M(E.emissiveMap.channel),metalnessMapUv:Xe&&M(E.metalnessMap.channel),roughnessMapUv:mt&&M(E.roughnessMap.channel),anisotropyMapUv:Ee&&M(E.anisotropyMap.channel),clearcoatMapUv:Pe&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:ze&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:et&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&M(E.sheenRoughnessMap.channel),specularMapUv:Fe&&M(E.specularMap.channel),specularColorMapUv:je&&M(E.specularColorMap.channel),specularIntensityMapUv:dt&&M(E.specularIntensityMap.channel),transmissionMapUv:St&&M(E.transmissionMap.channel),thicknessMapUv:re&&M(E.thicknessMap.channel),alphaMapUv:G&&M(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ot||W),vertexNormals:!!Y.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Y.attributes.uv&&(we||G),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Y.attributes.normal===void 0&&ot===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Ie,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:ie.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&j.length>0,shadowMapType:a.shadowMap.type,toneMapping:rt,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&Yt.getTransfer(E.map.colorSpace)===an,decodeVideoTextureEmissive:Me&&E.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(E.emissiveMap.colorSpace)===an,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_a,flipSided:E.side===Di,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=p.has(1),We.vertexUv2s=p.has(2),We.vertexUv3s=p.has(3),p.clear(),We}function S(E){const P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(const j in E.defines)P.push(j),P.push(E.defines[j]);return E.isRawShaderMaterial===!1&&(b(P,E),F(P,E),P.push(a.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function b(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapCubeUVHeight),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.morphAttributeCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function F(E,P){f.disableAll(),P.instancing&&f.enable(0),P.instancingColor&&f.enable(1),P.instancingMorph&&f.enable(2),P.matcap&&f.enable(3),P.envMap&&f.enable(4),P.normalMapObjectSpace&&f.enable(5),P.normalMapTangentSpace&&f.enable(6),P.clearcoat&&f.enable(7),P.iridescence&&f.enable(8),P.alphaTest&&f.enable(9),P.vertexColors&&f.enable(10),P.vertexAlphas&&f.enable(11),P.vertexUv1s&&f.enable(12),P.vertexUv2s&&f.enable(13),P.vertexUv3s&&f.enable(14),P.vertexTangents&&f.enable(15),P.anisotropy&&f.enable(16),P.alphaHash&&f.enable(17),P.batching&&f.enable(18),P.dispersion&&f.enable(19),P.retroreflection&&f.enable(24),P.batchingColor&&f.enable(20),P.gradientMap&&f.enable(21),P.packedNormalMap&&f.enable(22),P.vertexNormals&&f.enable(23),E.push(f.mask),f.disableAll(),P.fog&&f.enable(0),P.useFog&&f.enable(1),P.flatShading&&f.enable(2),P.logarithmicDepthBuffer&&f.enable(3),P.reversedDepthBuffer&&f.enable(4),P.skinning&&f.enable(5),P.morphTargets&&f.enable(6),P.morphNormals&&f.enable(7),P.morphColors&&f.enable(8),P.premultipliedAlpha&&f.enable(9),P.shadowMapEnabled&&f.enable(10),P.doubleSided&&f.enable(11),P.flipSided&&f.enable(12),P.useDepthPacking&&f.enable(13),P.dithering&&f.enable(14),P.transmission&&f.enable(15),P.sheen&&f.enable(16),P.opaque&&f.enable(17),P.pointsUvs&&f.enable(18),P.decodeVideoTexture&&f.enable(19),P.decodeVideoTextureEmissive&&f.enable(20),P.alphaToCoverage&&f.enable(21),P.numLightProbeGrids>0&&f.enable(22),P.hasPositionAttribute&&f.enable(23),E.push(f.mask)}function B(E){const P=_[E.type];let j;if(P){const X=Ia[P];j=jA.clone(X.uniforms)}else j=E.uniforms;return j}function R(E,P){let j=v.get(P);return j!==void 0?++j.usedTimes:(j=new yD(a,P,E,l),g.push(j),v.set(P,j)),j}function I(E){if(--E.usedTimes===0){const P=g.indexOf(E);g[P]=g[g.length-1],g.pop(),v.delete(E.cacheKey),E.destroy()}}function z(E){h.remove(E)}function O(){h.dispose()}return{getParameters:w,getProgramCacheKey:S,getUniforms:B,acquireProgram:R,releaseProgram:I,releaseShaderCache:z,programs:g,dispose:O}}function AD(){let a=new WeakMap;function e(f){return a.has(f)}function i(f){let h=a.get(f);return h===void 0&&(h={},a.set(f,h)),h}function s(f){a.delete(f)}function l(f,h,p){a.get(f)[h]=p}function c(){a=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function wD(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function p1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function m1(){const a=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function f(x){let _=0;return x.isInstancedMesh&&(_+=2),x.isSkinnedMesh&&(_+=1),_}function h(x,_,M,w,S,b){let F=a[e];return F===void 0?(F={id:x.id,object:x,geometry:_,material:M,materialVariant:f(x),groupOrder:w,renderOrder:x.renderOrder,z:S,group:b},a[e]=F):(F.id=x.id,F.object=x,F.geometry=_,F.material=M,F.materialVariant=f(x),F.groupOrder=w,F.renderOrder=x.renderOrder,F.z=S,F.group=b),e++,F}function p(x,_,M,w,S,b,F){F.reversedDepth===!0&&(S=-S);const B=h(x,_,M,w,S,b);M.transmission>0?s.push(B):M.transparent===!0?l.push(B):i.push(B)}function g(x,_,M,w,S,b){const F=h(x,_,M,w,S,b);M.transmission>0?s.unshift(F):M.transparent===!0?l.unshift(F):i.unshift(F)}function v(x,_){i.length>1&&i.sort(x||wD),s.length>1&&s.sort(_||p1),l.length>1&&l.sort(_||p1)}function m(){for(let x=e,_=a.length;x<_;x++){const M=a[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:g,finish:m,sort:v}}function CD(){let a=new WeakMap;function e(s,l){const c=a.get(s);let f;return c===void 0?(f=new m1,a.set(s,[f])):l>=c.length?(f=new m1,c.push(f)):f=c[l],f}function i(){a=new WeakMap}return{get:e,dispose:i}}function RD(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new he,color:new Zt};break;case"SpotLight":i={position:new he,direction:new he,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new he,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new he,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":i={color:new Zt,position:new he,halfWidth:new he,halfHeight:new he};break}return a[e.id]=i,i}}}function DD(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=i,i}}}let ND=0;function UD(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function LD(a){const e=new RD,i=DD(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new he);const l=new he,c=new An,f=new An;function h(g){let v=0,m=0,x=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let _=0,M=0,w=0,S=0,b=0,F=0,B=0,R=0,I=0,z=0,O=0,E=0,P=0,j=0;g.sort(UD);for(let $=0,ie=g.length;$<ie;$++){const K=g[$],Y=K.color,N=K.intensity,L=K.distance;let q=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===Bs?q=K.shadow.map.texture:q=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)v+=Y.r*N,m+=Y.g*N,x+=Y.b*N;else if(K.isLightProbe){for(let te=0;te<9;te++)s.probe[te].addScaledVector(K.sh.coefficients[te],N);j++}else if(K.isSunLight){const te=e.get(K);if(te.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){const Q=K.shadow,le=i.get(K);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),s.sunShadow[M]=le,s.sunShadowMap[M]=q;const Re=Q.getViewportCount();for(let Ie=0;Ie<Re;Ie++)s.sunShadowMatrix[w+Ie]=Q.getMatrix(Ie),s.sunShadowCascade[w+Ie]=Q._cascadeData[Ie];w+=Re,M++}s.sun[_]=te,_++}else if(K.isDirectionalLight){const te=e.get(K);if(te.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){const Q=K.shadow,le=i.get(K);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,s.directionalShadow[S]=le,s.directionalShadowMap[S]=q,s.directionalShadowMatrix[S]=K.shadow.matrix,I++}s.directional[S]=te,S++}else if(K.isSpotLight){const te=e.get(K);te.position.setFromMatrixPosition(K.matrixWorld),te.color.copy(Y).multiplyScalar(N),te.distance=L,te.coneCos=Math.cos(K.angle),te.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),te.decay=K.decay,s.spot[F]=te;const Q=K.shadow;if(K.map&&(s.spotLightMap[E]=K.map,E++,Q.updateMatrices(K),K.castShadow&&P++),s.spotLightMatrix[F]=Q.matrix,K.castShadow){const le=i.get(K);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,s.spotShadow[F]=le,s.spotShadowMap[F]=q,O++}F++}else if(K.isRectAreaLight){const te=e.get(K);te.color.copy(Y).multiplyScalar(N),te.halfWidth.set(K.width*.5,0,0),te.halfHeight.set(0,K.height*.5,0),s.rectArea[B]=te,B++}else if(K.isPointLight){const te=e.get(K);if(te.color.copy(K.color).multiplyScalar(K.intensity),te.distance=K.distance,te.decay=K.decay,K.castShadow){const Q=K.shadow,le=i.get(K);le.shadowIntensity=Q.intensity,le.shadowBias=Q.bias,le.shadowNormalBias=Q.normalBias,le.shadowRadius=Q.radius,le.shadowMapSize=Q.mapSize,le.shadowCameraNear=Q.camera.near,le.shadowCameraFar=Q.camera.far,s.pointShadow[b]=le,s.pointShadowMap[b]=q,s.pointShadowMatrix[b]=K.shadow.matrix,z++}s.point[b]=te,b++}else if(K.isHemisphereLight){const te=e.get(K);te.skyColor.copy(K.color).multiplyScalar(N),te.groundColor.copy(K.groundColor).multiplyScalar(N),s.hemi[R]=te,R++}}B>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Je.LTC_FLOAT_1,s.rectAreaLTC2=Je.LTC_FLOAT_2):(s.rectAreaLTC1=Je.LTC_HALF_1,s.rectAreaLTC2=Je.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const X=s.hash;(X.sunLength!==_||X.directionalLength!==S||X.pointLength!==b||X.spotLength!==F||X.rectAreaLength!==B||X.hemiLength!==R||X.numSunShadows!==M||X.numDirectionalShadows!==I||X.numPointShadows!==z||X.numSpotShadows!==O||X.numSpotMaps!==E||X.numLightProbes!==j)&&(s.sun.length=_,s.directional.length=S,s.spot.length=F,s.rectArea.length=B,s.point.length=b,s.hemi.length=R,s.sunShadow.length=M,s.sunShadowMap.length=M,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=z,s.pointShadowMap.length=z,s.pointShadowMatrix.length=z,s.spotShadow.length=O,s.spotShadowMap.length=O,s.spotLightMatrix.length=O+E-P,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=j,X.sunLength=_,X.directionalLength=S,X.pointLength=b,X.spotLength=F,X.rectAreaLength=B,X.hemiLength=R,X.numSunShadows=M,X.numDirectionalShadows=I,X.numPointShadows=z,X.numSpotShadows=O,X.numSpotMaps=E,X.numLightProbes=j,s.version=ND++)}function p(g,v){let m=0,x=0,_=0,M=0,w=0,S=0;const b=v.matrixWorldInverse;for(let F=0,B=g.length;F<B;F++){const R=g[F];if(R.isSunLight){const I=s.sun[m];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(b),m++}else if(R.isDirectionalLight){const I=s.directional[x];I.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(b),x++}else if(R.isSpotLight){const I=s.spot[M];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(b),I.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(b),M++}else if(R.isRectAreaLight){const I=s.rectArea[w];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(b),f.identity(),c.copy(R.matrixWorld),c.premultiply(b),f.extractRotation(c),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),I.halfWidth.applyMatrix4(f),I.halfHeight.applyMatrix4(f),w++}else if(R.isPointLight){const I=s.point[_];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(b),_++}else if(R.isHemisphereLight){const I=s.hemi[S];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(b),S++}}}return{setup:h,setupView:p,state:s}}function g1(a){const e=new LD(a),i=[],s=[],l=[];function c(x){m.camera=x,i.length=0,s.length=0,l.length=0}function f(x){i.push(x)}function h(x){s.push(x)}function p(x){l.push(x)}function g(){e.setup(i)}function v(x){e.setupView(i,x)}const m={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:m,setupLights:g,setupLightsView:v,pushLight:f,pushShadow:h,pushLightProbeGrid:p}}function OD(a){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new g1(a),e.set(l,[h])):c>=f.length?(h=new g1(a),f.push(h)):h=f[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const PD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zD=`uniform sampler2D shadow_pass;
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
}`,ID=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],FD=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],v1=new An,rc=new he,um=new he;function BD(a,e,i){let s=new ES;const l=new vt,c=new vt,f=new zt,h=new ZA,p=new KA,g={},v=i.maxTextureSize,m={[Is]:Di,[Di]:Is,[_a]:_a},x=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:PD,fragmentShader:zD}),_=x.clone();_.defines.HORIZONTAL_PASS=1;const M=new jn;M.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ca(M,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let b=this.type;this.render=function(z,O,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;this.type===o2&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rf);const P=a.getRenderTarget(),j=a.getActiveCubeFace(),X=a.getActiveMipmapLevel(),$=a.state;$.setBlending(ji),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const ie=b!==this.type;ie&&O.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Y=>Y.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Y=z.length;K<Y;K++){const N=z[K],L=N.shadow;if(L===void 0){Et("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;l.copy(L.mapSize);const q=L.getFrameExtents();l.multiply(q),c.copy(L.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/q.x),l.x=c.x*q.x,L.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/q.y),l.y=c.y*q.y,L.mapSize.y=c.y));const te=a.state.buffers.depth.getReversed();if(L.camera._reversedDepth=te,L.map===null||ie===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===cc){if(N.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Xn(l.x,l.y,{format:Bs,type:Ga,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new Ec(l.x,l.y,Sa),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=pr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn}else N.isPointLight?(L.map=new zS(l.x),L.map.depthTexture=new TA(l.x,Ha)):(L.map=new Xn(l.x,l.y),L.map.depthTexture=new Ec(l.x,l.y,Ha)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=pr,this.type===Rf?(L.map.depthTexture.compareFunction=te?N0:D0,L.map.depthTexture.minFilter=Vn,L.map.depthTexture.magFilter=Vn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==l.x||L.map.height!==l.y)&&L.map.setSize(l.x,l.y);const Q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,E);for(let le=0;le<Q;le++){const Re=L.getCamera(le);if(N.isPointLight){const Ie=L.camera,V=L.matrix,ue=N.distance||Ie.far;ue!==Ie.far&&(Ie.far=ue,Ie.updateProjectionMatrix()),rc.setFromMatrixPosition(N.matrixWorld),Ie.position.copy(rc),um.copy(Ie.position),um.add(ID[le]),Ie.up.copy(FD[le]),Ie.lookAt(um),Ie.updateMatrixWorld(),V.makeTranslation(-rc.x,-rc.y,-rc.z),v1.multiplyMatrices(Ie.projectionMatrix,Ie.matrixWorldInverse),L._frustum.setFromProjectionMatrix(v1,Ie.coordinateSystem,Ie.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)a.setRenderTarget(L.map,le),a.clear();else{le===0&&(a.setRenderTarget(L.map),a.clear());const Ie=L.getViewport(le);f.set(c.x*Ie.x,c.y*Ie.y,c.x*Ie.z,c.y*Ie.w),$.viewport(f)}s=L.getFrustum(le),R(O,E,Re,N,this.type)}L.isPointLightShadow!==!0&&this.type===cc&&F(L,E),L.needsUpdate=!1}b=this.type,S.needsUpdate=!1,a.setRenderTarget(P,j,X)};function F(z,O){const E=e.update(w);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,_.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),z.mapPass===null?z.mapPass=new Xn(l.x,l.y,{format:Bs,type:Ga}):(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)&&z.mapPass.setSize(z.map.width,z.map.height),x.uniforms.shadow_pass.value=z.map.depthTexture,x.uniforms.resolution.value.set(z.map.width,z.map.height),x.uniforms.radius.value=z.radius,a.setRenderTarget(z.mapPass),a.clear(),a.renderBufferDirect(O,null,E,x,w,null),_.uniforms.shadow_pass.value=z.mapPass.texture,_.uniforms.resolution.value.set(z.map.width,z.map.height),_.uniforms.radius.value=z.radius,a.setRenderTarget(z.map),a.clear(),a.renderBufferDirect(O,null,E,_,w,null)}function B(z,O,E,P){let j=null;const X=E.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(X!==void 0)j=X;else if(j=E.isPointLight===!0?p:h,a.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const $=j.uuid,ie=O.uuid;let K=g[$];K===void 0&&(K={},g[$]=K);let Y=K[ie];Y===void 0&&(Y=j.clone(),K[ie]=Y,O.addEventListener("dispose",I)),j=Y}if(j.visible=O.visible,j.wireframe=O.wireframe,P===cc?j.side=O.shadowSide!==null?O.shadowSide:O.side:j.side=O.shadowSide!==null?O.shadowSide:m[O.side],j.alphaMap=O.alphaMap,j.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,j.map=O.map,j.clipShadows=O.clipShadows,j.clippingPlanes=O.clippingPlanes,j.clipIntersection=O.clipIntersection,j.displacementMap=O.displacementMap,j.displacementScale=O.displacementScale,j.displacementBias=O.displacementBias,j.wireframeLinewidth=O.wireframeLinewidth,j.linewidth=O.linewidth,E.isPointLight===!0&&j.isMeshDistanceMaterial===!0){const $=a.properties.get(j);$.light=E}return j}function R(z,O,E,P,j){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&j===cc)&&(!z.frustumCulled||z.intersectsFrustum(s))){z.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,z.matrixWorld);const ie=e.update(z),K=z.material;if(Array.isArray(K)){const Y=ie.groups;for(let N=0,L=Y.length;N<L;N++){const q=Y[N],te=K[q.materialIndex];if(te&&te.visible){const Q=B(z,te,P,j);z.onBeforeShadow(a,z,O,E,ie,Q,q),a.renderBufferDirect(E,null,ie,Q,z,q),z.onAfterShadow(a,z,O,E,ie,Q,q)}}}else if(K.visible){const Y=B(z,K,P,j);z.onBeforeShadow(a,z,O,E,ie,Y,null),a.renderBufferDirect(E,null,ie,Y,z,null),z.onAfterShadow(a,z,O,E,ie,Y,null)}}const $=z.children;for(let ie=0,K=$.length;ie<K;ie++)R($[ie],O,E,P,j)}function I(z){z.target.removeEventListener("dispose",I);for(const E in g){const P=g[E],j=z.target.uuid;j in P&&(P[j].dispose(),delete P[j])}}}function kD(a,e){function i(){let re=!1;const Ge=new zt;let G=null;const ke=new zt(0,0,0,0);return{setMask:function(qe){G!==qe&&!re&&(a.colorMask(qe,qe,qe,qe),G=qe)},setLocked:function(qe){re=qe},setClear:function(qe,Le,rt,We,Ot){Ot===!0&&(qe*=We,Le*=We,rt*=We),Ge.set(qe,Le,rt,We),ke.equals(Ge)===!1&&(a.clearColor(qe,Le,rt,We),ke.copy(Ge))},reset:function(){re=!1,G=null,ke.set(-1,0,0,0)}}}function s(){let re=!1,Ge=!1,G=null,ke=null,qe=null;return{setReversed:function(Le){if(Ge!==Le){const rt=e.get("EXT_clip_control");Le?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),Ge=Le;const We=qe;qe=null,this.setClear(We)}},getReversed:function(){return Ge},setTest:function(Le){Le?ce(a.DEPTH_TEST):Ae(a.DEPTH_TEST)},setMask:function(Le){G!==Le&&!re&&(a.depthMask(Le),G=Le)},setFunc:function(Le){if(Ge&&(Le=H2[Le]),ke!==Le){switch(Le){case ym:a.depthFunc(a.NEVER);break;case Sm:a.depthFunc(a.ALWAYS);break;case bm:a.depthFunc(a.LESS);break;case yc:a.depthFunc(a.LEQUAL);break;case Mm:a.depthFunc(a.EQUAL);break;case Em:a.depthFunc(a.GEQUAL);break;case Tm:a.depthFunc(a.GREATER);break;case Am:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ke=Le}},setLocked:function(Le){re=Le},setClear:function(Le){qe!==Le&&(qe=Le,Ge&&(Le=1-Le),a.clearDepth(Le))},reset:function(){re=!1,G=null,ke=null,qe=null,Ge=!1}}}function l(){let re=!1,Ge=null,G=null,ke=null,qe=null,Le=null,rt=null,We=null,Ot=null;return{setTest:function(bt){re||(bt?ce(a.STENCIL_TEST):Ae(a.STENCIL_TEST))},setMask:function(bt){Ge!==bt&&!re&&(a.stencilMask(bt),Ge=bt)},setFunc:function(bt,ti,zn){(G!==bt||ke!==ti||qe!==zn)&&(a.stencilFunc(bt,ti,zn),G=bt,ke=ti,qe=zn)},setOp:function(bt,ti,zn){(Le!==bt||rt!==ti||We!==zn)&&(a.stencilOp(bt,ti,zn),Le=bt,rt=ti,We=zn)},setLocked:function(bt){re=bt},setClear:function(bt){Ot!==bt&&(a.clearStencil(bt),Ot=bt)},reset:function(){re=!1,Ge=null,G=null,ke=null,qe=null,Le=null,rt=null,We=null,Ot=null}}}const c=new i,f=new s,h=new l,p=new WeakMap,g=new WeakMap;let v={},m={},x={},_=new WeakMap,M=[],w=null,S=!1,b=null,F=null,B=null,R=null,I=null,z=null,O=null,E=new Zt(0,0,0),P=0,j=!1,X=null,$=null,ie=null,K=null,Y=null;const N=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,q=0;const te=a.getParameter(a.VERSION);te.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(te)[1]),L=q>=1):te.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),L=q>=2);let Q=null,le={};const Re=a.getParameter(a.SCISSOR_BOX),Ie=a.getParameter(a.VIEWPORT),V=new zt().fromArray(Re),ue=new zt().fromArray(Ie);function Ue(re,Ge,G,ke){const qe=new Uint8Array(4),Le=a.createTexture();a.bindTexture(re,Le),a.texParameteri(re,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(re,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let rt=0;rt<G;rt++)re===a.TEXTURE_3D||re===a.TEXTURE_2D_ARRAY?a.texImage3D(Ge,0,a.RGBA,1,1,ke,0,a.RGBA,a.UNSIGNED_BYTE,qe):a.texImage2D(Ge+rt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,qe);return Le}const J={};J[a.TEXTURE_2D]=Ue(a.TEXTURE_2D,a.TEXTURE_2D,1),J[a.TEXTURE_CUBE_MAP]=Ue(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[a.TEXTURE_2D_ARRAY]=Ue(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),J[a.TEXTURE_3D]=Ue(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),ce(a.DEPTH_TEST),f.setFunc(yc),ct(!1),ot(vy),ce(a.CULL_FACE),xt(ji);function ce(re){v[re]!==!0&&(a.enable(re),v[re]=!0)}function Ae(re){v[re]!==!1&&(a.disable(re),v[re]=!1)}function Oe(re,Ge){return x[re]!==Ge?(a.bindFramebuffer(re,Ge),x[re]=Ge,re===a.DRAW_FRAMEBUFFER&&(x[a.FRAMEBUFFER]=Ge),re===a.FRAMEBUFFER&&(x[a.DRAW_FRAMEBUFFER]=Ge),!0):!1}function xe(re,Ge){let G=M,ke=!1;if(re){G=_.get(Ge),G===void 0&&(G=[],_.set(Ge,G));const qe=re.textures;if(G.length!==qe.length||G[0]!==a.COLOR_ATTACHMENT0){for(let Le=0,rt=qe.length;Le<rt;Le++)G[Le]=a.COLOR_ATTACHMENT0+Le;G.length=qe.length,ke=!0}}else G[0]!==a.BACK&&(G[0]=a.BACK,ke=!0);ke&&a.drawBuffers(G)}function we(re){return w!==re?(a.useProgram(re),w=re,!0):!1}const ut={[qo]:a.FUNC_ADD,[c2]:a.FUNC_SUBTRACT,[u2]:a.FUNC_REVERSE_SUBTRACT};ut[f2]=a.MIN,ut[d2]=a.MAX;const lt={[h2]:a.ZERO,[p2]:a.ONE,[m2]:a.SRC_COLOR,[Q1]:a.SRC_ALPHA,[S2]:a.SRC_ALPHA_SATURATE,[_2]:a.DST_COLOR,[v2]:a.DST_ALPHA,[g2]:a.ONE_MINUS_SRC_COLOR,[J1]:a.ONE_MINUS_SRC_ALPHA,[y2]:a.ONE_MINUS_DST_COLOR,[x2]:a.ONE_MINUS_DST_ALPHA,[b2]:a.CONSTANT_COLOR,[M2]:a.ONE_MINUS_CONSTANT_COLOR,[E2]:a.CONSTANT_ALPHA,[T2]:a.ONE_MINUS_CONSTANT_ALPHA};function xt(re,Ge,G,ke,qe,Le,rt,We,Ot,bt){if(re===ji){S===!0&&(Ae(a.BLEND),S=!1);return}if(S===!1&&(ce(a.BLEND),S=!0),re!==l2){if(re!==b||bt!==j){if((F!==qo||I!==qo)&&(a.blendEquation(a.FUNC_ADD),F=qo,I=qo),bt)switch(re){case mc:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case xy:a.blendFunc(a.ONE,a.ONE);break;case _y:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case yy:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Wt("WebGLState: Invalid blending: ",re);break}else switch(re){case mc:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case xy:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case _y:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yy:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",re);break}B=null,R=null,z=null,O=null,E.set(0,0,0),P=0,b=re,j=bt}return}qe=qe||Ge,Le=Le||G,rt=rt||ke,(Ge!==F||qe!==I)&&(a.blendEquationSeparate(ut[Ge],ut[qe]),F=Ge,I=qe),(G!==B||ke!==R||Le!==z||rt!==O)&&(a.blendFuncSeparate(lt[G],lt[ke],lt[Le],lt[rt]),B=G,R=ke,z=Le,O=rt),(We.equals(E)===!1||Ot!==P)&&(a.blendColor(We.r,We.g,We.b,Ot),E.copy(We),P=Ot),b=re,j=!1}function yt(re,Ge){re.side===_a?Ae(a.CULL_FACE):ce(a.CULL_FACE);let G=re.side===Di;Ge&&(G=!G),ct(G),re.blending===mc&&re.transparent===!1?xt(ji):xt(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),f.setFunc(re.depthFunc),f.setTest(re.depthTest),f.setMask(re.depthWrite),c.setMask(re.colorWrite);const ke=re.stencilWrite;h.setTest(ke),ke&&(h.setMask(re.stencilWriteMask),h.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),h.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),Me(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?ce(a.SAMPLE_ALPHA_TO_COVERAGE):Ae(a.SAMPLE_ALPHA_TO_COVERAGE)}function ct(re){X!==re&&(re?a.frontFace(a.CW):a.frontFace(a.CCW),X=re)}function ot(re){re!==r2?(ce(a.CULL_FACE),re!==$&&(re===vy?a.cullFace(a.BACK):re===s2?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ae(a.CULL_FACE),$=re}function Nt(re){re!==ie&&(L&&a.lineWidth(re),ie=re)}function Me(re,Ge,G){re?(ce(a.POLYGON_OFFSET_FILL),(K!==Ge||Y!==G)&&(K=Ge,Y=G,f.getReversed()&&(Ge=-Ge),a.polygonOffset(Ge,G))):Ae(a.POLYGON_OFFSET_FILL)}function Xe(re){re?ce(a.SCISSOR_TEST):Ae(a.SCISSOR_TEST)}function mt(re){re===void 0&&(re=a.TEXTURE0+N-1),Q!==re&&(a.activeTexture(re),Q=re)}function W(re,Ge,G){G===void 0&&(Q===null?G=a.TEXTURE0+N-1:G=Q);let ke=le[G];ke===void 0&&(ke={type:void 0,texture:void 0},le[G]=ke),(ke.type!==re||ke.texture!==Ge)&&(Q!==G&&(a.activeTexture(G),Q=G),a.bindTexture(re,Ge||J[re]),ke.type=re,ke.texture=Ge)}function ft(){const re=le[Q];re!==void 0&&re.type!==void 0&&(a.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function nt(){try{a.compressedTexImage2D(...arguments)}catch(re){Wt("WebGLState:",re)}}function k(){try{a.compressedTexImage3D(...arguments)}catch(re){Wt("WebGLState:",re)}}function T(){try{a.texSubImage2D(...arguments)}catch(re){Wt("WebGLState:",re)}}function ee(){try{a.texSubImage3D(...arguments)}catch(re){Wt("WebGLState:",re)}}function se(){try{a.compressedTexSubImage2D(...arguments)}catch(re){Wt("WebGLState:",re)}}function Ee(){try{a.compressedTexSubImage3D(...arguments)}catch(re){Wt("WebGLState:",re)}}function Pe(){try{a.texStorage2D(...arguments)}catch(re){Wt("WebGLState:",re)}}function ze(){try{a.texStorage3D(...arguments)}catch(re){Wt("WebGLState:",re)}}function _e(){try{a.texImage2D(...arguments)}catch(re){Wt("WebGLState:",re)}}function Te(){try{a.texImage3D(...arguments)}catch(re){Wt("WebGLState:",re)}}function Ve(re){return m[re]!==void 0?m[re]:a.getParameter(re)}function et(re,Ge){m[re]!==Ge&&(a.pixelStorei(re,Ge),m[re]=Ge)}function He(re){V.equals(re)===!1&&(a.scissor(re.x,re.y,re.z,re.w),V.copy(re))}function Fe(re){ue.equals(re)===!1&&(a.viewport(re.x,re.y,re.z,re.w),ue.copy(re))}function je(re,Ge){let G=g.get(Ge);G===void 0&&(G=new WeakMap,g.set(Ge,G));let ke=G.get(re);ke===void 0&&(ke=a.getUniformBlockIndex(Ge,re.name),G.set(re,ke))}function dt(re,Ge){const ke=g.get(Ge).get(re);p.get(Ge)!==ke&&(a.uniformBlockBinding(Ge,ke,re.__bindingPointIndex),p.set(Ge,ke))}function St(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),f.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),v={},m={},Q=null,le={},x={},_=new WeakMap,M=[],w=null,S=!1,b=null,F=null,B=null,R=null,I=null,z=null,O=null,E=new Zt(0,0,0),P=0,j=!1,X=null,$=null,ie=null,K=null,Y=null,V.set(0,0,a.canvas.width,a.canvas.height),ue.set(0,0,a.canvas.width,a.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:ce,disable:Ae,bindFramebuffer:Oe,drawBuffers:xe,useProgram:we,setBlending:xt,setMaterial:yt,setFlipSided:ct,setCullFace:ot,setLineWidth:Nt,setPolygonOffset:Me,setScissorTest:Xe,activeTexture:mt,bindTexture:W,unbindTexture:ft,compressedTexImage2D:nt,compressedTexImage3D:k,texImage2D:_e,texImage3D:Te,pixelStorei:et,getParameter:Ve,updateUBOMapping:je,uniformBlockBinding:dt,texStorage2D:Pe,texStorage3D:ze,texSubImage2D:T,texSubImage3D:ee,compressedTexSubImage2D:se,compressedTexSubImage3D:Ee,scissor:He,viewport:Fe,reset:St}}function HD(a,e,i,s,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new vt,v=new WeakMap,m=new Set;let x;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(k,T){return M?new OffscreenCanvas(k,T):Hf("canvas")}function S(k,T,ee){let se=1;const Ee=nt(k);if((Ee.width>ee||Ee.height>ee)&&(se=ee/Math.max(Ee.width,Ee.height)),se<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Pe=Math.floor(se*Ee.width),ze=Math.floor(se*Ee.height);x===void 0&&(x=w(Pe,ze));const _e=T?w(Pe,ze):x;return _e.width=Pe,_e.height=ze,_e.getContext("2d").drawImage(k,0,0,Pe,ze),Et("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Pe+"x"+ze+")."),_e}else return"data"in k&&Et("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),k;return k}function b(k){return k.generateMipmaps}function F(k){a.generateMipmap(k)}function B(k){return k.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?a.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function R(k,T,ee,se,Ee,Pe=!1){if(k!==null){if(a[k]!==void 0)return a[k];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ze;se&&(ze=e.get("EXT_texture_norm16"),ze||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=T;if(T===a.RED&&(ee===a.FLOAT&&(_e=a.R32F),ee===a.HALF_FLOAT&&(_e=a.R16F),ee===a.UNSIGNED_BYTE&&(_e=a.R8),ee===a.UNSIGNED_SHORT&&ze&&(_e=ze.R16_EXT),ee===a.SHORT&&ze&&(_e=ze.R16_SNORM_EXT)),T===a.RED_INTEGER&&(ee===a.UNSIGNED_BYTE&&(_e=a.R8UI),ee===a.UNSIGNED_SHORT&&(_e=a.R16UI),ee===a.UNSIGNED_INT&&(_e=a.R32UI),ee===a.BYTE&&(_e=a.R8I),ee===a.SHORT&&(_e=a.R16I),ee===a.INT&&(_e=a.R32I)),T===a.RG&&(ee===a.FLOAT&&(_e=a.RG32F),ee===a.HALF_FLOAT&&(_e=a.RG16F),ee===a.UNSIGNED_BYTE&&(_e=a.RG8),ee===a.UNSIGNED_SHORT&&ze&&(_e=ze.RG16_EXT),ee===a.SHORT&&ze&&(_e=ze.RG16_SNORM_EXT)),T===a.RG_INTEGER&&(ee===a.UNSIGNED_BYTE&&(_e=a.RG8UI),ee===a.UNSIGNED_SHORT&&(_e=a.RG16UI),ee===a.UNSIGNED_INT&&(_e=a.RG32UI),ee===a.BYTE&&(_e=a.RG8I),ee===a.SHORT&&(_e=a.RG16I),ee===a.INT&&(_e=a.RG32I)),T===a.RGB_INTEGER&&(ee===a.UNSIGNED_BYTE&&(_e=a.RGB8UI),ee===a.UNSIGNED_SHORT&&(_e=a.RGB16UI),ee===a.UNSIGNED_INT&&(_e=a.RGB32UI),ee===a.BYTE&&(_e=a.RGB8I),ee===a.SHORT&&(_e=a.RGB16I),ee===a.INT&&(_e=a.RGB32I)),T===a.RGBA_INTEGER&&(ee===a.UNSIGNED_BYTE&&(_e=a.RGBA8UI),ee===a.UNSIGNED_SHORT&&(_e=a.RGBA16UI),ee===a.UNSIGNED_INT&&(_e=a.RGBA32UI),ee===a.BYTE&&(_e=a.RGBA8I),ee===a.SHORT&&(_e=a.RGBA16I),ee===a.INT&&(_e=a.RGBA32I)),T===a.RGB&&(ee===a.UNSIGNED_SHORT&&ze&&(_e=ze.RGB16_EXT),ee===a.SHORT&&ze&&(_e=ze.RGB16_SNORM_EXT),ee===a.UNSIGNED_INT_5_9_9_9_REV&&(_e=a.RGB9_E5),ee===a.UNSIGNED_INT_10F_11F_11F_REV&&(_e=a.R11F_G11F_B10F)),T===a.RGBA){const Te=Pe?Bf:Yt.getTransfer(Ee);ee===a.FLOAT&&(_e=a.RGBA32F),ee===a.HALF_FLOAT&&(_e=a.RGBA16F),ee===a.UNSIGNED_BYTE&&(_e=Te===an?a.SRGB8_ALPHA8:a.RGBA8),ee===a.UNSIGNED_SHORT&&ze&&(_e=ze.RGBA16_EXT),ee===a.SHORT&&ze&&(_e=ze.RGBA16_SNORM_EXT),ee===a.UNSIGNED_SHORT_4_4_4_4&&(_e=a.RGBA4),ee===a.UNSIGNED_SHORT_5_5_5_1&&(_e=a.RGB5_A1)}return(_e===a.R16F||_e===a.R32F||_e===a.RG16F||_e===a.RG32F||_e===a.RGBA16F||_e===a.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function I(k,T){let ee;return k?T===null||T===Ha||T===bc?ee=a.DEPTH24_STENCIL8:T===Sa?ee=a.DEPTH32F_STENCIL8:T===Sc&&(ee=a.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ha||T===bc?ee=a.DEPTH_COMPONENT24:T===Sa?ee=a.DEPTH_COMPONENT32F:T===Sc&&(ee=a.DEPTH_COMPONENT16),ee}function z(k,T){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==Mn&&k.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function O(k){const T=k.target;T.removeEventListener("dispose",O),P(T),T.isVideoTexture&&v.delete(T),T.isHTMLTexture&&m.delete(T)}function E(k){const T=k.target;T.removeEventListener("dispose",E),X(T)}function P(k){const T=s.get(k);if(T.__webglInit===void 0)return;const ee=k.source,se=_.get(ee);if(se){const Ee=se[T.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&j(k),Object.keys(se).length===0&&_.delete(ee)}s.remove(k)}function j(k){const T=s.get(k);a.deleteTexture(T.__webglTexture);const ee=k.source,se=_.get(ee);delete se[T.__cacheKey],f.memory.textures--}function X(k){const T=s.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),s.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let Ee=0;Ee<T.__webglFramebuffer[se].length;Ee++)a.deleteFramebuffer(T.__webglFramebuffer[se][Ee]);else a.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)a.deleteFramebuffer(T.__webglFramebuffer[se]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=k.textures;for(let se=0,Ee=ee.length;se<Ee;se++){const Pe=s.get(ee[se]);Pe.__webglTexture&&(a.deleteTexture(Pe.__webglTexture),f.memory.textures--),s.remove(ee[se])}s.remove(k)}let $=0;function ie(){$=0}function K(){return $}function Y(k){$=k}function N(){const k=$;return k>=l.maxTextures&&Et("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+l.maxTextures),$+=1,k}function L(k){const T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function q(k,T){const ee=s.get(k);if(k.isVideoTexture&&W(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ee.__version!==k.version){const se=k.image;if(se===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ee,k,T);return}}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);i.bindTexture(a.TEXTURE_2D,ee.__webglTexture,a.TEXTURE0+T)}function te(k,T){const ee=s.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){Ae(ee,k,T);return}else k.isExternalTexture&&(ee.__webglTexture=k.sourceTexture?k.sourceTexture:null);i.bindTexture(a.TEXTURE_2D_ARRAY,ee.__webglTexture,a.TEXTURE0+T)}function Q(k,T){const ee=s.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ee.__version!==k.version){Ae(ee,k,T);return}i.bindTexture(a.TEXTURE_3D,ee.__webglTexture,a.TEXTURE0+T)}function le(k,T){const ee=s.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&ee.__version!==k.version){Oe(ee,k,T);return}i.bindTexture(a.TEXTURE_CUBE_MAP,ee.__webglTexture,a.TEXTURE0+T)}const Re={[wm]:a.REPEAT,[fr]:a.CLAMP_TO_EDGE,[Cm]:a.MIRRORED_REPEAT},Ie={[Mn]:a.NEAREST,[C2]:a.NEAREST_MIPMAP_NEAREST,[Ju]:a.NEAREST_MIPMAP_LINEAR,[Vn]:a.LINEAR,[Ip]:a.LINEAR_MIPMAP_NEAREST,[Us]:a.LINEAR_MIPMAP_LINEAR},V={[U2]:a.NEVER,[I2]:a.ALWAYS,[L2]:a.LESS,[D0]:a.LEQUAL,[O2]:a.EQUAL,[N0]:a.GEQUAL,[P2]:a.GREATER,[z2]:a.NOTEQUAL};function ue(k,T){if(T.type===Sa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Ip||T.magFilter===Ju||T.magFilter===Us||T.minFilter===Vn||T.minFilter===Ip||T.minFilter===Ju||T.minFilter===Us)&&Et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(k,a.TEXTURE_WRAP_S,Re[T.wrapS]),a.texParameteri(k,a.TEXTURE_WRAP_T,Re[T.wrapT]),(k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY)&&a.texParameteri(k,a.TEXTURE_WRAP_R,Re[T.wrapR]),a.texParameteri(k,a.TEXTURE_MAG_FILTER,Ie[T.magFilter]),a.texParameteri(k,a.TEXTURE_MIN_FILTER,Ie[T.minFilter]),T.compareFunction&&(a.texParameteri(k,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(k,a.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==Ju&&T.minFilter!==Us||T.type===Sa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");a.texParameterf(k,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ue(k,T){let ee=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",O));const se=T.source;let Ee=_.get(se);Ee===void 0&&(Ee={},_.set(se,Ee));const Pe=L(T);if(Pe!==k.__cacheKey){Ee[Pe]===void 0&&(Ee[Pe]={texture:a.createTexture(),usedTimes:0},f.memory.textures++,ee=!0),Ee[Pe].usedTimes++;const ze=Ee[k.__cacheKey];ze!==void 0&&(Ee[k.__cacheKey].usedTimes--,ze.usedTimes===0&&j(T)),k.__cacheKey=Pe,k.__webglTexture=Ee[Pe].texture}return ee}function J(k,T,ee){return Math.floor(Math.floor(k/ee)/T)}function ce(k,T,ee,se){const Pe=k.updateRanges;if(Pe.length===0)i.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,ee,se,T.data);else{Pe.sort((et,He)=>et.start-He.start);let ze=0;for(let et=1;et<Pe.length;et++){const He=Pe[ze],Fe=Pe[et],je=He.start+He.count,dt=J(Fe.start,T.width,4),St=J(He.start,T.width,4);Fe.start<=je+1&&dt===St&&J(Fe.start+Fe.count-1,T.width,4)===dt?He.count=Math.max(He.count,Fe.start+Fe.count-He.start):(++ze,Pe[ze]=Fe)}Pe.length=ze+1;const _e=i.getParameter(a.UNPACK_ROW_LENGTH),Te=i.getParameter(a.UNPACK_SKIP_PIXELS),Ve=i.getParameter(a.UNPACK_SKIP_ROWS);i.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let et=0,He=Pe.length;et<He;et++){const Fe=Pe[et],je=Math.floor(Fe.start/4),dt=Math.ceil(Fe.count/4),St=je%T.width,re=Math.floor(je/T.width),Ge=dt,G=1;i.pixelStorei(a.UNPACK_SKIP_PIXELS,St),i.pixelStorei(a.UNPACK_SKIP_ROWS,re),i.texSubImage2D(a.TEXTURE_2D,0,St,re,Ge,G,ee,se,T.data)}k.clearUpdateRanges(),i.pixelStorei(a.UNPACK_ROW_LENGTH,_e),i.pixelStorei(a.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(a.UNPACK_SKIP_ROWS,Ve)}}function Ae(k,T,ee){let se=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=a.TEXTURE_3D);const Ee=Ue(k,T),Pe=T.source;i.bindTexture(se,k.__webglTexture,a.TEXTURE0+ee);const ze=s.get(Pe);if(Pe.version!==ze.__version||Ee===!0){if(i.activeTexture(a.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const G=Yt.getPrimaries(Yt.workingColorSpace),ke=T.colorSpace===es?null:Yt.getPrimaries(T.colorSpace),qe=T.colorSpace===es||G===ke?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let Te=S(T.image,!1,l.maxTextureSize);Te=ft(T,Te);const Ve=c.convert(T.format,T.colorSpace),et=c.convert(T.type);let He=R(T.internalFormat,Ve,et,T.normalized,T.colorSpace,T.isVideoTexture);ue(se,T);let Fe;const je=T.mipmaps,dt=T.isVideoTexture!==!0,St=ze.__version===void 0||Ee===!0,re=Pe.dataReady,Ge=z(T,Te);if(T.isDepthTexture)He=I(T.format===Ls,T.type),St&&(dt?i.texStorage2D(a.TEXTURE_2D,1,He,Te.width,Te.height):i.texImage2D(a.TEXTURE_2D,0,He,Te.width,Te.height,0,Ve,et,null));else if(T.isDataTexture)if(je.length>0){dt&&St&&i.texStorage2D(a.TEXTURE_2D,Ge,He,je[0].width,je[0].height);for(let G=0,ke=je.length;G<ke;G++)Fe=je[G],dt?re&&i.texSubImage2D(a.TEXTURE_2D,G,0,0,Fe.width,Fe.height,Ve,et,Fe.data):i.texImage2D(a.TEXTURE_2D,G,He,Fe.width,Fe.height,0,Ve,et,Fe.data);T.generateMipmaps=!1}else dt?(St&&i.texStorage2D(a.TEXTURE_2D,Ge,He,Te.width,Te.height),re&&ce(T,Te,Ve,et)):i.texImage2D(a.TEXTURE_2D,0,He,Te.width,Te.height,0,Ve,et,Te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&St&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Ge,He,je[0].width,je[0].height,Te.depth);for(let G=0,ke=je.length;G<ke;G++)if(Fe=je[G],T.format!==Vi)if(Ve!==null)if(dt){if(re)if(T.layerUpdates.size>0){const qe=Zy(Fe.width,Fe.height,T.format,T.type);for(const Le of T.layerUpdates){const rt=Fe.data.subarray(Le*qe/Fe.data.BYTES_PER_ELEMENT,(Le+1)*qe/Fe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,Le,Fe.width,Fe.height,1,Ve,rt)}}else i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,Fe.width,Fe.height,Te.depth,Ve,Fe.data)}else i.compressedTexImage3D(a.TEXTURE_2D_ARRAY,G,He,Fe.width,Fe.height,Te.depth,0,Fe.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?re&&i.texSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,Fe.width,Fe.height,Te.depth,Ve,et,Fe.data):i.texImage3D(a.TEXTURE_2D_ARRAY,G,He,Fe.width,Fe.height,Te.depth,0,Ve,et,Fe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&St&&i.texStorage2D(a.TEXTURE_2D,Ge,He,je[0].width,je[0].height);for(let G=0,ke=je.length;G<ke;G++)Fe=je[G],T.format!==Vi?Ve!==null?dt?re&&i.compressedTexSubImage2D(a.TEXTURE_2D,G,0,0,Fe.width,Fe.height,Ve,Fe.data):i.compressedTexImage2D(a.TEXTURE_2D,G,He,Fe.width,Fe.height,0,Fe.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?re&&i.texSubImage2D(a.TEXTURE_2D,G,0,0,Fe.width,Fe.height,Ve,et,Fe.data):i.texImage2D(a.TEXTURE_2D,G,He,Fe.width,Fe.height,0,Ve,et,Fe.data)}else if(T.isDataArrayTexture)if(dt){if(St&&i.texStorage3D(a.TEXTURE_2D_ARRAY,Ge,He,Te.width,Te.height,Te.depth),re)if(T.layerUpdates.size>0){const G=Zy(Te.width,Te.height,T.format,T.type);for(const ke of T.layerUpdates){const qe=Te.data.subarray(ke*G/Te.data.BYTES_PER_ELEMENT,(ke+1)*G/Te.data.BYTES_PER_ELEMENT);i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ke,Te.width,Te.height,1,Ve,et,qe)}T.clearLayerUpdates()}else i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ve,et,Te.data)}else i.texImage3D(a.TEXTURE_2D_ARRAY,0,He,Te.width,Te.height,Te.depth,0,Ve,et,Te.data);else if(T.isData3DTexture)dt?(St&&i.texStorage3D(a.TEXTURE_3D,Ge,He,Te.width,Te.height,Te.depth),re&&i.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ve,et,Te.data)):i.texImage3D(a.TEXTURE_3D,0,He,Te.width,Te.height,Te.depth,0,Ve,et,Te.data);else if(T.isFramebufferTexture){if(St)if(dt)i.texStorage2D(a.TEXTURE_2D,Ge,He,Te.width,Te.height);else{let G=Te.width,ke=Te.height;for(let qe=0;qe<Ge;qe++)i.texImage2D(a.TEXTURE_2D,qe,He,G,ke,0,Ve,et,null),G>>=1,ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in a){const G=a.canvas;if(G.hasAttribute("layoutsubtree")||G.setAttribute("layoutsubtree","true"),Te.parentNode!==G){G.appendChild(Te),m.add(T),G.onpaint=ke=>{const qe=ke.changedElements;for(const Le of m)qe.includes(Le.image)&&(Le.needsUpdate=!0)},G.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,Te);else{const qe=a.RGBA,Le=a.RGBA,rt=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,qe,Le,rt,Te)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(je.length>0){if(dt&&St){const G=nt(je[0]);i.texStorage2D(a.TEXTURE_2D,Ge,He,G.width,G.height)}for(let G=0,ke=je.length;G<ke;G++)Fe=je[G],dt?re&&i.texSubImage2D(a.TEXTURE_2D,G,0,0,Ve,et,Fe):i.texImage2D(a.TEXTURE_2D,G,He,Ve,et,Fe);T.generateMipmaps=!1}else if(dt){if(St){const G=nt(Te);i.texStorage2D(a.TEXTURE_2D,Ge,He,G.width,G.height)}re&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,Ve,et,Te)}else i.texImage2D(a.TEXTURE_2D,0,He,Ve,et,Te);b(T)&&F(se),ze.__version=Pe.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Oe(k,T,ee){if(T.image.length!==6)return;const se=Ue(k,T),Ee=T.source;i.bindTexture(a.TEXTURE_CUBE_MAP,k.__webglTexture,a.TEXTURE0+ee);const Pe=s.get(Ee);if(Ee.version!==Pe.__version||se===!0){i.activeTexture(a.TEXTURE0+ee);const ze=Yt.getPrimaries(Yt.workingColorSpace),_e=T.colorSpace===es?null:Yt.getPrimaries(T.colorSpace),Te=T.colorSpace===es||ze===_e?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ve=T.isCompressedTexture||T.image[0].isCompressedTexture,et=T.image[0]&&T.image[0].isDataTexture,He=[];for(let Le=0;Le<6;Le++)!Ve&&!et?He[Le]=S(T.image[Le],!0,l.maxCubemapSize):He[Le]=et?T.image[Le].image:T.image[Le],He[Le]=ft(T,He[Le]);const Fe=He[0],je=c.convert(T.format,T.colorSpace),dt=c.convert(T.type),St=R(T.internalFormat,je,dt,T.normalized,T.colorSpace),re=T.isVideoTexture!==!0,Ge=Pe.__version===void 0||se===!0,G=Ee.dataReady;let ke=z(T,Fe);ue(a.TEXTURE_CUBE_MAP,T);let qe;if(Ve){re&&Ge&&i.texStorage2D(a.TEXTURE_CUBE_MAP,ke,St,Fe.width,Fe.height);for(let Le=0;Le<6;Le++){qe=He[Le].mipmaps;for(let rt=0;rt<qe.length;rt++){const We=qe[rt];T.format!==Vi?je!==null?re?G&&i.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt,0,0,We.width,We.height,je,We.data):i.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt,St,We.width,We.height,0,We.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?G&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt,0,0,We.width,We.height,je,dt,We.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt,St,We.width,We.height,0,je,dt,We.data)}}}else{if(qe=T.mipmaps,re&&Ge){qe.length>0&&ke++;const Le=nt(He[0]);i.texStorage2D(a.TEXTURE_CUBE_MAP,ke,St,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(et){re?G&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,He[Le].width,He[Le].height,je,dt,He[Le].data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,St,He[Le].width,He[Le].height,0,je,dt,He[Le].data);for(let rt=0;rt<qe.length;rt++){const Ot=qe[rt].image[Le].image;re?G&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt+1,0,0,Ot.width,Ot.height,je,dt,Ot.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt+1,St,Ot.width,Ot.height,0,je,dt,Ot.data)}}else{re?G&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,je,dt,He[Le]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,St,je,dt,He[Le]);for(let rt=0;rt<qe.length;rt++){const We=qe[rt];re?G&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt+1,0,0,je,dt,We.image[Le]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Le,rt+1,St,je,dt,We.image[Le])}}}b(T)&&F(a.TEXTURE_CUBE_MAP),Pe.__version=Ee.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function xe(k,T,ee,se,Ee,Pe){const ze=c.convert(ee.format,ee.colorSpace),_e=c.convert(ee.type),Te=R(ee.internalFormat,ze,_e,ee.normalized,ee.colorSpace),Ve=s.get(T),et=s.get(ee);if(et.__renderTarget=T,!Ve.__hasExternalTextures){const He=Math.max(1,T.width>>Pe),Fe=Math.max(1,T.height>>Pe);Ee===a.TEXTURE_3D||Ee===a.TEXTURE_2D_ARRAY?i.texImage3D(Ee,Pe,Te,He,Fe,T.depth,0,ze,_e,null):i.texImage2D(Ee,Pe,Te,He,Fe,0,ze,_e,null)}i.bindFramebuffer(a.FRAMEBUFFER,k),mt(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,se,Ee,et.__webglTexture,0,Xe(T)):(Ee===a.TEXTURE_2D||Ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,se,Ee,et.__webglTexture,Pe),i.bindFramebuffer(a.FRAMEBUFFER,null)}function we(k,T,ee){if(a.bindRenderbuffer(a.RENDERBUFFER,k),T.depthBuffer){const se=T.depthTexture,Ee=se&&se.isDepthTexture?se.type:null,Pe=I(T.stencilBuffer,Ee),ze=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;mt(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe(T),Pe,T.width,T.height):ee?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe(T),Pe,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Pe,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,ze,a.RENDERBUFFER,k)}else{const se=T.textures;for(let Ee=0;Ee<se.length;Ee++){const Pe=se[Ee],ze=c.convert(Pe.format,Pe.colorSpace),_e=c.convert(Pe.type),Te=R(Pe.internalFormat,ze,_e,Pe.normalized,Pe.colorSpace);mt(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe(T),Te,T.width,T.height):ee?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe(T),Te,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Te,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ut(k,T,ee){const se=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(a.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ee=s.get(T.depthTexture);if(Ee.__renderTarget=T,(!Ee.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),se){if(Ee.__webglInit===void 0&&(Ee.__webglInit=!0,T.depthTexture.addEventListener("dispose",O)),Ee.__webglTexture===void 0){Ee.__webglTexture=a.createTexture(),i.bindTexture(a.TEXTURE_CUBE_MAP,Ee.__webglTexture),ue(a.TEXTURE_CUBE_MAP,T.depthTexture);const Ve=c.convert(T.depthTexture.format),et=c.convert(T.depthTexture.type);let He;T.depthTexture.format===pr?He=a.DEPTH_COMPONENT24:T.depthTexture.format===Ls&&(He=a.DEPTH24_STENCIL8);for(let Fe=0;Fe<6;Fe++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,He,T.width,T.height,0,Ve,et,null)}}else q(T.depthTexture,0);const Pe=Ee.__webglTexture,ze=Xe(T),_e=se?a.TEXTURE_CUBE_MAP_POSITIVE_X+ee:a.TEXTURE_2D,Te=T.depthTexture.format===Ls?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===pr)mt(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Te,_e,Pe,0,ze):a.framebufferTexture2D(a.FRAMEBUFFER,Te,_e,Pe,0);else if(T.depthTexture.format===Ls)mt(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Te,_e,Pe,0,ze):a.framebufferTexture2D(a.FRAMEBUFFER,Te,_e,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(k){const T=s.get(k),ee=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){const se=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const Ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",Ee)};se.addEventListener("dispose",Ee),T.__depthDisposeCallback=Ee}T.__boundDepthTexture=se}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let se=0;se<6;se++)ut(T.__webglFramebuffer[se],k,se);else{const se=k.texture.mipmaps;se&&se.length>0?ut(T.__webglFramebuffer[0],k,0):ut(T.__webglFramebuffer,k,0)}else if(ee){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=a.createRenderbuffer(),we(T.__webglDepthbuffer[se],k,!1);else{const Ee=k.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer[se];a.bindRenderbuffer(a.RENDERBUFFER,Pe),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ee,a.RENDERBUFFER,Pe)}}else{const se=k.texture.mipmaps;if(se&&se.length>0?i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),we(T.__webglDepthbuffer,k,!1);else{const Ee=k.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Pe),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ee,a.RENDERBUFFER,Pe)}}i.bindFramebuffer(a.FRAMEBUFFER,null)}function xt(k,T,ee){const se=s.get(k);T!==void 0&&xe(se.__webglFramebuffer,k,k.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ee!==void 0&&lt(k)}function yt(k){const T=k.texture,ee=s.get(k),se=s.get(T);k.addEventListener("dispose",E);const Ee=k.textures,Pe=k.isWebGLCubeRenderTarget===!0,ze=Ee.length>1;if(ze||(se.__webglTexture===void 0&&(se.__webglTexture=a.createTexture()),se.__version=T.version,f.memory.textures++),Pe){ee.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[_e]=[];for(let Te=0;Te<T.mipmaps.length;Te++)ee.__webglFramebuffer[_e][Te]=a.createFramebuffer()}else ee.__webglFramebuffer[_e]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let _e=0;_e<T.mipmaps.length;_e++)ee.__webglFramebuffer[_e]=a.createFramebuffer()}else ee.__webglFramebuffer=a.createFramebuffer();if(ze)for(let _e=0,Te=Ee.length;_e<Te;_e++){const Ve=s.get(Ee[_e]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=a.createTexture(),f.memory.textures++)}if(k.samples>0&&mt(k)===!1){ee.__webglMultisampledFramebuffer=a.createFramebuffer(),ee.__webglColorRenderbuffer=[],i.bindFramebuffer(a.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let _e=0;_e<Ee.length;_e++){const Te=Ee[_e];ee.__webglColorRenderbuffer[_e]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ee.__webglColorRenderbuffer[_e]);const Ve=c.convert(Te.format,Te.colorSpace),et=c.convert(Te.type),He=R(Te.internalFormat,Ve,et,Te.normalized,Te.colorSpace,k.isXRRenderTarget===!0),Fe=Xe(k);a.renderbufferStorageMultisample(a.RENDERBUFFER,Fe,He,k.width,k.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+_e,a.RENDERBUFFER,ee.__webglColorRenderbuffer[_e])}a.bindRenderbuffer(a.RENDERBUFFER,null),k.depthBuffer&&(ee.__webglDepthRenderbuffer=a.createRenderbuffer(),we(ee.__webglDepthRenderbuffer,k,!0)),i.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Pe){i.bindTexture(a.TEXTURE_CUBE_MAP,se.__webglTexture),ue(a.TEXTURE_CUBE_MAP,T);for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)xe(ee.__webglFramebuffer[_e][Te],k,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else xe(ee.__webglFramebuffer[_e],k,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);b(T)&&F(a.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ze){for(let _e=0,Te=Ee.length;_e<Te;_e++){const Ve=Ee[_e],et=s.get(Ve);let He=a.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(He=k.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(He,et.__webglTexture),ue(He,Ve),xe(ee.__webglFramebuffer,k,Ve,a.COLOR_ATTACHMENT0+_e,He,0),b(Ve)&&F(He)}i.unbindTexture()}else{let _e=a.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_e=k.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(_e,se.__webglTexture),ue(_e,T),T.mipmaps&&T.mipmaps.length>0)for(let Te=0;Te<T.mipmaps.length;Te++)xe(ee.__webglFramebuffer[Te],k,T,a.COLOR_ATTACHMENT0,_e,Te);else xe(ee.__webglFramebuffer,k,T,a.COLOR_ATTACHMENT0,_e,0);b(T)&&F(_e),i.unbindTexture()}k.depthBuffer&&lt(k)}function ct(k){const T=k.textures;for(let ee=0,se=T.length;ee<se;ee++){const Ee=T[ee];if(b(Ee)){const Pe=B(k),ze=s.get(Ee).__webglTexture;i.bindTexture(Pe,ze),F(Pe),i.unbindTexture()}}}const ot=[],Nt=[];function Me(k){if(k.samples>0){if(mt(k)===!1){const T=k.textures,ee=k.width,se=k.height;let Ee=a.COLOR_BUFFER_BIT;const Pe=k.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ze=s.get(k),_e=T.length>1;if(_e)for(let Ve=0;Ve<T.length;Ve++)i.bindFramebuffer(a.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ve,a.RENDERBUFFER,null),i.bindFramebuffer(a.FRAMEBUFFER,ze.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ve,a.TEXTURE_2D,null,0);i.bindFramebuffer(a.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);const Te=k.texture.mipmaps;Te&&Te.length>0?i.bindFramebuffer(a.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):i.bindFramebuffer(a.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ve=0;Ve<T.length;Ve++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Ee|=a.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Ee|=a.STENCIL_BUFFER_BIT)),_e){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,ze.__webglColorRenderbuffer[Ve]);const et=s.get(T[Ve]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,et,0)}a.blitFramebuffer(0,0,ee,se,0,0,ee,se,Ee,a.NEAREST),p===!0&&(ot.length=0,Nt.length=0,ot.push(a.COLOR_ATTACHMENT0+Ve),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(ot.push(Pe),Nt.push(Pe),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Nt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ot))}if(i.bindFramebuffer(a.READ_FRAMEBUFFER,null),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),_e)for(let Ve=0;Ve<T.length;Ve++){i.bindFramebuffer(a.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ve,a.RENDERBUFFER,ze.__webglColorRenderbuffer[Ve]);const et=s.get(T[Ve]).__webglTexture;i.bindFramebuffer(a.FRAMEBUFFER,ze.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ve,a.TEXTURE_2D,et,0)}i.bindFramebuffer(a.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&p){const T=k.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function Xe(k){return Math.min(l.maxSamples,k.samples)}function mt(k){const T=s.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(k){const T=f.render.frame;v.get(k)!==T&&(v.set(k,T),k.update())}function ft(k,T){const ee=k.colorSpace,se=k.format,Ee=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ee!==al&&ee!==es&&(Yt.getTransfer(ee)===an?(se!==Vi||Ee!==oa)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",ee)),T}function nt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(g.width=k.naturalWidth||k.width,g.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(g.width=k.displayWidth,g.height=k.displayHeight):(g.width=k.width,g.height=k.height),g}this.allocateTextureUnit=N,this.resetTextureUnits=ie,this.getTextureUnits=K,this.setTextureUnits=Y,this.setTexture2D=q,this.setTexture2DArray=te,this.setTexture3D=Q,this.setTextureCube=le,this.rebindTextures=xt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=mt,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function GD(a,e){function i(s,l=es){let c;const f=Yt.getTransfer(l);if(s===oa)return a.UNSIGNED_BYTE;if(s===T0)return a.UNSIGNED_SHORT_4_4_4_4;if(s===A0)return a.UNSIGNED_SHORT_5_5_5_1;if(s===uS)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===fS)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===lS)return a.BYTE;if(s===cS)return a.SHORT;if(s===Sc)return a.UNSIGNED_SHORT;if(s===E0)return a.INT;if(s===Ha)return a.UNSIGNED_INT;if(s===Sa)return a.FLOAT;if(s===Ga)return a.HALF_FLOAT;if(s===dS)return a.ALPHA;if(s===hS)return a.RGB;if(s===Vi)return a.RGBA;if(s===pr)return a.DEPTH_COMPONENT;if(s===Ls)return a.DEPTH_STENCIL;if(s===pS)return a.RED;if(s===w0)return a.RED_INTEGER;if(s===Bs)return a.RG;if(s===C0)return a.RG_INTEGER;if(s===R0)return a.RGBA_INTEGER;if(s===Df||s===Nf||s===Uf||s===Lf)if(f===an)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Df)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Df)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uf)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Rm||s===Dm||s===Nm||s===Um)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Rm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Dm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Nm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Um)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Lm||s===Om||s===Pm||s===zm||s===Im||s===If||s===Fm)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Lm||s===Om)return f===an?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Pm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===zm)return c.COMPRESSED_R11_EAC;if(s===Im)return c.COMPRESSED_SIGNED_R11_EAC;if(s===If)return c.COMPRESSED_RG11_EAC;if(s===Fm)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Bm||s===km||s===Hm||s===Gm||s===Vm||s===Xm||s===jm||s===Ym||s===qm||s===Wm||s===Zm||s===Km||s===Qm||s===Jm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Bm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===km)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Xm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ym)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Wm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Zm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Km)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Qm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Jm)return f===an?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===$m||s===e0||s===t0)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===$m)return f===an?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===e0)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===t0)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===n0||s===i0||s===Ff||s===a0)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===n0)return c.COMPRESSED_RED_RGTC1_EXT;if(s===i0)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ff)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===a0)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===bc?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:i}}const VD=`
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

}`;class jD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new AS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new _i({vertexShader:VD,fragmentShader:XD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ca(new Rc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YD extends ns{constructor(e,i){super();const s=this;let l=null,c=1,f=null,h="local-floor",p=1,g=null,v=null,m=null,x=null,_=null,M=null;const w=typeof XRWebGLBinding<"u",S=new jD,b={},F=i.getContextAttributes();let B=null,R=null;const I=[],z=[],O=new vt;let E=null,P=null;const j=new sa;j.viewport=new zt;const X=new sa;X.viewport=new zt;const $=[j,X],ie=new JA;let K=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=I[J];return ce===void 0&&(ce=new Xp,I[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=I[J];return ce===void 0&&(ce=new Xp,I[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=I[J];return ce===void 0&&(ce=new Xp,I[J]=ce),ce.getHandSpace()};function N(J){const ce=z.indexOf(J.inputSource);if(ce===-1)return;const Ae=I[ce];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,g||f),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){l.removeEventListener("select",N),l.removeEventListener("selectstart",N),l.removeEventListener("selectend",N),l.removeEventListener("squeeze",N),l.removeEventListener("squeezestart",N),l.removeEventListener("squeezeend",N),l.removeEventListener("end",L),l.removeEventListener("inputsourceschange",q);for(let J=0;J<I.length;J++){const ce=z[J];ce!==null&&(z[J]=null,I[J].disconnect(ce))}K=null,Y=null,S.reset();for(const J in b)delete b[J];if(e.setRenderTarget(B),_=null,x=null,m=null,l=null,R=null,Ue.stop(),s.isPresenting=!1,e.setPixelRatio(E),e.setSize(O.width,O.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){c=J,s.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){h=J,s.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||f},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(J){if(l=J,l!==null){if(B=e.getRenderTarget(),l.addEventListener("select",N),l.addEventListener("selectstart",N),l.addEventListener("selectend",N),l.addEventListener("squeeze",N),l.addEventListener("squeezestart",N),l.addEventListener("squeezeend",N),l.addEventListener("end",L),l.addEventListener("inputsourceschange",q),F.xrCompatible!==!0&&await i.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(O),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Oe=null,xe=null;F.depth&&(xe=F.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=F.stencil?Ls:pr,Oe=F.stencil?bc:Ha);const we={colorFormat:i.RGBA8,depthFormat:xe,scaleFactor:c};m=this.getBinding(),x=m.createProjectionLayer(we),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),R=new Xn(x.textureWidth,x.textureHeight,{format:Vi,type:oa,depthTexture:new Ec(x.textureWidth,x.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:F.stencil,colorSpace:e.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Ae={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:c};_=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),R=new Xn(_.framebufferWidth,_.framebufferHeight,{format:Vi,type:oa,colorSpace:e.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),g=null,f=await l.requestReferenceSpace(h),Ue.setContext(l),Ue.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function q(J){for(let ce=0;ce<J.removed.length;ce++){const Ae=J.removed[ce],Oe=z.indexOf(Ae);Oe>=0&&(z[Oe]=null,I[Oe].disconnect(Ae))}for(let ce=0;ce<J.added.length;ce++){const Ae=J.added[ce];let Oe=z.indexOf(Ae);if(Oe===-1){for(let we=0;we<I.length;we++)if(we>=z.length){z.push(Ae),Oe=we;break}else if(z[we]===null){z[we]=Ae,Oe=we;break}if(Oe===-1)break}const xe=I[Oe];xe&&xe.connect(Ae)}}const te=new he,Q=new he;function le(J,ce,Ae){te.setFromMatrixPosition(ce.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);const Oe=te.distanceTo(Q),xe=ce.projectionMatrix.elements,we=Ae.projectionMatrix.elements,ut=xe[14]/(xe[10]-1),lt=xe[14]/(xe[10]+1),xt=(xe[9]+1)/xe[5],yt=(xe[9]-1)/xe[5],ct=(xe[8]-1)/xe[0],ot=(we[8]+1)/we[0],Nt=ut*ct,Me=ut*ot,Xe=Oe/(-ct+ot),mt=Xe*-ct;if(ce.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(mt),J.translateZ(Xe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),xe[10]===-1)J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const W=ut+Xe,ft=lt+Xe,nt=Nt-mt,k=Me+(Oe-mt),T=xt*lt/ft*W,ee=yt*lt/ft*W;J.projectionMatrix.makePerspective(nt,k,T,ee,W,ft),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Re(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(l===null)return;let ce=J.near,Ae=J.far;S.texture!==null&&(S.depthNear>0&&(ce=S.depthNear),S.depthFar>0&&(Ae=S.depthFar)),ie.near=X.near=j.near=ce,ie.far=X.far=j.far=Ae,(K!==ie.near||Y!==ie.far)&&(l.updateRenderState({depthNear:ie.near,depthFar:ie.far}),K=ie.near,Y=ie.far),ie.layers.mask=J.layers.mask|6,j.layers.mask=ie.layers.mask&-5,X.layers.mask=ie.layers.mask&-3;const Oe=J.parent,xe=ie.cameras;Re(ie,Oe);for(let we=0;we<xe.length;we++)Re(xe[we],Oe);xe.length===2?le(ie,j,X):ie.projectionMatrix.copy(j.projectionMatrix),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Ie(J,ie,Oe)};function Ie(J,ce,Ae){Ae===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(x===null&&_===null))return p},this.setFoveation=function(J){p=J,x!==null&&(x.fixedFoveation=J),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=J)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ie)},this.getCameraTexture=function(J){return b[J]};let V=null;function ue(J,ce){if(v=ce.getViewerPose(g||f),M=ce,v!==null){const Ae=v.views;_!==null&&(e.setRenderTargetFramebuffer(R,_.framebuffer),e.setRenderTarget(R));let Oe=!1;Ae.length!==ie.cameras.length&&(ie.cameras.length=0,Oe=!0);for(let lt=0;lt<Ae.length;lt++){const xt=Ae[lt];let yt=null;if(_!==null)yt=_.getViewport(xt);else{const ot=m.getViewSubImage(x,xt);yt=ot.viewport,lt===0&&(e.setRenderTargetTextures(R,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(R))}let ct=$[lt];ct===void 0&&(ct=new sa,ct.layers.enable(lt),ct.viewport=new zt,$[lt]=ct),ct.matrix.fromArray(xt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(xt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(yt.x,yt.y,yt.width,yt.height),lt===0&&(ie.matrix.copy(ct.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),Oe===!0&&ie.cameras.push(ct)}const xe=l.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){m=s.getBinding();const lt=m.getDepthInformation(Ae[0]);lt&&lt.isValid&&lt.texture&&S.init(lt,l.renderState)}if(xe&&xe.includes("camera-access")&&w){e.state.unbindTexture(),m=s.getBinding();for(let lt=0;lt<Ae.length;lt++){const xt=Ae[lt].camera;if(xt){let yt=b[xt];yt||(yt=new AS,b[xt]=yt);const ct=m.getCameraImage(xt);yt.sourceTexture=ct}}}}for(let Ae=0;Ae<I.length;Ae++){const Oe=z[Ae],xe=I[Ae];Oe!==null&&xe!==void 0&&xe.update(Oe,ce,g||f)}V&&V(J,ce),ce.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ce}),M=null}const Ue=new OS;Ue.setAnimationLoop(ue),this.setAnimationLoop=function(J){V=J},this.dispose=function(){}}}const qD=new An,HS=new At;HS.set(-1,0,0,0,1,0,0,0,1);function WD(a,e){function i(S,b){S.matrixAutoUpdate===!0&&S.updateMatrix(),b.value.copy(S.matrix)}function s(S,b){b.color.getRGB(S.fogColor.value,US(a)),b.isFog?(S.fogNear.value=b.near,S.fogFar.value=b.far):b.isFogExp2&&(S.fogDensity.value=b.density)}function l(S,b,F,B,R){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?c(S,b):b.isMeshLambertMaterial?(c(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(c(S,b),m(S,b)):b.isMeshPhongMaterial?(c(S,b),v(S,b),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(c(S,b),x(S,b),b.isMeshPhysicalMaterial&&_(S,b,R)):b.isMeshMatcapMaterial?(c(S,b),M(S,b)):b.isMeshDepthMaterial?c(S,b):b.isMeshDistanceMaterial?(c(S,b),w(S,b)):b.isMeshNormalMaterial?c(S,b):b.isLineBasicMaterial?(f(S,b),b.isLineDashedMaterial&&h(S,b)):b.isPointsMaterial?p(S,b,F,B):b.isSpriteMaterial?g(S,b):b.isShadowMaterial?(S.color.value.copy(b.color),S.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function c(S,b){S.opacity.value=b.opacity,b.color&&S.diffuse.value.copy(b.color),b.emissive&&S.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(S.map.value=b.map,i(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,i(b.alphaMap,S.alphaMapTransform)),b.bumpMap&&(S.bumpMap.value=b.bumpMap,i(b.bumpMap,S.bumpMapTransform),S.bumpScale.value=b.bumpScale,b.side===Di&&(S.bumpScale.value*=-1)),b.normalMap&&(S.normalMap.value=b.normalMap,i(b.normalMap,S.normalMapTransform),S.normalScale.value.copy(b.normalScale),b.side===Di&&S.normalScale.value.negate()),b.displacementMap&&(S.displacementMap.value=b.displacementMap,i(b.displacementMap,S.displacementMapTransform),S.displacementScale.value=b.displacementScale,S.displacementBias.value=b.displacementBias),b.emissiveMap&&(S.emissiveMap.value=b.emissiveMap,i(b.emissiveMap,S.emissiveMapTransform)),b.specularMap&&(S.specularMap.value=b.specularMap,i(b.specularMap,S.specularMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest);const F=e.get(b),B=F.envMap,R=F.envMapRotation;B&&(S.envMap.value=B,S.envMapRotation.value.setFromMatrix4(qD.makeRotationFromEuler(R)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(HS),S.reflectivity.value=b.reflectivity,S.ior.value=b.ior,S.refractionRatio.value=b.refractionRatio),b.lightMap&&(S.lightMap.value=b.lightMap,S.lightMapIntensity.value=b.lightMapIntensity,i(b.lightMap,S.lightMapTransform)),b.aoMap&&(S.aoMap.value=b.aoMap,S.aoMapIntensity.value=b.aoMapIntensity,i(b.aoMap,S.aoMapTransform))}function f(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,b.map&&(S.map.value=b.map,i(b.map,S.mapTransform))}function h(S,b){S.dashSize.value=b.dashSize,S.totalSize.value=b.dashSize+b.gapSize,S.scale.value=b.scale}function p(S,b,F,B){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.size.value=b.size*F,S.scale.value=B*.5,b.map&&(S.map.value=b.map,i(b.map,S.uvTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,i(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function g(S,b){S.diffuse.value.copy(b.color),S.opacity.value=b.opacity,S.rotation.value=b.rotation,b.map&&(S.map.value=b.map,i(b.map,S.mapTransform)),b.alphaMap&&(S.alphaMap.value=b.alphaMap,i(b.alphaMap,S.alphaMapTransform)),b.alphaTest>0&&(S.alphaTest.value=b.alphaTest)}function v(S,b){S.specular.value.copy(b.specular),S.shininess.value=Math.max(b.shininess,1e-4)}function m(S,b){b.gradientMap&&(S.gradientMap.value=b.gradientMap)}function x(S,b){S.metalness.value=b.metalness,b.metalnessMap&&(S.metalnessMap.value=b.metalnessMap,i(b.metalnessMap,S.metalnessMapTransform)),S.roughness.value=b.roughness,b.roughnessMap&&(S.roughnessMap.value=b.roughnessMap,i(b.roughnessMap,S.roughnessMapTransform)),b.envMap&&(S.envMapIntensity.value=b.envMapIntensity)}function _(S,b,F){S.ior.value=b.ior,b.sheen>0&&(S.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),S.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(S.sheenColorMap.value=b.sheenColorMap,i(b.sheenColorMap,S.sheenColorMapTransform)),b.sheenRoughnessMap&&(S.sheenRoughnessMap.value=b.sheenRoughnessMap,i(b.sheenRoughnessMap,S.sheenRoughnessMapTransform))),b.clearcoat>0&&(S.clearcoat.value=b.clearcoat,S.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(S.clearcoatMap.value=b.clearcoatMap,i(b.clearcoatMap,S.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,i(b.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(S.clearcoatNormalMap.value=b.clearcoatNormalMap,i(b.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Di&&S.clearcoatNormalScale.value.negate())),b.dispersion>0&&(S.dispersion.value=b.dispersion),b.retroreflectivity>0&&(S.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(S.iridescence.value=b.iridescence,S.iridescenceIOR.value=b.iridescenceIOR,S.iridescenceThicknessMinimum.value=b.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=b.iridescenceThicknessRange[1],b.iridescenceMap&&(S.iridescenceMap.value=b.iridescenceMap,i(b.iridescenceMap,S.iridescenceMapTransform)),b.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=b.iridescenceThicknessMap,i(b.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),b.transmission>0&&(S.transmission.value=b.transmission,S.transmissionSamplerMap.value=F.texture,S.transmissionSamplerSize.value.set(F.width,F.height),b.transmissionMap&&(S.transmissionMap.value=b.transmissionMap,i(b.transmissionMap,S.transmissionMapTransform)),S.thickness.value=b.thickness,b.thicknessMap&&(S.thicknessMap.value=b.thicknessMap,i(b.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=b.attenuationDistance,S.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(S.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(S.anisotropyMap.value=b.anisotropyMap,i(b.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=b.specularIntensity,S.specularColor.value.copy(b.specularColor),b.specularColorMap&&(S.specularColorMap.value=b.specularColorMap,i(b.specularColorMap,S.specularColorMapTransform)),b.specularIntensityMap&&(S.specularIntensityMap.value=b.specularIntensityMap,i(b.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,b){b.matcap&&(S.matcap.value=b.matcap)}function w(S,b){const F=e.get(b).light;S.referencePosition.value.setFromMatrixPosition(F.matrixWorld),S.nearDistance.value=F.shadow.camera.near,S.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function ZD(a,e,i,s){let l={},c={},f=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,I){const z=I.program;s.uniformBlockBinding(R,z)}function g(R,I){let z=l[R.id];z===void 0&&(S(R),z=v(R),l[R.id]=z,R.addEventListener("dispose",F));const O=I.program;s.updateUBOMapping(R,O);const E=e.render.frame;c[R.id]!==E&&(x(R),c[R.id]=E)}function v(R){const I=m();R.__bindingPointIndex=I;const z=a.createBuffer(),O=R.__size,E=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,z),a.bufferData(a.UNIFORM_BUFFER,O,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,I,z),z}function m(){for(let R=0;R<h;R++)if(f.indexOf(R)===-1)return f.push(R),R;return Wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(R){const I=l[R.id],z=R.uniforms,O=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,I);for(let E=0,P=z.length;E<P;E++){const j=z[E];if(Array.isArray(j))for(let X=0,$=j.length;X<$;X++)_(j[X],E,X,O);else _(j,E,0,O)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function _(R,I,z,O){if(w(R,I,z,O)===!0){const E=R.__offset,P=R.value;if(Array.isArray(P)){let j=0;for(let X=0;X<P.length;X++){const $=P[X],ie=b($);M($,R.__data,j),typeof $!="number"&&typeof $!="boolean"&&!$.isMatrix3&&!ArrayBuffer.isView($)&&(j+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(P,R.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,E,R.__data)}}function M(R,I,z){typeof R=="number"||typeof R=="boolean"?I[0]=R:R.isMatrix3?(I[0]=R.elements[0],I[1]=R.elements[1],I[2]=R.elements[2],I[3]=0,I[4]=R.elements[3],I[5]=R.elements[4],I[6]=R.elements[5],I[7]=0,I[8]=R.elements[6],I[9]=R.elements[7],I[10]=R.elements[8],I[11]=0):ArrayBuffer.isView(R)?I.set(new R.constructor(R.buffer,R.byteOffset,I.length)):R.toArray(I,z)}function w(R,I,z,O){const E=R.value,P=I+"_"+z;if(O[P]===void 0)return typeof E=="number"||typeof E=="boolean"?O[P]=E:ArrayBuffer.isView(E)?O[P]=E.slice():O[P]=E.clone(),!0;{const j=O[P];if(typeof E=="number"||typeof E=="boolean"){if(j!==E)return O[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(j.equals(E)===!1)return j.copy(E),!0}}return!1}function S(R){const I=R.uniforms;let z=0;const O=16;for(let P=0,j=I.length;P<j;P++){const X=Array.isArray(I[P])?I[P]:[I[P]];for(let $=0,ie=X.length;$<ie;$++){const K=X[$],Y=Array.isArray(K.value)?K.value:[K.value];for(let N=0,L=Y.length;N<L;N++){const q=Y[N],te=b(q),Q=z%O,le=Q%te.boundary,Re=Q+le;z+=le,Re!==0&&O-Re<te.storage&&(z+=O-Re),K.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=z,z+=te.storage}}}const E=z%O;return E>0&&(z+=O-E),R.__size=z,R.__cache={},this}function b(R){const I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(I.boundary=16,I.storage=R.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",R),I}function F(R){const I=R.target;I.removeEventListener("dispose",F);const z=f.indexOf(I.__bindingPointIndex);f.splice(z,1),a.deleteBuffer(l[I.id]),delete l[I.id],delete c[I.id]}function B(){for(const R in l)a.deleteBuffer(l[R]);f=[],l={},c={}}return{bind:p,update:g,dispose:B}}const KD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let za=null;function QD(){return za===null&&(za=new I0(KD,16,16,Bs,Ga),za.name="DFG_LUT",za.minFilter=Vn,za.magFilter=Vn,za.wrapS=fr,za.wrapT=fr,za.generateMipmaps=!1,za.needsUpdate=!0),za}class JD{constructor(e={}){const{canvas:i=B2(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:x=!1,outputBufferType:_=oa}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=f;const w=_,S=new Set([R0,C0,w0]),b=new Set([oa,Ha,Sc,bc,T0,A0]),F=new Uint32Array(4),B=new Int32Array(4),R=new he;let I=null,z=null;const O=[],E=[];let P=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ka,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const j=this;let X=!1,$=null,ie=null,K=null,Y=null;this._outputColorSpace=ra;let N=0,L=0,q=null,te=-1,Q=null;const le=new zt,Re=new zt;let Ie=null;const V=new Zt(0);let ue=0,Ue=i.width,J=i.height,ce=1,Ae=null,Oe=null;const xe=new zt(0,0,Ue,J),we=new zt(0,0,Ue,J);let ut=!1;const lt=new ES;let xt=!1,yt=!1;const ct=new An,ot=new he,Nt=new zt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function mt(){return q===null?ce:1}let W=s;function ft(D,ne){return i.getContext(D,ne)}let nt,k,T,ee,se,Ee,Pe,ze,_e,Te,Ve,et,He,Fe,je,dt,St,re,Ge,G,ke,qe,Le;try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${M0}`),i.addEventListener("webglcontextlost",Ot,!1),i.addEventListener("webglcontextrestored",bt,!1),i.addEventListener("webglcontextcreationerror",ti,!1),W===null){const ne="webgl2";if(W=ft(ne,D),W===null)throw ft(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(D){throw i.removeEventListener("webglcontextlost",Ot,!1),i.removeEventListener("webglcontextrestored",bt,!1),i.removeEventListener("webglcontextcreationerror",ti,!1),Wt("WebGLRenderer: "+D.message),D}function rt(){nt=new QC(W),nt.init(),ke=new GD(W,nt),k=new HC(W,nt,e,ke),T=new kD(W,nt),k.reversedDepthBuffer&&x&&T.buffers.depth.setReversed(!0),ie=W.createFramebuffer(),K=W.createFramebuffer(),Y=W.createFramebuffer(),ee=new eR(W),se=new AD,Ee=new HD(W,nt,T,se,k,ke,ee),Pe=new KC(j),ze=new n3(W),qe=new BC(W,ze),_e=new JC(W,ze,ee,qe),Te=new nR(W,_e,ze,qe,ee),re=new tR(W,k,Ee),je=new GC(se),Ve=new TD(j,Pe,nt,k,qe,je),et=new WD(j,se),He=new CD,Fe=new OD(nt),St=new FC(j,Pe,T,Te,M,p),dt=new BD(j,Te,k),Le=new ZD(W,ee,k,T),Ge=new kC(W,nt,ee),G=new $C(W,nt,ee),ee.programs=Ve.programs,j.capabilities=k,j.extensions=nt,j.properties=se,j.renderLists=He,j.shadowMap=dt,j.state=T,j.info=ee}w!==oa&&(P=new aR(w,i.width,i.height,h,l,c));const We=new YD(j,W);this.xr=We,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const D=nt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=nt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(D){D!==void 0&&(ce=D,this.setSize(Ue,J,!1))},this.getSize=function(D){return D.set(Ue,J)},this.setSize=function(D,ne,ye=!0){if(We.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=D,J=ne,i.width=Math.floor(D*ce),i.height=Math.floor(ne*ce),ye===!0&&(i.style.width=D+"px",i.style.height=ne+"px"),P!==null&&P.setSize(i.width,i.height),this.setViewport(0,0,D,ne)},this.getDrawingBufferSize=function(D){return D.set(Ue*ce,J*ce).floor()},this.setDrawingBufferSize=function(D,ne,ye){Ue=D,J=ne,ce=ye,i.width=Math.floor(D*ye),i.height=Math.floor(ne*ye),this.setViewport(0,0,D,ne)},this.setEffects=function(D){if(w===oa){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let ne=0;ne<D.length;ne++)if(D[ne].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(le)},this.getViewport=function(D){return D.copy(xe)},this.setViewport=function(D,ne,ye,pe){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,ne,ye,pe),T.viewport(le.copy(xe).multiplyScalar(ce).round())},this.getScissor=function(D){return D.copy(we)},this.setScissor=function(D,ne,ye,pe){D.isVector4?we.set(D.x,D.y,D.z,D.w):we.set(D,ne,ye,pe),T.scissor(Re.copy(we).multiplyScalar(ce).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(D){T.setScissorTest(ut=D)},this.setOpaqueSort=function(D){Ae=D},this.setTransparentSort=function(D){Oe=D},this.getClearColor=function(D){return D.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(D=!0,ne=!0,ye=!0){let pe=0;if(D){let ge=!1;if(q!==null){const Ke=q.texture.format;ge=S.has(Ke)}if(ge){const Ke=q.texture.type,$e=b.has(Ke),Ye=St.getClearColor(),tt=St.getClearAlpha(),at=Ye.r,C=Ye.g,H=Ye.b;$e?(F[0]=at,F[1]=C,F[2]=H,F[3]=tt,W.clearBufferuiv(W.COLOR,0,F)):(B[0]=at,B[1]=C,B[2]=H,B[3]=tt,W.clearBufferiv(W.COLOR,0,B))}else pe|=W.COLOR_BUFFER_BIT}ne&&(pe|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(pe|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pe!==0&&W.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),$=D},this.dispose=function(){i.removeEventListener("webglcontextlost",Ot,!1),i.removeEventListener("webglcontextrestored",bt,!1),i.removeEventListener("webglcontextcreationerror",ti,!1),St.dispose(),He.dispose(),Fe.dispose(),se.dispose(),Pe.dispose(),Te.dispose(),qe.dispose(),Le.dispose(),Ve.dispose(),We.dispose(),We.removeEventListener("sessionstart",qi),We.removeEventListener("sessionend",mn),gt.stop()};function Ot(D){D.preventDefault(),Gf("WebGLRenderer: Context Lost."),X=!0}function bt(){Gf("WebGLRenderer: Context Restored."),X=!1;const D=ee.autoReset,ne=dt.enabled,ye=dt.autoUpdate,pe=dt.needsUpdate,ge=dt.type;rt(),ee.autoReset=D,dt.enabled=ne,dt.autoUpdate=ye,dt.needsUpdate=pe,dt.type=ge}function ti(D){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function zn(D){const ne=D.target;ne.removeEventListener("dispose",zn),ba(ne)}function ba(D){mr(D),se.remove(D)}function mr(D){const ne=se.get(D).programs;ne!==void 0&&(ne.forEach(function(ye){Ve.releaseProgram(ye)}),D.isShaderMaterial&&Ve.releaseShaderCache(D))}this.renderBufferDirect=function(D,ne,ye,pe,ge,Ke){ne===null&&(ne=Me);const $e=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Ye=is(D,ne,ye,pe,ge);T.setMaterial(pe,$e);let tt=ye.index,at=1;if(pe.wireframe===!0){if(tt=_e.getWireframeAttribute(ye),tt===void 0)return;at=2}const C=ye.drawRange,H=ye.attributes.position;let be=C.start*at,Be=(C.start+C.count)*at;Ke!==null&&(be=Math.max(be,Ke.start*at),Be=Math.min(Be,(Ke.start+Ke.count)*at)),tt!==null?(be=Math.max(be,0),Be=Math.min(Be,tt.count)):H!=null&&(be=Math.max(be,0),Be=Math.min(Be,H.count));const ht=Be-be;if(ht<0||ht===1/0)return;qe.setup(ge,pe,Ye,ye,tt);let Pt,jt=Ge;if(tt!==null&&(Pt=ze.get(tt),jt=G,jt.setIndex(Pt)),ge.isMesh)pe.wireframe===!0?(T.setLineWidth(pe.wireframeLinewidth*mt()),jt.setMode(W.LINES)):jt.setMode(W.TRIANGLES);else if(ge.isLine){let _n=pe.linewidth;_n===void 0&&(_n=1),T.setLineWidth(_n*mt()),ge.isLineSegments?jt.setMode(W.LINES):ge.isLineLoop?jt.setMode(W.LINE_LOOP):jt.setMode(W.LINE_STRIP)}else ge.isPoints?jt.setMode(W.POINTS):ge.isSprite&&jt.setMode(W.TRIANGLES);if(ge.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))jt.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{const _n=ge._multiDrawStarts,Qe=ge._multiDrawCounts,cn=ge._multiDrawCount,Rt=tt?ze.get(tt).bytesPerElement:1,Fn=se.get(pe).currentProgram.getUniforms();for(let ui=0;ui<cn;ui++)Fn.setValue(W,"_gl_DrawID",ui),jt.render(_n[ui]/Rt,Qe[ui])}else if(ge.isInstancedMesh)jt.renderInstances(be,ht,ge.count);else if(ye.isInstancedBufferGeometry){const _n=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,Qe=Math.min(ye.instanceCount,_n);jt.renderInstances(be,ht,Qe)}else jt.render(be,ht)};function ni(D,ne,ye,pe){$!==null&&D.isNodeMaterial&&$.setObject(pe,D),xt===!0&&je.setState(D,ye,!1),D.transparent===!0&&D.side===_a&&D.forceSinglePass===!1?(D.side=Di,D.needsUpdate=!0,Ma(D,ne,pe),D.side=Is,D.needsUpdate=!0,Ma(D,ne,pe),D.side=_a):Ma(D,ne,pe)}this.compile=function(D,ne,ye=null){ye===null&&(ye=D),$!==null&&$.renderStart(D,ne,ye),z=Fe.get(ye),z.init(ne),E.push(z),ye.traverseVisible(function(ge){ge.isLight&&ge.layers.test(ne.layers)&&(z.pushLight(ge),ge.castShadow&&z.pushShadow(ge))}),D!==ye&&D.traverseVisible(function(ge){ge.isLight&&ge.layers.test(ne.layers)&&(z.pushLight(ge),ge.castShadow&&z.pushShadow(ge))}),z.setupLights(),$!==null&&$.updateLights(z.state.lightsArray),yt=this.localClippingEnabled,xt=je.init(this.clippingPlanes,yt),xt===!0&&je.setGlobalState(this.clippingPlanes,ne),$!==null&&dt.render(z.state.shadowsArray,ye,ne);const pe=new Set;return D.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;const Ke=ge.material;if(Ke)if(Array.isArray(Ke))for(let $e=0;$e<Ke.length;$e++){const Ye=Ke[$e];ni(Ye,ye,ne,ge),pe.add(Ye)}else ni(Ke,ye,ne,ge),pe.add(Ke)}),z=E.pop(),$!==null&&$.renderEnd(),pe},this.compileAsync=function(D,ne,ye=null){const pe=this.compile(D,ne,ye);return new Promise(ge=>{function Ke(){if(pe.forEach(function($e){const tt=se.get($e).currentProgram;(tt===void 0||tt.isReady())&&pe.delete($e)}),pe.size===0){ge(D);return}setTimeout(Ke,10)}nt.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let ci=null;function In(D){ci&&ci(D)}function qi(){gt.stop()}function mn(){gt.start()}const gt=new OS;gt.setAnimationLoop(In),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(D){ci=D,We.setAnimationLoop(D),D===null?gt.stop():gt.start()},We.addEventListener("sessionstart",qi),We.addEventListener("sessionend",mn),this.render=function(D,ne){if(ne!==void 0&&ne.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;$!==null&&$.renderStart(D,ne);const ye=We.enabled===!0&&We.isPresenting===!0,pe=P!==null&&(q===null||ye)&&P.begin(j,q);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(ne),ne=We.getCamera()),D.isScene===!0&&D.onBeforeRender(j,D,ne,q),z=Fe.get(D,E.length),z.init(ne),z.state.textureUnits=Ee.getTextureUnits(),E.push(z),ct.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),lt.setFromProjectionMatrix(ct,Ba,ne.reversedDepth),yt=this.localClippingEnabled,xt=je.init(this.clippingPlanes,yt),I=He.get(D,O.length),I.init(),O.push(I),We.enabled===!0&&We.isPresenting===!0){const $e=j.xr.getDepthSensingMesh();$e!==null&&gr($e,ne,-1/0,j.sortObjects)}gr(D,ne,0,j.sortObjects),I.finish(),$!==null&&$.updateLights(z.state.lightsArray),j.sortObjects===!0&&I.sort(Ae,Oe),Xe=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Xe&&St.addToRenderList(I,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xt===!0&&je.beginShadows();const ge=z.state.shadowsArray;if(dt.render(ge,D,ne),xt===!0&&je.endShadows(),(pe&&P.hasRenderPass())===!1){const $e=I.opaque,Ye=I.transmissive;if(z.setupLights(),ne.isArrayCamera){const tt=ne.cameras;if(Ye.length>0)for(let at=0,C=tt.length;at<C;at++){const H=tt[at];Ni($e,Ye,D,H)}Xe&&St.render(D);for(let at=0,C=tt.length;at<C;at++){const H=tt[at];vr(I,D,H,H.viewport)}}else Ye.length>0&&Ni($e,Ye,D,ne),Xe&&St.render(D),vr(I,D,ne)}q!==null&&L===0&&(Ee.updateMultisampleRenderTarget(q),Ee.updateRenderTargetMipmap(q)),pe&&P.end(j),D.isScene===!0&&D.onAfterRender(j,D,ne),qe.resetDefaultState(),te=-1,Q=null,E.pop(),E.length>0?(z=E[E.length-1],Ee.setTextureUnits(z.state.textureUnits),xt===!0&&je.setGlobalState(j.clippingPlanes,z.state.camera)):z=null,O.pop(),O.length>0?I=O[O.length-1]:I=null,$!==null&&$.renderEnd()};function gr(D,ne,ye,pe){if(D.visible===!1)return;if(D.layers.test(ne.layers)){if(D.isGroup)ye=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ne);else if(D.isLightProbeGrid)z.pushLightProbeGrid(D);else if(D.isLight)z.pushLight(D),D.castShadow&&z.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||D.intersectsFrustum(lt)){pe&&Nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ct);const $e=Te.update(D),Ye=D.material;Ye.visible&&I.push(D,$e,Ye,ye,Nt.z,null,ne)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||D.intersectsFrustum(lt))){const $e=Te.update(D),Ye=D.material;if(pe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Nt.copy(D.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Nt.copy($e.boundingSphere.center)),Nt.applyMatrix4(D.matrixWorld).applyMatrix4(ct)),Array.isArray(Ye)){const tt=$e.groups;for(let at=0,C=tt.length;at<C;at++){const H=tt[at],be=Ye[H.materialIndex];be&&be.visible&&I.push(D,$e,be,ye,Nt.z,H,ne)}}else Ye.visible&&I.push(D,$e,Ye,ye,Nt.z,null,ne)}}const Ke=D.children;for(let $e=0,Ye=Ke.length;$e<Ye;$e++)gr(Ke[$e],ne,ye,pe)}function vr(D,ne,ye,pe){const{opaque:ge,transmissive:Ke,transparent:$e}=D;z.setupLightsView(ye),xt===!0&&je.setGlobalState(j.clippingPlanes,ye),pe&&T.viewport(le.copy(pe)),ge.length>0&&Wi(ge,ne,ye),Ke.length>0&&Wi(Ke,ne,ye),$e.length>0&&Wi($e,ne,ye),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ni(D,ne,ye,pe){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[pe.id]===void 0){const be=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[pe.id]=new Xn(1,1,{generateMipmaps:!0,type:be?Ga:oa,minFilter:Us,samples:Math.max(4,k.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}const Ke=z.state.transmissionRenderTarget[pe.id],$e=pe.viewport||le;Ke.setSize($e.z*j.transmissionResolutionScale,$e.w*j.transmissionResolutionScale);const Ye=j.getRenderTarget(),tt=j.getActiveCubeFace(),at=j.getActiveMipmapLevel();j.setRenderTarget(Ke),j.getClearColor(V),ue=j.getClearAlpha(),ue<1&&j.setClearColor(16777215,.5),j.clear(),Xe&&St.render(ye);const C=j.toneMapping;j.toneMapping=ka;const H=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),z.setupLightsView(pe),xt===!0&&je.setGlobalState(j.clippingPlanes,pe),Wi(D,ye,pe),Ee.updateMultisampleRenderTarget(Ke),Ee.updateRenderTargetMipmap(Ke),nt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Be=0,ht=ne.length;Be<ht;Be++){const Pt=ne[Be],{object:jt,geometry:_n,material:Qe,group:cn}=Pt;if(Qe.side===_a&&jt.layers.test(pe.layers)){const Rt=Qe.side;Qe.side=Di,Qe.needsUpdate=!0,Si(jt,ye,pe,_n,Qe,cn),Qe.side=Rt,Qe.needsUpdate=!0,be=!0}}be===!0&&(Ee.updateMultisampleRenderTarget(Ke),Ee.updateRenderTargetMipmap(Ke))}j.setRenderTarget(Ye,tt,at),j.setClearColor(V,ue),H!==void 0&&(pe.viewport=H),j.toneMapping=C}function Wi(D,ne,ye){const pe=ne.isScene===!0?ne.overrideMaterial:null;for(let ge=0,Ke=D.length;ge<Ke;ge++){const $e=D[ge],{object:Ye,geometry:tt,group:at}=$e;let C=$e.material;C.allowOverride===!0&&pe!==null&&(C=pe),Ye.layers.test(ye.layers)&&Si(Ye,ne,ye,tt,C,at)}}function Si(D,ne,ye,pe,ge,Ke){$!==null&&ge.isNodeMaterial&&$.setObject(D,ge),D.onBeforeRender(j,ne,ye,pe,ge,Ke),D.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ge.onBeforeRender(j,ne,ye,pe,D,Ke),ge.transparent===!0&&ge.side===_a&&ge.forceSinglePass===!1?(ge.side=Di,ge.needsUpdate=!0,j.renderBufferDirect(ye,ne,pe,ge,D,Ke),ge.side=Is,ge.needsUpdate=!0,j.renderBufferDirect(ye,ne,pe,ge,D,Ke),ge.side=_a):j.renderBufferDirect(ye,ne,pe,ge,D,Ke),D.onAfterRender(j,ne,ye,pe,ge,Ke)}function Ma(D,ne,ye){ne.isScene!==!0&&(ne=Me);const pe=se.get(D),ge=z.state.lights,Ke=z.state.shadowsArray,$e=ge.state.version,Ye=Ve.getParameters(D,ge.state,Ke,ne,ye,z.state.lightProbeGridArray),tt=Ve.getProgramCacheKey(Ye);let at=pe.programs;pe.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?ne.environment:null,pe.fog=ne.fog;const C=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;pe.envMap=Pe.get(D.envMap||pe.environment,C),pe.envMapRotation=pe.environment!==null&&D.envMap===null?ne.environmentRotation:D.envMapRotation,at===void 0&&(D.addEventListener("dispose",zn),at=new Map,pe.programs=at);let H=at.get(tt);if(H!==void 0){if(pe.currentProgram===H&&pe.lightsStateVersion===$e)return Ft(D,Ye),H}else Ye.uniforms=Ve.getUniforms(D),$!==null&&D.isNodeMaterial&&$.build(D,ye,Ye),D.onBeforeCompile(Ye,j),H=Ve.acquireProgram(Ye,tt),at.set(tt,H),pe.uniforms=Ye.uniforms;const be=pe.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(be.clippingPlanes=je.uniform),Ft(D,Ye),pe.needsLights=Va(D),pe.lightsStateVersion=$e,pe.needsLights&&(be.ambientLightColor.value=ge.state.ambient,be.lightProbe.value=ge.state.probe,be.sunLights.value=ge.state.sun,be.sunLightShadows.value=ge.state.sunShadow,be.directionalLights.value=ge.state.directional,be.directionalLightShadows.value=ge.state.directionalShadow,be.spotLights.value=ge.state.spot,be.spotLightShadows.value=ge.state.spotShadow,be.rectAreaLights.value=ge.state.rectArea,be.ltc_1.value=ge.state.rectAreaLTC1,be.ltc_2.value=ge.state.rectAreaLTC2,be.pointLights.value=ge.state.point,be.pointLightShadows.value=ge.state.pointShadow,be.hemisphereLights.value=ge.state.hemi,be.sunShadowMatrix.value=ge.state.sunShadowMatrix,be.sunShadowCascade.value=ge.state.sunShadowCascade,be.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,be.spotLightMatrix.value=ge.state.spotLightMatrix,be.spotLightMap.value=ge.state.spotLightMap,be.pointShadowMatrix.value=ge.state.pointShadowMatrix),pe.lightProbeGrid=z.state.lightProbeGridArray.length>0,pe.currentProgram=H,pe.uniformsList=null,H}function xr(D){if(D.uniformsList===null){const ne=D.currentProgram.getUniforms();D.uniformsList=Of.seqWithValue(ne.seq,D.uniforms)}return D.uniformsList}function Ft(D,ne){const ye=se.get(D);ye.outputColorSpace=ne.outputColorSpace,ye.batching=ne.batching,ye.batchingColor=ne.batchingColor,ye.instancing=ne.instancing,ye.instancingColor=ne.instancingColor,ye.instancingMorph=ne.instancingMorph,ye.skinning=ne.skinning,ye.morphTargets=ne.morphTargets,ye.morphNormals=ne.morphNormals,ye.morphColors=ne.morphColors,ye.morphTargetsCount=ne.morphTargetsCount,ye.numClippingPlanes=ne.numClippingPlanes,ye.numIntersection=ne.numClipIntersection,ye.vertexAlphas=ne.vertexAlphas,ye.vertexTangents=ne.vertexTangents,ye.toneMapping=ne.toneMapping}function _r(D,ne){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;R.setFromMatrixPosition(ne.matrixWorld);for(let ye=0,pe=D.length;ye<pe;ye++){const ge=D[ye];if(ge.texture!==null&&ge.boundingBox.containsPoint(R))return ge}return null}function is(D,ne,ye,pe,ge){ne.isScene!==!0&&(ne=Me),Ee.resetTextureUnits();const Ke=ne.fog,$e=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial?ne.environment:null,Ye=q===null?j.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Yt.workingColorSpace,tt=pe.isMeshStandardMaterial||pe.isMeshLambertMaterial&&!pe.envMap||pe.isMeshPhongMaterial&&!pe.envMap,at=Pe.get(pe.envMap||$e,tt),C=pe.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,H=!!ye.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),be=!!ye.morphAttributes.position,Be=!!ye.morphAttributes.normal,ht=!!ye.morphAttributes.color;let Pt=ka;pe.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pt=j.toneMapping);const jt=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,_n=jt!==void 0?jt.length:0,Qe=se.get(pe),cn=z.state.lights;if(xt===!0&&(yt===!0||D!==Q)){const Ht=D===Q&&pe.id===te;je.setState(pe,D,Ht)}let Rt=!1;pe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==cn.state.version||Qe.outputColorSpace!==Ye||ge.isBatchedMesh&&Qe.batching===!1||!ge.isBatchedMesh&&Qe.batching===!0||ge.isBatchedMesh&&Qe.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&Qe.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&Qe.instancing===!1||!ge.isInstancedMesh&&Qe.instancing===!0||ge.isSkinnedMesh&&Qe.skinning===!1||!ge.isSkinnedMesh&&Qe.skinning===!0||ge.isInstancedMesh&&Qe.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&Qe.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&Qe.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&Qe.instancingMorph===!1&&ge.morphTexture!==null||Qe.envMap!==at||pe.fog===!0&&Qe.fog!==Ke||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==je.numPlanes||Qe.numIntersection!==je.numIntersection)||Qe.vertexAlphas!==C||Qe.vertexTangents!==H||Qe.morphTargets!==be||Qe.morphNormals!==Be||Qe.morphColors!==ht||Qe.toneMapping!==Pt||Qe.morphTargetsCount!==_n||!!Qe.lightProbeGrid!=z.state.lightProbeGridArray.length>0)&&(Rt=!0):(Rt=!0,Qe.__version=pe.version);let Fn=Qe.currentProgram;Rt===!0&&(Fn=Ma(pe,ne,ge),$&&pe.isNodeMaterial&&$.onUpdateProgram(pe,Fn,Qe));let ui=!1,fi=!1,Ut=!1;const Qt=Fn.getUniforms(),un=Qe.uniforms;if(T.useProgram(Fn.program)&&(ui=!0,fi=!0,Ut=!0),pe.id!==te&&(te=pe.id,fi=!0),Qe.needsLights){const Ht=_r(z.state.lightProbeGridArray,ge);Qe.lightProbeGrid!==Ht&&(Qe.lightProbeGrid=Ht,fi=!0)}if(ui||Q!==D){T.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Qt.setValue(W,"projectionMatrix",D.projectionMatrix),Qt.setValue(W,"viewMatrix",D.matrixWorldInverse);const yn=Qt.map.cameraPosition;yn!==void 0&&yn.setValue(W,ot.setFromMatrixPosition(D.matrixWorld)),k.logarithmicDepthBuffer&&Qt.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Qt.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),Q!==D&&(Q=D,fi=!0,Ut=!0)}if(Qe.needsLights&&(cn.state.sunShadowMap.length>0&&Qt.setValue(W,"sunShadowMap",cn.state.sunShadowMap,Ee),cn.state.directionalShadowMap.length>0&&Qt.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,Ee),cn.state.spotShadowMap.length>0&&Qt.setValue(W,"spotShadowMap",cn.state.spotShadowMap,Ee),cn.state.pointShadowMap.length>0&&Qt.setValue(W,"pointShadowMap",cn.state.pointShadowMap,Ee)),ge.isSkinnedMesh){Qt.setOptional(W,ge,"bindMatrix"),Qt.setOptional(W,ge,"bindMatrixInverse");const Ht=ge.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Qt.setValue(W,"boneTexture",Ht.boneTexture,Ee))}ge.isBatchedMesh&&(Qt.setOptional(W,ge,"batchingTexture"),Qt.setValue(W,"batchingTexture",ge._matricesTexture,Ee),Qt.setOptional(W,ge,"batchingIdTexture"),Qt.setValue(W,"batchingIdTexture",ge._indirectTexture,Ee),Qt.setOptional(W,ge,"batchingColorTexture"),ge._colorsTexture!==null&&Qt.setValue(W,"batchingColorTexture",ge._colorsTexture,Ee));const Ui=ye.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&re.update(ge,ye,Fn),(fi||Qe.receiveShadow!==ge.receiveShadow)&&(Qe.receiveShadow=ge.receiveShadow,Qt.setValue(W,"receiveShadow",ge.receiveShadow)),(pe.isMeshStandardMaterial||pe.isMeshLambertMaterial||pe.isMeshPhongMaterial)&&pe.envMap===null&&ne.environment!==null&&(un.envMapIntensity.value=ne.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=QD()),fi){if(Qt.setValue(W,"toneMappingExposure",j.toneMappingExposure),Qe.needsLights&&as(un,Ut),Ke&&pe.fog===!0&&et.refreshFogUniforms(un,Ke),et.refreshMaterialUniforms(un,pe,ce,J,z.state.transmissionRenderTarget[D.id]),Qe.needsLights&&Qe.lightProbeGrid){const Ht=Qe.lightProbeGrid;un.probesSH.value=Ht.texture,un.probesMin.value.copy(Ht.boundingBox.min),un.probesMax.value.copy(Ht.boundingBox.max),un.probesResolution.value.copy(Ht.resolution)}Of.upload(W,xr(Qe),un,Ee)}if(pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Of.upload(W,xr(Qe),un,Ee),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Qt.setValue(W,"center",ge.center),Qt.setValue(W,"modelViewMatrix",ge.modelViewMatrix),Qt.setValue(W,"normalMatrix",ge.normalMatrix),Qt.setValue(W,"modelMatrix",ge.matrixWorld),pe.uniformsGroups!==void 0){const Ht=pe.uniformsGroups;for(let yn=0,Xa=Ht.length;yn<Xa;yn++){const Dc=Ht[yn];Le.update(Dc,Fn),Le.bind(Dc,Fn)}}return Fn}function as(D,ne){D.ambientLightColor.needsUpdate=ne,D.lightProbe.needsUpdate=ne,D.sunLights.needsUpdate=ne,D.sunLightShadows.needsUpdate=ne,D.directionalLights.needsUpdate=ne,D.directionalLightShadows.needsUpdate=ne,D.pointLights.needsUpdate=ne,D.pointLightShadows.needsUpdate=ne,D.spotLights.needsUpdate=ne,D.spotLightShadows.needsUpdate=ne,D.rectAreaLights.needsUpdate=ne,D.hemisphereLights.needsUpdate=ne}function Va(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(D,ne,ye){const pe=se.get(D);pe.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),se.get(D.texture).__webglTexture=ne,se.get(D.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:ye,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ne){const ye=se.get(D);ye.__webglFramebuffer=ne,ye.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(D,ne=0,ye=0){q=D,N=ne,L=ye;let pe=null,ge=!1,Ke=!1;if(D){const Ye=se.get(D);if(Ye.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(W.FRAMEBUFFER,Ye.__webglFramebuffer),le.copy(D.viewport),Re.copy(D.scissor),Ie=D.scissorTest,T.viewport(le),T.scissor(Re),T.setScissorTest(Ie),te=-1;return}else if(Ye.__webglFramebuffer===void 0)Ee.setupRenderTarget(D);else if(Ye.__hasExternalTextures)Ee.rebindTextures(D,se.get(D.texture).__webglTexture,se.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const C=D.depthTexture;if(Ye.__boundDepthTexture!==C){if(C!==null&&se.has(C)&&(D.width!==C.image.width||D.height!==C.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(D)}}const tt=D.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ke=!0);const at=se.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(at[ne])?pe=at[ne][ye]:pe=at[ne],ge=!0):D.samples>0&&Ee.useMultisampledRTT(D)===!1?pe=se.get(D).__webglMultisampledFramebuffer:Array.isArray(at)?pe=at[ye]:pe=at,le.copy(D.viewport),Re.copy(D.scissor),Ie=D.scissorTest}else le.copy(xe).multiplyScalar(ce).floor(),Re.copy(we).multiplyScalar(ce).floor(),Ie=ut;if(ye!==0&&(pe=ie),T.bindFramebuffer(W.FRAMEBUFFER,pe)&&T.drawBuffers(D,pe),T.viewport(le),T.scissor(Re),T.setScissorTest(Ie),ge){const Ye=se.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ye.__webglTexture,ye)}else if(Ke){const Ye=ne;for(let tt=0;tt<D.textures.length;tt++){const at=se.get(D.textures[tt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+tt,at.__webglTexture,ye,Ye)}}else if(D!==null&&ye!==0){const Ye=se.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ye.__webglTexture,ye)}te=-1};function ii(D){const ne=se.get(D);return(ne.__readFormat!==D.format||ne.__readType!==D.type)&&(ne.__readFormat=D.format,ne.__readType=D.type,ne.__formatReadable=k.textureFormatReadable(D.format),ne.__typeReadable=k.textureTypeReadable(D.type)),ne}this.readRenderTargetPixels=function(D,ne,ye,pe,ge,Ke,$e,Ye=0){if(!(D&&D.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=se.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt){T.bindFramebuffer(W.FRAMEBUFFER,tt);try{const at=D.textures[Ye],C=at.format,H=at.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ye);const be=ii(at);if(be.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=D.width-pe&&ye>=0&&ye<=D.height-ge&&W.readPixels(ne,ye,pe,ge,ke.convert(C),ke.convert(H),Ke)}finally{const at=q!==null?se.get(q).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(D,ne,ye,pe,ge,Ke,$e,Ye=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=se.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt)if(ne>=0&&ne<=D.width-pe&&ye>=0&&ye<=D.height-ge){T.bindFramebuffer(W.FRAMEBUFFER,tt);const at=D.textures[Ye],C=at.format,H=at.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ye);const be=ii(at);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Be),W.bufferData(W.PIXEL_PACK_BUFFER,Ke.byteLength,W.STREAM_READ),W.readPixels(ne,ye,pe,ge,ke.convert(C),ke.convert(H),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const ht=q!==null?se.get(q).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,ht);const Pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await k2(W,Pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Be),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ke),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Be),W.deleteSync(Pt),Ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ne=null,ye=0){const pe=Math.pow(2,-ye),ge=Math.floor(D.image.width*pe),Ke=Math.floor(D.image.height*pe),$e=ne!==null?ne.x:0,Ye=ne!==null?ne.y:0;Ee.setTexture2D(D,0),W.copyTexSubImage2D(W.TEXTURE_2D,ye,0,0,$e,Ye,ge,Ke),T.unbindTexture()},this.copyTextureToTexture=function(D,ne,ye=null,pe=null,ge=0,Ke=0){let $e,Ye,tt,at,C,H,be,Be,ht;const Pt=D.isCompressedTexture?D.mipmaps[Ke]:D.image;if(ye!==null)$e=ye.max.x-ye.min.x,Ye=ye.max.y-ye.min.y,tt=ye.isBox3?ye.max.z-ye.min.z:1,at=ye.min.x,C=ye.min.y,H=ye.isBox3?ye.min.z:0;else{const un=Math.pow(2,-ge);$e=Math.floor(Pt.width*un),Ye=Math.floor(Pt.height*un),D.isDataArrayTexture?tt=Pt.depth:D.isData3DTexture?tt=Math.floor(Pt.depth*un):tt=1,at=0,C=0,H=0}pe!==null?(be=pe.x,Be=pe.y,ht=pe.z):(be=0,Be=0,ht=0);const jt=ke.convert(ne.format),_n=ke.convert(ne.type);let Qe;ne.isData3DTexture?(Ee.setTexture3D(ne,0),Qe=W.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(Ee.setTexture2DArray(ne,0),Qe=W.TEXTURE_2D_ARRAY):(Ee.setTexture2D(ne,0),Qe=W.TEXTURE_2D),T.activeTexture(W.TEXTURE0),T.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ne.flipY),T.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),T.pixelStorei(W.UNPACK_ALIGNMENT,ne.unpackAlignment);const cn=T.getParameter(W.UNPACK_ROW_LENGTH),Rt=T.getParameter(W.UNPACK_IMAGE_HEIGHT),Fn=T.getParameter(W.UNPACK_SKIP_PIXELS),ui=T.getParameter(W.UNPACK_SKIP_ROWS),fi=T.getParameter(W.UNPACK_SKIP_IMAGES);T.pixelStorei(W.UNPACK_ROW_LENGTH,Pt.width),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pt.height),T.pixelStorei(W.UNPACK_SKIP_PIXELS,at),T.pixelStorei(W.UNPACK_SKIP_ROWS,C),T.pixelStorei(W.UNPACK_SKIP_IMAGES,H);const Ut=D.isDataArrayTexture||D.isData3DTexture,Qt=ne.isDataArrayTexture||ne.isData3DTexture;if(D.isDepthTexture){const un=se.get(D),Ui=se.get(ne),Ht=se.get(un.__renderTarget),yn=se.get(Ui.__renderTarget);T.bindFramebuffer(W.READ_FRAMEBUFFER,Ht.__webglFramebuffer),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Xa=0;Xa<tt;Xa++)Ut&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,se.get(D).__webglTexture,ge,H+Xa),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,se.get(ne).__webglTexture,Ke,ht+Xa)),W.blitFramebuffer(at,C,$e,Ye,be,Be,$e,Ye,W.DEPTH_BUFFER_BIT,W.NEAREST);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ge!==0||D.isRenderTargetTexture||se.has(D)){const un=se.get(D),Ui=se.get(ne);T.bindFramebuffer(W.READ_FRAMEBUFFER,K),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let Ht=0;Ht<tt;Ht++)Ut?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,un.__webglTexture,ge,H+Ht):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,un.__webglTexture,ge),Qt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ui.__webglTexture,Ke,ht+Ht):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ui.__webglTexture,Ke),ge!==0?W.blitFramebuffer(at,C,$e,Ye,be,Be,$e,Ye,W.COLOR_BUFFER_BIT,W.NEAREST):Qt?W.copyTexSubImage3D(Qe,Ke,be,Be,ht+Ht,at,C,$e,Ye):W.copyTexSubImage2D(Qe,Ke,be,Be,at,C,$e,Ye);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Qt?D.isDataTexture||D.isData3DTexture?W.texSubImage3D(Qe,Ke,be,Be,ht,$e,Ye,tt,jt,_n,Pt.data):ne.isCompressedArrayTexture?W.compressedTexSubImage3D(Qe,Ke,be,Be,ht,$e,Ye,tt,jt,Pt.data):W.texSubImage3D(Qe,Ke,be,Be,ht,$e,Ye,tt,jt,_n,Pt):D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ke,be,Be,$e,Ye,jt,_n,Pt.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ke,be,Be,Pt.width,Pt.height,jt,Pt.data):W.texSubImage2D(W.TEXTURE_2D,Ke,be,Be,$e,Ye,jt,_n,Pt);T.pixelStorei(W.UNPACK_ROW_LENGTH,cn),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),T.pixelStorei(W.UNPACK_SKIP_PIXELS,Fn),T.pixelStorei(W.UNPACK_SKIP_ROWS,ui),T.pixelStorei(W.UNPACK_SKIP_IMAGES,fi),Ke===0&&ne.generateMipmaps&&W.generateMipmap(Qe),T.unbindTexture()},this.initRenderTarget=function(D){se.get(D).__webglFramebuffer===void 0&&Ee.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ee.setTextureCube(D,0):D.isData3DTexture?Ee.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ee.setTexture2DArray(D,0):Ee.setTexture2D(D,0),T.unbindTexture()},this.resetState=function(){N=0,L=0,q=null,T.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Yt._getUnpackColorSpace()}}const x1={type:"change"},H0={type:"start"},GS={type:"end"},Ef=new z0,_1=new ur,$D=Math.cos(70*vS.DEG2RAD),Ln=new he,Ci=2*Math.PI,sn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fm=1e-6;class eN extends e3{constructor(e,i=null){super(e,i),this.state=sn.NONE,this.target=new he,this.cursor=new he,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qo.ROTATE,MIDDLE:Qo.DOLLY,RIGHT:Qo.PAN},this.touches={ONE:Zo.ROTATE,TWO:Zo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new he,this._lastQuaternion=new ts,this._lastTargetPosition=new he,this._quat=new ts().setFromUnitVectors(e.up,new he(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qy,this._sphericalDelta=new qy,this._scale=1,this._panOffset=new he,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new he,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nN.bind(this),this._onPointerDown=tN.bind(this),this._onPointerUp=iN.bind(this),this._onContextMenu=uN.bind(this),this._onMouseWheel=sN.bind(this),this._onKeyDown=oN.bind(this),this._onTouchStart=lN.bind(this),this._onTouchMove=cN.bind(this),this._onMouseDown=aN.bind(this),this._onMouseMove=rN.bind(this),this._interceptControlDown=fN.bind(this),this._interceptControlUp=dN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=sn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(x1),this.update(),this.state=sn.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;Ln.copy(i).sub(this.target),Ln.applyQuaternion(this._quat),this._spherical.setFromVector3(Ln),this.autoRotate&&this.state===sn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Ci:s>Math.PI&&(s-=Ci),l<-Math.PI?l+=Ci:l>Math.PI&&(l-=Ci),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(Ln.setFromSpherical(this._spherical),Ln.applyQuaternion(this._quatInverse),i.copy(this.target).add(Ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const h=Ln.length();f=this._clampDistance(h*this._scale);const p=h-f;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new he(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const g=new he(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(h),this.object.updateMatrixWorld(),f=Ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Ef.origin.copy(this.object.position),Ef.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ef.direction))<$D?this.object.lookAt(this.target):(_1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ef.intersectPlane(_1,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>fm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fm||this._lastTargetPosition.distanceToSquared(this.target)>fm?(this.dispatchEvent(x1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ci/60*this.autoRotateSpeed*e:Ci/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Ln.setFromMatrixColumn(i,0),Ln.multiplyScalar(-e),this._panOffset.add(Ln)}_panUp(e,i){this.screenSpacePanning===!0?Ln.setFromMatrixColumn(i,1):(Ln.setFromMatrixColumn(i,0),Ln.crossVectors(this.object.up,Ln)),Ln.multiplyScalar(e),this._panOffset.add(Ln)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Ln.copy(l).sub(this.target);let c=Ln.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,c=i-s.top,f=s.width,h=s.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/i.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),c=.5*(e.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/i.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(e.pageX+i.x)*.5,h=(e.pageY+i.y)*.5;this._updateZoomParameters(f,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new vt,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function tN(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function nN(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function iN(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(GS),this.state=sn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function aN(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=sn.DOLLY;break;case Qo.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=sn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=sn.ROTATE}break;case Qo.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=sn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=sn.PAN}break;default:this.state=sn.NONE}this.state!==sn.NONE&&this.dispatchEvent(H0)}function rN(a){switch(this.state){case sn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case sn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function sN(a){this.enabled===!1||this.enableZoom===!1||this.state!==sn.NONE||(a.preventDefault(),this.dispatchEvent(H0),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(GS))}function oN(a){this.enabled!==!1&&this._handleKeyDown(a)}function lN(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Zo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=sn.TOUCH_ROTATE;break;case Zo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=sn.TOUCH_PAN;break;default:this.state=sn.NONE}break;case 2:switch(this.touches.TWO){case Zo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=sn.TOUCH_DOLLY_PAN;break;case Zo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=sn.TOUCH_DOLLY_ROTATE;break;default:this.state=sn.NONE}break;default:this.state=sn.NONE}this.state!==sn.NONE&&this.dispatchEvent(H0)}function cN(a){switch(this._trackPointer(a),this.state){case sn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case sn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case sn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case sn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=sn.NONE}}function uN(a){this.enabled!==!1&&a.preventDefault()}function fN(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dN(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tf(a){const[e,i,s]=a.slice(0,3).map(x=>Math.max(0,Math.min(1,x))),l=[e,i,s].map(x=>Math.round(x*255)),c=Math.max(e,i,s),f=Math.min(e,i,s),h=c-f,p=(c+f)/2,g=h===0?0:60*(c===e?((i-s)/h+6)%6:c===i?(s-e)/h+2:(e-i)/h+4),v=h===0?0:h/(1-Math.abs(2*p-1)),m=Math.round(a[3]*1e3)/1e3;return{hex:"#"+l.map(x=>x.toString(16).padStart(2,"0")).join(""),rgb:l,hsl:[Math.round(g),Math.round(v*100),Math.round(p*100)],alpha:m,css:`rgba(${l.join(", ")}, ${m})`}}function hN(a,e,i,s){const l=[...e];l[3]*=i;const c=l[3]+a[3]*(1-l[3]);return[...[0,1,2].map(f=>{const h=s==="multiply"?a[f]*l[f]:s==="screen"?1-(1-a[f])*(1-l[f]):s==="overlay"?a[f]<.5?2*a[f]*l[f]:1-2*(1-a[f])*(1-l[f]):l[f];return c?(l[3]*(1-a[3])*l[f]+l[3]*a[3]*h+(1-l[3])*a[3]*a[f])/c:0}),c]}const f0=(a,e)=>(a/e%1+1)%1;function y1(a,e){if(a.length<2||e<a[0].t||e>a.at(-1).t)return null;let i=0,s=a.length-1;for(;s-i>1;){const h=i+s>>1;a[h].t<=e?i=h:s=h}const l=a[i],c=a[s];if(!l.active||!c.active)return null;const f=(e-l.t)/Math.max(1e-6,c.t-l.t);return{t:e,x:l.x+(c.x-l.x)*f,y:l.y+(c.y-l.y)*f,pressure:l.pressure+(c.pressure-l.pressure)*f,active:!0}}const S1=a=>{const e=Math.max(0,Math.min(1,a));return e*e*(3-2*e)};function pN(a,e,i){const s=[],l=a.interaction.decay/24;for(let c=0;c<24;c++){const f=c*l,h=f0(e-f,i),p=f0(e-f-l,i),g=y1(a.gesture,p),v=y1(a.gesture,h);if(!g||!v||p>h)continue;const m=S1(h/.08)*S1((1-h)/.08)*Math.exp(-f/a.interaction.decay*3);s.push({x:v.x,y:v.y,dx:v.x-g.x,dy:v.y-g.y,pressure:v.pressure*m,time:e-f})}return s}const mN=`
const float SMOKE=${Gi.indexOf("smoke")}.;
const float GLASS=${Gi.indexOf("ribbed-glass")}.;
const float SILK=${Gi.indexOf("silk")}.;
uniform vec3 textureSettings; // scale, strength, angle

bool usesTexture(){return surfaceKind==SMOKE || surfaceKind==GLASS || surfaceKind==SILK;}

// Two independent channels of smooth value noise. Rotate each octave to keep
// the lattice axes out of the small curls.
vec2 lattice(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));
 h+=dot(h,h.yzx+33.33);
 return 2.*fract((h.xx+h.yz)*h.zy)-1.;
}
vec2 softNoise(vec2 p){
 vec2 i=floor(p), f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(lattice(i),lattice(i+vec2(1.,0.)),f.x),
            mix(lattice(i+vec2(0.,1.)),lattice(i+1.),f.x),f.y);
}
vec2 cloudNoise(vec2 p){
 vec2 value=vec2(0.);
 float weight=.5;
 for(int i=0;i<5;i++){
   value+=weight*softNoise(p);
   p=mat2(1.64,1.23,-1.23,1.64)*p+vec2(3.7,11.5);
   weight*=.5;
 }
 return value;
}

// Light is (diffuse gain, reflected light). Keep both separate from the UV
// so inspection can recover the underlying point colors before illumination.
vec2 textureSource(vec2 uv,out vec2 light){
 light=vec2(1.,0.);
 float scale=textureSettings.x, strength=textureSettings.y;
 if(!usesTexture() || strength==0.)return deform(uv);
 mat2 frame=rotation(textureSettings.z);
 if(surfaceKind==GLASS){
   // Fixed cylindrical flutes sample a wider strip of the moving artwork.
   float pitch=scale*74./700.;
   vec2 normal=vec2(frame[0].x,frame[1].x);
   float u=fract(dot(metric(uv-.5),normal)/pitch+.5);
   float x=u-.5;
   float bend=x*(3.65+2.4*x*x);
   float rim=exp(-u*55.);
   float bevel=exp(-(1.-u)*22.);
   light+=strength*vec2(.06-.14*u-.32*bevel,.145*rim+.018*exp(-u*7.));
   return deform(uv+unmetric(normal*pitch*bend*strength));
 }

 // Smoke and fabric travel with the stirred source. A still layer is still,
 // and looping the existing deformation also loops the fine detail.
 vec2 source=deform(uv);
 vec2 p=metric(source-.5)/scale;
 vec2 offset=vec2(mod(seed,47.),mod(floor(seed/7.),53.));
 // Let Drift and Flow also move fine details relative to the larger shapes.
 float angle=TAU*phase*motionB.z;
 vec2 breeze=(.9*motionA.y+.45*motionB.w)*vec2(cos(angle),sin(angle));
 if(surfaceKind==SMOKE){
   vec2 drift=cloudNoise(3.6*p+offset+.65*breeze);
   vec2 billow=cloudNoise(8.2*p+1.13*drift+offset.yx-breeze);
   float density=.36*drift.x+.42*billow.y;
   light.x+=strength*density;
   light.y+=strength*.034*max(0.,density);
   return source+unmetric(scale*strength*(.08*drift+.073*billow));
 }

 p=frame*p;
 vec2 sweep=softNoise(p*vec2(2.35,3.1)+offset+.4*breeze);
 float drape=p.y+.17*sweep.x+.10*sin(5.3*p.x+2.2*sweep.y);
 vec2 folds=softNoise(vec2(3.1*p.x,5.2*drape)+offset.yx-.4*breeze);
 float thread=drape+.085*folds.x+.04*sweep.y;
 float ridge=TAU*(5.7*thread+.34*folds.y);
 float broad=sin(ridge), fine=sin(2.13*ridge+3.*sweep.x);
 float crest=pow(.5+.5*broad,12.)*(.65+.35*folds.y);
 float glint=pow(.5+.5*fine,15.)*(.45+.42*folds.x);
 // Fade subpixel fibers before they can alias in thumbnails.
 float weave=sin(132.*TAU*(p.y+.55*p.x+.05*folds.x))*(1.-smoothstep(.2,.46,132.*pixelWidth/scale));
 light+=strength*vec2(.23*broad+.085*fine+.21*folds.y+.026*weave,
                       .17*crest+.105*glint);
 vec2 shift=vec2(.046*folds.x,.055*sweep.x+.052*folds.y+.013*cos(ridge));
 return source+unmetric((shift*frame)*scale*strength);
}
`,d0="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",VS=`
precision highp float;
uniform sampler2D previous, glyphs, field;
uniform float fieldPass, pickMode, omitLabels, pixelWidth;
uniform vec2 pickUV;
uniform vec3 patternSettings;
const vec3 luma=vec3(.2126,.7152,.0722);
const float HALFTONE=${Gi.indexOf("halftone")}.;
const float PIXELS=${Gi.indexOf("pixels")}.;
const float TILES=${Gi.indexOf("tiles")}.;
const float DITHER=${Gi.indexOf("dither")}.;
const float ORGANIC=${Gi.indexOf("organic-lines")}.;
const float STRAIGHT=${Gi.indexOf("straight-lines")}.;
const float HATCHING=${Gi.indexOf("hatching")}.;
uniform vec4 tileSettings;
uniform float aspect, phase, seed, opacity, kind, blendMode, surfaceKind;
uniform vec2 startPoint,endPoint,center,radius;
uniform int pointCount,stopCount,trailCount;
uniform vec4 pointGeometry[16],pointShape[16],pointColors[16],stopColors[8],trails[32];
uniform float stopPositions[8],trailWeights[32];
uniform vec4 motionA,motionB,textureA,textureB,textureC;
uniform vec3 brush;
const float TAU=6.28318530718;
mat2 rotation(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5453);}
vec2 metric(vec2 p){return p*vec2(aspect,1.);}
vec2 unmetric(vec2 p){return p/vec2(aspect,1.);}
vec2 deform(vec2 uv){
 vec2 q=metric(uv-center);float t=phase*TAU*motionB.z;
 // Oscillation closes every cycle even at fractional artistic strength.
 q=rotation(motionA.x*TAU*sin(t))*q;
 q+=motionA.y*.16*vec2(cos(t+q.y*motionB.y),sin(t+q.x*motionB.y));
 q+=motionA.z*.1*vec2(sin(q.y*motionB.y*3.+t),cos(q.x*motionB.y*3.-t));
 float r=length(q);q+=normalize(q+vec2(.00001))*motionA.w*.055*sin(r*motionB.y*12.-t);
 float vortex=motionB.x*1.8*exp(-r*r*1.4)*sin(t+r*motionB.y*2.);q=rotation(vortex)*q;
 // Periodic, multi-scale curl-like flow. No accumulated simulation state.
 for(int j=0;j<3;j++){
   float f=1.4+float(j)*.7;
   q+=motionB.w*.23*vec2(sin(q.y*motionB.y*f+sin(t)+float(j)*2.),cos(q.x*motionB.y*f+cos(t)-float(j)));
 }
 vec2 result=center+unmetric(q);
 for(int i=0;i<32;i++){if(i>=trailCount)break;vec2 dist=metric(uv-trails[i].xy);float influence=exp(-dot(dist,dist)/max(.0001,brush.x*brush.x)*3.);result-=trails[i].zw*influence*trailWeights[i]*brush.y*2.;}
 return result;
}
vec4 premul(vec4 c){return vec4(c.rgb*c.a,c.a);}
vec4 straight(vec4 c){return vec4(c.rgb/max(c.a,.000001),c.a);}
mat2 pointFrame(vec4 shape){return mat2(shape.yz,vec2(-shape.z,shape.y));}
float meshWeight(int i, vec2 uv){
 vec4 geometry=pointGeometry[i], shape=pointShape[i];
 vec2 delta=metric(uv-geometry.xy);
 // Project onto the two local axes. Positive angles turn clockwise in top-left UVs.
 vec2 axes=delta*pointFrame(shape);
 // Retain the original isotropic evaluation for saved circular points.
 float distanceToPoint=geometry.z==shape.x
   ? length(delta)/geometry.z : length(axes/vec2(geometry.z,shape.x));
 float kernel=exp(-min(40.,pow(distanceToPoint,geometry.w)*2.))+0.000001;
 return kernel*shape.w;
}
float stopCoordinate(vec2 uv){
 if(kind>.5)return length((uv-center)/radius);
 vec2 axis=metric(endPoint-startPoint);
 return dot(metric(uv-startPoint),axis)/max(dot(axis,axis),.000001);
}
vec4 gradient(vec2 uv){
 if(kind>1.5){
  vec4 c=vec4(0.);float sum=0.;
  for(int i=0;i<16;i++){
   if(i>=pointCount)break;
   float weight=meshWeight(i,uv);
   c+=premul(pointColors[i])*weight;
   sum+=weight;
  }
  return sum>0.?straight(c/sum):vec4(0.);
 }
 float t=stopCoordinate(uv);
 vec4 c=premul(stopColors[0]);
 for(int i=1;i<8;i++){if(i>=stopCount)break;float f=clamp((t-stopPositions[i-1])/max(.000001,stopPositions[i]-stopPositions[i-1]),0.,1.);c=mix(c,premul(stopColors[i]),f);}
 return straight(c);
}
vec4 finishColor(vec2 uv,vec4 c){
 c.rgb+=textureA.z*c.rgb*(1.-c.rgb)*2.;
 float edge=pow(length(metric(uv-.5))/max(.5,aspect*.5),2.);c.rgb*=1.-clamp(edge*textureA.w*.5,0.,.8);
 vec2 texel=floor(metric(uv)*700.);float noise=hash(texel)-.5;c.rgb+=noise*textureA.x+noise*textureA.y/255.;
 return vec4(clamp(c.rgb,0.,1.),c.a);
}
vec4 colorAtSource(vec2 uv,vec2 source){return finishColor(uv,gradient(source));}
vec4 fieldColor(vec2 uv){return colorAtSource(uv,deform(uv));}
${mN}
vec4 surfaceField(vec2 uv){
 vec2 light;
 vec2 source=textureSource(uv,light);
 vec4 c=colorAtSource(uv,source);
 if(surfaceKind==SMOKE)light.x=mix(light.x,1.,.9*dot(c.rgb,luma));
 c.rgb=clamp(c.rgb*light.x+light.y,0.,1.);
 return c;
}
vec4 fieldAt(vec2 m){return texture2D(field,vec2(m.x/aspect,1.-m.y));}
float brightness(vec4 c){return max(max(c.r,c.g),c.b)*c.a;}
// A bounded, stateless quadtree. All fragments in a cell take the same path.
vec3 cellAt(vec2 uv){
 vec2 p=metric(uv);float size=tileSettings.y/700.;vec2 origin=floor(p/size)*size;
 for(int level=0;level<6;level++){
  if(size*.5<tileSettings.x/700.-.000001)break;
  vec4 c=fieldAt(origin+size*.5);
  vec4 a=fieldAt(origin+size*vec2(.15,.15)), b=fieldAt(origin+size*vec2(.85,.15));
  vec4 d=fieldAt(origin+size*vec2(.15,.85)), e=fieldAt(origin+size*vec2(.85,.85));
  float variation=max(max(length(a.rgb-c.rgb),length(b.rgb-c.rgb)),max(length(d.rgb-c.rgb),length(e.rgb-c.rgb)));
  float lo=min(min(brightness(a),brightness(b)),min(brightness(d),brightness(e)));
  float hi=max(max(brightness(a),brightness(b)),max(brightness(d),brightness(e)));
  if(variation<((1.-tileSettings.z)*.4+.01) && !(lo<tileSettings.w&&hi>=tileSettings.w))break;
  size*=.5;origin+=step(origin+size,p)*size;
 }
 return vec3(origin,size);
}
vec4 tileColor(vec2 uv,vec3 cell){
 vec2 local=(metric(uv)-cell.xy)/cell.z;
 vec4 c=fieldAt(cell.xy+cell.z*.5);
 float halfGap=textureC.y/1400.;vec2 edge=min(local,1.-local)*cell.z;
 if(brightness(c)<=tileSettings.w || min(edge.x,edge.y)<halfGap)return vec4(0.);
 if(textureC.z>.5 && omitLabels<.5 && pickMode<.5 && cell.z*700.>=14.){
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));float number=floor(clamp(lum,0.,.999)*100.);
  vec2 g=(local-vec2(.23,.34))/vec2(.54,.32);
  float inside=step(0.,g.x)*step(0.,g.y)*step(g.x,1.)*step(g.y,1.);
  float digit=g.x<.5?floor(number/10.):mod(number,10.);
  vec2 letter=vec2(fract(clamp(g.x,0.,.999)*2.),clamp(g.y,0.,1.));
  float ink=texture2D(glyphs,vec2((digit+letter.x)/10.,1.-letter.y)).r*inside;
  c.rgb=mix(c.rgb,lum>.45?vec3(.035):vec3(.95),ink*.7);
 }
 return c;
}
bool usesDots(){return surfaceKind==HALFTONE && textureB.x==1.;}
bool usesBands(){return surfaceKind==HALFTONE && textureB.x==2.;}
vec3 gridCell(vec2 uv){
 float pitch=textureB.z/700.;
 mat2 frame=usesBands()?rotation(radians(25.)):mat2(1.);
 vec2 cell=(floor((frame*metric(uv))/pitch)+.5)*pitch;
 return vec3(cell*frame,pitch);
}
float dotRadius(float pitch, vec4 color){
 float tone=dot(color.rgb,luma);
 return .5*pitch*textureB.y*mix(1.,mix(.3,1.,tone),textureB.w);
}
vec2 cellCenterUV(vec3 cell){return clamp(unmetric(cell.xy),0.,1.);}
vec4 dotColor(vec2 uv){
 vec3 cell=gridCell(uv);
 vec4 color=fieldColor(cellCenterUV(cell));
 float radius=dotRadius(cell.z,color);
 float inside=radius-length(metric(uv)-cell.xy);
 if(inside<=0.)return vec4(0.);
 color.rgb=mix(vec3(dot(color.rgb,luma)),color.rgb,textureC.x);
 // AA lives inside the radius. Picking always reports the fill of a hit dot.
 if(pickMode<.5)color.a*=smoothstep(0.,min(pixelWidth,radius),inside);
 return color;
}

// Each successive ink starts as a circle, touches its neighbors, then fills
// their shared corners. The outgoing ink stays visible between the dots.
float inkMask(float share,float dist,float aa,inout float markRadius){
 float tone=clamp((share-.5)*(1.+1.1*textureB.w)+.5,0.,1.);
 // Bias midtone diameters while keeping both pure inks intact.
 float gain=exp2(4.*(textureB.y-.84));
 tone=tone*gain/(1.-tone+tone*gain);
 float r=.707107*tone;
 if(dist<=r && r>0. && r<.5)markRadius=r;
 float coverage=smoothstep(-aa,aa,r-dist+aa*(2.*tone-1.));
 return mix(coverage,tone,smoothstep(.18,.5,aa));
}
vec4 bandColor(vec2 uv,float dist,float aa,out float markRadius){
 markRadius=0.;
 vec2 source=deform(uv);
 vec4 c;
 if(kind>1.5){
   // Cumulative visible weights give each point its own ink, including when
   // three or more colors meet. Don't switch palettes at nearest-point ties.
   float weights[16];
   float total=0., visible=0.;
   for(int i=0;i<16;i++){
     if(i>=pointCount)break;
     float weight=meshWeight(i,source);
     weights[i]=weight*pointColors[i].a;
     total+=weight;
     visible+=weights[i];
   }
   if(visible<=0.)return vec4(0.);
   c=vec4(pointColors[0].rgb,visible/total);
   float remaining=visible;
   for(int i=1;i<16;i++){
     if(i>=pointCount)break;
     remaining-=weights[i-1];
     float coverage=inkMask(remaining/visible,dist,aa,markRadius);
     c.rgb+=(pointColors[i].rgb-pointColors[i-1].rgb)*coverage;
   }
 }else{
   float t=stopCoordinate(source);
   c=stopColors[0];
   for(int i=1;i<8;i++){
     if(i>=stopCount || t<=stopPositions[i-1])break;
     float f=clamp((t-stopPositions[i-1])/max(.000001,stopPositions[i]-stopPositions[i-1]),0.,1.);
     c.a=mix(c.a,stopColors[i].a,f);
     float share=f*stopColors[i].a/max(.000001,c.a);
     c.rgb=mix(c.rgb,stopColors[i].rgb,inkMask(share,dist,aa,markRadius));
   }
 }
 c=finishColor(uv,c);
 c.rgb=mix(vec3(dot(c.rgb,luma)),c.rgb,textureC.x);
 return c;
}
// Keep the center sample for small dots. As the print joins up, evaluate
// the shared edge at its actual position so adjacent cells meet seamlessly.
vec2 screenUV(vec2 uv,vec3 cell){
 float dist=length(metric(uv)-cell.xy)/cell.z;
 return mix(cellCenterUV(cell),uv,smoothstep(.28,.5,dist));
}
vec4 screenColor(vec2 uv,vec3 cell,out float radius){
 float dist=length(metric(uv)-cell.xy)/cell.z;
 vec4 c=bandColor(screenUV(uv,cell),dist,.6*pixelWidth/cell.z,radius);
 radius*=cell.z;
 return c;
}
// The 8x8 Bayer ranks decide which entire pixels carry ink.
float bayerPair(vec2 bits){return 2.*mod(bits.x+bits.y,2.)+bits.y;}
float ditherThreshold(vec2 cell){
 vec2 pair=mod(cell,2.);
 vec2 quad=mod(floor(cell*.5),2.);
 vec2 octant=mod(floor(cell*.25),2.);
 return (16.*bayerPair(pair)+4.*bayerPair(quad)+bayerPair(octant)+.5)/64.;
}
vec4 ditherInk(vec4 color,float threshold){
 float density=clamp(patternSettings.x+.86*(dot(color.rgb,luma)-.5),0.,1.);
 color.a*=step(threshold,density);
 return color;
}
// Integrate a repeating stroke across a screen pixel to keep tightly packed
// lines stable at pinches and at thumbnail resolution.
float strokeIntegral(float x,float width){
 return floor(x)*width+min(fract(x),width);
}
float lineInk(float phaseAtPoint,float width){
 float footprint=max(fwidth(phaseAtPoint),.0001);
 float x=phaseAtPoint+width*.5;
 if(pickMode>.5)return 1.-step(width,fract(x));
 return clamp((strokeIntegral(x+.5*footprint,width)-strokeIntegral(x-.5*footprint,width))/footprint,0.,1.);
}
// Stretch the sampling coordinates around bright colors to pack the strands
// together there. The displacement fades back to zero, opening the gaps outside.
// Accumulate before normalizing so overlapping points don't multiply the warp.
vec3 organicPull(vec2 delta,float weight,vec4 color){
 float value=mix(max(max(color.r,color.g),color.b),dot(color.rgb,luma),.25);
 return vec3(delta*mix(-.5,1.6,sqrt(value)),1.)*(weight*color.a);
}
vec2 organicOffset(vec2 source){
 if(patternSettings.z==0.)return vec2(0.);
 vec3 pull=vec3(0.,0.,.8);
 if(kind>1.5){
   for(int i=0;i<16;i++){
     if(i>=pointCount)break;
     vec4 geometry=pointGeometry[i], shape=pointShape[i];
     vec2 spread=vec2(geometry.z,shape.x);
     mat2 frame=pointFrame(shape);
     vec2 local=metric(source-geometry.xy)*frame/spread;
     // A softer envelope than the color kernel keeps hard-edged accents
     // continuous. Limit the bend to the short axis on long, thin ellipses.
     float weight=sqrt(shape.w)*exp(-(1.4+.3*geometry.w)*dot(local,local));
     vec2 delta=frame*local*min(spread.x,spread.y);
     pull+=organicPull(delta,weight,pointColors[i]);
   }
 }else{
   // Stops attract lines along the gradient axis or across concentric rings.
   float t=stopCoordinate(source);
   vec2 direction=kind>.5 ? metric(source-center)*inversesqrt(t*t+.0025) : metric(endPoint-startPoint);
   for(int i=0;i<8;i++){
     if(i>=stopCount)break;
     float d=t-stopPositions[i];
     pull+=organicPull(direction*d,exp(-12.*d*d),stopColors[i]);
   }
 }
 return patternSettings.z*pull.xy/pull.z;
}
float organicInk(vec2 p,float pitch,vec4 color){
 // Ease off the seeded folds as the field takes over the spacing.
 float response=patternSettings.z;
 float offset=mod(seed,31.)*.23;
 p.x+=mix(.075,.042,response)*sin(13.*p.y+offset)+mix(.025,.014,response)*cos(22.*p.y-offset);
 float spine=mix(.11,.073,response)*sin(9.*p.x+offset)+mix(.046,.022,response)*sin(21.*p.x-offset);
 float across=p.y-spine;
 float fold=TAU*across/.41+.9*sin(15.*p.x+offset);
 float strand=(across+mix(.047,.016,response)*sin(fold)+mix(.012,.004,response)*sin(2.*fold-9.*p.x))/pitch;

 // Use the tile cutoff and strongest color channel so deep blues and reds
 // can carry a full set of lines. Taper interleaved strands independently:
 // near black only every fourth line survives, then every second, then all.
 float tone=sqrt(max(0.,brightness(color)-tileSettings.w)/(1.-tileSettings.w));
 float width=min(.92,pow(patternSettings.x,.72)*mix(.74,1.06,tone));
 float base=lineInk(strand*.25,width*.25*smoothstep(0.,.18,tone));
 float middle=lineInk((strand-2.)*.25,width*.25*smoothstep(.10,.36,tone));
 float odd=lineInk((strand-1.)*.5,width*.5*smoothstep(.26,.60,tone));
 return clamp(base+middle+odd,0.,1.);
}
bool usesLines(){return surfaceKind==ORGANIC || surfaceKind==STRAIGHT || surfaceKind==HATCHING;}
vec4 lineColor(vec2 position,vec4 color){
 float pitch=textureB.z/700.;
 vec2 p=rotation(patternSettings.y)*position;
 float dark=1.-dot(color.rgb,luma);
 float width=patternSettings.x*mix(.32,.94,dark);
 float ink;
 if(surfaceKind==ORGANIC)ink=organicInk(p,pitch,color);
 else {
   ink=lineInk(p.y/pitch,width);
   if(surfaceKind==HATCHING){
     float crossWidth=width*smoothstep(.12,.82,dark);
     float crossInk=lineInk(dot(p,vec2(.92,.392))/pitch,crossWidth);
     ink+=crossInk*(1.-ink);
   }
 }
 color.a*=ink;
 return color;
}
vec4 styled(vec2 uv){
 if(surfaceKind==PIXELS)return fieldColor(cellCenterUV(gridCell(uv)));
 if(surfaceKind==DITHER){
   vec3 cell=gridCell(uv);
   return ditherInk(fieldColor(cellCenterUV(cell)),ditherThreshold(floor(metric(uv)/cell.z)));
 }
 if(usesLines()){
   vec2 source=deform(uv);
   vec2 position=surfaceKind==ORGANIC ? metric(source-.5)+organicOffset(source) : metric(uv-.5);
   return lineColor(position,colorAtSource(uv,source));
 }
 if(surfaceKind==TILES)return tileColor(uv,cellAt(uv));
 if(usesBands()){
   float radius;
   return screenColor(uv,gridCell(uv),radius);
 }
 if(usesDots())return dotColor(uv);
 vec4 c=surfaceField(uv);
 if(surfaceKind==HALFTONE){
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));vec2 cell=fract(metric(uv)*700./textureB.z)-.5;float dotSize=mix(.46,.14,lum*textureB.w);float mask=1.-smoothstep(dotSize-.055,dotSize+.055,length(cell));vec3 ink=mix(vec3(lum*.22),c.rgb*.35,textureC.x);c.rgb=mix(c.rgb,ink,mask*textureB.w);
 }
 return c;
}
// Store each scalar in one RGBA8 texel, including out-of-canvas source coordinates.
vec4 packFloat(float value){
 uint bits=floatBitsToUint(value);
 return vec4(uvec4(bits,bits>>8u,bits>>16u,bits>>24u)&uvec4(255u))/255.;
}
vec4 inspectMeshSource(int column,vec2 uv){
 vec2 light;
 vec2 source=textureSource(uv,light);
 if(column==5)return packFloat(source.x);
 if(column==6)return packFloat(source.y);
 if(column==7)return gradient(source);
 int index=column-8;
 return packFloat(meshWeight(index,source)*pointColors[index].a);
}
// Tiles and printed fields read a linearly filtered RGBA8 texture. Reconstruct its
// four source texels so narrow fields and sharp motion agree with the displayed cell.
vec4 inspectTileSource(int column,vec2 sampleUV){
 vec2 size=vec2(textureSize(field,0));
 vec2 texel=sampleUV*size-.5, fraction=fract(texel);
 vec4 result=vec4(0.);
 for(int y=0;y<2;y++){
  for(int x=0;x<2;x++){
   vec2 offset=vec2(float(x),float(y));
   vec2 factors=mix(1.-fraction,fraction,offset);
   float fractionOfColor=factors.x*factors.y;
   vec2 centerUV=(clamp(floor(texel)+offset,vec2(0.),size-1.)+.5)/size;
   vec2 light;
   vec2 source=textureSource(centerUV,light);
   if(column==5 || column==6)result.x+=fractionOfColor*(column==5?source.x:source.y);
   else if(column==7){
    vec4 base=floor(clamp(gradient(source),0.,1.)*255.+.5)/255.;
    result+=fractionOfColor*base;
   }else{
    float visibleSum=0., pointWeight=0.;
    for(int i=0;i<16;i++){
     if(i>=pointCount)break;
     float weight=meshWeight(i,source)*pointColors[i].a;
     visibleSum+=weight;
     if(i==column-8)pointWeight=weight;
    }
    if(visibleSum>0.)result.x+=fractionOfColor*pointWeight/visibleSum;
   }
  }
 }
 return column==7?result:packFloat(result.x);
}
vec4 inspectLayer(vec2 uv){
 int column=int(gl_FragCoord.x);
 if(column==0)return styled(uv);
 bool readingBounds=column<=4;
 if(!readingBounds && (kind<1.5 || column>=8+pointCount))return vec4(0.);
 vec2 source=uv;
 if(surfaceKind==TILES || surfaceKind==DITHER || surfaceKind==PIXELS || usesDots() || usesBands()){
  vec2 origin,extent;
  if(surfaceKind==TILES){
   vec3 cell=cellAt(uv);
   source=clamp(unmetric(cell.xy+cell.z*.5),0.,1.);
   origin=unmetric(cell.xy);
   extent=unmetric(vec2(cell.z));
  }else{
   vec3 cell=gridCell(uv);
   source=usesBands()?screenUV(uv,cell):cellCenterUV(cell);
   float radius=.5*cell.z;
   if(usesDots())radius=dotRadius(cell.z,fieldColor(source));
   if(usesBands() && readingBounds)screenColor(uv,cell,radius);
   origin=unmetric(cell.xy-radius);
   extent=unmetric(vec2(2.*radius));
  }
  if(column==1)return packFloat(origin.x);
  if(column==2)return packFloat(origin.y);
  if(column==3)return packFloat(extent.x);
  if(column==4)return packFloat(extent.y);
  if(surfaceKind==TILES)return inspectTileSource(column,source);
 }else if(readingBounds)return vec4(0.);
 return inspectMeshSource(column,source);
}
vec3 blend(vec3 b,vec3 s){if(blendMode<.5)return s;if(blendMode<1.5)return b*s;if(blendMode<2.5)return 1.-(1.-b)*(1.-s);return mix(2.*b*s,1.-2.*(1.-b)*(1.-s),step(vec3(.5),b));}
vec4 compositeLayer(vec4 b,vec4 s){
 s.a*=opacity;float a=s.a+b.a*(1.-s.a);
 vec3 rgb=(s.a*(1.-b.a)*s.rgb+s.a*b.a*blend(b.rgb,s.rgb)+(1.-s.a)*b.a*b.rgb)/max(a,.000001);
 return vec4(rgb,a);
}`,gN=`${VS}
varying vec2 vUv;
void main(){
 vec2 uv=pickMode>.5?pickUV:vec2(vUv.x,1.-vUv.y);
 if(fieldPass>.5){gl_FragColor=surfaceField(uv);return;}
 if(pickMode>.5){gl_FragColor=inspectLayer(uv);return;}
 gl_FragColor=compositeLayer(texture2D(previous,vUv),styled(uv));
}
`;function vN(a,e=!1){const i=a[0].index!==null,s=new Set(Object.keys(a[0].attributes)),l=new Set(Object.keys(a[0].morphAttributes)),c={},f={},h=a[0].morphTargetsRelative,p=new jn;let g=0;for(let v=0;v<a.length;++v){const m=a[v];let x=0;if(i!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in m.attributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;c[_]===void 0&&(c[_]=[]),c[_].push(m.attributes[_]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(h!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in m.morphAttributes){if(!l.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;f[_]===void 0&&(f[_]=[]),f[_].push(m.morphAttributes[_])}if(e){let _;if(i)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;p.addGroup(g,_,v),g+=_}}if(i){let v=0;const m=[];for(let x=0;x<a.length;++x){const _=a[x].index;for(let M=0;M<_.count;++M)m.push(_.getX(M)+v);v+=a[x].attributes.position.count}p.setIndex(m)}for(const v in c){const m=b1(c[v]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;p.setAttribute(v,m)}for(const v in f){const m=f[v][0].length;if(m!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[v]=[];for(let x=0;x<m;++x){const _=[];for(let w=0;w<f[v].length;++w)_.push(f[v][w][x]);const M=b1(_);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;p.morphAttributes[v].push(M)}}}return p}function b1(a){let e,i,s,l=-1,c=0;for(let g=0;g<a.length;++g){const v=a[g];if(e===void 0&&(e=v.array.constructor),e!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=v.itemSize),i!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=v.normalized),s!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=v.gpuType),l!==v.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=v.count*i}const f=new e(c),h=new li(f,i,s);let p=0;for(let g=0;g<a.length;++g){const v=a[g];if(v.isInterleavedBufferAttribute){const m=p/i;for(let x=0,_=v.count;x<_;x++)for(let M=0;M<i;M++){const w=v.getComponent(x,M);h.setComponent(x+m,M,w)}}else f.set(v.array,p);p+=v.count*i}return l!==void 0&&(h.gpuType=l),h}const dm=[{id:"cube",label:"Cube"},{id:"cuboid",label:"Cuboid"},{id:"pyramid",label:"Square-based pyramid"},{id:"cone",label:"Cone"},{id:"cylinder",label:"Cylinder"},{id:"sphere",label:"Sphere"},{id:"frustum",label:"Square frustum"},{id:"pentagonal-prism",label:"Pentagonal prism"},{id:"triangular-prism",label:"Triangular prism"},{id:"torus",label:"Torus"},{id:"hemisphere",label:"Hemisphere"},{id:"ring",label:"Ring"}],XS=2*Math.PI,Os=80;function Fa(a,e){const i=new Float32Array(a.getAttribute("position").count).fill(e);return a.setAttribute("wrapMode",new pn(i,1)),a}function M1(a,e){const i=a.getAttribute("normal"),s=new Float32Array(i.count);for(let l=0;l<i.count;l++)s[l]=Math.abs(i.getY(l))<.9999?e:0;return a.setAttribute("wrapMode",new pn(s,1)),a}function Af(a,e,i,s,l){const c=[],f=[],h=Array.from({length:a},(M,w)=>{const S=l+w*XS/a;return[Math.sin(S),Math.cos(S)]}),p=(M,w)=>h.map(([S,b])=>new he(S*M,w,b*M)),g=p(e,-s/2),v=p(i,s/2),m=(M,w,S)=>{c.push(M.x,M.y,M.z),f.push(w,S)};for(let M=0;M<a;M++){const w=(M+1)%a;m(g[M],0,0),m(g[w],1,0),m(v[w],i===0?.5:1,1),i>0&&(m(g[M],0,0),m(v[w],1,1),m(v[M],0,1))}function x(M,w){const S=M.map(E=>E.x),b=M.map(E=>E.z),F=Math.min(...S),B=Math.max(...b),R=Math.max(...S)-F,I=B-Math.min(...b),z=new he(0,M[0].y,0),O=E=>{const P=(B-E.z)/I;m(E,(E.x-F)/R,w?P:1-P)};for(let E=0;E<a;E++){const P=(E+1)%a;O(z),O(M[w?E:P]),O(M[w?P:E])}}x(g,!1),i>0&&x(v,!0);const _=new jn;return _.setAttribute("position",new pn(c,3)),_.setAttribute("uv",new pn(f,2)),_.computeVertexNormals(),Fa(_,0)}function xN(){const s=new rl(1.03,1.03,.44,Os,1,!0),l=new rl(.53,.53,.44,Os,1,!0),c=l.getIndex();for(let m=0;m<c.count;m+=3){const x=c.getX(m+1);c.setX(m+1,c.getX(m+2)),c.setX(m+2,x)}const f=l.getAttribute("normal");for(let m=0;m<f.count;m++)f.setXYZ(m,-f.getX(m),0,-f.getZ(m));const h=new Vf(.53,1.03,Os).rotateX(-Math.PI/2).translate(0,.44/2,0),p=new Vf(.53,1.03,Os).rotateX(Math.PI/2).translate(0,-.44/2,0),g=[Fa(s,1),Fa(l,1),Fa(h,0),Fa(p,0)],v=vN(g);return g.forEach(m=>m.dispose()),v}function _N(a){switch(a){case"cube":return Fa(new Hs(1.55,1.55,1.55),0);case"cuboid":return Fa(new Hs(1.96,.98,1.3),0);case"pyramid":return Af(4,1.19,0,1.78,Math.PI/4);case"cone":return M1(new F0(.95,1.9,Os),4);case"cylinder":return M1(new rl(.77,.77,1.78,Os),1);case"sphere":return Fa(new Xf(1,64,40),3);case"frustum":return Af(4,1.2,.67,1.32,Math.PI/4);case"pentagonal-prism":return Af(5,.89,.89,1.67,Math.PI/5).rotateY(.4).rotateX(.26);case"triangular-prism":return Af(3,.97,.97,1.73,Math.PI).rotateX(Math.PI/2);case"torus":return Fa(new B0(.75,.3,32,Os),2);case"hemisphere":return Fa(new Xf(1,64,24,0,XS,Math.PI/2,Math.PI/2).translate(0,.46,0),5);case"ring":return xN().rotateX(.36)}}const el=.08,jS=.55;function wf(a){return Math.max(0,Math.min(1,a))}function E1(a){const e=a/el;return a*e*(2-e)}function T1(a){const e=a-Math.floor(a),i=1-Math.abs(2*e-1);return i<el?E1(i):i>1-el?1-E1(1-i):i}function YS(a,e,i){const s=wf(e);if(i===0)return{x:wf(a),y:s};const l=T1(a);if(i===1)return{x:l,y:s};if(i===2)return{x:l,y:T1(e)};let c;switch(i){case 3:c=Math.sin(Math.PI*s);break;case 4:c=1-s;break;case 5:c=Math.sin(.5*Math.PI*s);break;default:return{x:wf(a),y:s}}const f=wf(c/jS),h=f*f*(3-2*f);return{x:.5+(l-.5)*h,y:s}}const qS=`
float roundObjectFold(float d) {
  float t = d / ${el};
  return d * t * (2.0 - t);
}
float wrapObjectCoordinate(float value) {
  float triangle = 1.0 - abs(2.0 * fract(value) - 1.0);
  if (triangle < ${el}) return roundObjectFold(triangle);
  if (triangle > 1.0 - ${el}) return 1.0 - roundObjectFold(1.0 - triangle);
  return triangle;
}
vec2 mapObjectUV(vec2 uv, float mode) {
  vec2 nativeUV = clamp(uv, 0.0, 1.0);
  if (mode < 0.5) return nativeUV;
  float x = wrapObjectCoordinate(uv.x);
  float y = nativeUV.y;
  if (mode < 1.5) return vec2(x, y);
  if (mode < 2.5) return vec2(x, wrapObjectCoordinate(uv.y));
  float radius;
  if (mode < 3.5) radius = sin(3.141592653589793 * y);
  else if (mode < 4.5) radius = 1.0 - y;
  else if (mode < 5.5) radius = sin(1.570796326794897 * y);
  else return nativeUV;
  float width = smoothstep(0.0, ${jS}, radius);
  return vec2(0.5 + (x - 0.5) * width, y);
}
`;var zs=(a=>(a[a.Primitive=0]="Primitive",a[a.Authored=1]="Authored",a[a.AroundY=2]="AroundY",a[a.XY=3]="XY",a[a.XZ=4]="XZ",a[a.ZY=5]="ZY",a))(zs||{});function WS(a){a.computeBoundingBox();const e=a.boundingBox,i=e.getCenter(new he),s=e.getSize(new he),l=p=>p>0?2/p:0,c=new he(l(s.x),l(s.y),l(s.z)),f=Math.max(s.x,s.y,s.z)*.04;let h=2;return Math.min(s.x,s.y,s.z)<f&&(s.y<=s.x&&s.y<=s.z?h=4:h=s.x<s.z?5:3),{center:i,inverseHalfSize:c,projection:h}}function A1(a){return a<0||a>1?a-Math.floor(a):a}function ZS(a,e,i){if(i===1)return{x:A1(e.x),y:A1(e.y)};const s=g=>Math.max(0,Math.min(1,(g+1)*.5)),l=s(i===4?a.z:a.y);if(i!==2)return{x:s(i===5?a.z:a.x),y:l};const c=Math.hypot(a.x,a.z);if(c<1e-6)return{x:.5,y:l};const f=Math.acos(Math.max(-1,Math.min(1,-a.x/c)))/(2*Math.PI),h=Math.min(c,1),p=h*h*(3-2*h);return{x:.5+(YS(f,l,1).x-.5)*p,y:l}}const KS=`
float authoredCoordinate(float v) {
  return (v < 0.0 || v > 1.0) ? fract(v) : v;
}
vec2 modelUV(vec3 p, vec2 uv, int projection) {
  if (projection == 1) {
    return vec2(authoredCoordinate(uv.x), authoredCoordinate(uv.y));
  }
  vec3 unit = clamp(0.5 + 0.5 * p, 0.0, 1.0);
  if (projection == 3) return unit.xy;
  if (projection == 4) return unit.xz;
  if (projection == 5) return unit.zy;
  float radius = length(p.xz);
  float x = 0.5;
  if (radius >= 0.000001) {
    float turn = acos(clamp(-p.x / radius, -1.0, 1.0)) / 6.283185307179586;
    x += (wrapObjectCoordinate(turn) - 0.5) * smoothstep(0.0, 1.0, radius);
  }
  return vec2(x, unit.y);
}
`,QS=`(function(){"use strict";function Z(u,o,S){const b=Math.hypot(u,o,S);return b>0?[u/b,o/b,S/b]:[0,1,0]}const st={sphere:2,hemisphere:3,torus:4,cylinder:5,cone:6,ring:7};function P(u,o,S,b,m){return(Math.imul(u,73856093)^Math.imul(o,19349663)^Math.imul(S,83492791)^Math.imul(b,2654435761)^Math.imul(m,1597334677))>>>0}function at(u){const{positions:o,normals:S,extent:b}=u,m=o.length/9,j=Int32Array.from({length:m},(t,e)=>e),q=t=>{for(;j[t]!==t;)j[t]=j[j[t]],t=j[t];return t},x=new Float32Array(m*3),B=new Float64Array(m),E=new Int32Array(m*3),R=new Map,_=Math.max(1e-12,b*1e-6),C=new Map;for(let t=0;t<m;t++){const e=t*9,n=o[e+3]-o[e],r=o[e+4]-o[e+1],a=o[e+5]-o[e+2],M=o[e+6]-o[e],F=o[e+7]-o[e+1],f=o[e+8]-o[e+2],c=r*f-a*F,d=a*M-n*f,z=n*F-r*M;B[t]=Math.hypot(c,d,z)*.5,x.set(Z(c,d,z),t*3);for(let s=0;s<3;s++){const l=e+s*3,i=Math.round(o[l]/_)+","+Math.round(o[l+1]/_)+","+Math.round(o[l+2]/_);let g=R.get(i);g===void 0&&(g=R.size,R.set(i,g)),E[3*t+s]=g}for(let s=0;s<3;s++){const l=E[3*t+s],i=E[3*t+(s+1)%3];if(l===i)continue;const g=l<i?l+","+i:i+","+l,w=C.get(g);if(w===void 0){C.set(g,3*t+s);continue}if(w<0)continue;const h=Math.floor(w/3);E[w]===i&&x[3*h]*x[3*t]+x[3*h+1]*x[3*t+1]+x[3*h+2]*x[3*t+2]>.58&&(j[q(t)]=q(h)),C.set(g,-1)}}const I=new Map;for(let t=0;t<m;t++){const e=q(t),n=x.subarray(3*t,3*t+3);if(B[t]===0)continue;const r=I.get(e);if(!r){I.set(e,{id:I.size+1,normal:[n[0],n[1],n[2]],flat:!0});continue}r.normal[0]*n[0]+r.normal[1]*n[1]+r.normal[2]*n[2]<.999995&&(r.flat=!1)}const L=new Float32Array(m*3),G=new Float32Array(m*3),A=new Float32Array(S),N=[],H=[];let U=0;for(let t=0;t<m;t++){const e=I.get(q(t));if(!e)continue;const n=e.flat,r=n?1:st[u.shape??""]??0;for(let a=0;a<3;a++)L[t*3+a]=e.id,G[t*3+a]=r,n?A.set(e.normal,9*t+3*a):!A[9*t+3*a]&&!A[9*t+3*a+1]&&!A[9*t+3*a+2]&&A.set(x.subarray(3*t,3*t+3),9*t+3*a);r===0&&B[t]>0&&(U+=B[t],N.push(t),H.push(U))}let T=Math.max(b*2/700,Math.sqrt(U/18e4));if(!N.length)return{sheet:L,mode:G,normals:A,atlas:new Float32Array(4),hashSize:0,basePitch:T};T=Math.max(1e-9,T);let k=2492632221;const J=()=>(k^=k<<13,k^=k>>>17,k^=k<<5,(k>>>0)/4294967296),v=[],$=new Set;function tt(t,e,n=!1){const r=Math.sqrt(J()),a=J(),M=n?1/3:1-r,F=n?1/3:r*(1-a),f=1-M-F,c=t*9,d=s=>[0,1,2].map(l=>s[c+l]*M+s[c+3+l]*F+s[c+6+l]*f),z=d(A);return{point:d(o),normal:Z(...z),sheet:L[t*3],birth:e}}for(const t of N)$.has(L[t*3])||(v.push(tt(t,1e8,!0)),$.add(L[t*3]));for(let t=18;t>=0;t--){const e=T*2**(t/3),n=.84*e,r=new Map,a=f=>f.map(c=>Math.floor(c/n)),M=(f,c)=>{const[d,z,s]=a(f.point),l=P(d,z,s,f.sheet,0),i=r.get(l);i?i.push(c):r.set(l,[c])};v.forEach(M);const F=Math.max(30,Math.ceil(U/(e*e)*7));for(let f=0;f<F;f++){let c=0,d=H.length-1;const z=J()*U;for(;c<d;){const h=c+d>>>1;H[h]<z?c=h+1:d=h}const s=tt(N[c],e),[l,i,g]=a(s.point);let w=!1;for(let h=-1;h<=1&&!w;h++)for(let Q=-1;Q<=1&&!w;Q++)for(let V=-1;V<=1&&!w;V++){const nt=r.get(P(l+h,i+Q,g+V,s.sheet,0));if(nt)for(const rt of nt){const W=v[rt],X=W.point,Y=s.point;if(W.sheet===s.sheet&&W.normal[0]*s.normal[0]+W.normal[1]*s.normal[1]+W.normal[2]*s.normal[2]>.25&&(X[0]-Y[0])**2+(X[1]-Y[1])**2+(X[2]-Y[2])**2<n*n){w=!0;break}}}w||(M(s,v.length),v.push(s))}}let y=1;for(;y<v.length*1.5;)y*=2;const K=new Uint32Array(y),et=new Uint32Array(y),O=new Uint32Array(y);function ot(t){for(let e=0;e<7;e++){const n=T*2**e,r=n*2.5;for(const a of v){if(a.birth+1e-7<n)continue;const M=P(Math.floor(a.point[0]/r),Math.floor(a.point[1]/r),Math.floor(a.point[2]/r),a.sheet,e)&y-1;t(M,a)}}}ot(t=>K[t]++);let D=y;for(let t=0;t<y;t++)et[t]=D,O[t]=D,D+=K[t]*2;const p=new Float32Array(Math.ceil(D/1024)*1024*4);for(let t=0;t<y;t++)p[t*4]=et[t],p[t*4+1]=K[t];return ot((t,e)=>{const n=O[t]*4;O[t]+=2,p[n]=e.point[0],p[n+1]=e.point[1],p[n+2]=e.point[2],p[n+3]=e.sheet,p[n+4]=e.normal[0],p[n+5]=e.normal[1],p[n+6]=e.normal[2],p[n+7]=e.birth}),{sheet:L,mode:G,normals:A,atlas:p,hashSize:y,basePitch:T}}self.onmessage=u=>{try{const o=at(u.data);self.postMessage({data:o,positions:u.data.positions},{transfer:[u.data.positions.buffer,o.sheet.buffer,o.mode.buffer,o.normals.buffer,o.atlas.buffer]})}catch(o){self.postMessage({error:o instanceof Error?o.message:String(o)})}}})();
`,w1=typeof self<"u"&&self.Blob&&new Blob([QS],{type:"text/javascript;charset=utf-8"});function yN(a){let e;try{if(e=w1&&(self.URL||self.webkitURL).createObjectURL(w1),!e)throw"";const i=new Worker(e,{name:a==null?void 0:a.name});return i.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),i}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(QS),{name:a==null?void 0:a.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}const C1=7,jf=1024,SN=18e4;function R1(a,e,i){const s=Math.hypot(a,e,i);return s>0?[a/s,e/s,i/s]:[0,1,0]}const bN={sphere:2,hemisphere:3,torus:4,cylinder:5,cone:6,ring:7};function hm(a,e,i,s,l){return(Math.imul(a,73856093)^Math.imul(e,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761)^Math.imul(l,1597334677))>>>0}function MN(a){const{positions:e,normals:i,extent:s}=a,l=e.length/9,c=Int32Array.from({length:l},(L,q)=>q),f=L=>{for(;c[L]!==L;)c[L]=c[c[L]],L=c[L];return L},h=new Float32Array(l*3),p=new Float64Array(l),g=new Int32Array(l*3),v=new Map,m=Math.max(1e-12,s*1e-6),x=new Map;for(let L=0;L<l;L++){const q=L*9,te=e[q+3]-e[q],Q=e[q+4]-e[q+1],le=e[q+5]-e[q+2],Re=e[q+6]-e[q],Ie=e[q+7]-e[q+1],V=e[q+8]-e[q+2],ue=Q*V-le*Ie,Ue=le*Re-te*V,J=te*Ie-Q*Re;p[L]=Math.hypot(ue,Ue,J)*.5,h.set(R1(ue,Ue,J),L*3);for(let ce=0;ce<3;ce++){const Ae=q+ce*3,Oe=Math.round(e[Ae]/m)+","+Math.round(e[Ae+1]/m)+","+Math.round(e[Ae+2]/m);let xe=v.get(Oe);xe===void 0&&(xe=v.size,v.set(Oe,xe)),g[3*L+ce]=xe}for(let ce=0;ce<3;ce++){const Ae=g[3*L+ce],Oe=g[3*L+(ce+1)%3];if(Ae===Oe)continue;const xe=Ae<Oe?Ae+","+Oe:Oe+","+Ae,we=x.get(xe);if(we===void 0){x.set(xe,3*L+ce);continue}if(we<0)continue;const ut=Math.floor(we/3);g[we]===Oe&&h[3*ut]*h[3*L]+h[3*ut+1]*h[3*L+1]+h[3*ut+2]*h[3*L+2]>.58&&(c[f(L)]=f(ut)),x.set(xe,-1)}}const _=new Map;for(let L=0;L<l;L++){const q=f(L),te=h.subarray(3*L,3*L+3);if(p[L]===0)continue;const Q=_.get(q);if(!Q){_.set(q,{id:_.size+1,normal:[te[0],te[1],te[2]],flat:!0});continue}Q.normal[0]*te[0]+Q.normal[1]*te[1]+Q.normal[2]*te[2]<.999995&&(Q.flat=!1)}const M=new Float32Array(l*3),w=new Float32Array(l*3),S=new Float32Array(i),b=[],F=[];let B=0;for(let L=0;L<l;L++){const q=_.get(f(L));if(!q)continue;const te=q.flat,Q=te?1:bN[a.shape??""]??0;for(let le=0;le<3;le++)M[L*3+le]=q.id,w[L*3+le]=Q,te?S.set(q.normal,9*L+3*le):!S[9*L+3*le]&&!S[9*L+3*le+1]&&!S[9*L+3*le+2]&&S.set(h.subarray(3*L,3*L+3),9*L+3*le);Q===0&&p[L]>0&&(B+=p[L],b.push(L),F.push(B))}let R=Math.max(s*2/700,Math.sqrt(B/SN));if(!b.length)return{sheet:M,mode:w,normals:S,atlas:new Float32Array(4),hashSize:0,basePitch:R};R=Math.max(1e-9,R);let I=2492632221;const z=()=>(I^=I<<13,I^=I>>>17,I^=I<<5,(I>>>0)/4294967296),O=[],E=new Set;function P(L,q,te=!1){const Q=Math.sqrt(z()),le=z(),Re=te?1/3:1-Q,Ie=te?1/3:Q*(1-le),V=1-Re-Ie,ue=L*9,Ue=ce=>[0,1,2].map(Ae=>ce[ue+Ae]*Re+ce[ue+3+Ae]*Ie+ce[ue+6+Ae]*V),J=Ue(S);return{point:Ue(e),normal:R1(...J),sheet:M[L*3],birth:q}}for(const L of b)E.has(M[L*3])||(O.push(P(L,1e8,!0)),E.add(M[L*3]));for(let L=(C1-1)*3;L>=0;L--){const q=R*2**(L/3),te=.84*q,Q=new Map,le=V=>V.map(ue=>Math.floor(ue/te)),Re=(V,ue)=>{const[Ue,J,ce]=le(V.point),Ae=hm(Ue,J,ce,V.sheet,0),Oe=Q.get(Ae);Oe?Oe.push(ue):Q.set(Ae,[ue])};O.forEach(Re);const Ie=Math.max(30,Math.ceil(B/(q*q)*7));for(let V=0;V<Ie;V++){let ue=0,Ue=F.length-1;const J=z()*B;for(;ue<Ue;){const ut=ue+Ue>>>1;F[ut]<J?ue=ut+1:Ue=ut}const ce=P(b[ue],q),[Ae,Oe,xe]=le(ce.point);let we=!1;for(let ut=-1;ut<=1&&!we;ut++)for(let lt=-1;lt<=1&&!we;lt++)for(let xt=-1;xt<=1&&!we;xt++){const yt=Q.get(hm(Ae+ut,Oe+lt,xe+xt,ce.sheet,0));if(yt)for(const ct of yt){const ot=O[ct],Nt=ot.point,Me=ce.point;if(ot.sheet===ce.sheet&&ot.normal[0]*ce.normal[0]+ot.normal[1]*ce.normal[1]+ot.normal[2]*ce.normal[2]>.25&&(Nt[0]-Me[0])**2+(Nt[1]-Me[1])**2+(Nt[2]-Me[2])**2<te*te){we=!0;break}}}we||(Re(ce,O.length),O.push(ce))}}let j=1;for(;j<O.length*1.5;)j*=2;const X=new Uint32Array(j),$=new Uint32Array(j),ie=new Uint32Array(j);function K(L){for(let q=0;q<C1;q++){const te=R*2**q,Q=te*2.5;for(const le of O){if(le.birth+1e-7<te)continue;const Re=hm(Math.floor(le.point[0]/Q),Math.floor(le.point[1]/Q),Math.floor(le.point[2]/Q),le.sheet,q)&j-1;L(Re,le)}}}K(L=>X[L]++);let Y=j;for(let L=0;L<j;L++)$[L]=Y,ie[L]=Y,Y+=X[L]*2;const N=new Float32Array(Math.ceil(Y/jf)*jf*4);for(let L=0;L<j;L++)N[L*4]=$[L],N[L*4+1]=X[L];return K((L,q)=>{const te=ie[L]*4;ie[L]+=2,N[te]=q.point[0],N[te+1]=q.point[1],N[te+2]=q.point[2],N[te+3]=q.sheet,N[te+4]=q.normal[0],N[te+5]=q.normal[1],N[te+6]=q.normal[2],N[te+7]=q.birth}),{sheet:M,mode:w,normals:S,atlas:N,hashSize:j,basePitch:R}}const EN=`
uniform sampler2D surfaceSites;
uniform int surfaceHashSize;
uniform float surfaceBasePitch;

struct SurfaceMark {
  vec3 center;
  vec2 local;
  float distanceToCenter;
  float edge;
  float id;
  vec3 normal;
};
struct SurfacePair {
  vec3 a;
  vec3 b;
  vec3 normal;
  float d1;
  float d2;
};
const float surfPi=3.141592653589793;
const float surfTau=6.283185307179586;

uint surfaceHash(ivec3 k,int sheet,int level) {
  return uint(k.x)*73856093u ^ uint(k.y)*19349663u ^ uint(k.z)*83492791u ^
         uint(sheet)*2654435761u ^ uint(level)*1597334677u;
}
float surfaceKey(vec3 center,float pitch,int sheet) {
  ivec3 k=ivec3(floor(center*64./pitch+.5));
  return float(surfaceHash(k,sheet,0)&0x7fffffu)+1.;
}
vec3 surfaceAxis(vec3 n) {
  return normalize(cross(abs(n.y)<.94?vec3(0,1,0):vec3(0,0,1),n));
}
SurfaceMark planeMark(vec3 p,vec3 n,float pitch,int sheet) {
  vec3 x=surfaceAxis(n),y=cross(n,x);
  vec2 xy=vec2(dot(p,x),dot(p,y))/pitch;
  vec2 local=fract(xy)-.5;
  vec3 center=p-(local.x*x+local.y*y)*pitch;
  return SurfaceMark(center,local,length(local)*pitch,(.5-max(abs(local.x),abs(local.y)))*pitch,surfaceKey(center,pitch,sheet),n);
}
void surfaceCandidate(vec3 p,vec3 site,vec3 n,inout SurfacePair best) {
  vec3 delta=p-site;
  float d=dot(delta,delta);
  if(d<best.d1) {
    best.b=best.a;best.d2=best.d1;
    best.a=site;best.normal=n;best.d1=d;
  } else if(d<best.d2 && any(notEqual(site,best.a))) {
    best.b=site;best.d2=d;
  }
}
vec4 surfaceTexel(int index) {
  return texelFetch(surfaceSites,ivec2(index%1024,index/1024),0);
}
void surfaceBucket(vec3 p,vec3 n,int sheet,ivec3 bucket,int level,float cellSize,float threshold,inout SurfacePair best) {
  vec3 nearDelta=max(max(vec3(bucket)*cellSize-p,p-(vec3(bucket)+1.)*cellSize),0.);
  if(dot(nearDelta,nearDelta)>best.d2)return;
  uint slot=surfaceHash(bucket,sheet,level)&uint(surfaceHashSize-1);
  vec4 header=surfaceTexel(int(slot));
  int start=int(header.r), count=int(header.g);
  for(int i=0;i<count;i++){
    vec4 site=surfaceTexel(start+2*i);
    if(int(site.w)!=sheet || any(notEqual(ivec3(floor(site.xyz/cellSize)),bucket)))continue;
    vec4 orientation=surfaceTexel(start+2*i+1);
    if(orientation.w<threshold || dot(n,orientation.xyz)<.25)continue;
    surfaceCandidate(p,site.xyz,orientation.xyz,best);
  }
}
void importedCandidates(vec3 p,vec3 n,int sheet,float pitch,inout SurfacePair best) {
  float octave=clamp(log2(pitch/surfaceBasePitch),0.,6.);
  int level=int(floor(octave));
  float cellSize=2.5*surfaceBasePitch*exp2(float(level));
  float threshold=surfaceBasePitch*exp2(floor(octave*3.+.5)/3.)*(1.-.00001);
  ivec3 bucket=ivec3(floor(p/cellSize));
  surfaceBucket(p,n,sheet,bucket,level,cellSize,threshold,best);
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
    if(x!=0||y!=0||z!=0)surfaceBucket(p,n,sheet,bucket+ivec3(x,y,z),level,cellSize,threshold,best);
  }
}
vec3 washerRotate(vec3 p,float angle){
  float s=sin(angle),c=cos(angle);
  return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);
}
// Snap a refined cell's tangent-plane sample back to its known primitive.
// An arbitrary mesh uses the surface site's measured tangent plane.
vec3 surfaceProject(vec3 candidate,vec3 parent,float kindValue) {
  int kind=int(kindValue+.5);
  if(kind<2)return candidate;
  if(kind==2||kind==3){
    vec3 origin=vec3(0,kind==3?.46:0.,0);
    vec3 direction=candidate-origin;
    if(kind==3)direction.y=min(0.,direction.y);
    return origin+normalize(direction);
  }
  if(kind==4){
    vec2 radial=normalize(candidate.xy+vec2(1.e-12,0.));
    vec3 spine=vec3(.75*radial,0.);
    return spine+.3*normalize(candidate-spine);
  }
  vec3 point=kind==7?washerRotate(candidate,-.36):candidate;
  vec2 radial=normalize(point.xz+vec2(1.e-12,0.));
  if(kind==6){
    vec2 slope=vec2(.95,-1.90);
    float t=clamp(dot(vec2(length(point.xz),point.y-.95),slope)/dot(slope,slope),0.,1.);
    return vec3(radial.x*.95*t,.95-1.90*t,radial.y*.95*t);
  }
  float radius=kind==5?.77:(length(washerRotate(parent,-.36).xz)<.78?.53:1.03);
  float height=kind==5?.89:.22;
  point=vec3(radius*radial.x,clamp(point.y,-height,height),radius*radial.y);
  return kind==7?washerRotate(point,.36):point;
}
// Revolution surfaces use rows at equal arc-length intervals. Each row owns
// as many sites as its circumference actually fits. The old UV seam and pole
// taper have no role in these coordinates.
void revolvedCandidates(vec3 inputPoint,int kind,float pitch,inout SurfacePair best) {
  vec3 p=kind==7?washerRotate(inputPoint,-.36):inputPoint;
  float longitude=kind==4?atan(p.y,p.x):atan(p.z,p.x);
  float theta=longitude/surfTau;
  float meridian=0., span=0.;
  float wallRadius=1.;
  if(kind==2||kind==3){
    float h=kind==2?p.y:p.y-.46;
    meridian=acos(clamp(-h/max(.0000001,length(vec3(p.x,h,p.z))),-1.,1.));
    span=kind==2?surfPi:surfPi*.5;
  }else if(kind==4){
    meridian=mod(atan(p.z,length(p.xy)-.75),surfTau)*.3;
    span=surfTau*.3;
  }else if(kind==6){
    span=length(vec2(.95,1.90));
    meridian=clamp((.95-p.y)/1.90,0.,1.)*span;
  }else{
    span=kind==5?1.78:.44;
    wallRadius=kind==5?.77:(length(p.xz)<.78?.53:1.03);
    meridian=p.y+span*.5;
  }
  float rows=max(1.,floor(span/(pitch*.92)+.5));
  if(kind==4)rows=max(2.,2.*floor(rows*.5+.5));
  float rowStep=span/rows;
  float closest=floor(meridian/rowStep+.5);
  for(int j=-1;j<=1;j++){
    float row=closest+float(j);
    if(kind==4)row=mod(row,rows);
    else if(row<0.||row>rows)continue;
    float s=row*rowStep;
    float radius=1.,h=0.;
    if(kind==2||kind==3){radius=max(0.,sin(s));h=-cos(s)+(kind==3?.46:0.);}
    else if(kind==4){radius=.75+.3*cos(s/.3);h=.3*sin(s/.3);}
    else if(kind==6){radius=.95*s/span;h=.95-1.90*s/span;}
    else{radius=wallRadius;h=s-span*.5;}
    float cols=max(1.,floor(surfTau*radius/pitch+.5));
    // The stagger breaks extended zip lines where two rings change site count.
    float phase=fract(row*.38196601125);
    float nearest=floor(theta*cols-phase+.5);
    for(int i=-1;i<=1;i++){
      if(cols==1. && i!=0)continue;
      float col=mod(nearest+float(i),cols);
      float a=surfTau*(col+phase)/cols;
      vec2 circle=vec2(cos(a),sin(a));
      vec3 site=vec3(radius*circle.x,h,radius*circle.y);
      vec3 sn=vec3(circle.x,0.,circle.y);
      if(kind==2||kind==3)sn=normalize(site-vec3(0,kind==3?.46:0.,0));
      if(kind==4){site=vec3(radius*circle,h);sn=vec3(cos(s/.3)*circle,sin(s/.3));}
      if(kind==6)sn=normalize(vec3(circle.x,.5,circle.y));
      if(kind==7){site=washerRotate(site,.36);sn=washerRotate((wallRadius<.78?-1.:1.)*sn,.36);}
      surfaceCandidate(inputPoint,site,sn,best);
    }
  }
}
SurfaceMark surfaceMark(vec3 p,vec3 normal,float sheet,float planar,float pitch) {
  vec3 n=normalize(normal);
  int kind=int(floor(planar+.5)), group=int(floor(sheet+.5));
  pitch=max(.000001,pitch);
  if(kind==1 || (kind==0 && surfaceHashSize==0))return planeMark(p,n,pitch,group);
  SurfacePair best=SurfacePair(vec3(0),vec3(0),n,1.e20,1.e20);
  if(kind==0)importedCandidates(p,n,group,pitch,best);
  else revolvedCandidates(p,kind,pitch,best);
  if(best.d1>1.e19)return planeMark(p,n,pitch,group);
  vec3 x=surfaceAxis(best.normal),y=cross(best.normal,x),delta=p-best.a;
  vec2 local=vec2(dot(delta,x),dot(delta,y))/pitch;
  float edge=best.d2<1.e19 ? (best.d2-best.d1)/(2.*max(.000001,length(best.a-best.b))) : pitch*.5;
  return SurfaceMark(best.a,local,sqrt(best.d1),edge,surfaceKey(best.a,pitch,group),best.normal);
}
`,h0=new WeakMap;function JS(a){a.boundingBox||a.computeBoundingBox();const e=a.boundingBox.getSize(new he);return Math.max(e.x,e.y,e.z,1e-6)}function $S(a,e){const i=a.index,s=(i==null?void 0:i.count)??a.getAttribute("position").count;function l(c){const f=a.getAttribute(c);if(!f)return new Float32Array(s*3);if(!i&&f instanceof li&&!f.normalized&&f.itemSize===3)return new Float32Array(f.array);const h=new Float32Array(s*3);for(let p=0;p<s;p++){const g=i?i.getX(p):p;h[p*3]=f.getX(g),h[p*3+1]=f.getY(g),h[p*3+2]=f.getZ(g)}return h}return{positions:l("position"),normals:l("normal"),extent:JS(a),shape:e}}function eb(a,e){const i=new jn,s=new li(e.normals,3);if(i.setAttribute("position",new li(a,3)),i.setAttribute("normal",s),i.setAttribute("printSheet",new li(e.sheet,1)),i.setAttribute("printPlanar",new li(e.mode,1)),i.setAttribute("printNormal",s),e.hashSize){const l=new I0(e.atlas,jf,e.atlas.length/(jf*4),Vi,Sa);l.magFilter=l.minFilter=Mn,l.generateMipmaps=!1,l.needsUpdate=!0,h0.set(i,{texture:l,hashSize:e.hashSize,basePitch:e.basePitch}),i.addEventListener("dispose",()=>{l.dispose(),h0.delete(i)})}return i}function TN(a,e){const i=$S(a,e);return eb(i.positions,MN(i))}async function AN(a,e){e==null||e.throwIfAborted();const i=$S(a),s=new yN;let l;try{const c=await new Promise((f,h)=>{l=()=>h(new DOMException("Surface preparation cancelled","AbortError")),e==null||e.addEventListener("abort",l,{once:!0}),s.onmessage=p=>{"error"in p.data?h(new Error(p.data.error)):f(p.data)},s.onerror=p=>h(new Error(p.message||"Surface preparation failed")),s.postMessage(i,[i.positions.buffer,i.normals.buffer])});return e==null||e.throwIfAborted(),eb(c.positions,c.data)}finally{l&&(e==null||e.removeEventListener("abort",l)),s.terminate()}}function wN(){return{surfaceSites:{value:null},surfaceHashSize:{value:0},surfaceBasePitch:{value:1}}}function CN(a,e){const i=h0.get(e);a.surfaceSites.value=(i==null?void 0:i.texture)??null,a.surfaceHashSize.value=(i==null?void 0:i.hashSize)??0,a.surfaceBasePitch.value=(i==null?void 0:i.basePitch)??1}const tb=`
${VS}
${qS}
${KS}
${EN}
uniform vec3 printCenter, printScale;
uniform int printProjection;
uniform float printExtent, printReady;
uniform vec2 printViewport;
uniform vec4 selectedSite;
uniform float selectedSheet;
struct PrintFill {
 vec4 color;
 vec2 source;
 vec4 site;
 float inward;
};
vec2 fieldPosition(vec3 p) {
 vec2 uv = modelUV((p-printCenter)*printScale, vec2(0.), printProjection);
 return vec2(uv.x, 1.-uv.y);
}
vec4 fieldAtPoint(vec3 p) {
 return texture2D(field, vec2(1.,-1.) * fieldPosition(p) + vec2(0.,1.));
}
bool divideTile(vec3 p, float pitch, vec4 centerColor) {
 // Every fragment in a site makes the same decision, even where normals vary.
 vec3 step3 = vec3(.27*pitch);
 vec4 a=fieldAtPoint(p+step3), b=fieldAtPoint(p+step3*vec3(-1.,-1.,1.));
 vec4 c=fieldAtPoint(p+step3*vec3(-1.,1.,-1.)), d=fieldAtPoint(p+step3*vec3(1.,-1.,-1.));
 float variation = max(max(distance(a.rgb,centerColor.rgb),distance(b.rgb,centerColor.rgb)),
                       max(distance(c.rgb,centerColor.rgb),distance(d.rgb,centerColor.rgb)));
 float low = min(brightness(centerColor),min(min(brightness(a),brightness(b)),min(brightness(c),brightness(d))));
 float high = max(brightness(centerColor),max(max(brightness(a),brightness(b)),max(brightness(c),brightness(d))));
 return variation >= (1.-tileSettings.z)*.4+.01 || (low < tileSettings.w && high >= tileSettings.w);
}
float coverage(float inward,float pitch) {
 if(pickMode>.5) return step(0.,inward);
 float width = clamp(fwidth(inward),pitch*.0001,pitch*.5);
 return smoothstep(-.5*width,.5*width,inward);
}
PrintFill printFill(vec3 p,vec3 normalAtHit,float sheet,float planar) {
 vec3 n=normalize(normalAtHit);
 PrintFill fill;
 fill.source=fieldPosition(p);
 fill.color=fieldAtPoint(p);
 fill.site=vec4(0.);
 fill.inward=0.;
 if(usesLines()){
   // A continuous object-space section carries lines around the silhouette.
   // Use both planar axes on thin models, including an XZ or ZY sheet.
   vec3 local=(p-printCenter)/printExtent;
   vec2 pos=vec2(local.x+.48*local.z,-local.y+.36*local.z);
   if(printProjection==${zs.XY})pos=vec2(local.x,-local.y);
   if(printProjection==${zs.XZ})pos=vec2(local.x,-local.z);
   if(printProjection==${zs.ZY})pos=vec2(local.z,-local.y);
   if(surfaceKind==ORGANIC){
     vec2 source=deform(fill.source);
     pos+=metric(source-fill.source)+organicOffset(source);
   }
   fill.color=lineColor(pos,fill.color);
   return fill;
 }
 if(surfaceKind<.5 || usesTexture() || printReady<.5){
   if(surfaceKind==DITHER)fill.color.a=0.;
   return fill;
 }
 float unitLength=printExtent/700.;
 float pitch=(surfaceKind==TILES?tileSettings.y:textureB.z)*unitLength;
 SurfaceMark mark=surfaceMark(p,n,sheet,planar,pitch);
 if(usesBands()){
   float radius;
   float dist=mark.distanceToCenter/pitch;
   float aa=pickMode>.5 ? .0001 : max(.0001,.5*fwidth(dist));
   fill.source=fieldPosition(mix(mark.center,p,smoothstep(.28,.5,dist)));
   fill.color=bandColor(fill.source,dist,aa,radius);
   if(radius>0.){
     fill.site=vec4(mark.center,pitch);
     fill.inward=radius*pitch-mark.distanceToCenter;
   }
   return fill;
 }
 vec4 centerColor=fieldAtPoint(mark.center);
 if(surfaceKind==PIXELS){
   fill.inward=mark.edge;
   fill.color=centerColor;
 } else if(surfaceKind==DITHER){
   vec3 axis=surfaceAxis(mark.normal);
   vec2 cell=floor(vec2(dot(mark.center,axis),dot(mark.center,cross(mark.normal,axis)))/pitch);
   // Curved sheets have irregular cells. Rank those sites by a stable hash.
   float threshold=planar==1. ? ditherThreshold(cell) : (mod(mark.id,64.)+.5)/64.;
   fill.inward=mark.edge;
   fill.color=ditherInk(centerColor,threshold);
 } else if(surfaceKind==TILES) {
   // Subdivide this one connected surface cell. Looking up a new Voronoi
   // tessellation at each octave would cut unrelated fine cells with coarse
   // borders and leave slivers around changes of density.
   vec3 root=mark.center, axisX=surfaceAxis(mark.normal), axisY=cross(mark.normal,axisX);
   vec2 offset=vec2(0.), local=mark.local*pitch;
   float edge=mark.edge;
   for(int level=0;level<6;level++){
     float smaller=.5*pitch;
     if(smaller<tileSettings.x*unitLength-.0000001 || !divideTile(mark.center,pitch,centerColor))break;
     edge=min(edge,min(abs(local.x),abs(local.y)));
     vec2 shift=(step(vec2(0.),local)-.5)*smaller;
     offset+=shift;
     local-=shift;
     pitch=smaller;
     mark.center=surfaceProject(root+axisX*offset.x+axisY*offset.y,root,planar);
     mark.local=local/pitch;
     centerColor=fieldAtPoint(mark.center);
   }
   fill.inward=edge-.5*textureC.y*unitLength;
   fill.color=centerColor;
   float covered=textureC.y>0.?coverage(fill.inward,pitch):1.;
   fill.color.a*=brightness(centerColor)<=tileSettings.w?0.:covered;
   // A two-character bitmap needs about ten horizontal and five vertical
   // screen pixels. Suppress it as foreshortening makes a cell unreadable.
   vec2 projectedLabel=vec2(.54,.32)/max(fwidth(mark.local),vec2(.00001));
   if(textureC.z>.5 && pickMode<.5 && pitch/unitLength>=14. && all(greaterThanEqual(projectedLabel,vec2(10.,5.)))) {
     float lum=dot(centerColor.rgb,luma);
     float number=floor(clamp(lum,0.,.999)*100.);
     vec2 g=(mark.local+vec2(.27,.16))/vec2(.54,.32);
     if(all(greaterThanEqual(g,vec2(0.))) && all(lessThan(g,vec2(1.)))) {
       float digit=g.x<.5?floor(number/10.):mod(number,10.);
       float ink=texture2D(glyphs,vec2((digit+fract(g.x*2.))/10.,1.-g.y)).r;
       fill.color.rgb=mix(fill.color.rgb,lum>.45?vec3(.035):vec3(.95),ink*.7);
     }
   }
 } else if(usesDots()) {
   fill.inward=dotRadius(pitch,centerColor)-mark.distanceToCenter;
   fill.color=centerColor;
   fill.color.rgb=mix(vec3(dot(centerColor.rgb,luma)),centerColor.rgb,textureC.x);
   fill.color.a*=coverage(fill.inward,pitch);
 } else {
   float lum=dot(centerColor.rgb,luma);
   float radius=pitch*mix(.46,.14,lum*textureB.w);
   float mask=coverage(radius-mark.distanceToCenter,pitch);
   vec3 ink=mix(vec3(lum*.22),fill.color.rgb*.35,textureC.x);
   fill.color.rgb=mix(fill.color.rgb,ink,mask*textureB.w);
   return fill;
 }
 fill.source=fieldPosition(mark.center);
 fill.site=vec4(mark.center,pitch);
 return fill;
}
`,RN=`
 attribute float printSheet,printPlanar;
 attribute vec3 printNormal;
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   printPoint=position; siteNormal=printNormal; sheet=printSheet; planar=printPlanar;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,DN=`${tb}
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   PrintFill f=printFill(printPoint,siteNormal,sheet,planar);
   bool selected=selectedSite.w>0. && abs(sheet-selectedSheet)<.1 &&
     distance(f.site,selectedSite)<.0001*selectedSite.w;
   if(selected && f.color.a>0. && f.inward>=0. && f.inward<max(fwidth(f.inward)*1.5,.012*f.site.w))f.color.rgb=vec3(1.);
   gl_FragColor=compositeLayer(texture2D(previous,gl_FragCoord.xy/printViewport),f.color);
 }`,NN=d0,UN=`${tb}
 uniform vec3 pickPoint,pickNormal;
 uniform float pickSheet,pickPlanar;
 void main(){
   PrintFill f=printFill(pickPoint,pickNormal,pickSheet,pickPlanar);
   int column=int(gl_FragCoord.x);
   if(column==0) gl_FragColor=f.color;
   else if(column<=4) gl_FragColor=packFloat(f.site[column-1]);
   else if(column==24) gl_FragColor=packFloat(f.source.x);
   else if(column==25) gl_FragColor=packFloat(f.source.y);
   else if(kind>1.5 && column<8+pointCount) gl_FragColor=usesBands()
     ? inspectMeshSource(column,f.source) : inspectTileSource(column,f.source);
   else gl_FragColor=vec4(0.);
 }`;function LN(a,e,i,s){const l={...e,...wN(),printCenter:{value:new he},printScale:{value:new he},printProjection:{value:0},printExtent:{value:1},printReady:{value:0},printViewport:{value:new vt},selectedSite:{value:new zt},selectedSheet:{value:-1},pickPoint:{value:new he},pickNormal:{value:new he},pickSheet:{value:0},pickPlanar:{value:0}},c=new _i({vertexShader:RN,fragmentShader:DN,uniforms:l,side:_a,blending:ji,toneMapped:!1});Object.assign(c.defaultAttributeValues,{printSheet:[0],printPlanar:[0],printNormal:[0,1,0]});const f=new _i({vertexShader:NN,fragmentShader:UN,uniforms:l,depthTest:!1,depthWrite:!1,blending:ji,toneMapped:!1}),h=new r0,p=new jn,g=new ca(p,c);h.add(g);const v=new Map,m=[new Xn,new Xn],x=new Map;let _,M,w,S,b=!1,F,B=Promise.resolve(),R=null,I=null;function z(X){g.geometry=X,CN(l,X),l.printReady.value=X.hasAttribute("printSheet")?1:0}function O(){F==null||F.abort(),F=void 0,B=Promise.resolve()}function E(){O(),M==null||M.dispose(),M=void 0,_=void 0}function P(X,$,ie){if(w===X&&S===$&&b===ie)return;if(O(),w=X,S=$,b=ie,I=R=null,!X.getAttribute("position")){E(),z(p);return}const K=WS(X);if(l.printScale.value.copy(K.inverseHalfSize),l.printCenter.value.copy(K.center),l.printProjection.value=K.projection,l.printExtent.value=JS(X),!ie){z(X);return}if($!=="custom"){let N=x.get($);N||(N=TN(X,$),x.set($,N)),z(N);return}if(_===X&&M){z(M);return}E(),_=X,z(X);const Y=new AbortController;F=Y,B=AN(X,Y.signal).then(N=>{if(Y.signal.aborted){N.dispose();return}M=N,w===X&&S==="custom"&&(z(N),i())}).catch(N=>{Y.signal.aborted||s==null||s("Could not prepare the surface print. "+String(N))}).finally(()=>{F===Y&&(F=void 0)})}function j(X,$){const ie=new Set;for(const K of X.layers){if(!K.visible||!K.opacity)continue;ie.add(K.id);let Y=v.get(K.id);Y||(Y=new Xn(1,1,{depthBuffer:!1,stencilBuffer:!1}),v.set(K.id,Y)),$(K,Y)}for(const[K,Y]of v)ie.has(K)||(Y.dispose(),v.delete(K))}return{selectGeometry:P,suspend(){O(),w=void 0,S=void 0,I=R=null,z(p),v.forEach(X=>X.dispose()),v.clear(),m.forEach(X=>X.setSize(1,1))},forgetImported(X){X!==_&&(S==="custom"&&(w=void 0,z(p)),E())},whenReady:()=>S==="custom"?B:Promise.resolve(),updateFields:j,pickMaterial:f,draw(X,$,ie,K,Y){m.forEach(te=>te.setSize(ie,K)),l.printViewport.value.set(ie,K);const N=X.background,L=new Zt;N&&L.setHex(parseInt(N.slice(1),16),al),a.setClearColor(N?L:0,N?1:0);let q=0;a.setRenderTarget(m[q]),a.clear(!0,!0,!1);for(const te of X.layers){const Q=v.get(te.id);!Q||!te.visible||!te.opacity||(Y(te),e.field.value=Q.texture,e.previous.value=m[q].texture,(I==null?void 0:I.layerId)===te.id?(l.selectedSite.value.copy(I.site),l.selectedSheet.value=I.sheet):l.selectedSheet.value=-1,q=1-q,a.setRenderTarget(m[q]),a.clear(!0,!0,!1),a.render(h,$))}return m[q].texture},intersect(X){if(g.geometry.getAttribute("position"))return X.intersectObject(g)[0]},texturePosition(X){const $=X.point.clone().sub(l.printCenter.value).multiply(l.printScale.value),ie=ZS($,{x:0,y:0},l.printProjection.value);return{x:ie.x,y:1-ie.y}},beginPick(X){var Y,N;R=null;const $=X.face;if(!$||!X.barycoord)return!1;const ie=g.geometry;l.pickPoint.value.copy(X.point);const K=ie.getAttribute("printNormal")??ie.getAttribute("normal");return la.getInterpolatedAttribute(K,$.a,$.b,$.c,X.barycoord,l.pickNormal.value),l.pickSheet.value=((Y=ie.getAttribute("printSheet"))==null?void 0:Y.getX($.a))??0,l.pickPlanar.value=((N=ie.getAttribute("printPlanar"))==null?void 0:N.getX($.a))??0,!0},bindPickField(X){const $=v.get(X);return $?(e.field.value=$.texture,!0):!1},rememberHit(X,$){R=$.w>0?{layerId:X,site:$,sheet:l.pickSheet.value}:null},highlight(X){I=X?R:null},dispose(){E(),x.forEach(X=>X.dispose()),v.forEach(X=>X.dispose()),m.forEach(X=>X.dispose()),g.geometry=p,p.dispose(),c.dispose(),f.dispose()}}}function ON(){return{detailEnabled:{value:0},detailStrength:{value:.5},detailAtlas:{value:null},detailMaterials:{value:null}}}function D1(a,e){a.detailEnabled.value=e?1:0,a.detailAtlas.value=(e==null?void 0:e.atlas)??null,a.detailMaterials.value=(e==null?void 0:e.materials)??null}const PN=`
attribute vec4 detailCoordA;
attribute vec4 detailCoordB;
varying vec4 reliefUV;
varying vec4 reliefInfo;
varying vec3 reliefViewPosition;
varying vec3 reliefBary;
`,zN=`
reliefUV = detailCoordA;
reliefInfo = detailCoordB;
reliefViewPosition = (modelViewMatrix * vec4(position, 1.)).xyz;
// Imported meshes are non-indexed triangle streams, including after restoration.
reliefBary = vec3(gl_VertexID % 3 == 0, gl_VertexID % 3 == 1, gl_VertexID % 3 == 2);
`,IN=`
varying vec4 reliefUV;
varying vec4 reliefInfo;
varying vec3 reliefViewPosition;
varying vec3 reliefBary;
uniform float detailEnabled, detailStrength;
uniform sampler2D detailAtlas, detailMaterials;

float reliefWrap(float u, int wrap) {
  if (wrap == 1) return clamp(u, 0., 1.);
  if (wrap == 2) return 1. - abs(mod(u, 2.) - 1.);
  return fract(u);
}
vec4 reliefTexel(vec4 rect, vec2 uv, float wrap) {
  int w = int(wrap + .5);
  vec2 local = vec2(reliefWrap(uv.x, w % 3), reliefWrap(uv.y, w / 3));
  ivec2 pixel = ivec2(rect.xy) + min(ivec2(rect.zw) - 1, ivec2(floor(local * rect.zw)));
  return texelFetch(detailAtlas, pixel, 0);
}
float reliefLuma(vec3 srgb) {
  vec3 linear = mix(srgb / 12.92, pow((srgb + .055) / 1.055, vec3(2.4)), step(.04045, srgb));
  return dot(linear, vec3(.2126, .7152, .0722));
}
// Limit tap travel to this triangle. A screen-space footprint near the border
// of an authored chart cannot sample an unrelated island packed beside it.
float reliefTravel(vec3 change) {
  vec3 distance = max(reliefBary, vec3(0.)) / max(-change, vec3(1e-10));
  return clamp(min(min(distance.x, distance.y), distance.z), 0., 1.);
}
float filteredLuma(vec4 rect, vec2 uv, float wrap) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  vec3 bx = dFdx(reliefBary), by = dFdy(reliefBary);
  float footprint = max(length(dx * rect.zw), length(dy * rect.zw));
  float sum = 0.;
  if (footprint > 1.5) {
    // Stratified area samples (with a small fixed rotation of the sample rows)
    // integrate fine photographed detail as the model recedes.
    for (int y=0; y<4; ++y) for (int x=0; x<4; ++x) {
      vec2 off = (vec2(x,y) + .5 + .16*vec2(float((y%2)*2-1),float((x%2)*2-1))) * .25 - .5;
      float travel = reliefTravel(bx * off.x + by * off.y);
      sum += reliefLuma(reliefTexel(rect, uv + (dx*off.x + dy*off.y) * travel, wrap).rgb);
    }
    return sum / 16.;
  }
  // Bilinear reconstruction during magnification. Map each texel offset back
  // into triangle space before accepting the tap.
  float det = dx.x*dy.y - dx.y*dy.x;
  if (abs(det) < 1e-15) return reliefLuma(reliefTexel(rect,uv,wrap).rgb);
  vec2 f = fract(uv*rect.zw - .5);
  for (int y=0; y<2; ++y) for (int x=0; x<2; ++x) {
    vec2 offset = (vec2(x,y)-f)/rect.zw;
    vec2 screen = vec2(dy.y*offset.x - dy.x*offset.y, dx.x*offset.y - dx.y*offset.x)/det;
    float travel = reliefTravel(bx*screen.x + by*screen.y);
    float weight = (x==0 ? 1.-f.x : f.x) * (y==0 ? 1.-f.y : f.y);
    sum += weight * reliefLuma(reliefTexel(rect,uv + travel*offset,wrap).rgb);
  }
  return sum;
}
vec3 reliefPerturb(vec3 n, vec2 uv, vec3 directional) {
  vec3 qx = dFdx(reliefViewPosition), qy = dFdy(reliefViewPosition);
  vec2 tx = dFdx(uv), ty = dFdy(uv);
  vec3 a = cross(qy, n), b = cross(n, qx);
  vec3 t = a * tx.x + b * ty.x, bitangent = a * tx.y + b * ty.y;
  float lengths = max(dot(t,t), dot(bitangent,bitangent));
  if (lengths < 1e-14) return n;
  return normalize((t * directional.x + bitangent * directional.y) * inversesqrt(lengths) + n * directional.z);
}

// Applied to the composed artwork. Color inspection reads the unshaded ink.
vec3 shadeModelDetail(vec3 color, vec3 visibleNormal, float lit) {
  float ao = 1.;
  if (detailEnabled > .5) {
    int materialID = int(reliefInfo.z + .5);
    vec4 base = texelFetch(detailMaterials, ivec2(0, materialID), 0);
    vec4 normal = texelFetch(detailMaterials, ivec2(1, materialID), 0);
    vec4 occlusion = texelFetch(detailMaterials, ivec2(2, materialID), 0);
    vec4 wraps = texelFetch(detailMaterials, ivec2(3, materialID), 0);
    vec4 params = texelFetch(detailMaterials, ivec2(4, materialID), 0);
    if (base.z > 0. && detailStrength > 0. && reliefUV.x > -1e9) {
      float intensity = filteredLuma(base, reliefUV.xy, wraps.x);
      float stops = clamp(log2((intensity + .015) / (reliefInfo.w + .015)), -4., 2.);
      color *= exp2(stops * detailStrength * .85);
    }
    if (lit > 0. && normal.z > 0. && reliefUV.z > -1e9) {
      vec3 texel = reliefTexel(normal, reliefUV.zw, wraps.y).rgb;
      if (params.y > .5) {
        // Screen derivatives follow this fragment's actual surface and UV chart.
        float height = dot(texel, vec3(.2126,.7152,.0722));
        vec3 qx = dFdx(reliefViewPosition), qy = dFdy(reliefViewPosition);
        vec3 a = cross(qy, visibleNormal), b = cross(visibleNormal, qx);
        float det = dot(qx, a);
        if (abs(det) > 1e-12) visibleNormal = normalize(visibleNormal -
          sign(det) * (a * dFdx(height) + b * dFdy(height)) * (.012 * wraps.w / abs(det)));
      } else {
        vec3 tn = 2. * texel - 1.;
        tn.xy *= wraps.w;
        visibleNormal = reliefPerturb(visibleNormal, reliefUV.zw, tn);
      }
    }
    if (lit > 0. && occlusion.z > 0. && reliefInfo.x > -1e9) {
      ao = mix(1., reliefTexel(occlusion, reliefInfo.xy, wraps.z).r, params.x);
    }
  }
  float light = .38 * ao + .62 * max(0., dot(visibleNormal, normalize(vec3(-.5,.7,1.))));
  return color * mix(1., light, lit);
}
`;function Cf(a,e=1){return new zt(parseInt(a.slice(1,3),16)/255,parseInt(a.slice(3,5),16)/255,parseInt(a.slice(5,7),16)/255,e)}const FN=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001001001001","111101111101111","111101111001111"];function BN(){const i=new Uint8Array(1400);FN.forEach((l,c)=>{for(let f=0;f<5;f++)for(let h=0;h<3;h++){const p=((6-(f+1))*50+c*5+h+1)*4;for(let g=0;g<4;g++)i[p+g]=l[f*3+h]==="1"?255:0}});const s=new I0(i,50,7);return s.magFilter=Mn,s.minFilter=Mn,s.needsUpdate=!0,s}function G0(a,e,i={}){let s=zf(e),l=!1,c=!1,f=1,h=1,p=0,g;const v=new JD({canvas:a,alpha:!0,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});v.outputColorSpace=al,v.autoClear=!1;const m=v.capabilities.maxTextureSize,x={depthBuffer:!1,stencilBuffer:!1,minFilter:Vn,magFilter:Vn,format:Vi},_=[new Xn(1,1,x),new Xn(1,1,x)],M=new Xn(1,1,x),w=8+_c.points+2,S=new Xn(w,1,{...x,minFilter:Mn,magFilter:Mn}),b=BN(),F={previous:{value:_[0].texture},field:{value:M.texture},fieldPass:{value:0},pickMode:{value:0},pixelWidth:{value:1},omitLabels:{value:0},pickUV:{value:new vt},patternSettings:{value:new he},textureSettings:{value:new he},tileSettings:{value:new zt},glyphs:{value:b},aspect:{value:1},phase:{value:0},seed:{value:0},opacity:{value:1},kind:{value:2},blendMode:{value:0},surfaceKind:{value:0},startPoint:{value:new vt},endPoint:{value:new vt},center:{value:new vt},radius:{value:new vt},pointCount:{value:0},stopCount:{value:0},trailCount:{value:0},pointGeometry:{value:Array.from({length:16},()=>new zt)},pointShape:{value:Array.from({length:16},()=>new zt)},pointColors:{value:Array.from({length:16},()=>new zt)},stopColors:{value:Array.from({length:8},()=>new zt)},stopPositions:{value:new Float32Array(8)},trails:{value:Array.from({length:32},()=>new zt)},trailWeights:{value:new Float32Array(32)},motionA:{value:new zt},motionB:{value:new zt},textureA:{value:new zt},textureB:{value:new zt},textureC:{value:new zt},brush:{value:new he}},B=new _i({vertexShader:d0,fragmentShader:gN,uniforms:F,depthTest:!1,depthWrite:!1,blending:ji,toneMapped:!1}),R=new _i({vertexShader:d0,fragmentShader:"varying vec2 vUv;uniform sampler2D source;void main(){gl_FragColor=texture2D(source,vUv);}",uniforms:{source:{value:_[0].texture}},depthTest:!1,depthWrite:!1,blending:ji,toneMapped:!1}),I=new r0,z=new k0,O=new Rc(2,2),E=new ca(O,B);E.frustumCulled=!1,I.add(E);function P(Me,Xe,mt){const W=F,ft=Me.motion,nt=Me.surface;W.phase.value=f0(Xe,s.duration)+ft.phase,W.seed.value=s.seed%1e4,W.aspect.value=s.aspect,W.pixelWidth.value=Math.max(s.aspect/f,1/h),W.opacity.value=Me.opacity,W.kind.value=["linear","radial","mesh"].indexOf(Me.kind),W.blendMode.value=["normal","multiply","screen","overlay"].indexOf(Me.blend),W.surfaceKind.value=Gi.indexOf(nt.kind);for(const[ee,se]of[["startPoint",Me.start],["endPoint",Me.end],["center",Me.center],["radius",Me.radius]])W[ee].value.set(se.x,se.y);W.pointCount.value=Me.points.length,Me.points.forEach((ee,se)=>{W.pointGeometry.value[se].set(ee.x,ee.y,ee.radius,ee.falloff);const Ee=ee.rotation*Math.PI/180;W.pointShape.value[se].set(ee.radiusY,Math.cos(Ee),Math.sin(Ee),ee.influence),W.pointColors.value[se].copy(Cf(ee.color,ee.opacity))});const k=[...Me.stops].sort((ee,se)=>ee.position-se.position);W.stopCount.value=k.length,k.forEach((ee,se)=>{W.stopColors.value[se].copy(Cf(ee.color,ee.opacity)),W.stopPositions.value[se]=ee.position}),W.motionA.value.set(ft.spin,ft.drift,ft.wave,ft.ripple),W.motionB.value.set(ft.stir,ft.scale,ft.direction>=0?1:-1,ft.flow),W.patternSettings.value.set(nt.ink,nt.lineAngle*Math.PI/180,nt.spacingResponse),W.textureSettings.value.set(nt.textureScale,nt.textureStrength,nt.textureAngle*Math.PI/180),W.textureA.value.set(nt.grain,nt.dither,nt.glow,nt.edge),W.textureB.value.set(nt.halftoneMode==="bands"?2:nt.halftoneMode==="dots"?1:0,nt.dotSize,nt[vm(nt)],nt.contrast),W.tileSettings.value.set(nt.minCell,nt.maxCell,nt.detail,nt.blackCutoff),W.textureC.value.set(nt.retention,nt.gap,nt.numerals?1:0,0),W.brush.value.set(Me.interaction.radius,Me.interaction.strength,Me.interaction.decay);let T=pN(Me,Xe,s.duration);if((mt==null?void 0:mt.layerId)===Me.id){const ee=mt.samples.filter(se=>mt.time-se.time<Me.interaction.decay).slice(-16).map(se=>({...se,pressure:se.pressure*Math.exp(-(mt.time-se.time)/Me.interaction.decay*3)}));T=[...T.slice(0,32-ee.length),...ee]}W.trailCount.value=T.length,T.forEach((ee,se)=>{W.trails.value[se].set(ee.x,ee.y,ee.dx,ee.dy),W.trailWeights.value[se]=ee.pressure})}let j="2d",X=_[0];const $=new r0,ie=new sa(38,1,.01,100);ie.position.set(2.4,1.5,3.7),ie.lookAt(0,0,0);const K=new Map,Y=new jn;let N=null,L=null,q="smooth",te=!1,Q;const le=new _i({uniforms:{...ON(),source:{value:_[0].texture},surfaceFrame:{value:0},viewport:{value:new vt},lit:{value:0},selection:{value:new zt(-1,-1,0,0)},circle:{value:0},projection:{value:zs.Primitive},modelCenter:{value:new he},modelScale:{value:new he}},vertexShader:`attribute float wrapMode;
      ${PN}
      varying vec2 uvOut;
      varying vec3 norm;
      varying vec3 modelPoint;
      varying float surfaceMode;
      uniform vec3 modelCenter, modelScale;
      void main() {
        ${zN}
        uvOut = uv;
        modelPoint = (position - modelCenter) * modelScale;
        surfaceMode = wrapMode;
        norm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`varying vec2 uvOut;varying vec3 norm, modelPoint;varying float surfaceMode;
    uniform int projection;
    uniform float surfaceFrame; uniform vec2 viewport;
    uniform sampler2D source;uniform float lit,circle;uniform vec4 selection;
    ${qS}
    ${KS}
    ${IN}
    void main(){
    vec2 mappedUV = projection == 0 ? mapObjectUV(uvOut, surfaceMode) : modelUV(modelPoint, uvOut, projection);
    vec4 c = texture2D(source, surfaceFrame > .5 ? gl_FragCoord.xy / viewport : mappedUV);
    vec3 visibleNormal = gl_FrontFacing ? normalize(norm) : -normalize(norm);
    c.rgb = shadeModelDetail(c.rgb, visibleNormal, lit);
    vec2 p=vec2(mappedUV.x,1.-mappedUV.y);vec2 edge=min(p-selection.xy,selection.xy+selection.zw-p);
    if(selection.z>0. && surfaceFrame<.5){
     float inward=min(edge.x,edge.y);
     if(circle>.5){
      vec2 local=2.*(p-selection.xy)/selection.zw-1.;
      inward=(1.-length(local))*.5*min(selection.z,selection.w);
     }
     if(inward>=0.&&inward<max(.0015,fwidth(inward)*1.5))c=vec4(1.);
    }
    // The print buffer already contains the front surface composite. Show its
    // transparent gaps against the same stage as the rest of the object view.
    if(surfaceFrame>.5)c=vec4(mix(vec3(.07,.08,.09),c.rgb,c.a),1.);
    gl_FragColor=c;}`,transparent:!0,side:_a,toneMapped:!1});Object.assign(le.defaultAttributeValues,{detailCoordA:[0,0,0,0],detailCoordB:[0,0,0,0]});const Re=new ca(Y,le);$.add(Re);function Ie(){Re.geometry=(N==null?void 0:N.geometry)??Y,!(!L||!N)&&(le.uniforms.projection.value=q==="uv"&&N.hasUVs?zs.Authored:L.projection,le.uniforms.modelCenter.value.copy(L.center),le.uniforms.modelScale.value.copy(L.inverseHalfSize))}const V=a.style.touchAction,ue=new eN(ie,a);a.style.touchAction=V,ue.enabled=!1,ue.enablePan=!1,ue.enableDamping=!1,ue.minDistance=2.1,ue.maxDistance=8;const Ue=new $A;function J(){return Q??(Q=LN(v,F,Ae,i.onError)),Q}function ce(Me){P(Me,p,g)}function Ae(){if(!(l||c))if(v.setRenderTarget(null),j==="2d")E.material=R,R.uniforms.source.value=X.texture,v.render(I,z);else{ie.aspect=f/h,ie.zoom=Math.min(1,ie.aspect),ie.updateProjectionMatrix();const Me=le.uniforms;Me.surfaceFrame.value=te?1:0,Me.viewport.value.set(f,h),Me.source.value=te?J().draw(s,ie,f,h,ce):X.texture,v.setRenderTarget(null),v.setClearColor(new Zt(.07,.08,.09),1),v.clear(!0,!0,!0),v.render($,ie)}}ue.addEventListener("change",Ae);function Oe(Me=M){const Xe=Math.round(1024*Math.min(1,s.aspect)),mt=Math.round(1024/Math.max(1,s.aspect));(Me.width!==Xe||Me.height!==mt)&&Me.setSize(Xe,mt),F.field.value=_[0].texture,F.fieldPass.value=1,E.material=B,v.setRenderTarget(Me),v.render(I,z),F.fieldPass.value=0,F.field.value=Me.texture}function xe(Me=0,Xe){if(l||c)return;if(p=Me,g=Xe?{...Xe,samples:Xe.samples.map(ft=>({...ft}))}:void 0,F.pickMode.value=0,te&&j!=="2d"){const ft=J(),nt=s.layers.some(k=>k.visible&&k.opacity>0&&j1(k.surface.kind));ft.selectGeometry(Re.geometry,j,nt),ft.updateFields(s,(k,T)=>{ce(k),Oe(T)}),Ae();return}let mt=0;v.setRenderTarget(_[0]);const W=s.background?Cf(s.background):new zt(0,0,0,0);v.setClearColor(new Zt(W.x,W.y,W.z),W.w),v.clear(),E.material=B;for(const ft of s.layers)!ft.visible||ft.opacity===0||(P(ft,Me,Xe),ft.surface.kind==="tiles"&&Oe(),F.previous.value=_[mt].texture,mt=1-mt,v.setRenderTarget(_[mt]),v.render(I,z));X=_[mt],Ae()}function we(Me,Xe,mt,W){if(l||c||![Me,Xe].every(Number.isFinite)||Me<0||Me>1||Xe<0||Xe>1)return null;const ft=g,nt=p;let T=s.background?Cf(s.background).toArray():[0,0,0,0],ee=null;const se=new Uint8Array(w*4),Ee=new DataView(se.buffer),Pe=_e=>Ee.getFloat32(_e*4,!0),ze=_e=>Array.from(se.subarray(_e*4,_e*4+4),Te=>Te/255);if(W&&!(Q!=null&&Q.beginPick(W)))return null;try{for(const _e of s.layers){if(!_e.visible||_e.opacity===0)continue;if(F.pickMode.value=0,P(_e,nt,ft),W&&Q){if(!Q.bindPickField(_e.id))continue;E.material=Q.pickMaterial}else _e.surface.kind==="tiles"&&Oe(),E.material=B;F.pickUV.value.set(Me,Xe),F.pickMode.value=1,v.setRenderTarget(S),v.render(I,z),v.readRenderTargetPixels(S,0,0,w,1,se);const Te=ze(0);if(T=hN(T,Te,_e.opacity,_e.blend),Te[3]>0&&(!mt.layerId||mt.layerId===_e.id)){const Ve=Tf([...Te.slice(0,3),Te[3]*_e.opacity]);if(ee={layerId:_e.id,color:Tf(T),layerColor:Ve,position:W?{x:Pe(24),y:Pe(25)}:{x:Me,y:Xe}},W&&Q){const et=new zt(Pe(1),Pe(2),Pe(3),Pe(4));Q.rememberHit(_e.id,et),et.w>0&&(ee.mark=_e.surface.kind==="halftone"?"circle":"rectangle")}else Pe(3)>0&&(ee.bounds={x:Pe(1),y:Pe(2),width:Pe(3),height:Pe(4)},ee.mark=_e.surface.kind==="halftone"?"circle":"rectangle");if(_e.kind==="mesh"){const et=_e.points.map((Fe,je)=>({pointId:Fe.id,weight:Pe(8+je)})),He=et.reduce((Fe,je)=>Fe+je.weight,0);ee.mesh={position:{x:Pe(5),y:Pe(6)},color:Tf(ze(7)),contributors:et.filter(Fe=>Fe.weight>0).map(Fe=>({pointId:Fe.pointId,weight:Fe.weight/He})).sort((Fe,je)=>je.weight-Fe.weight)}}}}return ee&&(ee.color=Tf(T)),ee}finally{F.pickMode.value=0,W?Ae():xe(nt,ft)}}function ut(Me,Xe,mt={}){return we(Me,Xe,mt)}function lt(Me,Xe){return ie.updateMatrixWorld(),Re.updateMatrixWorld(),Ue.setFromCamera(new vt(Me*2-1,1-Xe*2),ie),Ue}function xt(Me,Xe){if(j==="2d")return{x:Me,y:Xe};if(j==="custom"&&!N)return null;const mt=lt(Me,Xe);if(te&&Q){const k=Q.intersect(mt);return k?Q.texturePosition(k):null}const W=mt.intersectObject(Re)[0];if(!(W!=null&&W.uv)||!W.face)return null;if(j==="custom"&&L){const k=Re.worldToLocal(W.point).sub(L.center).multiply(L.inverseHalfSize),T=ZS(k,W.uv,le.uniforms.projection.value);return{x:T.x,y:1-T.y}}const ft=Re.geometry.getAttribute("wrapMode").getX(W.face.a),nt=YS(W.uv.x,W.uv.y,ft);return{x:nt.x,y:1-nt.y}}function yt(Me,Xe,mt={}){if(l||c||![Me,Xe].every(ft=>ft>=0&&ft<=1))return null;if(j!=="2d"&&te&&Q){const ft=Q.intersect(lt(Me,Xe));return ft?we(Me,Xe,mt,ft):null}const W=xt(Me,Xe);return W?ut(W.x,W.y,mt):null}function ct(Me,Xe){f=Math.max(1,Math.min(m,Math.round(Me))),h=Math.max(1,Math.min(m,Math.round(Xe))),!(a.width===f&&a.height===h)&&(v.setSize(f,h,!1),_.forEach(mt=>mt.setSize(f,h)))}const ot=Me=>{var Xe;Me.preventDefault(),c=!0,(Xe=i.onError)==null||Xe.call(i,"Graphics were interrupted. Your project is safe; waiting for recovery.")},Nt=()=>{var Me;c=!1,_.forEach(Xe=>Xe.setSize(f,h)),b.needsUpdate=!0,xe(p,g),(Me=i.onRestored)==null||Me.call(i)};return a.addEventListener("webglcontextlost",ot),a.addEventListener("webglcontextrestored",Nt),{canvas:a,maxSize:m,update(Me){s=zf(Me)},resize:ct,render:xe,sample:ut,sampleObject:yt,texturePosition:xt,whenSurfaceReady:()=>(Q==null?void 0:Q.whenReady())??Promise.resolve(),setSurfacePrint(Me){Me!==te&&(Q==null||Q.highlight(!1),te=Me,Me||Q==null||Q.suspend(),j!=="2d"&&xe(p,g))},setTextureDetail(Me){le.uniforms.detailStrength.value=vS.clamp(Me,0,1),j==="custom"&&Ae()},setImportedObject(Me,Xe="smooth"){(N==null?void 0:N.geometry)!==(Me==null?void 0:Me.geometry)&&(Q==null||Q.forgetImported(Me==null?void 0:Me.geometry),L=Me?WS(Me.geometry):null),N=Me,q=Xe,j==="custom"&&(Ie(),D1(le.uniforms,Me==null?void 0:Me.detail),xe(p,g))},setView(Me){if(j=Me,Me==="2d"?Q==null||Q.suspend():Q==null||Q.highlight(!1),D1(le.uniforms,Me==="custom"?N==null?void 0:N.detail:void 0),ue.enabled=Me!=="2d",a.style.touchAction=Me==="2d"?V:"none",Me==="custom")Ie();else if(Me!=="2d"){le.uniforms.projection.value=zs.Primitive;let Xe=K.get(Me);Xe||(Xe=_N(Me),K.set(Me,Xe)),Re.geometry=Xe}xe(p,g)},setLighting(Me){le.uniforms.lit.value=Me?1:0,Ae()},getCamera:()=>ie.position.toArray(),setCamera(Me){ie.position.fromArray(Me),ue.update(),Ae()},resetCamera(){ie.position.set(2.4,1.5,3.7),ie.lookAt(0,0,0),ue.target.set(0,0,0),ue.update(),Ae()},setHighlight(Me,Xe){Q==null||Q.highlight(!!Xe),le.uniforms.circle.value=Xe==="circle"?1:0,le.uniforms.selection.value.set((Me==null?void 0:Me.x)??-1,(Me==null?void 0:Me.y)??-1,(Me==null?void 0:Me.width)??0,(Me==null?void 0:Me.height)??0),Ae()},get lost(){return c},readPixels(){const Me=new Uint8Array(f*h*4);return v.getContext().readPixels(0,0,f,h,v.getContext().RGBA,v.getContext().UNSIGNED_BYTE,Me),Me},dispose(){l||(l=!0,a.removeEventListener("webglcontextlost",ot),a.removeEventListener("webglcontextrestored",Nt),_.forEach(Me=>Me.dispose()),M.dispose(),Q==null||Q.dispose(),S.dispose(),ue.removeEventListener("change",Ae),ue.dispose(),a.style.touchAction=V,K.forEach(Me=>Me.dispose()),Re.geometry=Y,N=null,L=null,Y.dispose(),le.dispose(),b.dispose(),O.dispose(),B.dispose(),R.dispose(),v.dispose(),v.forceContextLoss())}}}function Kt({label:a,value:e,min:i=0,max:s=1,step:l=.01,onChange:c,begin:f,end:h,cancel:p}){const[g,v]=Ne.useState(null);return A.jsxs("label",{className:"range",children:[A.jsx("span",{children:a}),A.jsx("input",{"aria-label":`${a} value`,type:"number",min:i,max:s,step:l,value:g??Number(e.toFixed(3)),onFocus:()=>{v(String(Number(e.toFixed(3)))),f()},onChange:m=>{const x=m.target.value,_=m.target.valueAsNumber;v(x),Number.isFinite(_)&&_>=i&&_<=s&&c(_)},onBlur:m=>{const x=m.target.valueAsNumber;g!==null&&Number.isFinite(x)&&(x<i||x>s)&&c(Math.max(i,Math.min(s,x))),v(null),h()},onKeyDown:m=>{m.key==="Enter"&&m.currentTarget.blur(),m.key==="Escape"&&(m.stopPropagation(),p(),v(null),m.currentTarget.value="",m.currentTarget.blur())}}),A.jsx("input",{"aria-label":a,type:"range",min:i,max:s,step:l,value:e,onPointerDown:f,onPointerUp:h,onPointerCancel:p,onKeyDown:f,onKeyUp:h,onChange:m=>c(Number(m.target.value))})]})}function N1({value:a,label:e,onChange:i,begin:s,end:l}){const[c,f]=Ne.useState(a);return Ne.useEffect(()=>f(a),[a]),A.jsxs("div",{className:"color-input",children:[A.jsx("label",{title:e,style:{background:a},children:A.jsx("input",{"aria-label":e,type:"color",value:a,onFocus:s,onBlur:l,onChange:h=>i(h.target.value)})}),A.jsx("input",{"aria-label":`${e} hex`,value:c.toUpperCase(),maxLength:7,onFocus:s,onBlur:()=>{f(a),l()},onChange:h=>{f(h.target.value),/^#[a-f\d]{6}$/i.test(h.target.value)&&i(h.target.value)}})]})}function sc({title:a,children:e,detailsRef:i,defaultOpen:s=!0}){return A.jsxs("details",{ref:i,className:"section",open:s,children:[A.jsxs("summary",{children:[a,A.jsx("span",{children:"⌄"})]}),A.jsx("div",{className:"section-content",children:e})]})}const dc=.01,hc=2,pc=(a,e,i)=>Math.max(e,Math.min(i,a));function p0(a,e,i,s){if(!s)return{[e]:pc(i,dc,hc)};const l=dc/Math.min(a.radius,a.radiusY),c=hc/Math.max(a.radius,a.radiusY),f=pc(i/a[e],l,c);return{radius:pc(a.radius*f,dc,hc),radiusY:pc(a.radiusY*f,dc,hc)}}function kN({point:a,linked:e,setLinked:i,onChange:s,...l}){return A.jsxs(A.Fragment,{children:[A.jsxs("label",{className:"check-row link-spreads",children:[A.jsx("input",{type:"checkbox",checked:e,onChange:c=>i(c.target.checked)}),"Link X and Y spread"]}),["radius","radiusY"].map(c=>A.jsx(Kt,{label:c==="radius"?"X spread":"Y spread",min:dc,max:hc,value:a[c],...l,onChange:f=>s(p0(a,c,f,e))},c)),A.jsx(Kt,{label:"Rotation (°)",min:-180,max:180,step:1,value:a.rotation,...l,onChange:c=>s({rotation:c})}),A.jsx(Kt,{label:"Edge softness",value:(6-a.falloff)/5.7,...l,onChange:c=>s({falloff:pc(6-c*5.7,.3,6)})}),A.jsx(Kt,{label:"Influence",min:.1,max:8,step:.05,value:a.influence,...l,onChange:c=>s({influence:c})})]})}const HN=a=>a*180/Math.PI,U1=a=>(a+540)%360-180,L1={radius:"Resize X spread",radiusY:"Resize Y spread",rotation:"Rotate point footprint"};function pm(a,e,i,s,l){const c=Math.cos(s),f=Math.sin(s),h=e.x*i,p=e.y;function g(M,w){const b=Math.abs(M)<1e-4?1/0:((M>0?i-.025:.025)-h)/M,F=Math.abs(w)<1e-4?1/0:((w>0?1-.025:.025)-p)/w;return Math.max(0,Math.min(b,F))}const v=g(c,f),m=g(-c,-f),x=v>=l||v>=m?1:-1,_=Math.max(.001,Math.min(l,x>0?v:m));return{key:a,ux:c*x,uy:f*x,distance:_,x:h+c*x*_,y:p+f*x*_}}function GN({point:a,aspect:e,linked:i,onChange:s,begin:l,end:c,cancel:f}){const h=Ne.useRef(null),p=Ne.useRef(null),g=a.rotation*Math.PI/180,v=a.x*e,m=[pm("radius",a,e,g,Math.max(.065,a.radius)),pm("radiusY",a,e,g+Math.PI/2,Math.max(.065,a.radiusY)),pm("rotation",a,e,g-Math.PI/4,.115)];function x(M){const w=h.current.getBoundingClientRect();return{x:(M.clientX-w.left)/w.width*e,y:(M.clientY-w.top)/w.height}}function _(M){const w=p.current;if(!w||M.pointerId!==w.id)return;M.stopPropagation();const S=x(M);if(w.grip.key==="rotation"){const b=w.point.x*e,F=w.point.y,B=Math.atan2(S.y-F,S.x-b)-Math.atan2(w.start.y-F,w.start.x-b);s({rotation:U1(w.point.rotation+HN(B))})}else{const b=(S.x-w.start.x)*w.grip.ux+(S.y-w.start.y)*w.grip.uy;s(p0(w.point,w.grip.key,w.point[w.grip.key]*(1+b/w.grip.distance),i))}}return A.jsxs("div",{className:"point-footprint",ref:h,children:[A.jsxs("svg",{viewBox:`0 0 ${e} 1`,preserveAspectRatio:"none","aria-hidden":"true",children:[A.jsx("ellipse",{cx:v,cy:a.y,rx:a.radius,ry:a.radiusY,transform:`rotate(${a.rotation} ${v} ${a.y})`}),m.map(M=>A.jsx("line",{x1:v,y1:a.y,x2:M.x,y2:M.y},M.key))]}),m.map(M=>A.jsx("button",{"aria-label":L1[M.key],title:L1[M.key],className:`footprint-grip ${M.key}`,style:{left:`${M.x/e*100}%`,top:`${M.y*100}%`},onPointerDown:w=>{w.button!==0||p.current||(w.stopPropagation(),w.currentTarget.setPointerCapture(w.pointerId),p.current={id:w.pointerId,grip:M,point:a,start:x(w)},l())},onPointerMove:_,onPointerUp:w=>{var S;((S=p.current)==null?void 0:S.id)===w.pointerId&&(w.stopPropagation(),p.current=null,c())},onPointerCancel:()=>{p.current&&f(),p.current=null},onKeyDown:w=>{if(w.key==="Escape"&&p.current){w.stopPropagation(),p.current=null,f();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(w.key))return;w.preventDefault(),w.stopPropagation();const b=(["ArrowUp","ArrowRight"].includes(w.key)?1:-1)*(w.shiftKey?5:1);l(),M.key==="rotation"?s({rotation:U1(a.rotation+b)}):s(p0(a,M.key,a[M.key]+b*.01,i)),c()},children:M.key==="rotation"?A.jsx(NT,{size:12}):M.key==="radius"?"X":"Y"},M.key))]})}function VN(a){var Y;const e=Ne.useRef(null),i=Ne.useRef(null),s=Ne.useRef(a),l=Ne.useRef(0),c=Ne.useRef(null),f=Ne.useRef([]),h=Ne.useRef(null),p=Ne.useRef([]),g=Ne.useRef(null),v=Ne.useRef(null),m=Ne.useRef(!1),x=Ne.useRef(void 0),[_,M]=Ne.useState({x:.5,y:.5}),[w,S]=Ne.useState(0),[b,F]=Ne.useState(1),[B,R]=Ne.useState(null);s.current=a;const I=()=>performance.now()/1e3;Ne.useLayoutEffect(()=>{let N;try{N=G0(e.current,s.current.document,{onError:s.current.onError,onRestored:()=>s.current.onError("")})}catch(Oe){s.current.onError(`Could not initialize WebGL2: ${String(Oe)}`);return}c.current=N,a.handle.current.renderer=N;let L=0,q=0,te=0,Q=0,le=0,Re=1,Ie=!0;const V=()=>{const Oe=i.current.getBoundingClientRect(),xe=Math.min(devicePixelRatio,1.75)*Re;N.resize(Oe.width*xe,Oe.height*xe),N.render(l.current,m.current?x.current:s.current.handle.current.input)},ue=new ResizeObserver(V);ue.observe(i.current);const Ue=new IntersectionObserver(Oe=>{Ie=Oe[0].isIntersecting,q=0});Ue.observe(i.current);const J=()=>{q=0},ce=Oe=>{Oe.key==="Escape"&&(g.current=null,h.current=null)};document.addEventListener("visibilitychange",J),window.addEventListener("keydown",ce);function Ae(Oe){const xe=q?Math.min((Oe-q)/1e3,.1):0;q=Oe;const we=s.current;if(Ie&&!document.hidden){!m.current&&(we.playing||we.recording)&&(l.current+=xe),we.recording&&l.current>=we.document.duration&&(we.recordDone(p.current),l.current=0),f.current=f.current.filter(lt=>I()-lt.time<3);const ut=m.current?x.current:{layerId:we.selected,samples:f.current,time:I()};if(!m.current&&(we.playing||we.recording||f.current.length)&&(N.render(l.current,ut),we.handle.current.time=l.current,we.handle.current.input=ut),Oe-te>90&&(we.onTime(l.current%we.document.duration),te=Oe),xe>0&&(Q++,le+=xe),le>=2){const lt=Math.round(Q/le);S(lt),lt<28&&Re>.5&&(Re=Math.max(.5,Re-.15),F(Re),V()),Q=0,le=0}}L=requestAnimationFrame(Ae)}return V(),L=requestAnimationFrame(Ae),()=>{cancelAnimationFrame(L),ue.disconnect(),Ue.disconnect(),document.removeEventListener("visibilitychange",J),window.removeEventListener("keydown",ce),N.dispose(),c.current=null,a.handle.current.renderer=null}},[]),Ne.useEffect(()=>{var L,q;const N=m.current?x.current:void 0;m.current||(f.current=[]),(L=c.current)==null||L.update(a.document),(q=c.current)==null||q.render(l.current,N),a.handle.current.input=N,a.handle.current.time=l.current},[a.document]),Ne.useEffect(()=>{var N;l.current=a.time,a.handle.current.time=a.time,a.handle.current.input=void 0,x.current=void 0,m.current=!1,f.current=[],(N=c.current)==null||N.render(l.current)},[a.seekRevision]),Ne.useEffect(()=>{a.recording&&(l.current=0,f.current=[],p.current=[],a.handle.current.recorded=p.current,h.current=null)},[a.recordRevision]),Ne.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setImportedObject(a.model,a.mapping)},[a.model,a.mapping]),Ne.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setSurfacePrint(a.surfacePrint)},[a.surfacePrint]),Ne.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setView(a.view)},[a.view]),Ne.useEffect(()=>{var N;(N=c.current)==null||N.setLighting(a.lit)},[a.lit]),Ne.useEffect(()=>{var N;(N=c.current)==null||N.setTextureDetail(a.textureDetail)},[a.textureDetail]),Ne.useEffect(()=>{var L;const N=a.fullscreen?null:a.inspection;(L=c.current)==null||L.setHighlight(N==null?void 0:N.bounds,N==null?void 0:N.mark)},[a.fullscreen,a.inspection]),Ne.useEffect(()=>{a.playing&&(m.current=!1,f.current=[])},[a.playing]);function z(N){if(s.current.recording)return;const L=c.current,q=L==null?void 0:L.sampleObject(N.x,N.y);if(!q){a.onInspect(null);return}x.current=a.handle.current.input?Tn(a.handle.current.input):void 0,m.current=!0,M(N),a.onInspect(q)}const O=a.document.layers.find(N=>N.id===a.selected),E=(O==null?void 0:O.points.find(N=>N.id===a.point))??(O==null?void 0:O.points[0]);function P(N){const L=i.current.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(N.clientX-L.left)/L.width)),y:Math.max(0,Math.min(1,(N.clientY-L.top)/L.height))}}function j(N,L){if(!s.current.recording)return;const q=P(N),te=Math.min(1,l.current/s.current.document.duration),Q=p.current;Q.length>=3600||L&&Q.length&&te-Q.at(-1).t<1/1800||(Q.push({...q,t:te,pressure:N.pressure||.5,active:L}),a.handle.current.recorded=Q)}function X(N,L){if(a.fullscreen||N.button!==0||!O||(v.current={x:N.clientX,y:N.clientY,moved:!1},a.view!=="2d"||a.tool==="inspect")||O.locked||!O.visible)return;N.currentTarget.setPointerCapture(N.pointerId);const q=P(N);a.tool==="edit"&&L?(g.current=L,a.setPoint(L),a.begin()):a.tool==="interact"&&(h.current=q,j(N,!0))}function $(N){var q;if(a.fullscreen||!O)return;const L=P(N);if(R(L),v.current&&Math.hypot(N.clientX-v.current.x,N.clientY-v.current.y)>5&&(v.current.moved=!0),!(a.view!=="2d"||a.tool==="inspect"))if(g.current){const te=Tn(a.document),Q=te.layers.find(Re=>Re.id===a.selected),le=g.current;if(le==="start")Q.start=L;else if(le==="end")Q.end=L;else if(le==="center")Q.center=L;else if(le==="radiusX")Q.radius.x=Math.max(.01,Math.abs(L.x-Q.center.x));else if(le==="radiusY")Q.radius.y=Math.max(.01,Math.abs(L.y-Q.center.y));else{const Re=Q.points.find(Ie=>Ie.id===le);Re&&Object.assign(Re,L)}a.change(te)}else h.current&&N.buttons&&a.tool==="interact"&&((q=v.current)!=null&&q.moved)&&(m.current&&(m.current=!1,f.current=[],a.onInspect(null)),f.current.push({...L,dx:L.x-h.current.x,dy:L.y-h.current.y,pressure:N.pressure||.5,time:I()}),f.current=f.current.slice(-32),h.current=L,j(N,!0))}function ie(N){const L=v.current&&!v.current.moved;v.current=null,L&&!a.recording&&(a.view!=="2d"||a.tool!=="edit")&&z(P(N)),g.current&&(g.current=null,a.end()),h.current&&j(N,!1),h.current=null}const K=O?O.kind==="mesh"?O.points.map(N=>({id:N.id,x:N.x,y:N.y,color:N.color,label:"Color point"})):O.kind==="linear"?[{id:"start",...O.start,color:O.stops[0].color,label:"Start"},{id:"end",...O.end,color:O.stops.at(-1).color,label:"End"}]:[{id:"center",...O.center,color:O.stops[0].color,label:"Center"},{id:"radiusX",x:O.center.x+O.radius.x,y:O.center.y,color:"#fff",label:"Horizontal radius"},{id:"radiusY",x:O.center.x,y:O.center.y+O.radius.y,color:"#fff",label:"Vertical radius"}]:[];return A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"artboard-slot",children:A.jsxs("div",{className:`artboard ${a.tool} ${a.recording?"is-recording":""}`,style:{aspectRatio:a.document.aspect},ref:i,onPointerDown:N=>X(N),onPointerMove:$,onPointerUp:ie,onPointerCancel:N=>{j(N,!1),g.current&&a.cancel(),g.current=null,h.current=null,v.current=null},onPointerLeave:()=>R(null),children:[A.jsx("canvas",{ref:e,"aria-label":"Interactive gradient canvas",tabIndex:O&&!a.fullscreen?0:-1,onKeyDown:N=>{if(a.fullscreen||a.recording||!O)return;const L={..._},q=N.shiftKey?.05:.01;N.key.startsWith("Arrow")&&(N.preventDefault(),N.stopPropagation(),N.key==="ArrowLeft"&&(L.x-=q),N.key==="ArrowRight"&&(L.x+=q),N.key==="ArrowUp"&&(L.y-=q),N.key==="ArrowDown"&&(L.y+=q),L.x=Math.max(0,Math.min(1,L.x)),L.y=Math.max(0,Math.min(1,L.y)),M(L)),N.key==="Enter"&&(N.preventDefault(),z(L))}}),!a.fullscreen&&A.jsxs(A.Fragment,{children:[!O&&A.jsx("div",{className:"empty-artboard",children:A.jsxs("div",{className:"first-layer",children:[A.jsx("h2",{children:"Add your first layer"}),A.jsx("div",{role:"group","aria-label":"Gradient type",children:["mesh","linear","radial"].map(N=>A.jsxs("button",{onClick:()=>a.addLayer(N),children:["Add ",N]},N))})]})}),O&&a.tool==="inspect"&&A.jsx("div",{className:"inspect-crosshair",style:{left:`${_.x*100}%`,top:`${_.y*100}%`},children:"+"}),a.view==="2d"&&((Y=a.inspection)==null?void 0:Y.bounds)&&A.jsx("div",{className:`swatch-highlight ${a.inspection.mark==="circle"?"is-circle":""}`,style:{left:`${a.inspection.bounds.x*100}%`,top:`${a.inspection.bounds.y*100}%`,width:`${a.inspection.bounds.width*100}%`,height:`${a.inspection.bounds.height*100}%`}}),a.view==="2d"&&a.tool==="edit"&&(O==null?void 0:O.visible)&&!O.locked&&A.jsxs("div",{className:"handle-overlay",children:[O.kind==="mesh"&&E&&A.jsx(GN,{point:E,aspect:a.document.aspect,linked:a.linkedAxes,onChange:a.editPoint,begin:a.begin,end:a.end,cancel:a.cancel},E.id),O.kind==="linear"&&A.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none",children:A.jsx("line",{x1:O.start.x*100,y1:O.start.y*100,x2:O.end.x*100,y2:O.end.y*100})}),K.map((N,L)=>A.jsx("button",{"aria-label":`${N.label} ${L+1}`,className:`point-handle ${a.point===N.id?"selected":""}`,style:{left:`${N.x*100}%`,top:`${N.y*100}%`,background:N.color},onFocus:()=>a.setPoint(N.id),onPointerDown:q=>{q.stopPropagation(),X(q,N.id)},onKeyDown:q=>{if(q.key==="Escape"){g.current=null,a.cancel();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(q.key))return;q.preventDefault();const te=Tn(a.document),Q=te.layers.find(V=>V.id===a.selected);let Re=Q.points.find(V=>V.id===N.id)??(N.id==="start"?Q.start:N.id==="end"?Q.end:N.id==="center"?Q.center:Q.radius);a.begin();const Ie=q.shiftKey?.05:.01;q.key==="ArrowLeft"&&(Re.x-=Ie),q.key==="ArrowRight"&&(Re.x+=Ie),q.key==="ArrowUp"&&(Re.y-=Ie),q.key==="ArrowDown"&&(Re.y+=Ie),Re.x=Math.max(Re===Q.radius?.01:0,Math.min(1,Re.x)),Re.y=Math.max(Re===Q.radius?.01:0,Math.min(1,Re.y)),a.change(te),a.end()},children:A.jsx("span",{children:L+1})},N.id))]}),a.view==="2d"&&a.tool==="interact"&&B&&O&&!O.locked&&A.jsx("div",{className:"brush-cursor",style:{left:`${B.x*100}%`,top:`${B.y*100}%`,width:`${O.interaction.radius*100/a.document.aspect}%`,aspectRatio:1}}),a.recording&&A.jsxs("div",{className:"record-badge",children:[A.jsx("i",{})," Recording gesture"]})]})]})}),O&&!a.fullscreen&&A.jsxs("div",{className:"canvas-meta",children:[A.jsxs("span",{children:[a.view!=="2d"?"Drag to orbit · Click to inspect":a.tool==="inspect"?"Click a color · Arrow keys move crosshair · Enter inspects":a.tool==="interact"?"Drag to stir · Click to inspect":"Drag a handle to shape the gradient",O.locked?" · Layer locked":""]}),A.jsxs("span",{children:[w?`${w} fps`:"WebGL2",b<1?" · Adaptive quality":""]})]})]})}const XN=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Gradient embed</title>
    <style>
      body { margin: 0; background: #141516; color: #eee; font: 14px system-ui; }
      header { padding: 16px; }
      button { padding: 8px; margin-right: 12px; }
      #gradient { width: min(100%, calc(85vh * var(--aspect))); margin: auto; aspect-ratio: var(--aspect); }
    </style>
  </head>
  <body>
    <header>
      <button id="play">Resume</button>
      <output id="sample">Click a color to pause and inspect.</output>
    </header>
    <div id="gradient"></div>
    <script type="module">
      import { createGradient } from "./gradient-engine.js";
      const doc = await fetch("./gradient.json").then(response => response.json());
      const host = document.querySelector("#gradient");
      host.style.setProperty("--aspect", doc.aspect);
      const gradient = createGradient(host, doc, { pointer: false });
      const sample = document.querySelector("#sample");
      document.querySelector("#play").onclick = () => gradient.play();
      host.onclick = event => {
        const rect = host.getBoundingClientRect();
        const hit = gradient.sample((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
        if (!hit) {
          sample.value = "No fill at this position.";
          return;
        }
        gradient.pause();
        const source = hit.mesh?.contributors[0];
        sample.value = hit.color.css + (source ? " · Leading point contributes " + Math.round(source.weight * 100) + "%" : "");
      };
      window.addEventListener("pagehide", () => gradient.destroy());
    <\/script>
  </body>
</html>
`,jN=`import { useEffect, useRef } from "react";
import {
  createGradient,
  type SampleHit,
  type GradientDocument,
} from "../src/engine";
export function Gradient({
  document,
  onSample,
}: {
  document: GradientDocument;
  onSample?: (hit: SampleHit) => void;
}) {
  const host = useRef<HTMLDivElement>(null),
    runtime = useRef<ReturnType<typeof createGradient> | null>(null);
  useEffect(() => {
    const effect = createGradient(host.current!, document, { pointer: false });
    runtime.current = effect;
    return () => {
      effect.destroy();
      runtime.current = null;
    };
  }, []);
  useEffect(() => {
    runtime.current?.update(document);
  }, [document]);
  return (
    <div
      ref={host}
      style={{ width: "100%", aspectRatio: document.aspect }}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect(),
          effect = runtime.current;
        const hit = effect?.sample(
          (e.clientX - rect.left) / rect.width,
          (e.clientY - rect.top) / rect.height,
        );
        if (hit) {
          effect?.pause();
          onSample?.(hit);
        }
      }}
    />
  );
}
`;var yi=Uint8Array,Xi=Uint16Array,V0=Int32Array,X0=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),j0=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),O1=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nb=function(a,e){for(var i=new Xi(31),s=0;s<31;++s)i[s]=e+=1<<a[s-1];for(var l=new V0(i[30]),s=1;s<30;++s)for(var c=i[s];c<i[s+1];++c)l[c]=c-i[s]<<5|s;return{b:i,r:l}},ib=nb(X0,2),YN=ib.b,m0=ib.r;YN[28]=258,m0[258]=28;var qN=nb(j0,0),P1=qN.r,g0=new Xi(32768);for(var hn=0;hn<32768;++hn){var Qr=(hn&43690)>>1|(hn&21845)<<1;Qr=(Qr&52428)>>2|(Qr&13107)<<2,Qr=(Qr&61680)>>4|(Qr&3855)<<4,g0[hn]=((Qr&65280)>>8|(Qr&255)<<8)>>1}var xc=(function(a,e,i){for(var s=a.length,l=0,c=new Xi(e);l<s;++l)a[l]&&++c[a[l]-1];var f=new Xi(e);for(l=1;l<e;++l)f[l]=f[l-1]+c[l-1]<<1;var h;if(i){h=new Xi(1<<e);var p=15-e;for(l=0;l<s;++l)if(a[l])for(var g=l<<4|a[l],v=e-a[l],m=f[a[l]-1]++<<v,x=m|(1<<v)-1;m<=x;++m)h[g0[m]>>p]=g}else for(h=new Xi(s),l=0;l<s;++l)a[l]&&(h[l]=g0[f[a[l]-1]++]>>15-a[l]);return h}),Vs=new yi(288);for(var hn=0;hn<144;++hn)Vs[hn]=8;for(var hn=144;hn<256;++hn)Vs[hn]=9;for(var hn=256;hn<280;++hn)Vs[hn]=7;for(var hn=280;hn<288;++hn)Vs[hn]=8;var Yf=new yi(32);for(var hn=0;hn<32;++hn)Yf[hn]=5;var WN=xc(Vs,9,0),ZN=xc(Yf,5,0),ab=function(a){return(a+7)/8|0},rb=function(a,e,i){return(i==null||i>a.length)&&(i=a.length),new yi(a.subarray(e,i))},KN=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Jf=function(a,e,i){var s=new Error(e||KN[a]);if(s.code=a,Error.captureStackTrace&&Error.captureStackTrace(s,Jf),!i)throw s;return s},cr=function(a,e,i){i<<=e&7;var s=e/8|0;a[s]|=i,a[s+1]|=i>>8},oc=function(a,e,i){i<<=e&7;var s=e/8|0;a[s]|=i,a[s+1]|=i>>8,a[s+2]|=i>>16},mm=function(a,e){for(var i=[],s=0;s<a.length;++s)a[s]&&i.push({s,f:a[s]});var l=i.length,c=i.slice();if(!l)return{t:ob,l:0};if(l==1){var f=new yi(i[0].s+1);return f[i[0].s]=1,{t:f,l:1}}i.sort(function(I,z){return I.f-z.f}),i.push({s:-1,f:25001});var h=i[0],p=i[1],g=0,v=1,m=2;for(i[0]={s:-1,f:h.f+p.f,l:h,r:p};v!=l-1;)h=i[i[g].f<i[m].f?g++:m++],p=i[g!=v&&i[g].f<i[m].f?g++:m++],i[v++]={s:-1,f:h.f+p.f,l:h,r:p};for(var x=c[0].s,s=1;s<l;++s)c[s].s>x&&(x=c[s].s);var _=new Xi(x+1),M=v0(i[v-1],_,0);if(M>e){var s=0,w=0,S=M-e,b=1<<S;for(c.sort(function(z,O){return _[O.s]-_[z.s]||z.f-O.f});s<l;++s){var F=c[s].s;if(_[F]>e)w+=b-(1<<M-_[F]),_[F]=e;else break}for(w>>=S;w>0;){var B=c[s].s;_[B]<e?w-=1<<e-_[B]++-1:++s}for(;s>=0&&w;--s){var R=c[s].s;_[R]==e&&(--_[R],++w)}M=e}return{t:new yi(_),l:M}},v0=function(a,e,i){return a.s==-1?Math.max(v0(a.l,e,i+1),v0(a.r,e,i+1)):e[a.s]=i},z1=function(a){for(var e=a.length;e&&!a[--e];);for(var i=new Xi(++e),s=0,l=a[0],c=1,f=function(p){i[s++]=p},h=1;h<=e;++h)if(a[h]==l&&h!=e)++c;else{if(!l&&c>2){for(;c>138;c-=138)f(32754);c>2&&(f(c>10?c-11<<5|28690:c-3<<5|12305),c=0)}else if(c>3){for(f(l),--c;c>6;c-=6)f(8304);c>2&&(f(c-3<<5|8208),c=0)}for(;c--;)f(l);c=1,l=a[h]}return{c:i.subarray(0,s),n:e}},lc=function(a,e){for(var i=0,s=0;s<e.length;++s)i+=a[s]*e[s];return i},sb=function(a,e,i){var s=i.length,l=ab(e+2);a[l]=s&255,a[l+1]=s>>8,a[l+2]=a[l]^255,a[l+3]=a[l+1]^255;for(var c=0;c<s;++c)a[l+c+4]=i[c];return(l+4+s)*8},I1=function(a,e,i,s,l,c,f,h,p,g,v){cr(e,v++,i),++l[256];for(var m=mm(l,15),x=m.t,_=m.l,M=mm(c,15),w=M.t,S=M.l,b=z1(x),F=b.c,B=b.n,R=z1(w),I=R.c,z=R.n,O=new Xi(19),E=0;E<F.length;++E)++O[F[E]&31];for(var E=0;E<I.length;++E)++O[I[E]&31];for(var P=mm(O,7),j=P.t,X=P.l,$=19;$>4&&!j[O1[$-1]];--$);var ie=g+5<<3,K=lc(l,Vs)+lc(c,Yf)+f,Y=lc(l,x)+lc(c,w)+f+14+3*$+lc(O,j)+2*O[16]+3*O[17]+7*O[18];if(p>=0&&ie<=K&&ie<=Y)return sb(e,v,a.subarray(p,p+g));var N,L,q,te;if(cr(e,v,1+(Y<K)),v+=2,Y<K){N=xc(x,_,0),L=x,q=xc(w,S,0),te=w;var Q=xc(j,X,0);cr(e,v,B-257),cr(e,v+5,z-1),cr(e,v+10,$-4),v+=14;for(var E=0;E<$;++E)cr(e,v+3*E,j[O1[E]]);v+=3*$;for(var le=[F,I],Re=0;Re<2;++Re)for(var Ie=le[Re],E=0;E<Ie.length;++E){var V=Ie[E]&31;cr(e,v,Q[V]),v+=j[V],V>15&&(cr(e,v,Ie[E]>>5&127),v+=Ie[E]>>12)}}else N=WN,L=Vs,q=ZN,te=Yf;for(var E=0;E<h;++E){var ue=s[E];if(ue>255){var V=ue>>18&31;oc(e,v,N[V+257]),v+=L[V+257],V>7&&(cr(e,v,ue>>23&31),v+=X0[V]);var Ue=ue&31;oc(e,v,q[Ue]),v+=te[Ue],Ue>3&&(oc(e,v,ue>>5&8191),v+=j0[Ue])}else oc(e,v,N[ue]),v+=L[ue]}return oc(e,v,N[256]),v+L[256]},QN=new V0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ob=new yi(0),JN=function(a,e,i,s,l,c){var f=c.z||a.length,h=new yi(s+f+5*(1+Math.ceil(f/7e3))+l),p=h.subarray(s,h.length-l),g=c.l,v=(c.r||0)&7;if(e){v&&(p[0]=c.r>>3);for(var m=QN[e-1],x=m>>13,_=m&8191,M=(1<<i)-1,w=c.p||new Xi(32768),S=c.h||new Xi(M+1),b=Math.ceil(i/3),F=2*b,B=function(lt){return(a[lt]^a[lt+1]<<b^a[lt+2]<<F)&M},R=new V0(25e3),I=new Xi(288),z=new Xi(32),O=0,E=0,P=c.i||0,j=0,X=c.w||0,$=0;P+2<f;++P){var ie=B(P),K=P&32767,Y=S[ie];if(w[K]=Y,S[ie]=K,X<=P){var N=f-P;if((O>7e3||j>24576)&&(N>423||!g)){v=I1(a,p,0,R,I,z,E,j,$,P-$,v),j=O=E=0,$=P;for(var L=0;L<286;++L)I[L]=0;for(var L=0;L<30;++L)z[L]=0}var q=2,te=0,Q=_,le=K-Y&32767;if(N>2&&ie==B(P-le))for(var Re=Math.min(x,N)-1,Ie=Math.min(32767,P),V=Math.min(258,N);le<=Ie&&--Q&&K!=Y;){if(a[P+q]==a[P+q-le]){for(var ue=0;ue<V&&a[P+ue]==a[P+ue-le];++ue);if(ue>q){if(q=ue,te=le,ue>Re)break;for(var Ue=Math.min(le,ue-2),J=0,L=0;L<Ue;++L){var ce=P-le+L&32767,Ae=w[ce],Oe=ce-Ae&32767;Oe>J&&(J=Oe,Y=ce)}}}K=Y,Y=w[K],le+=K-Y&32767}if(te){R[j++]=268435456|m0[q]<<18|P1[te];var xe=m0[q]&31,we=P1[te]&31;E+=X0[xe]+j0[we],++I[257+xe],++z[we],X=P+q,++O}else R[j++]=a[P],++I[a[P]]}}for(P=Math.max(P,X);P<f;++P)R[j++]=a[P],++I[a[P]];v=I1(a,p,g,R,I,z,E,j,$,P-$,v),g||(c.r=v&7|p[v/8|0]<<3,v-=7,c.h=S,c.p=w,c.i=P,c.w=X)}else{for(var P=c.w||0;P<f+g;P+=65535){var ut=P+65535;ut>=f&&(p[v/8|0]=g,ut=f),v=sb(p,v+1,a.subarray(P,ut))}c.i=f}return rb(h,0,s+ab(v)+l)},$N=(function(){for(var a=new Int32Array(256),e=0;e<256;++e){for(var i=e,s=9;--s;)i=(i&1&&-306674912)^i>>>1;a[e]=i}return a})(),eU=function(){var a=-1;return{p:function(e){for(var i=a,s=0;s<e.length;++s)i=$N[i&255^e[s]]^i>>>8;a=i},d:function(){return~a}}},tU=function(a,e,i,s,l){if(!l&&(l={l:1},e.dictionary)){var c=e.dictionary.subarray(-32768),f=new yi(c.length+a.length);f.set(c),f.set(a,c.length),a=f,l.w=c.length}return JN(a,e.level==null?6:e.level,e.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(a.length)))*1.5):20:12+e.mem,i,s,l)},lb=function(a,e){var i={};for(var s in a)i[s]=a[s];for(var s in e)i[s]=e[s];return i},ei=function(a,e,i){for(;i;++e)a[e]=i,i>>>=8};function nU(a,e){return tU(a,e||{},0,0)}var cb=function(a,e,i,s){for(var l in a){var c=a[l],f=e+l,h=s;Array.isArray(c)&&(h=lb(s,c[1]),c=c[0]),ArrayBuffer.isView(c)?i[f]=[c,h]:(i[f+="/"]=[new yi(0),h],cb(c,f,i,s))}},F1=typeof TextEncoder<"u"&&new TextEncoder,iU=typeof TextDecoder<"u"&&new TextDecoder,aU=0;try{iU.decode(ob,{stream:!0}),aU=1}catch{}function Ps(a,e){var i;if(F1)return F1.encode(a);for(var s=a.length,l=new yi(a.length+(a.length>>1)),c=0,f=function(g){l[c++]=g},i=0;i<s;++i){if(c+5>l.length){var h=new yi(c+8+(s-i<<1));h.set(l),l=h}var p=a.charCodeAt(i);p<128||e?f(p):p<2048?(f(192|p>>6),f(128|p&63)):p>55295&&p<57344?(p=65536+(p&1047552)|a.charCodeAt(++i)&1023,f(240|p>>18),f(128|p>>12&63),f(128|p>>6&63),f(128|p&63)):(f(224|p>>12),f(128|p>>6&63),f(128|p&63))}return rb(l,0,c)}var x0=function(a){var e=0;if(a)for(var i in a){var s=a[i].length;s>65535&&Jf(9),e+=s+4}return e},B1=function(a,e,i,s,l,c,f,h){var p=s.length,g=i.extra,v=h&&h.length,m=x0(g);ei(a,e,f!=null?33639248:67324752),e+=4,f!=null&&(a[e++]=20,a[e++]=i.os),a[e]=20,e+=2,a[e++]=i.flag<<1|(c<0&&8),a[e++]=l&&8,a[e++]=i.compression&255,a[e++]=i.compression>>8;var x=new Date(i.mtime==null?Date.now():i.mtime),_=x.getFullYear()-1980;if((_<0||_>119)&&Jf(10),ei(a,e,_<<25|x.getMonth()+1<<21|x.getDate()<<16|x.getHours()<<11|x.getMinutes()<<5|x.getSeconds()>>1),e+=4,c!=-1&&(ei(a,e,i.crc),ei(a,e+4,c<0?-c-2:c),ei(a,e+8,i.size)),ei(a,e+12,p),ei(a,e+14,m),e+=16,f!=null&&(ei(a,e,v),ei(a,e+6,i.attrs),ei(a,e+10,f),e+=14),a.set(s,e),e+=p,m)for(var M in g){var w=g[M],S=w.length;ei(a,e,+M),ei(a,e+2,S),a.set(w,e+4),e+=4+S}return v&&(a.set(h,e),e+=v),e},rU=function(a,e,i,s,l){ei(a,e,101010256),ei(a,e+8,i),ei(a,e+10,i),ei(a,e+12,s),ei(a,e+16,l)};function ub(a,e){e||(e={});var i={},s=[];cb(a,"",i,e);var l=0,c=0;for(var f in i){var h=i[f],p=h[0],g=h[1],v=g.level==0?0:8,m=Ps(f),x=m.length,_=g.comment,M=_&&Ps(_),w=M&&M.length,S=x0(g.extra);x>65535&&Jf(11);var b=v?nU(p,g):p,F=b.length,B=eU();B.p(p),s.push(lb(g,{size:p.length,crc:B.d(),c:b,f:m,m:M,u:x!=f.length||M&&_.length!=w,o:l,compression:v})),l+=30+x+S+F,c+=76+2*(x+S)+(w||0)+F}for(var R=new yi(c+22),I=l,z=c-l,O=0;O<s.length;++O){var m=s[O];B1(R,m.o,m,m.f,m.u,m.c.length);var E=30+m.f.length+x0(m.extra);R.set(m.c,m.o+E),B1(R,l,m,m.f,m.u,m.c.length,m.o,m.m),l+=16+E+(m.m?m.m.length:0)}return rU(R,l,s.length,z,I),R}const k1=(a,e)=>`rgba(${parseInt(a.slice(1,3),16)}, ${parseInt(a.slice(3,5),16)}, ${parseInt(a.slice(5,7),16)}, ${e})`;function Y0(a){const e=a.layers.filter(i=>i.visible&&i.opacity>0);for(const i of e){if(i.kind==="mesh")return"Freeform mesh fields require the runtime or a raster export.";if(i.blend!=="normal")return"This blend mode requires the runtime or a raster export.";if(Object.entries(i.motion).some(([s,l])=>["spin","drift","wave","ripple","stir","flow"].includes(s)&&l!==0)||i.gesture.length)return"Animated gradients require the runtime or a raster export. Set motion to zero and clear recordings for static code.";if(i.surface.kind!=="soft"||i.surface.grain||i.surface.dither||i.surface.glow||i.surface.edge)return"Surface treatments require the runtime or a raster export. Use Clean static to remove treatments and motion.";if(i.kind==="linear"&&Math.hypot((i.end.x-i.start.x)*a.aspect,i.end.y-i.start.y)<.001)return"The linear gradient handles need to be separated."}return null}function sU(a){a.motion.spin=a.motion.drift=a.motion.wave=a.motion.ripple=a.motion.flow=a.motion.stir=0,a.gesture=[],a.surface.kind="soft",a.surface.grain=a.surface.dither=a.surface.glow=a.surface.edge=0}function oU(a){const e=Y0(a);if(e)throw Error(e);const i=a.layers.filter(s=>s.visible&&s.opacity>0).reverse().map(s=>{const l=[...s.stops].sort((_,M)=>_.position-M.position);if(s.kind==="radial")return`radial-gradient(ellipse ${s.radius.x*100}% ${s.radius.y*100}% at ${s.center.x*100}% ${s.center.y*100}%, ${l.map(_=>`${k1(_.color,_.opacity*s.opacity)} ${_.position*100}%`).join(", ")})`;const c=(s.end.x-s.start.x)*a.aspect,f=s.end.y-s.start.y,h=Math.hypot(c,f),p=c/h,g=f/h,v=Math.abs(p)*a.aspect+Math.abs(g),m=((s.start.x-.5)*a.aspect*p+(s.start.y-.5)*g)/v+.5;return`linear-gradient(${(Math.atan2(p,-g)*180/Math.PI).toFixed(6)}deg, ${l.map(_=>`${k1(_.color,_.opacity*s.opacity)} ${((m+_.position*h/v)*100).toFixed(6)}%`).join(", ")})`});return`.gradient {
  aspect-ratio: ${a.aspect};
  background-color: ${a.background??"transparent"};
${i.length?`  background-image: ${i.join(`,
    `)};
`:""}}
`}function lU(a){const e=Y0(a);if(e)throw Error(e);const i=Math.round(1e3*a.aspect),s=1e3,l=[],c=[];return a.background&&c.push(`<rect width="100%" height="100%" fill="${a.background}"/>`),a.layers.filter(f=>f.visible&&f.opacity>0).forEach((f,h)=>{const p=[...f.stops].sort((g,v)=>g.position-v.position).map(g=>`<stop offset="${g.position}" stop-color="${g.color}" stop-opacity="${g.opacity}"/>`).join("");f.kind==="linear"?l.push(`<linearGradient id="g${h}" gradientUnits="userSpaceOnUse" color-interpolation="sRGB" x1="${f.start.x*i}" y1="${f.start.y*s}" x2="${f.end.x*i}" y2="${f.end.y*s}">${p}</linearGradient>`):l.push(`<radialGradient id="g${h}" gradientUnits="userSpaceOnUse" color-interpolation="sRGB" cx="0" cy="0" r="1" gradientTransform="translate(${f.center.x*i} ${f.center.y*s}) scale(${f.radius.x*i} ${f.radius.y*s})">${p}</radialGradient>`),c.push(`<rect width="100%" height="100%" fill="url(#g${h})" opacity="${f.opacity}"/>`)}),`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${s}" viewBox="0 0 ${i} ${s}"><defs>${l.join("")}</defs>${c.join("")}</svg>`}function fb(a,e,i="application/json"){const s=typeof a=="string"?new Blob([a],{type:i}):a,l=URL.createObjectURL(s),c=document.createElement("a");c.href=l,c.download=e,c.click(),setTimeout(()=>URL.revokeObjectURL(l),3e4)}const cU=a=>a.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"gradient";function db(a,e){const i=a>=1?e:e*a,s=a>=1?e/a:e;return{width:Math.max(2,Math.round(i/2)*2),height:Math.max(2,Math.round(s/2)*2)}}function hb(a,e,i){const s=Tn(a);i!==void 0&&(s.background=i);const l=document.createElement("canvas"),c=G0(l,s),{width:f,height:h}=db(s.aspect,e);if(f>c.maxSize||h>c.maxSize)throw c.dispose(),Error("These export dimensions exceed this graphics device’s limit.");return c.resize(f,h),{canvas:l,renderer:c,width:f,height:h,frame(p,g){if(c.lost)throw Error("Graphics were interrupted during export. Try again.");return c.render(p,g),l},dispose:c.dispose}}async function uU(a,e,i,s,l){const c=hb(a,e,s?null:a.background??"#141516");try{return c.frame(i,l),await new Promise((f,h)=>c.canvas.toBlob(p=>p?f(p):h(Error("PNG encoding failed.")),"image/png"))}finally{c.dispose()}}async function fU(a=1280,e=960){try{const i=await Pf(()=>import("./src-C-8117GW.js"),[]),s={width:a,height:e,bitrate:5e6};return{mp4:await i.canEncodeVideo("avc",s),webm:await i.canEncodeVideo("vp9",s)}}catch{return{mp4:!1,webm:!1}}}const H1=()=>new Promise(a=>setTimeout(a,0));async function dU(a,e){const i=hb(a,e.longEdge,e.background),s=Math.round(a.duration*e.fps),l=()=>{if(e.signal.aborted)throw new DOMException("Export canceled","AbortError")};let c;try{if(e.format==="gif"){const{quantize:m}=await Pf(async()=>{const{quantize:R}=await import("./gifenc.esm-sOOlYEo8.js");return{quantize:R}},[]),x=document.createElement("canvas");x.width=i.width,x.height=i.height;const _=x.getContext("2d",{willReadFrequently:!0}),M=document.createElement("canvas");M.width=128,M.height=Math.max(1,Math.round(128/a.aspect));const w=M.getContext("2d",{willReadFrequently:!0}),S=new Uint8Array(128*M.height*4*8);for(let R=0;R<8;R++)l(),i.frame(R/8*a.duration),w.drawImage(i.canvas,0,0,M.width,M.height),S.set(w.getImageData(0,0,M.width,M.height).data,R*128*M.height*4),await H1();const b=m(S,256);c=new Worker(new URL("/assets/gallery/gradient-studio/assets/gif.worker-BZau9Kfg.js",import.meta.url),{type:"module"});const F=(R,I=[])=>new Promise((z,O)=>{const E=()=>{c.terminate(),O(new DOMException("Export canceled","AbortError"))};e.signal.addEventListener("abort",E,{once:!0}),c.onmessage=P=>{e.signal.removeEventListener("abort",E),P.data.error?O(Error(P.data.error)):z(P.data)},c.onerror=P=>{e.signal.removeEventListener("abort",E),O(Error(P.message))},c.postMessage(R,I)});await F({type:"start",palette:b});for(let R=0;R<s;R++){l(),i.frame(R/s*a.duration),_.drawImage(i.canvas,0,0);const I=_.getImageData(0,0,i.width,i.height).data.buffer;await F({type:"frame",buffer:I,width:i.width,height:i.height,delay:(Math.round((R+1)*100/e.fps)-Math.round(R*100/e.fps))*10},[I]),e.progress((R+1)/s)}l();const B=await F({type:"finish"});return new Blob([B.buffer],{type:"image/gif"})}const f=await Pf(()=>import("./src-C-8117GW.js"),[]),h=e.format==="mp4"?"avc":"vp9";if(!await f.canEncodeVideo(h,{width:i.width,height:i.height,bitrate:5e6}))throw Error(`${e.format.toUpperCase()} encoding is unavailable at this size. Try a smaller size or GIF.`);const p=new f.BufferTarget,g=new f.Output({format:e.format==="mp4"?new f.Mp4OutputFormat:new f.WebMOutputFormat,target:p}),v=new f.CanvasSource(i.canvas,{codec:h,bitrate:5e6});g.addVideoTrack(v,{frameRate:e.fps});try{await g.start();for(let m=0;m<s;m++)l(),i.frame(m/s*a.duration),await v.add(m/e.fps,1/e.fps),e.progress((m+1)/s),await H1();return v.close(),await g.finalize(),new Blob([p.buffer],{type:e.format==="mp4"?"video/mp4":"video/webm"})}catch(m){throw await g.cancel(),m}}finally{c==null||c.terminate(),i.dispose()}}const hU=XN,pU=jN.replace('"../src/engine"','"./gradient-engine.js"');async function mU(a){var s;const e="/assets/gallery/gradient-studio/",i={"gradient.json":Ps(JSON.stringify(a,null,2)),"index.html":Ps(hU),"Gradient.tsx":Ps(pU),"README.txt":Ps("Serve this folder over HTTP. The renderer is self-contained and makes no external requests. React is supplied by your host. See gradient-engine.d.ts for the API. Call destroy() on unmount. Preserve THIRD-PARTY-NOTICES.txt when distributing.")};for(const l of["gradient-engine.js","gradient-engine.d.ts","THIRD-PARTY-NOTICES.txt"]){const c=await fetch(`${e}runtime/${l}`);if(!c.ok||(s=c.headers.get("content-type"))!=null&&s.includes("text/html"))throw Error("The reusable renderer has not been built. Run npm run build first.");i[l]=new Uint8Array(await c.arrayBuffer())}return new Blob([ub(i)],{type:"application/zip"})}function gU({document:a,preview:e,close:i,objectView:s=!1}){const[l,c]=Ne.useState("png"),[f,h]=Ne.useState(1280),[p,g]=Ne.useState(20),[v,m]=Ne.useState(a.background===null),[x,_]=Ne.useState(a.background??"#141516"),[M,w]=Ne.useState(!1),[S,b]=Ne.useState(0),[F,B]=Ne.useState(""),[R,I]=Ne.useState(!1),[z,O]=Ne.useState({mp4:!1,webm:!1}),[E,P]=Ne.useState(null),j=Ne.useRef(null);Ne.useEffect(()=>{let Y=!0;const{width:N,height:L}=db(a.aspect,f);return fU(N,L).then(q=>{Y&&O(q)}),()=>{Y=!1}},[f,a.aspect]),Ne.useEffect(()=>()=>{var Y;(Y=j.current)==null||Y.abort()},[]),Ne.useEffect(()=>()=>{E&&URL.revokeObjectURL(E.url)},[E]);const X=["gif","mp4","webm"].includes(l),$=["css","svg"].includes(l)?Y0(a):null,ie=l==="json"?JSON.stringify(a,null,2):l==="css"&&!$?oU(a):l==="svg"&&!$?lU(a):"";async function K(){B(""),I(!1),w(!0),b(0);const Y=new AbortController;j.current=Y;try{let N;if(l==="png"?N=await uU(a,f,e.time,v,e.input):X?N=await dU(a,{format:l,longEdge:l==="gif"?Math.min(f,640):f,fps:p,background:x,signal:Y.signal,progress:b}):l==="kit"?N=await mU(a):N=new Blob([ie],{type:l==="svg"?"image/svg+xml":l==="json"?"application/json":"text/css"}),Y.signal.aborted)return;fb(N,`${cU(a)}${l==="json"?".gradient.json":l==="kit"?"-embed.zip":`.${l}`}`),(l==="png"||X)&&P({url:URL.createObjectURL(N),type:l}),I(!0)}catch(N){N.name!=="AbortError"&&B(N.message)}finally{w(!1)}}return A.jsx("div",{className:"modal-backdrop",onMouseDown:Y=>{Y.target===Y.currentTarget&&!M&&i()},children:A.jsxs("section",{className:"modal export-modal",role:"dialog","aria-modal":"true","aria-label":"Export gradient",children:[A.jsxs("header",{children:[A.jsxs("div",{children:[A.jsx("span",{className:"eyebrow",children:"TAKE IT SOMEWHERE"}),A.jsx("h2",{children:"Export your gradient"})]}),A.jsx("button",{className:"icon-button","aria-label":"Close export",onClick:()=>{var Y;(Y=j.current)==null||Y.abort(),i()},children:A.jsx(jo,{size:20})})]}),s&&A.jsx("p",{className:"muted",children:"Exports contain the flat gradient artwork. The 3D object and preview lighting are not exported."}),A.jsx("div",{className:"export-formats",children:[{id:"png",name:"Image",icon:_T},{id:"gif",name:"GIF",icon:Rp},{id:"mp4",name:"MP4",icon:Rp},{id:"webm",name:"WebM",icon:Rp},{id:"kit",name:"Web kit",icon:wT},{id:"css",name:"CSS",icon:dy},{id:"svg",name:"SVG",icon:dy},{id:"json",name:"Project",icon:vT}].map(Y=>A.jsxs("button",{disabled:M||Y.id==="mp4"&&!z.mp4||Y.id==="webm"&&!z.webm,title:Y.id==="mp4"&&!z.mp4||Y.id==="webm"&&!z.webm?"Encoder unavailable in this browser at the selected size":Y.name,className:l===Y.id?"active":"",onClick:()=>{c(Y.id),I(!1),B("")},children:[A.jsx(Y.icon,{size:18}),Y.name]},Y.id))}),(l==="png"||X)&&A.jsxs("div",{className:"export-settings",children:[A.jsxs("label",{children:["Long edge",A.jsx("select",{value:f,disabled:M,onChange:Y=>h(+Y.target.value),children:[320,640,1280,2048,4096].map(Y=>A.jsxs("option",{value:Y,children:[Y," px"]},Y))})]}),X?A.jsxs("label",{children:["Frame rate",A.jsx("select",{value:p,disabled:M,onChange:Y=>g(+Y.target.value),children:[10,20,25,30].map(Y=>A.jsxs("option",{value:Y,children:[Y," fps"]},Y))})]}):A.jsxs("label",{className:"check-row",children:[A.jsx("input",{type:"checkbox",checked:v,onChange:Y=>m(Y.target.checked)}),"Transparent background"]}),X&&A.jsxs("label",{children:["Background",A.jsx("input",{"aria-label":"Animation background",type:"color",value:x,onChange:Y=>_(Y.target.value)})]})]}),X&&A.jsxs("p",{className:"muted",children:["One ",a.duration,"-second loop, including recorded gestures. Live pointer input is excluded.",l==="gif"?" GIF is capped at 640 px and uses a shared 256-color palette.":""]}),l==="kit"&&A.jsx("p",{className:"export-description",children:"Your gradient, ready for another project. Includes the self-contained renderer, settings, TypeScript declarations, vanilla HTML, and a React example. No studio UI or external requests."}),l==="json"&&A.jsx("p",{className:"muted",children:"A complete editable project. Keep this file as a backup or open it in another browser."}),$?A.jsx("div",{className:"notice",children:$}):ie&&A.jsx("pre",{className:"code-preview",children:ie}),E&&A.jsx("div",{className:"export-preview",children:E.type==="png"||E.type==="gif"?A.jsx("img",{src:E.url,alt:"Exported gradient"}):A.jsx("video",{src:E.url,autoPlay:!0,loop:!0,muted:!0,controls:!0})}),F&&A.jsx("p",{className:"notice error",role:"alert",children:F}),M&&A.jsx("div",{className:"progress",children:A.jsx("div",{style:{width:`${S*100}%`}})}),A.jsxs("footer",{children:[A.jsx("span",{className:"muted",children:M?`Rendering ${Math.round(S*100)}%`:R?"Export ready. Download started.":"Rendered locally, on your device."}),A.jsxs("button",{className:"primary",disabled:!!$,onClick:M?()=>{var Y;return(Y=j.current)==null?void 0:Y.abort()}:K,children:[M?A.jsx(ST,{size:16,className:"spin"}):R?A.jsx(X1,{size:16}):A.jsx(mT,{size:16})," ",M?"Cancel export":R?"Download again":"Export "+(l==="kit"?"web kit":l.toUpperCase())]})]})]})})}function vU({hit:a,layer:e,editSource:i,addPoint:s,close:l,resume:c}){const[f,h]=Ne.useState(""),p=a.color,g=a.mesh;let v="";e!=null&&e.locked?v="Unlock this layer to edit its points.":e&&e.points.length>=16?v="This mesh has reached its limit of 16 points.":g&&[g.position.x,g.position.y].some(_=>_<-2||_>3)&&(v="The sampled position is outside the editable mesh area.");async function m(_){try{await navigator.clipboard.writeText(_),h(_)}catch{h("Copy unavailable — select the value to copy manually.")}}const x=[p.hex,`rgb(${p.rgb.join(", ")})`,`hsl(${p.hsl[0]}, ${p.hsl[1]}%, ${p.hsl[2]}%)`,p.css];return A.jsxs("section",{className:"color-inspector","aria-label":"Sampled color",children:[A.jsxs("header",{children:[A.jsx("strong",{children:a.mark==="circle"?"Sampled dot":"Sampled color"}),A.jsx("button",{"aria-label":"Close color inspector",onClick:l,children:"×"})]}),A.jsx("div",{className:"sample-color",style:{background:p.css}}),A.jsx("p",{children:"Frame paused · Texture color"}),x.map((_,M)=>A.jsxs("div",{className:"sample-value",children:[A.jsx("code",{children:_}),A.jsx("button",{"aria-label":`Copy ${["HEX","RGB","HSL","CSS"][M]}`,onClick:()=>m(_),children:"Copy"})]},_)),A.jsxs("p",{children:["Alpha ",p.alpha,a.layerColor.css!==p.css&&A.jsxs(A.Fragment,{children:[" · Layer fill ",A.jsx("code",{children:a.layerColor.css})]})]}),g&&e&&A.jsxs("div",{className:"sample-sources",children:[A.jsx("strong",{children:"Source points"}),A.jsx("ul",{"aria-label":"Contributors by weight",children:g.contributors.map(({pointId:_,weight:M})=>{const w=e.points.findIndex(b=>b.id===_);if(w<0)return null;const S=e.points[w].color;return A.jsxs("li",{children:[A.jsx("span",{className:"source-chip",style:{background:S}}),A.jsxs("span",{children:["Point ",w+1,A.jsx("small",{children:S.toUpperCase()})]}),A.jsxs("span",{className:"source-weight",children:[M<.005?"<1":Math.round(M*100),"%"]}),A.jsx("button",{"aria-label":`Edit point ${w+1}`,disabled:e.locked,onClick:()=>i(_),children:"Edit point"})]},_)})}),A.jsx("button",{disabled:!!v,onClick:s,children:"Add point here"}),v&&A.jsx("p",{children:v})]}),A.jsx("div",{role:"status",children:f&&(f.startsWith("Copy unavailable")?f:"Copied "+f)}),A.jsx("button",{className:"primary",onClick:c,children:"Resume"})]})}let gm;function xU(){const[a,e]=Ne.useState(gm??{});return Ne.useEffect(()=>{if(gm)return;let i=!1;const s=setTimeout(async()=>{const l=document.createElement("canvas");let c;try{c=G0(l,nl[0].document);const f={};for(const h of nl){if(i)break;c.update(h.document),c.resize(220,Math.round(220/h.document.aspect)),c.render(0),f[h.id]=l.toDataURL("image/webp",.85),await new Promise(p=>requestAnimationFrame(()=>p()))}i||(gm=f,e(f))}catch{}finally{c==null||c.dispose()}},50);return()=>{i=!0,clearTimeout(s)}},[]),a}function _U(a){const e=new URLSearchParams(location.hash.slice(1)).get("gallery");if(!e||e.length>2e6)return null;try{const i=a(JSON.parse(e));return i&&history.replaceState(history.state,"",location.pathname+location.search),i}catch{return null}}function G1(a,e){return a.length>1?`linear-gradient(${e}deg,${a.join(",")})`:a[0]}function yU(){var Ke,$e,Ye,tt,at;const[a,e]=Ne.useState(Ns),i=Ne.useRef(a),s=Ne.useRef(new GT),[l,c]=Ne.useState(0),[f,h]=Ne.useState(((Ke=a.layers[0])==null?void 0:Ke.id)??""),[p,g]=Ne.useState(((Ye=($e=a.layers[0])==null?void 0:$e.points[0])==null?void 0:Ye.id)??""),[v,m]=Ne.useState("interact"),[x,_]=Ne.useState(!1),[M,w]=Ne.useState(null),[S,b]=Ne.useState("2d"),F=Ne.useRef("sphere"),[B,R]=Ne.useState(null),[I,z]=Ne.useState("smooth"),[O,E]=Ne.useState(null),[P,j]=Ne.useState(!0),[X,$]=Ne.useState(50),[ie,K]=Ne.useState(!1),[Y,N]=Ne.useState(!1),[L,q]=Ne.useState(""),[te,Q]=Ne.useState(!1),[le,Re]=Ne.useState(!matchMedia("(prefers-reduced-motion: reduce)").matches),[Ie,V]=Ne.useState(0),[ue,Ue]=Ne.useState(0),[J,ce]=Ne.useState(!1),[Ae,Oe]=Ne.useState(0),[xe,we]=Ne.useState(null),[ut,lt]=Ne.useState(!1),[xt,yt]=Ne.useState(!1),[ct,ot]=Ne.useState([]),[Nt,Me]=Ne.useState([]),[Xe,mt]=Ne.useState(!1),[W,ft]=Ne.useState(!1),[nt,k]=Ne.useState("Opening studio"),[T,ee]=Ne.useState(""),[se,Ee]=Ne.useState(""),Pe=xU(),ze=oT(),_e=Ne.useRef(null),Te=Ne.useRef({renderer:null,time:0,recorded:[]}),Ve=Ne.useRef(null),et=Ne.useRef(null),He=Ne.useRef(null),Fe=Ne.useRef(new Set),je=Ne.useRef(null),dt=Ne.useRef(Promise.resolve()),St=Ne.useRef(!1),re=Ne.useRef(void 0),Ge=Ne.useRef(!0),G=a.layers.find(C=>C.id===f)??a.layers.at(-1),ke=(G==null?void 0:G.points.find(C=>C.id===p))??(G==null?void 0:G.points[0]),qe=(G==null?void 0:G.stops.find(C=>C.id===p))??(G==null?void 0:G.stops[0]),Le=S==="custom"&&O!==null,rt=Le?O:I,We=!Le&&P,Ot=!Le&&te,bt=Le?0:X,ti=a.layers.some(C=>C.visible&&C.opacity>0&&j1(C.surface.kind));Ne.useEffect(()=>{const C=Te.current.renderer;if(N(!1),!C||S!=="custom"||!We||!ti||!B)return;let H=!0;const be=setTimeout(()=>N(!0),180),Be=()=>{clearTimeout(be),H&&N(!1)};return C.whenSurfaceReady().then(Be,Be),()=>{H=!1,clearTimeout(be)}},[B,S,We,ti]);function zn(){var C;(C=He.current)==null||C.abort(),He.current=null,K(!1)}function ba(C){zn(),q(""),w(null),C!=="2d"&&(F.current=C),b(C)}async function mr(C){var be;if(!C.length)return;(be=He.current)==null||be.abort();const H=new AbortController;He.current=H,q(""),K(!0);try{const{parseObjectFiles:Be}=await Pf(async()=>{const{parseObjectFiles:Pt}=await import("./import-object-BydYfnaQ.js");return{parseObjectFiles:Pt}},[]);if(H.signal.aborted)return;const ht=await Be(C,H.signal);if(H.signal.aborted){ht.geometry.dispose();return}Fe.current.add(ht),R(ht),E(null),z(ht.hasUVs?"uv":"smooth"),j(!0),Q(!0),$(50),w(null),F.current="custom",b("custom")}catch(Be){H.signal.aborted||q(Be instanceof Error?Be.message:"Could not read this model.")}finally{He.current===H&&(He.current=null,K(!1))}}Ne.useEffect(()=>{for(const C of Fe.current)C!==B&&(C.geometry.dispose(),Fe.current.delete(C))},[B]),Ne.useEffect(()=>()=>{var C;(C=He.current)==null||C.abort();for(const H of Fe.current)H.geometry.dispose();Fe.current.clear()},[]);function ni(){s.current.begin(i.current)}function ci(C){w(null),C.layers.length?C.id!==i.current.id&&(zn(),q("")):(Re(!1),ba("2d")),i.current=C,e(C)}function In(){s.current.commit(i.current),c(C=>C+1)}function qi(){const C=s.current.cancel();C&&ci(C),c(H=>H+1)}function mn(C,H=!0){H&&ni();const be=Tn(i.current);C(be),ci(be),H&&In()}function gt(C,H=!0){!G||G.locked||mn(be=>C(be.layers.find(Be=>Be.id===G.id)),H)}function gr(C){ke&&gt(H=>{const be=H.points.find(Be=>Be.id===ke.id);be&&Object.assign(be,C)},!1)}function vr(C,H){h(C),g(H),w(null),Re(!1),S==="2d"&&m("edit"),matchMedia("(max-width: 680px)").matches&&we("inspector"),requestAnimationFrame(()=>{var be;je.current&&(je.current.open=!0,je.current.scrollIntoView({block:"nearest"}),(be=je.current.querySelector("button.selected"))==null||be.focus({preventScroll:!0}))})}const Ni=a.layers.find(C=>C.id===(M==null?void 0:M.layerId));function Wi(){const C=M==null?void 0:M.mesh;if(!C||!Ni||Ni.locked||Ni.points.length>=16)return;const{x:H,y:be}=C.position;if(H<-2||H>3||be<-2||be>3)return;const Be=oi();mn(ht=>{ht.layers.find(Pt=>Pt.id===Ni.id).points.push({id:Be,x:H,y:be,color:C.color.hex,opacity:C.color.alpha,radius:.12,radiusY:.12,rotation:0,influence:1,falloff:2})}),vr(Ni.id,Be)}function Si(C,H=!1){var Be;zn(),q(""),H?s.current.clear():ni(),ci(C);const be=C.layers.at(-1);h((be==null?void 0:be.id)??""),g(((Be=(be==null?void 0:be.kind)==="mesh"?be.points[0]:be==null?void 0:be.stops[0])==null?void 0:Be.id)??""),H||In(),V(0),Ue(ht=>ht+1)}function Ma(){ci(s.current.undo(i.current)),c(C=>C+1)}function xr(){ci(s.current.redo(i.current)),c(C=>C+1)}const Ft={begin:ni,end:In,cancel:qi};function _r(C){J&&(gt(H=>H.gesture=Tn(C),!1),In(),ce(!1),V(0),Ue(H=>H+1),ee("Gesture saved. Playback now shows the seamless version."))}function is(){ni(),gt(C=>C.gesture=[],!1),m("interact"),ce(!0),Oe(C=>C+1),Re(!0)}function as(){qi(),ce(!1),V(0),Ue(C=>C+1),ee("Recording canceled. Previous gesture restored.")}async function Va(){try{ot(await wi.list()),Me(await wi.presets());const C=Op();C&&ee(C)}catch(C){ee(C.message)}}function ii(C){const H=Tn(C);return dt.current=dt.current.catch(()=>{}).then(()=>wi.save(H)),dt.current}async function D(C){if(!(St.current||J)){St.current=!0,ft(!0),clearTimeout(re.current);try{await ii(i.current);const H=C==="blank"?S0():await wi.default()??Ns();await ii(H),Si(H,!0),yt(!1),we(null),H.layers.length||(m("edit"),Q(!1))}catch(H){ee("Could not create the new project. Your current canvas is still open. "+H.message)}finally{St.current=!1,ft(!1)}}}function ne(C){if(J||i.current.layers.length>=8)return;const H=i.current.layers.length===0,be=H?b0(C):y0(C);H||(be.motion.drift=0,be.motion.stir=0),mn(Be=>Be.layers.push(be)),h(be.id),g(be.kind==="mesh"?be.points[0].id:be.stops[0].id),H&&(m("edit"),we(null))}async function ye(){try{Si(await wi.default()??Ns(),!0)}catch{Si(Ns(),!0)}}Ne.useEffect(()=>(Ge.current=!0,(async()=>{try{const C=new URLSearchParams(location.search).get("handoff"),H=C?await jT(C):await wi.last()??await wi.default();if(H&&Ge.current&&(Si(H,!0),C)){const Be=_U(({mode:Pt,object:jt,tool:_n,playing:Qe,time:cn,camera:Rt})=>{const Fn=dm.find(fi=>fi.id===jt);if(!Fn||!["2d","3d"].includes(Pt)||!["inspect","stir"].includes(_n)||typeof Qe!="boolean"||!Number.isFinite(cn)||cn<0)return null;const ui=Array.isArray(Rt)&&Rt.length===3&&Rt.every(fi=>Number.isFinite(fi)&&Math.abs(fi)<=8)?Rt:null;return{mode:Pt,object:Fn.id,tool:_n,playing:Qe,time:cn,eye:ui}});Be&&(F.current=Be.object,ba(Be.mode==="3d"?Be.object:"2d"),m(Be.tool==="inspect"?"inspect":"interact"),_e.current=Be.eye,Re(Be.playing),V(Be.time%H.duration));const ht=new URL(location.href);ht.searchParams.delete("handoff"),window.history.replaceState(null,"",ht)}Me(await wi.presets());const be=Op();be&&ee(be)}catch(C){ee(C.message)}finally{mt(!0)}})(),()=>{Ge.current=!1}),[]),Ne.useEffect(()=>{var C;Xe&&_e.current&&((C=Te.current.renderer)==null||C.setCamera(_e.current),_e.current=null)},[Xe]),Ne.useEffect(()=>{if(!(!Xe||J))return k("Saving…"),re.current=setTimeout(()=>{ii(a).then(()=>{Ge.current&&k("Saved on this device")}).catch(C=>{k("Not saved"),ee(C.message)})},500),()=>clearTimeout(re.current)},[a,Xe,J]),Ne.useEffect(()=>{var C;a.layers.some(H=>H.id===f)||h(((C=a.layers.at(-1))==null?void 0:C.id)??"")},[a,f]),Ne.useEffect(()=>{const C=matchMedia("(prefers-reduced-motion: reduce)"),H=()=>{C.matches&&Re(!1)};return C.addEventListener("change",H),()=>C.removeEventListener("change",H)},[]),Ne.useEffect(()=>{function C(H){if(!Xe)return;if(ze.active){H.key==="Escape"?(H.preventDefault(),ze.exit()):H.code==="Space"&&!H.target.closest("button")&&(H.preventDefault(),Re(Be=>!Be));return}const be=H.target.closest("input,textarea,select");if(H.key==="Escape"){J?as():(qi(),w(null),lt(!1),yt(!1),we(null));return}be||ut||xt||((H.metaKey||H.ctrlKey)&&H.key.toLowerCase()==="z"&&(H.preventDefault(),J||(H.shiftKey?xr:Ma)()),H.code==="Space"&&(H.preventDefault(),!J&&G&&Re(Be=>!Be)),H.key==="v"&&S==="2d"&&m("edit"),H.key==="c"&&!J&&m("inspect"),H.key==="i"&&m("interact"))}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)}),Ne.useEffect(()=>{if(!ut&&!xt)return;const C=document.activeElement,H=setTimeout(()=>{var Be;return(Be=document.querySelector('[role="dialog"] button'))==null?void 0:Be.focus()},0);function be(Be){if(Be.key!=="Tab")return;const ht=[...document.querySelectorAll('[role="dialog"] button:not(:disabled),[role="dialog"] input,[role="dialog"] select')];if(!ht.length)return;const Pt=ht[0],jt=ht.at(-1);Be.shiftKey&&document.activeElement===Pt?(Be.preventDefault(),jt.focus()):!Be.shiftKey&&document.activeElement===jt&&(Be.preventDefault(),Pt.focus())}return window.addEventListener("keydown",be),()=>{clearTimeout(H),window.removeEventListener("keydown",be),C==null||C.focus()}},[ut,xt]),Ne.useEffect(()=>{le&&w(null)},[le]);const pe=(G==null?void 0:G.kind)==="mesh"?ke:qe,ge=(G==null?void 0:G.kind)==="mesh"?G.points.map(C=>C.color):(G==null?void 0:G.stops.map(C=>C.color))??[];return Xe?A.jsxs("div",{inert:W,className:`app ${ze.active?"artwork-mode":""}`,style:{"--canvas-aspect":a.aspect},children:[A.jsxs("header",{className:"topbar",children:[A.jsxs("a",{className:"brand",href:"/","aria-label":"Joel Hoke home",children:[A.jsx("span",{className:"jh-studio-badge",children:A.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"337 -10 194 214",className:"jh-studio-mark","aria-hidden":"true",children:[A.jsx("path",{d:"M381.685 42.9401H410.615L393.305 139.47C392.435 144.23 390.955 148.53 388.895 152.24C386.845 155.94 384.315 159.14 381.385 161.74C378.455 164.33 375.095 166.38 371.395 167.83C367.685 169.27 363.735 170.13 359.665 170.36L359.025 170.4L357.155 182.47L358.075 182.45C363.735 182.33 369.235 181.29 374.425 179.37C379.615 177.44 384.415 174.69 388.695 171.2C392.985 167.7 396.655 163.3 399.615 158.12C402.565 152.95 404.675 146.92 405.885 140.18L425.215 31.2101L425.375 30.3101H383.775L381.685 42.9401Z",fill:"currentColor"}),A.jsx("path",{d:"M496.305 99.59C497.605 91.55 498.985 83.16 500.435 74.4C501.885 65.65 503.265 57.25 504.565 49.21C505.865 41.17 507.065 33.79 508.135 27.06C509.215 20.33 510.065 14.89 510.695 10.72H498.195L488.955 68.24H429.075L427.105 79.85H487.105L477.835 138.26H505.015L506.485 126.68H491.835C492.085 125.14 492.355 123.52 492.645 121.82C493.785 115.03 495.005 107.62 496.315 99.58L496.305 99.59Z",fill:"currentColor"})]})}),A.jsxs("strong",{children:["Gradient",A.jsx("span",{children:"Studio"})]})]}),A.jsxs("div",{className:"document-title",children:[A.jsx("input",{"aria-label":"Project name",maxLength:120,value:a.name,onFocus:ni,onBlur:()=>{i.current.name.trim()||mn(C=>C.name="Untitled study",!1),In()},onChange:C=>mn(H=>H.name=C.target.value,!1)}),A.jsxs("span",{className:"save-state",children:[A.jsx(X1,{size:12}),nt]})]}),A.jsxs("div",{className:"top-actions",children:[A.jsxs("button",{className:"new-canvas",disabled:J||W,onClick:()=>D("blank"),children:[A.jsx(Ts,{size:16}),"New canvas"]}),A.jsxs("button",{"aria-label":"My projects",disabled:J,onClick:()=>{Va(),yt(!0)},children:[A.jsx(xT,{size:16}),A.jsx("span",{children:"My projects"})]}),A.jsxs("button",{className:"primary jh-export-button",disabled:J,onClick:()=>lt(!0),children:[A.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:A.jsx("path",{d:"M12 3v12m-5-5 5 5 5-5M5 15v5h14v-5"})}),A.jsx("span",{children:"Export"})]})]})]}),A.jsxs("div",{className:"workspace",children:[A.jsxs("aside",{className:`sidebar left-panel ${xe==="layers"?"mobile-open":""}`,children:[A.jsxs("div",{className:"panel-heading",children:[A.jsx("span",{children:"WORKSPACE"}),A.jsx("button",{"aria-label":"Close layers",className:"mobile-only icon-button",onClick:()=>we(null),children:A.jsx(jo,{size:16})}),A.jsxs("span",{className:"count",children:[a.layers.length," / 8"]})]}),A.jsxs("div",{className:"layer-title",children:[A.jsx("h2",{children:"Layers"}),A.jsxs("div",{className:"add-menu",children:[A.jsx("button",{disabled:J||a.layers.length>=8,"aria-label":"Add layer",children:A.jsx(Ts,{size:17})}),A.jsx("div",{className:"add-options",children:["mesh","linear","radial"].map(C=>A.jsxs("button",{disabled:J||a.layers.length>=8,onClick:()=>ne(C),children:[A.jsx(Ts,{size:14}),C[0].toUpperCase()+C.slice(1)]},C))})]})]}),A.jsx("div",{className:"layer-list",children:[...a.layers].reverse().map(C=>{const H=C.kind==="mesh"?C.points.map(be=>be.color):C.stops.map(be=>be.color);return A.jsxs("div",{className:`layer-row ${C.id===f?"active":""}`,children:[A.jsxs("button",{className:"layer-select",disabled:J,onClick:()=>{h(C.id),g(C.points[0].id)},children:[A.jsx("span",{className:"layer-thumb",style:{background:G1(H,135)}}),A.jsxs("span",{children:[A.jsx("strong",{children:C.name}),A.jsx("small",{children:C.kind==="mesh"?"Mesh gradient":C.kind+" gradient"})]})]}),A.jsx("button",{className:"icon-button","aria-label":`${C.visible?"Hide":"Show"} ${C.name}`,disabled:J,onClick:()=>mn(be=>{const Be=be.layers.find(ht=>ht.id===C.id);Be.visible=!Be.visible}),children:C.visible?A.jsx(hy,{size:14}):A.jsx(gT,{size:14})})]},C.id)})}),G&&A.jsxs("div",{className:"layer-actions",children:[A.jsx("button",{className:"icon-button","aria-label":"Move layer up",disabled:J||a.layers.at(-1).id===G.id,onClick:()=>mn(C=>{const H=C.layers.findIndex(be=>be.id===G.id);[C.layers[H],C.layers[H+1]]=[C.layers[H+1],C.layers[H]]}),children:A.jsx(dT,{size:15})}),A.jsx("button",{className:"icon-button","aria-label":"Move layer down",disabled:J||a.layers[0].id===G.id,onClick:()=>mn(C=>{const H=C.layers.findIndex(be=>be.id===G.id);[C.layers[H],C.layers[H-1]]=[C.layers[H-1],C.layers[H]]}),children:A.jsx(fT,{size:15})}),A.jsx("button",{className:"icon-button","aria-label":"Duplicate layer",disabled:J||a.layers.length>=8,onClick:()=>{const C=kT(G);mn(H=>H.layers.push(C)),h(C.id)},children:A.jsx(pT,{size:15})}),A.jsx("button",{className:"icon-button","aria-label":G.locked?"Unlock layer":"Lock layer",disabled:J,onClick:()=>mn(C=>{const H=C.layers.find(be=>be.id===G.id);H.locked=!H.locked}),children:G.locked?A.jsx(MT,{size:15}):A.jsx(bT,{size:15})}),A.jsx("button",{className:"icon-button danger","aria-label":"Delete layer",disabled:J||G.locked,onClick:()=>mn(C=>C.layers=C.layers.filter(H=>H.id!==G.id)),children:A.jsx(Ku,{size:15})})]}),A.jsxs("div",{className:"presets-heading",children:[A.jsx("h2",{children:"Starting points"}),A.jsx("span",{children:String(nl.length).padStart(2,"0")})]}),A.jsx("div",{className:"preset-grid",children:nl.map(C=>A.jsxs("button",{className:"preset-card",disabled:J,onClick:()=>{const H=a2(C.id);Si(H),h(H.layers[0].id),g(H.layers[0].points[0].id)},title:C.description,children:[A.jsx("div",{className:"preset-image",children:Pe[C.id]&&A.jsx("img",{src:Pe[C.id],alt:""})}),A.jsx("span",{children:C.name})]},C.id))}),A.jsxs("details",{className:"my-presets",children:[A.jsxs("summary",{children:["My presets ",A.jsx("span",{children:Nt.length})]}),A.jsxs("button",{disabled:J,onClick:async()=>{try{await wi.preset(i.current),await Va(),ee("Saved an independent preset.")}catch(C){ee(C.message)}},children:[A.jsx(Ts,{size:14}),"Save current as preset"]}),Nt.map(C=>A.jsxs("div",{className:"saved-preset",children:[A.jsx("button",{onClick:()=>Si(tl(C)),children:C.name}),A.jsx("button",{"aria-label":`Delete preset ${C.name}`,onClick:async()=>{await wi.remove(C.id,"presets"),Va()},children:A.jsx(jo,{size:12})})]},C.id))]}),A.jsxs("div",{className:"sidebar-foot",children:[A.jsx("span",{className:"local-mark"}),"Made to move.",A.jsx("br",{}),A.jsx("span",{children:"Made to make your own."})]})]}),A.jsxs("main",{className:"main",children:[A.jsxs("div",{className:"canvas-workarea",children:[A.jsxs("div",{className:"canvas-toolbar",children:[G&&A.jsxs("div",{className:"tool-switch",children:[A.jsxs("button",{className:v==="interact"?"active":"",onClick:()=>m("interact"),disabled:S!=="2d",title:"Interact (I)",children:[A.jsx(zT,{size:16}),"Interact"]}),A.jsxs("button",{className:v==="edit"?"active":"",disabled:J||S!=="2d",onClick:()=>m("edit"),title:"Edit points (V)",children:[A.jsx(AT,{size:15}),"Edit points"]}),A.jsxs("button",{className:v==="inspect"?"active":"",disabled:J,onClick:()=>m("inspect"),title:"Inspect (C)",children:[A.jsx(hy,{size:15}),"Inspect"]})]}),G&&A.jsxs("div",{className:"view-switch",role:"group","aria-label":"Preview view",children:[A.jsx("button",{className:S==="2d"?"active":"","aria-pressed":S==="2d",disabled:J,onClick:()=>ba("2d"),children:"2D"}),A.jsx("button",{className:S!=="2d"?"active":"","aria-pressed":S!=="2d",disabled:J,onClick:()=>ba(F.current),children:"3D"}),S!=="2d"&&A.jsxs(A.Fragment,{children:[A.jsxs("select",{className:"object-picker","aria-label":"Preview object",value:S,onChange:C=>{if(C.target.value==="custom"&&B)ba("custom");else{const H=dm.find(be=>be.id===C.target.value);H&&ba(H.id)}},children:[dm.map(({id:C,label:H})=>A.jsx("option",{value:C,children:H},C)),B&&A.jsx("optgroup",{label:"Imported",children:A.jsx("option",{value:"custom",children:B.name})})]}),A.jsxs("button",{className:"import-model",title:"Choose a model and its local buffers, materials, or images",onClick:()=>{var C;return(C=et.current)==null?void 0:C.click()},children:[A.jsx(my,{size:14}),"Import model"]}),ie&&A.jsx("button",{onClick:zn,children:"Cancel import"}),S==="custom"&&B&&A.jsxs("label",{title:"Wrap the flat gradient around the model without lighting or texture detail",children:[A.jsx("input",{type:"checkbox",checked:Le,onChange:C=>{w(null),E(C.target.checked?B.hasUVs?"uv":"smooth":null)}}),"Abstract look"]}),A.jsxs("select",{"aria-label":"Texture mapping",value:We?"surface":S==="custom"?rt:"wrap",onChange:C=>{zn(),w(null);const H=C.target.value;if(Le&&(H==="uv"||H==="smooth")){E(H);return}j(H==="surface"),(H==="uv"||H==="smooth")&&z(H)},children:[A.jsx("option",{value:"surface",disabled:Le,children:"Surface print"}),S==="custom"?A.jsxs("optgroup",{label:"Texture wrap",children:[A.jsx("option",{value:"uv",disabled:!(B!=null&&B.hasUVs),children:"Model UVs"}),A.jsx("option",{value:"smooth",children:"Smooth wrap"})]}):A.jsx("option",{value:"wrap",children:"Texture wrap"})]}),A.jsxs("label",{children:[A.jsx("input",{type:"checkbox",checked:Ot,disabled:Le,onChange:C=>Q(C.target.checked)}),"Soft lighting"]}),A.jsx("button",{"aria-label":"Reset object view",onClick:()=>{var C;return(C=Te.current.renderer)==null?void 0:C.resetCamera()},children:A.jsx(Dp,{size:14})})]})]}),A.jsxs("div",{className:"canvas-actions",children:[G&&A.jsx("button",{className:"icon-button",title:"Explore a variation","aria-label":"Explore a variation",disabled:J,onClick:()=>Si(HT(i.current)),children:A.jsx(LT,{size:16})}),A.jsx("button",{className:"icon-button",title:"Undo (⌘Z)","aria-label":"Undo",disabled:!s.current.past.length||J,onClick:Ma,children:A.jsx(PT,{size:16})}),A.jsx("button",{className:"icon-button",title:"Redo (⇧⌘Z)","aria-label":"Redo",disabled:!s.current.future.length||J,onClick:xr,children:A.jsx(DT,{size:16})}),A.jsx("span",{className:"separator"}),A.jsxs("select",{"aria-label":"Canvas aspect ratio",value:a.aspect,disabled:J,onChange:C=>mn(H=>H.aspect=Number(C.target.value)),children:[A.jsx("option",{value:4/3,children:"4:3"}),A.jsx("option",{value:16/9,children:"16:9"}),A.jsx("option",{value:1,children:"1:1"}),A.jsx("option",{value:3/4,children:"3:4"}),A.jsx("option",{value:9/16,children:"9:16"})]}),A.jsxs("button",{className:"enter-fullscreen",ref:ze.trigger,"aria-label":"View fullscreen",title:"View fullscreen",disabled:!G||J,onClick:ze.enter,children:[A.jsx(ET,{size:16}),"Fullscreen"]})]})]}),A.jsxs("div",{className:"stage",ref:ze.stage,"data-view":S,role:ze.active?"region":void 0,"aria-label":ze.active?"Fullscreen artwork":void 0,tabIndex:ze.active?-1:void 0,onPointerMove:ze.active?ze.revealControls:void 0,onPointerDown:ze.active?ze.revealControls:void 0,"data-controls-visible":ze.active&&ze.controlsVisible,children:[A.jsx("div",{className:"artboard-wrap",children:A.jsx(VN,{document:a,selected:(G==null?void 0:G.id)??"",point:ke&&(G==null?void 0:G.kind)==="mesh"?ke.id:p,addLayer:ne,linkedAxes:x,editPoint:gr,setPoint:g,tool:v,view:S,model:B,mapping:rt,surfacePrint:We,textureDetail:bt/100,lit:Ot,inspection:M,onInspect:C=>{w(C),C&&Re(!1)},playing:le,time:Ie,seekRevision:ue,recording:J,recordRevision:Ae,recordDone:_r,change:ci,begin:ni,end:In,cancel:qi,onTime:V,onError:Ee,handle:Te,fullscreen:ze.active})}),ze.active&&A.jsxs("button",{className:"exit-fullscreen","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:ze.exit,children:[A.jsx(TT,{size:16})," Exit fullscreen"]}),S!=="2d"&&A.jsxs("div",{className:"mapping-note",children:[S==="custom"&&((tt=B==null?void 0:B.detail)==null?void 0:tt.hasColor)&&A.jsxs("label",{className:"texture-detail",children:[A.jsx("span",{children:"Texture detail"}),A.jsx("input",{type:"range",min:0,max:100,step:1,"aria-label":"Texture detail","aria-valuetext":`${bt}%`,disabled:Le,value:bt,onChange:C=>$(C.currentTarget.valueAsNumber)}),A.jsxs("output",{children:[bt,"%"]})]}),A.jsx("span",{children:We?"Marks follow the surface. Click a mark to inspect its gradient color.":S!=="custom"?"The flat artwork follows each shape’s texture layout.":rt==="uv"?"The gradient follows the model’s UV map.":"Smooth wrap projects the gradient around the model."}),S==="custom"&&A.jsx("span",{children:"Imported geometry stays in this session."}),S==="custom"&&((at=B==null?void 0:B.warnings)==null?void 0:at.map(C=>A.jsx("span",{role:"status",children:C},C))),ie&&A.jsx("span",{role:"status",children:"Reading model…"}),Y&&A.jsx("span",{role:"status",children:"Placing marks on the model…"}),L&&A.jsx("span",{role:"alert",className:"model-import-error",children:L})]}),M&&A.jsx(vU,{hit:M,layer:Ni,editSource:C=>vr(M.layerId,C),addPoint:Wi,close:()=>w(null),resume:()=>{w(null),Re(!0)}}),se&&A.jsx("div",{className:"notice error",children:se})]})]}),G&&A.jsxs("div",{className:"transport",children:[A.jsx("button",{className:"play-button","aria-label":le?"Pause":"Play",disabled:J,onClick:()=>Re(C=>!C),children:le?A.jsx(CT,{size:17}):A.jsx(RT,{size:17})}),A.jsx("button",{className:"icon-button","aria-label":"Restart",disabled:J,onClick:()=>{w(null),V(0),Ue(C=>C+1)},children:A.jsx(Dp,{size:16})}),A.jsxs("span",{className:"time-readout",children:[Ie.toFixed(1).padStart(4,"0"),A.jsxs("em",{children:[" / ",a.duration.toFixed(1)," s"]})]}),A.jsx("input",{className:"timeline","aria-label":"Loop position",type:"range",min:0,max:a.duration,step:.01,value:Ie,disabled:J,onChange:C=>{w(null),V(+C.target.value),Ue(H=>H+1)}}),A.jsx("span",{className:"loop-label",children:"∞ LOOP"}),A.jsx("span",{className:"separator"}),J?A.jsxs(A.Fragment,{children:[A.jsxs("button",{className:"record active",onClick:()=>_r(Te.current.recorded),children:[A.jsx(OT,{size:14}),"Stop"]}),A.jsx("button",{onClick:as,children:"Cancel"})]}):A.jsxs("button",{className:"record",disabled:S!=="2d"||G.locked||!G.visible,onClick:is,children:[A.jsx(hT,{size:14}),"Record gesture"]})]}),G&&A.jsxs("div",{className:"bottom-note",children:[A.jsxs("span",{children:[A.jsx("span",{className:"keycap",children:"I"})," Interact"," ",A.jsx("span",{className:"keycap",children:"V"})," Edit points"," ",A.jsx("span",{className:"keycap",children:"space"})," Play / pause"]}),A.jsx("span",{children:"Every frame, yours."})]})]}),A.jsxs("aside",{className:`sidebar inspector ${xe==="inspector"?"mobile-open":""}`,children:[A.jsxs("div",{className:"panel-heading",children:[A.jsx("span",{children:G?"GRADIENT PROPERTIES":"CANVAS PROPERTIES"}),A.jsx("button",{className:"mobile-only icon-button","aria-label":"Close inspector",onClick:()=>we(null),children:A.jsx(jo,{size:16})}),A.jsx(py,{size:15})]}),G&&ke&&qe&&pe&&A.jsxs("fieldset",{disabled:G.locked||J,children:[A.jsxs("div",{className:"layer-properties",children:[A.jsx("input",{"aria-label":"Layer name",value:G.name,maxLength:120,onFocus:ni,onChange:C=>gt(H=>H.name=C.target.value,!1),onBlur:()=>{G.name.trim()||gt(C=>C.name="Gradient",!1),In()}}),A.jsx("div",{className:"type-switch",children:["linear","radial","mesh"].map(C=>A.jsxs("button",{className:G.kind===C?"active":"",onClick:()=>{gt(H=>H.kind=C),g(C==="mesh"?G.points[0].id:G.stops[0].id)},children:[C==="linear"?"◩":C==="radial"?"◉":"✣"," ",C[0].toUpperCase()+C.slice(1)]},C))}),A.jsxs("div",{className:"blend-row",children:[A.jsx("select",{"aria-label":"Blend mode",value:G.blend,onChange:C=>gt(H=>H.blend=C.target.value),children:["normal","multiply","screen","overlay"].map(C=>A.jsx("option",{value:C,children:C[0].toUpperCase()+C.slice(1)},C))}),A.jsxs("label",{children:["Opacity"," ",A.jsx("input",{"aria-label":"Layer opacity",type:"number",min:0,max:100,value:Math.round(G.opacity*100),onFocus:ni,onChange:C=>gt(H=>H.opacity=Math.max(0,Math.min(100,+C.target.value))/100,!1),onBlur:In}),A.jsx("span",{children:"%"})]})]})]}),A.jsxs(sc,{title:"Color",detailsRef:je,children:[A.jsx("div",{className:"color-ramp",style:{background:G1(ge,90)}}),A.jsxs("div",{className:"color-points",children:[(G.kind==="mesh"?G.points:G.stops).map((C,H)=>A.jsx("button",{className:pe.id===C.id?"selected":"",style:{background:C.color},"aria-label":`Select color ${H+1}`,onClick:()=>g(C.id),children:A.jsx("span",{children:H+1})},C.id)),A.jsx("button",{className:"add-color","aria-label":"Add color",disabled:(G.kind==="mesh"?G.points.length:G.stops.length)>=(G.kind==="mesh"?16:8),onClick:()=>{const C=oi();gt(H=>{H.kind==="mesh"?H.points.push({...Tn(ke),id:C,x:.5,y:.5}):H.stops.push({id:C,color:"#f0b598",position:.5,opacity:1})}),g(C)},children:A.jsx(Ts,{size:14})})]}),A.jsxs("div",{className:"selected-color",children:[A.jsxs("span",{children:["Color"," ",(G.kind==="mesh"?G.points:G.stops).findIndex(C=>C.id===pe.id)+1]}),A.jsx("button",{className:"icon-button","aria-label":"Delete selected color",disabled:(G.kind==="mesh"?G.points.length:G.stops.length)<=(G.kind==="mesh"?1:2),onClick:()=>gt(C=>{C.kind==="mesh"?C.points=C.points.filter(H=>H.id!==ke.id):C.stops=C.stops.filter(H=>H.id!==qe.id)}),children:A.jsx(Ku,{size:13})})]}),A.jsx(N1,{value:pe.color,label:"Selected color",...Ft,onChange:C=>gt(H=>{const be=H.kind==="mesh"?H.points.find(Be=>Be.id===ke.id):H.stops.find(Be=>Be.id===qe.id);be.color=C},!1)}),A.jsx(Kt,{label:"Color opacity",value:pe.opacity,...Ft,onChange:C=>gt(H=>{const be=H.kind==="mesh"?H.points.find(Be=>Be.id===ke.id):H.stops.find(Be=>Be.id===qe.id);be.opacity=C},!1)}),G.kind==="mesh"?A.jsx(kN,{point:ke,linked:x,setLinked:_,onChange:gr,...Ft}):A.jsx(Kt,{label:"Stop position",value:qe.position,...Ft,onChange:C=>gt(H=>H.stops.find(be=>be.id===qe.id).position=C,!1)}),A.jsxs("label",{className:"select-label",children:["Palette",A.jsxs("select",{value:"",onChange:C=>gt(H=>K1(H,$r[+C.target.value].colors)),children:[A.jsx("option",{value:"",disabled:!0,children:"Choose a palette"}),$r.map((C,H)=>A.jsx("option",{value:H,children:C.name},C.name))]})]})]}),A.jsxs(sc,{title:"Motion",children:[A.jsx("div",{className:"section-note",children:"These movements animate the whole layer. To stir a local area over time, use Record gesture in 2D."}),["spin","drift","wave","ripple","stir","flow"].map(C=>A.jsx(Kt,{label:C[0].toUpperCase()+C.slice(1),value:G.motion[C],min:C==="spin"?-1:0,...Ft,onChange:H=>gt(be=>be.motion[C]=H,!1)},C)),A.jsx(Kt,{label:"Motion scale",value:G.motion.scale,min:.5,max:10,...Ft,onChange:C=>gt(H=>H.motion.scale=C,!1)}),A.jsx(Kt,{label:"Phase offset",value:G.motion.phase,...Ft,onChange:C=>gt(H=>H.motion.phase=C,!1)}),A.jsxs("label",{className:"select-label",children:["Direction",A.jsxs("select",{value:G.motion.direction>=0?1:-1,onChange:C=>gt(H=>H.motion.direction=+C.target.value),children:[A.jsx("option",{value:1,children:"Forward"}),A.jsx("option",{value:-1,children:"Reverse"})]})]})]}),A.jsxs(sc,{title:"Interaction",defaultOpen:!1,children:[A.jsx(Kt,{label:"Brush radius",value:G.interaction.radius,min:.03,...Ft,onChange:C=>gt(H=>H.interaction.radius=C,!1)}),A.jsx(Kt,{label:"Brush strength",value:G.interaction.strength,max:2,...Ft,onChange:C=>gt(H=>H.interaction.strength=C,!1)}),A.jsx(Kt,{label:"Trail decay",value:G.interaction.decay,min:.1,max:3,...Ft,onChange:C=>gt(H=>H.interaction.decay=C,!1)}),A.jsx("p",{className:"muted",children:G.gesture.length?`${G.gesture.length} recorded samples · saved with project`:"Record a gesture to keep your movement."}),G.gesture.length>0&&A.jsxs("button",{onClick:()=>gt(C=>C.gesture=[]),children:[A.jsx(Ku,{size:13}),"Clear recording"]})]}),A.jsxs(sc,{title:"Surface",children:[A.jsx("div",{className:"surface-switch",children:Gi.map(C=>A.jsx("button",{"aria-pressed":G.surface.kind===C,className:G.surface.kind===C?"active":"",onClick:()=>gt(H=>H.surface.kind=C),children:IT[C]},C))}),FT(G.surface.kind)&&A.jsxs(A.Fragment,{children:[A.jsx(Kt,{label:G.surface.kind==="ribbed-glass"?"Rib scale":G.surface.kind==="silk"?"Fold scale":"Cloud scale",value:G.surface.textureScale,min:.25,max:3,step:.05,...Ft,onChange:C=>gt(H=>{H.surface.textureScale=C},!1)}),A.jsx(Kt,{label:G.surface.kind==="ribbed-glass"?"Refraction":G.surface.kind==="silk"?"Sheen":"Turbulence",value:G.surface.textureStrength,max:2,...Ft,onChange:C=>gt(H=>{H.surface.textureStrength=C},!1)}),G.surface.kind!=="smoke"&&A.jsx(Kt,{label:G.surface.kind==="silk"?"Fold angle (°)":"Rib angle (°)",value:G.surface.textureAngle,min:-180,max:180,step:1,...Ft,onChange:C=>gt(H=>{H.surface.textureAngle=C},!1)})]}),G.surface.kind==="halftone"&&A.jsxs("label",{className:"select-label",children:["Halftone style",A.jsxs("select",{value:G.surface.halftoneMode,onChange:C=>gt(H=>{H.surface.halftoneMode=C.target.value}),children:[A.jsx("option",{value:"bands",children:"Color bands"}),A.jsx("option",{value:"dots",children:"Separate dots"}),A.jsx("option",{value:"overlay",children:"Overlay"})]})]}),(G.surface.kind==="halftone"||G.surface.kind==="pixels"||G.surface.kind==="dither"||Np(G.surface.kind))&&A.jsx(Kt,{label:G.surface.kind==="dither"||G.surface.kind==="pixels"?"Pixel size":G.surface.kind==="organic-lines"?"Base spacing":G.surface.kind==="halftone"&&G.surface.halftoneMode==="overlay"?"Pattern spacing":"Spacing",value:G.surface[vm(G.surface)],min:2,max:G.surface.kind==="pixels"?128:40,step:1,...Ft,onChange:C=>gt(H=>{H.surface[vm(H.surface)]=C},!1)}),G.surface.kind==="organic-lines"&&A.jsx(Kt,{label:"Spacing response",value:G.surface.spacingResponse,...Ft,onChange:C=>gt(H=>{H.surface.spacingResponse=C},!1)}),(G.surface.kind==="dither"||Np(G.surface.kind))&&A.jsx(Kt,{label:"Ink amount",value:G.surface.ink,min:.05,...Ft,onChange:C=>gt(H=>{H.surface.ink=C},!1)}),Np(G.surface.kind)&&A.jsx(Kt,{label:"Line angle (°)",value:G.surface.lineAngle,min:-180,max:180,step:1,...Ft,onChange:C=>gt(H=>{H.surface.lineAngle=C},!1)}),G.surface.kind==="halftone"&&A.jsxs(A.Fragment,{children:[G.surface.halftoneMode==="bands"&&G.kind==="mesh"&&G.points.length===1&&A.jsx("p",{className:"muted",children:"Add a second color point to print dots between the two colors."}),G.surface.halftoneMode!=="overlay"&&A.jsx(Kt,{label:"Dot size",min:.1,max:.98,value:G.surface.dotSize,...Ft,onChange:C=>gt(H=>{H.surface.dotSize=C},!1)}),A.jsx(Kt,{label:G.surface.halftoneMode==="dots"?"Size variation":"Contrast",value:G.surface.contrast,...Ft,onChange:C=>gt(H=>{H.surface.contrast=C},!1)}),A.jsx(Kt,{label:"Color retention",value:G.surface.retention,...Ft,onChange:C=>gt(H=>{H.surface.retention=C},!1)})]}),G.surface.kind==="tiles"&&A.jsxs(A.Fragment,{children:[A.jsx("p",{className:"muted",children:"Adaptive squares · spacing uses a 700-unit canvas height."}),A.jsx(Kt,{label:"Minimum cell size",value:G.surface.minCell,min:2,max:32,step:1,...Ft,onChange:C=>gt(H=>{H.surface.minCell=C,H.surface.maxCell=Math.max(C,H.surface.maxCell),H.surface.gap=Math.min(C*.8,H.surface.gap)},!1)}),A.jsx(Kt,{label:"Maximum cell size",value:G.surface.maxCell,min:G.surface.minCell,max:128,step:1,...Ft,onChange:C=>gt(H=>{H.surface.maxCell=C},!1)}),A.jsx(Kt,{label:"Subdivision detail",value:G.surface.detail,min:.01,max:1,...Ft,onChange:C=>gt(H=>{H.surface.detail=C},!1)}),A.jsx(Kt,{label:"Gutter width",value:G.surface.gap,min:0,max:Math.min(8,G.surface.minCell*.8),step:.1,...Ft,onChange:C=>gt(H=>{H.surface.gap=C},!1)}),A.jsxs("label",{className:"check-row",children:[A.jsx("input",{type:"checkbox",checked:G.surface.numerals,onChange:C=>gt(H=>{H.surface.numerals=C.target.checked})}),"00–99 numerals"]})]}),(G.surface.kind==="tiles"||G.surface.kind==="organic-lines")&&A.jsx(Kt,{label:"Black cutoff",value:G.surface.blackCutoff,max:.5,...Ft,onChange:C=>gt(H=>{H.surface.blackCutoff=C},!1)}),A.jsx(Kt,{label:"Grain",value:G.surface.grain,max:.3,step:.005,...Ft,onChange:C=>gt(H=>H.surface.grain=C,!1)}),A.jsx(Kt,{label:"Anti-banding noise",value:G.surface.dither,...Ft,onChange:C=>gt(H=>H.surface.dither=C,!1)}),A.jsx(Kt,{label:"Luminosity",value:G.surface.glow,max:.5,...Ft,onChange:C=>gt(H=>H.surface.glow=C,!1)}),A.jsx(Kt,{label:"Edge falloff",value:G.surface.edge,...Ft,onChange:C=>gt(H=>H.surface.edge=C,!1)}),A.jsx("button",{className:"subtle-button",onClick:()=>gt(sU),children:"Clean static"})]})]}),A.jsx(sc,{title:"Canvas",defaultOpen:!G,children:A.jsxs("fieldset",{disabled:J,children:[A.jsx(Kt,{label:"Loop duration",value:a.duration,min:2,max:60,step:1,...Ft,onChange:C=>mn(H=>H.duration=C,!1)}),A.jsxs("label",{className:"check-row",children:[A.jsx("input",{type:"checkbox",checked:a.background===null,onChange:C=>mn(H=>H.background=C.target.checked?null:"#141516")}),"Transparent background"]}),a.background&&A.jsx(N1,{value:a.background,label:"Canvas background",...Ft,onChange:C=>mn(H=>H.background=C,!1)}),A.jsxs("div",{className:"canvas-bottom-actions",children:[A.jsxs("button",{onClick:ye,children:[A.jsx(Dp,{size:14}),"Reset"]}),A.jsxs("button",{onClick:async()=>{try{await wi.setDefault(i.current),ee("Current design is the default for new projects and Reset.")}catch(C){ee(C.message)}},children:[A.jsx(UT,{size:14}),"Set as default"]})]})]})})]})]}),A.jsxs("nav",{className:"mobile-nav",children:[A.jsxs("button",{onClick:()=>we("layers"),children:[A.jsx(yT,{size:17}),"Layers & presets"]}),A.jsxs("button",{onClick:()=>we("inspector"),children:[A.jsx(py,{size:17}),"Properties"]})]}),T&&A.jsxs("div",{className:"toast",role:"status",children:[A.jsx("span",{children:T}),A.jsx("button",{"aria-label":"Dismiss message",onClick:()=>ee(""),children:A.jsx(jo,{size:15})})]}),ut&&A.jsx(gU,{document:a,preview:Te.current,objectView:S!=="2d",close:()=>lt(!1)}),xt&&A.jsx("div",{className:"modal-backdrop",children:A.jsxs("section",{className:"modal projects-modal",role:"dialog","aria-modal":"true","aria-label":"My projects",children:[A.jsxs("header",{children:[A.jsxs("div",{children:[A.jsx("span",{className:"eyebrow",children:"YOUR LOCAL COLLECTION"}),A.jsx("h2",{children:"My projects"})]}),A.jsx("button",{"aria-label":"Close projects",className:"icon-button",onClick:()=>yt(!1),children:A.jsx(jo,{size:20})})]}),A.jsx("p",{className:"muted",children:"Saved in this browser. Export project files to keep a portable backup."}),A.jsxs("div",{className:"project-actions",children:[A.jsxs("button",{onClick:()=>D("blank"),disabled:W,children:[A.jsx(Ts,{size:16}),"New canvas"]}),A.jsxs("button",{onClick:()=>D("default"),disabled:W,children:[A.jsx(Ts,{size:16}),"New from default"]}),A.jsxs("button",{onClick:()=>{var C;return(C=Ve.current)==null?void 0:C.click()},children:[A.jsx(my,{size:16}),"Import project"]}),A.jsx("button",{onClick:async()=>{try{const C=await wi.backups();if(!C.length){ee("No original project backups are available yet.");return}const H=Object.fromEntries(C.map(be=>[`${be.id}.gradient.json`,Ps(JSON.stringify(be.original,null,2))]));fb(new Blob([ub(H)],{type:"application/zip"}),"gradient-original-backups.zip")}catch(C){ee(C.message)}},children:"Original backups"})]}),A.jsx("div",{className:"project-list",children:ct.map(C=>{var H,be;return A.jsxs("div",{children:[A.jsxs("button",{onClick:()=>{Si(Tn(C),!0),yt(!1)},children:[A.jsx("span",{className:"project-swatch",style:{background:((be=(H=C.layers[0])==null?void 0:H.points[0])==null?void 0:be.color)??C.background??"transparent"}}),A.jsx("strong",{children:C.name}),A.jsxs("small",{children:[C.layers.length," layers · ",C.duration,"s"]})]}),C.id!==a.id&&A.jsx("button",{"aria-label":`Delete project ${C.name}`,onClick:async()=>{await wi.remove(C.id),Va()},children:A.jsx(Ku,{size:15})})]},C.id)})})]})}),A.jsx("input",{ref:et,type:"file",multiple:!0,accept:".glb,.gltf,.bin,.obj,.mtl,.jpg,.jpeg,.png","aria-label":"Local 3D model files",hidden:!0,onChange:C=>{const H=Array.from(C.currentTarget.files??[]);C.currentTarget.value="",mr(H)}}),A.jsx("input",{ref:Ve,type:"file",hidden:!0,accept:".json,.gradient.json",onChange:async C=>{var be;const H=(be=C.target.files)==null?void 0:be[0];if(H)try{if(H.size>2e6)throw Error("Project exceeds the 2 MB limit.");const Be=tl(await wi.importProject(await H.text()));Si(Be,!0),yt(!1),ee(Op()||"Project imported.")}catch(Be){ee(Be.message)}finally{C.target.value=""}}})]}):A.jsx("main",{className:"studio-loading",role:"status",children:"Opening your studio…"})}aT.createRoot(document.getElementById("root")).render(A.jsx(yU,{}));export{jn as B,I0 as D,Sa as F,MU as I,An as M,Mn as N,ts as Q,Vi as R,NS as S,vt as V,he as a,bS as b,pn as c,At as d};
