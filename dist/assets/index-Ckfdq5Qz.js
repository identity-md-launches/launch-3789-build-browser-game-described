(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var nv={exports:{}},yu={},iv={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var al=Symbol.for("react.element"),dy=Symbol.for("react.portal"),py=Symbol.for("react.fragment"),my=Symbol.for("react.strict_mode"),gy=Symbol.for("react.profiler"),vy=Symbol.for("react.provider"),_y=Symbol.for("react.context"),xy=Symbol.for("react.forward_ref"),yy=Symbol.for("react.suspense"),My=Symbol.for("react.memo"),Sy=Symbol.for("react.lazy"),Am=Symbol.iterator;function wy(t){return t===null||typeof t!="object"?null:(t=Am&&t[Am]||t["@@iterator"],typeof t=="function"?t:null)}var rv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sv=Object.assign,av={};function Fa(t,e,n){this.props=t,this.context=e,this.refs=av,this.updater=n||rv}Fa.prototype.isReactComponent={};Fa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Fa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ov(){}ov.prototype=Fa.prototype;function Kd(t,e,n){this.props=t,this.context=e,this.refs=av,this.updater=n||rv}var Zd=Kd.prototype=new ov;Zd.constructor=Kd;sv(Zd,Fa.prototype);Zd.isPureReactComponent=!0;var bm=Array.isArray,lv=Object.prototype.hasOwnProperty,Jd={current:null},cv={key:!0,ref:!0,__self:!0,__source:!0};function uv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)lv.call(e,i)&&!cv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:al,type:t,key:s,ref:a,props:r,_owner:Jd.current}}function Ey(t,e){return{$$typeof:al,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Qd(t){return typeof t=="object"&&t!==null&&t.$$typeof===al}function Ty(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Rm=/\/+/g;function Yu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ty(""+t.key):e.toString(36)}function pc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case al:case dy:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Yu(a,0):i,bm(r)?(n="",t!=null&&(n=t.replace(Rm,"$&/")+"/"),pc(r,e,n,"",function(c){return c})):r!=null&&(Qd(r)&&(r=Ey(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Rm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",bm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Yu(s,o);a+=pc(s,e,n,l,r)}else if(l=wy(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Yu(s,o++),a+=pc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function ml(t,e,n){if(t==null)return t;var i=[],r=0;return pc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ay(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Bn={current:null},mc={transition:null},by={ReactCurrentDispatcher:Bn,ReactCurrentBatchConfig:mc,ReactCurrentOwner:Jd};function fv(){throw Error("act(...) is not supported in production builds of React.")}mt.Children={map:ml,forEach:function(t,e,n){ml(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ml(t,function(){e++}),e},toArray:function(t){return ml(t,function(e){return e})||[]},only:function(t){if(!Qd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};mt.Component=Fa;mt.Fragment=py;mt.Profiler=gy;mt.PureComponent=Kd;mt.StrictMode=my;mt.Suspense=yy;mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=by;mt.act=fv;mt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=sv({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Jd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)lv.call(e,l)&&!cv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:al,type:t.type,key:r,ref:s,props:i,_owner:a}};mt.createContext=function(t){return t={$$typeof:_y,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:vy,_context:t},t.Consumer=t};mt.createElement=uv;mt.createFactory=function(t){var e=uv.bind(null,t);return e.type=t,e};mt.createRef=function(){return{current:null}};mt.forwardRef=function(t){return{$$typeof:xy,render:t}};mt.isValidElement=Qd;mt.lazy=function(t){return{$$typeof:Sy,_payload:{_status:-1,_result:t},_init:Ay}};mt.memo=function(t,e){return{$$typeof:My,type:t,compare:e===void 0?null:e}};mt.startTransition=function(t){var e=mc.transition;mc.transition={};try{t()}finally{mc.transition=e}};mt.unstable_act=fv;mt.useCallback=function(t,e){return Bn.current.useCallback(t,e)};mt.useContext=function(t){return Bn.current.useContext(t)};mt.useDebugValue=function(){};mt.useDeferredValue=function(t){return Bn.current.useDeferredValue(t)};mt.useEffect=function(t,e){return Bn.current.useEffect(t,e)};mt.useId=function(){return Bn.current.useId()};mt.useImperativeHandle=function(t,e,n){return Bn.current.useImperativeHandle(t,e,n)};mt.useInsertionEffect=function(t,e){return Bn.current.useInsertionEffect(t,e)};mt.useLayoutEffect=function(t,e){return Bn.current.useLayoutEffect(t,e)};mt.useMemo=function(t,e){return Bn.current.useMemo(t,e)};mt.useReducer=function(t,e,n){return Bn.current.useReducer(t,e,n)};mt.useRef=function(t){return Bn.current.useRef(t)};mt.useState=function(t){return Bn.current.useState(t)};mt.useSyncExternalStore=function(t,e,n){return Bn.current.useSyncExternalStore(t,e,n)};mt.useTransition=function(){return Bn.current.useTransition()};mt.version="18.3.1";iv.exports=mt;var yo=iv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ry=yo,Cy=Symbol.for("react.element"),Py=Symbol.for("react.fragment"),Ly=Object.prototype.hasOwnProperty,Dy=Ry.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Iy={key:!0,ref:!0,__self:!0,__source:!0};function hv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ly.call(e,i)&&!Iy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Cy,type:t,key:s,ref:a,props:r,_owner:Dy.current}}yu.Fragment=Py;yu.jsx=hv;yu.jsxs=hv;nv.exports=yu;var dv=nv.exports;const Ny="arcade-sdk",Uy="arcade-host",pv=2,sh=/^[a-z][a-z0-9-]{1,23}$/,mv=4096;let gc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Cm=!1,ah=new Set,oh="",lh=null,Mo=!1,ch=null,uo=!1,vc="",fo=null;function ss(t){window.parent!==window&&window.parent.postMessage({ns:Ny,v:pv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Uy||e.v!==pv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(ah=new Set(e.owned.filter(n=>typeof n=="string"&&sh.test(n))),typeof e.saved=="string"&&e.saved.length<=mv&&(oh=e.saved),uo=e.store===!0,vc=typeof e.coin=="string"&&sh.test(e.coin)?e.coin:"",fo==null||fo(),fo=null):e.type==="continue"&&Mo&&lh?(Mo=!1,lh()):e.type==="pause"&&ch&&ch())});function Fy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);fo=()=>{window.clearTimeout(n),e()},ss({type:"hello"})})}const xn={ready(){Cm||(Cm=!0,ss({type:"ready"}))},gameplayStart(){Mo=!1,ss({type:"gameplayStart"})},gameOver(t,e){Mo=!e,ss({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){gc=t},owns(t){return ah.has(t)},setOwnedForPreview(t){ah=new Set(t.filter(e=>sh.test(e)))},onContinue(t){lh=t},onPause(t){ch=t},hasStore(){return uo},hasContinue(){return uo&&vc!==""},openStore(){uo&&ss({type:"store"})},offerContinue(){uo&&vc&&Mo&&ss({type:"store",item:vc})},loadSaved(){return oh},save(t){t.length>mv||(oh=t,ss({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...gc,stats:{...gc.stats},camera:[...gc.camera]}),writable:!1,configurable:!1});var gv={exports:{}},li={},vv={exports:{}},_v={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(Y,H){var W=Y.length;Y.push(H);e:for(;0<W;){var Z=W-1>>>1,fe=Y[Z];if(0<r(fe,H))Y[Z]=H,Y[W]=fe,W=Z;else break e}}function n(Y){return Y.length===0?null:Y[0]}function i(Y){if(Y.length===0)return null;var H=Y[0],W=Y.pop();if(W!==H){Y[0]=W;e:for(var Z=0,fe=Y.length,Se=fe>>>1;Z<Se;){var U=2*(Z+1)-1,O=Y[U],Q=U+1,oe=Y[Q];if(0>r(O,W))Q<fe&&0>r(oe,O)?(Y[Z]=oe,Y[Q]=W,Z=Q):(Y[Z]=O,Y[U]=W,Z=U);else if(Q<fe&&0>r(oe,W))Y[Z]=oe,Y[Q]=W,Z=Q;else break e}}return H}function r(Y,H){var W=Y.sortIndex-H.sortIndex;return W!==0?W:Y.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,p=null,h=3,g=!1,m=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(Y){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=Y)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function S(Y){if(M=!1,y(Y),!m)if(n(l)!==null)m=!0,G(E);else{var H=n(c);H!==null&&B(S,H.startTime-Y)}}function E(Y,H){m=!1,M&&(M=!1,f(x),x=-1),g=!0;var W=h;try{for(y(H),p=n(l);p!==null&&(!(p.expirationTime>H)||Y&&!P());){var Z=p.callback;if(typeof Z=="function"){p.callback=null,h=p.priorityLevel;var fe=Z(p.expirationTime<=H);H=t.unstable_now(),typeof fe=="function"?p.callback=fe:p===n(l)&&i(l),y(H)}else i(l);p=n(l)}if(p!==null)var Se=!0;else{var U=n(c);U!==null&&B(S,U.startTime-H),Se=!1}return Se}finally{p=null,h=W,g=!1}}var T=!1,v=null,x=-1,C=5,b=-1;function P(){return!(t.unstable_now()-b<C)}function I(){if(v!==null){var Y=t.unstable_now();b=Y;var H=!0;try{H=v(!0,Y)}finally{H?V():(T=!1,v=null)}}else T=!1}var V;if(typeof d=="function")V=function(){d(I)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,X=D.port2;D.port1.onmessage=I,V=function(){X.postMessage(null)}}else V=function(){_(I,0)};function G(Y){v=Y,T||(T=!0,V())}function B(Y,H){x=_(function(){Y(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(Y){Y.callback=null},t.unstable_continueExecution=function(){m||g||(m=!0,G(E))},t.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<Y?Math.floor(1e3/Y):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(Y){switch(h){case 1:case 2:case 3:var H=3;break;default:H=h}var W=h;h=H;try{return Y()}finally{h=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(Y,H){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var W=h;h=Y;try{return H()}finally{h=W}},t.unstable_scheduleCallback=function(Y,H,W){var Z=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Z+W:Z):W=Z,Y){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=W+fe,Y={id:u++,callback:H,priorityLevel:Y,startTime:W,expirationTime:fe,sortIndex:-1},W>Z?(Y.sortIndex=W,e(c,Y),n(l)===null&&Y===n(c)&&(M?(f(x),x=-1):M=!0,B(S,W-Z))):(Y.sortIndex=fe,e(l,Y),m||g||(m=!0,G(E))),Y},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(Y){var H=h;return function(){var W=h;h=H;try{return Y.apply(this,arguments)}finally{h=W}}}})(_v);vv.exports=_v;var Oy=vv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zy=yo,oi=Oy;function Me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xv=new Set,No={};function Es(t,e){wa(t,e),wa(t+"Capture",e)}function wa(t,e){for(No[t]=e,t=0;t<e.length;t++)xv.add(e[t])}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uh=Object.prototype.hasOwnProperty,ky=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pm={},Lm={};function By(t){return uh.call(Lm,t)?!0:uh.call(Pm,t)?!1:ky.test(t)?Lm[t]=!0:(Pm[t]=!0,!1)}function Hy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Gy(t,e,n,i){if(e===null||typeof e>"u"||Hy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Hn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){vn[t]=new Hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];vn[e]=new Hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){vn[t]=new Hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){vn[t]=new Hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){vn[t]=new Hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){vn[t]=new Hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){vn[t]=new Hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){vn[t]=new Hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){vn[t]=new Hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var jd=/[\-:]([a-z])/g;function ep(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(jd,ep);vn[e]=new Hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(jd,ep);vn[e]=new Hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(jd,ep);vn[e]=new Hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){vn[t]=new Hn(t,1,!1,t.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){vn[t]=new Hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function tp(t,e,n,i){var r=vn.hasOwnProperty(e)?vn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Gy(e,n,r,i)&&(n=null),i||r===null?By(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var gr=zy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,gl=Symbol.for("react.element"),Qs=Symbol.for("react.portal"),js=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),fh=Symbol.for("react.profiler"),yv=Symbol.for("react.provider"),Mv=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),hh=Symbol.for("react.suspense"),dh=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Sv=Symbol.for("react.offscreen"),Dm=Symbol.iterator;function Ga(t){return t===null||typeof t!="object"?null:(t=Dm&&t[Dm]||t["@@iterator"],typeof t=="function"?t:null)}var qt=Object.assign,qu;function ho(t){if(qu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+t}var $u=!1;function Ku(t,e){if(!t||$u)return"";$u=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{$u=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ho(t):""}function Vy(t){switch(t.tag){case 5:return ho(t.type);case 16:return ho("Lazy");case 13:return ho("Suspense");case 19:return ho("SuspenseList");case 0:case 2:case 15:return t=Ku(t.type,!1),t;case 11:return t=Ku(t.type.render,!1),t;case 1:return t=Ku(t.type,!0),t;default:return""}}function ph(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case js:return"Fragment";case Qs:return"Portal";case fh:return"Profiler";case np:return"StrictMode";case hh:return"Suspense";case dh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Mv:return(t.displayName||"Context")+".Consumer";case yv:return(t._context.displayName||"Context")+".Provider";case ip:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rp:return e=t.displayName||null,e!==null?e:ph(t.type)||"Memo";case Ar:e=t._payload,t=t._init;try{return ph(t(e))}catch{}}return null}function Wy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ph(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Wr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Xy(t){var e=wv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function vl(t){t._valueTracker||(t._valueTracker=Xy(t))}function Ev(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=wv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mh(t,e){var n=e.checked;return qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Im(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Wr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Tv(t,e){e=e.checked,e!=null&&tp(t,"checked",e,!1)}function gh(t,e){Tv(t,e);var n=Wr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vh(t,e.type,n):e.hasOwnProperty("defaultValue")&&vh(t,e.type,Wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Nm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vh(t,e,n){(e!=="number"||Fc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var po=Array.isArray;function fa(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Wr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function _h(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return qt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Um(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Me(92));if(po(n)){if(1<n.length)throw Error(Me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Wr(n)}}function Av(t,e){var n=Wr(e.value),i=Wr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Fm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function bv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?bv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var _l,Rv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Uo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var So={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yy=["Webkit","ms","Moz","O"];Object.keys(So).forEach(function(t){Yy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),So[e]=So[t]})});function Cv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||So.hasOwnProperty(t)&&So[t]?(""+e).trim():e+"px"}function Pv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Cv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var qy=qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yh(t,e){if(e){if(qy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Mh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sh=null;function sp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wh=null,ha=null,da=null;function Om(t){if(t=cl(t)){if(typeof wh!="function")throw Error(Me(280));var e=t.stateNode;e&&(e=Tu(e),wh(t.stateNode,t.type,e))}}function Lv(t){ha?da?da.push(t):da=[t]:ha=t}function Dv(){if(ha){var t=ha,e=da;if(da=ha=null,Om(t),e)for(t=0;t<e.length;t++)Om(e[t])}}function Iv(t,e){return t(e)}function Nv(){}var Zu=!1;function Uv(t,e,n){if(Zu)return t(e,n);Zu=!0;try{return Iv(t,e,n)}finally{Zu=!1,(ha!==null||da!==null)&&(Nv(),Dv())}}function Fo(t,e){var n=t.stateNode;if(n===null)return null;var i=Tu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Me(231,e,typeof n));return n}var Eh=!1;if(ur)try{var Va={};Object.defineProperty(Va,"passive",{get:function(){Eh=!0}}),window.addEventListener("test",Va,Va),window.removeEventListener("test",Va,Va)}catch{Eh=!1}function $y(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var wo=!1,Oc=null,zc=!1,Th=null,Ky={onError:function(t){wo=!0,Oc=t}};function Zy(t,e,n,i,r,s,a,o,l){wo=!1,Oc=null,$y.apply(Ky,arguments)}function Jy(t,e,n,i,r,s,a,o,l){if(Zy.apply(this,arguments),wo){if(wo){var c=Oc;wo=!1,Oc=null}else throw Error(Me(198));zc||(zc=!0,Th=c)}}function Ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Fv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zm(t){if(Ts(t)!==t)throw Error(Me(188))}function Qy(t){var e=t.alternate;if(!e){if(e=Ts(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return zm(r),t;if(s===i)return zm(r),e;s=s.sibling}throw Error(Me(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Me(189))}}if(n.alternate!==i)throw Error(Me(190))}if(n.tag!==3)throw Error(Me(188));return n.stateNode.current===n?t:e}function Ov(t){return t=Qy(t),t!==null?zv(t):null}function zv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=zv(t);if(e!==null)return e;t=t.sibling}return null}var kv=oi.unstable_scheduleCallback,km=oi.unstable_cancelCallback,jy=oi.unstable_shouldYield,eM=oi.unstable_requestPaint,Jt=oi.unstable_now,tM=oi.unstable_getCurrentPriorityLevel,ap=oi.unstable_ImmediatePriority,Bv=oi.unstable_UserBlockingPriority,kc=oi.unstable_NormalPriority,nM=oi.unstable_LowPriority,Hv=oi.unstable_IdlePriority,Mu=null,Wi=null;function iM(t){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var Ci=Math.clz32?Math.clz32:aM,rM=Math.log,sM=Math.LN2;function aM(t){return t>>>=0,t===0?32:31-(rM(t)/sM|0)|0}var xl=64,yl=4194304;function mo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Bc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=mo(o):(s&=a,s!==0&&(i=mo(s)))}else a=n&~r,a!==0?i=mo(a):s!==0&&(i=mo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ci(e),r=1<<n,i|=t[n],e&=~r;return i}function oM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ci(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=oM(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Ah(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Gv(){var t=xl;return xl<<=1,!(xl&4194240)&&(xl=64),t}function Ju(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ol(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ci(e),t[e]=n}function cM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function op(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Tt=0;function Vv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Wv,lp,Xv,Yv,qv,bh=!1,Ml=[],Fr=null,Or=null,zr=null,Oo=new Map,zo=new Map,Cr=[],uM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bm(t,e){switch(t){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":Oo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(e.pointerId)}}function Wa(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=cl(e),e!==null&&lp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function fM(t,e,n,i,r){switch(e){case"focusin":return Fr=Wa(Fr,t,e,n,i,r),!0;case"dragenter":return Or=Wa(Or,t,e,n,i,r),!0;case"mouseover":return zr=Wa(zr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Oo.set(s,Wa(Oo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,zo.set(s,Wa(zo.get(s)||null,t,e,n,i,r)),!0}return!1}function $v(t){var e=ls(t.target);if(e!==null){var n=Ts(e);if(n!==null){if(e=n.tag,e===13){if(e=Fv(n),e!==null){t.blockedOn=e,qv(t.priority,function(){Xv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _c(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sh=i,n.target.dispatchEvent(i),Sh=null}else return e=cl(n),e!==null&&lp(e),t.blockedOn=n,!1;e.shift()}return!0}function Hm(t,e,n){_c(t)&&n.delete(e)}function hM(){bh=!1,Fr!==null&&_c(Fr)&&(Fr=null),Or!==null&&_c(Or)&&(Or=null),zr!==null&&_c(zr)&&(zr=null),Oo.forEach(Hm),zo.forEach(Hm)}function Xa(t,e){t.blockedOn===e&&(t.blockedOn=null,bh||(bh=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,hM)))}function ko(t){function e(r){return Xa(r,t)}if(0<Ml.length){Xa(Ml[0],t);for(var n=1;n<Ml.length;n++){var i=Ml[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Fr!==null&&Xa(Fr,t),Or!==null&&Xa(Or,t),zr!==null&&Xa(zr,t),Oo.forEach(e),zo.forEach(e),n=0;n<Cr.length;n++)i=Cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Cr.length&&(n=Cr[0],n.blockedOn===null);)$v(n),n.blockedOn===null&&Cr.shift()}var pa=gr.ReactCurrentBatchConfig,Hc=!0;function dM(t,e,n,i){var r=Tt,s=pa.transition;pa.transition=null;try{Tt=1,cp(t,e,n,i)}finally{Tt=r,pa.transition=s}}function pM(t,e,n,i){var r=Tt,s=pa.transition;pa.transition=null;try{Tt=4,cp(t,e,n,i)}finally{Tt=r,pa.transition=s}}function cp(t,e,n,i){if(Hc){var r=Rh(t,e,n,i);if(r===null)lf(t,e,i,Gc,n),Bm(t,i);else if(fM(r,t,e,n,i))i.stopPropagation();else if(Bm(t,i),e&4&&-1<uM.indexOf(t)){for(;r!==null;){var s=cl(r);if(s!==null&&Wv(s),s=Rh(t,e,n,i),s===null&&lf(t,e,i,Gc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else lf(t,e,i,null,n)}}var Gc=null;function Rh(t,e,n,i){if(Gc=null,t=sp(i),t=ls(t),t!==null)if(e=Ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Fv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Gc=t,null}function Kv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tM()){case ap:return 1;case Bv:return 4;case kc:case nM:return 16;case Hv:return 536870912;default:return 16}default:return 16}}var Dr=null,up=null,xc=null;function Zv(){if(xc)return xc;var t,e=up,n=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return xc=r.slice(t,1<i?1-i:void 0)}function yc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Sl(){return!0}function Gm(){return!1}function ci(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Sl:Gm,this.isPropagationStopped=Gm,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Sl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Sl)},persist:function(){},isPersistent:Sl}),e}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fp=ci(Oa),ll=qt({},Oa,{view:0,detail:0}),mM=ci(ll),Qu,ju,Ya,Su=qt({},ll,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ya&&(Ya&&t.type==="mousemove"?(Qu=t.screenX-Ya.screenX,ju=t.screenY-Ya.screenY):ju=Qu=0,Ya=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:ju}}),Vm=ci(Su),gM=qt({},Su,{dataTransfer:0}),vM=ci(gM),_M=qt({},ll,{relatedTarget:0}),ef=ci(_M),xM=qt({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),yM=ci(xM),MM=qt({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),SM=ci(MM),wM=qt({},Oa,{data:0}),Wm=ci(wM),EM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=AM[t])?!!e[t]:!1}function hp(){return bM}var RM=qt({},ll,{key:function(t){if(t.key){var e=EM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?TM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hp,charCode:function(t){return t.type==="keypress"?yc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),CM=ci(RM),PM=qt({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=ci(PM),LM=qt({},ll,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hp}),DM=ci(LM),IM=qt({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),NM=ci(IM),UM=qt({},Su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),FM=ci(UM),OM=[9,13,27,32],dp=ur&&"CompositionEvent"in window,Eo=null;ur&&"documentMode"in document&&(Eo=document.documentMode);var zM=ur&&"TextEvent"in window&&!Eo,Jv=ur&&(!dp||Eo&&8<Eo&&11>=Eo),Ym=" ",qm=!1;function Qv(t,e){switch(t){case"keyup":return OM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ea=!1;function kM(t,e){switch(t){case"compositionend":return jv(e);case"keypress":return e.which!==32?null:(qm=!0,Ym);case"textInput":return t=e.data,t===Ym&&qm?null:t;default:return null}}function BM(t,e){if(ea)return t==="compositionend"||!dp&&Qv(t,e)?(t=Zv(),xc=up=Dr=null,ea=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Jv&&e.locale!=="ko"?null:e.data;default:return null}}var HM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $m(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!HM[t.type]:e==="textarea"}function e_(t,e,n,i){Lv(i),e=Vc(e,"onChange"),0<e.length&&(n=new fp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var To=null,Bo=null;function GM(t){f_(t,0)}function wu(t){var e=ia(t);if(Ev(e))return t}function VM(t,e){if(t==="change")return e}var t_=!1;if(ur){var tf;if(ur){var nf="oninput"in document;if(!nf){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),nf=typeof Km.oninput=="function"}tf=nf}else tf=!1;t_=tf&&(!document.documentMode||9<document.documentMode)}function Zm(){To&&(To.detachEvent("onpropertychange",n_),Bo=To=null)}function n_(t){if(t.propertyName==="value"&&wu(Bo)){var e=[];e_(e,Bo,t,sp(t)),Uv(GM,e)}}function WM(t,e,n){t==="focusin"?(Zm(),To=e,Bo=n,To.attachEvent("onpropertychange",n_)):t==="focusout"&&Zm()}function XM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wu(Bo)}function YM(t,e){if(t==="click")return wu(e)}function qM(t,e){if(t==="input"||t==="change")return wu(e)}function $M(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Di=typeof Object.is=="function"?Object.is:$M;function Ho(t,e){if(Di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!uh.call(e,r)||!Di(t[r],e[r]))return!1}return!0}function Jm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qm(t,e){var n=Jm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jm(n)}}function i_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?i_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function r_(){for(var t=window,e=Fc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Fc(t.document)}return e}function pp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function KM(t){var e=r_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&i_(n.ownerDocument.documentElement,n)){if(i!==null&&pp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Qm(n,s);var a=Qm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ZM=ur&&"documentMode"in document&&11>=document.documentMode,ta=null,Ch=null,Ao=null,Ph=!1;function jm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ph||ta==null||ta!==Fc(i)||(i=ta,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ao&&Ho(Ao,i)||(Ao=i,i=Vc(Ch,"onSelect"),0<i.length&&(e=new fp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ta)))}function wl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var na={animationend:wl("Animation","AnimationEnd"),animationiteration:wl("Animation","AnimationIteration"),animationstart:wl("Animation","AnimationStart"),transitionend:wl("Transition","TransitionEnd")},rf={},s_={};ur&&(s_=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function Eu(t){if(rf[t])return rf[t];if(!na[t])return t;var e=na[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in s_)return rf[t]=e[n];return t}var a_=Eu("animationend"),o_=Eu("animationiteration"),l_=Eu("animationstart"),c_=Eu("transitionend"),u_=new Map,e0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(t,e){u_.set(t,e),Es(e,[t])}for(var sf=0;sf<e0.length;sf++){var af=e0[sf],JM=af.toLowerCase(),QM=af[0].toUpperCase()+af.slice(1);qr(JM,"on"+QM)}qr(a_,"onAnimationEnd");qr(o_,"onAnimationIteration");qr(l_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(c_,"onTransitionEnd");wa("onMouseEnter",["mouseout","mouseover"]);wa("onMouseLeave",["mouseout","mouseover"]);wa("onPointerEnter",["pointerout","pointerover"]);wa("onPointerLeave",["pointerout","pointerover"]);Es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Es("onBeforeInput",["compositionend","keypress","textInput","paste"]);Es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jM=new Set("cancel close invalid load scroll toggle".split(" ").concat(go));function t0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Jy(i,e,void 0,t),t.currentTarget=null}function f_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;t0(r,o,c),s=l}}}if(zc)throw t=Th,zc=!1,Th=null,t}function Ut(t,e){var n=e[Uh];n===void 0&&(n=e[Uh]=new Set);var i=t+"__bubble";n.has(i)||(h_(e,t,2,!1),n.add(i))}function of(t,e,n){var i=0;e&&(i|=4),h_(n,t,i,e)}var El="_reactListening"+Math.random().toString(36).slice(2);function Go(t){if(!t[El]){t[El]=!0,xv.forEach(function(n){n!=="selectionchange"&&(jM.has(n)||of(n,!1,t),of(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[El]||(e[El]=!0,of("selectionchange",!1,e))}}function h_(t,e,n,i){switch(Kv(e)){case 1:var r=dM;break;case 4:r=pM;break;default:r=cp}n=r.bind(null,e,n,t),r=void 0,!Eh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function lf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ls(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Uv(function(){var c=s,u=sp(n),p=[];e:{var h=u_.get(t);if(h!==void 0){var g=fp,m=t;switch(t){case"keypress":if(yc(n)===0)break e;case"keydown":case"keyup":g=CM;break;case"focusin":m="focus",g=ef;break;case"focusout":m="blur",g=ef;break;case"beforeblur":case"afterblur":g=ef;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=vM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=DM;break;case a_:case o_:case l_:g=yM;break;case c_:g=NM;break;case"scroll":g=mM;break;case"wheel":g=FM;break;case"copy":case"cut":case"paste":g=SM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Xm}var M=(e&4)!==0,_=!M&&t==="scroll",f=M?h!==null?h+"Capture":null:h;M=[];for(var d=c,y;d!==null;){y=d;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,f!==null&&(S=Fo(d,f),S!=null&&M.push(Vo(d,S,y)))),_)break;d=d.return}0<M.length&&(h=new g(h,m,null,n,u),p.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&n!==Sh&&(m=n.relatedTarget||n.fromElement)&&(ls(m)||m[fr]))break e;if((g||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,g?(m=n.relatedTarget||n.toElement,g=c,m=m?ls(m):null,m!==null&&(_=Ts(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(g=null,m=c),g!==m)){if(M=Vm,S="onMouseLeave",f="onMouseEnter",d="mouse",(t==="pointerout"||t==="pointerover")&&(M=Xm,S="onPointerLeave",f="onPointerEnter",d="pointer"),_=g==null?h:ia(g),y=m==null?h:ia(m),h=new M(S,d+"leave",g,n,u),h.target=_,h.relatedTarget=y,S=null,ls(u)===c&&(M=new M(f,d+"enter",m,n,u),M.target=y,M.relatedTarget=_,S=M),_=S,g&&m)t:{for(M=g,f=m,d=0,y=M;y;y=Ls(y))d++;for(y=0,S=f;S;S=Ls(S))y++;for(;0<d-y;)M=Ls(M),d--;for(;0<y-d;)f=Ls(f),y--;for(;d--;){if(M===f||f!==null&&M===f.alternate)break t;M=Ls(M),f=Ls(f)}M=null}else M=null;g!==null&&n0(p,h,g,M,!1),m!==null&&_!==null&&n0(p,_,m,M,!0)}}e:{if(h=c?ia(c):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var E=VM;else if($m(h))if(t_)E=qM;else{E=XM;var T=WM}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=YM);if(E&&(E=E(t,c))){e_(p,E,n,u);break e}T&&T(t,h,c),t==="focusout"&&(T=h._wrapperState)&&T.controlled&&h.type==="number"&&vh(h,"number",h.value)}switch(T=c?ia(c):window,t){case"focusin":($m(T)||T.contentEditable==="true")&&(ta=T,Ch=c,Ao=null);break;case"focusout":Ao=Ch=ta=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,jm(p,n,u);break;case"selectionchange":if(ZM)break;case"keydown":case"keyup":jm(p,n,u)}var v;if(dp)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else ea?Qv(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(Jv&&n.locale!=="ko"&&(ea||x!=="onCompositionStart"?x==="onCompositionEnd"&&ea&&(v=Zv()):(Dr=u,up="value"in Dr?Dr.value:Dr.textContent,ea=!0)),T=Vc(c,x),0<T.length&&(x=new Wm(x,t,null,n,u),p.push({event:x,listeners:T}),v?x.data=v:(v=jv(n),v!==null&&(x.data=v)))),(v=zM?kM(t,n):BM(t,n))&&(c=Vc(c,"onBeforeInput"),0<c.length&&(u=new Wm("onBeforeInput","beforeinput",null,n,u),p.push({event:u,listeners:c}),u.data=v))}f_(p,e)})}function Vo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Fo(t,n),s!=null&&i.unshift(Vo(t,s,r)),s=Fo(t,e),s!=null&&i.push(Vo(t,s,r))),t=t.return}return i}function Ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function n0(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Fo(n,s),l!=null&&a.unshift(Vo(n,l,o))):r||(l=Fo(n,s),l!=null&&a.push(Vo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var eS=/\r\n?/g,tS=/\u0000|\uFFFD/g;function i0(t){return(typeof t=="string"?t:""+t).replace(eS,`
`).replace(tS,"")}function Tl(t,e,n){if(e=i0(e),i0(t)!==e&&n)throw Error(Me(425))}function Wc(){}var Lh=null,Dh=null;function Ih(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nh=typeof setTimeout=="function"?setTimeout:void 0,nS=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,iS=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(t){return r0.resolve(null).then(t).catch(rS)}:Nh;function rS(t){setTimeout(function(){throw t})}function cf(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ko(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ko(e)}function kr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function s0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var za=Math.random().toString(36).slice(2),Hi="__reactFiber$"+za,Wo="__reactProps$"+za,fr="__reactContainer$"+za,Uh="__reactEvents$"+za,sS="__reactListeners$"+za,aS="__reactHandles$"+za;function ls(t){var e=t[Hi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[fr]||n[Hi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=s0(t);t!==null;){if(n=t[Hi])return n;t=s0(t)}return e}t=n,n=t.parentNode}return null}function cl(t){return t=t[Hi]||t[fr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ia(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Me(33))}function Tu(t){return t[Wo]||null}var Fh=[],ra=-1;function $r(t){return{current:t}}function Ft(t){0>ra||(t.current=Fh[ra],Fh[ra]=null,ra--)}function Dt(t,e){ra++,Fh[ra]=t.current,t.current=e}var Xr={},Cn=$r(Xr),Kn=$r(!1),vs=Xr;function Ea(t,e){var n=t.type.contextTypes;if(!n)return Xr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(t){return t=t.childContextTypes,t!=null}function Xc(){Ft(Kn),Ft(Cn)}function a0(t,e,n){if(Cn.current!==Xr)throw Error(Me(168));Dt(Cn,e),Dt(Kn,n)}function d_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,Wy(t)||"Unknown",r));return qt({},n,i)}function Yc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xr,vs=Cn.current,Dt(Cn,t),Dt(Kn,Kn.current),!0}function o0(t,e,n){var i=t.stateNode;if(!i)throw Error(Me(169));n?(t=d_(t,e,vs),i.__reactInternalMemoizedMergedChildContext=t,Ft(Kn),Ft(Cn),Dt(Cn,t)):Ft(Kn),Dt(Kn,n)}var nr=null,Au=!1,uf=!1;function p_(t){nr===null?nr=[t]:nr.push(t)}function oS(t){Au=!0,p_(t)}function Kr(){if(!uf&&nr!==null){uf=!0;var t=0,e=Tt;try{var n=nr;for(Tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}nr=null,Au=!1}catch(r){throw nr!==null&&(nr=nr.slice(t+1)),kv(ap,Kr),r}finally{Tt=e,uf=!1}}return null}var sa=[],aa=0,qc=null,$c=0,hi=[],di=0,_s=null,ir=1,rr="";function as(t,e){sa[aa++]=$c,sa[aa++]=qc,qc=t,$c=e}function m_(t,e,n){hi[di++]=ir,hi[di++]=rr,hi[di++]=_s,_s=t;var i=ir;t=rr;var r=32-Ci(i)-1;i&=~(1<<r),n+=1;var s=32-Ci(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,ir=1<<32-Ci(e)+r|n<<r|i,rr=s+t}else ir=1<<s|n<<r|i,rr=t}function mp(t){t.return!==null&&(as(t,1),m_(t,1,0))}function gp(t){for(;t===qc;)qc=sa[--aa],sa[aa]=null,$c=sa[--aa],sa[aa]=null;for(;t===_s;)_s=hi[--di],hi[di]=null,rr=hi[--di],hi[di]=null,ir=hi[--di],hi[di]=null}var ai=null,si=null,zt=!1,Ai=null;function g_(t,e){var n=mi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function l0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ai=t,si=kr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ai=t,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=_s!==null?{id:ir,overflow:rr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=mi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ai=t,si=null,!0):!1;default:return!1}}function Oh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zh(t){if(zt){var e=si;if(e){var n=e;if(!l0(t,e)){if(Oh(t))throw Error(Me(418));e=kr(n.nextSibling);var i=ai;e&&l0(t,e)?g_(i,n):(t.flags=t.flags&-4097|2,zt=!1,ai=t)}}else{if(Oh(t))throw Error(Me(418));t.flags=t.flags&-4097|2,zt=!1,ai=t}}}function c0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ai=t}function Al(t){if(t!==ai)return!1;if(!zt)return c0(t),zt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ih(t.type,t.memoizedProps)),e&&(e=si)){if(Oh(t))throw v_(),Error(Me(418));for(;e;)g_(t,e),e=kr(e.nextSibling)}if(c0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){si=kr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}si=null}}else si=ai?kr(t.stateNode.nextSibling):null;return!0}function v_(){for(var t=si;t;)t=kr(t.nextSibling)}function Ta(){si=ai=null,zt=!1}function vp(t){Ai===null?Ai=[t]:Ai.push(t)}var lS=gr.ReactCurrentBatchConfig;function qa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Me(309));var i=n.stateNode}if(!i)throw Error(Me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Me(284));if(!n._owner)throw Error(Me(290,t))}return t}function bl(t,e){throw t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function u0(t){var e=t._init;return e(t._payload)}function __(t){function e(f,d){if(t){var y=f.deletions;y===null?(f.deletions=[d],f.flags|=16):y.push(d)}}function n(f,d){if(!t)return null;for(;d!==null;)e(f,d),d=d.sibling;return null}function i(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function r(f,d){return f=Vr(f,d),f.index=0,f.sibling=null,f}function s(f,d,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<d?(f.flags|=2,d):y):(f.flags|=2,d)):(f.flags|=1048576,d)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,d,y,S){return d===null||d.tag!==6?(d=vf(y,f.mode,S),d.return=f,d):(d=r(d,y),d.return=f,d)}function l(f,d,y,S){var E=y.type;return E===js?u(f,d,y.props.children,S,y.key):d!==null&&(d.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&u0(E)===d.type)?(S=r(d,y.props),S.ref=qa(f,d,y),S.return=f,S):(S=bc(y.type,y.key,y.props,null,f.mode,S),S.ref=qa(f,d,y),S.return=f,S)}function c(f,d,y,S){return d===null||d.tag!==4||d.stateNode.containerInfo!==y.containerInfo||d.stateNode.implementation!==y.implementation?(d=_f(y,f.mode,S),d.return=f,d):(d=r(d,y.children||[]),d.return=f,d)}function u(f,d,y,S,E){return d===null||d.tag!==7?(d=ds(y,f.mode,S,E),d.return=f,d):(d=r(d,y),d.return=f,d)}function p(f,d,y){if(typeof d=="string"&&d!==""||typeof d=="number")return d=vf(""+d,f.mode,y),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case gl:return y=bc(d.type,d.key,d.props,null,f.mode,y),y.ref=qa(f,null,d),y.return=f,y;case Qs:return d=_f(d,f.mode,y),d.return=f,d;case Ar:var S=d._init;return p(f,S(d._payload),y)}if(po(d)||Ga(d))return d=ds(d,f.mode,y,null),d.return=f,d;bl(f,d)}return null}function h(f,d,y,S){var E=d!==null?d.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:o(f,d,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case gl:return y.key===E?l(f,d,y,S):null;case Qs:return y.key===E?c(f,d,y,S):null;case Ar:return E=y._init,h(f,d,E(y._payload),S)}if(po(y)||Ga(y))return E!==null?null:u(f,d,y,S,null);bl(f,y)}return null}function g(f,d,y,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(y)||null,o(d,f,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case gl:return f=f.get(S.key===null?y:S.key)||null,l(d,f,S,E);case Qs:return f=f.get(S.key===null?y:S.key)||null,c(d,f,S,E);case Ar:var T=S._init;return g(f,d,y,T(S._payload),E)}if(po(S)||Ga(S))return f=f.get(y)||null,u(d,f,S,E,null);bl(d,S)}return null}function m(f,d,y,S){for(var E=null,T=null,v=d,x=d=0,C=null;v!==null&&x<y.length;x++){v.index>x?(C=v,v=null):C=v.sibling;var b=h(f,v,y[x],S);if(b===null){v===null&&(v=C);break}t&&v&&b.alternate===null&&e(f,v),d=s(b,d,x),T===null?E=b:T.sibling=b,T=b,v=C}if(x===y.length)return n(f,v),zt&&as(f,x),E;if(v===null){for(;x<y.length;x++)v=p(f,y[x],S),v!==null&&(d=s(v,d,x),T===null?E=v:T.sibling=v,T=v);return zt&&as(f,x),E}for(v=i(f,v);x<y.length;x++)C=g(v,f,x,y[x],S),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?x:C.key),d=s(C,d,x),T===null?E=C:T.sibling=C,T=C);return t&&v.forEach(function(P){return e(f,P)}),zt&&as(f,x),E}function M(f,d,y,S){var E=Ga(y);if(typeof E!="function")throw Error(Me(150));if(y=E.call(y),y==null)throw Error(Me(151));for(var T=E=null,v=d,x=d=0,C=null,b=y.next();v!==null&&!b.done;x++,b=y.next()){v.index>x?(C=v,v=null):C=v.sibling;var P=h(f,v,b.value,S);if(P===null){v===null&&(v=C);break}t&&v&&P.alternate===null&&e(f,v),d=s(P,d,x),T===null?E=P:T.sibling=P,T=P,v=C}if(b.done)return n(f,v),zt&&as(f,x),E;if(v===null){for(;!b.done;x++,b=y.next())b=p(f,b.value,S),b!==null&&(d=s(b,d,x),T===null?E=b:T.sibling=b,T=b);return zt&&as(f,x),E}for(v=i(f,v);!b.done;x++,b=y.next())b=g(v,f,x,b.value,S),b!==null&&(t&&b.alternate!==null&&v.delete(b.key===null?x:b.key),d=s(b,d,x),T===null?E=b:T.sibling=b,T=b);return t&&v.forEach(function(I){return e(f,I)}),zt&&as(f,x),E}function _(f,d,y,S){if(typeof y=="object"&&y!==null&&y.type===js&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case gl:e:{for(var E=y.key,T=d;T!==null;){if(T.key===E){if(E=y.type,E===js){if(T.tag===7){n(f,T.sibling),d=r(T,y.props.children),d.return=f,f=d;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&u0(E)===T.type){n(f,T.sibling),d=r(T,y.props),d.ref=qa(f,T,y),d.return=f,f=d;break e}n(f,T);break}else e(f,T);T=T.sibling}y.type===js?(d=ds(y.props.children,f.mode,S,y.key),d.return=f,f=d):(S=bc(y.type,y.key,y.props,null,f.mode,S),S.ref=qa(f,d,y),S.return=f,f=S)}return a(f);case Qs:e:{for(T=y.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===y.containerInfo&&d.stateNode.implementation===y.implementation){n(f,d.sibling),d=r(d,y.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else e(f,d);d=d.sibling}d=_f(y,f.mode,S),d.return=f,f=d}return a(f);case Ar:return T=y._init,_(f,d,T(y._payload),S)}if(po(y))return m(f,d,y,S);if(Ga(y))return M(f,d,y,S);bl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,d!==null&&d.tag===6?(n(f,d.sibling),d=r(d,y),d.return=f,f=d):(n(f,d),d=vf(y,f.mode,S),d.return=f,f=d),a(f)):n(f,d)}return _}var Aa=__(!0),x_=__(!1),Kc=$r(null),Zc=null,oa=null,_p=null;function xp(){_p=oa=Zc=null}function yp(t){var e=Kc.current;Ft(Kc),t._currentValue=e}function kh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ma(t,e){Zc=t,_p=oa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(qn=!0),t.firstContext=null)}function vi(t){var e=t._currentValue;if(_p!==t)if(t={context:t,memoizedValue:e,next:null},oa===null){if(Zc===null)throw Error(Me(308));oa=t,Zc.dependencies={lanes:0,firstContext:t}}else oa=oa.next=t;return e}var cs=null;function Mp(t){cs===null?cs=[t]:cs.push(t)}function y_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Mp(e)):(n.next=r.next,r.next=n),e.interleaved=n,hr(t,i)}function hr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function Sp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function M_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function or(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,hr(t,n)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,hr(t,n)}function Mc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}function f0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Jc(t,e,n,i){var r=t.updateQueue;br=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,u=c=l=null,o=s;do{var h=o.lane,g=o.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,M=o;switch(h=e,g=n,M.tag){case 1:if(m=M.payload,typeof m=="function"){p=m.call(g,p,h);break e}p=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,h=typeof m=="function"?m.call(g,p,h):m,h==null)break e;p=qt({},p,h);break e;case 2:br=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else g={eventTime:g,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=g,l=p):u=u.next=g,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ys|=a,t.lanes=a,t.memoizedState=p}}function h0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var ul={},Xi=$r(ul),Xo=$r(ul),Yo=$r(ul);function us(t){if(t===ul)throw Error(Me(174));return t}function wp(t,e){switch(Dt(Yo,e),Dt(Xo,t),Dt(Xi,ul),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=xh(e,t)}Ft(Xi),Dt(Xi,e)}function ba(){Ft(Xi),Ft(Xo),Ft(Yo)}function S_(t){us(Yo.current);var e=us(Xi.current),n=xh(e,t.type);e!==n&&(Dt(Xo,t),Dt(Xi,n))}function Ep(t){Xo.current===t&&(Ft(Xi),Ft(Xo))}var Vt=$r(0);function Qc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ff=[];function Tp(){for(var t=0;t<ff.length;t++)ff[t]._workInProgressVersionPrimary=null;ff.length=0}var Sc=gr.ReactCurrentDispatcher,hf=gr.ReactCurrentBatchConfig,xs=0,Xt=null,tn=null,cn=null,jc=!1,bo=!1,qo=0,cS=0;function yn(){throw Error(Me(321))}function Ap(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Di(t[n],e[n]))return!1;return!0}function bp(t,e,n,i,r,s){if(xs=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Sc.current=t===null||t.memoizedState===null?dS:pS,t=n(i,r),bo){s=0;do{if(bo=!1,qo=0,25<=s)throw Error(Me(301));s+=1,cn=tn=null,e.updateQueue=null,Sc.current=mS,t=n(i,r)}while(bo)}if(Sc.current=eu,e=tn!==null&&tn.next!==null,xs=0,cn=tn=Xt=null,jc=!1,e)throw Error(Me(300));return t}function Rp(){var t=qo!==0;return qo=0,t}function ki(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Xt.memoizedState=cn=t:cn=cn.next=t,cn}function _i(){if(tn===null){var t=Xt.alternate;t=t!==null?t.memoizedState:null}else t=tn.next;var e=cn===null?Xt.memoizedState:cn.next;if(e!==null)cn=e,tn=t;else{if(t===null)throw Error(Me(310));tn=t,t={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},cn===null?Xt.memoizedState=cn=t:cn=cn.next=t}return cn}function $o(t,e){return typeof e=="function"?e(t):e}function df(t){var e=_i(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=tn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((xs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,Xt.lanes|=u,ys|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Di(i,e.memoizedState)||(qn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Xt.lanes|=s,ys|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function pf(t){var e=_i(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Di(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function w_(){}function E_(t,e){var n=Xt,i=_i(),r=e(),s=!Di(i.memoizedState,r);if(s&&(i.memoizedState=r,qn=!0),i=i.queue,Cp(b_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(n.flags|=2048,Ko(9,A_.bind(null,n,i,r,e),void 0,null),hn===null)throw Error(Me(349));xs&30||T_(n,e,r)}return r}function T_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function A_(t,e,n,i){e.value=n,e.getSnapshot=i,R_(e)&&C_(t)}function b_(t,e,n){return n(function(){R_(e)&&C_(t)})}function R_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Di(t,n)}catch{return!0}}function C_(t){var e=hr(t,1);e!==null&&Pi(e,t,1,-1)}function d0(t){var e=ki();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:t},e.queue=t,t=t.dispatch=hS.bind(null,Xt,t),[e.memoizedState,t]}function Ko(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function P_(){return _i().memoizedState}function wc(t,e,n,i){var r=ki();Xt.flags|=t,r.memoizedState=Ko(1|e,n,void 0,i===void 0?null:i)}function bu(t,e,n,i){var r=_i();i=i===void 0?null:i;var s=void 0;if(tn!==null){var a=tn.memoizedState;if(s=a.destroy,i!==null&&Ap(i,a.deps)){r.memoizedState=Ko(e,n,s,i);return}}Xt.flags|=t,r.memoizedState=Ko(1|e,n,s,i)}function p0(t,e){return wc(8390656,8,t,e)}function Cp(t,e){return bu(2048,8,t,e)}function L_(t,e){return bu(4,2,t,e)}function D_(t,e){return bu(4,4,t,e)}function I_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function N_(t,e,n){return n=n!=null?n.concat([t]):null,bu(4,4,I_.bind(null,e,t),n)}function Pp(){}function U_(t,e){var n=_i();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function F_(t,e){var n=_i();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function O_(t,e,n){return xs&21?(Di(n,e)||(n=Gv(),Xt.lanes|=n,ys|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,qn=!0),t.memoizedState=n)}function uS(t,e){var n=Tt;Tt=n!==0&&4>n?n:4,t(!0);var i=hf.transition;hf.transition={};try{t(!1),e()}finally{Tt=n,hf.transition=i}}function z_(){return _i().memoizedState}function fS(t,e,n){var i=Gr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},k_(t))B_(e,n);else if(n=y_(t,e,n,i),n!==null){var r=Fn();Pi(n,t,i,r),H_(n,e,i)}}function hS(t,e,n){var i=Gr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(k_(t))B_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Di(o,a)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=y_(t,e,r,i),n!==null&&(r=Fn(),Pi(n,t,i,r),H_(n,e,i))}}function k_(t){var e=t.alternate;return t===Xt||e!==null&&e===Xt}function B_(t,e){bo=jc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function H_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}var eu={readContext:vi,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},dS={readContext:vi,useCallback:function(t,e){return ki().memoizedState=[t,e===void 0?null:e],t},useContext:vi,useEffect:p0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wc(4194308,4,I_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wc(4194308,4,t,e)},useInsertionEffect:function(t,e){return wc(4,2,t,e)},useMemo:function(t,e){var n=ki();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ki();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=fS.bind(null,Xt,t),[i.memoizedState,t]},useRef:function(t){var e=ki();return t={current:t},e.memoizedState=t},useState:d0,useDebugValue:Pp,useDeferredValue:function(t){return ki().memoizedState=t},useTransition:function(){var t=d0(!1),e=t[0];return t=uS.bind(null,t[1]),ki().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Xt,r=ki();if(zt){if(n===void 0)throw Error(Me(407));n=n()}else{if(n=e(),hn===null)throw Error(Me(349));xs&30||T_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,p0(b_.bind(null,i,s,t),[t]),i.flags|=2048,Ko(9,A_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ki(),e=hn.identifierPrefix;if(zt){var n=rr,i=ir;n=(i&~(1<<32-Ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=qo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=cS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},pS={readContext:vi,useCallback:U_,useContext:vi,useEffect:Cp,useImperativeHandle:N_,useInsertionEffect:L_,useLayoutEffect:D_,useMemo:F_,useReducer:df,useRef:P_,useState:function(){return df($o)},useDebugValue:Pp,useDeferredValue:function(t){var e=_i();return O_(e,tn.memoizedState,t)},useTransition:function(){var t=df($o)[0],e=_i().memoizedState;return[t,e]},useMutableSource:w_,useSyncExternalStore:E_,useId:z_,unstable_isNewReconciler:!1},mS={readContext:vi,useCallback:U_,useContext:vi,useEffect:Cp,useImperativeHandle:N_,useInsertionEffect:L_,useLayoutEffect:D_,useMemo:F_,useReducer:pf,useRef:P_,useState:function(){return pf($o)},useDebugValue:Pp,useDeferredValue:function(t){var e=_i();return tn===null?e.memoizedState=t:O_(e,tn.memoizedState,t)},useTransition:function(){var t=pf($o)[0],e=_i().memoizedState;return[t,e]},useMutableSource:w_,useSyncExternalStore:E_,useId:z_,unstable_isNewReconciler:!1};function Ei(t,e){if(t&&t.defaultProps){e=qt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:qt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ru={isMounted:function(t){return(t=t._reactInternals)?Ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Gr(t),s=or(i,r);s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(Pi(e,t,r,i),Mc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Gr(t),s=or(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(Pi(e,t,r,i),Mc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Fn(),i=Gr(t),r=or(n,i);r.tag=2,e!=null&&(r.callback=e),e=Br(t,r,i),e!==null&&(Pi(e,t,i,n),Mc(e,t,i))}};function m0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Ho(n,i)||!Ho(r,s):!0}function G_(t,e,n){var i=!1,r=Xr,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Zn(e)?vs:Cn.current,i=e.contextTypes,s=(i=i!=null)?Ea(t,r):Xr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ru,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function g0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ru.enqueueReplaceState(e,e.state,null)}function Hh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Sp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Zn(e)?vs:Cn.current,r.context=Ea(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ru.enqueueReplaceState(r,r.state,null),Jc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ra(t,e){try{var n="",i=e;do n+=Vy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function mf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Gh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var gS=typeof WeakMap=="function"?WeakMap:Map;function V_(t,e,n){n=or(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){nu||(nu=!0,Qh=i),Gh(t,e)},n}function W_(t,e,n){n=or(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Gh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Gh(t,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function v0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new gS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=PS.bind(null,t,e,n),e.then(t,t))}function _0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function x0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=or(-1,1),e.tag=2,Br(n,e,1))),n.lanes|=1),t)}var vS=gr.ReactCurrentOwner,qn=!1;function Nn(t,e,n,i){e.child=t===null?x_(e,null,n,i):Aa(e,t.child,n,i)}function y0(t,e,n,i,r){n=n.render;var s=e.ref;return ma(e,r),i=bp(t,e,n,i,s,r),n=Rp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,dr(t,e,r)):(zt&&n&&mp(e),e.flags|=1,Nn(t,e,i,r),e.child)}function M0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!zp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,X_(t,e,s,i,r)):(t=bc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ho,n(a,i)&&t.ref===e.ref)return dr(t,e,r)}return e.flags|=1,t=Vr(s,i),t.ref=e.ref,t.return=e,e.child=t}function X_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ho(s,i)&&t.ref===e.ref)if(qn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(qn=!0);else return e.lanes=t.lanes,dr(t,e,r)}return Vh(t,e,n,i,r)}function Y_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(ca,ni),ni|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Dt(ca,ni),ni|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Dt(ca,ni),ni|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Dt(ca,ni),ni|=i;return Nn(t,e,r,n),e.child}function q_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Vh(t,e,n,i,r){var s=Zn(n)?vs:Cn.current;return s=Ea(e,s),ma(e,r),n=bp(t,e,n,i,s,r),i=Rp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,dr(t,e,r)):(zt&&i&&mp(e),e.flags|=1,Nn(t,e,n,r),e.child)}function S0(t,e,n,i,r){if(Zn(n)){var s=!0;Yc(e)}else s=!1;if(ma(e,r),e.stateNode===null)Ec(t,e),G_(e,n,i),Hh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=vi(c):(c=Zn(n)?vs:Cn.current,c=Ea(e,c));var u=n.getDerivedStateFromProps,p=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&g0(e,a,i,c),br=!1;var h=e.memoizedState;a.state=h,Jc(e,i,a,r),l=e.memoizedState,o!==i||h!==l||Kn.current||br?(typeof u=="function"&&(Bh(e,n,u,i),l=e.memoizedState),(o=br||m0(e,n,o,i,h,l,c))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,M_(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:Ei(e.type,o),a.props=c,p=e.pendingProps,h=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Zn(n)?vs:Cn.current,l=Ea(e,l));var g=n.getDerivedStateFromProps;(u=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||h!==l)&&g0(e,a,i,l),br=!1,h=e.memoizedState,a.state=h,Jc(e,i,a,r);var m=e.memoizedState;o!==p||h!==m||Kn.current||br?(typeof g=="function"&&(Bh(e,n,g,i),m=e.memoizedState),(c=br||m0(e,n,c,i,h,m,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Wh(t,e,n,i,s,r)}function Wh(t,e,n,i,r,s){q_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&o0(e,n,!1),dr(t,e,s);i=e.stateNode,vS.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Aa(e,t.child,null,s),e.child=Aa(e,null,o,s)):Nn(t,e,o,s),e.memoizedState=i.state,r&&o0(e,n,!0),e.child}function $_(t){var e=t.stateNode;e.pendingContext?a0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&a0(t,e.context,!1),wp(t,e.containerInfo)}function w0(t,e,n,i,r){return Ta(),vp(r),e.flags|=256,Nn(t,e,n,i),e.child}var Xh={dehydrated:null,treeContext:null,retryLane:0};function Yh(t){return{baseLanes:t,cachePool:null,transitions:null}}function K_(t,e,n){var i=e.pendingProps,r=Vt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Dt(Vt,r&1),t===null)return zh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Lu(a,i,0,null),t=ds(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Yh(n),e.memoizedState=Xh,t):Lp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return _S(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Vr(o,s):(s=ds(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Yh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Xh,i}return s=t.child,t=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Lp(t,e){return e=Lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Rl(t,e,n,i){return i!==null&&vp(i),Aa(e,t.child,null,n),t=Lp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function _S(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=mf(Error(Me(422))),Rl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Lu({mode:"visible",children:i.children},r,0,null),s=ds(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Aa(e,t.child,null,a),e.child.memoizedState=Yh(a),e.memoizedState=Xh,s);if(!(e.mode&1))return Rl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Me(419)),i=mf(s,i,void 0),Rl(t,e,a,i)}if(o=(a&t.childLanes)!==0,qn||o){if(i=hn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,hr(t,r),Pi(i,t,r,-1))}return Op(),i=mf(Error(Me(421))),Rl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=LS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,si=kr(r.nextSibling),ai=e,zt=!0,Ai=null,t!==null&&(hi[di++]=ir,hi[di++]=rr,hi[di++]=_s,ir=t.id,rr=t.overflow,_s=e),e=Lp(e,i.children),e.flags|=4096,e)}function E0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),kh(t.return,e,n)}function gf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Z_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(t,e,i.children,n),i=Vt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E0(t,n,e);else if(t.tag===19)E0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Dt(Vt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Qc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),gf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Qc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}gf(e,!0,n,null,s);break;case"together":gf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ec(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function dr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ys|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function xS(t,e,n){switch(e.tag){case 3:$_(e),Ta();break;case 5:S_(e);break;case 1:Zn(e.type)&&Yc(e);break;case 4:wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(Kc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Vt,Vt.current&1),e.flags|=128,null):n&e.child.childLanes?K_(t,e,n):(Dt(Vt,Vt.current&1),t=dr(t,e,n),t!==null?t.sibling:null);Dt(Vt,Vt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Z_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Vt,Vt.current),i)break;return null;case 22:case 23:return e.lanes=0,Y_(t,e,n)}return dr(t,e,n)}var J_,qh,Q_,j_;J_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};qh=function(){};Q_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,us(Xi.current);var s=null;switch(n){case"input":r=mh(t,r),i=mh(t,i),s=[];break;case"select":r=qt({},r,{value:void 0}),i=qt({},i,{value:void 0}),s=[];break;case"textarea":r=_h(t,r),i=_h(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wc)}yh(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(No.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(No.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ut("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};j_=function(t,e,n,i){n!==i&&(e.flags|=4)};function $a(t,e){if(!zt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Mn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function yS(t,e,n){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Zn(e.type)&&Xc(),Mn(e),null;case 3:return i=e.stateNode,ba(),Ft(Kn),Ft(Cn),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Al(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ai!==null&&(td(Ai),Ai=null))),qh(t,e),Mn(e),null;case 5:Ep(e);var r=us(Yo.current);if(n=e.type,t!==null&&e.stateNode!=null)Q_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return Mn(e),null}if(t=us(Xi.current),Al(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Hi]=e,i[Wo]=s,t=(e.mode&1)!==0,n){case"dialog":Ut("cancel",i),Ut("close",i);break;case"iframe":case"object":case"embed":Ut("load",i);break;case"video":case"audio":for(r=0;r<go.length;r++)Ut(go[r],i);break;case"source":Ut("error",i);break;case"img":case"image":case"link":Ut("error",i),Ut("load",i);break;case"details":Ut("toggle",i);break;case"input":Im(i,s),Ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ut("invalid",i);break;case"textarea":Um(i,s),Ut("invalid",i)}yh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,o,t),r=["children",""+o]):No.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ut("scroll",i)}switch(n){case"input":vl(i),Nm(i,s,!0);break;case"textarea":vl(i),Fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Wc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=bv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Hi]=e,t[Wo]=i,J_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Mh(n,i),n){case"dialog":Ut("cancel",t),Ut("close",t),r=i;break;case"iframe":case"object":case"embed":Ut("load",t),r=i;break;case"video":case"audio":for(r=0;r<go.length;r++)Ut(go[r],t);r=i;break;case"source":Ut("error",t),r=i;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),r=i;break;case"details":Ut("toggle",t),r=i;break;case"input":Im(t,i),r=mh(t,i),Ut("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=qt({},i,{value:void 0}),Ut("invalid",t);break;case"textarea":Um(t,i),r=_h(t,i),Ut("invalid",t);break;default:r=i}yh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Pv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Rv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Uo(t,l):typeof l=="number"&&Uo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(No.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ut("scroll",t):l!=null&&tp(t,s,l,a))}switch(n){case"input":vl(t),Nm(t,i,!1);break;case"textarea":vl(t),Fm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Wr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?fa(t,!!i.multiple,s,!1):i.defaultValue!=null&&fa(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Wc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(t&&e.stateNode!=null)j_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(n=us(Yo.current),us(Xi.current),Al(e)){if(i=e.stateNode,n=e.memoizedProps,i[Hi]=e,(s=i.nodeValue!==n)&&(t=ai,t!==null))switch(t.tag){case 3:Tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Hi]=e,e.stateNode=i}return Mn(e),null;case 13:if(Ft(Vt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&si!==null&&e.mode&1&&!(e.flags&128))v_(),Ta(),e.flags|=98560,s=!1;else if(s=Al(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Hi]=e}else Ta(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Ai!==null&&(td(Ai),Ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Vt.current&1?nn===0&&(nn=3):Op())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return ba(),qh(t,e),t===null&&Go(e.stateNode.containerInfo),Mn(e),null;case 10:return yp(e.type._context),Mn(e),null;case 17:return Zn(e.type)&&Xc(),Mn(e),null;case 19:if(Ft(Vt),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)$a(s,!1);else{if(nn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Qc(t),a!==null){for(e.flags|=128,$a(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Dt(Vt,Vt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Jt()>Ca&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304)}else{if(!i)if(t=Qc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),$a(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!zt)return Mn(e),null}else 2*Jt()-s.renderingStartTime>Ca&&n!==1073741824&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,n=Vt.current,Dt(Vt,i?n&1|2:n&1),e):(Mn(e),null);case 22:case 23:return Fp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ni&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function MS(t,e){switch(gp(e),e.tag){case 1:return Zn(e.type)&&Xc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ba(),Ft(Kn),Ft(Cn),Tp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ep(e),null;case 13:if(Ft(Vt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Ta()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ft(Vt),null;case 4:return ba(),null;case 10:return yp(e.type._context),null;case 22:case 23:return Fp(),null;case 24:return null;default:return null}}var Cl=!1,An=!1,SS=typeof WeakSet=="function"?WeakSet:Set,Be=null;function la(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Kt(t,e,i)}else n.current=null}function $h(t,e,n){try{n()}catch(i){Kt(t,e,i)}}var T0=!1;function wS(t,e){if(Lh=Hc,t=r_(),pp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,u=0,p=t,h=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(g=p.firstChild)!==null;)h=p,p=g;for(;;){if(p===t)break t;if(h===n&&++c===r&&(o=a),h===s&&++u===i&&(l=a),(g=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=g}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Dh={focusedElem:t,selectionRange:n},Hc=!1,Be=e;Be!==null;)if(e=Be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Be=t;else for(;Be!==null;){e=Be;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,_=m.memoizedState,f=e.stateNode,d=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ei(e.type,M),_);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(S){Kt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}return m=T0,T0=!1,m}function Ro(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&$h(e,n,s)}r=r.next}while(r!==i)}}function Cu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ex(t){var e=t.alternate;e!==null&&(t.alternate=null,ex(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Hi],delete e[Wo],delete e[Uh],delete e[sS],delete e[aS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function tx(t){return t.tag===5||t.tag===3||t.tag===4}function A0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||tx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wc));else if(i!==4&&(t=t.child,t!==null))for(Zh(t,e,n),t=t.sibling;t!==null;)Zh(t,e,n),t=t.sibling}function Jh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Jh(t,e,n),t=t.sibling;t!==null;)Jh(t,e,n),t=t.sibling}var pn=null,Ti=!1;function xr(t,e,n){for(n=n.child;n!==null;)nx(t,e,n),n=n.sibling}function nx(t,e,n){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:An||la(n,e);case 6:var i=pn,r=Ti;pn=null,xr(t,e,n),pn=i,Ti=r,pn!==null&&(Ti?(t=pn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pn.removeChild(n.stateNode));break;case 18:pn!==null&&(Ti?(t=pn,n=n.stateNode,t.nodeType===8?cf(t.parentNode,n):t.nodeType===1&&cf(t,n),ko(t)):cf(pn,n.stateNode));break;case 4:i=pn,r=Ti,pn=n.stateNode.containerInfo,Ti=!0,xr(t,e,n),pn=i,Ti=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&$h(n,e,a),r=r.next}while(r!==i)}xr(t,e,n);break;case 1:if(!An&&(la(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Kt(n,e,o)}xr(t,e,n);break;case 21:xr(t,e,n);break;case 22:n.mode&1?(An=(i=An)||n.memoizedState!==null,xr(t,e,n),An=i):xr(t,e,n);break;default:xr(t,e,n)}}function b0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new SS),e.forEach(function(i){var r=DS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function yi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:pn=o.stateNode,Ti=!1;break e;case 3:pn=o.stateNode.containerInfo,Ti=!0;break e;case 4:pn=o.stateNode.containerInfo,Ti=!0;break e}o=o.return}if(pn===null)throw Error(Me(160));nx(s,a,r),pn=null,Ti=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ix(e,t),e=e.sibling}function ix(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(yi(e,t),Fi(t),i&4){try{Ro(3,t,t.return),Cu(3,t)}catch(M){Kt(t,t.return,M)}try{Ro(5,t,t.return)}catch(M){Kt(t,t.return,M)}}break;case 1:yi(e,t),Fi(t),i&512&&n!==null&&la(n,n.return);break;case 5:if(yi(e,t),Fi(t),i&512&&n!==null&&la(n,n.return),t.flags&32){var r=t.stateNode;try{Uo(r,"")}catch(M){Kt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Tv(r,s),Mh(o,a);var c=Mh(o,s);for(a=0;a<l.length;a+=2){var u=l[a],p=l[a+1];u==="style"?Pv(r,p):u==="dangerouslySetInnerHTML"?Rv(r,p):u==="children"?Uo(r,p):tp(r,u,p,c)}switch(o){case"input":gh(r,s);break;case"textarea":Av(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?fa(r,!!s.multiple,g,!1):h!==!!s.multiple&&(s.defaultValue!=null?fa(r,!!s.multiple,s.defaultValue,!0):fa(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wo]=s}catch(M){Kt(t,t.return,M)}}break;case 6:if(yi(e,t),Fi(t),i&4){if(t.stateNode===null)throw Error(Me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Kt(t,t.return,M)}}break;case 3:if(yi(e,t),Fi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ko(e.containerInfo)}catch(M){Kt(t,t.return,M)}break;case 4:yi(e,t),Fi(t);break;case 13:yi(e,t),Fi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Np=Jt())),i&4&&b0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(An=(c=An)||u,yi(e,t),An=c):yi(e,t),Fi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Be=t,u=t.child;u!==null;){for(p=Be=u;Be!==null;){switch(h=Be,g=h.child,h.tag){case 0:case 11:case 14:case 15:Ro(4,h,h.return);break;case 1:la(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){Kt(i,n,M)}}break;case 5:la(h,h.return);break;case 22:if(h.memoizedState!==null){C0(p);continue}}g!==null?(g.return=h,Be=g):C0(p)}u=u.sibling}e:for(u=null,p=t;;){if(p.tag===5){if(u===null){u=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Cv("display",a))}catch(M){Kt(t,t.return,M)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(M){Kt(t,t.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:yi(e,t),Fi(t),i&4&&b0(t);break;case 21:break;default:yi(e,t),Fi(t)}}function Fi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(tx(n)){var i=n;break e}n=n.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Uo(r,""),i.flags&=-33);var s=A0(t);Jh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=A0(t);Zh(t,o,a);break;default:throw Error(Me(161))}}catch(l){Kt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ES(t,e,n){Be=t,rx(t)}function rx(t,e,n){for(var i=(t.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Cl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||An;o=Cl;var c=An;if(Cl=a,(An=l)&&!c)for(Be=r;Be!==null;)a=Be,l=a.child,a.tag===22&&a.memoizedState!==null?P0(r):l!==null?(l.return=a,Be=l):P0(r);for(;s!==null;)Be=s,rx(s),s=s.sibling;Be=r,Cl=o,An=c}R0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):R0(t)}}function R0(t){for(;Be!==null;){var e=Be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||Cu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ei(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&h0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}h0(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&ko(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}An||e.flags&512&&Kh(e)}catch(h){Kt(e,e.return,h)}}if(e===t){Be=null;break}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}}function C0(t){for(;Be!==null;){var e=Be;if(e===t){Be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Be=n;break}Be=e.return}}function P0(t){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Cu(4,e)}catch(l){Kt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{Kh(e)}catch(l){Kt(e,s,l)}break;case 5:var a=e.return;try{Kh(e)}catch(l){Kt(e,a,l)}}}catch(l){Kt(e,e.return,l)}if(e===t){Be=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Be=o;break}Be=e.return}}var TS=Math.ceil,tu=gr.ReactCurrentDispatcher,Dp=gr.ReactCurrentOwner,gi=gr.ReactCurrentBatchConfig,xt=0,hn=null,jt=null,gn=0,ni=0,ca=$r(0),nn=0,Zo=null,ys=0,Pu=0,Ip=0,Co=null,Wn=null,Np=0,Ca=1/0,tr=null,nu=!1,Qh=null,Hr=null,Pl=!1,Ir=null,iu=0,Po=0,jh=null,Tc=-1,Ac=0;function Fn(){return xt&6?Jt():Tc!==-1?Tc:Tc=Jt()}function Gr(t){return t.mode&1?xt&2&&gn!==0?gn&-gn:lS.transition!==null?(Ac===0&&(Ac=Gv()),Ac):(t=Tt,t!==0||(t=window.event,t=t===void 0?16:Kv(t.type)),t):1}function Pi(t,e,n,i){if(50<Po)throw Po=0,jh=null,Error(Me(185));ol(t,n,i),(!(xt&2)||t!==hn)&&(t===hn&&(!(xt&2)&&(Pu|=n),nn===4&&Pr(t,gn)),Jn(t,i),n===1&&xt===0&&!(e.mode&1)&&(Ca=Jt()+500,Au&&Kr()))}function Jn(t,e){var n=t.callbackNode;lM(t,e);var i=Bc(t,t===hn?gn:0);if(i===0)n!==null&&km(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&km(n),e===1)t.tag===0?oS(L0.bind(null,t)):p_(L0.bind(null,t)),iS(function(){!(xt&6)&&Kr()}),n=null;else{switch(Vv(i)){case 1:n=ap;break;case 4:n=Bv;break;case 16:n=kc;break;case 536870912:n=Hv;break;default:n=kc}n=hx(n,sx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function sx(t,e){if(Tc=-1,Ac=0,xt&6)throw Error(Me(327));var n=t.callbackNode;if(ga()&&t.callbackNode!==n)return null;var i=Bc(t,t===hn?gn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ru(t,i);else{e=i;var r=xt;xt|=2;var s=ox();(hn!==t||gn!==e)&&(tr=null,Ca=Jt()+500,hs(t,e));do try{RS();break}catch(o){ax(t,o)}while(!0);xp(),tu.current=s,xt=r,jt!==null?e=0:(hn=null,gn=0,e=nn)}if(e!==0){if(e===2&&(r=Ah(t),r!==0&&(i=r,e=ed(t,r))),e===1)throw n=Zo,hs(t,0),Pr(t,i),Jn(t,Jt()),n;if(e===6)Pr(t,i);else{if(r=t.current.alternate,!(i&30)&&!AS(r)&&(e=ru(t,i),e===2&&(s=Ah(t),s!==0&&(i=s,e=ed(t,s))),e===1))throw n=Zo,hs(t,0),Pr(t,i),Jn(t,Jt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:os(t,Wn,tr);break;case 3:if(Pr(t,i),(i&130023424)===i&&(e=Np+500-Jt(),10<e)){if(Bc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Fn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Nh(os.bind(null,t,Wn,tr),e);break}os(t,Wn,tr);break;case 4:if(Pr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ci(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*TS(i/1960))-i,10<i){t.timeoutHandle=Nh(os.bind(null,t,Wn,tr),i);break}os(t,Wn,tr);break;case 5:os(t,Wn,tr);break;default:throw Error(Me(329))}}}return Jn(t,Jt()),t.callbackNode===n?sx.bind(null,t):null}function ed(t,e){var n=Co;return t.current.memoizedState.isDehydrated&&(hs(t,e).flags|=256),t=ru(t,e),t!==2&&(e=Wn,Wn=n,e!==null&&td(e)),t}function td(t){Wn===null?Wn=t:Wn.push.apply(Wn,t)}function AS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(t,e){for(e&=~Ip,e&=~Pu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ci(e),i=1<<n;t[n]=-1,e&=~i}}function L0(t){if(xt&6)throw Error(Me(327));ga();var e=Bc(t,0);if(!(e&1))return Jn(t,Jt()),null;var n=ru(t,e);if(t.tag!==0&&n===2){var i=Ah(t);i!==0&&(e=i,n=ed(t,i))}if(n===1)throw n=Zo,hs(t,0),Pr(t,e),Jn(t,Jt()),n;if(n===6)throw Error(Me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,os(t,Wn,tr),Jn(t,Jt()),null}function Up(t,e){var n=xt;xt|=1;try{return t(e)}finally{xt=n,xt===0&&(Ca=Jt()+500,Au&&Kr())}}function Ms(t){Ir!==null&&Ir.tag===0&&!(xt&6)&&ga();var e=xt;xt|=1;var n=gi.transition,i=Tt;try{if(gi.transition=null,Tt=1,t)return t()}finally{Tt=i,gi.transition=n,xt=e,!(xt&6)&&Kr()}}function Fp(){ni=ca.current,Ft(ca)}function hs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,nS(n)),jt!==null)for(n=jt.return;n!==null;){var i=n;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Xc();break;case 3:ba(),Ft(Kn),Ft(Cn),Tp();break;case 5:Ep(i);break;case 4:ba();break;case 13:Ft(Vt);break;case 19:Ft(Vt);break;case 10:yp(i.type._context);break;case 22:case 23:Fp()}n=n.return}if(hn=t,jt=t=Vr(t.current,null),gn=ni=e,nn=0,Zo=null,Ip=Pu=ys=0,Wn=Co=null,cs!==null){for(e=0;e<cs.length;e++)if(n=cs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}cs=null}return t}function ax(t,e){do{var n=jt;try{if(xp(),Sc.current=eu,jc){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}jc=!1}if(xs=0,cn=tn=Xt=null,bo=!1,qo=0,Dp.current=null,n===null||n.return===null){nn=1,Zo=e,jt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=gn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var g=_0(a);if(g!==null){g.flags&=-257,x0(g,a,o,s,e),g.mode&1&&v0(s,c,e),e=g,l=c;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){v0(s,c,e),Op();break e}l=Error(Me(426))}}else if(zt&&o.mode&1){var _=_0(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),x0(_,a,o,s,e),vp(Ra(l,o));break e}}s=l=Ra(l,o),nn!==4&&(nn=2),Co===null?Co=[s]:Co.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=V_(s,l,e);f0(s,f);break e;case 1:o=l;var d=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof d.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Hr===null||!Hr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=W_(s,o,e);f0(s,S);break e}}s=s.return}while(s!==null)}cx(n)}catch(E){e=E,jt===n&&n!==null&&(jt=n=n.return);continue}break}while(!0)}function ox(){var t=tu.current;return tu.current=eu,t===null?eu:t}function Op(){(nn===0||nn===3||nn===2)&&(nn=4),hn===null||!(ys&268435455)&&!(Pu&268435455)||Pr(hn,gn)}function ru(t,e){var n=xt;xt|=2;var i=ox();(hn!==t||gn!==e)&&(tr=null,hs(t,e));do try{bS();break}catch(r){ax(t,r)}while(!0);if(xp(),xt=n,tu.current=i,jt!==null)throw Error(Me(261));return hn=null,gn=0,nn}function bS(){for(;jt!==null;)lx(jt)}function RS(){for(;jt!==null&&!jy();)lx(jt)}function lx(t){var e=fx(t.alternate,t,ni);t.memoizedProps=t.pendingProps,e===null?cx(t):jt=e,Dp.current=null}function cx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=MS(n,e),n!==null){n.flags&=32767,jt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{nn=6,jt=null;return}}else if(n=yS(n,e,ni),n!==null){jt=n;return}if(e=e.sibling,e!==null){jt=e;return}jt=e=t}while(e!==null);nn===0&&(nn=5)}function os(t,e,n){var i=Tt,r=gi.transition;try{gi.transition=null,Tt=1,CS(t,e,n,i)}finally{gi.transition=r,Tt=i}return null}function CS(t,e,n,i){do ga();while(Ir!==null);if(xt&6)throw Error(Me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(cM(t,s),t===hn&&(jt=hn=null,gn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Pl||(Pl=!0,hx(kc,function(){return ga(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var a=Tt;Tt=1;var o=xt;xt|=4,Dp.current=null,wS(t,n),ix(n,t),KM(Dh),Hc=!!Lh,Dh=Lh=null,t.current=n,ES(n),eM(),xt=o,Tt=a,gi.transition=s}else t.current=n;if(Pl&&(Pl=!1,Ir=t,iu=r),s=t.pendingLanes,s===0&&(Hr=null),iM(n.stateNode),Jn(t,Jt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(nu)throw nu=!1,t=Qh,Qh=null,t;return iu&1&&t.tag!==0&&ga(),s=t.pendingLanes,s&1?t===jh?Po++:(Po=0,jh=t):Po=0,Kr(),null}function ga(){if(Ir!==null){var t=Vv(iu),e=gi.transition,n=Tt;try{if(gi.transition=null,Tt=16>t?16:t,Ir===null)var i=!1;else{if(t=Ir,Ir=null,iu=0,xt&6)throw Error(Me(331));var r=xt;for(xt|=4,Be=t.current;Be!==null;){var s=Be,a=s.child;if(Be.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Be=c;Be!==null;){var u=Be;switch(u.tag){case 0:case 11:case 15:Ro(8,u,s)}var p=u.child;if(p!==null)p.return=u,Be=p;else for(;Be!==null;){u=Be;var h=u.sibling,g=u.return;if(ex(u),u===c){Be=null;break}if(h!==null){h.return=g,Be=h;break}Be=g}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var _=M.sibling;M.sibling=null,M=_}while(M!==null)}}Be=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Be=a;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ro(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Be=f;break e}Be=s.return}}var d=t.current;for(Be=d;Be!==null;){a=Be;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Be=y;else e:for(a=d;Be!==null;){if(o=Be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Cu(9,o)}}catch(E){Kt(o,o.return,E)}if(o===a){Be=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Be=S;break e}Be=o.return}}if(xt=r,Kr(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(Mu,t)}catch{}i=!0}return i}finally{Tt=n,gi.transition=e}}return!1}function D0(t,e,n){e=Ra(n,e),e=V_(t,e,1),t=Br(t,e,1),e=Fn(),t!==null&&(ol(t,1,e),Jn(t,e))}function Kt(t,e,n){if(t.tag===3)D0(t,t,n);else for(;e!==null;){if(e.tag===3){D0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){t=Ra(n,t),t=W_(e,t,1),e=Br(e,t,1),t=Fn(),e!==null&&(ol(e,1,t),Jn(e,t));break}}e=e.return}}function PS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Fn(),t.pingedLanes|=t.suspendedLanes&n,hn===t&&(gn&n)===n&&(nn===4||nn===3&&(gn&130023424)===gn&&500>Jt()-Np?hs(t,0):Ip|=n),Jn(t,e)}function ux(t,e){e===0&&(t.mode&1?(e=yl,yl<<=1,!(yl&130023424)&&(yl=4194304)):e=1);var n=Fn();t=hr(t,e),t!==null&&(ol(t,e,n),Jn(t,n))}function LS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),ux(t,n)}function DS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),ux(t,n)}var fx;fx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Kn.current)qn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return qn=!1,xS(t,e,n);qn=!!(t.flags&131072)}else qn=!1,zt&&e.flags&1048576&&m_(e,$c,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ec(t,e),t=e.pendingProps;var r=Ea(e,Cn.current);ma(e,n),r=bp(null,e,i,t,r,n);var s=Rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,Yc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=Ru,e.stateNode=r,r._reactInternals=e,Hh(e,i,t,n),e=Wh(null,e,i,!0,s,n)):(e.tag=0,zt&&s&&mp(e),Nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ec(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=NS(i),t=Ei(i,t),r){case 0:e=Vh(null,e,i,t,n);break e;case 1:e=S0(null,e,i,t,n);break e;case 11:e=y0(null,e,i,t,n);break e;case 14:e=M0(null,e,i,Ei(i.type,t),n);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Vh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),S0(t,e,i,r,n);case 3:e:{if($_(e),t===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,M_(t,e),Jc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ra(Error(Me(423)),e),e=w0(t,e,i,n,r);break e}else if(i!==r){r=Ra(Error(Me(424)),e),e=w0(t,e,i,n,r);break e}else for(si=kr(e.stateNode.containerInfo.firstChild),ai=e,zt=!0,Ai=null,n=x_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ta(),i===r){e=dr(t,e,n);break e}Nn(t,e,i,n)}e=e.child}return e;case 5:return S_(e),t===null&&zh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Ih(i,r)?a=null:s!==null&&Ih(i,s)&&(e.flags|=32),q_(t,e),Nn(t,e,a,n),e.child;case 6:return t===null&&zh(e),null;case 13:return K_(t,e,n);case 4:return wp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Aa(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),y0(t,e,i,r,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Dt(Kc,i._currentValue),i._currentValue=a,s!==null)if(Di(s.value,a)){if(s.children===r.children&&!Kn.current){e=dr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=or(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),kh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Me(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),kh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ma(e,n),r=vi(r),i=i(r),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return i=e.type,r=Ei(i,e.pendingProps),r=Ei(i.type,r),M0(t,e,i,r,n);case 15:return X_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Ec(t,e),e.tag=1,Zn(i)?(t=!0,Yc(e)):t=!1,ma(e,n),G_(e,i,r),Hh(e,i,r,n),Wh(null,e,i,!0,t,n);case 19:return Z_(t,e,n);case 22:return Y_(t,e,n)}throw Error(Me(156,e.tag))};function hx(t,e){return kv(t,e)}function IS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(t,e,n,i){return new IS(t,e,n,i)}function zp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function NS(t){if(typeof t=="function")return zp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ip)return 11;if(t===rp)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function bc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")zp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case js:return ds(n.children,r,s,e);case np:a=8,r|=8;break;case fh:return t=mi(12,n,e,r|2),t.elementType=fh,t.lanes=s,t;case hh:return t=mi(13,n,e,r),t.elementType=hh,t.lanes=s,t;case dh:return t=mi(19,n,e,r),t.elementType=dh,t.lanes=s,t;case Sv:return Lu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case yv:a=10;break e;case Mv:a=9;break e;case ip:a=11;break e;case rp:a=14;break e;case Ar:a=16,i=null;break e}throw Error(Me(130,t==null?t:typeof t,""))}return e=mi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ds(t,e,n,i){return t=mi(7,t,i,e),t.lanes=n,t}function Lu(t,e,n,i){return t=mi(22,t,i,e),t.elementType=Sv,t.lanes=n,t.stateNode={isHidden:!1},t}function vf(t,e,n){return t=mi(6,t,null,e),t.lanes=n,t}function _f(t,e,n){return e=mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function US(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ju(0),this.expirationTimes=Ju(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ju(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function kp(t,e,n,i,r,s,a,o,l){return t=new US(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=mi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(s),t}function FS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function dx(t){if(!t)return Xr;t=t._reactInternals;e:{if(Ts(t)!==t||t.tag!==1)throw Error(Me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(t.tag===1){var n=t.type;if(Zn(n))return d_(t,n,e)}return e}function px(t,e,n,i,r,s,a,o,l){return t=kp(n,i,!0,t,r,s,a,o,l),t.context=dx(null),n=t.current,i=Fn(),r=Gr(n),s=or(i,r),s.callback=e??null,Br(n,s,r),t.current.lanes=r,ol(t,r,i),Jn(t,i),t}function Du(t,e,n,i){var r=e.current,s=Fn(),a=Gr(r);return n=dx(n),e.context===null?e.context=n:e.pendingContext=n,e=or(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Br(r,e,a),t!==null&&(Pi(t,r,a,s),Mc(t,r,a)),a}function su(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function I0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Bp(t,e){I0(t,e),(t=t.alternate)&&I0(t,e)}function OS(){return null}var mx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Hp(t){this._internalRoot=t}Iu.prototype.render=Hp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));Du(t,e,null,null)};Iu.prototype.unmount=Hp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ms(function(){Du(null,t,null,null)}),e[fr]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Yv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Cr.length&&e!==0&&e<Cr[n].priority;n++);Cr.splice(n,0,t),n===0&&$v(t)}};function Gp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Nu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function N0(){}function zS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=su(a);s.call(c)}}var a=px(e,i,t,0,null,!1,!1,"",N0);return t._reactRootContainer=a,t[fr]=a.current,Go(t.nodeType===8?t.parentNode:t),Ms(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=su(l);o.call(c)}}var l=kp(t,0,!1,null,null,!1,!1,"",N0);return t._reactRootContainer=l,t[fr]=l.current,Go(t.nodeType===8?t.parentNode:t),Ms(function(){Du(e,l,n,i)}),l}function Uu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=su(a);o.call(l)}}Du(e,a,t,r)}else a=zS(n,e,t,r,i);return su(a)}Wv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=mo(e.pendingLanes);n!==0&&(op(e,n|1),Jn(e,Jt()),!(xt&6)&&(Ca=Jt()+500,Kr()))}break;case 13:Ms(function(){var i=hr(t,1);if(i!==null){var r=Fn();Pi(i,t,1,r)}}),Bp(t,1)}};lp=function(t){if(t.tag===13){var e=hr(t,134217728);if(e!==null){var n=Fn();Pi(e,t,134217728,n)}Bp(t,134217728)}};Xv=function(t){if(t.tag===13){var e=Gr(t),n=hr(t,e);if(n!==null){var i=Fn();Pi(n,t,e,i)}Bp(t,e)}};Yv=function(){return Tt};qv=function(t,e){var n=Tt;try{return Tt=t,e()}finally{Tt=n}};wh=function(t,e,n){switch(e){case"input":if(gh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Tu(i);if(!r)throw Error(Me(90));Ev(i),gh(i,r)}}}break;case"textarea":Av(t,n);break;case"select":e=n.value,e!=null&&fa(t,!!n.multiple,e,!1)}};Iv=Up;Nv=Ms;var kS={usingClientEntryPoint:!1,Events:[cl,ia,Tu,Lv,Dv,Up]},Ka={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},BS={bundleType:Ka.bundleType,version:Ka.version,rendererPackageName:Ka.rendererPackageName,rendererConfig:Ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ov(t),t===null?null:t.stateNode},findFiberByHostInstance:Ka.findFiberByHostInstance||OS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ll.isDisabled&&Ll.supportsFiber)try{Mu=Ll.inject(BS),Wi=Ll}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kS;li.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gp(e))throw Error(Me(200));return FS(t,e,null,n)};li.createRoot=function(t,e){if(!Gp(t))throw Error(Me(299));var n=!1,i="",r=mx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=kp(t,1,!1,null,null,n,!1,i,r),t[fr]=e.current,Go(t.nodeType===8?t.parentNode:t),new Hp(e)};li.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=Ov(e),t=t===null?null:t.stateNode,t};li.flushSync=function(t){return Ms(t)};li.hydrate=function(t,e,n){if(!Nu(e))throw Error(Me(200));return Uu(null,t,e,!0,n)};li.hydrateRoot=function(t,e,n){if(!Gp(t))throw Error(Me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=mx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=px(e,null,t,1,n??null,r,!1,s,a),t[fr]=e.current,Go(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Iu(e)};li.render=function(t,e,n){if(!Nu(e))throw Error(Me(200));return Uu(null,t,e,!1,n)};li.unmountComponentAtNode=function(t){if(!Nu(t))throw Error(Me(40));return t._reactRootContainer?(Ms(function(){Uu(null,null,t,!1,function(){t._reactRootContainer=null,t[fr]=null})}),!0):!1};li.unstable_batchedUpdates=Up;li.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Nu(n))throw Error(Me(200));if(t==null||t._reactInternals===void 0)throw Error(Me(38));return Uu(t,e,n,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function gx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gx)}catch(t){console.error(t)}}gx(),gv.exports=li;var HS=gv.exports,vx,U0=HS;vx=U0.createRoot,U0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="187",GS=0,F0=1,VS=2,Rc=1,_x=2,vo=3,Ss=0,Qn=1,Un=2,ps=0,Lo=1,Li=2,O0=3,z0=4,WS=5,Js=100,XS=101,YS=102,qS=103,$S=104,KS=200,ZS=201,JS=202,QS=203,xx=204,yx=205,jS=206,e1=207,t1=208,n1=209,i1=210,r1=211,s1=212,a1=213,o1=214,nd=0,id=1,rd=2,Jo=3,sd=4,ad=5,od=6,ld=7,Mx=0,l1=1,c1=2,lr=0,Wp=1,Xp=2,Yp=3,Fu=4,qp=5,$p=6,Kp=7,Sx=300,Pa=301,Qo=302,xf=303,yf=304,jo=1e3,sr=1001,cd=1002,mn=1003,u1=1004,Dl=1005,$n=1006,Mf=1007,Nr=1008,ri=1009,wx=1010,Ex=1011,el=1012,Zp=1013,Yi=1014,bi=1015,On=1016,Jp=1017,Qp=1018,La=1020,Tx=35902,Ax=35899,bx=1021,Rx=1022,Gi=1023,Yr=1026,Ur=1027,jp=1028,em=1029,ws=1030,tm=1031,nm=1033,Cc=33776,Pc=33777,Lc=33778,Dc=33779,ud=35840,fd=35841,hd=35842,dd=35843,pd=36196,md=37492,gd=37496,vd=37488,_d=37489,au=37490,xd=37491,yd=37808,Md=37809,Sd=37810,wd=37811,Ed=37812,Td=37813,Ad=37814,bd=37815,Rd=37816,Cd=37817,Pd=37818,Ld=37819,Dd=37820,Id=37821,Nd=36492,Ud=36494,Fd=36495,Od=36283,zd=36284,ou=36285,kd=36286,f1=3200,Bd=0,h1=1,Lr="",ii="srgb",lu="srgb-linear",cu="linear",St="srgb",Sf=7680,d1=519,p1=512,m1=513,g1=514,Cx=515,v1=516,_1=517,Px=518,Lx=519,Dx=35044,wf=35048,k0="300 es",Ri=2e3,tl=2001;function x1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function uu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function y1(){const t=uu("canvas");return t.style.display="block",t}const B0={};function fu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Ix(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function et(...t){t=Ix(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Ix(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function va(...t){const e=t.join(" ");e in B0||(B0[e]=!0,et(...t))}function M1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const S1={[nd]:nd,[rd]:od,[sd]:sd,[Jo]:ad,[id]:id,[od]:rd,[ld]:ld,[ad]:Jo};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let H0=1234567;const Do=Math.PI/180,Da=180/Math.PI;function Zr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function pt(t,e,n){return Math.max(e,Math.min(n,t))}function im(t,e){return(t%e+e)%e}function w1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function E1(t,e,n){return t!==e?(n-t)/(e-t):0}function Io(t,e,n){return(1-n)*t+n*e}function T1(t,e,n,i){return Io(t,e,1-Math.exp(-n*i))}function A1(t,e=1){return e-Math.abs(im(t,e*2)-e)}function b1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function R1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function C1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function P1(t,e){return t+Math.random()*(e-t)}function L1(t){return t*(.5-Math.random())}function D1(t){t!==void 0&&(H0=t);let e=H0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I1(t){return t*Do}function N1(t){return t*Da}function U1(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function F1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Nx(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function O1(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),u=a((e+i)/2),p=s((e-i)/2),h=a((e-i)/2),g=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*u,l*p,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*p,o*c);break;case"ZXZ":t.set(l*p,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*m,l*g,o*c);break;case"YXY":t.set(l*g,o*u,l*m,o*c);break;case"ZYZ":t.set(l*m,l*g,o*u,o*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ou(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(t,e){if(e.constructor===Float32Array)return t;const n=Ou(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function sm(t,e){if(e.constructor===Float32Array)return t;const n=Ou(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const er={DEG2RAD:Do,RAD2DEG:Da,generateUUID:Zr,clamp:pt,euclideanModulo:im,mapLinear:w1,inverseLerp:E1,lerp:Io,damp:T1,pingpong:A1,smoothstep:b1,smootherstep:R1,randInt:C1,randFloat:P1,randFloatSpread:L1,seededRandom:D1,degToRad:I1,radToDeg:N1,isPowerOfTwo:U1,ceilPowerOfTwo:F1,floorPowerOfTwo:Nx,setQuaternionFromProperEuler:O1,normalize:sm,denormalize:rm},Mm=class Mm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mm.prototype.isVector2=!0;let qe=Mm;class bs{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],p=i[r+3],h=s[a+0],g=s[a+1],m=s[a+2],M=s[a+3];if(p!==M||l!==h||c!==g||u!==m){let _=l*h+c*g+u*m+p*M;_<0&&(h=-h,g=-g,m=-m,M=-M,_=-_);let f=1-o;if(_<.9995){const d=Math.acos(_),y=Math.sin(d);f=Math.sin(f*d)/y,o=Math.sin(o*d)/y,l=l*f+h*o,c=c*f+g*o,u=u*f+m*o,p=p*f+M*o}else{l=l*f+h*o,c=c*f+g*o,u=u*f+m*o,p=p*f+M*o;const d=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=d,c*=d,u*=d,p*=d}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],p=s[a],h=s[a+1],g=s[a+2],m=s[a+3];return e[n]=o*m+u*p+l*g-c*h,e[n+1]=l*m+u*h+c*p-o*g,e[n+2]=c*m+u*g+o*h-l*p,e[n+3]=u*m-o*p-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),p=o(s/2),h=l(i/2),g=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*u*p+c*g*m,this._y=c*g*p-h*u*m,this._z=c*u*m+h*g*p,this._w=c*u*p-h*g*m;break;case"YXZ":this._x=h*u*p+c*g*m,this._y=c*g*p-h*u*m,this._z=c*u*m-h*g*p,this._w=c*u*p+h*g*m;break;case"ZXY":this._x=h*u*p-c*g*m,this._y=c*g*p+h*u*m,this._z=c*u*m+h*g*p,this._w=c*u*p-h*g*m;break;case"ZYX":this._x=h*u*p-c*g*m,this._y=c*g*p+h*u*m,this._z=c*u*m-h*g*p,this._w=c*u*p+h*g*m;break;case"YZX":this._x=h*u*p+c*g*m,this._y=c*g*p+h*u*m,this._z=c*u*m-h*g*p,this._w=c*u*p-h*g*m;break;case"XZY":this._x=h*u*p-c*g*m,this._y=c*g*p-h*u*m,this._z=c*u*m+h*g*p,this._w=c*u*p+h*g*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],p=n[10],h=i+o+p;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>p){const g=2*Math.sqrt(1+i-o-p);this._w=(u-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>p){const g=2*Math.sqrt(1+o-i-p);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+p-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(G0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(G0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*c+a*p-o*u,this.y=i+l*u+o*c-s*p,this.z=r+l*p+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let k=Sm;const Ef=new k,G0=new bs,wm=class wm{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],g=i[5],m=i[8],M=r[0],_=r[3],f=r[6],d=r[1],y=r[4],S=r[7],E=r[2],T=r[5],v=r[8];return s[0]=a*M+o*d+l*E,s[3]=a*_+o*y+l*T,s[6]=a*f+o*S+l*v,s[1]=c*M+u*d+p*E,s[4]=c*_+u*y+p*T,s[7]=c*f+u*S+p*v,s[2]=h*M+g*d+m*E,s[5]=h*_+g*y+m*T,s[8]=h*f+g*S+m*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*s,g=c*s-a*l,m=n*p+i*h+r*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=p*M,e[1]=(r*c-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=h*M,e[4]=(u*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=g*M,e[7]=(i*l-c*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(e,n)),this}rotate(e){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-e)),this}translate(e,n){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;let st=wm;const Tf=new st,V0=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W0=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){const t={enabled:!0,workingColorSpace:lu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=_a(r.r),r.g=_a(r.g),r.b=_a(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?cu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[lu]:{primaries:e,whitePoint:i,transfer:cu,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:i,transfer:St,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),t}const vt=z1();function cr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function _a(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ds;class k1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=uu("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=uu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=cr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cr(n[i]/255)*255):n[i]=cr(n[i]);return{data:n,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let B1=0;class am{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Af(r[a].image)):s.push(Af(r[a]))}else s=Af(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Af(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?k1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let H1=0;const bf=new k;class Rn extends As{constructor(e=Rn.DEFAULT_IMAGE,n=Rn.DEFAULT_MAPPING,i=sr,r=sr,s=$n,a=Nr,o=Gi,l=ri,c=Rn.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Zr(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bf).x}get height(){return this.source.getSize(bf).y}get depth(){return this.source.getSize(bf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){et(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case sr:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case sr:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Sx;Rn.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],g=l[5],m=l[9],M=l[2],_=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-M)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+M)<.1&&Math.abs(m+_)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,S=(g+1)/2,E=(f+1)/2,T=(u+h)/4,v=(p+M)/4,x=(m+_)/4;return y>S&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=v/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=x/s),this.set(i,r,s,n),this}let d=Math.sqrt((_-m)*(_-m)+(p-M)*(p-M)+(h-u)*(h-u));return Math.abs(d)<.001&&(d=1),this.x=(_-m)/d,this.y=(p-M)/d,this.z=(h-u)/d,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this.w=pt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this.w=pt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let Wt=Em;class G1 extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new am(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends G1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ux extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V1 extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const xu=class xu{constructor(e,n,i,r,s,a,o,l,c,u,p,h,g,m,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,p,h,g,m,M,_)}set(e,n,i,r,s,a,o,l,c,u,p,h,g,m,M,_){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=p,f[14]=h,f[3]=g,f[7]=m,f[11]=M,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Is.setFromMatrixColumn(e,0).length(),s=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*u,g=a*p,m=o*u,M=o*p;n[0]=l*u,n[4]=-l*p,n[8]=c,n[1]=g+m*c,n[5]=h-M*c,n[9]=-o*l,n[2]=M-h*c,n[6]=m+g*c,n[10]=a*l}else if(e.order==="YXZ"){const h=l*u,g=l*p,m=c*u,M=c*p;n[0]=h+M*o,n[4]=m*o-g,n[8]=a*c,n[1]=a*p,n[5]=a*u,n[9]=-o,n[2]=g*o-m,n[6]=M+h*o,n[10]=a*l}else if(e.order==="ZXY"){const h=l*u,g=l*p,m=c*u,M=c*p;n[0]=h-M*o,n[4]=-a*p,n[8]=m+g*o,n[1]=g+m*o,n[5]=a*u,n[9]=M-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const h=a*u,g=a*p,m=o*u,M=o*p;n[0]=l*u,n[4]=m*c-g,n[8]=h*c+M,n[1]=l*p,n[5]=M*c+h,n[9]=g*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const h=a*l,g=a*c,m=o*l,M=o*c;n[0]=l*u,n[4]=M-h*p,n[8]=m*p+g,n[1]=p,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=g*p+m,n[10]=h-M*p}else if(e.order==="XZY"){const h=a*l,g=a*c,m=o*l,M=o*c;n[0]=l*u,n[4]=-p,n[8]=c*u,n[1]=h*p+M,n[5]=a*u,n[9]=g*p-m,n[2]=m*p-g,n[6]=o*u,n[10]=M*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W1,e,X1)}lookAt(e,n,i){const r=this.elements;return ei.subVectors(e,n),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),yr.crossVectors(i,ei),yr.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),yr.crossVectors(i,ei)),yr.normalize(),Il.crossVectors(ei,yr),r[0]=yr.x,r[4]=Il.x,r[8]=ei.x,r[1]=yr.y,r[5]=Il.y,r[9]=ei.y,r[2]=yr.z,r[6]=Il.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],g=i[13],m=i[2],M=i[6],_=i[10],f=i[14],d=i[3],y=i[7],S=i[11],E=i[15],T=r[0],v=r[4],x=r[8],C=r[12],b=r[1],P=r[5],I=r[9],V=r[13],D=r[2],X=r[6],G=r[10],B=r[14],Y=r[3],H=r[7],W=r[11],Z=r[15];return s[0]=a*T+o*b+l*D+c*Y,s[4]=a*v+o*P+l*X+c*H,s[8]=a*x+o*I+l*G+c*W,s[12]=a*C+o*V+l*B+c*Z,s[1]=u*T+p*b+h*D+g*Y,s[5]=u*v+p*P+h*X+g*H,s[9]=u*x+p*I+h*G+g*W,s[13]=u*C+p*V+h*B+g*Z,s[2]=m*T+M*b+_*D+f*Y,s[6]=m*v+M*P+_*X+f*H,s[10]=m*x+M*I+_*G+f*W,s[14]=m*C+M*V+_*B+f*Z,s[3]=d*T+y*b+S*D+E*Y,s[7]=d*v+y*P+S*X+E*H,s[11]=d*x+y*I+S*G+E*W,s[15]=d*C+y*V+S*B+E*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],g=e[14],m=e[3],M=e[7],_=e[11],f=e[15],d=l*g-c*h,y=o*g-c*p,S=o*h-l*p,E=a*g-c*u,T=a*h-l*u,v=a*p-o*u;return n*(M*d-_*y+f*S)-i*(m*d-_*E+f*T)+r*(m*y-M*E+f*v)-s*(m*S-M*T+_*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],g=e[11],m=e[12],M=e[13],_=e[14],f=e[15],d=n*o-i*a,y=n*l-r*a,S=n*c-s*a,E=i*l-r*o,T=i*c-s*o,v=r*c-s*l,x=u*M-p*m,C=u*_-h*m,b=u*f-g*m,P=p*_-h*M,I=p*f-g*M,V=h*f-g*_,D=d*V-y*I+S*P+E*b-T*C+v*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/D;return e[0]=(o*V-l*I+c*P)*X,e[1]=(r*I-i*V-s*P)*X,e[2]=(M*v-_*T+f*E)*X,e[3]=(h*T-p*v-g*E)*X,e[4]=(l*b-a*V-c*C)*X,e[5]=(n*V-r*b+s*C)*X,e[6]=(_*S-m*v-f*y)*X,e[7]=(u*v-h*S+g*y)*X,e[8]=(a*I-o*b+c*x)*X,e[9]=(i*b-n*I-s*x)*X,e[10]=(m*T-M*S+f*d)*X,e[11]=(p*S-u*T-g*d)*X,e[12]=(o*C-a*P-l*x)*X,e[13]=(n*P-i*C+r*x)*X,e[14]=(M*y-m*E-_*d)*X,e[15]=(u*E-p*y+h*d)*X,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,p=o+o,h=s*c,g=s*u,m=s*p,M=a*u,_=a*p,f=o*p,d=l*c,y=l*u,S=l*p,E=i.x,T=i.y,v=i.z;return r[0]=(1-(M+f))*E,r[1]=(g+S)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(g-S)*T,r[5]=(1-(h+f))*T,r[6]=(_+d)*T,r[7]=0,r[8]=(m+y)*v,r[9]=(_-d)*v,r[10]=(1-(h+M))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Is.set(r[0],r[1],r[2]).length();const o=Is.set(r[4],r[5],r[6]).length(),l=Is.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mi.copy(this);const c=1/a,u=1/o,p=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=p,Mi.elements[9]*=p,Mi.elements[10]*=p,n.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Ri,l=!1){const c=this.elements,u=2*s/(n-e),p=2*s/(i-r),h=(n+e)/(n-e),g=(i+r)/(i-r);let m,M;if(l)m=s/(a-s),M=a*s/(a-s);else if(o===Ri)m=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===tl)m=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ri,l=!1){const c=this.elements,u=2/(n-e),p=2/(i-r),h=-(n+e)/(n-e),g=-(i+r)/(i-r);let m,M;if(l)m=1/(a-s),M=a/(a-s);else if(o===Ri)m=-2/(a-s),M=-(a+s)/(a-s);else if(o===tl)m=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};xu.prototype.isMatrix4=!0;let wt=xu;const Is=new k,Mi=new wt,W1=new k(0,0,0),X1=new k(1,1,1),yr=new k,Il=new k,ei=new k,X0=new wt,Y0=new bs;class pr{constructor(e=0,n=0,i=0,r=pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],p=r[2],h=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return X0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pr.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y1=0;const q0=new k,Ns=new bs,$i=new wt,Nl=new k,Za=new k,q1=new k,$1=new bs,$0=new k(1,0,0),K0=new k(0,1,0),Z0=new k(0,0,1),J0={type:"added"},K1={type:"removed"},Us={type:"childadded",child:null},Rf={type:"childremoved",child:null};class Yt extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new k,n=new pr,i=new bs,r=new k(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new st}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(Z0,e)}translateOnAxis(e,n){return q0.copy(e).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(Z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Nl.copy(e):Nl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Za,Nl,this.up):$i.lookAt(Nl,Za,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix($i),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J0),Us.child=e,this.dispatchEvent(Us),Us.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(K1),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J0),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),g=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new k(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yn extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class Cf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const _=n.getJointPose(M,i),f=this._getHandJoint(c,M);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),g=.02,m=.005;c.inputState.pinching&&h>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Pf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Fe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=vt.workingColorSpace){return this.r=e,this.g=n,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=vt.workingColorSpace){if(e=im(e,1),n=pt(n,0,1),i=pt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Pf(a,s,e+1/3),this.g=Pf(a,s,e),this.b=Pf(a,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,n=ii){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ii){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return vt.workingToColorSpace(wn.copy(this),e),Math.round(pt(wn.r*255,0,255))*65536+Math.round(pt(wn.g*255,0,255))*256+Math.round(pt(wn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=vt.workingColorSpace){vt.workingToColorSpace(wn.copy(this),n);const i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=vt.workingColorSpace){return vt.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=ii){vt.workingToColorSpace(wn.copy(this),e);const n=wn.r,i=wn.g,r=wn.b;return e!==ii?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+n,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Mr),e.getHSL(Ul);const i=Io(Mr.h,Ul.h,n),r=Io(Mr.s,Ul.s,n),s=Io(Mr.l,Ul.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Fe;Fe.NAMES=Ox;class om{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=n}clone(){return new om(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zx extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Si=new k,Ki=new k,Lf=new k,Zi=new k,Fs=new k,Os=new k,Q0=new k,Df=new k,If=new k,Nf=new k,Uf=new Wt,Ff=new Wt,Of=new Wt;class pi{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Si.subVectors(e,n),r.cross(Si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Si.subVectors(r,n),Ki.subVectors(i,n),Lf.subVectors(e,n);const a=Si.dot(Si),o=Si.dot(Ki),l=Si.dot(Lf),c=Ki.dot(Ki),u=Ki.dot(Lf),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;const h=1/p,g=(c*l-o*u)*h,m=(a*u-o*l)*h;return s.set(1-g-m,m,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Uf.setScalar(0),Ff.setScalar(0),Of.setScalar(0),Uf.fromBufferAttribute(e,n),Ff.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uf,s.x),a.addScaledVector(Ff,s.y),a.addScaledVector(Of,s.z),a}static isFrontFacing(e,n,i,r){return Si.subVectors(i,n),Ki.subVectors(e,n),Si.cross(Ki).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Si.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Fs.subVectors(r,i),Os.subVectors(s,i),Df.subVectors(e,i);const l=Fs.dot(Df),c=Os.dot(Df);if(l<=0&&c<=0)return n.copy(i);If.subVectors(e,r);const u=Fs.dot(If),p=Os.dot(If);if(u>=0&&p<=u)return n.copy(r);const h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Fs,a);Nf.subVectors(e,s);const g=Fs.dot(Nf),m=Os.dot(Nf);if(m>=0&&g<=m)return n.copy(s);const M=g*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Os,o);const _=u*m-g*p;if(_<=0&&p-u>=0&&g-m>=0)return Q0.subVectors(s,r),o=(p-u)/(p-u+(g-m)),n.copy(r).addScaledVector(Q0,o);const f=1/(_+M+h);return a=M*f,o=h*f,n.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jr{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Ol.subVectors(this.max,Ja),zs.subVectors(e.a,Ja),ks.subVectors(e.b,Ja),Bs.subVectors(e.c,Ja),Sr.subVectors(ks,zs),wr.subVectors(Bs,ks),ts.subVectors(zs,Bs);let n=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-ts.z,ts.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,ts.z,0,-ts.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-ts.y,ts.x,0];return!zf(n,zs,ks,Bs,Ol)||(n=[1,0,0,0,1,0,0,0,1],!zf(n,zs,ks,Bs,Ol))?!1:(zl.crossVectors(Sr,wr),n=[zl.x,zl.y,zl.z],zf(n,zs,ks,Bs,Ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new k,new k,new k,new k,new k,new k,new k,new k],wi=new k,Fl=new Jr,zs=new k,ks=new k,Bs=new k,Sr=new k,wr=new k,ts=new k,Ja=new k,Ol=new k,zl=new k,ns=new k;function zf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ns.fromArray(t,s);const o=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),c=n.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Qt=new k,kl=new qe;let J1=0;class kn extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Dx,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)kl.fromBufferAttribute(this,n),kl.applyMatrix3(e),this.setXY(n,kl.x,kl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyMatrix3(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyMatrix4(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyNormalMatrix(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.transformDirection(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rm(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):sm(e,this.array)}}class kx extends kn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Bx extends kn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ft extends kn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Q1=new Jr,Qa=new k,kf=new k;class Rs{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Q1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const n=Qa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(kf)),this.expandByPoint(Qa.copy(e.center).sub(kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let j1=0;const ui=new wt,Bf=new Yt,Hs=new k,ti=new Jr,ja=new Jr,ln=new k;class kt extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x1(e)?Bx:kx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Bf.lookAt(e),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(ti.min,ja.min),ti.expandByPoint(ln),ln.addVectors(ti.max,ja.max),ti.expandByPoint(ln)):(ti.expandByPoint(ja.min),ti.expandByPoint(ja.max))}ti.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),ln.add(Hs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new k,l[C]=new k;const u=new k,p=new k,h=new k,g=new qe,m=new qe,M=new qe,_=new k,f=new k;function d(C,b,P){c[C]=c[b]=c[P]=1,u.fromBufferAttribute(i,C),p.fromBufferAttribute(i,b),h.fromBufferAttribute(i,P),g.fromBufferAttribute(s,C),m.fromBufferAttribute(s,b),M.fromBufferAttribute(s,P),p.sub(u),h.sub(u),m.sub(g),M.sub(g);const I=1/(m.x*M.y-M.x*m.y);isFinite(I)&&(_.copy(p).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(I),f.copy(h).multiplyScalar(m.x).addScaledVector(p,-M.x).multiplyScalar(I),o[C].add(_),o[b].add(_),o[P].add(_),l[C].add(f),l[b].add(f),l[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){const P=y[C],I=P.start,V=P.count;for(let D=I,X=I+V;D<X;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new k,E=new k,T=new k,v=new k;function x(C){T.fromBufferAttribute(r,C),v.copy(T);const b=o[C];S.copy(b),S.sub(T.multiplyScalar(T.dot(b))).normalize(),E.crossVectors(v,b);const I=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,I)}for(let C=0,b=i.count;C<b;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new kn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,u=new k,p=new k;if(e)for(let h=0,g=e.count;h<g;h+=3){const m=e.getX(h+0),M=e.getX(h+1),_=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,_),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,g=n.count;h<g;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u);let g=0,m=0;for(let M=0,_=l.length;M<_;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*u;for(let f=0;f<u;f++)h[m++]=c[g++]}return new kn(h,u,p)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new kt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,p=c.length;u<p;u++){const h=c[u],g=e(h,i);l.push(g)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){const g=c[p];u.push(g.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],p=s[c];for(let h=0,g=p.length;h<g;h++)u.push(p[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ew{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Dx,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=j0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=j0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function j0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Zr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Ln=new k;class hu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ou(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.applyMatrix4(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.applyNormalMatrix(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ln.fromBufferAttribute(this,n),Ln.transformDirection(e),this.setXYZ(n,Ln.x,Ln.y,Ln.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){fu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new kn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rm(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):sm(e,this.data.array)}}const Hf=new k,tw=new k,nw=new st;class Rr{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Hf.subVectors(i,n).cross(tw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Hf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||nw.getNormalMatrix(e),r=this.coplanarPoint(Hf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iw=0;class Qr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Lo,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xx,this.blendDst=yx,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sf,this.stencilZFail=Sf,this.stencilZPass=Sf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){et(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class lm extends Qr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const eo=new k,Vs=new k,Ws=new k,Xs=new qe,to=new qe,Hx=new wt,Bl=new k,no=new k,Hl=new k,eg=new qe,Gf=new qe,tg=new qe;class Gx extends Yt{constructor(e=new lm){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new kt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ew(n,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new hu(i,3,0,!1)),Gs.setAttribute("uv",new hu(i,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Gl(Bl.set(-.5,-.5,0),Ws,a,Vs,r,s),Gl(no.set(.5,-.5,0),Ws,a,Vs,r,s),Gl(Hl.set(.5,.5,0),Ws,a,Vs,r,s),eg.set(0,0),Gf.set(1,0),tg.set(1,1);let o=e.ray.intersectTriangle(Bl,no,Hl,!1,eo);if(o===null&&(Gl(no.set(-.5,.5,0),Ws,a,Vs,r,s),Gf.set(0,1),o=e.ray.intersectTriangle(Bl,Hl,no,!1,eo),o===null))return;const l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||n.push({distance:l,point:eo.clone(),uv:pi.getInterpolation(eo,Bl,no,Hl,eg,Gf,tg,new qe),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Gl(t,e,n,i,r,s){Xs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(to.x=s*Xs.x-r*Xs.y,to.y=r*Xs.x+s*Xs.y):to.copy(Xs),t.copy(e),t.x+=to.x,t.y+=to.y,t.applyMatrix4(Hx)}const Qi=new k,Vf=new k,Vl=new k,Wl=new k;class cm{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,n),Qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vf.copy(e).add(n).multiplyScalar(.5),Vl.copy(n).sub(e).normalize(),Wl.copy(this.origin).sub(Vf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Vl),o=Wl.dot(this.direction),l=-Wl.dot(Vl),c=Wl.lengthSq(),u=Math.abs(1-a*a);let p,h,g,m;if(u>0)if(p=a*l-o,h=a*o-l,m=s*u,p>=0)if(h>=-m)if(h<=m){const M=1/u;p*=M,h*=M,g=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;else h=-s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;else h<=-m?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-l),s),g=-p*p+h*(h+2*l)+c):h<=m?(p=0,h=Math.min(Math.max(-s,-l),s),g=h*(h+2*l)+c):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-l),s),g=-p*p+h*(h+2*l)+c);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Vf).addScaledVector(Vl,h),g}intersectSphere(e,n){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,_=n.z-a.z,f=i.x-a.x,d=i.y-a.y,y=i.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(u);let v,x,C,b,P,I,V,D,X,G,B,Y;if(S>=E&&S>=T?(C=l,I=p,X=m,Y=f,l>=0?(v=c,x=u,b=h,P=g,V=M,D=_,G=d,B=y):(v=u,x=c,b=g,P=h,V=_,D=M,G=y,B=d)):E>=T?(C=c,I=h,X=M,Y=d,c>=0?(v=u,x=l,b=g,P=p,V=_,D=m,G=y,B=f):(v=l,x=u,b=p,P=g,V=m,D=_,G=f,B=y)):(C=u,I=g,X=_,Y=y,u>=0?(v=l,x=c,b=p,P=h,V=m,D=M,G=f,B=d):(v=c,x=l,b=h,P=p,V=M,D=m,G=d,B=f)),C===0)return null;const H=v/C,W=x/C,Z=1/C,fe=b-H*I,Se=P-W*I,U=V-H*X,O=D-W*X,Q=G-H*Y,oe=B-W*Y,he=Q*O-oe*U,me=fe*oe-Se*Q,Xe=U*Se-O*fe;if(r){if(he<0||me<0||Xe<0)return null}else if((he<0||me<0||Xe<0)&&(he>0||me>0||Xe>0))return null;const we=he+me+Xe;if(we===0)return null;const He=Z*(he*I+me*X+Xe*Y);return(we>0?He<0:He>0)?null:this.at(He/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class un extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=Mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ng=new wt,is=new cm,Xl=new Rs,ig=new k,Yl=new k,ql=new k,$l=new k,Wf=new k,Kl=new k,rg=new k,Zl=new k;class Ze extends Yt{constructor(e=new kt,n=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],p=s[l];u!==0&&(Wf.fromBufferAttribute(p,e),a?Kl.addScaledVector(Wf,u):Kl.addScaledVector(Wf.sub(n),u))}n.add(Kl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Xl.containsPoint(is.origin)===!1&&(is.intersectSphere(Xl,ig)===null||is.origin.distanceToSquared(ig)>(e.far-e.near)**2))&&(ng.copy(s).invert(),is.copy(e.ray).applyMatrix4(ng),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,is)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){const _=h[m],f=a[_.materialIndex],d=Math.max(_.start,g.start),y=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let S=d,E=y;S<E;S+=3){const T=o.getX(S),v=o.getX(S+1),x=o.getX(S+2);r=Jl(this,f,e,i,c,u,p,T,v,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const m=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let _=m,f=M;_<f;_+=3){const d=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);r=Jl(this,a,e,i,c,u,p,d,y,S),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){const _=h[m],f=a[_.materialIndex],d=Math.max(_.start,g.start),y=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let S=d,E=y;S<E;S+=3){const T=S,v=S+1,x=S+2;r=Jl(this,f,e,i,c,u,p,T,v,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const m=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let _=m,f=M;_<f;_+=3){const d=_,y=_+1,S=_+2;r=Jl(this,a,e,i,c,u,p,d,y,S),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function rw(t,e,n,i,r,s,a,o){let l;if(e.side===Qn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ss,o),l===null)return null;Zl.copy(o),Zl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Zl);return c<n.near||c>n.far?null:{distance:c,point:Zl.clone(),object:t}}function Jl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Yl),t.getVertexPosition(l,ql),t.getVertexPosition(c,$l);const u=rw(t,e,n,i,Yl,ql,$l,rg);if(u){const p=new k;pi.getBarycoord(rg,Yl,ql,$l,p),r&&(u.uv=pi.getInterpolatedAttribute(r,o,l,c,p,new qe)),s&&(u.uv1=pi.getInterpolatedAttribute(s,o,l,c,p,new qe)),a&&(u.normal=pi.getInterpolatedAttribute(a,o,l,c,p,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new k,materialIndex:0};pi.getNormal(Yl,ql,$l,h.normal),u.face=h,u.barycoord=p}return u}class Vx extends Rn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=mn,u=mn,p,h){super(null,a,o,l,c,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sg extends kn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new wt,ag=new wt,Ql=[],og=new Jr,sw=new wt,io=new Ze,ro=new Rs;class Xf extends Ze{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new sg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,sw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ys),og.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(og)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ys),ro.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(ro)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),e.ray.intersectsSphere(ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ys),ag.multiplyMatrices(i,Ys),io.matrixWorld=ag,io.raycast(e,Ql);for(let a=0,o=Ql.length;a<o;a++){const l=Ql[a];l.instanceId=s,l.object=this,n.push(l)}Ql.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new sg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vx(new Float32Array(r*this.count),r,this.count,jp,bi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new Rs,aw=new qe(.5,.5),jl=new k;class nl{constructor(e=new Rr,n=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ri,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],p=s[5],h=s[6],g=s[7],m=s[8],M=s[9],_=s[10],f=s[11],d=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-a,g-u,f-m,E-d).normalize(),r[1].setComponents(c+a,g+u,f+m,E+d).normalize(),r[2].setComponents(c+o,g+p,f+M,E+y).normalize(),r[3].setComponents(c-o,g-p,f-M,E-y).normalize(),i)r[4].setComponents(l,h,_,S).normalize(),r[5].setComponents(c-l,g-h,f-_,E-S).normalize();else if(r[4].setComponents(c-l,g-h,f-_,E-S).normalize(),n===Ri)r[5].setComponents(c+l,g+h,f+_,E+S).normalize();else if(n===tl)r[5].setComponents(l,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const n=aw.distanceTo(e.center);return rs.radius=.7071067811865476+n,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(jl.x=r.normal.x>0?e.max.x:e.min.x,jl.y=r.normal.y>0?e.max.y:e.min.y,jl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const lg=new wt;class um{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];lg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new nl),i[r].setFromProjectionMatrix(lg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new nl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new um().copy(this)}}class Wx extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const du=new k,pu=new k,cg=new wt,so=new cm,ec=new Rs,Yf=new k,ug=new k;class ow extends Yt{constructor(e=new kt,n=new Wx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)du.fromBufferAttribute(n,r-1),pu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=du.distanceTo(pu);e.setAttribute("lineDistance",new ft(i,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),ec.radius+=s,e.ray.intersectsSphere(ec)===!1)return;cg.copy(r).invert(),so.copy(e.ray).applyMatrix4(cg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const g=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let M=g,_=m-1;M<_;M+=c){const f=u.getX(M),d=u.getX(M+1),y=tc(this,e,so,l,f,d,M);y&&n.push(y)}if(this.isLineLoop){const M=u.getX(m-1),_=u.getX(g),f=tc(this,e,so,l,M,_,m-1);f&&n.push(f)}}else{const g=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let M=g,_=m-1;M<_;M+=c){const f=tc(this,e,so,l,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=tc(this,e,so,l,m-1,g,m-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function tc(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(du.fromBufferAttribute(o,r),pu.fromBufferAttribute(o,s),n.distanceSqToSegment(du,pu,Yf,ug)>i)return;Yf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Yf);if(!(c<e.near||c>e.far))return{distance:c,point:ug.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}class lw extends Qr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fg=new wt,Hd=new cm,nc=new Rs,ic=new k;class Xx extends Yt{constructor(e=new kt,n=new lw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;fg.copy(r).invert(),Hd.copy(e.ray).applyMatrix4(fg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=h,M=g;m<M;m++){const _=c.getX(m);ic.fromBufferAttribute(p,_),hg(ic,_,l,r,e,n,this)}}else{const h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let m=h,M=g;m<M;m++)ic.fromBufferAttribute(p,m),hg(ic,m,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function hg(t,e,n,i,r,s,a){const o=Hd.distanceSqToPoint(t);if(o<n){const l=new k;Hd.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yx extends Rn{constructor(e=[],n=Pa,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cw extends Rn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends Rn{constructor(e,n,i=Yi,r,s,a,o=mn,l=mn,c,u=Yr,p=1){if(u!==Yr&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:p};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class qx extends Ia{constructor(e,n=Yi,i=Pa,r,s,a=mn,o=mn,l,c=Yr){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $x extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cs extends kt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],p=[];let h=0,g=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function m(M,_,f,d,y,S,E,T,v,x,C){const b=S/v,P=E/x,I=S/2,V=E/2,D=T/2,X=v+1,G=x+1;let B=0,Y=0;const H=new k;for(let W=0;W<G;W++){const Z=W*P-V;for(let fe=0;fe<X;fe++){const Se=fe*b-I;H[M]=Se*d,H[_]=Z*y,H[f]=D,c.push(H.x,H.y,H.z),H[M]=0,H[_]=0,H[f]=T>0?1:-1,u.push(H.x,H.y,H.z),p.push(fe/v),p.push(1-W/x),B+=1}}for(let W=0;W<x;W++)for(let Z=0;Z<v;Z++){const fe=h+Z+X*W,Se=h+Z+X*(W+1),U=h+(Z+1)+X*(W+1),O=h+(Z+1)+X*W;l.push(fe,Se,O),l.push(Se,U,O),Y+=6}o.addGroup(g,Y,C),g+=Y,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xa extends kt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=n/2,p=Math.PI/2*e,h=n,g=2*p+h,m=i*2+s,M=r+1,_=new k,f=new k;for(let d=0;d<=m;d++){let y=0,S=0,E=0,T=0;if(d<=i){const C=d/i,b=C*Math.PI/2;S=-u-e*Math.cos(b),E=e*Math.sin(b),T=-e*Math.cos(b),y=C*p}else if(d<=i+s){const C=(d-i)/s;S=-u+C*n,E=e,T=0,y=p+C*h}else{const C=(d-i-s)/i,b=C*Math.PI/2;S=u+e*Math.sin(b),E=e*Math.cos(b),T=e*Math.sin(b),y=p+h+C*p}const v=Math.max(0,Math.min(1,y/g));let x=0;d===0?x=.5/r:d===m&&(x=-.5/r);for(let C=0;C<=r;C++){const b=C/r,P=b*Math.PI*2,I=Math.sin(P),V=Math.cos(P);f.x=-E*V,f.y=S,f.z=E*I,o.push(f.x,f.y,f.z),_.set(-E*V,T,E*I),_.normalize(),l.push(_.x,_.y,_.z),c.push(b+x,v)}if(d>0){const C=(d-1)*M;for(let b=0;b<r;b++){const P=C+b,I=C+b+1,V=d*M+b,D=d*M+b+1;a.push(P,I,V),a.push(I,D,V)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mr extends kt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],c=new k,u=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){const g=i+p/n*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vi extends kt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],p=[],h=[],g=[];let m=0;const M=[],_=i/2;let f=0;d(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(g,2));function d(){const S=new k,E=new k;let T=0;const v=(n-e)/i;for(let x=0;x<=s;x++){const C=[],b=x/s,P=b*(n-e)+e;for(let I=0;I<=r;I++){const V=I/r,D=V*l+o,X=Math.sin(D),G=Math.cos(D);E.x=P*X,E.y=-b*i+_,E.z=P*G,p.push(E.x,E.y,E.z),S.set(X,v,G).normalize(),h.push(S.x,S.y,S.z),g.push(V,1-b),C.push(m++)}M.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){const b=M[C][x],P=M[C+1][x],I=M[C+1][x+1],V=M[C][x+1];(e>0||C!==0)&&(u.push(b,P,V),T+=3),(n>0||C!==s-1)&&(u.push(P,I,V),T+=3)}c.addGroup(f,T,0),f+=T}function y(S){const E=m,T=new qe,v=new k;let x=0;const C=S===!0?e:n,b=S===!0?1:-1;for(let I=1;I<=r;I++)p.push(0,_*b,0),h.push(0,b,0),g.push(.5,.5),m++;const P=m;for(let I=0;I<=r;I++){const D=I/r*l+o,X=Math.cos(D),G=Math.sin(D);v.x=C*G,v.y=_*b,v.z=C*X,p.push(v.x,v.y,v.z),h.push(0,b,0),T.x=X*.5+.5,T.y=G*.5*b+.5,g.push(T.x,T.y),m++}for(let I=0;I<r;I++){const V=E+I,D=P+I;S===!0?u.push(D,D+1,V):u.push(D+1,D,V),x+=3}c.addGroup(f,x,S===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class il extends Vi{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new il(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ka extends kt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(d){const y=new k,S=new k,E=new k;for(let T=0;T<n.length;T+=3)g(n[T+0],y),g(n[T+1],S),g(n[T+2],E),l(y,S,E,d)}function l(d,y,S,E){const T=E+1,v=[];for(let x=0;x<=T;x++){v[x]=[];const C=d.clone().lerp(S,x/T),b=y.clone().lerp(S,x/T),P=T-x;for(let I=0;I<=P;I++)I===0&&x===T?v[x][I]=C:v[x][I]=C.clone().lerp(b,I/P)}for(let x=0;x<T;x++)for(let C=0;C<2*(T-x)-1;C++){const b=Math.floor(C/2);C%2===0?(h(v[x][b+1]),h(v[x+1][b]),h(v[x][b])):(h(v[x][b+1]),h(v[x+1][b+1]),h(v[x+1][b]))}}function c(d){const y=new k;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(d),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function u(){const d=new k;for(let y=0;y<s.length;y+=3){d.x=s[y+0],d.y=s[y+1],d.z=s[y+2];const S=_(d)/2/Math.PI+.5,E=f(d)/Math.PI+.5;a.push(S,1-E)}m(),p()}function p(){for(let d=0;d<a.length;d+=6){const y=a[d+0],S=a[d+2],E=a[d+4],T=Math.max(y,S,E),v=Math.min(y,S,E);T>.9&&v<.1&&(y<.2&&(a[d+0]+=1),S<.2&&(a[d+2]+=1),E<.2&&(a[d+4]+=1))}}function h(d){s.push(d.x,d.y,d.z)}function g(d,y){const S=d*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const d=new k,y=new k,S=new k,E=new k,T=new qe,v=new qe,x=new qe;for(let C=0,b=0;C<s.length;C+=9,b+=6){d.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),S.set(s[C+6],s[C+7],s[C+8]),T.set(a[b+0],a[b+1]),v.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),E.copy(d).add(y).add(S).divideScalar(3);const P=_(E);M(T,b+0,d,P),M(v,b+2,y,P),M(x,b+4,S,P)}}function M(d,y,S,E){E<0&&d.x===1&&(a[y]=d.x-1),S.x===0&&S.z===0&&(a[y]=E/2/Math.PI+.5)}function _(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.vertices,e.indices,e.radius,e.detail)}}class rl extends ka{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new rl(e.radius,e.detail)}}class fm extends ka{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new fm(e.radius,e.detail)}}class zu extends ka{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new zu(e.radius,e.detail)}}class fl extends kt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,p=e/o,h=n/l,g=[],m=[],M=[],_=[];for(let f=0;f<u;f++){const d=f*h-a;for(let y=0;y<c;y++){const S=y*p-s;m.push(S,-d,0),M.push(0,0,1),_.push(y/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let d=0;d<o;d++){const y=d+c*f,S=d+c*(f+1),E=d+1+c*(f+1),T=d+1+c*f;g.push(y,S,T),g.push(S,E,T)}this.setIndex(g),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.width,e.height,e.widthSegments,e.heightSegments)}}class ku extends kt{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let p=e;const h=(n-e)/r,g=new k,m=new qe;for(let M=0;M<=r;M++){for(let _=0;_<=i;_++){const f=s+_/i*a;g.x=p*Math.cos(f),g.y=p*Math.sin(f),l.push(g.x,g.y,g.z),c.push(0,0,1),m.x=(g.x/n+1)/2,m.y=(g.y/n+1)/2,u.push(m.x,m.y)}p+=h}for(let M=0;M<r;M++){const _=M*(i+1);for(let f=0;f<i;f++){const d=f+_,y=d,S=d+i+1,E=d+i+2,T=d+1;o.push(y,S,T),o.push(S,E,T)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ms extends kt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],p=new k,h=new k,g=[],m=[],M=[],_=[];for(let f=0;f<=i;f++){const d=[],y=f/i,S=a+y*o,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E);let v=0;f===0&&a===0?v=.5/n:f===i&&l===Math.PI&&(v=-.5/n);for(let x=0;x<=n;x++){const C=x/n,b=r+C*s;p.x=-T*Math.cos(b),p.y=E,p.z=T*Math.sin(b),m.push(p.x,p.y,p.z),h.copy(p).normalize(),M.push(h.x,h.y,h.z),_.push(C+v,1-y),d.push(c++)}u.push(d)}for(let f=0;f<i;f++)for(let d=0;d<n;d++){const y=u[f][d+1],S=u[f][d],E=u[f+1][d],T=u[f+1][d+1];(f!==0||a>0)&&g.push(y,S,T),(f!==i-1||l<Math.PI)&&g.push(S,E,T)}this.setIndex(g),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hm extends ka{constructor(e=1,n=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new hm(e.radius,e.detail)}}class gs extends kt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],p=[],h=new k,g=new k,m=new k;for(let M=0;M<=i;M++){const _=a+M/i*o;for(let f=0;f<=r;f++){const d=f/r*s;g.x=(e+n*Math.cos(_))*Math.cos(d),g.y=(e+n*Math.cos(_))*Math.sin(d),g.z=n*Math.sin(_),c.push(g.x,g.y,g.z),h.x=e*Math.cos(d),h.y=e*Math.sin(d),m.subVectors(g,h).normalize(),u.push(m.x,m.y,m.z),p.push(f/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let _=1;_<=r;_++){const f=(r+1)*M+_-1,d=(r+1)*(M-1)+_-1,y=(r+1)*(M-1)+_,S=(r+1)*M+_;l.push(f,d,S),l.push(d,y,S)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Na(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(dg(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(dg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function In(t){const e={};for(let n=0;n<t.length;n++){const i=Na(t[n]);for(const r in i)e[r]=i[r]}return e}function dg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function uw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Kx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const sl={clone:Na,merge:In};var fw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fw,this.fragmentShader=hw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=uw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Zx extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends Qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bd,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jx extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return va('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){va('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class dw extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pw extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Bu extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Qx extends Bu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const qf=new wt,pg=new k,mg=new k;class dm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;pg.setFromMatrixPosition(e.matrixWorld),n.position.copy(pg),mg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(mg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===tl||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rc=new k,sc=new bs,Oi=new k;class jx extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,sc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(rc,sc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,sc,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Er=new k,gg=new qe,vg=new qe;class Xn extends jx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,n){return this.getViewBounds(e,gg,vg),n.subVectors(vg,gg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class mw extends dm{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Da*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class gw extends Bu{constructor(e,n,i=0,r=Math.PI/3,s=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new mw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class vw extends dm{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ic extends Bu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class pm extends jx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class _w extends dm{constructor(){super(new pm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gd extends Bu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new _w}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const qs=-90,$s=1;class Vd extends Yt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(qs,$s,e,n);r.layers=this.layers,this.add(r);const s=new Xn(qs,$s,e,n);s.layers=this.layers,this.add(s);const a=new Xn(qs,$s,e,n);a.layers=this.layers,this.add(a);const o=new Xn(qs,$s,e,n);o.layers=this.layers,this.add(o);const l=new Xn(qs,$s,e,n);l.layers=this.layers,this.add(l);const c=new Xn(qs,$s,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(p,h,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class xw extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class yw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Mw(){this._document.hidden===!1&&this.reset()}function _g(t,e,n,i){const r=Sw(i);switch(n){case bx:return t*e;case jp:return t*e/r.components*r.byteLength;case em:return t*e/r.components*r.byteLength;case ws:return t*e*2/r.components*r.byteLength;case tm:return t*e*2/r.components*r.byteLength;case Rx:return t*e*3/r.components*r.byteLength;case Gi:return t*e*4/r.components*r.byteLength;case nm:return t*e*4/r.components*r.byteLength;case Cc:case Pc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fd:case dd:return Math.max(t,16)*Math.max(e,8)/4;case ud:case hd:return Math.max(t,8)*Math.max(e,8)/2;case pd:case md:case vd:case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gd:case au:case xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Td:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Id:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Nd:case Ud:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Od:case zd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ou:case kd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Sw(t){switch(t){case ri:case wx:return{byteLength:1,components:1};case el:case Ex:case On:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case Yi:case Zp:case bi:return{byteLength:4,components:1};case Tx:case Ax:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ey(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function ww(t){const e=new WeakMap;function n(o,l){const c=o.array,u=o.usage,p=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=t.SHORT;else if(c instanceof Uint32Array)g=t.UNSIGNED_INT;else if(c instanceof Int32Array)g=t.INT;else if(c instanceof Int8Array)g=t.BYTE;else if(c instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const u=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,u);else{p.sort((g,m)=>g.start-m.start);let h=0;for(let g=1;g<p.length;g++){const m=p[h],M=p[g];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++h,p[h]=M)}p.length=h+1;for(let g=0,m=p.length;g<m;g++){const M=p[g];t.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ew=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tw=`#ifdef USE_ALPHAHASH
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
#endif`,Aw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pw=`#ifdef USE_AOMAP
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
#endif`,Lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dw=`#ifdef USE_BATCHING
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
#endif`,Iw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ow=`#ifdef USE_IRIDESCENCE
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
#endif`,zw=`#ifdef USE_BUMPMAP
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
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qw=`#define PI 3.141592653589793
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
} // validated`,$w=`vec3 transformedNormal = objectNormal;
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
#endif`,Kw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jw="gl_FragColor = linearToOutputTexel( gl_FragColor );",eE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tE=`#ifdef USE_ENVMAP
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
#endif`,nE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,rE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sE=`#ifdef USE_ENVMAP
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
#endif`,aE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uE=`#ifdef USE_GRADIENTMAP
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
}`,fE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mE=`#ifdef USE_ENVMAP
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
#endif`,gE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yE=`PhysicalMaterial material;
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
#endif`,ME=`uniform sampler2D dfgLUT;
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
}`,SE=`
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
#endif`,wE=`#if defined( RE_IndirectDiffuse )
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
#endif`,EE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,AE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,PE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IE=`#if defined( USE_POINTS_UV )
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
#endif`,NE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OE=`#if defined( USE_MORPHCOLORS )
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
#endif`,zE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kE=`#ifdef USE_MORPHTARGETS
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
#endif`,BE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YE=`#ifdef USE_NORMALMAP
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
#endif`,qE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$E=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lT=`float getShadowMask() {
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
}`,cT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uT=`#ifdef USE_SKINNING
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
#endif`,fT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hT=`#ifdef USE_SKINNING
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
#endif`,dT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vT=`#ifdef USE_TRANSMISSION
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
#endif`,_T=`#ifdef USE_TRANSMISSION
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ST=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ET=`uniform sampler2D t2D;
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
}`,TT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AT=`uniform float backgroundBlurriness;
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
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CT=`#include <common>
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
}`,PT=`#if DEPTH_PACKING == 3200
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
}`,LT=`#define DISTANCE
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
}`,DT=`#define DISTANCE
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
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UT=`uniform float scale;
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
}`,FT=`uniform vec3 diffuse;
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
}`,OT=`#include <common>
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
}`,zT=`uniform vec3 diffuse;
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
}`,kT=`#define LAMBERT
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
}`,BT=`#define LAMBERT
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
}`,HT=`#define MATCAP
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
}`,GT=`#define MATCAP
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
}`,VT=`#define NORMAL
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
}`,WT=`#define NORMAL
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
}`,XT=`#define PHONG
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
}`,YT=`#define PHONG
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
}`,qT=`#define STANDARD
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
}`,$T=`#define STANDARD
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
}`,KT=`#define TOON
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
}`,ZT=`#define TOON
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
}`,JT=`uniform float size;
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
}`,QT=`uniform vec3 diffuse;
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
}`,jT=`#include <common>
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
}`,eA=`uniform vec3 color;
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
}`,tA=`uniform float rotation;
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
}`,nA=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Ew,alphahash_pars_fragment:Tw,alphamap_fragment:Aw,alphamap_pars_fragment:bw,alphatest_fragment:Rw,alphatest_pars_fragment:Cw,aomap_fragment:Pw,aomap_pars_fragment:Lw,batching_pars_vertex:Dw,batching_vertex:Iw,begin_vertex:Nw,beginnormal_vertex:Uw,bsdfs:Fw,iridescence_fragment:Ow,bumpmap_pars_fragment:zw,clipping_planes_fragment:kw,clipping_planes_pars_fragment:Bw,clipping_planes_pars_vertex:Hw,clipping_planes_vertex:Gw,color_fragment:Vw,color_pars_fragment:Ww,color_pars_vertex:Xw,color_vertex:Yw,common:qw,defaultnormal_vertex:$w,displacementmap_pars_vertex:Kw,displacementmap_vertex:Zw,emissivemap_fragment:Jw,emissivemap_pars_fragment:Qw,colorspace_fragment:jw,colorspace_pars_fragment:eE,envmap_fragment:tE,envmap_common_pars_fragment:nE,envmap_pars_fragment:iE,envmap_pars_vertex:rE,envmap_physical_pars_fragment:mE,envmap_vertex:sE,fog_vertex:aE,fog_pars_vertex:oE,fog_fragment:lE,fog_pars_fragment:cE,gradientmap_pars_fragment:uE,lightmap_pars_fragment:fE,lights_lambert_fragment:hE,lights_lambert_pars_fragment:dE,lights_pars_begin:pE,lights_toon_fragment:gE,lights_toon_pars_fragment:vE,lights_phong_fragment:_E,lights_phong_pars_fragment:xE,lights_physical_fragment:yE,lights_physical_pars_fragment:ME,lights_fragment_begin:SE,lights_fragment_maps:wE,lights_fragment_end:EE,lightprobes_pars_fragment:TE,logdepthbuf_fragment:AE,logdepthbuf_pars_fragment:bE,logdepthbuf_pars_vertex:RE,logdepthbuf_vertex:CE,map_fragment:PE,map_pars_fragment:LE,map_particle_fragment:DE,map_particle_pars_fragment:IE,metalnessmap_fragment:NE,metalnessmap_pars_fragment:UE,morphinstance_vertex:FE,morphcolor_vertex:OE,morphnormal_vertex:zE,morphtarget_pars_vertex:kE,morphtarget_vertex:BE,normal_fragment_begin:HE,normal_fragment_maps:GE,normal_pars_fragment:VE,normal_pars_vertex:WE,normal_vertex:XE,normalmap_pars_fragment:YE,clearcoat_normal_fragment_begin:qE,clearcoat_normal_fragment_maps:$E,clearcoat_pars_fragment:KE,iridescence_pars_fragment:ZE,opaque_fragment:JE,packing:QE,premultiplied_alpha_fragment:jE,project_vertex:eT,dithering_fragment:tT,dithering_pars_fragment:nT,roughnessmap_fragment:iT,roughnessmap_pars_fragment:rT,shadowmap_pars_fragment:sT,shadowmap_pars_vertex:aT,shadowmap_vertex:oT,shadowmask_pars_fragment:lT,skinbase_vertex:cT,skinning_pars_vertex:uT,skinning_vertex:fT,skinnormal_vertex:hT,specularmap_fragment:dT,specularmap_pars_fragment:pT,tonemapping_fragment:mT,tonemapping_pars_fragment:gT,transmission_fragment:vT,transmission_pars_fragment:_T,uv_pars_fragment:xT,uv_pars_vertex:yT,uv_vertex:MT,worldpos_vertex:ST,background_vert:wT,background_frag:ET,backgroundCube_vert:TT,backgroundCube_frag:AT,cube_vert:bT,cube_frag:RT,depth_vert:CT,depth_frag:PT,distance_vert:LT,distance_frag:DT,equirect_vert:IT,equirect_frag:NT,linedashed_vert:UT,linedashed_frag:FT,meshbasic_vert:OT,meshbasic_frag:zT,meshlambert_vert:kT,meshlambert_frag:BT,meshmatcap_vert:HT,meshmatcap_frag:GT,meshnormal_vert:VT,meshnormal_frag:WT,meshphong_vert:XT,meshphong_frag:YT,meshphysical_vert:qT,meshphysical_frag:$T,meshtoon_vert:KT,meshtoon_frag:ZT,points_vert:JT,points_frag:QT,shadow_vert:jT,shadow_frag:eA,sprite_vert:tA,sprite_frag:nA},Ie={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Bi={basic:{uniforms:In([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:In([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:In([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:In([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:In([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:In([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:In([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:In([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:In([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:In([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:In([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:In([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:In([Ie.lights,Ie.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Bi.physical={uniforms:In([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const ac={r:0,b:0,g:0},iA=new wt,ty=new st;ty.set(-1,0,0,0,1,0,0,0,1);function rA(t,e,n,i,r,s){const a=new Fe(0);let o=r===!0?0:1,l,c,u=null,p=0,h=null;function g(d){let y=d.isScene===!0?d.background:null;if(y&&y.isTexture){const S=d.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(d){let y=!1;const S=g(d);S===null?_(a,o):S&&S.isColor&&(_(S,1),y=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(d,y){const S=g(y);S&&S.isCubeTexture?(c===void 0&&(c=new Ze(new Cs(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Na(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iA.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ty),c.material.toneMapped=vt.getTransfer(S.colorSpace)!==St,(u!==S||p!==S.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,h=t.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ze(new fl(2,2),new bn({name:"BackgroundMaterial",uniforms:Na(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=vt.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,h=t.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null))}function _(d,y){d.getRGB(ac,Kx(t)),n.buffers.color.setClear(ac.r,ac.g,ac.b,y,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(d,y=1){a.set(d),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(d){o=d,_(a,o)},render:m,addToRenderList:M,dispose:f}}function sA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(P,I,V,D,X){let G=!1;const B=p(P,D,V,I);s!==B&&(s=B,c(s.object)),G=g(P,D,V,X),G&&m(P,D,V,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(P,I,V,D),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function u(P){return t.deleteVertexArray(P)}function p(P,I,V,D){const X=D.wireframe===!0;let G=i[I.id];G===void 0&&(G={},i[I.id]=G);const B=P.isInstancedMesh===!0?P.id:0;let Y=G[B];Y===void 0&&(Y={},G[B]=Y);let H=Y[V.id];H===void 0&&(H={},Y[V.id]=H);let W=H[X];return W===void 0&&(W=h(l()),H[X]=W),W}function h(P){const I=[],V=[],D=[];for(let X=0;X<n;X++)I[X]=0,V[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:D,object:P,attributes:{},index:null}}function g(P,I,V,D){const X=s.attributes,G=I.attributes;let B=0;const Y=V.getAttributes();for(const H in Y)if(Y[H].location>=0){const Z=X[H];let fe=G[H];if(fe===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),Z===void 0||Z.attribute!==fe||fe&&Z.data!==fe.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function m(P,I,V,D){const X={},G=I.attributes;let B=0;const Y=V.getAttributes();for(const H in Y)if(Y[H].location>=0){let Z=G[H];Z===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));const fe={};fe.attribute=Z,Z&&Z.data&&(fe.data=Z.data),X[H]=fe,B++}s.attributes=X,s.attributesNum=B,s.index=D}function M(){const P=s.newAttributes;for(let I=0,V=P.length;I<V;I++)P[I]=0}function _(P){f(P,0)}function f(P,I){const V=s.newAttributes,D=s.enabledAttributes,X=s.attributeDivisors;V[P]=1,D[P]===0&&(t.enableVertexAttribArray(P),D[P]=1),X[P]!==I&&(t.vertexAttribDivisor(P,I),X[P]=I)}function d(){const P=s.newAttributes,I=s.enabledAttributes;for(let V=0,D=I.length;V<D;V++)I[V]!==P[V]&&(t.disableVertexAttribArray(V),I[V]=0)}function y(P,I,V,D,X,G,B){B===!0?t.vertexAttribIPointer(P,I,V,X,G):t.vertexAttribPointer(P,I,V,D,X,G)}function S(P,I,V,D){M();const X=D.attributes,G=V.getAttributes(),B=I.defaultAttributeValues;for(const Y in G){const H=G[Y];if(H.location>=0){let W=X[Y];if(W===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const Z=W.normalized,fe=W.itemSize,Se=e.get(W);if(Se===void 0)continue;const U=Se.buffer,O=Se.type,Q=Se.bytesPerElement,oe=O===t.INT||O===t.UNSIGNED_INT||W.gpuType===Zp;if(W.isInterleavedBufferAttribute){const he=W.data,me=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Xe=W.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)f(H.location+we,he.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let we=0;we<H.locationSize;we++)_(H.location+we);t.bindBuffer(t.ARRAY_BUFFER,U);for(let we=0;we<H.locationSize;we++)y(H.location+we,fe/H.locationSize,O,Z,me*Q,(Xe+fe/H.locationSize*we)*Q,oe)}else{if(W.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)f(H.location+he,W.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let he=0;he<H.locationSize;he++)_(H.location+he);t.bindBuffer(t.ARRAY_BUFFER,U);for(let he=0;he<H.locationSize;he++)y(H.location+he,fe/H.locationSize,O,Z,fe*Q,fe/H.locationSize*he*Q,oe)}}else if(B!==void 0){const Z=B[Y];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(H.location,Z);break;case 3:t.vertexAttrib3fv(H.location,Z);break;case 4:t.vertexAttrib4fv(H.location,Z);break;default:t.vertexAttrib1fv(H.location,Z)}}}}d()}function E(){C();for(const P in i){const I=i[P];for(const V in I){const D=I[V];for(const X in D){const G=D[X];for(const B in G)u(G[B].object),delete G[B];delete D[X]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const V in I){const D=I[V];for(const X in D){const G=D[X];for(const B in G)u(G[B].object),delete G[B];delete D[X]}}delete i[P.id]}function v(P){for(const I in i){const V=i[I];for(const D in V){const X=V[D];if(X[P.id]===void 0)continue;const G=X[P.id];for(const B in G)u(G[B].object),delete G[B];delete X[P.id]}}}function x(P){for(const I in i){const V=i[I],D=P.isInstancedMesh===!0?P.id:0,X=V[D];if(X!==void 0){for(const G in X){const B=X[G];for(const Y in B)u(B[Y].object),delete B[Y];delete X[G]}delete V[D],Object.keys(V).length===0&&delete i[I]}}}function C(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:_,disableUnusedAttributes:d}}function aA(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function oA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Gi&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const x=v===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ri&&v!==bi&&!x&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),d=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:d,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:T}}function lA(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Rr,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const g=p.length!==0||h||i!==0||r;return r=h,i=p.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,g){const m=p.clippingPlanes,M=p.clipIntersection,_=p.clipShadows,f=t.get(p);if(!r||m===null||m.length===0||s&&!_)s?u(null):c();else{const d=s?0:i,y=d*4;let S=f.clippingState||null;l.value=S,S=u(m,h,y,g);for(let E=0;E!==y;++E)S[E]=n[E];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,g,m){const M=p!==null?p.length:0;let _=null;if(M!==0){if(_=l.value,m!==!0||_===null){const f=g+M*4,d=h.matrixWorldInverse;o.getNormalMatrix(d),(_===null||_.length<f)&&(_=new Float32Array(f));for(let y=0,S=g;y!==M;++y,S+=4)a.copy(p[y]).applyMatrix4(d,o),a.normal.toArray(_,S),_[S+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}class mm extends zn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Yx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cs(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:ps});s.uniforms.tEquirect.value=n;const a=new Ze(r,s),o=n.minFilter;return n.minFilter===Nr&&(n.minFilter=$n),new Vd(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const xg=256,cA=3,uA=20,ny=256,iy=16,fA=3,hA=new k,dA=new Fe;class mu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vd(1,10,null),this._boxMesh=new Ze(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=hA}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(dA));const _=new Vd(i,r,u);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=m,e.background=M,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(xg,Nx(e))}_fromTexture(e,n){e.mapping===Pa||e.mapping===Qo?this._setSize(e.image.length===0?xg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=yg(e,!1,!1),i=Math.log2(e)-cA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Pa||e.mapping===Qo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pA(),this._integrationMaterial=mA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/iy);for(let a=0;a<=i;a++){const o=mu.lodToRoughness(a,i);if(a>i-fA)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(ny*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=gA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function yg(t,e,n){return new mm(t,{minFilter:Nr,generateMipmaps:e,type:On,colorSpace:lu,depthBuffer:n})}function hl(t,e,n){return new bn({name:t,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:n,side:Qn,blending:ps,depthTest:!1,depthWrite:!1})}function pA(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ny}u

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
	`)}function mA(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iy}},`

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
	`)}function gA(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uA}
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
	`)}function Mg(){return hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sg(){return hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,g=!1){return h==null?null:g?a(h):s(h)}function s(h){if(h&&h.isTexture){const g=h.mapping;if(g===xf||g===yf)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const M=new mm(m.height);return M.fromEquirectangularTexture(t,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,m=g===xf||g===yf,M=g===Pa||g===Qo;if(m||M){let _=n.get(h);const f=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new mu(t)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),_.texture;if(_!==void 0)return _.texture;{const d=h.image;return m&&d&&d.height>0||M&&d&&l(d)?(i===null&&(i=new mu(t)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function o(h,g){return g===xf?h.mapping=Pa:g===yf&&(h.mapping=Qo),h}function l(h){let g=0;const m=6;for(let M=0;M<m;M++)h[M]!==void 0&&g++;return g===m}function c(h){const g=h.target;g.removeEventListener("dispose",c);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(h){const g=h.target;g.removeEventListener("dispose",u);const m=n.get(g);m!==void 0&&(n.delete(g),m.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function _A(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&va("WebGLRenderer: "+i+" extension not supported."),r}}}function xA(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++),M}function u(m){const M=m.attributes;for(const _ in M)e.update(M[_],t.ARRAY_BUFFER)}function p(m){const M=m.index,_=m.attributes.position;let f=0;if(_===void 0)return;const d=M!==null?M.array.length:_.array.length/3-1,y=_.count>=65535?Bx:kx,S=new y(Math.ceil(d/3)*6,1),E=S.array;if(M!==null){const v=M.array;f=M.version;for(let x=0,C=0;x<d;x+=3){const b=v[x+0],P=v[x+1],I=v[x+2];E[C++]=b,E[C++]=P,E[C++]=P,E[C++]=I,E[C++]=I,E[C++]=b}}else{f=_.version;for(let v=0,x=0;v<d;v+=3){const C=v+0,b=v+1,P=v+2;E[x++]=C,E[x++]=b,E[x++]=b,E[x++]=P,E[x++]=P,E[x++]=C}}S.version=f;const T=s.get(m);T&&e.remove(T),s.set(m,S)}function h(m){const M=s.get(m);if(M){const _=m.index;_!==null&&M.version<_.version&&p(m)}else p(m);return s.get(m)}function g(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function yA(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*a),n.update(h,i,1)}function c(p,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,p*a,g),n.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,g);let M=0;for(let _=0;_<g;_++)M+=h[_];n.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function MA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function SA(t,e,n){const i=new WeakMap,r=new Wt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let b=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var g=b;h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),M===!0&&(S=2),_===!0&&(S=3);let E=o.attributes.position.count*S,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*T*4*p),x=new Ux(v,E,T,p);x.type=bi,x.needsUpdate=!0;const C=S*4;for(let P=0;P<p;P++){const I=f[P],V=d[P],D=y[P],X=E*T*4*P;for(let G=0;G<I.count;G++){const B=G*C;m===!0&&(r.fromBufferAttribute(I,G),v[X+B+0]=r.x,v[X+B+1]=r.y,v[X+B+2]=r.z,v[X+B+3]=0),M===!0&&(r.fromBufferAttribute(V,G),v[X+B+4]=r.x,v[X+B+5]=r.y,v[X+B+6]=r.z,v[X+B+7]=0),_===!0&&(r.fromBufferAttribute(D,G),v[X+B+8]=r.x,v[X+B+9]=r.y,v[X+B+10]=r.z,v[X+B+11]=D.itemSize===4?r.w:1)}}h={count:p,texture:x,size:new qe(E,T)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const M=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function wA(t,e,n,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,p=c.geometry,h=e.get(c,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const EA={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[qp]:"CUSTOM_TONE_MAPPING"};function TA(t,e,n,i,r,s){const a=new zn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new kt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));const p=new Zx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ze(u,p),g=new pm(-1,1,1,-1,0,1);let m=null,M=null,_=!1,f,d=null,y=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<y.length;v++){const x=y[v];x.setSize&&x.setSize(E,T)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const T=a.width,v=a.height;y.length>0&&o===null&&(o=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new zn(T,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&y.some(C=>C.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Ia(T,v),s===!0&&(c.format=Ur,c.type=La)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let C=0;C<y.length;C++){const b=y[C];b.setSize&&b.setSize(T,v),x&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,T){if(_||E.toneMapping===lr&&y.length===0)return!1;if(d=T,T!==null){const v=T.width,x=T.height;(a.width!==v||a.height!==x)&&this.setSize(v,x)}return S===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=lr,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=f,_=!0;let v=a,x=o;for(let C=0;C<y.length;C++){const b=y[C];b.enabled!==!1&&(b.render(E,x,v,T),b.needsSwap!==!1&&(v=x,x=x===o?l:o))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,p.defines={},vt.getTransfer(m)===St&&(p.defines.SRGB_TRANSFER="");const C=EA[M];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(d),E.render(h,g),d=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}const ry=new Rn,sy=new Ia(1,1),ay=new qx(1),oy=new Ux,ly=new V1,cy=new Yx,wg=[],Eg=[],Tg=new Float32Array(16),Ag=new Float32Array(9),bg=new Float32Array(4);function Ba(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=wg[r];if(s===void 0&&(s=new Float32Array(r),wg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function rn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function sn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Hu(t,e){let n=Eg[e];n===void 0&&(n=new Int32Array(e),Eg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function AA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function bA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2fv(this.addr,e),sn(n,e)}}function RA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(rn(n,e))return;t.uniform3fv(this.addr,e),sn(n,e)}}function CA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4fv(this.addr,e),sn(n,e)}}function PA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;bg.set(i),t.uniformMatrix2fv(this.addr,!1,bg),sn(n,i)}}function LA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;Ag.set(i),t.uniformMatrix3fv(this.addr,!1,Ag),sn(n,i)}}function DA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),sn(n,e)}else{if(rn(n,i))return;Tg.set(i),t.uniformMatrix4fv(this.addr,!1,Tg),sn(n,i)}}function IA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function NA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2iv(this.addr,e),sn(n,e)}}function UA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3iv(this.addr,e),sn(n,e)}}function FA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4iv(this.addr,e),sn(n,e)}}function OA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function zA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(rn(n,e))return;t.uniform2uiv(this.addr,e),sn(n,e)}}function kA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(rn(n,e))return;t.uniform3uiv(this.addr,e),sn(n,e)}}function BA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(rn(n,e))return;t.uniform4uiv(this.addr,e),sn(n,e)}}function Gu(t){return t.version===0&&(t.compareFunction=Lx,t.needsUpdate=!0),t}function HA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Gu(sy):s=ry,n.setTexture2D(e||s,r)}function GA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ly,r)}function VA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Gu(ay):s=cy,n.setTextureCube(e||s,r)}function WA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||oy,r)}function XA(t){switch(t){case 5126:return AA;case 35664:return bA;case 35665:return RA;case 35666:return CA;case 35674:return PA;case 35675:return LA;case 35676:return DA;case 5124:case 35670:return IA;case 35667:case 35671:return NA;case 35668:case 35672:return UA;case 35669:case 35673:return FA;case 5125:return OA;case 36294:return zA;case 36295:return kA;case 36296:return BA;case 35678:case 36198:case 36298:case 36306:case 35682:return HA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return WA}}function YA(t,e){t.uniform1fv(this.addr,e)}function qA(t,e){const n=Ba(e,this.size,2);t.uniform2fv(this.addr,n)}function $A(t,e){const n=Ba(e,this.size,3);t.uniform3fv(this.addr,n)}function KA(t,e){const n=Ba(e,this.size,4);t.uniform4fv(this.addr,n)}function ZA(t,e){const n=Ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function JA(t,e){const n=Ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function QA(t,e){const n=Ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function jA(t,e){t.uniform1iv(this.addr,e)}function e2(t,e){t.uniform2iv(this.addr,e)}function t2(t,e){t.uniform3iv(this.addr,e)}function n2(t,e){t.uniform4iv(this.addr,e)}function i2(t,e){t.uniform1uiv(this.addr,e)}function r2(t,e){t.uniform2uiv(this.addr,e)}function s2(t,e){t.uniform3uiv(this.addr,e)}function a2(t,e){t.uniform4uiv(this.addr,e)}function o2(t,e,n){const i=this.cache,r=e.length,s=Hu(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Gu(sy):a=ry;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function l2(t,e,n){const i=this.cache,r=e.length,s=Hu(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||ly,s[a])}function c2(t,e,n){const i=this.cache,r=e.length,s=Hu(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Gu(ay):a=cy;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function u2(t,e,n){const i=this.cache,r=e.length,s=Hu(n,r);rn(i,s)||(t.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||oy,s[a])}function f2(t){switch(t){case 5126:return YA;case 35664:return qA;case 35665:return $A;case 35666:return KA;case 35674:return ZA;case 35675:return JA;case 35676:return QA;case 5124:case 35670:return jA;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return r2;case 36295:return s2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return u2}}class h2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=XA(n.type)}}class d2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=f2(n.type)}}class p2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const $f=/(\w+)(\])?(\[|\.)?/g;function Rg(t,e){t.seq.push(e),t.map[e.id]=e}function m2(t,e,n){const i=t.name,r=i.length;for($f.lastIndex=0;;){const s=$f.exec(i),a=$f.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Rg(n,c===void 0?new h2(o,t,e):new d2(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new p2(o),Rg(n,p)),n=p}}}class Nc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);m2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Cg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const g2=37297;let v2=0;function _2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Pg=new st;function x2(t){vt._getMatrix(Pg,vt.workingColorSpace,t);const e=`mat3( ${Pg.elements.map(n=>n.toFixed(4))} )`;switch(vt.getTransfer(t)){case cu:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Lg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+_2(t.getShaderSource(e),o)}else return s}function y2(t,e){const n=x2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const M2={[Wp]:"Linear",[Xp]:"Reinhard",[Yp]:"Cineon",[Fu]:"ACESFilmic",[$p]:"AgX",[Kp]:"Neutral",[qp]:"Custom"};function S2(t,e){const n=M2[e];return n===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const oc=new k;function w2(){vt.getLuminanceCoefficients(oc);const t=oc.x.toFixed(4),e=oc.y.toFixed(4),n=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function T2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function A2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function _o(t){return t!==""}function Dg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ig(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const b2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(t){return t.replace(b2,R2)}function R2(t,e){const n=ct[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wd(n)}const C2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(t){return t.replace(C2,P2)}function P2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ug(t){let e=`precision ${t.precision} float;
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
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const L2={[Rc]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function D2(t){return L2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const I2={[Qo]:"ENVMAP_MODE_REFRACTION"};function N2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":I2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const U2={[Mx]:"ENVMAP_BLENDING_MULTIPLY",[l1]:"ENVMAP_BLENDING_MIX",[c1]:"ENVMAP_BLENDING_ADD"};function F2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":U2[t.combine]||"ENVMAP_BLENDING_NONE"}function O2(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=D2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=N2(n),p=F2(n),h=E2(n),g=T2(s),m=r.createProgram();let M,_,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_o).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_o).join(`
`),_.length>0&&(_+=`
`)):(M=[Ug(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),_=[Ug(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==lr?"#define TONE_MAPPING":"",n.toneMapping!==lr?ct.tonemapping_pars_fragment:"",n.toneMapping!==lr?S2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,y2("linearToOutputTexel",n.outputColorSpace),w2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_o).join(`
`)),a=Wd(a),a=Dg(a,n),a=Ig(a,n),o=Wd(o),o=Dg(o,n),o=Ig(o,n),a=Ng(a),o=Ng(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",n.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const d=f+M+a,y=f+_+o,S=Cg(r,r.VERTEX_SHADER,d),E=Cg(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,E),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(b){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(E)||"",D=P.trim(),X=I.trim(),G=V.trim();let B=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,S,E);else{const H=Lg(r,S,"vertex"),W=Lg(r,E,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+H+`
`+W)}else D!==""?et("WebGLProgram: Program Info Log:",D):(X===""||G==="")&&(Y=!1);Y&&(b.diagnostics={runnable:B,programLog:D,vertexShader:{log:X,prefix:M},fragmentShader:{log:G,prefix:_}})}r.deleteShader(S),r.deleteShader(E),v=new Nc(r,m),x=A2(r,m)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,g2)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=v2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let z2=0;class k2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new B2(e),n.set(e,i)),i}}class B2{constructor(e){this.id=z2++,this.code=e,this.usedTimes=0}}function H2(t){return t===ws||t===au||t===ou}function G2(t,e,n,i,r,s){const a=new Fx,o=new k2,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,x,C,b,P,I){const V=b.fog,D=P.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||X,G),Y=h[v.type];let H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=W!==void 0?W.length:0;let fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let Se,U,O,Q;if(Y){const Ae=Bi[Y];Se=Ae.vertexShader,U=Ae.fragmentShader}else{Se=v.vertexShader,U=v.fragmentShader;const Ae=o.getVertexShaderStage(v),nt=o.getFragmentShaderStage(v);o.update(v,Ae,nt),O=Ae.id,Q=nt.id}const oe=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),me=P.isInstancedMesh===!0,Xe=P.isBatchedMesh===!0,we=!!v.map,He=!!v.matcap,ze=!!B,$e=ze&&B.isPMREMTexture===!0,tt=!!v.aoMap,Je=!!v.lightMap,Qe=!!v.bumpMap&&v.wireframe===!1,lt=!!v.normalMap,Lt=!!v.displacementMap,at=!!v.emissiveMap,It=!!v.metalnessMap,Ct=!!v.roughnessMap,At=v.anisotropy>0,L=v.clearcoat>0,pe=v.diffuseRoughness>0,ge=v.dispersion>0,Ne=v.retroreflectivity>0,ee=v.iridescence>0,Le=v.sheen>0,Re=v.transmission>0,Ge=At&&!!v.anisotropyMap,R=L&&!!v.clearcoatMap,w=L&&!!v.clearcoatNormalMap,$=L&&!!v.clearcoatRoughnessMap,ue=pe&&!!v.diffuseRoughnessMap,le=ee&&!!v.iridescenceMap,_e=ee&&!!v.iridescenceThicknessMap,xe=Le&&!!v.sheenColorMap,ie=Le&&!!v.sheenRoughnessMap,se=!!v.specularMap,ve=!!v.specularColorMap,N=!!v.specularIntensityMap,ae=Re&&!!v.transmissionMap,ne=Re&&!!v.thicknessMap,F=!!v.gradientMap,q=!!v.alphaMap,j=v.alphaTest>0,re=!!v.alphaHash,Te=!!v.extensions;let ce=lr;v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ce=t.toneMapping);const Ue=$e?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Se,fragmentShader:U,defines:v.defines,customVertexShaderID:O,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:Xe,batchingColor:Xe&&P._colorsTexture!==null,instancing:me,instancingColor:me&&P.instanceColor!==null,instancingMorph:me&&P.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:He,envMap:ze,envMapMode:ze&&B.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ue.length-1:null,envMapSize:$e?Ue[0].width:null,aoMap:tt,lightMap:Je,bumpMap:Qe,normalMap:lt,displacementMap:Lt,emissiveMap:at,normalMapObjectSpace:lt&&v.normalMapType===h1,normalMapTangentSpace:lt&&v.normalMapType===Bd,packedNormalMap:lt&&v.normalMapType===Bd&&H2(v.normalMap.format),metalnessMap:It,roughnessMap:Ct,anisotropy:At,anisotropyMap:Ge,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:pe,diffuseRoughnessMap:ue,dispersion:ge,retroreflection:Ne,iridescence:ee,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:Le,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ve,specularIntensityMap:N,transmission:Re,transmissionMap:ae,thicknessMap:ne,gradientMap:F,opaque:v.transparent===!1&&v.blending===Lo&&v.alphaToCoverage===!1,alphaMap:q,alphaTest:j,alphaHash:re,combine:v.combine,mapUv:we&&g(v.map.channel),aoMapUv:tt&&g(v.aoMap.channel),lightMapUv:Je&&g(v.lightMap.channel),bumpMapUv:Qe&&g(v.bumpMap.channel),normalMapUv:lt&&g(v.normalMap.channel),displacementMapUv:Lt&&g(v.displacementMap.channel),emissiveMapUv:at&&g(v.emissiveMap.channel),metalnessMapUv:It&&g(v.metalnessMap.channel),roughnessMapUv:Ct&&g(v.roughnessMap.channel),anisotropyMapUv:Ge&&g(v.anisotropyMap.channel),clearcoatMapUv:R&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(v.sheenRoughnessMap.channel),specularMapUv:se&&g(v.specularMap.channel),specularColorMapUv:ve&&g(v.specularColorMap.channel),specularIntensityMapUv:N&&g(v.specularIntensityMap.channel),transmissionMapUv:ae&&g(v.transmissionMap.channel),thicknessMapUv:ne&&g(v.thicknessMap.channel),alphaMapUv:q&&g(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(lt||At),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(we||q),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:fe,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:I.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:ce,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:at&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===Qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Te&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&v.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function M(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)x.push(C),x.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(_(x,v),f(x,v),x.push(t.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function _(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapPMREM),v.push(x.envMapMaxLod),v.push(x.envMapSize),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.diffuseRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.numSunLights),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numSunLightShadows),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.numLightProbeGrids),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function f(v,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function d(v){const x=h[v.type];let C;if(x){const b=Bi[x];C=sl.clone(b.uniforms)}else C=v.uniforms;return C}function y(v,x){let C=u.get(x);return C!==void 0?++C.usedTimes:(C=new O2(t,x,v,r),c.push(C),u.set(x,C)),C}function S(v){if(--v.usedTimes===0){const x=c.indexOf(v);c[x]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:d,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function V2(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function W2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Fg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Og(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,m,M,_,f){let d=t[e];return d===void 0?(d={id:h.id,object:h,geometry:g,material:m,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:_,group:f},t[e]=d):(d.id=h.id,d.object=h,d.geometry=g,d.material=m,d.materialVariant=a(h),d.groupOrder=M,d.renderOrder=h.renderOrder,d.z=_,d.group=f),e++,d}function l(h,g,m,M,_,f,d){d.reversedDepth===!0&&(_=-_);const y=o(h,g,m,M,_,f);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):n.push(y)}function c(h,g,m,M,_,f){const d=o(h,g,m,M,_,f);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):n.unshift(d)}function u(h,g){n.length>1&&n.sort(h||W2),i.length>1&&i.sort(g||Fg),r.length>1&&r.sort(g||Fg)}function p(){for(let h=e,g=t.length;h<g;h++){const m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:u}}function X2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new Og,t.set(i,[a])):r>=s.length?(a=new Og,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Y2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new Fe};break;case"SpotLight":n={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function q2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let $2=0;function K2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Z2(t){const e=new Y2,n=q2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new wt,a=new wt;function o(c){let u=0,p=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let g=0,m=0,M=0,_=0,f=0,d=0,y=0,S=0,E=0,T=0,v=0,x=0,C=0,b=0;c.sort(K2);for(let I=0,V=c.length;I<V;I++){const D=c[I],X=D.color,G=D.intensity,B=D.distance;let Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ws?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=X.r*G,p+=X.g*G,h+=X.b*G;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],G);b++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Z=n.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=Y;const fe=W.getViewportCount();for(let Se=0;Se<fe;Se++)i.sunShadowMatrix[M+Se]=W.getMatrix(Se),i.sunShadowCascade[M+Se]=W._cascadeData[Se];M+=fe,m++}i.sun[g]=H,g++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Z=n.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=Y,i.directionalShadowMatrix[_]=D.shadow.matrix,E++}i.directional[_]=H,_++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(X).multiplyScalar(G),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[d]=H;const W=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,W.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[d]=W.matrix,D.castShadow){const Z=n.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[d]=Z,i.spotShadowMap[d]=Y,v++}d++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(X).multiplyScalar(G),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=H,y++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const W=D.shadow,Z=n.get(D);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=Y,i.pointShadowMatrix[f]=D.shadow.matrix,T++}i.point[f]=H,f++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(G),H.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[S]=H,S++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;const P=i.hash;(P.sunLength!==g||P.directionalLength!==_||P.pointLength!==f||P.spotLength!==d||P.rectAreaLength!==y||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==x||P.numLightProbes!==b)&&(i.sun.length=g,i.directional.length=_,i.spot.length=d,i.rectArea.length=y,i.point.length=f,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+x-C,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,P.sunLength=g,P.directionalLength=_,P.pointLength=f,P.spotLength=d,P.rectAreaLength=y,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=x,P.numLightProbes=b,i.version=$2++)}function l(c,u){let p=0,h=0,g=0,m=0,M=0,_=0;const f=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const S=c[d];if(S.isSunLight){const E=i.sun[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),p++}else if(S.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(S.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),m++}else if(S.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const E=i.point[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),g++}else if(S.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function zg(t){const e=new Z2(t),n=[],i=[],r=[];function s(p){u.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(n,p)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J2(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new zg(t),e.set(r,[o])):s>=a.length?(o=new zg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const Q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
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
}`,eb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],tb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],kg=new wt,ao=new k,Kf=new k;function nb(t,e,n){let i=new nl;const r=new qe,s=new qe,a=new Wt,o=new dw,l=new pw,c={},u=n.maxTextureSize,p={[Ss]:Qn,[Qn]:Ss,[Un]:Un},h=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Q2,fragmentShader:j2}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const m=new kt;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ze(m,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let f=this.type;this.render=function(T,v,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===_x&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rc);const C=t.getRenderTarget(),b=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),I=t.state;I.setBlending(ps),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=f!==this.type;V&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(X=>X.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,X=T.length;D<X;D++){const G=T[D],B=G.shadow;if(B===void 0){et("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Y=B.getFrameExtents();r.multiply(Y),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===vo){if(G.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(r.x,r.y,{format:ws,type:On,minFilter:$n,magFilter:$n,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Ia(r.x,r.y,bi),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Yr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mn,B.map.depthTexture.magFilter=mn}else G.isPointLight?(B.map=new mm(r.x),B.map.depthTexture=new qx(r.x,Yi)):(B.map=new zn(r.x,r.y),B.map.depthTexture=new Ia(r.x,r.y,Yi)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Yr,this.type===Rc?(B.map.depthTexture.compareFunction=H?Px:Cx,B.map.depthTexture.minFilter=$n,B.map.depthTexture.magFilter=$n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=mn,B.map.depthTexture.magFilter=mn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,x);const Z=B.camera.layers.mask&4294967294?B.camera.layers:x.layers;for(let fe=0;fe<W;fe++){const Se=B.getCamera(fe);if(G.isPointLight){const U=B.camera,O=B.matrix,Q=G.distance||U.far;Q!==U.far&&(U.far=Q,U.updateProjectionMatrix()),ao.setFromMatrixPosition(G.matrixWorld),U.position.copy(ao),Kf.copy(U.position),Kf.add(eb[fe]),U.up.copy(tb[fe]),U.lookAt(Kf),U.updateMatrixWorld(),O.makeTranslation(-ao.x,-ao.y,-ao.z),kg.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kg,U.coordinateSystem,U.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,fe),t.clear();else{fe===0&&(t.setRenderTarget(B.map),t.clear());const U=B.getViewport(fe);a.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),I.viewport(a)}i=B.getFrustum(fe),S(v,x,Se,G,Z,this.type)}B.isPointLightShadow!==!0&&this.type===vo&&d(B,x),B.needsUpdate=!1}f=this.type,_.needsUpdate=!1,t.setRenderTarget(C,b,P)};function d(T,v){const x=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new zn(r.x,r.y,{format:ws,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(v,null,x,h,M,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(v,null,x,g,M,null)}function y(T,v,x,C){let b=null;const P=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=x.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=b.uuid,V=v.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let X=D[V];X===void 0&&(X=b.clone(),D[V]=X,v.addEventListener("dispose",E)),b=X}if(b.visible=v.visible,b.wireframe=v.wireframe,C===vo?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:p[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=t.properties.get(b);I.light=x}return b}function S(T,v,x,C,b,P){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===vo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);const D=e.update(T),X=T.material;if(Array.isArray(X)){const G=D.groups;for(let B=0,Y=G.length;B<Y;B++){const H=G[B],W=X[H.materialIndex];if(W&&W.visible){const Z=y(T,W,C,P);T.onBeforeShadow(t,T,v,x,D,Z,H),t.renderBufferDirect(x,null,D,Z,T,H),T.onAfterShadow(t,T,v,x,D,Z,H)}}}else if(X.visible){const G=y(T,X,C,P);T.onBeforeShadow(t,T,v,x,D,G,null),t.renderBufferDirect(x,null,D,G,T,null),T.onAfterShadow(t,T,v,x,D,G,null)}}const V=T.children;for(let D=0,X=V.length;D<X;D++)S(V[D],v,x,C,b,P)}function E(T){T.target.removeEventListener("dispose",E);for(const x in c){const C=c[x],b=T.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function ib(t,e){function n(){let N=!1;const ae=new Wt;let ne=null;const F=new Wt(0,0,0,0);return{setMask:function(q){ne!==q&&!N&&(t.colorMask(q,q,q,q),ne=q)},setLocked:function(q){N=q},setClear:function(q,j,re,Te,ce){ce===!0&&(q*=Te,j*=Te,re*=Te),ae.set(q,j,re,Te),F.equals(ae)===!1&&(t.clearColor(q,j,re,Te),F.copy(ae))},reset:function(){N=!1,ne=null,F.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,ne=null,F=null,q=null;return{setReversed:function(j){if(ae!==j){const re=e.get("EXT_clip_control");j?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),ae=j;const Te=q;q=null,this.setClear(Te)}},getReversed:function(){return ae},setTest:function(j){j?he(t.DEPTH_TEST):me(t.DEPTH_TEST)},setMask:function(j){ne!==j&&!N&&(t.depthMask(j),ne=j)},setFunc:function(j){if(ae&&(j=S1[j]),F!==j){switch(j){case nd:t.depthFunc(t.NEVER);break;case id:t.depthFunc(t.ALWAYS);break;case rd:t.depthFunc(t.LESS);break;case Jo:t.depthFunc(t.LEQUAL);break;case sd:t.depthFunc(t.EQUAL);break;case ad:t.depthFunc(t.GEQUAL);break;case od:t.depthFunc(t.GREATER);break;case ld:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}F=j}},setLocked:function(j){N=j},setClear:function(j){q!==j&&(q=j,ae&&(j=1-j),t.clearDepth(j))},reset:function(){N=!1,ne=null,F=null,q=null,ae=!1}}}function r(){let N=!1,ae=null,ne=null,F=null,q=null,j=null,re=null,Te=null,ce=null;return{setTest:function(Ue){N||(Ue?he(t.STENCIL_TEST):me(t.STENCIL_TEST))},setMask:function(Ue){ae!==Ue&&!N&&(t.stencilMask(Ue),ae=Ue)},setFunc:function(Ue,Ke,Ae){(ne!==Ue||F!==Ke||q!==Ae)&&(t.stencilFunc(Ue,Ke,Ae),ne=Ue,F=Ke,q=Ae)},setOp:function(Ue,Ke,Ae){(j!==Ue||re!==Ke||Te!==Ae)&&(t.stencilOp(Ue,Ke,Ae),j=Ue,re=Ke,Te=Ae)},setLocked:function(Ue){N=Ue},setClear:function(Ue){ce!==Ue&&(t.clearStencil(Ue),ce=Ue)},reset:function(){N=!1,ae=null,ne=null,F=null,q=null,j=null,re=null,Te=null,ce=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let u={},p={},h={},g=new WeakMap,m=[],M=null,_=!1,f=null,d=null,y=null,S=null,E=null,T=null,v=null,x=new Fe(0,0,0),C=0,b=!1,P=null,I=null,V=null,D=null,X=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Y>=2);let W=null,Z={};const fe=t.getParameter(t.SCISSOR_BOX),Se=t.getParameter(t.VIEWPORT),U=new Wt().fromArray(fe),O=new Wt().fromArray(Se);function Q(N,ae,ne,F){const q=new Uint8Array(4),j=t.createTexture();t.bindTexture(N,j),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let re=0;re<ne;re++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,t.RGBA,1,1,F,0,t.RGBA,t.UNSIGNED_BYTE,q):t.texImage2D(ae+re,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,q);return j}const oe={};oe[t.TEXTURE_2D]=Q(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=Q(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=Q(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=Q(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(t.DEPTH_TEST),a.setFunc(Jo),Qe(!1),lt(F0),he(t.CULL_FACE),tt(ps);function he(N){u[N]!==!0&&(t.enable(N),u[N]=!0)}function me(N){u[N]!==!1&&(t.disable(N),u[N]=!1)}function Xe(N,ae){return h[N]!==ae?(t.bindFramebuffer(N,ae),h[N]=ae,N===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ae),N===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ae),!0):!1}function we(N,ae){let ne=m,F=!1;if(N){ne=g.get(ae),ne===void 0&&(ne=[],g.set(ae,ne));const q=N.textures;if(ne.length!==q.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let j=0,re=q.length;j<re;j++)ne[j]=t.COLOR_ATTACHMENT0+j;ne.length=q.length,F=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,F=!0);F&&t.drawBuffers(ne)}function He(N){return M!==N?(t.useProgram(N),M=N,!0):!1}const ze={[Js]:t.FUNC_ADD,[XS]:t.FUNC_SUBTRACT,[YS]:t.FUNC_REVERSE_SUBTRACT};ze[qS]=t.MIN,ze[$S]=t.MAX;const $e={[KS]:t.ZERO,[ZS]:t.ONE,[JS]:t.SRC_COLOR,[xx]:t.SRC_ALPHA,[i1]:t.SRC_ALPHA_SATURATE,[t1]:t.DST_COLOR,[jS]:t.DST_ALPHA,[QS]:t.ONE_MINUS_SRC_COLOR,[yx]:t.ONE_MINUS_SRC_ALPHA,[n1]:t.ONE_MINUS_DST_COLOR,[e1]:t.ONE_MINUS_DST_ALPHA,[r1]:t.CONSTANT_COLOR,[s1]:t.ONE_MINUS_CONSTANT_COLOR,[a1]:t.CONSTANT_ALPHA,[o1]:t.ONE_MINUS_CONSTANT_ALPHA};function tt(N,ae,ne,F,q,j,re,Te,ce,Ue){if(N===ps){_===!0&&(me(t.BLEND),_=!1);return}if(_===!1&&(he(t.BLEND),_=!0),N!==WS){if(N!==f||Ue!==b){if((d!==Js||E!==Js)&&(t.blendEquation(t.FUNC_ADD),d=Js,E=Js),Ue)switch(N){case Lo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Li:t.blendFunc(t.ONE,t.ONE);break;case O0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case z0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",N);break}else switch(N){case Lo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Li:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case O0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",N);break}y=null,S=null,T=null,v=null,x.set(0,0,0),C=0,f=N,b=Ue}return}q=q||ae,j=j||ne,re=re||F,(ae!==d||q!==E)&&(t.blendEquationSeparate(ze[ae],ze[q]),d=ae,E=q),(ne!==y||F!==S||j!==T||re!==v)&&(t.blendFuncSeparate($e[ne],$e[F],$e[j],$e[re]),y=ne,S=F,T=j,v=re),(Te.equals(x)===!1||ce!==C)&&(t.blendColor(Te.r,Te.g,Te.b,ce),x.copy(Te),C=ce),f=N,b=!1}function Je(N,ae){N.side===Un?me(t.CULL_FACE):he(t.CULL_FACE);let ne=N.side===Qn;ae&&(ne=!ne),Qe(ne),N.blending===Lo&&N.transparent===!1?tt(ps):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const F=N.stencilWrite;o.setTest(F),F&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),at(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):me(t.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(N){P!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),P=N)}function lt(N){N!==GS?(he(t.CULL_FACE),N!==I&&(N===F0?t.cullFace(t.BACK):N===VS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):me(t.CULL_FACE),I=N}function Lt(N){N!==V&&(B&&t.lineWidth(N),V=N)}function at(N,ae,ne){N?(he(t.POLYGON_OFFSET_FILL),(D!==ae||X!==ne)&&(D=ae,X=ne,a.getReversed()&&(ae=-ae,ne=-ne),t.polygonOffset(ae,ne))):me(t.POLYGON_OFFSET_FILL)}function It(N){N?he(t.SCISSOR_TEST):me(t.SCISSOR_TEST)}function Ct(N){N===void 0&&(N=t.TEXTURE0+G-1),W!==N&&(t.activeTexture(N),W=N)}function At(N,ae,ne){ne===void 0&&(W===null?ne=t.TEXTURE0+G-1:ne=W);let F=Z[ne];F===void 0&&(F={type:void 0,texture:void 0},Z[ne]=F),(F.type!==N||F.texture!==ae)&&(W!==ne&&(t.activeTexture(ne),W=ne),t.bindTexture(N,ae||oe[N]),F.type=N,F.texture=ae)}function L(){const N=Z[W];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function pe(){try{t.compressedTexImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function ge(){try{t.compressedTexImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function Ne(){try{t.texSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function ee(){try{t.texSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function Le(){try{t.compressedTexSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Re(){try{t.compressedTexSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function Ge(){try{t.texStorage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function R(){try{t.texStorage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function w(){try{t.texImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function $(){try{t.texImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function ue(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function le(N,ae){p[N]!==ae&&(t.pixelStorei(N,ae),p[N]=ae)}function _e(N){U.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function xe(N){O.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),O.copy(N))}function ie(N,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let F=ne.get(N);F===void 0&&(F=t.getUniformBlockIndex(ae,N.name),t.uniformBlockBinding(ae,F,F),ne.set(N,F))}function se(N,ae,ne){const q=c.get(ae).get(N);l[q]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,q,ne),l[q]=ne)}function ve(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},p={},W=null,Z={},h={},l={},g=new WeakMap,m=[],M=null,_=!1,f=null,d=null,y=null,S=null,E=null,T=null,v=null,x=new Fe(0,0,0),C=0,b=!1,P=null,I=null,V=null,D=null,X=null,U.set(0,0,t.canvas.width,t.canvas.height),O.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:he,disable:me,bindFramebuffer:Xe,drawBuffers:we,useProgram:He,setBlending:tt,setMaterial:Je,setFlipSided:Qe,setCullFace:lt,setLineWidth:Lt,setPolygonOffset:at,setScissorTest:It,activeTexture:Ct,bindTexture:At,unbindTexture:L,compressedTexImage2D:pe,compressedTexImage3D:ge,texImage2D:w,texImage3D:$,pixelStorei:le,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ge,texStorage3D:R,texSubImage2D:Ne,texSubImage3D:ee,compressedTexSubImage2D:Le,compressedTexSubImage3D:Re,scissor:_e,viewport:xe,reset:ve}}function rb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,p=new Set;let h;const g=new WeakMap,m=new Set,M=new FinalizationRegistry(R=>m.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return _?new OffscreenCanvas(R,w):uu("canvas")}function d(R,w,$){let ue=1;const le=Ge(R);if((le.width>$||le.height>$)&&(ue=$/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _e=Math.floor(ue*le.width),xe=Math.floor(ue*le.height);h===void 0&&(h=f(_e,xe));const ie=w?f(_e,xe):h;return ie.width=_e,ie.height=xe,ie.getContext("2d").drawImage(R,0,0,_e,xe),et("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+xe+")."),ie}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function y(R){return R.generateMipmaps}function S(R){t.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(R,w,$,ue,le,_e=!1){if(R!==null){if(t[R]!==void 0)return t[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;ue&&(xe=e.get("EXT_texture_norm16"),xe||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===t.RED&&($===t.FLOAT&&(ie=t.R32F),$===t.HALF_FLOAT&&(ie=t.R16F),$===t.UNSIGNED_BYTE&&(ie=t.R8),$===t.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),$===t.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),w===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.R8UI),$===t.UNSIGNED_SHORT&&(ie=t.R16UI),$===t.UNSIGNED_INT&&(ie=t.R32UI),$===t.BYTE&&(ie=t.R8I),$===t.SHORT&&(ie=t.R16I),$===t.INT&&(ie=t.R32I)),w===t.RG&&($===t.FLOAT&&(ie=t.RG32F),$===t.HALF_FLOAT&&(ie=t.RG16F),$===t.UNSIGNED_BYTE&&(ie=t.RG8),$===t.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),$===t.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),w===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.RG8UI),$===t.UNSIGNED_SHORT&&(ie=t.RG16UI),$===t.UNSIGNED_INT&&(ie=t.RG32UI),$===t.BYTE&&(ie=t.RG8I),$===t.SHORT&&(ie=t.RG16I),$===t.INT&&(ie=t.RG32I)),w===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),$===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),$===t.UNSIGNED_INT&&(ie=t.RGB32UI),$===t.BYTE&&(ie=t.RGB8I),$===t.SHORT&&(ie=t.RGB16I),$===t.INT&&(ie=t.RGB32I)),w===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),$===t.UNSIGNED_INT&&(ie=t.RGBA32UI),$===t.BYTE&&(ie=t.RGBA8I),$===t.SHORT&&(ie=t.RGBA16I),$===t.INT&&(ie=t.RGBA32I)),w===t.RGB&&($===t.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),$===t.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),$===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),$===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),w===t.RGBA){const se=_e?cu:vt.getTransfer(le);$===t.FLOAT&&(ie=t.RGBA32F),$===t.HALF_FLOAT&&(ie=t.RGBA16F),$===t.UNSIGNED_BYTE&&(ie=se===St?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),$===t.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),$===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(R,w){let $;return R?w===null||w===Yi||w===La?$=t.DEPTH24_STENCIL8:w===bi?$=t.DEPTH32F_STENCIL8:w===el&&($=t.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===La?$=t.DEPTH_COMPONENT24:w===bi?$=t.DEPTH_COMPONENT32F:w===el&&($=t.DEPTH_COMPONENT16),$}function x(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);i.get(R).__ref=w,m.add(w),M.register(R,w,w)}function b(R){const w=i.get(R).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function P(R){V(R.target)}function I(R){D(R.target)}function V(R){R.removeEventListener("dispose",P),b(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&p.delete(R)}function D(R){R.removeEventListener("dispose",I),b(R),Y(R)}function X(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):V(w))}m.clear(),p.clear()}function G(R){const w=i.get(R);if(w.__webglInit===void 0)return;const $=R.source,ue=g.get($);if(ue){const le=ue[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&B(R),Object.keys(ue).length===0&&g.delete($)}i.remove(R)}function B(R){const w=i.get(R);t.deleteTexture(w.__webglTexture);const $=R.source,ue=g.get($);delete ue[w.__cacheKey],a.memory.textures--}function Y(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&V($),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let _e=0;_e<w.__webglFramebuffer[le].length;_e++)t.deleteFramebuffer(w.__webglFramebuffer[le][_e]);else t.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)t.deleteFramebuffer(w.__webglFramebuffer[le]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ue=R.textures;for(let le=0,_e=ue.length;le<_e;le++){const xe=i.get(ue[le]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(ue[le])}i.remove(R)}let H=0;function W(){H=0}function Z(){return H}function fe(R){H=R}function Se(){const R=H;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,R}function U(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function O(R,w){const $=i.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const ue=R.image;if(ue===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Je($,R,w);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+w)}function Q(R,w){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Je($,R,w);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+w)}function oe(R,w){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Je($,R,w);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+w)}function he(R,w){const $=i.get(R);if(R.version>0&&$.__version!==R.version){Qe($,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+w)}const me={[jo]:t.REPEAT,[sr]:t.CLAMP_TO_EDGE,[cd]:t.MIRRORED_REPEAT},Xe={[mn]:t.NEAREST,[u1]:t.NEAREST_MIPMAP_NEAREST,[Dl]:t.NEAREST_MIPMAP_LINEAR,[$n]:t.LINEAR,[Mf]:t.LINEAR_MIPMAP_NEAREST,[Nr]:t.LINEAR_MIPMAP_LINEAR},we={[p1]:t.NEVER,[Lx]:t.ALWAYS,[m1]:t.LESS,[Cx]:t.LEQUAL,[g1]:t.EQUAL,[Px]:t.GEQUAL,[v1]:t.GREATER,[_1]:t.NOTEQUAL};function He(R,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===$n||w.magFilter===Mf||w.magFilter===Dl||w.magFilter===Nr||w.minFilter===$n||w.minFilter===Mf||w.minFilter===Dl||w.minFilter===Nr)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,me[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,me[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,me[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Xe[w.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Xe[w.minFilter]),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===mn||w.minFilter!==Dl&&w.minFilter!==Nr||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ze(R,w){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));const ue=w.source;let le=g.get(ue);le===void 0&&(le={},g.set(ue,le));const _e=U(w);if(_e!==R.__cacheKey){le[_e]===void 0&&(le[_e]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[_e].usedTimes++;const xe=le[R.__cacheKey];xe!==void 0&&(le[R.__cacheKey].usedTimes--,xe.usedTimes===0&&B(w)),R.__cacheKey=_e,R.__webglTexture=le[_e].texture}return $}function $e(R,w,$){return Math.floor(Math.floor(R/$)/w)}function tt(R,w,$,ue){const _e=R.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,$,ue,w.data);else{_e.sort((N,ae)=>N.start-ae.start);let xe=0;for(let N=1;N<_e.length;N++){const ae=_e[xe],ne=_e[N],F=ae.start+ae.count,q=$e(ne.start,w.width,4),j=$e(ae.start,w.width,4);ne.start<=F+1&&q===j&&$e(ne.start+ne.count-1,w.width,4)===q?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++xe,_e[xe]=ne)}_e.length=xe+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),ve=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let N=0,ae=_e.length;N<ae;N++){const ne=_e[N],F=Math.floor(ne.start/4),q=Math.ceil(ne.count/4),j=F%w.width,re=Math.floor(F/w.width),Te=q,ce=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,re),n.texSubImage2D(t.TEXTURE_2D,0,j,re,Te,ce,$,ue,w.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function Je(R,w,$){let ue=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=t.TEXTURE_3D);const le=ze(R,w),_e=w.source;n.bindTexture(ue,R.__webglTexture,t.TEXTURE0+$);const xe=i.get(_e);if(_e.version!==xe.__version||le===!0){if(n.activeTexture(t.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ce=vt.getPrimaries(vt.workingColorSpace),Ue=w.colorSpace===Lr?null:vt.getPrimaries(w.colorSpace),Ke=w.colorSpace===Lr||ce===Ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let se=d(w.image,!1,r.maxTextureSize);se=Re(w,se);const ve=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let ae=T(w.internalFormat,ve,N,w.normalized,w.colorSpace,w.isVideoTexture);He(ue,w);let ne;const F=w.mipmaps,q=w.isVideoTexture!==!0,j=xe.__version===void 0||le===!0,re=_e.dataReady,Te=x(w,se);if(w.isDepthTexture)ae=v(w.format===Ur,w.type),j&&(q?n.texStorage2D(t.TEXTURE_2D,1,ae,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,ae,se.width,se.height,0,ve,N,null));else if(w.isDataTexture)if(F.length>0){q&&j&&n.texStorage2D(t.TEXTURE_2D,Te,ae,F[0].width,F[0].height);for(let ce=0,Ue=F.length;ce<Ue;ce++)ne=F[ce],q?re&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,N,ne.data):n.texImage2D(t.TEXTURE_2D,ce,ae,ne.width,ne.height,0,ve,N,ne.data);w.generateMipmaps=!1}else q?(j&&n.texStorage2D(t.TEXTURE_2D,Te,ae,se.width,se.height),re&&tt(w,se,ve,N)):n.texImage2D(t.TEXTURE_2D,0,ae,se.width,se.height,0,ve,N,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){q&&j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Te,ae,F[0].width,F[0].height,se.depth);for(let ce=0,Ue=F.length;ce<Ue;ce++)if(ne=F[ce],w.format!==Gi)if(ve!==null)if(q){if(re)if(w.layerUpdates.size>0){const Ke=_g(ne.width,ne.height,w.format,w.type);for(const Ae of w.layerUpdates){const nt=ne.data.subarray(Ae*Ke/ne.data.BYTES_PER_ELEMENT,(Ae+1)*Ke/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,Ae,ne.width,ne.height,1,ve,nt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,se.depth,ve,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ce,ae,ne.width,ne.height,se.depth,0,ne.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?re&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,se.depth,ve,N,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ce,ae,ne.width,ne.height,se.depth,0,ve,N,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{q&&j&&n.texStorage2D(t.TEXTURE_2D,Te,ae,F[0].width,F[0].height);for(let ce=0,Ue=F.length;ce<Ue;ce++)ne=F[ce],w.format!==Gi?ve!==null?q?re&&n.compressedTexSubImage2D(t.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,ce,ae,ne.width,ne.height,0,ne.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?re&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,N,ne.data):n.texImage2D(t.TEXTURE_2D,ce,ae,ne.width,ne.height,0,ve,N,ne.data)}else if(w.isDataArrayTexture)if(q){if(j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Te,ae,se.width,se.height,se.depth),re)if(w.layerUpdates.size>0){const ce=_g(se.width,se.height,w.format,w.type);for(const Ue of w.layerUpdates){const Ke=se.data.subarray(Ue*ce/se.data.BYTES_PER_ELEMENT,(Ue+1)*ce/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ue,se.width,se.height,1,ve,N,Ke)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,N,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,ve,N,se.data);else if(w.isData3DTexture)q?(j&&n.texStorage3D(t.TEXTURE_3D,Te,ae,se.width,se.height,se.depth),re&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,N,se.data)):n.texImage3D(t.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,ve,N,se.data);else if(w.isFramebufferTexture){if(j)if(q)n.texStorage2D(t.TEXTURE_2D,Te,ae,se.width,se.height);else{let ce=se.width,Ue=se.height;for(let Ke=0;Ke<Te;Ke++)n.texImage2D(t.TEXTURE_2D,Ke,ae,ce,Ue,0,ve,N,null),ce>>=1,Ue>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const ce=t.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),se.parentNode!==ce){ce.appendChild(se),p.add(w),ce.onpaint=Ue=>{const Ke=Ue.changedElements;for(const Ae of p)Ke.includes(Ae.image)&&(Ae.needsUpdate=!0)},ce.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const Ke=t.RGBA,Ae=t.RGBA,nt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ke,Ae,nt,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(F.length>0){if(q&&j){const ce=Ge(F[0]);n.texStorage2D(t.TEXTURE_2D,Te,ae,ce.width,ce.height)}for(let ce=0,Ue=F.length;ce<Ue;ce++)ne=F[ce],q?re&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,ve,N,ne):n.texImage2D(t.TEXTURE_2D,ce,ae,ve,N,ne);w.generateMipmaps=!1}else if(q){if(j){const ce=Ge(se);n.texStorage2D(t.TEXTURE_2D,Te,ae,ce.width,ce.height)}re&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,N,se)}else n.texImage2D(t.TEXTURE_2D,0,ae,ve,N,se);y(w)&&w.mipmapsAutoUpdate===!0&&S(ue),xe.__version=_e.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Qe(R,w,$){if(w.image.length!==6)return;const ue=ze(R,w),le=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+$);const _e=i.get(le);if(le.version!==_e.__version||ue===!0){n.activeTexture(t.TEXTURE0+$);const xe=vt.getPrimaries(vt.workingColorSpace),ie=w.colorSpace===Lr?null:vt.getPrimaries(w.colorSpace),se=w.colorSpace===Lr||xe===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ve=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let Ae=0;Ae<6;Ae++)!ve&&!N?ae[Ae]=d(w.image[Ae],!0,r.maxCubemapSize):ae[Ae]=N?w.image[Ae].image:w.image[Ae],ae[Ae]=Re(w,ae[Ae]);const ne=ae[0],F=s.convert(w.format,w.colorSpace),q=s.convert(w.type);let j=T(w.internalFormat,F,q,w.normalized,w.colorSpace);const re=w.isVideoTexture!==!0,Te=_e.__version===void 0||ue===!0,ce=le.dataReady;let Ue=x(w,ne);He(t.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(j=v(w.format===Ur,w.type),Te)if(re)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,j,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,j,ne.width,ne.height,0,F,q,null)}else if(ve){re&&Te&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,j,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){Ke=ae[Ae].mipmaps;for(let nt=0;nt<Ke.length;nt++){const ut=Ke[nt];w.format!==Gi?F!==null?re?ce&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,ut.width,ut.height,F,ut.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,j,ut.width,ut.height,0,ut.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,0,0,ut.width,ut.height,F,q,ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt,j,ut.width,ut.height,0,F,q,ut.data)}}}else{if(Ke=w.mipmaps,re&&Te){Ke.length>0&&Ue++;const Ae=Ge(ae[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,j,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){re?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae[Ae].width,ae[Ae].height,F,q,ae[Ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,j,ae[Ae].width,ae[Ae].height,0,F,q,ae[Ae].data);for(let nt=0;nt<Ke.length;nt++){const $t=Ke[nt].image[Ae].image;re?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,$t.width,$t.height,F,q,$t.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,j,$t.width,$t.height,0,F,q,$t.data)}}else{re?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,F,q,ae[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,j,F,q,ae[Ae]);for(let nt=0;nt<Ke.length;nt++){const ut=Ke[nt];re?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,0,0,F,q,ut.image[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,nt+1,j,F,q,ut.image[Ae])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),_e.__version=le.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function lt(R,w,$,ue,le,_e){const xe=s.convert($.format,$.colorSpace),ie=s.convert($.type),se=T($.internalFormat,xe,ie,$.normalized,$.colorSpace),ve=i.get(w),N=i.get($);if(N.__renderTarget=w,!ve.__hasExternalTextures){const ae=Math.max(1,w.width>>_e),ne=Math.max(1,w.height>>_e);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,_e,se,ae,ne,w.depth,0,xe,ie,null):n.texImage2D(le,_e,se,ae,ne,0,xe,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),ee(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,le,N.__webglTexture,0,Ne(w)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ue,le,N.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Lt(R,w,$){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer){const ue=w.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,_e=v(w.stencilBuffer,le),xe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ee(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ne(w),_e,w.width,w.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne(w),_e,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,_e,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,R)}else{const ue=w.textures;for(let le=0;le<ue.length;le++){const _e=ue[le],xe=s.convert(_e.format,_e.colorSpace),ie=s.convert(_e.type),se=T(_e.internalFormat,xe,ie,_e.normalized,_e.colorSpace);ee(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ne(w),se,w.width,w.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne(w),se,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,se,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function at(R,w,$){const ue=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(w.depthTexture);le.__renderTarget=w;const _e=ue?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),ue?he(w.depthTexture,0):O(w.depthTexture,0);const xe=le.__webglTexture,ie=Ne(w),se=ue?t.TEXTURE_CUBE_MAP_POSITIVE_X+$:t.TEXTURE_2D,ve=w.depthTexture.format===Ur?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yr)ee(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,se,xe,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ve,se,xe,0);else if(w.depthTexture.format===Ur)ee(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,se,xe,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ve,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(R){const w=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ue=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ue}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let ue=0;ue<6;ue++)at(w.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?at(w.__webglFramebuffer[0],R,0):at(w.__webglFramebuffer,R,0);else if($){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=t.createRenderbuffer(),Lt(w.__webglDepthbuffer[ue],R,!1);else{const le=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[ue];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Lt(w.__webglDepthbuffer,R,!1);else{const le=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(R,w,$){const ue=i.get(R);w!==void 0&&lt(ue.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&It(R)}function At(R){const w=R.texture,$=i.get(R),ue=i.get(w);R.addEventListener("dispose",I),C(R);const le=R.textures,_e=R.isWebGLCubeRenderTarget===!0,xe=le.length>1;if(xe||(ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture()),ue.__version=w.version,a.memory.textures++),_e){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let se=0;se<w.mipmaps.length;se++)$.__webglFramebuffer[ie][se]=t.createFramebuffer()}else $.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)$.__webglFramebuffer[ie]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(xe)for(let ie=0,se=le.length;ie<se;ie++){const ve=i.get(le[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&ee(R)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const se=le[ie];$.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);const ve=s.convert(se.format,se.colorSpace),N=s.convert(se.type),ae=T(se.internalFormat,ve,N,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),ne=Ne(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,ae,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),Lt($.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,ue.__webglTexture),He(t.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)lt($.__webglFramebuffer[ie][se],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else lt($.__webglFramebuffer[ie],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(w)?S(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let ie=0,se=le.length;ie<se;ie++){const ve=le[ie],N=i.get(ve);let ae=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,N.__webglTexture),He(ae,ve),lt($.__webglFramebuffer,R,ve,t.COLOR_ATTACHMENT0+ie,ae,0),y(ve)&&S(ae)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,ue.__webglTexture),He(ie,w),w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)lt($.__webglFramebuffer[se],R,w,t.COLOR_ATTACHMENT0,ie,se);else lt($.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,ie,0);y(w)?S(ie):w.mipmaps.length>0&&t.texParameteri(ie,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&It(R)}function L(R){const w=R.textures;for(let $=0,ue=w.length;$<ue;$++){const le=w[$];if(y(le)&&le.mipmapsAutoUpdate===!0){const _e=E(R),xe=i.get(le).__webglTexture;n.bindTexture(_e,xe),S(_e),n.unbindTexture()}}}const pe=[];function ge(R){if(R.samples>0){if(ee(R)===!1){const w=R.textures,$=R.width,ue=R.height;let le=t.COLOR_BUFFER_BIT;const _e=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(R),ie=w.length>1;if(ie)for(let ve=0;ve<w.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);const N=i.get(w[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,$,ue,0,0,$,ue,le,t.NEAREST),l===!0&&(pe.length=0,pe.push(t.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pe.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<w.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);const N=i.get(w[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Ne(R){return Math.min(r.maxSamples,R.samples)}function ee(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(R){const w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Re(R,w){const $=R.colorSpace,ue=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==lu&&$!==Lr&&(vt.getTransfer($)===St?(ue!==Gi||le!==ri)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",$)),w}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=fe,this.setTexture2D=O,this.setTexture2DArray=Q,this.setTexture3D=oe,this.setTextureCube=he,this.rebindTextures=Ct,this.setupRenderTarget=At,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ee,this.dispose=X}function sb(t,e){function n(i,r=Lr){let s;const a=vt.getTransfer(r);if(i===ri)return t.UNSIGNED_BYTE;if(i===Jp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Tx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ax)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===wx)return t.BYTE;if(i===Ex)return t.SHORT;if(i===el)return t.UNSIGNED_SHORT;if(i===Zp)return t.INT;if(i===Yi)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===On)return t.HALF_FLOAT;if(i===bx)return t.ALPHA;if(i===Rx)return t.RGB;if(i===Gi)return t.RGBA;if(i===Yr)return t.DEPTH_COMPONENT;if(i===Ur)return t.DEPTH_STENCIL;if(i===jp)return t.RED;if(i===em)return t.RED_INTEGER;if(i===ws)return t.RG;if(i===tm)return t.RG_INTEGER;if(i===nm)return t.RGBA_INTEGER;if(i===Cc||i===Pc||i===Lc||i===Dc)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ud||i===fd||i===hd||i===dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===vd||i===_d||i===au||i===xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pd||i===md)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vd)return s.COMPRESSED_R11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===au)return s.COMPRESSED_RG11_EAC;if(i===xd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yd||i===Md||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Dd||i===Id)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Md)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ed)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ad)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dd)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Id)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nd||i===Ud||i===Fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Nd)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===zd||i===ou||i===kd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Od)return s.COMPRESSED_RED_RGTC1_EXT;if(i===zd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ob=`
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

}`;class lb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new $x(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new bn({vertexShader:ab,fragmentShader:ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ze(new fl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cb extends As{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,g=null,m=null;const M=typeof XRWebGLBinding<"u",_=new lb,f={},d=n.getContextAttributes();let y=null,S=null;const E=[],T=[],v=new qe;let x=null,C=null;const b=new Xn;b.viewport=new Wt;const P=new Xn;P.viewport=new Wt;const I=[b,P],V=new xw;let D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let O=E[U];return O===void 0&&(O=new Cf,E[U]=O),O.getTargetRaySpace()},this.getControllerGrip=function(U){let O=E[U];return O===void 0&&(O=new Cf,E[U]=O),O.getGripSpace()},this.getHand=function(U){let O=E[U];return O===void 0&&(O=new Cf,E[U]=O),O.getHandSpace()};function G(U){const O=T.indexOf(U.inputSource);if(O===-1)return;const Q=E[O];Q!==void 0&&(Q.update(U.inputSource,U.frame,c||a),Q.dispatchEvent({type:U.type,data:U.inputSource}))}function B(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let U=0;U<E.length;U++){const O=T[U];O!==null&&(T[U]=null,E[U].disconnect(O))}D=null,X=null,_.reset();for(const U in f)delete f[U];if(e.setRenderTarget(y),g=null,h=null,p=null,r=null,S=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(v.width,v.height,!1),C!==null){const U=C.camera;U.fov=C.fov,U.zoom=C.zoom,U.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),d.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,oe=null,he=null;d.depth&&(he=d.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Q=d.stencil?Ur:Yr,oe=d.stencil?La:Yi);const me={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new zn(h.textureWidth,h.textureHeight,{format:Gi,type:ri,depthTexture:new Ia(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,Q),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new zn(g.framebufferWidth,g.framebufferHeight,{format:Gi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(U){for(let O=0;O<U.removed.length;O++){const Q=U.removed[O],oe=T.indexOf(Q);oe>=0&&(T[oe]=null,E[oe].disconnect(Q))}for(let O=0;O<U.added.length;O++){const Q=U.added[O];let oe=T.indexOf(Q);if(oe===-1){for(let me=0;me<E.length;me++)if(me>=T.length){T.push(Q),oe=me;break}else if(T[me]===null){T[me]=Q,oe=me;break}if(oe===-1)break}const he=E[oe];he&&he.connect(Q)}}function H(U,O){O===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(O.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let O=U.near,Q=U.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),V.near=P.near=b.near=O,V.far=P.far=b.far=Q,(D!==V.near||X!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,X=V.far),V.layers.mask=U.layers.mask|6,b.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;const oe=U.parent,he=V.cameras;H(V,oe);for(let me=0;me<he.length;me++)H(he[me],oe);V.projectionMatrix.copy(b.projectionMatrix),V.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&U.isPerspectiveCamera&&(C={camera:U,fov:U.fov,zoom:U.zoom}),W(U,V,oe)};function W(U,O,Q){Q===null?U.matrix.copy(O.matrixWorld):(U.matrix.copy(Q.matrixWorld),U.matrix.invert(),U.matrix.multiply(O.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(O.projectionMatrix),U.projectionMatrixInverse.copy(O.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Da*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(U){l=U,h!==null&&(h.fixedFoveation=U),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=U)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(U){return f[U]};let Z=null;function fe(U,O){if(u=O.getViewerPose(c||a),m=O,u!==null){const Q=u.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let oe=!1;Q.length!==V.cameras.length&&(V.cameras.length=0,oe=!0);for(let we=0;we<Q.length;we++){const He=Q[we];let ze=null;if(g!==null)ze=g.getViewport(He);else{const tt=p.getViewSubImage(h,He);ze=tt.viewport,we===0&&(e.setRenderTargetTextures(S,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(S))}let $e=I[we];$e===void 0&&($e=new Xn,$e.layers.enable(we),$e.viewport=new Wt,I[we]=$e),$e.matrix.fromArray(He.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(He.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ze.x,ze.y,ze.width,ze.height),we===0&&(V.matrix.copy($e.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),oe===!0&&V.cameras.push($e)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const we=p.getDepthInformation(Q[0]);we&&we.isValid&&we.texture&&_.init(we,r.renderState)}if(he&&he.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let we=0;we<Q.length;we++){const He=Q[we].camera;if(He){let ze=f[He];ze||(ze=new $x,f[He]=ze);const $e=p.getCameraImage(He);ze.sourceTexture=$e}}}}for(let Q=0;Q<E.length;Q++){const oe=T[Q],he=E[Q];oe!==null&&he!==void 0&&he.update(oe,O,c||a)}Z&&Z(U,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}const Se=new ey;Se.setAnimationLoop(fe),this.setAnimationLoop=function(U){Z=U},this.dispose=function(){}}}const ub=new wt,uy=new st;uy.set(-1,0,0,0,1,0,0,0,1);function fb(t,e){function n(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,Kx(t)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,d,y,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(_,f):f.isMeshLambertMaterial?(s(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(_,f),p(_,f)):f.isMeshPhongMaterial?(s(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(_,f),h(_,f),f.isMeshPhysicalMaterial&&g(_,f,S)):f.isMeshMatcapMaterial?(s(_,f),m(_,f)):f.isMeshDepthMaterial?s(_,f):f.isMeshDistanceMaterial?(s(_,f),M(_,f)):f.isMeshNormalMaterial?s(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,d,y):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,n(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Qn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,n(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Qn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,n(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,n(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const d=e.get(f),y=d.envMap,S=d.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(ub.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(uy),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,d,y){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*d,_.scale.value=y*.5,f.map&&(_.map.value=f.map,n(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,n(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,n(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function h(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function g(_,f,d){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=d.texture,_.transmissionSamplerSize.value.set(d.width,d.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,f){f.matcap&&(_.matcap.value=f.matcap)}function M(_,f){const d=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(d.matrixWorld),_.nearDistance.value=d.shadow.camera.near,_.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hb(t,e,n,i){let r={},s={};function a(d,y){const S=y.program;i.uniformBlockBinding(d,S,r[d.id])}function o(d,y){let S=r[d.id];S===void 0&&(m(d),S=l(d),r[d.id]=S,d.addEventListener("dispose",_));const E=y.program;i.updateUBOMapping(d,E);const T=e.render.frame;s[d.id]!==T&&(c(d),s[d.id]=T)}function l(d){const y=t.createBuffer(),S=d.__size,E=d.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(d){const y=r[d.id],S=d.uniforms,E=d.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let T=0,v=S.length;T<v;T++){const x=S[T];if(Array.isArray(x))for(let C=0,b=x.length;C<b;C++)u(x[C],T,C,E);else u(x,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(d,y,S,E){if(h(d,y,S,E)===!0){const T=d.__offset,v=d.value;if(Array.isArray(v)){let x=0;for(let C=0;C<v.length;C++){const b=v[C],P=M(b,!0);p(b,d.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,d.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,d.__data)}}function p(d,y,S){typeof d=="number"||typeof d=="boolean"?y[S]=d:d.isMatrix3?(y[S]=d.elements[0],y[S+1]=d.elements[1],y[S+2]=d.elements[2],y[S+3]=0,y[S+4]=d.elements[3],y[S+5]=d.elements[4],y[S+6]=d.elements[5],y[S+7]=0,y[S+8]=d.elements[6],y[S+9]=d.elements[7],y[S+10]=d.elements[8],y[S+11]=0):ArrayBuffer.isView(d)?y.set(d.subarray(0,y.length-S),S):d.toArray(y,S)}function h(d,y,S,E){const T=d.value,v=y+"_"+S;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const x=E[v];let C=!1;for(let b=0;b<T.length;b++)g(T[b],x,b)===!0&&(C=!0);return C}return g(T,E,v)}function g(d,y,S){if(y[S]===void 0)return typeof d=="number"||typeof d=="boolean"?y[S]=d:ArrayBuffer.isView(d)?y[S]=d.slice():y[S]=d.clone(),!0;{const E=y[S];if(typeof d=="number"||typeof d=="boolean"){if(E!==d)return y[S]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(E.equals(d)===!1)return E.copy(d),!0}}return!1}function m(d){const y=d.uniforms;let S=0;const E=16;for(let v=0,x=y.length;v<x;v++){const C=Array.isArray(y[v])?y[v]:[y[v]];for(let b=0,P=C.length;b<P;b++){const I=C[b],V=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(y[v])||Array.isArray(I.value);let X=S;for(let B=0,Y=V.length;B<Y;B++){const H=V[B],W=M(H,D),Z=S%E,fe=Z%W.boundary,Se=Z+fe;S+=fe,Se!==0&&E-Se<W.storage&&(S+=E-Se),B===0&&(X=S),S+=W.storage}const G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((S-X)/Float32Array.BYTES_PER_ELEMENT),I.__offset=X}}const T=S%E;return T>0&&(S+=E-T),d.__size=S,d.__cache={},this}function M(d,y){const S={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(S.boundary=4,S.storage=4):d.isVector2?(S.boundary=8,S.storage=8):d.isVector3||d.isColor?(S.boundary=16,S.storage=12):d.isVector4?(S.boundary=16,S.storage=16):d.isMatrix3?(S.boundary=16,S.storage=48):d.isMatrix4?(S.boundary=16,S.storage=64):d.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(S.boundary=16,S.storage=d.byteLength):et("WebGLRenderer: Unsupported uniform value type.",d),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(d){const y=d.target;y.removeEventListener("dispose",_),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const d in r)t.deleteBuffer(r[d]);r={},s={}}return{bind:a,update:o,dispose:f}}const db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function pb(){return zi===null&&(zi=new Vx(db,16,16,ws,On),zi.name="DFG_LUT",zi.minFilter=$n,zi.magFilter=$n,zi.wrapS=sr,zi.wrapT=sr,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class mb{constructor(e={}){const{canvas:n=y1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=ri}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const M=g,_=new Set([nm,tm,em]),f=new Set([ri,Yi,el,La,Jp,Qp]),d=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],x=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,I=null,V=null,D=null,X=null;this._outputColorSpace=ii;let G=0,B=0,Y=null,H=-1,W=null;const Z=new Wt,fe=new Wt;let Se=null;const U=new Fe(0);let O=0,Q=n.width,oe=n.height,he=1,me=null,Xe=null;const we=new Wt(0,0,Q,oe),He=new Wt(0,0,Q,oe);let ze=!1;const $e=new nl,tt=new um;let Je=!1,Qe=!1;const lt=new wt,Lt=new k,at=new Wt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function At(){return Y===null?he:1}let L=i;function pe(A,z){return n.getContext(A,z)}let ge,Ne,ee,Le,Re,Ge,R,w,$,ue,le,_e,xe,ie,se,ve,N,ae,ne,F,q,j,re;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Vp}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),L===null){const z="webgl2";if(L=pe(z,A),L===null)throw pe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(A){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),yt("WebGLRenderer: "+A.message),A}function Te(){ge=new _A(L),ge.init(),q=new sb(L,ge),Ne=new oA(L,ge,e,q),ee=new ib(L,ge),Ne.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),V=L.createFramebuffer(),D=L.createFramebuffer(),X=L.createFramebuffer(),Le=new MA(L),Re=new V2,Ge=new rb(L,ge,ee,Re,Ne,q,Le),R=new vA(b),w=new ww(L),j=new sA(L,w),$=new xA(L,w,Le,j),ue=new wA(L,$,w,j,Le),ae=new SA(L,Ne,Ge),se=new lA(Re),le=new G2(b,R,ge,Ne,j,se),_e=new fb(b,Re),xe=new X2,ie=new J2(ge),N=new rA(b,R,ee,ue,m,l),ve=new nb(b,ue,Ne),re=new hb(L,Le,Ne,ee),ne=new aA(L,ge,Le),F=new yA(L,ge,Le),Le.programs=le.programs,b.capabilities=Ne,b.extensions=ge,b.properties=Re,b.renderLists=xe,b.shadowMap=ve,b.state=ee,b.info=Le}M!==ri&&(C=new TA(M,n.width,n.height,o,r,s));const ce=new cb(b,L);this.xr=ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(Q,oe,!1))},this.getSize=function(A){return A.set(Q,oe)},this.setSize=function(A,z,te=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,oe=z,n.width=Math.floor(A*he),n.height=Math.floor(z*he),te===!0&&(n.style.width=A+"px",n.style.height=z+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Q*he,oe*he).floor()},this.setDrawingBufferSize=function(A,z,te){Q=A,oe=z,he=te,n.width=Math.floor(A*te),n.height=Math.floor(z*te),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(M===ri){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,z,te,K){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,z,te,K),ee.viewport(Z.copy(we).multiplyScalar(At()).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,z,te,K){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,z,te,K),ee.scissor(fe.copy(He).multiplyScalar(At()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){ee.setScissorTest(ze=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,te=!0){let K=0;if(A){let J=!1;if(Y!==null){const ye=Y.texture.format;J=_.has(ye)}if(J){const ye=Y.texture.type,Oe=f.has(ye),be=N.getClearColor(),De=N.getClearAlpha(),We=be.r,it=be.g,ht=be.b;Oe?(d[0]=We,d[1]=it,d[2]=ht,d[3]=De,L.clearBufferuiv(L.COLOR,0,d)):(y[0]=We,y[1]=it,y[2]=ht,y[3]=De,L.clearBufferiv(L.COLOR,0,y))}else K|=L.COLOR_BUFFER_BIT}z&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),xe.dispose(),ie.dispose(),Ge.dispose(),Re.dispose(),R.dispose(),ue.dispose(),$.dispose(),j.dispose(),re.dispose(),le.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",an),ce.removeEventListener("sessionend",Pn),Et.stop()};function Ue(A){A.preventDefault(),fu("WebGLRenderer: Context Lost."),P=!0}function Ke(){fu("WebGLRenderer: Context Restored."),P=!1;const A=Le.autoReset,z=ve.enabled,te=ve.autoUpdate,K=ve.needsUpdate,J=ve.type;Te(),Le.autoReset=A,ve.enabled=z,ve.autoUpdate=te,ve.needsUpdate=K,ve.type=J}function Ae(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const z=A.target;z.removeEventListener("dispose",nt),ut(z)}function ut(A){$t(A),Re.remove(A)}function $t(A){const z=Re.get(A).programs;z!==void 0&&(z.forEach(function(te){le.releaseProgram(te)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,te,K,J,ye){z===null&&(z=It);const Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,be=Ye(A,z,te,K,J);ee.setMaterial(K,Oe);let De=te.index,We=1;if(K.wireframe===!0){if(De=$.getWireframeAttribute(te),De===void 0)return;We=2}const it=te.drawRange,ht=te.attributes.position;let ke=it.start*We,je=(it.start+it.count)*We;ye!==null&&(ke=Math.max(ke,ye.start*We),je=Math.min(je,(ye.start+ye.count)*We)),De!==null?(ke=Math.max(ke,0),je=Math.min(je,De.count)):ht!=null&&(ke=Math.max(ke,0),je=Math.min(je,ht.count));const Nt=je-ke;if(Nt<0||Nt===1/0)return;j.setup(J,K,be,te,De);let bt,Ee=ne;if(De!==null&&(bt=w.get(De),Ee=F,Ee.setIndex(bt)),J.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*At()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(J.isLine){let ot=K.linewidth;ot===void 0&&(ot=1),ee.setLineWidth(ot*At()),J.isLineSegments?Ee.setMode(L.LINES):J.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else J.isPoints?Ee.setMode(L.POINTS):J.isSprite&&Ee.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ee.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const ot=J._multiDrawStarts,Ce=J._multiDrawCounts,Zt=J._multiDrawCount,dt=De?w.get(De).bytesPerElement:1,Ui=Re.get(K).currentProgram.getUniforms();for(let en=0;en<Zt;en++)Ui.setValue(L,"_gl_DrawID",en),Ee.render(ot[en]/dt,Ce[en])}else if(J.isInstancedMesh)Ee.renderInstances(ke,Nt,J.count);else if(te.isInstancedBufferGeometry){const ot=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ce=Math.min(te.instanceCount,ot);Ee.renderInstances(ke,Nt,Ce)}else Ee.render(ke,Nt)};function _n(A,z,te,K){I!==null&&A.isNodeMaterial&&I.setObject(K,A),Je===!0&&se.setState(A,te,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=Qn,A.needsUpdate=!0,vr(A,z,K),A.side=Ss,A.needsUpdate=!0,vr(A,z,K),A.side=Un):vr(A,z,K)}this.compile=function(A,z,te=null){te===null&&(te=A),I!==null&&I.renderStart(A,z,te),T=ie.get(te),T.init(z),x.push(T),te.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),A!==te&&A.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Qe=this.localClippingEnabled,Je=se.init(this.clippingPlanes,Qe),Je===!0&&se.setGlobalState(this.clippingPlanes,z),I!==null&&ve.render(T.state.shadowsArray,te,z);const K=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ye=J.material;if(ye)if(Array.isArray(ye))for(let Oe=0;Oe<ye.length;Oe++){const be=ye[Oe];_n(be,te,z,J),K.add(be)}else _n(ye,te,z,J),K.add(ye)}),T=x.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(A,z,te=null){const K=this.compile(A,z,te);return new Promise(J=>{function ye(){if(K.forEach(function(Oe){const De=Re.get(Oe).currentProgram;(De===void 0||De.isReady())&&K.delete(Oe)}),K.size===0){J(A);return}setTimeout(ye,10)}ge.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Gn=null;function Vn(A){Gn&&Gn(A)}function an(){Et.stop()}function Pn(){Et.start()}const Et=new ey;Et.setAnimationLoop(Vn),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(A){Gn=A,ce.setAnimationLoop(A),A===null?Et.stop():Et.start()},ce.addEventListener("sessionstart",an),ce.addEventListener("sessionend",Pn),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(A,z);const te=ce.enabled===!0&&ce.isPresenting===!0,K=C!==null&&(Y===null||te)&&C.begin(b,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,z,Y),T=ie.get(A,x.length),T.init(z),T.state.textureUnits=Ge.getTextureUnits(),x.push(T),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?tt.setFromArrayCamera(z):$e.setFromProjectionMatrix(lt,Ri,z.reversedDepth),Qe=this.localClippingEnabled,Je=se.init(this.clippingPlanes,Qe),E=xe.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Oe=b.xr.getDepthSensingMesh();Oe!==null&&Bt(Oe,z,-1/0,b.sortObjects)}Bt(A,z,0,b.sortObjects),E.finish(),I!==null&&I.updateLights(T.state.lightsArray),b.sortObjects===!0&&E.sort(me,Xe),Ct=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ct&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Je===!0&&se.beginShadows();const J=T.state.shadowsArray;if(ve.render(J,A,z),Je===!0&&se.endShadows(),(K&&C.hasRenderPass())===!1){const Oe=E.opaque,be=E.transmissive;if(T.setupLights(),z.isArrayCamera){const De=z.cameras;if(be.length>0)for(let We=0,it=De.length;We<it;We++){const ht=De[We];jr(Oe,be,A,ht)}Ct&&N.render(A);for(let We=0,it=De.length;We<it;We++){const ht=De[We];jn(E,A,ht,ht.viewport)}}else be.length>0&&jr(Oe,be,A,z),Ct&&N.render(A),jn(E,A,z)}Y!==null&&B===0&&(Ge.updateMultisampleRenderTarget(Y),Ge.updateRenderTargetMipmap(Y)),K&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,z),j.resetDefaultState(),H=-1,W=null,x.pop(),x.length>0?(T=x[x.length-1],Ge.setTextureUnits(T.state.textureUnits),Je===!0&&se.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function Bt(A,z,te,K){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Oe=z.isArrayCamera?tt:$e;if(!A.frustumCulled||A.intersectsFrustum(Oe)){K&&at.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);const be=ue.update(A),De=A.material;De.visible&&E.push(A,be,De,te,at.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const Oe=z.isArrayCamera?tt:$e;if(!A.frustumCulled||A.intersectsFrustum(Oe)){const be=ue.update(A),De=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),at.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),at.copy(be.boundingSphere.center)),at.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(De)){const We=be.groups;for(let it=0,ht=We.length;it<ht;it++){const ke=We[it],je=De[ke.materialIndex];je&&je.visible&&E.push(A,be,je,te,at.z,ke,z)}}else De.visible&&E.push(A,be,De,te,at.z,null,z)}}}const ye=A.children;for(let Oe=0,be=ye.length;Oe<be;Oe++)Bt(ye[Oe],z,te,K)}function jn(A,z,te,K){const{opaque:J,transmissive:ye,transparent:Oe}=A;T.setupLightsView(te),Je===!0&&se.setGlobalState(b.clippingPlanes,te),K&&ee.viewport(Z.copy(K)),J.length>0&&Ii(J,z,te),ye.length>0&&Ii(ye,z,te),Oe.length>0&&Ii(Oe,z,te),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function jr(A,z,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){const ke=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:ke?On:ri,minFilter:Nr,samples:Math.max(4,Ne.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const ye=T.state.transmissionRenderTarget[K.id],Oe=K.viewport||Z;ye.setSize(Oe.z*b.transmissionResolutionScale,Oe.w*b.transmissionResolutionScale);const be=b.getRenderTarget(),De=b.getActiveCubeFace(),We=b.getActiveMipmapLevel();b.setRenderTarget(ye),b.getClearColor(U),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&N.render(te);const it=b.toneMapping;b.toneMapping=lr;const ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),Je===!0&&se.setGlobalState(b.clippingPlanes,K),Ii(A,te,K),Ge.updateMultisampleRenderTarget(ye),Ge.updateRenderTargetMipmap(ye),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let je=0,Nt=z.length;je<Nt;je++){const bt=z[je],{object:Ee,geometry:ot,material:Ce,group:Zt}=bt;if(Ce.side===Un&&Ee.layers.test(K.layers)){const dt=Ce.side;Ce.side=Qn,Ce.needsUpdate=!0,Ps(Ee,te,K,ot,Ce,Zt),Ce.side=dt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(Ge.updateMultisampleRenderTarget(ye),Ge.updateRenderTargetMipmap(ye))}b.setRenderTarget(be,De,We),b.setClearColor(U,O),ht!==void 0&&(K.viewport=ht),b.toneMapping=it}function Ii(A,z,te){const K=z.isScene===!0?z.overrideMaterial:null;for(let J=0,ye=A.length;J<ye;J++){const Oe=A[J],{object:be,geometry:De,group:We}=Oe;let it=Oe.material;it.allowOverride===!0&&K!==null&&(it=K),be.layers.test(te.layers)&&Ps(be,z,te,De,it,We)}}function Ps(A,z,te,K,J,ye){I!==null&&J.isNodeMaterial&&I.setObject(A,J),A.onBeforeRender(b,z,te,K,J,ye),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(b,z,te,K,A,ye),J.transparent===!0&&J.side===Un&&J.forceSinglePass===!1?(J.side=Qn,J.needsUpdate=!0,b.renderBufferDirect(te,z,K,J,A,ye),J.side=Ss,J.needsUpdate=!0,b.renderBufferDirect(te,z,K,J,A,ye),J.side=Un):b.renderBufferDirect(te,z,K,J,A,ye),A.onAfterRender(b,z,te,K,J,ye)}function dl(A){let z=0;for(const te of A)te.texture!==null&&z++;return z}function vr(A,z,te){z.isScene!==!0&&(z=It);const K=Re.get(A),J=T.state.lights,ye=T.state.shadowsArray,Oe=J.state.version,be=le.getParameters(A,J.state,ye,z,te,T.state.lightProbeGridArray),De=le.getProgramCacheKey(be);let We=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=R.get(A.envMap||K.environment,it),K.envMapRotation=K.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",nt),We=new Map,K.programs=We,K.programVariants=new Map);let ht=We.get(De);if(ht!==void 0){if(K.currentProgram===ht&&K.lightsStateVersion===Oe)return Ve(A,be),ht}else be.uniforms=le.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,te,be),A.onBeforeCompile(be,b),ht=le.acquireProgram(be,De),We.set(De,ht),K.uniforms=be.uniforms;const ke=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=se.uniform),Ve(A,be),K.needsLights=Mt(A),K.lightsStateVersion=Oe,K.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.lightProbe.value=J.state.probe,ke.sunLights.value=J.state.sun,ke.sunLightShadows.value=J.state.sunShadow,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.sunShadowMatrix.value=J.state.sunShadowMatrix,ke.sunShadowCascade.value=J.state.sunShadowCascade,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=dl(T.state.lightProbeGridArray),K.currentProgram=ht,K.uniformsList=null,ht}function Xu(A,z,te,K,J){const ye=Re.get(A),Oe=ye.currentProgram.id+","+K+","+J;let be=ye.programVariants.get(Oe);return be===void 0?(be=vr(A,z,te),ye.programVariants.set(Oe,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=K,ye.toneMapping=J),be}function de(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=Nc.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Ve(A,z){const te=Re.get(A);te.outputColorSpace=z.outputColorSpace,te.batching=z.batching,te.batchingColor=z.batchingColor,te.instancing=z.instancing,te.instancingColor=z.instancingColor,te.instancingMorph=z.instancingMorph,te.skinning=z.skinning,te.morphTargets=z.morphTargets,te.morphNormals=z.morphNormals,te.morphColors=z.morphColors,te.morphTargetsCount=z.morphTargetsCount,te.numClippingPlanes=z.numClippingPlanes,te.numIntersection=z.numClipIntersection,te.vertexAlphas=z.vertexAlphas,te.vertexTangents=z.vertexTangents,te.toneMapping=z.toneMapping}function Ye(A,z,te,K,J){z.isScene!==!0&&(z=It),Ge.resetTextureUnits();const ye=z.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,be=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:vt.workingColorSpace,De=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=R.get(K.envMap||Oe,De),it=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ht=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!te.morphAttributes.position,je=!!te.morphAttributes.normal,Nt=!!te.morphAttributes.color;let bt=lr;K.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(bt=b.toneMapping);const Ee=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ot=Ee!==void 0?Ee.length:0,Ce=Re.get(K),Zt=T.state.lights;if(Je===!0&&(Qe===!0||A!==W)){const Ht=A===W&&K.id===H;se.setState(K,A,Ht)}let dt=!1,Ui=!1;K.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Zt.state.version||J.isBatchedMesh&&Ce.batching===!1||!J.isBatchedMesh&&Ce.batching===!0||J.isBatchedMesh&&Ce.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ce.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ce.instancing===!1||!J.isInstancedMesh&&Ce.instancing===!0||J.isSkinnedMesh&&Ce.skinning===!1||!J.isSkinnedMesh&&Ce.skinning===!0||J.isInstancedMesh&&Ce.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ce.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ce.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ce.instancingMorph===!1&&J.morphTexture!==null||Ce.envMap!==We||K.fog===!0&&Ce.fog!==ye||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==se.numPlanes||Ce.numIntersection!==se.numIntersection)||Ce.vertexAlphas!==it||Ce.vertexTangents!==ht||Ce.morphTargets!==ke||Ce.morphNormals!==je||Ce.morphColors!==Nt||Ce.morphTargetsCount!==ot||Ce.numLightProbeGrids!==dl(T.state.lightProbeGridArray)?dt=!0:(Ce.outputColorSpace!==be||Ce.toneMapping!==bt)&&(Ui=!0):(dt=!0,Ce.__version=K.version);let en=Ce.currentProgram;(dt===!0||Ui===!0)&&(en=Ui===!0?Xu(K,z,J,be,bt):vr(K,z,J),I&&K.isNodeMaterial&&I.onUpdateProgram(K,en,Ce));let pl=!1,_r=!1,es=!1;const _t=en.getUniforms(),dn=Ce.uniforms;if(ee.useProgram(en.program)&&(pl=!0,_r=!0,es=!0),K.id!==H&&(H=K.id,_r=!0),pl||W!==A){ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(L,"projectionMatrix",A.projectionMatrix),_t.setValue(L,"viewMatrix",A.matrixWorldInverse);const on=_t.map.cameraPosition;on!==void 0&&on.setValue(L,Lt.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&_t.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_t.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,_r=!0,es=!0)}if(Ce.needsLights&&(Zt.state.sunShadowMap.length>0&&_t.setValue(L,"sunShadowMap",Zt.state.sunShadowMap,Ge),Zt.state.directionalShadowMap.length>0&&_t.setValue(L,"directionalShadowMap",Zt.state.directionalShadowMap,Ge),Zt.state.spotShadowMap.length>0&&_t.setValue(L,"spotShadowMap",Zt.state.spotShadowMap,Ge),Zt.state.pointShadowMap.length>0&&_t.setValue(L,"pointShadowMap",Zt.state.pointShadowMap,Ge)),J.isSkinnedMesh){_t.setOptional(L,J,"bindMatrix"),_t.setOptional(L,J,"bindMatrixInverse");const Ht=J.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),_t.setValue(L,"boneTexture",Ht.boneTexture,Ge))}J.isBatchedMesh&&(_t.setOptional(L,J,"batchingTexture"),_t.setValue(L,"batchingTexture",J._matricesTexture,Ge),_t.setOptional(L,J,"batchingIdTexture"),_t.setValue(L,"batchingIdTexture",J._indirectTexture,Ge),_t.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(L,"batchingColorTexture",J._colorsTexture,Ge));const xi=te.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ae.update(J,te,en),(_r||Ce.receiveShadow!==J.receiveShadow)&&(Ce.receiveShadow=J.receiveShadow,_t.setValue(L,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(dn.envMapIntensity.value=z.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=pb()),_r){if(_t.setValue(L,"toneMappingExposure",b.toneMappingExposure),Ce.needsLights&&rt(dn,es),ye&&K.fog===!0&&_e.refreshFogUniforms(dn,ye),_e.refreshMaterialUniforms(dn,K,he,oe,T.state.transmissionRenderTarget[A.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Ht=S;let on=0;for(const qi of T.state.lightProbeGridArray)qi.texture!==null&&(Ht.textures[on]=qi.texture,Ht.min[on]=qi.boundingBox.min,Ht.max[on]=qi.boundingBox.max,Ht.resolution[on]=qi.resolution,on++);for(const qi in Ht)Ht[qi].length=on;dn.probesSH.value=Ht.textures,dn.probesMin.value=Ht.min,dn.probesMax.value=Ht.max,dn.probesResolution.value=Ht.resolution}Nc.upload(L,de(Ce),dn,Ge)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Nc.upload(L,de(Ce),dn,Ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_t.setValue(L,"center",J.center),_t.setValue(L,"modelViewMatrix",J.modelViewMatrix),_t.setValue(L,"normalMatrix",J.normalMatrix),_t.setValue(L,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Ht=K.uniformsGroups;for(let on=0,qi=Ht.length;on<qi;on++){const Tm=Ht[on];re.update(Tm,en),re.bind(Tm,en)}}return en}function rt(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Mt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,z,te){const K=Re.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Re.get(A.texture).__webglTexture=z,Re.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const te=Re.get(A);te.__webglFramebuffer=z,te.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,te=0){Y=A,G=z,B=te;let K=null,J=!1,ye=!1;if(A){const be=Re.get(A);if(be.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(L.FRAMEBUFFER,be.__webglFramebuffer),Z.copy(A.viewport),fe.copy(A.scissor),Se=A.scissorTest,ee.viewport(Z),ee.scissor(fe),ee.setScissorTest(Se),H=-1;return}else if(be.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(be.__hasExternalTextures)Ge.rebindTextures(A,Re.get(A.texture).__webglTexture,Re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(be.__boundDepthTexture!==it){if(it!==null&&Re.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}const De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ye=!0);const We=Re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[z])?K=We[z][te]:K=We[z],J=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?K=Re.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[te]:K=We,Z.copy(A.viewport),fe.copy(A.scissor),Se=A.scissorTest}else Z.copy(we).multiplyScalar(he).floor(),fe.copy(He).multiplyScalar(he).floor(),Se=ze;if(te!==0&&(K=V),ee.bindFramebuffer(L.FRAMEBUFFER,K)&&ee.drawBuffers(A,K),ee.viewport(Z),ee.scissor(fe),ee.setScissorTest(Se),J){const be=Re.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,te)}else if(ye){const be=z;for(let De=0;De<A.textures.length;De++){const We=Re.get(A.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,We.__webglTexture,te,be)}}else if(A!==null&&te!==0){const be=Re.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,te)}H=-1};function Ni(A){const z=Re.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Ne.textureFormatReadable(A.format),z.__typeReadable=Ne.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,te,K,J,ye,Oe,be=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){ee.bindFramebuffer(L.FRAMEBUFFER,De);try{const We=A.textures[be],it=We.format,ht=We.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);const ke=Ni(We);if(ke.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-K&&te>=0&&te<=A.height-J&&L.readPixels(z,te,K,J,q.convert(it),q.convert(ht),ye)}finally{const We=Y!==null?Re.get(Y).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,z,te,K,J,ye,Oe,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(z>=0&&z<=A.width-K&&te>=0&&te<=A.height-J){ee.bindFramebuffer(L.FRAMEBUFFER,De);const We=A.textures[be],it=We.format,ht=We.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);const ke=Ni(We);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),L.readPixels(z,te,K,J,q.convert(it),q.convert(ht),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const Nt=Y!==null?Re.get(Y).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,Nt);const bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await M1(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(je),L.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,te=0){const K=Math.pow(2,-te),J=Math.floor(A.image.width*K),ye=Math.floor(A.image.height*K),Oe=z!==null?z.x:0,be=z!==null?z.y:0;Ge.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,Oe,be,J,ye),ee.unbindTexture()},this.copyTextureToTexture=function(A,z,te=null,K=null,J=0,ye=0){let Oe,be,De,We,it,ht,ke,je,Nt;const bt=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(te!==null)Oe=te.max.x-te.min.x,be=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,it=te.min.y,ht=te.isBox3?te.min.z:0;else{const _t=Math.pow(2,-J);Oe=Math.floor(bt.width*_t),be=Math.floor(bt.height*_t),A.isDataArrayTexture?De=bt.depth:A.isData3DTexture?De=Math.floor(bt.depth*_t):De=1,We=0,it=0,ht=0}K!==null?(ke=K.x,je=K.y,Nt=K.z):(ke=0,je=0,Nt=0);const Ee=q.convert(z.format),ot=q.convert(z.type);let Ce;z.isData3DTexture?(Ge.setTexture3D(z,0),Ce=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ge.setTexture2DArray(z,0),Ce=L.TEXTURE_2D_ARRAY):(Ge.setTexture2D(z,0),Ce=L.TEXTURE_2D),ee.activeTexture(L.TEXTURE0),ee.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),ee.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ee.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const Zt=ee.getParameter(L.UNPACK_ROW_LENGTH),dt=ee.getParameter(L.UNPACK_IMAGE_HEIGHT),Ui=ee.getParameter(L.UNPACK_SKIP_PIXELS),en=ee.getParameter(L.UNPACK_SKIP_ROWS),pl=ee.getParameter(L.UNPACK_SKIP_IMAGES);ee.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,We),ee.pixelStorei(L.UNPACK_SKIP_ROWS,it),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);const _r=A.isDataArrayTexture||A.isData3DTexture,es=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const _t=Re.get(A),dn=Re.get(z),xi=Re.get(_t.__renderTarget),Ht=Re.get(dn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,xi.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let on=0;on<De;on++)_r&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(A).__webglTexture,J,ht+on),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,ye,Nt+on)),L.blitFramebuffer(We,it,We+Oe,it+be,ke,je,ke+Oe,je+be,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Re.has(A)){const _t=Re.get(A),dn=Re.get(z);ee.bindFramebuffer(L.READ_FRAMEBUFFER,D),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let xi=0;xi<De;xi++)_r?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.__webglTexture,J,ht+xi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_t.__webglTexture,J),es?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,ye,Nt+xi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,ye),J!==0?L.blitFramebuffer(We,it,We+Oe,it+be,ke,je,ke+Oe,je+be,L.COLOR_BUFFER_BIT,L.NEAREST):es?L.copyTexSubImage3D(Ce,ye,ke,je,Nt+xi,We,it,Oe,be):L.copyTexSubImage2D(Ce,ye,ke,je,We,it,Oe,be);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else es?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ce,ye,ke,je,Nt,Oe,be,De,Ee,ot,bt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,ye,ke,je,Nt,Oe,be,De,Ee,bt.data):L.texSubImage3D(Ce,ye,ke,je,Nt,Oe,be,De,Ee,ot,bt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,ke,je,Oe,be,Ee,ot,bt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,ke,je,bt.width,bt.height,Ee,bt.data):L.texSubImage2D(L.TEXTURE_2D,ye,ke,je,Oe,be,Ee,ot,bt);ee.pixelStorei(L.UNPACK_ROW_LENGTH,Zt),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,Ui),ee.pixelStorei(L.UNPACK_SKIP_ROWS,en),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,pl),ye===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&L.generateMipmap(Ce),ee.unbindTexture()},this.initRenderTarget=function(A){Re.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){G=0,B=0,Y=null,ee.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),n.unpackColorSpace=vt._getUnpackColorSpace()}}const Uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ha{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gb=new pm(-1,1,1,-1,0,1);class vb extends kt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const _b=new vb;class gm{constructor(e){this._mesh=new Ze(_b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class fy extends Ha{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sl.clone(e.uniforms),this.material=new bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new gm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Bg extends Ha{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class xb extends Ha{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new qe);this._width=i.width,this._height=i.height,n=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fy(Uc),this.copyPass.material.blending=ps,this.timer=new yw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bg!==void 0&&(a instanceof Bg?i=!0:a instanceof xb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mb extends Ha{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Sb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ua extends Ha{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,a,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new zn(s,a,{type:On,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const h=new zn(s,a,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=Sb;this.highPassUniforms=sl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new qe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=sl.clone(Uc.uniforms),this.blendMaterial=new bn({uniforms:this.copyUniforms,vertexShader:Uc.vertexShader,fragmentShader:Uc.fragmentShader,premultipliedAlpha:!0,blending:Li,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new un,this._fsQuad=new gm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new qe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ua.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ua.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ua.BlurDirectionX=new qe(1,0);Ua.BlurDirectionY=new qe(0,1);const lc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class wb extends Ha{constructor(){super(),this.isOutputPass=!0,this.uniforms=sl.clone(lc.uniforms),this.material=new Zx({name:lc.name,uniforms:this.uniforms,vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader}),this._fsQuad=new gm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Eb=new k(2.2,10,-6),oo=13;function Tb(t,e){const n=new Gd(16754792,1.25);n.castShadow=!0;const i=t.quality==="high"?2048:1024;n.shadow.mapSize.set(i,i);const r=n.shadow.camera;r.left=-oo,r.right=oo,r.top=oo,r.bottom=-oo,r.near=.5,r.far=34,r.updateProjectionMatrix(),n.shadow.bias=-6e-4,n.shadow.normalBias=.04,n.shadow.radius=3,e.add(n,n.target);const s=oo*2/i,a=new k;return{light:n,follow(o){a.set(Math.round(o.x/s)*s,Math.round(o.y/s)*s,Math.round(o.z/s)*s),n.target.position.copy(a),n.position.copy(a).add(Eb),n.target.updateMatrixWorld()}}}function Ab(t,e){t.traverse(n=>{if(!(n instanceof Ze))return;const i=n.material;i instanceof fn&&(n.receiveShadow=!0,n.castShadow=!e.has(n)&&!i.transparent)})}const bb=`
attribute float aSeed;
uniform float uTime;
uniform float uScale;
uniform float uFall;
uniform vec3 uCenter;
uniform vec3 uBox;
varying float vSeed;
varying float vFade;
void main() {
  vSeed = aSeed;
  // Drift: a slow wander, a slow rise for the embers, a fall when the roof breaks.
  vec3 drift = vec3(sin(uTime * 0.21 + aSeed * 40.0) * 0.8, 0.0, cos(uTime * 0.17 + aSeed * 23.0) * 0.8);
  float ember = step(0.86, aSeed);
  drift.y = uTime * mix(-0.12 - uFall * 2.4, 0.35, ember);
  vec3 p = position * uBox + drift - uCenter + uBox * 0.5;
  p = mod(p, uBox) - uBox * 0.5 + uCenter;
  // Fade out towards the edges of the box so the wrap is never seen.
  vec3 edge = abs(p - uCenter) / (uBox * 0.5);
  vFade = 1.0 - smoothstep(0.65, 1.0, max(max(edge.x, edge.y), edge.z));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float size = mix(0.035, 0.07, fract(aSeed * 7.31)) * (1.0 + ember * 0.6);
  gl_PointSize = clamp(size * uScale / -mv.z, 1.0, 24.0);
  vFade *= smoothstep(0.4, 1.6, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,Rb=`
uniform float uTime;
uniform float uFall;
varying float vSeed;
varying float vFade;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d);
  if (r > 0.25) discard;
  float soft = 1.0 - r * 4.0;
  float ember = step(0.86, vSeed);
  float flicker = 0.65 + 0.35 * sin(uTime * 6.0 + vSeed * 90.0);
  vec3 ash = vec3(0.55, 0.42, 0.36) * (0.35 + uFall * 0.5);
  vec3 hot = vec3(2.6, 0.9, 0.25) * flicker;
  vec3 col = mix(ash, hot, ember);
  gl_FragColor = vec4(col * soft * vFade, 1.0);
}`;function Cb(t,e){const n=t.quality==="low"?350:t.quality==="medium"?800:1400,i=new Float32Array(n*3),r=new Float32Array(n);for(let u=0;u<n;u+=1)i[u*3]=Math.random(),i[u*3+1]=Math.random(),i[u*3+2]=Math.random(),r[u]=Math.random();const s=new kt;s.setAttribute("position",new kn(i,3)),s.setAttribute("aSeed",new kn(r,1));const a={uTime:{value:0},uScale:{value:600},uFall:{value:0},uCenter:{value:new k},uBox:{value:new k(26,14,26)}},o=new bn({vertexShader:bb,fragmentShader:Rb,uniforms:a,transparent:!0,depthWrite:!1,blending:Li}),l=new Xx(s,o);l.frustumCulled=!1,e.add(l);let c=0;return{points:l,update(u,p,h,g,m){a.uTime.value=t.reducedMotion?u*.15:u,a.uCenter.value.copy(p),a.uScale.value=h/(2*Math.tan(er.degToRad(g)/2)),c+=(m-c)*.05,a.uFall.value=c}}}const Pb={name:"KilnGrade",uniforms:{tDiffuse:{value:null},uTime:{value:0},uHeat:{value:0},uHurt:{value:0},uCold:{value:0},uHaze:{value:1},uGrain:{value:.03}},vertexShader:`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,fragmentShader:`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uHeat;
uniform float uHurt;
uniform float uCold;
uniform float uHaze;
uniform float uGrain;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 uv = vUv;
  // Heat haze: a shimmer that rises, strongest low in the view where the floor and lava are.
  float haze = uHaze * smoothstep(0.35, 1.0, uHeat) * (1.0 - smoothstep(0.2, 0.85, uv.y));
  uv += vec2(sin(uv.y * 55.0 - uTime * 4.0) * 0.0022, cos(uv.x * 37.0 - uTime * 3.1) * 0.0016) * haze;
  // A hit splits the colours a little towards the edges.
  vec2 off = (uv - 0.5) * 0.009 * uHurt;
  vec3 col;
  col.r = texture2D(tDiffuse, uv + off).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - off).b;
  // Warmer as the shell heats; cooler in a vent's breath.
  col *= mix(vec3(1.0), vec3(1.07, 0.97, 0.88), uHeat * 0.6);
  col *= mix(vec3(1.0), vec3(0.9, 1.0, 1.12), uCold * 0.5);
  col += (hash(vUv * 731.0 + fract(uTime) * 17.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`},Lb=110,Rt=t=>Lb*Math.pow(2,t/12),lo=[[0,3,7,10],[-4,3,8,12],[-2,5,9,12],[-5,2,7,10]];function Db(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let U=0;U<2;U+=1){const O=s.getChannelData(U);for(let Q=0;Q<O.length;Q+=1)O[Q]=(Math.random()*2-1)*Math.pow(1-Q/O.length,2.6)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.4,a.connect(o).connect(n);const l=e.createGain();l.connect(a);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=c.getChannelData(0);for(let U=0;U<u.length;U+=1)u[U]=Math.random()*2-1;const p=()=>{const U=e.createBufferSource();return U.buffer=c,U.loop=!0,U.start(),U},h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=90;const g=e.createGain();g.gain.value=.25,p().connect(h).connect(g).connect(i);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=900,m.Q.value=.6;const M=e.createGain();M.gain.value=0,p().connect(m).connect(M).connect(i);const _=e.createBiquadFilter();_.type="highpass",_.frequency.value=2600;const f=e.createGain();f.gain.value=0,p().connect(_).connect(f).connect(i),f.connect(l);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=300,d.Q.value=4;const y=e.createGain();y.gain.value=0,d.connect(y).connect(i);const S=[];for(const U of[-8,7]){const O=e.createOscillator();O.type="sawtooth",O.frequency.value=55,O.detune.value=U,O.connect(d),O.start(),S.push(O)}const E=e.createGain();E.gain.value=.05;const T=e.createBiquadFilter();T.type="lowpass",T.frequency.value=700,T.connect(E),E.connect(i),E.connect(l);const v=[];for(let U=0;U<4;U+=1){const O=e.createOscillator();O.type=U%2?"triangle":"sine",O.frequency.value=Rt(lo[0][U]),O.connect(T),O.start(),v.push(O)}const x=(U,O,Q,oe,he,me=0,Xe=.4)=>{const we=e.currentTime+me,He=e.createOscillator();He.type=oe,He.frequency.setValueAtTime(U,we),He.frequency.exponentialRampToValueAtTime(Math.max(20,O),we+Q);const ze=e.createGain();if(ze.gain.setValueAtTime(1e-4,we),ze.gain.exponentialRampToValueAtTime(he,we+.012),ze.gain.exponentialRampToValueAtTime(1e-4,we+Q),He.connect(ze).connect(i),Xe>0){const $e=e.createGain();$e.gain.value=Xe,ze.connect($e).connect(l)}He.start(we),He.stop(we+Q+.05)},C=(U,O,Q,oe,he,me=0)=>{const Xe=e.currentTime+me,we=e.createBufferSource();we.buffer=c;const He=e.createBiquadFilter();He.type=U,He.frequency.setValueAtTime(O,Xe),He.frequency.exponentialRampToValueAtTime(Math.max(20,Q),Xe+oe);const ze=e.createGain();ze.gain.setValueAtTime(1e-4,Xe),ze.gain.exponentialRampToValueAtTime(he,Xe+.01),ze.gain.exponentialRampToValueAtTime(1e-4,Xe+oe),we.connect(He).connect(ze).connect(i),we.start(Xe,Math.random()*1.5),we.stop(Xe+oe+.05)},b=e.createGain();b.gain.value=0,b.connect(i),b.connect(l);for(const U of[Rt(43),Rt(43)*1.006,Rt(50)]){const O=e.createOscillator();O.type="sine",O.frequency.value=U;const Q=e.createGain();Q.gain.value=U>Rt(45)?.35:.5,O.connect(Q).connect(b),O.start()}const P=e.createGain();P.gain.value=0,P.connect(i);const I=(U,O,Q)=>{for(const[oe,he]of[[1,1],[2.76,.35],[5.4,.12]]){const me=e.createOscillator();me.type="sine",me.frequency.value=U*oe;const Xe=e.createGain();Xe.gain.setValueAtTime(1e-4,O),Xe.gain.exponentialRampToValueAtTime(Q*he,O+.01),Xe.gain.exponentialRampToValueAtTime(1e-4,O+2.6/oe),me.connect(Xe),Xe.connect(i),Xe.connect(l),me.start(O),me.stop(O+2.7/oe)}},V=(U,O)=>{const Q=e.createOscillator();Q.type="sine",Q.frequency.setValueAtTime(130,U),Q.frequency.exponentialRampToValueAtTime(42,U+.16);const oe=e.createGain();oe.gain.setValueAtTime(1e-4,U),oe.gain.exponentialRampToValueAtTime(O,U+.005),oe.gain.exponentialRampToValueAtTime(1e-4,U+.3),Q.connect(oe).connect(P),Q.start(U),Q.stop(U+.32)},D=(U,O,Q,oe)=>{const he=e.createOscillator();he.type="sawtooth",he.frequency.value=U;const me=e.createBiquadFilter();me.type="lowpass",me.frequency.setValueAtTime(900,O),me.frequency.exponentialRampToValueAtTime(160,O+Q);const Xe=e.createGain();Xe.gain.setValueAtTime(1e-4,O),Xe.gain.exponentialRampToValueAtTime(oe,O+.01),Xe.gain.exponentialRampToValueAtTime(1e-4,O+Q),he.connect(me).connect(Xe).connect(P),he.start(O),he.stop(O+Q+.02)},X=(U,O)=>{const Q=e.createBufferSource();Q.buffer=c;const oe=e.createBiquadFilter();oe.type="highpass",oe.frequency.value=7e3;const he=e.createGain();he.gain.setValueAtTime(O,U),he.gain.exponentialRampToValueAtTime(1e-4,U+.05),Q.connect(oe).connect(he).connect(P),Q.start(U,Math.random()),Q.stop(U+.06)},G=60/148/2;let B=0,Y=0,H=2,W=0,Z=0,fe=6,Se=.5;return{update(U,O){const Q=e.currentTime;g.gain.setTargetAtTime(.18+O.depth*.12+O.collapse*.9,Q,.2),h.frequency.setTargetAtTime(80+O.collapse*140,Q,.3),M.gain.setTargetAtTime(O.lava*.07,Q,.3),f.gain.setTargetAtTime(O.venting?.09:0,Q,.08);const oe=Math.max(0,O.heat-.35)/.65;y.gain.setTargetAtTime(oe*.06,Q,.3),d.frequency.setTargetAtTime(200+oe*1400,Q,.3);for(const me of S)me.frequency.setTargetAtTime(55*(1+oe*.5),Q,.5);if(fe-=U,fe<=0){fe=7,Z=(Z+1)%lo.length;for(let me=0;me<v.length;me+=1)v[me].frequency.setTargetAtTime(Rt(lo[Z][me]),Q,1.2)}E.gain.setTargetAtTime(.04+O.collapse*.03,Q,.5),b.gain.setTargetAtTime(O.playing?O.crystal*O.crystal*.035:0,Q,.15);const he=O.collapse>0;if(P.gain.setTargetAtTime(he?.5+O.collapse*.5:0,Q,he?.3:1.2),he)for(B<Q-.2&&(B=Q+.05,Y=0);B<Q+.12;){const me=Y%16,Xe=Rt(lo[Z][0]-24);me%4===0&&V(B,.32),me%2===1&&X(B,.05);const we=[1,0,1,1,0,1,1,0,1,0,1,1,0,1,2,1.5];we[me]>0&&D(Xe*we[me],B,G*.9,.09),B+=G,Y+=1}else{if(H-=U,H<=0){H=1.8+Math.random()*3.2;const me=lo[Z],Xe=me[Math.floor(Math.random()*me.length)]+24+(Math.random()<.3?12:0);I(Rt(Xe),Q+.02,.035*(O.playing?1:1.4))}B=0}O.playing&&O.health<.34&&O.health>0&&(W-=U,W<=0&&(W=.6+O.health*1.2,x(70,45,.18,"sine",.22,0,0),x(64,40,.16,"sine",.15,.17,0))),Se-=U,Se<=0&&(Se=.15+Math.random()*.6,O.lava>.15&&x(70+Math.random()*90,180+Math.random()*160,.12,"sine",.05*O.lava,0,.2))},play(U){switch(U){case"crystal":[0,4,7,12].forEach((O,Q)=>x(Rt(O+24),Rt(O+24)*1.002,.9,"sine",.13,Q*.06,.8)),x(Rt(36),Rt(36),1.4,"triangle",.04,.25,1);break;case"jump":x(260,520,.14,"square",.04,0,.1);break;case"land":C("lowpass",500,120,.12,.12);break;case"dash":C("bandpass",600,2400,.22,.14),x(180,90,.2,"sawtooth",.04);break;case"grapple":x(1200,300,.25,"sawtooth",.05,0,.2),C("highpass",3e3,1500,.2,.08);break;case"release":x(500,900,.1,"triangle",.06,0,.2);break;case"hurt":x(1800,1400,.08,"square",.05,0,.1),C("highpass",4e3,2e3,.15,.15),x(140,60,.3,"sine",.2);break;case"crack":x(2600,2e3,.05,"square",.035,0,.3),C("highpass",6e3,5e3,.06,.08);break;case"sizzle":C("highpass",3e3,1200,.9,.22),x(90,40,.6,"sine",.25);break;case"shatter":for(let O=0;O<6;O+=1)x(1400+Math.random()*2400,900,.18,"triangle",.04,O*.025,.4);C("bandpass",1500,400,.3,.14);break;case"bite":x(220,80,.18,"sawtooth",.08,0,.1);break;case"gurgle":for(let O=0;O<4;O+=1)x(60+Math.random()*40,160,.15,"sine",.06,O*.12,.2);break;case"spout":C("lowpass",1400,200,1.2,.2),x(70,40,1,"sine",.2);break;case"thud":C("lowpass",300,60,.4,.3),x(70,35,.4,"sine",.25);break;case"collapse":C("lowpass",600,40,3,.45),x(55,30,3,"sawtooth",.12,0,.6),[0,3,6].forEach((O,Q)=>x(Rt(O-12),Rt(O-12),1.2,"square",.03,.5+Q*.25,.6));break;case"vent":C("highpass",5e3,3e3,.5,.12),x(Rt(19),Rt(24),.5,"sine",.04,0,.8);break;case"empty":x(200,150,.12,"square",.03,0,0);break;case"win":[0,4,7,11,14,19].forEach((O,Q)=>x(Rt(O+12),Rt(O+12),1.6,"sine",.1,Q*.12,.9));break;case"lose":[7,3,0,-5].forEach((O,Q)=>x(Rt(O),Rt(O)*.97,1.2,"triangle",.12,Q*.22,.8)),C("highpass",5e3,1500,.6,.2);break;case"moth":x(900,2400,.12,"sawtooth",.04,0,.2),C("bandpass",2200,700,.35,.16),x(120,60,.25,"sine",.12);break;case"frost":C("highpass",7e3,1800,.9,.22),[12,19,24,31].forEach((O,Q)=>x(Rt(O+12),Rt(O+12)*.98,.7,"sine",.07,Q*.04,.9)),x(220,70,.5,"triangle",.1);break;case"bottle":[7,12,19].forEach((O,Q)=>x(Rt(O+12),Rt(O+12),.35,"sine",.06,Q*.07,.7));break;case"zone":[0,7].forEach((O,Q)=>x(Rt(O-12),Rt(O-12),2.4,"triangle",.06,Q*.5,1));break;case"glow":x(110,220,.6,"sawtooth",.05,0,.5),x(Rt(24),Rt(24)*1.01,.5,"sine",.05,.1,.6);break;case"step":x(1900+Math.random()*500,1500,.05,"triangle",.018,0,.1),C("lowpass",1200,300,.07,.05);break;case"thaw":C("bandpass",1800,600,.4,.08);break}}}}const Ot=460,En=-16,Ks=-5;function Pt(t){return 8.5*Math.sin(t*.021)+4*Math.sin(t*.057+1.3)-3.86}function gt(t){const e=Math.max(En,Math.min(Ot,t));return-e*.17+.7*Math.sin(e*.08)}const gu=[58,128,192,254,318,384,446];function Tn(t){let e=6;for(const n of gu)e+=4.2*Math.exp(-Math.pow((t-n)/13,2));return t<4&&(e+=Math.max(0,(4-t)*.12)),e}function ar(t){let e=7.2+1.2*Math.sin(t*.05+.4);for(const n of gu)e+=4*Math.exp(-Math.pow((t-n)/14,2));return e}const Vu=[{s0:36,s1:39.6,grapple:!1},{s0:72,s1:83,grapple:!0},{s0:104,s1:107.8,grapple:!1},{s0:141,s1:153,grapple:!0},{s0:174,s1:177.8,grapple:!1},{s0:206,s1:219,grapple:!0},{s0:236,s1:239.8,grapple:!1},{s0:272,s1:275.8,grapple:!1},{s0:292,s1:304,grapple:!0},{s0:336,s1:339.8,grapple:!1},{s0:358,s1:371,grapple:!0},{s0:398,s1:401.8,grapple:!1},{s0:418,s1:430,grapple:!0}],vm=[{s0:46,s1:68,side:1,width:3.2},{s0:88,s1:100,side:-1,width:2.4},{s0:116,s1:138,side:-1,width:3.6},{s0:158,s1:170,side:1,width:2.6},{s0:182,s1:202,side:1,width:3.8},{s0:222,s1:234,side:-1,width:2.8},{s0:244,s1:266,side:-1,width:4.2},{s0:278,s1:290,side:1,width:3},{s0:308,s1:332,side:-1,width:3.8},{s0:342,s1:356,side:1,width:3.4},{s0:374,s1:396,side:-1,width:4},{s0:404,s1:416,side:1,width:3.2},{s0:434,s1:458,side:1,width:4.4}],_m=[{s:26,lat:-3.6,r:1.6,h:1.1},{s:62,lat:-6.2,r:2,h:1.2},{s:96,lat:3.4,r:1.5,h:1.1},{s:132,lat:4.2,r:2.2,h:1.25},{s:186,lat:-4.4,r:1.8,h:1.2},{s:250,lat:3.6,r:2.4,h:1.25},{s:322,lat:4.4,r:2,h:1.2},{s:390,lat:4.6,r:2.2,h:1.25},{s:450,lat:-4.2,r:2.4,h:1.3}],hy=Vu.filter(t=>t.grapple).map(t=>{const e=(t.s0+t.s1)/2;return{s:e,x:Pt(e),y:gt(e)+5.6,z:-e,gap:t}}),Ib=[[14,2.5,.9],[26,-3.6,2.1],[77.5,0,3.4],[113,-1,.9],[147,0,3.4],[186,-4.4,2.2],[212.5,0,3.4],[250,3.6,2.25],[298,0,3.4],[322,4.4,2.25],[346,-3,.9],[364.5,0,3.4],[376,2,.9],[390,4.6,2.3],[410,-2.5,.9],[424,0,3.4],[432,2.5,.9],[440,-3,.9],[450,-4.2,2.35],[456,1,.9]],Nb=[[20,-1.8],[54,-3],[90,2.2],[122,2.6],[164,-1.5],[196,-3.5],[230,2],[258,-2.5],[286,-2.4],[316,2.5],[348,-2.5],[382,2.4],[412,-2],[442,-2.5]],Ub=[[52,7.2],[64,7.6],[94,-5.2],[124,-6.6],[134,-8.4],[166,5.4],[190,7.6],[198,6],[228,-5.6],[250,-8.4],[260,-6.4],...[284,312,326,350,380,392,410,440,452].map(t=>{const e=vm.find(r=>t>=r.s0&&t<=r.s1),n=e?e.side:1,i=e?e.width:3;return[t,n*(Tn(t)-i/2+.6)]})],Fb=[[64,1],[100,-1],[126,-2],[136,2],[168,0],[192,-2],[226,1],[252,-3],[260,3],[282,0],[312,1],[326,-1],[350,-2],[378,1],[388,-1],[408,0],[438,-1],[448,2],[454,-2]],Ob=[[140,2],[172,2],[204,3],[244,3],[280,3],[320,3],[352,4],[386,4],[420,4],[448,5]],vu=[{s:-20,name:"The Throat",line:"The Throat. Cool air still reaches this far."},{s:100,name:"Ember Galleries",line:"Ember Galleries. The heat climbs faster from here."},{s:200,name:"Glass Halls",line:"Glass Halls. Cinder moths nest in the roof."},{s:290,name:"The Crucible",line:"The Crucible. The last crystals lie here and in the Kiln Heart."},{s:380,name:"Kiln Heart",line:"Kiln Heart. The hottest rock in the volcano."}];function zb(t){let e=0;for(let n=0;n<vu.length;n+=1)t>=vu[n].s&&(e=n);return e}const Xd=1.1;function _u(t){for(const e of Vu)if(t>e.s0&&t<e.s1)return e;return null}function Yd(t,e){const n=Tn(t);for(const i of vm)if(!(t<i.s0||t>i.s1)&&e*i.side>n-i.width)return!0;return!1}function Zf(t,e,n,i){const r=-e,s=gt(r),a=t-Pt(r);if(_u(r)||Yd(r,a))return i.y=s-Xd,i.lava=!0,i;i.y=s,i.lava=!1;for(const o of _m){if(Math.abs(r-o.s)>o.r+1)continue;const l=gt(o.s)+o.h;Math.hypot(a-o.lat,r-o.s)<o.r&&n>=l-.35&&(i.y=Math.max(i.y,l))}return i}function kb(t,e){const n=Math.max(En+1,Math.min(Ot-1,-t.z));t.z=-n;const i=Pt(n),r=Tn(n)-e;t.x-i>r&&(t.x=i+r),t.x-i<-r&&(t.x=i-r);for(const s of _m){if(Math.abs(n-s.s)>s.r+e+.5)continue;const a=gt(s.s)+s.h;if(t.y>=a-.35)continue;const o=i+s.lat,l=-s.s,c=t.x-o,u=t.z-l,p=Math.hypot(c,u),h=s.r+e;p<h&&p>1e-4&&(t.x=o+c/p*h,t.z=l+u/p*h)}}function ya(t,e){return{x:Pt(t)+e,y:gt(t),z:-t}}const Hg=.8,Bb=2.1;class Hb{constructor(e,n,i,r){this.crawlers=[],this.moths=[],this.spouts=[],this.rocks=[],this.rockIn=0,this.front=-1,this.frontSpeed=0,this.calm=r,this.particles=n;const s=new fn({color:2827296,roughness:.9,emissive:new Fe(1,.3,.05),emissiveIntensity:.35,flatShading:!0}),a=new un({color:new Fe(3,1.1,.2)}),o=new rl(.62,1),l=o.getAttribute("position");for(let v=0;v<l.count;v+=1){const x=1+Math.sin(v*12.9898)*.12;l.setXYZ(v,l.getX(v)*x,l.getY(v)*x*.7,l.getZ(v)*x)}o.computeVertexNormals();const c=new fm(.95,0).scale(1,.8,1),u=new fn({color:12577535,emissive:new Fe(.3,.8,1.4),emissiveIntensity:.8,roughness:.1,metalness:.1,transparent:!0,opacity:.55,flatShading:!0,depthWrite:!1}),p=new il(.08,.7,5).rotateZ(Math.PI/2).translate(.35,0,0);for(const[v,x]of Fb){const C=ya(v,x),b=new Yn,P=new Ze(o,s);P.position.y=.5,b.add(P);const I=new Ze(new ms(.12,8,6),a);I.position.set(0,.6,.5),b.add(I);const V=[];for(let X=0;X<6;X+=1){const G=new Ze(p,s),B=X<3?1:-1;G.position.set(B*.4,.35,(X%3-1)*.35),G.rotation.y=B>0?0:Math.PI,G.rotation.z=-.4,b.add(G),V.push(G)}const D=new Ze(c,u);D.position.y=.5,D.visible=!1,b.add(D),e.add(b),this.crawlers.push({homeX:C.x,homeZ:C.z,x:C.x,y:C.y,z:C.z,heading:0,alive:!0,awake:0,cooldown:0,frozen:0,group:b,legs:V,ice:D})}const h=new lm({map:i,color:new Fe(1,.55,.15),transparent:!0,opacity:.95,blending:Li,depthWrite:!1}),g=new un({color:new Fe(3,1.2,.3)}),m=new fn({color:2759188,emissive:new Fe(1,.3,.05),emissiveIntensity:.6,roughness:.6,side:Un,transparent:!0,opacity:.9}),M=new mr(.42,5,0,Math.PI*.9).rotateX(-Math.PI/2).translate(0,0,0),_=new xa(.09,.32,4,8).rotateX(Math.PI/2);let f=0;for(const[v,x]of Ob){const C=ya(v,0),b=gt(v)+ar(v)*.72;for(let P=0;P<x;P+=1){const I=new Yn;I.add(new Ze(_,g));const V=new Gx(h);V.scale.setScalar(1.3),I.add(V);const D=[];for(const X of[1,-1]){const G=new Ze(M,m);G.scale.x=X,I.add(G),D.push(G)}I.visible=!1,e.add(I),f+=1,this.moths.push({nestX:C.x,nestY:b,nestZ:C.z,nestS:v,x:C.x,y:b,z:C.z,vx:0,vy:0,vz:0,seed:f*2.399,alive:!0,respawn:0,hunting:!1,group:I,wings:D})}}const d=new un({color:new Fe(3,1,.2),transparent:!0,opacity:.9,blending:Li,depthWrite:!1}),y=new fn({color:1906452,roughness:.9,emissive:new Fe(1,.35,.05),emissiveIntensity:.4});Ub.forEach(([v,x],C)=>{const b=ya(v,x),P=gt(v)-1.1,I=new Ze(new il(1,1.2,9,1,!0),y);I.position.set(b.x,P+.4,b.z);const V=new Ze(new Vi(.55,.9,1,12,1,!0).translate(0,.5,0),d);V.position.set(b.x,P+.6,b.z),V.visible=!1,e.add(I,V),this.spouts.push({x:b.x,y:P,z:b.z,clock:C*1.7,startClock:C*1.7,period:5.5+C%3*.9,column:V,cone:I,warned:!1,erupted:!1})});const S=new rl(.75,0),E=new fn({color:3813419,roughness:.95,emissive:new Fe(1,.35,.1),emissiveIntensity:.25,flatShading:!0}),T=new un({color:new Fe(2.4,.3,.1),transparent:!0,opacity:.8,depthWrite:!1});for(let v=0;v<14;v+=1){const x=new Ze(S,E),C=new Ze(new ku(1.15,1.4,28).rotateX(-Math.PI/2),T);x.visible=!1,C.visible=!1,e.add(x,C),this.rocks.push({active:!1,x:0,y:0,z:0,floor:0,vy:0,warn:0,mesh:x,ring:C})}this.curtainMaterial=new un({map:i,color:new Fe(.9,.45,.25),transparent:!0,opacity:.85,depthWrite:!1,side:Un}),this.curtain=new Ze(new fl(30,22),this.curtainMaterial),this.curtain.visible=!1,e.add(this.curtain)}reset(){for(const e of this.crawlers)e.alive=!0,e.x=e.homeX,e.z=e.homeZ,e.awake=0,e.cooldown=0,e.frozen=0,e.ice.visible=!1,e.group.visible=!0;for(const e of this.moths)e.alive=!0,e.respawn=0,e.hunting=!1,e.x=e.nestX,e.y=e.nestY,e.z=e.nestZ,e.vx=0,e.vy=0,e.vz=0,e.group.visible=!1;for(const e of this.rocks)e.active=!1,e.mesh.visible=!1,e.ring.visible=!1;for(const e of this.spouts)e.clock=e.startClock,e.warned=!1,e.erupted=!1,e.column.visible=!1;this.rockIn=0,this.front=-1,this.curtain.visible=!1}collapse(e,n){this.front=Math.min(Ot,e),this.frontSpeed=n,this.curtain.visible=!0}update(e,n,i,r,s,a,o,l){const c=-s;for(const u of this.crawlers){if(!u.alive)continue;const p=-u.z;if(Math.abs(p-c)>45){u.group.visible=!1;continue}u.group.visible=!0;const h=i-u.x,g=s-u.z,m=Math.hypot(h,g),M=Math.hypot(u.x-u.homeX,u.z-u.homeZ),_=m<10&&Math.abs(r-u.y)<2.5&&M<16;if(u.frozen>0){u.frozen-=e,u.ice.visible=u.frozen>0,u.ice.rotation.y+=e*.4,u.frozen>0&&u.frozen<1&&!this.calm&&(u.ice.visible=Math.floor(u.frozen*10)%2===0),m<Hg+.6&&Math.abs(r-u.y)<1.6&&(u.alive=!1,u.group.visible=!1,this.particles.burst(u.x,u.y+.5,u.z,60,6,1,.25,1.2,2.2,2.8,-3),l.sound("shatter"),l.shattered(u.x,u.z));continue}u.awake=_?Math.min(1,u.awake+e*2):Math.max(0,u.awake-e*.5),u.cooldown=Math.max(0,u.cooldown-e);let f=0,d=0;if(u.awake>.5&&u.cooldown<=0){const v=(3.2+u.awake*1.2)*o;f=h/Math.max(m,.01)*v,d=g/Math.max(m,.01)*v}else{const v=u.homeX+Math.sin(n*.4+u.homeZ)*2.5-u.x,x=u.homeZ+Math.cos(n*.33+u.homeX)*2.5-u.z,C=Math.hypot(v,x);C>.3&&(f=v/C*1.4,d=x/C*1.4)}u.x+=f*e,u.z+=d*e;const y=Math.max(1,Math.min(Ot-1,-u.z)),S=Tn(y)-1.5,E=Pt(y);u.x=Math.max(E-S,Math.min(E+S,u.x)),u.y=gt(y);const T=Math.hypot(f,d);if(T>.1){let v=Math.atan2(f,d)-u.heading;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;u.heading+=v*Math.min(1,e*8)}u.group.position.set(u.x,u.y,u.z),u.group.rotation.y=u.heading;for(let v=0;v<u.legs.length;v+=1)u.legs[v].rotation.x=Math.sin(n*(6+T*3)+v*1.9)*.35*Math.min(1,T);Math.random()<e*3&&this.particles.emit({x:u.x,y:u.y+.9,z:u.z,vx:0,vy:.7,vz:0,life:.9,size:.12,r:2,g:.6,b:.1,lift:.4}),m<Hg+.5&&Math.abs(r-u.y)<1.4&&(a?(u.alive=!1,u.group.visible=!1,this.particles.burst(u.x,u.y+.5,u.z,50,6,.9,.25,2.4,.8,.2,-2),l.sound("shatter"),l.shattered(u.x,u.z)):u.cooldown<=0&&l.hurt(.13,.12,u.x,u.z,"crawler")&&(u.cooldown=1.6,l.sound("bite")))}for(const u of this.spouts){if(Math.abs(-u.z-c)>50){u.column.visible=!1;continue}u.clock+=e*o;const p=u.clock%u.period,h=u.period-2.6,g=u.period-1.4,m=u.cone.material;if(m instanceof fn&&(m.emissiveIntensity=p>h?.4+(p-h)*1.6:.4),p>h&&p<g&&(!u.warned&&Math.abs(-u.z-c)<20&&l.sound("gurgle"),u.warned=!0,Math.random()<e*20&&this.particles.emit({x:u.x+(Math.random()-.5),y:u.y+.8,z:u.z+(Math.random()-.5),vx:0,vy:2+Math.random()*2,vz:0,life:.6,size:.2,r:3,g:1,b:.2,lift:-6})),p>=g){const M=(p-g)/1.4,_=Math.sin(Math.min(1,M*1.6)*Math.PI*.5)*7*(1-Math.max(0,M-.75)*4);if(u.column.visible=_>.1,u.column.scale.set(1,Math.max(.01,_),1),!u.erupted&&Math.abs(-u.z-c)<25&&(l.sound("spout"),l.shake(.15)),u.erupted=!0,Math.random()<e*40){const f=Math.random()*Math.PI*2;this.particles.emit({x:u.x,y:u.y+_,z:u.z,vx:Math.cos(f)*3,vy:3+Math.random()*3,vz:Math.sin(f)*3,life:1.1,size:.22,r:3,g:1.1,b:.2,lift:-12})}Math.hypot(i-u.x,s-u.z)<Bb&&r<u.y+_+.5&&l.hurt(.22,.25,u.x,u.z,"spout")}else u.column.visible=!1,p<h&&(u.warned=!1,u.erupted=!1)}}updateMoths(e,n,i,r,s,a,o,l,c,u){const p=-s;let h=0;const g=r+.9;for(const m of this.moths){if(Math.abs(m.nestS-p)>60){m.group.visible=!1;continue}if(!m.alive){if(m.respawn-=e,m.respawn>0){m.group.visible=!1;continue}m.alive=!0,m.hunting=!1,m.x=m.nestX,m.y=m.nestY,m.z=m.nestZ,m.vx=0,m.vy=0,m.vz=0}m.group.visible=!0;const M=i-m.x,_=g-m.y,f=s-m.z,d=Math.hypot(M,_,f),y=Math.hypot(m.x-m.nestX,m.z-m.nestZ);m.hunting?m.hunting=a>o-.12&&d<24&&y<40:m.hunting=a>o&&d<16;let S,E,T,v;m.hunting?(h+=1,S=i+Math.sin(n*2.1+m.seed)*1.2,E=g+Math.sin(n*3.3+m.seed)*.4,T=s+Math.cos(n*1.7+m.seed)*1.2,v=(3+a*4.2)*c):(S=m.nestX+Math.cos(n*.9+m.seed)*3.2,E=m.nestY+Math.sin(n*1.4+m.seed)*.7,T=m.nestZ+Math.sin(n*.9+m.seed)*3.2,v=2.6);const x=S-m.x,C=E-m.y,b=T-m.z,P=Math.max(.01,Math.hypot(x,C,b)),I=Math.min(1,e*2.6);m.vx+=(x/P*v-m.vx)*I,m.vy+=(C/P*v-m.vy)*I,m.vz+=(b/P*v-m.vz)*I,m.x+=m.vx*e,m.y+=m.vy*e,m.z+=m.vz*e,m.group.position.set(m.x,m.y,m.z),m.group.rotation.y=Math.atan2(m.vx,m.vz);const V=Math.sin(n*(m.hunting?34:20)+m.seed)*.8;m.wings[0].rotation.z=V,m.wings[1].rotation.z=-V,Math.random()<e*8&&this.particles.emit({x:m.x,y:m.y,z:m.z,vx:0,vy:-.3,vz:0,life:.7,size:.1,r:2.6,g:.9,b:.2,lift:-1}),d<.95&&(l?(this.down(m,22),u.mothDown(m.x,m.y,m.z)):u.hurt(.04,.16,m.x,m.z,"moth")?(this.down(m,22),u.sound("moth")):(m.vx=-m.vx*1.5,m.vy=Math.abs(m.vy)+2,m.vz=-m.vz*1.5))}return h}down(e,n){e.alive=!1,e.respawn=n,e.group.visible=!1,this.particles.burst(e.x,e.y,e.z,24,4,.7,.2,3,1.1,.25,-5)}freeze(e,n,i,r,s,a){let o=0;for(const l of this.crawlers)!l.alive||Math.hypot(l.x-e,l.z-i)>r||Math.abs(l.y-n)>3||(l.frozen=s,l.ice.visible=!0,o+=1);for(const l of this.moths)!l.alive||!l.group.visible||Math.hypot(l.x-e,l.y-n,l.z-i)>r+1.5||(this.down(l,22),this.particles.burst(l.x,l.y,l.z,16,3,.8,.2,1,2,2.8,-2),a.mothDown(l.x,l.y,l.z),o+=1);return o}updateCollapse(e,n,i,r,s,a,o){if(this.front<0)return 1/0;const l=-s;this.front-=this.frontSpeed*e,this.frontSpeed+=e*.008;const c=Math.max(-10,this.front);this.curtain.position.set(Pt(c),gt(c)+ar(c)*.5,-c),this.curtain.lookAt(a.position.x,this.curtain.position.y,a.position.z),this.curtainMaterial.opacity=this.calm?.8:.75+Math.sin(n*9)*.1;for(let u=0;u<6;u+=1){if(Math.random()>e*30)continue;const p=(Math.random()-.5)*Tn(c)*1.8;this.particles.emit({x:Pt(c)+p,y:gt(c)+ar(c),z:-c+(Math.random()-.5)*3,vx:0,vy:-4,vz:0,life:1.4,size:.45,r:.6,g:.35,b:.25,lift:-14})}if(this.rockIn-=e,this.rockIn<=0){this.rockIn=.9+Math.random()*.7;const u=this.rocks.find(p=>!p.active);if(u){const p=Math.max(0,Math.min(Ot-2,l-3-Math.random()*12)),h=(Math.random()-.5)*(Tn(p)-1.5)*2;u.active=!0,u.x=Pt(p)+h,u.z=-p,u.floor=gt(p),u.y=u.floor+ar(p)-.5,u.vy=0,u.warn=1.1,u.ring.position.set(u.x,u.floor+.06,u.z),u.ring.visible=!0,u.mesh.visible=!1}}for(const u of this.rocks)if(u.active){if(u.warn>0){u.warn-=e,u.ring.scale.setScalar(.6+(1.1-u.warn)*.4),u.warn<=0&&(u.mesh.visible=!0,u.mesh.position.set(u.x,u.y,u.z));continue}u.vy-=30*e,u.y+=u.vy*e,u.mesh.position.y=u.y,u.mesh.rotation.x+=e*4,u.y<=u.floor+.5&&(u.active=!1,u.mesh.visible=!1,u.ring.visible=!1,this.particles.burst(u.x,u.floor+.4,u.z,26,5,.8,.3,.8,.5,.35,-6),o.sound("thud"),Math.abs(-u.z-l)<18&&o.shake(.2),Math.hypot(i-u.x,s-u.z)<1.5&&r<u.floor+2&&o.hurt(.14,.05,u.x,u.z,"rock"))}return this.front-l}}const Gg=.12,fs=6,cc=6.5;class Gb{constructor(e,n,i){this.patches=[],this.ringAge=1,this.calm=i;const r=new mr(1,40).rotateX(-Math.PI/2),s=r.getAttribute("position");for(let a=0;a<s.count;a+=1){const o=s.getX(a),l=s.getZ(a);s.setY(a,.05*Math.sin(o*9.1+l*4.3)*Math.sin(l*7.7-o*2.1))}r.computeVertexNormals();for(let a=0;a<4;a+=1){const o=new fn({color:10466496,emissive:new Fe(.25,.65,1),emissiveIntensity:.45,roughness:.35,metalness:.15,transparent:!0,opacity:.95,flatShading:!0}),l=r.clone(),c=new Ze(l,o);c.visible=!1,c.frustumCulled=!1,e.add(c),this.patches.push({x:0,z:0,r:0,left:0,warned:!1,mesh:c,geometry:l,material:o})}this.unit=r,this.ringMaterial=new un({map:n,color:new Fe(.8,1.8,2.6),transparent:!0,opacity:0,blending:Li,depthWrite:!1,side:Un}),this.ring=new Ze(new ku(.7,1,48).rotateX(-Math.PI/2),this.ringMaterial),this.ring.visible=!1,e.add(this.ring)}reset(){for(const e of this.patches)e.left=0,e.mesh.visible=!1;this.ring.visible=!1,this.ringAge=1}burst(e,n,i){let r=this.patches[0];for(const o of this.patches)o.left<r.left&&(r=o);r.x=e,r.z=i,r.r=fs,r.left=cc,r.warned=!1;const s=this.unit.getAttribute("position"),a=r.geometry.getAttribute("position");for(let o=0;o<s.count;o+=1){const l=s.getZ(o)*fs;a.setXYZ(o,s.getX(o),gt(-(i+l))-Gg+s.getY(o),s.getZ(o))}a.needsUpdate=!0,r.geometry.computeVertexNormals(),r.mesh.position.set(e,0,i),r.mesh.scale.set(.01,1,.01),r.mesh.visible=!0,this.ring.position.set(e,n+.15,i),this.ring.visible=!0,this.ringAge=0}holds(e,n){for(const i of this.patches){if(i.left<=0)continue;const r=Math.min(1,(cc-i.left)/.25);if(Math.hypot(e-i.x,n-i.z)<i.r*r)return!0}return!1}height(e){return gt(e)-Gg}melting(e,n){for(const i of this.patches)if(i.left>0&&i.left<1.6&&!i.warned&&Math.hypot(e-i.x,n-i.z)<i.r)return i.warned=!0,!0;return!1}update(e,n){let i=!1;for(const r of this.patches){if(r.left<=0)continue;r.left-=e;const s=Math.min(1,(cc-r.left)/.25);r.mesh.scale.set(r.r*s,1,r.r*s);const a=1-Math.max(0,r.left)/cc,o=Math.max(0,(a-.6)/.4);r.material.emissive.setRGB(.25+o*1.4,.65-o*.35,1-o*.9),r.material.emissiveIntensity=.6+o*.8+(this.calm||r.left>1.5?0:Math.sin(n*18)*.3),r.material.opacity=.95-o*.35,r.left<=0&&(r.mesh.visible=!1,i=!0)}if(this.ring.visible){this.ringAge+=e;const r=Math.min(1,this.ringAge/.55);this.ring.scale.setScalar(.5+r*fs),this.ringMaterial.opacity=(1-r)*.9,r>=1&&(this.ring.visible=!1)}return i}}function Jf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Vg=null,uc=null;function Vb(t){if(uc&&t===Vg)return uc;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,a=Jf(t.objective,i.left,i.top),o=Jf(t.pause,s,i.top),l=Jf(t.actions,s,n-i.bottom);let c=s;for(const p of[t.pause,t.counters])p&&p.top+p.bottom<n&&p.left>a.r&&(c=Math.min(c,p.left));const u=t.shape==="upright";return Vg=t,uc={shape:u?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&t.shape==="short"&&r.bottom-r.top<150},uc}const Gt=new k,Qf=new k,Wb="600 12px system-ui, -apple-system, Segoe UI, sans-serif",ji=[];function Xb(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function Yb(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),c=Math.min(.75,o*.4*l+(n.reducedMotion?0:n.hurt*.5));if(c>.01){const G=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);G.addColorStop(0,"rgba(190, 30, 20, 0)"),G.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=G,i.fillRect(0,0,r,s)}const u=n.camera;u.getWorldDirection(Qf);const p=Math.atan2(Qf.x,-Qf.z),h=Vb(e),g=h.shape!=="wide";let m=Math.min(360,r*.5),M=r/2,_=18,f=0,d=r,y=0,S=s;if(g){const G=h.slot.r-h.slot.l;h.shape==="side"&&G>=150?(m=Math.min(360,G),M=(h.slot.l+h.slot.r)/2,_=h.slot.t+10,y=h.clear.t):(m=Math.min(360,h.clear.r-h.clear.l),M=(h.clear.l+h.clear.r)/2,_=h.clear.t+10,y=_+24),d=h.shape==="side"?h.clear.r:r,S=Math.max(y+60,h.clear.b)}i.font=Wb,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(M-m/2,_-10,m,20);const E=Math.PI*.6,T=G=>{let B=G-p;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;return Math.abs(B)>E?null:M+B/E*(m/2-8)},v=[["Deeper",0],["Mouth",Math.PI]];for(const[G,B]of v){const Y=T(B);Y!==null&&(i.fillStyle=G==="Deeper"?"rgba(255, 196, 140, 0.95)":"rgba(210, 225, 245, 0.85)",i.fillText(G,Y,_))}for(let G=0;G<8;G+=1){if(G%4===0)continue;const B=T(G/8*Math.PI*2);B!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(B-.5,_-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(M,_+15),i.lineTo(M-5,_+21),i.lineTo(M+5,_+21),i.closePath(),i.fill(),Gt.set(n.playerX,n.playerY+1,n.playerZ).applyMatrix4(u.matrixWorldInverse);const x=Math.tan(u.fov*Math.PI/360);let C=-1e4,b=-1e4,P=0,I=0;if(-Gt.z>.1){const G=s/2/(-Gt.z*x);C=r/2+Gt.x/(-Gt.z*x*u.aspect)*(r/2),b=s/2-Gt.y*G,P=Math.max(40,.7*G),I=Math.max(60,1.15*G)}const V=(G,B,Y=20,H=8)=>Math.abs(G-C)<P+Y&&Math.abs(B-b)<I+H,D=g?34:46;if(ji.length=0,P>0&&ji.push(C,b,P,I),g)for(const G of n.markers){if(Math.hypot(G.x-n.playerX,G.z-n.playerZ)<6||(Gt.set(G.x,G.y,G.z).applyMatrix4(u.matrixWorldInverse),Gt.z>=-.1))continue;const B=r/2+Gt.x/(-Gt.z*x*u.aspect)*(r/2),Y=s/2-Gt.y/(-Gt.z*x)*(s/2);B>f+D&&B<d-D&&Y>y+26&&Y<S-12&&ji.push(B,Y-9,24,16)}const X=(G,B,Y,H)=>{for(let W=0;W<ji.length;W+=4)if(Math.abs(ji[W]-G)<ji[W+2]+Y&&Math.abs(ji[W+1]-B)<ji[W+3]+H)return!0;return!1};for(const G of n.markers){const B=Math.hypot(G.x-n.playerX,G.z-n.playerZ),Y=Math.atan2(G.x-u.position.x,-(G.z-u.position.z)),H=T(Y);i.fillStyle=G.color,H!==null&&(i.beginPath(),i.arc(H,_+6,3,0,Math.PI*2),i.fill()),Gt.set(G.x,G.y,G.z).applyMatrix4(u.matrixWorldInverse);const W=-Gt.z;let Z=0,fe=0,Se=!1;if(W>.1&&(Z=r/2+Gt.x/(W*x*u.aspect)*(r/2),fe=s/2-Gt.y/(W*x)*(s/2),Se=g?Z>f+D&&Z<d-D&&fe>y+26&&fe<S-12:Z>D&&Z<r-D&&fe>D+30&&fe<s-D),B<6)continue;const U=G.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(Se){const O=6*U,Q=V(Z,fe-O-10);i.globalAlpha=Q?.35:Math.min(1,.35+B/40),i.beginPath(),i.moveTo(Z,fe-O),i.lineTo(Z+O,fe),i.lineTo(Z,fe+O),i.lineTo(Z-O,fe),i.closePath(),i.fill(),Q||(i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(B)} m`,Z,fe-O-10)),i.globalAlpha=1}else{let O=Gt.x,Q=-Gt.y;W<=.1&&(Q=Math.abs(Q)+Math.abs(Gt.z)*.5+.001,Math.abs(O)<.001&&(O=.001));const oe=Math.atan2(Q,O),he=g?(d-f)/2-D:r/2-D,me=g?Math.max(20,(S-y)/2-18):s/2-D-10,Xe=1/Math.max(Math.abs(Math.cos(oe))/he,Math.abs(Math.sin(oe))/me);let we=(g?(f+d)/2:r/2)+Math.cos(oe)*Xe,He=g?(y+S)/2+Math.sin(oe)*Xe:Math.min(s-124,s/2+10+Math.sin(oe)*Xe);!g&&h.touch&&we>h.buttons.l-30&&He>h.buttons.t-24&&He<h.buttons.b+24&&(we=h.buttons.l-30);const ze=`${Math.round(B)} m`,$e=we-Math.cos(oe)*26,tt=-Math.sin(oe)*20;let Je=!V($e,He+tt,i.measureText(ze).width/2+3,9);if(g){const Qe=i.measureText(ze).width/2+3;Je=!1;for(let lt=0;lt<28&&!Je;lt+=1)for(const Lt of lt===0?[1]:[1,-1]){const at=He+Lt*lt*8;if(!(at<y+10||at>S-10)&&!(X(we,at,13,10)||X($e,at+tt,Qe,9))){He=at,Je=!0;break}}Je&&ji.push(we,He,13,10,$e,He+tt,Qe,9)}i.save(),i.translate(we,He),i.rotate(oe),i.beginPath(),i.moveTo(11*U,0),i.lineTo(-6,-7*U),i.lineTo(-2,0),i.lineTo(-6,7*U),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",Je&&i.fillText(ze,$e,He+tt)}}if(n.anchor){Gt.set(n.anchor.x,n.anchor.y,n.anchor.z).applyMatrix4(u.matrixWorldInverse);const G=-Gt.z;if(G>.1){const H=r/2+Gt.x/(G*x*u.aspect)*(r/2),W=s/2-Gt.y/(G*x)*(s/2),Z=h.clear.l+26,fe=Math.max(Z,h.clear.r-26),Se=h.clear.t+26,U=Math.max(Se,h.clear.b-26),O=Math.min(fe,Math.max(Z,H)),Q=Math.min(U,Math.max(Se,W)),oe=Math.hypot(H-O,W-Q)>1,he=n.reducedMotion?1:.85+.15*Math.sin(n.time*7);if(i.globalAlpha=oe?.6:1,i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(O,Q,20,0,Math.PI*2),i.stroke(),i.lineWidth=3,i.strokeStyle=`rgba(255, 190, 110, ${(.95*he).toFixed(3)})`,i.beginPath(),i.arc(O,Q,20,0,Math.PI*2),i.stroke(),oe){const me=Math.atan2(W-Q,H-O);i.fillStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.moveTo(O+Math.cos(me)*25,Q+Math.sin(me)*25),i.lineTo(O+Math.cos(me+.35)*18,Q+Math.sin(me+.35)*18),i.lineTo(O+Math.cos(me-.35)*18,Q+Math.sin(me-.35)*18),i.closePath(),i.fill()}i.globalAlpha=1}}}const qb=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,$b=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ua=class ua{constructor(e){this.count=0,this.geometry=new kt,this.capacity=e,this.data=new Float32Array(e*ua.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new kn(this.positions,3).setUsage(wf)),this.geometry.setAttribute("aColor",new kn(this.colors,4).setUsage(wf)),this.geometry.setAttribute("aSize",new kn(this.sizes,1).setUsage(wf)),this.material=new bn({vertexShader:qb,fragmentShader:$b,uniforms:{uScale:{value:600}},blending:Li,depthWrite:!1,transparent:!0}),this.points=new Xx(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*ua.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,l,c,u,p=0){for(let h=0;h<r;h+=1){const g=Math.random()*Math.PI*2,m=Math.random()*2-1,M=Math.sqrt(1-m*m),_=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(g)*M*_,vy:m*_*.6+s*.2,vz:Math.sin(g)*M*_,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=ua.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const p=this.count*s;if(p!==o)for(let h=0;h<s;h+=1)r[o+h]=r[p+h];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};ua.STRIDE=14;let qd=ua;const co=new k;function fi(t,e,n,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;co.copy(e),co[i]=0,co.normalize();const c=.5*a/(a+o),u=1-co.angleTo(t)/l;return Math.sign(co[n])===1?u*c:o/(a+o)+c+c*(1-u)}class xm extends Cs{constructor(e=1,n=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new k,c=new k,u=new k(e,n,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,h=this.attributes.normal.array,g=this.attributes.uv.array,m=p.length/6,M=new k,_=.5/a;for(let f=0,d=0;f<p.length;f+=3,d+=2)switch(l.fromArray(p,f),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),p[f+0]=u.x*Math.sign(l.x)+c.x*s,p[f+1]=u.y*Math.sign(l.y)+c.y*s,p[f+2]=u.z*Math.sign(l.z)+c.z*s,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/m)){case 0:M.set(1,0,0),g[d+0]=fi(M,c,"z","y",s,i),g[d+1]=1-fi(M,c,"y","z",s,n);break;case 1:M.set(-1,0,0),g[d+0]=1-fi(M,c,"z","y",s,i),g[d+1]=1-fi(M,c,"y","z",s,n);break;case 2:M.set(0,1,0),g[d+0]=1-fi(M,c,"x","z",s,e),g[d+1]=fi(M,c,"z","x",s,i);break;case 3:M.set(0,-1,0),g[d+0]=1-fi(M,c,"x","z",s,e),g[d+1]=1-fi(M,c,"z","x",s,i);break;case 4:M.set(0,0,1),g[d+0]=1-fi(M,c,"x","y",s,e),g[d+1]=1-fi(M,c,"y","x",s,n);break;case 5:M.set(0,0,-1),g[d+0]=fi(M,c,"x","y",s,e),g[d+1]=1-fi(M,c,"y","x",s,n);break}}static fromJSON(e){return new xm(e.width,e.height,e.depth,e.segments,e.radius)}}function Wu(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Wg(t,e,n,i){const r=new Float32Array(t*t),s=Wu(i);let a=.5,o=0,l=e;for(let c=0;c<n;c+=1){const u=new Float32Array(l*l);for(let h=0;h<u.length;h+=1)u[h]=s();const p=t/l;for(let h=0;h<t;h+=1){const g=h/p,m=Math.floor(g)%l,M=(m+1)%l;let _=g-Math.floor(g);_=_*_*(3-2*_);for(let f=0;f<t;f+=1){const d=f/p,y=Math.floor(d)%l,S=(y+1)%l;let E=d-Math.floor(d);E=E*E*(3-2*E);const T=u[m*l+y],v=u[m*l+S],x=u[M*l+y],C=u[M*l+S];r[h*t+f]+=a*(T+(v-T)*E+(x-T)*_+(T-v-x+C)*E*_)}}o+=a,a*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=o;return r}function Ma(t,e,n){const i=new cw(t);return e&&(i.wrapS=jo,i.wrapT=jo),n&&(i.colorSpace=ii),i.anisotropy=8,i.needsUpdate=!0,i}function Sa(t){return t.getContext("2d")}function Kb(t){const n=t.canvas2d(128,128),i=Sa(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Ma(n,!1,!0)}function Zb(t,e){const i=Wu(e),r=Wg(512,128,5,e),s=Wg(512,16,3,e+7),a=t.canvas2d(512,512),o=t.canvas2d(512,512),l=t.canvas2d(512,512),c=Sa(a),u=Sa(o),p=Sa(l),h=c.createImageData(512,512),g=u.createImageData(512,512);for(let m=0;m<512*512;m+=1){const M=r[m]*.7+s[m]*.3,_=26+M*46;h.data[m*4]=_*1.08,h.data[m*4+1]=_*.95,h.data[m*4+2]=_*.9,h.data[m*4+3]=255;const f=40+M*200;g.data[m*4]=f,g.data[m*4+1]=f,g.data[m*4+2]=f,g.data[m*4+3]=255}c.putImageData(h,0,0),u.putImageData(g,0,0),p.fillStyle="#000",p.fillRect(0,0,512,512);for(let m=0;m<26;m+=1){let M=i()*512,_=i()*512,f=i()*Math.PI*2;const d=18+Math.floor(i()*30),y=i()<.55;for(let S=0;S<d;S+=1){f+=(i()-.5)*1.1;const E=M+Math.cos(f)*7,T=_+Math.sin(f)*7;for(const v of[-512,0,512])for(const x of[-512,0,512])c.strokeStyle="rgba(8, 6, 6, 0.85)",c.lineWidth=2.2,c.beginPath(),c.moveTo(M+v,_+x),c.lineTo(E+v,T+x),c.stroke(),u.strokeStyle="rgba(0, 0, 0, 0.9)",u.lineWidth=3,u.beginPath(),u.moveTo(M+v,_+x),u.lineTo(E+v,T+x),u.stroke(),y&&(p.strokeStyle=`rgba(255, ${90+Math.floor(i()*60)}, 20, 0.95)`,p.lineWidth=1.6,p.beginPath(),p.moveTo(M+v,_+x),p.lineTo(E+v,T+x),p.stroke());M=(E+512)%512,_=(T+512)%512}}return{map:Ma(a,!0,!0),bump:Ma(o,!0,!1),glow:Ma(l,!0,!0)}}function Jb(t){const n=t.canvas2d(256,256),i=t.canvas2d(256,256),r=Sa(n),s=Sa(i),a=Ma(n,!0,!0),o=Ma(i,!0,!0),l=c=>{const u=Wu(911),p=r.createLinearGradient(0,0,0,256);p.addColorStop(0,"#d9eee6"),p.addColorStop(.55,"#9fcfc2"),p.addColorStop(1,"#5f9c95"),r.fillStyle=p,r.fillRect(0,0,256,256);for(let g=0;g<40;g+=1){r.fillStyle=`rgba(40, 110, 105, ${.08+u()*.12})`;const m=u()*256;r.beginPath(),r.ellipse(m,256*(.55+u()*.45),4+u()*10,10+u()*26,0,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(60, 80, 75, 0.25)",r.lineWidth=.6;for(let g=0;g<70;g+=1){const m=u()*256,M=u()*256;r.beginPath(),r.moveTo(m,M),r.lineTo(m+(u()-.5)*30,M+(u()-.5)*30),r.stroke()}s.fillStyle="#000",s.fillRect(0,0,256,256);const h=Math.floor(c*22);for(let g=0;g<h;g+=1){let m=u()*256,M=u()*256,_=u()*Math.PI*2;const f=4+Math.floor(u()*10*(.5+c));for(let d=0;d<f;d+=1){_+=(u()-.5)*1.4;const y=m+Math.cos(_)*9,S=M+Math.sin(_)*9;r.strokeStyle="rgba(25, 18, 14, 0.95)",r.lineWidth=2,r.beginPath(),r.moveTo(m,M),r.lineTo(y,S),r.stroke(),s.strokeStyle="rgba(255, 120, 30, 1)",s.lineWidth=1.4,s.beginPath(),s.moveTo(m,M),s.lineTo(y,S),s.stroke(),m=y,M=S}}a.needsUpdate=!0,o.needsUpdate=!0};return l(0),{map:a,glow:o,paint:l}}function Qb(t){const e=Jb(t),n=new Jx({map:e.map,emissiveMap:e.glow,emissive:new Fe(1,.5,.2),emissiveIntensity:0,roughness:.25,metalness:0,clearcoat:1,clearcoatRoughness:.08,sheen:.3}),i=new fn({color:13215882,roughness:.8}),r=new fn({color:2367519,roughness:.45,metalness:.6}),s=new un({color:new Fe(.6,2.2,2.6)}),a=new Yn,o=new Yn;a.add(o);const l=new Ze(new xa(.42,.42,8,20),n);l.position.y=.95,l.scale.set(1,1,.9),o.add(l);const c=new Ze(new gs(.43,.05,8,28).rotateX(Math.PI/2),i);c.position.y=.82,o.add(c);const u=new Yn;u.position.y=1.62,o.add(u);const p=new Ze(new ms(.3,24,16),n);p.scale.set(1.08,.88,1),u.add(p);const h=new Ze(new xa(.07,.24,4,12).rotateZ(Math.PI/2),s);h.position.set(0,.02,.27),u.add(h);const g=new Ze(new Vi(.16,.2,.08,16),i);g.position.y=.27,u.add(g);const m=new Ze(new ms(.06,10,8),r);m.position.y=.34,u.add(m);const M=[];for(const b of[-1,1]){const P=new Yn;P.position.set(b*.2,.55,0);const I=new Ze(new Vi(.1,.12,.42,10),n);I.position.y=-.24;const V=new Ze(new Cs(.2,.1,.3),r);V.position.set(0,-.48,.05),P.add(I,V),o.add(P),M.push(P)}const _=[],f=new Yt;for(const b of[-1,1]){const P=new Yn;P.position.set(b*.5,1.18,0);const I=new Ze(new xa(.08,.36,4,10),n);I.position.y=-.24,P.add(I);const V=new Ze(b>0?new gs(.1,.035,6,14,Math.PI*1.4):new ms(.1,10,8),r);V.position.y=-.5,P.add(V),b>0&&(f.position.y=-.55,P.add(f)),o.add(P),_.push(P)}const d=new Ze(new xm(.56,.5,.16,3,.05),r);d.position.set(0,1.05,-.42);const y=new Ze(new gs(.3,.035,6,20,Math.PI).rotateZ(Math.PI),i);y.position.set(0,1.32,-.3),y.rotation.x=-.25,o.add(y);const S=new fn({color:857112,roughness:.2,metalness:.4,emissive:new Fe(.1,.3,.35),emissiveIntensity:.6});for(let b=0;b<12;b+=1){const P=new Ze(new mr(.045,10),S);P.position.set(-.21+b%4*.14,1.2-Math.floor(b/4)*.15,-.505),P.rotation.y=Math.PI,o.add(P)}o.add(d);const E=[],T=new zu(.06,0).scale(1,1.8,1);for(let b=0;b<12;b+=1){const P=new Ze(T,new un({color:new Fe().setHSL([.58,.47,.02,.72][b%4],.85,.6).multiplyScalar(2)}));P.position.set(-.21+b%4*.14,1.2-Math.floor(b/4)*.15,-.52),P.visible=!1,o.add(P),E.push(P)}const v=new Ze(new mr(.6,24).rotateX(-Math.PI/2),new un({color:0,transparent:!0,opacity:t.quality==="low"?.45:.22,depthWrite:!1}));v.position.y=.03,a.add(v);let x=0,C=0;return{group:a,hand:f,update(b,P){const I=Math.round((1-P.health)*10)/10;I!==x&&(x=I,e.paint(x)),n.emissiveIntensity=.4+P.heat*2.2+P.hurt*2,n.color.setRGB(1,1-P.heat*.25,1-P.heat*.4),C+=b*(4+P.speed*10)*(P.airborne?0:1);const V=Math.sin(C)*.7*P.speed;M[0].rotation.x=P.airborne?-.5:V,M[1].rotation.x=P.airborne?.3:-V,_[0].rotation.x=P.grappling?-2.6:-V*.8,_[1].rotation.x=P.grappling?-2.9:V*.8,_[0].rotation.z=P.grappling?.3:-.08,_[1].rotation.z=P.grappling?-.3:.08,o.position.y=P.airborne?0:Math.abs(Math.sin(C))*.06*P.speed,o.rotation.x=P.dashing?.45:P.speed*.12,u.rotation.y=Math.sin(P.time*.7)*.15*(1-P.speed);const D=Math.sin(P.time*1.3)>.985?.15:1;h.scale.y=D,s.color.setRGB(.6+P.heat*2,2.2-P.heat*1.4,2.6-P.heat*2.2);for(let X=0;X<E.length;X+=1)E[X].visible=X<P.carried;v.visible=!P.airborne}}}const jf=new Fe(1838087),xo=1.9;function eh(t,e){return Math.sin(t*1.7+e*2.3)*.5+Math.sin(t*.43-e*3.1)*.35+Math.sin(t*3.9+e*.7)*.15}const jb=`
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,eR=`
uniform float uTime;
uniform vec3 uFog;
uniform float uFogDensity;
varying vec3 vWorld;
varying float vDepth;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vWorld.xz * 0.35;
  // The lava runs down the tube, towards the heart, and churns.
  vec2 flow = vec2(0.0, uTime * 0.18);
  float n = fbm(p + flow + fbm(p * 0.7 - flow * 0.5) * 1.6);
  float crust = smoothstep(0.42, 0.62, n);
  float seam = 1.0 - smoothstep(0.0, 0.08, abs(n - 0.5));
  vec3 hot = vec3(3.2, 1.05, 0.18);
  vec3 warm = vec3(1.4, 0.28, 0.04);
  vec3 dark = vec3(0.09, 0.025, 0.015);
  vec3 col = mix(hot, warm, smoothstep(0.2, 0.45, n));
  col = mix(col, dark, crust);
  col += seam * vec3(2.4, 0.9, 0.2) * crust;
  col *= 0.85 + 0.15 * sin(uTime * 2.0 + vWorld.x * 0.7 + vWorld.z * 0.4);
  float fogAmount = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth * 0.35);
  col = mix(col, uFog * 2.0, fogAmount);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function tR(t,e){const n=Wu(4242);e.background=jf.clone(),e.fog=new om(jf.getHex(),.03);const i=Kb(t),r=Zb(t,17),s=new fn({map:r.map,bumpMap:r.bump,bumpScale:2.2,emissiveMap:r.glow,emissive:new Fe(1,.45,.15),emissiveIntensity:1.3,roughness:.92,metalness:.02,side:Un}),a=new fn({map:r.map,bumpMap:r.bump,bumpScale:1.4,emissiveMap:r.glow,emissive:new Fe(1,.4,.12),emissiveIntensity:.55,roughness:.85,metalness:.04}),o=1.2,l=Math.ceil((Ot+3-En)/o),c=30,u=[],p=[],h=[];for(let L=0;L<=l;L+=1){const pe=En+L*o,ge=Pt(pe),Ne=gt(pe),ee=Tn(pe)+.9,Le=ar(pe);for(let Re=0;Re<=c;Re+=1){const Ge=Re/c,R=-.22+Ge*(Math.PI+.44),w=1+.13*eh(pe*.35,R*2.2)+.05*eh(pe*1.3,R*6);u.push(ge+Math.cos(R)*ee*w,Ne-.9+Math.sin(R)*(Le+.9)*w,-pe),p.push(Ge*6,pe/7)}}for(let L=0;L<l;L+=1)for(let pe=0;pe<c;pe+=1){const ge=L*(c+1)+pe,Ne=ge+c+1;h.push(ge,Ne,ge+1,Ne,Ne+1,ge+1)}const g=new kt;g.setAttribute("position",new ft(u,3)),g.setAttribute("uv",new ft(p,2)),g.setIndex(h),g.computeVertexNormals();const m=new Ze(g,s);e.add(m);const M=.7,_=Math.ceil((Ot+2-En)/M),f=34,d=[],y=[],S=[];for(let L=0;L<=_;L+=1){const pe=En+L*M,ge=Pt(pe),Ne=Tn(pe)+1,ee=gt(pe),Le=_u(pe)!==null;for(let Re=0;Re<=f;Re+=1){const Ge=-Ne+Re/f*Ne*2;let R=ee+.06*eh(pe*.9,Ge*.8);(Le||Yd(pe,Ge))&&(R=ee-Xd-.7),R+=Math.max(0,Math.abs(Ge)-(Ne-1.2))*.6,d.push(ge+Ge,R,-pe),y.push(Ge/5,pe/5)}}for(let L=0;L<_;L+=1)for(let pe=0;pe<f;pe+=1){const ge=L*(f+1)+pe,Ne=ge+f+1;S.push(ge,ge+1,Ne,Ne,ge+1,Ne+1)}const E=new kt;E.setAttribute("position",new ft(d,3)),E.setAttribute("uv",new ft(y,2)),E.setIndex(S),E.computeVertexNormals();const T=new Ze(E,a);e.add(T);const v=[],x=[],C=Math.ceil((Ot+2)/2);for(let L=0;L<=C;L+=1){const pe=L*2,ge=Pt(pe),Ne=Tn(pe)+1.2,ee=gt(pe)-Xd;for(let Le=0;Le<=8;Le+=1)v.push(ge-Ne+Le/8*Ne*2,ee,-pe)}for(let L=0;L<C;L+=1)for(let pe=0;pe<8;pe+=1){const ge=L*9+pe,Ne=ge+9;x.push(ge,ge+1,Ne,Ne,ge+1,Ne+1)}const b=new kt;b.setAttribute("position",new ft(v,3)),b.setIndex(x);const P={uTime:{value:0},uFog:{value:jf.clone()},uFogDensity:{value:.03}},I=new bn({vertexShader:jb,fragmentShader:eR,uniforms:P});e.add(new Ze(b,I));for(const L of _m){const pe=ya(L.s,L.lat),ge=new Vi(L.r,L.r*1.12,L.h+1,9,2),Ne=new Ze(ge,a);Ne.position.set(pe.x,gt(L.s)+L.h-(L.h+1)/2,pe.z),Ne.rotation.y=n()*Math.PI,e.add(Ne)}const V=new il(.35,1,6,1).translate(0,-.5,0),D=Math.round(Ot*(t.quality==="low"?.6:1.2)),X=new Xf(V,s,D),G=new rl(1,0),B=Math.round(Ot*(t.quality==="low"?.34:.68)),Y=new Xf(G,a,B),H=new wt,W=new bs,Z=new pr,fe=new k,Se=new k;for(let L=0;L<D;L+=1){const pe=En+4+n()*(Ot-En-4),ge=(n()-.5)*Tn(pe)*1.5;fe.set(Pt(pe)+ge,gt(pe)+ar(pe)*(.92-Math.pow(Math.abs(ge)/Tn(pe),2)*.35),-pe);const Ne=.8+n()*2.6;Se.set(.6+n()*.8,Ne,.6+n()*.8),W.setFromEuler(Z.set((n()-.5)*.2,n()*6,(n()-.5)*.2)),X.setMatrixAt(L,H.compose(fe,W,Se))}for(let L=0;L<B;L+=1){const pe=En+2+n()*(Ot-En-2),ge=n()<.5?-1:1,Ne=Tn(pe),ee=ge*(Ne-.2+n()*.9),Le=.4+n()*1.1;fe.set(Pt(pe)+ee,gt(pe)+Le*.3,-pe),Se.set(Le,Le*(.6+n()*.5),Le),W.setFromEuler(Z.set(n()*6,n()*6,n()*6)),Y.setMatrixAt(L,H.compose(fe,W,Se))}e.add(X,Y),e.add(new Qx(6965818,2755076,.9));const U=new Ic(16773340,22,16,1.6);e.add(U);const O=new Ze(new mr(9,32),new un({color:new Fe(2.6,2.4,2.1),fog:!1}));O.position.set(Pt(En),gt(En)+4,-En+1.5),O.rotation.y=Math.PI,e.add(O);const Q=new gw(13624063,260,60,.7,.6,1.4);Q.position.set(Pt(En),gt(En)+6,-En),Q.target.position.set(Pt(8),gt(8),-8),e.add(Q,Q.target);const oe=new Ze(new Vi(2.5,6,22,24,1,!0),new un({map:i,color:10467544,transparent:!0,opacity:.12,blending:Li,depthWrite:!1,side:Un,fog:!1}));oe.position.set(Pt(0),gt(0)+4,6),oe.rotation.x=Math.PI/2-.25,e.add(oe);const he=[];for(const L of Vu){const pe=(L.s0+L.s1)/2;he.push(new k(Pt(pe),gt(pe),-pe))}for(const L of vm)for(let pe=L.s0+3;pe<L.s1;pe+=7)he.push(new k(Pt(pe)+L.side*(Tn(pe)-L.width/2),gt(pe),-pe));he.push(new k(Pt(Ot-2),gt(Ot)+2,-Ot+2));const me=[],Xe=t.quality==="low"?3:5;for(let L=0;L<Xe;L+=1){const pe=new Ic(16738844,70,22,1.5);e.add(pe),me.push(pe)}const we=new Ze(new ms(3.2,24,16),new un({color:new Fe(3,.9,.2)}));we.position.set(Pt(Ot),gt(Ot)+3.4,-Ot-1.2),e.add(we);const He=new zu(.32,0).scale(1,2.1,1),ze=[.58,.47,.02,.72],$e=Ib.map(([L,pe,ge],Ne)=>{const ee=ya(L,pe),Le=ze[Ne%ze.length],Re=new Fe().setHSL(Le,.8,.55),Ge=new Jx({color:Re,emissive:Re,emissiveIntensity:.9,roughness:.12,metalness:.1,clearcoat:1,clearcoatRoughness:.05,iridescence:.8,iridescenceIOR:1.6,transparent:!0,opacity:.92}),R=new Yn;for(let $=0;$<3;$+=1){const ue=new Ze(He,Ge);ue.position.set(($-1)*.22,$===1?.12:-.05,$===1?0:.08),ue.rotation.z=($-1)*.42,ue.scale.setScalar($===1?1:.7),R.add(ue)}const w=new Gx(new lm({map:i,color:Re,transparent:!0,opacity:.8,blending:Li,depthWrite:!1}));return w.scale.setScalar(2.4),R.add(w),R.position.set(ee.x,ee.y+ge,ee.z),e.add(R),{x:ee.x,y:ee.y+ge,z:ee.z,taken:!1,group:R,glow:w,hue:Le}}),tt=new gs(xo,.35,8,20).rotateX(Math.PI/2),Je=Nb.map(([L,pe])=>{const ge=ya(L,pe),Ne=new Ze(tt,a);Ne.position.set(ge.x,ge.y+.05,ge.z);const ee=new Ze(new mr(xo-.1,24).rotateX(-Math.PI/2),new un({color:new Fe(.5,1.4,2.2)}));ee.position.set(ge.x,ge.y+.04,ge.z);const Le=new Ze(new Vi(xo*.9,xo*1.2,5,20,1,!0),new un({map:i,color:8377599,transparent:!0,opacity:.22,blending:Li,depthWrite:!1,side:Un}));return Le.position.set(ge.x,ge.y+2.5,ge.z),e.add(Ne,ee,Le),{x:ge.x,y:ge.y,z:ge.z,charge:1,core:ee,mist:Le}}),Qe=[];for(let L=0;L<(t.quality==="low"?2:3);L+=1){const pe=new Ic(7325951,0,9,1.6);e.add(pe),Qe.push(pe)}const lt=Je.map(L=>({d:0,v:L})),Lt=new gs(.55,.11,10,28),at=new fn({color:3814706,roughness:.5,metalness:.8}),It=hy.map(L=>{const pe=new fn({color:9076600,roughness:.35,metalness:.9,emissive:new Fe(.2,.8,1),emissiveIntensity:.2}),ge=new Ze(Lt,pe);ge.position.set(L.x,L.y,L.z);const Ne=gt(L.s)+ar(L.s),ee=Math.max(.5,Ne-L.y-.5),Le=new Ze(new Vi(.06,.06,ee,6),at);return Le.position.set(L.x,L.y+.55+ee/2,L.z),e.add(ge,Le),{anchor:L,ring:ge,material:pe}}),Ct=new Xf(new hm(.12,0),new fn({color:1710626,roughness:.1,metalness:.6}),280);for(let L=0;L<280;L+=1){const ge=gu[L%gu.length]+(n()-.5)*24,Ne=(n()-.5)*Tn(ge)*1.4;if(Yd(ge,Ne)||_u(ge)){Ct.setMatrixAt(L,H.makeScale(0,0,0));continue}fe.set(Pt(ge)+Ne,gt(ge)+.05,-ge),W.setFromEuler(Z.set(n()*6,n()*6,n()*6)),Ct.setMatrixAt(L,H.compose(fe,W,Se.setScalar(.6+n())))}e.add(Ct);const At=he.map(L=>({d:0,p:L}));return{crystals:$e,vents:Je,anchors:It,lamp:U,glow:i,receiveOnly:new Set([m,T]),reset(){for(const L of $e)L.taken=!1,L.group.visible=!0,L.group.scale.setScalar(1);for(const L of Je)L.charge=1},update(L,pe,ge,Ne){P.uTime.value=pe,s.emissiveIntensity=1.1+Ne*.9+Math.sin(pe*.9)*.15;for(const ee of $e)ee.group.visible&&(ee.group.rotation.y=pe*.9+ee.hue*10,ee.group.position.y=ee.y+Math.sin(pe*2+ee.hue*20)*.12,ee.glow.material.opacity=.55+Math.sin(pe*3+ee.hue*9)*.2);for(const ee of Je){ee.charge=Math.min(1,ee.charge+L/45);const Le=.15+ee.charge*.85,Re=ee.mist.material;Re instanceof un&&(Re.opacity=.06+.2*ee.charge+Math.sin(pe*4+ee.x)*.02);const Ge=ee.core.material;Ge instanceof un&&Ge.color.setRGB(.25+.3*Le,.4+1*Le,.5+1.7*Le),ee.mist.rotation.y=pe*.6}for(const ee of It)ee.ring.rotation.y=Math.sin(pe*.7+ee.anchor.s)*.4;for(const ee of At)ee.d=ee.p.distanceToSquared(ge);At.sort((ee,Le)=>ee.d-Le.d);for(let ee=0;ee<me.length;ee+=1){const Le=At[ee].p;me[ee].position.set(Le.x,Le.y+.8,Le.z),me[ee].intensity=70+Math.sin(pe*5+ee*2)*10}for(const ee of lt)ee.d=Math.abs(ee.v.z-ge.z)+Math.abs(ee.v.x-ge.x);lt.sort((ee,Le)=>ee.d-Le.d);for(let ee=0;ee<Qe.length;ee+=1){const Le=lt[ee].v;Qe[ee].position.set(Le.x,Le.y+1.4,Le.z),Qe[ee].intensity=14*(.15+Le.charge*.85)*(.92+Math.sin(pe*3+Le.x)*.08)}we.scale.setScalar(1+Math.sin(pe*1.6)*.05)}}}const Tr=12,nR=.45,fc=6.6,iR=4,Xg=24,th=9.4,Yg=17,rR=.22,sR=2.2,qg=15,aR=1/55,oR=1/45,lR=28,$g=.5,Kg=7,nh=2,Zs=3,cR=2,uR=.35,fR=.6,hR=1,Zg=.02,Jg=.15,dR=.5,pR={keyboard:{primary:"F or click",secondary:"G",jump:"Space",dash:"Shift",use:"E"},touch:{primary:"the Grapple button",secondary:"",jump:"the Jump button",dash:"the Dash button",use:"the Frost button"},gamepad:{primary:"the right trigger",secondary:"the left trigger",jump:"A",dash:"B",use:"X"}};function mR(t){const e=new zx,n=new Xn(62,16/9,.1,400);t.renderer.toneMappingExposure=1.1,t.hud.crosshair(!1);const i=tR(t,e),r=Tb(t,e),s=Cb(t,e),a=new qd(t.quality==="low"?800:2e3);e.add(a.points);const o=new Hb(e,a,i.glow,t.reducedMotion),l=new Gb(e,i.glow,t.reducedMotion),c=new Ic(16777215,0,11,1.8);e.add(c);let u=0;const p=(de,Ve,Ye,rt)=>{c.color.setRGB(de,Ve,Ye),u=Math.max(u,rt*.4*(t.reducedMotion?.5:1))},h=Db(t),g=Qb(t);e.add(g.group);const m=new Float32Array(6),M=new kt;M.setAttribute("position",new kn(m,3));const _=new ow(M,new Wx({color:new Fe(.6,2,2.4)}));_.frustumCulled=!1,_.visible=!1,e.add(_);const f=new k,d=new k,y=new k,S=new k,E=new k,T=new k,v=new qe,x={y:0,lava:!1},C=new k,b=new k,P=new k;let I=null,V=0,D=1,X="descend",G=1,B=1,Y=4.8,H=0,W=0,Z=0,fe=0,Se=1,U=0,O=0,Q=0,oe=0,he=0,me=0,Xe=Ot,we=1/0,He=Math.PI,ze=0,$e=.32,tt=0,Je=!0,Qe=0,lt=0,Lt=1,at=0,It=0;const Ct=new k;let At=0,L=0,pe=0,ge=-1,Ne=!1,ee=-1,Le=!1,Re=!1,Ge=0,R=1,w=0,$=1,ue=5.5,le=.45,_e=!1,xe=!1,ie=0,se=0,ve=0,N="keyboard",ae=!1,ne=0,F=0;const q=new Set,j=de=>pR[N][de],re=(de,Ve,Ye=4.5)=>{q.has(de)||(q.add(de),t.hud.say(Ve,Ye))},Te=de=>`${Math.floor(de/60)}:${String(Math.floor(de%60)).padStart(2,"0")}`,ce=()=>G>1?"bestMolten":"best",Ue=(de,Ve,Ye)=>{const rt=Math.hypot(f.x-de,f.z-Ve)||1;Zf(f.x+(f.x-de)/rt*2.6,f.z+(f.z-Ve)/rt*2.6,f.y,x);const Mt=x.lava?Ye*.15:Ye;d.x=(f.x-de)/rt*Mt,d.z=(f.z-Ve)/rt*Mt,d.y=Math.max(d.y,4),Je=!1},Ke={hurt(de,Ve,Ye,rt,Mt){return Le||At>0||(Mt==="crawler"||Mt==="moth")&&at>0?!1:(Se=Math.max(0,Se-de*B),U=Math.min(1,U+Ve),At=1.1,L=1,Ue(Ye,rt,7),h.play("hurt"),p(3,.6,.15,Mt==="moth"?40:60),Mt==="moth"&&re("moth-hit","A cinder moth burst on you and poured in heat. Cool the shell and they lose you."),t.reducedMotion||(tt=Math.max(tt,.35)),a.burst(f.x,f.y+1,f.z,18,4,.6,.2,1.6,1.8,1.7,-8),!0)},sound(de){h.play(de)},shake(de){t.reducedMotion||(tt=Math.max(tt,de))},shattered(de,Ve){oe+=1,Z+=Math.round(60*G),Lt=Math.min(1,Lt+1),a.burst(de,f.y+.6,Ve,20,3,.8,.2,2.6,1,.3,2),p(3,1.2,.3,50),t.reducedMotion||(tt=Math.max(tt,.18)),re("shattered","Crawler shattered. Dash through them, or freeze them with frost and walk into them.",3.5)},mothDown(de,Ve,Ye){se+=1,Z+=Math.round(30*G),h.play("shatter"),a.burst(de,Ve,Ye,14,3,.6,.18,3,1.4,.4,-2),p(3,1.3,.3,30)}},Ae=()=>{he+=1,Se=Math.max(0,Se-.16*B),U=Math.min(1,U+.35),L=1,_e=!1,h.play("sizzle"),p(3,.9,.1,90),t.reducedMotion||(tt=Math.max(tt,.5)),a.burst(f.x,f.y+.3,f.z,60,6,1,.35,3,1.2,.2,-4),f.copy(y),d.set(0,0,0),Je=!0,At=1.2,I=null,t.hud.say(Se>0?"Lava. The glaze boiled. Jump the short breaks; grapple the wide ones.":"Lava.",4)},nt=()=>{let de=null,Ve=qg;for(const Ye of hy){const rt=Math.hypot(Ye.x-f.x,Ye.y-(f.y+1.2),Ye.z-f.z);rt<Ve&&(Ve=rt,de=Ye)}return de},ut=de=>{const Ye=-f.z<de.s?de.gap.s1+2.6:de.gap.s0-2.6;C.copy(f),P.set(Pt(Ye),gt(Ye),-Ye),E.set(de.x,de.y-2.1,de.z),b.copy(E).multiplyScalar(2).addScaledVector(C,-.5).addScaledVector(P,-.5),D=er.clamp(C.distanceTo(P)/13,.8,1.5),V=0,I=de,at=0,h.play("grapple"),p(.6,2,2.6,35),a.burst(de.x,de.y,de.z,16,3,.5,.15,.8,2,2.6,-4)},$t=()=>{R-=1,U=Math.max(0,U-uR),l.burst(f.x,f.y,f.z);const de=o.freeze(f.x,f.y+.6,f.z,fs,ue,Ke);h.play("frost"),p(.7,1.8,3,110),t.reducedMotion||(tt=Math.max(tt,.2));for(let Ye=0;Ye<70;Ye+=1){const rt=Ye/70*Math.PI*2,Mt=7+Math.random()*3;a.emit({x:f.x,y:f.y+.4,z:f.z,vx:Math.cos(rt)*Mt,vy:.6+Math.random(),vz:Math.sin(rt)*Mt,life:.7,size:.22,r:.8,g:1.8,b:2.6,drag:2.2})}let Ve=!1;for(let Ye=0;Ye<12&&!Ve;Ye+=1){const rt=Ye/12*Math.PI*2;Zf(f.x+Math.cos(rt)*fs*.7,f.z+Math.sin(rt)*fs*.7,f.y+5,x),Ve=x.lava}Ve?re("crust","The lava crusted over. Cross before it melts: it holds about six seconds."):de>0?re("froze","Frozen solid. Walk into a frozen crawler to shatter it."):re("frost-cool","Frost cools the shell at once. Save it for lava or a swarm.")},_n=de=>{const Ve=i.crystals[de];Ve.taken=!0,Ve.group.visible=!1,Q+=1;const Ye=(X==="escape"?160:100)*(xe?1.5:1);Z+=Math.round(Ye*G);const rt=xe&&Se<1;xe&&(Se=Math.min(1,Se+Jg)),U=Math.max(0,U-.1),h.play("crystal");const Mt=new Fe().setHSL(Ve.hue,.8,.6);if(a.burst(Ve.x,Ve.y,Ve.z,50,5,.9,.25,Mt.r*2.5,Mt.g*2.5,Mt.b*2.5,1),p(Mt.r*2.5,Mt.g*2.5,Mt.b*2.5,70),rt&&(h.play("glow"),a.burst(f.x,f.y+1,f.z,30,2,.8,.2,3,1.6,.6,2)),X==="escape"){t.hud.say(rt?"A spare crystal, fired into the shell. Keep climbing!":"A spare crystal. Keep climbing!",2);return}rt&&re("mend","Fired glaze: a crystal taken while the shell glows mends it.",3.5),O+=1,O>=Tr?(X="escape",Xe=-f.z,o.collapse(Math.min(Ot,Xe+32),Y),h.play("collapse"),t.reducedMotion||(tt=Math.max(tt,.8)),t.hud.say("Twelve crystals. The roof is falling: run for the mouth! Cold air leaks through the cracks.",6)):O===1?t.hud.say(`Glaze crystal. ${Tr-1} more. Each one cools the shell a little.`,4):O===3?t.hud.say("Three. Crystals hold heat: the more you carry, the faster the shell heats.",4.5):O===10?t.hud.say("Ten. Two more, then the long climb back.",3.5):t.hud.say(`${O} of ${Tr} crystals.`,2.2)},Gn=(de,Ve,Ye)=>{Le=!0,_.visible=!1,t.store.set(ce(),Math.max(Math.floor(Z),Number(t.store.get(ce()))||0)),t.end({won:de,title:Ye,reason:Ve,results:[{label:"Time",value:Te(H)},{label:"Crystals",value:`${O} of ${Tr}${Q>O?` (+${Q-O})`:""}`},{label:"Deepest",value:`${Math.round(me)} m`},{label:"Crawlers shattered",value:String(oe)},{label:"Moths burst",value:String(se)},{label:"Lava burns",value:String(he)}]})},Vn=(de,Ve)=>{E.set(f.x,f.y+1.4,f.z),Ve?S.copy(E):S.lerp(E,1-Math.exp(-de*10));const Ye=6.4,rt=Math.cos($e)*Ye;n.position.set(S.x+Math.sin(ze)*rt,S.y+Math.sin($e)*Ye,S.z+Math.cos(ze)*rt);const Mt=er.clamp(-n.position.z,-14,Ot-.8);n.position.z=-Mt;const Ni=Pt(Mt),A=Tn(Mt)-.4;n.position.x=er.clamp(n.position.x,Ni-A,Ni+A),n.position.y=er.clamp(n.position.y,gt(Mt)+.5,gt(Mt)+ar(Mt)-.8),tt>.001&&(n.position.x+=(Math.random()-.5)*tt,n.position.y+=(Math.random()-.5)*tt,tt*=Math.max(0,1-de*6)),n.lookAt(S.x,S.y+.4,S.z)},an=(de,Ve)=>{if(W+=de,g.group.position.copy(f),g.group.rotation.y=He,g.update(de,{time:W,speed:Ve,airborne:!Je,grappling:I!==null,dashing:at>0,heat:U,health:Se,hurt:L,carried:O}),g.group.visible=!(At>0&&!Le&&!t.reducedMotion&&Math.floor(W*14)%2===0&&I===null),g.group.updateMatrixWorld(!0),i.lamp.position.set(f.x+Math.sin(He)*.8,f.y+2.2,f.z+Math.cos(He)*.8),i.update(de,W,S,U),c.position.set(f.x,f.y+1.6,f.z),c.intensity=u,u*=Math.exp(-de*7),l.update(de,W),r.follow(S),r.light.intensity=1.15+U*.35+Math.sin(W*.8)*(t.reducedMotion?0:.08),Math.random()<de*(t.quality==="low"?1.5:3.5)){const Ye=-f.z+(Math.random()-.3)*20;if(Ye>4&&Ye<Ot){const rt=(Math.random()-.5)*Tn(Ye)*1.2;a.emit({x:Pt(Ye)+rt,y:gt(Ye)+ar(Ye)*.86,z:-Ye,vx:0,vy:-.5,vz:0,life:1.6,size:.12,r:3,g:1.2,b:.3,lift:-9,drag:.1})}}if(Math.random()<de*14){const Ye=Math.random()*Math.PI*2,rt=2+Math.random()*12,Mt=f.x+Math.cos(Ye)*rt,Ni=f.z+Math.sin(Ye)*rt;a.emit({x:Mt,y:gt(-Ni)-.6,z:Ni,vx:(Math.random()-.5)*.5,vy:1+Math.random(),vz:-.3,life:3,size:.07,r:3,g:1.1,b:.3,lift:.3,drag:.2})}U>.6&&Math.random()<de*12*U&&a.emit({x:f.x+(Math.random()-.5)*.6,y:f.y+1.4,z:f.z+(Math.random()-.5)*.6,vx:0,vy:1.2,vz:0,life:1,size:.22,r:.5,g:.45,b:.42,lift:.5,drag:.6});for(const Ye of i.vents)Ye.charge<.1||Math.abs(Ye.z-f.z)>40||Math.random()<de*10*Ye.charge&&a.emit({x:Ye.x+(Math.random()-.5)*2.4,y:Ye.y+.2,z:Ye.z+(Math.random()-.5)*2.4,vx:0,vy:1.5+Math.random(),vz:0,life:2,size:.3,r:.5,g:1.1,b:1.6,lift:.4,drag:.4});t.renderer.getDrawingBufferSize(v),a.update(de,v.y,n.fov),s.update(W,n.position,v.y,n.fov,X==="escape"&&!Le?Math.max(.35,1-we/50):0)},Pn=()=>{let de=0;const Ve=-f.z;for(const Ye of Vu){const rt=Math.max(0,Math.max(Ye.s0-Ve,Ve-Ye.s1));de=Math.max(de,1-rt/14)}return Math.max(0,de)};let Et=null;const Bt=new qe;let jn="",jr=1,Ii=null,Ps=0;const dl=de=>{if(t.quality==="low"){de.render(e,n);return}de.getDrawingBufferSize(Bt);const Ve=de.getPixelRatio();if(Et&&Ve!==jr){for(const rt of Et.passes)rt.dispose();Et.dispose(),Et=null,Ii=null,jn=""}if(!Et){jr=Ve;const rt=new zn(Bt.x,Bt.y,{type:On,samples:t.quality==="high"?4:0});Et=new yb(de,rt),Et.addPass(new Mb(e,n)),Et.addPass(new Ua(new qe(Bt.x/2,Bt.y/2),.65,.6,.95)),Et.addPass(new wb),Ii=new fy(Pb),Et.addPass(Ii)}if(Ii){const rt=Ii.uniforms;rt.uTime.value=t.reducedMotion?0:W,rt.uHeat.value=Le?0:U,rt.uHurt.value=t.reducedMotion?0:L,Ps+=((ae?1:0)-Ps)*.08,rt.uCold.value=Ps,rt.uHaze.value=t.reducedMotion?0:1}const Ye=`${Bt.x}x${Bt.y}`;Ye!==jn&&(jn=Ye,Et.setSize(Bt.x/jr,Bt.y/jr)),Et.render()},vr=()=>{f.set(Pt(nh),gt(nh),-nh),y.copy(f),d.set(0,0,0)},Xu={scene:e,camera:n,render:dl,start(de){const Ve=de.difficulty==="molten";G=Ve?1.25:1,$=Ve?0:1,ue=Ve?4:5.5,le=Ve?.34:.45,B=Ve?1.3:1,Y=Ve?5.4:4.8,X="descend",vr(),i.reset(),o.reset(),l.reset(),a.clear(),ae=!1,ne=0,F=0,R=$,w=0,_e=!1,xe=!1,ie=0,se=0,ve=0,q.clear(),u=0,He=Math.PI,ze=0,$e=.32,H=0,Z=0,fe=0,Se=1,U=0,O=0,Q=0,oe=0,he=0,me=0,we=1/0,Xe=Ot,Je=!0,Qe=0,lt=0,Lt=1,at=0,It=0,At=0,L=0,pe=0,ge=-1,Ne=!1,ee=-1,I=null,_.visible=!1,Le=!1,Re=!0,Vn(0,!0),t.hud.say(Ve?"Molten: the heat climbs faster, hits land harder and you start with no frost.":"Head down the tube. Twelve glaze crystals, then back up.",5)},update(de,Ve){if(Le)return;H+=de,N=Ve.device,ve=Math.max(0,ve-de),At=Math.max(0,At-de),L=Math.max(0,L-de*2.5),ze-=Ve.look.x,$e=er.clamp($e-Ve.look.y,-.25,1.2);const Ye=-Math.sin(ze),rt=-Math.cos(ze),Mt=Math.cos(ze),Ni=-Math.sin(ze);let A=Mt*Ve.move.x+Ye*Ve.move.y,z=Ni*Ve.move.x+rt*Ve.move.y;const te=Math.hypot(A,z);te>1&&(A/=te,z/=te);const K=I?null:nt();for(const Ee of i.anchors)Ee.material.emissiveIntensity=Ee.anchor===K?1.6+Math.sin(W*8)*.4:.2;Ve.pressed("primary")&&(K&&!I?ut(K):I||(h.play("empty"),a.burst(f.x,f.y+1.4,f.z,6,2,.3,.1,.6,1.6,2,0),ve<=0&&(ve=4,t.hud.say("No ring in reach. Rings hang over the wide lava breaks.",2.5)))),Ve.pressed("use")&&(R>=1?$t():(h.play("empty"),ve<=0&&(ve=4,t.hud.say("No frost bottled. Stand in a vent until the shell is cool, then stay.",3)))),Lt<1&&(It+=de,It>=(xe?hR:sR)&&(It=0,Lt=1)),Ve.pressed("dash")&&Lt>0&&at<=0&&!I&&(Lt=0,at=rR,te>.2?Ct.set(A,0,z).normalize():Ct.set(Math.sin(He),0,Math.cos(He)),d.y=Math.max(d.y,1.5),h.play("dash"),p(.6,1.8,2.2,30));const J=Je;if(I){V=Math.min(1,V+de/D);const Ee=V,ot=(1-Ee)*(1-Ee),Ce=2*(1-Ee)*Ee,Zt=Ee*Ee,dt=C.x*ot+b.x*Ce+P.x*Zt,Ui=C.y*ot+b.y*Ce+P.y*Zt,en=C.z*ot+b.z*Ce+P.z*Zt;d.set((dt-f.x)/Math.max(de,.001),(Ui-f.y)/Math.max(de,.001),(en-f.z)/Math.max(de,.001)),f.set(dt,Ui,en),Je=!1,V>=1&&(I=null,d.multiplyScalar(.4),d.y=Math.max(0,d.y),h.play("release"))}else{if(at>0){at-=de,d.x=Ct.x*Yg,d.z=Ct.z*Yg;for(let Ee=0;Ee<3;Ee+=1)a.emit({x:f.x+(Math.random()-.5)*.5,y:f.y+.4+Math.random(),z:f.z+(Math.random()-.5)*.5,vx:0,vy:.2,vz:0,life:.4,size:.25,r:.6,g:1.8,b:2.2})}else{const Ee=Math.min(1,de*(Je?12:iR));d.x+=(A*fc-d.x)*Ee,d.z+=(z*fc-d.z)*Ee}Qe=Je?.12:Math.max(0,Qe-de),Ve.pressed("jump")&&(Je||Qe>0)&&(d.y=th,Je=!1,Qe=0,h.play("jump"),a.burst(f.x,f.y+.1,f.z,10,2.2,.4,.18,.55,.45,.4,-2)),d.y-=Xg*de*(at>0?.3:1),f.x+=d.x*de,f.z+=d.z*de,f.y+=d.y*de}kb(f,nR),Zf(f.x,f.z,f.y,x),_e=!1,x.lava&&l.holds(f.x,f.z)&&(x.lava=!1,x.y=l.height(-f.z),_e=f.y-x.y<.6,_e&&l.melting(f.x,f.z)&&(t.hud.say("The crust is melting. Get off it!",2),h.play("thaw"))),I||(x.lava?(Je=!1,f.y<=x.y+.1&&Ae()):f.y<=x.y||J&&d.y<=0&&f.y-x.y<.45?(!J&&lt>.25&&(h.play("land"),a.burst(f.x,x.y+.1,f.z,10,2,.4,.2,.5,.4,.35)),f.y=x.y,d.y=0,Je=!0):Je=!1),lt=Je?0:lt+de,Je&&!x.lava&&!_e&&!_u(-f.z)&&y.copy(f);const ye=-f.z;me=Math.max(me,ye);const Oe=Math.hypot(d.x,d.z);if(Je&&!I&&Oe>1?(ne+=Oe*de,ne>1.3&&(ne=0,h.play("step"),t.quality!=="low"&&a.burst(f.x,f.y+.05,f.z,3,.8,.4,.14,.42,.34,.3,-1))):Je||(ne=1),Oe>.5){let Ee=Math.atan2(d.x,d.z)-He;for(;Ee>Math.PI;)Ee-=Math.PI*2;for(;Ee<-Math.PI;)Ee+=Math.PI*2;He+=Ee*Math.min(1,de*12)}const be=er.clamp(ye/Ot,0,1),De=X==="escape"?dR:1;U+=de*(aR+be*oR)*G*(1+Zg*O)*De,ge=-1;for(let Ee=0;Ee<i.vents.length;Ee+=1){const ot=i.vents[Ee];Math.hypot(ot.x-f.x,ot.z-f.z)<xo&&Math.abs(f.y-ot.y)<1.5&&(ge=Ee)}let We=!1;if(ge>=0){const Ee=i.vents[ge];Ee.charge>.02&&U>.02?(We=!0,U=Math.max(0,U-de*$g),Ee.charge=Math.max(0,Ee.charge-de/Kg),U<=.02&&R<Zs&&re("bottle","Cool. Stay in the vent to bottle its cold air as frost.",3.5)):Ee.charge>.02&&R<Zs&&(We=!0,w+=de/cR,U=Math.max(0,U-de*$g),Ee.charge=Math.max(0,Ee.charge-de/Kg),Math.random()<de*30&&a.emit({x:Ee.x+(Math.random()-.5)*3,y:Ee.y+.3,z:Ee.z+(Math.random()-.5)*3,vx:(f.x-Ee.x)*1.5,vy:1.6,vz:(f.z-Ee.z)*1.5,life:.6,size:.18,r:.8,g:1.8,b:2.6,drag:1}),w>=1&&(w=0,R+=1,h.play("bottle"),p(.7,1.8,3,60),q.has("frost")?t.hud.say(`Frost ${R} of ${Zs}.`,1.6):re("frost",`Frost bottled. ${j("use")} lets it out: it freezes lava, crawlers and moths around you.`,5.5)),Ee.charge<=.02&&ee!==ge&&(ee=ge,t.hud.say("This vent has run dry. It will breathe again in time.",3.5)))}U>.75&&!Ne&&(Ne=!0,t.hud.say(R>=1?`The shell is overheating. Find a blue vent, or let out frost with ${j("use")}.`:"The shell is overheating. Find a cold vent, the blue glow.",4));const it=U>=fR;it&&!xe&&(h.play("glow"),p(3,1.2,.3,50),re("glow","Your shell glows: faster dash, and crystals mend it and score more. Moths can see you.",5)),xe=it,U<.5&&(Ne=!1),U>=1&&(U=1,Se=Math.max(0,Se-de/lR*G),pe-=de,pe<=0&&(pe=.7,h.play("crack"),L=Math.max(L,.35))),F=0;for(let Ee=0;Ee<i.crystals.length;Ee+=1){const ot=i.crystals[Ee];if(ot.taken)continue;const Ce=Math.hypot(ot.x-f.x,ot.y-(f.y+.9),ot.z-f.z);Ce<1.6?_n(Ee):F=Math.max(F,1-Ce/14)}if(ae=We,o.update(de,W,f.x,f.y,f.z,at>0,G,Ke),o.updateMoths(de,W,f.x,f.y,f.z,U,le,at>0,G,Ke)>0&&re("hunt",`Cinder moths are hunting your hot shell. Dash through them (${j("dash")}) or cool down.`),X==="descend"){const Ee=zb(ye);Ee>ie&&(ie=Ee,t.hud.say(vu[Ee].line,4),h.play("zone")),ye>17&&re("vent","A blue vent: stand in it to cool the shell.",3.5),ye>31&&re("jump",`A lava break. Jump it with ${j("jump")}.`,3.5),ye>56&&re("crawler",`A slag crawler. Dash through it with ${j("dash")}.`,3.5),ye>65&&re("grapple",`A wide break. Grapple the lit ring with ${j("primary")}.`,4),ye>128&&re("moths","Cinder moths under the roof. They hunt any shell hotter than half.",4)}we=o.updateCollapse(de,W,f.x,f.y,f.z,n,Ke),X==="escape"&&we<30&&!t.reducedMotion&&(tt=Math.max(tt,.06*(1-we/30)));let ke=O/Tr*.7;X==="escape"&&(ke=.7+er.clamp(1-Math.max(0,ye-Ks)/Math.max(1,Xe-Ks),0,1)*.29),fe=Math.max(fe,ke),Vn(de,!1),an(de,Math.min(1,Oe/fc)),I?(g.hand.getWorldPosition(T),m[0]=T.x,m[1]=T.y,m[2]=T.z,m[3]=I.x,m[4]=I.y,m[5]=I.z,M.getAttribute("position").needsUpdate=!0,_.visible=!0):_.visible=!1,Ge=Pn(),h.update(de,{heat:U,lava:Ge,venting:We,collapse:X==="escape"?er.clamp(1-we/60,.25,1):0,depth:be,crystal:F,health:Se,playing:!0});const je=t.hud;X==="descend"?je.objective(`Find glaze crystals: ${O} of ${Tr}`):je.objective("Outrun the collapse to the mouth"),je.meter("shell","Shell",Se),je.meter("heat",xe?"Heat: glowing":"Heat",U),je.meter("frost",`Frost ${R}/${Zs}`,Math.min(1,(R+w)/Zs)),je.counter("crystals","Crystals",`${O} / ${Tr}`),je.counter("depth",X==="escape"?"Roof behind":vu[ie].name,X==="escape"?`${Math.max(0,Math.round(we))} m`:`${Math.round(Math.max(0,ye))} m`),je.counter("score","Score",String(Math.floor(Z)));const Nt=[];if(X==="descend"){const Ee=i.crystals.filter(ot=>!ot.taken).sort((ot,Ce)=>Math.hypot(ot.x-f.x,ot.z-f.z)-Math.hypot(Ce.x-f.x,Ce.z-f.z));for(let ot=0;ot<Math.min(3,Ee.length);ot+=1)Nt.push({x:Ee[ot].x,y:Ee[ot].y+.9,z:Ee[ot].z,color:"rgba(120, 220, 230, 0.95)"})}else Nt.push({x:Pt(Ks),y:gt(Ks)+3,z:-Ks,color:"rgba(235, 240, 255, 0.95)",urgent:!0});if(U>.6){let Ee=-1,ot=1/0;if(i.vents.forEach((Ce,Zt)=>{const dt=Math.hypot(Ce.x-f.x,Ce.z-f.z);Ce.charge>.2&&dt<ot&&(ot=dt,Ee=Zt)}),Ee>=0){const Ce=i.vents[Ee];Nt.push({x:Ce.x,y:Ce.y+1.5,z:Ce.z,color:"rgba(110, 190, 255, 0.95)",urgent:U>.85})}}const bt=K?{x:K.x,y:K.y,z:K.z}:null;if(Yb(je.canvas,je.layout(),{camera:n,markers:Nt,playerX:f.x,playerY:f.y,playerZ:f.z,health:Math.min(Se,1.05-U*.6),hurt:L,anchor:bt,reducedMotion:t.reducedMotion,time:W}),K&&!I){const Ee=Ve.device==="touch"?"Tap Grapple":Ve.device==="gamepad"?"Right trigger":"F or click";je.counter("grapple","Ring in reach",Ee)}else je.counter("grapple","Ring in reach",null);if(X==="escape"&&ye<Ks){fe=1,Z+=Math.round((500+Se*400+Math.max(0,600-H)*2)*G),h.play("win"),Gn(!0,`Back into daylight with ${O} glaze crystals as the tube sealed itself behind you.`,"Out of the kiln");return}if(X==="escape"&&we<=0){Se=0,h.play("lose"),Gn(!1,"The roof came down on you with the crystals still on your back.","Buried in the deep");return}Se<=0&&(h.play("lose"),Gn(!1,U>=1?"The heat cracked your shell through. Cold vents keep it whole.":"Your shell shattered before you made it out.","Shell shattered"))},idle(de){(!Re||!Le)&&(ze+=de*.08),L=Math.max(0,L-de*2.5),at=0,_.visible=!1,Vn(de,!1),an(de,0),ae=!1,h.update(de,{heat:0,lava:Pn(),venting:!1,collapse:0,depth:0,crystal:0,health:1,playing:!1}),Xb(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(Z)),progress:fe,health:Se,stats:{moveSpeed:fc,jumpHeight:Math.round(th*th/(2*Xg)*100)/100,dashCharges:1,grappleRange:qg,crystalCapacity:Tr,crystalsCarried:O,glowMend:Jg,heat:Math.round(U*100),hitDamage:Math.round(16*B),frostCharges:R,frostCapacity:Zs,frostReach:fs,heatRatePerCrystal:Zg}}}};return Ab(e,i.receiveOnly),vr(),ze=.6,Vn(0,!0),Xu}const gR={title:"KILN DEEP",tagline:"Twelve crystals down. One way up.",briefing:"You are a ceramic robot deep in a cooling volcano, and the heat is cracking your shell. Gather twelve glaze crystals, cool off at the blue vents and grapple over the lava. Then outrun the collapsing roof back to daylight.",theme:{accent:"#ff8a3d",ink:"#f6ece4",surface:"#160b07"},actions:{primary:"Grapple",jump:"Jump",dash:"Dash",use:"Frost"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"cooling",label:"Cooling"},{id:"molten",label:"Molten"}]}],setup:mR},vR=["primary","secondary","jump","dash","use"],Qg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],jg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},_R={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ih=56,xR=.16;class yR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,ih);this.stickVector={x:s/o*(l/ih),y:-a/o*(l/ih)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,g;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const m of n)hc[m]&&o.add(hc[m]);for(const m of this.tapped)hc[m]&&o.add(hc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const M=E=>Math.abs(m.axes[E]??0)>xR?m.axes[E]:0,_=M(0),f=M(1),d=M(2),y=M(3);let S=_!==0||f!==0||d!==0||y!==0;i+=_,r-=f,s+=d*2.6*e,a-=y*1.8*e;for(const[E,T]of Object.entries(_R))(h=m.buttons[Number(E)])!=null&&h.pressed&&(o.add(T),S=!0);(g=m.buttons[9])!=null&&g.pressed&&(c=!0),S&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:a*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const MR=[],rh={items:MR},ev=rh==null?void 0:rh.items,ym=(Array.isArray(ev)?ev:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),SR=new Set(ym.map(t=>t.id)),tv=ym.some(t=>t.kind==="coin"),dc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},wR={low:1,medium:1.5,high:2},ER={low:1e6,medium:16e5,high:16e5},$d=new Set,Dn=t=>(t&&$d.size<4e3&&$d.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...$d],writable:!1,configurable:!1});function Pe(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function TR(t,e){var ne;await Fy();let n={...dc},i={},r=0;try{const F=JSON.parse(xn.loadSaved()||"{}");if(F&&typeof F=="object"){const q=F.settings||{};n={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):dc.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):dc.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:dc.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>xn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=Pe("canvas",{id:"toki-view",tabindex:0}),u=Pe("canvas",{id:"toki-hud-canvas"}),p=Pe("div",{class:"toki-objective"}),h=Pe("div",{class:"toki-meters"}),g=Pe("div",{class:"toki-counters"}),m=Pe("div",{class:"toki-say",role:"status"}),M=Pe("div",{class:"toki-crosshair",hidden:!0}),_=Pe("div",{class:"toki-say-room"},[m]),f=Pe("div",{id:"toki-hud"},[p,h,g,_,M]),d=Pe("div",{class:"toki-safe"}),y=Pe("div",{class:"toki-stick",hidden:!0},[Pe("div",{class:"toki-knob"})]),S=Pe("div",{class:"toki-touch-buttons",hidden:!0}),E=Pe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ct()}),T=Pe("div",{id:"toki-screen",hidden:!0}),v=Pe("div",{id:"toki-shell"},[c,u,f,y,S,E,T,d]);v.style.setProperty("--accent",t.theme.accent),v.style.setProperty("--ink",t.theme.ink),v.style.setProperty("--surface",t.theme.surface),e.replaceChildren(v),document.title=t.title;const x=new mb({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=n.quality!=="low",x.shadowMap.type=_x,x.toneMapping=Fu,x.info.autoReset=!1;let C=1,b=0,P=!1;const I=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(ER[n.quality]/F),j=Math.min(window.devicePixelRatio||1,wR[n.quality],q)*C;Math.abs(j-x.getPixelRatio())>.01&&x.setPixelRatio(j)};I();const V=new AudioContext,D=V.createGain(),X=V.createAnalyser();X.fftSize=512,D.gain.value=n.volume,D.connect(X),X.connect(V.destination);const G=new Float32Array(X.fftSize);let B=0;const Y=new Map,H=new Map;let W=0,Z=null,fe=!1;const Se=[],U=()=>{const F=v.getBoundingClientRect(),q=e.clientWidth||1,j=e.clientHeight||1,re=Bt=>{const jn=Bt.getBoundingClientRect();return jn.width<1||jn.height<1?null:Object.freeze({left:Math.floor(jn.left-F.left),top:Math.floor(jn.top-F.top),right:Math.ceil(jn.right-F.left),bottom:Math.ceil(jn.bottom-F.top)})},Te=window.getComputedStyle(d),ce=Bt=>Math.max(0,Math.round(parseFloat(Bt)||0)),Ue=Object.freeze({top:ce(Te.paddingTop),right:ce(Te.paddingRight),bottom:ce(Te.paddingBottom),left:ce(Te.paddingLeft)}),Ke=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Ae=re(p),nt=re(h),ut=re(g),$t=re(_),_n=re(S),Gn=re(E);let Vn=Ue.left,an=Ue.top,Pn=q-Ue.right,Et=j-Ue.bottom;for(const Bt of[Ae,Gn,ut,nt,$t])Bt&&(Bt.top+Bt.bottom<j?an=Math.max(an,Bt.bottom):Et=Math.min(Et,Bt.top));return _n&&_n.top<Et&&_n.bottom>an&&((_n.left-Vn)*(Et-an)>=(Pn-Vn)*(_n.top-an)?Pn=Math.min(Pn,_n.left):Et=_n.top),Pn=Math.max(Vn,Pn),Et=Math.max(an,Et),Object.freeze({width:q,height:j,shape:Ke==="upright"||Ke==="short"?Ke:"wide",touch:!E.hidden,inset:Ue,objective:Ae,meters:nt,counters:ut,say:$t,actions:_n,pause:Gn,free:Object.freeze({left:Vn,top:an,right:Pn,bottom:Et})})},O={layout(){return Z??(Z=U())},onLayout(F){typeof F=="function"&&Se.length<8&&Se.push(F)},objective(F){p.textContent!==F&&(Z=null),p.textContent=Dn(F),p.hidden=!F},meter(F,q,j){let re=Y.get(F);if(j===null){re==null||re.row.remove(),Y.delete(F),Z=null;return}if(!re){Z=null;const Te=Pe("div",{class:"toki-meter-fill"}),ce=Pe("div",{class:"toki-meter"},[Pe("span",{text:Dn(q)}),Pe("div",{class:"toki-meter-track"},[Te])]);h.append(ce),re={row:ce,fill:Te},Y.set(F,re)}re.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(F,q,j){let re=H.get(F);if(j===null){re==null||re.row.remove(),H.delete(F),Z=null;return}if(!re){Z=null;const Te=Pe("strong"),ce=Pe("div",{class:"toki-counter"},[Pe("span",{text:Dn(q)}),Te]);g.append(ce),re={row:ce,value:Te},H.set(F,re)}re.value.textContent!==j&&((re.value.textContent||"").length!==j.length&&(Z=null),re.value.textContent=Dn(j))},say(F,q=4){m.textContent=Dn(F),m.hidden=!F,Z=null,window.clearTimeout(W),F&&(W=window.setTimeout(()=>{m.hidden=!0,Z=null},q*1e3))},crosshair(F){M.hidden=!F},canvas:u},Q=()=>{var F;O.objective("");for(const q of[...Y.keys()])O.meter(q,"",null);for(const q of[...H.keys()])O.counter(q,"",null);O.say(""),O.crosshair(!1),(F=u.getContext("2d"))==null||F.clearRect(0,0,u.width,u.height)};let oe=o?"preview":"title",he=!1,me={title:"",reason:"",results:[],newBest:!1};const Xe=(F,q)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,q):"",we={renderer:x,audio:{ctx:V,out:D},hud:O,owns:F=>SR.has(F)&&xn.owns(F),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(F,q){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(F))),j.height=Math.max(1,Math.min(4096,Math.floor(q))),j},end(F){if(oe!=="playing")return;oe="ended",he=!!(F!=null&&F.won),ze.releaseAll(),Je();const q=Math.max(0,Math.floor(Qe.snapshot().score||0)),j=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(Te=>({label:Xe(Te==null?void 0:Te.label,24),value:Xe(Te==null?void 0:Te.value,24)})).filter(Te=>Te.label&&Te.value),re=q>r;re&&(r=q,s()),me={title:Xe(F==null?void 0:F.title,40),reason:Xe(F==null?void 0:F.reason,160),results:j,newBest:re},xn.gameOver(q,he),ue("ended")},store:{get:F=>i[F],set(F,q){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof q=="string"?q.slice(0,120):q,s())}}};if(o){const F=(a.get("preview")||"").split(",").filter(Boolean);xn.setOwnedForPreview(F),f.hidden=!0;const q=new zx;q.background=new Fe(1645345),q.add(new Qx(14673663,2105898,1.1));const j=new Gd(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,q.add(j);const re=new Gd(10467327,1.2);re.position.set(-4,2,-3),q.add(re);const Te=new Ze(new mr(1.6,48),new fn({color:2369070,roughness:.9}));Te.rotation.x=-Math.PI/2,Te.receiveShadow=!0,q.add(Te);const ce=t.preview?t.preview(we,F):new Yn,Ue=new Jr().setFromObject(ce),Ke=Ue.getSize(new k),Ae=Ue.getCenter(new k),nt=1.5/Math.max(Ke.x,Ke.y,Ke.z,.001),ut=new Yn;ce.position.sub(Ae),ut.add(ce),ut.scale.setScalar(nt),ut.position.y=Ke.y*nt/2+.02,q.add(ut);const $t=new Xn(38,1,.1,50);$t.position.set(2.1,1.5,2.6),$t.lookAt(0,.7,0);const _n=()=>{const an=e.clientWidth||1,Pn=e.clientHeight||1;x.setSize(an,Pn,!1),$t.aspect=an/Pn,$t.updateProjectionMatrix()};new ResizeObserver(_n).observe(e),_n();let Gn=0;const Vn=an=>{l||(ut.rotation.y=an*6e-4),x.info.reset(),x.render(q,$t),Gn+=1,xn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Gn,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,audioPeak:0,camera:[$t.position.x,$t.position.y,$t.position.z],yaw:0,pitch:0,device:"keyboard"}),Gn===3&&xn.ready(),window.requestAnimationFrame(Vn)};window.requestAnimationFrame(Vn);return}const He=vR.filter(F=>typeof t.actions[F]=="string"),ze=new yR({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{oe==="playing"?Ct():oe==="paused"&&ge==="pause"&&At()},onTouch:()=>{Ne=!0,ee()},onStick:F=>{y.hidden=!F,F&&(y.style.left=`${F.x}px`,y.style.top=`${F.y}px`,y.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of He){const q=Pe("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:Dn(t.actions[F])}),j=re=>Te=>{Te.preventDefault(),ze.setTouchAction(F,re)};q.addEventListener("pointerdown",j(!0));for(const re of["pointerup","pointercancel","pointerleave"])q.addEventListener(re,j(!1));S.append(q)}let $e=!1;const tt=()=>{var F;if(ze.device==="keyboard")try{const q=c.requestPointerLock();(F=q==null?void 0:q.catch)==null||F.call(q,()=>{})}catch{}},Je=()=>{document.pointerLockElement&&document.exitPointerLock(),$e=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?$e=!0:$e&&oe==="playing"&&($e=!1,Ct())}),document.addEventListener("visibilitychange",()=>{document.hidden&&oe==="playing"&&Ct()}),c.addEventListener("pointerdown",F=>{window.focus(),oe==="playing"&&F.pointerType==="mouse"&&tt()});const Qe=t.setup(we),lt={};for(const F of t.options||[])lt[F.id]=((ne=F.choices[0])==null?void 0:ne.id)??"";let Lt=0,at=0;const It=()=>{Q(),ze.releaseAll(),Qe.start({...lt}),Lt=0,at=0,B=0,oe="playing",ue(null),V.resume(),xn.gameplayStart(),tt(),P=!1,b=0},Ct=()=>{oe==="playing"&&(oe="paused",ze.releaseAll(),Je(),V.suspend(),ue("pause"))},At=()=>{oe==="paused"&&(oe="playing",ue(null),V.resume(),tt())},L=()=>{Q(),oe="title",V.resume(),ue("title")};xn.onPause(()=>Ct()),xn.onContinue(()=>{oe!=="ended"||he||!tv||!Qe.resume||(ze.releaseAll(),Qe.resume(),oe="playing",ue(null),V.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||ge!=="title"&&ge!=="ended"&&ge!=="pause"||(F.preventDefault(),ge==="pause"?At():It())});const pe=F=>{var q;F&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&F.focus({preventScroll:!0})};let ge=null,Ne=!1;function ee(){const F=Ne&&ge===null;S.hidden===F&&(Z=null,fe=!0),S.hidden=!F,E.hidden=!F}let Le="title";const Re=(F,q,j,re=!1)=>Pe("button",{id:F,type:"button",class:re?"toki-button toki-primary":"toki-button",text:q,onclick:j}),Ge=(F,q,j,re)=>Pe("div",{class:"toki-field"},[Pe("span",{class:"toki-label",text:F}),Pe("div",{class:"toki-segmented",role:"group","aria-label":F},q.map(Te=>Pe("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===Te.id),text:Te.label,onclick:()=>{re(Te.id),ue(ge)}})))]),R=(F,q,j,re,Te,ce)=>{const Ue=Pe("input",{type:"range",min:q,max:j,step:re,value:Te,"aria-label":F,oninput:()=>{ce(Number(Ue.value)),s()}});return Pe("label",{class:"toki-field"},[Pe("span",{class:"toki-label",text:F}),Ue])},w=(F,q,j)=>{const re=Pe("input",{type:"checkbox","aria-label":F,oninput:()=>{j(re.checked),s()}});return re.checked=q,Pe("label",{class:"toki-field toki-toggle"},[Pe("span",{class:"toki-label",text:F}),re])},$=()=>ym.length>0&&xn.hasStore()?Re("toki-store","Store",()=>xn.openStore()):null;function ue(F){if(ge=F,ee(),T.hidden=F===null,T.dataset.screen=F??"",f.hidden=oe!=="playing"&&oe!=="paused",Z=null,F===null){T.replaceChildren(),pe(c);return}let q;if(F==="title")q=Pe("div",{class:"toki-panel toki-title"},[Pe("h1",{text:Dn(t.title)}),Pe("p",{class:"toki-tagline",text:Dn(t.tagline)}),Pe("p",{class:"toki-briefing",text:Dn(t.briefing)}),...(t.options||[]).map(j=>Ge(Dn(j.label),j.choices.map(re=>({id:re.id,label:Dn(re.label)})),()=>lt[j.id],re=>{lt[j.id]=re})),Pe("div",{class:"toki-row"},[Re("toki-play","Play",It,!0),$(),Re("toki-settings","Settings",()=>{Le="title",ue("settings")}),Re("toki-controls","Controls",()=>{Le="title",ue("controls")})])]);else if(F==="pause")q=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Paused"}),Pe("div",{class:"toki-column"},[Re("toki-resume","Resume",At,!0),$(),Re("toki-settings","Settings",()=>{Le="pause",ue("settings")}),Re("toki-controls","Controls",()=>{Le="pause",ue("controls")}),Re("toki-restart","Restart",It),Re("toki-title","Quit to title",L)])]);else if(F==="ended"){const j=Math.max(0,Math.floor(Qe.snapshot().score||0)),re=Te=>Te.toLocaleString("en-US");q=Pe("div",{class:`toki-panel toki-ended ${he?"toki-won":"toki-lost"}`},[Pe("p",{class:"toki-tagline",text:he?"Run complete":"Run over"}),Pe("h2",{text:Dn(me.title)||(he?"You made it":"Not this time")}),me.reason?Pe("p",{class:"toki-briefing",text:Dn(me.reason)}):null,Pe("div",{class:"toki-scoreline"},[Pe("div",{class:"toki-score"},[Pe("span",{class:"toki-label",text:"Score"}),Pe("strong",{text:re(j)})]),Pe("div",{class:"toki-score toki-best"},[Pe("span",{class:"toki-label",text:me.newBest?"New best":"Best"}),Pe("strong",{text:re(Math.max(r,j))})])]),me.results.length?Pe("dl",{class:"toki-results"},me.results.flatMap(Te=>[Pe("dt",{text:Dn(Te.label)}),Pe("dd",{text:Dn(Te.value)})])):null,Pe("div",{class:"toki-row"},[Re("toki-again","Play again",It,!0),!he&&tv&&Qe.resume&&xn.hasContinue()?Re("toki-continue","Continue",()=>xn.offerContinue()):null,$(),Re("toki-title","Title",L)])])}else if(F==="settings")q=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Settings"}),R("Volume",0,1,.05,n.volume,j=>{n.volume=j,D.gain.value=j}),R("Look sensitivity",.2,3,.1,n.sensitivity,j=>{n.sensitivity=j}),w("Invert look up and down",n.invertY,j=>{n.invertY=j}),Ge("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,j=>{n.quality=j,x.shadowMap.enabled=j!=="low",C=1,P=!1,b=0,I(),s()}),w("Reduce motion",n.reducedMotion,j=>{n.reducedMotion=j}),Pe("div",{class:"toki-row"},[Re("toki-back","Back",()=>ue(Le),!0)])]);else{const j=[["Move",Qg[0][1],"Left stick"],["Look",Qg[1][1],"Right stick"],...He.map(re=>[t.actions[re],jg[re].keyboard,jg[re].controller]),["Pause","Esc or P","Start"]];q=Pe("div",{class:"toki-panel"},[Pe("h2",{text:"Controls"}),Pe("table",{class:"toki-table"},[Pe("thead",{},[Pe("tr",{},[Pe("th",{text:""}),Pe("th",{text:"Keyboard and mouse"}),Pe("th",{text:"Controller"})])]),Pe("tbody",{},j.map(([re,Te,ce])=>Pe("tr",{},[Pe("th",{text:re}),Pe("td",{text:Te}),Pe("td",{text:ce})])))]),Pe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Pe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Pe("div",{class:"toki-row"},[Re("toki-back","Back",()=>ue(Le),!0)])])}T.replaceChildren(q),T.scrollTop=0,pe(q.querySelector(".toki-primary"))}const le=()=>{var j;const F=e.clientWidth||1,q=e.clientHeight||1;I(),x.setSize(F,q,!1),Qe.camera.aspect=F/q,Qe.camera.updateProjectionMatrix(),u.width=F,u.height=q,Z=null,fe=!0,(j=Qe.resize)==null||j.call(Qe,F,q)};new ResizeObserver(le).observe(e),le();const _e=new k,xe=new k,ie=[];let se=performance.now(),ve=0,N=0;const ae=F=>{var Ae;const q=(F-se)/1e3;se=F;const j=Math.min(Math.max(q,0),1/20);if(N+=1,fe){fe=!1;const nt=O.layout();for(const ut of Se)ut(nt)}oe==="playing"?(ze.beginFrame(j),Qe.update(j,ze),Lt+=1,at+=j):(oe==="title"||oe==="ended")&&((Ae=Qe.idle)==null||Ae.call(Qe,j)),x.info.reset(),Qe.render?Qe.render(x):x.render(Qe.scene,Qe.camera);const re=q>.25;oe!=="paused"&&!re&&(ie.push(q),ie.length>90&&ie.shift());const Te=ie.reduce((nt,ut)=>nt+ut,0)/Math.max(1,ie.length),ce=Te>0?1/Te:0;if(N%6===0&&V.state==="running"){X.getFloatTimeDomainData(G);let nt=0;for(let ut=0;ut<G.length;ut+=1)nt+=G[ut]*G[ut];B=Math.max(B,Math.sqrt(nt/G.length))}if(re)ve=0;else if(oe!=="paused"&&ie.length>=45&&!P){if(b>0)ce<b*1.1&&(P=!0,C=1,I(),ie.length=0),b=0,ve=0;else if(ve=ce<50?ve+q:0,ve>1.5&&C>.5){const nt=C===1;nt&&(b=ce),C=Math.max(.5,C*(nt?.7:.85)),I(),ve=0,ie.length=0}}const Ue=Qe.snapshot();Qe.camera.getWorldPosition(xe),Qe.camera.getWorldDirection(_e);const Ke={phase:oe,score:Math.max(0,Math.floor(Ue.score||0)),progress:Math.min(1,Math.max(0,Ue.progress||0)),health:Math.min(1,Math.max(0,Ue.health??1)),stats:Ue.stats||{},tick:Lt,runSeconds:at,fps:ce,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,audioPeak:B,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:ze.device};xn.report(Ke),N===2&&xn.ready(),window.requestAnimationFrame(ae)};ue("title"),window.requestAnimationFrame(ae)}function AR(){const t=yo.useRef(null),e=yo.useRef(!1);return yo.useEffect(()=>{e.current||!t.current||(e.current=!0,TR(gR,t.current))},[]),dv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}vx(document.getElementById("root")).render(dv.jsx(AR,{}));
