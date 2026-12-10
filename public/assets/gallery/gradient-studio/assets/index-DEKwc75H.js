var GE=Object.defineProperty;var VE=(a,e,i)=>e in a?GE(a,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):a[e]=i;var qu=(a,e,i)=>VE(a,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Sp={exports:{}},Zl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zx;function XE(){if(Zx)return Zl;Zx=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Zl.Fragment=e,Zl.jsx=i,Zl.jsxs=i,Zl}var Kx;function jE(){return Kx||(Kx=1,Sp.exports=XE()),Sp.exports}var w=jE(),Mp={exports:{}},Kl={},bp={exports:{}},Ep={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qx;function YE(){return Qx||(Qx=1,(function(a){function e(N,L){var Y=N.length;N.push(L);e:for(;0<Y;){var ee=Y-1>>>1,K=N[ee];if(0<l(K,L))N[ee]=L,N[Y]=K,Y=ee;else break e}}function i(N){return N.length===0?null:N[0]}function s(N){if(N.length===0)return null;var L=N[0],Y=N.pop();if(Y!==L){N[0]=Y;e:for(var ee=0,K=N.length,le=K>>>1;ee<le;){var Ne=2*(ee+1)-1,Be=N[Ne],V=Ne+1,ue=N[V];if(0>l(Be,Y))V<K&&0>l(ue,Be)?(N[ee]=ue,N[V]=Y,ee=V):(N[ee]=Be,N[Ne]=Y,ee=Ne);else if(V<K&&0>l(ue,Y))N[ee]=ue,N[V]=Y,ee=V;else break e}}return L}function l(N,L){var Y=N.sortIndex-L.sortIndex;return Y!==0?Y:N.id-L.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();a.unstable_now=function(){return f.now()-h}}var p=[],g=[],v=1,m=null,_=3,x=!1,b=!1,A=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function R(N){for(var L=i(g);L!==null;){if(L.callback===null)s(g);else if(L.startTime<=N)s(g),L.sortIndex=L.expirationTime,e(p,L);else break;L=i(g)}}function I(N){if(A=!1,R(N),!b)if(i(p)!==null)b=!0,z||(z=!0,J());else{var L=i(g);L!==null&&j(I,L.startTime-N)}}var z=!1,O=-1,E=5,P=-1;function X(){return S?!0:!(a.unstable_now()-P<E)}function G(){if(S=!1,z){var N=a.unstable_now();P=N;var L=!0;try{e:{b=!1,A&&(A=!1,F(O),O=-1),x=!0;var Y=_;try{t:{for(R(N),m=i(p);m!==null&&!(m.expirationTime>N&&X());){var ee=m.callback;if(typeof ee=="function"){m.callback=null,_=m.priorityLevel;var K=ee(m.expirationTime<=N);if(N=a.unstable_now(),typeof K=="function"){m.callback=K,R(N),L=!0;break t}m===i(p)&&s(p),R(N)}else s(p);m=i(p)}if(m!==null)L=!0;else{var le=i(g);le!==null&&j(I,le.startTime-N),L=!1}}break e}finally{m=null,_=Y,x=!1}L=void 0}}finally{L?J():z=!1}}}var J;if(typeof B=="function")J=function(){B(G)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,Z=ne.port2;ne.port1.onmessage=G,J=function(){Z.postMessage(null)}}else J=function(){M(G,0)};function j(N,L){O=M(function(){N(a.unstable_now())},L)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(N){N.callback=null},a.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<N?Math.floor(1e3/N):5},a.unstable_getCurrentPriorityLevel=function(){return _},a.unstable_next=function(N){switch(_){case 1:case 2:case 3:var L=3;break;default:L=_}var Y=_;_=L;try{return N()}finally{_=Y}},a.unstable_requestPaint=function(){S=!0},a.unstable_runWithPriority=function(N,L){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var Y=_;_=N;try{return L()}finally{_=Y}},a.unstable_scheduleCallback=function(N,L,Y){var ee=a.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ee+Y:ee):Y=ee,N){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=Y+K,N={id:v++,callback:L,priorityLevel:N,startTime:Y,expirationTime:K,sortIndex:-1},Y>ee?(N.sortIndex=Y,e(g,N),i(p)===null&&N===i(g)&&(A?(F(O),O=-1):A=!0,j(I,Y-ee))):(N.sortIndex=K,e(p,N),b||x||(b=!0,z||(z=!0,J()))),N},a.unstable_shouldYield=X,a.unstable_wrapCallback=function(N){var L=_;return function(){var Y=_;_=L;try{return N.apply(this,arguments)}finally{_=Y}}}})(Ep)),Ep}var Jx;function qE(){return Jx||(Jx=1,bp.exports=YE()),bp.exports}var Tp={exports:{}},Et={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $x;function WE(){if($x)return Et;$x=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),x=Symbol.iterator;function b(V){return V===null||typeof V!="object"?null:(V=x&&V[x]||V["@@iterator"],typeof V=="function"?V:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function F(V,ue,Le){this.props=V,this.context=ue,this.refs=M,this.updater=Le||A}F.prototype.isReactComponent={},F.prototype.setState=function(V,ue){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,ue,"setState")},F.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function B(){}B.prototype=F.prototype;function R(V,ue,Le){this.props=V,this.context=ue,this.refs=M,this.updater=Le||A}var I=R.prototype=new B;I.constructor=R,S(I,F.prototype),I.isPureReactComponent=!0;var z=Array.isArray;function O(){}var E={H:null,A:null,T:null,S:null},P=Object.prototype.hasOwnProperty;function X(V,ue,Le){var Q=Le.ref;return{$$typeof:a,type:V,key:ue,ref:Q!==void 0?Q:null,props:Le}}function G(V,ue){return X(V.type,ue,V.props)}function J(V){return typeof V=="object"&&V!==null&&V.$$typeof===a}function ne(V){var ue={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(Le){return ue[Le]})}var Z=/\/+/g;function j(V,ue){return typeof V=="object"&&V!==null&&V.key!=null?ne(""+V.key):ue.toString(36)}function N(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(O,O):(V.status="pending",V.then(function(ue){V.status==="pending"&&(V.status="fulfilled",V.value=ue)},function(ue){V.status==="pending"&&(V.status="rejected",V.reason=ue)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function L(V,ue,Le,Q,ce){var Te=typeof V;(Te==="undefined"||Te==="boolean")&&(V=null);var Pe=!1;if(V===null)Pe=!0;else switch(Te){case"bigint":case"string":case"number":Pe=!0;break;case"object":switch(V.$$typeof){case a:case e:Pe=!0;break;case v:return Pe=V._init,L(Pe(V._payload),ue,Le,Q,ce)}}if(Pe)return ce=ce(V),Pe=Q===""?"."+j(V,0):Q,z(ce)?(Le="",Pe!=null&&(Le=Pe.replace(Z,"$&/")+"/"),L(ce,ue,Le,"",function(ct){return ct})):ce!=null&&(J(ce)&&(ce=G(ce,Le+(ce.key==null||V&&V.key===ce.key?"":(""+ce.key).replace(Z,"$&/")+"/")+Pe)),ue.push(ce)),1;Pe=0;var xe=Q===""?".":Q+":";if(z(V))for(var we=0;we<V.length;we++)Q=V[we],Te=xe+j(Q,we),Pe+=L(Q,ue,Le,Te,ce);else if(we=b(V),typeof we=="function")for(V=we.call(V),we=0;!(Q=V.next()).done;)Q=Q.value,Te=xe+j(Q,we++),Pe+=L(Q,ue,Le,Te,ce);else if(Te==="object"){if(typeof V.then=="function")return L(N(V),ue,Le,Q,ce);throw ue=String(V),Error("Objects are not valid as a React child (found: "+(ue==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":ue)+"). If you meant to render a collection of children, use an array instead.")}return Pe}function Y(V,ue,Le){if(V==null)return V;var Q=[],ce=0;return L(V,Q,"","",function(Te){return ue.call(Le,Te,ce++)}),Q}function ee(V){if(V._status===-1){var ue=V._result,Le=ue();Le.then(function(Q){(V._status===0||V._status===-1)&&(V._status=1,V._result=Q,Le.status===void 0&&(Le.status="fulfilled",Le.value=Q))},function(Q){(V._status===0||V._status===-1)&&(V._status=2,V._result=Q,Le.status===void 0&&(Le.status="rejected",Le.reason=Q))}),V._status===-1&&(V._status=0,V._result=Le)}if(V._status===1)return V._result.default;throw V._result}var K=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ue=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(ue))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function le(V){var ue=E.T,Le={};Le.types=ue!==null?ue.types:null,E.T=Le;try{var Q=V(),ce=E.S;ce!==null&&ce(Le,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(O,K)}catch(Te){K(Te)}finally{ue!==null&&Le.types!==null&&(ue.types=Le.types),E.T=ue}}function Ne(V){var ue=E.T;if(ue!==null){var Le=ue.types;Le===null?ue.types=[V]:Le.indexOf(V)===-1&&Le.push(V)}else le(Ne.bind(null,V))}var Be={map:Y,forEach:function(V,ue,Le){Y(V,function(){ue.apply(this,arguments)},Le)},count:function(V){var ue=0;return Y(V,function(){ue++}),ue},toArray:function(V){return Y(V,function(ue){return ue})||[]},only:function(V){if(!J(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return Et.Activity=m,Et.Children=Be,Et.Component=F,Et.Fragment=i,Et.Profiler=l,Et.PureComponent=R,Et.StrictMode=s,Et.Suspense=p,Et.ViewTransition=_,Et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,Et.__COMPILER_RUNTIME={__proto__:null,c:function(V){return E.H.useMemoCache(V)}},Et.addTransitionType=Ne,Et.cache=function(V){return function(){return V.apply(null,arguments)}},Et.cacheSignal=function(){return null},Et.cloneElement=function(V,ue,Le){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var Q=S({},V.props),ce=V.key;if(ue!=null)for(Te in ue.key!==void 0&&(ce=""+ue.key),ue)!P.call(ue,Te)||Te==="key"||Te==="__self"||Te==="__source"||Te==="ref"&&ue.ref===void 0||(Q[Te]=ue[Te]);var Te=arguments.length-2;if(Te===1)Q.children=Le;else if(1<Te){for(var Pe=Array(Te),xe=0;xe<Te;xe++)Pe[xe]=arguments[xe+2];Q.children=Pe}return X(V.type,ce,Q)},Et.createContext=function(V){return V={$$typeof:f,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:c,_context:V},V},Et.createElement=function(V,ue,Le){var Q,ce={},Te=null;if(ue!=null)for(Q in ue.key!==void 0&&(Te=""+ue.key),ue)P.call(ue,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ce[Q]=ue[Q]);var Pe=arguments.length-2;if(Pe===1)ce.children=Le;else if(1<Pe){for(var xe=Array(Pe),we=0;we<Pe;we++)xe[we]=arguments[we+2];ce.children=xe}if(V&&V.defaultProps)for(Q in Pe=V.defaultProps,Pe)ce[Q]===void 0&&(ce[Q]=Pe[Q]);return X(V,Te,ce)},Et.createRef=function(){return{current:null}},Et.forwardRef=function(V){return{$$typeof:h,render:V}},Et.isValidElement=J,Et.lazy=function(V){return{$$typeof:v,_payload:{_status:-1,_result:V},_init:ee}},Et.memo=function(V,ue){return{$$typeof:g,type:V,compare:ue===void 0?null:ue}},Et.startTransition=le,Et.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},Et.use=function(V){return E.H.use(V)},Et.useActionState=function(V,ue,Le){return E.H.useActionState(V,ue,Le)},Et.useCallback=function(V,ue){return E.H.useCallback(V,ue)},Et.useContext=function(V){return E.H.useContext(V)},Et.useDebugValue=function(){},Et.useDeferredValue=function(V,ue){return E.H.useDeferredValue(V,ue)},Et.useEffect=function(V,ue){return E.H.useEffect(V,ue)},Et.useEffectEvent=function(V){return E.H.useEffectEvent(V)},Et.useId=function(){return E.H.useId()},Et.useImperativeHandle=function(V,ue,Le){return E.H.useImperativeHandle(V,ue,Le)},Et.useInsertionEffect=function(V,ue){return E.H.useInsertionEffect(V,ue)},Et.useLayoutEffect=function(V,ue){return E.H.useLayoutEffect(V,ue)},Et.useMemo=function(V,ue){return E.H.useMemo(V,ue)},Et.useOptimistic=function(V,ue){return E.H.useOptimistic(V,ue)},Et.useReducer=function(V,ue,Le){return E.H.useReducer(V,ue,Le)},Et.useRef=function(V){return E.H.useRef(V)},Et.useState=function(V){return E.H.useState(V)},Et.useSyncExternalStore=function(V,ue,Le){return E.H.useSyncExternalStore(V,ue,Le)},Et.useTransition=function(){return E.H.useTransition()},Et.version="19.3.1",Et}var ey;function m0(){return ey||(ey=1,Tp.exports=WE()),Tp.exports}var Ap={exports:{}},Jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty;function ZE(){if(ty)return Jn;ty=1;var a=m0();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),f=Symbol.for("react.optimistic_key");function h(v,m,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===f?f:""+x,children:v,containerInfo:m,implementation:_}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Jn.browser=function(v){return{$$typeof:c,_reason:v}},Jn.createPortal=function(v,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(v,m,null,_)},Jn.flushSync=function(v){var m=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=_,s.d.f()}},Jn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Jn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Jn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var _=m.as,x=g(_,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:x,integrity:b,fetchPriority:A}):_==="script"&&s.d.X(v,{crossOrigin:x,integrity:b,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Jn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Jn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,x=g(_,m.crossOrigin);s.d.L(v,_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Jn.preloadModule=function(v,m){if(typeof v=="string")if(m){var _=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Jn.requestFormReset=function(v){s.d.r(v)},Jn.unstable_batchedUpdates=function(v,m){return v(m)},Jn.useFormState=function(v,m,_){return p.H.useFormState(v,m,_)},Jn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Jn.version="19.3.1",Jn}var ny;function KE(){if(ny)return Ap.exports;ny=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Ap.exports=ZE(),Ap.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iy;function QE(){if(iy)return Kl;iy=1;var a=qE(),e=m0(),i=KE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,r=n;r&&!r.alternate;)n=r,(n.flags&4098)!==0&&(t=n.return),r=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var r=t,o=n;;){var u=r.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===r)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=d;else{for(var y=!1,U=u.child;U;){if(U===r){y=!0,r=u,o=d;break}if(U===o){y=!0,o=u,r=d;break}U=U.sibling}if(!y){for(U=d.child;U;){if(U===r){y=!0,r=d,o=u;break}if(U===o){y=!0,o=d,r=u;break}U=U.sibling}if(!y)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,r,o,u,d){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,d)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,r,o,u,d))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],r=_(t);return r===null||A(n,t,r.child,{foundSelf:!1}),n}function A(t,n,r,o){for(;r!==null;){if(r===n)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&A(t,n,r.child,o))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var M=null,F=null;function B(t,n,r){return t===r?!0:t===n?(M=t,!0):!1}function R(t,n,r){return t===r?(F=t,!1):t===n?(F!==null&&(M=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var d=n;d;d=r(d))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)n=r(n),u--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=r(t),n=r(n)}return null}var O=Object.assign,E=Symbol.for("react.element"),P=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ne=Symbol.for("react.profiler"),Z=Symbol.for("react.consumer"),j=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),le=Symbol.for("react.activity"),Ne=Symbol.for("react.legacy_hidden"),Be=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),ue=Symbol.for("react.recoverable"),Le=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=Le&&t[Le]||t["@@iterator"],typeof t=="function"?t:null)}var ce=Symbol.for("react.client.reference");function Te(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ce?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case ne:return"Profiler";case J:return"StrictMode";case L:return"Suspense";case Y:return"SuspenseList";case le:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case X:return"Portal";case j:return t.displayName||"Context";case Z:return(t._context.displayName||"Context")+".Consumer";case N:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ee:return n=t.displayName||null,n!==null?n:Te(t.type)||"Memo";case K:n=t._payload,t=t._init;try{return Te(t(n))}catch{}}return null}var Pe=Array.isArray,xe=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct={pending:!1,data:null,method:null,action:null},ot=[],gt=-1;function xt(t){return{current:t}}function lt(t){0>gt||(t.current=ot[gt],ot[gt]=null,gt--)}function rt(t,n){gt++,ot[gt]=t.current,t.current=n}var Nt=xt(null),Me=xt(null),Xe=xt(null),ht=xt(null);function q(t,n){switch(rt(Xe,n),rt(Me,t),rt(Nt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ax(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ax(n),t=rx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}lt(Nt),rt(Nt,t)}function ut(){lt(Nt),lt(Me),lt(Xe)}function st(t){var n=t.memoizedState;n!==null&&(To._currentValue=n.memoizedState,rt(ht,t)),n=Nt.current;var r=rx(n,t.type);n!==r&&(rt(Me,t),rt(Nt,r))}function H(t){Me.current===t&&(lt(Nt),lt(Me)),ht.current===t&&(lt(ht),To._currentValue=ct)}var T,$;function se(t){if(T===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\n( *(at )?)/);T=n&&n[1]||"",$=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+T+t+$}var be=!1;function Ie(t,n){if(!t||be)return"";be=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var De=function(){throw Error()};if(Object.defineProperty(De.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(De,[])}catch(We){var oe=We}Reflect.construct(t,[],De)}else{try{De.call()}catch(We){oe=We}De=!1;try{var ve=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),De=!0,new t}finally{De&&(ve!==void 0?Object.defineProperty(t.prototype,"props",ve):delete t.prototype.props)}}}else{try{throw Error()}catch(We){oe=We}(De=t())&&typeof De.catch=="function"&&De.catch(function(){})}}catch(We){if(We&&oe&&typeof We.stack=="string")return[We.stack,oe.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),y=d[0],U=d[1];if(y&&U){var W=y.split(`
`),de=U.split(`
`);for(u=o=0;o<W.length&&!W[o].includes("DetermineComponentFrameRoot");)o++;for(;u<de.length&&!de[u].includes("DetermineComponentFrameRoot");)u++;if(o===W.length||u===de.length)for(o=W.length-1,u=de.length-1;1<=o&&0<=u&&W[o]!==de[u];)u--;for(;1<=o&&0<=u;o--,u--)if(W[o]!==de[u]){if(o!==1||u!==1)do if(o--,u--,0>u||W[o]!==de[u]){var Se=`
`+W[o].replace(" at new "," at ");return t.displayName&&Se.includes("<anonymous>")&&(Se=Se.replace("<anonymous>",t.displayName)),Se}while(1<=o&&0<=u);break}}}finally{be=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?se(r):""}function Fe(t,n){switch(t.tag){case 26:case 27:case 5:return se(t.type);case 16:return se("Lazy");case 13:return t.child!==n&&n!==null?se("Suspense Fallback"):se("Suspense");case 19:return se("SuspenseList");case 0:case 15:return Ie(t.type,!1);case 11:return Ie(t.type.render,!1);case 1:return Ie(t.type,!0);case 31:return se("Activity");case 30:return se("ViewTransition");default:return""}}function ye(t){try{var n="",r=null;do n+=Fe(t,r),r=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Ae=Object.prototype.hasOwnProperty,Ge=a.unstable_scheduleCallback,Qe=a.unstable_cancelCallback,Ve=a.unstable_shouldYield,He=a.unstable_requestPaint,qe=a.unstable_now,ft=a.unstable_getCurrentPriorityLevel,yt=a.unstable_ImmediatePriority,re=a.unstable_UserBlockingPriority,ae=a.unstable_NormalPriority,Ee=a.unstable_LowPriority,ke=a.unstable_IdlePriority,je=a.log,ze=a.unstable_setDisableYieldValue,nt=null,Ke=null;function Rt(t){if(typeof je=="function"&&ze(t),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(nt,t)}catch{}}var St=Math.clz32?Math.clz32:sl,Un=Math.log,Fn=Math.LN2;function sl(t){return t>>>=0,t===0?32:31-(Un(t)/Fn|0)|0}var si=256,_i=262144,Yn=4194304;function xi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function mn(t,n,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var U=o&134217727;return U!==0?(o=U&~d,o!==0?u=xi(o):(y&=U,y!==0?u=xi(y):r||(r=U&~t,r!==0&&(u=xi(r))))):(U=o&~d,U!==0?u=xi(U):y!==0?u=xi(y):r||(r=o&~t,r!==0&&(u=xi(r)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,r=n&-n,d>=r||d===32&&(r&4194048)!==0)?n:u}function vt(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ri(t,n){(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var o=31-St(r),u=1<<o;n|=t[o],r&=~u}return n}function hr(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ji(){var t=Yn;return Yn<<=1,(Yn&62914560)===0&&(Yn=4194304),t}function pr(t){for(var n=[],r=0;31>r;r++)n.push(t);return n}function An(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ns(t,n,r,o,u,d){var y=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var U=t.entanglements,W=t.expirationTimes,de=t.hiddenUpdates;for(r=y&~r;0<r;){var Se=31-St(r),De=1<<Se;U[Se]=0,W[Se]=-1;var oe=de[Se];if(oe!==null)for(de[Se]=null,Se=0;Se<oe.length;Se++){var ve=oe[Se];ve!==null&&(ve.lane&=-536870913)}r&=~De}o!==0&&ya(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(y&~n))}function ya(t,n,r){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-St(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function jt(t,n){var r=t.entangledLanes|=n;for(t=t.entanglements;r;){var o=31-St(r),u=1<<o;u&n|t[o]&n&&(t[o]|=n),r&=~u}}function mr(t,n){var r=n&-n;return r=(r&42)!==0?1:is(r),(r&(t.suspendedLanes|n))!==0?0:r}function is(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function gr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ka(){var t=we.p;return t!==0?t:(t=window.event,t===void 0?32:Gx(t.type))}function vr(t,n){var r=we.p;try{return we.p=t,n()}finally{we.p=r}}var ti=Math.random().toString(36).slice(2),D="__reactFiber$"+ti,te="__reactProps$"+ti,_e="__reactContainer$"+ti,me="__reactEvents$"+ti,ge="__reactListeners$"+ti,Ze="__reactHandles$"+ti,et="__reactResources$"+ti,Ye="__reactMarker$"+ti,tt="__reactLoad$"+ti;function C(t){delete t[D],delete t[te],delete t[ge],delete t[Ze]}function k(t){var n;if(n=t[D])return n;for(var r=t.parentNode;r;){if(n=r[_e]||r[D]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(t=Mx(t);t!==null;){if(r=t[D])return r;t=Mx(t)}return n}t=r,r=t.parentNode}return null}function Re(t){if(t=t[D]||t[_e]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ue(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function mt(t){var n=t[et];return n||(n=t[et]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function bt(t){t[Ye]=!0}function Wt(t){t[tt]=void 0}var Qt=new Set,Ln={};function Je(t,n){_n(t,n),_n(t+"Capture",n)}function _n(t,n){for(Ln[t]=n,t=0;t<n.length;t++)Qt.add(n[t])}var Gt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),oi={},Di={};function Sa(t){return Ae.call(Di,t)?!0:Ae.call(oi,t)?!1:Gt.test(t)?Di[t]=!0:(oi[t]=!0,!1)}var Ut=!1;function Zt(){var t=Ut;return Ut=!1,t}function cn(t,n,r){if(Sa(n))if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,r)}}function Ni(t,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,r)}}function Ft(t,n,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(n,r,o)}}function xn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ga(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Cc(t,n,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){r=""+y,d.call(this,y)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(y){r=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Qf(t){if(!t._valueTracker){var n=Ga(t)?"checked":"value";t._valueTracker=Cc(t,n,""+t[n])}}function Y0(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var r=n.getValue(),o="";return t&&(o=Ga(t)?t.checked?"true":"false":t.value),t=o,t!==r?(n.setValue(t),!0):!1}var cM=/[\n"\\]/g;function Yi(t){return t.replace(cM,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Jf(t,n,r,o,u,d,y,U){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+xn(n)):t.value!==""+xn(n)&&(t.value=""+xn(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?$f(t,xn(t.value)):$f(t,xn(n)):r!=null?$f(t,xn(r)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?t.name=""+xn(U):t.removeAttribute("name")}function q0(t,n,r,o,u,d,y,U){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||r!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Qf(t);return}r=r!=null?""+xn(r):"",n=n!=null?""+xn(n):r,U||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=U?t.checked:!!o,t.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),Qf(t)}function $f(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Gs(t,n,r,o){if(t=t.options,n){n={};for(var u=0;u<r.length;u++)n["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=n.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+xn(r),n=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function W0(t,n,r){if(n!=null&&(n=""+xn(n),n!==t.value&&(t.value=n),r==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=r!=null?""+xn(r):""}function Z0(t,n,r,o){if(n==null){if(o!=null){if(r!=null)throw Error(s(92));if(Pe(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),n=r}r=xn(n),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),Qf(t)}function Vs(t,n){if(n){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=n;return}}t.textContent=n}var uM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function K0(t,n,r){var o=n.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,r):typeof r!="number"||r===0||uM.has(n)?n==="float"?t.cssFloat=r:t[n]=(""+r).trim():t[n]=r+"px"}function Q0(t,n,r){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Ut=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&r[u]!==o&&(K0(t,u,o),Ut=!0)}else for(var d in n)n.hasOwnProperty(d)&&K0(t,d,n[d])}function ed(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rc(t){return dM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ma(){}var td=null;function nd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Xs=null,js=null;function J0(t){var n=Re(t);if(n&&(t=n.stateNode)){var r=t[te]||null;e:switch(t=n.stateNode,n.type){case"input":if(Jf(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type==="radio"&&n!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+Yi(""+n)+'"][type="radio"]'),n=0;n<r.length;n++){var o=r[n];if(o!==t&&o.form===t.form){var u=o[te]||null;if(!u)throw Error(s(90));Jf(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<r.length;n++)o=r[n],o.form===t.form&&Y0(o)}break e;case"textarea":W0(t,r.value,r.defaultValue);break e;case"select":n=r.value,n!=null&&Gs(t,!!r.multiple,n,!1)}}}var id=!1;function $0(t,n,r){if(id)return t(n,r);id=!0;try{var o=t(n);return o}finally{if(id=!1,(Xs!==null||js!==null)&&(Ru(),Xs&&(n=Xs,t=js,js=Xs=null,J0(n),t)))for(n=0;n<t.length;n++)J0(t[n])}}function ol(t,n){var r=t.stateNode;if(r===null)return null;var o=r[te]||null;if(o===null)return null;r=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(s(231,n,typeof r));return r}var Va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ad=!1;if(Va)try{var ll={};Object.defineProperty(ll,"passive",{get:function(){ad=!0}}),window.addEventListener("test",ll,ll),window.removeEventListener("test",ll,ll)}catch{ad=!1}var _r=null,rd=null,Dc=null;function eg(){if(Dc)return Dc;var t,n=rd,r=n.length,o,u="value"in _r?_r.value:_r.textContent,d=u.length;for(t=0;t<r&&n[t]===u[t];t++);var y=r-t;for(o=1;o<=y&&n[r-o]===u[d-o];o++);return Dc=u.slice(t,1<o?1-o:void 0)}function Nc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Uc(){return!0}function tg(){return!1}function li(t){function n(r,o,u,d,y){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(r=t[U],this[U]=r?r(d):d[U]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Uc:tg,this.isPropagationStopped=tg,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Uc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Uc)},persist:function(){},isPersistent:Uc}),n}var xr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=li(xr),cl=O({},xr,{view:0,detail:0}),hM=li(cl),sd,od,ul,Oc=O({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ul&&(ul&&t.type==="mousemove"?(sd=t.screenX-ul.screenX,od=t.screenY-ul.screenY):od=sd=0,ul=t),sd)},movementY:function(t){return"movementY"in t?t.movementY:od}}),ng=li(Oc),pM=O({},Oc,{dataTransfer:0}),mM=li(pM),gM=O({},cl,{relatedTarget:0}),ld=li(gM),vM=O({},xr,{animationName:0,elapsedTime:0,pseudoElement:0}),_M=li(vM),xM=O({},xr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),yM=li(xM),SM=O({},xr,{data:0}),ig=li(SM),MM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},EM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function TM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=EM[t])?!!n[t]:!1}function cd(){return TM}var AM=O({},cl,{key:function(t){if(t.key){var n=MM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?bM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cd,charCode:function(t){return t.type==="keypress"?Nc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wM=li(AM),CM=O({},Oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ag=li(CM),RM=O({},xr,{submitter:0}),DM=li(RM),NM=O({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cd}),UM=li(NM),LM=O({},xr,{propertyName:0,elapsedTime:0,pseudoElement:0}),OM=li(LM),PM=O({},Oc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),zM=li(PM),IM=O({},xr,{newState:0,oldState:0,source:0}),FM=li(IM),BM=[9,13,27,32],ud=Va&&"CompositionEvent"in window,fl=null;Va&&"documentMode"in document&&(fl=document.documentMode);var HM=Va&&"TextEvent"in window&&!fl,rg=Va&&(!ud||fl&&8<fl&&11>=fl),sg=" ",og=!1;function lg(t,n){switch(t){case"keyup":return BM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ys=!1;function kM(t,n){switch(t){case"compositionend":return cg(n);case"keypress":return n.which!==32?null:(og=!0,sg);case"textInput":return t=n.data,t===sg&&og?null:t;default:return null}}function GM(t,n){if(Ys)return t==="compositionend"||!ud&&lg(t,n)?(t=eg(),Dc=rd=_r=null,Ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rg&&n.locale!=="ko"?null:n.data;default:return null}}var VM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ug(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!VM[t.type]:n==="textarea"}function fg(t,n,r,o){Xs?js?js.push(o):js=[o]:Xs=o,n=Pu(n,"onChange"),0<n.length&&(r=new Lc("onChange","change",null,r,o),t.push({event:r,listeners:n}))}var dl=null,hl=null;function XM(t){J_(t,0)}function Pc(t){var n=Ue(t);if(Y0(n))return t}function dg(t,n){if(t==="change")return n}var hg=!1;if(Va){var fd;if(Va){var dd="oninput"in document;if(!dd){var pg=document.createElement("div");pg.setAttribute("oninput","return;"),dd=typeof pg.oninput=="function"}fd=dd}else fd=!1;hg=fd&&(!document.documentMode||9<document.documentMode)}function mg(){dl&&(dl.detachEvent("onpropertychange",gg),hl=dl=null)}function gg(t){if(t.propertyName==="value"&&Pc(hl)){var n=[];fg(n,hl,t,nd(t)),$0(XM,n)}}function jM(t,n,r){t==="focusin"?(mg(),dl=n,hl=r,dl.attachEvent("onpropertychange",gg)):t==="focusout"&&mg()}function YM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pc(hl)}function qM(t,n){if(t==="click")return Pc(n)}function WM(t,n){if(t==="input"||t==="change")return Pc(n)}function ZM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Ui=typeof Object.is=="function"?Object.is:ZM;function pl(t,n){if(Ui(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var r=Object.keys(t),o=Object.keys(n);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!Ae.call(n,u)||!Ui(t[u],n[u]))return!1}return!0}function hd(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _g(t,n){var r=vg(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=n&&o>=n)return{node:r,offset:n-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=vg(r)}}function xg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?xg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function yg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=hd(t.document);n instanceof t.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href=="string"}catch{r=!1}if(r)t=n.contentWindow;else break;n=hd(t.document)}return n}function pd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var KM=Va&&"documentMode"in document&&11>=document.documentMode,qs=null,md=null,ml=null,gd=!1;function Sg(t,n,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;gd||qs==null||qs!==hd(o)||(o=qs,"selectionStart"in o&&pd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ml&&pl(ml,o)||(ml=o,o=Pu(md,"onSelect"),0<o.length&&(n=new Lc("onSelect","select",null,n,r),t.push({event:n,listeners:o}),n.target=qs)))}function as(t,n){var r={};return r[t.toLowerCase()]=n.toLowerCase(),r["Webkit"+t]="webkit"+n,r["Moz"+t]="moz"+n,r}var Ws={animationend:as("Animation","AnimationEnd"),animationiteration:as("Animation","AnimationIteration"),animationstart:as("Animation","AnimationStart"),transitionrun:as("Transition","TransitionRun"),transitionstart:as("Transition","TransitionStart"),transitioncancel:as("Transition","TransitionCancel"),transitionend:as("Transition","TransitionEnd")},vd={},Mg={};Va&&(Mg=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function rs(t){if(vd[t])return vd[t];if(!Ws[t])return t;var n=Ws[t],r;for(r in n)if(n.hasOwnProperty(r)&&r in Mg)return vd[t]=n[r];return t}var bg=rs("animationend"),Eg=rs("animationiteration"),Tg=rs("animationstart"),QM=rs("transitionrun"),JM=rs("transitionstart"),$M=rs("transitioncancel"),Ag=rs("transitionend"),wg=new Map,_d="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_d.push("scrollEnd");function la(t,n){wg.set(t,n),Je(n,[t])}var eb=0;function Xa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=da.identifierPrefix;var r=eb++;return t="_"+t+"t_"+r.toString(32)+"_",n.autoName=t}function Cg(t){if(t==null||typeof t=="string")return t;var n=null,r=mo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ja(t,n){return t=Cg(t),n=Cg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var zc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},qi=[],Zs=0,xd=0;function Ic(){for(var t=Zs,n=xd=Zs=0;n<t;){var r=qi[n];qi[n++]=null;var o=qi[n];qi[n++]=null;var u=qi[n];qi[n++]=null;var d=qi[n];if(qi[n++]=null,o!==null&&u!==null){var y=o.pending;y===null?u.next=u:(u.next=y.next,y.next=u),o.pending=u}d!==0&&Rg(r,u,d)}}function Fc(t,n,r,o){qi[Zs++]=t,qi[Zs++]=n,qi[Zs++]=r,qi[Zs++]=o,xd|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function yd(t,n,r,o){return Fc(t,n,r,o),Bc(t)}function ss(t,n){return Fc(t,null,null,n),Bc(t)}function Rg(t,n,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,d=t.return;d!==null;)d.childLanes|=r,o=d.alternate,o!==null&&(o.childLanes|=r),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-St(r),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=r|536870912),d):null}function Bc(t){if(50<Il)throw Il=0,Cu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ks={};function tb(t,n,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yi(t,n,r,o){return new tb(t,n,r,o)}function Sd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ya(t,n){var r=t.alternate;return r===null?(r=yi(t.tag,n,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=n,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,n=t.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function Dg(t,n){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,n=r.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Hc(t,n,r,o,u,d){var y=0;if(o=t,typeof o=="function")Sd(o)&&(y=1);else if(typeof o=="string")y=RE(t,r,Nt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case le:return t=yi(31,r,n,u),t.elementType=le,t.lanes=d,t;case G:return os(r.children,u,d,n);case J:y=8,u|=24;break;case ne:return t=yi(12,r,n,u|2),t.elementType=ne,t.lanes=d,t;case L:return t=yi(13,r,n,u),t.elementType=L,t.lanes=d,t;case Y:return t=yi(19,r,n,u),t.elementType=Y,t.lanes=d,t;case Ne:case V:return t=u|32,t=yi(30,r,n,t),t.elementType=V,t.lanes=d,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case j:y=10;break e;case Z:y=9;break e;case N:y=11;break e;case ee:y=14;break e;case K:y=16,o=null;break e}y=29,r=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=yi(y,r,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function os(t,n,r,o){return t=yi(7,t,o,n),t.lanes=r,t}function Md(t,n,r){return t=yi(6,t,null,n),t.lanes=r,t}function Ng(t){var n=yi(18,null,null,0);return n.stateNode=t,n}function bd(t,n,r){return n=yi(4,t.children!==null?t.children:[],t.key,n),n.lanes=r,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ug=new WeakMap;function Wi(t,n){if(typeof t=="object"&&t!==null){var r=Ug.get(t);return r!==void 0?r:(n={value:t,source:n,stack:ye(n)},Ug.set(t,n),n)}return{value:t,source:n,stack:ye(n)}}var Qs=[],Js=0,kc=null,gl=0,Zi=[],Ki=0,yr=null,ba=1,Ea="";function qa(t,n){Qs[Js++]=gl,Qs[Js++]=kc,kc=t,gl=n}function Lg(t,n,r){Zi[Ki++]=ba,Zi[Ki++]=Ea,Zi[Ki++]=yr,yr=t;var o=ba;t=Ea;var u=32-St(o)-1;o&=~(1<<u),r+=1;var d=32-St(n)+u;if(30<d){var y=u-u%5;d=(o&(1<<y)-1).toString(32),o>>=y,u-=y,ba=1<<32-St(n)+u|r<<u|o,Ea=d+t}else ba=1<<d|r<<u|o,Ea=t}function Gc(t){t.return!==null&&(qa(t,1),Lg(t,1,0))}function Ed(t){for(;t===kc;)kc=Qs[--Js],Qs[Js]=null,gl=Qs[--Js],Qs[Js]=null;for(;t===yr;)yr=Zi[--Ki],Zi[Ki]=null,Ea=Zi[--Ki],Zi[Ki]=null,ba=Zi[--Ki],Zi[Ki]=null}function Og(t,n){Zi[Ki++]=ba,Zi[Ki++]=Ea,Zi[Ki++]=yr,ba=n.id,Ea=n.overflow,yr=t}var Bn=null,un=null,Lt=!1,Sr=null,Qi=!1,Td=Error(s(519));function Mr(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw vl(Wi(n,t)),Td}function Pg(t){var n=t.stateNode,r=t.type,o=t.memoizedProps;switch(n[D]=t,n[te]=o,r){case"dialog":It("cancel",n),It("close",n);break;case"iframe":case"object":case"embed":It("load",n);break;case"video":case"audio":for(r=0;r<Bl.length;r++)It(Bl[r],n);break;case"source":It("error",n);break;case"img":case"image":case"link":It("error",n),It("load",n);break;case"details":It("toggle",n);break;case"input":It("invalid",n),q0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":It("invalid",n);break;case"textarea":It("invalid",n),Z0(n,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||n.textContent===""+r||o.suppressHydrationWarning===!0||nx(n.textContent,r)?(o.popover!=null&&(It("beforetoggle",n),It("toggle",n)),o.onScroll!=null&&It("scroll",n),o.onScrollEnd!=null&&It("scrollend",n),o.onClick!=null&&(n.onclick=Ma),n=!0):n=!1,n||Mr(t,!0)}function Vc(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:Bn=Bn.return}}function $s(t){if(t!==Bn)return!1;if(!Lt)return Vc(t),Lt=!0,!1;var n=t.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||tp(t.type,t.memoizedProps)),r=!r),r&&un&&Mr(t),Vc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));un=Sx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));un=Sx(t)}else n===27?(n=un,Fr(t.type)?(t=up,up=null,un=t):un=n):un=Bn?$i(t.stateNode.nextSibling):null;return!0}function ls(){un=Bn=null,Lt=!1}function Ad(){var t=Sr;return t!==null&&(bi===null?bi=t:bi.push.apply(bi,t),Sr=null),t}function vl(t){Sr===null?Sr=[t]:Sr.push(t)}var wd=xt(null),cs=null,Wa=null;function br(t,n,r){rt(wd,n._currentValue),n._currentValue=r}function Za(t){t._currentValue=wd.current,lt(wd)}function Xc(t,n,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===r)break;t=t.return}}function Cd(t,n,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var y=u.child;d=d.firstContext;e:for(;d!==null;){var U=d;d=u;for(var W=0;W<n.length;W++)if(U.context===n[W]){d.lanes|=r,U=d.alternate,U!==null&&(U.lanes|=r),Xc(d.return,r,t),o||(y=null);break e}d=U.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=r,d=y.alternate,d!==null&&(d.lanes|=r),Xc(y,r,t),y=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,y=u.alternate,y!==null&&(y.lanes|=r),Xc(u.return,r,t),y=u.child,y=y!==null?y.sibling:null):y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===t){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function us(t,n,r,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var U=u.type;Ui(u.pendingProps.value,y.value)||(t!==null?t.push(U):t=[U])}}else if(u===ht.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(To):t=[To])}u=u.return}return t!==null&&Cd(n,t,r,o),n.flags|=262144,t!==null}function jc(t){for(t=t.firstContext;t!==null;){if(!Ui(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function fs(t){cs=t,Wa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function qn(t){return zg(cs,t)}function Yc(t,n){return cs===null&&fs(t),zg(t,n)}function zg(t,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},Wa===null){if(t===null)throw Error(s(308));Wa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Wa=Wa.next=n;return r}var nb=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(r){return r()})}},ib=a.unstable_scheduleCallback,ab=a.unstable_NormalPriority,wn={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rd(){return{controller:new nb,data:new Map,refCount:0}}function _l(t){t.refCount--,t.refCount===0&&ib(ab,function(){t.controller.abort()})}function Ig(t,n){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];r.indexOf(o)===-1&&r.push(o)}}}var xl=null;function rb(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var yl=null,Dd=0,ds=0,eo=null;function sb(t,n){if(yl===null){var r=yl=[];Dd=0,ds=Yh(),eo={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Dd++,n.then(Fg,Fg),n}function Fg(){if(--Dd===0&&(xl=null,yl!==null)){eo!==null&&(eo.status="fulfilled");var t=yl;yl=null,ds=0,eo=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ob(t,n){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<r.length;u++)(0,r[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var Bg=xe.S;xe.S=function(t,n){if(N_=qe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&sb(t,n),xl!==null)for(var r=xo;r!==null;)Ig(r,xl),r=r.next;if(r=t.types,r!==null){for(var o=xo;o!==null;)Ig(o,r),o=o.next;if(ds!==0){o=xl,o===null&&(o=xl=[]);for(var u=0;u<r.length;u++){var d=r[u];o.indexOf(d)===-1&&o.push(d)}}}Bg!==null&&Bg(t,n)};var hs=xt(null);function Nd(){var t=hs.current;return t!==null?t:ln.pooledCache}function qc(t,n){n===null?rt(hs,hs.current):rt(hs,n.pool)}function Hg(){var t=Nd();return t===null?null:{parent:wn._currentValue,pool:t}}var to=Error(s(460)),Ud=Error(s(474)),Wc=Error(s(542)),Zc={then:function(){}};function kg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Gg(t,n,r){switch(r=t[r],r===void 0?t.push(n):r!==n&&(n.then(Ma,Ma),n=r),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ma,Ma);else{if(t=ln,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xg(t),t}throw ms=n,to}}function ps(t){try{var n=t._init;return n(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(ms=r,to):r}}var ms=null;function Vg(){if(ms===null)throw Error(s(459));var t=ms;return ms=null,t}function Xg(t){if(t===to||t===Wc)throw Error(s(483))}var no=null,Sl=0;function Kc(t){var n=Sl;return Sl+=1,no===null&&(no=[]),Gg(no,t,n)}function Er(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Qc(t,n){throw n.$$typeof===E?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function jg(t){function n(fe,ie){if(t){var pe=fe.deletions;pe===null?(fe.deletions=[ie],fe.flags|=16):pe.push(ie)}}function r(fe,ie){if(!t)return null;for(;ie!==null;)n(fe,ie),ie=ie.sibling;return null}function o(fe){for(var ie=new Map;fe!==null;)fe.key===null?ie.set(fe.index,fe):ie.set(fe.key,fe),fe=fe.sibling;return ie}function u(fe,ie){return fe=Ya(fe,ie),fe.index=0,fe.sibling=null,fe}function d(fe,ie,pe){return fe.index=pe,t?(pe=fe.alternate,pe!==null?(pe=pe.index,pe<ie?(fe.flags|=2,ie):pe):(fe.flags|=134217730,ie)):(fe.flags|=1048576,ie)}function y(fe){return t&&fe.alternate===null&&(fe.flags|=134217730),fe}function U(fe,ie,pe,Ce){return ie===null||ie.tag!==6?(ie=Md(pe,fe.mode,Ce),ie.return=fe,ie):(ie=u(ie,pe),ie.return=fe,ie)}function W(fe,ie,pe,Ce){var it=pe.type;return it===G?(fe=Se(fe,ie,pe.props.children,Ce,pe.key),Er(fe,pe),fe):ie!==null&&(ie.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===K&&ps(it)===ie.type)?(ie=u(ie,pe.props),Er(ie,pe),ie.return=fe,ie):(ie=Hc(pe.type,pe.key,pe.props,null,fe.mode,Ce),Er(ie,pe),ie.return=fe,ie)}function de(fe,ie,pe,Ce){return ie===null||ie.tag!==4||ie.stateNode.containerInfo!==pe.containerInfo||ie.stateNode.implementation!==pe.implementation?(ie=bd(pe,fe.mode,Ce),ie.return=fe,ie):(ie=u(ie,pe.children||[]),ie.return=fe,ie)}function Se(fe,ie,pe,Ce,it){return ie===null||ie.tag!==7?(ie=os(pe,fe.mode,Ce,it),ie.return=fe,ie):(ie=u(ie,pe),ie.return=fe,ie)}function De(fe,ie,pe){if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return ie=Md(""+ie,fe.mode,pe),ie.return=fe,ie;if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case P:return pe=Hc(ie.type,ie.key,ie.props,null,fe.mode,pe),Er(pe,ie),pe.return=fe,pe;case X:return ie=bd(ie,fe.mode,pe),ie.return=fe,ie;case K:return ie=ps(ie),De(fe,ie,pe)}if(Pe(ie)||Q(ie))return ie=os(ie,fe.mode,pe,null),ie.return=fe,ie;if(typeof ie.then=="function")return De(fe,Kc(ie),pe);if(ie.$$typeof===j)return De(fe,Yc(fe,ie),pe);Qc(fe,ie)}return null}function oe(fe,ie,pe,Ce){var it=ie!==null?ie.key:null;if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return it!==null?null:U(fe,ie,""+pe,Ce);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case P:return pe.key===it?W(fe,ie,pe,Ce):null;case X:return pe.key===it?de(fe,ie,pe,Ce):null;case K:return pe=ps(pe),oe(fe,ie,pe,Ce)}if(Pe(pe)||Q(pe))return it!==null?null:Se(fe,ie,pe,Ce,null);if(typeof pe.then=="function")return oe(fe,ie,Kc(pe),Ce);if(pe.$$typeof===j)return oe(fe,ie,Yc(fe,pe),Ce);Qc(fe,pe)}return null}function ve(fe,ie,pe,Ce,it){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number"||typeof Ce=="bigint")return fe=fe.get(pe)||null,U(ie,fe,""+Ce,it);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case P:return fe=fe.get(Ce.key===null?pe:Ce.key)||null,W(ie,fe,Ce,it);case X:return fe=fe.get(Ce.key===null?pe:Ce.key)||null,de(ie,fe,Ce,it);case K:return Ce=ps(Ce),ve(fe,ie,pe,Ce,it)}if(Pe(Ce)||Q(Ce))return fe=fe.get(pe)||null,Se(ie,fe,Ce,it,null);if(typeof Ce.then=="function")return ve(fe,ie,pe,Kc(Ce),it);if(Ce.$$typeof===j)return ve(fe,ie,pe,Yc(ie,Ce),it);Qc(ie,Ce)}return null}function We(fe,ie,pe,Ce){for(var it=null,Ht=null,dt=ie,_t=ie=0,Dn=null;dt!==null&&_t<pe.length;_t++){dt.index>_t?(Dn=dt,dt=null):Dn=dt.sibling;var Xt=oe(fe,dt,pe[_t],Ce);if(Xt===null){dt===null&&(dt=Dn);break}t&&dt&&Xt.alternate===null&&n(fe,dt),ie=d(Xt,ie,_t),Ht===null?it=Xt:Ht.sibling=Xt,Ht=Xt,dt=Dn}if(_t===pe.length)return r(fe,dt),Lt&&qa(fe,_t),it;if(dt===null){for(;_t<pe.length;_t++)dt=De(fe,pe[_t],Ce),dt!==null&&(ie=d(dt,ie,_t),Ht===null?it=dt:Ht.sibling=dt,Ht=dt);return Lt&&qa(fe,_t),it}for(dt=o(dt);_t<pe.length;_t++)Dn=ve(dt,fe,_t,pe[_t],Ce),Dn!==null&&(t&&(Xt=Dn.alternate,Xt!==null&&dt.delete(Xt.key===null?_t:Xt.key)),ie=d(Dn,ie,_t),Ht===null?it=Dn:Ht.sibling=Dn,Ht=Dn);return t&&dt.forEach(function(Vr){return n(fe,Vr)}),Lt&&qa(fe,_t),it}function at(fe,ie,pe,Ce){if(pe==null)throw Error(s(151));for(var it=null,Ht=null,dt=ie,_t=ie=0,Dn=null,Xt=pe.next();dt!==null&&!Xt.done;_t++,Xt=pe.next()){dt.index>_t?(Dn=dt,dt=null):Dn=dt.sibling;var Vr=oe(fe,dt,Xt.value,Ce);if(Vr===null){dt===null&&(dt=Dn);break}t&&dt&&Vr.alternate===null&&n(fe,dt),ie=d(Vr,ie,_t),Ht===null?it=Vr:Ht.sibling=Vr,Ht=Vr,dt=Dn}if(Xt.done)return r(fe,dt),Lt&&qa(fe,_t),it;if(dt===null){for(;!Xt.done;_t++,Xt=pe.next())Xt=De(fe,Xt.value,Ce),Xt!==null&&(ie=d(Xt,ie,_t),Ht===null?it=Xt:Ht.sibling=Xt,Ht=Xt);return Lt&&qa(fe,_t),it}for(dt=o(dt);!Xt.done;_t++,Xt=pe.next())Xt=ve(dt,fe,_t,Xt.value,Ce),Xt!==null&&(t&&(Dn=Xt.alternate,Dn!==null&&dt.delete(Dn.key===null?_t:Dn.key)),ie=d(Xt,ie,_t),Ht===null?it=Xt:Ht.sibling=Xt,Ht=Xt);return t&&dt.forEach(function(kE){return n(fe,kE)}),Lt&&qa(fe,_t),it}function Ct(fe,ie,pe,Ce){if(typeof pe=="object"&&pe!==null&&pe.type===G&&pe.key===null&&pe.props.ref===void 0&&(pe=pe.props.children),typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case P:e:{for(var it=pe.key;ie!==null;){if(ie.key===it){if(it=pe.type,it===G){if(ie.tag===7){r(fe,ie.sibling),Ce=u(ie,pe.props.children),Er(Ce,pe),Ce.return=fe,fe=Ce;break e}}else if(ie.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===K&&ps(it)===ie.type){r(fe,ie.sibling),Ce=u(ie,pe.props),Er(Ce,pe),Ce.return=fe,fe=Ce;break e}r(fe,ie);break}else n(fe,ie);ie=ie.sibling}pe.type===G?(Ce=os(pe.props.children,fe.mode,Ce,pe.key),Er(Ce,pe),Ce.return=fe,fe=Ce):(Ce=Hc(pe.type,pe.key,pe.props,null,fe.mode,Ce),Er(Ce,pe),Ce.return=fe,fe=Ce)}return y(fe);case X:e:{for(it=pe.key;ie!==null;){if(ie.key===it)if(ie.tag===4&&ie.stateNode.containerInfo===pe.containerInfo&&ie.stateNode.implementation===pe.implementation){r(fe,ie.sibling),Ce=u(ie,pe.children||[]),Ce.return=fe,fe=Ce;break e}else{r(fe,ie);break}else n(fe,ie);ie=ie.sibling}Ce=bd(pe,fe.mode,Ce),Ce.return=fe,fe=Ce}return y(fe);case K:return pe=ps(pe),Ct(fe,ie,pe,Ce)}if(Pe(pe))return We(fe,ie,pe,Ce);if(Q(pe)){if(it=Q(pe),typeof it!="function")throw Error(s(150));return pe=it.call(pe),at(fe,ie,pe,Ce)}if(typeof pe.then=="function")return Ct(fe,ie,Kc(pe),Ce);if(pe.$$typeof===j)return Ct(fe,ie,Yc(fe,pe),Ce);Qc(fe,pe)}return typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint"?(pe=""+pe,ie!==null&&ie.tag===6?(r(fe,ie.sibling),Ce=u(ie,pe),Ce.return=fe,fe=Ce):(r(fe,ie),Ce=Md(pe,fe.mode,Ce),Ce.return=fe,fe=Ce),y(fe)):r(fe,ie)}return function(fe,ie,pe,Ce){try{Sl=0;var it=Ct(fe,ie,pe,Ce);return no=null,it}catch(dt){if(dt===to||dt===Wc)throw dt;var Ht=yi(29,dt,null,fe.mode);return Ht.lanes=Ce,Ht.return=fe,Ht}finally{}}}var gs=jg(!0),Yg=jg(!1),Tr=!1;function Ld(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Od(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ar(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function wr(t,n,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Kt&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=Bc(t),Rg(t,null,r),n}return Fc(t,o,n,r),Bc(t)}function Ml(t,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,jt(t,r)}}function Pd(t,n){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,d=null;if(r=r.firstBaseUpdate,r!==null){do{var y={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};d===null?u=d=y:d=d.next=y,r=r.next}while(r!==null);d===null?u=d=n:d=d.next=n}else u=d=n;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=n:t.next=n,r.lastBaseUpdate=n}var zd=!1;function bl(){if(zd){var t=eo;if(t!==null)throw t}}function El(t,n,r,o){zd=!1;var u=t.updateQueue;Tr=!1;var d=u.firstBaseUpdate,y=u.lastBaseUpdate,U=u.shared.pending;if(U!==null){u.shared.pending=null;var W=U,de=W.next;W.next=null,y===null?d=de:y.next=de,y=W;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,U=Se.lastBaseUpdate,U!==y&&(U===null?Se.firstBaseUpdate=de:U.next=de,Se.lastBaseUpdate=W))}if(d!==null){var De=u.baseState;y=0,Se=de=W=null,U=d;do{var oe=U.lane&-536870913,ve=oe!==U.lane;if(ve?(Bt&oe)===oe:(o&oe)===oe){oe!==0&&oe===ds&&(zd=!0),Se!==null&&(Se=Se.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});e:{var We=t,at=U;oe=n;var Ct=r;switch(at.tag){case 1:if(We=at.payload,typeof We=="function"){De=We.call(Ct,De,oe);break e}De=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=at.payload,oe=typeof We=="function"?We.call(Ct,De,oe):We,oe==null)break e;De=O({},De,oe);break e;case 2:Tr=!0}}oe=U.callback,oe!==null&&(t.flags|=64,ve&&(t.flags|=8192),ve=u.callbacks,ve===null?u.callbacks=[oe]:ve.push(oe))}else ve={lane:oe,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Se===null?(de=Se=ve,W=De):Se=Se.next=ve,y|=oe;if(U=U.next,U===null){if(U=u.shared.pending,U===null)break;ve=U,U=ve.next,ve.next=null,u.lastBaseUpdate=ve,u.shared.pending=null}}while(!0);Se===null&&(W=De),u.baseState=W,u.firstBaseUpdate=de,u.lastBaseUpdate=Se,d===null&&(u.shared.lanes=0),Or|=y,t.lanes=y,t.memoizedState=De}}function qg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Wg(t,n){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)qg(r[t],n)}var Cr=xt(null),Jc=xt(0);function Zg(t,n){t=er,rt(Jc,t),rt(Cr,n),er=t|n.baseLanes}function Id(){rt(Jc,er),rt(Cr,Cr.current)}function Fd(){er=Jc.current,lt(Cr),lt(Jc)}var Wn=xt(null),ni=null;function Rr(t){var n=t.alternate;rt(Zn,Zn.current&1),rt(Wn,t),ni===null&&(n===null||Cr.current!==null||n.memoizedState!==null)&&(ni=t)}function Bd(t){rt(Zn,Zn.current),rt(Wn,t),ni===null&&(ni=t)}function Kg(t){t.tag===22?(rt(Zn,Zn.current),rt(Wn,t),ni===null&&(ni=t)):Dr()}function Dr(){rt(Zn,Zn.current),rt(Wn,Wn.current)}function Li(t){lt(Wn),ni===t&&(ni=null),lt(Zn)}var Zn=xt(0);function Tl(t,n){rt(Wn,Wn.current),rt(Zn,n)}function Hd(t){lt(Zn),lt(Wn),ni===t&&(ni=null)}function $c(t){for(var n=t;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||lp(r)||cp(r)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ka=0,wt=null,sn=null,Cn=null,eu=!1,io=!1,vs=!1,tu=0,Al=0,ao=null,lb=0;function yn(){throw Error(s(321))}function kd(t,n){if(n===null)return!1;for(var r=0;r<n.length&&r<t.length;r++)if(!Ui(t[r],n[r]))return!1;return!0}function Gd(t,n,r,o,u,d){return Ka=d,wt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,xe.H=t===null||t.memoizedState===null?Lv:Ov,vs=!1,d=r(o,u),vs=!1,io&&(d=Jg(n,r,o,u)),Qg(t),d}function Qg(t){xe.H=lu;var n=sn!==null&&sn.next!==null;if(Ka=0,Cn=sn=wt=null,eu=!1,Al=0,ao=null,n)throw Error(s(300));t===null||Rn||(t=t.dependencies,t!==null&&jc(t)&&(Rn=!0))}function Jg(t,n,r,o){wt=t;var u=0;do{if(io&&(ao=null),Al=0,io=!1,25<=u)throw Error(s(301));if(u+=1,Cn=sn=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}xe.H=gb,d=n(r,o)}while(io);return d}function cb(){var t=xe.H,n=t.useState()[0];return n=typeof n.then=="function"?wl(n):n,t=t.useState()[0],(sn!==null?sn.memoizedState:null)!==t&&(wt.flags|=1024),n}function Vd(){var t=tu!==0;return tu=0,t}function Xd(t,n,r){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~r}function jd(t){if(eu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}eu=!1}Ka=0,Cn=sn=wt=null,io=!1,Al=tu=0,ao=null}function ci(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?wt.memoizedState=Cn=t:Cn=Cn.next=t,Cn}function bn(){if(sn===null){var t=wt.alternate;t=t!==null?t.memoizedState:null}else t=sn.next;var n=Cn===null?wt.memoizedState:Cn.next;if(n!==null)Cn=n,sn=t;else{if(t===null)throw wt.alternate===null?Error(s(467)):Error(s(310));sn=t,t={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},Cn===null?wt.memoizedState=Cn=t:Cn=Cn.next=t}return Cn}function nu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wl(t){var n=Al;return Al+=1,ao===null&&(ao=[]),t=Gg(ao,t,n),n=wt,(Cn===null?n.memoizedState:Cn.next)===null&&(n=n.alternate,xe.H=n===null||n.memoizedState===null?Lv:Ov),t}function iu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return wl(t);if(t.$$typeof===ue)return;if(t.$$typeof===j)return qn(t)}throw Error(s(438,String(t)))}function Yd(t){var n=null,r=wt.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var o=wt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=nu(),wt.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(t),o=0;o<t;o++)r[o]=Be;return n.index++,r}function Qa(t,n){return typeof n=="function"?n(t):n}function au(t){var n=bn();return qd(n,sn,t)}function qd(t,n,r){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var y=u.next;u.next=d.next,d.next=y}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var U=y=null,W=null,de=n,Se=!1;do{var De=de.lane&-536870913;if(De!==de.lane?(Bt&De)===De:(Ka&De)===De){var oe=de.revertLane;if(oe===0)W!==null&&(W=W.next={lane:0,revertLane:0,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),De===ds&&(Se=!0);else if((Ka&oe)===oe){de=de.next,oe===ds&&(Se=!0);continue}else De={lane:0,revertLane:de.revertLane,gesture:null,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},W===null?(U=W=De,y=d):W=W.next=De,wt.lanes|=oe,Or|=oe;De=de.action,vs&&r(d,De),d=de.hasEagerState?de.eagerState:r(d,De)}else oe={lane:De,revertLane:de.revertLane,gesture:de.gesture,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null},W===null?(U=W=oe,y=d):W=W.next=oe,wt.lanes|=De,Or|=De;de=de.next}while(de!==null&&de!==n);if(W===null?y=d:W.next=U,!Ui(d,t.memoizedState)&&(Rn=!0,Se&&(r=eo,r!==null)))throw r;t.memoizedState=d,t.baseState=y,t.baseQueue=W,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Wd(t){var n=bn(),r=n.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,d=n.memoizedState;if(u!==null){r.pending=null;var y=u=u.next;do d=t(d,y.action),y=y.next;while(y!==u);Ui(d,n.memoizedState)||(Rn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),r.lastRenderedState=d}return[d,o]}function $g(t,n,r){var o=wt,u=bn(),d=Lt;if(d){if(r===void 0)throw Error(s(407));r=r()}else r=n();var y=!Ui((sn||u).memoizedState,r);if(y&&(u.memoizedState=r,Rn=!0),u=u.queue,Qd(nv.bind(null,o,u,t),[t]),t=u.getSnapshot!==n||y||Cn!==null&&(Cn.memoizedState.tag&1)!==0,ro(t?9:8,{destroy:void 0},tv.bind(null,o,u,r,n),null),t){if(o.flags|=2048,ln===null)throw Error(s(349));d||(Ka&127)!==0||ev(o,n,r)}return r}function ev(t,n,r){t.flags|=16384,t={getSnapshot:n,value:r},n=wt.updateQueue,n===null?(n=nu(),wt.updateQueue=n,n.stores=[t]):(r=n.stores,r===null?n.stores=[t]:r.push(t))}function tv(t,n,r,o){n.value=r,n.getSnapshot=o,iv(n)&&av(t)}function nv(t,n,r){return r(function(){iv(n)&&av(t)})}function iv(t){var n=t.getSnapshot;t=t.value;try{var r=n();return!Ui(t,r)}catch{return!0}}function av(t){var n=ss(t,2);n!==null&&Ei(n,t,2)}function Zd(t){var n=ci();if(typeof t=="function"){var r=t;if(t=r(),vs){Rt(!0);try{r()}finally{Rt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:t},n}function rv(t,n,r,o){return t.baseState=r,qd(t,sn,typeof o=="function"?o:Qa)}function ub(t,n,r,o,u){if(ou(t))throw Error(s(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};xe.T!==null?r(!0):d.isTransition=!1,o(d),r=n.pending,r===null?(d.next=n.pending=d,sv(n,d)):(d.next=r.next,n.pending=r.next=d)}}function sv(t,n){var r=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=xe.T,y={};y.types=d!==null?d.types:null,xe.T=y;try{var U=r(u,o),W=xe.S;W!==null&&W(y,U),ov(t,n,U)}catch(de){Kd(t,n,de)}finally{d!==null&&y.types!==null&&(d.types=y.types),xe.T=d}}else try{d=r(u,o),ov(t,n,d)}catch(de){Kd(t,n,de)}}function ov(t,n,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){lv(t,n,o)},function(o){return Kd(t,n,o)}):lv(t,n,r)}function lv(t,n,r){n.status="fulfilled",n.value=r,cv(n),t.state=r,n=t.pending,n!==null&&(r=n.next,r===n?t.pending=null:(r=r.next,n.next=r,sv(t,r)))}function Kd(t,n,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=r,cv(n),n=n.next;while(n!==o)}t.action=null}function cv(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function uv(t,n){return n}function fv(t,n){if(Lt){var r=ln.formState;if(r!==null){e:{var o=wt;if(Lt){if(un){t:{for(var u=un,d=Qi;u.nodeType!==8;){if(!d){u=null;break t}if(u=$i(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){un=$i(u.nextSibling),o=u.data==="F!";break e}}Mr(o)}o=!1}o&&(n=r[0])}}return r=ci(),r.memoizedState=r.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uv,lastRenderedState:n},r.queue=o,r=Dv.bind(null,wt,o),o.dispatch=r,o=Zd(!1),d=nh.bind(null,wt,!1,o.queue),o=ci(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,r=ub.bind(null,wt,u,d,r),u.dispatch=r,o.memoizedState=t,[n,r,!1]}function dv(t){var n=bn();return hv(n,sn,t)}function hv(t,n,r){if(n=qd(t,n,uv)[0],t=au(Qa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=wl(n)}catch(y){throw y===to?Wc:y}else o=n;n=bn();var u=n.queue,d=u.dispatch;return r!==n.memoizedState&&(wt.flags|=2048,ro(9,{destroy:void 0},fb.bind(null,u,r),null)),[o,d,t]}function fb(t,n){t.action=n}function pv(t){var n=bn(),r=sn;if(r!==null)return hv(n,r,t);bn(),n=n.memoizedState,r=bn();var o=r.queue.dispatch;return r.memoizedState=t,[n,o,!1]}function ro(t,n,r,o){return t={tag:t,create:r,deps:o,inst:n,next:null},n=wt.updateQueue,n===null&&(n=nu(),wt.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,n.lastEffect=t),t}function mv(){return bn().memoizedState}function ru(t,n,r,o){var u=ci();wt.flags|=t,u.memoizedState=ro(1|n,{destroy:void 0},r,o===void 0?null:o)}function su(t,n,r,o){var u=bn();o=o===void 0?null:o;var d=u.memoizedState.inst;sn!==null&&o!==null&&kd(o,sn.memoizedState.deps)?u.memoizedState=ro(n,d,r,o):(wt.flags|=t,u.memoizedState=ro(1|n,d,r,o))}function gv(t,n){ru(8390656,8,t,n)}function Qd(t,n){su(2048,8,t,n)}function db(t){wt.flags|=4;var n=wt.updateQueue;if(n===null)n=nu(),wt.updateQueue=n,n.events=[t];else{var r=n.events;r===null?n.events=[t]:r.push(t)}}function vv(t){var n=bn().memoizedState;return db({ref:n,nextImpl:t}),function(){if((Kt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function _v(t,n){return su(4,2,t,n)}function xv(t,n){return su(4,4,t,n)}function yv(t,n){if(typeof n=="function"){t=t();var r=n(t);return function(){typeof r=="function"?r():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Sv(t,n,r){r=r!=null?r.concat([t]):null,su(4,4,yv.bind(null,n,t),r)}function Jd(){}function Mv(t,n){var r=bn();n=n===void 0?null:n;var o=r.memoizedState;return n!==null&&kd(n,o[1])?o[0]:(r.memoizedState=[t,n],t)}function bv(t,n){var r=bn();n=n===void 0?null:n;var o=r.memoizedState;if(n!==null&&kd(n,o[1]))return o[0];if(o=t(),vs){Rt(!0);try{t()}finally{Rt(!1)}}return r.memoizedState=[o,n],o}function $d(t,n,r){return r===void 0||(Ka&1073741824)!==0&&(Bt&261930)===0?t.memoizedState=n:(t.memoizedState=r,t=L_(),wt.lanes|=t,Or|=t,r)}function Ev(t,n,r,o){return Ui(r,n)?r:Cr.current!==null?(t=$d(t,r,o),Ui(t,n)||(Rn=!0),t):(Ka&106)===0||(Ka&1073741824)!==0&&(Bt&261930)===0?(Rn=!0,t.memoizedState=r):(t=L_(),wt.lanes|=t,Or|=t,n)}function Tv(t,n,r,o,u){var d=we.p;we.p=d!==0&&8>d?d:8;var y=xe.T,U={};U.types=y!==null?y.types:null,xe.T=U,nh(t,!1,n,r);try{var W=u(),de=xe.S;if(de!==null&&de(U,W),W!==null&&typeof W=="object"&&typeof W.then=="function"){var Se=ob(W,o);Cl(t,n,Se,Ii(t))}else Cl(t,n,o,Ii(t))}catch(De){Cl(t,n,{then:function(){},status:"rejected",reason:De},Ii())}finally{we.p=d,y!==null&&U.types!==null&&(y.types=U.types),xe.T=y}}function hb(){}function eh(t,n,r,o){if(t.tag!==5)throw Error(s(476));var u=Av(t).queue;Tv(t,u,n,ct,r===null?hb:function(){return wv(t),r(o)})}function Av(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ct,baseState:ct,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:ct},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:r},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function wv(t){var n=Av(t);n.next===null&&(n=t.alternate.memoizedState),Cl(t,n.next.queue,{},Ii())}function th(){return qn(To)}function Cv(){return bn().memoizedState}function Rv(){return bn().memoizedState}function pb(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var r=Ii();t=Ar(r);var o=wr(n,t,r);o!==null&&(Ei(o,n,r),Ml(o,n,r)),n={cache:Rd()},t.payload=n;return}n=n.return}}function mb(t,n,r){var o=Ii();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ou(t)?Nv(n,r):(r=yd(t,n,r,o),r!==null&&(Ei(r,t,o),Uv(r,n,o)))}function Dv(t,n,r){var o=Ii();Cl(t,n,r,o)}function Cl(t,n,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(ou(t))Nv(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var y=n.lastRenderedState,U=d(y,r);if(u.hasEagerState=!0,u.eagerState=U,Ui(U,y))return Fc(t,n,u,0),ln===null&&Ic(),!1}catch{}finally{}if(r=yd(t,n,u,o),r!==null)return Ei(r,t,o),Uv(r,n,o),!0}return!1}function nh(t,n,r,o){if(o={lane:2,revertLane:Yh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},ou(t)){if(n)throw Error(s(479))}else n=yd(t,r,o,2),n!==null&&Ei(n,t,2)}function ou(t){var n=t.alternate;return t===wt||n!==null&&n===wt}function Nv(t,n){io=eu=!0;var r=t.pending;r===null?n.next=n:(n.next=r.next,r.next=n),t.pending=n}function Uv(t,n,r){if((r&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,r|=o,n.lanes=r,jt(t,r)}}var lu={readContext:qn,use:iu,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useLayoutEffect:yn,useInsertionEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useSyncExternalStore:yn,useId:yn,useHostTransitionStatus:yn,useFormState:yn,useActionState:yn,useOptimistic:yn,useMemoCache:yn,useCacheRefresh:yn,useEffectEvent:yn},Lv={readContext:qn,use:iu,useCallback:function(t,n){return ci().memoizedState=[t,n===void 0?null:n],t},useContext:qn,useEffect:gv,useImperativeHandle:function(t,n,r){r=r!=null?r.concat([t]):null,ru(4194308,4,yv.bind(null,n,t),r)},useLayoutEffect:function(t,n){return ru(4194308,4,t,n)},useInsertionEffect:function(t,n){ru(4,2,t,n)},useMemo:function(t,n){var r=ci();n=n===void 0?null:n;var o=t();if(vs){Rt(!0);try{t()}finally{Rt(!1)}}return r.memoizedState=[o,n],o},useReducer:function(t,n,r){var o=ci();if(r!==void 0){var u=r(n);if(vs){Rt(!0);try{r(n)}finally{Rt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=mb.bind(null,wt,t),[o.memoizedState,t]},useRef:function(t){var n=ci();return t={current:t},n.memoizedState=t},useState:function(t){t=Zd(t);var n=t.queue,r=Dv.bind(null,wt,n);return n.dispatch=r,[t.memoizedState,r]},useDebugValue:Jd,useDeferredValue:function(t,n){var r=ci();return $d(r,t,n)},useTransition:function(){var t=Zd(!1);return t=Tv.bind(null,wt,t.queue,!0,!1),ci().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,r){var o=wt,u=ci();if(Lt){if(r===void 0)throw Error(s(407));r=r()}else{if(r=n(),ln===null)throw Error(s(349));(Bt&127)!==0||ev(o,n,r)}u.memoizedState=r;var d={value:r,getSnapshot:n};return u.queue=d,gv(nv.bind(null,o,d,t),[t]),o.flags|=2048,ro(9,{destroy:void 0},tv.bind(null,o,d,r,n),null),r},useId:function(){var t=ci(),n=ln.identifierPrefix;if(Lt){var r=Ea,o=ba;r=(o&~(1<<32-St(o)-1)).toString(32)+r,n="_"+n+"R_"+r,r=tu++,0<r&&(n+="H"+r.toString(32)),n+="_"}else r=lb++,n="_"+n+"r_"+r.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:th,useFormState:fv,useActionState:fv,useOptimistic:function(t){var n=ci();n.memoizedState=n.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=nh.bind(null,wt,!0,r),r.dispatch=n,[t,n]},useMemoCache:Yd,useCacheRefresh:function(){return ci().memoizedState=pb.bind(null,wt)},useEffectEvent:function(t){var n=ci(),r={impl:t};return n.memoizedState=r,function(){if((Kt&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},Ov={readContext:qn,use:iu,useCallback:Mv,useContext:qn,useEffect:Qd,useImperativeHandle:Sv,useInsertionEffect:_v,useLayoutEffect:xv,useMemo:bv,useReducer:au,useRef:mv,useState:function(){return au(Qa)},useDebugValue:Jd,useDeferredValue:function(t,n){var r=bn();return Ev(r,sn.memoizedState,t,n)},useTransition:function(){var t=au(Qa)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:wl(t),n]},useSyncExternalStore:$g,useId:Cv,useHostTransitionStatus:th,useFormState:dv,useActionState:dv,useOptimistic:function(t,n){var r=bn();return rv(r,sn,t,n)},useMemoCache:Yd,useCacheRefresh:Rv,useEffectEvent:vv},gb={readContext:qn,use:iu,useCallback:Mv,useContext:qn,useEffect:Qd,useImperativeHandle:Sv,useInsertionEffect:_v,useLayoutEffect:xv,useMemo:bv,useReducer:Wd,useRef:mv,useState:function(){return Wd(Qa)},useDebugValue:Jd,useDeferredValue:function(t,n){var r=bn();return sn===null?$d(r,t,n):Ev(r,sn.memoizedState,t,n)},useTransition:function(){var t=Wd(Qa)[0],n=bn().memoizedState;return[typeof t=="boolean"?t:wl(t),n]},useSyncExternalStore:$g,useId:Cv,useHostTransitionStatus:th,useFormState:pv,useActionState:pv,useOptimistic:function(t,n){var r=bn();return sn!==null?rv(r,sn,t,n):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:Yd,useCacheRefresh:Rv,useEffectEvent:vv};function ih(t,n,r,o){n=t.memoizedState,r=r(o,n),r=r==null?n:O({},n,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var ah={enqueueSetState:function(t,n,r){t=t._reactInternals;var o=Ii(),u=Ar(o);u.payload=n,r!=null&&(u.callback=r),n=wr(t,u,o),n!==null&&(Ei(n,t,o),Ml(n,t,o))},enqueueReplaceState:function(t,n,r){t=t._reactInternals;var o=Ii(),u=Ar(o);u.tag=1,u.payload=n,r!=null&&(u.callback=r),n=wr(t,u,o),n!==null&&(Ei(n,t,o),Ml(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var r=Ii(),o=Ar(r);o.tag=2,n!=null&&(o.callback=n),n=wr(t,o,r),n!==null&&(Ei(n,t,r),Ml(n,t,r))}};function Pv(t,n,r,o,u,d,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,y):n.prototype&&n.prototype.isPureReactComponent?!pl(r,o)||!pl(u,d):!0}function zv(t,n,r,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(r,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(r,o),n.state!==t&&ah.enqueueReplaceState(n,n.state,null)}function _s(t,n){var r=n;if("ref"in n){r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}if(t=t.defaultProps){r===n&&(r=O({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function Iv(t){zc(t)}function Fv(t){console.error(t)}function Bv(t){zc(t)}function cu(t,n){try{var r=t.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Hv(t,n,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function rh(t,n,r){return r=Ar(r),r.tag=3,r.payload={element:null},r.callback=function(){cu(t,n)},r}function kv(t){return t=Ar(t),t.tag=3,t}function Gv(t,n,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){Hv(n,r,o)}}var y=r.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Hv(n,r,o),typeof u!="function"&&(Pr===null?Pr=new Set([this]):Pr.add(this));var U=o.stack;this.componentDidCatch(o.value,{componentStack:U!==null?U:""})})}function vb(t,n,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=r.alternate,n!==null&&us(n,r,u,!0),r=Wn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return ni===null?Du():r.alternate===null&&Sn===0&&(Sn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===Zc?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([o]):n.add(o),Vh(t,o,u)),!1;case 22:return r.flags|=65536,o===Zc?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([o]):r.add(o)),Vh(t,o,u)),!1}throw Error(s(435,r.tag))}return Vh(t,o,u),Du(),!1}if(Lt)return n=Wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Td&&(t=Error(s(422),{cause:o}),vl(Wi(t,r)))):(o!==Td&&(n=Error(s(423),{cause:o}),vl(Wi(n,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Wi(o,r),u=rh(t.stateNode,o,u),Pd(t,u),Sn!==4&&(Sn=2)),!1;var d=Error(s(520),{cause:o});if(d=Wi(d,r),zl===null?zl=[d]:zl.push(d),Sn!==4&&(Sn=2),n===null)return!0;o=Wi(o,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=rh(r.stateNode,o,t),Pd(r,t),!1;case 1:if(n=r.type,d=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Pr===null||!Pr.has(d))))return r.flags|=65536,u&=-u,r.lanes|=u,u=kv(u),Gv(u,t,r,o),Pd(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var sh=Error(s(461)),Rn=!1;function On(t,n,r,o){n.child=t===null?Yg(n,null,r,o):gs(n,t.child,r,o)}function Vv(t,n,r,o,u){r=r.render;var d=n.ref;if("ref"in o){var y={};for(var U in o)U!=="ref"&&(y[U]=o[U])}else y=o;return fs(n),o=Gd(t,n,r,y,d,u),U=Vd(),t!==null&&!Rn?(Xd(t,n,u),Ja(t,n,u)):(Lt&&U&&Gc(n),n.flags|=1,On(t,n,o,u),n.child)}function Xv(t,n,r,o,u){if(t===null){var d=r.type;return typeof d=="function"&&!Sd(d)&&d.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=d,jv(t,n,d,o,u)):(t=Hc(r.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!ph(t,u)){var y=d.memoizedProps;if(r=r.compare,r=r!==null?r:pl,r(y,o)&&t.ref===n.ref)return Ja(t,n,u)}return n.flags|=1,t=Ya(d,o),t.ref=n.ref,t.return=n,n.child=t}function jv(t,n,r,o,u){if(t!==null){var d=t.memoizedProps;if(pl(d,o)&&t.ref===n.ref)if(Rn=!1,n.pendingProps=o=d,ph(t,u))(t.flags&131072)!==0&&(Rn=!0);else return n.lanes=t.lanes,Ja(t,n,u)}return oh(t,n,r,o,u)}function Yv(t,n,r,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|r:r,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return qv(t,n,d,r,o)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&qc(n,d!==null?d.cachePool:null),d!==null?Zg(n,d):Id(),Kg(n);else return o=n.lanes=536870912,qv(t,n,d!==null?d.baseLanes|r:r,r,o)}else d!==null?(qc(n,d.cachePool),Zg(n,d),Dr(),n.memoizedState=null):(t!==null&&qc(n,null),Id(),Dr());return On(t,n,u,r),n.child}function Rl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function qv(t,n,r,o,u){var d=Nd();return d=d===null?null:{parent:wn._currentValue,pool:d},n.memoizedState={baseLanes:r,cachePool:d},t!==null&&qc(n,null),Id(),Kg(n),t!==null&&us(t,n,o,!0),n.childLanes=u,null}function uu(t,n){return n=fu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Wv(t,n,r){return gs(n,t.child,null,r),t=uu(n,n.pendingProps),t.flags|=2,Li(n),n.memoizedState=null,t}function _b(t,n,r){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Lt){if(o.mode==="hidden")return t=uu(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Rl(null,t);if(Bd(n),(t=un)?(t=yx(t,Qi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:yr!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=Ng(t),r.return=n,n.child=r,Bn=n,un=null)):t=null,t===null)throw Mr(n);return n.lanes=536870912,null}return uu(n,o)}var d=t.memoizedState;if(d!==null){var y=d.dehydrated;if(Bd(n),u)if(n.flags&256)n.flags&=-257,n=Wv(t,n,r);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Rn||us(t,n,r,!1),u=(r&t.childLanes)!==0,Rn||u){if(Cr.current===null){if(o=ln,o!==null&&(y=mr(o,r),y!==0&&y!==d.retryLane))throw d.retryLane=y,ss(t,y),Ei(o,t,y),sh;Du()}n=Wv(t,n,r)}else t=d.treeContext,un=$i(y.nextSibling),Bn=n,Lt=!0,Sr=null,Qi=!1,t!==null&&Og(n,t),n=uu(n,o),n.flags|=134221824;return n}return t=Ya(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function so(t,n){var r=n.ref;if(r===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(t===null||t.ref!==r)&&(n.flags|=4194816)}}function oh(t,n,r,o,u){return fs(n),r=Gd(t,n,r,o,void 0,u),o=Vd(),t!==null&&!Rn?(Xd(t,n,u),Ja(t,n,u)):(Lt&&o&&Gc(n),n.flags|=1,On(t,n,r,u),n.child)}function Zv(t,n,r,o,u,d){return fs(n),n.updateQueue=null,r=Jg(n,o,r,u),Qg(t),o=Vd(),t!==null&&!Rn?(Xd(t,n,d),Ja(t,n,d)):(Lt&&o&&Gc(n),n.flags|=1,On(t,n,r,d),n.child)}function Kv(t,n,r,o,u){if(fs(n),n.stateNode===null){var d=Ks,y=r.contextType;typeof y=="object"&&y!==null&&(d=qn(y)),d=new r(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=ah,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Ld(n),y=r.contextType,d.context=typeof y=="object"&&y!==null?qn(y):Ks,d.state=n.memoizedState,y=r.getDerivedStateFromProps,typeof y=="function"&&(ih(n,r,y,o),d.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&ah.enqueueReplaceState(d,d.state,null),El(n,o,d,u),bl(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var U=n.memoizedProps,W=_s(r,U);d.props=W;var de=d.context,Se=r.contextType;y=Ks,typeof Se=="object"&&Se!==null&&(y=qn(Se));var De=r.getDerivedStateFromProps;Se=typeof De=="function"||typeof d.getSnapshotBeforeUpdate=="function",U=n.pendingProps!==U,Se||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(U||de!==y)&&zv(n,d,o,y),Tr=!1;var oe=n.memoizedState;d.state=oe,El(n,o,d,u),bl(),de=n.memoizedState,U||oe!==de||Tr?(typeof De=="function"&&(ih(n,r,De,o),de=n.memoizedState),(W=Tr||Pv(n,r,W,o,oe,de,y))?(Se||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=de),d.props=o,d.state=de,d.context=y,o=W):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Od(t,n),y=n.memoizedProps,Se=_s(r,y),d.props=Se,De=n.pendingProps,oe=d.context,de=r.contextType,W=Ks,typeof de=="object"&&de!==null&&(W=qn(de)),U=r.getDerivedStateFromProps,(de=typeof U=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==De||oe!==W)&&zv(n,d,o,W),Tr=!1,oe=n.memoizedState,d.state=oe,El(n,o,d,u),bl();var ve=n.memoizedState;y!==De||oe!==ve||Tr||t!==null&&t.dependencies!==null&&jc(t.dependencies)?(typeof U=="function"&&(ih(n,r,U,o),ve=n.memoizedState),(Se=Tr||Pv(n,r,Se,o,oe,ve,W)||t!==null&&t.dependencies!==null&&jc(t.dependencies))?(de||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ve,W),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ve,W)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ve),d.props=o,d.state=ve,d.context=W,o=Se):(typeof d.componentDidUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&oe===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,so(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=gs(n,t.child,null,u),n.child=gs(n,null,r,u)):On(t,n,r,u),n.memoizedState=d.state,t=n.child):t=Ja(t,n,u),t}function Qv(t,n,r,o){return ls(),n.flags|=256,On(t,n,r,o),n.child}var lh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ch(t){return{baseLanes:t,cachePool:Hg()}}function uh(t,n,r){return t=t!==null?t.childLanes&~r:0,n&&(t|=zi),t}function Jv(t,n,r){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,y;if((y=d)||(y=t!==null&&t.memoizedState===null?!1:(Zn.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(Lt){if(u?Rr(n):Dr(),(t=un)?(t=yx(t,Qi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:yr!==null?{id:ba,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},r=Ng(t),r.return=n,n.child=r,Bn=n,un=null)):t=null,t===null)throw Mr(n);return cp(t)?n.lanes=32:n.lanes=536870912,null}return d=o.children,o=o.fallback,u?(Dr(),u=n.mode,d=fu({mode:"hidden",children:d},u),o=os(o,u,r,null),d.return=n,o.return=n,d.sibling=o,n.child=d,o=n.child,o.memoizedState=ch(r),o.childLanes=uh(t,y,r),n.memoizedState=lh,Rl(null,o)):(Rr(n),fh(n,d))}var U=t.memoizedState;if(U!==null){var W=U.dehydrated;if(W!==null)return xb(t,n,d,y,o,W,U,r)}return u?(Dr(),u=o.fallback,d=n.mode,U=t.child,W=U.sibling,o=Ya(U,{mode:"hidden",children:o.children}),o.subtreeFlags=U.subtreeFlags&1206910976,W!==null?u=Ya(W,u):(u=os(u,d,r,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,Rl(null,o),o=n.child,u=t.child.memoizedState,u===null?u=ch(r):(d=u.cachePool,d!==null?(U=wn._currentValue,d=d.parent!==U?{parent:U,pool:U}:d):d=Hg(),u={baseLanes:u.baseLanes|r,cachePool:d}),o.memoizedState=u,o.childLanes=uh(t,y,r),n.memoizedState=lh,Rl(t.child,o)):(Rr(n),r=t.child,t=r.sibling,r=Ya(r,{mode:"visible",children:o.children}),r.return=n,r.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=r,n.memoizedState=null,r)}function fh(t,n){return n=fu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function fu(t,n){return t=yi(22,t,null,n),t.lanes=0,t}function du(t,n,r){return gs(n,t.child,null,r),t=fh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xb(t,n,r,o,u,d,y,U){if(r)return n.flags&256?(Rr(n),n.flags&=-257,du(t,n,U)):n.memoizedState!==null?(Dr(),n.child=t.child,n.flags|=128,null):(Dr(),d=u.fallback,y=n.mode,u=fu({mode:"visible",children:u.children},y),d=os(d,y,U,null),d.flags|=2,u.return=n,d.return=n,u.sibling=d,n.child=u,gs(n,t.child,null,U),u=n.child,u.memoizedState=ch(U),u.childLanes=uh(t,o,U),n.memoizedState=lh,Rl(null,u));if(Rr(n),cp(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var W=o.dgst;return o=W,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,vl({value:u,source:null,stack:null})),du(t,n,U)}if(Rn||us(t,n,U,!1),o=(U&t.childLanes)!==0,Rn||o){if(Cr.current!==null)return du(t,n,U);if(o=ln,o!==null&&(u=mr(o,U),u!==0&&u!==y.retryLane))throw y.retryLane=u,ss(t,u),Ei(o,t,u),sh;return lp(d)||Du(),du(t,n,U)}return lp(d)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,un=$i(d.nextSibling),Bn=n,Lt=!0,Sr=null,Qi=!1,t!==null&&Og(n,t),n=fh(n,u.children),n.flags|=134221824,n)}function $v(t,n,r){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Xc(t.return,n,r)}function e_(t){for(var n=null;t!==null;){var r=t.alternate;r!==null&&$c(r)===null&&(n=t),t=t.sibling}return n}function hu(t,n,r,o,u,d){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:d}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=r,y.tailMode=u,y.treeForkCount=d)}function dh(t){var n=t.child;for(t.child=null;n!==null;){var r=n.sibling;n.sibling=t.child,t.child=n,n=r}}function hh(t,n,r){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var y=Zn.current;if(n.flags&128)return Tl(n,y),null;var U=(y&2)!==0;if(U?(y=y&1|2,n.flags|=128):y&=1,Tl(n,y),u==="backwards"&&t!==null?(dh(t),On(t,n,o,r),dh(t)):On(t,n,o,r),o=Lt?gl:0,!U&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$v(t,r,n);else if(t.tag===19)$v(t,r,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=e_(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null,dh(n)),hu(n,!0,u,null,d,o);break;case"unstable_legacy-backwards":for(r=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&$c(t)===null){n.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}hu(n,!0,r,null,d,o);break;case"together":hu(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:r=e_(n.child),r===null?(u=n.child,n.child=null):(u=r.sibling,r.sibling=null),hu(n,!1,u,r,d,o)}return n.child}function t_(t,n,r){var o=n.pendingProps;return br(n,n.type,o.value),On(t,n,o.children,r),n.child}function Ja(t,n,r){if(t!==null&&(n.dependencies=t.dependencies),Or|=n.lanes,(r&n.childLanes)===0)if(t!==null){if(us(t,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,r=Ya(t,t.pendingProps),n.child=r,r.return=n;t.sibling!==null;)t=t.sibling,r=r.sibling=Ya(t,t.pendingProps),r.return=n;r.sibling=null}return n.child}function ph(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jc(t)))}function yb(t,n,r){switch(n.tag){case 3:q(n,n.stateNode.containerInfo),br(n,wn,t.memoizedState.cache),ls();break;case 27:case 5:st(n);break;case 4:q(n,n.stateNode.containerInfo);break;case 10:br(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Bd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Rr(n),n.flags|=128,null;o=us(t,n,r,!1);var u=n.child.childLanes;return o||(r&u)!==0?Jv(t,n,r):(Rr(n),t=Ja(t,n,r),t!==null?t.sibling:null)}Rr(n);break;case 19:if(n.flags&128)return hh(t,n,r);if(u=(t.flags&128)!==0,o=(r&n.childLanes)!==0,o||(us(t,n,r,!1),o=(r&n.childLanes)!==0),u){if(o)return hh(t,n,r);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Tl(n,Zn.current),o)break;return null;case 22:return n.lanes=0,Yv(t,n,r,n.pendingProps);case 24:br(n,wn,t.memoizedState.cache)}return Ja(t,n,r)}function n_(t,n,r){if(t!==null)if(t.memoizedProps!==n.pendingProps)Rn=!0;else{if(!ph(t,r)&&(n.flags&128)===0)return Rn=!1,yb(t,n,r);Rn=(t.flags&131072)!==0}else Rn=!1,Lt&&(n.flags&1048576)!==0&&Lg(n,gl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=ps(n.elementType),n.type=t,typeof t=="function")Sd(t)?(o=_s(t,o),n.tag=1,n=Kv(null,n,t,o,r)):(n.tag=0,n=oh(null,n,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===N){n.tag=11,n=Vv(null,n,t,o,r);break e}else if(u===ee){n.tag=14,n=Xv(null,n,t,o,r);break e}else if(u===j){n.tag=10,n.type=t,n=t_(null,n,r);break e}}throw n=Te(t)||t,Error(s(306,n,""))}}return n;case 0:return oh(t,n,n.type,n.pendingProps,r);case 1:return o=n.type,u=_s(o,n.pendingProps),Kv(t,n,o,u,r);case 3:e:{if(q(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Od(t,n),El(n,o,null,r);var y=n.memoizedState;if(o=y.cache,br(n,wn,o),o!==d.cache&&Cd(n,[wn],r,!0),bl(),o=y.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=Qv(t,n,o,r);break e}else if(o!==u){u=Wi(Error(s(424)),n),vl(u),n=Qv(t,n,o,r);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(un=$i(t.firstChild),Bn=n,Lt=!0,Sr=null,Qi=!0,r=Yg(n,null,o,r),n.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(ls(),o===u){n=Ja(t,n,r);break e}On(t,n,o,r)}n=n.child}return n;case 26:return so(t,n),t===null?(r=wx(n.type,null,n.pendingProps,null))?n.memoizedState=r:Lt||(n.stateNode=sx(n.type,n.pendingProps,Xe.current,n)):n.memoizedState=wx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return st(n),t===null&&Lt&&(o=n.stateNode=bx(n.type,n.pendingProps,Xe.current),Bn=n,Qi=!0,u=un,Fr(n.type)?(up=u,un=$i(o.firstChild)):un=u),On(t,n,n.pendingProps.children,r),so(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Lt&&((u=o=un)&&(o=pE(o,n.type,n.pendingProps,Qi),o!==null?(n.stateNode=o,Bn=n,un=$i(o.firstChild),Qi=!1,u=!0):u=!1),u||Mr(n)),st(n),u=n.type,d=n.pendingProps,y=t!==null?t.memoizedProps:null,o=d.children,tp(u,d)?o=null:y!==null&&tp(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Gd(t,n,cb,null,null,r),To._currentValue=u),so(t,n),On(t,n,o,r),n.child;case 6:return t===null&&Lt&&((t=r=un)&&(r=mE(r,n.pendingProps,Qi),r!==null?(n.stateNode=r,Bn=n,un=null,t=!0):t=!1),t||Mr(n)),null;case 13:return Jv(t,n,r);case 4:return q(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=gs(n,null,o,r):On(t,n,o,r),n.child;case 11:return Vv(t,n,n.type,n.pendingProps,r);case 7:return o=n.pendingProps,so(t,n),On(t,n,o,r),n.child;case 8:return On(t,n,n.pendingProps.children,r),n.child;case 12:return On(t,n,n.pendingProps.children,r),n.child;case 10:return t_(t,n,r);case 9:return u=n.type._context,o=n.pendingProps.children,fs(n),u=qn(u),o=o(u),n.flags|=1,On(t,n,o,r),n.child;case 14:return Xv(t,n,n.type,n.pendingProps,r);case 15:return jv(t,n,n.type,n.pendingProps,r);case 19:return hh(t,n,r);case 31:return _b(t,n,r);case 22:return Yv(t,n,r,n.pendingProps);case 24:return fs(n),o=qn(wn),t===null?(u=Nd(),u===null&&(u=ln,d=Rd(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=r),u=d),n.memoizedState={parent:o,cache:u},Ld(n),br(n,wn,u)):((t.lanes&r)!==0&&(Od(t,n),El(n,null,null,r),bl()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),br(n,wn,o)):(o=d.cache,br(n,wn,o),o!==u.cache&&Cd(n,[wn],r,!0))),On(t,n,n.pendingProps.children,r),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Lt&&Gc(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:so(t,n),On(t,n,o.children,r),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function $a(t){t.flags|=4}function mh(t,n,r,o,u){var d;if((d=(t.mode&32)!==0)&&(d=r===null?Nx(n,o):Nx(n,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),d){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(I_())t.flags|=8192;else throw ms=Zc,Ud}else t.flags&=-16777217}function i_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Ux(n))if(I_())t.flags|=8192;else throw ms=Zc,Ud}function pu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?ji():536870912,t.lanes|=n,fo|=n)}function Dl(t,n){if(!Lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t.tail=null:r.sibling=null}}function fn(t){var n=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(n)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,n}function Sb(t,n,r){var o=n.pendingProps;switch(Ed(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(n),null;case 1:return fn(n),null;case 3:return r=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Za(wn),ut(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&($s(n)?$a(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ad())),fn(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?($a(n),d!==null?(fn(n),i_(n,d)):(fn(n),mh(n,u,null,o,r))):d?d!==t.memoizedState?($a(n),fn(n),i_(n,d)):(fn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&$a(n),fn(n),mh(n,u,t,o,r)),null;case 27:if(H(n),r=Xe.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&$a(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}t=Nt.current,$s(n)?Pg(n):(t=bx(u,o,r),n.stateNode=t,$a(n))}return fn(n),n.subtreeFlags&=-33554433,null;case 5:if(H(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&$a(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return fn(n),n.subtreeFlags&=-33554433,null}if(d=Nt.current,$s(n))Pg(n);else{var y=kl(Xe.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?y.createElement(u,{is:o.is}):y.createElement(u)}}d[D]=n,d[te]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=d;e:switch(Qn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&$a(n)}}return fn(n),n.subtreeFlags&=-33554433,mh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,r),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&$a(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Xe.current,$s(n)){if(t=n.stateNode,r=n.memoizedProps,o=null,u=Bn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[D]=n,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||nx(t.nodeValue,r)),t||Mr(n,!0)}else t=kl(t).createTextNode(o),t[D]=n,n.stateNode=t}return fn(n),null;case 31:if(r=n.memoizedState,t===null||t.memoizedState!==null){if(o=$s(n),r!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[D]=n}else ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),t=!1}else r=Ad(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return n.flags&256?(Li(n),n):(Li(n),null);if((n.flags&128)!==0)throw Error(s(558))}return fn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=$s(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[D]=n}else ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;fn(n),u=!1}else u=Ad(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Li(n),n):(Li(n),null)}return Li(n),(n.flags&128)!==0?(n.lanes=r,n):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),r!==t&&r&&(n.child.flags|=8192),pu(n,n.updateQueue),fn(n),null);case 4:return ut(),t===null&&Kh(n.stateNode.containerInfo),n.flags|=67108864,fn(n),null;case 10:return Za(n.type),fn(n),null;case 19:if(Hd(n),o=n.memoizedState,o===null)return fn(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)Dl(o,!1);else{if(Sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=$c(t),d!==null){for(n.flags|=128,Dl(o,!1),t=d.updateQueue,n.updateQueue=t,pu(n,t),n.subtreeFlags=0,t=r,r=n.child;r!==null;)Dg(r,t),r=r.sibling;return Tl(n,Zn.current&1|2),Lt&&qa(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&qe()>Au&&(n.flags|=128,u=!0,Dl(o,!1),n.lanes=4194304)}else{if(!u)if(t=$c(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,pu(n,t),Dl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!d.alternate&&!Lt)return fn(n),null}else 2*qe()-o.renderingStartTime>Au&&r!==536870912&&(n.flags|=128,u=!0,Dl(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=qe(),t.sibling=null,d=Zn.current,d=u?d&1|2:d&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||Lt?Tl(n,d):(r=d,rt(Wn,n),rt(Zn,r),ni===null&&(ni=n)),Lt&&qa(n,o.treeForkCount),t}return fn(n),null;case 22:case 23:return Li(n),Fd(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(r&536870912)!==0&&(n.flags&128)===0&&(fn(n),n.subtreeFlags&6&&(n.flags|=8192)):fn(n),r=n.updateQueue,r!==null&&pu(n,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==r&&(n.flags|=2048),t!==null&&lt(hs),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Za(wn),fn(n),null;case 25:return null;case 30:return n.flags|=33554432,fn(n),null}throw Error(s(156,n.tag))}function Mb(t,n){switch(Ed(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Za(wn),ut(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return H(n),null;case 31:if(n.memoizedState!==null){if(Li(n),n.alternate===null)throw Error(s(340));ls()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Li(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ls()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Hd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return ut(),null;case 10:return Za(n.type),null;case 22:case 23:return Li(n),Fd(),t!==null&&lt(hs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Za(wn),null;case 25:return null;default:return null}}function a_(t,n){switch(Ed(n),n.tag){case 3:Za(wn),ut();break;case 26:case 27:case 5:H(n);break;case 4:ut();break;case 31:n.memoizedState!==null&&Li(n);break;case 13:Li(n);break;case 19:Hd(n);break;case 10:Za(n.type);break;case 22:case 23:Li(n),Fd(),t!==null&&lt(hs);break;case 24:Za(wn)}}function Nl(t,n){try{var r=n.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var d=r.create,y=r.inst;o=d(),y.destroy=o}r=r.next}while(r!==u)}}catch(U){en(n,n.return,U)}}function Nr(t,n,r){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var y=o.inst,U=y.destroy;if(U!==void 0){y.destroy=void 0,u=n;var W=r,de=U;try{de()}catch(Se){en(u,W,Se)}}}o=o.next}while(o!==d)}}catch(Se){en(n,n.return,Se)}}function r_(t){var n=t.updateQueue;if(n!==null){var r=t.stateNode;try{Wg(n,r)}catch(o){en(t,t.return,o)}}}function s_(t,n,r){r.props=_s(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){en(t,n,o)}}function Ta(t,n){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,d=Xa(t.memoizedProps,u);(u.ref===null||u.ref.name!==d)&&(u.ref=hx(d)),o=u.ref;break;case 7:if(t.stateNode===null){var y=new Fi(t);m(t.child,!1,dE,y,void 0,void 0),t.stateNode=y}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(U){en(t,n,U)}}function Kn(t,n){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){en(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){en(t,n,u)}else r.current=null}function mu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var r=0;r<n.length;r++)xx(t.stateNode,n[r])}function o_(t){for(var n=t.return;n!==null&&(vh(n)&&xx(t.stateNode,n.stateNode),!gh(n));)n=n.return}function Ul(t){for(var n=t.return;n!==null&&(vh(n)&&hE(t.stateNode,n.stateNode),!gh(n));)n=n.return}function gh(t){return t.tag===5||t.tag===3||t.tag===27}function vh(t){return t&&t.tag===7&&t.stateNode!==null}function _h(t){var n=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){en(t,t.return,u)}}function xh(t,n,r){try{var o=t.stateNode;Wb(o,t.type,r,n),o[te]=n}catch(u){en(t,t.return,u)}}function l_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Fr(t.type)||t.tag===4}function yh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||l_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Fr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Sh(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,n):(n=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,n.appendChild(u),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=Ma)),mu(t,o),Ut=!0;else if(u!==4&&(u===27&&(mu(t,o),o=null,Fr(t.type)&&(r=t.stateNode,n=null)),t=t.child,t!==null))for(Sh(t,n,r,o),t=t.sibling;t!==null;)Sh(t,n,r,o),t=t.sibling}function gu(t,n,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?r.insertBefore(u,n):r.appendChild(u),mu(t,o),Ut=!0;else if(u!==4&&(u===27&&(mu(t,o),o=null,Fr(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(gu(t,n,r,o),t=t.sibling;t!==null;)gu(t,n,r,o),t=t.sibling}function c_(t){var n=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Qn(n,o,r),n[D]=t,n[te]=r}catch(d){en(t,t.return,d)}}var vu=!1,Oi=null;function u_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}var Aa=null;function f_(){var t=Aa;return Aa=null,t}var Si=0;function oo(t,n,r,o,u){return Si=0,d_(t.child,n,r,o,u)}function d_(t,n,r,o,u){for(var d=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(o!==null){var U=ap(y);o.push(U),U.view&&(d=!0)}else d||ap(y).view&&(d=!0);vu=!0,fx(y,Si===0?n:n+"_"+Si,r),Si++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||d_(t.child,n,r,o,u)&&(d=!0));t=t.sibling}return d}function wa(t,n){for(;t!==null;)t.tag===5?dx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||wa(t.child,n)),t=t.sibling}function _u(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(_u(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var r=n.name;n=ja(n.default,n.share),n!=="none"&&(oo(t,r,n,null,!1)||wa(t.child,!1))}t=t.sibling}}function Mh(t,n){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=Xa(o,r),d=ja(o.default,r.paired?o.share:o.enter);d!=="none"?oo(t,u,d,null,!1)?(_u(t),r.paired||n||go(t,o.onEnter)):wa(t.child,!1):_u(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mh(t,n),t=t.sibling;else _u(t)}function bh(t){if(Oi!==null&&Oi.size!==0){var n=Oi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var d=ja(r.default,r.share);if(d!=="none"&&(oo(t,o,d,null,!1)?(d=t.stateNode,u.paired=d,d.paired=u,go(t,r.onShare)):wa(t.child,!1)),n.delete(o),n.size===0)break}}}bh(t)}t=t.sibling}}}function Eh(t){if(t.tag===30){var n=t.memoizedProps,r=Xa(n,t.stateNode),o=Oi!==null?Oi.get(r):void 0,u=ja(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(oo(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,Oi.delete(r),go(t,n.onShare)):go(t,n.onExit):wa(t.child,!1)),Oi!==null&&bh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eh(t),t=t.sibling;else Oi!==null&&bh(t)}function h_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,r=Xa(n,t.stateNode);n=ja(n.default,n.update),t.flags&=-5,n!=="none"&&oo(t,r,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&h_(t);t=t.sibling}}function Th(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,wa(t.child,!1))}Th(t)}t=t.sibling}}function xu(t){if(t.tag===30)t.stateNode.paired=null,wa(t.child,!1),Th(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xu(t),t=t.sibling;else Th(t)}function p_(t){for(t=t.child;t!==null;)t.tag===30?wa(t.child,!1):(t.subtreeFlags&33554432)!==0&&p_(t),t=t.sibling}function Ah(t,n,r,o,u,d,y){for(var U=!1;n!==null;){if(n.tag===5){var W=n.stateNode;if(d!==null&&Si<d.length){var de=d[Si],Se=ap(W);(de.view||Se.view)&&(U=!0);var De;if(De=(t.flags&4)===0)if(Se.clip)De=!0;else{De=de.rect;var oe=Se.rect;De=De.y!==oe.y||De.x!==oe.x||De.height!==oe.height||De.width!==oe.width}De&&(t.flags|=4),Se.abs?Se=!de.abs:(de=de.rect,Se=Se.rect,Se=de.height!==Se.height||de.width!==Se.width),Se&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&fx(W,Si===0?r:r+"_"+Si,u),U&&(t.flags&4)!==0||(Aa===null&&(Aa=[]),Aa.push(W,Si===0?o:o+"_"+Si,n.memoizedProps)),Si++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:Ah(t,n.child,r,o,u,d,y)&&(U=!0));n=n.sibling}return U}function m_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=Xa(r,o),d=ja(r.default,r.update),y;y=t.memoizedState,t.memoizedState=null,o=t;var U=t.child;Si=0,u=Ah(o,U,u,u,d,y,!1),(t.flags&4)!==0&&u&&go(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&m_(t);t=t.sibling}}var Hn=!1,Jt=!1,Ca=!1,wh=!1,g_=typeof WeakSet=="function"?WeakSet:Set,kn=null,Ra=!1,Ll=!1,yu=!1,Ch=!1;function bb(t,n,r){if(t=t.containerInfo,$h=Ao,t=yg(t),pd(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var d=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var U=0,W=-1,de=-1,Se=0,De=0,oe=t,ve=null;t:for(;;){for(var We;oe!==o||d!==0&&oe.nodeType!==3||(W=U+d),oe!==y||u!==0&&oe.nodeType!==3||(de=U+u),oe.nodeType===3&&(U+=oe.nodeValue.length),(We=oe.firstChild)!==null;)ve=oe,oe=We;for(;;){if(oe===t)break t;if(ve===o&&++Se===d&&(W=U),ve===y&&++De===u&&(de=U),(We=oe.nextSibling)!==null)break;oe=ve,ve=oe.parentNode}oe=We}o=W===-1||de===-1?null:{start:W,end:de}}else o=null}o=o||{start:0,end:0}}else o=null;for(ep={focusedElem:t,selectionRange:o},Ao=!1,r=(r&335544064)===r,kn=n,n=r?9270:1024;kn!==null;){if(t=kn,r&&(o=t.deletions,o!==null))for(d=0;d<o.length;d++)r&&Eh(o[d]);if(t.alternate===null&&(t.flags&2)!==0)r&&u_(t),Su(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Eh(o),Su(r);continue}else if(o!==null&&o.memoizedState!==null){r&&u_(t),Su(r);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,kn=o):(r&&h_(t),Su(r))}}Oi=null}function Su(t){for(;kn!==null;){var n=kn,r=t,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var d=n.stateNode;try{var y=_s(n.type,u);r=d.getSnapshotBeforeUpdate(y,o),d.__reactInternalSnapshotBeforeUpdate=r}catch(U){en(n,n.return,U)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,r=o.nodeType,r===9)op(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":op(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=Xa(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=ja(u.default,u.update),u!=="none"&&oo(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,kn=o;break}kn=n.return}}function v_(t,n,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:Da(t,r),o&4&&Nl(5,r);break;case 1:if(Da(t,r),o&4)if(t=r.stateNode,n===null)try{t.componentDidMount()}catch(y){en(r,r.return,y)}else{var u=_s(r.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){en(r,r.return,y)}}o&64&&r_(r),o&512&&Ta(r,r.return);break;case 3:if(Da(t,r),o&64&&(t=r.updateQueue,t!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{Wg(t,n)}catch(y){en(r,r.return,y)}}break;case 27:n===null&&o&4&&c_(r);case 26:case 5:Da(t,r),n===null&&o&4&&_h(r),o&512&&Ta(r,r.return);break;case 12:Da(t,r);break;case 31:Da(t,r),o&4&&S_(t,r);break;case 13:Da(t,r),o&4&&M_(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=Pb.bind(null,r),gE(t,r))));break;case 22:if(o=r.memoizedState!==null||Hn,!o){var d=n!==null&&n.memoizedState!==null||Jt;n=Hn,u=Jt,Hn=o,(Jt=d)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),fa(t,r,o)):Da(t,r),Hn=n,Jt=u}break;case 30:Da(t,r),o&512&&Ta(r,r.return);break;case 7:o&512&&Ta(r,r.return);default:Da(t,r)}}function Rh(t,n){for(t=t.child;t!==null;)__(t,n),t=t.sibling}function __(t,n){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(n){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,d=t.memoizedProps.style,y=d!=null&&d.hasOwnProperty("display")?d.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(W){en(t,t.return,W)}Dh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ut=!0}catch(W){en(t,t.return,W)}break;case 18:try{var U=t.stateNode;n?ux(U,!0):ux(t.stateNode,!1)}catch(W){en(t,t.return,W)}break;case 22:case 23:t.memoizedState===null&&Rh(t,n);break;default:Rh(t,n)}}function Dh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=n;switch(r.tag){case 4:__(r,o);break e;case 22:r.memoizedState===null&&Dh(r,o);break e;default:Dh(r,o)}}t=t.sibling}}function x_(t){var n=t.alternate;n!==null&&(t.alternate=null,x_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&C(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var pn=null,Mi=!1;function ca(t,n,r){for(r=r.child;r!==null;)y_(t,n,r),r=r.sibling}function y_(t,n,r){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(nt,r)}catch{}switch(r.tag){case 26:Jt||Kn(r,n),ca(t,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Jt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Jt||Kn(r,n),Ul(r);var o=pn,u=Mi;Fr(r.type)&&(pn=r.stateNode,Mi=!1),ca(t,n,r),Ex(r.stateNode,r.type,r.memoizedProps),pn=o,Mi=u;break;case 5:Jt||Kn(r,n),Ul(r);case 6:if(r.tag===6&&Ul(r),o=pn,u=Mi,pn=null,ca(t,n,r),pn=o,Mi=u,pn!==null)if(Mi)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(r.stateNode),Ut=!0}catch(d){en(r,n,d)}else try{pn.removeChild(r.stateNode),Ut=!0}catch(d){en(r,n,d)}break;case 18:pn!==null&&(Mi?(t=pn,cx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),wo(t)):cx(pn,r.stateNode));break;case 4:o=pn,u=Mi,pn=r.stateNode.containerInfo,Mi=!0,ca(t,n,r),pn=o,Mi=u;break;case 0:case 11:case 14:case 15:Nr(2,r,n),Jt||Nr(4,r,n),ca(t,n,r);break;case 1:Jt||(Kn(r,n),o=r.stateNode,typeof o.componentWillUnmount=="function"&&s_(r,n,o)),ca(t,n,r);break;case 21:ca(t,n,r);break;case 22:Jt=(o=Jt)||r.memoizedState!==null,ca(t,n,r),Jt=o;break;case 30:Kn(r,n),ca(t,n,r);break;case 7:Jt||Kn(r,n),ca(t,n,r);break;default:ca(t,n,r)}}function S_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{wo(t)}catch(r){en(n,n.return,r)}}}function M_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{wo(t)}catch(r){en(n,n.return,r)}}function Eb(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new g_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new g_),n;default:throw Error(s(435,t.tag))}}function Mu(t,n){var r=Eb(t);n.forEach(function(o){if(!r.has(o)){r.add(o);var u=zb.bind(null,t,o);o.then(u,u)}})}function ui(t,n,r){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var d=o[u],y=t,U=n,W=U;e:for(;W!==null;){switch(W.tag){case 27:if(Fr(W.type)){pn=W.stateNode,Mi=!1;break e}break;case 5:pn=W.stateNode,Mi=!1;break e;case 3:case 4:pn=W.stateNode.containerInfo,Mi=!0;break e}W=W.return}if(pn===null)throw Error(s(160));y_(y,U,d),pn=null,Mi=!1,y=d.alternate,y!==null&&(y.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)b_(n,t,r),n=n.sibling}var ua=null;function b_(t,n,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var d=0;d<o.length;d++){var y=o[d];y.ref.impl=y.nextImpl}ui(n,t,r),fi(t),u&4&&(Nr(3,t,t.return),Nl(3,t),Nr(5,t,t.return));break;case 1:ui(n,t,r),fi(t),u&512&&(Jt||o===null||Kn(o,o.return)),u&64&&Hn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:if(d=ua,ui(n,t,r),fi(t),u&512&&(Jt||o===null||Kn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(Hn)t.stateNode=sx(t.type,t.memoizedProps,n.containerInfo,t);else{e:{n=t.type,r=t.memoizedProps,u=d.ownerDocument||d;t:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ye]||o[D]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),Qn(o,n,r),o[D]=t,bt(o),n=o;break e;case"link":if(d=Dx("link","href",u).get(n+(r.href||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){d.splice(y,1);break t}}o=u.createElement(n),Qn(o,n,r),u.head.appendChild(o);break;case"meta":if(d=Dx("meta","content",u).get(n+(r.content||""))){for(y=0;y<d.length;y++)if(o=d[y],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){d.splice(y,1);break t}}o=u.createElement(n),Qn(o,n,r),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[D]=t,bt(o),n=o}t.stateNode=n}else Hn||pp(d,t.type,t.stateNode);else t.stateNode=Rx(d,r,t.memoizedProps);else u!==r?(u===null?(n=o.stateNode,n===null||Jt||n.parentNode.removeChild(n)):u.count--,r===null?Hn||pp(d,t.type,t.stateNode):Rx(d,r,t.memoizedProps)):r===null&&t.stateNode!==null&&xh(t,t.memoizedProps,o.memoizedProps);break;case 27:ui(n,t,r),fi(t),u&512&&(Jt||o===null||Kn(o,o.return)),o!==null&&u&4&&xh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(d=Ca,Ca=!1,ui(n,t,r),Ca=d,fi(t),u&512&&(Jt||o===null||Kn(o,o.return)),t.flags&32){n=t.stateNode;try{Vs(n,""),Ut=!0}catch(Se){en(t,t.return,Se)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,xh(t,n,o!==null?o.memoizedProps:n)),u&1024&&(wh=!0);break;case 6:if(ui(n,t,r),fi(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,r=t.stateNode;try{r.nodeValue=n,Ut=!0}catch(Se){en(t,t.return,Se)}}break;case 3:if(Ut=!1,Iu=null,d=ua,ua=Gl(n.containerInfo),ui(n,t,r),ua=d,fi(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{wo(n.containerInfo)}catch(Se){en(t,t.return,Se)}wh&&(wh=!1,E_(t)),Ut=!1;break;case 4:u=Ca,Ca=Hn,o=Zt(),d=ua,ua=Gl(t.stateNode.containerInfo),ui(n,t,r),fi(t),ua=d,Ut&&Ll&&(yu=!0),Ut=o,Ca=u;break;case 12:ui(n,t,r),fi(t);break;case 31:ui(n,t,r),fi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 13:ui(n,t,r),fi(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Tu=qe()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 22:d=t.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var U=Hn,W=Jt,de=Ca;Hn=U||d,Ca=de||d,Jt=W||y,ui(n,t,r),Jt=W,Ca=de,Hn=U,fi(t),u&8192&&(n=t.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||o===null||y||Hn||Jt||(n=y||Jt,r=Hn,o=Jt,Hn=d||Hn,Jt=n,Ur(t,2),Hn=r,Jt=o),!d&&Ca||Rh(t,d)),u&4&&(n=t.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,Mu(t,r))));break;case 19:ui(n,t,r),fi(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 30:u&512&&(Jt||o===null||Kn(o,o.return)),u=Zt(),d=Ll,y=(r&335544064)===r,U=t.memoizedProps,Ll=y&&ja(U.default,U.update)!=="none",ui(n,t,r),fi(t),y&&o!==null&&Ut&&(t.flags|=4),Ll=d,Ut=u;break;case 21:break;case 7:u&512&&(Jt||o===null||Kn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ui(n,t,r),fi(t)}}function fi(t){var n=t.flags;if(n&2){try{for(var r,o=t.return;o!==null;){if(l_(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(vh(u)){var d=u.stateNode;o===null?o=[d]:o.push(d)}if(gh(u))break;u=u.return}var y=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var U=r.stateNode,W=yh(t);gu(t,W,U,y);break;case 5:var de=r.stateNode;r.flags&32&&(Vs(de,""),r.flags&=-33);var Se=yh(t);gu(t,Se,de,y);break;case 3:case 4:var De=r.stateNode.containerInfo,oe=yh(t);Sh(t,oe,De,y);break;default:throw Error(s(161))}}catch(ve){en(t,t.return,ve)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function E_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;E_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ao=!0,n.reset(),Ao=!1),t=t.sibling}}function lo(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)T_(n,t),n=n.sibling;else m_(n)}function T_(t,n){var r=t.alternate;if(r===null)Mh(t,!1);else switch(t.tag){case 3:if(Ch=Ra=!1,f_(),lo(n,t),!Ra&&!yu){if(t=Aa,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];dx(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ch=!0}Aa=null;break;case 5:lo(n,t);break;case 4:o=Ra,Ra=!1,lo(n,t),Ra&&(yu=!0),Ra=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?Mh(t,!1):lo(n,t));break;case 30:o=Ra,u=f_(),Ra=!1,lo(n,t),Ra&&(t.flags|=4);var d=t.memoizedProps,y=t.stateNode;n=Xa(d,y),y=Xa(r.memoizedProps,y);var U=ja(d.default,d.update);U==="none"?n=!1:(d=r.memoizedState,r.memoizedState=null,r=t.child,Si=0,n=Ah(t,r,n,y,U,d,!0),Si!==(d===null?0:d.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(go(t,t.memoizedProps.onUpdate),Aa=u):u!==null&&(u.push.apply(u,Aa),Aa=u),Ra=(t.flags&32)!==0?!0:o;break;default:lo(n,t)}}function Da(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)v_(t,n.alternate,n),n=n.sibling}function Ur(t,n){for(t=t.child;t!==null;){var r=t,o=n;switch(r.tag){case 0:case 11:case 14:case 15:Nr(4,r,r.return),Ur(r,o);break;case 1:Kn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&s_(r,r.return,u),Ur(r,o);break;case 27:(o&2)!==0&&Ex(r.stateNode,r.type,r.memoizedProps);case 5:Kn(r,r.return),r.tag!==5&&r.tag!==27||Ul(r),Ur(r,o);break;case 6:Ul(r);break;case 26:Kn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Jt||u.parentNode.removeChild(u),Ur(r,o);break;case 22:r.memoizedState===null&&Ur(r,o);break;case 30:Kn(r,r.return),Ur(r,o);break;case 7:Kn(r,r.return);default:Ur(r,o)}t=t.sibling}}function fa(t,n,r){for(r=(n.subtreeFlags&8772)!==0?r:r&-2,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,y=d.flags,U=(r&1)!==0;switch(d.tag){case 0:case 11:case 15:fa(u,d,r),Nl(4,d);break;case 1:if(fa(u,d,r),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(Se){en(o,o.return,Se)}if(o=d,u=o.updateQueue,u!==null){var W=o.stateNode;try{var de=u.shared.hiddenCallbacks;if(de!==null)for(u.shared.hiddenCallbacks=null,u=0;u<de.length;u++)qg(de[u],W)}catch(Se){en(o,o.return,Se)}}U&&y&64&&r_(d),Ta(d,d.return);break;case 27:(r&2)!==0&&c_(d);case 5:d.tag!==5&&d.tag!==27||o_(d),fa(u,d,r),U&&o===null&&y&4&&_h(d),Ta(d,d.return);break;case 6:o_(d);break;case 26:W=d.stateNode,d.memoizedState!==null||W===null||Hn||pp(Gl(W.ownerDocument),d.type,W),fa(u,d,r),U&&o===null&&y&4&&_h(d),Ta(d,d.return);break;case 12:fa(u,d,r);break;case 31:fa(u,d,r),U&&y&4&&S_(u,d);break;case 13:fa(u,d,r),U&&y&4&&M_(u,d);break;case 22:d.memoizedState===null&&fa(u,d,r),Ta(d,d.return);break;case 30:fa(u,d,r),Ta(d,d.return);break;case 7:Ta(d,d.return);default:fa(u,d,r)}n=n.sibling}}function Nh(t,n){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&_l(r))}function Uh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&_l(t))}function Ji(t,n,r,o){var u=(r&335544064)===r;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)A_(t,n,r,o),n=n.sibling;else u&&p_(n)}function A_(t,n,r,o){var u=(r&335544064)===r;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&xu(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:Ji(t,n,r,o),d&2048&&Nl(9,n);break;case 1:Ji(t,n,r,o);break;case 3:Ji(t,n,r,o),u&&Ch&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&_l(d)));break;case 12:if(d&2048){Ji(t,n,r,o),d=n.stateNode;try{var y=n.memoizedProps,U=y.id,W=y.onPostCommit;typeof W=="function"&&W(U,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(de){en(n,n.return,de)}}else Ji(t,n,r,o);break;case 31:Ji(t,n,r,o);break;case 13:Ji(t,n,r,o);break;case 23:break;case 22:y=n.stateNode,U=n.alternate,n.memoizedState!==null?(u&&U!==null&&U.memoizedState===null&&xu(U),y._visibility&2?Ji(t,n,r,o):Ol(t,n)):(u&&U!==null&&U.memoizedState!==null&&xu(n),y._visibility&2?Ji(t,n,r,o):(y._visibility|=2,co(t,n,r,o,(n.subtreeFlags&10256)!==0||!1))),d&2048&&Nh(U,n);break;case 24:Ji(t,n,r,o),d&2048&&Uh(n.alternate,n);break;case 30:u&&(d=n.alternate,d!==null&&(wa(d.child,!0),wa(n.child,!0))),Ji(t,n,r,o);break;default:Ji(t,n,r,o)}}function co(t,n,r,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,y=n,U=r,W=o,de=y.flags;switch(y.tag){case 0:case 11:case 15:co(d,y,U,W,u),Nl(8,y);break;case 23:break;case 22:var Se=y.stateNode;y.memoizedState!==null?Se._visibility&2?co(d,y,U,W,u):Ol(d,y):(Se._visibility|=2,co(d,y,U,W,u)),u&&de&2048&&Nh(y.alternate,y);break;case 24:co(d,y,U,W,u),u&&de&2048&&Uh(y.alternate,y);break;default:co(d,y,U,W,u)}n=n.sibling}}function Ol(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=t,o=n,u=o.flags;switch(o.tag){case 22:Ol(r,o),u&2048&&Nh(o.alternate,o);break;case 24:Ol(r,o),u&2048&&Uh(o.alternate,o);break;default:Ol(r,o)}n=n.sibling}}var xs=8192;function ys(t,n,r){if(t.subtreeFlags&xs)for(t=t.child;t!==null;)w_(t,n,r),t=t.sibling}function w_(t,n,r){switch(t.tag){case 26:ys(t,n,r),t.flags&xs&&(t.memoizedState!==null?DE(r,ua,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Ox(r,t)));break;case 5:ys(t,n,r),t.flags&xs&&(t=t.stateNode,(n&335544128)===n&&Ox(r,t));break;case 3:case 4:var o=ua;ua=Gl(t.stateNode.containerInfo),ys(t,n,r),ua=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=xs,xs=16777216,ys(t,n,r),xs=o):ys(t,n,r));break;case 30:if((t.flags&xs)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,Oi===null&&(Oi=new Map),Oi.set(o,u)}ys(t,n,r);break;default:ys(t,n,r)}}function C_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Pl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];kn=o,D_(o,t)}C_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)R_(t),t=t.sibling}function R_(t){switch(t.tag){case 0:case 11:case 15:Pl(t),t.flags&2048&&Nr(9,t,t.return);break;case 3:Pl(t);break;case 12:Pl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bu(t)):Pl(t);break;default:Pl(t)}}function bu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];kn=o,D_(o,t)}C_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Nr(8,n,n.return),bu(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,bu(n));break;default:bu(n)}t=t.sibling}}function D_(t,n){for(;kn!==null;){var r=kn;switch(r.tag){case 0:case 11:case 15:Nr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:_l(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,kn=o;else e:for(r=t;kn!==null;){o=kn;var u=o.sibling,d=o.return;if(x_(o),o===r){kn=null;break e}if(u!==null){u.return=d,kn=u;break e}kn=d}}}var Tb={getCacheForType:function(t){var n=qn(wn),r=n.data.get(t);return r===void 0&&(r=t(),n.data.set(t,r)),r},cacheSignal:function(){return qn(wn).controller.signal}},Ab=typeof WeakMap=="function"?WeakMap:Map,Kt=0,ln=null,zt=null,Bt=0,$t=0,Pi=null,Lr=!1,uo=!1,Lh=!1,er=0,Sn=0,Or=0,Ss=0,Eu=0,zi=0,fo=0,zl=null,bi=null,Oh=!1,Tu=0,N_=0,Au=1/0,wu=null,Pr=null,gn=0,da=null,Ms=null,Na=0,Ph=0,zh=null,U_=null,ho=null,po=null,mo=null,Il=0,Cu=null;function Ii(){return(Kt&2)!==0&&Bt!==0?Bt&-Bt:xe.T!==null?Yh():ka()}function L_(){if(zi===0)if((Bt&536870912)===0||Lt){var t=_i;_i<<=1,(_i&3932160)===0&&(_i=262144),zi=t}else zi=536870912;return t=Wn.current,t!==null&&(t.flags|=32),zi}function go(t,n){if(n!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=hx(Xa(t.memoizedProps,r))),po===null&&(po=[]),po.push(n.bind(null,o))}}function Ei(t,n,r){(t===ln&&($t===2||$t===9)||t.cancelPendingCommit!==null)&&(vo(t,0),zr(t,Bt,zi,!1)),An(t,r),((Kt&2)===0||t!==ln)&&(t===ln&&((Kt&2)===0&&(Ss|=r),Sn===4&&zr(t,Bt,zi,!1)),Ua(t))}function O_(t,n,r){if((Kt&6)!==0)throw Error(s(327));var o=!r&&(n&127)===0&&(n&t.expiredLanes)===0||vt(t,n),u=o?Rb(t,n):Fh(t,n,!0),d=o;do{if(u===0){uo&&!o&&zr(t,n,0,!1);break}else{if(r=t.current.alternate,d&&!wb(r)){u=Fh(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var U=t;u=zl;var W=U.current.memoizedState.isDehydrated;if(W&&(vo(U,y).flags|=256),y=Fh(U,y,!1),y!==2&&y!==6){if(Lh&&!W){U.errorRecoveryDisabledLanes|=d,Ss|=d,u=4;break e}d=bi,bi=u,d!==null&&(bi===null?bi=d:bi.push.apply(bi,d))}u=y}if(d=!1,u!==2)continue}}if(u===1){vo(t,0),zr(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:zr(o,n,zi,!Lr);break e;case 2:bi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Tu+300-qe(),10<u)){if(zr(o,n,zi,!Lr),mn(o,0,!0)!==0)break e;Na=n,o.timeoutHandle=ip(P_.bind(null,o,r,bi,wu,Oh,n,zi,Ss,fo,Lr,d,"Throttled",-0,0),u);break e}P_(o,r,bi,wu,Oh,n,zi,Ss,fo,Lr,d,null,-0,0)}}break}while(!0);Ua(t)}function P_(t,n,r,o,u,d,y,U,W,de,Se,De,oe,ve){t.timeoutHandle=-1;var We=n.subtreeFlags,at=(d&335544064)===d;if(De=null,(at||We&8192||(We&16785408)===16785408)&&(De={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ma},Oi=null,w_(n,d,De),at&&(We=De,at=t.containerInfo,at=(at.nodeType===9?at:at.ownerDocument).__reactViewTransition,at!=null&&(We.count++,We.waitingForViewTransition=!0,We=jl.bind(We),at.finished.then(We,We))),We=(d&62914560)===d?Tu-qe():(d&4194048)===d?N_-qe():0,We=NE(De,We),We!==null)){Na=d,t.cancelPendingCommit=We(V_.bind(null,t,n,d,r,o,u,y,U,W,de,Se,De,null,oe,ve)),zr(t,d,y,!de);return}V_(t,n,d,r,o,u,y,U,W,de,Se,De)}function wb(t){for(var n=t;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],d=u.getSnapshot;u=u.value;try{if(!Ui(d(),u))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function zr(t,n,r,o){n=Ri(t,n),n&=~Eu,n&=~Ss,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-St(u),y=1<<d;o[d]=-1,u&=~y}r!==0&&ya(t,r,n)}function Ru(){return(Kt&6)===0?(Fl(0),!1):!0}function Ih(){if(zt!==null){if($t===0)var t=zt.return;else t=zt,Wa=cs=null,jd(t),no=null,Sl=0,t=zt;for(;t!==null;)a_(t.alternate,t),t=t.return;zt=null}}function vo(t,n){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,Qb(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),Na=0,Ih(),ln=t,zt=r=Ya(t.current,null),Bt=n,$t=0,Pi=null,Lr=!1,uo=vt(t,n),Lh=!1,fo=zi=Eu=Ss=Or=Sn=0,bi=zl=null,Oh=!1,er=Ri(t,n),Ic(),r}function z_(t,n){wt=null,xe.H=lu,n===to||n===Wc?(n=Vg(),$t=3):n===Ud?(n=Vg(),$t=4):$t=n===sh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Pi=n,zt===null&&(Sn=1,cu(t,Wi(n,t.current)))}function I_(){var t=Wn.current;return t===null?!0:(Bt&4194048)===Bt?ni===null:(Bt&62914560)===Bt||(Bt&536870912)!==0?t===ni:!1}function F_(){var t=xe.H;return xe.H=lu,t===null?lu:t}function B_(){var t=xe.A;return xe.A=Tb,t}function Du(){Sn=4,Lr||(Bt&4194048)!==Bt&&Wn.current!==null||(uo=!0),(Or&134217727)===0&&(Ss&134217727)===0||ln===null||zr(ln,Bt,zi,!1)}function Fh(t,n,r){var o=Kt;Kt|=2;var u=F_(),d=B_();(ln!==t||Bt!==n)&&(wu=null,vo(t,n)),n=!1;var y=Sn;e:do try{if($t!==0&&zt!==null){var U=zt,W=Pi;switch($t){case 8:Ih(),y=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var de=$t;if($t=0,Pi=null,_o(t,U,W,de),r&&uo){y=0;break e}break;default:de=$t,$t=0,Pi=null,_o(t,U,W,de)}}Cb(),y=Sn;break}catch(Se){z_(t,Se)}while(!0);return n&&t.shellSuspendCounter++,Wa=cs=null,Kt=o,xe.H=u,xe.A=d,zt===null&&(ln=null,Bt=0,Ic()),y}function Cb(){for(;zt!==null;)H_(zt)}function Rb(t,n){var r=Kt;Kt|=2;var o=F_(),u=B_();ln!==t||Bt!==n?(wu=null,Au=qe()+500,vo(t,n)):uo=vt(t,n);e:do try{if($t!==0&&zt!==null){n=zt;var d=Pi;t:switch($t){case 1:$t=0,Pi=null,_o(t,n,d,1);break;case 2:case 9:if(kg(d)){$t=0,Pi=null,k_(n);break}n=function(){$t!==2&&$t!==9||ln!==t||($t=7),Ua(t)},d.then(n,n);break e;case 3:$t=7;break e;case 4:$t=5;break e;case 7:kg(d)?($t=0,Pi=null,k_(n)):($t=0,Pi=null,_o(t,n,d,7));break;case 5:var y=null;switch(zt.tag){case 26:y=zt.memoizedState;case 5:case 27:var U=zt;if(y?Ux(y):U.stateNode.complete){$t=0,Pi=null;var W=U.sibling;if(W!==null)zt=W;else{var de=U.return;de!==null?(zt=de,Nu(de)):zt=null}break t}}$t=0,Pi=null,_o(t,n,d,5);break;case 6:$t=0,Pi=null,_o(t,n,d,6);break;case 8:Ih(),Sn=6;break e;default:throw Error(s(462))}}Db();break}catch(Se){z_(t,Se)}while(!0);return Wa=cs=null,xe.H=o,xe.A=u,Kt=r,zt!==null?0:(ln=null,Bt=0,Ic(),Sn)}function Db(){for(;zt!==null&&!Ve();)H_(zt)}function H_(t){var n=n_(t.alternate,t,er);t.memoizedProps=t.pendingProps,n===null?Nu(t):zt=n}function k_(t){var n=t,r=n.alternate;switch(n.tag){case 15:case 0:n=Zv(r,n,n.pendingProps,n.type,void 0,Bt);break;case 11:n=Zv(r,n,n.pendingProps,n.type.render,n.ref,Bt);break;case 5:jd(n);var o=n;o===Bn&&(Lt?(Vc(o),o.tag===5&&o.stateNode!=null&&(un=o.stateNode)):(Vc(o),Lt=!0));default:a_(r,n),n=zt=Dg(n,er),n=n_(r,n,er)}t.memoizedProps=t.pendingProps,n===null?Nu(t):zt=n}function _o(t,n,r,o){Wa=cs=null,jd(n),no=null,Sl=0;var u=n.return;try{if(vb(t,u,n,r,Bt)){Sn=1,cu(t,Wi(r,t.current)),zt=null;return}}catch(d){if(u!==null)throw zt=u,d;Sn=1,cu(t,Wi(r,t.current)),zt=null;return}n.flags&32768?(Lt||o===1?t=!0:uo||(Bt&536870912)!==0?t=!1:(Lr=t=!0,(o===2||o===9||o===3||o===6)&&(o=Wn.current,o!==null&&o.tag===13&&(o.flags|=16384))),G_(n,t)):Nu(n)}function Nu(t){var n=t;do{if((n.flags&32768)!==0){G_(n,Lr);return}t=n.return;var r=Sb(n.alternate,n,er);if(r!==null){zt=r;return}if(n=n.sibling,n!==null){zt=n;return}zt=n=t}while(n!==null);Sn===0&&(Sn=5)}function G_(t,n){do{var r=Mb(t.alternate,t);if(r!==null){r.flags&=32767,zt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(t=t.sibling,t!==null)){zt=t;return}zt=t=r}while(t!==null);Sn=6,zt=null}function V_(t,n,r,o,u,d,y,U,W,de,Se,De){t.cancelPendingCommit=null;do Uu();while(gn!==0);if((Kt&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ln&&(zt=ln=null,Bt=0),Ms=n,da=t,Na=r,zh=u,U_=o,Nb(t,n,r,y,U,W,De)}}function Nb(t,n,r,o,u,d,y){var U=n.lanes|n.childLanes;if(Ph=U,U|=xd,ns(t,r,U,o,u,d),po=null,(r&335544064)===r?(mo=rb(t),o=10262):(mo=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,Ib(ae,function(){return Gh(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=xe.T,xe.T=null,u=we.p,we.p=2,d=Kt,Kt|=4;try{bb(t,n,r)}finally{Kt=d,we.p=u,xe.T=o}}gn=1,vu?ho=iE(y,t.containerInfo,mo,Bh,Hh,Lb,kh,Gh,Ub):(Bh(),Hh(),kh())}function Ub(t){if(gn!==0){var n=da.onRecoverableError;n(t,{componentStack:null})}}function Lb(){gn===3&&(gn=0,T_(Ms,da),gn=4)}function Bh(){if(gn===1){gn=0;var t=da,n=Ms,r=Na,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=xe.T,xe.T=null;var u=we.p;we.p=2;var d=Kt;Kt|=4;try{Ll=yu=!1,b_(n,t,r),r=ep;var y=yg(t.containerInfo),U=r.focusedElem,W=r.selectionRange;if(y!==U&&U&&U.ownerDocument&&xg(U.ownerDocument.documentElement,U)){if(W!==null&&pd(U)){var de=W.start,Se=W.end;if(Se===void 0&&(Se=de),"selectionStart"in U)U.selectionStart=de,U.selectionEnd=Math.min(Se,U.value.length);else{var De=U.ownerDocument||document,oe=De&&De.defaultView||window;if(oe.getSelection){var ve=oe.getSelection(),We=U.textContent.length,at=Math.min(W.start,We),Ct=W.end===void 0?at:Math.min(W.end,We);!ve.extend&&at>Ct&&(y=Ct,Ct=at,at=y);var fe=_g(U,at),ie=_g(U,Ct);if(fe&&ie&&(ve.rangeCount!==1||ve.anchorNode!==fe.node||ve.anchorOffset!==fe.offset||ve.focusNode!==ie.node||ve.focusOffset!==ie.offset)){var pe=De.createRange();pe.setStart(fe.node,fe.offset),ve.removeAllRanges(),at>Ct?(ve.addRange(pe),ve.extend(ie.node,ie.offset)):(pe.setEnd(ie.node,ie.offset),ve.addRange(pe))}}}}for(De=[],ve=U;ve=ve.parentNode;)ve.nodeType===1&&De.push({element:ve,left:ve.scrollLeft,top:ve.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<De.length;U++){var Ce=De[U];Ce.element.scrollLeft=Ce.left,Ce.element.scrollTop=Ce.top}}Ao=!!$h,ep=$h=null}finally{Kt=d,we.p=u,xe.T=o}}t.current=n,gn=2}}function Hh(){if(gn===2){gn=0;var t=da,n=Ms,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=xe.T,xe.T=null;var o=we.p;we.p=2;var u=Kt;Kt|=4;try{v_(t,n.alternate,n)}finally{Kt=u,we.p=o,xe.T=r}}gn=3}}function kh(){if(gn===4||gn===3){gn=0;var t=ho;ho=null,He();var n=da,r=Ms,o=Na,u=U_,d=(o&335544064)===o?10262:10256;if((r.subtreeFlags&d)!==0||(r.flags&d)!==0?gn=5:(gn=0,Ms=da=null,X_(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(Pr=null),gr(o),r=r.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(nt,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=xe.T,d=we.p,we.p=2,xe.T=null;try{for(var y=n.onRecoverableError,U=0;U<u.length;U++){var W=u[U];y(W.value,{componentStack:W.stack})}}finally{xe.T=r,we.p=d}}if(u=po,y=mo,mo=null,u!==null&&(po=null,y===null&&(y=[]),t!==null))for(W=0;W<u.length;W++)r=(0,u[W])(y),r!==void 0&&t.finished.finally(r);(Na&3)!==0&&Uu(),Ua(n),d=n.pendingLanes,(o&261930)!==0&&(d&42)!==0?n===Cu?Il++:(Il=0,Cu=n):(Il=0,Cu=null),Fl(0)}}function X_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,_l(n)))}function Uu(){return ho!==null&&(ho.skipTransition(),ho=null),Bh(),Hh(),kh(),Gh()}function Gh(){if(gn!==5)return!1;var t=da,n=Ph;Ph=0;var r=gr(Na),o=xe.T,u=we.p;try{we.p=32>r?32:r,xe.T=null,r=zh,zh=null;var d=da,y=Na;if(gn=0,Ms=da=null,Na=0,(Kt&6)!==0)throw Error(s(331));var U=Kt;if(Kt|=4,R_(d.current),A_(d,d.current,y,r),Kt=U,Fl(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(nt,d)}catch{}return!0}finally{we.p=u,xe.T=o,X_(t,n)}}function j_(t,n,r){n=Wi(r,n),n=rh(t.stateNode,n,2),t=wr(t,n,2),t!==null&&(An(t,2),Ua(t))}function en(t,n,r){if(t.tag===3)j_(t,t,r);else for(;n!==null;){if(n.tag===3){j_(n,t,r);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Pr===null||!Pr.has(o))){t=Wi(r,t),r=kv(2),o=wr(n,r,2),o!==null&&(Gv(r,o,n,t),An(o,2),Ua(o));break}}n=n.return}}function Vh(t,n,r){var o=t.pingCache;if(o===null){o=t.pingCache=new Ab;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(r)||(Lh=!0,u.add(r),t=Ob.bind(null,t,n,r),n.then(t,t))}function Ob(t,n,r){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,ln===t&&(Bt&r)===r&&((Sn===4||Sn===3&&(Bt&62914560)===Bt&&300>qe()-Tu)&&(Kt&2)===0?vo(t,0):Eu|=r,fo===Bt&&(fo=0)),Ua(t)}function Y_(t,n){n===0&&(n=ji()),t=ss(t,n),t!==null&&(An(t,n),Ua(t))}function Pb(t){var n=t.memoizedState,r=0;n!==null&&(r=n.retryLane),Y_(t,r)}function zb(t,n){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Y_(t,r)}function Ib(t,n){return Ge(t,n)}var xo=null,yo=null,Xh=!1,Lu=!1,jh=!1,Ir=0;function Ua(t){t!==yo&&t.next===null&&(yo===null?xo=yo=t:yo=yo.next=t),Lu=!0,Xh||(Xh=!0,Bb())}function Fl(t,n){if(!jh&&Lu){jh=!0;do for(var r=!1,o=xo;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var y=o.suspendedLanes,U=o.pingedLanes;d=(1<<31-St(42|t)+1)-1,d&=u&~(y&~U),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(r=!0,K_(o,d))}else d=Bt,d=mn(o,o===ln?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||vt(o,d)||(r=!0,K_(o,d));o=o.next}while(r);jh=!1}}function Fb(){q_()}function q_(){Lu=Xh=!1;var t=0;Ir!==0&&Kb()&&(t=Ir);for(var n=qe(),r=null,o=xo;o!==null;){var u=o.next,d=W_(o,n);d===0?(o.next=null,r===null?xo=u:r.next=u,u===null&&(yo=r)):(r=o,(t!==0||(d&3)!==0)&&(Lu=!0)),o=u}gn!==0&&gn!==5||Fl(t),Ir!==0&&(Ir=0)}function W_(t,n){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var y=31-St(d),U=1<<y,W=u[y];W===-1?((U&r)===0||(U&o)!==0)&&(u[y]=hr(U,n)):W<=n&&(t.expiredLanes|=U),d&=~U}if(n=ln,r=Bt,r=mn(t,t===n?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===n&&($t===2||$t===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&Qe(o),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||vt(t,r)){if(n=r&-r,n===t.callbackPriority)return n;switch(o!==null&&Qe(o),gr(r)){case 2:case 8:r=re;break;case 32:r=ae;break;case 268435456:r=ke;break;default:r=ae}return o=Z_.bind(null,t),r=Ge(r,o),t.callbackPriority=n,t.callbackNode=r,n}return o!==null&&o!==null&&Qe(o),t.callbackPriority=2,t.callbackNode=null,2}function Z_(t,n){if(gn!==0&&gn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Uu()&&t.callbackNode!==r)return null;var o=Bt;return o=mn(t,t===ln?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(O_(t,o,n),W_(t,qe()),t.callbackNode!=null&&t.callbackNode===r?Z_.bind(null,t):null)}function K_(t,n){if(Uu())return null;O_(t,n,!0)}function Bb(){Jb(function(){(Kt&6)!==0?Ge(yt,Fb):q_()})}function Yh(){if(Ir===0){var t=ds;t===0&&(t=si,si<<=1,(si&261888)===0&&(si=256)),Ir=t}return Ir}function Q_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Rc(t)}function Hb(t,n,r,o,u){if(n==="submit"&&r&&r.stateNode===u){var d=Q_((u[te]||null).action),y=o.submitter;y&&(n=(n=y[te]||null)?Q_(n.formAction):y.getAttribute("formAction"),n!==null&&(d=n,y=null));var U=new Lc("action","action",null,o,u);t.push({event:U,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ir!==0){var W=new FormData(u,y);eh(r,{pending:!0,data:W,method:u.method,action:d},null,W)}}else typeof d=="function"&&(U.preventDefault(),W=new FormData(u,y),eh(r,{pending:!0,data:W,method:u.method,action:d},d,W))},currentTarget:u}]})}}for(var qh=0;qh<_d.length;qh++){var Wh=_d[qh],kb=Wh.toLowerCase(),Gb=Wh[0].toUpperCase()+Wh.slice(1);la(kb,"on"+Gb)}la(bg,"onAnimationEnd"),la(Eg,"onAnimationIteration"),la(Tg,"onAnimationStart"),la("dblclick","onDoubleClick"),la("focusin","onFocus"),la("focusout","onBlur"),la(QM,"onTransitionRun"),la(JM,"onTransitionStart"),la($M,"onTransitionCancel"),la(Ag,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),Je("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Je("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Je("onBeforeInput",["compositionend","keypress","textInput","paste"]),Je("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bl));function J_(t,n){n=(n&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var y=o.length-1;0<=y;y--){var U=o[y],W=U.instance,de=U.currentTarget;if(U=U.listener,W!==d&&u.isPropagationStopped())break e;d=U,u.currentTarget=de;try{d(u)}catch(Se){zc(Se)}u.currentTarget=null,d=W}else for(y=0;y<o.length;y++){if(U=o[y],W=U.instance,de=U.currentTarget,U=U.listener,W!==d&&u.isPropagationStopped())break e;d=U,u.currentTarget=de;try{d(u)}catch(Se){zc(Se)}u.currentTarget=null,d=W}}}}function It(t,n){var r=n[me];r===void 0&&(r=n[me]=new Set);var o=t+"__bubble";r.has(o)||($_(n,t,2,!1),r.add(o))}function Zh(t,n,r){var o=0;n&&(o|=4),$_(r,t,o,n)}var Ou="_reactListening"+Math.random().toString(36).slice(2);function Kh(t){if(!t[Ou]){t[Ou]=!0,Qt.forEach(function(r){r!=="selectionchange"&&(Vb.has(r)||Zh(r,!1,t),Zh(r,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ou]||(n[Ou]=!0,Zh("selectionchange",!1,n))}}function $_(t,n,r,o){switch(Gx(n)){case 2:var u=PE;break;case 8:u=zE;break;default:u=gp}r=u.bind(null,n,r,t),u=void 0,!ad||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,r,{capture:!0,passive:u}):t.addEventListener(n,r,!0):u!==void 0?t.addEventListener(n,r,{passive:u}):t.addEventListener(n,r,!1)}function Qh(t,n,r,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var U=o.stateNode.containerInfo;if(U===u)break;if(y===4)for(y=o.return;y!==null;){var W=y.tag;if((W===3||W===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;U!==null;){if(y=k(U),y===null)return;if(W=y.tag,W===5||W===6||W===26||W===27){o=d=y;continue e}U=U.parentNode}}o=o.return}$0(function(){var de=d,Se=nd(r),De=[];e:{var oe=wg.get(t);if(oe!==void 0){var ve=Lc,We=t;switch(t){case"keypress":if(Nc(r)===0)break e;case"keydown":case"keyup":ve=wM;break;case"focusin":We="focus",ve=ld;break;case"focusout":We="blur",ve=ld;break;case"beforeblur":case"afterblur":ve=ld;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ve=ng;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ve=mM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ve=UM;break;case bg:case Eg:case Tg:ve=_M;break;case Ag:ve=OM;break;case"scroll":case"scrollend":ve=hM;break;case"wheel":ve=zM;break;case"copy":case"cut":case"paste":ve=yM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ve=ag;break;case"submit":ve=DM;break;case"toggle":case"beforetoggle":ve=FM}var at=(n&4)!==0,Ct=!at&&(t==="scroll"||t==="scrollend"),fe=at?oe!==null?oe+"Capture":null:oe;at=[];for(var ie=de,pe;ie!==null;){var Ce=ie;if(pe=Ce.stateNode,Ce=Ce.tag,Ce!==5&&Ce!==26&&Ce!==27||pe===null||fe===null||(Ce=ol(ie,fe),Ce!=null&&at.push(Hl(ie,Ce,pe))),Ct)break;ie=ie.return}0<at.length&&(oe=new ve(oe,We,null,r,Se),De.push({event:oe,listeners:at}))}}if((n&7)===0){e:{if(ve=t==="mouseover"||t==="pointerover",oe=t==="mouseout"||t==="pointerout",ve&&r!==td&&(We=r.relatedTarget||r.fromElement)&&(k(We)||We[_e]))break e;(oe||ve)&&(We=Se.window===Se?Se:(ve=Se.ownerDocument)?ve.defaultView||ve.parentWindow:window,oe?(ve=r.relatedTarget||r.toElement,oe=de,ve=ve?k(ve):null,ve!==null&&(Ct=c(ve),at=ve.tag,ve!==Ct||at!==5&&at!==27&&at!==6)&&(ve=null)):(oe=null,ve=de),oe!==ve&&(at=ng,Ce="onMouseLeave",fe="onMouseEnter",ie="mouse",(t==="pointerout"||t==="pointerover")&&(at=ag,Ce="onPointerLeave",fe="onPointerEnter",ie="pointer"),Ct=oe==null?We:Ue(oe),pe=ve==null?We:Ue(ve),We=new at(Ce,ie+"leave",oe,r,Se),We.target=Ct,We.relatedTarget=pe,Ce=null,k(Se)===de&&(at=new at(fe,ie+"enter",ve,r,Se),at.target=pe,at.relatedTarget=Ct,Ce=at),Ct=Ce,at=oe&&ve?z(oe,ve,Xb):null,oe!==null&&ex(De,We,oe,at,!1),ve!==null&&Ct!==null&&ex(De,Ct,ve,at,!0)))}e:{if(oe=de?Ue(de):window,ve=oe.nodeName&&oe.nodeName.toLowerCase(),ve==="select"||ve==="input"&&oe.type==="file")var it=dg;else if(ug(oe))if(hg)it=WM;else{it=YM;var Ht=jM}else ve=oe.nodeName,!ve||ve.toLowerCase()!=="input"||oe.type!=="checkbox"&&oe.type!=="radio"?de&&ed(de.elementType)&&(it=dg):it=qM;if(it&&(it=it(t,de))){fg(De,it,r,Se);break e}Ht&&Ht(t,oe,de)}switch(Ht=de?Ue(de):window,t){case"focusin":(ug(Ht)||Ht.contentEditable==="true")&&(qs=Ht,md=de,ml=null);break;case"focusout":ml=md=qs=null;break;case"mousedown":gd=!0;break;case"contextmenu":case"mouseup":case"dragend":gd=!1,Sg(De,r,Se);break;case"selectionchange":if(KM)break;case"keydown":case"keyup":Sg(De,r,Se)}var dt;if(ud)e:{switch(t){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ys?lg(t,r)&&(_t="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(_t="onCompositionStart");_t&&(rg&&r.locale!=="ko"&&(Ys||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ys&&(dt=eg()):(_r=Se,rd="value"in _r?_r.value:_r.textContent,Ys=!0)),Ht=Pu(de,_t),0<Ht.length&&(_t=new ig(_t,t,null,r,Se),De.push({event:_t,listeners:Ht}),dt?_t.data=dt:(dt=cg(r),dt!==null&&(_t.data=dt)))),(dt=HM?kM(t,r):GM(t,r))&&(_t=Pu(de,"onBeforeInput"),0<_t.length&&(Ht=new ig("onBeforeInput","beforeinput",null,r,Se),De.push({event:Ht,listeners:_t}),Ht.data=dt)),Hb(De,t,de,r,Se)}J_(De,n)})}function Hl(t,n,r){return{instance:t,listener:n,currentTarget:r}}function Pu(t,n){for(var r=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=ol(t,r),u!=null&&o.unshift(Hl(t,u,d)),u=ol(t,n),u!=null&&o.push(Hl(t,u,d))),t.tag===3)return o;t=t.return}return[]}function Xb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function ex(t,n,r,o,u){for(var d=n._reactName,y=[];r!==null&&r!==o;){var U=r,W=U.alternate,de=U.stateNode;if(U=U.tag,W!==null&&W===o)break;U!==5&&U!==26&&U!==27||de===null||(W=de,u?(de=ol(r,d),de!=null&&y.unshift(Hl(r,de,W))):u||(de=ol(r,d),de!=null&&y.push(Hl(r,de,W)))),r=r.return}y.length!==0&&t.push({event:n,listeners:y})}var jb=/\r\n?/g,Yb=/\u0000|\uFFFD/g;function tx(t){return(typeof t=="string"?t:""+t).replace(jb,`
`).replace(Yb,"")}function nx(t,n){return n=tx(n),tx(t)===n}function tn(t,n,r,o,u,d){switch(r){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Vs(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Vs(t,""+o);else return;break;case"className":Ni(t,"class",o);break;case"tabIndex":Ni(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ni(t,r,o);break;case"style":Q0(t,o,d);return;case"data":if(n!=="object"){Ni(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Rc(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(r==="formAction"?(n!=="input"&&tn(t,n,"name",u.name,u,null),tn(t,n,"formEncType",u.formEncType,u,null),tn(t,n,"formMethod",u.formMethod,u,null),tn(t,n,"formTarget",u.formTarget,u,null)):(tn(t,n,"encType",u.encType,u,null),tn(t,n,"method",u.method,u,null),tn(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Rc(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=Ma);return;case"onScroll":o!=null&&It("scroll",t);return;case"onScrollEnd":o!=null&&It("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=Rc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":It("beforetoggle",t),It("toggle",t),cn(t,"popover",o);break;case"xlinkActuate":Ft(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ft(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ft(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ft(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ft(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ft(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ft(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ft(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ft(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":cn(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=fM.get(r)||r,cn(t,r,o);else return}Ut=!0}function Jh(t,n,r,o,u,d){switch(r){case"style":Q0(t,o,d);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")Vs(t,o);else if(typeof o=="number"||typeof o=="bigint")Vs(t,""+o);else return;break;case"onScroll":o!=null&&It("scroll",t);return;case"onScrollEnd":o!=null&&It("scrollend",t);return;case"onClick":o!=null&&(t.onclick=Ma);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ln.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),d=r.slice(2,u?r.length-7:void 0),n=t[te]||null,n=n!=null?n[r]:null,typeof n=="function"&&t.removeEventListener(d,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(d,o,u);break e}Ut=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):cn(t,r,o)}return}Ut=!0}function Qn(t,n,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":It("error",t),It("load",t);var o=!1,u=!1,d;for(d in r)if(r.hasOwnProperty(d)){var y=r[d];if(y!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:tn(t,n,d,y,r,null)}}u&&tn(t,n,"srcSet",r.srcSet,r,null),o&&tn(t,n,"src",r.src,r,null);return;case"input":It("invalid",t);var U=d=y=u=null,W=null,de=null;for(o in r)if(r.hasOwnProperty(o)){var Se=r[o];if(Se!=null)switch(o){case"name":u=Se;break;case"type":y=Se;break;case"checked":W=Se;break;case"defaultChecked":de=Se;break;case"value":d=Se;break;case"defaultValue":U=Se;break;case"children":case"dangerouslySetInnerHTML":if(Se!=null)throw Error(s(137,n));break;default:tn(t,n,o,Se,r,null)}}q0(t,d,U,W,de,y,u,!1);return;case"select":It("invalid",t),o=y=d=null;for(u in r)if(r.hasOwnProperty(u)&&(U=r[u],U!=null))switch(u){case"value":d=U;break;case"defaultValue":y=U;break;case"multiple":o=U;default:tn(t,n,u,U,r,null)}n=d,r=y,t.multiple=!!o,n!=null?Gs(t,!!o,n,!1):r!=null&&Gs(t,!!o,r,!0);return;case"textarea":It("invalid",t),d=u=o=null;for(y in r)if(r.hasOwnProperty(y)&&(U=r[y],U!=null))switch(y){case"value":o=U;break;case"defaultValue":u=U;break;case"children":d=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(91));break;default:tn(t,n,y,U,r,null)}Z0(t,o,u,d);return;case"option":for(W in r)if(r.hasOwnProperty(W)&&(o=r[W],o!=null))switch(W){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:tn(t,n,W,o,r,null)}return;case"dialog":It("beforetoggle",t),It("toggle",t),It("cancel",t),It("close",t);break;case"iframe":case"object":It("load",t);break;case"video":case"audio":for(o=0;o<Bl.length;o++)It(Bl[o],t);break;case"image":It("error",t),It("load",t);break;case"details":It("toggle",t);break;case"embed":case"source":case"link":It("error",t),It("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(de in r)if(r.hasOwnProperty(de)&&(o=r[de],o!=null))switch(de){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:tn(t,n,de,o,r,null)}return;default:if(ed(n)){for(Se in r)r.hasOwnProperty(Se)&&(o=r[Se],o!==void 0&&Jh(t,n,Se,o,r,void 0));return}}for(U in r)r.hasOwnProperty(U)&&(o=r[U],o!=null&&tn(t,n,U,o,r,null))}var qb={};function Wb(t,n,r,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,y=null,U=null,W=null,de=null,Se=null;for(ve in r){var De=r[ve];if(r.hasOwnProperty(ve)&&De!=null)switch(ve){case"checked":break;case"value":break;case"defaultValue":W=De;default:o.hasOwnProperty(ve)||tn(t,n,ve,null,o,De)}}for(var oe in o){var ve=o[oe];if(De=r[oe],o.hasOwnProperty(oe)&&(ve!=null||De!=null))switch(oe){case"type":ve!==De&&(Ut=!0),d=ve;break;case"name":ve!==De&&(Ut=!0),u=ve;break;case"checked":ve!==De&&(Ut=!0),de=ve;break;case"defaultChecked":ve!==De&&(Ut=!0),Se=ve;break;case"value":ve!==De&&(Ut=!0),y=ve;break;case"defaultValue":ve!==De&&(Ut=!0),U=ve;break;case"children":case"dangerouslySetInnerHTML":if(ve!=null)throw Error(s(137,n));break;default:ve!==De&&tn(t,n,oe,ve,o,De)}}Jf(t,y,U,W,de,Se,d,u);return;case"select":ve=y=U=oe=null;for(d in r)if(W=r[d],r.hasOwnProperty(d)&&W!=null)switch(d){case"value":break;case"multiple":ve=W;default:o.hasOwnProperty(d)||tn(t,n,d,null,o,W)}for(u in o)if(d=o[u],W=r[u],o.hasOwnProperty(u)&&(d!=null||W!=null))switch(u){case"value":d!==W&&(Ut=!0),oe=d;break;case"defaultValue":d!==W&&(Ut=!0),U=d;break;case"multiple":d!==W&&(Ut=!0),y=d;default:d!==W&&tn(t,n,u,d,o,W)}n=U,r=y,o=ve,oe!=null?Gs(t,!!r,oe,!1):!!o!=!!r&&(n!=null?Gs(t,!!r,n,!0):Gs(t,!!r,r?[]:"",!1));return;case"textarea":ve=oe=null;for(U in r)if(u=r[U],r.hasOwnProperty(U)&&u!=null&&!o.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:tn(t,n,U,null,o,u)}for(y in o)if(u=o[y],d=r[y],o.hasOwnProperty(y)&&(u!=null||d!=null))switch(y){case"value":u!==d&&(Ut=!0),oe=u;break;case"defaultValue":u!==d&&(Ut=!0),ve=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&tn(t,n,y,u,o,d)}W0(t,oe,ve);return;case"option":for(var We in r)if(oe=r[We],r.hasOwnProperty(We)&&oe!=null&&!o.hasOwnProperty(We))switch(We){case"selected":t.selected=!1;break;default:tn(t,n,We,null,o,oe)}for(W in o)if(oe=o[W],ve=r[W],o.hasOwnProperty(W)&&oe!==ve&&(oe!=null||ve!=null))switch(W){case"selected":oe!==ve&&(Ut=!0),t.selected=oe&&typeof oe!="function"&&typeof oe!="symbol";break;default:tn(t,n,W,oe,o,ve)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var at in r)oe=r[at],r.hasOwnProperty(at)&&oe!=null&&!o.hasOwnProperty(at)&&tn(t,n,at,null,o,oe);for(de in o)if(oe=o[de],ve=r[de],o.hasOwnProperty(de)&&oe!==ve&&(oe!=null||ve!=null))switch(de){case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(s(137,n));break;default:tn(t,n,de,oe,o,ve)}return;default:if(ed(n)){for(var Ct in r)oe=r[Ct],r.hasOwnProperty(Ct)&&oe!==void 0&&!o.hasOwnProperty(Ct)&&Jh(t,n,Ct,void 0,o,oe);for(Se in o)oe=o[Se],ve=r[Se],!o.hasOwnProperty(Se)||oe===ve||oe===void 0&&ve===void 0||Jh(t,n,Se,oe,o,ve);return}}for(var fe in r)oe=r[fe],r.hasOwnProperty(fe)&&oe!=null&&!o.hasOwnProperty(fe)&&tn(t,n,fe,null,o,oe);for(De in o)oe=o[De],ve=r[De],!o.hasOwnProperty(De)||oe===ve||oe==null&&ve==null||tn(t,n,De,oe,o,ve)}function ix(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zb(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],d=u.transferSize,y=u.initiatorType,U=u.duration;if(d&&U&&ix(y)){for(y=0,U=u.responseEnd,o+=1;o<r.length;o++){var W=r[o],de=W.startTime;if(de>U)break;var Se=W.transferSize,De=W.initiatorType;Se&&ix(De)&&(W=W.responseEnd,y+=Se*(W<U?1:(U-de)/(W-de)))}if(--o,n+=8*(d+y)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var $h=null,ep=null;function kl(t){return t.nodeType===9?t:t.ownerDocument}function ax(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function rx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function sx(t,n,r,o){return r=kl(r).createElement(t),r[D]=o,r[te]=n,Qn(r,t,n),bt(r),r}function tp(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var np=null;function Kb(){var t=window.event;return t&&t.type==="popstate"?t===np?!1:(np=t,!0):(np=null,!1)}var ip=typeof setTimeout=="function"?setTimeout:void 0,Qb=typeof clearTimeout=="function"?clearTimeout:void 0,ox=typeof Promise=="function"?Promise:void 0,lx=typeof requestAnimationFrame=="function"?requestAnimationFrame:ip,Jb=typeof queueMicrotask=="function"?queueMicrotask:typeof ox<"u"?function(t){return ox.resolve(null).then(t).catch($b)}:ip;function $b(t){setTimeout(function(){throw t})}function Fr(t){return t==="head"}function cx(t,n){var r=n,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),wo(n);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")fp(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,fp(r);for(var d=r.firstChild;d;){var y=d.nextSibling,U=d.nodeName;d[Ye]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&d.rel.toLowerCase()==="stylesheet"||r.removeChild(d),d=y}}else r==="body"&&fp(t.ownerDocument.body);r=u}while(r);wo(n)}function ux(t,n){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function fx(t,n,r){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var d=n[u];0<d.width&&0<d.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function dx(t,n){t=t.style,n=n.style;var r=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(r=n.display,t.display=r==null||typeof r=="boolean"?"":r,r=n.margin,r!=null?t.margin=r:(r=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function eE(t,n,r){return r=r.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function ap(t){var n=t.getBoundingClientRect(),r=getComputedStyle(t);return eE(n,r,t)}function tE(t){return t.documentElement.clientHeight}function nE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function iE(t,n,r,o,u,d,y,U,W){var de=n.nodeType===9?n:n.ownerDocument;try{var Se=de.startViewTransition({update:function(){var oe=de.defaultView,ve=oe.navigation&&oe.navigation.transition,We=de.fonts.status;o();var at=[];if(We==="loaded"&&(tE(de),de.fonts.status==="loading"&&at.push(de.fonts.ready)),We=at.length,t!==null)for(var Ct=t.suspenseyImages,fe=0,ie=0;ie<Ct.length;ie++){var pe=Ct[ie];if(!pe.complete){var Ce=pe.getBoundingClientRect();if(0<Ce.bottom&&0<Ce.right&&Ce.top<oe.innerHeight&&Ce.left<oe.innerWidth){if(fe+=Lx(pe),fe>Fu){at.length=We;break}pe=new Promise(nE.bind(pe)),at.push(pe)}}}if(0<at.length)return oe=Promise.race([Promise.all(at),new Promise(function(it){return setTimeout(it,500)})]).then(u,u),(ve?Promise.allSettled([ve.finished,oe]):oe).then(d,d);if(u(),ve)return ve.finished.then(d,d);d()},types:r});de.__reactViewTransition=Se;var De=[];return Se.ready.then(function(){for(var oe=de.documentElement.getAnimations({subtree:!0}),ve=0;ve<oe.length;ve++){var We=oe[ve],at=We.effect,Ct=at.pseudoElement;if(Ct!=null&&Ct.startsWith("::view-transition")){De.push(We),We=at.getKeyframes();for(var fe=Ct=void 0,ie=!0,pe=0;pe<We.length;pe++){var Ce=We[pe],it=Ce.width;if(Ct===void 0)Ct=it;else if(Ct!==it){ie=!1;break}if(it=Ce.height,fe===void 0)fe=it;else if(fe!==it){ie=!1;break}delete Ce.width,delete Ce.height,Ce.transform==="none"&&delete Ce.transform}ie&&Ct!==void 0&&fe!==void 0&&(at.setKeyframes(We),ie=getComputedStyle(at.target,at.pseudoElement),ie.width!==Ct||ie.height!==fe)&&(ie=We[0],ie.width=Ct,ie.height=fe,ie=We[We.length-1],ie.width=Ct,ie.height=fe,at.setKeyframes(We))}}y()},function(oe){de.__reactViewTransition===Se&&(de.__reactViewTransition=null);try{if(typeof oe=="object"&&oe!==null)switch(oe.name){case"InvalidStateError":(oe.message==="View transition was skipped because document visibility state is hidden."||oe.message==="Skipping view transition because document visibility state has become hidden."||oe.message==="Skipping view transition because viewport size changed."||oe.message==="Transition was aborted because of invalid state")&&(oe=null)}oe!==null&&W(oe)}finally{o(),u(),y()}}),Se.finished.finally(function(){for(var oe=0;oe<De.length;oe++)De[oe].cancel();de.__reactViewTransition===Se&&(de.__reactViewTransition=null),U()}),Se}catch{return o(),u(),y(),null}}function bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var d=r[u].effect;d!==null&&d.target===t&&d.pseudoElement===n&&o.push(r[u])}return o},bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function hx(t){return{name:t,group:new bs("group",t),imagePair:new bs("image-pair",t),old:new bs("old",t),new:new bs("new",t)}}function Fi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Fi.prototype.addEventListener=function(t,n,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(mx(d,t,n,r)===-1){var y=this,U=n;r!=null&&typeof r!="boolean"&&r.once===!0&&(U=function(W){y.removeEventListener(t,n,r),typeof n=="function"?n.call(this,W):n.handleEvent(W)}),o!==null&&(u=y.removeEventListener.bind(y,t,n,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=So(r),d.push({type:t,listener:n,optionsOrUseCapture:r,attachedListener:U,cleanup:u}),m(this._fragmentFiber.child,!1,aE,t,U,o)}this._eventListeners=d}};function aE(t,n,r,o){return S(t).addEventListener(n,r,o),!1}Fi.prototype.removeEventListener=function(t,n,r){var o=this._eventListeners;if(o!==null&&(n=mx(o,t,n,r),n!==-1)){var u=o[n];r=u.attachedListener;var d=u.cleanup;u=So(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,rE,t,r,u),o.splice(n,1),d!==null&&d()}};function rE(t,n,r,o){return S(t).removeEventListener(n,r,o),!1}function So(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function px(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function mx(t,n,r,o){if(t.length===0)return-1;o=px(o);for(var u=0;u<t.length;u++){var d=t[u];if(d.type===n&&d.listener===r&&px(d.optionsOrUseCapture)===o)return u}return-1}Fi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=S(n);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var d=r[u];o.addEventListener(d.type,d.attachedListener,So(d.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)d=r[u],o.removeEventListener(d.type,d.attachedListener,So(d.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Fi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,gx,t,void 0,void 0)};function gx(t,n){return t.tag===6?!1:(t=S(t),vE(t,n))}Fi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,rp,n,void 0,void 0);for(var r=n.length-1;0<=r&&!gx(n[r],t);r--);};function rp(t,n){return n.push(t),!1}Fi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=S(t),t=kl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,sE,t,void 0,void 0))};function sE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Fi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,oE,t,void 0,void 0)};function oE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Fi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,lE,t,void 0,void 0);for(var r=n=0;r<ha.length;r++){var o=ha[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):ha[n++]=o}ha.length=n}};function lE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var ha=[],sp=!1;function cE(t,n,r){ha.push({fragmentInstance:t,observer:n,instance:r}),sp||(sp=!0,_E(function(){sp=!1;var o=ha;ha=[];for(var u=0;u<o.length;u++){var d=o[u];d.observer.unobserve(d.instance)}}))}Fi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,uE,t,void 0,void 0),t};function uE(t,n){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),n.push.apply(n,r.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Fi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Fi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];m(this._fragmentFiber.child,!1,rp,r,void 0,void 0);var o=S(n);if(r.length===0){if(r=o,x(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(r=n)}n=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=b(n)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(r[0]),u=S(r[r.length-1]);var d=x(this._fragmentFiber)?n.parentElement:o;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),U=u.compareDocumentPosition(t),W=y&Node.DOCUMENT_POSITION_CONTAINED_BY||U&Node.DOCUMENT_POSITION_CONTAINED_BY;return U=o&&d&&y&Node.DOCUMENT_POSITION_FOLLOWING&&U&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||d&&u===t||W||U?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!d&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||fE(n,this._fragmentFiber,r[0],r[r.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function fE(t,n,r,o,u){var d=k(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!d)e:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){r=!0;break e}d=d.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=u.ownerDocument,u===d||u===d.documentElement||u===d.body;e:{for(d=n,n=_(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break e}d=d.return}d=!1}return d}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===r)&&(n=z(r,d,I),n===null?n=!1:(m(n,!0,B,d,r),d=M,M=null,n=d!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===o)&&(n=z(o,d,I),n===null?n=!1:(m(n,!0,R,d,o),d=M,F=M=null,n=d!==null)),n):!1}function vx(t,n){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Fi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,rp,n,void 0,void 0);var r=t!==!1;if(n.length===0){var o=b(this._fragmentFiber);if(o=r?o[1]||o[0]||_(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),vx(t,r);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?n.length-1:0;o!==(r?-1:n.length);){var u=n[o];u.tag===6?(u=S(u),vx(u,r)):S(u).scrollIntoView(t),o+=r?-1:1}};function dE(t,n){return t=S(t),_x(t,n),!1}function _x(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function xx(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,So(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){for(var y=0,U=0;U<ha.length;U++){var W=ha[U];(W.fragmentInstance!==n||W.observer!==d||W.instance!==t)&&(ha[y++]=W)}ha.length=y,d.observe(t)}),_x(t,n))}function hE(t,n){var r=n._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,So(u.optionsOrUseCapture))}t.nodeType!==3&&(r=n._observers,r!==null&&r.forEach(function(d){typeof d.rootMargin=="string"?cE(n,d,t):d.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function op(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":op(r),C(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function pE(t,n,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=$i(t.nextSibling),t===null)break}return null}function mE(t,n,r){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=$i(t.nextSibling),t===null))return null;return t}function yx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=$i(t.nextSibling),t===null))return null;return t}function lp(t){return t.data==="$?"||t.data==="$~"}function cp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function gE(t,n){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||r.readyState!=="loading")n();else{var o=function(){n(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function $i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var up=null;function Sx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(n===0)return $i(t.nextSibling);n--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||n++}t=t.nextSibling}return null}function Mx(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(n===0)return t;n--}else r!=="/$"&&r!=="/&"||n++}t=t.previousSibling}return null}function vE(t,n){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function _E(t){lx(function(){lx(function(n){return t(n)})})}function bx(t,n,r){switch(n=kl(r),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Ex(t,n,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&tn(t,n,o,null,qb,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ma&&(t.onclick=null),C(t)}function fp(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);C(t)}var ea=new Map,Tx=new Set;function Gl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var tr=we.d;we.d={f:xE,r:yE,D:SE,C:ME,L:bE,m:EE,X:AE,S:TE,M:wE};function xE(){var t=tr.f(),n=Ru();return t||n}function yE(t){var n=Re(t);n!==null&&n.tag===5&&n.type==="form"?wv(n):tr.r(t)}var Mo=typeof document>"u"?null:document;function Ax(t,n,r){var o=Mo;if(o&&typeof n=="string"&&n){var u=Yi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),Tx.has(u)||(Tx.add(u),t={rel:t,crossOrigin:r,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Qn(n,"link",t),bt(n),o.head.appendChild(n)))}}function SE(t){tr.D(t),Ax("dns-prefetch",t,null)}function ME(t,n){tr.C(t,n),Ax("preconnect",t,n)}function bE(t,n,r){tr.L(t,n,r);var o=Mo;if(o&&t&&n){var u='link[rel="preload"][as="'+Yi(n)+'"]';n==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+Yi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+Yi(r.imageSizes)+'"]')):u+='[href="'+Yi(t)+'"]';var d=u;switch(n){case"style":d=bo(t);break;case"script":d=Eo(t)}if(!(ea.has(d)||(t=O({rel:"preload",href:n==="image"&&r&&r.imageSrcSet?void 0:t,as:n},r),ea.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(Vl(d))||n==="script"&&o.querySelector(Xl(d))))){var y=o.createElement("link");Qn(y,"link",t),n==="style"&&(y[tt]=!0,y.onload=y.onerror=function(){Wt(y)}),bt(y),o.head.appendChild(y)}}}function EE(t,n){tr.m(t,n);var r=Mo;if(r&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Yi(o)+'"][href="'+Yi(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Eo(t)}if(!ea.has(d)&&(t=O({rel:"modulepreload",href:t},n),ea.set(d,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Xl(d)))return}o=r.createElement("link"),Qn(o,"link",t),bt(o),r.head.appendChild(o)}}}function TE(t,n,r){tr.S(t,n,r);var o=Mo;if(o&&t){var u=mt(o).hoistableStyles,d=bo(t);n=n||"default";var y=u.get(d);if(!y){var U={loading:0,preload:null};if(y=o.querySelector(Vl(d)))U.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},r),(r=ea.get(d))&&dp(t,r);var W=y=o.createElement("link");bt(W),Qn(W,"link",t),W._p=new Promise(function(de,Se){W.onload=de,W.onerror=Se}),W.addEventListener("load",function(){U.loading|=1}),W.addEventListener("error",function(){U.loading|=2}),U.loading|=4,zu(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:U},u.set(d,y)}}}function AE(t,n){tr.X(t,n);var r=Mo;if(r&&t){var o=mt(r).hoistableScripts,u=Eo(t),d=o.get(u);d||(d=r.querySelector(Xl(u)),d||(t=O({src:t,async:!0},n),(n=ea.get(u))&&hp(t,n),d=r.createElement("script"),bt(d),Qn(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function wE(t,n){tr.M(t,n);var r=Mo;if(r&&t){var o=mt(r).hoistableScripts,u=Eo(t),d=o.get(u);d||(d=r.querySelector(Xl(u)),d||(t=O({src:t,async:!0,type:"module"},n),(n=ea.get(u))&&hp(t,n),d=r.createElement("script"),bt(d),Qn(d,"link",t),r.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function wx(t,n,r,o){var u=(u=Xe.current)?Gl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=bo(r.href),n=mt(u).hoistableStyles,o=n.get(r),o||(o={type:"style",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=bo(r.href);var d=mt(u).hoistableStyles,y=d.get(t);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,y),(d=u.querySelector(Vl(t)))?d._p||(y.instance=d,y.state.loading=5):(d=ea.get(t),d||(d={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},ea.set(t,d)),CE(u,t,d,y.state))),n&&o===null)throw Error(s(528,""));return y}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=r.async,r=r.src,typeof r=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(r=Eo(r),n=mt(u).hoistableScripts,o=n.get(r),o||(o={type:"script",instance:null,count:0,state:null},n.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function bo(t){return'href="'+Yi(t)+'"'}function Vl(t){return'link[rel="stylesheet"]['+t+"]"}function Cx(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function CE(t,n,r,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[tt]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[tt]=!0,n.onload=n.onerror=Wt.bind(null,n),Qn(n,"link",r),bt(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Eo(t){return'[src="'+Yi(t)+'"]'}function Xl(t){return"script[async]"+t}function Rx(t,n,r){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Yi(r.href)+'"]');if(o)return n.instance=o,bt(o),o;var u=O({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),bt(o),Qn(o,"style",u),zu(o,r.precedence,t),n.instance=o;case"stylesheet":u=bo(r.href);var d=t.querySelector(Vl(u));if(d)return n.state.loading|=4,n.instance=d,bt(d),d;o=Cx(r),(u=ea.get(u))&&dp(o,u),d=(t.ownerDocument||t).createElement("link"),bt(d);var y=d;return y._p=new Promise(function(U,W){y.onload=U,y.onerror=W}),Qn(d,"link",o),n.state.loading|=4,zu(d,r.precedence,t),n.instance=d;case"script":return d=Eo(r.src),(u=t.querySelector(Xl(d)))?(n.instance=u,bt(u),u):(o=r,(u=ea.get(d))&&(o=O({},r),hp(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),bt(u),Qn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,zu(o,r.precedence,t));return n.instance}function zu(t,n,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,y=0;y<o.length;y++){var U=o[y];if(U.dataset.precedence===n)d=U;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(t,n.firstChild))}function dp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function hp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Iu=null;function Dx(t,n,r){if(Iu===null){var o=new Map,u=Iu=new Map;u.set(r,o)}else u=Iu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var d=r[u];if(!(d[Ye]||d[D]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(n)||"";y=t+y;var U=o.get(y);U?U.push(d):o.set(y,[d])}}return o}function pp(t,n,r){t=t.ownerDocument||t,t.head.insertBefore(r,n==="title"?t.querySelector("head > title"):null)}function RE(t,n,r){if(r===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Nx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Ux(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Lx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ox(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Lx(n),t.suspenseyImages.push(n)),t=UE.bind(t),n.decode().then(t,t))}function DE(t,n,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=bo(o.href),d=n.querySelector(Vl(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=jl.bind(t),n.then(t,t)),r.state.loading|=4,r.instance=d,bt(d);return}d=n.ownerDocument||n,o=Cx(o),(u=ea.get(u))&&dp(o,u),d=d.createElement("link"),bt(d);var y=d;y._p=new Promise(function(U,W){y.onload=U,y.onerror=W}),Qn(d,"link",o),r.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=jl.bind(t),n.addEventListener("load",r),n.addEventListener("error",r))}}var Fu=0;function NE(t,n){return t.stylesheets&&t.count===0&&Hu(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&Fu===0&&(Fu=62500*Zb());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>Fu?50:800)+n);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Px(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Hu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function jl(){this.count--,Px(this)}function UE(){this.imgCount--,Px(this)}var Bu=null;function Hu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Bu=new Map,n.forEach(LE,t),Bu=null,jl.call(t))}function LE(t,n){if(!(n.state.loading&4)){var r=Bu.get(t);if(r)var o=r.get(null);else{r=new Map,Bu.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var y=u[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(r.set(y.dataset.precedence,y),o=y)}o&&r.set(null,o)}u=n.instance,y=u.getAttribute("data-precedence"),d=r.get(y)||o,d===o&&r.set(null,u),r.set(y,u),this.count++,o=jl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var To={$$typeof:j,Provider:null,Consumer:null,_currentValue:ct,_currentValue2:ct,_threadCount:0};function OE(t,n,r,o,u,d,y,U,W){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pr(0),this.hiddenUpdates=pr(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=W,this.transitionTypes=null,this.incompleteTransitions=new Map}function zx(t,n,r,o,u,d,y,U,W,de,Se,De){return t=new OE(t,n,r,y,W,de,Se,De,U),n=1,d===!0&&(n|=24),d=yi(3,null,null,n),t.current=d,d.stateNode=t,n=Rd(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:r,cache:n},Ld(d),t}function Ix(t){return t?(t=Ks,t):Ks}function Fx(t,n,r,o,u,d){u=Ix(u),o.context===null?o.context=u:o.pendingContext=u,o=Ar(n),o.payload={element:r},d=d===void 0?null:d,d!==null&&(o.callback=d),r=wr(t,o,n),r!==null&&(Ei(r,t,n),Ml(r,t,n))}function Bx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<n?r:n}}function mp(t,n){Bx(t,n),(t=t.alternate)&&Bx(t,n)}function Hx(t){if(t.tag===13||t.tag===31){var n=ss(t,67108864);n!==null&&Ei(n,t,67108864),mp(t,67108864)}}function kx(t){if(t.tag===13||t.tag===31){var n=Ii();n=is(n);var r=ss(t,n);r!==null&&Ei(r,t,n),mp(t,n)}}var Ao=!0;function PE(t,n,r,o){var u=xe.T;xe.T=null;var d=we.p;try{we.p=2,gp(t,n,r,o)}finally{we.p=d,xe.T=u}}function zE(t,n,r,o){var u=xe.T;xe.T=null;var d=we.p;try{we.p=8,gp(t,n,r,o)}finally{we.p=d,xe.T=u}}function gp(t,n,r,o){if(Ao){var u=vp(o);if(u===null)Qh(t,n,o,ku,r),Vx(t,o);else if(FE(u,t,n,r,o))o.stopPropagation();else if(Vx(t,o),n&4&&-1<IE.indexOf(t)){for(;u!==null;){var d=Re(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=xi(d.pendingLanes);if(y!==0){var U=d;for(U.pendingLanes|=2,U.entangledLanes|=2;y;){var W=1<<31-St(y);U.entanglements[1]|=W,y&=~W}Ua(d),(Kt&6)===0&&(Au=qe()+500,Fl(0))}}break;case 31:case 13:U=ss(d,2),U!==null&&Ei(U,d,2),Ru(),mp(d,2)}if(d=vp(o),d===null&&Qh(t,n,o,ku,r),d===u)break;u=d}u!==null&&o.stopPropagation()}else Qh(t,n,o,null,r)}}function vp(t){return t=nd(t),_p(t)}var ku=null;function _p(t){if(ku=null,t=k(t),t!==null){var n=c(t);if(n===null)t=null;else{var r=n.tag;if(r===13){if(t=f(n),t!==null)return t;t=null}else if(r===31){if(t=h(n),t!==null)return t;t=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ku=t,null}function Gx(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ft()){case yt:return 2;case re:return 8;case ae:case Ee:return 32;case ke:return 268435456;default:return 32}default:return 32}}var xp=!1,Br=null,Hr=null,kr=null,Yl=new Map,ql=new Map,Gr=[],IE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Vx(t,n){switch(t){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":Hr=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Yl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ql.delete(n.pointerId)}}function Wl(t,n,r,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:r,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=Re(n),n!==null&&Hx(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function FE(t,n,r,o,u){switch(n){case"focusin":return Br=Wl(Br,t,n,r,o,u),!0;case"dragenter":return Hr=Wl(Hr,t,n,r,o,u),!0;case"mouseover":return kr=Wl(kr,t,n,r,o,u),!0;case"pointerover":var d=u.pointerId;return Yl.set(d,Wl(Yl.get(d)||null,t,n,r,o,u)),!0;case"gotpointercapture":return d=u.pointerId,ql.set(d,Wl(ql.get(d)||null,t,n,r,o,u)),!0}return!1}function Xx(t){var n=k(t.target);if(n!==null){var r=c(n);if(r!==null){if(n=r.tag,n===13){if(n=f(r),n!==null){t.blockedOn=n,vr(t.priority,function(){kx(r)});return}}else if(n===31){if(n=h(r),n!==null){t.blockedOn=n,vr(t.priority,function(){kx(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var r=vp(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);td=o,r.target.dispatchEvent(o),td=null}else return n=Re(r),n!==null&&Hx(n),t.blockedOn=r,!1;n.shift()}return!0}function jx(t,n,r){Gu(t)&&r.delete(n)}function BE(){xp=!1,Br!==null&&Gu(Br)&&(Br=null),Hr!==null&&Gu(Hr)&&(Hr=null),kr!==null&&Gu(kr)&&(kr=null),Yl.forEach(jx),ql.forEach(jx)}function Vu(t,n){t.blockedOn===n&&(t.blockedOn=null,xp||(xp=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,BE)))}var Xu=null;function Yx(t){Xu!==t&&(Xu=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){Xu===t&&(Xu=null);for(var n=0;n<t.length;n+=3){var r=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if(_p(o||r)===null)continue;break}var d=Re(r);d!==null&&(t.splice(n,3),n-=3,eh(d,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function wo(t){function n(W){return Vu(W,t)}Br!==null&&Vu(Br,t),Hr!==null&&Vu(Hr,t),kr!==null&&Vu(kr,t),Yl.forEach(n),ql.forEach(n);for(var r=0;r<Gr.length;r++){var o=Gr[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Gr.length&&(r=Gr[0],r.blockedOn===null);)Xx(r),r.blockedOn===null&&Gr.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],d=r[o+1],y=u[te]||null;if(typeof d=="function")y||Yx(r);else if(y){var U=null;if(d&&d.hasAttribute("formAction")){if(u=d,y=d[te]||null)U=y.formAction;else if(_p(u)!==null)continue}else U=y.action;typeof U=="function"?r[o+1]=U:(r.splice(o,3),o-=3),Yx(r)}}}function qx(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function yp(t){this._internalRoot=t}ju.prototype.render=yp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var r=n.current,o=Ii();Fx(r,o,t,n,null,null)},ju.prototype.unmount=yp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Fx(t.current,2,null,t,null,null),Ru(),n[_e]=null}};function ju(t){this._internalRoot=t}ju.prototype.unstable_scheduleHydration=function(t){if(t){var n=ka();t={blockedOn:null,target:t,priority:n};for(var r=0;r<Gr.length&&n!==0&&n<Gr[r].priority;r++);Gr.splice(r,0,t),r===0&&Xx(t)}};var Wx=e.version;if(Wx!=="19.3.1")throw Error(s(527,Wx,"19.3.1"));we.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var HE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:xe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yu.isDisabled&&Yu.supportsFiber)try{nt=Yu.inject(HE),Ke=Yu}catch{}}return Kl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var r=!1,o="",u=Iv,d=Fv,y=Bv;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=zx(t,1,!1,null,null,r,o,null,u,d,y,qx),t[_e]=n.current,Kh(t),new yp(n)},Kl.hydrateRoot=function(t,n,r){if(!l(t))throw Error(s(299));var o=!1,u="",d=Iv,y=Fv,U=Bv,W=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(d=r.onUncaughtError),r.onCaughtError!==void 0&&(y=r.onCaughtError),r.onRecoverableError!==void 0&&(U=r.onRecoverableError),r.formState!==void 0&&(W=r.formState)),n=zx(t,1,!0,n,r??null,o,u,W,d,y,U,qx),n.context=Ix(null),r=n.current,o=Ii(),o=is(o),u=Ar(o),u.callback=null,wr(r,u,o),r=o,n.current.lanes=r,An(n,r),Ua(n),t[_e]=n.current,Kh(t),new ju(n)},Kl.version="19.3.1",Kl}var ay;function JE(){if(ay)return Mp.exports;ay=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Mp.exports=QE(),Mp.exports}var $E=JE();const eT="modulepreload",tT=function(a){return"/assets/gallery/gradient-studio/"+a},ry={},Lf=function(e,i,s){let l=Promise.resolve();if(i&&i.length>0){let f=function(g){return Promise.all(g.map(v=>Promise.resolve(v).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),p=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));l=f(i.map(g=>{if(g=tT(g),g in ry)return;ry[g]=!0;const v=g.endsWith(".css"),m=v?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${m}`))return;const _=document.createElement("link");if(_.rel=v?"stylesheet":eT,v||(_.as="script"),_.crossOrigin="",_.href=g,p&&_.setAttribute("nonce",p),document.head.appendChild(_),v)return new Promise((x,b)=>{_.addEventListener("load",x),_.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${g}`)))})}))}function c(f){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=f,window.dispatchEvent(h),!h.defaultPrevented)throw f}return l.then(f=>{for(const h of f||[])h.status==="rejected"&&c(h.reason);return e().catch(c)})};var Oe=m0();function nT(){const a=Oe.useRef(null),e=Oe.useRef(null),[i,s]=Oe.useState(!1),[l,c]=Oe.useState(!0),f=Oe.useRef(void 0),h=Oe.useRef(!1);function p(){clearTimeout(f.current),c(!0),f.current=setTimeout(()=>c(!1),2200)}function g(){const m=a.current;m&&(h.current=!0,s(!0),document.fullscreenEnabled&&m.requestFullscreen&&m.requestFullscreen().catch(()=>{}))}function v(){h.current=!1,a.current&&document.fullscreenElement===a.current?document.exitFullscreen().catch(p):s(!1)}return Oe.useEffect(()=>{let m=!1;function _(){a.current&&document.fullscreenElement===a.current?(m=!0,h.current||document.exitFullscreen().catch(p)):m&&(m=!1,h.current=!1,s(!1))}return document.addEventListener("fullscreenchange",_),()=>document.removeEventListener("fullscreenchange",_)},[]),Oe.useLayoutEffect(()=>{var _;if(!i)return;const m=e.current;return(_=a.current)==null||_.focus({preventScroll:!0}),p(),()=>{clearTimeout(f.current),m==null||m.focus({preventScroll:!0})}},[i]),{stage:a,trigger:e,active:i,controlsVisible:l,enter:g,exit:v,revealControls:p}}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),F1=(...a)=>a.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=Oe.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:f,...h},p)=>Oe.createElement("svg",{ref:p,...aT,width:e,height:e,stroke:a,strokeWidth:s?Number(i)*24/Number(e):i,className:F1("lucide",l),...h},[...f.map(([g,v])=>Oe.createElement(g,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=(a,e)=>{const i=Oe.forwardRef(({className:s,...l},c)=>Oe.createElement(rT,{ref:c,iconNode:e,className:F1(`lucide-${iT(a)}`,s),...l}));return i.displayName=`${a}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=kt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=kt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=kt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=kt("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=kt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cT=kt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=kt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=kt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=kt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dT=kt("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=kt("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=kt("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pT=kt("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mT=kt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gT=kt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vT=kt("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _T=kt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xT=kt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yT=kt("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ST=kt("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MT=kt("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bT=kt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ET=kt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Es=kt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TT=kt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=kt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AT=kt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wT=kt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CT=kt("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=kt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RT=kt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=kt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DT=kt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=kt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NT=kt("Waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=kt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Jr=["soft","halftone","tiles","dither","organic-lines","straight-lines","hatching"],UT={soft:"Soft field",halftone:"Halftone",tiles:"Tiles",dither:"Dither","organic-lines":"Organic lines","straight-lines":"Straight lines",hatching:"Hatching"};function Rp(a){return a==="organic-lines"||a==="straight-lines"||a==="hatching"}function H1(a){return a==="halftone"||a==="tiles"||a==="dither"}const k1=.5,G1=-30,vc={layers:8,points:16,samples:3600},pi=()=>crypto.randomUUID(),En=a=>structuredClone(a);function g0(a="mesh"){const e=["#23285c","#8a9fbb","#f0b598","#e36944"],i=[.6,.48,.48,.4];return{id:pi(),name:a==="mesh"?"Color field":a==="linear"?"Linear gradient":"Radial glow",kind:a,visible:!0,locked:!1,opacity:1,blend:"normal",start:{x:.15,y:.8},end:{x:.85,y:.2},center:{x:.5,y:.5},radius:{x:.55,y:.55},stops:[{id:pi(),color:e[0],opacity:1,position:0},{id:pi(),color:e[2],opacity:1,position:1}],points:e.map((s,l)=>({id:pi(),color:s,opacity:1,x:[.14,.66,.33,.83][l],y:[.24,.12,.72,.8][l],radius:i[l],radiusY:i[l],rotation:0,influence:1,falloff:2})),motion:{spin:0,drift:.13,wave:0,ripple:0,stir:.24,flow:0,scale:2,direction:1,phase:0},interaction:{radius:.27,strength:.8,decay:1},surface:{kind:"soft",halftoneMode:"dots",dotSize:.84,ink:k1,lineAngle:G1,grain:.025,dither:1,glow:.05,edge:.12,minCell:4,maxCell:32,detail:.6,blackCutoff:.04,spacing:6,contrast:.55,retention:.85,gap:1.5,numerals:!1},gesture:[]}}function V1(){return{version:3,variation:"free",id:pi(),name:"Untitled study",seed:421,aspect:4/3,duration:12,background:null,layers:[]}}function LT(a){const e=g0(a);return e.points=[{...e.points[0],x:.35,y:.5,color:"#808080",radius:.36,radiusY:.36}],e.stops[0].color="#444444",e.stops[1].color="#cccccc",e.motion={...e.motion,stir:0,drift:0},e.surface={...e.surface,grain:0,dither:0,glow:0,edge:0},e}function Xo(){return{...V1(),background:"#11131c",layers:[g0()]}}function wi(a,e){if(!a||typeof a!="object"||Array.isArray(a))throw Error(`${e} must be an object.`);return a}function At(a,e,i,s){if(typeof a!="number"||!Number.isFinite(a)||a<e||a>i)throw Error(`${s} must be between ${e} and ${i}.`);return a}function Dp(a,e,i=120){if(typeof a!="string"||!a.trim()||a.length>i)throw Error(`${e} is missing or too long.`);return a}function Zu(a){if(typeof a!="boolean")throw Error("Invalid boolean setting.");return a}function Ql(a,e){if(!e.includes(a))throw Error(`Unsupported setting: ${String(a).slice(0,40)}.`);return a}function Np(a){if(typeof a!="string"||!/^#[\da-f]{6}$/i.test(a))throw Error("Colors must be six-digit hex values.");return a.toLowerCase()}function Co(a,e=-2,i=3){const s=wi(a,"Position");return{x:At(s.x,e,i,"X"),y:At(s.y,e,i,"Y")}}function jo(a,e,i,s){if(!Array.isArray(a)||a.length<e||a.length>i)throw Error(`${s} must contain ${e}–${i} items.`);return a}function OT(a){const e=wi(a,"Project");if(e.version!==1&&e.version!==2)return a;const i=En(e);return i.version=3,i.variation="free",i.layers=jo(i.layers,1,vc.layers,"Layers").map(s=>{const l=wi(s,"Layer"),c=wi(l.motion,"Motion"),f=wi(l.surface,"Surface");let h=f;if(e.version===1){const{folds:p,depth:g,...v}=f;h={...v,kind:f.kind==="fold"?"soft":f.kind,minCell:4,maxCell:32,detail:.6,blackCutoff:.04,gap:Math.min(3.2,Number(f.gap)*Number(f.spacing))}}return{...l,motion:e.version===1?{...c,flow:0}:c,points:jo(l.points,1,vc.points,"Mesh points").map(p=>{const g=wi(p,"Point");return{...g,radiusY:g.radius,rotation:0,influence:1}}),surface:{...h,halftoneMode:f.kind==="halftone"?"overlay":"dots",dotSize:.84}}}),i}function pm(a){return!!a&&typeof a=="object"&&[1,2].includes(a.version)}function Of(a){const e=wi(OT(a),"Project");if(e.version!==3)throw Error("Unsupported project version. Expected version 1, 2 or 3.");const i=new Set,s=l=>{const c=Dp(l,"ID");if(i.has(c))throw Error("Duplicate project object ID.");return i.add(c),c};return{version:3,variation:Ql(e.variation,["free","bounded"]),id:s(e.id),name:Dp(e.name,"Project name"),seed:At(e.seed,0,2147483647,"Seed"),aspect:At(e.aspect,.25,4,"Aspect ratio"),duration:At(e.duration,2,60,"Duration"),background:e.background===null?null:Np(e.background),layers:jo(e.layers,0,vc.layers,"Layers").map(l=>{const c=wi(l,"Layer"),f=wi(c.motion,"Motion"),h=wi(c.surface,"Surface"),p=wi(c.interaction,"Interaction");let g=-1;return{id:s(c.id),name:Dp(c.name,"Layer name"),kind:Ql(c.kind,["linear","radial","mesh"]),visible:Zu(c.visible),locked:Zu(c.locked),opacity:At(c.opacity,0,1,"Opacity"),blend:Ql(c.blend,["normal","multiply","screen","overlay"]),start:Co(c.start),end:Co(c.end),center:Co(c.center),radius:Co(c.radius,.01,3),stops:jo(c.stops,2,8,"Color stops").map(v=>{const m=wi(v,"Stop");return{id:s(m.id),color:Np(m.color),opacity:At(m.opacity,0,1,"Stop opacity"),position:At(m.position,0,1,"Stop position")}}).sort((v,m)=>v.position-m.position),points:jo(c.points,1,16,"Mesh points").map(v=>{const m=wi(v,"Point");return{id:s(m.id),...Co(m),color:Np(m.color),opacity:At(m.opacity,0,1,"Point opacity"),radius:At(m.radius,.01,2,"Horizontal spread"),radiusY:At(m.radiusY,.01,2,"Vertical spread"),rotation:At(m.rotation,-180,180,"Point rotation"),influence:At(m.influence,.1,8,"Point influence"),falloff:At(m.falloff,.3,6,"Point falloff")}}),motion:{spin:At(f.spin,-1,1,"Spin"),drift:At(f.drift,0,1,"Drift"),wave:At(f.wave,0,1,"Wave"),ripple:At(f.ripple,0,1,"Ripple"),stir:At(f.stir,0,1,"Stir"),flow:At(f.flow,0,1,"Flow"),scale:At(f.scale,.5,10,"Scale"),direction:At(f.direction,-1,1,"Direction"),phase:At(f.phase,0,1,"Phase")},interaction:{radius:At(p.radius,.03,1,"Brush radius"),strength:At(p.strength,0,2,"Brush strength"),decay:At(p.decay,.1,3,"Decay")},surface:{kind:Ql(h.kind,Jr),ink:At(h.ink===void 0?k1:h.ink,.05,1,"Ink amount"),lineAngle:At(h.lineAngle===void 0?G1:h.lineAngle,-180,180,"Line angle"),halftoneMode:Ql(h.halftoneMode,["dots","overlay"]),dotSize:At(h.dotSize,.1,.98,"Dot diameter"),grain:At(h.grain,0,.3,"Grain"),dither:At(h.dither,0,1,"Dither"),glow:At(h.glow,0,.5,"Glow"),edge:At(h.edge,0,1,"Edge"),minCell:At(h.minCell,2,32,"Minimum cell size"),maxCell:At(h.maxCell,Number(h.minCell),128,"Maximum cell size"),detail:At(h.detail,.01,1,"Subdivision detail"),blackCutoff:At(h.blackCutoff,0,.5,"Black cutoff"),spacing:At(h.spacing,2,40,"Spacing"),contrast:At(h.contrast,0,1,"Contrast"),retention:At(h.retention,0,1,"Color retention"),gap:At(h.gap,0,Math.min(8,Number(h.minCell)*.8),"Gap"),numerals:Zu(h.numerals)},gesture:jo(c.gesture,0,vc.samples,"Gesture samples").map(v=>{const m=wi(v,"Gesture sample"),_=At(m.t,0,1,"Gesture time");if(_<g)throw Error("Gesture samples must be chronological.");return g=_,{...Co(m,0,1),t:_,pressure:At(m.pressure,0,1,"Pressure"),active:Zu(m.active)}})}})}}function Jo(a){const e=En(a);return e.id=pi(),e.layers.forEach(i=>{i.id=pi(),i.points.forEach(s=>s.id=pi()),i.stops.forEach(s=>s.id=pi())}),e}function PT(a){const e=En(a);return e.id=pi(),e.name=`${a.name} copy`.slice(0,120),e.points.forEach(i=>i.id=pi()),e.stops.forEach(i=>i.id=pi()),e}function uy(a){let e=a>>>0;return()=>{e+=1831565813;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function zT(a){const e=En(a);e.seed=(e.seed+7919)%2147483647;const i=uy(e.seed),s=uy(a.seed),l=(c,f,h)=>Math.max(f,Math.min(h,c));return e.layers.filter(c=>!c.locked).forEach(c=>{c.points.forEach(f=>{let h;if(e.variation==="bounded"){const p=.04*Math.min(1,f.radius/f.radiusY),g=.04*Math.min(1,f.radiusY/f.radius),v=f.x<0||f.x>1?[-2,3]:[0,1],m=f.y<0||f.y>1?[-2,3]:[0,1];f.x=l(f.x+(i()-s())*p,v[0],v[1]),f.y=l(f.y+(i()-s())*g,m[0],m[1]),h=(.96+.08*i())/(.96+.08*s());const _=Math.min(f.radius,f.radiusY)/Math.max(f.radius,f.radiusY),x=Math.min(4,12*_);f.rotation=l(f.rotation+(i()-s())*x,-180,180),f.falloff=l(f.falloff+(i()-s())*.35,.3,6)}else f.x=i(),f.y=i(),h=(.25+i()*.5)/Math.max(f.radius,f.radiusY);h=l(h,.01/Math.min(f.radius,f.radiusY),2/Math.max(f.radius,f.radiusY)),f.radius=l(f.radius*h,.01,2),f.radiusY=l(f.radiusY*h,.01,2)}),e.variation==="free"&&(c.start={x:i(),y:i()},c.end={x:i(),y:i()},c.center={x:.2+i()*.6,y:.2+i()*.6}),c.motion.phase=i(),e.variation==="bounded"&&s()}),e}class IT{constructor(){qu(this,"past",[]);qu(this,"future",[]);qu(this,"before")}begin(e){this.before===void 0&&(this.before=En(e))}commit(e){this.before!==void 0&&JSON.stringify(this.before)!==JSON.stringify(e)&&(this.past.push(this.before),this.past.length>80&&this.past.shift(),this.future=[]),this.before=void 0}cancel(){const e=this.before;return this.before=void 0,e}undo(e){this.before=void 0;const i=this.past.pop();return i?(this.future.push(En(e)),En(i)):e}redo(e){const i=this.future.pop();return i?(this.past.push(En(e)),En(i)):e}clear(){this.past=[],this.future=[],this.before=void 0}}const FT="gradient-studio-v1";function BT(){return new Promise((a,e)=>{const i=indexedDB.open(FT,2);i.onupgradeneeded=()=>{for(const s of["projects","presets","meta","handoffs","backups"])i.result.objectStoreNames.contains(s)||i.result.createObjectStore(s)},i.onsuccess=()=>a(i.result),i.onerror=()=>e(Error("Browser storage is unavailable. Export a project file to keep your work."))})}async function $n(a,e,i){const s=await BT();return new Promise((l,c)=>{const f=s.transaction(a,e);let h;const p=i(f.objectStore(a));p.onsuccess=()=>h=p.result,f.oncomplete=()=>{s.close(),l(h)},f.onerror=()=>{s.close(),c(Error("Could not save to browser storage. Export your project for backup."))},f.onabort=()=>{s.close(),c(Error("Storage operation was interrupted."))}})}let mm=0;async function Kr(a){const e=Of(a);if(pm(a)){const i=JSON.stringify(a),s=await $n("backups","readonly",h=>h.get(e.id));if(s&&JSON.stringify(s.original)===i)return e;const l=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(i)),c=Array.from(new Uint8Array(l),h=>h.toString(16).padStart(2,"0")).join("");await $n("backups","readonly",h=>h.getKey(c))||(await $n("backups","readwrite",h=>h.put({id:c,name:e.name,original:En(a)},c)),mm++)}return e}const Up=()=>mm?(mm=0,"Updated older artwork to version 3. Original JSON is available in My projects → Original backups."):"",Ti={async save(a){const e=await $n("projects","readonly",i=>i.get(a.id));pm(e)&&await Kr(e),await $n("projects","readwrite",i=>i.put(En(a),a.id)),await $n("meta","readwrite",i=>i.put(a.id,"last"))},async list(){return Promise.all((await $n("projects","readonly",a=>a.getAll())).map(Kr))},async last(){const a=await $n("meta","readonly",i=>i.get("last"));if(!a)return null;const e=await $n("projects","readonly",i=>i.get(a));return e?Kr(e):null},async presets(){return Promise.all((await $n("presets","readonly",a=>a.getAll())).map(Kr))},async preset(a){const e=Jo(a);return await $n("presets","readwrite",i=>i.put(e,e.id)),e},async setDefault(a){const e=await $n("meta","readonly",i=>i.get("default"));pm(e)&&await Kr(e),await $n("meta","readwrite",i=>i.put(En(a),"default"))},async default(){const a=await $n("meta","readonly",e=>e.get("default"));return a?Jo(await Kr(a)):null},async importProject(a){if(a.length>2e6)throw Error("Project exceeds the 2 MB limit.");return Kr(JSON.parse(a))},async backups(){return $n("backups","readonly",a=>a.getAll())},async remove(a,e="projects"){await $n(e,"readwrite",i=>i.delete(a))}};async function HT(a){const e=await $n("handoffs","readonly",i=>i.get(a));if(!e)throw Error("This studio handoff is unavailable in this browser. Import a project file instead.");return Jo(await Kr(e.document))}const kT=3,GT="free",VT="f0d55f6b-7700-4957-a0a1-e9f3fd158d50",XT="Chromatic code",jT=809,YT=1,qT=12,WT="#000000",ZT=[{id:"96a04557-139d-4c99-ac7c-4598fa3ea40b",name:"Chromatic code",kind:"mesh",visible:!0,locked:!1,opacity:1,blend:"normal",start:{x:.15,y:.8},end:{x:.85,y:.2},center:{x:.5,y:.5},radius:{x:.55,y:.55},stops:[{id:"3906db3d-e6ab-4da3-b67f-5dff6071445e",color:"#11124b",opacity:1,position:0},{id:"c2ac9532-d69b-4a98-88fd-15826518ae04",color:"#eef2c1",opacity:1,position:1}],points:[{id:"c782b28d-7607-4165-b254-bd5cf7732b3b",x:.08,y:.1,color:"#4d22b3",radius:.4,radiusY:.4,influence:1,rotation:0,falloff:5,opacity:1},{id:"8f13ef17-616a-4fb9-b71b-fe26d4a4cdcc",x:.4,y:.05,color:"#0061ff",radius:.3,radiusY:.3,influence:1,rotation:0,falloff:5,opacity:1},{id:"99fb8afd-ddfd-4b7d-8ec8-f10191857f33",x:.7,y:.15,color:"#be38f3",radius:.32,radiusY:.32,influence:1,rotation:0,falloff:5,opacity:1},{id:"a6daacc2-ed8b-4c1a-a910-9830f41a68ee",x:.95,y:.45,color:"#ff4013",radius:.3,radiusY:.3,influence:1,rotation:0,falloff:5,opacity:1},{id:"35916021-8b3c-45c3-b14a-8dcd82fa8353",x:.75,y:.8,color:"#ffb43f",radius:.4,radiusY:.4,influence:1,rotation:0,falloff:5,opacity:1},{id:"6d5e70c5-e4cc-4b26-b5ed-31099cde245f",x:.2,y:.85,color:"#9a244f",radius:.35,radiusY:.35,influence:1,rotation:0,falloff:5,opacity:1},{id:"fa30c1f9-25ae-4d23-b9f7-68dd0ae5e8f7",x:.1,y:.5,color:"#000000",radius:.45,radiusY:.45,influence:1,rotation:0,falloff:5,opacity:1},{id:"1ab32aa0-4e30-4aad-8714-d8ea7f2e259a",x:.52,y:.5,color:"#000000",radius:.5,radiusY:.5,influence:1,rotation:0,falloff:5,opacity:1},{id:"bd5f65db-ff08-47e9-a5ed-173c5d9a80dc",x:.95,y:.98,color:"#000000",radius:.35,radiusY:.35,influence:1,rotation:0,falloff:5,opacity:1}],motion:{spin:0,drift:.15,wave:.12,ripple:0,stir:.12,flow:.75,scale:4,direction:1,phase:0},interaction:{radius:.27,strength:.8,decay:1},surface:{kind:"tiles",halftoneMode:"dots",dotSize:.84,grain:0,dither:1,glow:0,edge:0,minCell:4,maxCell:32,detail:.9,blackCutoff:.14,spacing:6,contrast:.55,retention:.85,gap:1.3,numerals:!0},gesture:[]}],X1={version:kT,variation:GT,id:VT,name:XT,seed:jT,aspect:YT,duration:qT,background:WT,layers:ZT},Qr=[{name:"Afterglow",colors:["#23285c","#8a9fbb","#f0b598","#e36944"]},{name:"Tidal",colors:["#101a32","#297d91","#a5d6c5","#e9e0a3"]},{name:"Orchid",colors:["#291d4a","#8d63ac","#e597c5","#f3dbc3"]},{name:"Solar",colors:["#341739","#c63c3a","#f4a34d","#f7e4b8"]},{name:"Electric",colors:["#11124b","#5358ec","#95e4cb","#eef2c1"]},{name:"Graphite",colors:["#111315","#50545a","#a3a4a1","#f0eee5"]}];function j1(a,e){a.points.forEach((i,s)=>i.color=e[s%e.length]),a.stops.forEach((i,s)=>i.color=e[Math.round(s/(a.stops.length-1)*(e.length-1))])}const KT=[{name:"Afterglow",description:"A slow conversation in color",colors:Qr[0].colors,setup:()=>{}},{name:"Undertow",description:"Pull a current through the field",colors:Qr[1].colors,setup:a=>{a.motion.stir=.65,a.motion.wave=.18,a.motion.drift=.2}},{name:"Orbit",description:"Color turning around a quiet center",colors:Qr[2].colors,setup:a=>{a.motion.spin=.7,a.motion.stir=0,a.motion.drift=.18}},{name:"Soft signal",description:"A field of color, printed in dots",colors:Qr[2].colors,setup:a=>{a.surface.kind="halftone",a.surface.spacing=18,a.surface.dotSize=.9,a.surface.contrast=.64,a.surface.retention=1,a.surface.grain=0,a.surface.edge=0,a.motion.drift=.3,a.motion.stir=.15}},{name:"Chromatic code",description:"A mosaic of little signals",colors:X1.layers[0].points.map(a=>a.color),setup:()=>{}},{name:"Daybreak",description:"A simple horizon, softly moving",colors:Qr[3].colors,setup:a=>{a.kind="linear",a.motion={...a.motion,stir:0,drift:0,wave:.12},a.stops=[{...a.stops[0],color:"#23285c"},{...a.stops[1],color:"#f4b893"}]}},{name:"Pulse",description:"Ripples from a luminous center",colors:Qr[1].colors,setup:a=>{a.kind="radial",a.motion.stir=0,a.motion.drift=0,a.motion.ripple=.45}}];function ta(a,e,i,s,l,c=0,f=1,h=2){return{id:pi(),x:a,y:e,color:i,radius:s,radiusY:l,rotation:c,influence:f,falloff:h,opacity:1}}function QT(a){const e=Xo();e.aspect=3/4,e.variation="bounded",e.name=a?"Ember Window":"Spectral Window";const i=e.layers[0];i.name=e.name,i.surface={...i.surface,grain:.006,glow:.025,edge:0},i.motion={...i.motion,drift:0,stir:0,wave:.021,scale:1.6};const s=a?{crown:"#516c87",upper:"#809bb1",mist:"#b5b4ad",center:"#ff8e43",lower:"#f56347",foot:"#f15c9c",left:"#def57b",right:"#d9eb5b",rim:"#322638"}:{crown:"#111734",upper:"#304c77",mist:"#38bed5",center:"#c0dfb7",lower:"#ed57cc",foot:"#dc277c",left:"#d9f575",right:"#dded68",rim:"#0a0b21"};return i.points=[ta(.48,.035,s.crown,.75,.14,-1,1.4),ta(.46,.18,s.upper,.69,.16,-2),ta(.54,a?.28:.365,s.mist,.69,a?.09:.16,2),ta(.45,a?.48:.57,s.center,.72,a?.24:.115,-2,1.1),ta(.55,a?.68:.77,s.lower,.68,.2,2),ta(.49,.95,s.foot,.7,.16,-1,1.2),ta(.053,.52,s.left,.038,.62,-.6,3.3,2.7),ta(.953,.58,s.right,.032,.59,.5,3.1,2.7),ta(.007,.5,s.rim,.021,.95,0,6,3),ta(.993,.52,s.rim,.018,.97,0,6,3),ta(.47,.009,s.rim,.66,.03,0,a?.85:3.3),ta(.51,.995,s.rim,.65,.026,0,a?.8:1.6)],e}const $o=[...KT.map((a,e)=>{const i=Xo();return i.name=a.name,i.seed=421+e*97,j1(i.layers[0],a.colors),a.setup(i.layers[0]),i.layers[0].name=a.name,a.name==="Soft signal"&&(i.background="#11101e"),a.name==="Chromatic code"&&Object.assign(i,Of(X1)),{id:a.name.toLowerCase().replace(/ /g,"-"),name:a.name,description:a.description,colors:a.colors,document:i}}),...[!1,!0].map(a=>{const e=QT(a);return{id:a?"ember-window":"spectral-window",name:e.name,description:a?"A coral field held in luminous edges":"Cyan, lime, and magenta in a soft dark frame",colors:[...new Set(e.layers[0].points.map(i=>i.color))],document:e}})],JT=a=>{const e=typeof a=="number"?$o[a]:$o.find(i=>i.id===a);if(!e)throw Error("Unknown preset.");return Jo(e.document)};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const v0="186",Wo={ROTATE:0,DOLLY:1,PAN:2},Yo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$T=0,fy=1,e2=2,wf=1,t2=2,oc=3,Ps=0,Ci=1,va=2,Vi=0,hc=1,dy=2,hy=3,py=4,n2=5,Vo=100,i2=101,a2=102,r2=103,s2=104,o2=200,l2=201,c2=202,u2=203,Y1=204,q1=205,f2=206,d2=207,h2=208,p2=209,m2=210,g2=211,v2=212,_2=213,x2=214,gm=0,vm=1,_m=2,_c=3,xm=4,ym=5,Sm=6,Mm=7,W1=0,y2=1,S2=2,Fa=0,Z1=1,K1=2,Q1=3,J1=4,$1=5,eS=6,tS=7,nS=300,zs=301,el=302,Lp=303,Op=304,Yf=306,bm=1e3,cr=1001,Em=1002,Mn=1003,M2=1004,Ku=1005,Vn=1006,Pp=1007,Ds=1008,ra=1009,iS=1010,aS=1011,xc=1012,_0=1013,Ba=1014,xa=1015,Ha=1016,x0=1017,y0=1018,yc=1020,rS=35902,sS=35899,oS=1021,lS=1022,ki=1023,dr=1026,Ns=1027,cS=1028,S0=1029,Is=1030,M0=1031,b0=1033,Cf=33776,Rf=33777,Df=33778,Nf=33779,Tm=35840,Am=35841,wm=35842,Cm=35843,Rm=36196,Dm=37492,Nm=37496,Um=37488,Lm=37489,Pf=37490,Om=37491,Pm=37808,zm=37809,Im=37810,Fm=37811,Bm=37812,Hm=37813,km=37814,Gm=37815,Vm=37816,Xm=37817,jm=37818,Ym=37819,qm=37820,Wm=37821,Zm=36492,Km=36494,Qm=36495,Jm=36283,$m=36284,zf=36285,e0=36286,b2=3200,my=0,E2=1,$r="",ia="srgb",tl="srgb-linear",If="linear",nn="srgb",zp=7680,T2=519,A2=512,w2=513,C2=514,E0=515,R2=516,D2=517,T0=518,N2=519,uS=35044,gy="300 es",Ia=2e3,Ff=2001;function U2(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Bf(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function L2(){const a=Bf("canvas");return a.style.display="block",a}const vy={};function Hf(...a){const e="THREE."+a.shift();console.log(e,...a)}function fS(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=a[1];i&&i.isStackTrace?a[0]+=" "+i.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Mt(...a){a=fS(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...a)}}function Yt(...a){a=fS(a);const e="THREE."+a.shift();{const i=a[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...a)}}function Zo(...a){const e=a.join(" ");e in vy||(vy[e]=!0,Mt(...a))}function O2(a,e,i){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const P2={[gm]:vm,[_m]:Sm,[xm]:Mm,[_c]:ym,[vm]:gm,[Sm]:_m,[Mm]:xm,[ym]:_c};class ts{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _y=1234567;const pc=Math.PI/180,Sc=180/Math.PI;function ur(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ii[a&255]+ii[a>>8&255]+ii[a>>16&255]+ii[a>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[i&63|128]+ii[i>>8&255]+"-"+ii[i>>16&255]+ii[i>>24&255]+ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]).toLowerCase()}function Pt(a,e,i){return Math.max(e,Math.min(i,a))}function A0(a,e){return(a%e+e)%e}function z2(a,e,i,s,l){return s+(a-e)*(l-s)/(i-e)}function I2(a,e,i){return a!==e?(i-a)/(e-a):0}function mc(a,e,i){return(1-i)*a+i*e}function F2(a,e,i,s){return mc(a,e,1-Math.exp(-i*s))}function B2(a,e=1){return e-Math.abs(A0(a,e*2)-e)}function H2(a,e,i){return a<=e?0:a>=i?1:(a=(a-e)/(i-e),a*a*(3-2*a))}function k2(a,e,i){return a<=e?0:a>=i?1:(a=(a-e)/(i-e),a*a*a*(a*(a*6-15)+10))}function G2(a,e){return a+Math.floor(Math.random()*(e-a+1))}function V2(a,e){return a+Math.random()*(e-a)}function X2(a){return a*(.5-Math.random())}function j2(a){a!==void 0&&(_y=a);let e=_y+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y2(a){return a*pc}function q2(a){return a*Sc}function W2(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Z2(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function K2(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function Q2(a,e,i,s,l){const c=Math.cos,f=Math.sin,h=c(i/2),p=f(i/2),g=c((e+s)/2),v=f((e+s)/2),m=c((e-s)/2),_=f((e-s)/2),x=c((s-e)/2),b=f((s-e)/2);switch(l){case"XYX":a.set(h*v,p*m,p*_,h*g);break;case"YZY":a.set(p*_,h*v,p*m,h*g);break;case"ZXZ":a.set(p*m,p*_,h*v,h*g);break;case"XZX":a.set(h*v,p*b,p*x,h*g);break;case"YXY":a.set(p*x,h*v,p*b,h*g);break;case"ZYZ":a.set(p*b,p*x,h*v,h*g);break;default:Mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function _a(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:case Uint8ClampedArray:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function an(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const dS={DEG2RAD:pc,RAD2DEG:Sc,generateUUID:ur,clamp:Pt,euclideanModulo:A0,mapLinear:z2,inverseLerp:I2,lerp:mc,damp:F2,pingpong:B2,smoothstep:H2,smootherstep:k2,randInt:G2,randFloat:V2,randFloatSpread:X2,seededRandom:j2,degToRad:Y2,radToDeg:q2,isPowerOfTwo:W2,ceilPowerOfTwo:Z2,floorPowerOfTwo:K2,setQuaternionFromProperEuler:Q2,normalize:an,denormalize:_a},k0=class k0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Pt(this.x,e.x,i.x),this.y=Pt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Pt(this.x,e,i),this.y=Pt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Pt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*s-f*l+e.x,this.y=c*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};k0.prototype.isVector2=!0;let pt=k0;class es{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,f,h){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3],_=c[f+0],x=c[f+1],b=c[f+2],A=c[f+3];if(m!==A||p!==_||g!==x||v!==b){let S=p*_+g*x+v*b+m*A;S<0&&(_=-_,x=-x,b=-b,A=-A,S=-S);let M=1-h;if(S<.9995){const F=Math.acos(S),B=Math.sin(F);M=Math.sin(M*F)/B,h=Math.sin(h*F)/B,p=p*M+_*h,g=g*M+x*h,v=v*M+b*h,m=m*M+A*h}else{p=p*M+_*h,g=g*M+x*h,v=v*M+b*h,m=m*M+A*h;const F=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=F,g*=F,v*=F,m*=F}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,c,f){const h=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=c[f],_=c[f+1],x=c[f+2],b=c[f+3];return e[i]=h*b+v*m+p*x-g*_,e[i+1]=p*b+v*_+g*m-h*x,e[i+2]=g*b+v*x+h*_-p*m,e[i+3]=v*b-h*m-p*_-g*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,p=Math.sin,g=h(s/2),v=h(l/2),m=h(c/2),_=p(s/2),x=p(l/2),b=p(c/2);switch(f){case"XYZ":this._x=_*v*m+g*x*b,this._y=g*x*m-_*v*b,this._z=g*v*b+_*x*m,this._w=g*v*m-_*x*b;break;case"YXZ":this._x=_*v*m+g*x*b,this._y=g*x*m-_*v*b,this._z=g*v*b-_*x*m,this._w=g*v*m+_*x*b;break;case"ZXY":this._x=_*v*m-g*x*b,this._y=g*x*m+_*v*b,this._z=g*v*b+_*x*m,this._w=g*v*m-_*x*b;break;case"ZYX":this._x=_*v*m-g*x*b,this._y=g*x*m+_*v*b,this._z=g*v*b-_*x*m,this._w=g*v*m+_*x*b;break;case"YZX":this._x=_*v*m+g*x*b,this._y=g*x*m+_*v*b,this._z=g*v*b-_*x*m,this._w=g*v*m-_*x*b;break;case"XZY":this._x=_*v*m-g*x*b,this._y=g*x*m-_*v*b,this._z=g*v*b+_*x*m,this._w=g*v*m+_*x*b;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],f=i[1],h=i[5],p=i[9],g=i[2],v=i[6],m=i[10],_=s+h+m;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(v-p)*x,this._y=(c-g)*x,this._z=(f-l)*x}else if(s>h&&s>m){const x=2*Math.sqrt(1+s-h-m);this._w=(v-p)/x,this._x=.25*x,this._y=(l+f)/x,this._z=(c+g)/x}else if(h>m){const x=2*Math.sqrt(1+h-s-m);this._w=(c-g)/x,this._x=(l+f)/x,this._y=.25*x,this._z=(p+v)/x}else{const x=2*Math.sqrt(1+m-s-h);this._w=(f-l)/x,this._x=(c+g)/x,this._y=(p+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,f=e._w,h=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+f*h+l*g-c*p,this._y=l*v+f*p+c*h-s*g,this._z=c*v+f*g+s*p-l*h,this._w=f*v-s*h-l*p-c*g,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,f=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,c=-c,f=-f,h=-h);let p=1-i;if(h<.9995){const g=Math.acos(h),v=Math.sin(g);p=Math.sin(p*g)/v,i=Math.sin(i*g)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+f*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const G0=class G0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(xy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(xy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,f=e.y,h=e.z,p=e.w,g=2*(f*l-h*s),v=2*(h*i-c*l),m=2*(c*s-f*i);return this.x=i+p*g+f*m-h*v,this.y=s+p*v+h*g-c*m,this.z=l+p*m+c*v-f*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Pt(this.x,e.x,i.x),this.y=Pt(this.y,e.y,i.y),this.z=Pt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Pt(this.x,e,i),this.y=Pt(this.y,e,i),this.z=Pt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,f=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*f-s*p,this.z=s*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ip.copy(this).projectOnVector(e),this.sub(Ip)}reflect(e){return this.sub(Ip.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Pt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};G0.prototype.isVector3=!0;let he=G0;const Ip=new he,xy=new es,V0=class V0{constructor(e,i,s,l,c,f,h,p,g){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,g)}set(e,i,s,l,c,f,h,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=f,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[3],p=s[6],g=s[1],v=s[4],m=s[7],_=s[2],x=s[5],b=s[8],A=l[0],S=l[3],M=l[6],F=l[1],B=l[4],R=l[7],I=l[2],z=l[5],O=l[8];return c[0]=f*A+h*F+p*I,c[3]=f*S+h*B+p*z,c[6]=f*M+h*R+p*O,c[1]=g*A+v*F+m*I,c[4]=g*S+v*B+m*z,c[7]=g*M+v*R+m*O,c[2]=_*A+x*F+b*I,c[5]=_*S+x*B+b*z,c[8]=_*M+x*R+b*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8];return i*f*v-i*h*g-s*c*v+s*h*p+l*c*g-l*f*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=v*f-h*g,_=h*p-v*c,x=g*c-f*p,b=i*m+s*_+l*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=m*A,e[1]=(l*g-v*s)*A,e[2]=(h*s-l*f)*A,e[3]=_*A,e[4]=(v*i-l*p)*A,e[5]=(l*c-h*i)*A,e[6]=x*A,e[7]=(s*p-g*i)*A,e[8]=(f*i-s*c)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,f,h){const p=Math.cos(c),g=Math.sin(c);return this.set(s*p,s*g,-s*(p*f+g*h)+f+e,-l*g,l*p,-l*(-g*f+p*h)+h+i,0,0,1),this}scale(e,i){return Zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fp.makeScale(e,i)),this}rotate(e){return Zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fp.makeRotation(-e)),this}translate(e,i){return Zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};V0.prototype.isMatrix3=!0;let Tt=V0;const Fp=new Tt,yy=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sy=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J2(){const a={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(l,c,f){return this.enabled===!1||c===f||!c||!f||(this.spaces[c].transfer===nn&&(l.r=fr(l.r),l.g=fr(l.g),l.b=fr(l.b)),this.spaces[c].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===nn&&(l.r=Ko(l.r),l.g=Ko(l.g),l.b=Ko(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===$r?If:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,f){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return Zo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return Zo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[tl]:{primaries:e,whitePoint:s,transfer:If,toXYZ:yy,fromXYZ:Sy,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ia},outputColorSpaceConfig:{drawingBufferColorSpace:ia}},[ia]:{primaries:e,whitePoint:s,transfer:nn,toXYZ:yy,fromXYZ:Sy,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ia}}}),a}const Vt=J2();function fr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ko(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ro;class $2{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ro===void 0&&(Ro=Bf("canvas")),Ro.width=e.width,Ro.height=e.height;const l=Ro.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Ro}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=fr(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(fr(i[s]/255)*255):i[s]=fr(i[s]);return{data:i,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eA=0;class w0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(Bp(l[f].image)):c.push(Bp(l[f]))}else c=Bp(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Bp(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?$2.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}let tA=0;const Hp=new he;class mi extends ts{constructor(e=mi.DEFAULT_IMAGE,i=mi.DEFAULT_MAPPING,s=cr,l=cr,c=Vn,f=Ds,h=ki,p=ra,g=mi.DEFAULT_ANISOTROPY,v=$r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tA++}),this.uuid=ur(),this.name="",this.source=new w0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hp).x}get height(){return this.source.getSize(Hp).y}get depth(){return this.source.getSize(Hp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){Mt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bm:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Em:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bm:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Em:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=nS;mi.DEFAULT_ANISOTROPY=1;const X0=class X0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,g=p[0],v=p[4],m=p[8],_=p[1],x=p[5],b=p[9],A=p[2],S=p[6],M=p[10];if(Math.abs(v-_)<.01&&Math.abs(m-A)<.01&&Math.abs(b-S)<.01){if(Math.abs(v+_)<.1&&Math.abs(m+A)<.1&&Math.abs(b+S)<.1&&Math.abs(g+x+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(g+1)/2,R=(x+1)/2,I=(M+1)/2,z=(v+_)/4,O=(m+A)/4,E=(b+S)/4;return B>R&&B>I?B<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(B),l=z/s,c=O/s):R>I?R<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(R),s=z/l,c=E/l):I<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),s=O/c,l=E/c),this.set(s,l,c,i),this}let F=Math.sqrt((S-b)*(S-b)+(m-A)*(m-A)+(_-v)*(_-v));return Math.abs(F)<.001&&(F=1),this.x=(S-b)/F,this.y=(m-A)/F,this.z=(_-v)/F,this.w=Math.acos((g+x+M-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Pt(this.x,e.x,i.x),this.y=Pt(this.y,e.y,i.y),this.z=Pt(this.z,e.z,i.z),this.w=Pt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Pt(this.x,e,i),this.y=Pt(this.y,e,i),this.z=Pt(this.z,e,i),this.w=Pt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Pt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};X0.prototype.isVector4=!0;let Ot=X0;class nA extends ts{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Ot(0,0,e,i),this.scissorTest=!1,this.viewport=new Ot(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new mi(l),f=s.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new w0(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends nA{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class hS extends mi{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iA extends mi{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const jf=class jf{constructor(e,i,s,l,c,f,h,p,g,v,m,_,x,b,A,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,g,v,m,_,x,b,A,S)}set(e,i,s,l,c,f,h,p,g,v,m,_,x,b,A,S){const M=this.elements;return M[0]=e,M[4]=i,M[8]=s,M[12]=l,M[1]=c,M[5]=f,M[9]=h,M[13]=p,M[2]=g,M[6]=v,M[10]=m,M[14]=_,M[3]=x,M[7]=b,M[11]=A,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/Do.setFromMatrixColumn(e,0).length(),c=1/Do.setFromMatrixColumn(e,1).length(),f=1/Do.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,f=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const _=f*v,x=f*m,b=h*v,A=h*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=x+b*g,i[5]=_-A*g,i[9]=-h*p,i[2]=A-_*g,i[6]=b+x*g,i[10]=f*p}else if(e.order==="YXZ"){const _=p*v,x=p*m,b=g*v,A=g*m;i[0]=_+A*h,i[4]=b*h-x,i[8]=f*g,i[1]=f*m,i[5]=f*v,i[9]=-h,i[2]=x*h-b,i[6]=A+_*h,i[10]=f*p}else if(e.order==="ZXY"){const _=p*v,x=p*m,b=g*v,A=g*m;i[0]=_-A*h,i[4]=-f*m,i[8]=b+x*h,i[1]=x+b*h,i[5]=f*v,i[9]=A-_*h,i[2]=-f*g,i[6]=h,i[10]=f*p}else if(e.order==="ZYX"){const _=f*v,x=f*m,b=h*v,A=h*m;i[0]=p*v,i[4]=b*g-x,i[8]=_*g+A,i[1]=p*m,i[5]=A*g+_,i[9]=x*g-b,i[2]=-g,i[6]=h*p,i[10]=f*p}else if(e.order==="YZX"){const _=f*p,x=f*g,b=h*p,A=h*g;i[0]=p*v,i[4]=A-_*m,i[8]=b*m+x,i[1]=m,i[5]=f*v,i[9]=-h*v,i[2]=-g*v,i[6]=x*m+b,i[10]=_-A*m}else if(e.order==="XZY"){const _=f*p,x=f*g,b=h*p,A=h*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=_*m+A,i[5]=f*v,i[9]=x*m-b,i[2]=b*m-x,i[6]=h*v,i[10]=A*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aA,e,rA)}lookAt(e,i,s){const l=this.elements;return Bi.subVectors(e,i),Bi.lengthSq()===0&&(Bi.z=1),Bi.normalize(),Xr.crossVectors(s,Bi),Xr.lengthSq()===0&&(Math.abs(s.z)===1?Bi.x+=1e-4:Bi.z+=1e-4,Bi.normalize(),Xr.crossVectors(s,Bi)),Xr.normalize(),Qu.crossVectors(Bi,Xr),l[0]=Xr.x,l[4]=Qu.x,l[8]=Bi.x,l[1]=Xr.y,l[5]=Qu.y,l[9]=Bi.y,l[2]=Xr.z,l[6]=Qu.z,l[10]=Bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[4],p=s[8],g=s[12],v=s[1],m=s[5],_=s[9],x=s[13],b=s[2],A=s[6],S=s[10],M=s[14],F=s[3],B=s[7],R=s[11],I=s[15],z=l[0],O=l[4],E=l[8],P=l[12],X=l[1],G=l[5],J=l[9],ne=l[13],Z=l[2],j=l[6],N=l[10],L=l[14],Y=l[3],ee=l[7],K=l[11],le=l[15];return c[0]=f*z+h*X+p*Z+g*Y,c[4]=f*O+h*G+p*j+g*ee,c[8]=f*E+h*J+p*N+g*K,c[12]=f*P+h*ne+p*L+g*le,c[1]=v*z+m*X+_*Z+x*Y,c[5]=v*O+m*G+_*j+x*ee,c[9]=v*E+m*J+_*N+x*K,c[13]=v*P+m*ne+_*L+x*le,c[2]=b*z+A*X+S*Z+M*Y,c[6]=b*O+A*G+S*j+M*ee,c[10]=b*E+A*J+S*N+M*K,c[14]=b*P+A*ne+S*L+M*le,c[3]=F*z+B*X+R*Z+I*Y,c[7]=F*O+B*G+R*j+I*ee,c[11]=F*E+B*J+R*N+I*K,c[15]=F*P+B*ne+R*L+I*le,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],f=e[1],h=e[5],p=e[9],g=e[13],v=e[2],m=e[6],_=e[10],x=e[14],b=e[3],A=e[7],S=e[11],M=e[15],F=p*x-g*_,B=h*x-g*m,R=h*_-p*m,I=f*x-g*v,z=f*_-p*v,O=f*m-h*v;return i*(A*F-S*B+M*R)-s*(b*F-S*I+M*z)+l*(b*B-A*I+M*O)-c*(b*R-A*z+S*O)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],f=e[5],h=e[9],p=e[2],g=e[6],v=e[10];return i*(f*v-h*g)-s*(c*v-h*p)+l*(c*g-f*p)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=e[9],_=e[10],x=e[11],b=e[12],A=e[13],S=e[14],M=e[15],F=i*h-s*f,B=i*p-l*f,R=i*g-c*f,I=s*p-l*h,z=s*g-c*h,O=l*g-c*p,E=v*A-m*b,P=v*S-_*b,X=v*M-x*b,G=m*S-_*A,J=m*M-x*A,ne=_*M-x*S,Z=F*ne-B*J+R*G+I*X-z*P+O*E;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/Z;return e[0]=(h*ne-p*J+g*G)*j,e[1]=(l*J-s*ne-c*G)*j,e[2]=(A*O-S*z+M*I)*j,e[3]=(_*z-m*O-x*I)*j,e[4]=(p*X-f*ne-g*P)*j,e[5]=(i*ne-l*X+c*P)*j,e[6]=(S*R-b*O-M*B)*j,e[7]=(v*O-_*R+x*B)*j,e[8]=(f*J-h*X+g*E)*j,e[9]=(s*X-i*J-c*E)*j,e[10]=(b*z-A*R+M*F)*j,e[11]=(m*R-v*z-x*F)*j,e[12]=(h*P-f*G-p*E)*j,e[13]=(i*G-s*P+l*E)*j,e[14]=(A*B-b*I-S*F)*j,e[15]=(v*I-m*B+_*F)*j,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=e.x,h=e.y,p=e.z,g=c*f,v=c*h;return this.set(g*f+s,g*h-l*p,g*p+l*h,0,g*h+l*p,v*h+s,v*p-l*f,0,g*p-l*h,v*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,f){return this.set(1,s,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,f=i._y,h=i._z,p=i._w,g=c+c,v=f+f,m=h+h,_=c*g,x=c*v,b=c*m,A=f*v,S=f*m,M=h*m,F=p*g,B=p*v,R=p*m,I=s.x,z=s.y,O=s.z;return l[0]=(1-(A+M))*I,l[1]=(x+R)*I,l[2]=(b-B)*I,l[3]=0,l[4]=(x-R)*z,l[5]=(1-(_+M))*z,l[6]=(S+F)*z,l[7]=0,l[8]=(b+B)*O,l[9]=(S-F)*O,l[10]=(1-(_+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let f=Do.set(l[0],l[1],l[2]).length();const h=Do.set(l[4],l[5],l[6]).length(),p=Do.set(l[8],l[9],l[10]).length();c<0&&(f=-f),pa.copy(this);const g=1/f,v=1/h,m=1/p;return pa.elements[0]*=g,pa.elements[1]*=g,pa.elements[2]*=g,pa.elements[4]*=v,pa.elements[5]*=v,pa.elements[6]*=v,pa.elements[8]*=m,pa.elements[9]*=m,pa.elements[10]*=m,i.setFromRotationMatrix(pa),s.x=f,s.y=h,s.z=p,this}makePerspective(e,i,s,l,c,f,h=Ia,p=!1){const g=this.elements,v=2*c/(i-e),m=2*c/(s-l),_=(i+e)/(i-e),x=(s+l)/(s-l);let b,A;if(p)b=c/(f-c),A=f*c/(f-c);else if(h===Ia)b=-(f+c)/(f-c),A=-2*f*c/(f-c);else if(h===Ff)b=-f/(f-c),A=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=_,g[12]=0,g[1]=0,g[5]=m,g[9]=x,g[13]=0,g[2]=0,g[6]=0,g[10]=b,g[14]=A,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(e,i,s,l,c,f,h=Ia,p=!1){const g=this.elements,v=2/(i-e),m=2/(s-l),_=-(i+e)/(i-e),x=-(s+l)/(s-l);let b,A;if(p)b=1/(f-c),A=f/(f-c);else if(h===Ia)b=-2/(f-c),A=-(f+c)/(f-c);else if(h===Ff)b=-1/(f-c),A=-c/(f-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=v,g[4]=0,g[8]=0,g[12]=_,g[1]=0,g[5]=m,g[9]=0,g[13]=x,g[2]=0,g[6]=0,g[10]=b,g[14]=A,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};jf.prototype.isMatrix4=!0;let Tn=jf;const Do=new he,pa=new Tn,aA=new he(0,0,0),rA=new he(1,1,1),Xr=new he,Qu=new he,Bi=new he,My=new Tn,by=new es;class Fs{constructor(e=0,i=0,s=0,l=Fs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],g=l[5],v=l[9],m=l[2],_=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-f,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,g));break;case"YZX":this._z=Math.asin(Pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-v,x),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return My.makeRotationFromQuaternion(e),this.setFromRotationMatrix(My,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return by.setFromEuler(this),this.setFromQuaternion(by,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fs.DEFAULT_ORDER="XYZ";class C0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sA=0;const Ey=new he,No=new es,nr=new Tn,Ju=new he,Jl=new he,oA=new he,lA=new es,Ty=new he(1,0,0),Ay=new he(0,1,0),wy=new he(0,0,1),Cy={type:"added"},cA={type:"removed"},Uo={type:"childadded",child:null},kp={type:"childremoved",child:null};class Xi extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xi.DEFAULT_UP.clone();const e=new he,i=new Fs,s=new es,l=new he(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Tn},normalMatrix:{value:new Tt}}),this.matrix=new Tn,this.matrixWorld=new Tn,this.matrixAutoUpdate=Xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new C0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return No.setFromAxisAngle(e,i),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,i){return No.setFromAxisAngle(e,i),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(Ty,e)}rotateY(e){return this.rotateOnAxis(Ay,e)}rotateZ(e){return this.rotateOnAxis(wy,e)}translateOnAxis(e,i){return Ey.copy(e).applyQuaternion(this.quaternion),this.position.add(Ey.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Ty,e)}translateY(e){return this.translateOnAxis(Ay,e)}translateZ(e){return this.translateOnAxis(wy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Ju.copy(e):Ju.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Jl,Ju,this.up):nr.lookAt(Ju,Jl,this.up),this.quaternion.setFromRotationMatrix(nr),l&&(nr.extractRotation(l.matrixWorld),No.setFromRotationMatrix(nr),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cy),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(cA),kp.child=e,this.dispatchEvent(kp),kp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cy),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,e,oA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,lA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];c(e.shapes,m)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=f(e.geometries),p=f(e.materials),g=f(e.textures),v=f(e.images),m=f(e.shapes),_=f(e.skeletons),x=f(e.animations),b=f(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),b.length>0&&(s.nodes=b)}return s.object=l,s;function f(h){const p=[];for(const g in h){const v=h[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xi.DEFAULT_UP=new he(0,1,0);Xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $u extends Xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uA={type:"move"};class Gp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $u,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $u,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $u,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,f=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){f=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,s),M=this._getHandJoint(g,A);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],_=v.position.distanceTo(m.position),x=.02,b=.005;g.inputState.pinching&&_>x+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=x-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(uA)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new $u;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},ef={h:0,s:0,l:0};function Vp(a,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?a+(e-a)*6*i:i<1/2?e:i<2/3?a+(e-a)*6*(2/3-i):a}let qt=class{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ia){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Vt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Vt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Vt.workingColorSpace){if(e=A0(e,1),i=Pt(i,0,1),s=Pt(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Vp(f,c,e+1/3),this.g=Vp(f,c,e),this.b=Vp(f,c,e-1/3)}return Vt.colorSpaceToWorking(this,l),this}setStyle(e,i=ia){function s(c){c!==void 0&&parseFloat(c)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Mt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ia){const s=pS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ia){return Vt.workingToColorSpace(ai.copy(this),e),Math.round(Pt(ai.r*255,0,255))*65536+Math.round(Pt(ai.g*255,0,255))*256+Math.round(Pt(ai.b*255,0,255))}getHexString(e=ia){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Vt.workingColorSpace){Vt.workingToColorSpace(ai.copy(this),i);const s=ai.r,l=ai.g,c=ai.b,f=Math.max(s,l,c),h=Math.min(s,l,c);let p,g;const v=(h+f)/2;if(h===f)p=0,g=0;else{const m=f-h;switch(g=v<=.5?m/(f+h):m/(2-f-h),f){case s:p=(l-c)/m+(l<c?6:0);break;case l:p=(c-s)/m+2;break;case c:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Vt.workingColorSpace){return Vt.workingToColorSpace(ai.copy(this),i),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=ia){Vt.workingToColorSpace(ai.copy(this),e);const i=ai.r,s=ai.g,l=ai.b;return e!==ia?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+i,jr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(jr),e.getHSL(ef);const s=mc(jr.h,ef.h,i),l=mc(jr.s,ef.s,i),c=mc(jr.l,ef.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};const ai=new qt;qt.NAMES=pS;class t0 extends Xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fs,this.environmentIntensity=1,this.environmentRotation=new Fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ma=new he,ir=new he,Xp=new he,ar=new he,Lo=new he,Oo=new he,Ry=new he,jp=new he,Yp=new he,qp=new he,Wp=new Ot,Zp=new Ot,Kp=new Ot;class sa{constructor(e=new he,i=new he,s=new he){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ma.subVectors(e,i),l.cross(ma);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){ma.subVectors(l,i),ir.subVectors(s,i),Xp.subVectors(e,i);const f=ma.dot(ma),h=ma.dot(ir),p=ma.dot(Xp),g=ir.dot(ir),v=ir.dot(Xp),m=f*g-h*h;if(m===0)return c.set(0,0,0),null;const _=1/m,x=(g*p-h*v)*_,b=(f*v-h*p)*_;return c.set(1-x-b,b,x)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,i,s,l,c,f,h,p){return this.getBarycoord(e,i,s,l,ar)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ar.x),p.addScaledVector(f,ar.y),p.addScaledVector(h,ar.z),p)}static getInterpolatedAttribute(e,i,s,l,c,f){return Wp.setScalar(0),Zp.setScalar(0),Kp.setScalar(0),Wp.fromBufferAttribute(e,i),Zp.fromBufferAttribute(e,s),Kp.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Wp,c.x),f.addScaledVector(Zp,c.y),f.addScaledVector(Kp,c.z),f}static isFrontFacing(e,i,s,l){return ma.subVectors(s,i),ir.subVectors(e,i),ma.cross(ir).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ma.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),ma.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return sa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return sa.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return sa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let f,h;Lo.subVectors(l,s),Oo.subVectors(c,s),jp.subVectors(e,s);const p=Lo.dot(jp),g=Oo.dot(jp);if(p<=0&&g<=0)return i.copy(s);Yp.subVectors(e,l);const v=Lo.dot(Yp),m=Oo.dot(Yp);if(v>=0&&m<=v)return i.copy(l);const _=p*m-v*g;if(_<=0&&p>=0&&v<=0)return f=p/(p-v),i.copy(s).addScaledVector(Lo,f);qp.subVectors(e,c);const x=Lo.dot(qp),b=Oo.dot(qp);if(b>=0&&x<=b)return i.copy(c);const A=x*g-p*b;if(A<=0&&g>=0&&b<=0)return h=g/(g-b),i.copy(s).addScaledVector(Oo,h);const S=v*b-x*m;if(S<=0&&m-v>=0&&x-b>=0)return Ry.subVectors(c,l),h=(m-v)/(m-v+(x-b)),i.copy(l).addScaledVector(Ry,h);const M=1/(S+A+_);return f=A*M,h=_*M,i.copy(s).addScaledVector(Lo,f).addScaledVector(Oo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ac{constructor(e=new he(1/0,1/0,1/0),i=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ga.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ga.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ga.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,ga):ga.fromBufferAttribute(c,f),ga.applyMatrix4(e.matrixWorld),this.expandByPoint(ga);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tf.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tf.copy(s.boundingBox)),tf.applyMatrix4(e.matrixWorld),this.union(tf)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ga),ga.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($l),nf.subVectors(this.max,$l),Po.subVectors(e.a,$l),zo.subVectors(e.b,$l),Io.subVectors(e.c,$l),Yr.subVectors(zo,Po),qr.subVectors(Io,zo),Ts.subVectors(Po,Io);let i=[0,-Yr.z,Yr.y,0,-qr.z,qr.y,0,-Ts.z,Ts.y,Yr.z,0,-Yr.x,qr.z,0,-qr.x,Ts.z,0,-Ts.x,-Yr.y,Yr.x,0,-qr.y,qr.x,0,-Ts.y,Ts.x,0];return!Qp(i,Po,zo,Io,nf)||(i=[1,0,0,0,1,0,0,0,1],!Qp(i,Po,zo,Io,nf))?!1:(af.crossVectors(Yr,qr),i=[af.x,af.y,af.z],Qp(i,Po,zo,Io,nf))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ga).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ga).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new he,new he,new he,new he,new he,new he,new he,new he],ga=new he,tf=new Ac,Po=new he,zo=new he,Io=new he,Yr=new he,qr=new he,Ts=new he,$l=new he,nf=new he,af=new he,As=new he;function Qp(a,e,i,s,l){for(let c=0,f=a.length-3;c<=f;c+=3){As.fromArray(a,c);const h=l.x*Math.abs(As.x)+l.y*Math.abs(As.y)+l.z*Math.abs(As.z),p=e.dot(As),g=i.dot(As),v=s.dot(As);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>h)return!1}return!0}const Nn=new he,rf=new pt;let fA=0;class ri extends ts{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fA++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=uS,this.updateRanges=[],this.gpuType=xa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)rf.fromBufferAttribute(this,i),rf.applyMatrix3(e),this.setXY(i,rf.x,rf.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix3(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyMatrix4(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.applyNormalMatrix(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Nn.fromBufferAttribute(this,i),Nn.transformDirection(e),this.setXYZ(i,Nn.x,Nn.y,Nn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=_a(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=an(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=_a(i,this.array)),i}setX(e,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=_a(i,this.array)),i}setY(e,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=_a(i,this.array)),i}setZ(e,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=_a(i,this.array)),i}setW(e,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=an(i,this.array),s=an(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=an(i,this.array),s=an(s,this.array),l=an(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=an(i,this.array),s=an(s,this.array),l=an(l,this.array),c=an(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class mS extends ri{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class gS extends ri{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class hn extends ri{constructor(e,i,s){super(new Float32Array(e),i,s)}}const dA=new Ac,ec=new he,Jp=new he;class R0{constructor(e=new he,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):dA.setFromPoints(e).getCenter(s);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ec.subVectors(e,this.center);const i=ec.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ec,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ec.copy(e.center).add(Jp)),this.expandByPoint(ec.copy(e.center).sub(Jp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hA=0;const na=new Tn,$p=new Xi,Fo=new he,Hi=new Ac,tc=new Ac,Gn=new he;class jn extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U2(e)?gS:mS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Tt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return na.makeRotationFromQuaternion(e),this.applyMatrix4(na),this}rotateX(e){return na.makeRotationX(e),this.applyMatrix4(na),this}rotateY(e){return na.makeRotationY(e),this.applyMatrix4(na),this}rotateZ(e){return na.makeRotationZ(e),this.applyMatrix4(na),this}translate(e,i,s){return na.makeTranslation(e,i,s),this.applyMatrix4(na),this}scale(e,i,s){return na.makeScale(e,i,s),this.applyMatrix4(na),this}lookAt(e){return $p.lookAt(e),$p.updateMatrix(),this.applyMatrix4($p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new hn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ac);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Hi.setFromBufferAttribute(c),this.morphTargetsRelative?(Gn.addVectors(this.boundingBox.min,Hi.min),this.boundingBox.expandByPoint(Gn),Gn.addVectors(this.boundingBox.max,Hi.max),this.boundingBox.expandByPoint(Gn)):(this.boundingBox.expandByPoint(Hi.min),this.boundingBox.expandByPoint(Hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new R0);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){const s=this.boundingSphere.center;if(Hi.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];tc.setFromBufferAttribute(h),this.morphTargetsRelative?(Gn.addVectors(Hi.min,tc.min),Hi.expandByPoint(Gn),Gn.addVectors(Hi.max,tc.max),Hi.expandByPoint(Gn)):(Hi.expandByPoint(tc.min),Hi.expandByPoint(tc.max))}Hi.getCenter(s);let l=0;for(let c=0,f=e.count;c<f;c++)Gn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Gn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],p=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)Gn.fromBufferAttribute(h,g),p&&(Fo.fromBufferAttribute(e,g),Gn.add(Fo)),l=Math.max(l,s.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new ri(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));const h=[],p=[];for(let E=0;E<s.count;E++)h[E]=new he,p[E]=new he;const g=new he,v=new he,m=new he,_=new pt,x=new pt,b=new pt,A=new he,S=new he;function M(E,P,X){g.fromBufferAttribute(s,E),v.fromBufferAttribute(s,P),m.fromBufferAttribute(s,X),_.fromBufferAttribute(c,E),x.fromBufferAttribute(c,P),b.fromBufferAttribute(c,X),v.sub(g),m.sub(g),x.sub(_),b.sub(_);const G=1/(x.x*b.y-b.x*x.y);isFinite(G)&&(A.copy(v).multiplyScalar(b.y).addScaledVector(m,-x.y).multiplyScalar(G),S.copy(m).multiplyScalar(x.x).addScaledVector(v,-b.x).multiplyScalar(G),h[E].add(A),h[P].add(A),h[X].add(A),p[E].add(S),p[P].add(S),p[X].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let E=0,P=F.length;E<P;++E){const X=F[E],G=X.start,J=X.count;for(let ne=G,Z=G+J;ne<Z;ne+=3)M(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const B=new he,R=new he,I=new he,z=new he;function O(E){I.fromBufferAttribute(l,E),z.copy(I);const P=h[E];B.copy(P),B.sub(I.multiplyScalar(I.dot(P))).normalize(),R.crossVectors(z,P);const G=R.dot(p[E])<0?-1:1;f.setXYZW(E,B.x,B.y,B.z,G)}for(let E=0,P=F.length;E<P;++E){const X=F[E],G=X.start,J=X.count;for(let ne=G,Z=G+J;ne<Z;ne+=3)O(e.getX(ne+0)),O(e.getX(ne+1)),O(e.getX(ne+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ri(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const l=new he,c=new he,f=new he,h=new he,p=new he,g=new he,v=new he,m=new he;if(e)for(let _=0,x=e.count;_<x;_+=3){const b=e.getX(_+0),A=e.getX(_+1),S=e.getX(_+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,S),v.subVectors(f,c),m.subVectors(l,c),v.cross(m),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,S),h.add(v),p.add(v),g.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let _=0,x=i.count;_<x;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),f.fromBufferAttribute(i,_+2),v.subVectors(f,c),m.subVectors(l,c),v.cross(m),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Gn.fromBufferAttribute(e,i),Gn.normalize(),e.setXYZ(i,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(h,p){const g=h.array,v=h.itemSize,m=h.normalized,_=new g.constructor(p.length*v);let x=0,b=0;for(let A=0,S=p.length;A<S;A++){h.isInterleavedBufferAttribute?x=p[A]*h.data.stride+h.offset:x=p[A]*v;for(let M=0;M<v;M++)_[b++]=g[x++]}return new ri(_,v,m)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jn,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,s);i.setAttribute(h,g)}const c=this.morphAttributes;for(const h in c){const p=[],g=c[h];for(let v=0,m=g.length;v<m;v++){const _=g[v],x=e(_,s);p.push(x)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const g=f[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,_=g.length;m<_;m++){const x=g[m];v.push(x.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const c=e.morphAttributes;for(const g in c){const v=[],m=c[g];for(let _=0,x=m.length;_<x;_++)v.push(m[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let g=0,v=f.length;g<v;g++){const m=f[g];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mU{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=uS,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const i={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}const di=new he;class vS{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)di.fromBufferAttribute(this,i),di.applyMatrix4(e),this.setXYZ(i,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)di.fromBufferAttribute(this,i),di.applyNormalMatrix(e),this.setXYZ(i,di.x,di.y,di.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)di.fromBufferAttribute(this,i),di.transformDirection(e),this.setXYZ(i,di.x,di.y,di.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=_a(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=an(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=an(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=an(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=an(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=an(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=_a(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=_a(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=_a(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=_a(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=an(i,this.array),s=an(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=an(i,this.array),s=an(s,this.array),l=an(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=an(i,this.array),s=an(s,this.array),l=an(l,this.array),c=an(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){Hf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new ri(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vS(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const em=new he,pA=new he,mA=new Tt;class lr{constructor(e=new he(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=em.subVectors(s,i).cross(pA.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(em),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||mA.getNormalMatrix(e),l=this.coplanarPoint(em).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gA=0;class qf extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gA++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=hc,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Y1,this.blendDst=q1,this.blendEquation=Vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=_c,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zp,this.stencilZFail=zp,this.stencilZPass=zp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){Mt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Mt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new lr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new pt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const sr=new he,tm=new he,sf=new he,of=new he;class D0{constructor(e=new he,i=new he(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=sr.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,i),sr.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){tm.copy(e).add(i).multiplyScalar(.5),sf.copy(i).sub(e).normalize(),of.copy(this.origin).sub(tm);const c=e.distanceTo(i)*.5,f=-this.direction.dot(sf),h=of.dot(this.direction),p=-of.dot(sf),g=of.lengthSq(),v=Math.abs(1-f*f);let m,_,x,b;if(v>0)if(m=f*p-h,_=f*h-p,b=c*v,m>=0)if(_>=-b)if(_<=b){const A=1/v;m*=A,_*=A,x=m*(m+f*_+2*h)+_*(f*m+_+2*p)+g}else _=c,m=Math.max(0,-(f*_+h)),x=-m*m+_*(_+2*p)+g;else _=-c,m=Math.max(0,-(f*_+h)),x=-m*m+_*(_+2*p)+g;else _<=-b?(m=Math.max(0,-(-f*c+h)),_=m>0?-c:Math.min(Math.max(-c,-p),c),x=-m*m+_*(_+2*p)+g):_<=b?(m=0,_=Math.min(Math.max(-c,-p),c),x=_*(_+2*p)+g):(m=Math.max(0,-(f*c+h)),_=m>0?c:Math.min(Math.max(-c,-p),c),x=-m*m+_*(_+2*p)+g);else _=f>0?-c:c,m=Math.max(0,-(f*_+h)),x=-m*m+_*(_+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(tm).addScaledVector(sf,_),x}intersectSphere(e,i){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const s=sr.dot(this.direction),l=sr.dot(sr)-s*s,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=s-f,p=s+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,f,h,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,_=this.origin;return g>=0?(s=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(s=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(c=(e.min.y-_.y)*v,f=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,f=(e.min.y-_.y)*v),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),m>=0?(h=(e.min.z-_.z)*m,p=(e.max.z-_.z)*m):(h=(e.max.z-_.z)*m,p=(e.min.z-_.z)*m),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,i,s,l,c){const f=this.origin,h=this.direction,p=h.x,g=h.y,v=h.z,m=e.x-f.x,_=e.y-f.y,x=e.z-f.z,b=i.x-f.x,A=i.y-f.y,S=i.z-f.z,M=s.x-f.x,F=s.y-f.y,B=s.z-f.z,R=Math.abs(p),I=Math.abs(g),z=Math.abs(v);let O,E,P,X,G,J,ne,Z,j,N,L,Y;if(R>=I&&R>=z?(P=p,J=m,j=b,Y=M,p>=0?(O=g,E=v,X=_,G=x,ne=A,Z=S,N=F,L=B):(O=v,E=g,X=x,G=_,ne=S,Z=A,N=B,L=F)):I>=z?(P=g,J=_,j=A,Y=F,g>=0?(O=v,E=p,X=x,G=m,ne=S,Z=b,N=B,L=M):(O=p,E=v,X=m,G=x,ne=b,Z=S,N=M,L=B)):(P=v,J=x,j=S,Y=B,v>=0?(O=p,E=g,X=m,G=_,ne=b,Z=A,N=M,L=F):(O=g,E=p,X=_,G=m,ne=A,Z=b,N=F,L=M)),P===0)return null;const ee=O/P,K=E/P,le=1/P,Ne=X-ee*J,Be=G-K*J,V=ne-ee*j,ue=Z-K*j,Le=N-ee*Y,Q=L-K*Y,ce=Le*ue-Q*V,Te=Ne*Q-Be*Le,Pe=V*Be-ue*Ne;if(l){if(ce<0||Te<0||Pe<0)return null}else if((ce<0||Te<0||Pe<0)&&(ce>0||Te>0||Pe>0))return null;const xe=ce+Te+Pe;if(xe===0)return null;const we=le*(ce*J+Te*j+Pe*Y);return(xe>0?we<0:we>0)?null:this.at(we/xe,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _S extends qf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=W1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dy=new Tn,ws=new D0,lf=new R0,Ny=new he,cf=new he,uf=new he,ff=new he,nm=new he,df=new he,Uy=new he,hf=new he;class oa extends Xi{constructor(e=new jn,i=new _S){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){df.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=h[p],m=c[p];v!==0&&(nm.fromBufferAttribute(m,e),f?df.addScaledVector(nm,v):df.addScaledVector(nm.sub(i),v))}i.add(df)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),lf.copy(s.boundingSphere),lf.applyMatrix4(c),ws.copy(e.ray).recast(e.near),!(lf.containsPoint(ws.origin)===!1&&(ws.intersectSphere(lf,Ny)===null||ws.origin.distanceToSquared(Ny)>(e.far-e.near)**2))&&(Dy.copy(c).invert(),ws.copy(e.ray).applyMatrix4(Dy),!(s.boundingBox!==null&&ws.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ws)))}_computeIntersections(e,i,s){let l;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,_=c.groups,x=c.drawRange;if(h!==null)if(Array.isArray(f))for(let b=0,A=_.length;b<A;b++){const S=_[b],M=f[S.materialIndex],F=Math.max(S.start,x.start),B=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let R=F,I=B;R<I;R+=3){const z=h.getX(R),O=h.getX(R+1),E=h.getX(R+2);l=pf(this,M,e,s,g,v,m,z,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,x.start),A=Math.min(h.count,x.start+x.count);for(let S=b,M=A;S<M;S+=3){const F=h.getX(S),B=h.getX(S+1),R=h.getX(S+2);l=pf(this,f,e,s,g,v,m,F,B,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let b=0,A=_.length;b<A;b++){const S=_[b],M=f[S.materialIndex],F=Math.max(S.start,x.start),B=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let R=F,I=B;R<I;R+=3){const z=R,O=R+1,E=R+2;l=pf(this,M,e,s,g,v,m,z,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,x.start),A=Math.min(p.count,x.start+x.count);for(let S=b,M=A;S<M;S+=3){const F=S,B=S+1,R=S+2;l=pf(this,f,e,s,g,v,m,F,B,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function vA(a,e,i,s,l,c,f,h){let p;if(e.side===Ci?p=s.intersectTriangle(f,c,l,!0,h):p=s.intersectTriangle(l,c,f,e.side===Ps,h),p===null)return null;hf.copy(h),hf.applyMatrix4(a.matrixWorld);const g=i.ray.origin.distanceTo(hf);return g<i.near||g>i.far?null:{distance:g,point:hf.clone(),object:a}}function pf(a,e,i,s,l,c,f,h,p,g){a.getVertexPosition(h,cf),a.getVertexPosition(p,uf),a.getVertexPosition(g,ff);const v=vA(a,e,i,s,cf,uf,ff,Uy);if(v){const m=new he;sa.getBarycoord(Uy,cf,uf,ff,m),l&&(v.uv=sa.getInterpolatedAttribute(l,h,p,g,m,new pt)),c&&(v.uv1=sa.getInterpolatedAttribute(c,h,p,g,m,new pt)),f&&(v.normal=sa.getInterpolatedAttribute(f,h,p,g,m,new he),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:p,c:g,normal:new he,materialIndex:0};sa.getNormal(cf,uf,ff,_.normal),v.face=_,v.barycoord=m}return v}class N0 extends mi{constructor(e=null,i=1,s=1,l,c,f,h,p,g=Mn,v=Mn,m,_){super(null,f,h,p,g,v,l,c,m,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cs=new R0,_A=new pt(.5,.5),mf=new he;class xS{constructor(e=new lr,i=new lr,s=new lr,l=new lr,c=new lr,f=new lr){this.planes=[e,i,s,l,c,f]}set(e,i,s,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ia,s=!1){const l=this.planes,c=e.elements,f=c[0],h=c[1],p=c[2],g=c[3],v=c[4],m=c[5],_=c[6],x=c[7],b=c[8],A=c[9],S=c[10],M=c[11],F=c[12],B=c[13],R=c[14],I=c[15];if(l[0].setComponents(g-f,x-v,M-b,I-F).normalize(),l[1].setComponents(g+f,x+v,M+b,I+F).normalize(),l[2].setComponents(g+h,x+m,M+A,I+B).normalize(),l[3].setComponents(g-h,x-m,M-A,I-B).normalize(),s)l[4].setComponents(p,_,S,R).normalize(),l[5].setComponents(g-p,x-_,M-S,I-R).normalize();else if(l[4].setComponents(g-p,x-_,M-S,I-R).normalize(),i===Ia)l[5].setComponents(g+p,x+_,M+S,I+R).normalize();else if(i===Ff)l[5].setComponents(p,_,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);const i=_A.distanceTo(e.center);return Cs.radius=.7071067811865476+i,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(mf.x=l.normal.x>0?e.max.x:e.min.x,mf.y=l.normal.y>0?e.max.y:e.min.y,mf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(mf)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yS extends mi{constructor(e=[],i=zs,s,l,c,f,h,p,g,v){super(e,i,s,l,c,f,h,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mc extends mi{constructor(e,i,s=Ba,l,c,f,h=Mn,p=Mn,g,v=dr,m=1){if(v!==dr&&v!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:m};super(_,l,c,f,h,p,v,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new w0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class xA extends Mc{constructor(e,i=Ba,s=zs,l,c,f=Mn,h=Mn,p,g=dr){const v={width:e,height:e,depth:1},m=[v,v,v,v,v,v];super(e,e,i,s,l,c,f,h,p,g),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class SS extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bs extends jn{constructor(e=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],g=[],v=[],m=[];let _=0,x=0;b("z","y","x",-1,-1,s,i,e,f,c,0),b("z","y","x",1,-1,s,i,-e,f,c,1),b("x","z","y",1,1,e,s,i,l,f,2),b("x","z","y",1,-1,e,s,-i,l,f,3),b("x","y","z",1,-1,e,i,s,l,c,4),b("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(m,2));function b(A,S,M,F,B,R,I,z,O,E,P){const X=R/O,G=I/E,J=R/2,ne=I/2,Z=z/2,j=O+1,N=E+1;let L=0,Y=0;const ee=new he;for(let K=0;K<N;K++){const le=K*G-ne;for(let Ne=0;Ne<j;Ne++){const Be=Ne*X-J;ee[A]=Be*F,ee[S]=le*B,ee[M]=Z,g.push(ee.x,ee.y,ee.z),ee[A]=0,ee[S]=0,ee[M]=z>0?1:-1,v.push(ee.x,ee.y,ee.z),m.push(Ne/O),m.push(1-K/E),L+=1}}for(let K=0;K<E;K++)for(let le=0;le<O;le++){const Ne=_+le+j*K,Be=_+le+j*(K+1),V=_+(le+1)+j*(K+1),ue=_+(le+1)+j*K;p.push(Ne,Be,ue),p.push(Be,V,ue),Y+=6}h.addGroup(x,Y,P),x+=Y,_+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nl extends jn{constructor(e=1,i=1,s=1,l=32,c=1,f=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),c=Math.floor(c);const v=[],m=[],_=[],x=[];let b=0;const A=[],S=s/2;let M=0;F(),f===!1&&(e>0&&B(!0),i>0&&B(!1)),this.setIndex(v),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(x,2));function F(){const R=new he,I=new he;let z=0;const O=(i-e)/s;for(let E=0;E<=c;E++){const P=[],X=E/c,G=X*(i-e)+e;for(let J=0;J<=l;J++){const ne=J/l,Z=ne*p+h,j=Math.sin(Z),N=Math.cos(Z);I.x=G*j,I.y=-X*s+S,I.z=G*N,m.push(I.x,I.y,I.z),R.set(j,O,N).normalize(),_.push(R.x,R.y,R.z),x.push(ne,1-X),P.push(b++)}A.push(P)}for(let E=0;E<l;E++)for(let P=0;P<c;P++){const X=A[P][E],G=A[P+1][E],J=A[P+1][E+1],ne=A[P][E+1];(e>0||P!==0)&&(v.push(X,G,ne),z+=3),(i>0||P!==c-1)&&(v.push(G,J,ne),z+=3)}g.addGroup(M,z,0),M+=z}function B(R){const I=b,z=new pt,O=new he;let E=0;const P=R===!0?e:i,X=R===!0?1:-1;for(let J=1;J<=l;J++)m.push(0,S*X,0),_.push(0,X,0),x.push(.5,.5),b++;const G=b;for(let J=0;J<=l;J++){const Z=J/l*p+h,j=Math.cos(Z),N=Math.sin(Z);O.x=P*N,O.y=S*X,O.z=P*j,m.push(O.x,O.y,O.z),_.push(0,X,0),z.x=j*.5+.5,z.y=N*.5*X+.5,x.push(z.x,z.y),b++}for(let J=0;J<l;J++){const ne=I+J,Z=G+J;R===!0?v.push(Z,Z+1,ne):v.push(Z+1,Z,ne),E+=3}g.addGroup(M,E,R===!0?1:2),M+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class U0 extends nl{constructor(e=1,i=1,s=32,l=1,c=!1,f=0,h=Math.PI*2){super(0,e,i,s,l,c,f,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:f,thetaLength:h}}static fromJSON(e){return new U0(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function yA(a,e,i=2){const s=e&&e.length,l=s?e[0]*i:a.length;let c=MS(a,0,l,i,!0);const f=[];if(!c||c.next===c.prev)return f;let h,p,g;if(s&&(c=TA(a,e,c,i)),a.length>80*i){h=a[0],p=a[1];let v=h,m=p;for(let _=i;_<l;_+=i){const x=a[_],b=a[_+1];x<h&&(h=x),b<p&&(p=b),x>v&&(v=x),b>m&&(m=b)}g=Math.max(v-h,m-p),g=g!==0?32767/g:0}return bc(c,f,i,h,p,g,0),f}function MS(a,e,i,s,l){let c;if(l===zA(a,e,i,s)>0)for(let f=e;f<i;f+=s)c=Ly(f/s|0,a[f],a[f+1],c);else for(let f=i-s;f>=e;f-=s)c=Ly(f/s|0,a[f],a[f+1],c);return c&&il(c,c.next)&&(Tc(c),c=c.next),c}function Hs(a,e){if(!a)return a;e||(e=a);let i=a,s;do if(s=!1,!i.steiner&&(il(i,i.next)||vn(i.prev,i,i.next)===0)){if(Tc(i),i=e=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==e);return e}function bc(a,e,i,s,l,c,f){if(!a)return;!f&&c&&DA(a,s,l,c);let h=a;for(;a.prev!==a.next;){const p=a.prev,g=a.next;if(c?MA(a,s,l,c):SA(a)){e.push(p.i,a.i,g.i),Tc(a),a=g.next,h=g.next;continue}if(a=g,a===h){f?f===1?(a=bA(Hs(a),e),bc(a,e,i,s,l,c,2)):f===2&&EA(a,e,i,s,l,c):bc(Hs(a),e,i,s,l,c,1);break}}}function SA(a){const e=a.prev,i=a,s=a.next;if(vn(e,i,s)>=0)return!1;const l=e.x,c=i.x,f=s.x,h=e.y,p=i.y,g=s.y,v=Math.min(l,c,f),m=Math.min(h,p,g),_=Math.max(l,c,f),x=Math.max(h,p,g);let b=s.next;for(;b!==e;){if(b.x>=v&&b.x<=_&&b.y>=m&&b.y<=x&&lc(l,h,c,p,f,g,b.x,b.y)&&vn(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function MA(a,e,i,s){const l=a.prev,c=a,f=a.next;if(vn(l,c,f)>=0)return!1;const h=l.x,p=c.x,g=f.x,v=l.y,m=c.y,_=f.y,x=Math.min(h,p,g),b=Math.min(v,m,_),A=Math.max(h,p,g),S=Math.max(v,m,_),M=n0(x,b,e,i,s),F=n0(A,S,e,i,s);let B=a.prevZ,R=a.nextZ;for(;B&&B.z>=M&&R&&R.z<=F;){if(B.x>=x&&B.x<=A&&B.y>=b&&B.y<=S&&B!==l&&B!==f&&lc(h,v,p,m,g,_,B.x,B.y)&&vn(B.prev,B,B.next)>=0||(B=B.prevZ,R.x>=x&&R.x<=A&&R.y>=b&&R.y<=S&&R!==l&&R!==f&&lc(h,v,p,m,g,_,R.x,R.y)&&vn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;B&&B.z>=M;){if(B.x>=x&&B.x<=A&&B.y>=b&&B.y<=S&&B!==l&&B!==f&&lc(h,v,p,m,g,_,B.x,B.y)&&vn(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;R&&R.z<=F;){if(R.x>=x&&R.x<=A&&R.y>=b&&R.y<=S&&R!==l&&R!==f&&lc(h,v,p,m,g,_,R.x,R.y)&&vn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function bA(a,e){let i=a;do{const s=i.prev,l=i.next.next;!il(s,l)&&ES(s,i,i.next,l)&&Ec(s,l)&&Ec(l,s)&&(e.push(s.i,i.i,l.i),Tc(i),Tc(i.next),i=a=l),i=i.next}while(i!==a);return Hs(i)}function EA(a,e,i,s,l,c){let f=a;do{let h=f.next.next;for(;h!==f.prev;){if(f.i!==h.i&&LA(f,h)){let p=TS(f,h);f=Hs(f,f.next),p=Hs(p,p.next),bc(f,e,i,s,l,c,0),bc(p,e,i,s,l,c,0);return}h=h.next}f=f.next}while(f!==a)}function TA(a,e,i,s){const l=[];for(let c=0,f=e.length;c<f;c++){const h=e[c]*s,p=c<f-1?e[c+1]*s:a.length,g=MS(a,h,p,s,!1);g===g.next&&(g.steiner=!0),l.push(UA(g))}l.sort(AA);for(let c=0;c<l.length;c++)i=wA(l[c],i);return i}function AA(a,e){let i=a.x-e.x;if(i===0&&(i=a.y-e.y,i===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),l=(e.next.y-e.y)/(e.next.x-e.x);i=s-l}return i}function wA(a,e){const i=CA(a,e);if(!i)return e;const s=TS(i,a);return Hs(s,s.next),Hs(i,i.next)}function CA(a,e){let i=e;const s=a.x,l=a.y;let c=-1/0,f;if(il(a,i))return i;do{if(il(a,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const m=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(m<=s&&m>c&&(c=m,f=i.x<i.next.x?i:i.next,m===s))return f}i=i.next}while(i!==e);if(!f)return null;const h=f,p=f.x,g=f.y;let v=1/0;i=f;do{if(s>=i.x&&i.x>=p&&s!==i.x&&bS(l<g?s:c,l,p,g,l<g?c:s,l,i.x,i.y)){const m=Math.abs(l-i.y)/(s-i.x);Ec(i,a)&&(m<v||m===v&&(i.x>f.x||i.x===f.x&&RA(f,i)))&&(f=i,v=m)}i=i.next}while(i!==h);return f}function RA(a,e){return vn(a.prev,a,e.prev)<0&&vn(e.next,a,a.next)<0}function DA(a,e,i,s){let l=a;do l.z===0&&(l.z=n0(l.x,l.y,e,i,s)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==a);l.prevZ.nextZ=null,l.prevZ=null,NA(l)}function NA(a){let e,i=1;do{let s=a,l;a=null;let c=null;for(e=0;s;){e++;let f=s,h=0;for(let g=0;g<i&&(h++,f=f.nextZ,!!f);g++);let p=i;for(;h>0||p>0&&f;)h!==0&&(p===0||!f||s.z<=f.z)?(l=s,s=s.nextZ,h--):(l=f,f=f.nextZ,p--),c?c.nextZ=l:a=l,l.prevZ=c,c=l;s=f}c.nextZ=null,i*=2}while(e>1);return a}function n0(a,e,i,s,l){return a=(a-i)*l|0,e=(e-s)*l|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function UA(a){let e=a,i=a;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==a);return i}function bS(a,e,i,s,l,c,f,h){return(l-f)*(e-h)>=(a-f)*(c-h)&&(a-f)*(s-h)>=(i-f)*(e-h)&&(i-f)*(c-h)>=(l-f)*(s-h)}function lc(a,e,i,s,l,c,f,h){return!(a===f&&e===h)&&bS(a,e,i,s,l,c,f,h)}function LA(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!OA(a,e)&&(Ec(a,e)&&Ec(e,a)&&PA(a,e)&&(vn(a.prev,a,e.prev)||vn(a,e.prev,e))||il(a,e)&&vn(a.prev,a,a.next)>0&&vn(e.prev,e,e.next)>0)}function vn(a,e,i){return(e.y-a.y)*(i.x-e.x)-(e.x-a.x)*(i.y-e.y)}function il(a,e){return a.x===e.x&&a.y===e.y}function ES(a,e,i,s){const l=vf(vn(a,e,i)),c=vf(vn(a,e,s)),f=vf(vn(i,s,a)),h=vf(vn(i,s,e));return!!(l!==c&&f!==h||l===0&&gf(a,i,e)||c===0&&gf(a,s,e)||f===0&&gf(i,a,s)||h===0&&gf(i,e,s))}function gf(a,e,i){return e.x<=Math.max(a.x,i.x)&&e.x>=Math.min(a.x,i.x)&&e.y<=Math.max(a.y,i.y)&&e.y>=Math.min(a.y,i.y)}function vf(a){return a>0?1:a<0?-1:0}function OA(a,e){let i=a;do{if(i.i!==a.i&&i.next.i!==a.i&&i.i!==e.i&&i.next.i!==e.i&&ES(i,i.next,a,e))return!0;i=i.next}while(i!==a);return!1}function Ec(a,e){return vn(a.prev,a,a.next)<0?vn(a,e,a.next)>=0&&vn(a,a.prev,e)>=0:vn(a,e,a.prev)<0||vn(a,a.next,e)<0}function PA(a,e){let i=a,s=!1;const l=(a.x+e.x)/2,c=(a.y+e.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&l<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==a);return s}function TS(a,e){const i=i0(a.i,a.x,a.y),s=i0(e.i,e.x,e.y),l=a.next,c=e.prev;return a.next=e,e.prev=a,i.next=l,l.prev=i,s.next=i,i.prev=s,c.next=s,s.prev=c,s}function Ly(a,e,i,s){const l=i0(a,e,i);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function Tc(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function i0(a,e,i){return{i:a,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zA(a,e,i,s){let l=0;for(let c=e,f=i-s;c<i;c+=s)l+=(a[f]-a[c])*(a[c+1]+a[f+1]),f=c;return l}class IA{static triangulate(e,i,s=2){return yA(e,i,s)}}class AS{static area(e){const i=e.length;let s=0;for(let l=i-1,c=0;c<i;l=c++)s+=e[l].x*e[c].y-e[c].x*e[l].y;return s*.5}static isClockWise(e){return AS.area(e)<0}static triangulateShape(e,i){const s=[],l=[],c=[];Oy(e),Py(s,e);let f=e.length;i.forEach(Oy);for(let p=0;p<i.length;p++)l.push(f),f+=i[p].length,Py(s,i[p]);const h=IA.triangulate(s,l);for(let p=0;p<h.length;p+=3)c.push(h.slice(p,p+3));return c}}function Oy(a){const e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function Py(a,e){for(let i=0;i<e.length;i++)a.push(e[i].x),a.push(e[i].y)}class wc extends jn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,v=p+1,m=e/h,_=i/p,x=[],b=[],A=[],S=[];for(let M=0;M<v;M++){const F=M*_-f;for(let B=0;B<g;B++){const R=B*m-c;b.push(R,-F,0),A.push(0,0,1),S.push(B/h),S.push(1-M/p)}}for(let M=0;M<p;M++)for(let F=0;F<h;F++){const B=F+g*M,R=F+g*(M+1),I=F+1+g*(M+1),z=F+1+g*M;x.push(B,R,z),x.push(R,I,z)}this.setIndex(x),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(A,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.widthSegments,e.heightSegments)}}class kf extends jn{constructor(e=.5,i=1,s=32,l=1,c=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:f},s=Math.max(3,s),l=Math.max(1,l);const h=[],p=[],g=[],v=[];let m=e;const _=(i-e)/l,x=new he,b=new pt;for(let A=0;A<=l;A++){for(let S=0;S<=s;S++){const M=c+S/s*f;x.x=m*Math.cos(M),x.y=m*Math.sin(M),p.push(x.x,x.y,x.z),g.push(0,0,1),b.x=(x.x/i+1)/2,b.y=(x.y/i+1)/2,v.push(b.x,b.y)}m+=_}for(let A=0;A<l;A++){const S=A*(s+1);for(let M=0;M<s;M++){const F=M+S,B=F,R=F+s+1,I=F+s+2,z=F+1;h.push(B,R,z),h.push(R,I,z)}}this.setIndex(h),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gf extends jn{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+h,Math.PI);let g=0;const v=[],m=new he,_=new he,x=[],b=[],A=[],S=[];for(let M=0;M<=s;M++){const F=[],B=M/s,R=f+B*h,I=e*Math.cos(R),z=Math.sqrt(e*e-I*I);let O=0;M===0&&f===0?O=.5/i:M===s&&p===Math.PI&&(O=-.5/i);for(let E=0;E<=i;E++){const P=E/i,X=l+P*c;m.x=-z*Math.cos(X),m.y=I,m.z=z*Math.sin(X),b.push(m.x,m.y,m.z),_.copy(m).normalize(),A.push(_.x,_.y,_.z),S.push(P+O,1-B),F.push(g++)}v.push(F)}for(let M=0;M<s;M++)for(let F=0;F<i;F++){const B=v[M][F+1],R=v[M][F],I=v[M+1][F],z=v[M+1][F+1];(M!==0||f>0)&&x.push(B,R,z),(M!==s-1||p<Math.PI)&&x.push(R,I,z)}this.setIndex(x),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(A,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class L0 extends jn{constructor(e=1,i=.4,s=12,l=48,c=Math.PI*2,f=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:f,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],g=[],v=[],m=[],_=new he,x=new he,b=new he;for(let A=0;A<=s;A++){const S=f+A/s*h;for(let M=0;M<=l;M++){const F=M/l*c;x.x=(e+i*Math.cos(S))*Math.cos(F),x.y=(e+i*Math.cos(S))*Math.sin(F),x.z=i*Math.sin(S),g.push(x.x,x.y,x.z),_.x=e*Math.cos(F),_.y=e*Math.sin(F),b.subVectors(x,_).normalize(),v.push(b.x,b.y,b.z),m.push(M/l),m.push(A/s)}}for(let A=1;A<=s;A++)for(let S=1;S<=l;S++){const M=(l+1)*A+S-1,F=(l+1)*(A-1)+S-1,B=(l+1)*(A-1)+S,R=(l+1)*A+S;p.push(M,F,R),p.push(F,B,R)}this.setIndex(p),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new L0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function al(a){const e={};for(const i in a){e[i]={};for(const s in a[i]){const l=a[i][s];if(zy(l))l.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(zy(l[0])){const c=[];for(let f=0,h=l.length;f<h;f++)c[f]=l[f].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function hi(a){const e={};for(let i=0;i<a.length;i++){const s=al(a[i]);for(const l in s)e[l]=s[l]}return e}function zy(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function FA(a){const e=[];for(let i=0;i<a.length;i++)e.push(a[i].clone());return e}function wS(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const BA={clone:al,merge:hi};var HA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends qf{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HA,this.fragmentShader=kA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=al(e.uniforms),this.uniformsGroups=FA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new qt().setHex(l.value);break;case"v2":this.uniforms[s].value=new pt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new he().fromArray(l.value);break;case"v4":this.uniforms[s].value=new Ot().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Tt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Tn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class GA extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class VA extends qf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class XA extends qf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _f=new he,xf=new es,La=new he;class O0 extends Xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tn,this.projectionMatrix=new Tn,this.projectionMatrixInverse=new Tn,this.coordinateSystem=Ia,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_f,xf,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,xf,La.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(_f,xf,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_f,xf,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wr=new he,Iy=new pt,Fy=new pt;class aa extends O0{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,i){return this.getViewBounds(e,Iy,Fy),i.subVectors(Fy,Iy)}setViewOffset(e,i,s,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(pc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,g=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/g,l*=f.width/p,s*=f.height/g}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class CS extends O0{constructor(e=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,f=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,f=c+g*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Bo=-90,Ho=1;class jA extends Xi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new aa(Bo,Ho,e,i);l.layers=this.layers,this.add(l);const c=new aa(Bo,Ho,e,i);c.layers=this.layers,this.add(c);const f=new aa(Bo,Ho,e,i);f.layers=this.layers,this.add(f);const h=new aa(Bo,Ho,e,i);h.layers=this.layers,this.add(h);const p=new aa(Bo,Ho,e,i);p.layers=this.layers,this.add(p);const g=new aa(Bo,Ho,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,h,p]=i;for(const g of i)this.remove(g);if(e===Ia)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ff)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,g,v]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(m,_,x),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class YA extends aa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const By=new Tn;class qA{constructor(e,i,s=0,l=1/0){this.ray=new D0(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new C0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):Yt("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return By.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(By),this}intersectObject(e,i=!0,s=[]){return a0(e,this,s,i),s.sort(Hy),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)a0(e[l],this,s,i);return s.sort(Hy),s}}function Hy(a,e){return a.distance-e.distance}function a0(a,e,i,s){let l=!0;if(a.layers.test(e.layers)&&a.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=a.children;for(let f=0,h=c.length;f<h;f++)a0(c[f],e,i,!0)}}class ky{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Pt(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const j0=class j0{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};j0.prototype.isMatrix2=!0;let Gy=j0;class WA extends ts{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Vy(a,e,i,s){const l=ZA(s);switch(i){case oS:return a*e;case cS:return a*e/l.components*l.byteLength;case S0:return a*e/l.components*l.byteLength;case Is:return a*e*2/l.components*l.byteLength;case M0:return a*e*2/l.components*l.byteLength;case lS:return a*e*3/l.components*l.byteLength;case ki:return a*e*4/l.components*l.byteLength;case b0:return a*e*4/l.components*l.byteLength;case Cf:case Rf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Df:case Nf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Am:case Cm:return Math.max(a,16)*Math.max(e,8)/4;case Tm:case wm:return Math.max(a,8)*Math.max(e,8)/2;case Rm:case Dm:case Um:case Lm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Nm:case Pf:case Om:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Pm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case zm:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Im:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Fm:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Bm:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Hm:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case km:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Gm:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case Vm:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Xm:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case jm:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Ym:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case qm:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Wm:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Zm:case Km:case Qm:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Jm:case $m:return Math.ceil(a/4)*Math.ceil(e/4)*8;case zf:case e0:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ZA(a){switch(a){case ra:case iS:return{byteLength:1,components:1};case xc:case aS:case Ha:return{byteLength:2,components:1};case x0:case y0:return{byteLength:2,components:4};case Ba:case _0:case xa:return{byteLength:4,components:1};case rS:case sS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:v0}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=v0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function RS(){let a=null,e=!1,i=null,s=null;function l(c,f){s=a.requestAnimationFrame(l),i(c,f)}return{start:function(){e!==!0&&i!==null&&a!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){a=c}}}function KA(a){const e=new WeakMap;function i(h,p){const g=h.array,v=h.usage,m=g.byteLength,_=a.createBuffer();a.bindBuffer(p,_),a.bufferData(p,g,v),h.onUploadCallback();let x;if(g instanceof Float32Array)x=a.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)x=a.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?x=a.HALF_FLOAT:x=a.UNSIGNED_SHORT;else if(g instanceof Int16Array)x=a.SHORT;else if(g instanceof Uint32Array)x=a.UNSIGNED_INT;else if(g instanceof Int32Array)x=a.INT;else if(g instanceof Int8Array)x=a.BYTE;else if(g instanceof Uint8Array)x=a.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)x=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:x,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,p,g){const v=p.array,m=p.updateRanges;if(a.bindBuffer(g,h),m.length===0)a.bufferSubData(g,0,v);else{m.sort((x,b)=>x.start-b.start);let _=0;for(let x=1;x<m.length;x++){const b=m[_],A=m[x];A.start<=b.start+b.count+1?b.count=Math.max(b.count,A.start+A.count-b.start):(++_,m[_]=A)}m.length=_+1;for(let x=0,b=m.length;x<b;x++){const A=m[x];a.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(a.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:c,update:f}}var QA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JA=`#ifdef USE_ALPHAHASH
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
#endif`,$A=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i3=`#ifdef USE_AOMAP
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
#endif`,a3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r3=`#ifdef USE_BATCHING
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
#endif`,s3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u3=`#ifdef USE_IRIDESCENCE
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
#endif`,f3=`#ifdef USE_BUMPMAP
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
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,y3=`#define PI 3.141592653589793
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
} // validated`,S3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M3=`vec3 transformedNormal = objectNormal;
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
#endif`,b3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w3="gl_FragColor = linearToOutputTexel( gl_FragColor );",C3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R3=`#ifdef USE_ENVMAP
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
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,N3=`#ifdef USE_ENVMAP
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
#endif`,U3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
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
#endif`,O3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F3=`#ifdef USE_GRADIENTMAP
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
}`,B3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V3=`#ifdef USE_ENVMAP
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
#endif`,X3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W3=`PhysicalMaterial material;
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
#endif`,Z3=`uniform sampler2D dfgLUT;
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
}`,K3=`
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
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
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
#endif`,J3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$3=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ow=`#if defined( USE_POINTS_UV )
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
#endif`,lw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`#ifdef USE_MORPHTARGETS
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
#endif`,pw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_w=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yw=`#ifdef USE_NORMALMAP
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
#endif`,Sw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ew=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Aw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ww=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ow=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zw=`float getShadowMask() {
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
}`,Iw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fw=`#ifdef USE_SKINNING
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
#endif`,Bw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hw=`#ifdef USE_SKINNING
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
#endif`,kw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jw=`#ifdef USE_TRANSMISSION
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
#endif`,Yw=`#ifdef USE_TRANSMISSION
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
#endif`,qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jw=`uniform sampler2D t2D;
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
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eC=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iC=`#include <common>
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
}`,aC=`#if DEPTH_PACKING == 3200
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
}`,rC=`#define DISTANCE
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
}`,sC=`#define DISTANCE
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
}`,oC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cC=`uniform float scale;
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
}`,uC=`uniform vec3 diffuse;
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
}`,fC=`#include <common>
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
}`,dC=`uniform vec3 diffuse;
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
}`,hC=`#define LAMBERT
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
}`,pC=`#define LAMBERT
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
}`,mC=`#define MATCAP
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
}`,gC=`#define MATCAP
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
}`,vC=`#define NORMAL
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
}`,_C=`#define NORMAL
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
}`,xC=`#define PHONG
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
}`,yC=`#define PHONG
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
}`,SC=`#define STANDARD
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
}`,MC=`#define STANDARD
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
}`,bC=`#define TOON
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
}`,EC=`#define TOON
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
}`,TC=`uniform float size;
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
}`,AC=`uniform vec3 diffuse;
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
}`,wC=`#include <common>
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
}`,CC=`uniform vec3 color;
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
}`,RC=`uniform float rotation;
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
}`,DC=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:QA,alphahash_pars_fragment:JA,alphamap_fragment:$A,alphamap_pars_fragment:e3,alphatest_fragment:t3,alphatest_pars_fragment:n3,aomap_fragment:i3,aomap_pars_fragment:a3,batching_pars_vertex:r3,batching_vertex:s3,begin_vertex:o3,beginnormal_vertex:l3,bsdfs:c3,iridescence_fragment:u3,bumpmap_pars_fragment:f3,clipping_planes_fragment:d3,clipping_planes_pars_fragment:h3,clipping_planes_pars_vertex:p3,clipping_planes_vertex:m3,color_fragment:g3,color_pars_fragment:v3,color_pars_vertex:_3,color_vertex:x3,common:y3,cube_uv_reflection_fragment:S3,defaultnormal_vertex:M3,displacementmap_pars_vertex:b3,displacementmap_vertex:E3,emissivemap_fragment:T3,emissivemap_pars_fragment:A3,colorspace_fragment:w3,colorspace_pars_fragment:C3,envmap_fragment:R3,envmap_common_pars_fragment:D3,envmap_pars_fragment:N3,envmap_pars_vertex:U3,envmap_physical_pars_fragment:V3,envmap_vertex:L3,fog_vertex:O3,fog_pars_vertex:P3,fog_fragment:z3,fog_pars_fragment:I3,gradientmap_pars_fragment:F3,lightmap_pars_fragment:B3,lights_lambert_fragment:H3,lights_lambert_pars_fragment:k3,lights_pars_begin:G3,lights_toon_fragment:X3,lights_toon_pars_fragment:j3,lights_phong_fragment:Y3,lights_phong_pars_fragment:q3,lights_physical_fragment:W3,lights_physical_pars_fragment:Z3,lights_fragment_begin:K3,lights_fragment_maps:Q3,lights_fragment_end:J3,lightprobes_pars_fragment:$3,logdepthbuf_fragment:ew,logdepthbuf_pars_fragment:tw,logdepthbuf_pars_vertex:nw,logdepthbuf_vertex:iw,map_fragment:aw,map_pars_fragment:rw,map_particle_fragment:sw,map_particle_pars_fragment:ow,metalnessmap_fragment:lw,metalnessmap_pars_fragment:cw,morphinstance_vertex:uw,morphcolor_vertex:fw,morphnormal_vertex:dw,morphtarget_pars_vertex:hw,morphtarget_vertex:pw,normal_fragment_begin:mw,normal_fragment_maps:gw,normal_pars_fragment:vw,normal_pars_vertex:_w,normal_vertex:xw,normalmap_pars_fragment:yw,clearcoat_normal_fragment_begin:Sw,clearcoat_normal_fragment_maps:Mw,clearcoat_pars_fragment:bw,iridescence_pars_fragment:Ew,opaque_fragment:Tw,packing:Aw,premultiplied_alpha_fragment:ww,project_vertex:Cw,dithering_fragment:Rw,dithering_pars_fragment:Dw,roughnessmap_fragment:Nw,roughnessmap_pars_fragment:Uw,shadowmap_pars_fragment:Lw,shadowmap_pars_vertex:Ow,shadowmap_vertex:Pw,shadowmask_pars_fragment:zw,skinbase_vertex:Iw,skinning_pars_vertex:Fw,skinning_vertex:Bw,skinnormal_vertex:Hw,specularmap_fragment:kw,specularmap_pars_fragment:Gw,tonemapping_fragment:Vw,tonemapping_pars_fragment:Xw,transmission_fragment:jw,transmission_pars_fragment:Yw,uv_pars_fragment:qw,uv_pars_vertex:Ww,uv_vertex:Zw,worldpos_vertex:Kw,background_vert:Qw,background_frag:Jw,backgroundCube_vert:$w,backgroundCube_frag:eC,cube_vert:tC,cube_frag:nC,depth_vert:iC,depth_frag:aC,distance_vert:rC,distance_frag:sC,equirect_vert:oC,equirect_frag:lC,linedashed_vert:cC,linedashed_frag:uC,meshbasic_vert:fC,meshbasic_frag:dC,meshlambert_vert:hC,meshlambert_frag:pC,meshmatcap_vert:mC,meshmatcap_frag:gC,meshnormal_vert:vC,meshnormal_frag:_C,meshphong_vert:xC,meshphong_frag:yC,meshphysical_vert:SC,meshphysical_frag:MC,meshtoon_vert:bC,meshtoon_frag:EC,points_vert:TC,points_frag:AC,shadow_vert:wC,shadow_frag:CC,sprite_vert:RC,sprite_frag:DC},$e={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new he},probesMax:{value:new he},probesResolution:{value:new he}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Pa={basic:{uniforms:hi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:hi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:hi([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:hi([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:hi([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new qt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:hi([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:hi([$e.points,$e.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:hi([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:hi([$e.common,$e.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:hi([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:hi([$e.sprite,$e.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:hi([$e.common,$e.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:hi([$e.lights,$e.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Pa.physical={uniforms:hi([Pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const yf={r:0,b:0,g:0},NC=new Tn,DS=new Tt;DS.set(-1,0,0,0,1,0,0,0,1);function UC(a,e,i,s,l,c){const f=new qt(0);let h=l===!0?0:1,p,g,v=null,m=0,_=null;function x(F){let B=F.isScene===!0?F.background:null;if(B&&B.isTexture){const R=F.backgroundBlurriness>0;B=e.get(B,R)}return B}function b(F){let B=!1;const R=x(F);R===null?S(f,h):R&&R.isColor&&(S(R,1),B=!0);const I=a.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(a.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function A(F,B){const R=x(B);R&&(R.isCubeTexture||R.mapping===Yf)?(g===void 0&&(g=new oa(new Bs(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:al(Pa.backgroundCube.uniforms),vertexShader:Pa.backgroundCube.vertexShader,fragmentShader:Pa.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=R,g.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(NC.makeRotationFromEuler(B.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(DS),g.material.toneMapped=Vt.getTransfer(R.colorSpace)!==nn,(v!==R||m!==R.version||_!==a.toneMapping)&&(g.material.needsUpdate=!0,v=R,m=R.version,_=a.toneMapping),g.layers.enableAll(),F.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new oa(new wc(2,2),new gi({name:"BackgroundMaterial",uniforms:al(Pa.background.uniforms),vertexShader:Pa.background.vertexShader,fragmentShader:Pa.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=Vt.getTransfer(R.colorSpace)!==nn,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||m!==R.version||_!==a.toneMapping)&&(p.material.needsUpdate=!0,v=R,m=R.version,_=a.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null))}function S(F,B){F.getRGB(yf,wS(a)),i.buffers.color.setClear(yf.r,yf.g,yf.b,B,c)}function M(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return f},setClearColor:function(F,B=1){f.set(F),h=B,S(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(F){h=F,S(f,h)},render:b,addToRenderList:A,dispose:M}}function LC(a,e){const i=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,f=!1;function h(G,J,ne,Z,j){let N=!1;const L=m(G,Z,ne,J);c!==L&&(c=L,g(c.object)),N=x(G,Z,ne,j),N&&b(G,Z,ne,j),j!==null&&e.update(j,a.ELEMENT_ARRAY_BUFFER),(N||f)&&(f=!1,R(G,J,ne,Z),j!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function p(){return a.createVertexArray()}function g(G){return a.bindVertexArray(G)}function v(G){return a.deleteVertexArray(G)}function m(G,J,ne,Z){const j=Z.wireframe===!0;let N=s[J.id];N===void 0&&(N={},s[J.id]=N);const L=G.isInstancedMesh===!0?G.id:0;let Y=N[L];Y===void 0&&(Y={},N[L]=Y);let ee=Y[ne.id];ee===void 0&&(ee={},Y[ne.id]=ee);let K=ee[j];return K===void 0&&(K=_(p()),ee[j]=K),K}function _(G){const J=[],ne=[],Z=[];for(let j=0;j<i;j++)J[j]=0,ne[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ne,attributeDivisors:Z,object:G,attributes:{},index:null}}function x(G,J,ne,Z){const j=c.attributes,N=J.attributes;let L=0;const Y=ne.getAttributes();for(const ee in Y)if(Y[ee].location>=0){const le=j[ee];let Ne=N[ee];if(Ne===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(Ne=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(Ne=G.instanceColor)),le===void 0||le.attribute!==Ne||Ne&&le.data!==Ne.data)return!0;L++}return c.attributesNum!==L||c.index!==Z}function b(G,J,ne,Z){const j={},N=J.attributes;let L=0;const Y=ne.getAttributes();for(const ee in Y)if(Y[ee].location>=0){let le=N[ee];le===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(le=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(le=G.instanceColor));const Ne={};Ne.attribute=le,le&&le.data&&(Ne.data=le.data),j[ee]=Ne,L++}c.attributes=j,c.attributesNum=L,c.index=Z}function A(){const G=c.newAttributes;for(let J=0,ne=G.length;J<ne;J++)G[J]=0}function S(G){M(G,0)}function M(G,J){const ne=c.newAttributes,Z=c.enabledAttributes,j=c.attributeDivisors;ne[G]=1,Z[G]===0&&(a.enableVertexAttribArray(G),Z[G]=1),j[G]!==J&&(a.vertexAttribDivisor(G,J),j[G]=J)}function F(){const G=c.newAttributes,J=c.enabledAttributes;for(let ne=0,Z=J.length;ne<Z;ne++)J[ne]!==G[ne]&&(a.disableVertexAttribArray(ne),J[ne]=0)}function B(G,J,ne,Z,j,N,L){L===!0?a.vertexAttribIPointer(G,J,ne,j,N):a.vertexAttribPointer(G,J,ne,Z,j,N)}function R(G,J,ne,Z){A();const j=Z.attributes,N=ne.getAttributes(),L=J.defaultAttributeValues;for(const Y in N){const ee=N[Y];if(ee.location>=0){let K=j[Y];if(K===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(K=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(K=G.instanceColor)),K!==void 0){const le=K.normalized,Ne=K.itemSize,Be=e.get(K);if(Be===void 0)continue;const V=Be.buffer,ue=Be.type,Le=Be.bytesPerElement,Q=ue===a.INT||ue===a.UNSIGNED_INT||K.gpuType===_0;if(K.isInterleavedBufferAttribute){const ce=K.data,Te=ce.stride,Pe=K.offset;if(ce.isInstancedInterleavedBuffer){for(let xe=0;xe<ee.locationSize;xe++)M(ee.location+xe,ce.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let xe=0;xe<ee.locationSize;xe++)S(ee.location+xe);a.bindBuffer(a.ARRAY_BUFFER,V);for(let xe=0;xe<ee.locationSize;xe++)B(ee.location+xe,Ne/ee.locationSize,ue,le,Te*Le,(Pe+Ne/ee.locationSize*xe)*Le,Q)}else{if(K.isInstancedBufferAttribute){for(let ce=0;ce<ee.locationSize;ce++)M(ee.location+ce,K.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ce=0;ce<ee.locationSize;ce++)S(ee.location+ce);a.bindBuffer(a.ARRAY_BUFFER,V);for(let ce=0;ce<ee.locationSize;ce++)B(ee.location+ce,Ne/ee.locationSize,ue,le,Ne*Le,Ne/ee.locationSize*ce*Le,Q)}}else if(L!==void 0){const le=L[Y];if(le!==void 0)switch(le.length){case 2:a.vertexAttrib2fv(ee.location,le);break;case 3:a.vertexAttrib3fv(ee.location,le);break;case 4:a.vertexAttrib4fv(ee.location,le);break;default:a.vertexAttrib1fv(ee.location,le)}}}}F()}function I(){P();for(const G in s){const J=s[G];for(const ne in J){const Z=J[ne];for(const j in Z){const N=Z[j];for(const L in N)v(N[L].object),delete N[L];delete Z[j]}}delete s[G]}}function z(G){if(s[G.id]===void 0)return;const J=s[G.id];for(const ne in J){const Z=J[ne];for(const j in Z){const N=Z[j];for(const L in N)v(N[L].object),delete N[L];delete Z[j]}}delete s[G.id]}function O(G){for(const J in s){const ne=s[J];for(const Z in ne){const j=ne[Z];if(j[G.id]===void 0)continue;const N=j[G.id];for(const L in N)v(N[L].object),delete N[L];delete j[G.id]}}}function E(G){for(const J in s){const ne=s[J],Z=G.isInstancedMesh===!0?G.id:0,j=ne[Z];if(j!==void 0){for(const N in j){const L=j[N];for(const Y in L)v(L[Y].object),delete L[Y];delete j[N]}delete ne[Z],Object.keys(ne).length===0&&delete s[J]}}}function P(){X(),f=!0,c!==l&&(c=l,g(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:P,resetDefaultState:X,dispose:I,releaseStatesOfGeometry:z,releaseStatesOfObject:E,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:S,disableUnusedAttributes:F}}function OC(a,e,i){let s;function l(p){s=p}function c(p,g){a.drawArrays(s,p,g),i.update(g,s,1)}function f(p,g,v){v!==0&&(a.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function h(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let _=0;for(let x=0;x<v;x++)_+=g[x];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h}function PC(a,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(O){return!(O!==ki&&s.convert(O)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const E=O===Ha&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ra&&O!==xa&&!E&&s.convert(O)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function p(O){if(O==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(Mt("WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&_===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const x=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=a.getParameter(a.MAX_TEXTURE_SIZE),S=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),M=a.getParameter(a.MAX_VERTEX_ATTRIBS),F=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),B=a.getParameter(a.MAX_VARYING_VECTORS),R=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),I=a.getParameter(a.MAX_SAMPLES),z=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:F,maxVaryings:B,maxFragmentUniforms:R,maxSamples:I,samples:z}}function zC(a){const e=this;let i=null,s=0,l=!1,c=!1;const f=new lr,h=new Tt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const x=m.length!==0||_||s!==0||l;return l=_,s=m.length,x},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,_){i=v(m,_,0)},this.setState=function(m,_,x){const b=m.clippingPlanes,A=m.clipIntersection,S=m.clipShadows,M=a.get(m);if(!l||b===null||b.length===0||c&&!S)c?v(null):g();else{const F=c?0:s,B=F*4;let R=M.clippingState||null;p.value=R,R=v(b,_,B,x);for(let I=0;I!==B;++I)R[I]=i[I];M.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=F}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,_,x,b){const A=m!==null?m.length:0;let S=null;if(A!==0){if(S=p.value,b!==!0||S===null){const M=x+A*4,F=_.matrixWorldInverse;h.getNormalMatrix(F),(S===null||S.length<M)&&(S=new Float32Array(M));for(let B=0,R=x;B!==A;++B,R+=4)f.copy(m[B]).applyMatrix4(F,h),f.normal.toArray(S,R),S[R+3]=f.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}const qo=4,IC=6,FC=20,BC=256,nc=new CS,Xy=new qt;let im=null,am=0,rm=0,sm=!1;const HC=new he,Rs=new he;class jy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:f=256,position:h=HC}=c;im=this._renderer.getRenderTarget(),am=this._renderer.getActiveCubeFace(),rm=this._renderer.getActiveMipmapLevel(),sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(im,am,rm),this._renderer.xr.enabled=sm,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===zs||e.mapping===el?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),im=this._renderer.getRenderTarget(),am=this._renderer.getActiveCubeFace(),rm=this._renderer.getActiveMipmapLevel(),sm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Ha,format:ki,colorSpace:tl,depthBuffer:!1},l=Yy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yy(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kC(c)),this._blurMaterial=VC(c,e,i),this._ggxMaterial=GC(c,e,i)}return l}_compileMaterial(e){const i=new oa(new jn,e);this._renderer.compile(i,nc)}_sceneToCubeUV(e,i,s,l,c){const p=new aa(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,x=m.toneMapping;m.getClearColor(Xy),m.toneMapping=Fa,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oa(new Bs,new _S({name:"PMREM.Background",side:Ci,depthWrite:!1,depthTest:!1})));const A=this._backgroundBox,S=A.material;let M=!1;const F=e.background;F?F.isColor&&(S.color.copy(F),e.background=null,M=!0):(S.color.copy(Xy),M=!0);for(let B=0;B<6;B++){const R=B%3;R===0?(p.up.set(0,g[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[B],c.y,c.z)):R===1?(p.up.set(0,0,g[B]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[B],c.z)):(p.up.set(0,g[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[B]));const I=this._cubeSize;ko(l,R*I,B>2?I:0,I,I),m.setRenderTarget(l),M&&m.render(A,p),m.render(e,p)}m.toneMapping=x,m.autoClear=_,e.background=F}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===zs||e.mapping===el;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qy());const c=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=c;const h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;ko(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,nc)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,f=this._ggxMaterial,h=this._lodMeshes[s];h.material=f;const p=f.uniforms,g=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(g*g-v*v),_=g*1.25,x=m*_,{_lodMax:b}=this,A=this._sizeLods[s],S=3*A*(s>b-qo?s-b+qo:0),M=4*(this._cubeSize-A);p.envMap.value=e.texture,p.roughness.value=x,p.mipInt.value=b-i,ko(c,S,M,3*A,2*A),l.setRenderTarget(c),l.render(h,nc),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=b-s,ko(e,S,M,3*A,2*A),l.setRenderTarget(e),l.render(h,nc)}_blur(e,i,s,l){const c=this._pingPongRenderTarget,f=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(e,c,i,s,f),this._blurPass(c,e,s,s,f)}_blurPass(e,i,s,l,c){const f=this._renderer,h=this._blurMaterial,p=this._lodMeshes[l];p.material=h;const g=h.uniforms;g.envMap.value=e.texture,g.sigma.value=c,g.mipInt.value=this._lodMax-s;const v=this._sizeLods[l],m=3*v*(l>this._lodMax-qo?l-this._lodMax+qo:0),_=4*(this._cubeSize-v);ko(i,m,_,3*v,2*v),f.setRenderTarget(i),f.render(p,nc)}}function kC(a){const e=[],i=[];let s=a;const l=a-qo+1+IC;for(let c=0;c<l;c++){const f=Math.pow(2,s);e.push(f);const h=1/(f-2),p=-h,g=1+h,v=[p,p,g,p,g,g,p,p,g,g,p,g],m=6,_=6,x=3,b=new Float32Array(x*_*m),A=new Float32Array(x*_*m);for(let M=0;M<m;M++){const F=M%3*2/3-1,B=M>2?0:-1,R=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];b.set(R,x*_*M);for(let I=0;I<_;I++){const z=v[I*2]*2-1,O=v[I*2+1]*2-1;M===0?Rs.set(1,O,z):M===1?Rs.set(-z,1,-O):M===2?Rs.set(-z,O,1):M===3?Rs.set(-1,O,-z):M===4?Rs.set(-z,-1,O):Rs.set(z,O,-1),Rs.toArray(A,(M*_+I)*x)}}const S=new jn;S.setAttribute("position",new ri(b,x)),S.setAttribute("outputDirection",new ri(A,x)),i.push(new oa(S,null)),s>qo&&s--}return{lodMeshes:i,sizeLods:e}}function Yy(a,e,i){const s=new Xn(a,e,i);return s.texture.mapping=Yf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ko(a,e,i,s,l){a.viewport.set(e,i,s,l),a.scissor.set(e,i,s,l)}function GC(a,e,i){return new gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:BC,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function VC(a,e,i){return new gi({name:"SphericalGaussianBlur",defines:{SAMPLES:FC,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function qy(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wy(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wf(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class NS extends Xn{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new yS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Bs(5,5,5),c=new gi({name:"CubemapFromEquirect",uniforms:al(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Ci,blending:Vi});c.uniforms.tEquirect.value=i;const f=new oa(l,c),h=i.minFilter;return i.minFilter===Ds&&(i.minFilter=Vn),new jA(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,s,l);e.setRenderTarget(c)}}function XC(a){let e=new WeakMap,i=new WeakMap,s=null;function l(_,x=!1){return _==null?null:x?f(_):c(_)}function c(_){if(_&&_.isTexture){const x=_.mapping;if(x===Lp||x===Op)if(e.has(_)){const b=e.get(_).texture;return h(b,_.mapping)}else{const b=_.image;if(b&&b.height>0){const A=new NS(b.height);return A.fromEquirectangularTexture(a,_),e.set(_,A),_.addEventListener("dispose",g),h(A.texture,_.mapping)}else return null}}return _}function f(_){if(_&&_.isTexture){const x=_.mapping,b=x===Lp||x===Op,A=x===zs||x===el;if(b||A){let S=i.get(_);const M=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==M)return s===null&&(s=new jy(a)),S=b?s.fromEquirectangular(_,S):s.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),S.texture;if(S!==void 0)return S.texture;{const F=_.image;return b&&F&&F.height>0||A&&F&&p(F)?(s===null&&(s=new jy(a)),S=b?s.fromEquirectangular(_):s.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,i.set(_,S),_.addEventListener("dispose",v),S.texture):null}}}return _}function h(_,x){return x===Lp?_.mapping=zs:x===Op&&(_.mapping=el),_}function p(_){let x=0;const b=6;for(let A=0;A<b;A++)_[A]!==void 0&&x++;return x===b}function g(_){const x=_.target;x.removeEventListener("dispose",g);const b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function v(_){const x=_.target;x.removeEventListener("dispose",v);const b=i.get(x);b!==void 0&&(i.delete(x),b.dispose())}function m(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:m}}function jC(a){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=a.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Zo("WebGLRenderer: "+s+" extension not supported."),l}}}function YC(a,e,i,s){const l={},c=new WeakMap;function f(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",f),delete l[_.id];const x=c.get(_);x&&(e.remove(x),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(m,_){return l[_.id]===!0||(_.addEventListener("dispose",f),l[_.id]=!0,i.memory.geometries++),_}function p(m){const _=m.attributes;for(const x in _)e.update(_[x],a.ARRAY_BUFFER)}function g(m){const _=[],x=m.index,b=m.attributes.position;let A=0;if(b===void 0)return;if(x!==null){const F=x.array;A=x.version;for(let B=0,R=F.length;B<R;B+=3){const I=F[B+0],z=F[B+1],O=F[B+2];_.push(I,z,z,O,O,I)}}else{const F=b.array;A=b.version;for(let B=0,R=F.length/3-1;B<R;B+=3){const I=B+0,z=B+1,O=B+2;_.push(I,z,z,O,O,I)}}const S=new(b.count>=65535?gS:mS)(_,1);S.version=A;const M=c.get(m);M&&e.remove(M),c.set(m,S)}function v(m){const _=c.get(m);if(_){const x=m.index;x!==null&&_.version<x.version&&g(m)}else g(m);return c.get(m)}return{get:h,update:p,getWireframeAttribute:v}}function qC(a,e,i){let s;function l(m){s=m}let c,f;function h(m){c=m.type,f=m.bytesPerElement}function p(m,_){a.drawElements(s,_,c,m*f),i.update(_,s,1)}function g(m,_,x){x!==0&&(a.drawElementsInstanced(s,_,c,m*f,x),i.update(_,s,x))}function v(m,_,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,m,0,x);let A=0;for(let S=0;S<x;S++)A+=_[S];i.update(A,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=v}function WC(a){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,h){switch(i.calls++,f){case a.TRIANGLES:i.triangles+=h*(c/3);break;case a.LINES:i.lines+=h*(c/2);break;case a.LINE_STRIP:i.lines+=h*(c-1);break;case a.LINE_LOOP:i.lines+=h*c;break;case a.POINTS:i.points+=h*c;break;default:Yt("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function ZC(a,e,i){const s=new WeakMap,l=new Ot;function c(f,h,p){const g=f.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==m){let P=function(){O.dispose(),s.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();const x=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let B=0;x===!0&&(B=1),b===!0&&(B=2),A===!0&&(B=3);let R=h.attributes.position.count*B,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const z=new Float32Array(R*I*4*m),O=new hS(z,R,I,m);O.type=xa,O.needsUpdate=!0;const E=B*4;for(let X=0;X<m;X++){const G=S[X],J=M[X],ne=F[X],Z=R*I*4*X;for(let j=0;j<G.count;j++){const N=j*E;x===!0&&(l.fromBufferAttribute(G,j),z[Z+N+0]=l.x,z[Z+N+1]=l.y,z[Z+N+2]=l.z,z[Z+N+3]=0),b===!0&&(l.fromBufferAttribute(J,j),z[Z+N+4]=l.x,z[Z+N+5]=l.y,z[Z+N+6]=l.z,z[Z+N+7]=0),A===!0&&(l.fromBufferAttribute(ne,j),z[Z+N+8]=l.x,z[Z+N+9]=l.y,z[Z+N+10]=l.z,z[Z+N+11]=ne.itemSize===4?l.w:1)}}_={count:m,texture:O,size:new pt(R,I)},s.set(h,_),h.addEventListener("dispose",P)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",f.morphTexture,i);else{let x=0;for(let A=0;A<g.length;A++)x+=g[A];const b=h.morphTargetsRelative?1:1-x;p.getUniforms().setValue(a,"morphTargetBaseInfluence",b),p.getUniforms().setValue(a,"morphTargetInfluences",g)}p.getUniforms().setValue(a,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(a,"morphTargetsTextureSize",_.size)}return{update:c}}function KC(a,e,i,s,l){let c=new WeakMap;function f(g){const v=l.render.frame,m=g.geometry,_=e.get(g,m);if(c.get(_)!==v&&(e.update(_),c.set(_,v)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),c.get(g)!==v&&(i.update(g.instanceMatrix,a.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,a.ARRAY_BUFFER),c.set(g,v))),g.isSkinnedMesh){const x=g.skeleton;c.get(x)!==v&&(x.update(),c.set(x,v))}return _}function h(){c=new WeakMap}function p(g){const v=g.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:h}}const QC={[Z1]:"LINEAR_TONE_MAPPING",[K1]:"REINHARD_TONE_MAPPING",[Q1]:"CINEON_TONE_MAPPING",[J1]:"ACES_FILMIC_TONE_MAPPING",[eS]:"AGX_TONE_MAPPING",[tS]:"NEUTRAL_TONE_MAPPING",[$1]:"CUSTOM_TONE_MAPPING"};function JC(a,e,i,s,l,c){const f=new Xn(e,i,{type:a,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null;const g=new jn;g.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new hn([0,2,0,0,2,0],2));const v=new GA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new oa(g,v),_=new CS(-1,1,1,-1,0,1);let x=null,b=null,A=!1,S,M=null,F=[],B=!1;this.setSize=function(R,I){f.setSize(R,I),h!==null&&h.setSize(R,I),p!==null&&p.setSize(R,I);for(let z=0;z<F.length;z++){const O=F[z];O.setSize&&O.setSize(R,I)}},this.setEffects=function(R){F=R,B=F.length>0&&F[0].isRenderPass===!0;const I=f.width,z=f.height;F.length>0&&h===null&&(h=new Xn(I,z,{type:Ha,depthBuffer:!1,stencilBuffer:!1}),p=new Xn(I,z,{type:Ha,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<F.length;O++){const E=F[O];E.setSize&&E.setSize(I,z)}},this.begin=function(R,I){if(A||R.toneMapping===Fa&&F.length===0)return!1;if(M=I,I!==null){const z=I.width,O=I.height;(f.width!==z||f.height!==O)&&this.setSize(z,O)}return B===!1&&R.setRenderTarget(f),S=R.toneMapping,R.toneMapping=Fa,!0},this.hasRenderPass=function(){return B},this.end=function(R,I){R.toneMapping=S,A=!0;let z=f,O=h;for(let E=0;E<F.length;E++){const P=F[E];P.enabled!==!1&&(P.render(R,O,z,I),P.needsSwap!==!1&&(z=O,O=O===h?p:h))}if(x!==R.outputColorSpace||b!==R.toneMapping){x=R.outputColorSpace,b=R.toneMapping,v.defines={},Vt.getTransfer(x)===nn&&(v.defines.SRGB_TRANSFER="");const E=QC[b];E&&(v.defines[E]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=z.texture,R.setRenderTarget(M),R.render(m,_),M=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){f.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),v.dispose()}}const US=new mi,r0=new Mc(1,1),LS=new hS,OS=new iA,PS=new yS,Zy=[],Ky=[],Qy=new Float32Array(16),Jy=new Float32Array(9),$y=new Float32Array(4);function rl(a,e,i){const s=a[0];if(s<=0||s>0)return a;const l=e*i;let c=Zy[l];if(c===void 0&&(c=new Float32Array(l),Zy[l]=c),e!==0){s.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,a[f].toArray(c,h)}return c}function zn(a,e){if(a.length!==e.length)return!1;for(let i=0,s=a.length;i<s;i++)if(a[i]!==e[i])return!1;return!0}function In(a,e){for(let i=0,s=e.length;i<s;i++)a[i]=e[i]}function Zf(a,e){let i=Ky[e];i===void 0&&(i=new Int32Array(e),Ky[e]=i);for(let s=0;s!==e;++s)i[s]=a.allocateTextureUnit();return i}function $C(a,e){const i=this.cache;i[0]!==e&&(a.uniform1f(this.addr,e),i[0]=e)}function eR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;a.uniform2fv(this.addr,e),In(i,e)}}function tR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(zn(i,e))return;a.uniform3fv(this.addr,e),In(i,e)}}function nR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;a.uniform4fv(this.addr,e),In(i,e)}}function iR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;a.uniformMatrix2fv(this.addr,!1,e),In(i,e)}else{if(zn(i,s))return;$y.set(s),a.uniformMatrix2fv(this.addr,!1,$y),In(i,s)}}function aR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;a.uniformMatrix3fv(this.addr,!1,e),In(i,e)}else{if(zn(i,s))return;Jy.set(s),a.uniformMatrix3fv(this.addr,!1,Jy),In(i,s)}}function rR(a,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;a.uniformMatrix4fv(this.addr,!1,e),In(i,e)}else{if(zn(i,s))return;Qy.set(s),a.uniformMatrix4fv(this.addr,!1,Qy),In(i,s)}}function sR(a,e){const i=this.cache;i[0]!==e&&(a.uniform1i(this.addr,e),i[0]=e)}function oR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;a.uniform2iv(this.addr,e),In(i,e)}}function lR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(zn(i,e))return;a.uniform3iv(this.addr,e),In(i,e)}}function cR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;a.uniform4iv(this.addr,e),In(i,e)}}function uR(a,e){const i=this.cache;i[0]!==e&&(a.uniform1ui(this.addr,e),i[0]=e)}function fR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;a.uniform2uiv(this.addr,e),In(i,e)}}function dR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(zn(i,e))return;a.uniform3uiv(this.addr,e),In(i,e)}}function hR(a,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;a.uniform4uiv(this.addr,e),In(i,e)}}function pR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(r0.compareFunction=i.isReversedDepthBuffer()?T0:E0,c=r0):c=US,i.setTexture2D(e||c,l)}function mR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||OS,l)}function gR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||PS,l)}function vR(a,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||LS,l)}function _R(a){switch(a){case 5126:return $C;case 35664:return eR;case 35665:return tR;case 35666:return nR;case 35674:return iR;case 35675:return aR;case 35676:return rR;case 5124:case 35670:return sR;case 35667:case 35671:return oR;case 35668:case 35672:return lR;case 35669:case 35673:return cR;case 5125:return uR;case 36294:return fR;case 36295:return dR;case 36296:return hR;case 35678:case 36198:case 36298:case 36306:case 35682:return pR;case 35679:case 36299:case 36307:return mR;case 35680:case 36300:case 36308:case 36293:return gR;case 36289:case 36303:case 36311:case 36292:return vR}}function xR(a,e){a.uniform1fv(this.addr,e)}function yR(a,e){const i=rl(e,this.size,2);a.uniform2fv(this.addr,i)}function SR(a,e){const i=rl(e,this.size,3);a.uniform3fv(this.addr,i)}function MR(a,e){const i=rl(e,this.size,4);a.uniform4fv(this.addr,i)}function bR(a,e){const i=rl(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,i)}function ER(a,e){const i=rl(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,i)}function TR(a,e){const i=rl(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,i)}function AR(a,e){a.uniform1iv(this.addr,e)}function wR(a,e){a.uniform2iv(this.addr,e)}function CR(a,e){a.uniform3iv(this.addr,e)}function RR(a,e){a.uniform4iv(this.addr,e)}function DR(a,e){a.uniform1uiv(this.addr,e)}function NR(a,e){a.uniform2uiv(this.addr,e)}function UR(a,e){a.uniform3uiv(this.addr,e)}function LR(a,e){a.uniform4uiv(this.addr,e)}function OR(a,e,i){const s=this.cache,l=e.length,c=Zf(i,l);zn(s,c)||(a.uniform1iv(this.addr,c),In(s,c));let f;this.type===a.SAMPLER_2D_SHADOW?f=r0:f=US;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||f,c[h])}function PR(a,e,i){const s=this.cache,l=e.length,c=Zf(i,l);zn(s,c)||(a.uniform1iv(this.addr,c),In(s,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||OS,c[f])}function zR(a,e,i){const s=this.cache,l=e.length,c=Zf(i,l);zn(s,c)||(a.uniform1iv(this.addr,c),In(s,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||PS,c[f])}function IR(a,e,i){const s=this.cache,l=e.length,c=Zf(i,l);zn(s,c)||(a.uniform1iv(this.addr,c),In(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||LS,c[f])}function FR(a){switch(a){case 5126:return xR;case 35664:return yR;case 35665:return SR;case 35666:return MR;case 35674:return bR;case 35675:return ER;case 35676:return TR;case 5124:case 35670:return AR;case 35667:case 35671:return wR;case 35668:case 35672:return CR;case 35669:case 35673:return RR;case 5125:return DR;case 36294:return NR;case 36295:return UR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return zR;case 36289:case 36303:case 36311:case 36292:return IR}}class BR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=_R(i.type)}}class HR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=FR(i.type)}}class kR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const om=/(\w+)(\])?(\[|\.)?/g;function e1(a,e){a.seq.push(e),a.map[e.id]=e}function GR(a,e,i){const s=a.name,l=s.length;for(om.lastIndex=0;;){const c=om.exec(s),f=om.lastIndex;let h=c[1];const p=c[2]==="]",g=c[3];if(p&&(h=h|0),g===void 0||g==="["&&f+2===l){e1(i,g===void 0?new BR(h,a,e):new HR(h,a,e));break}else{let m=i.map[h];m===void 0&&(m=new kR(h),e1(i,m)),i=m}}}class Uf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){const h=e.getActiveUniform(i,f),p=e.getUniformLocation(i,h.name);GR(h,p,this)}const l=[],c=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):c.push(f);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&s.push(f)}return s}}function t1(a,e,i){const s=a.createShader(e);return a.shaderSource(s,i),a.compileShader(s),s}const VR=37297;let XR=0;function jR(a,e){const i=a.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;s.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return s.join(`
`)}const n1=new Tt;function YR(a){Vt._getMatrix(n1,Vt.workingColorSpace,a);const e=`mat3( ${n1.elements.map(i=>i.toFixed(4))} )`;switch(Vt.getTransfer(a)){case If:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function i1(a,e,i){const s=a.getShaderParameter(e,a.COMPILE_STATUS),c=(a.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+jR(a.getShaderSource(e),h)}else return c}function qR(a,e){const i=YR(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const WR={[Z1]:"Linear",[K1]:"Reinhard",[Q1]:"Cineon",[J1]:"ACESFilmic",[eS]:"AgX",[tS]:"Neutral",[$1]:"Custom"};function ZR(a,e){const i=WR[e];return i===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sf=new he;function KR(){Vt.getLuminanceCoefficients(Sf);const a=Sf.x.toFixed(4),e=Sf.y.toFixed(4),i=Sf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QR(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cc).join(`
`)}function JR(a){const e=[];for(const i in a){const s=a[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function $R(a,e){const i={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(e,l),f=c.name;let h=1;c.type===a.FLOAT_MAT2&&(h=2),c.type===a.FLOAT_MAT3&&(h=3),c.type===a.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:a.getAttribLocation(e,f),locationSize:h}}return i}function cc(a){return a!==""}function a1(a,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function r1(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eD=/^[ \t]*#include +<([\w\d./]+)>/gm;function s0(a){return a.replace(eD,nD)}const tD=new Map;function nD(a,e){let i=Dt[e];if(i===void 0){const s=tD.get(e);if(s!==void 0)i=Dt[s],Mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return s0(i)}const iD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s1(a){return a.replace(iD,aD)}function aD(a,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function o1(a){let e=`precision ${a.precision} float;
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
#define LOW_PRECISION`),e}const rD={[wf]:"SHADOWMAP_TYPE_PCF",[oc]:"SHADOWMAP_TYPE_VSM"};function sD(a){return rD[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const oD={[zs]:"ENVMAP_TYPE_CUBE",[el]:"ENVMAP_TYPE_CUBE",[Yf]:"ENVMAP_TYPE_CUBE_UV"};function lD(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":oD[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const cD={[el]:"ENVMAP_MODE_REFRACTION"};function uD(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":cD[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fD={[W1]:"ENVMAP_BLENDING_MULTIPLY",[y2]:"ENVMAP_BLENDING_MIX",[S2]:"ENVMAP_BLENDING_ADD"};function dD(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":fD[a.combine]||"ENVMAP_BLENDING_NONE"}function hD(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function pD(a,e,i,s){const l=a.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=sD(i),g=lD(i),v=uD(i),m=dD(i),_=hD(i),x=QR(i),b=JR(c),A=l.createProgram();let S,M,F=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(cc).join(`
`),S.length>0&&(S+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(cc).join(`
`),M.length>0&&(M+=`
`)):(S=[o1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cc).join(`
`),M=[o1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Fa?"#define TONE_MAPPING":"",i.toneMapping!==Fa?Dt.tonemapping_pars_fragment:"",i.toneMapping!==Fa?ZR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,qR("linearToOutputTexel",i.outputColorSpace),KR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(cc).join(`
`)),f=s0(f),f=a1(f,i),f=r1(f,i),h=s0(h),h=a1(h,i),h=r1(h,i),f=s1(f),h=s1(h),i.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,M=["#define varying in",i.glslVersion===gy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===gy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const B=F+S+f,R=F+M+h,I=t1(l,l.VERTEX_SHADER,B),z=t1(l,l.FRAGMENT_SHADER,R);l.attachShader(A,I),l.attachShader(A,z),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(G){if(a.debug.checkShaderErrors){const J=l.getProgramInfoLog(A)||"",ne=l.getShaderInfoLog(I)||"",Z=l.getShaderInfoLog(z)||"",j=J.trim(),N=ne.trim(),L=Z.trim();let Y=!0,ee=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(Y=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,A,I,z);else{const K=i1(l,I,"vertex"),le=i1(l,z,"fragment");Yt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+j+`
`+K+`
`+le)}else j!==""?Mt("WebGLProgram: Program Info Log:",j):(N===""||L==="")&&(ee=!1);ee&&(G.diagnostics={runnable:Y,programLog:j,vertexShader:{log:N,prefix:S},fragmentShader:{log:L,prefix:M}})}l.deleteShader(I),l.deleteShader(z),E=new Uf(l,A),P=$R(l,A)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let X=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=l.getProgramParameter(A,VR)),X},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=XR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=I,this.fragmentShader=z,this}let mD=0;class gD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new vD(e),i.set(e,s)),s}}class vD{constructor(e){this.id=mD++,this.code=e,this.usedTimes=0}}function _D(a){return a===Is||a===Pf||a===zf}function xD(a,e,i,s,l,c){const f=new C0,h=new gD,p=new Set,g=[],v=new Map,m=s.logarithmicDepthBuffer;let _=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return p.add(E),E===0?"uv":`uv${E}`}function A(E,P,X,G,J,ne){const Z=G.fog,j=J.geometry,N=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,L=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Y=e.get(E.envMap||N,L),ee=Y&&Y.mapping===Yf?Y.image.height:null,K=x[E.type];E.precision!==null&&(_=s.getMaxPrecision(E.precision),_!==E.precision&&Mt("WebGLProgram.getParameters:",E.precision,"not supported, using",_,"instead."));const le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ne=le!==void 0?le.length:0;let Be=0;j.morphAttributes.position!==void 0&&(Be=1),j.morphAttributes.normal!==void 0&&(Be=2),j.morphAttributes.color!==void 0&&(Be=3);let V,ue,Le,Q;if(K){const Rt=Pa[K];V=Rt.vertexShader,ue=Rt.fragmentShader}else{V=E.vertexShader,ue=E.fragmentShader;const Rt=h.getVertexShaderStage(E),St=h.getFragmentShaderStage(E);h.update(E,Rt,St),Le=Rt.id,Q=St.id}const ce=a.getRenderTarget(),Te=a.state.buffers.depth.getReversed(),Pe=J.isInstancedMesh===!0,xe=J.isBatchedMesh===!0,we=!!E.map,ct=!!E.matcap,ot=!!Y,gt=!!E.aoMap,xt=!!E.lightMap,lt=!!E.bumpMap&&E.wireframe===!1,rt=!!E.normalMap,Nt=!!E.displacementMap,Me=!!E.emissiveMap,Xe=!!E.metalnessMap,ht=!!E.roughnessMap,q=E.anisotropy>0,ut=E.clearcoat>0,st=E.dispersion>0,H=E.retroreflectivity>0,T=E.iridescence>0,$=E.sheen>0,se=E.transmission>0,be=q&&!!E.anisotropyMap,Ie=ut&&!!E.clearcoatMap,Fe=ut&&!!E.clearcoatNormalMap,ye=ut&&!!E.clearcoatRoughnessMap,Ae=T&&!!E.iridescenceMap,Ge=T&&!!E.iridescenceThicknessMap,Qe=$&&!!E.sheenColorMap,Ve=$&&!!E.sheenRoughnessMap,He=!!E.specularMap,qe=!!E.specularColorMap,ft=!!E.specularIntensityMap,yt=se&&!!E.transmissionMap,re=se&&!!E.thicknessMap,ae=!!E.gradientMap,Ee=!!E.alphaMap,ke=E.alphaTest>0,je=!!E.alphaHash,ze=!!E.extensions;let nt=Fa;E.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(nt=a.toneMapping);const Ke={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:V,fragmentShader:ue,defines:E.defines,customVertexShaderID:Le,customFragmentShaderID:Q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:_,batching:xe,batchingColor:xe&&J._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&J.instanceColor!==null,instancingMorph:Pe&&J.morphTexture!==null,outputColorSpace:ce===null?a.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:ct,envMap:ot,envMapMode:ot&&Y.mapping,envMapCubeUVHeight:ee,aoMap:gt,lightMap:xt,bumpMap:lt,normalMap:rt,displacementMap:Nt,emissiveMap:Me,normalMapObjectSpace:rt&&E.normalMapType===E2,normalMapTangentSpace:rt&&E.normalMapType===my,packedNormalMap:rt&&E.normalMapType===my&&_D(E.normalMap.format),metalnessMap:Xe,roughnessMap:ht,anisotropy:q,anisotropyMap:be,clearcoat:ut,clearcoatMap:Ie,clearcoatNormalMap:Fe,clearcoatRoughnessMap:ye,dispersion:st,retroreflection:H,iridescence:T,iridescenceMap:Ae,iridescenceThicknessMap:Ge,sheen:$,sheenColorMap:Qe,sheenRoughnessMap:Ve,specularMap:He,specularColorMap:qe,specularIntensityMap:ft,transmission:se,transmissionMap:yt,thicknessMap:re,gradientMap:ae,opaque:E.transparent===!1&&E.blending===hc&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ke,alphaHash:je,combine:E.combine,mapUv:we&&b(E.map.channel),aoMapUv:gt&&b(E.aoMap.channel),lightMapUv:xt&&b(E.lightMap.channel),bumpMapUv:lt&&b(E.bumpMap.channel),normalMapUv:rt&&b(E.normalMap.channel),displacementMapUv:Nt&&b(E.displacementMap.channel),emissiveMapUv:Me&&b(E.emissiveMap.channel),metalnessMapUv:Xe&&b(E.metalnessMap.channel),roughnessMapUv:ht&&b(E.roughnessMap.channel),anisotropyMapUv:be&&b(E.anisotropyMap.channel),clearcoatMapUv:Ie&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&b(E.sheenRoughnessMap.channel),specularMapUv:He&&b(E.specularMap.channel),specularColorMapUv:qe&&b(E.specularColorMap.channel),specularIntensityMapUv:ft&&b(E.specularIntensityMap.channel),transmissionMapUv:yt&&b(E.transmissionMap.channel),thicknessMapUv:re&&b(E.thicknessMap.channel),alphaMapUv:Ee&&b(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(rt||q),vertexNormals:!!j.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!j.attributes.uv&&(we||Ee),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||j.attributes.normal===void 0&&rt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Te,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Be,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:ne.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&X.length>0,shadowMapType:a.shadowMap.type,toneMapping:nt,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&Vt.getTransfer(E.map.colorSpace)===nn,decodeVideoTextureEmissive:Me&&E.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(E.emissiveMap.colorSpace)===nn,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===va,flipSided:E.side===Ci,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ke.vertexUv1s=p.has(1),Ke.vertexUv2s=p.has(2),Ke.vertexUv3s=p.has(3),p.clear(),Ke}function S(E){const P=[];if(E.shaderID?P.push(E.shaderID):(P.push(E.customVertexShaderID),P.push(E.customFragmentShaderID)),E.defines!==void 0)for(const X in E.defines)P.push(X),P.push(E.defines[X]);return E.isRawShaderMaterial===!1&&(M(P,E),F(P,E),P.push(a.outputColorSpace)),P.push(E.customProgramCacheKey),P.join()}function M(E,P){E.push(P.precision),E.push(P.outputColorSpace),E.push(P.envMapMode),E.push(P.envMapCubeUVHeight),E.push(P.mapUv),E.push(P.alphaMapUv),E.push(P.lightMapUv),E.push(P.aoMapUv),E.push(P.bumpMapUv),E.push(P.normalMapUv),E.push(P.displacementMapUv),E.push(P.emissiveMapUv),E.push(P.metalnessMapUv),E.push(P.roughnessMapUv),E.push(P.anisotropyMapUv),E.push(P.clearcoatMapUv),E.push(P.clearcoatNormalMapUv),E.push(P.clearcoatRoughnessMapUv),E.push(P.iridescenceMapUv),E.push(P.iridescenceThicknessMapUv),E.push(P.sheenColorMapUv),E.push(P.sheenRoughnessMapUv),E.push(P.specularMapUv),E.push(P.specularColorMapUv),E.push(P.specularIntensityMapUv),E.push(P.transmissionMapUv),E.push(P.thicknessMapUv),E.push(P.combine),E.push(P.fogExp2),E.push(P.sizeAttenuation),E.push(P.morphTargetsCount),E.push(P.morphAttributeCount),E.push(P.numSunLights),E.push(P.numDirLights),E.push(P.numPointLights),E.push(P.numSpotLights),E.push(P.numSpotLightMaps),E.push(P.numHemiLights),E.push(P.numRectAreaLights),E.push(P.numSunLightShadows),E.push(P.numDirLightShadows),E.push(P.numPointLightShadows),E.push(P.numSpotLightShadows),E.push(P.numSpotLightShadowsWithMaps),E.push(P.numLightProbes),E.push(P.shadowMapType),E.push(P.toneMapping),E.push(P.numClippingPlanes),E.push(P.numClipIntersection),E.push(P.depthPacking)}function F(E,P){f.disableAll(),P.instancing&&f.enable(0),P.instancingColor&&f.enable(1),P.instancingMorph&&f.enable(2),P.matcap&&f.enable(3),P.envMap&&f.enable(4),P.normalMapObjectSpace&&f.enable(5),P.normalMapTangentSpace&&f.enable(6),P.clearcoat&&f.enable(7),P.iridescence&&f.enable(8),P.alphaTest&&f.enable(9),P.vertexColors&&f.enable(10),P.vertexAlphas&&f.enable(11),P.vertexUv1s&&f.enable(12),P.vertexUv2s&&f.enable(13),P.vertexUv3s&&f.enable(14),P.vertexTangents&&f.enable(15),P.anisotropy&&f.enable(16),P.alphaHash&&f.enable(17),P.batching&&f.enable(18),P.dispersion&&f.enable(19),P.retroreflection&&f.enable(24),P.batchingColor&&f.enable(20),P.gradientMap&&f.enable(21),P.packedNormalMap&&f.enable(22),P.vertexNormals&&f.enable(23),E.push(f.mask),f.disableAll(),P.fog&&f.enable(0),P.useFog&&f.enable(1),P.flatShading&&f.enable(2),P.logarithmicDepthBuffer&&f.enable(3),P.reversedDepthBuffer&&f.enable(4),P.skinning&&f.enable(5),P.morphTargets&&f.enable(6),P.morphNormals&&f.enable(7),P.morphColors&&f.enable(8),P.premultipliedAlpha&&f.enable(9),P.shadowMapEnabled&&f.enable(10),P.doubleSided&&f.enable(11),P.flipSided&&f.enable(12),P.useDepthPacking&&f.enable(13),P.dithering&&f.enable(14),P.transmission&&f.enable(15),P.sheen&&f.enable(16),P.opaque&&f.enable(17),P.pointsUvs&&f.enable(18),P.decodeVideoTexture&&f.enable(19),P.decodeVideoTextureEmissive&&f.enable(20),P.alphaToCoverage&&f.enable(21),P.numLightProbeGrids>0&&f.enable(22),P.hasPositionAttribute&&f.enable(23),E.push(f.mask)}function B(E){const P=x[E.type];let X;if(P){const G=Pa[P];X=BA.clone(G.uniforms)}else X=E.uniforms;return X}function R(E,P){let X=v.get(P);return X!==void 0?++X.usedTimes:(X=new pD(a,P,E,l),g.push(X),v.set(P,X)),X}function I(E){if(--E.usedTimes===0){const P=g.indexOf(E);g[P]=g[g.length-1],g.pop(),v.delete(E.cacheKey),E.destroy()}}function z(E){h.remove(E)}function O(){h.dispose()}return{getParameters:A,getProgramCacheKey:S,getUniforms:B,acquireProgram:R,releaseProgram:I,releaseShaderCache:z,programs:g,dispose:O}}function yD(){let a=new WeakMap;function e(f){return a.has(f)}function i(f){let h=a.get(f);return h===void 0&&(h={},a.set(f,h)),h}function s(f){a.delete(f)}function l(f,h,p){a.get(f)[h]=p}function c(){a=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function SD(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function l1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function c1(){const a=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function f(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function h(_,x,b,A,S,M){let F=a[e];return F===void 0?(F={id:_.id,object:_,geometry:x,material:b,materialVariant:f(_),groupOrder:A,renderOrder:_.renderOrder,z:S,group:M},a[e]=F):(F.id=_.id,F.object=_,F.geometry=x,F.material=b,F.materialVariant=f(_),F.groupOrder=A,F.renderOrder=_.renderOrder,F.z=S,F.group=M),e++,F}function p(_,x,b,A,S,M,F){F.reversedDepth===!0&&(S=-S);const B=h(_,x,b,A,S,M);b.transmission>0?s.push(B):b.transparent===!0?l.push(B):i.push(B)}function g(_,x,b,A,S,M){const F=h(_,x,b,A,S,M);b.transmission>0?s.unshift(F):b.transparent===!0?l.unshift(F):i.unshift(F)}function v(_,x){i.length>1&&i.sort(_||SD),s.length>1&&s.sort(x||l1),l.length>1&&l.sort(x||l1)}function m(){for(let _=e,x=a.length;_<x;_++){const b=a[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:g,finish:m,sort:v}}function MD(){let a=new WeakMap;function e(s,l){const c=a.get(s);let f;return c===void 0?(f=new c1,a.set(s,[f])):l>=c.length?(f=new c1,c.push(f)):f=c[l],f}function i(){a=new WeakMap}return{get:e,dispose:i}}function bD(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new he,color:new qt};break;case"SpotLight":i={position:new he,direction:new he,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new he,color:new qt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new he,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":i={color:new qt,position:new he,halfWidth:new he,halfHeight:new he};break}return a[e.id]=i,i}}}function ED(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=i,i}}}let TD=0;function AD(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function wD(a){const e=new bD,i=ED(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new he);const l=new he,c=new Tn,f=new Tn;function h(g){let v=0,m=0,_=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let x=0,b=0,A=0,S=0,M=0,F=0,B=0,R=0,I=0,z=0,O=0,E=0,P=0,X=0;g.sort(AD);for(let J=0,ne=g.length;J<ne;J++){const Z=g[J],j=Z.color,N=Z.intensity,L=Z.distance;let Y=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===Is?Y=Z.shadow.map.texture:Y=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)v+=j.r*N,m+=j.g*N,_+=j.b*N;else if(Z.isLightProbe){for(let ee=0;ee<9;ee++)s.probe[ee].addScaledVector(Z.sh.coefficients[ee],N);X++}else if(Z.isSunLight){const ee=e.get(Z);if(ee.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const K=Z.shadow,le=i.get(Z);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[b]=le,s.sunShadowMap[b]=Y;const Ne=K.getViewportCount();for(let Be=0;Be<Ne;Be++)s.sunShadowMatrix[A+Be]=K.getMatrix(Be),s.sunShadowCascade[A+Be]=K._cascadeData[Be];A+=Ne,b++}s.sun[x]=ee,x++}else if(Z.isDirectionalLight){const ee=e.get(Z);if(ee.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const K=Z.shadow,le=i.get(Z);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,s.directionalShadow[S]=le,s.directionalShadowMap[S]=Y,s.directionalShadowMatrix[S]=Z.shadow.matrix,I++}s.directional[S]=ee,S++}else if(Z.isSpotLight){const ee=e.get(Z);ee.position.setFromMatrixPosition(Z.matrixWorld),ee.color.copy(j).multiplyScalar(N),ee.distance=L,ee.coneCos=Math.cos(Z.angle),ee.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),ee.decay=Z.decay,s.spot[F]=ee;const K=Z.shadow;if(Z.map&&(s.spotLightMap[E]=Z.map,E++,K.updateMatrices(Z),Z.castShadow&&P++),s.spotLightMatrix[F]=K.matrix,Z.castShadow){const le=i.get(Z);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,s.spotShadow[F]=le,s.spotShadowMap[F]=Y,O++}F++}else if(Z.isRectAreaLight){const ee=e.get(Z);ee.color.copy(j).multiplyScalar(N),ee.halfWidth.set(Z.width*.5,0,0),ee.halfHeight.set(0,Z.height*.5,0),s.rectArea[B]=ee,B++}else if(Z.isPointLight){const ee=e.get(Z);if(ee.color.copy(Z.color).multiplyScalar(Z.intensity),ee.distance=Z.distance,ee.decay=Z.decay,Z.castShadow){const K=Z.shadow,le=i.get(Z);le.shadowIntensity=K.intensity,le.shadowBias=K.bias,le.shadowNormalBias=K.normalBias,le.shadowRadius=K.radius,le.shadowMapSize=K.mapSize,le.shadowCameraNear=K.camera.near,le.shadowCameraFar=K.camera.far,s.pointShadow[M]=le,s.pointShadowMap[M]=Y,s.pointShadowMatrix[M]=Z.shadow.matrix,z++}s.point[M]=ee,M++}else if(Z.isHemisphereLight){const ee=e.get(Z);ee.skyColor.copy(Z.color).multiplyScalar(N),ee.groundColor.copy(Z.groundColor).multiplyScalar(N),s.hemi[R]=ee,R++}}B>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=$e.LTC_FLOAT_1,s.rectAreaLTC2=$e.LTC_FLOAT_2):(s.rectAreaLTC1=$e.LTC_HALF_1,s.rectAreaLTC2=$e.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=_;const G=s.hash;(G.sunLength!==x||G.directionalLength!==S||G.pointLength!==M||G.spotLength!==F||G.rectAreaLength!==B||G.hemiLength!==R||G.numSunShadows!==b||G.numDirectionalShadows!==I||G.numPointShadows!==z||G.numSpotShadows!==O||G.numSpotMaps!==E||G.numLightProbes!==X)&&(s.sun.length=x,s.directional.length=S,s.spot.length=F,s.rectArea.length=B,s.point.length=M,s.hemi.length=R,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=A,s.sunShadowCascade.length=A,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.directionalShadowMatrix.length=I,s.pointShadow.length=z,s.pointShadowMap.length=z,s.pointShadowMatrix.length=z,s.spotShadow.length=O,s.spotShadowMap.length=O,s.spotLightMatrix.length=O+E-P,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=X,G.sunLength=x,G.directionalLength=S,G.pointLength=M,G.spotLength=F,G.rectAreaLength=B,G.hemiLength=R,G.numSunShadows=b,G.numDirectionalShadows=I,G.numPointShadows=z,G.numSpotShadows=O,G.numSpotMaps=E,G.numLightProbes=X,s.version=TD++)}function p(g,v){let m=0,_=0,x=0,b=0,A=0,S=0;const M=v.matrixWorldInverse;for(let F=0,B=g.length;F<B;F++){const R=g[F];if(R.isSunLight){const I=s.sun[m];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(M),m++}else if(R.isDirectionalLight){const I=s.directional[_];I.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),_++}else if(R.isSpotLight){const I=s.spot[b];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(M),I.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(M),b++}else if(R.isRectAreaLight){const I=s.rectArea[A];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(M),f.identity(),c.copy(R.matrixWorld),c.premultiply(M),f.extractRotation(c),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),I.halfWidth.applyMatrix4(f),I.halfHeight.applyMatrix4(f),A++}else if(R.isPointLight){const I=s.point[x];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(M),x++}else if(R.isHemisphereLight){const I=s.hemi[S];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(M),S++}}}return{setup:h,setupView:p,state:s}}function u1(a){const e=new wD(a),i=[],s=[],l=[];function c(_){m.camera=_,i.length=0,s.length=0,l.length=0}function f(_){i.push(_)}function h(_){s.push(_)}function p(_){l.push(_)}function g(){e.setup(i)}function v(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:m,setupLights:g,setupLightsView:v,pushLight:f,pushShadow:h,pushLightProbeGrid:p}}function CD(a){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new u1(a),e.set(l,[h])):c>=f.length?(h=new u1(a),f.push(h)):h=f[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const RD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DD=`uniform sampler2D shadow_pass;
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
}`,ND=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],UD=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],f1=new Tn,ic=new he,lm=new he;function LD(a,e,i){let s=new xS;const l=new pt,c=new pt,f=new Ot,h=new VA,p=new XA,g={},v=i.maxTextureSize,m={[Ps]:Ci,[Ci]:Ps,[va]:va},_=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:RD,fragmentShader:DD}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const b=new jn;b.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new oa(b,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let M=this.type;this.render=function(z,O,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;this.type===t2&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wf);const P=a.getRenderTarget(),X=a.getActiveCubeFace(),G=a.getActiveMipmapLevel(),J=a.state;J.setBlending(Vi),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ne=M!==this.type;ne&&O.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(j=>j.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,j=z.length;Z<j;Z++){const N=z[Z],L=N.shadow;if(L===void 0){Mt("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;l.copy(L.mapSize);const Y=L.getFrameExtents();l.multiply(Y),c.copy(L.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Y.x),l.x=c.x*Y.x,L.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Y.y),l.y=c.y*Y.y,L.mapSize.y=c.y));const ee=a.state.buffers.depth.getReversed();if(L.camera._reversedDepth=ee,L.map===null||ne===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===oc){if(N.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Xn(l.x,l.y,{format:Is,type:Ha,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new Mc(l.x,l.y,xa),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=dr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn}else N.isPointLight?(L.map=new NS(l.x),L.map.depthTexture=new xA(l.x,Ba)):(L.map=new Xn(l.x,l.y),L.map.depthTexture=new Mc(l.x,l.y,Ba)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=dr,this.type===wf?(L.map.depthTexture.compareFunction=ee?T0:E0,L.map.depthTexture.minFilter=Vn,L.map.depthTexture.magFilter=Vn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==l.x||L.map.height!==l.y)&&L.map.setSize(l.x,l.y);const K=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,E);for(let le=0;le<K;le++){const Ne=L.getCamera(le);if(N.isPointLight){const Be=L.camera,V=L.matrix,ue=N.distance||Be.far;ue!==Be.far&&(Be.far=ue,Be.updateProjectionMatrix()),ic.setFromMatrixPosition(N.matrixWorld),Be.position.copy(ic),lm.copy(Be.position),lm.add(ND[le]),Be.up.copy(UD[le]),Be.lookAt(lm),Be.updateMatrixWorld(),V.makeTranslation(-ic.x,-ic.y,-ic.z),f1.multiplyMatrices(Be.projectionMatrix,Be.matrixWorldInverse),L._frustum.setFromProjectionMatrix(f1,Be.coordinateSystem,Be.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)a.setRenderTarget(L.map,le),a.clear();else{le===0&&(a.setRenderTarget(L.map),a.clear());const Be=L.getViewport(le);f.set(c.x*Be.x,c.y*Be.y,c.x*Be.z,c.y*Be.w),J.viewport(f)}s=L.getFrustum(le),R(O,E,Ne,N,this.type)}L.isPointLightShadow!==!0&&this.type===oc&&F(L,E),L.needsUpdate=!1}M=this.type,S.needsUpdate=!1,a.setRenderTarget(P,X,G)};function F(z,O){const E=e.update(A);_.defines.VSM_SAMPLES!==z.blurSamples&&(_.defines.VSM_SAMPLES=z.blurSamples,x.defines.VSM_SAMPLES=z.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),z.mapPass===null?z.mapPass=new Xn(l.x,l.y,{format:Is,type:Ha}):(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)&&z.mapPass.setSize(z.map.width,z.map.height),_.uniforms.shadow_pass.value=z.map.depthTexture,_.uniforms.resolution.value.set(z.map.width,z.map.height),_.uniforms.radius.value=z.radius,a.setRenderTarget(z.mapPass),a.clear(),a.renderBufferDirect(O,null,E,_,A,null),x.uniforms.shadow_pass.value=z.mapPass.texture,x.uniforms.resolution.value.set(z.map.width,z.map.height),x.uniforms.radius.value=z.radius,a.setRenderTarget(z.map),a.clear(),a.renderBufferDirect(O,null,E,x,A,null)}function B(z,O,E,P){let X=null;const G=E.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(G!==void 0)X=G;else if(X=E.isPointLight===!0?p:h,a.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const J=X.uuid,ne=O.uuid;let Z=g[J];Z===void 0&&(Z={},g[J]=Z);let j=Z[ne];j===void 0&&(j=X.clone(),Z[ne]=j,O.addEventListener("dispose",I)),X=j}if(X.visible=O.visible,X.wireframe=O.wireframe,P===oc?X.side=O.shadowSide!==null?O.shadowSide:O.side:X.side=O.shadowSide!==null?O.shadowSide:m[O.side],X.alphaMap=O.alphaMap,X.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,X.map=O.map,X.clipShadows=O.clipShadows,X.clippingPlanes=O.clippingPlanes,X.clipIntersection=O.clipIntersection,X.displacementMap=O.displacementMap,X.displacementScale=O.displacementScale,X.displacementBias=O.displacementBias,X.wireframeLinewidth=O.wireframeLinewidth,X.linewidth=O.linewidth,E.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const J=a.properties.get(X);J.light=E}return X}function R(z,O,E,P,X){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&X===oc)&&(!z.frustumCulled||z.intersectsFrustum(s))){z.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,z.matrixWorld);const ne=e.update(z),Z=z.material;if(Array.isArray(Z)){const j=ne.groups;for(let N=0,L=j.length;N<L;N++){const Y=j[N],ee=Z[Y.materialIndex];if(ee&&ee.visible){const K=B(z,ee,P,X);z.onBeforeShadow(a,z,O,E,ne,K,Y),a.renderBufferDirect(E,null,ne,K,z,Y),z.onAfterShadow(a,z,O,E,ne,K,Y)}}}else if(Z.visible){const j=B(z,Z,P,X);z.onBeforeShadow(a,z,O,E,ne,j,null),a.renderBufferDirect(E,null,ne,j,z,null),z.onAfterShadow(a,z,O,E,ne,j,null)}}const J=z.children;for(let ne=0,Z=J.length;ne<Z;ne++)R(J[ne],O,E,P,X)}function I(z){z.target.removeEventListener("dispose",I);for(const E in g){const P=g[E],X=z.target.uuid;X in P&&(P[X].dispose(),delete P[X])}}}function OD(a,e){function i(){let re=!1;const ae=new Ot;let Ee=null;const ke=new Ot(0,0,0,0);return{setMask:function(je){Ee!==je&&!re&&(a.colorMask(je,je,je,je),Ee=je)},setLocked:function(je){re=je},setClear:function(je,ze,nt,Ke,Rt){Rt===!0&&(je*=Ke,ze*=Ke,nt*=Ke),ae.set(je,ze,nt,Ke),ke.equals(ae)===!1&&(a.clearColor(je,ze,nt,Ke),ke.copy(ae))},reset:function(){re=!1,Ee=null,ke.set(-1,0,0,0)}}}function s(){let re=!1,ae=!1,Ee=null,ke=null,je=null;return{setReversed:function(ze){if(ae!==ze){const nt=e.get("EXT_clip_control");ze?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ae=ze;const Ke=je;je=null,this.setClear(Ke)}},getReversed:function(){return ae},setTest:function(ze){ze?ce(a.DEPTH_TEST):Te(a.DEPTH_TEST)},setMask:function(ze){Ee!==ze&&!re&&(a.depthMask(ze),Ee=ze)},setFunc:function(ze){if(ae&&(ze=P2[ze]),ke!==ze){switch(ze){case gm:a.depthFunc(a.NEVER);break;case vm:a.depthFunc(a.ALWAYS);break;case _m:a.depthFunc(a.LESS);break;case _c:a.depthFunc(a.LEQUAL);break;case xm:a.depthFunc(a.EQUAL);break;case ym:a.depthFunc(a.GEQUAL);break;case Sm:a.depthFunc(a.GREATER);break;case Mm:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ke=ze}},setLocked:function(ze){re=ze},setClear:function(ze){je!==ze&&(je=ze,ae&&(ze=1-ze),a.clearDepth(ze))},reset:function(){re=!1,Ee=null,ke=null,je=null,ae=!1}}}function l(){let re=!1,ae=null,Ee=null,ke=null,je=null,ze=null,nt=null,Ke=null,Rt=null;return{setTest:function(St){re||(St?ce(a.STENCIL_TEST):Te(a.STENCIL_TEST))},setMask:function(St){ae!==St&&!re&&(a.stencilMask(St),ae=St)},setFunc:function(St,Un,Fn){(Ee!==St||ke!==Un||je!==Fn)&&(a.stencilFunc(St,Un,Fn),Ee=St,ke=Un,je=Fn)},setOp:function(St,Un,Fn){(ze!==St||nt!==Un||Ke!==Fn)&&(a.stencilOp(St,Un,Fn),ze=St,nt=Un,Ke=Fn)},setLocked:function(St){re=St},setClear:function(St){Rt!==St&&(a.clearStencil(St),Rt=St)},reset:function(){re=!1,ae=null,Ee=null,ke=null,je=null,ze=null,nt=null,Ke=null,Rt=null}}}const c=new i,f=new s,h=new l,p=new WeakMap,g=new WeakMap;let v={},m={},_={},x=new WeakMap,b=[],A=null,S=!1,M=null,F=null,B=null,R=null,I=null,z=null,O=null,E=new qt(0,0,0),P=0,X=!1,G=null,J=null,ne=null,Z=null,j=null;const N=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,Y=0;const ee=a.getParameter(a.VERSION);ee.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ee)[1]),L=Y>=1):ee.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),L=Y>=2);let K=null,le={};const Ne=a.getParameter(a.SCISSOR_BOX),Be=a.getParameter(a.VIEWPORT),V=new Ot().fromArray(Ne),ue=new Ot().fromArray(Be);function Le(re,ae,Ee,ke){const je=new Uint8Array(4),ze=a.createTexture();a.bindTexture(re,ze),a.texParameteri(re,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(re,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let nt=0;nt<Ee;nt++)re===a.TEXTURE_3D||re===a.TEXTURE_2D_ARRAY?a.texImage3D(ae,0,a.RGBA,1,1,ke,0,a.RGBA,a.UNSIGNED_BYTE,je):a.texImage2D(ae+nt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,je);return ze}const Q={};Q[a.TEXTURE_2D]=Le(a.TEXTURE_2D,a.TEXTURE_2D,1),Q[a.TEXTURE_CUBE_MAP]=Le(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[a.TEXTURE_2D_ARRAY]=Le(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Q[a.TEXTURE_3D]=Le(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),ce(a.DEPTH_TEST),f.setFunc(_c),lt(!1),rt(fy),ce(a.CULL_FACE),gt(Vi);function ce(re){v[re]!==!0&&(a.enable(re),v[re]=!0)}function Te(re){v[re]!==!1&&(a.disable(re),v[re]=!1)}function Pe(re,ae){return _[re]!==ae?(a.bindFramebuffer(re,ae),_[re]=ae,re===a.DRAW_FRAMEBUFFER&&(_[a.FRAMEBUFFER]=ae),re===a.FRAMEBUFFER&&(_[a.DRAW_FRAMEBUFFER]=ae),!0):!1}function xe(re,ae){let Ee=b,ke=!1;if(re){Ee=x.get(ae),Ee===void 0&&(Ee=[],x.set(ae,Ee));const je=re.textures;if(Ee.length!==je.length||Ee[0]!==a.COLOR_ATTACHMENT0){for(let ze=0,nt=je.length;ze<nt;ze++)Ee[ze]=a.COLOR_ATTACHMENT0+ze;Ee.length=je.length,ke=!0}}else Ee[0]!==a.BACK&&(Ee[0]=a.BACK,ke=!0);ke&&a.drawBuffers(Ee)}function we(re){return A!==re?(a.useProgram(re),A=re,!0):!1}const ct={[Vo]:a.FUNC_ADD,[i2]:a.FUNC_SUBTRACT,[a2]:a.FUNC_REVERSE_SUBTRACT};ct[r2]=a.MIN,ct[s2]=a.MAX;const ot={[o2]:a.ZERO,[l2]:a.ONE,[c2]:a.SRC_COLOR,[Y1]:a.SRC_ALPHA,[m2]:a.SRC_ALPHA_SATURATE,[h2]:a.DST_COLOR,[f2]:a.DST_ALPHA,[u2]:a.ONE_MINUS_SRC_COLOR,[q1]:a.ONE_MINUS_SRC_ALPHA,[p2]:a.ONE_MINUS_DST_COLOR,[d2]:a.ONE_MINUS_DST_ALPHA,[g2]:a.CONSTANT_COLOR,[v2]:a.ONE_MINUS_CONSTANT_COLOR,[_2]:a.CONSTANT_ALPHA,[x2]:a.ONE_MINUS_CONSTANT_ALPHA};function gt(re,ae,Ee,ke,je,ze,nt,Ke,Rt,St){if(re===Vi){S===!0&&(Te(a.BLEND),S=!1);return}if(S===!1&&(ce(a.BLEND),S=!0),re!==n2){if(re!==M||St!==X){if((F!==Vo||I!==Vo)&&(a.blendEquation(a.FUNC_ADD),F=Vo,I=Vo),St)switch(re){case hc:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case dy:a.blendFunc(a.ONE,a.ONE);break;case hy:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case py:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Yt("WebGLState: Invalid blending: ",re);break}else switch(re){case hc:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case dy:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case hy:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case py:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",re);break}B=null,R=null,z=null,O=null,E.set(0,0,0),P=0,M=re,X=St}return}je=je||ae,ze=ze||Ee,nt=nt||ke,(ae!==F||je!==I)&&(a.blendEquationSeparate(ct[ae],ct[je]),F=ae,I=je),(Ee!==B||ke!==R||ze!==z||nt!==O)&&(a.blendFuncSeparate(ot[Ee],ot[ke],ot[ze],ot[nt]),B=Ee,R=ke,z=ze,O=nt),(Ke.equals(E)===!1||Rt!==P)&&(a.blendColor(Ke.r,Ke.g,Ke.b,Rt),E.copy(Ke),P=Rt),M=re,X=!1}function xt(re,ae){re.side===va?Te(a.CULL_FACE):ce(a.CULL_FACE);let Ee=re.side===Ci;ae&&(Ee=!Ee),lt(Ee),re.blending===hc&&re.transparent===!1?gt(Vi):gt(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),f.setFunc(re.depthFunc),f.setTest(re.depthTest),f.setMask(re.depthWrite),c.setMask(re.colorWrite);const ke=re.stencilWrite;h.setTest(ke),ke&&(h.setMask(re.stencilWriteMask),h.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),h.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),Me(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?ce(a.SAMPLE_ALPHA_TO_COVERAGE):Te(a.SAMPLE_ALPHA_TO_COVERAGE)}function lt(re){G!==re&&(re?a.frontFace(a.CW):a.frontFace(a.CCW),G=re)}function rt(re){re!==$T?(ce(a.CULL_FACE),re!==J&&(re===fy?a.cullFace(a.BACK):re===e2?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Te(a.CULL_FACE),J=re}function Nt(re){re!==ne&&(L&&a.lineWidth(re),ne=re)}function Me(re,ae,Ee){re?(ce(a.POLYGON_OFFSET_FILL),(Z!==ae||j!==Ee)&&(Z=ae,j=Ee,f.getReversed()&&(ae=-ae),a.polygonOffset(ae,Ee))):Te(a.POLYGON_OFFSET_FILL)}function Xe(re){re?ce(a.SCISSOR_TEST):Te(a.SCISSOR_TEST)}function ht(re){re===void 0&&(re=a.TEXTURE0+N-1),K!==re&&(a.activeTexture(re),K=re)}function q(re,ae,Ee){Ee===void 0&&(K===null?Ee=a.TEXTURE0+N-1:Ee=K);let ke=le[Ee];ke===void 0&&(ke={type:void 0,texture:void 0},le[Ee]=ke),(ke.type!==re||ke.texture!==ae)&&(K!==Ee&&(a.activeTexture(Ee),K=Ee),a.bindTexture(re,ae||Q[re]),ke.type=re,ke.texture=ae)}function ut(){const re=le[K];re!==void 0&&re.type!==void 0&&(a.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function st(){try{a.compressedTexImage2D(...arguments)}catch(re){Yt("WebGLState:",re)}}function H(){try{a.compressedTexImage3D(...arguments)}catch(re){Yt("WebGLState:",re)}}function T(){try{a.texSubImage2D(...arguments)}catch(re){Yt("WebGLState:",re)}}function $(){try{a.texSubImage3D(...arguments)}catch(re){Yt("WebGLState:",re)}}function se(){try{a.compressedTexSubImage2D(...arguments)}catch(re){Yt("WebGLState:",re)}}function be(){try{a.compressedTexSubImage3D(...arguments)}catch(re){Yt("WebGLState:",re)}}function Ie(){try{a.texStorage2D(...arguments)}catch(re){Yt("WebGLState:",re)}}function Fe(){try{a.texStorage3D(...arguments)}catch(re){Yt("WebGLState:",re)}}function ye(){try{a.texImage2D(...arguments)}catch(re){Yt("WebGLState:",re)}}function Ae(){try{a.texImage3D(...arguments)}catch(re){Yt("WebGLState:",re)}}function Ge(re){return m[re]!==void 0?m[re]:a.getParameter(re)}function Qe(re,ae){m[re]!==ae&&(a.pixelStorei(re,ae),m[re]=ae)}function Ve(re){V.equals(re)===!1&&(a.scissor(re.x,re.y,re.z,re.w),V.copy(re))}function He(re){ue.equals(re)===!1&&(a.viewport(re.x,re.y,re.z,re.w),ue.copy(re))}function qe(re,ae){let Ee=g.get(ae);Ee===void 0&&(Ee=new WeakMap,g.set(ae,Ee));let ke=Ee.get(re);ke===void 0&&(ke=a.getUniformBlockIndex(ae,re.name),Ee.set(re,ke))}function ft(re,ae){const ke=g.get(ae).get(re);p.get(ae)!==ke&&(a.uniformBlockBinding(ae,ke,re.__bindingPointIndex),p.set(ae,ke))}function yt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),f.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),v={},m={},K=null,le={},_={},x=new WeakMap,b=[],A=null,S=!1,M=null,F=null,B=null,R=null,I=null,z=null,O=null,E=new qt(0,0,0),P=0,X=!1,G=null,J=null,ne=null,Z=null,j=null,V.set(0,0,a.canvas.width,a.canvas.height),ue.set(0,0,a.canvas.width,a.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:ce,disable:Te,bindFramebuffer:Pe,drawBuffers:xe,useProgram:we,setBlending:gt,setMaterial:xt,setFlipSided:lt,setCullFace:rt,setLineWidth:Nt,setPolygonOffset:Me,setScissorTest:Xe,activeTexture:ht,bindTexture:q,unbindTexture:ut,compressedTexImage2D:st,compressedTexImage3D:H,texImage2D:ye,texImage3D:Ae,pixelStorei:Qe,getParameter:Ge,updateUBOMapping:qe,uniformBlockBinding:ft,texStorage2D:Ie,texStorage3D:Fe,texSubImage2D:T,texSubImage3D:$,compressedTexSubImage2D:se,compressedTexSubImage3D:be,scissor:Ve,viewport:He,reset:yt}}function PD(a,e,i,s,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new pt,v=new WeakMap,m=new Set;let _;const x=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(H,T){return b?new OffscreenCanvas(H,T):Bf("canvas")}function S(H,T,$){let se=1;const be=st(H);if((be.width>$||be.height>$)&&(se=$/Math.max(be.width,be.height)),se<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const Ie=Math.floor(se*be.width),Fe=Math.floor(se*be.height);_===void 0&&(_=A(Ie,Fe));const ye=T?A(Ie,Fe):_;return ye.width=Ie,ye.height=Fe,ye.getContext("2d").drawImage(H,0,0,Ie,Fe),Mt("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Ie+"x"+Fe+")."),ye}else return"data"in H&&Mt("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),H;return H}function M(H){return H.generateMipmaps}function F(H){a.generateMipmap(H)}function B(H){return H.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?a.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function R(H,T,$,se,be,Ie=!1){if(H!==null){if(a[H]!==void 0)return a[H];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Fe;se&&(Fe=e.get("EXT_texture_norm16"),Fe||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=T;if(T===a.RED&&($===a.FLOAT&&(ye=a.R32F),$===a.HALF_FLOAT&&(ye=a.R16F),$===a.UNSIGNED_BYTE&&(ye=a.R8),$===a.UNSIGNED_SHORT&&Fe&&(ye=Fe.R16_EXT),$===a.SHORT&&Fe&&(ye=Fe.R16_SNORM_EXT)),T===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(ye=a.R8UI),$===a.UNSIGNED_SHORT&&(ye=a.R16UI),$===a.UNSIGNED_INT&&(ye=a.R32UI),$===a.BYTE&&(ye=a.R8I),$===a.SHORT&&(ye=a.R16I),$===a.INT&&(ye=a.R32I)),T===a.RG&&($===a.FLOAT&&(ye=a.RG32F),$===a.HALF_FLOAT&&(ye=a.RG16F),$===a.UNSIGNED_BYTE&&(ye=a.RG8),$===a.UNSIGNED_SHORT&&Fe&&(ye=Fe.RG16_EXT),$===a.SHORT&&Fe&&(ye=Fe.RG16_SNORM_EXT)),T===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(ye=a.RG8UI),$===a.UNSIGNED_SHORT&&(ye=a.RG16UI),$===a.UNSIGNED_INT&&(ye=a.RG32UI),$===a.BYTE&&(ye=a.RG8I),$===a.SHORT&&(ye=a.RG16I),$===a.INT&&(ye=a.RG32I)),T===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(ye=a.RGB8UI),$===a.UNSIGNED_SHORT&&(ye=a.RGB16UI),$===a.UNSIGNED_INT&&(ye=a.RGB32UI),$===a.BYTE&&(ye=a.RGB8I),$===a.SHORT&&(ye=a.RGB16I),$===a.INT&&(ye=a.RGB32I)),T===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(ye=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(ye=a.RGBA16UI),$===a.UNSIGNED_INT&&(ye=a.RGBA32UI),$===a.BYTE&&(ye=a.RGBA8I),$===a.SHORT&&(ye=a.RGBA16I),$===a.INT&&(ye=a.RGBA32I)),T===a.RGB&&($===a.UNSIGNED_SHORT&&Fe&&(ye=Fe.RGB16_EXT),$===a.SHORT&&Fe&&(ye=Fe.RGB16_SNORM_EXT),$===a.UNSIGNED_INT_5_9_9_9_REV&&(ye=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(ye=a.R11F_G11F_B10F)),T===a.RGBA){const Ae=Ie?If:Vt.getTransfer(be);$===a.FLOAT&&(ye=a.RGBA32F),$===a.HALF_FLOAT&&(ye=a.RGBA16F),$===a.UNSIGNED_BYTE&&(ye=Ae===nn?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT&&Fe&&(ye=Fe.RGBA16_EXT),$===a.SHORT&&Fe&&(ye=Fe.RGBA16_SNORM_EXT),$===a.UNSIGNED_SHORT_4_4_4_4&&(ye=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(ye=a.RGB5_A1)}return(ye===a.R16F||ye===a.R32F||ye===a.RG16F||ye===a.RG32F||ye===a.RGBA16F||ye===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function I(H,T){let $;return H?T===null||T===Ba||T===yc?$=a.DEPTH24_STENCIL8:T===xa?$=a.DEPTH32F_STENCIL8:T===xc&&($=a.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ba||T===yc?$=a.DEPTH_COMPONENT24:T===xa?$=a.DEPTH_COMPONENT32F:T===xc&&($=a.DEPTH_COMPONENT16),$}function z(H,T){return M(H)===!0||H.isFramebufferTexture&&H.minFilter!==Mn&&H.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?T.mipmaps.length:1}function O(H){const T=H.target;T.removeEventListener("dispose",O),P(T),T.isVideoTexture&&v.delete(T),T.isHTMLTexture&&m.delete(T)}function E(H){const T=H.target;T.removeEventListener("dispose",E),G(T)}function P(H){const T=s.get(H);if(T.__webglInit===void 0)return;const $=H.source,se=x.get($);if(se){const be=se[T.__cacheKey];be.usedTimes--,be.usedTimes===0&&X(H),Object.keys(se).length===0&&x.delete($)}s.remove(H)}function X(H){const T=s.get(H);a.deleteTexture(T.__webglTexture);const $=H.source,se=x.get($);delete se[T.__cacheKey],f.memory.textures--}function G(H){const T=s.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),s.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(T.__webglFramebuffer[se]))for(let be=0;be<T.__webglFramebuffer[se].length;be++)a.deleteFramebuffer(T.__webglFramebuffer[se][be]);else a.deleteFramebuffer(T.__webglFramebuffer[se]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[se])}else{if(Array.isArray(T.__webglFramebuffer))for(let se=0;se<T.__webglFramebuffer.length;se++)a.deleteFramebuffer(T.__webglFramebuffer[se]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let se=0;se<T.__webglColorRenderbuffer.length;se++)T.__webglColorRenderbuffer[se]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[se]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=H.textures;for(let se=0,be=$.length;se<be;se++){const Ie=s.get($[se]);Ie.__webglTexture&&(a.deleteTexture(Ie.__webglTexture),f.memory.textures--),s.remove($[se])}s.remove(H)}let J=0;function ne(){J=0}function Z(){return J}function j(H){J=H}function N(){const H=J;return H>=l.maxTextures&&Mt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+l.maxTextures),J+=1,H}function L(H){const T=[];return T.push(H.wrapS),T.push(H.wrapT),T.push(H.wrapR||0),T.push(H.magFilter),T.push(H.minFilter),T.push(H.anisotropy),T.push(H.internalFormat),T.push(H.format),T.push(H.type),T.push(H.generateMipmaps),T.push(H.premultiplyAlpha),T.push(H.flipY),T.push(H.unpackAlignment),T.push(H.colorSpace),T.join()}function Y(H,T){const $=s.get(H);if(H.isVideoTexture&&q(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&$.__version!==H.version){const se=H.image;if(se===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te($,H,T);return}}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+T)}function ee(H,T){const $=s.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){Te($,H,T);return}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+T)}function K(H,T){const $=s.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){Te($,H,T);return}i.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+T)}function le(H,T){const $=s.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&$.__version!==H.version){Pe($,H,T);return}i.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+T)}const Ne={[bm]:a.REPEAT,[cr]:a.CLAMP_TO_EDGE,[Em]:a.MIRRORED_REPEAT},Be={[Mn]:a.NEAREST,[M2]:a.NEAREST_MIPMAP_NEAREST,[Ku]:a.NEAREST_MIPMAP_LINEAR,[Vn]:a.LINEAR,[Pp]:a.LINEAR_MIPMAP_NEAREST,[Ds]:a.LINEAR_MIPMAP_LINEAR},V={[A2]:a.NEVER,[N2]:a.ALWAYS,[w2]:a.LESS,[E0]:a.LEQUAL,[C2]:a.EQUAL,[T0]:a.GEQUAL,[R2]:a.GREATER,[D2]:a.NOTEQUAL};function ue(H,T){if(T.type===xa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Pp||T.magFilter===Ku||T.magFilter===Ds||T.minFilter===Vn||T.minFilter===Pp||T.minFilter===Ku||T.minFilter===Ds)&&Mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(H,a.TEXTURE_WRAP_S,Ne[T.wrapS]),a.texParameteri(H,a.TEXTURE_WRAP_T,Ne[T.wrapT]),(H===a.TEXTURE_3D||H===a.TEXTURE_2D_ARRAY)&&a.texParameteri(H,a.TEXTURE_WRAP_R,Ne[T.wrapR]),a.texParameteri(H,a.TEXTURE_MAG_FILTER,Be[T.magFilter]),a.texParameteri(H,a.TEXTURE_MIN_FILTER,Be[T.minFilter]),T.compareFunction&&(a.texParameteri(H,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(H,a.TEXTURE_COMPARE_FUNC,V[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==Ku&&T.minFilter!==Ds||T.type===xa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");a.texParameterf(H,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Le(H,T){let $=!1;H.__webglInit===void 0&&(H.__webglInit=!0,T.addEventListener("dispose",O));const se=T.source;let be=x.get(se);be===void 0&&(be={},x.set(se,be));const Ie=L(T);if(Ie!==H.__cacheKey){be[Ie]===void 0&&(be[Ie]={texture:a.createTexture(),usedTimes:0},f.memory.textures++,$=!0),be[Ie].usedTimes++;const Fe=be[H.__cacheKey];Fe!==void 0&&(be[H.__cacheKey].usedTimes--,Fe.usedTimes===0&&X(T)),H.__cacheKey=Ie,H.__webglTexture=be[Ie].texture}return $}function Q(H,T,$){return Math.floor(Math.floor(H/$)/T)}function ce(H,T,$,se){const Ie=H.updateRanges;if(Ie.length===0)i.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,$,se,T.data);else{Ie.sort((Qe,Ve)=>Qe.start-Ve.start);let Fe=0;for(let Qe=1;Qe<Ie.length;Qe++){const Ve=Ie[Fe],He=Ie[Qe],qe=Ve.start+Ve.count,ft=Q(He.start,T.width,4),yt=Q(Ve.start,T.width,4);He.start<=qe+1&&ft===yt&&Q(He.start+He.count-1,T.width,4)===ft?Ve.count=Math.max(Ve.count,He.start+He.count-Ve.start):(++Fe,Ie[Fe]=He)}Ie.length=Fe+1;const ye=i.getParameter(a.UNPACK_ROW_LENGTH),Ae=i.getParameter(a.UNPACK_SKIP_PIXELS),Ge=i.getParameter(a.UNPACK_SKIP_ROWS);i.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let Qe=0,Ve=Ie.length;Qe<Ve;Qe++){const He=Ie[Qe],qe=Math.floor(He.start/4),ft=Math.ceil(He.count/4),yt=qe%T.width,re=Math.floor(qe/T.width),ae=ft,Ee=1;i.pixelStorei(a.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(a.UNPACK_SKIP_ROWS,re),i.texSubImage2D(a.TEXTURE_2D,0,yt,re,ae,Ee,$,se,T.data)}H.clearUpdateRanges(),i.pixelStorei(a.UNPACK_ROW_LENGTH,ye),i.pixelStorei(a.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(a.UNPACK_SKIP_ROWS,Ge)}}function Te(H,T,$){let se=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=a.TEXTURE_3D);const be=Le(H,T),Ie=T.source;i.bindTexture(se,H.__webglTexture,a.TEXTURE0+$);const Fe=s.get(Ie);if(Ie.version!==Fe.__version||be===!0){if(i.activeTexture(a.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Ee=Vt.getPrimaries(Vt.workingColorSpace),ke=T.colorSpace===$r?null:Vt.getPrimaries(T.colorSpace),je=T.colorSpace===$r||Ee===ke?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment);let Ae=S(T.image,!1,l.maxTextureSize);Ae=ut(T,Ae);const Ge=c.convert(T.format,T.colorSpace),Qe=c.convert(T.type);let Ve=R(T.internalFormat,Ge,Qe,T.normalized,T.colorSpace,T.isVideoTexture);ue(se,T);let He;const qe=T.mipmaps,ft=T.isVideoTexture!==!0,yt=Fe.__version===void 0||be===!0,re=Ie.dataReady,ae=z(T,Ae);if(T.isDepthTexture)Ve=I(T.format===Ns,T.type),yt&&(ft?i.texStorage2D(a.TEXTURE_2D,1,Ve,Ae.width,Ae.height):i.texImage2D(a.TEXTURE_2D,0,Ve,Ae.width,Ae.height,0,Ge,Qe,null));else if(T.isDataTexture)if(qe.length>0){ft&&yt&&i.texStorage2D(a.TEXTURE_2D,ae,Ve,qe[0].width,qe[0].height);for(let Ee=0,ke=qe.length;Ee<ke;Ee++)He=qe[Ee],ft?re&&i.texSubImage2D(a.TEXTURE_2D,Ee,0,0,He.width,He.height,Ge,Qe,He.data):i.texImage2D(a.TEXTURE_2D,Ee,Ve,He.width,He.height,0,Ge,Qe,He.data);T.generateMipmaps=!1}else ft?(yt&&i.texStorage2D(a.TEXTURE_2D,ae,Ve,Ae.width,Ae.height),re&&ce(T,Ae,Ge,Qe)):i.texImage2D(a.TEXTURE_2D,0,Ve,Ae.width,Ae.height,0,Ge,Qe,Ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&yt&&i.texStorage3D(a.TEXTURE_2D_ARRAY,ae,Ve,qe[0].width,qe[0].height,Ae.depth);for(let Ee=0,ke=qe.length;Ee<ke;Ee++)if(He=qe[Ee],T.format!==ki)if(Ge!==null)if(ft){if(re)if(T.layerUpdates.size>0){const je=Vy(He.width,He.height,T.format,T.type);for(const ze of T.layerUpdates){const nt=He.data.subarray(ze*je/He.data.BYTES_PER_ELEMENT,(ze+1)*je/He.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,ze,He.width,He.height,1,Ge,nt)}}else i.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,0,He.width,He.height,Ae.depth,Ge,He.data)}else i.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Ee,Ve,He.width,He.height,Ae.depth,0,He.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?re&&i.texSubImage3D(a.TEXTURE_2D_ARRAY,Ee,0,0,0,He.width,He.height,Ae.depth,Ge,Qe,He.data):i.texImage3D(a.TEXTURE_2D_ARRAY,Ee,Ve,He.width,He.height,Ae.depth,0,Ge,Qe,He.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&yt&&i.texStorage2D(a.TEXTURE_2D,ae,Ve,qe[0].width,qe[0].height);for(let Ee=0,ke=qe.length;Ee<ke;Ee++)He=qe[Ee],T.format!==ki?Ge!==null?ft?re&&i.compressedTexSubImage2D(a.TEXTURE_2D,Ee,0,0,He.width,He.height,Ge,He.data):i.compressedTexImage2D(a.TEXTURE_2D,Ee,Ve,He.width,He.height,0,He.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?re&&i.texSubImage2D(a.TEXTURE_2D,Ee,0,0,He.width,He.height,Ge,Qe,He.data):i.texImage2D(a.TEXTURE_2D,Ee,Ve,He.width,He.height,0,Ge,Qe,He.data)}else if(T.isDataArrayTexture)if(ft){if(yt&&i.texStorage3D(a.TEXTURE_2D_ARRAY,ae,Ve,Ae.width,Ae.height,Ae.depth),re)if(T.layerUpdates.size>0){const Ee=Vy(Ae.width,Ae.height,T.format,T.type);for(const ke of T.layerUpdates){const je=Ae.data.subarray(ke*Ee/Ae.data.BYTES_PER_ELEMENT,(ke+1)*Ee/Ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ke,Ae.width,Ae.height,1,Ge,Qe,je)}T.clearLayerUpdates()}else i.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ge,Qe,Ae.data)}else i.texImage3D(a.TEXTURE_2D_ARRAY,0,Ve,Ae.width,Ae.height,Ae.depth,0,Ge,Qe,Ae.data);else if(T.isData3DTexture)ft?(yt&&i.texStorage3D(a.TEXTURE_3D,ae,Ve,Ae.width,Ae.height,Ae.depth),re&&i.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ge,Qe,Ae.data)):i.texImage3D(a.TEXTURE_3D,0,Ve,Ae.width,Ae.height,Ae.depth,0,Ge,Qe,Ae.data);else if(T.isFramebufferTexture){if(yt)if(ft)i.texStorage2D(a.TEXTURE_2D,ae,Ve,Ae.width,Ae.height);else{let Ee=Ae.width,ke=Ae.height;for(let je=0;je<ae;je++)i.texImage2D(a.TEXTURE_2D,je,Ve,Ee,ke,0,Ge,Qe,null),Ee>>=1,ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in a){const Ee=a.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),Ae.parentNode!==Ee){Ee.appendChild(Ae),m.add(T),Ee.onpaint=ke=>{const je=ke.changedElements;for(const ze of m)je.includes(ze.image)&&(ze.needsUpdate=!0)},Ee.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,Ae);else{const je=a.RGBA,ze=a.RGBA,nt=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,je,ze,nt,Ae)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(qe.length>0){if(ft&&yt){const Ee=st(qe[0]);i.texStorage2D(a.TEXTURE_2D,ae,Ve,Ee.width,Ee.height)}for(let Ee=0,ke=qe.length;Ee<ke;Ee++)He=qe[Ee],ft?re&&i.texSubImage2D(a.TEXTURE_2D,Ee,0,0,Ge,Qe,He):i.texImage2D(a.TEXTURE_2D,Ee,Ve,Ge,Qe,He);T.generateMipmaps=!1}else if(ft){if(yt){const Ee=st(Ae);i.texStorage2D(a.TEXTURE_2D,ae,Ve,Ee.width,Ee.height)}re&&i.texSubImage2D(a.TEXTURE_2D,0,0,0,Ge,Qe,Ae)}else i.texImage2D(a.TEXTURE_2D,0,Ve,Ge,Qe,Ae);M(T)&&F(se),Fe.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}H.__version=T.version}function Pe(H,T,$){if(T.image.length!==6)return;const se=Le(H,T),be=T.source;i.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture,a.TEXTURE0+$);const Ie=s.get(be);if(be.version!==Ie.__version||se===!0){i.activeTexture(a.TEXTURE0+$);const Fe=Vt.getPrimaries(Vt.workingColorSpace),ye=T.colorSpace===$r?null:Vt.getPrimaries(T.colorSpace),Ae=T.colorSpace===$r||Fe===ye?a.NONE:a.BROWSER_DEFAULT_WEBGL;i.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Qe=T.image[0]&&T.image[0].isDataTexture,Ve=[];for(let ze=0;ze<6;ze++)!Ge&&!Qe?Ve[ze]=S(T.image[ze],!0,l.maxCubemapSize):Ve[ze]=Qe?T.image[ze].image:T.image[ze],Ve[ze]=ut(T,Ve[ze]);const He=Ve[0],qe=c.convert(T.format,T.colorSpace),ft=c.convert(T.type),yt=R(T.internalFormat,qe,ft,T.normalized,T.colorSpace),re=T.isVideoTexture!==!0,ae=Ie.__version===void 0||se===!0,Ee=be.dataReady;let ke=z(T,He);ue(a.TEXTURE_CUBE_MAP,T);let je;if(Ge){re&&ae&&i.texStorage2D(a.TEXTURE_CUBE_MAP,ke,yt,He.width,He.height);for(let ze=0;ze<6;ze++){je=Ve[ze].mipmaps;for(let nt=0;nt<je.length;nt++){const Ke=je[nt];T.format!==ki?qe!==null?re?Ee&&i.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt,0,0,Ke.width,Ke.height,qe,Ke.data):i.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt,yt,Ke.width,Ke.height,0,Ke.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Ee&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt,0,0,Ke.width,Ke.height,qe,ft,Ke.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt,yt,Ke.width,Ke.height,0,qe,ft,Ke.data)}}}else{if(je=T.mipmaps,re&&ae){je.length>0&&ke++;const ze=st(Ve[0]);i.texStorage2D(a.TEXTURE_CUBE_MAP,ke,yt,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Qe){re?Ee&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ve[ze].width,Ve[ze].height,qe,ft,Ve[ze].data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,yt,Ve[ze].width,Ve[ze].height,0,qe,ft,Ve[ze].data);for(let nt=0;nt<je.length;nt++){const Rt=je[nt].image[ze].image;re?Ee&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt+1,0,0,Rt.width,Rt.height,qe,ft,Rt.data):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt+1,yt,Rt.width,Rt.height,0,qe,ft,Rt.data)}}else{re?Ee&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,qe,ft,Ve[ze]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,yt,qe,ft,Ve[ze]);for(let nt=0;nt<je.length;nt++){const Ke=je[nt];re?Ee&&i.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt+1,0,0,qe,ft,Ke.image[ze]):i.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,nt+1,yt,qe,ft,Ke.image[ze])}}}M(T)&&F(a.TEXTURE_CUBE_MAP),Ie.__version=be.version,T.onUpdate&&T.onUpdate(T)}H.__version=T.version}function xe(H,T,$,se,be,Ie){const Fe=c.convert($.format,$.colorSpace),ye=c.convert($.type),Ae=R($.internalFormat,Fe,ye,$.normalized,$.colorSpace),Ge=s.get(T),Qe=s.get($);if(Qe.__renderTarget=T,!Ge.__hasExternalTextures){const Ve=Math.max(1,T.width>>Ie),He=Math.max(1,T.height>>Ie);be===a.TEXTURE_3D||be===a.TEXTURE_2D_ARRAY?i.texImage3D(be,Ie,Ae,Ve,He,T.depth,0,Fe,ye,null):i.texImage2D(be,Ie,Ae,Ve,He,0,Fe,ye,null)}i.bindFramebuffer(a.FRAMEBUFFER,H),ht(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,se,be,Qe.__webglTexture,0,Xe(T)):(be===a.TEXTURE_2D||be>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,se,be,Qe.__webglTexture,Ie),i.bindFramebuffer(a.FRAMEBUFFER,null)}function we(H,T,$){if(a.bindRenderbuffer(a.RENDERBUFFER,H),T.depthBuffer){const se=T.depthTexture,be=se&&se.isDepthTexture?se.type:null,Ie=I(T.stencilBuffer,be),Fe=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ht(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe(T),Ie,T.width,T.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe(T),Ie,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Ie,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Fe,a.RENDERBUFFER,H)}else{const se=T.textures;for(let be=0;be<se.length;be++){const Ie=se[be],Fe=c.convert(Ie.format,Ie.colorSpace),ye=c.convert(Ie.type),Ae=R(Ie.internalFormat,Fe,ye,Ie.normalized,Ie.colorSpace);ht(T)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Xe(T),Ae,T.width,T.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Xe(T),Ae,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,Ae,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ct(H,T,$){const se=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(a.FRAMEBUFFER,H),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const be=s.get(T.depthTexture);if(be.__renderTarget=T,(!be.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),se){if(be.__webglInit===void 0&&(be.__webglInit=!0,T.depthTexture.addEventListener("dispose",O)),be.__webglTexture===void 0){be.__webglTexture=a.createTexture(),i.bindTexture(a.TEXTURE_CUBE_MAP,be.__webglTexture),ue(a.TEXTURE_CUBE_MAP,T.depthTexture);const Ge=c.convert(T.depthTexture.format),Qe=c.convert(T.depthTexture.type);let Ve;T.depthTexture.format===dr?Ve=a.DEPTH_COMPONENT24:T.depthTexture.format===Ns&&(Ve=a.DEPTH24_STENCIL8);for(let He=0;He<6;He++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Ve,T.width,T.height,0,Ge,Qe,null)}}else Y(T.depthTexture,0);const Ie=be.__webglTexture,Fe=Xe(T),ye=se?a.TEXTURE_CUBE_MAP_POSITIVE_X+$:a.TEXTURE_2D,Ae=T.depthTexture.format===Ns?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===dr)ht(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Ae,ye,Ie,0,Fe):a.framebufferTexture2D(a.FRAMEBUFFER,Ae,ye,Ie,0);else if(T.depthTexture.format===Ns)ht(T)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Ae,ye,Ie,0,Fe):a.framebufferTexture2D(a.FRAMEBUFFER,Ae,ye,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(H){const T=s.get(H),$=H.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==H.depthTexture){const se=H.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const be=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",be)};se.addEventListener("dispose",be),T.__depthDisposeCallback=be}T.__boundDepthTexture=se}if(H.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let se=0;se<6;se++)ct(T.__webglFramebuffer[se],H,se);else{const se=H.texture.mipmaps;se&&se.length>0?ct(T.__webglFramebuffer[0],H,0):ct(T.__webglFramebuffer,H,0)}else if($){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=a.createRenderbuffer(),we(T.__webglDepthbuffer[se],H,!1);else{const be=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[se];a.bindRenderbuffer(a.RENDERBUFFER,Ie),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,Ie)}}else{const se=H.texture.mipmaps;if(se&&se.length>0?i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),we(T.__webglDepthbuffer,H,!1);else{const be=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Ie),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,Ie)}}i.bindFramebuffer(a.FRAMEBUFFER,null)}function gt(H,T,$){const se=s.get(H);T!==void 0&&xe(se.__webglFramebuffer,H,H.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&ot(H)}function xt(H){const T=H.texture,$=s.get(H),se=s.get(T);H.addEventListener("dispose",E);const be=H.textures,Ie=H.isWebGLCubeRenderTarget===!0,Fe=be.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=a.createTexture()),se.__version=T.version,f.memory.textures++),Ie){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)$.__webglFramebuffer[ye][Ae]=a.createFramebuffer()}else $.__webglFramebuffer[ye]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<T.mipmaps.length;ye++)$.__webglFramebuffer[ye]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(Fe)for(let ye=0,Ae=be.length;ye<Ae;ye++){const Ge=s.get(be[ye]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=a.createTexture(),f.memory.textures++)}if(H.samples>0&&ht(H)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ye=0;ye<be.length;ye++){const Ae=be[ye];$.__webglColorRenderbuffer[ye]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[ye]);const Ge=c.convert(Ae.format,Ae.colorSpace),Qe=c.convert(Ae.type),Ve=R(Ae.internalFormat,Ge,Qe,Ae.normalized,Ae.colorSpace,H.isXRRenderTarget===!0),He=Xe(H);a.renderbufferStorageMultisample(a.RENDERBUFFER,He,Ve,H.width,H.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ye,a.RENDERBUFFER,$.__webglColorRenderbuffer[ye])}a.bindRenderbuffer(a.RENDERBUFFER,null),H.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),we($.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Ie){i.bindTexture(a.TEXTURE_CUBE_MAP,se.__webglTexture),ue(a.TEXTURE_CUBE_MAP,T);for(let ye=0;ye<6;ye++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)xe($.__webglFramebuffer[ye][Ae],H,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ae);else xe($.__webglFramebuffer[ye],H,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);M(T)&&F(a.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Fe){for(let ye=0,Ae=be.length;ye<Ae;ye++){const Ge=be[ye],Qe=s.get(Ge);let Ve=a.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ve=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(Ve,Qe.__webglTexture),ue(Ve,Ge),xe($.__webglFramebuffer,H,Ge,a.COLOR_ATTACHMENT0+ye,Ve,0),M(Ge)&&F(Ve)}i.unbindTexture()}else{let ye=a.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ye=H.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),i.bindTexture(ye,se.__webglTexture),ue(ye,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)xe($.__webglFramebuffer[Ae],H,T,a.COLOR_ATTACHMENT0,ye,Ae);else xe($.__webglFramebuffer,H,T,a.COLOR_ATTACHMENT0,ye,0);M(T)&&F(ye),i.unbindTexture()}H.depthBuffer&&ot(H)}function lt(H){const T=H.textures;for(let $=0,se=T.length;$<se;$++){const be=T[$];if(M(be)){const Ie=B(H),Fe=s.get(be).__webglTexture;i.bindTexture(Ie,Fe),F(Ie),i.unbindTexture()}}}const rt=[],Nt=[];function Me(H){if(H.samples>0){if(ht(H)===!1){const T=H.textures,$=H.width,se=H.height;let be=a.COLOR_BUFFER_BIT;const Ie=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Fe=s.get(H),ye=T.length>1;if(ye)for(let Ge=0;Ge<T.length;Ge++)i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.RENDERBUFFER,null),i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.TEXTURE_2D,null,0);i.bindFramebuffer(a.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ae=H.texture.mipmaps;Ae&&Ae.length>0?i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ge=0;Ge<T.length;Ge++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(be|=a.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(be|=a.STENCIL_BUFFER_BIT)),ye){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ge]);const Qe=s.get(T[Ge]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Qe,0)}a.blitFramebuffer(0,0,$,se,0,0,$,se,be,a.NEAREST),p===!0&&(rt.length=0,Nt.length=0,rt.push(a.COLOR_ATTACHMENT0+Ge),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(rt.push(Ie),Nt.push(Ie),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Nt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(a.READ_FRAMEBUFFER,null),i.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ye)for(let Ge=0;Ge<T.length;Ge++){i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ge]);const Qe=s.get(T[Ge]).__webglTexture;i.bindFramebuffer(a.FRAMEBUFFER,Fe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ge,a.TEXTURE_2D,Qe,0)}i.bindFramebuffer(a.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&p){const T=H.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function Xe(H){return Math.min(l.maxSamples,H.samples)}function ht(H){const T=s.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function q(H){const T=f.render.frame;v.get(H)!==T&&(v.set(H,T),H.update())}function ut(H,T){const $=H.colorSpace,se=H.format,be=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||$!==tl&&$!==$r&&(Vt.getTransfer($)===nn?(se!==ki||be!==ra)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),T}function st(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(g.width=H.naturalWidth||H.width,g.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(g.width=H.displayWidth,g.height=H.displayHeight):(g.width=H.width,g.height=H.height),g}this.allocateTextureUnit=N,this.resetTextureUnits=ne,this.getTextureUnits=Z,this.setTextureUnits=j,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=K,this.setTextureCube=le,this.rebindTextures=gt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function zD(a,e){function i(s,l=$r){let c;const f=Vt.getTransfer(l);if(s===ra)return a.UNSIGNED_BYTE;if(s===x0)return a.UNSIGNED_SHORT_4_4_4_4;if(s===y0)return a.UNSIGNED_SHORT_5_5_5_1;if(s===rS)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===sS)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===iS)return a.BYTE;if(s===aS)return a.SHORT;if(s===xc)return a.UNSIGNED_SHORT;if(s===_0)return a.INT;if(s===Ba)return a.UNSIGNED_INT;if(s===xa)return a.FLOAT;if(s===Ha)return a.HALF_FLOAT;if(s===oS)return a.ALPHA;if(s===lS)return a.RGB;if(s===ki)return a.RGBA;if(s===dr)return a.DEPTH_COMPONENT;if(s===Ns)return a.DEPTH_STENCIL;if(s===cS)return a.RED;if(s===S0)return a.RED_INTEGER;if(s===Is)return a.RG;if(s===M0)return a.RG_INTEGER;if(s===b0)return a.RGBA_INTEGER;if(s===Cf||s===Rf||s===Df||s===Nf)if(f===nn)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Cf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Rf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Df)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Nf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Cf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Rf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Df)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Nf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Tm||s===Am||s===wm||s===Cm)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Tm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Am)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===wm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Cm)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Rm||s===Dm||s===Nm||s===Um||s===Lm||s===Pf||s===Om)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Rm||s===Dm)return f===nn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Nm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Um)return c.COMPRESSED_R11_EAC;if(s===Lm)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Pf)return c.COMPRESSED_RG11_EAC;if(s===Om)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Pm||s===zm||s===Im||s===Fm||s===Bm||s===Hm||s===km||s===Gm||s===Vm||s===Xm||s===jm||s===Ym||s===qm||s===Wm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Pm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===zm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Im)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Fm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Bm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===km)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Gm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Vm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===jm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ym)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===qm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wm)return f===nn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Zm||s===Km||s===Qm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Zm)return f===nn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Km)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Qm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Jm||s===$m||s===zf||s===e0)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Jm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===$m)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===zf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===e0)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===yc?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:i}}const ID=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FD=`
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

}`;class BD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new SS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new gi({vertexShader:ID,fragmentShader:FD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new oa(new wc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HD extends ts{constructor(e,i){super();const s=this;let l=null,c=1,f=null,h="local-floor",p=1,g=null,v=null,m=null,_=null,x=null,b=null;const A=typeof XRWebGLBinding<"u",S=new BD,M={},F=i.getContextAttributes();let B=null,R=null;const I=[],z=[],O=new pt;let E=null,P=null;const X=new aa;X.viewport=new Ot;const G=new aa;G.viewport=new Ot;const J=[X,G],ne=new YA;let Z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ce=I[Q];return ce===void 0&&(ce=new Gp,I[Q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Q){let ce=I[Q];return ce===void 0&&(ce=new Gp,I[Q]=ce),ce.getGripSpace()},this.getHand=function(Q){let ce=I[Q];return ce===void 0&&(ce=new Gp,I[Q]=ce),ce.getHandSpace()};function N(Q){const ce=z.indexOf(Q.inputSource);if(ce===-1)return;const Te=I[ce];Te!==void 0&&(Te.update(Q.inputSource,Q.frame,g||f),Te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){l.removeEventListener("select",N),l.removeEventListener("selectstart",N),l.removeEventListener("selectend",N),l.removeEventListener("squeeze",N),l.removeEventListener("squeezestart",N),l.removeEventListener("squeezeend",N),l.removeEventListener("end",L),l.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<I.length;Q++){const ce=z[Q];ce!==null&&(z[Q]=null,I[Q].disconnect(ce))}Z=null,j=null,S.reset();for(const Q in M)delete M[Q];if(e.setRenderTarget(B),x=null,_=null,m=null,l=null,R=null,Le.stop(),s.isPresenting=!1,e.setPixelRatio(E),e.setSize(O.width,O.height,!1),P!==null){const Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,s.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,s.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||f},this.setReferenceSpace=function(Q){g=Q},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Q){if(l=Q,l!==null){if(B=e.getRenderTarget(),l.addEventListener("select",N),l.addEventListener("selectstart",N),l.addEventListener("selectend",N),l.addEventListener("squeeze",N),l.addEventListener("squeezestart",N),l.addEventListener("squeezeend",N),l.addEventListener("end",L),l.addEventListener("inputsourceschange",Y),F.xrCompatible!==!0&&await i.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(O),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Pe=null,xe=null;F.depth&&(xe=F.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Te=F.stencil?Ns:dr,Pe=F.stencil?yc:Ba);const we={colorFormat:i.RGBA8,depthFormat:xe,scaleFactor:c};m=this.getBinding(),_=m.createProjectionLayer(we),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),R=new Xn(_.textureWidth,_.textureHeight,{format:ki,type:ra,depthTexture:new Mc(_.textureWidth,_.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:F.stencil,colorSpace:e.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Te={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,Te),l.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),R=new Xn(x.framebufferWidth,x.framebufferHeight,{format:ki,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),g=null,f=await l.requestReferenceSpace(h),Le.setContext(l),Le.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Y(Q){for(let ce=0;ce<Q.removed.length;ce++){const Te=Q.removed[ce],Pe=z.indexOf(Te);Pe>=0&&(z[Pe]=null,I[Pe].disconnect(Te))}for(let ce=0;ce<Q.added.length;ce++){const Te=Q.added[ce];let Pe=z.indexOf(Te);if(Pe===-1){for(let we=0;we<I.length;we++)if(we>=z.length){z.push(Te),Pe=we;break}else if(z[we]===null){z[we]=Te,Pe=we;break}if(Pe===-1)break}const xe=I[Pe];xe&&xe.connect(Te)}}const ee=new he,K=new he;function le(Q,ce,Te){ee.setFromMatrixPosition(ce.matrixWorld),K.setFromMatrixPosition(Te.matrixWorld);const Pe=ee.distanceTo(K),xe=ce.projectionMatrix.elements,we=Te.projectionMatrix.elements,ct=xe[14]/(xe[10]-1),ot=xe[14]/(xe[10]+1),gt=(xe[9]+1)/xe[5],xt=(xe[9]-1)/xe[5],lt=(xe[8]-1)/xe[0],rt=(we[8]+1)/we[0],Nt=ct*lt,Me=ct*rt,Xe=Pe/(-lt+rt),ht=Xe*-lt;if(ce.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ht),Q.translateZ(Xe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),xe[10]===-1)Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const q=ct+Xe,ut=ot+Xe,st=Nt-ht,H=Me+(Pe-ht),T=gt*ot/ut*q,$=xt*ot/ut*q;Q.projectionMatrix.makePerspective(st,H,T,$,q,ut),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Ne(Q,ce){ce===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ce.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(l===null)return;let ce=Q.near,Te=Q.far;S.texture!==null&&(S.depthNear>0&&(ce=S.depthNear),S.depthFar>0&&(Te=S.depthFar)),ne.near=G.near=X.near=ce,ne.far=G.far=X.far=Te,(Z!==ne.near||j!==ne.far)&&(l.updateRenderState({depthNear:ne.near,depthFar:ne.far}),Z=ne.near,j=ne.far),ne.layers.mask=Q.layers.mask|6,X.layers.mask=ne.layers.mask&-5,G.layers.mask=ne.layers.mask&-3;const Pe=Q.parent,xe=ne.cameras;Ne(ne,Pe);for(let we=0;we<xe.length;we++)Ne(xe[we],Pe);xe.length===2?le(ne,X,G):ne.projectionMatrix.copy(X.projectionMatrix),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),Be(Q,ne,Pe)};function Be(Q,ce,Te){Te===null?Q.matrix.copy(ce.matrixWorld):(Q.matrix.copy(Te.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ce.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Sc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(Q){p=Q,_!==null&&(_.fixedFoveation=Q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ne)},this.getCameraTexture=function(Q){return M[Q]};let V=null;function ue(Q,ce){if(v=ce.getViewerPose(g||f),b=ce,v!==null){const Te=v.views;x!==null&&(e.setRenderTargetFramebuffer(R,x.framebuffer),e.setRenderTarget(R));let Pe=!1;Te.length!==ne.cameras.length&&(ne.cameras.length=0,Pe=!0);for(let ot=0;ot<Te.length;ot++){const gt=Te[ot];let xt=null;if(x!==null)xt=x.getViewport(gt);else{const rt=m.getViewSubImage(_,gt);xt=rt.viewport,ot===0&&(e.setRenderTargetTextures(R,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(R))}let lt=J[ot];lt===void 0&&(lt=new aa,lt.layers.enable(ot),lt.viewport=new Ot,J[ot]=lt),lt.matrix.fromArray(gt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(gt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(xt.x,xt.y,xt.width,xt.height),ot===0&&(ne.matrix.copy(lt.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Pe===!0&&ne.cameras.push(lt)}const xe=l.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&A){m=s.getBinding();const ot=m.getDepthInformation(Te[0]);ot&&ot.isValid&&ot.texture&&S.init(ot,l.renderState)}if(xe&&xe.includes("camera-access")&&A){e.state.unbindTexture(),m=s.getBinding();for(let ot=0;ot<Te.length;ot++){const gt=Te[ot].camera;if(gt){let xt=M[gt];xt||(xt=new SS,M[gt]=xt);const lt=m.getCameraImage(gt);xt.sourceTexture=lt}}}}for(let Te=0;Te<I.length;Te++){const Pe=z[Te],xe=I[Te];Pe!==null&&xe!==void 0&&xe.update(Pe,ce,g||f)}V&&V(Q,ce),ce.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ce}),b=null}const Le=new RS;Le.setAnimationLoop(ue),this.setAnimationLoop=function(Q){V=Q},this.dispose=function(){}}}const kD=new Tn,zS=new Tt;zS.set(-1,0,0,0,1,0,0,0,1);function GD(a,e){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function s(S,M){M.color.getRGB(S.fogColor.value,wS(a)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,F,B,R){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?c(S,M):M.isMeshLambertMaterial?(c(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(c(S,M),m(S,M)):M.isMeshPhongMaterial?(c(S,M),v(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(c(S,M),_(S,M),M.isMeshPhysicalMaterial&&x(S,M,R)):M.isMeshMatcapMaterial?(c(S,M),b(S,M)):M.isMeshDepthMaterial?c(S,M):M.isMeshDistanceMaterial?(c(S,M),A(S,M)):M.isMeshNormalMaterial?c(S,M):M.isLineBasicMaterial?(f(S,M),M.isLineDashedMaterial&&h(S,M)):M.isPointsMaterial?p(S,M,F,B):M.isSpriteMaterial?g(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function c(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===Ci&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===Ci&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const F=e.get(M),B=F.envMap,R=F.envMapRotation;B&&(S.envMap.value=B,S.envMapRotation.value.setFromMatrix4(kD.makeRotationFromEuler(R)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(zS),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function f(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function h(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function p(S,M,F,B){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*F,S.scale.value=B*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function g(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function v(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function m(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function _(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function x(S,M,F){S.ior.value=M.ior,M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Ci&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.retroreflectivity>0&&(S.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=F.texture,S.transmissionSamplerSize.value.set(F.width,F.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,M){M.matcap&&(S.matcap.value=M.matcap)}function A(S,M){const F=e.get(M).light;S.referencePosition.value.setFromMatrixPosition(F.matrixWorld),S.nearDistance.value=F.shadow.camera.near,S.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function VD(a,e,i,s){let l={},c={},f=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,I){const z=I.program;s.uniformBlockBinding(R,z)}function g(R,I){let z=l[R.id];z===void 0&&(S(R),z=v(R),l[R.id]=z,R.addEventListener("dispose",F));const O=I.program;s.updateUBOMapping(R,O);const E=e.render.frame;c[R.id]!==E&&(_(R),c[R.id]=E)}function v(R){const I=m();R.__bindingPointIndex=I;const z=a.createBuffer(),O=R.__size,E=R.usage;return a.bindBuffer(a.UNIFORM_BUFFER,z),a.bufferData(a.UNIFORM_BUFFER,O,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,I,z),z}function m(){for(let R=0;R<h;R++)if(f.indexOf(R)===-1)return f.push(R),R;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(R){const I=l[R.id],z=R.uniforms,O=R.__cache;a.bindBuffer(a.UNIFORM_BUFFER,I);for(let E=0,P=z.length;E<P;E++){const X=z[E];if(Array.isArray(X))for(let G=0,J=X.length;G<J;G++)x(X[G],E,G,O);else x(X,E,0,O)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function x(R,I,z,O){if(A(R,I,z,O)===!0){const E=R.__offset,P=R.value;if(Array.isArray(P)){let X=0;for(let G=0;G<P.length;G++){const J=P[G],ne=M(J);b(J,R.__data,X),typeof J!="number"&&typeof J!="boolean"&&!J.isMatrix3&&!ArrayBuffer.isView(J)&&(X+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(P,R.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,E,R.__data)}}function b(R,I,z){typeof R=="number"||typeof R=="boolean"?I[0]=R:R.isMatrix3?(I[0]=R.elements[0],I[1]=R.elements[1],I[2]=R.elements[2],I[3]=0,I[4]=R.elements[3],I[5]=R.elements[4],I[6]=R.elements[5],I[7]=0,I[8]=R.elements[6],I[9]=R.elements[7],I[10]=R.elements[8],I[11]=0):ArrayBuffer.isView(R)?I.set(new R.constructor(R.buffer,R.byteOffset,I.length)):R.toArray(I,z)}function A(R,I,z,O){const E=R.value,P=I+"_"+z;if(O[P]===void 0)return typeof E=="number"||typeof E=="boolean"?O[P]=E:ArrayBuffer.isView(E)?O[P]=E.slice():O[P]=E.clone(),!0;{const X=O[P];if(typeof E=="number"||typeof E=="boolean"){if(X!==E)return O[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(X.equals(E)===!1)return X.copy(E),!0}}return!1}function S(R){const I=R.uniforms;let z=0;const O=16;for(let P=0,X=I.length;P<X;P++){const G=Array.isArray(I[P])?I[P]:[I[P]];for(let J=0,ne=G.length;J<ne;J++){const Z=G[J],j=Array.isArray(Z.value)?Z.value:[Z.value];for(let N=0,L=j.length;N<L;N++){const Y=j[N],ee=M(Y),K=z%O,le=K%ee.boundary,Ne=K+le;z+=le,Ne!==0&&O-Ne<ee.storage&&(z+=O-Ne),Z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=z,z+=ee.storage}}}const E=z%O;return E>0&&(z+=O-E),R.__size=z,R.__cache={},this}function M(R){const I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=48,I.storage=48):R.isMatrix4?(I.boundary=64,I.storage=64):R.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(I.boundary=16,I.storage=R.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",R),I}function F(R){const I=R.target;I.removeEventListener("dispose",F);const z=f.indexOf(I.__bindingPointIndex);f.splice(z,1),a.deleteBuffer(l[I.id]),delete l[I.id],delete c[I.id]}function B(){for(const R in l)a.deleteBuffer(l[R]);f=[],l={},c={}}return{bind:p,update:g,dispose:B}}const XD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oa=null;function jD(){return Oa===null&&(Oa=new N0(XD,16,16,Is,Ha),Oa.name="DFG_LUT",Oa.minFilter=Vn,Oa.magFilter=Vn,Oa.wrapS=cr,Oa.wrapT=cr,Oa.generateMipmaps=!1,Oa.needsUpdate=!0),Oa}class YD{constructor(e={}){const{canvas:i=L2(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1,outputBufferType:x=ra}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=f;const A=x,S=new Set([b0,M0,S0]),M=new Set([ra,Ba,xc,yc,x0,y0]),F=new Uint32Array(4),B=new Int32Array(4),R=new he;let I=null,z=null;const O=[],E=[];let P=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const X=this;let G=!1,J=null,ne=null,Z=null,j=null;this._outputColorSpace=ia;let N=0,L=0,Y=null,ee=-1,K=null;const le=new Ot,Ne=new Ot;let Be=null;const V=new qt(0);let ue=0,Le=i.width,Q=i.height,ce=1,Te=null,Pe=null;const xe=new Ot(0,0,Le,Q),we=new Ot(0,0,Le,Q);let ct=!1;const ot=new xS;let gt=!1,xt=!1;const lt=new Tn,rt=new he,Nt=new Ot,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function ht(){return Y===null?ce:1}let q=s;function ut(D,te){return i.getContext(D,te)}let st,H,T,$,se,be,Ie,Fe,ye,Ae,Ge,Qe,Ve,He,qe,ft,yt,re,ae,Ee,ke,je,ze;try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${v0}`),i.addEventListener("webglcontextlost",Rt,!1),i.addEventListener("webglcontextrestored",St,!1),i.addEventListener("webglcontextcreationerror",Un,!1),q===null){const te="webgl2";if(q=ut(te,D),q===null)throw ut(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(D){throw i.removeEventListener("webglcontextlost",Rt,!1),i.removeEventListener("webglcontextrestored",St,!1),i.removeEventListener("webglcontextcreationerror",Un,!1),Yt("WebGLRenderer: "+D.message),D}function nt(){st=new jC(q),st.init(),ke=new zD(q,st),H=new PC(q,st,e,ke),T=new OD(q,st),H.reversedDepthBuffer&&_&&T.buffers.depth.setReversed(!0),ne=q.createFramebuffer(),Z=q.createFramebuffer(),j=q.createFramebuffer(),$=new WC(q),se=new yD,be=new PD(q,st,T,se,H,ke,$),Ie=new XC(X),Fe=new KA(q),je=new LC(q,Fe),ye=new YC(q,Fe,$,je),Ae=new KC(q,ye,Fe,je,$),re=new ZC(q,H,be),qe=new zC(se),Ge=new xD(X,Ie,st,H,je,qe),Qe=new GD(X,se),Ve=new MD,He=new CD(st),yt=new UC(X,Ie,T,Ae,b,p),ft=new LD(X,Ae,H),ze=new VD(q,$,H,T),ae=new OC(q,st,$),Ee=new qC(q,st,$),$.programs=Ge.programs,X.capabilities=H,X.extensions=st,X.properties=se,X.renderLists=Ve,X.shadowMap=ft,X.state=T,X.info=$}A!==ra&&(P=new JC(A,i.width,i.height,h,l,c));const Ke=new HD(X,q);this.xr=Ke,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=st.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=st.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(D){D!==void 0&&(ce=D,this.setSize(Le,Q,!1))},this.getSize=function(D){return D.set(Le,Q)},this.setSize=function(D,te,_e=!0){if(Ke.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=D,Q=te,i.width=Math.floor(D*ce),i.height=Math.floor(te*ce),_e===!0&&(i.style.width=D+"px",i.style.height=te+"px"),P!==null&&P.setSize(i.width,i.height),this.setViewport(0,0,D,te)},this.getDrawingBufferSize=function(D){return D.set(Le*ce,Q*ce).floor()},this.setDrawingBufferSize=function(D,te,_e){Le=D,Q=te,ce=_e,i.width=Math.floor(D*_e),i.height=Math.floor(te*_e),this.setViewport(0,0,D,te)},this.setEffects=function(D){if(A===ra){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let te=0;te<D.length;te++)if(D[te].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(le)},this.getViewport=function(D){return D.copy(xe)},this.setViewport=function(D,te,_e,me){D.isVector4?xe.set(D.x,D.y,D.z,D.w):xe.set(D,te,_e,me),T.viewport(le.copy(xe).multiplyScalar(ce).round())},this.getScissor=function(D){return D.copy(we)},this.setScissor=function(D,te,_e,me){D.isVector4?we.set(D.x,D.y,D.z,D.w):we.set(D,te,_e,me),T.scissor(Ne.copy(we).multiplyScalar(ce).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(D){T.setScissorTest(ct=D)},this.setOpaqueSort=function(D){Te=D},this.setTransparentSort=function(D){Pe=D},this.getClearColor=function(D){return D.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(D=!0,te=!0,_e=!0){let me=0;if(D){let ge=!1;if(Y!==null){const Ze=Y.texture.format;ge=S.has(Ze)}if(ge){const Ze=Y.texture.type,et=M.has(Ze),Ye=yt.getClearColor(),tt=yt.getClearAlpha(),C=Ye.r,k=Ye.g,Re=Ye.b;et?(F[0]=C,F[1]=k,F[2]=Re,F[3]=tt,q.clearBufferuiv(q.COLOR,0,F)):(B[0]=C,B[1]=k,B[2]=Re,B[3]=tt,q.clearBufferiv(q.COLOR,0,B))}else me|=q.COLOR_BUFFER_BIT}te&&(me|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(me|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&q.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),J=D},this.dispose=function(){i.removeEventListener("webglcontextlost",Rt,!1),i.removeEventListener("webglcontextrestored",St,!1),i.removeEventListener("webglcontextcreationerror",Un,!1),yt.dispose(),Ve.dispose(),He.dispose(),se.dispose(),Ie.dispose(),Ae.dispose(),je.dispose(),ze.dispose(),Ge.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",mn),Ke.removeEventListener("sessionend",vt),Ri.stop()};function Rt(D){D.preventDefault(),Hf("WebGLRenderer: Context Lost."),G=!0}function St(){Hf("WebGLRenderer: Context Restored."),G=!1;const D=$.autoReset,te=ft.enabled,_e=ft.autoUpdate,me=ft.needsUpdate,ge=ft.type;nt(),$.autoReset=D,ft.enabled=te,ft.autoUpdate=_e,ft.needsUpdate=me,ft.type=ge}function Un(D){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Fn(D){const te=D.target;te.removeEventListener("dispose",Fn),sl(te)}function sl(D){si(D),se.remove(D)}function si(D){const te=se.get(D).programs;te!==void 0&&(te.forEach(function(_e){Ge.releaseProgram(_e)}),D.isShaderMaterial&&Ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,te,_e,me,ge,Ze){te===null&&(te=Me);const et=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Ye=gr(D,te,_e,me,ge);T.setMaterial(me,et);let tt=_e.index,C=1;if(me.wireframe===!0){if(tt=ye.getWireframeAttribute(_e),tt===void 0)return;C=2}const k=_e.drawRange,Re=_e.attributes.position;let Ue=k.start*C,mt=(k.start+k.count)*C;Ze!==null&&(Ue=Math.max(Ue,Ze.start*C),mt=Math.min(mt,(Ze.start+Ze.count)*C)),tt!==null?(Ue=Math.max(Ue,0),mt=Math.min(mt,tt.count)):Re!=null&&(Ue=Math.max(Ue,0),mt=Math.min(mt,Re.count));const bt=mt-Ue;if(bt<0||bt===1/0)return;je.setup(ge,me,Ye,_e,tt);let Wt,Qt=ae;if(tt!==null&&(Wt=Fe.get(tt),Qt=Ee,Qt.setIndex(Wt)),ge.isMesh)me.wireframe===!0?(T.setLineWidth(me.wireframeLinewidth*ht()),Qt.setMode(q.LINES)):Qt.setMode(q.TRIANGLES);else if(ge.isLine){let Ln=me.linewidth;Ln===void 0&&(Ln=1),T.setLineWidth(Ln*ht()),ge.isLineSegments?Qt.setMode(q.LINES):ge.isLineLoop?Qt.setMode(q.LINE_LOOP):Qt.setMode(q.LINE_STRIP)}else ge.isPoints?Qt.setMode(q.POINTS):ge.isSprite&&Qt.setMode(q.TRIANGLES);if(ge.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Qt.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{const Ln=ge._multiDrawStarts,Je=ge._multiDrawCounts,_n=ge._multiDrawCount,Gt=tt?Fe.get(tt).bytesPerElement:1,oi=se.get(me).currentProgram.getUniforms();for(let Di=0;Di<_n;Di++)oi.setValue(q,"_gl_DrawID",Di),Qt.render(Ln[Di]/Gt,Je[Di])}else if(ge.isInstancedMesh)Qt.renderInstances(Ue,bt,ge.count);else if(_e.isInstancedBufferGeometry){const Ln=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Je=Math.min(_e.instanceCount,Ln);Qt.renderInstances(Ue,bt,Je)}else Qt.render(Ue,bt)};function _i(D,te,_e,me){J!==null&&D.isNodeMaterial&&J.setObject(me,D),gt===!0&&qe.setState(D,_e,!1),D.transparent===!0&&D.side===va&&D.forceSinglePass===!1?(D.side=Ci,D.needsUpdate=!0,ya(D,te,me),D.side=Ps,D.needsUpdate=!0,ya(D,te,me),D.side=va):ya(D,te,me)}this.compile=function(D,te,_e=null){_e===null&&(_e=D),J!==null&&J.renderStart(D,te,_e),z=He.get(_e),z.init(te),E.push(z),_e.traverseVisible(function(ge){ge.isLight&&ge.layers.test(te.layers)&&(z.pushLight(ge),ge.castShadow&&z.pushShadow(ge))}),D!==_e&&D.traverseVisible(function(ge){ge.isLight&&ge.layers.test(te.layers)&&(z.pushLight(ge),ge.castShadow&&z.pushShadow(ge))}),z.setupLights(),J!==null&&J.updateLights(z.state.lightsArray),xt=this.localClippingEnabled,gt=qe.init(this.clippingPlanes,xt),gt===!0&&qe.setGlobalState(this.clippingPlanes,te),J!==null&&ft.render(z.state.shadowsArray,_e,te);const me=new Set;return D.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;const Ze=ge.material;if(Ze)if(Array.isArray(Ze))for(let et=0;et<Ze.length;et++){const Ye=Ze[et];_i(Ye,_e,te,ge),me.add(Ye)}else _i(Ze,_e,te,ge),me.add(Ze)}),z=E.pop(),J!==null&&J.renderEnd(),me},this.compileAsync=function(D,te,_e=null){const me=this.compile(D,te,_e);return new Promise(ge=>{function Ze(){if(me.forEach(function(et){const tt=se.get(et).currentProgram;(tt===void 0||tt.isReady())&&me.delete(et)}),me.size===0){ge(D);return}setTimeout(Ze,10)}st.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let Yn=null;function xi(D){Yn&&Yn(D)}function mn(){Ri.stop()}function vt(){Ri.start()}const Ri=new RS;Ri.setAnimationLoop(xi),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(D){Yn=D,Ke.setAnimationLoop(D),D===null?Ri.stop():Ri.start()},Ke.addEventListener("sessionstart",mn),Ke.addEventListener("sessionend",vt),this.render=function(D,te){if(te!==void 0&&te.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;J!==null&&J.renderStart(D,te);const _e=Ke.enabled===!0&&Ke.isPresenting===!0,me=P!==null&&(Y===null||_e)&&P.begin(X,Y);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(te),te=Ke.getCamera()),D.isScene===!0&&D.onBeforeRender(X,D,te,Y),z=He.get(D,E.length),z.init(te),z.state.textureUnits=be.getTextureUnits(),E.push(z),lt.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ot.setFromProjectionMatrix(lt,Ia,te.reversedDepth),xt=this.localClippingEnabled,gt=qe.init(this.clippingPlanes,xt),I=Ve.get(D,O.length),I.init(),O.push(I),Ke.enabled===!0&&Ke.isPresenting===!0){const et=X.xr.getDepthSensingMesh();et!==null&&hr(et,te,-1/0,X.sortObjects)}hr(D,te,0,X.sortObjects),I.finish(),J!==null&&J.updateLights(z.state.lightsArray),X.sortObjects===!0&&I.sort(Te,Pe),Xe=Ke.enabled===!1||Ke.isPresenting===!1||Ke.hasDepthSensing()===!1,Xe&&yt.addToRenderList(I,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),gt===!0&&qe.beginShadows();const ge=z.state.shadowsArray;if(ft.render(ge,D,te),gt===!0&&qe.endShadows(),(me&&P.hasRenderPass())===!1){const et=I.opaque,Ye=I.transmissive;if(z.setupLights(),te.isArrayCamera){const tt=te.cameras;if(Ye.length>0)for(let C=0,k=tt.length;C<k;C++){const Re=tt[C];pr(et,Ye,D,Re)}Xe&&yt.render(D);for(let C=0,k=tt.length;C<k;C++){const Re=tt[C];ji(I,D,Re,Re.viewport)}}else Ye.length>0&&pr(et,Ye,D,te),Xe&&yt.render(D),ji(I,D,te)}Y!==null&&L===0&&(be.updateMultisampleRenderTarget(Y),be.updateRenderTargetMipmap(Y)),me&&P.end(X),D.isScene===!0&&D.onAfterRender(X,D,te),je.resetDefaultState(),ee=-1,K=null,E.pop(),E.length>0?(z=E[E.length-1],be.setTextureUnits(z.state.textureUnits),gt===!0&&qe.setGlobalState(X.clippingPlanes,z.state.camera)):z=null,O.pop(),O.length>0?I=O[O.length-1]:I=null,J!==null&&J.renderEnd()};function hr(D,te,_e,me){if(D.visible===!1)return;if(D.layers.test(te.layers)){if(D.isGroup)_e=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(te);else if(D.isLightProbeGrid)z.pushLightProbeGrid(D);else if(D.isLight)z.pushLight(D),D.castShadow&&z.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||D.intersectsFrustum(ot)){me&&Nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(lt);const et=Ae.update(D),Ye=D.material;Ye.visible&&I.push(D,et,Ye,_e,Nt.z,null,te)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||D.intersectsFrustum(ot))){const et=Ae.update(D),Ye=D.material;if(me&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Nt.copy(D.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Nt.copy(et.boundingSphere.center)),Nt.applyMatrix4(D.matrixWorld).applyMatrix4(lt)),Array.isArray(Ye)){const tt=et.groups;for(let C=0,k=tt.length;C<k;C++){const Re=tt[C],Ue=Ye[Re.materialIndex];Ue&&Ue.visible&&I.push(D,et,Ue,_e,Nt.z,Re,te)}}else Ye.visible&&I.push(D,et,Ye,_e,Nt.z,null,te)}}const Ze=D.children;for(let et=0,Ye=Ze.length;et<Ye;et++)hr(Ze[et],te,_e,me)}function ji(D,te,_e,me){const{opaque:ge,transmissive:Ze,transparent:et}=D;z.setupLightsView(_e),gt===!0&&qe.setGlobalState(X.clippingPlanes,_e),me&&T.viewport(le.copy(me)),ge.length>0&&An(ge,te,_e),Ze.length>0&&An(Ze,te,_e),et.length>0&&An(et,te,_e),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function pr(D,te,_e,me){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[me.id]===void 0){const Ue=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[me.id]=new Xn(1,1,{generateMipmaps:!0,type:Ue?Ha:ra,minFilter:Ds,samples:Math.max(4,H.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}const Ze=z.state.transmissionRenderTarget[me.id],et=me.viewport||le;Ze.setSize(et.z*X.transmissionResolutionScale,et.w*X.transmissionResolutionScale);const Ye=X.getRenderTarget(),tt=X.getActiveCubeFace(),C=X.getActiveMipmapLevel();X.setRenderTarget(Ze),X.getClearColor(V),ue=X.getClearAlpha(),ue<1&&X.setClearColor(16777215,.5),X.clear(),Xe&&yt.render(_e);const k=X.toneMapping;X.toneMapping=Fa;const Re=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),z.setupLightsView(me),gt===!0&&qe.setGlobalState(X.clippingPlanes,me),An(D,_e,me),be.updateMultisampleRenderTarget(Ze),be.updateRenderTargetMipmap(Ze),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let mt=0,bt=te.length;mt<bt;mt++){const Wt=te[mt],{object:Qt,geometry:Ln,material:Je,group:_n}=Wt;if(Je.side===va&&Qt.layers.test(me.layers)){const Gt=Je.side;Je.side=Ci,Je.needsUpdate=!0,ns(Qt,_e,me,Ln,Je,_n),Je.side=Gt,Je.needsUpdate=!0,Ue=!0}}Ue===!0&&(be.updateMultisampleRenderTarget(Ze),be.updateRenderTargetMipmap(Ze))}X.setRenderTarget(Ye,tt,C),X.setClearColor(V,ue),Re!==void 0&&(me.viewport=Re),X.toneMapping=k}function An(D,te,_e){const me=te.isScene===!0?te.overrideMaterial:null;for(let ge=0,Ze=D.length;ge<Ze;ge++){const et=D[ge],{object:Ye,geometry:tt,group:C}=et;let k=et.material;k.allowOverride===!0&&me!==null&&(k=me),Ye.layers.test(_e.layers)&&ns(Ye,te,_e,tt,k,C)}}function ns(D,te,_e,me,ge,Ze){J!==null&&ge.isNodeMaterial&&J.setObject(D,ge),D.onBeforeRender(X,te,_e,me,ge,Ze),D.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ge.onBeforeRender(X,te,_e,me,D,Ze),ge.transparent===!0&&ge.side===va&&ge.forceSinglePass===!1?(ge.side=Ci,ge.needsUpdate=!0,X.renderBufferDirect(_e,te,me,ge,D,Ze),ge.side=Ps,ge.needsUpdate=!0,X.renderBufferDirect(_e,te,me,ge,D,Ze),ge.side=va):X.renderBufferDirect(_e,te,me,ge,D,Ze),D.onAfterRender(X,te,_e,me,ge,Ze)}function ya(D,te,_e){te.isScene!==!0&&(te=Me);const me=se.get(D),ge=z.state.lights,Ze=z.state.shadowsArray,et=ge.state.version,Ye=Ge.getParameters(D,ge.state,Ze,te,_e,z.state.lightProbeGridArray),tt=Ge.getProgramCacheKey(Ye);let C=me.programs;me.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?te.environment:null,me.fog=te.fog;const k=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;me.envMap=Ie.get(D.envMap||me.environment,k),me.envMapRotation=me.environment!==null&&D.envMap===null?te.environmentRotation:D.envMapRotation,C===void 0&&(D.addEventListener("dispose",Fn),C=new Map,me.programs=C);let Re=C.get(tt);if(Re!==void 0){if(me.currentProgram===Re&&me.lightsStateVersion===et)return mr(D,Ye),Re}else Ye.uniforms=Ge.getUniforms(D),J!==null&&D.isNodeMaterial&&J.build(D,_e,Ye),D.onBeforeCompile(Ye,X),Re=Ge.acquireProgram(Ye,tt),C.set(tt,Re),me.uniforms=Ye.uniforms;const Ue=me.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ue.clippingPlanes=qe.uniform),mr(D,Ye),me.needsLights=vr(D),me.lightsStateVersion=et,me.needsLights&&(Ue.ambientLightColor.value=ge.state.ambient,Ue.lightProbe.value=ge.state.probe,Ue.sunLights.value=ge.state.sun,Ue.sunLightShadows.value=ge.state.sunShadow,Ue.directionalLights.value=ge.state.directional,Ue.directionalLightShadows.value=ge.state.directionalShadow,Ue.spotLights.value=ge.state.spot,Ue.spotLightShadows.value=ge.state.spotShadow,Ue.rectAreaLights.value=ge.state.rectArea,Ue.ltc_1.value=ge.state.rectAreaLTC1,Ue.ltc_2.value=ge.state.rectAreaLTC2,Ue.pointLights.value=ge.state.point,Ue.pointLightShadows.value=ge.state.pointShadow,Ue.hemisphereLights.value=ge.state.hemi,Ue.sunShadowMatrix.value=ge.state.sunShadowMatrix,Ue.sunShadowCascade.value=ge.state.sunShadowCascade,Ue.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,Ue.spotLightMatrix.value=ge.state.spotLightMatrix,Ue.spotLightMap.value=ge.state.spotLightMap,Ue.pointShadowMatrix.value=ge.state.pointShadowMatrix),me.lightProbeGrid=z.state.lightProbeGridArray.length>0,me.currentProgram=Re,me.uniformsList=null,Re}function jt(D){if(D.uniformsList===null){const te=D.currentProgram.getUniforms();D.uniformsList=Uf.seqWithValue(te.seq,D.uniforms)}return D.uniformsList}function mr(D,te){const _e=se.get(D);_e.outputColorSpace=te.outputColorSpace,_e.batching=te.batching,_e.batchingColor=te.batchingColor,_e.instancing=te.instancing,_e.instancingColor=te.instancingColor,_e.instancingMorph=te.instancingMorph,_e.skinning=te.skinning,_e.morphTargets=te.morphTargets,_e.morphNormals=te.morphNormals,_e.morphColors=te.morphColors,_e.morphTargetsCount=te.morphTargetsCount,_e.numClippingPlanes=te.numClippingPlanes,_e.numIntersection=te.numClipIntersection,_e.vertexAlphas=te.vertexAlphas,_e.vertexTangents=te.vertexTangents,_e.toneMapping=te.toneMapping}function is(D,te){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;R.setFromMatrixPosition(te.matrixWorld);for(let _e=0,me=D.length;_e<me;_e++){const ge=D[_e];if(ge.texture!==null&&ge.boundingBox.containsPoint(R))return ge}return null}function gr(D,te,_e,me,ge){te.isScene!==!0&&(te=Me),be.resetTextureUnits();const Ze=te.fog,et=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?te.environment:null,Ye=Y===null?X.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Vt.workingColorSpace,tt=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,C=Ie.get(me.envMap||et,tt),k=me.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Re=!!_e.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Ue=!!_e.morphAttributes.position,mt=!!_e.morphAttributes.normal,bt=!!_e.morphAttributes.color;let Wt=Fa;me.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Wt=X.toneMapping);const Qt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Ln=Qt!==void 0?Qt.length:0,Je=se.get(me),_n=z.state.lights;if(gt===!0&&(xt===!0||D!==K)){const Ft=D===K&&me.id===ee;qe.setState(me,D,Ft)}let Gt=!1;me.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==_n.state.version||Je.outputColorSpace!==Ye||ge.isBatchedMesh&&Je.batching===!1||!ge.isBatchedMesh&&Je.batching===!0||ge.isBatchedMesh&&Je.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&Je.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&Je.instancing===!1||!ge.isInstancedMesh&&Je.instancing===!0||ge.isSkinnedMesh&&Je.skinning===!1||!ge.isSkinnedMesh&&Je.skinning===!0||ge.isInstancedMesh&&Je.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&Je.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&Je.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&Je.instancingMorph===!1&&ge.morphTexture!==null||Je.envMap!==C||me.fog===!0&&Je.fog!==Ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==qe.numPlanes||Je.numIntersection!==qe.numIntersection)||Je.vertexAlphas!==k||Je.vertexTangents!==Re||Je.morphTargets!==Ue||Je.morphNormals!==mt||Je.morphColors!==bt||Je.toneMapping!==Wt||Je.morphTargetsCount!==Ln||!!Je.lightProbeGrid!=z.state.lightProbeGridArray.length>0)&&(Gt=!0):(Gt=!0,Je.__version=me.version);let oi=Je.currentProgram;Gt===!0&&(oi=ya(me,te,ge),J&&me.isNodeMaterial&&J.onUpdateProgram(me,oi,Je));let Di=!1,Sa=!1,Ut=!1;const Zt=oi.getUniforms(),cn=Je.uniforms;if(T.useProgram(oi.program)&&(Di=!0,Sa=!0,Ut=!0),me.id!==ee&&(ee=me.id,Sa=!0),Je.needsLights){const Ft=is(z.state.lightProbeGridArray,ge);Je.lightProbeGrid!==Ft&&(Je.lightProbeGrid=Ft,Sa=!0)}if(Di||K!==D){T.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Zt.setValue(q,"projectionMatrix",D.projectionMatrix),Zt.setValue(q,"viewMatrix",D.matrixWorldInverse);const xn=Zt.map.cameraPosition;xn!==void 0&&xn.setValue(q,rt.setFromMatrixPosition(D.matrixWorld)),H.logarithmicDepthBuffer&&Zt.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Zt.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),K!==D&&(K=D,Sa=!0,Ut=!0)}if(Je.needsLights&&(_n.state.sunShadowMap.length>0&&Zt.setValue(q,"sunShadowMap",_n.state.sunShadowMap,be),_n.state.directionalShadowMap.length>0&&Zt.setValue(q,"directionalShadowMap",_n.state.directionalShadowMap,be),_n.state.spotShadowMap.length>0&&Zt.setValue(q,"spotShadowMap",_n.state.spotShadowMap,be),_n.state.pointShadowMap.length>0&&Zt.setValue(q,"pointShadowMap",_n.state.pointShadowMap,be)),ge.isSkinnedMesh){Zt.setOptional(q,ge,"bindMatrix"),Zt.setOptional(q,ge,"bindMatrixInverse");const Ft=ge.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Zt.setValue(q,"boneTexture",Ft.boneTexture,be))}ge.isBatchedMesh&&(Zt.setOptional(q,ge,"batchingTexture"),Zt.setValue(q,"batchingTexture",ge._matricesTexture,be),Zt.setOptional(q,ge,"batchingIdTexture"),Zt.setValue(q,"batchingIdTexture",ge._indirectTexture,be),Zt.setOptional(q,ge,"batchingColorTexture"),ge._colorsTexture!==null&&Zt.setValue(q,"batchingColorTexture",ge._colorsTexture,be));const Ni=_e.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&re.update(ge,_e,oi),(Sa||Je.receiveShadow!==ge.receiveShadow)&&(Je.receiveShadow=ge.receiveShadow,Zt.setValue(q,"receiveShadow",ge.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&te.environment!==null&&(cn.envMapIntensity.value=te.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=jD()),Sa){if(Zt.setValue(q,"toneMappingExposure",X.toneMappingExposure),Je.needsLights&&ka(cn,Ut),Ze&&me.fog===!0&&Qe.refreshFogUniforms(cn,Ze),Qe.refreshMaterialUniforms(cn,me,ce,Q,z.state.transmissionRenderTarget[D.id]),Je.needsLights&&Je.lightProbeGrid){const Ft=Je.lightProbeGrid;cn.probesSH.value=Ft.texture,cn.probesMin.value.copy(Ft.boundingBox.min),cn.probesMax.value.copy(Ft.boundingBox.max),cn.probesResolution.value.copy(Ft.resolution)}Uf.upload(q,jt(Je),cn,be)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(Uf.upload(q,jt(Je),cn,be),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Zt.setValue(q,"center",ge.center),Zt.setValue(q,"modelViewMatrix",ge.modelViewMatrix),Zt.setValue(q,"normalMatrix",ge.normalMatrix),Zt.setValue(q,"modelMatrix",ge.matrixWorld),me.uniformsGroups!==void 0){const Ft=me.uniformsGroups;for(let xn=0,Ga=Ft.length;xn<Ga;xn++){const Cc=Ft[xn];ze.update(Cc,oi),ze.bind(Cc,oi)}}return oi}function ka(D,te){D.ambientLightColor.needsUpdate=te,D.lightProbe.needsUpdate=te,D.sunLights.needsUpdate=te,D.sunLightShadows.needsUpdate=te,D.directionalLights.needsUpdate=te,D.directionalLightShadows.needsUpdate=te,D.pointLights.needsUpdate=te,D.pointLightShadows.needsUpdate=te,D.spotLights.needsUpdate=te,D.spotLightShadows.needsUpdate=te,D.rectAreaLights.needsUpdate=te,D.hemisphereLights.needsUpdate=te}function vr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(D,te,_e){const me=se.get(D);me.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),se.get(D.texture).__webglTexture=te,se.get(D.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:_e,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,te){const _e=se.get(D);_e.__webglFramebuffer=te,_e.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(D,te=0,_e=0){Y=D,N=te,L=_e;let me=null,ge=!1,Ze=!1;if(D){const Ye=se.get(D);if(Ye.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(q.FRAMEBUFFER,Ye.__webglFramebuffer),le.copy(D.viewport),Ne.copy(D.scissor),Be=D.scissorTest,T.viewport(le),T.scissor(Ne),T.setScissorTest(Be),ee=-1;return}else if(Ye.__webglFramebuffer===void 0)be.setupRenderTarget(D);else if(Ye.__hasExternalTextures)be.rebindTextures(D,se.get(D.texture).__webglTexture,se.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const k=D.depthTexture;if(Ye.__boundDepthTexture!==k){if(k!==null&&se.has(k)&&(D.width!==k.image.width||D.height!==k.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(D)}}const tt=D.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ze=!0);const C=se.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(C[te])?me=C[te][_e]:me=C[te],ge=!0):D.samples>0&&be.useMultisampledRTT(D)===!1?me=se.get(D).__webglMultisampledFramebuffer:Array.isArray(C)?me=C[_e]:me=C,le.copy(D.viewport),Ne.copy(D.scissor),Be=D.scissorTest}else le.copy(xe).multiplyScalar(ce).floor(),Ne.copy(we).multiplyScalar(ce).floor(),Be=ct;if(_e!==0&&(me=ne),T.bindFramebuffer(q.FRAMEBUFFER,me)&&T.drawBuffers(D,me),T.viewport(le),T.scissor(Ne),T.setScissorTest(Be),ge){const Ye=se.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ye.__webglTexture,_e)}else if(Ze){const Ye=te;for(let tt=0;tt<D.textures.length;tt++){const C=se.get(D.textures[tt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+tt,C.__webglTexture,_e,Ye)}}else if(D!==null&&_e!==0){const Ye=se.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ye.__webglTexture,_e)}ee=-1};function ti(D){const te=se.get(D);return(te.__readFormat!==D.format||te.__readType!==D.type)&&(te.__readFormat=D.format,te.__readType=D.type,te.__formatReadable=H.textureFormatReadable(D.format),te.__typeReadable=H.textureTypeReadable(D.type)),te}this.readRenderTargetPixels=function(D,te,_e,me,ge,Ze,et,Ye=0){if(!(D&&D.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=se.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&et!==void 0&&(tt=tt[et]),tt){T.bindFramebuffer(q.FRAMEBUFFER,tt);try{const C=D.textures[Ye],k=C.format,Re=C.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ye);const Ue=ti(C);if(Ue.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=D.width-me&&_e>=0&&_e<=D.height-ge&&q.readPixels(te,_e,me,ge,ke.convert(k),ke.convert(Re),Ze)}finally{const C=Y!==null?se.get(Y).__webglFramebuffer:null;T.bindFramebuffer(q.FRAMEBUFFER,C)}}},this.readRenderTargetPixelsAsync=async function(D,te,_e,me,ge,Ze,et,Ye=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=se.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&et!==void 0&&(tt=tt[et]),tt)if(te>=0&&te<=D.width-me&&_e>=0&&_e<=D.height-ge){T.bindFramebuffer(q.FRAMEBUFFER,tt);const C=D.textures[Ye],k=C.format,Re=C.type;D.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ye);const Ue=ti(C);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,mt),q.bufferData(q.PIXEL_PACK_BUFFER,Ze.byteLength,q.STREAM_READ),q.readPixels(te,_e,me,ge,ke.convert(k),ke.convert(Re),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const bt=Y!==null?se.get(Y).__webglFramebuffer:null;T.bindFramebuffer(q.FRAMEBUFFER,bt);const Wt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await O2(q,Wt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,mt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ze),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(mt),q.deleteSync(Wt),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,te=null,_e=0){const me=Math.pow(2,-_e),ge=Math.floor(D.image.width*me),Ze=Math.floor(D.image.height*me),et=te!==null?te.x:0,Ye=te!==null?te.y:0;be.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,_e,0,0,et,Ye,ge,Ze),T.unbindTexture()},this.copyTextureToTexture=function(D,te,_e=null,me=null,ge=0,Ze=0){let et,Ye,tt,C,k,Re,Ue,mt,bt;const Wt=D.isCompressedTexture?D.mipmaps[Ze]:D.image;if(_e!==null)et=_e.max.x-_e.min.x,Ye=_e.max.y-_e.min.y,tt=_e.isBox3?_e.max.z-_e.min.z:1,C=_e.min.x,k=_e.min.y,Re=_e.isBox3?_e.min.z:0;else{const cn=Math.pow(2,-ge);et=Math.floor(Wt.width*cn),Ye=Math.floor(Wt.height*cn),D.isDataArrayTexture?tt=Wt.depth:D.isData3DTexture?tt=Math.floor(Wt.depth*cn):tt=1,C=0,k=0,Re=0}me!==null?(Ue=me.x,mt=me.y,bt=me.z):(Ue=0,mt=0,bt=0);const Qt=ke.convert(te.format),Ln=ke.convert(te.type);let Je;te.isData3DTexture?(be.setTexture3D(te,0),Je=q.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(be.setTexture2DArray(te,0),Je=q.TEXTURE_2D_ARRAY):(be.setTexture2D(te,0),Je=q.TEXTURE_2D),T.activeTexture(q.TEXTURE0),T.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,te.flipY),T.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),T.pixelStorei(q.UNPACK_ALIGNMENT,te.unpackAlignment);const _n=T.getParameter(q.UNPACK_ROW_LENGTH),Gt=T.getParameter(q.UNPACK_IMAGE_HEIGHT),oi=T.getParameter(q.UNPACK_SKIP_PIXELS),Di=T.getParameter(q.UNPACK_SKIP_ROWS),Sa=T.getParameter(q.UNPACK_SKIP_IMAGES);T.pixelStorei(q.UNPACK_ROW_LENGTH,Wt.width),T.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Wt.height),T.pixelStorei(q.UNPACK_SKIP_PIXELS,C),T.pixelStorei(q.UNPACK_SKIP_ROWS,k),T.pixelStorei(q.UNPACK_SKIP_IMAGES,Re);const Ut=D.isDataArrayTexture||D.isData3DTexture,Zt=te.isDataArrayTexture||te.isData3DTexture;if(D.isDepthTexture){const cn=se.get(D),Ni=se.get(te),Ft=se.get(cn.__renderTarget),xn=se.get(Ni.__renderTarget);T.bindFramebuffer(q.READ_FRAMEBUFFER,Ft.__webglFramebuffer),T.bindFramebuffer(q.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Ga=0;Ga<tt;Ga++)Ut&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,se.get(D).__webglTexture,ge,Re+Ga),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,se.get(te).__webglTexture,Ze,bt+Ga)),q.blitFramebuffer(C,k,et,Ye,Ue,mt,et,Ye,q.DEPTH_BUFFER_BIT,q.NEAREST);T.bindFramebuffer(q.READ_FRAMEBUFFER,null),T.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ge!==0||D.isRenderTargetTexture||se.has(D)){const cn=se.get(D),Ni=se.get(te);T.bindFramebuffer(q.READ_FRAMEBUFFER,Z),T.bindFramebuffer(q.DRAW_FRAMEBUFFER,j);for(let Ft=0;Ft<tt;Ft++)Ut?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,cn.__webglTexture,ge,Re+Ft):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,cn.__webglTexture,ge),Zt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ni.__webglTexture,Ze,bt+Ft):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ni.__webglTexture,Ze),ge!==0?q.blitFramebuffer(C,k,et,Ye,Ue,mt,et,Ye,q.COLOR_BUFFER_BIT,q.NEAREST):Zt?q.copyTexSubImage3D(Je,Ze,Ue,mt,bt+Ft,C,k,et,Ye):q.copyTexSubImage2D(Je,Ze,Ue,mt,C,k,et,Ye);T.bindFramebuffer(q.READ_FRAMEBUFFER,null),T.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Zt?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Je,Ze,Ue,mt,bt,et,Ye,tt,Qt,Ln,Wt.data):te.isCompressedArrayTexture?q.compressedTexSubImage3D(Je,Ze,Ue,mt,bt,et,Ye,tt,Qt,Wt.data):q.texSubImage3D(Je,Ze,Ue,mt,bt,et,Ye,tt,Qt,Ln,Wt):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ze,Ue,mt,et,Ye,Qt,Ln,Wt.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ze,Ue,mt,Wt.width,Wt.height,Qt,Wt.data):q.texSubImage2D(q.TEXTURE_2D,Ze,Ue,mt,et,Ye,Qt,Ln,Wt);T.pixelStorei(q.UNPACK_ROW_LENGTH,_n),T.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Gt),T.pixelStorei(q.UNPACK_SKIP_PIXELS,oi),T.pixelStorei(q.UNPACK_SKIP_ROWS,Di),T.pixelStorei(q.UNPACK_SKIP_IMAGES,Sa),Ze===0&&te.generateMipmaps&&q.generateMipmap(Je),T.unbindTexture()},this.initRenderTarget=function(D){se.get(D).__webglFramebuffer===void 0&&be.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?be.setTextureCube(D,0):D.isData3DTexture?be.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?be.setTexture2DArray(D,0):be.setTexture2D(D,0),T.unbindTexture()},this.resetState=function(){N=0,L=0,Y=null,T.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ia}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Vt._getUnpackColorSpace()}}const d1={type:"change"},P0={type:"start"},IS={type:"end"},Mf=new D0,h1=new lr,qD=Math.cos(70*dS.DEG2RAD),Pn=new he,Ai=2*Math.PI,rn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cm=1e-6;class WD extends WA{constructor(e,i=null){super(e,i),this.state=rn.NONE,this.target=new he,this.cursor=new he,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wo.ROTATE,MIDDLE:Wo.DOLLY,RIGHT:Wo.PAN},this.touches={ONE:Yo.ROTATE,TWO:Yo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new he,this._lastQuaternion=new es,this._lastTargetPosition=new he,this._quat=new es().setFromUnitVectors(e.up,new he(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ky,this._sphericalDelta=new ky,this._scale=1,this._panOffset=new he,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new he,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KD.bind(this),this._onPointerDown=ZD.bind(this),this._onPointerUp=QD.bind(this),this._onContextMenu=aN.bind(this),this._onMouseWheel=eN.bind(this),this._onKeyDown=tN.bind(this),this._onTouchStart=nN.bind(this),this._onTouchMove=iN.bind(this),this._onMouseDown=JD.bind(this),this._onMouseMove=$D.bind(this),this._interceptControlDown=rN.bind(this),this._interceptControlUp=sN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();const e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(d1),this.update(),this.state=rn.NONE}pan(e,i){this._pan(e,i),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const i=this.object.position;Pn.copy(i).sub(this.target),Pn.applyQuaternion(this._quat),this._spherical.setFromVector3(Pn),this.autoRotate&&this.state===rn.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Ai:s>Math.PI&&(s-=Ai),l<-Math.PI?l+=Ai:l>Math.PI&&(l-=Ai),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(Pn.setFromSpherical(this._spherical),Pn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const h=Pn.length();f=this._clampDistance(h*this._scale);const p=h-f;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new he(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const g=new he(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(h),this.object.updateMatrixWorld(),f=Pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Mf.origin.copy(this.object.position),Mf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mf.direction))<qD?this.object.lookAt(this.target):(h1.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mf.intersectPlane(h1,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>cm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cm||this._lastTargetPosition.distanceToSquared(this.target)>cm?(this.dispatchEvent(d1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ai/60*this.autoRotateSpeed*e:Ai/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Pn.setFromMatrixColumn(i,0),Pn.multiplyScalar(-e),this._panOffset.add(Pn)}_panUp(e,i){this.screenSpacePanning===!0?Pn.setFromMatrixColumn(i,1):(Pn.setFromMatrixColumn(i,0),Pn.crossVectors(this.object.up,Pn)),Pn.multiplyScalar(e),this._panOffset.add(Pn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Pn.copy(l).sub(this.target);let c=Pn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,c=i-s.top,f=s.width,h=s.height;this._mouse.x=l/f*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/i.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),c=.5*(e.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Ai*this._rotateDelta.x/i.clientHeight),this._rotateUp(Ai*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(e.pageX+i.x)*.5,h=(e.pageY+i.y)*.5;this._updateZoomParameters(f,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new pt,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function ZD(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function KD(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function QD(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(IS),this.state=rn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function JD(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=rn.DOLLY;break;case Wo.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=rn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=rn.ROTATE}break;case Wo.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=rn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=rn.PAN}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(P0)}function $D(a){switch(this.state){case rn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case rn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function eN(a){this.enabled===!1||this.enableZoom===!1||this.state!==rn.NONE||(a.preventDefault(),this.dispatchEvent(P0),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(IS))}function tN(a){this.enabled!==!1&&this._handleKeyDown(a)}function nN(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Yo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=rn.TOUCH_ROTATE;break;case Yo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=rn.TOUCH_PAN;break;default:this.state=rn.NONE}break;case 2:switch(this.touches.TWO){case Yo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=rn.TOUCH_DOLLY_PAN;break;case Yo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=rn.TOUCH_DOLLY_ROTATE;break;default:this.state=rn.NONE}break;default:this.state=rn.NONE}this.state!==rn.NONE&&this.dispatchEvent(P0)}function iN(a){switch(this._trackPointer(a),this.state){case rn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case rn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case rn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case rn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=rn.NONE}}function aN(a){this.enabled!==!1&&a.preventDefault()}function rN(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sN(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bf(a){const[e,i,s]=a.slice(0,3).map(_=>Math.max(0,Math.min(1,_))),l=[e,i,s].map(_=>Math.round(_*255)),c=Math.max(e,i,s),f=Math.min(e,i,s),h=c-f,p=(c+f)/2,g=h===0?0:60*(c===e?((i-s)/h+6)%6:c===i?(s-e)/h+2:(e-i)/h+4),v=h===0?0:h/(1-Math.abs(2*p-1)),m=Math.round(a[3]*1e3)/1e3;return{hex:"#"+l.map(_=>_.toString(16).padStart(2,"0")).join(""),rgb:l,hsl:[Math.round(g),Math.round(v*100),Math.round(p*100)],alpha:m,css:`rgba(${l.join(", ")}, ${m})`}}function oN(a,e,i,s){const l=[...e];l[3]*=i;const c=l[3]+a[3]*(1-l[3]);return[...[0,1,2].map(f=>{const h=s==="multiply"?a[f]*l[f]:s==="screen"?1-(1-a[f])*(1-l[f]):s==="overlay"?a[f]<.5?2*a[f]*l[f]:1-2*(1-a[f])*(1-l[f]):l[f];return c?(l[3]*(1-a[3])*l[f]+l[3]*a[3]*h+(1-l[3])*a[3]*a[f])/c:0}),c]}const o0=(a,e)=>(a/e%1+1)%1;function p1(a,e){if(a.length<2||e<a[0].t||e>a.at(-1).t)return null;let i=0,s=a.length-1;for(;s-i>1;){const h=i+s>>1;a[h].t<=e?i=h:s=h}const l=a[i],c=a[s];if(!l.active||!c.active)return null;const f=(e-l.t)/Math.max(1e-6,c.t-l.t);return{t:e,x:l.x+(c.x-l.x)*f,y:l.y+(c.y-l.y)*f,pressure:l.pressure+(c.pressure-l.pressure)*f,active:!0}}const m1=a=>{const e=Math.max(0,Math.min(1,a));return e*e*(3-2*e)};function lN(a,e,i){const s=[],l=a.interaction.decay/24;for(let c=0;c<24;c++){const f=c*l,h=o0(e-f,i),p=o0(e-f-l,i),g=p1(a.gesture,p),v=p1(a.gesture,h);if(!g||!v||p>h)continue;const m=m1(h/.08)*m1((1-h)/.08)*Math.exp(-f/a.interaction.decay*3);s.push({x:v.x,y:v.y,dx:v.x-g.x,dy:v.y-g.y,pressure:v.pressure*m,time:e-f})}return s}const l0="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",FS=`
precision highp float;
uniform sampler2D previous, glyphs, field;
uniform float fieldPass, pickMode, omitLabels, pixelWidth;
uniform vec2 pickUV, patternSettings;
const float TILES=${Jr.indexOf("tiles")}.;
const float DITHER=${Jr.indexOf("dither")}.;
const float ORGANIC=${Jr.indexOf("organic-lines")}.;
const float STRAIGHT=${Jr.indexOf("straight-lines")}.;
const float HATCHING=${Jr.indexOf("hatching")}.;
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
float meshWeight(int i, vec2 uv){
 vec4 geometry=pointGeometry[i], shape=pointShape[i];
 vec2 delta=metric(uv-geometry.xy);
 // Project onto the two local axes. Positive angles turn clockwise in top-left UVs.
 vec2 axes=vec2(dot(delta,shape.yz),dot(delta,vec2(-shape.z,shape.y)));
 // Retain the original isotropic evaluation for saved circular points.
 float distanceToPoint=geometry.z==shape.x
   ? length(delta)/geometry.z : length(axes/vec2(geometry.z,shape.x));
 float kernel=exp(-min(40.,pow(distanceToPoint,geometry.w)*2.))+0.000001;
 return kernel*shape.w;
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
 float t;
 if(kind>.5)t=length((uv-center)/radius);
 else {vec2 axis=metric(endPoint-startPoint);t=dot(metric(uv-startPoint),axis)/max(dot(axis,axis),.000001);}
 vec4 c=premul(stopColors[0]);
 for(int i=1;i<8;i++){if(i>=stopCount)break;float f=clamp((t-stopPositions[i-1])/max(.000001,stopPositions[i]-stopPositions[i-1]),0.,1.);c=mix(c,premul(stopColors[i]),f);}
 return straight(c);
}
vec4 colorAtSource(vec2 uv,vec2 source){
 vec4 c=gradient(source);
 c.rgb+=textureA.z*c.rgb*(1.-c.rgb)*2.;
 float edge=pow(length(metric(uv-.5))/max(.5,aspect*.5),2.);c.rgb*=1.-clamp(edge*textureA.w*.5,0.,.8);
 vec2 texel=floor(metric(uv)*700.);float noise=hash(texel)-.5;c.rgb+=noise*textureA.x+noise*textureA.y/255.;
 return vec4(clamp(c.rgb,0.,1.),c.a);
}
vec4 fieldColor(vec2 uv){return colorAtSource(uv,deform(uv));}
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
bool usesDots(){return surfaceKind==1. && textureB.x>.5;}
vec3 gridCell(vec2 uv){
 float pitch=textureB.z/700.;
 return vec3((floor(metric(uv)/pitch)+.5)*pitch,pitch);
}
const vec3 luma=vec3(.2126,.7152,.0722);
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
float organicInk(vec2 p,float pitch,vec4 color){
 // Bend one continuous family of curves across the field. The folds change
 // their spacing without cutting out fixed strips of the artwork.
 float offset=mod(seed,31.)*.23;
 p.x+=.075*sin(13.*p.y+offset)+.025*cos(22.*p.y-offset);
 float spine=.11*sin(9.*p.x+offset)+.046*sin(21.*p.x-offset);
 float across=p.y-spine;
 float fold=TAU*across/.41+.9*sin(15.*p.x+offset);
 float strand=(across+.047*sin(fold)+.012*sin(2.*fold-9.*p.x))/pitch;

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
 if(surfaceKind==DITHER){
   vec3 cell=gridCell(uv);
   return ditherInk(fieldColor(cellCenterUV(cell)),ditherThreshold(floor(metric(uv)/cell.z)));
 }
 if(usesLines()){
   vec2 source=deform(uv);
   vec2 position=surfaceKind==ORGANIC ? source : uv;
   return lineColor(metric(position-.5),colorAtSource(uv,source));
 }
 if(surfaceKind==TILES)return tileColor(uv,cellAt(uv));
 if(usesDots())return dotColor(uv);
 vec4 c=fieldColor(uv);
 if(surfaceKind>.5){
  float lum=dot(c.rgb,vec3(.2126,.7152,.0722));vec2 cell=fract(metric(uv)*700./textureB.z)-.5;float dotSize=mix(.46,.14,lum*textureB.w);float mask=1.-smoothstep(dotSize-.055,dotSize+.055,length(cell));vec3 ink=mix(vec3(lum*.22),c.rgb*.35,textureC.x);c.rgb=mix(c.rgb,ink,mask*textureB.w);
 }
 return c;
}
// Store each scalar in one RGBA8 texel, including out-of-canvas source coordinates.
vec4 packFloat(float value){
 uint bits=floatBitsToUint(value);
 return vec4(uvec4(bits,bits>>8u,bits>>16u,bits>>24u)&uvec4(255u))/255.;
}
// A tile reads a linearly filtered RGBA8 texture. Reconstruct its four source texels
// for inspection so narrow fields and sharp motion agree with the displayed cell.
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
   vec2 source=deform(centerUV);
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
 if(surfaceKind==TILES || surfaceKind==DITHER || usesDots()){
  vec2 origin,extent;
  if(surfaceKind==TILES){
   vec3 cell=cellAt(uv);
   source=clamp(unmetric(cell.xy+cell.z*.5),0.,1.);
   origin=unmetric(cell.xy);
   extent=unmetric(vec2(cell.z));
  }else{
   vec3 cell=gridCell(uv);
   source=cellCenterUV(cell);
   float radius=surfaceKind==DITHER ? .5*cell.z : dotRadius(cell.z,fieldColor(source));
   origin=unmetric(cell.xy-radius);
   extent=unmetric(vec2(2.*radius));
  }
  if(column==1)return packFloat(origin.x);
  if(column==2)return packFloat(origin.y);
  if(column==3)return packFloat(extent.x);
  if(column==4)return packFloat(extent.y);
  if(surfaceKind==TILES)return inspectTileSource(column,source);
 }else if(readingBounds)return vec4(0.);
 source=deform(source);
 if(column==5)return packFloat(source.x);
 if(column==6)return packFloat(source.y);
 if(column==7)return gradient(source);
 int index=column-8;
 return packFloat(meshWeight(index,source)*pointColors[index].a);
}
vec3 blend(vec3 b,vec3 s){if(blendMode<.5)return s;if(blendMode<1.5)return b*s;if(blendMode<2.5)return 1.-(1.-b)*(1.-s);return mix(2.*b*s,1.-2.*(1.-b)*(1.-s),step(vec3(.5),b));}
vec4 compositeLayer(vec4 b,vec4 s){
 s.a*=opacity;float a=s.a+b.a*(1.-s.a);
 vec3 rgb=(s.a*(1.-b.a)*s.rgb+s.a*b.a*blend(b.rgb,s.rgb)+(1.-s.a)*b.a*b.rgb)/max(a,.000001);
 return vec4(rgb,a);
}`,cN=`${FS}
varying vec2 vUv;
void main(){
 vec2 uv=pickMode>.5?pickUV:vec2(vUv.x,1.-vUv.y);
 if(fieldPass>.5){gl_FragColor=fieldColor(uv);return;}
 if(pickMode>.5){gl_FragColor=inspectLayer(uv);return;}
 gl_FragColor=compositeLayer(texture2D(previous,vUv),styled(uv));
}
`;function uN(a,e=!1){const i=a[0].index!==null,s=new Set(Object.keys(a[0].attributes)),l=new Set(Object.keys(a[0].morphAttributes)),c={},f={},h=a[0].morphTargetsRelative,p=new jn;let g=0;for(let v=0;v<a.length;++v){const m=a[v];let _=0;if(i!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const x in m.attributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;c[x]===void 0&&(c[x]=[]),c[x].push(m.attributes[x]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(h!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const x in m.morphAttributes){if(!l.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;f[x]===void 0&&(f[x]=[]),f[x].push(m.morphAttributes[x])}if(e){let x;if(i)x=m.index.count;else if(m.attributes.position!==void 0)x=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;p.addGroup(g,x,v),g+=x}}if(i){let v=0;const m=[];for(let _=0;_<a.length;++_){const x=a[_].index;for(let b=0;b<x.count;++b)m.push(x.getX(b)+v);v+=a[_].attributes.position.count}p.setIndex(m)}for(const v in c){const m=g1(c[v]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;p.setAttribute(v,m)}for(const v in f){const m=f[v][0].length;if(m!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[v]=[];for(let _=0;_<m;++_){const x=[];for(let A=0;A<f[v].length;++A)x.push(f[v][A][_]);const b=g1(x);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;p.morphAttributes[v].push(b)}}}return p}function g1(a){let e,i,s,l=-1,c=0;for(let g=0;g<a.length;++g){const v=a[g];if(e===void 0&&(e=v.array.constructor),e!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=v.itemSize),i!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=v.normalized),s!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=v.gpuType),l!==v.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=v.count*i}const f=new e(c),h=new ri(f,i,s);let p=0;for(let g=0;g<a.length;++g){const v=a[g];if(v.isInterleavedBufferAttribute){const m=p/i;for(let _=0,x=v.count;_<x;_++)for(let b=0;b<i;b++){const A=v.getComponent(_,b);h.setComponent(_+m,b,A)}}else f.set(v.array,p);p+=v.count*i}return l!==void 0&&(h.gpuType=l),h}const v1=[{id:"cube",label:"Cube"},{id:"cuboid",label:"Cuboid"},{id:"pyramid",label:"Square-based pyramid"},{id:"cone",label:"Cone"},{id:"cylinder",label:"Cylinder"},{id:"sphere",label:"Sphere"},{id:"frustum",label:"Square frustum"},{id:"pentagonal-prism",label:"Pentagonal prism"},{id:"triangular-prism",label:"Triangular prism"},{id:"torus",label:"Torus"},{id:"hemisphere",label:"Hemisphere"},{id:"ring",label:"Ring"}],BS=2*Math.PI,Us=80;function za(a,e){const i=new Float32Array(a.getAttribute("position").count).fill(e);return a.setAttribute("wrapMode",new hn(i,1)),a}function _1(a,e){const i=a.getAttribute("normal"),s=new Float32Array(i.count);for(let l=0;l<i.count;l++)s[l]=Math.abs(i.getY(l))<.9999?e:0;return a.setAttribute("wrapMode",new hn(s,1)),a}function Ef(a,e,i,s,l){const c=[],f=[],h=Array.from({length:a},(b,A)=>{const S=l+A*BS/a;return[Math.sin(S),Math.cos(S)]}),p=(b,A)=>h.map(([S,M])=>new he(S*b,A,M*b)),g=p(e,-s/2),v=p(i,s/2),m=(b,A,S)=>{c.push(b.x,b.y,b.z),f.push(A,S)};for(let b=0;b<a;b++){const A=(b+1)%a;m(g[b],0,0),m(g[A],1,0),m(v[A],i===0?.5:1,1),i>0&&(m(g[b],0,0),m(v[A],1,1),m(v[b],0,1))}function _(b,A){const S=b.map(E=>E.x),M=b.map(E=>E.z),F=Math.min(...S),B=Math.max(...M),R=Math.max(...S)-F,I=B-Math.min(...M),z=new he(0,b[0].y,0),O=E=>{const P=(B-E.z)/I;m(E,(E.x-F)/R,A?P:1-P)};for(let E=0;E<a;E++){const P=(E+1)%a;O(z),O(b[A?E:P]),O(b[A?P:E])}}_(g,!1),i>0&&_(v,!0);const x=new jn;return x.setAttribute("position",new hn(c,3)),x.setAttribute("uv",new hn(f,2)),x.computeVertexNormals(),za(x,0)}function fN(){const s=new nl(1.03,1.03,.44,Us,1,!0),l=new nl(.53,.53,.44,Us,1,!0),c=l.getIndex();for(let m=0;m<c.count;m+=3){const _=c.getX(m+1);c.setX(m+1,c.getX(m+2)),c.setX(m+2,_)}const f=l.getAttribute("normal");for(let m=0;m<f.count;m++)f.setXYZ(m,-f.getX(m),0,-f.getZ(m));const h=new kf(.53,1.03,Us).rotateX(-Math.PI/2).translate(0,.44/2,0),p=new kf(.53,1.03,Us).rotateX(Math.PI/2).translate(0,-.44/2,0),g=[za(s,1),za(l,1),za(h,0),za(p,0)],v=uN(g);return g.forEach(m=>m.dispose()),v}function dN(a){switch(a){case"cube":return za(new Bs(1.55,1.55,1.55),0);case"cuboid":return za(new Bs(1.96,.98,1.3),0);case"pyramid":return Ef(4,1.19,0,1.78,Math.PI/4);case"cone":return _1(new U0(.95,1.9,Us),4);case"cylinder":return _1(new nl(.77,.77,1.78,Us),1);case"sphere":return za(new Gf(1,64,40),3);case"frustum":return Ef(4,1.2,.67,1.32,Math.PI/4);case"pentagonal-prism":return Ef(5,.89,.89,1.67,Math.PI/5).rotateY(.4).rotateX(.26);case"triangular-prism":return Ef(3,.97,.97,1.73,Math.PI).rotateX(Math.PI/2);case"torus":return za(new L0(.75,.3,32,Us),2);case"hemisphere":return za(new Gf(1,64,24,0,BS,Math.PI/2,Math.PI/2).translate(0,.46,0),5);case"ring":return fN().rotateX(.36)}}const Qo=.08,HS=.55;function Tf(a){return Math.max(0,Math.min(1,a))}function x1(a){const e=a/Qo;return a*e*(2-e)}function y1(a){const e=a-Math.floor(a),i=1-Math.abs(2*e-1);return i<Qo?x1(i):i>1-Qo?1-x1(1-i):i}function kS(a,e,i){const s=Tf(e);if(i===0)return{x:Tf(a),y:s};const l=y1(a);if(i===1)return{x:l,y:s};if(i===2)return{x:l,y:y1(e)};let c;switch(i){case 3:c=Math.sin(Math.PI*s);break;case 4:c=1-s;break;case 5:c=Math.sin(.5*Math.PI*s);break;default:return{x:Tf(a),y:s}}const f=Tf(c/HS),h=f*f*(3-2*f);return{x:.5+(l-.5)*h,y:s}}const GS=`
float roundObjectFold(float d) {
  float t = d / ${Qo};
  return d * t * (2.0 - t);
}
float wrapObjectCoordinate(float value) {
  float triangle = 1.0 - abs(2.0 * fract(value) - 1.0);
  if (triangle < ${Qo}) return roundObjectFold(triangle);
  if (triangle > 1.0 - ${Qo}) return 1.0 - roundObjectFold(1.0 - triangle);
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
  float width = smoothstep(0.0, ${HS}, radius);
  return vec2(0.5 + (x - 0.5) * width, y);
}
`;var Os=(a=>(a[a.Primitive=0]="Primitive",a[a.Authored=1]="Authored",a[a.AroundY=2]="AroundY",a[a.XY=3]="XY",a[a.XZ=4]="XZ",a[a.ZY=5]="ZY",a))(Os||{});function VS(a){a.computeBoundingBox();const e=a.boundingBox,i=e.getCenter(new he),s=e.getSize(new he),l=p=>p>0?2/p:0,c=new he(l(s.x),l(s.y),l(s.z)),f=Math.max(s.x,s.y,s.z)*.04;let h=2;return Math.min(s.x,s.y,s.z)<f&&(s.y<=s.x&&s.y<=s.z?h=4:h=s.x<s.z?5:3),{center:i,inverseHalfSize:c,projection:h}}function S1(a){return a<0||a>1?a-Math.floor(a):a}function XS(a,e,i){if(i===1)return{x:S1(e.x),y:S1(e.y)};const s=g=>Math.max(0,Math.min(1,(g+1)*.5)),l=s(i===4?a.z:a.y);if(i!==2)return{x:s(i===5?a.z:a.x),y:l};const c=Math.hypot(a.x,a.z);if(c<1e-6)return{x:.5,y:l};const f=Math.acos(Math.max(-1,Math.min(1,-a.x/c)))/(2*Math.PI),h=Math.min(c,1),p=h*h*(3-2*h);return{x:.5+(kS(f,l,1).x-.5)*p,y:l}}const jS=`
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
`,YS=`(function(){"use strict";function Z(u,o,S){const b=Math.hypot(u,o,S);return b>0?[u/b,o/b,S/b]:[0,1,0]}const st={sphere:2,hemisphere:3,torus:4,cylinder:5,cone:6,ring:7};function P(u,o,S,b,m){return(Math.imul(u,73856093)^Math.imul(o,19349663)^Math.imul(S,83492791)^Math.imul(b,2654435761)^Math.imul(m,1597334677))>>>0}function at(u){const{positions:o,normals:S,extent:b}=u,m=o.length/9,j=Int32Array.from({length:m},(t,e)=>e),q=t=>{for(;j[t]!==t;)j[t]=j[j[t]],t=j[t];return t},x=new Float32Array(m*3),B=new Float64Array(m),E=new Int32Array(m*3),R=new Map,_=Math.max(1e-12,b*1e-6),C=new Map;for(let t=0;t<m;t++){const e=t*9,n=o[e+3]-o[e],r=o[e+4]-o[e+1],a=o[e+5]-o[e+2],M=o[e+6]-o[e],F=o[e+7]-o[e+1],f=o[e+8]-o[e+2],c=r*f-a*F,d=a*M-n*f,z=n*F-r*M;B[t]=Math.hypot(c,d,z)*.5,x.set(Z(c,d,z),t*3);for(let s=0;s<3;s++){const l=e+s*3,i=Math.round(o[l]/_)+","+Math.round(o[l+1]/_)+","+Math.round(o[l+2]/_);let g=R.get(i);g===void 0&&(g=R.size,R.set(i,g)),E[3*t+s]=g}for(let s=0;s<3;s++){const l=E[3*t+s],i=E[3*t+(s+1)%3];if(l===i)continue;const g=l<i?l+","+i:i+","+l,w=C.get(g);if(w===void 0){C.set(g,3*t+s);continue}if(w<0)continue;const h=Math.floor(w/3);E[w]===i&&x[3*h]*x[3*t]+x[3*h+1]*x[3*t+1]+x[3*h+2]*x[3*t+2]>.58&&(j[q(t)]=q(h)),C.set(g,-1)}}const I=new Map;for(let t=0;t<m;t++){const e=q(t),n=x.subarray(3*t,3*t+3);if(B[t]===0)continue;const r=I.get(e);if(!r){I.set(e,{id:I.size+1,normal:[n[0],n[1],n[2]],flat:!0});continue}r.normal[0]*n[0]+r.normal[1]*n[1]+r.normal[2]*n[2]<.999995&&(r.flat=!1)}const L=new Float32Array(m*3),G=new Float32Array(m*3),A=new Float32Array(S),N=[],H=[];let U=0;for(let t=0;t<m;t++){const e=I.get(q(t));if(!e)continue;const n=e.flat,r=n?1:st[u.shape??""]??0;for(let a=0;a<3;a++)L[t*3+a]=e.id,G[t*3+a]=r,n?A.set(e.normal,9*t+3*a):!A[9*t+3*a]&&!A[9*t+3*a+1]&&!A[9*t+3*a+2]&&A.set(x.subarray(3*t,3*t+3),9*t+3*a);r===0&&B[t]>0&&(U+=B[t],N.push(t),H.push(U))}let T=Math.max(b*2/700,Math.sqrt(U/18e4));if(!N.length)return{sheet:L,mode:G,normals:A,atlas:new Float32Array(4),hashSize:0,basePitch:T};T=Math.max(1e-9,T);let k=2492632221;const J=()=>(k^=k<<13,k^=k>>>17,k^=k<<5,(k>>>0)/4294967296),v=[],$=new Set;function tt(t,e,n=!1){const r=Math.sqrt(J()),a=J(),M=n?1/3:1-r,F=n?1/3:r*(1-a),f=1-M-F,c=t*9,d=s=>[0,1,2].map(l=>s[c+l]*M+s[c+3+l]*F+s[c+6+l]*f),z=d(A);return{point:d(o),normal:Z(...z),sheet:L[t*3],birth:e}}for(const t of N)$.has(L[t*3])||(v.push(tt(t,1e8,!0)),$.add(L[t*3]));for(let t=18;t>=0;t--){const e=T*2**(t/3),n=.84*e,r=new Map,a=f=>f.map(c=>Math.floor(c/n)),M=(f,c)=>{const[d,z,s]=a(f.point),l=P(d,z,s,f.sheet,0),i=r.get(l);i?i.push(c):r.set(l,[c])};v.forEach(M);const F=Math.max(30,Math.ceil(U/(e*e)*7));for(let f=0;f<F;f++){let c=0,d=H.length-1;const z=J()*U;for(;c<d;){const h=c+d>>>1;H[h]<z?c=h+1:d=h}const s=tt(N[c],e),[l,i,g]=a(s.point);let w=!1;for(let h=-1;h<=1&&!w;h++)for(let Q=-1;Q<=1&&!w;Q++)for(let V=-1;V<=1&&!w;V++){const nt=r.get(P(l+h,i+Q,g+V,s.sheet,0));if(nt)for(const rt of nt){const W=v[rt],X=W.point,Y=s.point;if(W.sheet===s.sheet&&W.normal[0]*s.normal[0]+W.normal[1]*s.normal[1]+W.normal[2]*s.normal[2]>.25&&(X[0]-Y[0])**2+(X[1]-Y[1])**2+(X[2]-Y[2])**2<n*n){w=!0;break}}}w||(M(s,v.length),v.push(s))}}let y=1;for(;y<v.length*1.5;)y*=2;const K=new Uint32Array(y),et=new Uint32Array(y),O=new Uint32Array(y);function ot(t){for(let e=0;e<7;e++){const n=T*2**e,r=n*2.5;for(const a of v){if(a.birth+1e-7<n)continue;const M=P(Math.floor(a.point[0]/r),Math.floor(a.point[1]/r),Math.floor(a.point[2]/r),a.sheet,e)&y-1;t(M,a)}}}ot(t=>K[t]++);let D=y;for(let t=0;t<y;t++)et[t]=D,O[t]=D,D+=K[t]*2;const p=new Float32Array(Math.ceil(D/1024)*1024*4);for(let t=0;t<y;t++)p[t*4]=et[t],p[t*4+1]=K[t];return ot((t,e)=>{const n=O[t]*4;O[t]+=2,p[n]=e.point[0],p[n+1]=e.point[1],p[n+2]=e.point[2],p[n+3]=e.sheet,p[n+4]=e.normal[0],p[n+5]=e.normal[1],p[n+6]=e.normal[2],p[n+7]=e.birth}),{sheet:L,mode:G,normals:A,atlas:p,hashSize:y,basePitch:T}}self.onmessage=u=>{try{const o=at(u.data);self.postMessage({data:o,positions:u.data.positions},{transfer:[u.data.positions.buffer,o.sheet.buffer,o.mode.buffer,o.normals.buffer,o.atlas.buffer]})}catch(o){self.postMessage({error:o instanceof Error?o.message:String(o)})}}})();
`,M1=typeof self<"u"&&self.Blob&&new Blob([YS],{type:"text/javascript;charset=utf-8"});function hN(a){let e;try{if(e=M1&&(self.URL||self.webkitURL).createObjectURL(M1),!e)throw"";const i=new Worker(e,{name:a==null?void 0:a.name});return i.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),i}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(YS),{name:a==null?void 0:a.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}const b1=7,Vf=1024,pN=18e4;function E1(a,e,i){const s=Math.hypot(a,e,i);return s>0?[a/s,e/s,i/s]:[0,1,0]}const mN={sphere:2,hemisphere:3,torus:4,cylinder:5,cone:6,ring:7};function um(a,e,i,s,l){return(Math.imul(a,73856093)^Math.imul(e,19349663)^Math.imul(i,83492791)^Math.imul(s,2654435761)^Math.imul(l,1597334677))>>>0}function gN(a){const{positions:e,normals:i,extent:s}=a,l=e.length/9,c=Int32Array.from({length:l},(L,Y)=>Y),f=L=>{for(;c[L]!==L;)c[L]=c[c[L]],L=c[L];return L},h=new Float32Array(l*3),p=new Float64Array(l),g=new Int32Array(l*3),v=new Map,m=Math.max(1e-12,s*1e-6),_=new Map;for(let L=0;L<l;L++){const Y=L*9,ee=e[Y+3]-e[Y],K=e[Y+4]-e[Y+1],le=e[Y+5]-e[Y+2],Ne=e[Y+6]-e[Y],Be=e[Y+7]-e[Y+1],V=e[Y+8]-e[Y+2],ue=K*V-le*Be,Le=le*Ne-ee*V,Q=ee*Be-K*Ne;p[L]=Math.hypot(ue,Le,Q)*.5,h.set(E1(ue,Le,Q),L*3);for(let ce=0;ce<3;ce++){const Te=Y+ce*3,Pe=Math.round(e[Te]/m)+","+Math.round(e[Te+1]/m)+","+Math.round(e[Te+2]/m);let xe=v.get(Pe);xe===void 0&&(xe=v.size,v.set(Pe,xe)),g[3*L+ce]=xe}for(let ce=0;ce<3;ce++){const Te=g[3*L+ce],Pe=g[3*L+(ce+1)%3];if(Te===Pe)continue;const xe=Te<Pe?Te+","+Pe:Pe+","+Te,we=_.get(xe);if(we===void 0){_.set(xe,3*L+ce);continue}if(we<0)continue;const ct=Math.floor(we/3);g[we]===Pe&&h[3*ct]*h[3*L]+h[3*ct+1]*h[3*L+1]+h[3*ct+2]*h[3*L+2]>.58&&(c[f(L)]=f(ct)),_.set(xe,-1)}}const x=new Map;for(let L=0;L<l;L++){const Y=f(L),ee=h.subarray(3*L,3*L+3);if(p[L]===0)continue;const K=x.get(Y);if(!K){x.set(Y,{id:x.size+1,normal:[ee[0],ee[1],ee[2]],flat:!0});continue}K.normal[0]*ee[0]+K.normal[1]*ee[1]+K.normal[2]*ee[2]<.999995&&(K.flat=!1)}const b=new Float32Array(l*3),A=new Float32Array(l*3),S=new Float32Array(i),M=[],F=[];let B=0;for(let L=0;L<l;L++){const Y=x.get(f(L));if(!Y)continue;const ee=Y.flat,K=ee?1:mN[a.shape??""]??0;for(let le=0;le<3;le++)b[L*3+le]=Y.id,A[L*3+le]=K,ee?S.set(Y.normal,9*L+3*le):!S[9*L+3*le]&&!S[9*L+3*le+1]&&!S[9*L+3*le+2]&&S.set(h.subarray(3*L,3*L+3),9*L+3*le);K===0&&p[L]>0&&(B+=p[L],M.push(L),F.push(B))}let R=Math.max(s*2/700,Math.sqrt(B/pN));if(!M.length)return{sheet:b,mode:A,normals:S,atlas:new Float32Array(4),hashSize:0,basePitch:R};R=Math.max(1e-9,R);let I=2492632221;const z=()=>(I^=I<<13,I^=I>>>17,I^=I<<5,(I>>>0)/4294967296),O=[],E=new Set;function P(L,Y,ee=!1){const K=Math.sqrt(z()),le=z(),Ne=ee?1/3:1-K,Be=ee?1/3:K*(1-le),V=1-Ne-Be,ue=L*9,Le=ce=>[0,1,2].map(Te=>ce[ue+Te]*Ne+ce[ue+3+Te]*Be+ce[ue+6+Te]*V),Q=Le(S);return{point:Le(e),normal:E1(...Q),sheet:b[L*3],birth:Y}}for(const L of M)E.has(b[L*3])||(O.push(P(L,1e8,!0)),E.add(b[L*3]));for(let L=(b1-1)*3;L>=0;L--){const Y=R*2**(L/3),ee=.84*Y,K=new Map,le=V=>V.map(ue=>Math.floor(ue/ee)),Ne=(V,ue)=>{const[Le,Q,ce]=le(V.point),Te=um(Le,Q,ce,V.sheet,0),Pe=K.get(Te);Pe?Pe.push(ue):K.set(Te,[ue])};O.forEach(Ne);const Be=Math.max(30,Math.ceil(B/(Y*Y)*7));for(let V=0;V<Be;V++){let ue=0,Le=F.length-1;const Q=z()*B;for(;ue<Le;){const ct=ue+Le>>>1;F[ct]<Q?ue=ct+1:Le=ct}const ce=P(M[ue],Y),[Te,Pe,xe]=le(ce.point);let we=!1;for(let ct=-1;ct<=1&&!we;ct++)for(let ot=-1;ot<=1&&!we;ot++)for(let gt=-1;gt<=1&&!we;gt++){const xt=K.get(um(Te+ct,Pe+ot,xe+gt,ce.sheet,0));if(xt)for(const lt of xt){const rt=O[lt],Nt=rt.point,Me=ce.point;if(rt.sheet===ce.sheet&&rt.normal[0]*ce.normal[0]+rt.normal[1]*ce.normal[1]+rt.normal[2]*ce.normal[2]>.25&&(Nt[0]-Me[0])**2+(Nt[1]-Me[1])**2+(Nt[2]-Me[2])**2<ee*ee){we=!0;break}}}we||(Ne(ce,O.length),O.push(ce))}}let X=1;for(;X<O.length*1.5;)X*=2;const G=new Uint32Array(X),J=new Uint32Array(X),ne=new Uint32Array(X);function Z(L){for(let Y=0;Y<b1;Y++){const ee=R*2**Y,K=ee*2.5;for(const le of O){if(le.birth+1e-7<ee)continue;const Ne=um(Math.floor(le.point[0]/K),Math.floor(le.point[1]/K),Math.floor(le.point[2]/K),le.sheet,Y)&X-1;L(Ne,le)}}}Z(L=>G[L]++);let j=X;for(let L=0;L<X;L++)J[L]=j,ne[L]=j,j+=G[L]*2;const N=new Float32Array(Math.ceil(j/Vf)*Vf*4);for(let L=0;L<X;L++)N[L*4]=J[L],N[L*4+1]=G[L];return Z((L,Y)=>{const ee=ne[L]*4;ne[L]+=2,N[ee]=Y.point[0],N[ee+1]=Y.point[1],N[ee+2]=Y.point[2],N[ee+3]=Y.sheet,N[ee+4]=Y.normal[0],N[ee+5]=Y.normal[1],N[ee+6]=Y.normal[2],N[ee+7]=Y.birth}),{sheet:b,mode:A,normals:S,atlas:N,hashSize:X,basePitch:R}}const vN=`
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
`,c0=new WeakMap;function qS(a){a.boundingBox||a.computeBoundingBox();const e=a.boundingBox.getSize(new he);return Math.max(e.x,e.y,e.z,1e-6)}function WS(a,e){const i=a.index,s=(i==null?void 0:i.count)??a.getAttribute("position").count;function l(c){const f=a.getAttribute(c);if(!f)return new Float32Array(s*3);if(!i&&f instanceof ri&&!f.normalized&&f.itemSize===3)return new Float32Array(f.array);const h=new Float32Array(s*3);for(let p=0;p<s;p++){const g=i?i.getX(p):p;h[p*3]=f.getX(g),h[p*3+1]=f.getY(g),h[p*3+2]=f.getZ(g)}return h}return{positions:l("position"),normals:l("normal"),extent:qS(a),shape:e}}function ZS(a,e){const i=new jn,s=new ri(e.normals,3);if(i.setAttribute("position",new ri(a,3)),i.setAttribute("normal",s),i.setAttribute("printSheet",new ri(e.sheet,1)),i.setAttribute("printPlanar",new ri(e.mode,1)),i.setAttribute("printNormal",s),e.hashSize){const l=new N0(e.atlas,Vf,e.atlas.length/(Vf*4),ki,xa);l.magFilter=l.minFilter=Mn,l.generateMipmaps=!1,l.needsUpdate=!0,c0.set(i,{texture:l,hashSize:e.hashSize,basePitch:e.basePitch}),i.addEventListener("dispose",()=>{l.dispose(),c0.delete(i)})}return i}function _N(a,e){const i=WS(a,e);return ZS(i.positions,gN(i))}async function xN(a,e){e==null||e.throwIfAborted();const i=WS(a),s=new hN;let l;try{const c=await new Promise((f,h)=>{l=()=>h(new DOMException("Surface preparation cancelled","AbortError")),e==null||e.addEventListener("abort",l,{once:!0}),s.onmessage=p=>{"error"in p.data?h(new Error(p.data.error)):f(p.data)},s.onerror=p=>h(new Error(p.message||"Surface preparation failed")),s.postMessage(i,[i.positions.buffer,i.normals.buffer])});return e==null||e.throwIfAborted(),ZS(c.positions,c.data)}finally{l&&(e==null||e.removeEventListener("abort",l)),s.terminate()}}function yN(){return{surfaceSites:{value:null},surfaceHashSize:{value:0},surfaceBasePitch:{value:1}}}function SN(a,e){const i=c0.get(e);a.surfaceSites.value=(i==null?void 0:i.texture)??null,a.surfaceHashSize.value=(i==null?void 0:i.hashSize)??0,a.surfaceBasePitch.value=(i==null?void 0:i.basePitch)??1}const KS=`
${FS}
${GS}
${jS}
${vN}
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
   if(printProjection==${Os.XY})pos=vec2(local.x,-local.y);
   if(printProjection==${Os.XZ})pos=vec2(local.x,-local.z);
   if(printProjection==${Os.ZY})pos=vec2(local.z,-local.y);
   if(surfaceKind==ORGANIC)pos+=metric(deform(fill.source)-fill.source);
   fill.color=lineColor(pos,fill.color);
   return fill;
 }
 if(surfaceKind<.5 || printReady<.5){
   if(surfaceKind==DITHER)fill.color.a=0.;
   return fill;
 }
 float unitLength=printExtent/700.;
 float pitch=(surfaceKind==TILES?tileSettings.y:textureB.z)*unitLength;
 SurfaceMark mark=surfaceMark(p,n,sheet,planar,pitch);
 vec4 centerColor=fieldAtPoint(mark.center);
 if(surfaceKind==DITHER){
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
`,MN=`
 attribute float printSheet,printPlanar;
 attribute vec3 printNormal;
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   printPoint=position; siteNormal=printNormal; sheet=printSheet; planar=printPlanar;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,bN=`${KS}
 varying vec3 printPoint,siteNormal;
 varying float sheet,planar;
 void main(){
   PrintFill f=printFill(printPoint,siteNormal,sheet,planar);
   bool selected=selectedSite.w>0. && abs(sheet-selectedSheet)<.1 &&
     distance(f.site,selectedSite)<.0001*selectedSite.w;
   if(selected && f.color.a>0. && f.inward>=0. && f.inward<max(fwidth(f.inward)*1.5,.012*f.site.w))f.color.rgb=vec3(1.);
   gl_FragColor=compositeLayer(texture2D(previous,gl_FragCoord.xy/printViewport),f.color);
 }`,EN=l0,TN=`${KS}
 uniform vec3 pickPoint,pickNormal;
 uniform float pickSheet,pickPlanar;
 void main(){
   PrintFill f=printFill(pickPoint,pickNormal,pickSheet,pickPlanar);
   int column=int(gl_FragCoord.x);
   if(column==0) gl_FragColor=f.color;
   else if(column<=4) gl_FragColor=packFloat(f.site[column-1]);
   else if(column==24) gl_FragColor=packFloat(f.source.x);
   else if(column==25) gl_FragColor=packFloat(f.source.y);
   else if(kind>1.5 && column<8+pointCount) gl_FragColor=inspectTileSource(column,f.source);
   else gl_FragColor=vec4(0.);
 }`;function AN(a,e,i,s){const l={...e,...yN(),printCenter:{value:new he},printScale:{value:new he},printProjection:{value:0},printExtent:{value:1},printReady:{value:0},printViewport:{value:new pt},selectedSite:{value:new Ot},selectedSheet:{value:-1},pickPoint:{value:new he},pickNormal:{value:new he},pickSheet:{value:0},pickPlanar:{value:0}},c=new gi({vertexShader:MN,fragmentShader:bN,uniforms:l,side:va,blending:Vi,toneMapped:!1});Object.assign(c.defaultAttributeValues,{printSheet:[0],printPlanar:[0],printNormal:[0,1,0]});const f=new gi({vertexShader:EN,fragmentShader:TN,uniforms:l,depthTest:!1,depthWrite:!1,blending:Vi,toneMapped:!1}),h=new t0,p=new jn,g=new oa(p,c);h.add(g);const v=new Map,m=[new Xn,new Xn],_=new Map;let x,b,A,S,M=!1,F,B=Promise.resolve(),R=null,I=null;function z(G){g.geometry=G,SN(l,G),l.printReady.value=G.hasAttribute("printSheet")?1:0}function O(){F==null||F.abort(),F=void 0,B=Promise.resolve()}function E(){O(),b==null||b.dispose(),b=void 0,x=void 0}function P(G,J,ne){if(A===G&&S===J&&M===ne)return;if(O(),A=G,S=J,M=ne,I=R=null,!G.getAttribute("position")){E(),z(p);return}const Z=VS(G);if(l.printScale.value.copy(Z.inverseHalfSize),l.printCenter.value.copy(Z.center),l.printProjection.value=Z.projection,l.printExtent.value=qS(G),!ne){z(G);return}if(J!=="custom"){let N=_.get(J);N||(N=_N(G,J),_.set(J,N)),z(N);return}if(x===G&&b){z(b);return}E(),x=G,z(G);const j=new AbortController;F=j,B=xN(G,j.signal).then(N=>{if(j.signal.aborted){N.dispose();return}b=N,A===G&&S==="custom"&&(z(N),i())}).catch(N=>{j.signal.aborted||s==null||s("Could not prepare the surface print. "+String(N))}).finally(()=>{F===j&&(F=void 0)})}function X(G,J){const ne=new Set;for(const Z of G.layers){if(!Z.visible||!Z.opacity)continue;ne.add(Z.id);let j=v.get(Z.id);j||(j=new Xn(1,1,{depthBuffer:!1,stencilBuffer:!1}),v.set(Z.id,j)),J(Z,j)}for(const[Z,j]of v)ne.has(Z)||(j.dispose(),v.delete(Z))}return{selectGeometry:P,suspend(){O(),A=void 0,S=void 0,I=R=null,z(p),v.forEach(G=>G.dispose()),v.clear(),m.forEach(G=>G.setSize(1,1))},forgetImported(G){G!==x&&(S==="custom"&&(A=void 0,z(p)),E())},whenReady:()=>S==="custom"?B:Promise.resolve(),updateFields:X,pickMaterial:f,draw(G,J,ne,Z,j){m.forEach(ee=>ee.setSize(ne,Z)),l.printViewport.value.set(ne,Z);const N=G.background,L=new qt;N&&L.setHex(parseInt(N.slice(1),16),tl),a.setClearColor(N?L:0,N?1:0);let Y=0;a.setRenderTarget(m[Y]),a.clear(!0,!0,!1);for(const ee of G.layers){const K=v.get(ee.id);!K||!ee.visible||!ee.opacity||(j(ee),e.field.value=K.texture,e.previous.value=m[Y].texture,(I==null?void 0:I.layerId)===ee.id?(l.selectedSite.value.copy(I.site),l.selectedSheet.value=I.sheet):l.selectedSheet.value=-1,Y=1-Y,a.setRenderTarget(m[Y]),a.clear(!0,!0,!1),a.render(h,J))}return m[Y].texture},intersect(G){if(g.geometry.getAttribute("position"))return G.intersectObject(g)[0]},texturePosition(G){const J=G.point.clone().sub(l.printCenter.value).multiply(l.printScale.value),ne=XS(J,{x:0,y:0},l.printProjection.value);return{x:ne.x,y:1-ne.y}},beginPick(G){var j,N;R=null;const J=G.face;if(!J||!G.barycoord)return!1;const ne=g.geometry;l.pickPoint.value.copy(G.point);const Z=ne.getAttribute("printNormal")??ne.getAttribute("normal");return sa.getInterpolatedAttribute(Z,J.a,J.b,J.c,G.barycoord,l.pickNormal.value),l.pickSheet.value=((j=ne.getAttribute("printSheet"))==null?void 0:j.getX(J.a))??0,l.pickPlanar.value=((N=ne.getAttribute("printPlanar"))==null?void 0:N.getX(J.a))??0,!0},bindPickField(G){const J=v.get(G);return J?(e.field.value=J.texture,!0):!1},rememberHit(G,J){R=J.w>0?{layerId:G,site:J,sheet:l.pickSheet.value}:null},highlight(G){I=G?R:null},dispose(){E(),_.forEach(G=>G.dispose()),v.forEach(G=>G.dispose()),m.forEach(G=>G.dispose()),g.geometry=p,p.dispose(),c.dispose(),f.dispose()}}}function wN(){return{detailEnabled:{value:0},detailStrength:{value:.5},detailAtlas:{value:null},detailMaterials:{value:null}}}function T1(a,e){a.detailEnabled.value=e?1:0,a.detailAtlas.value=(e==null?void 0:e.atlas)??null,a.detailMaterials.value=(e==null?void 0:e.materials)??null}const CN=`
attribute vec4 detailCoordA;
attribute vec4 detailCoordB;
varying vec4 reliefUV;
varying vec4 reliefInfo;
varying vec3 reliefViewPosition;
varying vec3 reliefBary;
`,RN=`
reliefUV = detailCoordA;
reliefInfo = detailCoordB;
reliefViewPosition = (modelViewMatrix * vec4(position, 1.)).xyz;
// Imported meshes are non-indexed triangle streams, including after restoration.
reliefBary = vec3(gl_VertexID % 3 == 0, gl_VertexID % 3 == 1, gl_VertexID % 3 == 2);
`,DN=`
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
`;function Af(a,e=1){return new Ot(parseInt(a.slice(1,3),16)/255,parseInt(a.slice(3,5),16)/255,parseInt(a.slice(5,7),16)/255,e)}const NN=["111101101101111","010110010010111","111001111100111","111001111001111","101101111001001","111100111001111","111100111101111","111001001001001","111101111101111","111101111001111"];function UN(){const i=new Uint8Array(1400);NN.forEach((l,c)=>{for(let f=0;f<5;f++)for(let h=0;h<3;h++){const p=((6-(f+1))*50+c*5+h+1)*4;for(let g=0;g<4;g++)i[p+g]=l[f*3+h]==="1"?255:0}});const s=new N0(i,50,7);return s.magFilter=Mn,s.minFilter=Mn,s.needsUpdate=!0,s}function z0(a,e,i={}){let s=Of(e),l=!1,c=!1,f=1,h=1,p=0,g;const v=new YD({canvas:a,alpha:!0,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});v.outputColorSpace=tl,v.autoClear=!1;const m=v.capabilities.maxTextureSize,_={depthBuffer:!1,stencilBuffer:!1,minFilter:Vn,magFilter:Vn,format:ki},x=[new Xn(1,1,_),new Xn(1,1,_)],b=new Xn(1,1,_),A=8+vc.points+2,S=new Xn(A,1,{..._,minFilter:Mn,magFilter:Mn}),M=UN(),F={previous:{value:x[0].texture},field:{value:b.texture},fieldPass:{value:0},pickMode:{value:0},pixelWidth:{value:1},omitLabels:{value:0},pickUV:{value:new pt},patternSettings:{value:new pt},tileSettings:{value:new Ot},glyphs:{value:M},aspect:{value:1},phase:{value:0},seed:{value:0},opacity:{value:1},kind:{value:2},blendMode:{value:0},surfaceKind:{value:0},startPoint:{value:new pt},endPoint:{value:new pt},center:{value:new pt},radius:{value:new pt},pointCount:{value:0},stopCount:{value:0},trailCount:{value:0},pointGeometry:{value:Array.from({length:16},()=>new Ot)},pointShape:{value:Array.from({length:16},()=>new Ot)},pointColors:{value:Array.from({length:16},()=>new Ot)},stopColors:{value:Array.from({length:8},()=>new Ot)},stopPositions:{value:new Float32Array(8)},trails:{value:Array.from({length:32},()=>new Ot)},trailWeights:{value:new Float32Array(32)},motionA:{value:new Ot},motionB:{value:new Ot},textureA:{value:new Ot},textureB:{value:new Ot},textureC:{value:new Ot},brush:{value:new he}},B=new gi({vertexShader:l0,fragmentShader:cN,uniforms:F,depthTest:!1,depthWrite:!1,blending:Vi,toneMapped:!1}),R=new gi({vertexShader:l0,fragmentShader:"varying vec2 vUv;uniform sampler2D source;void main(){gl_FragColor=texture2D(source,vUv);}",uniforms:{source:{value:x[0].texture}},depthTest:!1,depthWrite:!1,blending:Vi,toneMapped:!1}),I=new t0,z=new O0,O=new wc(2,2),E=new oa(O,B);E.frustumCulled=!1,I.add(E);function P(Me,Xe,ht){const q=F,ut=Me.motion,st=Me.surface;q.phase.value=o0(Xe,s.duration)+ut.phase,q.seed.value=s.seed%1e4,q.aspect.value=s.aspect,q.pixelWidth.value=Math.max(s.aspect/f,1/h),q.opacity.value=Me.opacity,q.kind.value=["linear","radial","mesh"].indexOf(Me.kind),q.blendMode.value=["normal","multiply","screen","overlay"].indexOf(Me.blend),q.surfaceKind.value=Jr.indexOf(st.kind);for(const[$,se]of[["startPoint",Me.start],["endPoint",Me.end],["center",Me.center],["radius",Me.radius]])q[$].value.set(se.x,se.y);q.pointCount.value=Me.points.length,Me.points.forEach(($,se)=>{q.pointGeometry.value[se].set($.x,$.y,$.radius,$.falloff);const be=$.rotation*Math.PI/180;q.pointShape.value[se].set($.radiusY,Math.cos(be),Math.sin(be),$.influence),q.pointColors.value[se].copy(Af($.color,$.opacity))});const H=[...Me.stops].sort(($,se)=>$.position-se.position);q.stopCount.value=H.length,H.forEach(($,se)=>{q.stopColors.value[se].copy(Af($.color,$.opacity)),q.stopPositions.value[se]=$.position}),q.motionA.value.set(ut.spin,ut.drift,ut.wave,ut.ripple),q.motionB.value.set(ut.stir,ut.scale,ut.direction>=0?1:-1,ut.flow),q.patternSettings.value.set(st.ink,st.lineAngle*Math.PI/180),q.textureA.value.set(st.grain,st.dither,st.glow,st.edge),q.textureB.value.set(st.halftoneMode==="dots"?1:0,st.dotSize,st.spacing,st.contrast),q.tileSettings.value.set(st.minCell,st.maxCell,st.detail,st.blackCutoff),q.textureC.value.set(st.retention,st.gap,st.numerals?1:0,0),q.brush.value.set(Me.interaction.radius,Me.interaction.strength,Me.interaction.decay);let T=lN(Me,Xe,s.duration);if((ht==null?void 0:ht.layerId)===Me.id){const $=ht.samples.filter(se=>ht.time-se.time<Me.interaction.decay).slice(-16).map(se=>({...se,pressure:se.pressure*Math.exp(-(ht.time-se.time)/Me.interaction.decay*3)}));T=[...T.slice(0,32-$.length),...$]}q.trailCount.value=T.length,T.forEach(($,se)=>{q.trails.value[se].set($.x,$.y,$.dx,$.dy),q.trailWeights.value[se]=$.pressure})}let X="2d",G=x[0];const J=new t0,ne=new aa(38,1,.01,100);ne.position.set(2.4,1.5,3.7),ne.lookAt(0,0,0);const Z=new Map,j=new jn;let N=null,L=null,Y="smooth",ee=!1,K;const le=new gi({uniforms:{...wN(),source:{value:x[0].texture},surfaceFrame:{value:0},viewport:{value:new pt},lit:{value:0},selection:{value:new Ot(-1,-1,0,0)},circle:{value:0},projection:{value:Os.Primitive},modelCenter:{value:new he},modelScale:{value:new he}},vertexShader:`attribute float wrapMode;
      ${CN}
      varying vec2 uvOut;
      varying vec3 norm;
      varying vec3 modelPoint;
      varying float surfaceMode;
      uniform vec3 modelCenter, modelScale;
      void main() {
        ${RN}
        uvOut = uv;
        modelPoint = (position - modelCenter) * modelScale;
        surfaceMode = wrapMode;
        norm = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`varying vec2 uvOut;varying vec3 norm, modelPoint;varying float surfaceMode;
    uniform int projection;
    uniform float surfaceFrame; uniform vec2 viewport;
    uniform sampler2D source;uniform float lit,circle;uniform vec4 selection;
    ${GS}
    ${jS}
    ${DN}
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
    gl_FragColor=c;}`,transparent:!0,side:va,toneMapped:!1});Object.assign(le.defaultAttributeValues,{detailCoordA:[0,0,0,0],detailCoordB:[0,0,0,0]});const Ne=new oa(j,le);J.add(Ne);function Be(){Ne.geometry=(N==null?void 0:N.geometry)??j,!(!L||!N)&&(le.uniforms.projection.value=Y==="uv"&&N.hasUVs?Os.Authored:L.projection,le.uniforms.modelCenter.value.copy(L.center),le.uniforms.modelScale.value.copy(L.inverseHalfSize))}const V=a.style.touchAction,ue=new WD(ne,a);a.style.touchAction=V,ue.enabled=!1,ue.enablePan=!1,ue.enableDamping=!1,ue.minDistance=2.1,ue.maxDistance=8;const Le=new qA;function Q(){return K??(K=AN(v,F,Te,i.onError)),K}function ce(Me){P(Me,p,g)}function Te(){if(!(l||c))if(v.setRenderTarget(null),X==="2d")E.material=R,R.uniforms.source.value=G.texture,v.render(I,z);else{ne.aspect=f/h,ne.zoom=Math.min(1,ne.aspect),ne.updateProjectionMatrix();const Me=le.uniforms;Me.surfaceFrame.value=ee?1:0,Me.viewport.value.set(f,h),Me.source.value=ee?Q().draw(s,ne,f,h,ce):G.texture,v.setRenderTarget(null),v.setClearColor(new qt(.07,.08,.09),1),v.clear(!0,!0,!0),v.render(J,ne)}}ue.addEventListener("change",Te);function Pe(Me=b){const Xe=Math.round(1024*Math.min(1,s.aspect)),ht=Math.round(1024/Math.max(1,s.aspect));(Me.width!==Xe||Me.height!==ht)&&Me.setSize(Xe,ht),F.field.value=x[0].texture,F.fieldPass.value=1,E.material=B,v.setRenderTarget(Me),v.render(I,z),F.fieldPass.value=0,F.field.value=Me.texture}function xe(Me=0,Xe){if(l||c)return;if(p=Me,g=Xe?{...Xe,samples:Xe.samples.map(ut=>({...ut}))}:void 0,F.pickMode.value=0,ee&&X!=="2d"){const ut=Q(),st=s.layers.some(H=>H.visible&&H.opacity>0&&H1(H.surface.kind));ut.selectGeometry(Ne.geometry,X,st),ut.updateFields(s,(H,T)=>{ce(H),Pe(T)}),Te();return}let ht=0;v.setRenderTarget(x[0]);const q=s.background?Af(s.background):new Ot(0,0,0,0);v.setClearColor(new qt(q.x,q.y,q.z),q.w),v.clear(),E.material=B;for(const ut of s.layers)!ut.visible||ut.opacity===0||(P(ut,Me,Xe),ut.surface.kind==="tiles"&&Pe(),F.previous.value=x[ht].texture,ht=1-ht,v.setRenderTarget(x[ht]),v.render(I,z));G=x[ht],Te()}function we(Me,Xe,ht,q){if(l||c||![Me,Xe].every(Number.isFinite)||Me<0||Me>1||Xe<0||Xe>1)return null;const ut=g,st=p;let T=s.background?Af(s.background).toArray():[0,0,0,0],$=null;const se=new Uint8Array(A*4),be=new DataView(se.buffer),Ie=ye=>be.getFloat32(ye*4,!0),Fe=ye=>Array.from(se.subarray(ye*4,ye*4+4),Ae=>Ae/255);if(q&&!(K!=null&&K.beginPick(q)))return null;try{for(const ye of s.layers){if(!ye.visible||ye.opacity===0)continue;if(F.pickMode.value=0,P(ye,st,ut),q&&K){if(!K.bindPickField(ye.id))continue;E.material=K.pickMaterial}else ye.surface.kind==="tiles"&&Pe(),E.material=B;F.pickUV.value.set(Me,Xe),F.pickMode.value=1,v.setRenderTarget(S),v.render(I,z),v.readRenderTargetPixels(S,0,0,A,1,se);const Ae=Fe(0);if(T=oN(T,Ae,ye.opacity,ye.blend),Ae[3]>0&&(!ht.layerId||ht.layerId===ye.id)){const Ge=bf([...Ae.slice(0,3),Ae[3]*ye.opacity]);if($={layerId:ye.id,color:bf(T),layerColor:Ge,position:q?{x:Ie(24),y:Ie(25)}:{x:Me,y:Xe}},q&&K){const Qe=new Ot(Ie(1),Ie(2),Ie(3),Ie(4));K.rememberHit(ye.id,Qe),Qe.w>0&&($.mark=ye.surface.kind==="halftone"?"circle":"rectangle")}else Ie(3)>0&&($.bounds={x:Ie(1),y:Ie(2),width:Ie(3),height:Ie(4)},$.mark=ye.surface.kind==="halftone"?"circle":"rectangle");if(ye.kind==="mesh"){const Qe=ye.points.map((He,qe)=>({pointId:He.id,weight:Ie(8+qe)})),Ve=Qe.reduce((He,qe)=>He+qe.weight,0);$.mesh={position:{x:Ie(5),y:Ie(6)},color:bf(Fe(7)),contributors:Qe.filter(He=>He.weight>0).map(He=>({pointId:He.pointId,weight:He.weight/Ve})).sort((He,qe)=>qe.weight-He.weight)}}}}return $&&($.color=bf(T)),$}finally{F.pickMode.value=0,q?Te():xe(st,ut)}}function ct(Me,Xe,ht={}){return we(Me,Xe,ht)}function ot(Me,Xe){return ne.updateMatrixWorld(),Ne.updateMatrixWorld(),Le.setFromCamera(new pt(Me*2-1,1-Xe*2),ne),Le}function gt(Me,Xe){if(X==="2d")return{x:Me,y:Xe};if(X==="custom"&&!N)return null;const ht=ot(Me,Xe);if(ee&&K){const H=K.intersect(ht);return H?K.texturePosition(H):null}const q=ht.intersectObject(Ne)[0];if(!(q!=null&&q.uv)||!q.face)return null;if(X==="custom"&&L){const H=Ne.worldToLocal(q.point).sub(L.center).multiply(L.inverseHalfSize),T=XS(H,q.uv,le.uniforms.projection.value);return{x:T.x,y:1-T.y}}const ut=Ne.geometry.getAttribute("wrapMode").getX(q.face.a),st=kS(q.uv.x,q.uv.y,ut);return{x:st.x,y:1-st.y}}function xt(Me,Xe,ht={}){if(l||c||![Me,Xe].every(ut=>ut>=0&&ut<=1))return null;if(X!=="2d"&&ee&&K){const ut=K.intersect(ot(Me,Xe));return ut?we(Me,Xe,ht,ut):null}const q=gt(Me,Xe);return q?ct(q.x,q.y,ht):null}function lt(Me,Xe){f=Math.max(1,Math.min(m,Math.round(Me))),h=Math.max(1,Math.min(m,Math.round(Xe))),!(a.width===f&&a.height===h)&&(v.setSize(f,h,!1),x.forEach(ht=>ht.setSize(f,h)))}const rt=Me=>{var Xe;Me.preventDefault(),c=!0,(Xe=i.onError)==null||Xe.call(i,"Graphics were interrupted. Your project is safe; waiting for recovery.")},Nt=()=>{var Me;c=!1,x.forEach(Xe=>Xe.setSize(f,h)),M.needsUpdate=!0,xe(p,g),(Me=i.onRestored)==null||Me.call(i)};return a.addEventListener("webglcontextlost",rt),a.addEventListener("webglcontextrestored",Nt),{canvas:a,maxSize:m,update(Me){s=Of(Me)},resize:lt,render:xe,sample:ct,sampleObject:xt,texturePosition:gt,whenSurfaceReady:()=>(K==null?void 0:K.whenReady())??Promise.resolve(),setSurfacePrint(Me){Me!==ee&&(K==null||K.highlight(!1),ee=Me,Me||K==null||K.suspend(),X!=="2d"&&xe(p,g))},setTextureDetail(Me){le.uniforms.detailStrength.value=dS.clamp(Me,0,1),X==="custom"&&Te()},setImportedObject(Me,Xe="smooth"){(N==null?void 0:N.geometry)!==(Me==null?void 0:Me.geometry)&&(K==null||K.forgetImported(Me==null?void 0:Me.geometry),L=Me?VS(Me.geometry):null),N=Me,Y=Xe,X==="custom"&&(Be(),T1(le.uniforms,Me==null?void 0:Me.detail),xe(p,g))},setView(Me){if(X=Me,Me==="2d"?K==null||K.suspend():K==null||K.highlight(!1),T1(le.uniforms,Me==="custom"?N==null?void 0:N.detail:void 0),ue.enabled=Me!=="2d",a.style.touchAction=Me==="2d"?V:"none",Me==="custom")Be();else if(Me!=="2d"){le.uniforms.projection.value=Os.Primitive;let Xe=Z.get(Me);Xe||(Xe=dN(Me),Z.set(Me,Xe)),Ne.geometry=Xe}xe(p,g)},setLighting(Me){le.uniforms.lit.value=Me?1:0,Te()},resetCamera(){ne.position.set(2.4,1.5,3.7),ne.lookAt(0,0,0),ue.target.set(0,0,0),ue.update(),Te()},setHighlight(Me,Xe){K==null||K.highlight(!!Xe),le.uniforms.circle.value=Xe==="circle"?1:0,le.uniforms.selection.value.set((Me==null?void 0:Me.x)??-1,(Me==null?void 0:Me.y)??-1,(Me==null?void 0:Me.width)??0,(Me==null?void 0:Me.height)??0),Te()},get lost(){return c},readPixels(){const Me=new Uint8Array(f*h*4);return v.getContext().readPixels(0,0,f,h,v.getContext().RGBA,v.getContext().UNSIGNED_BYTE,Me),Me},dispose(){l||(l=!0,a.removeEventListener("webglcontextlost",rt),a.removeEventListener("webglcontextrestored",Nt),x.forEach(Me=>Me.dispose()),b.dispose(),K==null||K.dispose(),S.dispose(),ue.removeEventListener("change",Te),ue.dispose(),a.style.touchAction=V,Z.forEach(Me=>Me.dispose()),Ne.geometry=j,N=null,L=null,j.dispose(),le.dispose(),M.dispose(),O.dispose(),B.dispose(),R.dispose(),v.dispose(),v.forceContextLoss())}}}function on({label:a,value:e,min:i=0,max:s=1,step:l=.01,onChange:c,begin:f,end:h,cancel:p}){const[g,v]=Oe.useState(null);return w.jsxs("label",{className:"range",children:[w.jsx("span",{children:a}),w.jsx("input",{"aria-label":`${a} value`,type:"number",min:i,max:s,step:l,value:g??Number(e.toFixed(3)),onFocus:()=>{v(String(Number(e.toFixed(3)))),f()},onChange:m=>{const _=m.target.value,x=m.target.valueAsNumber;v(_),Number.isFinite(x)&&x>=i&&x<=s&&c(x)},onBlur:m=>{const _=m.target.valueAsNumber;g!==null&&Number.isFinite(_)&&(_<i||_>s)&&c(Math.max(i,Math.min(s,_))),v(null),h()},onKeyDown:m=>{m.key==="Enter"&&m.currentTarget.blur(),m.key==="Escape"&&(m.stopPropagation(),p(),v(null),m.currentTarget.value="",m.currentTarget.blur())}}),w.jsx("input",{"aria-label":a,type:"range",min:i,max:s,step:l,value:e,onPointerDown:f,onPointerUp:h,onPointerCancel:p,onKeyDown:f,onKeyUp:h,onChange:m=>c(Number(m.target.value))})]})}function A1({value:a,label:e,onChange:i,begin:s,end:l}){const[c,f]=Oe.useState(a);return Oe.useEffect(()=>f(a),[a]),w.jsxs("div",{className:"color-input",children:[w.jsx("label",{title:e,style:{background:a},children:w.jsx("input",{"aria-label":e,type:"color",value:a,onFocus:s,onBlur:l,onChange:h=>i(h.target.value)})}),w.jsx("input",{"aria-label":`${e} hex`,value:c.toUpperCase(),maxLength:7,onFocus:s,onBlur:()=>{f(a),l()},onChange:h=>{f(h.target.value),/^#[a-f\d]{6}$/i.test(h.target.value)&&i(h.target.value)}})]})}function ac({title:a,children:e,detailsRef:i,defaultOpen:s=!0}){return w.jsxs("details",{ref:i,className:"section",open:s,children:[w.jsxs("summary",{children:[a,w.jsx("span",{children:"⌄"})]}),w.jsx("div",{className:"section-content",children:e})]})}const uc=.01,fc=2,dc=(a,e,i)=>Math.max(e,Math.min(i,a));function u0(a,e,i,s){if(!s)return{[e]:dc(i,uc,fc)};const l=uc/Math.min(a.radius,a.radiusY),c=fc/Math.max(a.radius,a.radiusY),f=dc(i/a[e],l,c);return{radius:dc(a.radius*f,uc,fc),radiusY:dc(a.radiusY*f,uc,fc)}}function LN({point:a,linked:e,setLinked:i,onChange:s,...l}){return w.jsxs(w.Fragment,{children:[w.jsxs("label",{className:"check-row link-spreads",children:[w.jsx("input",{type:"checkbox",checked:e,onChange:c=>i(c.target.checked)}),"Link X and Y spread"]}),["radius","radiusY"].map(c=>w.jsx(on,{label:c==="radius"?"X spread":"Y spread",min:uc,max:fc,value:a[c],...l,onChange:f=>s(u0(a,c,f,e))},c)),w.jsx(on,{label:"Rotation (°)",min:-180,max:180,step:1,value:a.rotation,...l,onChange:c=>s({rotation:c})}),w.jsx(on,{label:"Edge softness",value:(6-a.falloff)/5.7,...l,onChange:c=>s({falloff:dc(6-c*5.7,.3,6)})}),w.jsx(on,{label:"Influence",min:.1,max:8,step:.05,value:a.influence,...l,onChange:c=>s({influence:c})})]})}const ON=a=>a*180/Math.PI,w1=a=>(a+540)%360-180,C1={radius:"Resize X spread",radiusY:"Resize Y spread",rotation:"Rotate point footprint"};function fm(a,e,i,s,l){const c=Math.cos(s),f=Math.sin(s),h=e.x*i,p=e.y;function g(b,A){const M=Math.abs(b)<1e-4?1/0:((b>0?i-.025:.025)-h)/b,F=Math.abs(A)<1e-4?1/0:((A>0?1-.025:.025)-p)/A;return Math.max(0,Math.min(M,F))}const v=g(c,f),m=g(-c,-f),_=v>=l||v>=m?1:-1,x=Math.max(.001,Math.min(l,_>0?v:m));return{key:a,ux:c*_,uy:f*_,distance:x,x:h+c*_*x,y:p+f*_*x}}function PN({point:a,aspect:e,linked:i,onChange:s,begin:l,end:c,cancel:f}){const h=Oe.useRef(null),p=Oe.useRef(null),g=a.rotation*Math.PI/180,v=a.x*e,m=[fm("radius",a,e,g,Math.max(.065,a.radius)),fm("radiusY",a,e,g+Math.PI/2,Math.max(.065,a.radiusY)),fm("rotation",a,e,g-Math.PI/4,.115)];function _(b){const A=h.current.getBoundingClientRect();return{x:(b.clientX-A.left)/A.width*e,y:(b.clientY-A.top)/A.height}}function x(b){const A=p.current;if(!A||b.pointerId!==A.id)return;b.stopPropagation();const S=_(b);if(A.grip.key==="rotation"){const M=A.point.x*e,F=A.point.y,B=Math.atan2(S.y-F,S.x-M)-Math.atan2(A.start.y-F,A.start.x-M);s({rotation:w1(A.point.rotation+ON(B))})}else{const M=(S.x-A.start.x)*A.grip.ux+(S.y-A.start.y)*A.grip.uy;s(u0(A.point,A.grip.key,A.point[A.grip.key]*(1+M/A.grip.distance),i))}}return w.jsxs("div",{className:"point-footprint",ref:h,children:[w.jsxs("svg",{viewBox:`0 0 ${e} 1`,preserveAspectRatio:"none","aria-hidden":"true",children:[w.jsx("ellipse",{cx:v,cy:a.y,rx:a.radius,ry:a.radiusY,transform:`rotate(${a.rotation} ${v} ${a.y})`}),m.map(b=>w.jsx("line",{x1:v,y1:a.y,x2:b.x,y2:b.y},b.key))]}),m.map(b=>w.jsx("button",{"aria-label":C1[b.key],title:C1[b.key],className:`footprint-grip ${b.key}`,style:{left:`${b.x/e*100}%`,top:`${b.y*100}%`},onPointerDown:A=>{A.button!==0||p.current||(A.stopPropagation(),A.currentTarget.setPointerCapture(A.pointerId),p.current={id:A.pointerId,grip:b,point:a,start:_(A)},l())},onPointerMove:x,onPointerUp:A=>{var S;((S=p.current)==null?void 0:S.id)===A.pointerId&&(A.stopPropagation(),p.current=null,c())},onPointerCancel:()=>{p.current&&f(),p.current=null},onKeyDown:A=>{if(A.key==="Escape"&&p.current){A.stopPropagation(),p.current=null,f();return}if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(A.key))return;A.preventDefault(),A.stopPropagation();const M=(["ArrowUp","ArrowRight"].includes(A.key)?1:-1)*(A.shiftKey?5:1);l(),b.key==="rotation"?s({rotation:w1(a.rotation+M)}):s(u0(a,b.key,a[b.key]+M*.01,i)),c()},children:b.key==="rotation"?w.jsx(AT,{size:12}):b.key==="radius"?"X":"Y"},b.key))]})}function zN(a){var j;const e=Oe.useRef(null),i=Oe.useRef(null),s=Oe.useRef(a),l=Oe.useRef(0),c=Oe.useRef(null),f=Oe.useRef([]),h=Oe.useRef(null),p=Oe.useRef([]),g=Oe.useRef(null),v=Oe.useRef(null),m=Oe.useRef(!1),_=Oe.useRef(void 0),[x,b]=Oe.useState({x:.5,y:.5}),[A,S]=Oe.useState(0),[M,F]=Oe.useState(1),[B,R]=Oe.useState(null);s.current=a;const I=()=>performance.now()/1e3;Oe.useLayoutEffect(()=>{let N;try{N=z0(e.current,s.current.document,{onError:s.current.onError,onRestored:()=>s.current.onError("")})}catch(Pe){s.current.onError(`Could not initialize WebGL2: ${String(Pe)}`);return}c.current=N,a.handle.current.renderer=N;let L=0,Y=0,ee=0,K=0,le=0,Ne=1,Be=!0;const V=()=>{const Pe=i.current.getBoundingClientRect(),xe=Math.min(devicePixelRatio,1.75)*Ne;N.resize(Pe.width*xe,Pe.height*xe),N.render(l.current,m.current?_.current:s.current.handle.current.input)},ue=new ResizeObserver(V);ue.observe(i.current);const Le=new IntersectionObserver(Pe=>{Be=Pe[0].isIntersecting,Y=0});Le.observe(i.current);const Q=()=>{Y=0},ce=Pe=>{Pe.key==="Escape"&&(g.current=null,h.current=null)};document.addEventListener("visibilitychange",Q),window.addEventListener("keydown",ce);function Te(Pe){const xe=Y?Math.min((Pe-Y)/1e3,.1):0;Y=Pe;const we=s.current;if(Be&&!document.hidden){!m.current&&(we.playing||we.recording)&&(l.current+=xe),we.recording&&l.current>=we.document.duration&&(we.recordDone(p.current),l.current=0),f.current=f.current.filter(ot=>I()-ot.time<3);const ct=m.current?_.current:{layerId:we.selected,samples:f.current,time:I()};if(!m.current&&(we.playing||we.recording||f.current.length)&&(N.render(l.current,ct),we.handle.current.time=l.current,we.handle.current.input=ct),Pe-ee>90&&(we.onTime(l.current%we.document.duration),ee=Pe),xe>0&&(K++,le+=xe),le>=2){const ot=Math.round(K/le);S(ot),ot<28&&Ne>.5&&(Ne=Math.max(.5,Ne-.15),F(Ne),V()),K=0,le=0}}L=requestAnimationFrame(Te)}return V(),L=requestAnimationFrame(Te),()=>{cancelAnimationFrame(L),ue.disconnect(),Le.disconnect(),document.removeEventListener("visibilitychange",Q),window.removeEventListener("keydown",ce),N.dispose(),c.current=null,a.handle.current.renderer=null}},[]),Oe.useEffect(()=>{var L,Y;const N=m.current?_.current:void 0;m.current||(f.current=[]),(L=c.current)==null||L.update(a.document),(Y=c.current)==null||Y.render(l.current,N),a.handle.current.input=N,a.handle.current.time=l.current},[a.document]),Oe.useEffect(()=>{var N;l.current=a.time,a.handle.current.time=a.time,a.handle.current.input=void 0,_.current=void 0,m.current=!1,f.current=[],(N=c.current)==null||N.render(l.current)},[a.seekRevision]),Oe.useEffect(()=>{a.recording&&(l.current=0,f.current=[],p.current=[],a.handle.current.recorded=p.current,h.current=null)},[a.recordRevision]),Oe.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setImportedObject(a.model,a.mapping)},[a.model,a.mapping]),Oe.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setSurfacePrint(a.surfacePrint)},[a.surfacePrint]),Oe.useLayoutEffect(()=>{var N;(N=c.current)==null||N.setView(a.view)},[a.view]),Oe.useEffect(()=>{var N;(N=c.current)==null||N.setLighting(a.lit)},[a.lit]),Oe.useEffect(()=>{var N;(N=c.current)==null||N.setTextureDetail(a.textureDetail)},[a.textureDetail]),Oe.useEffect(()=>{var L;const N=a.fullscreen?null:a.inspection;(L=c.current)==null||L.setHighlight(N==null?void 0:N.bounds,N==null?void 0:N.mark)},[a.fullscreen,a.inspection]),Oe.useEffect(()=>{a.playing&&(m.current=!1,f.current=[])},[a.playing]);function z(N){if(s.current.recording)return;const L=c.current,Y=L==null?void 0:L.sampleObject(N.x,N.y);if(!Y){a.onInspect(null);return}_.current=a.handle.current.input?En(a.handle.current.input):void 0,m.current=!0,b(N),a.onInspect(Y)}const O=a.document.layers.find(N=>N.id===a.selected),E=(O==null?void 0:O.points.find(N=>N.id===a.point))??(O==null?void 0:O.points[0]);function P(N){const L=i.current.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(N.clientX-L.left)/L.width)),y:Math.max(0,Math.min(1,(N.clientY-L.top)/L.height))}}function X(N,L){if(!s.current.recording)return;const Y=P(N),ee=Math.min(1,l.current/s.current.document.duration),K=p.current;K.length>=3600||L&&K.length&&ee-K.at(-1).t<1/1800||(K.push({...Y,t:ee,pressure:N.pressure||.5,active:L}),a.handle.current.recorded=K)}function G(N,L){if(a.fullscreen||N.button!==0||!O||(v.current={x:N.clientX,y:N.clientY,moved:!1},a.view!=="2d"||a.tool==="inspect")||O.locked||!O.visible)return;N.currentTarget.setPointerCapture(N.pointerId);const Y=P(N);a.tool==="edit"&&L?(g.current=L,a.setPoint(L),a.begin()):a.tool==="interact"&&(h.current=Y,X(N,!0))}function J(N){var Y;if(a.fullscreen||!O)return;const L=P(N);if(R(L),v.current&&Math.hypot(N.clientX-v.current.x,N.clientY-v.current.y)>5&&(v.current.moved=!0),!(a.view!=="2d"||a.tool==="inspect"))if(g.current){const ee=En(a.document),K=ee.layers.find(Ne=>Ne.id===a.selected),le=g.current;if(le==="start")K.start=L;else if(le==="end")K.end=L;else if(le==="center")K.center=L;else if(le==="radiusX")K.radius.x=Math.max(.01,Math.abs(L.x-K.center.x));else if(le==="radiusY")K.radius.y=Math.max(.01,Math.abs(L.y-K.center.y));else{const Ne=K.points.find(Be=>Be.id===le);Ne&&Object.assign(Ne,L)}a.change(ee)}else h.current&&N.buttons&&a.tool==="interact"&&((Y=v.current)!=null&&Y.moved)&&(m.current&&(m.current=!1,f.current=[],a.onInspect(null)),f.current.push({...L,dx:L.x-h.current.x,dy:L.y-h.current.y,pressure:N.pressure||.5,time:I()}),f.current=f.current.slice(-32),h.current=L,X(N,!0))}function ne(N){const L=v.current&&!v.current.moved;v.current=null,L&&!a.recording&&(a.view!=="2d"||a.tool!=="edit")&&z(P(N)),g.current&&(g.current=null,a.end()),h.current&&X(N,!1),h.current=null}const Z=O?O.kind==="mesh"?O.points.map(N=>({id:N.id,x:N.x,y:N.y,color:N.color,label:"Color point"})):O.kind==="linear"?[{id:"start",...O.start,color:O.stops[0].color,label:"Start"},{id:"end",...O.end,color:O.stops.at(-1).color,label:"End"}]:[{id:"center",...O.center,color:O.stops[0].color,label:"Center"},{id:"radiusX",x:O.center.x+O.radius.x,y:O.center.y,color:"#fff",label:"Horizontal radius"},{id:"radiusY",x:O.center.x,y:O.center.y+O.radius.y,color:"#fff",label:"Vertical radius"}]:[];return w.jsxs(w.Fragment,{children:[w.jsx("div",{className:"artboard-slot",children:w.jsxs("div",{className:`artboard ${a.tool} ${a.recording?"is-recording":""}`,style:{aspectRatio:a.document.aspect},ref:i,onPointerDown:N=>G(N),onPointerMove:J,onPointerUp:ne,onPointerCancel:N=>{X(N,!1),g.current&&a.cancel(),g.current=null,h.current=null,v.current=null},onPointerLeave:()=>R(null),children:[w.jsx("canvas",{ref:e,"aria-label":"Interactive gradient canvas",tabIndex:O&&!a.fullscreen?0:-1,onKeyDown:N=>{if(a.fullscreen||a.recording||!O)return;const L={...x},Y=N.shiftKey?.05:.01;N.key.startsWith("Arrow")&&(N.preventDefault(),N.stopPropagation(),N.key==="ArrowLeft"&&(L.x-=Y),N.key==="ArrowRight"&&(L.x+=Y),N.key==="ArrowUp"&&(L.y-=Y),N.key==="ArrowDown"&&(L.y+=Y),L.x=Math.max(0,Math.min(1,L.x)),L.y=Math.max(0,Math.min(1,L.y)),b(L)),N.key==="Enter"&&(N.preventDefault(),z(L))}}),!a.fullscreen&&w.jsxs(w.Fragment,{children:[!O&&w.jsx("div",{className:"empty-artboard",children:w.jsxs("div",{className:"first-layer",children:[w.jsx("h2",{children:"Add your first layer"}),w.jsx("div",{role:"group","aria-label":"Gradient type",children:["mesh","linear","radial"].map(N=>w.jsxs("button",{onClick:()=>a.addLayer(N),children:["Add ",N]},N))})]})}),O&&a.tool==="inspect"&&w.jsx("div",{className:"inspect-crosshair",style:{left:`${x.x*100}%`,top:`${x.y*100}%`},children:"+"}),a.view==="2d"&&((j=a.inspection)==null?void 0:j.bounds)&&w.jsx("div",{className:`swatch-highlight ${a.inspection.mark==="circle"?"is-circle":""}`,style:{left:`${a.inspection.bounds.x*100}%`,top:`${a.inspection.bounds.y*100}%`,width:`${a.inspection.bounds.width*100}%`,height:`${a.inspection.bounds.height*100}%`}}),a.view==="2d"&&a.tool==="edit"&&(O==null?void 0:O.visible)&&!O.locked&&w.jsxs("div",{className:"handle-overlay",children:[O.kind==="mesh"&&E&&w.jsx(PN,{point:E,aspect:a.document.aspect,linked:a.linkedAxes,onChange:a.editPoint,begin:a.begin,end:a.end,cancel:a.cancel},E.id),O.kind==="linear"&&w.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none",children:w.jsx("line",{x1:O.start.x*100,y1:O.start.y*100,x2:O.end.x*100,y2:O.end.y*100})}),Z.map((N,L)=>w.jsx("button",{"aria-label":`${N.label} ${L+1}`,className:`point-handle ${a.point===N.id?"selected":""}`,style:{left:`${N.x*100}%`,top:`${N.y*100}%`,background:N.color},onFocus:()=>a.setPoint(N.id),onPointerDown:Y=>{Y.stopPropagation(),G(Y,N.id)},onKeyDown:Y=>{if(Y.key==="Escape"){g.current=null,a.cancel();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(Y.key))return;Y.preventDefault();const ee=En(a.document),K=ee.layers.find(V=>V.id===a.selected);let Ne=K.points.find(V=>V.id===N.id)??(N.id==="start"?K.start:N.id==="end"?K.end:N.id==="center"?K.center:K.radius);a.begin();const Be=Y.shiftKey?.05:.01;Y.key==="ArrowLeft"&&(Ne.x-=Be),Y.key==="ArrowRight"&&(Ne.x+=Be),Y.key==="ArrowUp"&&(Ne.y-=Be),Y.key==="ArrowDown"&&(Ne.y+=Be),Ne.x=Math.max(Ne===K.radius?.01:0,Math.min(1,Ne.x)),Ne.y=Math.max(Ne===K.radius?.01:0,Math.min(1,Ne.y)),a.change(ee),a.end()},children:w.jsx("span",{children:L+1})},N.id))]}),a.view==="2d"&&a.tool==="interact"&&B&&O&&!O.locked&&w.jsx("div",{className:"brush-cursor",style:{left:`${B.x*100}%`,top:`${B.y*100}%`,width:`${O.interaction.radius*100/a.document.aspect}%`,aspectRatio:1}}),a.recording&&w.jsxs("div",{className:"record-badge",children:[w.jsx("i",{})," Recording gesture"]})]})]})}),O&&!a.fullscreen&&w.jsxs("div",{className:"canvas-meta",children:[w.jsxs("span",{children:[a.view!=="2d"?"Drag to orbit · Click to inspect":a.tool==="inspect"?"Click a color · Arrow keys move crosshair · Enter inspects":a.tool==="interact"?"Drag to stir · Click to inspect":"Drag a handle to shape the gradient",O.locked?" · Layer locked":""]}),w.jsxs("span",{children:[A?`${A} fps`:"WebGL2",M<1?" · Adaptive quality":""]})]})]})}const IN=`<!doctype html>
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
`,FN=`import { useEffect, useRef } from "react";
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
`;var vi=Uint8Array,Gi=Uint16Array,I0=Int32Array,F0=new vi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),B0=new vi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),R1=new vi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),QS=function(a,e){for(var i=new Gi(31),s=0;s<31;++s)i[s]=e+=1<<a[s-1];for(var l=new I0(i[30]),s=1;s<30;++s)for(var c=i[s];c<i[s+1];++c)l[c]=c-i[s]<<5|s;return{b:i,r:l}},JS=QS(F0,2),BN=JS.b,f0=JS.r;BN[28]=258,f0[258]=28;var HN=QS(B0,0),D1=HN.r,d0=new Gi(32768);for(var dn=0;dn<32768;++dn){var Zr=(dn&43690)>>1|(dn&21845)<<1;Zr=(Zr&52428)>>2|(Zr&13107)<<2,Zr=(Zr&61680)>>4|(Zr&3855)<<4,d0[dn]=((Zr&65280)>>8|(Zr&255)<<8)>>1}var gc=(function(a,e,i){for(var s=a.length,l=0,c=new Gi(e);l<s;++l)a[l]&&++c[a[l]-1];var f=new Gi(e);for(l=1;l<e;++l)f[l]=f[l-1]+c[l-1]<<1;var h;if(i){h=new Gi(1<<e);var p=15-e;for(l=0;l<s;++l)if(a[l])for(var g=l<<4|a[l],v=e-a[l],m=f[a[l]-1]++<<v,_=m|(1<<v)-1;m<=_;++m)h[d0[m]>>p]=g}else for(h=new Gi(s),l=0;l<s;++l)a[l]&&(h[l]=d0[f[a[l]-1]++]>>15-a[l]);return h}),ks=new vi(288);for(var dn=0;dn<144;++dn)ks[dn]=8;for(var dn=144;dn<256;++dn)ks[dn]=9;for(var dn=256;dn<280;++dn)ks[dn]=7;for(var dn=280;dn<288;++dn)ks[dn]=8;var Xf=new vi(32);for(var dn=0;dn<32;++dn)Xf[dn]=5;var kN=gc(ks,9,0),GN=gc(Xf,5,0),$S=function(a){return(a+7)/8|0},eM=function(a,e,i){return(i==null||i>a.length)&&(i=a.length),new vi(a.subarray(e,i))},VN=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Kf=function(a,e,i){var s=new Error(e||VN[a]);if(s.code=a,Error.captureStackTrace&&Error.captureStackTrace(s,Kf),!i)throw s;return s},or=function(a,e,i){i<<=e&7;var s=e/8|0;a[s]|=i,a[s+1]|=i>>8},rc=function(a,e,i){i<<=e&7;var s=e/8|0;a[s]|=i,a[s+1]|=i>>8,a[s+2]|=i>>16},dm=function(a,e){for(var i=[],s=0;s<a.length;++s)a[s]&&i.push({s,f:a[s]});var l=i.length,c=i.slice();if(!l)return{t:nM,l:0};if(l==1){var f=new vi(i[0].s+1);return f[i[0].s]=1,{t:f,l:1}}i.sort(function(I,z){return I.f-z.f}),i.push({s:-1,f:25001});var h=i[0],p=i[1],g=0,v=1,m=2;for(i[0]={s:-1,f:h.f+p.f,l:h,r:p};v!=l-1;)h=i[i[g].f<i[m].f?g++:m++],p=i[g!=v&&i[g].f<i[m].f?g++:m++],i[v++]={s:-1,f:h.f+p.f,l:h,r:p};for(var _=c[0].s,s=1;s<l;++s)c[s].s>_&&(_=c[s].s);var x=new Gi(_+1),b=h0(i[v-1],x,0);if(b>e){var s=0,A=0,S=b-e,M=1<<S;for(c.sort(function(z,O){return x[O.s]-x[z.s]||z.f-O.f});s<l;++s){var F=c[s].s;if(x[F]>e)A+=M-(1<<b-x[F]),x[F]=e;else break}for(A>>=S;A>0;){var B=c[s].s;x[B]<e?A-=1<<e-x[B]++-1:++s}for(;s>=0&&A;--s){var R=c[s].s;x[R]==e&&(--x[R],++A)}b=e}return{t:new vi(x),l:b}},h0=function(a,e,i){return a.s==-1?Math.max(h0(a.l,e,i+1),h0(a.r,e,i+1)):e[a.s]=i},N1=function(a){for(var e=a.length;e&&!a[--e];);for(var i=new Gi(++e),s=0,l=a[0],c=1,f=function(p){i[s++]=p},h=1;h<=e;++h)if(a[h]==l&&h!=e)++c;else{if(!l&&c>2){for(;c>138;c-=138)f(32754);c>2&&(f(c>10?c-11<<5|28690:c-3<<5|12305),c=0)}else if(c>3){for(f(l),--c;c>6;c-=6)f(8304);c>2&&(f(c-3<<5|8208),c=0)}for(;c--;)f(l);c=1,l=a[h]}return{c:i.subarray(0,s),n:e}},sc=function(a,e){for(var i=0,s=0;s<e.length;++s)i+=a[s]*e[s];return i},tM=function(a,e,i){var s=i.length,l=$S(e+2);a[l]=s&255,a[l+1]=s>>8,a[l+2]=a[l]^255,a[l+3]=a[l+1]^255;for(var c=0;c<s;++c)a[l+c+4]=i[c];return(l+4+s)*8},U1=function(a,e,i,s,l,c,f,h,p,g,v){or(e,v++,i),++l[256];for(var m=dm(l,15),_=m.t,x=m.l,b=dm(c,15),A=b.t,S=b.l,M=N1(_),F=M.c,B=M.n,R=N1(A),I=R.c,z=R.n,O=new Gi(19),E=0;E<F.length;++E)++O[F[E]&31];for(var E=0;E<I.length;++E)++O[I[E]&31];for(var P=dm(O,7),X=P.t,G=P.l,J=19;J>4&&!X[R1[J-1]];--J);var ne=g+5<<3,Z=sc(l,ks)+sc(c,Xf)+f,j=sc(l,_)+sc(c,A)+f+14+3*J+sc(O,X)+2*O[16]+3*O[17]+7*O[18];if(p>=0&&ne<=Z&&ne<=j)return tM(e,v,a.subarray(p,p+g));var N,L,Y,ee;if(or(e,v,1+(j<Z)),v+=2,j<Z){N=gc(_,x,0),L=_,Y=gc(A,S,0),ee=A;var K=gc(X,G,0);or(e,v,B-257),or(e,v+5,z-1),or(e,v+10,J-4),v+=14;for(var E=0;E<J;++E)or(e,v+3*E,X[R1[E]]);v+=3*J;for(var le=[F,I],Ne=0;Ne<2;++Ne)for(var Be=le[Ne],E=0;E<Be.length;++E){var V=Be[E]&31;or(e,v,K[V]),v+=X[V],V>15&&(or(e,v,Be[E]>>5&127),v+=Be[E]>>12)}}else N=kN,L=ks,Y=GN,ee=Xf;for(var E=0;E<h;++E){var ue=s[E];if(ue>255){var V=ue>>18&31;rc(e,v,N[V+257]),v+=L[V+257],V>7&&(or(e,v,ue>>23&31),v+=F0[V]);var Le=ue&31;rc(e,v,Y[Le]),v+=ee[Le],Le>3&&(rc(e,v,ue>>5&8191),v+=B0[Le])}else rc(e,v,N[ue]),v+=L[ue]}return rc(e,v,N[256]),v+L[256]},XN=new I0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),nM=new vi(0),jN=function(a,e,i,s,l,c){var f=c.z||a.length,h=new vi(s+f+5*(1+Math.ceil(f/7e3))+l),p=h.subarray(s,h.length-l),g=c.l,v=(c.r||0)&7;if(e){v&&(p[0]=c.r>>3);for(var m=XN[e-1],_=m>>13,x=m&8191,b=(1<<i)-1,A=c.p||new Gi(32768),S=c.h||new Gi(b+1),M=Math.ceil(i/3),F=2*M,B=function(ot){return(a[ot]^a[ot+1]<<M^a[ot+2]<<F)&b},R=new I0(25e3),I=new Gi(288),z=new Gi(32),O=0,E=0,P=c.i||0,X=0,G=c.w||0,J=0;P+2<f;++P){var ne=B(P),Z=P&32767,j=S[ne];if(A[Z]=j,S[ne]=Z,G<=P){var N=f-P;if((O>7e3||X>24576)&&(N>423||!g)){v=U1(a,p,0,R,I,z,E,X,J,P-J,v),X=O=E=0,J=P;for(var L=0;L<286;++L)I[L]=0;for(var L=0;L<30;++L)z[L]=0}var Y=2,ee=0,K=x,le=Z-j&32767;if(N>2&&ne==B(P-le))for(var Ne=Math.min(_,N)-1,Be=Math.min(32767,P),V=Math.min(258,N);le<=Be&&--K&&Z!=j;){if(a[P+Y]==a[P+Y-le]){for(var ue=0;ue<V&&a[P+ue]==a[P+ue-le];++ue);if(ue>Y){if(Y=ue,ee=le,ue>Ne)break;for(var Le=Math.min(le,ue-2),Q=0,L=0;L<Le;++L){var ce=P-le+L&32767,Te=A[ce],Pe=ce-Te&32767;Pe>Q&&(Q=Pe,j=ce)}}}Z=j,j=A[Z],le+=Z-j&32767}if(ee){R[X++]=268435456|f0[Y]<<18|D1[ee];var xe=f0[Y]&31,we=D1[ee]&31;E+=F0[xe]+B0[we],++I[257+xe],++z[we],G=P+Y,++O}else R[X++]=a[P],++I[a[P]]}}for(P=Math.max(P,G);P<f;++P)R[X++]=a[P],++I[a[P]];v=U1(a,p,g,R,I,z,E,X,J,P-J,v),g||(c.r=v&7|p[v/8|0]<<3,v-=7,c.h=S,c.p=A,c.i=P,c.w=G)}else{for(var P=c.w||0;P<f+g;P+=65535){var ct=P+65535;ct>=f&&(p[v/8|0]=g,ct=f),v=tM(p,v+1,a.subarray(P,ct))}c.i=f}return eM(h,0,s+$S(v)+l)},YN=(function(){for(var a=new Int32Array(256),e=0;e<256;++e){for(var i=e,s=9;--s;)i=(i&1&&-306674912)^i>>>1;a[e]=i}return a})(),qN=function(){var a=-1;return{p:function(e){for(var i=a,s=0;s<e.length;++s)i=YN[i&255^e[s]]^i>>>8;a=i},d:function(){return~a}}},WN=function(a,e,i,s,l){if(!l&&(l={l:1},e.dictionary)){var c=e.dictionary.subarray(-32768),f=new vi(c.length+a.length);f.set(c),f.set(a,c.length),a=f,l.w=c.length}return jN(a,e.level==null?6:e.level,e.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(a.length)))*1.5):20:12+e.mem,i,s,l)},iM=function(a,e){var i={};for(var s in a)i[s]=a[s];for(var s in e)i[s]=e[s];return i},ei=function(a,e,i){for(;i;++e)a[e]=i,i>>>=8};function ZN(a,e){return WN(a,e||{},0,0)}var aM=function(a,e,i,s){for(var l in a){var c=a[l],f=e+l,h=s;Array.isArray(c)&&(h=iM(s,c[1]),c=c[0]),ArrayBuffer.isView(c)?i[f]=[c,h]:(i[f+="/"]=[new vi(0),h],aM(c,f,i,s))}},L1=typeof TextEncoder<"u"&&new TextEncoder,KN=typeof TextDecoder<"u"&&new TextDecoder,QN=0;try{KN.decode(nM,{stream:!0}),QN=1}catch{}function Ls(a,e){var i;if(L1)return L1.encode(a);for(var s=a.length,l=new vi(a.length+(a.length>>1)),c=0,f=function(g){l[c++]=g},i=0;i<s;++i){if(c+5>l.length){var h=new vi(c+8+(s-i<<1));h.set(l),l=h}var p=a.charCodeAt(i);p<128||e?f(p):p<2048?(f(192|p>>6),f(128|p&63)):p>55295&&p<57344?(p=65536+(p&1047552)|a.charCodeAt(++i)&1023,f(240|p>>18),f(128|p>>12&63),f(128|p>>6&63),f(128|p&63)):(f(224|p>>12),f(128|p>>6&63),f(128|p&63))}return eM(l,0,c)}var p0=function(a){var e=0;if(a)for(var i in a){var s=a[i].length;s>65535&&Kf(9),e+=s+4}return e},O1=function(a,e,i,s,l,c,f,h){var p=s.length,g=i.extra,v=h&&h.length,m=p0(g);ei(a,e,f!=null?33639248:67324752),e+=4,f!=null&&(a[e++]=20,a[e++]=i.os),a[e]=20,e+=2,a[e++]=i.flag<<1|(c<0&&8),a[e++]=l&&8,a[e++]=i.compression&255,a[e++]=i.compression>>8;var _=new Date(i.mtime==null?Date.now():i.mtime),x=_.getFullYear()-1980;if((x<0||x>119)&&Kf(10),ei(a,e,x<<25|_.getMonth()+1<<21|_.getDate()<<16|_.getHours()<<11|_.getMinutes()<<5|_.getSeconds()>>1),e+=4,c!=-1&&(ei(a,e,i.crc),ei(a,e+4,c<0?-c-2:c),ei(a,e+8,i.size)),ei(a,e+12,p),ei(a,e+14,m),e+=16,f!=null&&(ei(a,e,v),ei(a,e+6,i.attrs),ei(a,e+10,f),e+=14),a.set(s,e),e+=p,m)for(var b in g){var A=g[b],S=A.length;ei(a,e,+b),ei(a,e+2,S),a.set(A,e+4),e+=4+S}return v&&(a.set(h,e),e+=v),e},JN=function(a,e,i,s,l){ei(a,e,101010256),ei(a,e+8,i),ei(a,e+10,i),ei(a,e+12,s),ei(a,e+16,l)};function rM(a,e){e||(e={});var i={},s=[];aM(a,"",i,e);var l=0,c=0;for(var f in i){var h=i[f],p=h[0],g=h[1],v=g.level==0?0:8,m=Ls(f),_=m.length,x=g.comment,b=x&&Ls(x),A=b&&b.length,S=p0(g.extra);_>65535&&Kf(11);var M=v?ZN(p,g):p,F=M.length,B=qN();B.p(p),s.push(iM(g,{size:p.length,crc:B.d(),c:M,f:m,m:b,u:_!=f.length||b&&x.length!=A,o:l,compression:v})),l+=30+_+S+F,c+=76+2*(_+S)+(A||0)+F}for(var R=new vi(c+22),I=l,z=c-l,O=0;O<s.length;++O){var m=s[O];O1(R,m.o,m,m.f,m.u,m.c.length);var E=30+m.f.length+p0(m.extra);R.set(m.c,m.o+E),O1(R,l,m,m.f,m.u,m.c.length,m.o,m.m),l+=16+E+(m.m?m.m.length:0)}return JN(R,l,s.length,z,I),R}const P1=(a,e)=>`rgba(${parseInt(a.slice(1,3),16)}, ${parseInt(a.slice(3,5),16)}, ${parseInt(a.slice(5,7),16)}, ${e})`;function H0(a){const e=a.layers.filter(i=>i.visible&&i.opacity>0);for(const i of e){if(i.kind==="mesh")return"Freeform mesh fields require the runtime or a raster export.";if(i.blend!=="normal")return"This blend mode requires the runtime or a raster export.";if(Object.entries(i.motion).some(([s,l])=>["spin","drift","wave","ripple","stir","flow"].includes(s)&&l!==0)||i.gesture.length)return"Animated gradients require the runtime or a raster export. Set motion to zero and clear recordings for static code.";if(i.surface.kind!=="soft"||i.surface.grain||i.surface.dither||i.surface.glow||i.surface.edge)return"Surface treatments require the runtime or a raster export. Use Clean static to remove treatments and motion.";if(i.kind==="linear"&&Math.hypot((i.end.x-i.start.x)*a.aspect,i.end.y-i.start.y)<.001)return"The linear gradient handles need to be separated."}return null}function $N(a){a.motion.spin=a.motion.drift=a.motion.wave=a.motion.ripple=a.motion.flow=a.motion.stir=0,a.gesture=[],a.surface.kind="soft",a.surface.grain=a.surface.dither=a.surface.glow=a.surface.edge=0}function eU(a){const e=H0(a);if(e)throw Error(e);const i=a.layers.filter(s=>s.visible&&s.opacity>0).reverse().map(s=>{const l=[...s.stops].sort((x,b)=>x.position-b.position);if(s.kind==="radial")return`radial-gradient(ellipse ${s.radius.x*100}% ${s.radius.y*100}% at ${s.center.x*100}% ${s.center.y*100}%, ${l.map(x=>`${P1(x.color,x.opacity*s.opacity)} ${x.position*100}%`).join(", ")})`;const c=(s.end.x-s.start.x)*a.aspect,f=s.end.y-s.start.y,h=Math.hypot(c,f),p=c/h,g=f/h,v=Math.abs(p)*a.aspect+Math.abs(g),m=((s.start.x-.5)*a.aspect*p+(s.start.y-.5)*g)/v+.5;return`linear-gradient(${(Math.atan2(p,-g)*180/Math.PI).toFixed(6)}deg, ${l.map(x=>`${P1(x.color,x.opacity*s.opacity)} ${((m+x.position*h/v)*100).toFixed(6)}%`).join(", ")})`});return`.gradient {
  aspect-ratio: ${a.aspect};
  background-color: ${a.background??"transparent"};
${i.length?`  background-image: ${i.join(`,
    `)};
`:""}}
`}function tU(a){const e=H0(a);if(e)throw Error(e);const i=Math.round(1e3*a.aspect),s=1e3,l=[],c=[];return a.background&&c.push(`<rect width="100%" height="100%" fill="${a.background}"/>`),a.layers.filter(f=>f.visible&&f.opacity>0).forEach((f,h)=>{const p=[...f.stops].sort((g,v)=>g.position-v.position).map(g=>`<stop offset="${g.position}" stop-color="${g.color}" stop-opacity="${g.opacity}"/>`).join("");f.kind==="linear"?l.push(`<linearGradient id="g${h}" gradientUnits="userSpaceOnUse" color-interpolation="sRGB" x1="${f.start.x*i}" y1="${f.start.y*s}" x2="${f.end.x*i}" y2="${f.end.y*s}">${p}</linearGradient>`):l.push(`<radialGradient id="g${h}" gradientUnits="userSpaceOnUse" color-interpolation="sRGB" cx="0" cy="0" r="1" gradientTransform="translate(${f.center.x*i} ${f.center.y*s}) scale(${f.radius.x*i} ${f.radius.y*s})">${p}</radialGradient>`),c.push(`<rect width="100%" height="100%" fill="url(#g${h})" opacity="${f.opacity}"/>`)}),`<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${s}" viewBox="0 0 ${i} ${s}"><defs>${l.join("")}</defs>${c.join("")}</svg>`}function sM(a,e,i="application/json"){const s=typeof a=="string"?new Blob([a],{type:i}):a,l=URL.createObjectURL(s),c=document.createElement("a");c.href=l,c.download=e,c.click(),setTimeout(()=>URL.revokeObjectURL(l),3e4)}const nU=a=>a.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"gradient";function oM(a,e){const i=a>=1?e:e*a,s=a>=1?e/a:e;return{width:Math.max(2,Math.round(i/2)*2),height:Math.max(2,Math.round(s/2)*2)}}function lM(a,e,i){const s=En(a);i!==void 0&&(s.background=i);const l=document.createElement("canvas"),c=z0(l,s),{width:f,height:h}=oM(s.aspect,e);if(f>c.maxSize||h>c.maxSize)throw c.dispose(),Error("These export dimensions exceed this graphics device’s limit.");return c.resize(f,h),{canvas:l,renderer:c,width:f,height:h,frame(p,g){if(c.lost)throw Error("Graphics were interrupted during export. Try again.");return c.render(p,g),l},dispose:c.dispose}}async function iU(a,e,i,s,l){const c=lM(a,e,s?null:a.background??"#141516");try{return c.frame(i,l),await new Promise((f,h)=>c.canvas.toBlob(p=>p?f(p):h(Error("PNG encoding failed.")),"image/png"))}finally{c.dispose()}}async function aU(a=1280,e=960){try{const i=await Lf(()=>import("./src-C-8117GW.js"),[]),s={width:a,height:e,bitrate:5e6};return{mp4:await i.canEncodeVideo("avc",s),webm:await i.canEncodeVideo("vp9",s)}}catch{return{mp4:!1,webm:!1}}}const z1=()=>new Promise(a=>setTimeout(a,0));async function rU(a,e){const i=lM(a,e.longEdge,e.background),s=Math.round(a.duration*e.fps),l=()=>{if(e.signal.aborted)throw new DOMException("Export canceled","AbortError")};let c;try{if(e.format==="gif"){const{quantize:m}=await Lf(async()=>{const{quantize:R}=await import("./gifenc.esm-sOOlYEo8.js");return{quantize:R}},[]),_=document.createElement("canvas");_.width=i.width,_.height=i.height;const x=_.getContext("2d",{willReadFrequently:!0}),b=document.createElement("canvas");b.width=128,b.height=Math.max(1,Math.round(128/a.aspect));const A=b.getContext("2d",{willReadFrequently:!0}),S=new Uint8Array(128*b.height*4*8);for(let R=0;R<8;R++)l(),i.frame(R/8*a.duration),A.drawImage(i.canvas,0,0,b.width,b.height),S.set(A.getImageData(0,0,b.width,b.height).data,R*128*b.height*4),await z1();const M=m(S,256);c=new Worker(new URL("/assets/gallery/gradient-studio/assets/gif.worker-BZau9Kfg.js",import.meta.url),{type:"module"});const F=(R,I=[])=>new Promise((z,O)=>{const E=()=>{c.terminate(),O(new DOMException("Export canceled","AbortError"))};e.signal.addEventListener("abort",E,{once:!0}),c.onmessage=P=>{e.signal.removeEventListener("abort",E),P.data.error?O(Error(P.data.error)):z(P.data)},c.onerror=P=>{e.signal.removeEventListener("abort",E),O(Error(P.message))},c.postMessage(R,I)});await F({type:"start",palette:M});for(let R=0;R<s;R++){l(),i.frame(R/s*a.duration),x.drawImage(i.canvas,0,0);const I=x.getImageData(0,0,i.width,i.height).data.buffer;await F({type:"frame",buffer:I,width:i.width,height:i.height,delay:(Math.round((R+1)*100/e.fps)-Math.round(R*100/e.fps))*10},[I]),e.progress((R+1)/s)}l();const B=await F({type:"finish"});return new Blob([B.buffer],{type:"image/gif"})}const f=await Lf(()=>import("./src-C-8117GW.js"),[]),h=e.format==="mp4"?"avc":"vp9";if(!await f.canEncodeVideo(h,{width:i.width,height:i.height,bitrate:5e6}))throw Error(`${e.format.toUpperCase()} encoding is unavailable at this size. Try a smaller size or GIF.`);const p=new f.BufferTarget,g=new f.Output({format:e.format==="mp4"?new f.Mp4OutputFormat:new f.WebMOutputFormat,target:p}),v=new f.CanvasSource(i.canvas,{codec:h,bitrate:5e6});g.addVideoTrack(v,{frameRate:e.fps});try{await g.start();for(let m=0;m<s;m++)l(),i.frame(m/s*a.duration),await v.add(m/e.fps,1/e.fps),e.progress((m+1)/s),await z1();return v.close(),await g.finalize(),new Blob([p.buffer],{type:e.format==="mp4"?"video/mp4":"video/webm"})}catch(m){throw await g.cancel(),m}}finally{c==null||c.terminate(),i.dispose()}}const sU=IN,oU=FN.replace('"../src/engine"','"./gradient-engine.js"');async function lU(a){var s;const e="/assets/gallery/gradient-studio/",i={"gradient.json":Ls(JSON.stringify(a,null,2)),"index.html":Ls(sU),"Gradient.tsx":Ls(oU),"README.txt":Ls("Serve this folder over HTTP. The renderer is self-contained and makes no external requests. React is supplied by your host. See gradient-engine.d.ts for the API. Call destroy() on unmount. Preserve THIRD-PARTY-NOTICES.txt when distributing.")};for(const l of["gradient-engine.js","gradient-engine.d.ts","THIRD-PARTY-NOTICES.txt"]){const c=await fetch(`${e}runtime/${l}`);if(!c.ok||(s=c.headers.get("content-type"))!=null&&s.includes("text/html"))throw Error("The reusable renderer has not been built. Run npm run build first.");i[l]=new Uint8Array(await c.arrayBuffer())}return new Blob([rM(i)],{type:"application/zip"})}function cU({document:a,preview:e,close:i,objectView:s=!1}){const[l,c]=Oe.useState("png"),[f,h]=Oe.useState(1280),[p,g]=Oe.useState(20),[v,m]=Oe.useState(a.background===null),[_,x]=Oe.useState(a.background??"#141516"),[b,A]=Oe.useState(!1),[S,M]=Oe.useState(0),[F,B]=Oe.useState(""),[R,I]=Oe.useState(!1),[z,O]=Oe.useState({mp4:!1,webm:!1}),[E,P]=Oe.useState(null),X=Oe.useRef(null);Oe.useEffect(()=>{let j=!0;const{width:N,height:L}=oM(a.aspect,f);return aU(N,L).then(Y=>{j&&O(Y)}),()=>{j=!1}},[f,a.aspect]),Oe.useEffect(()=>()=>{var j;(j=X.current)==null||j.abort()},[]),Oe.useEffect(()=>()=>{E&&URL.revokeObjectURL(E.url)},[E]);const G=["gif","mp4","webm"].includes(l),J=["css","svg"].includes(l)?H0(a):null,ne=l==="json"?JSON.stringify(a,null,2):l==="css"&&!J?eU(a):l==="svg"&&!J?tU(a):"";async function Z(){B(""),I(!1),A(!0),M(0);const j=new AbortController;X.current=j;try{let N;if(l==="png"?N=await iU(a,f,e.time,v,e.input):G?N=await rU(a,{format:l,longEdge:l==="gif"?Math.min(f,640):f,fps:p,background:_,signal:j.signal,progress:M}):l==="kit"?N=await lU(a):N=new Blob([ne],{type:l==="svg"?"image/svg+xml":l==="json"?"application/json":"text/css"}),j.signal.aborted)return;sM(N,`${nU(a)}${l==="json"?".gradient.json":l==="kit"?"-embed.zip":`.${l}`}`),(l==="png"||G)&&P({url:URL.createObjectURL(N),type:l}),I(!0)}catch(N){N.name!=="AbortError"&&B(N.message)}finally{A(!1)}}return w.jsx("div",{className:"modal-backdrop",onMouseDown:j=>{j.target===j.currentTarget&&!b&&i()},children:w.jsxs("section",{className:"modal export-modal",role:"dialog","aria-modal":"true","aria-label":"Export gradient",children:[w.jsxs("header",{children:[w.jsxs("div",{children:[w.jsx("span",{className:"eyebrow",children:"TAKE IT SOMEWHERE"}),w.jsx("h2",{children:"Export your gradient"})]}),w.jsx("button",{className:"icon-button","aria-label":"Close export",onClick:()=>{var j;(j=X.current)==null||j.abort(),i()},children:w.jsx(Go,{size:20})})]}),s&&w.jsx("p",{className:"muted",children:"Exports contain the flat gradient artwork. The 3D object and preview lighting are not exported."}),w.jsx("div",{className:"export-formats",children:[{id:"png",name:"Image",icon:pT},{id:"gif",name:"GIF",icon:wp},{id:"mp4",name:"MP4",icon:wp},{id:"webm",name:"WebM",icon:wp},{id:"kit",name:"Web kit",icon:MT},{id:"css",name:"CSS",icon:sy},{id:"svg",name:"SVG",icon:sy},{id:"json",name:"Project",icon:dT}].map(j=>w.jsxs("button",{disabled:b||j.id==="mp4"&&!z.mp4||j.id==="webm"&&!z.webm,title:j.id==="mp4"&&!z.mp4||j.id==="webm"&&!z.webm?"Encoder unavailable in this browser at the selected size":j.name,className:l===j.id?"active":"",onClick:()=>{c(j.id),I(!1),B("")},children:[w.jsx(j.icon,{size:18}),j.name]},j.id))}),(l==="png"||G)&&w.jsxs("div",{className:"export-settings",children:[w.jsxs("label",{children:["Long edge",w.jsx("select",{value:f,disabled:b,onChange:j=>h(+j.target.value),children:[320,640,1280,2048,4096].map(j=>w.jsxs("option",{value:j,children:[j," px"]},j))})]}),G?w.jsxs("label",{children:["Frame rate",w.jsx("select",{value:p,disabled:b,onChange:j=>g(+j.target.value),children:[10,20,25,30].map(j=>w.jsxs("option",{value:j,children:[j," fps"]},j))})]}):w.jsxs("label",{className:"check-row",children:[w.jsx("input",{type:"checkbox",checked:v,onChange:j=>m(j.target.checked)}),"Transparent background"]}),G&&w.jsxs("label",{children:["Background",w.jsx("input",{"aria-label":"Animation background",type:"color",value:_,onChange:j=>x(j.target.value)})]})]}),G&&w.jsxs("p",{className:"muted",children:["One ",a.duration,"-second loop, including recorded gestures. Live pointer input is excluded.",l==="gif"?" GIF is capped at 640 px and uses a shared 256-color palette.":""]}),l==="kit"&&w.jsx("p",{className:"export-description",children:"Your gradient, ready for another project. Includes the self-contained renderer, settings, TypeScript declarations, vanilla HTML, and a React example. No studio UI or external requests."}),l==="json"&&w.jsx("p",{className:"muted",children:"A complete editable project. Keep this file as a backup or open it in another browser."}),J?w.jsx("div",{className:"notice",children:J}):ne&&w.jsx("pre",{className:"code-preview",children:ne}),E&&w.jsx("div",{className:"export-preview",children:E.type==="png"||E.type==="gif"?w.jsx("img",{src:E.url,alt:"Exported gradient"}):w.jsx("video",{src:E.url,autoPlay:!0,loop:!0,muted:!0,controls:!0})}),F&&w.jsx("p",{className:"notice error",role:"alert",children:F}),b&&w.jsx("div",{className:"progress",children:w.jsx("div",{style:{width:`${S*100}%`}})}),w.jsxs("footer",{children:[w.jsx("span",{className:"muted",children:b?`Rendering ${Math.round(S*100)}%`:R?"Export ready. Download started.":"Rendered locally, on your device."}),w.jsxs("button",{className:"primary",disabled:!!J,onClick:b?()=>{var j;return(j=X.current)==null?void 0:j.abort()}:Z,children:[b?w.jsx(gT,{size:16,className:"spin"}):R?w.jsx(B1,{size:16}):w.jsx(uT,{size:16})," ",b?"Cancel export":R?"Download again":"Export "+(l==="kit"?"web kit":l.toUpperCase())]})]})]})})}function uU({hit:a,layer:e,editSource:i,addPoint:s,close:l,resume:c}){const[f,h]=Oe.useState(""),p=a.color,g=a.mesh;let v="";e!=null&&e.locked?v="Unlock this layer to edit its points.":e&&e.points.length>=16?v="This mesh has reached its limit of 16 points.":g&&[g.position.x,g.position.y].some(x=>x<-2||x>3)&&(v="The sampled position is outside the editable mesh area.");async function m(x){try{await navigator.clipboard.writeText(x),h(x)}catch{h("Copy unavailable — select the value to copy manually.")}}const _=[p.hex,`rgb(${p.rgb.join(", ")})`,`hsl(${p.hsl[0]}, ${p.hsl[1]}%, ${p.hsl[2]}%)`,p.css];return w.jsxs("section",{className:"color-inspector","aria-label":"Sampled color",children:[w.jsxs("header",{children:[w.jsx("strong",{children:a.mark==="circle"?"Sampled dot":"Sampled color"}),w.jsx("button",{"aria-label":"Close color inspector",onClick:l,children:"×"})]}),w.jsx("div",{className:"sample-color",style:{background:p.css}}),w.jsx("p",{children:"Frame paused · Texture color"}),_.map((x,b)=>w.jsxs("div",{className:"sample-value",children:[w.jsx("code",{children:x}),w.jsx("button",{"aria-label":`Copy ${["HEX","RGB","HSL","CSS"][b]}`,onClick:()=>m(x),children:"Copy"})]},x)),w.jsxs("p",{children:["Alpha ",p.alpha,a.layerColor.css!==p.css&&w.jsxs(w.Fragment,{children:[" · Layer fill ",w.jsx("code",{children:a.layerColor.css})]})]}),g&&e&&w.jsxs("div",{className:"sample-sources",children:[w.jsx("strong",{children:"Source points"}),w.jsx("ul",{"aria-label":"Contributors by weight",children:g.contributors.map(({pointId:x,weight:b})=>{const A=e.points.findIndex(M=>M.id===x);if(A<0)return null;const S=e.points[A].color;return w.jsxs("li",{children:[w.jsx("span",{className:"source-chip",style:{background:S}}),w.jsxs("span",{children:["Point ",A+1,w.jsx("small",{children:S.toUpperCase()})]}),w.jsxs("span",{className:"source-weight",children:[b<.005?"<1":Math.round(b*100),"%"]}),w.jsx("button",{"aria-label":`Edit point ${A+1}`,disabled:e.locked,onClick:()=>i(x),children:"Edit point"})]},x)})}),w.jsx("button",{disabled:!!v,onClick:s,children:"Add point here"}),v&&w.jsx("p",{children:v})]}),w.jsx("div",{role:"status",children:f&&(f.startsWith("Copy unavailable")?f:"Copied "+f)}),w.jsx("button",{className:"primary",onClick:c,children:"Resume"})]})}let hm;function fU(){const[a,e]=Oe.useState(hm??{});return Oe.useEffect(()=>{if(hm)return;let i=!1;const s=setTimeout(async()=>{const l=document.createElement("canvas");let c;try{c=z0(l,$o[0].document);const f={};for(const h of $o){if(i)break;c.update(h.document),c.resize(220,Math.round(220/h.document.aspect)),c.render(0),f[h.id]=l.toDataURL("image/webp",.85),await new Promise(p=>requestAnimationFrame(()=>p()))}i||(hm=f,e(f))}catch{}finally{c==null||c.dispose()}},50);return()=>{i=!0,clearTimeout(s)}},[]),a}function I1(a,e){return a.length>1?`linear-gradient(${e}deg,${a.join(",")})`:a[0]}function dU(){var ge,Ze,et,Ye,tt;const[a,e]=Oe.useState(Xo),i=Oe.useRef(a),s=Oe.useRef(new IT),[l,c]=Oe.useState(0),[f,h]=Oe.useState(((ge=a.layers[0])==null?void 0:ge.id)??""),[p,g]=Oe.useState(((et=(Ze=a.layers[0])==null?void 0:Ze.points[0])==null?void 0:et.id)??""),[v,m]=Oe.useState("interact"),[_,x]=Oe.useState(!1),[b,A]=Oe.useState(null),[S,M]=Oe.useState("2d"),F=Oe.useRef("sphere"),[B,R]=Oe.useState(null),[I,z]=Oe.useState("smooth"),[O,E]=Oe.useState(null),[P,X]=Oe.useState(!0),[G,J]=Oe.useState(50),[ne,Z]=Oe.useState(!1),[j,N]=Oe.useState(!1),[L,Y]=Oe.useState(""),[ee,K]=Oe.useState(!1),[le,Ne]=Oe.useState(!matchMedia("(prefers-reduced-motion: reduce)").matches),[Be,V]=Oe.useState(0),[ue,Le]=Oe.useState(0),[Q,ce]=Oe.useState(!1),[Te,Pe]=Oe.useState(0),[xe,we]=Oe.useState(null),[ct,ot]=Oe.useState(!1),[gt,xt]=Oe.useState(!1),[lt,rt]=Oe.useState([]),[Nt,Me]=Oe.useState([]),[Xe,ht]=Oe.useState(!1),[q,ut]=Oe.useState(!1),[st,H]=Oe.useState("Opening studio"),[T,$]=Oe.useState(""),[se,be]=Oe.useState(""),Ie=fU(),Fe=nT(),ye=Oe.useRef({renderer:null,time:0,recorded:[]}),Ae=Oe.useRef(null),Ge=Oe.useRef(null),Qe=Oe.useRef(null),Ve=Oe.useRef(new Set),He=Oe.useRef(null),qe=Oe.useRef(Promise.resolve()),ft=Oe.useRef(!1),yt=Oe.useRef(void 0),re=Oe.useRef(!0),ae=a.layers.find(C=>C.id===f)??a.layers.at(-1),Ee=(ae==null?void 0:ae.points.find(C=>C.id===p))??(ae==null?void 0:ae.points[0]),ke=(ae==null?void 0:ae.stops.find(C=>C.id===p))??(ae==null?void 0:ae.stops[0]),je=S==="custom"&&O!==null,ze=je?O:I,nt=!je&&P,Ke=!je&&ee,Rt=je?0:G,St=a.layers.some(C=>C.visible&&C.opacity>0&&H1(C.surface.kind));Oe.useEffect(()=>{const C=ye.current.renderer;if(N(!1),!C||S!=="custom"||!nt||!St||!B)return;let k=!0;const Re=setTimeout(()=>N(!0),180),Ue=()=>{clearTimeout(Re),k&&N(!1)};return C.whenSurfaceReady().then(Ue,Ue),()=>{k=!1,clearTimeout(Re)}},[B,S,nt,St]);function Un(){var C;(C=Qe.current)==null||C.abort(),Qe.current=null,Z(!1)}function Fn(C){Un(),Y(""),A(null),C!=="2d"&&(F.current=C),M(C)}async function sl(C){var Re;if(!C.length)return;(Re=Qe.current)==null||Re.abort();const k=new AbortController;Qe.current=k,Y(""),Z(!0);try{const{parseObjectFiles:Ue}=await Lf(async()=>{const{parseObjectFiles:bt}=await import("./import-object-CpWcp47W.js");return{parseObjectFiles:bt}},[]);if(k.signal.aborted)return;const mt=await Ue(C,k.signal);if(k.signal.aborted){mt.geometry.dispose();return}Ve.current.add(mt),R(mt),E(null),z(mt.hasUVs?"uv":"smooth"),X(!0),K(!0),J(50),A(null),F.current="custom",M("custom")}catch(Ue){k.signal.aborted||Y(Ue instanceof Error?Ue.message:"Could not read this model.")}finally{Qe.current===k&&(Qe.current=null,Z(!1))}}Oe.useEffect(()=>{for(const C of Ve.current)C!==B&&(C.geometry.dispose(),Ve.current.delete(C))},[B]),Oe.useEffect(()=>()=>{var C;(C=Qe.current)==null||C.abort();for(const k of Ve.current)k.geometry.dispose();Ve.current.clear()},[]);function si(){s.current.begin(i.current)}function _i(C){A(null),C.layers.length?C.id!==i.current.id&&(Un(),Y("")):(Ne(!1),Fn("2d")),i.current=C,e(C)}function Yn(){s.current.commit(i.current),c(C=>C+1)}function xi(){const C=s.current.cancel();C&&_i(C),c(k=>k+1)}function mn(C,k=!0){k&&si();const Re=En(i.current);C(Re),_i(Re),k&&Yn()}function vt(C,k=!0){!ae||ae.locked||mn(Re=>C(Re.layers.find(Ue=>Ue.id===ae.id)),k)}function Ri(C){Ee&&vt(k=>{const Re=k.points.find(Ue=>Ue.id===Ee.id);Re&&Object.assign(Re,C)},!1)}function hr(C,k){h(C),g(k),A(null),Ne(!1),S==="2d"&&m("edit"),matchMedia("(max-width: 680px)").matches&&we("inspector"),requestAnimationFrame(()=>{var Re;He.current&&(He.current.open=!0,He.current.scrollIntoView({block:"nearest"}),(Re=He.current.querySelector("button.selected"))==null||Re.focus({preventScroll:!0}))})}const ji=a.layers.find(C=>C.id===(b==null?void 0:b.layerId));function pr(){const C=b==null?void 0:b.mesh;if(!C||!ji||ji.locked||ji.points.length>=16)return;const{x:k,y:Re}=C.position;if(k<-2||k>3||Re<-2||Re>3)return;const Ue=pi();mn(mt=>{mt.layers.find(bt=>bt.id===ji.id).points.push({id:Ue,x:k,y:Re,color:C.color.hex,opacity:C.color.alpha,radius:.12,radiusY:.12,rotation:0,influence:1,falloff:2})}),hr(ji.id,Ue)}function An(C,k=!1){var Ue;Un(),Y(""),k?s.current.clear():si(),_i(C);const Re=C.layers.at(-1);h((Re==null?void 0:Re.id)??""),g(((Ue=(Re==null?void 0:Re.kind)==="mesh"?Re.points[0]:Re==null?void 0:Re.stops[0])==null?void 0:Ue.id)??""),k||Yn(),V(0),Le(mt=>mt+1)}function ns(){_i(s.current.undo(i.current)),c(C=>C+1)}function ya(){_i(s.current.redo(i.current)),c(C=>C+1)}const jt={begin:si,end:Yn,cancel:xi};function mr(C){Q&&(vt(k=>k.gesture=En(C),!1),Yn(),ce(!1),V(0),Le(k=>k+1),$("Gesture saved. Playback now shows the seamless version."))}function is(){si(),vt(C=>C.gesture=[],!1),m("interact"),ce(!0),Pe(C=>C+1),Ne(!0)}function gr(){xi(),ce(!1),V(0),Le(C=>C+1),$("Recording canceled. Previous gesture restored.")}async function ka(){try{rt(await Ti.list()),Me(await Ti.presets());const C=Up();C&&$(C)}catch(C){$(C.message)}}function vr(C){const k=En(C);return qe.current=qe.current.catch(()=>{}).then(()=>Ti.save(k)),qe.current}async function ti(C){if(!(ft.current||Q)){ft.current=!0,ut(!0),clearTimeout(yt.current);try{await vr(i.current);const k=C==="blank"?V1():await Ti.default()??Xo();await vr(k),An(k,!0),xt(!1),we(null),k.layers.length||(m("edit"),K(!1))}catch(k){$("Could not create the new project. Your current canvas is still open. "+k.message)}finally{ft.current=!1,ut(!1)}}}function D(C){if(Q||i.current.layers.length>=8)return;const k=i.current.layers.length===0,Re=k?LT(C):g0(C);k||(Re.motion.drift=0,Re.motion.stir=0),mn(Ue=>Ue.layers.push(Re)),h(Re.id),g(Re.kind==="mesh"?Re.points[0].id:Re.stops[0].id),k&&(m("edit"),we(null))}async function te(){try{An(await Ti.default()??Xo(),!0)}catch{An(Xo(),!0)}}Oe.useEffect(()=>(re.current=!0,(async()=>{try{const C=new URLSearchParams(location.search).get("handoff"),k=C?await HT(C):await Ti.last()??await Ti.default();if(k&&re.current&&(An(k,!0),C)){const Ue=new URL(location.href);Ue.searchParams.delete("handoff"),window.history.replaceState(null,"",Ue)}Me(await Ti.presets());const Re=Up();Re&&$(Re)}catch(C){$(C.message)}finally{ht(!0)}})(),()=>{re.current=!1}),[]),Oe.useEffect(()=>{if(!(!Xe||Q))return H("Saving…"),yt.current=setTimeout(()=>{vr(a).then(()=>{re.current&&H("Saved on this device")}).catch(C=>{H("Not saved"),$(C.message)})},500),()=>clearTimeout(yt.current)},[a,Xe,Q]),Oe.useEffect(()=>{var C;a.layers.some(k=>k.id===f)||h(((C=a.layers.at(-1))==null?void 0:C.id)??"")},[a,f]),Oe.useEffect(()=>{const C=matchMedia("(prefers-reduced-motion: reduce)"),k=()=>{C.matches&&Ne(!1)};return C.addEventListener("change",k),()=>C.removeEventListener("change",k)},[]),Oe.useEffect(()=>{function C(k){if(!Xe)return;if(Fe.active){k.key==="Escape"?(k.preventDefault(),Fe.exit()):k.code==="Space"&&!k.target.closest("button")&&(k.preventDefault(),Ne(Ue=>!Ue));return}const Re=k.target.closest("input,textarea,select");if(k.key==="Escape"){Q?gr():(xi(),A(null),ot(!1),xt(!1),we(null));return}Re||ct||gt||((k.metaKey||k.ctrlKey)&&k.key.toLowerCase()==="z"&&(k.preventDefault(),Q||(k.shiftKey?ya:ns)()),k.code==="Space"&&(k.preventDefault(),!Q&&ae&&Ne(Ue=>!Ue)),k.key==="v"&&S==="2d"&&m("edit"),k.key==="c"&&!Q&&m("inspect"),k.key==="i"&&m("interact"))}return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)}),Oe.useEffect(()=>{if(!ct&&!gt)return;const C=document.activeElement,k=setTimeout(()=>{var Ue;return(Ue=document.querySelector('[role="dialog"] button'))==null?void 0:Ue.focus()},0);function Re(Ue){if(Ue.key!=="Tab")return;const mt=[...document.querySelectorAll('[role="dialog"] button:not(:disabled),[role="dialog"] input,[role="dialog"] select')];if(!mt.length)return;const bt=mt[0],Wt=mt.at(-1);Ue.shiftKey&&document.activeElement===bt?(Ue.preventDefault(),Wt.focus()):!Ue.shiftKey&&document.activeElement===Wt&&(Ue.preventDefault(),bt.focus())}return window.addEventListener("keydown",Re),()=>{clearTimeout(k),window.removeEventListener("keydown",Re),C==null||C.focus()}},[ct,gt]),Oe.useEffect(()=>{le&&A(null)},[le]);const _e=(ae==null?void 0:ae.kind)==="mesh"?Ee:ke,me=(ae==null?void 0:ae.kind)==="mesh"?ae.points.map(C=>C.color):(ae==null?void 0:ae.stops.map(C=>C.color))??[];return Xe?w.jsxs("div",{inert:q,className:`app ${Fe.active?"artwork-mode":""}`,style:{"--canvas-aspect":a.aspect},children:[w.jsxs("header",{className:"topbar",children:[w.jsxs("a",{className:"brand",href:"/","aria-label":"Joel Hoke home",children:[w.jsx("span",{className:"jh-studio-badge",children:w.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"337 -10 194 214",className:"jh-studio-mark","aria-hidden":"true",children:[w.jsx("path",{d:"M381.685 42.9401H410.615L393.305 139.47C392.435 144.23 390.955 148.53 388.895 152.24C386.845 155.94 384.315 159.14 381.385 161.74C378.455 164.33 375.095 166.38 371.395 167.83C367.685 169.27 363.735 170.13 359.665 170.36L359.025 170.4L357.155 182.47L358.075 182.45C363.735 182.33 369.235 181.29 374.425 179.37C379.615 177.44 384.415 174.69 388.695 171.2C392.985 167.7 396.655 163.3 399.615 158.12C402.565 152.95 404.675 146.92 405.885 140.18L425.215 31.2101L425.375 30.3101H383.775L381.685 42.9401Z",fill:"currentColor"}),w.jsx("path",{d:"M496.305 99.59C497.605 91.55 498.985 83.16 500.435 74.4C501.885 65.65 503.265 57.25 504.565 49.21C505.865 41.17 507.065 33.79 508.135 27.06C509.215 20.33 510.065 14.89 510.695 10.72H498.195L488.955 68.24H429.075L427.105 79.85H487.105L477.835 138.26H505.015L506.485 126.68H491.835C492.085 125.14 492.355 123.52 492.645 121.82C493.785 115.03 495.005 107.62 496.315 99.58L496.305 99.59Z",fill:"currentColor"})]})}),w.jsxs("strong",{children:["Gradient",w.jsx("span",{children:"Studio"})]})]}),w.jsxs("div",{className:"document-title",children:[w.jsx("input",{"aria-label":"Project name",maxLength:120,value:a.name,onFocus:si,onBlur:()=>{i.current.name.trim()||mn(C=>C.name="Untitled study",!1),Yn()},onChange:C=>mn(k=>k.name=C.target.value,!1)}),w.jsxs("span",{className:"save-state",children:[w.jsx(B1,{size:12}),st]})]}),w.jsxs("div",{className:"top-actions",children:[w.jsxs("button",{className:"new-canvas",disabled:Q||q,onClick:()=>ti("blank"),children:[w.jsx(Es,{size:16}),"New canvas"]}),w.jsxs("button",{"aria-label":"My projects",disabled:Q,onClick:()=>{ka(),xt(!0)},children:[w.jsx(hT,{size:16}),w.jsx("span",{children:"My projects"})]}),w.jsxs("button",{className:"primary jh-export-button",disabled:Q,onClick:()=>ot(!0),children:[w.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:w.jsx("path",{d:"M12 3v12m-5-5 5 5 5-5M5 15v5h14v-5"})}),w.jsx("span",{children:"Export"})]})]})]}),w.jsxs("div",{className:"workspace",children:[w.jsxs("aside",{className:`sidebar left-panel ${xe==="layers"?"mobile-open":""}`,children:[w.jsxs("div",{className:"panel-heading",children:[w.jsx("span",{children:"WORKSPACE"}),w.jsx("button",{"aria-label":"Close layers",className:"mobile-only icon-button",onClick:()=>we(null),children:w.jsx(Go,{size:16})}),w.jsxs("span",{className:"count",children:[a.layers.length," / 8"]})]}),w.jsxs("div",{className:"layer-title",children:[w.jsx("h2",{children:"Layers"}),w.jsxs("div",{className:"add-menu",children:[w.jsx("button",{disabled:Q||a.layers.length>=8,"aria-label":"Add layer",children:w.jsx(Es,{size:17})}),w.jsx("div",{className:"add-options",children:["mesh","linear","radial"].map(C=>w.jsxs("button",{disabled:Q||a.layers.length>=8,onClick:()=>D(C),children:[w.jsx(Es,{size:14}),C[0].toUpperCase()+C.slice(1)]},C))})]})]}),w.jsx("div",{className:"layer-list",children:[...a.layers].reverse().map(C=>{const k=C.kind==="mesh"?C.points.map(Re=>Re.color):C.stops.map(Re=>Re.color);return w.jsxs("div",{className:`layer-row ${C.id===f?"active":""}`,children:[w.jsxs("button",{className:"layer-select",disabled:Q,onClick:()=>{h(C.id),g(C.points[0].id)},children:[w.jsx("span",{className:"layer-thumb",style:{background:I1(k,135)}}),w.jsxs("span",{children:[w.jsx("strong",{children:C.name}),w.jsx("small",{children:C.kind==="mesh"?"Mesh gradient":C.kind+" gradient"})]})]}),w.jsx("button",{className:"icon-button","aria-label":`${C.visible?"Hide":"Show"} ${C.name}`,disabled:Q,onClick:()=>mn(Re=>{const Ue=Re.layers.find(mt=>mt.id===C.id);Ue.visible=!Ue.visible}),children:C.visible?w.jsx(oy,{size:14}):w.jsx(fT,{size:14})})]},C.id)})}),ae&&w.jsxs("div",{className:"layer-actions",children:[w.jsx("button",{className:"icon-button","aria-label":"Move layer up",disabled:Q||a.layers.at(-1).id===ae.id,onClick:()=>mn(C=>{const k=C.layers.findIndex(Re=>Re.id===ae.id);[C.layers[k],C.layers[k+1]]=[C.layers[k+1],C.layers[k]]}),children:w.jsx(oT,{size:15})}),w.jsx("button",{className:"icon-button","aria-label":"Move layer down",disabled:Q||a.layers[0].id===ae.id,onClick:()=>mn(C=>{const k=C.layers.findIndex(Re=>Re.id===ae.id);[C.layers[k],C.layers[k-1]]=[C.layers[k-1],C.layers[k]]}),children:w.jsx(sT,{size:15})}),w.jsx("button",{className:"icon-button","aria-label":"Duplicate layer",disabled:Q||a.layers.length>=8,onClick:()=>{const C=PT(ae);mn(k=>k.layers.push(C)),h(C.id)},children:w.jsx(cT,{size:15})}),w.jsx("button",{className:"icon-button","aria-label":ae.locked?"Unlock layer":"Lock layer",disabled:Q,onClick:()=>mn(C=>{const k=C.layers.find(Re=>Re.id===ae.id);k.locked=!k.locked}),children:ae.locked?w.jsx(_T,{size:15}):w.jsx(vT,{size:15})}),w.jsx("button",{className:"icon-button danger","aria-label":"Delete layer",disabled:Q||ae.locked,onClick:()=>mn(C=>C.layers=C.layers.filter(k=>k.id!==ae.id)),children:w.jsx(Wu,{size:15})})]}),w.jsxs("div",{className:"presets-heading",children:[w.jsx("h2",{children:"Starting points"}),w.jsx("span",{children:String($o.length).padStart(2,"0")})]}),w.jsx("div",{className:"preset-grid",children:$o.map(C=>w.jsxs("button",{className:"preset-card",disabled:Q,onClick:()=>{const k=JT(C.id);An(k),h(k.layers[0].id),g(k.layers[0].points[0].id)},title:C.description,children:[w.jsx("div",{className:"preset-image",children:Ie[C.id]&&w.jsx("img",{src:Ie[C.id],alt:""})}),w.jsx("span",{children:C.name})]},C.id))}),w.jsxs("details",{className:"my-presets",children:[w.jsxs("summary",{children:["My presets ",w.jsx("span",{children:Nt.length})]}),w.jsxs("button",{disabled:Q,onClick:async()=>{try{await Ti.preset(i.current),await ka(),$("Saved an independent preset.")}catch(C){$(C.message)}},children:[w.jsx(Es,{size:14}),"Save current as preset"]}),Nt.map(C=>w.jsxs("div",{className:"saved-preset",children:[w.jsx("button",{onClick:()=>An(Jo(C)),children:C.name}),w.jsx("button",{"aria-label":`Delete preset ${C.name}`,onClick:async()=>{await Ti.remove(C.id,"presets"),ka()},children:w.jsx(Go,{size:12})})]},C.id))]}),w.jsxs("div",{className:"sidebar-foot",children:[w.jsx("span",{className:"local-mark"}),"Made to move.",w.jsx("br",{}),w.jsx("span",{children:"Made to make your own."})]})]}),w.jsxs("main",{className:"main",children:[w.jsxs("div",{className:"canvas-workarea",children:[w.jsxs("div",{className:"canvas-toolbar",children:[ae&&w.jsxs("div",{className:"tool-switch",children:[w.jsxs("button",{className:v==="interact"?"active":"",onClick:()=>m("interact"),disabled:S!=="2d",title:"Interact (I)",children:[w.jsx(NT,{size:16}),"Interact"]}),w.jsxs("button",{className:v==="edit"?"active":"",disabled:Q||S!=="2d",onClick:()=>m("edit"),title:"Edit points (V)",children:[w.jsx(ST,{size:15}),"Edit points"]}),w.jsxs("button",{className:v==="inspect"?"active":"",disabled:Q,onClick:()=>m("inspect"),title:"Inspect (C)",children:[w.jsx(oy,{size:15}),"Inspect"]})]}),ae&&w.jsxs("div",{className:"view-switch",role:"group","aria-label":"Preview view",children:[w.jsx("button",{className:S==="2d"?"active":"","aria-pressed":S==="2d",disabled:Q,onClick:()=>Fn("2d"),children:"2D"}),w.jsx("button",{className:S!=="2d"?"active":"","aria-pressed":S!=="2d",disabled:Q,onClick:()=>Fn(F.current),children:"3D"}),S!=="2d"&&w.jsxs(w.Fragment,{children:[w.jsxs("select",{className:"object-picker","aria-label":"Preview object",value:S,onChange:C=>{if(C.target.value==="custom"&&B)Fn("custom");else{const k=v1.find(Re=>Re.id===C.target.value);k&&Fn(k.id)}},children:[v1.map(({id:C,label:k})=>w.jsx("option",{value:C,children:k},C)),B&&w.jsx("optgroup",{label:"Imported",children:w.jsx("option",{value:"custom",children:B.name})})]}),w.jsxs("button",{className:"import-model",title:"Choose a model and its local buffers, materials, or images",onClick:()=>{var C;return(C=Ge.current)==null?void 0:C.click()},children:[w.jsx(cy,{size:14}),"Import model"]}),ne&&w.jsx("button",{onClick:Un,children:"Cancel import"}),S==="custom"&&B&&w.jsxs("label",{title:"Wrap the flat gradient around the model without lighting or texture detail",children:[w.jsx("input",{type:"checkbox",checked:je,onChange:C=>{A(null),E(C.target.checked?B.hasUVs?"uv":"smooth":null)}}),"Abstract look"]}),w.jsxs("select",{"aria-label":"Texture mapping",value:nt?"surface":S==="custom"?ze:"wrap",onChange:C=>{Un(),A(null);const k=C.target.value;if(je&&(k==="uv"||k==="smooth")){E(k);return}X(k==="surface"),(k==="uv"||k==="smooth")&&z(k)},children:[w.jsx("option",{value:"surface",disabled:je,children:"Surface print"}),S==="custom"?w.jsxs("optgroup",{label:"Texture wrap",children:[w.jsx("option",{value:"uv",disabled:!(B!=null&&B.hasUVs),children:"Model UVs"}),w.jsx("option",{value:"smooth",children:"Smooth wrap"})]}):w.jsx("option",{value:"wrap",children:"Texture wrap"})]}),w.jsxs("label",{children:[w.jsx("input",{type:"checkbox",checked:Ke,disabled:je,onChange:C=>K(C.target.checked)}),"Soft lighting"]}),w.jsx("button",{"aria-label":"Reset object view",onClick:()=>{var C;return(C=ye.current.renderer)==null?void 0:C.resetCamera()},children:w.jsx(Cp,{size:14})})]})]}),w.jsxs("div",{className:"canvas-actions",children:[ae&&w.jsx("button",{className:"icon-button",title:"Explore a variation","aria-label":"Explore a variation",disabled:Q,onClick:()=>An(zT(i.current)),children:w.jsx(CT,{size:16})}),w.jsx("button",{className:"icon-button",title:"Undo (⌘Z)","aria-label":"Undo",disabled:!s.current.past.length||Q,onClick:ns,children:w.jsx(DT,{size:16})}),w.jsx("button",{className:"icon-button",title:"Redo (⇧⌘Z)","aria-label":"Redo",disabled:!s.current.future.length||Q,onClick:ya,children:w.jsx(TT,{size:16})}),w.jsx("span",{className:"separator"}),w.jsxs("select",{"aria-label":"Canvas aspect ratio",value:a.aspect,disabled:Q,onChange:C=>mn(k=>k.aspect=Number(C.target.value)),children:[w.jsx("option",{value:4/3,children:"4:3"}),w.jsx("option",{value:16/9,children:"16:9"}),w.jsx("option",{value:1,children:"1:1"}),w.jsx("option",{value:3/4,children:"3:4"}),w.jsx("option",{value:9/16,children:"9:16"})]}),w.jsxs("button",{className:"enter-fullscreen",ref:Fe.trigger,"aria-label":"View fullscreen",title:"View fullscreen",disabled:!ae||Q,onClick:Fe.enter,children:[w.jsx(xT,{size:16}),"Fullscreen"]})]})]}),w.jsxs("div",{className:"stage",ref:Fe.stage,"data-view":S,role:Fe.active?"region":void 0,"aria-label":Fe.active?"Fullscreen artwork":void 0,tabIndex:Fe.active?-1:void 0,onPointerMove:Fe.active?Fe.revealControls:void 0,onPointerDown:Fe.active?Fe.revealControls:void 0,"data-controls-visible":Fe.active&&Fe.controlsVisible,children:[w.jsx("div",{className:"artboard-wrap",children:w.jsx(zN,{document:a,selected:(ae==null?void 0:ae.id)??"",point:Ee&&(ae==null?void 0:ae.kind)==="mesh"?Ee.id:p,addLayer:D,linkedAxes:_,editPoint:Ri,setPoint:g,tool:v,view:S,model:B,mapping:ze,surfacePrint:nt,textureDetail:Rt/100,lit:Ke,inspection:b,onInspect:C=>{A(C),C&&Ne(!1)},playing:le,time:Be,seekRevision:ue,recording:Q,recordRevision:Te,recordDone:mr,change:_i,begin:si,end:Yn,cancel:xi,onTime:V,onError:be,handle:ye,fullscreen:Fe.active})}),Fe.active&&w.jsxs("button",{className:"exit-fullscreen","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:Fe.exit,children:[w.jsx(yT,{size:16})," Exit fullscreen"]}),S!=="2d"&&w.jsxs("div",{className:"mapping-note",children:[S==="custom"&&((Ye=B==null?void 0:B.detail)==null?void 0:Ye.hasColor)&&w.jsxs("label",{className:"texture-detail",children:[w.jsx("span",{children:"Texture detail"}),w.jsx("input",{type:"range",min:0,max:100,step:1,"aria-label":"Texture detail","aria-valuetext":`${Rt}%`,disabled:je,value:Rt,onChange:C=>J(C.currentTarget.valueAsNumber)}),w.jsxs("output",{children:[Rt,"%"]})]}),w.jsx("span",{children:nt?"Marks follow the surface. Click a mark to inspect its gradient color.":S!=="custom"?"The flat artwork follows each shape’s texture layout.":ze==="uv"?"The gradient follows the model’s UV map.":"Smooth wrap projects the gradient around the model."}),S==="custom"&&w.jsx("span",{children:"Imported geometry stays in this session."}),S==="custom"&&((tt=B==null?void 0:B.warnings)==null?void 0:tt.map(C=>w.jsx("span",{role:"status",children:C},C))),ne&&w.jsx("span",{role:"status",children:"Reading model…"}),j&&w.jsx("span",{role:"status",children:"Placing marks on the model…"}),L&&w.jsx("span",{role:"alert",className:"model-import-error",children:L})]}),b&&w.jsx(uU,{hit:b,layer:ji,editSource:C=>hr(b.layerId,C),addPoint:pr,close:()=>A(null),resume:()=>{A(null),Ne(!0)}}),se&&w.jsx("div",{className:"notice error",children:se})]})]}),ae&&w.jsxs("div",{className:"transport",children:[w.jsx("button",{className:"play-button","aria-label":le?"Pause":"Play",disabled:Q,onClick:()=>Ne(C=>!C),children:le?w.jsx(bT,{size:17}):w.jsx(ET,{size:17})}),w.jsx("button",{className:"icon-button","aria-label":"Restart",disabled:Q,onClick:()=>{A(null),V(0),Le(C=>C+1)},children:w.jsx(Cp,{size:16})}),w.jsxs("span",{className:"time-readout",children:[Be.toFixed(1).padStart(4,"0"),w.jsxs("em",{children:[" / ",a.duration.toFixed(1)," s"]})]}),w.jsx("input",{className:"timeline","aria-label":"Loop position",type:"range",min:0,max:a.duration,step:.01,value:Be,disabled:Q,onChange:C=>{A(null),V(+C.target.value),Le(k=>k+1)}}),w.jsx("span",{className:"loop-label",children:"∞ LOOP"}),w.jsx("span",{className:"separator"}),Q?w.jsxs(w.Fragment,{children:[w.jsxs("button",{className:"record active",onClick:()=>mr(ye.current.recorded),children:[w.jsx(RT,{size:14}),"Stop"]}),w.jsx("button",{onClick:gr,children:"Cancel"})]}):w.jsxs("button",{className:"record",disabled:S!=="2d"||ae.locked||!ae.visible,onClick:is,children:[w.jsx(lT,{size:14}),"Record gesture"]})]}),ae&&w.jsxs("div",{className:"bottom-note",children:[w.jsxs("span",{children:[w.jsx("span",{className:"keycap",children:"I"})," Interact"," ",w.jsx("span",{className:"keycap",children:"V"})," Edit points"," ",w.jsx("span",{className:"keycap",children:"space"})," Play / pause"]}),w.jsx("span",{children:"Every frame, yours."})]})]}),w.jsxs("aside",{className:`sidebar inspector ${xe==="inspector"?"mobile-open":""}`,children:[w.jsxs("div",{className:"panel-heading",children:[w.jsx("span",{children:ae?"GRADIENT PROPERTIES":"CANVAS PROPERTIES"}),w.jsx("button",{className:"mobile-only icon-button","aria-label":"Close inspector",onClick:()=>we(null),children:w.jsx(Go,{size:16})}),w.jsx(ly,{size:15})]}),ae&&Ee&&ke&&_e&&w.jsxs("fieldset",{disabled:ae.locked||Q,children:[w.jsxs("div",{className:"layer-properties",children:[w.jsx("input",{"aria-label":"Layer name",value:ae.name,maxLength:120,onFocus:si,onChange:C=>vt(k=>k.name=C.target.value,!1),onBlur:()=>{ae.name.trim()||vt(C=>C.name="Gradient",!1),Yn()}}),w.jsx("div",{className:"type-switch",children:["linear","radial","mesh"].map(C=>w.jsxs("button",{className:ae.kind===C?"active":"",onClick:()=>{vt(k=>k.kind=C),g(C==="mesh"?ae.points[0].id:ae.stops[0].id)},children:[C==="linear"?"◩":C==="radial"?"◉":"✣"," ",C[0].toUpperCase()+C.slice(1)]},C))}),w.jsxs("div",{className:"blend-row",children:[w.jsx("select",{"aria-label":"Blend mode",value:ae.blend,onChange:C=>vt(k=>k.blend=C.target.value),children:["normal","multiply","screen","overlay"].map(C=>w.jsx("option",{value:C,children:C[0].toUpperCase()+C.slice(1)},C))}),w.jsxs("label",{children:["Opacity"," ",w.jsx("input",{"aria-label":"Layer opacity",type:"number",min:0,max:100,value:Math.round(ae.opacity*100),onFocus:si,onChange:C=>vt(k=>k.opacity=Math.max(0,Math.min(100,+C.target.value))/100,!1),onBlur:Yn}),w.jsx("span",{children:"%"})]})]})]}),w.jsxs(ac,{title:"Color",detailsRef:He,children:[w.jsx("div",{className:"color-ramp",style:{background:I1(me,90)}}),w.jsxs("div",{className:"color-points",children:[(ae.kind==="mesh"?ae.points:ae.stops).map((C,k)=>w.jsx("button",{className:_e.id===C.id?"selected":"",style:{background:C.color},"aria-label":`Select color ${k+1}`,onClick:()=>g(C.id),children:w.jsx("span",{children:k+1})},C.id)),w.jsx("button",{className:"add-color","aria-label":"Add color",disabled:(ae.kind==="mesh"?ae.points.length:ae.stops.length)>=(ae.kind==="mesh"?16:8),onClick:()=>{const C=pi();vt(k=>{k.kind==="mesh"?k.points.push({...En(Ee),id:C,x:.5,y:.5}):k.stops.push({id:C,color:"#f0b598",position:.5,opacity:1})}),g(C)},children:w.jsx(Es,{size:14})})]}),w.jsxs("div",{className:"selected-color",children:[w.jsxs("span",{children:["Color"," ",(ae.kind==="mesh"?ae.points:ae.stops).findIndex(C=>C.id===_e.id)+1]}),w.jsx("button",{className:"icon-button","aria-label":"Delete selected color",disabled:(ae.kind==="mesh"?ae.points.length:ae.stops.length)<=(ae.kind==="mesh"?1:2),onClick:()=>vt(C=>{C.kind==="mesh"?C.points=C.points.filter(k=>k.id!==Ee.id):C.stops=C.stops.filter(k=>k.id!==ke.id)}),children:w.jsx(Wu,{size:13})})]}),w.jsx(A1,{value:_e.color,label:"Selected color",...jt,onChange:C=>vt(k=>{const Re=k.kind==="mesh"?k.points.find(Ue=>Ue.id===Ee.id):k.stops.find(Ue=>Ue.id===ke.id);Re.color=C},!1)}),w.jsx(on,{label:"Color opacity",value:_e.opacity,...jt,onChange:C=>vt(k=>{const Re=k.kind==="mesh"?k.points.find(Ue=>Ue.id===Ee.id):k.stops.find(Ue=>Ue.id===ke.id);Re.opacity=C},!1)}),ae.kind==="mesh"?w.jsx(LN,{point:Ee,linked:_,setLinked:x,onChange:Ri,...jt}):w.jsx(on,{label:"Stop position",value:ke.position,...jt,onChange:C=>vt(k=>k.stops.find(Re=>Re.id===ke.id).position=C,!1)}),w.jsxs("label",{className:"select-label",children:["Palette",w.jsxs("select",{value:"",onChange:C=>vt(k=>j1(k,Qr[+C.target.value].colors)),children:[w.jsx("option",{value:"",disabled:!0,children:"Choose a palette"}),Qr.map((C,k)=>w.jsx("option",{value:k,children:C.name},C.name))]})]})]}),w.jsxs(ac,{title:"Motion",children:[w.jsx("div",{className:"section-note",children:"These movements animate the whole layer. To stir a local area over time, use Record gesture in 2D."}),["spin","drift","wave","ripple","stir","flow"].map(C=>w.jsx(on,{label:C[0].toUpperCase()+C.slice(1),value:ae.motion[C],min:C==="spin"?-1:0,...jt,onChange:k=>vt(Re=>Re.motion[C]=k,!1)},C)),w.jsx(on,{label:"Motion scale",value:ae.motion.scale,min:.5,max:10,...jt,onChange:C=>vt(k=>k.motion.scale=C,!1)}),w.jsx(on,{label:"Phase offset",value:ae.motion.phase,...jt,onChange:C=>vt(k=>k.motion.phase=C,!1)}),w.jsxs("label",{className:"select-label",children:["Direction",w.jsxs("select",{value:ae.motion.direction>=0?1:-1,onChange:C=>vt(k=>k.motion.direction=+C.target.value),children:[w.jsx("option",{value:1,children:"Forward"}),w.jsx("option",{value:-1,children:"Reverse"})]})]})]}),w.jsxs(ac,{title:"Interaction",defaultOpen:!1,children:[w.jsx(on,{label:"Brush radius",value:ae.interaction.radius,min:.03,...jt,onChange:C=>vt(k=>k.interaction.radius=C,!1)}),w.jsx(on,{label:"Brush strength",value:ae.interaction.strength,max:2,...jt,onChange:C=>vt(k=>k.interaction.strength=C,!1)}),w.jsx(on,{label:"Trail decay",value:ae.interaction.decay,min:.1,max:3,...jt,onChange:C=>vt(k=>k.interaction.decay=C,!1)}),w.jsx("p",{className:"muted",children:ae.gesture.length?`${ae.gesture.length} recorded samples · saved with project`:"Record a gesture to keep your movement."}),ae.gesture.length>0&&w.jsxs("button",{onClick:()=>vt(C=>C.gesture=[]),children:[w.jsx(Wu,{size:13}),"Clear recording"]})]}),w.jsxs(ac,{title:"Surface",children:[w.jsx("div",{className:"surface-switch",children:Jr.map(C=>w.jsx("button",{"aria-pressed":ae.surface.kind===C,className:ae.surface.kind===C?"active":"",onClick:()=>vt(k=>k.surface.kind=C),children:UT[C]},C))}),(ae.surface.kind==="halftone"||ae.surface.kind==="dither"||Rp(ae.surface.kind))&&w.jsx(on,{label:ae.surface.kind==="dither"?"Pixel size":ae.surface.kind==="halftone"&&ae.surface.halftoneMode==="overlay"?"Pattern spacing":"Spacing",value:ae.surface.spacing,min:2,max:40,step:1,...jt,onChange:C=>vt(k=>{k.surface.spacing=C},!1)}),(ae.surface.kind==="dither"||Rp(ae.surface.kind))&&w.jsx(on,{label:"Ink amount",value:ae.surface.ink,min:.05,...jt,onChange:C=>vt(k=>{k.surface.ink=C},!1)}),Rp(ae.surface.kind)&&w.jsx(on,{label:"Line angle (°)",value:ae.surface.lineAngle,min:-180,max:180,step:1,...jt,onChange:C=>vt(k=>{k.surface.lineAngle=C},!1)}),ae.surface.kind==="halftone"&&w.jsxs(w.Fragment,{children:[ae.surface.halftoneMode==="dots"?w.jsx(on,{label:"Dot size",min:.1,max:.98,value:ae.surface.dotSize,...jt,onChange:C=>vt(k=>{k.surface.dotSize=C},!1)}):w.jsx("button",{className:"subtle-button",onClick:()=>vt(C=>{C.surface.halftoneMode="dots"}),children:"Convert overlay to colored dots"}),w.jsx(on,{label:ae.surface.halftoneMode==="dots"?"Size variation":"Contrast",value:ae.surface.contrast,...jt,onChange:C=>vt(k=>{k.surface.contrast=C},!1)}),w.jsx(on,{label:"Color retention",value:ae.surface.retention,...jt,onChange:C=>vt(k=>{k.surface.retention=C},!1)})]}),ae.surface.kind==="tiles"&&w.jsxs(w.Fragment,{children:[w.jsx("p",{className:"muted",children:"Adaptive squares · spacing uses a 700-unit canvas height."}),w.jsx(on,{label:"Minimum cell size",value:ae.surface.minCell,min:2,max:32,step:1,...jt,onChange:C=>vt(k=>{k.surface.minCell=C,k.surface.maxCell=Math.max(C,k.surface.maxCell),k.surface.gap=Math.min(C*.8,k.surface.gap)},!1)}),w.jsx(on,{label:"Maximum cell size",value:ae.surface.maxCell,min:ae.surface.minCell,max:128,step:1,...jt,onChange:C=>vt(k=>{k.surface.maxCell=C},!1)}),w.jsx(on,{label:"Subdivision detail",value:ae.surface.detail,min:.01,max:1,...jt,onChange:C=>vt(k=>{k.surface.detail=C},!1)}),w.jsx(on,{label:"Gutter width",value:ae.surface.gap,min:0,max:Math.min(8,ae.surface.minCell*.8),step:.1,...jt,onChange:C=>vt(k=>{k.surface.gap=C},!1)}),w.jsxs("label",{className:"check-row",children:[w.jsx("input",{type:"checkbox",checked:ae.surface.numerals,onChange:C=>vt(k=>{k.surface.numerals=C.target.checked})}),"00–99 numerals"]})]}),(ae.surface.kind==="tiles"||ae.surface.kind==="organic-lines")&&w.jsx(on,{label:"Black cutoff",value:ae.surface.blackCutoff,max:.5,...jt,onChange:C=>vt(k=>{k.surface.blackCutoff=C},!1)}),w.jsx(on,{label:"Grain",value:ae.surface.grain,max:.3,step:.005,...jt,onChange:C=>vt(k=>k.surface.grain=C,!1)}),w.jsx(on,{label:"Anti-banding noise",value:ae.surface.dither,...jt,onChange:C=>vt(k=>k.surface.dither=C,!1)}),w.jsx(on,{label:"Luminosity",value:ae.surface.glow,max:.5,...jt,onChange:C=>vt(k=>k.surface.glow=C,!1)}),w.jsx(on,{label:"Edge falloff",value:ae.surface.edge,...jt,onChange:C=>vt(k=>k.surface.edge=C,!1)}),w.jsx("button",{className:"subtle-button",onClick:()=>vt($N),children:"Clean static"})]})]}),w.jsx(ac,{title:"Canvas",defaultOpen:!ae,children:w.jsxs("fieldset",{disabled:Q,children:[w.jsx(on,{label:"Loop duration",value:a.duration,min:2,max:60,step:1,...jt,onChange:C=>mn(k=>k.duration=C,!1)}),w.jsxs("label",{className:"check-row",children:[w.jsx("input",{type:"checkbox",checked:a.background===null,onChange:C=>mn(k=>k.background=C.target.checked?null:"#141516")}),"Transparent background"]}),a.background&&w.jsx(A1,{value:a.background,label:"Canvas background",...jt,onChange:C=>mn(k=>k.background=C,!1)}),w.jsxs("div",{className:"canvas-bottom-actions",children:[w.jsxs("button",{onClick:te,children:[w.jsx(Cp,{size:14}),"Reset"]}),w.jsxs("button",{onClick:async()=>{try{await Ti.setDefault(i.current),$("Current design is the default for new projects and Reset.")}catch(C){$(C.message)}},children:[w.jsx(wT,{size:14}),"Set as default"]})]})]})})]})]}),w.jsxs("nav",{className:"mobile-nav",children:[w.jsxs("button",{onClick:()=>we("layers"),children:[w.jsx(mT,{size:17}),"Layers & presets"]}),w.jsxs("button",{onClick:()=>we("inspector"),children:[w.jsx(ly,{size:17}),"Properties"]})]}),T&&w.jsxs("div",{className:"toast",role:"status",children:[w.jsx("span",{children:T}),w.jsx("button",{"aria-label":"Dismiss message",onClick:()=>$(""),children:w.jsx(Go,{size:15})})]}),ct&&w.jsx(cU,{document:a,preview:ye.current,objectView:S!=="2d",close:()=>ot(!1)}),gt&&w.jsx("div",{className:"modal-backdrop",children:w.jsxs("section",{className:"modal projects-modal",role:"dialog","aria-modal":"true","aria-label":"My projects",children:[w.jsxs("header",{children:[w.jsxs("div",{children:[w.jsx("span",{className:"eyebrow",children:"YOUR LOCAL COLLECTION"}),w.jsx("h2",{children:"My projects"})]}),w.jsx("button",{"aria-label":"Close projects",className:"icon-button",onClick:()=>xt(!1),children:w.jsx(Go,{size:20})})]}),w.jsx("p",{className:"muted",children:"Saved in this browser. Export project files to keep a portable backup."}),w.jsxs("div",{className:"project-actions",children:[w.jsxs("button",{onClick:()=>ti("blank"),disabled:q,children:[w.jsx(Es,{size:16}),"New canvas"]}),w.jsxs("button",{onClick:()=>ti("default"),disabled:q,children:[w.jsx(Es,{size:16}),"New from default"]}),w.jsxs("button",{onClick:()=>{var C;return(C=Ae.current)==null?void 0:C.click()},children:[w.jsx(cy,{size:16}),"Import project"]}),w.jsx("button",{onClick:async()=>{try{const C=await Ti.backups();if(!C.length){$("No original project backups are available yet.");return}const k=Object.fromEntries(C.map(Re=>[`${Re.id}.gradient.json`,Ls(JSON.stringify(Re.original,null,2))]));sM(new Blob([rM(k)],{type:"application/zip"}),"gradient-original-backups.zip")}catch(C){$(C.message)}},children:"Original backups"})]}),w.jsx("div",{className:"project-list",children:lt.map(C=>{var k,Re;return w.jsxs("div",{children:[w.jsxs("button",{onClick:()=>{An(En(C),!0),xt(!1)},children:[w.jsx("span",{className:"project-swatch",style:{background:((Re=(k=C.layers[0])==null?void 0:k.points[0])==null?void 0:Re.color)??C.background??"transparent"}}),w.jsx("strong",{children:C.name}),w.jsxs("small",{children:[C.layers.length," layers · ",C.duration,"s"]})]}),C.id!==a.id&&w.jsx("button",{"aria-label":`Delete project ${C.name}`,onClick:async()=>{await Ti.remove(C.id),ka()},children:w.jsx(Wu,{size:15})})]},C.id)})})]})}),w.jsx("input",{ref:Ge,type:"file",multiple:!0,accept:".glb,.gltf,.bin,.obj,.mtl,.jpg,.jpeg,.png","aria-label":"Local 3D model files",hidden:!0,onChange:C=>{const k=Array.from(C.currentTarget.files??[]);C.currentTarget.value="",sl(k)}}),w.jsx("input",{ref:Ae,type:"file",hidden:!0,accept:".json,.gradient.json",onChange:async C=>{var Re;const k=(Re=C.target.files)==null?void 0:Re[0];if(k)try{if(k.size>2e6)throw Error("Project exceeds the 2 MB limit.");const Ue=Jo(await Ti.importProject(await k.text()));An(Ue,!0),xt(!1),$(Up()||"Project imported.")}catch(Ue){$(Ue.message)}finally{C.target.value=""}}})]}):w.jsx("main",{className:"studio-loading",role:"status",children:"Opening your studio…"})}$E.createRoot(document.getElementById("root")).render(w.jsx(dU,{}));export{jn as B,N0 as D,xa as F,mU as I,Tn as M,Mn as N,es as Q,ki as R,AS as S,pt as V,he as a,vS as b,hn as c,Tt as d};
