"use strict";(()=>{var Gm=Object.defineProperty,Vm=Object.defineProperties;var Wm=Object.getOwnPropertyDescriptors;var gh=Object.getOwnPropertySymbols;var Xm=Object.prototype.hasOwnProperty,Ym=Object.prototype.propertyIsEnumerable;var xh=(n,e,t)=>e in n?Gm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,tt=(n,e)=>{for(var t in e||(e={}))Xm.call(e,t)&&xh(n,t,e[t]);if(gh)for(var t of gh(e))Ym.call(e,t)&&xh(n,t,e[t]);return n},kt=(n,e)=>Vm(n,Wm(e));function Jl(){return{enabled:!1,rewarded:()=>Promise.resolve({rewarded:!1,reason:"unavailable"}),interstitial:()=>Promise.resolve()}}function _h(n,e){var s;if(!e||!n.reward)return Jl();let t=e.init({blockId:n.reward}),i=n.interstitial?e.init({blockId:n.interstitial}):null,r=!1;return(s=t.addEventListener)==null||s.call(t,"onSkip",()=>{r=!0}),{enabled:!0,rewarded:()=>(r=!1,t.show().then(o=>o.done?{rewarded:!0}:{rewarded:!1,reason:"closed"},()=>({rewarded:!1,reason:r?"closed":"unavailable"}))),interstitial:()=>i?i.show().then(()=>{},()=>{}):Promise.resolve()}}function yh(n,e,t,i){return new Promise(r=>{let s=!1,o=!1,a=!1,c=!1,l=!1,u=()=>{a&&(a=!1,e.unmute())},d=f=>{s||(s=!0,u(),r({shown:o,viewed:c,dismissed:l||f==="dismissed"}))};e.later(1e4,()=>{o||d("timeout")}),e.later(15e4,()=>d("timeout"));let h={type:t,name:i,beforeAd:()=>{s||(o=!0,a=!0,e.mute())},afterAd:()=>{u(),e.later(1500,()=>d("afterAd"))},adBreakDone:f=>d(f==null?void 0:f.breakStatus)};t==="reward"&&(h.beforeReward=f=>f(),h.adViewed=()=>{c=!0},h.adDismissed=()=>{l=!0});try{let f=n.showAd(h);f&&typeof f.then=="function"&&f.then(void 0,()=>d("error"))}catch(f){d("error")}})}function vh(n,e){return{get enabled(){return!!n()},async rewarded(t){let i=n();if(!i)return{rewarded:!1,reason:"unavailable"};let r=await yh(i,e,"reward",t);return r.viewed?{rewarded:!0}:r.dismissed?{rewarded:!1,reason:"closed"}:{rewarded:!1,reason:"unavailable"}},async interstitial(t){let i=n();i&&await yh(i,e,"next",t)}}}function Mh(n,e){return new Promise(t=>{let i=!1,r=s=>{i||(i=!0,e.unmute(),t(s))};e.mute(),e.later(15e4,()=>r("error"));try{let s=n();if(!s||typeof s.then!="function"){r("error");return}s.then(o=>r(o!=null?o:{}),()=>r("error"))}catch(s){r("error")}})}function Sh(n,e){return{get enabled(){var i;let t=(i=n())==null?void 0:i.ads;return typeof(t==null?void 0:t.reward)=="function"&&typeof t.interstitial=="function"},async rewarded(){var r;let t=(r=n())==null?void 0:r.ads;if(typeof(t==null?void 0:t.reward)!="function")return{rewarded:!1,reason:"unavailable"};let i=await Mh(()=>{var s;return(s=t.reward)==null?void 0:s.call(t)},e);return i==="error"?{rewarded:!1,reason:"error"}:i.success===!0?{rewarded:!0}:{rewarded:!1,reason:"unavailable"}},async interstitial(){var i;let t=(i=n())==null?void 0:i.ads;typeof(t==null?void 0:t.interstitial)=="function"&&await Mh(()=>{var r;return(r=t.interstitial)==null?void 0:r.call(t)},e)}}}function Kl(n){try{let e=n();e&&typeof e.then=="function"&&e.then(void 0,()=>{})}catch(e){}}function bh(n){let e=!1,t=!1,i=()=>{var s;if(e)return!0;let r=n();return typeof((s=r==null?void 0:r.lifecycle)==null?void 0:s.loaded)!="function"?!1:(e=!0,Kl(()=>{var o,a;return(a=(o=r.lifecycle)==null?void 0:o.loaded)==null?void 0:a.call(o)}),!0)};return{loaded(){i()},levelStart(){if(t||!i())return;t=!0;let r=n();Kl(()=>{var s,o;return(o=(s=r==null?void 0:r.lifecycle)==null?void 0:s.gameStart)==null?void 0:o.call(s)})},levelWin(){if(!i())return;let r=n();Kl(()=>{var s;return(s=r==null?void 0:r.happyMoment)==null?void 0:s.call(r,"level_complete")})}}}function Eh(n,e,t){var r;let i=(r=n())==null?void 0:r.events;if(typeof(i==null?void 0:i.on)!="function")return!1;try{return i.on("pause",e),i.on("resume",t),!0}catch(s){return!1}}function wh(n,e,t){return new Promise(i=>{var u,d;let r=!1,s=!1,o=!1,a=()=>{},c=()=>{r||(r=!0,a(),s&&e.unmute(),i({started:s,watched:o}))},l=()=>e.later(400,c);a=e.onEvent(h=>{r||(h==="SDK_GAME_PAUSE"&&!s?(s=!0,e.mute()):h==="SDK_REWARDED_WATCH_COMPLETE"?o=!0:h==="SDK_GAME_START"&&l())}),e.later(8e3,()=>{s||c()}),e.later(15e4,c);try{let h=t?(u=n.showAd)==null?void 0:u.call(n,t):(d=n.showAd)==null?void 0:d.call(n);h&&typeof h.then=="function"&&h.then(l,c)}catch(h){c()}})}function Th(n,e,t){let i=()=>{let r=n();return e()&&typeof(r==null?void 0:r.showAd)=="function"?r:void 0};return{get enabled(){return!!i()},interstitialOnTap:!0,async rewarded(){let r=i();if(!r)return{rewarded:!1,reason:"unavailable"};let s=await wh(r,t,"rewarded");return s.watched?{rewarded:!0}:s.started?{rewarded:!1,reason:"closed"}:{rewarded:!1,reason:"unavailable"}},async interstitial(){let r=i();r&&await wh(r,t)}}}function Ah(n){try{n()}catch(e){}}function Rh(n,e){let t=(i,r)=>new Promise(s=>{var h,f;let o=n(),a=i==="rewarded"?(h=o==null?void 0:o.adv)==null?void 0:h.showRewardedVideo:(f=o==null?void 0:o.adv)==null?void 0:f.showFullscreenAdv;if(!(o!=null&&o.adv)||typeof a!="function"){s({rewarded:!1,reason:"unavailable"});return}let c=!1,l=!1,u=!1,d=g=>{c||(c=!0,u&&e.unmute(),s(g))};e.later(15e4,()=>d({rewarded:!1,reason:"error"}));try{a.call(o.adv,{callbacks:{onOpen:()=>{u=!0,e.mute()},onRewarded:()=>{l=!0},onClose:g=>{d(i==="rewarded"?l?{rewarded:!0}:{rewarded:!1,reason:g?"closed":"unavailable"}:{rewarded:!1,reason:g?"closed":"unavailable"})},onError:()=>d({rewarded:!1,reason:"error"})}})}catch(g){d({rewarded:!1,reason:"error"})}});return{get enabled(){var i,r;return typeof((r=(i=n())==null?void 0:i.adv)==null?void 0:r.showRewardedVideo)=="function"},interstitialOnTap:!0,rewarded:i=>t("rewarded",i),interstitial:i=>t("fullscreen",i).then(()=>{})}}function Ch(n){let e=!1,t=!1;return{loaded(){var r,s;if(e)return;let i=n();typeof((s=(r=i==null?void 0:i.features)==null?void 0:r.LoadingAPI)==null?void 0:s.ready)=="function"&&(e=!0,Ah(()=>{var o,a,c;return(c=(a=(o=i.features)==null?void 0:o.LoadingAPI)==null?void 0:a.ready)==null?void 0:c.call(a)}))},levelStart(){},levelWin(){},gameplay(i){var s,o;if(i===t)return;let r=(o=(s=n())==null?void 0:s.features)==null?void 0:o.GameplayAPI;r&&(t=i,Ah(()=>{var a,c;return i?(a=r.start)==null?void 0:a.call(r):(c=r.stop)==null?void 0:c.call(r)}))}}}var qm=3,Zm=["portal","y8","gamedistribution","gamepix","telegram","yandex"],Ph="gdsdk",$m=1e4,Dt=window;function Ql(){return new URLSearchParams(location.search)}function Jm(){var e;let n=Dt.__PLATFORM__;return(e=Zm.find(t=>t===n))!=null?e:"web"}function Lh(n){let e=t=>{var i;return n(String((i=t.detail)!=null?i:""))};return window.addEventListener(Ph,e),()=>window.removeEventListener(Ph,e)}function Km(){let n=Ql().get("ads")==="mock";return{enabled:n,mock:n,rewarded:()=>Promise.resolve(n?{rewarded:!0}:{rewarded:!1,reason:"unavailable"})}}function Qm(n,e){var s;let t=()=>{var o;(o=e())==null?void 0:o.suspend().catch(()=>{})},i=()=>{var o;(o=e())==null?void 0:o.resume().catch(()=>{})},r=(o,a)=>{window.setTimeout(a,o)};return n==="telegram"?_h((s=Dt.__ADSGRAM__)!=null?s:{},Dt.Adsgram):n==="y8"?vh(()=>Dt.__Y8SDK__,{mute:t,unmute:i,later:r}):n==="gamepix"?Sh(()=>Dt.GamePix,{mute:t,unmute:i,later:r}):n==="gamedistribution"?Th(()=>Dt.gdsdk,()=>Dt.__GD_READY__===!0,{onEvent:Lh,mute:t,unmute:i,later:r}):n==="yandex"?Rh(()=>Dt.__YSDK__,{mute:t,unmute:i,later:r}):n==="portal"?Jl():Km()}var Ih=["zh","en","ru"];function jm(n){let e=n.toLowerCase();return e.startsWith("zh")?"zh":/^(ru|be|kk|uk|uz)/.test(e)?"ru":"en"}function eg(){var i,r,s,o;let n=Ih.find(a=>a===Dt.__LANG__);if(n)return n;let e=Ih.find(a=>a===Ql().get("lang"));if(e)return e;let t=(o=(s=(r=(i=Dt.Telegram)==null?void 0:i.WebApp)==null?void 0:r.initDataUnsafe)==null?void 0:s.user)==null?void 0:o.language_code;return jm(t||navigator.language||"zh")}function Dh(n){var f,g,x,m,p,y,A,E;let e=Jm(),t=e==="telegram"?(f=Dt.Telegram)==null?void 0:f.WebApp:void 0;if(t)try{t.ready(),t.expand(),(g=t.disableVerticalSwipes)==null||g.call(t),(x=t.setHeaderColor)==null||x.call(t,"#fff1d9"),(m=t.setBackgroundColor)==null||m.call(t,"#e8e0d2")}catch(w){}let i=[],r=[],s=[];document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?r.forEach(w=>w()):document.visibilityState==="hidden"&&s.forEach(w=>w())});let o=null,a=!1,c=e==="gamepix"?bh(()=>Dt.GamePix):e==="yandex"?Ch(()=>Dt.__YSDK__):void 0,l={name:e,lang:eg(),isMiniGame:!1,screen:n,makeCanvas(w,v){let _=document.createElement("canvas");return _.width=Math.max(1,Math.round(w)),_.height=Math.max(1,Math.round(v)),_},width:0,height:0,dpr:1,safeTop:0,safeBottom:0,onResize:w=>i.push(w),onPointer(w){let v=_=>b=>{b.cancelable&&b.preventDefault();let D=n.getBoundingClientRect();w({type:_,id:b.pointerId,x:b.clientX-D.left,y:b.clientY-D.top})};n.addEventListener("pointerdown",_=>{try{n.setPointerCapture(_.pointerId)}catch(b){}v("down")(_)}),n.addEventListener("pointermove",v("move")),n.addEventListener("pointerup",v("up")),n.addEventListener("pointercancel",v("cancel"))},onKey(w){window.addEventListener("keydown",v=>w(v.code,!0)),window.addEventListener("keyup",v=>w(v.code,!1))},raf:w=>{window.requestAnimationFrame(v=>w(v))},now:()=>performance.now(),later:(w,v)=>{window.setTimeout(v,w)},load(w){try{return window.localStorage.getItem(w)}catch(v){return null}},save(w,v){try{window.localStorage.setItem(w,v)}catch(_){}},remove(w){try{window.localStorage.removeItem(w)}catch(v){}},ads:Qm(e,()=>o),audio(){var v;if(o)return o;let w=(v=window.AudioContext)!=null?v:window.webkitAudioContext;if(!w)return null;try{o=new w}catch(_){o=null}return o},vibrate(){var w;try{t!=null&&t.HapticFeedback?t.HapticFeedback.impactOccurred("light"):(w=navigator.vibrate)==null||w.call(navigator,8)}catch(v){}},launchQuery(){let w={};return Ql().forEach((v,_)=>w[_]=v),w},onShow(w){r.push(w)},onHide(w){s.push(w)},image(w){return new Promise(v=>{let _=new Image;_.onload=()=>v(_),_.onerror=()=>v(null),_.src=`${typeof Dt.__ASSET_BASE__=="string"?Dt.__ASSET_BASE__:""}assets/${w}`})},report(w,v){if(e!=="web"){console.warn(`[${w}] ${v}`);return}try{let _=new XMLHttpRequest;_.open("POST","/__log",!0),_.setRequestHeader("Content-Type","text/plain;charset=utf-8"),_.send(JSON.stringify({kind:w,msg:String(v).slice(0,800),page:location.pathname,ua:navigator.userAgent,w:innerWidth,h:innerHeight}))}catch(_){}},host:c,hostPaused:()=>a},u=()=>{a=!0,o==null||o.suspend().catch(()=>{}),s.forEach(w=>w())},d=()=>{a=!1,document.visibilityState!=="hidden"&&(o==null||o.resume().catch(()=>{}),r.forEach(w=>w()))};if(c&&(Eh(()=>Dt.GamePix,u,d),window.setTimeout(()=>c.loaded(),$m)),e==="yandex")try{(y=(p=Dt.__YSDK__)==null?void 0:p.on)==null||y.call(p,"game_api_pause",u),(E=(A=Dt.__YSDK__)==null?void 0:A.on)==null||E.call(A,"game_api_resume",d)}catch(w){}e==="gamedistribution"&&Lh(w=>{w==="SDK_GAME_PAUSE"?u():w==="SDK_GAME_START"&&d()});let h=()=>{var D;let w=(D=n.parentElement)!=null?D:document.body,v=w.clientWidth||window.innerWidth,_=w.clientHeight||window.innerHeight;l.width=v,l.height=_,l.dpr=Math.min(qm,window.devicePixelRatio||1);let b=document.getElementById("safe-probe");if(b){let I=getComputedStyle(b);l.safeTop=parseFloat(I.paddingTop)||0,l.safeBottom=parseFloat(I.paddingBottom)||0}};return h(),window.addEventListener("resize",()=>{h(),i.forEach(w=>w())}),l}var pd=0,Ic=1,md=2;var Ni=1,gd=2,Rr=3,vi=0,Ht=1,en=2,Ui=0,Cr=1,Lc=2,Dc=3,Nc=4,Sa=5;var Oi=100,xd=101,_d=102,yd=103,vd=104,Md=200,Cs=201,Sd=202,bd=203,Uc=204,Pr=205,Ed=206,wd=207,Td=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Ld=214,Ho=0,Go=1,Vo=2,yr=3,Wo=4,Xo=5,Yo=6,qo=7,ba=0,Dd=1,Nd=2,zn=0,Oc=1,Fc=2,Bc=3,kc=4,zc=5,Hc=6,Gc=7;var Vc=300,Fi=301,Ir=302,Ea=303,wa=304,Zo=1e3,Nn=1001,$o=1002,Ut=1003,Ud=1004;var Ps=1005;var Ot=1006,Ta=1007;var ri=1008;var ln=1009,Wc=1010,Xc=1011,Lr=1012,Aa=1013,Rn=1014,vn=1015,Cn=1016,Ra=1017,Ca=1018,Bi=1020,Yc=35902,qc=35899,Zc=1021,$c=1022,Pn=1023,Qn=1026,si=1027,Pa=1028,Ia=1029,Mi=1030,La=1031;var Da=1033,Is=33776,Ls=33777,Ds=33778,Ns=33779,Na=35840,Ua=35841,Oa=35842,Fa=35843,Ba=36196,ka=37492,za=37496,Ha=37488,Ga=37489,Us=37490,Va=37491,Wa=37808,Xa=37809,Ya=37810,qa=37811,Za=37812,$a=37813,Ja=37814,Ka=37815,Qa=37816,ja=37817,el=37818,tl=37819,nl=37820,il=37821,rl=36492,sl=36494,ol=36495,al=36283,ll=36284,Os=36285,cl=36286;var rs=2300,Jo=2301,ko=2302,bc=2303,Ec=2400,wc=2401,Tc=2402;var Od=3200;var ul=0,Fd=1,oi="",Mt="srgb",ss="srgb-linear",os="linear",st="srgb";var zo=7680;var Bd=519,kd=512,zd=513,Hd=514,Jc=515,Gd=516,Vd=517,Kc=518,Qc=519,jc=35044,eu=35048;var tu="300 es",xn=2e3,vr=2001;function tg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function as(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){let n=as("canvas");return n.style.display="block",n}var Nh={},Mr=null;function ls(...n){let e="THREE."+n.shift();Mr?Mr("log",e,...n):console.log(e,...n)}function Xd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Xd(n);let e="THREE."+n.shift();if(Mr)Mr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Xd(n);let e="THREE."+n.shift();if(Mr)Mr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function is(...n){let e=n.join(" ");e in Nh||(Nh[e]=!0,ke(...n))}function Yd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var qd={[Ho]:Ho,[Vo]:Yo,[Wo]:Wo,[yr]:Xo,[Go]:Go,[Yo]:Vo,[qo]:qo,[Xo]:yr},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,Ko=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function ig(n,e){return(n%e+e)%e}function ec(n,e,t){return(1-t)*n+t*e}function Zd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(n,e){if(e.constructor===Float32Array)return n;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jd(n,e){if(e.constructor===Float32Array)return n;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ou=class ou{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ou.prototype.isVector2=!0;var We=ou,_n=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);p=Math.sin(p*y)/A,a=Math.sin(a*y)/A,c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+x*a}else{c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=y,l*=y,u*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),h=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var G=au,tc=new G,Uh=new _n,lu=class lu{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=r[0],m=r[3],p=r[6],y=r[1],A=r[4],E=r[7],w=r[2],v=r[5],_=r[8];return s[0]=o*x+a*y+c*w,s[3]=o*m+a*A+c*v,s[6]=o*p+a*E+c*_,s[1]=l*x+u*y+d*w,s[4]=l*m+u*A+d*v,s[7]=l*p+u*E+d*_,s[2]=h*x+f*y+g*w,s[5]=h*m+f*A+g*v,s[8]=h*p+f*E+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var Ve=lu,nc=new Ve,Oh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let n={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===st&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===oi?os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ss]:{primaries:e,whitePoint:i,transfer:os,toXYZ:Oh,fromXYZ:Fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:i,transfer:st,toXYZ:Oh,fromXYZ:Fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),n}var je=rg();function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var er,Qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{er===void 0&&(er=as("canvas")),er.width=e.width,er.height=e.height;let r=er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=as("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Kn(t[i]/255)*255):t[i]=Kn(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ic(r[o].image)):s.push(ic(r[o]))}else s=ic(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var og=0,rc=new G,jt=class n extends Un{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,r=Nn,s=Ot,o=ri,a=Pn,c=ln,l=n.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ki(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Vc;jt.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,E=(f+1)/2,w=(p+1)/2,v=(u+h)/4,_=(d+x)/4,b=(g+m)/4;return A>E&&A>w?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=v/i,s=_/i):E>w?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=v/r,s=b/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=b/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var _t=cu,jo=class extends Un{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new jt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},cs=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ma=class Ma{constructor(e,t,i,r,s,o,a,c,l,u,d,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,d,h,f,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/tr.setFromMatrixColumn(e,0).length(),s=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,lg)}lookAt(e,t,i){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ui.crossVectors(i,hn),ui.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ui.crossVectors(i,hn)),ui.normalize(),uo.crossVectors(hn,ui),r[0]=ui.x,r[4]=uo.x,r[8]=hn.x,r[1]=ui.y,r[5]=uo.y,r[9]=hn.y,r[2]=ui.z,r[6]=uo.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],A=i[7],E=i[11],w=i[15],v=r[0],_=r[4],b=r[8],D=r[12],I=r[1],L=r[5],F=r[9],z=r[13],C=r[2],B=r[6],X=r[10],V=r[14],re=r[3],Q=r[7],te=r[11],Y=r[15];return s[0]=o*v+a*I+c*C+l*re,s[4]=o*_+a*L+c*B+l*Q,s[8]=o*b+a*F+c*X+l*te,s[12]=o*D+a*z+c*V+l*Y,s[1]=u*v+d*I+h*C+f*re,s[5]=u*_+d*L+h*B+f*Q,s[9]=u*b+d*F+h*X+f*te,s[13]=u*D+d*z+h*V+f*Y,s[2]=g*v+x*I+m*C+p*re,s[6]=g*_+x*L+m*B+p*Q,s[10]=g*b+x*F+m*X+p*te,s[14]=g*D+x*z+m*V+p*Y,s[3]=y*v+A*I+E*C+w*re,s[7]=y*_+A*L+E*B+w*Q,s[11]=y*b+A*F+E*X+w*te,s[15]=y*D+A*z+E*V+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],y=c*f-l*h,A=a*f-l*d,E=a*h-c*d,w=o*f-l*u,v=o*h-c*u,_=o*d-a*u;return t*(x*y-m*A+p*E)-i*(g*y-m*w+p*v)+r*(g*A-x*w+p*_)-s*(g*E-x*v+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=t*a-i*o,A=t*c-r*o,E=t*l-s*o,w=i*c-r*a,v=i*l-s*a,_=r*l-s*c,b=u*x-d*g,D=u*m-h*g,I=u*p-f*g,L=d*m-h*x,F=d*p-f*x,z=h*p-f*m,C=y*z-A*F+E*L+w*I-v*D+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return e[0]=(a*z-c*F+l*L)*B,e[1]=(r*F-i*z-s*L)*B,e[2]=(x*_-m*v+p*w)*B,e[3]=(h*v-d*_-f*w)*B,e[4]=(c*I-o*z-l*D)*B,e[5]=(t*z-r*I+s*D)*B,e[6]=(m*E-g*_-p*A)*B,e[7]=(u*_-h*E+f*A)*B,e[8]=(o*F-a*I+l*b)*B,e[9]=(i*I-t*F-s*b)*B,e[10]=(g*v-x*E+p*y)*B,e[11]=(d*E-u*v-f*y)*B,e[12]=(a*D-o*L-c*b)*B,e[13]=(t*L-i*D+r*b)*B,e[14]=(x*A-g*w-m*y)*B,e[15]=(u*w-d*A+h*y)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,g=s*d,x=o*u,m=o*d,p=a*d,y=c*l,A=c*u,E=c*d,w=i.x,v=i.y,_=i.z;return r[0]=(1-(x+p))*w,r[1]=(f+E)*w,r[2]=(g-A)*w,r[3]=0,r[4]=(f-E)*v,r[5]=(1-(h+p))*v,r[6]=(m+y)*v,r[7]=0,r[8]=(g+A)*_,r[9]=(m-y)*_,r[10]=(1-(h+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=tr.set(r[0],r[1],r[2]).length(),a=tr.set(r[4],r[5],r[6]).length(),c=tr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),bn.copy(this);let l=1/o,u=1/a,d=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=xn,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===xn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===vr)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===xn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===vr)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ma.prototype.isMatrix4=!0;var $e=Ma,tr=new G,bn=new $e,ag=new G(0,0,0),lg=new G(1,1,1),ui=new G,uo=new G,hn=new G,Bh=new $e,kh=new _n,jn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,zh=new G,nr=new _n,Xn=new $e,ho=new G,qr=new G,ug=new G,hg=new _n,Hh=new G(1,0,0),Gh=new G(0,1,0),Vh=new G(0,0,1),Wh={type:"added"},dg={type:"removed"},ir={type:"childadded",child:null},sc={type:"childremoved",child:null},At=class n extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new jn,i=new _n,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ve}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Gh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Gh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ho.copy(e):ho.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(qr,ho,this.up):Xn.lookAt(ho,qr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(Xn),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),ir.child=e,this.dispatchEvent(ir),ir.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>kt(tt({},a),{boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>tt({},a)),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new G(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function oc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=je.workingColorSpace){if(e=ig(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=oc(o,s,e+1/3),this.g=oc(o,s,e),this.b=oc(o,s,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=Kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return je.workingToColorSpace(Yt.copy(this),e),Math.round(et(Yt.r*255,0,255))*65536+Math.round(et(Yt.g*255,0,255))*256+Math.round(et(Yt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Yt.copy(this),t);let i=Yt.r,r=Yt.g,s=Yt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Mt){je.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,r=Yt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(fo);let i=ec(hi.h,fo.h,t),r=ec(hi.s,fo.s,t),s=ec(hi.l,fo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Oe;Oe.NAMES=Kd;var Li=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new G,Yn=new G,ac=new G,qn=new G,rr=new G,sr=new G,Xh=new G,lc=new G,cc=new G,uc=new G,hc=new _t,dc=new _t,fc=new _t,Jn=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),En.subVectors(e,t),r.cross(En);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){En.subVectors(r,t),Yn.subVectors(i,t),ac.subVectors(e,t);let o=En.dot(En),a=En.dot(Yn),c=En.dot(ac),l=Yn.dot(Yn),u=Yn.dot(ac),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return hc.setScalar(0),dc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(hc,s.x),o.addScaledVector(dc,s.y),o.addScaledVector(fc,s.z),o}static isFrontFacing(e,t,i,r){return En.subVectors(i,t),Yn.subVectors(e,t),En.cross(Yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;rr.subVectors(r,i),sr.subVectors(s,i),lc.subVectors(e,i);let c=rr.dot(lc),l=sr.dot(lc);if(c<=0&&l<=0)return t.copy(i);cc.subVectors(e,r);let u=rr.dot(cc),d=sr.dot(cc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(rr,o);uc.subVectors(e,s);let f=rr.dot(uc),g=sr.dot(uc);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(sr,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Xh.subVectors(s,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Xh,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(rr,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),mo.subVectors(this.max,Zr),or.subVectors(e.a,Zr),ar.subVectors(e.b,Zr),lr.subVectors(e.c,Zr),di.subVectors(ar,or),fi.subVectors(lr,ar),Ri.subVectors(or,lr);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ri.z,Ri.y,di.z,0,-di.x,fi.z,0,-fi.x,Ri.z,0,-Ri.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ri.y,Ri.x,0];return!pc(t,or,ar,lr,mo)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,or,ar,lr,mo))?!1:(go.crossVectors(di,fi),t=[go.x,go.y,go.z],pc(t,or,ar,lr,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new G,new G,new G,new G,new G,new G,new G,new G],wn=new G,po=new On,or=new G,ar=new G,lr=new G,di=new G,fi=new G,Ri=new G,Zr=new G,mo=new G,go=new G,Ci=new G;function pc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ci.fromArray(n,s);let a=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),u=i.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var wt=new G,xo=new We,pg=0,Qt=class extends Un{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}};var hs=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ds=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mg=new On,$r=new G,mc=new G,Fn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($r,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(mc)),this.expandByPoint($r.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gg=0,gn=new $e,gc=new At,cr=new G,dn=new On,Jr=new On,Nt=new G,Tt=class n extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?ds:hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(dn.min,Jr.min),dn.expandByPoint(Nt),Nt.addVectors(dn.max,Jr.max),dn.expandByPoint(Nt)):(dn.expandByPoint(Jr.min),dn.expandByPoint(Jr.max))}dn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(e,l),Nt.add(cr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new G,c[D]=new G;let u=new G,d=new G,h=new G,f=new We,g=new We,x=new We,m=new G,p=new G;function y(D,I,L){l[D]=l[I]=l[L]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,I),h.fromBufferAttribute(i,L),f.fromBufferAttribute(s,D),g.fromBufferAttribute(s,I),x.fromBufferAttribute(s,L),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(F),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(F),a[D].add(m),a[I].add(m),a[L].add(m),c[D].add(p),c[I].add(p),c[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,I=A.length;D<I;++D){let L=A[D],F=L.start,z=L.count;for(let C=F,B=F+z;C<B;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let E=new G,w=new G,v=new G,_=new G;function b(D){v.fromBufferAttribute(r,D),_.copy(v);let I=a[D];E.copy(I),E.sub(v.multiplyScalar(v.dot(I))).normalize(),w.crossVectors(_,I);let F=w.dot(c[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,F)}for(let D=0,I=i.count;D<I;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new G,s=new G,o=new G,a=new G,c=new G,l=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Qt(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ki()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Kt=new G,fs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?hl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ls("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ls("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.data.array)}},xc=new G,xg=new G,_g=new Ve,Tn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xc.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(xc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_g.getNormalMatrix(e),r=this.coplanarPoint(xc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yg=0,An=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Cr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Pr,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,Kr=new G,hr=new G,dr=new G,fr=new We,Qr=new We,Qd=new $e,_o=new G,jr=new G,yo=new G,qh=new We,_c=new We,Zh=new We,ps=class extends At{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ta(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new fs(i,3,0,!1)),ur.setAttribute("uv",new fs(i,2,3,!1))}this.geometry=ur,this.material=e,this.center=new We(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),Qd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-dr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;vo(_o.set(-.5,-.5,0),dr,o,hr,r,s),vo(jr.set(.5,-.5,0),dr,o,hr,r,s),vo(yo.set(.5,.5,0),dr,o,hr,r,s),qh.set(0,0),_c.set(1,0),Zh.set(1,1);let a=e.ray.intersectTriangle(_o,jr,yo,!1,Kr);if(a===null&&(vo(jr.set(-.5,.5,0),dr,o,hr,r,s),_c.set(0,1),a=e.ray.intersectTriangle(_o,yo,jr,!1,Kr),a===null))return;let c=e.ray.origin.distanceTo(Kr);c<e.near||c>e.far||t.push({distance:c,point:Kr.clone(),uv:Jn.getInterpolation(Kr,_o,jr,yo,qh,_c,Zh,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vo(n,e,t,i,r,s){fr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Qr.x=s*fr.x-r*fr.y,Qr.y=r*fr.x+s*fr.y):Qr.copy(fr),n.copy(e),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(Qd)}var $n=new G,yc=new G,Mo=new G,So=new G,wr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yc.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(yc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Mo),a=So.dot(this.direction),c=-So.dot(Mo),l=So.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=s*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(yc).addScaledVector(Mo,h),f}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let i=$n.dot(this.direction),r=$n.dot($n)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,m=t.z-o.z,p=i.x-o.x,y=i.y-o.y,A=i.z-o.z,E=Math.abs(c),w=Math.abs(l),v=Math.abs(u),_,b,D,I,L,F,z,C,B,X,V,re;if(E>=w&&E>=v?(D=c,F=d,B=g,re=p,c>=0?(_=l,b=u,I=h,L=f,z=x,C=m,X=y,V=A):(_=u,b=l,I=f,L=h,z=m,C=x,X=A,V=y)):w>=v?(D=l,F=h,B=x,re=y,l>=0?(_=u,b=c,I=f,L=d,z=m,C=g,X=A,V=p):(_=c,b=u,I=d,L=f,z=g,C=m,X=p,V=A)):(D=u,F=f,B=m,re=A,u>=0?(_=c,b=l,I=d,L=h,z=g,C=x,X=p,V=y):(_=l,b=c,I=h,L=d,z=x,C=g,X=y,V=p)),D===0)return null;let Q=_/D,te=b/D,Y=1/D,ne=I-Q*F,ee=L-te*F,O=z-Q*B,se=C-te*B,oe=X-Q*re,ve=V-te*re,ue=oe*se-ve*O,Re=ne*ve-ee*oe,ae=O*ee-se*ne;if(r){if(ue<0||Re<0||ae<0)return null}else if((ue<0||Re<0||ae<0)&&(ue>0||Re>0||ae>0))return null;let fe=ue+Re+ae;if(fe===0)return null;let Ae=Y*(ue*F+Re*B+ae*re);return(fe>0?Ae<0:Ae>0)?null:this.at(Ae/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$h=new $e,Pi=new wr,bo=new Fn,Jh=new G,Eo=new G,wo=new G,To=new G,vc=new G,Ao=new G,Kh=new G,Ro=new G,Ne=class extends At{constructor(e=new Tt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(vc.fromBufferAttribute(d,e),o?Ao.addScaledVector(vc,u):Ao.addScaledVector(vc.sub(t),u))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),!(bo.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(bo,Jh)===null||Pi.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&($h.copy(s).invert(),Pi.copy(e.ray).applyMatrix4($h),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=A;E<w;E+=3){let v=a.getX(E),_=a.getX(E+1),b=a.getX(E+2);r=Co(this,p,e,i,l,u,d,v,_,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),A=a.getX(m+1),E=a.getX(m+2);r=Co(this,o,e,i,l,u,d,y,A,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,w=A;E<w;E+=3){let v=E,_=E+1,b=E+2;r=Co(this,p,e,i,l,u,d,v,_,b),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,A=m+1,E=m+2;r=Co(this,o,e,i,l,u,d,y,A,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function vg(n,e,t,i,r,s,o,a){let c;if(e.side===Ht?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===vi,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:n}}function Co(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Eo),n.getVertexPosition(c,wo),n.getVertexPosition(l,To);let u=vg(n,e,t,i,Eo,wo,To,Kh);if(u){let d=new G;Jn.getBarycoord(Kh,Eo,wo,To,d),r&&(u.uv=Jn.getInterpolatedAttribute(r,a,c,l,d,new We)),s&&(u.uv1=Jn.getInterpolatedAttribute(s,a,c,l,d,new We)),o&&(u.normal=Jn.getInterpolatedAttribute(o,a,c,l,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new G,materialIndex:0};Jn.getNormal(Eo,wo,To,h.normal),u.face=h,u.barycoord=d}return u}var ms=class extends jt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Ut,u=Ut,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new $e,Qh=new $e,Po=[],jh=new On,Mg=new $e,es=new Ne,ts=new Fn,ei=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),jh.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),ts.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(i),e.ray.intersectsSphere(ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),Qh.multiplyMatrices(i,pr),es.matrixWorld=Qh,es.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){let c=Po[o];c.instanceId=s,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(r*this.count),r,this.count,Pa,vn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ii=new Fn,Sg=new We(.5,.5),Io=new G,mi=class{constructor(e=new Tn,t=new Tn,i=new Tn,r=new Tn,s=new Tn,o=new Tn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],A=s[13],E=s[14],w=s[15];if(r[0].setComponents(l-o,f-u,p-g,w-y).normalize(),r[1].setComponents(l+o,f+u,p+g,w+y).normalize(),r[2].setComponents(l+a,f+d,p+x,w+A).normalize(),r[3].setComponents(l-a,f-d,p-x,w-A).normalize(),i)r[4].setComponents(c,h,m,E).normalize(),r[5].setComponents(l-c,f-h,p-m,w-E).normalize();else if(r[4].setComponents(l-c,f-h,p-m,w-E).normalize(),t===xn)r[5].setComponents(l+c,f+h,p+m,w+E).normalize();else if(t===vr)r[5].setComponents(c,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Sg.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Io.x=r.normal.x>0?e.max.x:e.min.x,Io.y=r.normal.y>0?e.max.y:e.min.y,Io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new $e,na=class n{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ed.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new mi),i[r].setFromProjectionMatrix(ed,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var gi=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new G,ra=new G,td=new $e,ns=new wr,Lo=new Fn,Mc=new G,nd=new G,sa=class extends At{constructor(e=new Tt,t=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ia.fromBufferAttribute(t,r-1),ra.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ia.distanceTo(ra);e.setAttribute("lineDistance",new ut(i,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;td.copy(r).invert(),ns.copy(e.ray).applyMatrix4(td);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),y=u.getX(x+1),A=Do(this,e,ns,c,p,y,x);A&&t.push(A)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Do(this,e,ns,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Do(this,e,ns,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Do(this,e,ns,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Do(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(ia.fromBufferAttribute(a,r),ra.fromBufferAttribute(a,s),t.distanceSqToSegment(ia,ra,Mc,nd)>i)return;Mc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Mc);if(!(l<e.near||l>e.far))return{distance:l,point:nd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var id=new G,rd=new G,Di=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)id.fromBufferAttribute(t,r),rd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+id.distanceTo(rd);e.setAttribute("lineDistance",new ut(i,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tr=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new $e,Ac=new wr,No=new Fn,Uo=new G,xs=class extends At{constructor(e=new Tt,t=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;sd.copy(r).invert(),Ac.copy(e.ray).applyMatrix4(sd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=l.getX(g);Uo.fromBufferAttribute(d,m),od(Uo,m,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Uo.fromBufferAttribute(d,g),od(Uo,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function od(n,e,t,i,r,s,o){let a=Ac.distanceSqToPoint(n);if(a<t){let c=new G;Ac.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _s=class extends jt{constructor(e=[],t=Fi,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yn=class extends jt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends jt{constructor(e,t,i=Rn,r,s,o,a=Ut,c=Ut,l,u=Qn,d=1){if(u!==Qn&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ys=class extends ti{constructor(e,t=Rn,i=Fi,r,s,o=Ut,a=Ut,c,l=Qn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vs=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ct=class n extends Tt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function g(x,m,p,y,A,E,w,v,_,b,D){let I=E/_,L=w/b,F=E/2,z=w/2,C=v/2,B=_+1,X=b+1,V=0,re=0,Q=new G;for(let te=0;te<X;te++){let Y=te*L-z;for(let ne=0;ne<B;ne++){let ee=ne*I-F;Q[x]=ee*y,Q[m]=Y*A,Q[p]=C,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=v>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(ne/_),d.push(1-te/b),V+=1}}for(let te=0;te<b;te++)for(let Y=0;Y<_;Y++){let ne=h+Y+B*te,ee=h+Y+B*(te+1),O=h+(Y+1)+B*(te+1),se=h+(Y+1)+B*te;c.push(ne,ee,se),c.push(ee,O,se),re+=6}a.addGroup(f,re,D),f+=re,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ms=class n extends Tt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+s,x=r+1,m=new G,p=new G;for(let y=0;y<=g;y++){let A=0,E=0,w=0,v=0;if(y<=i){let D=y/i,I=D*Math.PI/2;E=-u-e*Math.cos(I),w=e*Math.sin(I),v=-e*Math.cos(I),A=D*d}else if(y<=i+s){let D=(y-i)/s;E=-u+D*t,w=e,v=0,A=d+D*h}else{let D=(y-i-s)/i,I=D*Math.PI/2;E=u+e*Math.sin(I),w=e*Math.cos(I),v=e*Math.sin(I),A=d+h+D*d}let _=Math.max(0,Math.min(1,A/f)),b=0;y===0?b=.5/r:y===g&&(b=-.5/r);for(let D=0;D<=r;D++){let I=D/r,L=I*Math.PI*2,F=Math.sin(L),z=Math.cos(L);p.x=-w*z,p.y=E,p.z=w*F,a.push(p.x,p.y,p.z),m.set(-w*z,v,w*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(I+b,_)}if(y>0){let D=(y-1)*x;for(let I=0;I<r;I++){let L=D+I,F=D+I+1,z=y*x+I,C=y*x+I+1;o.push(L,F,z),o.push(F,C,z)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ni=class n extends Tt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new G,u=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},an=class n extends Tt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function y(){let E=new G,w=new G,v=0,_=(t-e)/i;for(let b=0;b<=s;b++){let D=[],I=b/s,L=I*(t-e)+e;for(let F=0;F<=r;F++){let z=F/r,C=z*c+a,B=Math.sin(C),X=Math.cos(C);w.x=L*B,w.y=-I*i+m,w.z=L*X,d.push(w.x,w.y,w.z),E.set(B,_,X).normalize(),h.push(E.x,E.y,E.z),f.push(z,1-I),D.push(g++)}x.push(D)}for(let b=0;b<r;b++)for(let D=0;D<s;D++){let I=x[D][b],L=x[D+1][b],F=x[D+1][b+1],z=x[D][b+1];(e>0||D!==0)&&(u.push(I,L,z),v+=3),(t>0||D!==s-1)&&(u.push(L,F,z),v+=3)}l.addGroup(p,v,0),p+=v}function A(E){let w=g,v=new We,_=new G,b=0,D=E===!0?e:t,I=E===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,m*I,0),h.push(0,I,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=r;F++){let C=F/r*c+a,B=Math.cos(C),X=Math.sin(C);_.x=D*X,_.y=m*I,_.z=D*B,d.push(_.x,_.y,_.z),h.push(0,I,0),v.x=B*.5+.5,v.y=X*.5*I+.5,f.push(v.x,v.y),g++}for(let F=0;F<r;F++){let z=w+F,C=L+F;E===!0?u.push(C,C+1,z):u.push(C+1,C,z),b+=3}l.addGroup(p,b,E===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class n extends an{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zt=class n extends Tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*h-o;for(let A=0;A<l;A++){let E=A*d-s;g.push(E,-y,0),x.push(0,0,1),m.push(A/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let A=y+l*p,E=y+l*(p+1),w=y+1+l*(p+1),v=y+1+l*p;f.push(A,E,v),f.push(E,w,v)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bn=class n extends Tt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/r,f=new G,g=new We;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,A=y,E=y+i+1,w=y+i+2,v=y+1;a.push(A,E,v),a.push(E,w,v)}}this.setIndex(a),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function zi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(ad(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ad(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function qt(n){let e={};for(let t=0;t<n.length;t++){let i=zi(n[t]);for(let r in i)e[r]=i[r]}return e}function ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var jd={clone:zi,merge:qt},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new We().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bs=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},aa=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends xi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:s=e,a=2*t-i;break;case Tc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wc:o=e,c=2*i-t;break;case Tc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,A=(-1-f)*m+(1.5+f)*x+.5*g,E=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[u+w]+y*o[l+w]+A*o[c+w]+E*o[d+w];return s}},ua=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},ha=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends xi{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(r-t),x=1-g;for(let m=0;m!==a;++m)s[m]=o[l+m]*x+o[c+m]*g;return s}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[l+g],m=o[c+g],p=f*h+g*2,y=d[p],A=d[p+1],E=e*h+g*2,w=u[E],v=u[E+1],_=Ag(i,t,y,w,r);s[g]=ef(_,x,A,v,m)}return s}};function ef(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Tg(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Ag(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=ef(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=Tg(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var mn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Oo(e.settings)&&(i.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Oo(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Oo(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ze("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ng(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ko,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Oo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Jo;var _i=class extends mn{constructor(e,t,i){super(e,t,i)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=rs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends mn{constructor(e,t,i,r){super(e,t,i,r)}};fa.prototype.ValueTypeName="color";var pa=class extends mn{constructor(e,t,i,r){super(e,t,i,r)}};pa.prototype.ValueTypeName="number";var ma=class extends xi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)_n.slerpFlat(s,0,o,l-a,o,l,c);return s}},Es=class extends mn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends mn{constructor(e,t,i){super(e,t,i)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=rs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends mn{constructor(e,t,i,r){super(e,t,i,r)}};ga.prototype.ValueTypeName="vector";var xa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new xa,_a=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends ws{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sc=new $e,ud=new G,hd=new G,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Sc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new G,Bo=new _n,Dn=new G,As=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Bo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Bo,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fo,Bo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Bo,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new G,dd=new We,fd=new We,fn=class extends As{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ko*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,dd,fd),t.subVectors(fd,dd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ii=class extends As{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rc=class extends ya{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=-90,xr=1,Ar=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(gr,xr,e,t);r.layers=this.layers,this.add(r);let s=new fn(gr,xr,e,t);s.layers=this.layers,this.add(s);let o=new fn(gr,xr,e,t);o.layers=this.layers,this.add(o);let a=new fn(gr,xr,e,t);a.layers=this.layers,this.add(a);let c=new fn(gr,xr,e,t);c.layers=this.layers,this.add(c);let l=new fn(gr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},va=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",Rg=new RegExp("["+iu+"]","g"),ru="[^"+iu+"]",Cg="[^"+iu.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",ru),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Ng=new RegExp("^"+Pg+Ig+Lg+Dg+"$"),Ug=["material","materials","bones","map"],Cc=class{constructor(e,t,i){let r=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ug.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Cc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bb=new Float32Array(1);var uu=class uu{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};uu.prototype.isMatrix2=!0;var Pc=uu;function su(n,e,t,i){let r=Og(i);switch(t){case Zc:return n*e;case Pa:return n*e/r.components*r.byteLength;case Ia:return n*e/r.components*r.byteLength;case Mi:return n*e*2/r.components*r.byteLength;case La:return n*e*2/r.components*r.byteLength;case $c:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case Da:return n*e*4/r.components*r.byteLength;case Is:case Ls:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ds:case Ns:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:case Fa:return Math.max(n,16)*Math.max(e,8)/4;case Na:case Oa:return Math.max(n,8)*Math.max(e,8)/2;case Ba:case ka:case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case Us:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rl:case sl:case ol:return Math.ceil(n/4)*Math.ceil(e/4)*16;case al:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Os:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(n){switch(n){case ln:case Wc:return{byteLength:1,components:1};case Lr:case Xc:case Cn:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case Rn:case Aa:case vn:return{byteLength:4,components:1};case Yc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ef(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Bg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Hg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:Yg,batching_pars_vertex:qg,batching_vertex:Zg,begin_vertex:$g,beginnormal_vertex:Jg,bsdfs:Kg,iridescence_fragment:Qg,bumpmap_pars_fragment:jg,clipping_planes_fragment:e0,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:n0,clipping_planes_vertex:i0,color_fragment:r0,color_pars_fragment:s0,color_pars_vertex:o0,color_vertex:a0,common:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:u0,displacementmap_vertex:h0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:_0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:P0,envmap_vertex:v0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:E0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:U0,lights_physical_pars_fragment:O0,lights_fragment_begin:F0,lights_fragment_maps:B0,lights_fragment_end:k0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:W0,map_fragment:X0,map_pars_fragment:Y0,map_particle_fragment:q0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:Q0,morphnormal_vertex:j0,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:rx,normal_pars_vertex:sx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:hx,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:bx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:Ux,uv_vertex:Ox,worldpos_vertex:Fx,background_vert:Bx,background_frag:kx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:Yx,distance_frag:qx,equirect_vert:Zx,equirect_frag:$x,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:Qx,meshbasic_frag:jx,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:r_,meshnormal_frag:s_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},Ee={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Gn={basic:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:qt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:qt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:qt([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:qt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:qt([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:qt([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:qt([Ee.common,Ee.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:qt([Ee.lights,Ee.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Gn.physical={uniforms:qt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var dl={r:0,b:0,g:0},__=new $e,wf=new Ve;wf.set(-1,0,0,0,1,0,0,0,1);function y_(n,e,t,i,r,s){let o=new Oe(0),a=r===!0?0:1,c,l,u=null,d=0,h=null;function f(y){let A=y.isScene===!0?y.background:null;if(A&&A.isTexture){let E=y.backgroundBlurriness>0;A=e.get(A,E)}return A}function g(y){let A=!1,E=f(y);E===null?m(o,a):E&&E.isColor&&(m(E,1),A=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,A){let E=f(A);E&&E.isCubeTexture?(l===void 0&&(l=new Ne(new ct(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:zi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,v,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wf),l.material.toneMapped=je.getTransfer(E.colorSpace)!==st,(u!==E||d!==E.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ne(new zt(2,2),new kn({name:"BackgroundMaterial",uniforms:zi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=je.getTransfer(E.colorSpace)!==st,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,A){y.getRGB(dl,nu(n)),t.buffers.color.setClear(dl.r,dl.g,dl.b,A,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,A=1){o.set(y),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:x,dispose:p}}function v_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(L,F,z,C,B){let X=!1,V=d(L,C,z,F);s!==V&&(s=V,l(s.object)),X=f(L,C,z,B),X&&g(L,C,z,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,E(L,F,z,C),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,F,z,C){let B=C.wireframe===!0,X=i[F.id];X===void 0&&(X={},i[F.id]=X);let V=L.isInstancedMesh===!0?L.id:0,re=X[V];re===void 0&&(re={},X[V]=re);let Q=re[z.id];Q===void 0&&(Q={},re[z.id]=Q);let te=Q[B];return te===void 0&&(te=h(c()),Q[B]=te),te}function h(L){let F=[],z=[],C=[];for(let B=0;B<t;B++)F[B]=0,z[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,F,z,C){let B=s.attributes,X=F.attributes,V=0,re=z.getAttributes();for(let Q in re)if(re[Q].location>=0){let Y=B[Q],ne=X[Q];if(ne===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),Y===void 0||Y.attribute!==ne||ne&&Y.data!==ne.data)return!0;V++}return s.attributesNum!==V||s.index!==C}function g(L,F,z,C){let B={},X=F.attributes,V=0,re=z.getAttributes();for(let Q in re)if(re[Q].location>=0){let Y=X[Q];Y===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let ne={};ne.attribute=Y,Y&&Y.data&&(ne.data=Y.data),B[Q]=ne,V++}s.attributes=B,s.attributesNum=V,s.index=C}function x(){let L=s.newAttributes;for(let F=0,z=L.length;F<z;F++)L[F]=0}function m(L){p(L,0)}function p(L,F){let z=s.newAttributes,C=s.enabledAttributes,B=s.attributeDivisors;z[L]=1,C[L]===0&&(n.enableVertexAttribArray(L),C[L]=1),B[L]!==F&&(n.vertexAttribDivisor(L,F),B[L]=F)}function y(){let L=s.newAttributes,F=s.enabledAttributes;for(let z=0,C=F.length;z<C;z++)F[z]!==L[z]&&(n.disableVertexAttribArray(z),F[z]=0)}function A(L,F,z,C,B,X,V){V===!0?n.vertexAttribIPointer(L,F,z,B,X):n.vertexAttribPointer(L,F,z,C,B,X)}function E(L,F,z,C){x();let B=C.attributes,X=z.getAttributes(),V=F.defaultAttributeValues;for(let re in X){let Q=X[re];if(Q.location>=0){let te=B[re];if(te===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){let Y=te.normalized,ne=te.itemSize,ee=e.get(te);if(ee===void 0)continue;let O=ee.buffer,se=ee.type,oe=ee.bytesPerElement,ve=se===n.INT||se===n.UNSIGNED_INT||te.gpuType===Aa;if(te.isInterleavedBufferAttribute){let ue=te.data,Re=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ae=te.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let fe=0;fe<Q.locationSize;fe++)p(Q.location+fe,ue.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<Q.locationSize;fe++)m(Q.location+fe);n.bindBuffer(n.ARRAY_BUFFER,O);for(let fe=0;fe<Q.locationSize;fe++)A(Q.location+fe,ne/Q.locationSize,se,Y,Re*oe,(ae+ne/Q.locationSize*fe)*oe,ve)}else{if(te.isInstancedBufferAttribute){for(let ue=0;ue<Q.locationSize;ue++)p(Q.location+ue,te.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ue=0;ue<Q.locationSize;ue++)m(Q.location+ue);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ue=0;ue<Q.locationSize;ue++)A(Q.location+ue,ne/Q.locationSize,se,Y,ne*oe,ne/Q.locationSize*ue*oe,ve)}}else if(V!==void 0){let Y=V[re];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(Q.location,Y);break;case 3:n.vertexAttrib3fv(Q.location,Y);break;case 4:n.vertexAttrib4fv(Q.location,Y);break;default:n.vertexAttrib1fv(Q.location,Y)}}}}y()}function w(){D();for(let L in i){let F=i[L];for(let z in F){let C=F[z];for(let B in C){let X=C[B];for(let V in X)u(X[V].object),delete X[V];delete C[B]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let z in F){let C=F[z];for(let B in C){let X=C[B];for(let V in X)u(X[V].object),delete X[V];delete C[B]}}delete i[L.id]}function _(L){for(let F in i){let z=i[F];for(let C in z){let B=z[C];if(B[L.id]===void 0)continue;let X=B[L.id];for(let V in X)u(X[V].object),delete X[V];delete B[L.id]}}}function b(L){for(let F in i){let z=i[F],C=L.isInstancedMesh===!0?L.id:0,B=z[C];if(B!==void 0){for(let X in B){let V=B[X];for(let re in V)u(V[re].object),delete V[re];delete B[X]}delete z[C],Object.keys(z).length===0&&delete i[F]}}}function D(){I(),o=!0,s!==r&&(s=r,l(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function M_(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function S_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Pn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ln&&_!==vn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:E,maxSamples:w,samples:v}}function b_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Tn,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let y=s?0:i,A=y*4,E=p.clippingState||null;c.value=E,E=u(g,h,A,f);for(let w=0;w!==A;++w)E[w]=t[w];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,E=f;A!==x;++A,E+=4)o.copy(d[A]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ks=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _s(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ct(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Ui});s.uniforms.tEquirect.value=t;let o=new Ne(r,s),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=Ot),new Ar(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nf=256,E_=3,w_=20,Tf=256,Af=16,T_=3,A_=new G,R_=new Oe,pl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Ne(new ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=A_}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(R_));let m=new Ar(i,r,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,Zd(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===Ir?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),i=Math.log2(e)-E_;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fi||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=P_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Af);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-T_)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function rf(n,e,t){return new ks(n,{minFilter:ri,generateMipmaps:e,type:Cn,colorSpace:ss,depthBuffer:t})}function zs(n,e,t){return new kn({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Ht,blending:Ui,depthTest:!1,depthWrite:!1})}function C_(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function P_(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function I_(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function sf(){return zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L_(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ea||f===wa)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new ks(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Ea||f===wa,x=f===Fi||f===Ir;if(g||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new pl(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new pl(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Ea?h.mapping=Fi:f===wa&&(h.mapping=Ir),h}function c(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function D_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&is("WebGLRenderer: "+i+" extension not supported."),r}}}function N_(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,A=m.count>=65535?ds:hs,E=new A(Math.ceil(y/3)*6,1),w=E.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,D=0;b<y;b+=3){let I=_[b+0],L=_[b+1],F=_[b+2];w[D++]=I,w[D++]=L,w[D++]=L,w[D++]=F,w[D++]=F,w[D++]=I}}else{p=m.version;for(let _=0,b=0;_<y;_+=3){let D=_+0,I=_+1,L=_+2;w[b++]=D,w[b++]=I,w[b++]=I,w[b++]=L,w[b++]=L,w[b++]=D}}E.version=p;let v=s.get(g);v&&e.remove(v),s.set(g,E)}function h(g){let x=s.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return s.get(g)}function f(){for(let g in r){let x=r[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function U_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function O_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function F_(n,e,t){let i=new WeakMap,r=new _t;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let D=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let E=a.attributes.position.count*A,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let v=new Float32Array(E*w*4*d),_=new cs(v,E,w,d);_.type=vn,_.needsUpdate=!0;let b=A*4;for(let I=0;I<d;I++){let L=m[I],F=p[I],z=y[I],C=E*w*4*I;for(let B=0;B<L.count;B++){let X=B*b;f===!0&&(r.fromBufferAttribute(L,B),v[C+X+0]=r.x,v[C+X+1]=r.y,v[C+X+2]=r.z,v[C+X+3]=0),g===!0&&(r.fromBufferAttribute(F,B),v[C+X+4]=r.x,v[C+X+5]=r.y,v[C+X+6]=r.z,v[C+X+7]=0),x===!0&&(r.fromBufferAttribute(z,B),v[C+X+8]=r.x,v[C+X+9]=r.y,v[C+X+10]=r.z,v[C+X+11]=z.itemSize===4?r.w:1)}}h={count:d,texture:_,size:new We(E,w)},i.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function B_(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var k_={[Oc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function z_(n,e,t,i,r,s){let o=new pn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Tt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let d=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(u,d),f=new ii(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,A=[],E=!1;this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),c!==null&&c.setSize(w,v);for(let _=0;_<A.length;_++){let b=A[_];b.setSize&&b.setSize(w,v)}},this.setEffects=function(w){A=w,E=A.length>0&&A[0].isRenderPass===!0;let v=o.width,_=o.height;A.length>0&&a===null&&(a=new pn(v,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(v,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&A.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new ti(v,_),s===!0&&(l.format=si,l.type=Bi)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<A.length;D++){let I=A[D];I.setSize&&I.setSize(v,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(w,v){if(m||w.toneMapping===zn&&A.length===0)return!1;if(y=v,v!==null){let _=v.width,b=v.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return E===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=zn,!0},this.hasRenderPass=function(){return E},this.end=function(w,v){w.toneMapping=p,m=!0;let _=o,b=a;for(let D=0;D<A.length;D++){let I=A[D];I.enabled!==!1&&(I.render(w,b,_,v),I.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,d.defines={},je.getTransfer(g)===st&&(d.defines.SRGB_TRANSFER="");let D=k_[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(y),w.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Rf=new jt,Cf=new ti(1,1),Pf=new ys(1),If=new cs,Lf=new ea,Df=new _s,af=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),hf=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=af[r];if(s===void 0&&(s=new Float32Array(r),af[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gl(n,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function H_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function X_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;hf.set(i),n.uniformMatrix2fv(this.addr,!1,hf),Ct(t,i)}}function Y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;uf.set(i),n.uniformMatrix3fv(this.addr,!1,uf),Ct(t,i)}}function q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),Ct(t,i)}}function Z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function Q_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function xl(n){return n.version===0&&(n.compareFunction=Qc,n.needsUpdate=!0),n}function ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=xl(Cf):s=Rf,t.setTexture2D(e||s,r)}function iy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lf,r)}function ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xl(Pf):s=Df,t.setTextureCube(e||s,r)}function sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||If,r)}function oy(n){switch(n){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return Y_;case 35676:return q_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return j_;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function ly(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function cy(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function uy(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function hy(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dy(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fy(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function py(n,e){n.uniform1iv(this.addr,e)}function my(n,e){n.uniform2iv(this.addr,e)}function gy(n,e){n.uniform3iv(this.addr,e)}function xy(n,e){n.uniform4iv(this.addr,e)}function _y(n,e){n.uniform1uiv(this.addr,e)}function yy(n,e){n.uniform2uiv(this.addr,e)}function vy(n,e){n.uniform3uiv(this.addr,e)}function My(n,e){n.uniform4uiv(this.addr,e)}function Sy(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=xl(Cf):o=Rf;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function by(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Lf,s[o])}function Ey(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xl(Pf):o=Df;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function wy(n,e,t){let i=this.cache,r=e.length,s=gl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||If,s[o])}function Ty(n){switch(n){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return uy;case 35674:return hy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return yy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return wy}}var fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function df(n,e){n.seq.push(e),n.map[e.id]=e}function Ay(n,e,t){let i=n.name,r=i.length;for(hu.lastIndex=0;;){let s=hu.exec(i),o=hu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){df(t,l===void 0?new fu(a,n,e):new pu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new mu(a),df(t,d)),t=d}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ay(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function ff(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ry=37297,Cy=0;function Py(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var pf=new Ve;function Iy(n){je._getMatrix(pf,je.workingColorSpace,n);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case os:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Py(n.getShaderSource(e),a)}else return s}function Ly(n,e){let t=Iy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[Oc]:"Linear",[Fc]:"Reinhard",[Bc]:"Cineon",[kc]:"ACESFilmic",[Hc]:"AgX",[Gc]:"Neutral",[zc]:"Custom"};function Ny(n,e){let t=Dy[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new G;function Uy(){je.getLuminanceCoefficients(fl);let n=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Fy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function By(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bs(n){return n!==""}function gf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(ky,zy)}function zy(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(Hy,Gy)}function Gy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Vy={[Ni]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Wy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Ir]:"ENVMAP_MODE_REFRACTION"};function Yy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[ba]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function Zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function $y(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Wy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Yy(t),d=Zy(t),h=Oy(t),f=Fy(s),g=r.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(x=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==zn?Ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=gu(o),o=gf(o,t),o=xf(o,t),a=gu(a),a=gf(a,t),a=xf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+o,A=p+m+a,E=ff(r,r.VERTEX_SHADER,y),w=ff(r,r.FRAGMENT_SHADER,A);r.attachShader(g,E),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function v(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(g)||"",F=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(w)||"",C=L.trim(),B=F.trim(),X=z.trim(),V=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,E,w);else{let Q=mf(r,E,"vertex"),te=mf(r,w,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+Q+`
`+te)}else C!==""?ke("WebGLProgram: Program Info Log:",C):(B===""||X==="")&&(re=!1);re&&(I.diagnostics={runnable:V,programLog:C,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}r.deleteShader(E),r.deleteShader(w),_=new Dr(r,g),b=By(r,g)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,Ry)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var Jy=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _u(e),t.set(e,i)),i}},_u=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Ky(n){return n===Mi||n===Us||n===Os}function Qy(n,e,t,i,r,s){let o=new us,a=new xu,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,I,L,F){let z=I.fog,C=L.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||B,X),re=h[_.type],Q=i.precision;_.precision!==null&&(Q=i.getMaxPrecision(_.precision),Q!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));let te=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=te!==void 0?te.length:0,ne=0;C.morphAttributes.position!==void 0&&(ne=1),C.morphAttributes.normal!==void 0&&(ne=2),C.morphAttributes.color!==void 0&&(ne=3);let ee,O,se,oe;if(re){let be=Gn[re];ee=be.vertexShader,O=be.fragmentShader}else{ee=_.vertexShader,O=_.fragmentShader;let be=a.getVertexShaderStage(_),lt=a.getFragmentShaderStage(_);a.update(_,be,lt),se=be.id,oe=lt.id}let ve=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Re=L.isInstancedMesh===!0,ae=L.isBatchedMesh===!0,fe=!!_.map,Ae=!!_.matcap,Se=!!V,ge=Se&&V.isPMREMTexture===!0,Be=!!_.aoMap,Te=!!_.lightMap,He=!!_.bumpMap&&_.wireframe===!1,Je=!!_.normalMap,Gt=!!_.displacementMap,xt=!!_.emissiveMap,$t=!!_.metalnessMap,sn=!!_.roughnessMap,on=_.anisotropy>0,k=_.clearcoat>0,Pt=_.diffuseRoughness>0,ht=_.dispersion>0,pt=_.retroreflectivity>0,xe=_.iridescence>0,bt=_.sheen>0,Fe=_.transmission>0,Ge=on&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,M=k&&!!_.clearcoatNormalMap,q=k&&!!_.clearcoatRoughnessMap,he=Pt&&!!_.diffuseRoughnessMap,ie=xe&&!!_.iridescenceMap,me=xe&&!!_.iridescenceThicknessMap,_e=bt&&!!_.sheenColorMap,R=bt&&!!_.sheenRoughnessMap,N=!!_.specularMap,$=!!_.specularColorMap,T=!!_.specularIntensityMap,H=Fe&&!!_.transmissionMap,W=Fe&&!!_.thicknessMap,de=!!_.gradientMap,ce=!!_.alphaMap,pe=_.alphaTest>0,Le=!!_.alphaHash,Ye=!!_.extensions,le=zn;_.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(le=n.toneMapping);let Ue=ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,qe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:O,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:ae,batchingColor:ae&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Ae,envMap:Se,envMapMode:Se&&V.mapping,envMapPMREM:ge,envMapMaxLod:ge?Ue.length-1:null,envMapSize:ge?Ue[0].width:null,aoMap:Be,lightMap:Te,bumpMap:He,normalMap:Je,displacementMap:Gt,emissiveMap:xt,normalMapObjectSpace:Je&&_.normalMapType===Fd,normalMapTangentSpace:Je&&_.normalMapType===ul,packedNormalMap:Je&&_.normalMapType===ul&&Ky(_.normalMap.format),metalnessMap:$t,roughnessMap:sn,anisotropy:on,anisotropyMap:Ge,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Pt,diffuseRoughnessMap:he,dispersion:ht,retroreflection:pt,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:me,sheen:bt,sheenColorMap:_e,sheenRoughnessMap:R,specularMap:N,specularColorMap:$,specularIntensityMap:T,transmission:Fe,transmissionMap:H,thicknessMap:W,gradientMap:de,opaque:_.transparent===!1&&_.blending===Cr&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:pe,alphaHash:Le,combine:_.combine,mapUv:fe&&f(_.map.channel),aoMapUv:Be&&f(_.aoMap.channel),lightMapUv:Te&&f(_.lightMap.channel),bumpMapUv:He&&f(_.bumpMap.channel),normalMapUv:Je&&f(_.normalMap.channel),displacementMapUv:Gt&&f(_.displacementMap.channel),emissiveMapUv:xt&&f(_.emissiveMap.channel),metalnessMapUv:$t&&f(_.metalnessMap.channel),roughnessMapUv:sn&&f(_.roughnessMap.channel),anisotropyMapUv:Ge&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:R&&f(_.sheenRoughnessMap.channel),specularMapUv:N&&f(_.specularMap.channel),specularColorMapUv:$&&f(_.specularColorMap.channel),specularIntensityMapUv:T&&f(_.specularIntensityMap.channel),transmissionMapUv:H&&f(_.transmissionMap.channel),thicknessMapUv:W&&f(_.thicknessMap.channel),alphaMapUv:ce&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Je||on),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(fe||ce),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Je===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&je.getTransfer(_.map.colorSpace)===st,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&je.getTransfer(_.emissiveMap.colorSpace)===st,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ye&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&_.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=h[_.type],D;if(b){let I=Gn[b];D=jd.clone(I.uniforms)}else D=_.uniforms;return D}function A(_,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new $y(n,b,_,r),l.push(D),u.set(b,D)),D}function E(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function v(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:v}}function jy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,x,m,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=g,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function c(h,f,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let A=a(h,f,g,x,m,p);g.transmission>0?i.push(A):g.transparent===!0?r.push(A):t.push(A)}function l(h,f,g,x,m,p){let y=a(h,f,g,x,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||ev),i.length>1&&i.sort(f||vf),r.length>1&&r.sort(f||vf)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function tv(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Mf,n.set(i,[o])):r>=s.length?(o=new Mf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Oe};break;case"SpotLight":t={position:new G,direction:new G,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function iv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ov(n){let e=new nv,t=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let r=new G,s=new $e,o=new $e;function a(l){let u=0,d=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,A=0,E=0,w=0,v=0,_=0,b=0,D=0,I=0;l.sort(sv);for(let F=0,z=l.length;F<z;F++){let C=l[F],B=C.color,X=C.intensity,V=C.distance,re=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Mi?re=C.shadow.map.texture:re=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=B.r*X,d+=B.g*X,h+=B.b*X;else if(C.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(C.sh.coefficients[Q],X);I++}else if(C.isSunLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,Y=t.get(C);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=re;let ne=te.getViewportCount();for(let ee=0;ee<ne;ee++)i.sunShadowMatrix[x+ee]=te.getMatrix(ee),i.sunShadowCascade[x+ee]=te._cascadeData[ee];x+=ne,g++}i.sun[f]=Q,f++}else if(C.isDirectionalLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,Y=t.get(C);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=Q,m++}else if(C.isSpotLight){let Q=e.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(B).multiplyScalar(X),Q.distance=V,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,i.spot[y]=Q;let te=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,te.updateMatrices(C),C.castShadow&&D++),i.spotLightMatrix[y]=te.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=re,_++}y++}else if(C.isRectAreaLight){let Q=e.get(C);Q.color.copy(B).multiplyScalar(X),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=Q,A++}else if(C.isPointLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let te=C.shadow,Y=t.get(C);Y.shadowIntensity=te.intensity,Y.shadowBias=te.bias,Y.shadowNormalBias=te.normalBias,Y.shadowRadius=te.radius,Y.shadowMapSize=te.mapSize,Y.shadowCameraNear=te.camera.near,Y.shadowCameraFar=te.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=re,i.pointShadowMatrix[p]=C.shadow.matrix,v++}i.point[p]=Q,p++}else if(C.isHemisphereLight){let Q=e.get(C);Q.skyColor.copy(C.color).multiplyScalar(X),Q.groundColor.copy(C.groundColor).multiplyScalar(X),i.hemi[E]=Q,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==A||L.hemiLength!==E||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=A,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=I,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=y,L.rectAreaLength=A,L.hemiLength=E,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=I,i.version=rv++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,A=l.length;y<A;y++){let E=l[y];if(E.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),d++}else if(E.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),h++}else if(E.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(E.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function Sf(n){let e=new ov(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function av(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sf(n),e.set(r,[a])):s>=o.length?(a=new Sf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var lv=`void main() {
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
}`,uv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],hv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],bf=new $e,Fs=new G,du=new G;function dv(n,e,t){let i=new mi,r=new We,s=new We,o=new _t,a=new aa,c=new la,l={},u=t.maxTextureSize,d={[vi]:Ht,[Ht]:vi,[en]:en},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ni;let p=this.type;this.render=function(v,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===gd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ni);let D=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=p!==this.type;z&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=v.length;C<B;C++){let X=v[C],V=X.shadow;if(V===void 0){ke("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let re=V.getFrameExtents();r.multiply(re),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,V.mapSize.y=s.y));let Q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||z===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Rr){if(X.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(r.x,r.y,{format:Mi,type:Cn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new ti(r.x,r.y,vn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=Qn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut}else X.isPointLight?(V.map=new ks(r.x),V.map.depthTexture=new ys(r.x,Rn)):(V.map=new pn(r.x,r.y),V.map.depthTexture=new ti(r.x,r.y,Rn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=Qn,this.type===Ni?(V.map.depthTexture.compareFunction=Q?Kc:Jc,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,b);let Y=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let ne=0;ne<te;ne++){let ee=V.getCamera(ne);if(X.isPointLight){let O=V.camera,se=V.matrix,oe=X.distance||O.far;oe!==O.far&&(O.far=oe,O.updateProjectionMatrix()),Fs.setFromMatrixPosition(X.matrixWorld),O.position.copy(Fs),du.copy(O.position),du.add(uv[ne]),O.up.copy(hv[ne]),O.lookAt(du),O.updateMatrixWorld(),se.makeTranslation(-Fs.x,-Fs.y,-Fs.z),bf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V._frustum.setFromProjectionMatrix(bf,O.coordinateSystem,O.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(V.map),n.clear());let O=V.getViewport(ne);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),F.viewport(o)}i=V.getFrustum(ne),E(_,b,ee,X,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Rr&&y(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,I,L)};function y(v,_){let b=e.update(x);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new pn(r.x,r.y,{format:Mi,type:Cn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function A(v,_,b,D){let I=null,L=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)I=L;else if(I=b.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=I.uuid,z=_.uuid,C=l[F];C===void 0&&(C={},l[F]=C);let B=C[z];B===void 0&&(B=I.clone(),C[z]=B,_.addEventListener("dispose",w)),I=B}if(I.visible=_.visible,I.wireframe=_.wireframe,D===Rr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=b}return I}function E(v,_,b,D,I,L){if(v.visible===!1)return;if(v.layers.test(I)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Rr)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let C=e.update(v),B=v.material;if(Array.isArray(B)){let X=C.groups;for(let V=0,re=X.length;V<re;V++){let Q=X[V],te=B[Q.materialIndex];if(te&&te.visible){let Y=A(v,te,D,L);v.onBeforeShadow(n,v,_,b,C,Y,Q),n.renderBufferDirect(b,null,C,Y,v,Q),v.onAfterShadow(n,v,_,b,C,Y,Q)}}}else if(B.visible){let X=A(v,B,D,L);v.onBeforeShadow(n,v,_,b,C,X,null),n.renderBufferDirect(b,null,C,X,v,null),v.onAfterShadow(n,v,_,b,C,X,null)}}let z=v.children;for(let C=0,B=z.length;C<B;C++)E(z[C],_,b,D,I,L)}function w(v){v.target.removeEventListener("dispose",w);for(let b in l){let D=l[b],I=v.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function fv(n,e){function t(){let T=!1,H=new _t,W=null,de=new _t(0,0,0,0);return{setMask:function(ce){W!==ce&&!T&&(n.colorMask(ce,ce,ce,ce),W=ce)},setLocked:function(ce){T=ce},setClear:function(ce,pe,Le,Ye,le){le===!0&&(ce*=Ye,pe*=Ye,Le*=Ye),H.set(ce,pe,Le,Ye),de.equals(H)===!1&&(n.clearColor(ce,pe,Le,Ye),de.copy(H))},reset:function(){T=!1,W=null,de.set(-1,0,0,0)}}}function i(){let T=!1,H=!1,W=null,de=null,ce=null;return{setReversed:function(pe){if(H!==pe){let Le=e.get("EXT_clip_control");pe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),H=pe;let Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return H},setTest:function(pe){pe?ue(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(pe){W!==pe&&!T&&(n.depthMask(pe),W=pe)},setFunc:function(pe){if(H&&(pe=qd[pe]),de!==pe){switch(pe){case Ho:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=pe}},setLocked:function(pe){T=pe},setClear:function(pe){ce!==pe&&(ce=pe,H&&(pe=1-pe),n.clearDepth(pe))},reset:function(){T=!1,W=null,de=null,ce=null,H=!1}}}function r(){let T=!1,H=null,W=null,de=null,ce=null,pe=null,Le=null,Ye=null,le=null;return{setTest:function(Ue){T||(Ue?ue(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Ue){H!==Ue&&!T&&(n.stencilMask(Ue),H=Ue)},setFunc:function(Ue,qe,be){(W!==Ue||de!==qe||ce!==be)&&(n.stencilFunc(Ue,qe,be),W=Ue,de=qe,ce=be)},setOp:function(Ue,qe,be){(pe!==Ue||Le!==qe||Ye!==be)&&(n.stencilOp(Ue,qe,be),pe=Ue,Le=qe,Ye=be)},setLocked:function(Ue){T=Ue},setClear:function(Ue){le!==Ue&&(n.clearStencil(Ue),le=Ue)},reset:function(){T=!1,H=null,W=null,de=null,ce=null,pe=null,Le=null,Ye=null,le=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,A=null,E=null,w=null,v=null,_=null,b=new Oe(0,0,0),D=0,I=!1,L=null,F=null,z=null,C=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=re>=2);let te=null,Y={},ne=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),O=new _t().fromArray(ne),se=new _t().fromArray(ee);function oe(T,H,W,de){let ce=new Uint8Array(4),pe=n.createTexture();n.bindTexture(T,pe),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<W;Le++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(H,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(H+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return pe}let ve={};ve[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(yr),He(!1),Je(Ic),ue(n.CULL_FACE),Be(Ui);function ue(T){u[T]!==!0&&(n.enable(T),u[T]=!0)}function Re(T){u[T]!==!1&&(n.disable(T),u[T]=!1)}function ae(T,H){return h[T]!==H?(n.bindFramebuffer(T,H),h[T]=H,T===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=H),T===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=H),!0):!1}function fe(T,H){let W=g,de=!1;if(T){W=f.get(H),W===void 0&&(W=[],f.set(H,W));let ce=T.textures;if(W.length!==ce.length||W[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Le=ce.length;pe<Le;pe++)W[pe]=n.COLOR_ATTACHMENT0+pe;W.length=ce.length,de=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,de=!0);de&&n.drawBuffers(W)}function Ae(T){return x!==T?(n.useProgram(T),x=T,!0):!1}let Se={[Oi]:n.FUNC_ADD,[xd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};Se[yd]=n.MIN,Se[vd]=n.MAX;let ge={[Md]:n.ZERO,[Cs]:n.ONE,[Sd]:n.SRC_COLOR,[Uc]:n.SRC_ALPHA,[Rd]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[Ed]:n.DST_ALPHA,[bd]:n.ONE_MINUS_SRC_COLOR,[Pr]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Pd]:n.ONE_MINUS_CONSTANT_COLOR,[Id]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function Be(T,H,W,de,ce,pe,Le,Ye,le,Ue){if(T===Ui){m===!0&&(Re(n.BLEND),m=!1);return}if(m===!1&&(ue(n.BLEND),m=!0),T!==Sa){if(T!==p||Ue!==I){if((y!==Oi||w!==Oi)&&(n.blendEquation(n.FUNC_ADD),y=Oi,w=Oi),Ue)switch(T){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",T);break}else switch(T){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",T);break}A=null,E=null,v=null,_=null,b.set(0,0,0),D=0,p=T,I=Ue}return}ce=ce||H,pe=pe||W,Le=Le||de,(H!==y||ce!==w)&&(n.blendEquationSeparate(Se[H],Se[ce]),y=H,w=ce),(W!==A||de!==E||pe!==v||Le!==_)&&(n.blendFuncSeparate(ge[W],ge[de],ge[pe],ge[Le]),A=W,E=de,v=pe,_=Le),(Ye.equals(b)===!1||le!==D)&&(n.blendColor(Ye.r,Ye.g,Ye.b,le),b.copy(Ye),D=le),p=T,I=!1}function Te(T,H){T.side===en?Re(n.CULL_FACE):ue(n.CULL_FACE);let W=T.side===Ht;H&&(W=!W),He(W),T.blending===Cr&&T.transparent===!1?Be(Ui):Be(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),s.setMask(T.colorWrite);let de=T.stencilWrite;a.setTest(de),de&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),xt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(T){L!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),L=T)}function Je(T){T!==pd?(ue(n.CULL_FACE),T!==F&&(T===Ic?n.cullFace(n.BACK):T===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),F=T}function Gt(T){T!==z&&(V&&n.lineWidth(T),z=T)}function xt(T,H,W){T?(ue(n.POLYGON_OFFSET_FILL),(C!==H||B!==W)&&(C=H,B=W,o.getReversed()&&(H=-H,W=-W),n.polygonOffset(H,W))):Re(n.POLYGON_OFFSET_FILL)}function $t(T){T?ue(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function sn(T){T===void 0&&(T=n.TEXTURE0+X-1),te!==T&&(n.activeTexture(T),te=T)}function on(T,H,W){W===void 0&&(te===null?W=n.TEXTURE0+X-1:W=te);let de=Y[W];de===void 0&&(de={type:void 0,texture:void 0},Y[W]=de),(de.type!==T||de.texture!==H)&&(te!==W&&(n.activeTexture(W),te=W),n.bindTexture(T,H||ve[T]),de.type=T,de.texture=H)}function k(){let T=Y[te];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(T){ze("WebGLState:",T)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch(T){ze("WebGLState:",T)}}function pt(){try{n.texSubImage2D(...arguments)}catch(T){ze("WebGLState:",T)}}function xe(){try{n.texSubImage3D(...arguments)}catch(T){ze("WebGLState:",T)}}function bt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){ze("WebGLState:",T)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(T){ze("WebGLState:",T)}}function Ge(){try{n.texStorage2D(...arguments)}catch(T){ze("WebGLState:",T)}}function P(){try{n.texStorage3D(...arguments)}catch(T){ze("WebGLState:",T)}}function M(){try{n.texImage2D(...arguments)}catch(T){ze("WebGLState:",T)}}function q(){try{n.texImage3D(...arguments)}catch(T){ze("WebGLState:",T)}}function he(T){return d[T]!==void 0?d[T]:n.getParameter(T)}function ie(T,H){d[T]!==H&&(n.pixelStorei(T,H),d[T]=H)}function me(T){O.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),O.copy(T))}function _e(T){se.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),se.copy(T))}function R(T,H){let W=l.get(H);W===void 0&&(W=new WeakMap,l.set(H,W));let de=W.get(T);de===void 0&&(de=n.getUniformBlockIndex(H,T.name),n.uniformBlockBinding(H,de,de),W.set(T,de))}function N(T,H,W){let ce=l.get(H).get(T);c[ce]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,W),c[ce]=W)}function $(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,Y={},h={},c={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,A=null,E=null,w=null,v=null,_=null,b=new Oe(0,0,0),D=0,I=!1,L=null,F=null,z=null,C=null,B=null,O.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Re,bindFramebuffer:ae,drawBuffers:fe,useProgram:Ae,setBlending:Be,setMaterial:Te,setFlipSided:He,setCullFace:Je,setLineWidth:Gt,setPolygonOffset:xt,setScissorTest:$t,activeTexture:sn,bindTexture:on,unbindTexture:k,compressedTexImage2D:Pt,compressedTexImage3D:ht,texImage2D:M,texImage3D:q,pixelStorei:ie,getParameter:he,updateUBOMapping:R,uniformBlockBinding:N,texStorage2D:Ge,texStorage3D:P,texSubImage2D:pt,texSubImage3D:xe,compressedTexSubImage2D:bt,compressedTexSubImage3D:Fe,scissor:me,viewport:_e,reset:$}}function pv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function p(P,M){return m?new OffscreenCanvas(P,M):as("canvas")}function y(P,M,q){let he=1,ie=Ge(P);if((ie.width>q||ie.height>q)&&(he=q/Math.max(ie.width,ie.height)),he<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let me=Math.floor(he*ie.width),_e=Math.floor(he*ie.height);h===void 0&&(h=p(me,_e));let R=M?p(me,_e):h;return R.width=me,R.height=_e,R.getContext("2d").drawImage(P,0,0,me,_e),ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+me+"x"+_e+")."),R}else return"data"in P&&ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function A(P){return P.generateMipmaps}function E(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,M,q,he,ie,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;he&&(_e=e.get("EXT_texture_norm16"),_e||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let R=M;if(M===n.RED&&(q===n.FLOAT&&(R=n.R32F),q===n.HALF_FLOAT&&(R=n.R16F),q===n.UNSIGNED_BYTE&&(R=n.R8),q===n.UNSIGNED_SHORT&&_e&&(R=_e.R16_EXT),q===n.SHORT&&_e&&(R=_e.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(R=n.R8UI),q===n.UNSIGNED_SHORT&&(R=n.R16UI),q===n.UNSIGNED_INT&&(R=n.R32UI),q===n.BYTE&&(R=n.R8I),q===n.SHORT&&(R=n.R16I),q===n.INT&&(R=n.R32I)),M===n.RG&&(q===n.FLOAT&&(R=n.RG32F),q===n.HALF_FLOAT&&(R=n.RG16F),q===n.UNSIGNED_BYTE&&(R=n.RG8),q===n.UNSIGNED_SHORT&&_e&&(R=_e.RG16_EXT),q===n.SHORT&&_e&&(R=_e.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(R=n.RG8UI),q===n.UNSIGNED_SHORT&&(R=n.RG16UI),q===n.UNSIGNED_INT&&(R=n.RG32UI),q===n.BYTE&&(R=n.RG8I),q===n.SHORT&&(R=n.RG16I),q===n.INT&&(R=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(R=n.RGB8UI),q===n.UNSIGNED_SHORT&&(R=n.RGB16UI),q===n.UNSIGNED_INT&&(R=n.RGB32UI),q===n.BYTE&&(R=n.RGB8I),q===n.SHORT&&(R=n.RGB16I),q===n.INT&&(R=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(R=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(R=n.RGBA16UI),q===n.UNSIGNED_INT&&(R=n.RGBA32UI),q===n.BYTE&&(R=n.RGBA8I),q===n.SHORT&&(R=n.RGBA16I),q===n.INT&&(R=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&_e&&(R=_e.RGB16_EXT),q===n.SHORT&&_e&&(R=_e.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(R=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(R=n.R11F_G11F_B10F)),M===n.RGBA){let N=me?os:je.getTransfer(ie);q===n.FLOAT&&(R=n.RGBA32F),q===n.HALF_FLOAT&&(R=n.RGBA16F),q===n.UNSIGNED_BYTE&&(R=N===st?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&_e&&(R=_e.RGBA16_EXT),q===n.SHORT&&_e&&(R=_e.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(R=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(R=n.RGB5_A1)}return(R===n.R16F||R===n.R32F||R===n.RG16F||R===n.RG32F||R===n.RGBA16F||R===n.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function _(P,M){let q;return P?M===null||M===Rn||M===Bi?q=n.DEPTH24_STENCIL8:M===vn?q=n.DEPTH32F_STENCIL8:M===Lr&&(q=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Rn||M===Bi?q=n.DEPTH_COMPONENT24:M===vn?q=n.DEPTH_COMPONENT32F:M===Lr&&(q=n.DEPTH_COMPONENT16),q}function b(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==Ot?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function D(P){let M=new WeakRef(P);i.get(P).__ref=M,g.add(M),x.register(P,M,M)}function I(P){let M=i.get(P).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function L(P){z(P.target)}function F(P){C(P.target)}function z(P){P.removeEventListener("dispose",L),I(P),X(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function C(P){P.removeEventListener("dispose",F),I(P),re(P)}function B(){for(let P of g){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):z(M))}g.clear(),d.clear()}function X(P){let M=i.get(P);if(M.__webglInit===void 0)return;let q=P.source,he=f.get(q);if(he){let ie=he[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(P),Object.keys(he).length===0&&f.delete(q)}i.remove(P)}function V(P){let M=i.get(P);n.deleteTexture(M.__webglTexture);let q=P.source,he=f.get(q);delete he[M.__cacheKey],o.memory.textures--}function re(P){let M=i.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&z(q),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let me=0;me<M.__webglFramebuffer[ie].length;me++)n.deleteFramebuffer(M.__webglFramebuffer[ie][me]);else n.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[ie]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let he=P.textures;for(let ie=0,me=he.length;ie<me;ie++){let _e=i.get(he[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(he[ie])}i.remove(P)}let Q=0;function te(){Q=0}function Y(){return Q}function ne(P){Q=P}function ee(){let P=Q;return P>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,P}function O(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function se(P,M){let q=i.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let he=P.image;if(he===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(q,P,M);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function oe(P,M){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Te(q,P,M);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function ve(P,M){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Te(q,P,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function ue(P,M){let q=i.get(P);if(P.version>0&&q.__version!==P.version){He(q,P,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let Re={[Zo]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},ae={[Ut]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Ps]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},fe={[kd]:n.NEVER,[Qc]:n.ALWAYS,[zd]:n.LESS,[Jc]:n.LEQUAL,[Hd]:n.EQUAL,[Kc]:n.GEQUAL,[Gd]:n.GREATER,[Vd]:n.NOTEQUAL};function Ae(P,M){if(M.type===vn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ot||M.magFilter===Ta||M.magFilter===Ps||M.magFilter===ri||M.minFilter===Ot||M.minFilter===Ta||M.minFilter===Ps||M.minFilter===ri)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Re[M.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Re[M.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Re[M.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ae[M.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ut||M.minFilter!==Ps&&M.minFilter!==ri||M.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Se(P,M){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",L),D(M));let he=M.source,ie=f.get(he);ie===void 0&&(ie={},f.set(he,ie));let me=O(M);if(me!==P.__cacheKey){ie[me]===void 0&&(ie[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[me].usedTimes++;let _e=ie[P.__cacheKey];_e!==void 0&&(ie[P.__cacheKey].usedTimes--,_e.usedTimes===0&&V(M)),P.__cacheKey=me,P.__webglTexture=ie[me].texture}return q}function ge(P,M,q){return Math.floor(Math.floor(P/q)/M)}function Be(P,M,q,he){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,he,M.data);else{me.sort((T,H)=>T.start-H.start);let _e=0;for(let T=1;T<me.length;T++){let H=me[_e],W=me[T],de=H.start+H.count,ce=ge(W.start,M.width,4),pe=ge(H.start,M.width,4);W.start<=de+1&&ce===pe&&ge(W.start+W.count-1,M.width,4)===ce?H.count=Math.max(H.count,W.start+W.count-H.start):(++_e,me[_e]=W)}me.length=_e+1;let R=t.getParameter(n.UNPACK_ROW_LENGTH),N=t.getParameter(n.UNPACK_SKIP_PIXELS),$=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let T=0,H=me.length;T<H;T++){let W=me[T],de=Math.floor(W.start/4),ce=Math.ceil(W.count/4),pe=de%M.width,Le=Math.floor(de/M.width),Ye=ce,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,pe,Le,Ye,le,q,he,M.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,R),t.pixelStorei(n.UNPACK_SKIP_PIXELS,N),t.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function Te(P,M,q){let he=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(he=n.TEXTURE_3D);let ie=Se(P,M),me=M.source;t.bindTexture(he,P.__webglTexture,n.TEXTURE0+q);let _e=i.get(me);if(me.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let le=je.getPrimaries(je.workingColorSpace),Ue=M.colorSpace===oi?null:je.getPrimaries(M.colorSpace),qe=M.colorSpace===oi||le===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let N=y(M.image,!1,r.maxTextureSize);N=Fe(M,N);let $=s.convert(M.format,M.colorSpace),T=s.convert(M.type),H=v(M.internalFormat,$,T,M.normalized,M.colorSpace,M.isVideoTexture);Ae(he,M);let W,de=M.mipmaps,ce=M.isVideoTexture!==!0,pe=_e.__version===void 0||ie===!0,Le=me.dataReady,Ye=b(M,N);if(M.isDepthTexture)H=_(M.format===si,M.type),pe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,H,N.width,N.height):t.texImage2D(n.TEXTURE_2D,0,H,N.width,N.height,0,$,T,null));else if(M.isDataTexture)if(de.length>0){ce&&pe&&t.texStorage2D(n.TEXTURE_2D,Ye,H,de[0].width,de[0].height);for(let le=0,Ue=de.length;le<Ue;le++)W=de[le],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,W.width,W.height,$,T,W.data):t.texImage2D(n.TEXTURE_2D,le,H,W.width,W.height,0,$,T,W.data);M.generateMipmaps=!1}else ce?(pe&&t.texStorage2D(n.TEXTURE_2D,Ye,H,N.width,N.height),Le&&Be(M,N,$,T)):t.texImage2D(n.TEXTURE_2D,0,H,N.width,N.height,0,$,T,N.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,H,de[0].width,de[0].height,N.depth);for(let le=0,Ue=de.length;le<Ue;le++)if(W=de[le],M.format!==Pn)if($!==null)if(ce){if(Le)if(M.layerUpdates.size>0){let qe=su(W.width,W.height,M.format,M.type);for(let be of M.layerUpdates){let lt=W.data.subarray(be*qe/W.data.BYTES_PER_ELEMENT,(be+1)*qe/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,be,W.width,W.height,1,$,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,W.width,W.height,N.depth,$,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,H,W.width,W.height,N.depth,0,W.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,W.width,W.height,N.depth,$,T,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,H,W.width,W.height,N.depth,0,$,T,W.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&pe&&t.texStorage2D(n.TEXTURE_2D,Ye,H,de[0].width,de[0].height);for(let le=0,Ue=de.length;le<Ue;le++)W=de[le],M.format!==Pn?$!==null?ce?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,W.width,W.height,$,W.data):t.compressedTexImage2D(n.TEXTURE_2D,le,H,W.width,W.height,0,W.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Le&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,W.width,W.height,$,T,W.data):t.texImage2D(n.TEXTURE_2D,le,H,W.width,W.height,0,$,T,W.data)}else if(M.isDataArrayTexture)if(ce){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,H,N.width,N.height,N.depth),Le)if(M.layerUpdates.size>0){let le=su(N.width,N.height,M.format,M.type);for(let Ue of M.layerUpdates){let qe=N.data.subarray(Ue*le/N.data.BYTES_PER_ELEMENT,(Ue+1)*le/N.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,N.width,N.height,1,$,T,qe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,$,T,N.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,N.width,N.height,N.depth,0,$,T,N.data);else if(M.isData3DTexture)ce?(pe&&t.texStorage3D(n.TEXTURE_3D,Ye,H,N.width,N.height,N.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,$,T,N.data)):t.texImage3D(n.TEXTURE_3D,0,H,N.width,N.height,N.depth,0,$,T,N.data);else if(M.isFramebufferTexture){if(pe)if(ce)t.texStorage2D(n.TEXTURE_2D,Ye,H,N.width,N.height);else{let le=N.width,Ue=N.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(n.TEXTURE_2D,qe,H,le,Ue,0,$,T,null),le>>=1,Ue>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),N.parentNode!==le){le.appendChild(N),d.add(M),le.onpaint=Ue=>{let qe=Ue.changedElements;for(let be of d)qe.includes(be.image)&&(be.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,N);else{let qe=n.RGBA,be=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,be,lt,N)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ce&&pe){let le=Ge(de[0]);t.texStorage2D(n.TEXTURE_2D,Ye,H,le.width,le.height)}for(let le=0,Ue=de.length;le<Ue;le++)W=de[le],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,$,T,W):t.texImage2D(n.TEXTURE_2D,le,H,$,T,W);M.generateMipmaps=!1}else if(ce){if(pe){let le=Ge(N);t.texStorage2D(n.TEXTURE_2D,Ye,H,le.width,le.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$,T,N)}else t.texImage2D(n.TEXTURE_2D,0,H,$,T,N);A(M)&&M.mipmapsAutoUpdate===!0&&E(he),_e.__version=me.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function He(P,M,q){if(M.image.length!==6)return;let he=Se(P,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let me=i.get(ie);if(ie.version!==me.__version||he===!0){t.activeTexture(n.TEXTURE0+q);let _e=je.getPrimaries(je.workingColorSpace),R=M.colorSpace===oi?null:je.getPrimaries(M.colorSpace),N=M.colorSpace===oi||_e===R?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let $=M.isCompressedTexture||M.image[0].isCompressedTexture,T=M.image[0]&&M.image[0].isDataTexture,H=[];for(let be=0;be<6;be++)!$&&!T?H[be]=y(M.image[be],!0,r.maxCubemapSize):H[be]=T?M.image[be].image:M.image[be],H[be]=Fe(M,H[be]);let W=H[0],de=s.convert(M.format,M.colorSpace),ce=s.convert(M.type),pe=v(M.internalFormat,de,ce,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,Ye=me.__version===void 0||he===!0,le=ie.dataReady,Ue=b(M,W);Ae(n.TEXTURE_CUBE_MAP,M);let qe;if(M.isDepthTexture){if(pe=_(M.format===si,M.type),Ye)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,W.width,W.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,W.width,W.height,0,de,ce,null)}else if($){Le&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,pe,W.width,W.height);for(let be=0;be<6;be++){qe=H[be].mipmaps;for(let lt=0;lt<qe.length;lt++){let It=qe[lt];M.format!==Pn?de!==null?Le?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,0,0,It.width,It.height,de,It.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,pe,It.width,It.height,0,It.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,0,0,It.width,It.height,de,ce,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt,pe,It.width,It.height,0,de,ce,It.data)}}}else{if(qe=M.mipmaps,Le&&Ye){qe.length>0&&Ue++;let be=Ge(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,pe,be.width,be.height)}for(let be=0;be<6;be++)if(T){Le?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,H[be].width,H[be].height,de,ce,H[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,H[be].width,H[be].height,0,de,ce,H[be].data);for(let lt=0;lt<qe.length;lt++){let li=qe[lt].image[be].image;Le?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,0,0,li.width,li.height,de,ce,li.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,pe,li.width,li.height,0,de,ce,li.data)}}else{Le?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de,ce,H[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,de,ce,H[be]);for(let lt=0;lt<qe.length;lt++){let It=qe[lt];Le?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,0,0,de,ce,It.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,lt+1,pe,de,ce,It.image[be])}}}A(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),me.__version=ie.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Je(P,M,q,he,ie,me){let _e=s.convert(q.format,q.colorSpace),R=s.convert(q.type),N=v(q.internalFormat,_e,R,q.normalized,q.colorSpace),$=i.get(M),T=i.get(q);if(T.__renderTarget=M,!$.__hasExternalTextures){let H=Math.max(1,M.width>>me),W=Math.max(1,M.height>>me);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,me,N,H,W,M.depth,0,_e,R,null):t.texImage2D(ie,me,N,H,W,0,_e,R,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ie,T.__webglTexture,0,pt(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ie,T.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(P,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),M.depthBuffer){let he=M.depthTexture,ie=he&&he.isDepthTexture?he.type:null,me=_(M.stencilBuffer,ie),_e=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(M),me,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(M),me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,P)}else{let he=M.textures;for(let ie=0;ie<he.length;ie++){let me=he[ie],_e=s.convert(me.format,me.colorSpace),R=s.convert(me.type),N=v(me.internalFormat,_e,R,me.normalized,me.colorSpace);xe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(M),N,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(M),N,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,N,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(P,M,q){let he=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let me=he?M.depthTexture.image[0]:M.depthTexture.image;(!ie.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),he?ue(M.depthTexture,0):se(M.depthTexture,0);let _e=ie.__webglTexture,R=pt(M),N=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,$=M.depthTexture.format===si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qn)xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,N,_e,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,$,N,_e,0);else if(M.depthTexture.format===si)xe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,N,_e,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,$,N,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(P){let M=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),he){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,he.removeEventListener("dispose",ie)};he.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=he}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let he=0;he<6;he++)xt(M.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?xt(M.__webglFramebuffer[0],P,0):xt(M.__webglFramebuffer,P,0);else if(q){M.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[he]),M.__webglDepthbuffer[he]===void 0)M.__webglDepthbuffer[he]=n.createRenderbuffer(),Gt(M.__webglDepthbuffer[he],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Gt(M.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(P,M,q){let he=i.get(P);M!==void 0&&Je(he.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&$t(P)}function on(P){let M=P.texture,q=i.get(P),he=i.get(M);P.addEventListener("dispose",F),D(P);let ie=P.textures,me=P.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=M.version,o.memory.textures++),me){q.__webglFramebuffer=[];for(let R=0;R<6;R++)if(M.mipmaps.length>0){q.__webglFramebuffer[R]=[];for(let N=0;N<M.mipmaps.length;N++)q.__webglFramebuffer[R][N]=n.createFramebuffer()}else q.__webglFramebuffer[R]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let R=0;R<M.mipmaps.length;R++)q.__webglFramebuffer[R]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let R=0,N=ie.length;R<N;R++){let $=i.get(ie[R]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&xe(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let R=0;R<ie.length;R++){let N=ie[R];q.__webglColorRenderbuffer[R]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[R]);let $=s.convert(N.format,N.colorSpace),T=s.convert(N.type),H=v(N.internalFormat,$,T,N.normalized,N.colorSpace,P.isXRRenderTarget===!0),W=pt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,H,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,q.__webglColorRenderbuffer[R])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ae(n.TEXTURE_CUBE_MAP,M);for(let R=0;R<6;R++)if(M.mipmaps.length>0)for(let N=0;N<M.mipmaps.length;N++)Je(q.__webglFramebuffer[R][N],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,N);else Je(q.__webglFramebuffer[R],P,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);A(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let R=0,N=ie.length;R<N;R++){let $=ie[R],T=i.get($),H=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,T.__webglTexture),Ae(H,$),Je(q.__webglFramebuffer,P,$,n.COLOR_ATTACHMENT0+R,H,0),A($)&&E(H)}t.unbindTexture()}else{let R=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(R=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,he.__webglTexture),Ae(R,M),M.mipmaps.length>0)for(let N=0;N<M.mipmaps.length;N++)Je(q.__webglFramebuffer[N],P,M,n.COLOR_ATTACHMENT0,R,N);else Je(q.__webglFramebuffer,P,M,n.COLOR_ATTACHMENT0,R,0);A(M)?E(R):M.mipmaps.length>0&&n.texParameteri(R,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&$t(P)}function k(P){let M=P.textures;for(let q=0,he=M.length;q<he;q++){let ie=M[q];if(A(ie)&&ie.mipmapsAutoUpdate===!0){let me=w(P),_e=i.get(ie).__webglTexture;t.bindTexture(me,_e),E(me),t.unbindTexture()}}}let Pt=[];function ht(P){if(P.samples>0){if(xe(P)===!1){let M=P.textures,q=P.width,he=P.height,ie=n.COLOR_BUFFER_BIT,me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(P),R=M.length>1;if(R)for(let $=0;$<M.length;$++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let $=0;$<M.length;$++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),R){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[$]);let T=i.get(M[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,q,he,0,0,q,he,ie,n.NEAREST),c===!0&&(Pt.length=0,Pt.push(n.COLOR_ATTACHMENT0+$),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Pt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),R)for(let $=0;$<M.length;$++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,_e.__webglColorRenderbuffer[$]);let T=i.get(M[$]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,T,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pt(P){return Math.min(r.maxSamples,P.samples)}function xe(P){let M=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(P){let M=o.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Fe(P,M){let q=P.colorSpace,he=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ss&&q!==oi&&(je.getTransfer(q)===st?(he!==Pn||ie!==ln)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",q)),M}function Ge(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=te,this.getTextureUnits=Y,this.setTextureUnits=ne,this.setTexture2D=se,this.setTexture2DArray=oe,this.setTexture3D=ve,this.setTextureCube=ue,this.rebindTextures=sn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=xe,this.dispose=B}function mv(n,e){function t(i,r=oi){let s,o=je.getTransfer(r);if(i===ln)return n.UNSIGNED_BYTE;if(i===Ra)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wc)return n.BYTE;if(i===Xc)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Aa)return n.INT;if(i===Rn)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===Zc)return n.ALPHA;if(i===$c)return n.RGB;if(i===Pn)return n.RGBA;if(i===Qn)return n.DEPTH_COMPONENT;if(i===si)return n.DEPTH_STENCIL;if(i===Pa)return n.RED;if(i===Ia)return n.RED_INTEGER;if(i===Mi)return n.RG;if(i===La)return n.RG_INTEGER;if(i===Da)return n.RGBA_INTEGER;if(i===Is||i===Ls||i===Ds||i===Ns)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Ua||i===Oa||i===Fa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===ka||i===za||i===Ha||i===Ga||i===Us||i===Va)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ba||i===ka)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===za)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ha)return s.COMPRESSED_R11_EAC;if(i===Ga)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Us)return s.COMPRESSED_RG11_EAC;if(i===Va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wa||i===Xa||i===Ya||i===qa||i===Za||i===$a||i===Ja||i===Ka||i===Qa||i===ja||i===el||i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wa)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xa)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ja)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ka)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===sl||i===ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rl)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ll||i===Os||i===cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===al)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Os)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var gv=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Un{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding!="undefined",m=new yu,p={},y=t.getContextAttributes(),A=null,E=null,w=[],v=[],_=new We,b=null,D=null,I=new fn;I.viewport=new _t;let L=new fn;L.viewport=new _t;let F=[I,L],z=new va,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let se=w[O];return se===void 0&&(se=new br,w[O]=se),se.getTargetRaySpace()},this.getControllerGrip=function(O){let se=w[O];return se===void 0&&(se=new br,w[O]=se),se.getGripSpace()},this.getHand=function(O){let se=w[O];return se===void 0&&(se=new br,w[O]=se),se.getHandSpace()};function X(O){let se=v.indexOf(O.inputSource);if(se===-1)return;let oe=w[se];oe!==void 0&&(oe.update(O.inputSource,O.frame,l||o),oe.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",re);for(let O=0;O<w.length;O++){let se=v[O];se!==null&&(v[O]=null,w[O].disconnect(se))}C=null,B=null,m.reset();for(let O in p)delete p[O];if(e.setRenderTarget(A),f=null,h=null,d=null,r=null,E=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",V),r.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ve=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?si:Qn,ve=y.stencil?Bi:Rn);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Re),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new pn(h.textureWidth,h.textureHeight,{format:Pn,type:ln,depthTexture:new ti(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new pn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(O){for(let se=0;se<O.removed.length;se++){let oe=O.removed[se],ve=v.indexOf(oe);ve>=0&&(v[ve]=null,w[ve].disconnect(oe))}for(let se=0;se<O.added.length;se++){let oe=O.added[se],ve=v.indexOf(oe);if(ve===-1){for(let Re=0;Re<w.length;Re++)if(Re>=v.length){v.push(oe),ve=Re;break}else if(v[Re]===null){v[Re]=oe,ve=Re;break}if(ve===-1)break}let ue=w[ve];ue&&ue.connect(oe)}}function Q(O,se){se===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(se.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let se=O.near,oe=O.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),z.near=L.near=I.near=se,z.far=L.far=I.far=oe,(C!==z.near||B!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,B=z.far),z.layers.mask=O.layers.mask|6,I.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let ve=O.parent,ue=z.cameras;Q(z,ve);for(let Re=0;Re<ue.length;Re++)Q(ue[Re],ve);z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),te(O,z,ve)};function te(O,se,oe){oe===null?O.matrix.copy(se.matrixWorld):(O.matrix.copy(oe.matrixWorld),O.matrix.invert(),O.matrix.multiply(se.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(se.projectionMatrix),O.projectionMatrixInverse.copy(se.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ko*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(O){c=O,h!==null&&(h.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(O){return p[O]};let Y=null;function ne(O,se){if(u=se.getViewerPose(l||o),g=se,u!==null){let oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ve=!1;oe.length!==z.cameras.length&&(z.cameras.length=0,ve=!0);for(let fe=0;fe<oe.length;fe++){let Ae=oe[fe],Se=null;if(f!==null)Se=f.getViewport(Ae);else{let Be=d.getViewSubImage(h,Ae);Se=Be.viewport,fe===0&&(e.setRenderTargetTextures(E,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(E))}let ge=F[fe];ge===void 0&&(ge=new fn,ge.layers.enable(fe),ge.viewport=new _t,F[fe]=ge),ge.matrix.fromArray(Ae.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ae.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Se.x,Se.y,Se.width,Se.height),fe===0&&(z.matrix.copy(ge.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ve===!0&&z.cameras.push(ge)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let fe=d.getDepthInformation(oe[0]);fe&&fe.isValid&&fe.texture&&m.init(fe,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let fe=0;fe<oe.length;fe++){let Ae=oe[fe].camera;if(Ae){let Se=p[Ae];Se||(Se=new vs,p[Ae]=Se);let ge=d.getCameraImage(Ae);Se.sourceTexture=ge}}}}for(let oe=0;oe<w.length;oe++){let ve=v[oe],ue=w[oe];ve!==null&&ue!==void 0&&ue.update(ve,se,l||o)}Y&&Y(O,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let ee=new Ef;ee.setAnimationLoop(ne),this.setAnimationLoop=function(O){Y=O},this.dispose=function(){}}},_v=new $e,Nf=new Ve;Nf.set(-1,0,0,0,1,0,0,0,1);function yv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,A,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),A=y.envMap,E=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vv(n,e,t,i){let r={},s={};function o(y,A){let E=A.program;i.uniformBlockBinding(y,E,r[y.id])}function a(y,A){let E=r[y.id];E===void 0&&(g(y),E=c(y),r[y.id]=E,y.addEventListener("dispose",m));let w=A.program;i.updateUBOMapping(y,w);let v=e.render.frame;s[y.id]!==v&&(l(y),s[y.id]=v)}function c(y){let A=n.createBuffer(),E=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(y){let A=r[y.id],E=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let v=0,_=E.length;v<_;v++){let b=E[v];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)u(b[D],v,D,w);else u(b,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,A,E,w){if(h(y,A,E,w)===!0){let v=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let I=_[D],L=x(I,!0);d(I,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function d(y,A,E){typeof y=="number"||typeof y=="boolean"?A[E]=y:y.isMatrix3?(A[E]=y.elements[0],A[E+1]=y.elements[1],A[E+2]=y.elements[2],A[E+3]=0,A[E+4]=y.elements[3],A[E+5]=y.elements[4],A[E+6]=y.elements[5],A[E+7]=0,A[E+8]=y.elements[6],A[E+9]=y.elements[7],A[E+10]=y.elements[8],A[E+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-E),E):y.toArray(A,E)}function h(y,A,E,w){let v=y.value,_=A+"_"+E;if(Array.isArray(v)){w[_]===void 0&&(w[_]=[]);let b=w[_],D=!1;for(let I=0;I<v.length;I++)f(v[I],b,I)===!0&&(D=!0);return D}return f(v,w,_)}function f(y,A,E){if(A[E]===void 0)return typeof y=="number"||typeof y=="boolean"?A[E]=y:ArrayBuffer.isView(y)?A[E]=y.slice():A[E]=y.clone(),!0;{let w=A[E];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let A=y.uniforms,E=0,w=16;for(let _=0,b=A.length;_<b;_++){let D=Array.isArray(A[_])?A[_]:[A[_]];for(let I=0,L=D.length;I<L;I++){let F=D[I],z=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(A[_])||Array.isArray(F.value),B=E;for(let V=0,re=z.length;V<re;V++){let Q=z[V],te=x(Q,C),Y=E%w,ne=Y%te.boundary,ee=Y+ne;E+=ne,ee!==0&&w-ee<te.storage&&(E+=w-ee),V===0&&(B=E),E+=te.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((E-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let v=E%w;return v>0&&(E+=w-v),y.__size=E,y.__cache={},this}function x(y,A){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let A=y.target;A.removeEventListener("dispose",m),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:p}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Sv(){return Hn===null&&(Hn=new ms(Mv,16,16,Mi,Cn),Hn.name="DFG_LUT",Hn.minFilter=Ot,Hn.magFilter=Ot,Hn.wrapS=Nn,Hn.wrapT=Nn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var ml=class{constructor(e={}){let{canvas:t=Wd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,m=new Set([Da,La,Ia]),p=new Set([ln,Rn,Lr,Bi,Ra,Ca]),y=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},w=null,v=null,_=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,F=null,z=null,C=null,B=null;this._outputColorSpace=Mt;let X=0,V=0,re=null,Q=-1,te=null,Y=new _t,ne=new _t,ee=null,O=new Oe(0),se=0,oe=t.width,ve=t.height,ue=1,Re=null,ae=null,fe=new _t(0,0,oe,ve),Ae=new _t(0,0,oe,ve),Se=!1,ge=new mi,Be=new na,Te=!1,He=!1,Je=new $e,Gt=new G,xt=new _t,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function on(){return re===null?ue:1}let k=i;function Pt(S,U){return t.getContext(S,U)}let ht,pt,xe,bt,Fe,Ge,P,M,q,he,ie,me,_e,R,N,$,T,H,W,de,ce,pe,Le;try{let S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let U="webgl2";if(k=Pt(U,S),k===null)throw Pt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(S){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ze("WebGLRenderer: "+S.message),S}function Ye(){ht=new D_(k),ht.init(),ce=new mv(k,ht),pt=new S_(k,ht,e,ce),xe=new fv(k,ht),pt.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),z=k.createFramebuffer(),C=k.createFramebuffer(),B=k.createFramebuffer(),bt=new O_(k),Fe=new jy,Ge=new pv(k,ht,xe,Fe,pt,ce,bt),P=new L_(I),M=new Bg(k),pe=new v_(k,M),q=new N_(k,M,bt,pe),he=new B_(k,q,M,pe,bt),H=new F_(k,pt,Ge),N=new b_(Fe),ie=new Qy(I,P,ht,pt,pe,N),me=new yv(I,Fe),_e=new tv,R=new av(ht),T=new y_(I,P,xe,he,g,c),$=new dv(I,he,pt),Le=new vv(k,bt,pt,xe),W=new M_(k,ht,bt),de=new U_(k,ht,bt),bt.programs=ie.programs,I.capabilities=pt,I.extensions=ht,I.properties=Fe,I.renderLists=_e,I.shadowMap=$,I.state=xe,I.info=bt}x!==ln&&(D=new z_(x,t.width,t.height,a,r,s));let le=new vu(I,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(S){S!==void 0&&(ue=S,this.setSize(oe,ve,!1))},this.getSize=function(S){return S.set(oe,ve)},this.setSize=function(S,U,j=!0){if(le.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=S,ve=U,t.width=Math.floor(S*ue),t.height=Math.floor(U*ue),j===!0&&(t.style.width=S+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(oe*ue,ve*ue).floor()},this.setDrawingBufferSize=function(S,U,j){oe=S,ve=U,ue=j,t.width=Math.floor(S*j),t.height=Math.floor(U*j),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Y)},this.getViewport=function(S){return S.copy(fe)},this.setViewport=function(S,U,j,Z){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,U,j,Z),xe.viewport(Y.copy(fe).multiplyScalar(on()).round())},this.getScissor=function(S){return S.copy(Ae)},this.setScissor=function(S,U,j,Z){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,U,j,Z),xe.scissor(ne.copy(Ae).multiplyScalar(on()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(S){xe.setScissorTest(Se=S)},this.setOpaqueSort=function(S){Re=S},this.setTransparentSort=function(S){ae=S},this.getClearColor=function(S){return S.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,j=!0){let Z=0;if(S){let K=!1;if(re!==null){let Me=re.texture.format;K=m.has(Me)}if(K){let Me=re.texture.type,Ce=p.has(Me),ye=T.getClearColor(),we=T.getClearAlpha(),De=ye.r,Xe=ye.g,Ke=ye.b;Ce?(y[0]=De,y[1]=Xe,y[2]=Ke,y[3]=we,k.clearBufferuiv(k.COLOR,0,y)):(A[0]=De,A[1]=Xe,A[2]=Ke,A[3]=we,k.clearBufferiv(k.COLOR,0,A))}else Z|=k.COLOR_BUFFER_BIT}U&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),T.dispose(),_e.dispose(),R.dispose(),Ge.dispose(),Fe.dispose(),P.dispose(),he.dispose(),q.dispose(),pe.dispose(),Le.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",oh),le.removeEventListener("sessionend",ah),wi.stop()};function Ue(S){S.preventDefault(),ls("WebGLRenderer: Context Lost."),L=!0}function qe(){ls("WebGLRenderer: Context Restored."),L=!1;let S=bt.autoReset,U=$.enabled,j=$.autoUpdate,Z=$.needsUpdate,K=$.type;Ye(),bt.autoReset=S,$.enabled=U,$.autoUpdate=j,$.needsUpdate=Z,$.type=K}function be(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function lt(S){let U=S.target;U.removeEventListener("dispose",lt),It(U)}function It(S){li(S),Fe.remove(S)}function li(S){let U=Fe.get(S).programs;U!==void 0&&(U.forEach(function(j){ie.releaseProgram(j)}),S.isShaderMaterial&&ie.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,j,Z,K,Me){U===null&&(U=$t);let Ce=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=km(S,U,j,Z,K);xe.setMaterial(Z,Ce);let we=j.index,De=1;if(Z.wireframe===!0){if(we=q.getWireframeAttribute(j),we===void 0)return;De=2}let Xe=j.drawRange,Ke=j.attributes.position,Pe=Xe.start*De,Qe=(Xe.start+Xe.count)*De;Me!==null&&(Pe=Math.max(Pe,Me.start*De),Qe=Math.min(Qe,(Me.start+Me.count)*De)),we!==null?(Pe=Math.max(Pe,0),Qe=Math.min(Qe,we.count)):Ke!=null&&(Pe=Math.max(Pe,0),Qe=Math.min(Qe,Ke.count));let Et=Qe-Pe;if(Et<0||Et===1/0)return;pe.setup(K,Z,ye,j,we);let mt,dt=W;if(we!==null&&(mt=M.get(we),dt=de,dt.setIndex(mt)),K.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*on()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(K.isLine){let Vt=Z.linewidth;Vt===void 0&&(Vt=1),xe.setLineWidth(Vt*on()),K.isLineSegments?dt.setMode(k.LINES):K.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else K.isPoints?dt.setMode(k.POINTS):K.isSprite&&dt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Vt=K._multiDrawStarts,Ie=K._multiDrawCounts,Jt=K._multiDrawCount,it=we?M.get(we).bytesPerElement:1,Ti=Fe.get(Z).currentProgram.getUniforms();for(let Wt=0;Wt<Jt;Wt++)Ti.setValue(k,"_gl_DrawID",Wt),dt.render(Vt[Wt]/it,Ie[Wt])}else if(K.isInstancedMesh)dt.renderInstances(Pe,Et,K.count);else if(j.isInstancedBufferGeometry){let Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ie=Math.min(j.instanceCount,Vt);dt.renderInstances(Pe,Et,Ie)}else dt.render(Pe,Et)};function sh(S,U,j,Z){F!==null&&S.isNodeMaterial&&F.setObject(Z,S),Te===!0&&N.setState(S,j,!1),S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=Ht,S.needsUpdate=!0,Yr(S,U,Z),S.side=vi,S.needsUpdate=!0,Yr(S,U,Z),S.side=en):Yr(S,U,Z)}this.compile=function(S,U,j=null){j===null&&(j=S),F!==null&&F.renderStart(S,U,j),v=R.get(j),v.init(U),b.push(v),j.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),S!==j&&S.traverseVisible(function(K){K.isLight&&K.layers.test(U.layers)&&(v.pushLight(K),K.castShadow&&v.pushShadow(K))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),He=this.localClippingEnabled,Te=N.init(this.clippingPlanes,He),Te===!0&&N.setGlobalState(this.clippingPlanes,U),F!==null&&$.render(v.state.shadowsArray,j,U);let Z=new Set;return S.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Me=K.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let ye=Me[Ce];sh(ye,j,U,K),Z.add(ye)}else sh(Me,j,U,K),Z.add(Me)}),v=b.pop(),F!==null&&F.renderEnd(),Z},this.compileAsync=function(S,U,j=null){let Z=this.compile(S,U,j);return new Promise(K=>{function Me(){if(Z.forEach(function(Ce){let we=Fe.get(Ce).currentProgram;(we===void 0||we.isReady())&&Z.delete(Ce)}),Z.size===0){K(S);return}setTimeout(Me,10)}ht.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Zl=null;function Fm(S){Zl&&Zl(S)}function oh(){wi.stop()}function ah(){wi.start()}let wi=new Ef;wi.setAnimationLoop(Fm),typeof self!="undefined"&&wi.setContext(self),this.setAnimationLoop=function(S){Zl=S,le.setAnimationLoop(S),S===null?wi.stop():wi.start()},le.addEventListener("sessionstart",oh),le.addEventListener("sessionend",ah),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(S,U);let j=le.enabled===!0&&le.isPresenting===!0,Z=D!==null&&(re===null||j)&&D.begin(I,re);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,U,re),v=R.get(S,b.length),v.init(U),v.state.textureUnits=Ge.getTextureUnits(),b.push(v),Je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Be.setFromArrayCamera(U):ge.setFromProjectionMatrix(Je,xn,U.reversedDepth),He=this.localClippingEnabled,Te=N.init(this.clippingPlanes,He),w=_e.get(S,_.length),w.init(),_.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ce=I.xr.getDepthSensingMesh();Ce!==null&&$l(Ce,U,-1/0,I.sortObjects)}$l(S,U,0,I.sortObjects),w.finish(),F!==null&&F.updateLights(v.state.lightsArray),I.sortObjects===!0&&w.sort(Re,ae),sn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,sn&&T.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&N.beginShadows();let K=v.state.shadowsArray;if($.render(K,S,U),Te===!0&&N.endShadows(),(Z&&D.hasRenderPass())===!1){let Ce=w.opaque,ye=w.transmissive;if(v.setupLights(),U.isArrayCamera){let we=U.cameras;if(ye.length>0)for(let De=0,Xe=we.length;De<Xe;De++){let Ke=we[De];ch(Ce,ye,S,Ke)}sn&&T.render(S);for(let De=0,Xe=we.length;De<Xe;De++){let Ke=we[De];lh(w,S,Ke,Ke.viewport)}}else ye.length>0&&ch(Ce,ye,S,U),sn&&T.render(S),lh(w,S,U)}re!==null&&V===0&&(Ge.updateMultisampleRenderTarget(re),Ge.updateRenderTargetMipmap(re)),Z&&D.end(I),S.isScene===!0&&S.onAfterRender(I,S,U),pe.resetDefaultState(),Q=-1,te=null,b.pop(),b.length>0?(v=b[b.length-1],Ge.setTextureUnits(v.state.textureUnits),Te===!0&&N.setGlobalState(I.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function $l(S,U,j,Z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){let Ce=U.isArrayCamera?Be:ge;if(!S.frustumCulled||S.intersectsFrustum(Ce)){Z&&xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Je);let ye=he.update(S),we=S.material;we.visible&&w.push(S,ye,we,j,xt.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Ce=U.isArrayCamera?Be:ge;if(!S.frustumCulled||S.intersectsFrustum(Ce)){let ye=he.update(S),we=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),xt.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),xt.copy(ye.boundingSphere.center)),xt.applyMatrix4(S.matrixWorld).applyMatrix4(Je)),Array.isArray(we)){let De=ye.groups;for(let Xe=0,Ke=De.length;Xe<Ke;Xe++){let Pe=De[Xe],Qe=we[Pe.materialIndex];Qe&&Qe.visible&&w.push(S,ye,Qe,j,xt.z,Pe,U)}}else we.visible&&w.push(S,ye,we,j,xt.z,null,U)}}}let Me=S.children;for(let Ce=0,ye=Me.length;Ce<ye;Ce++)$l(Me[Ce],U,j,Z)}function lh(S,U,j,Z){let{opaque:K,transmissive:Me,transparent:Ce}=S;v.setupLightsView(j),Te===!0&&N.setGlobalState(I.clippingPlanes,j),Z&&xe.viewport(Y.copy(Z)),K.length>0&&lo(K,U,j),Me.length>0&&lo(Me,U,j),Ce.length>0&&lo(Ce,U,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ch(S,U,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let Pe=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new pn(1,1,{generateMipmaps:!0,type:Pe?Cn:ln,minFilter:ri,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Me=v.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||Y;Me.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);let ye=I.getRenderTarget(),we=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(Me),I.getClearColor(O),se=I.getClearAlpha(),se<1&&I.setClearColor(16777215,.5),I.clear(),sn&&T.render(j);let Xe=I.toneMapping;I.toneMapping=zn;let Ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),Te===!0&&N.setGlobalState(I.clippingPlanes,Z),lo(S,j,Z),Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Qe=0,Et=U.length;Qe<Et;Qe++){let mt=U[Qe],{object:dt,geometry:Vt,material:Ie,group:Jt}=mt;if(Ie.side===en&&dt.layers.test(Z.layers)){let it=Ie.side;Ie.side=Ht,Ie.needsUpdate=!0,uh(dt,j,Z,Vt,Ie,Jt),Ie.side=it,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me))}I.setRenderTarget(ye,we,De),I.setClearColor(O,se),Ke!==void 0&&(Z.viewport=Ke),I.toneMapping=Xe}function lo(S,U,j){let Z=U.isScene===!0?U.overrideMaterial:null;for(let K=0,Me=S.length;K<Me;K++){let Ce=S[K],{object:ye,geometry:we,group:De}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),ye.layers.test(j.layers)&&uh(ye,U,j,we,Xe,De)}}function uh(S,U,j,Z,K,Me){F!==null&&K.isNodeMaterial&&F.setObject(S,K),S.onBeforeRender(I,U,j,Z,K,Me),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),K.onBeforeRender(I,U,j,Z,S,Me),K.transparent===!0&&K.side===en&&K.forceSinglePass===!1?(K.side=Ht,K.needsUpdate=!0,I.renderBufferDirect(j,U,Z,K,S,Me),K.side=vi,K.needsUpdate=!0,I.renderBufferDirect(j,U,Z,K,S,Me),K.side=en):I.renderBufferDirect(j,U,Z,K,S,Me),S.onAfterRender(I,U,j,Z,K,Me)}function hh(S){let U=0;for(let j of S)j.texture!==null&&U++;return U}function Yr(S,U,j){U.isScene!==!0&&(U=$t);let Z=Fe.get(S),K=v.state.lights,Me=v.state.shadowsArray,Ce=K.state.version,ye=ie.getParameters(S,K.state,Me,U,j,v.state.lightProbeGridArray),we=ie.getProgramCacheKey(ye),De=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let Xe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=P.get(S.envMap||Z.environment,Xe),Z.envMapRotation=Z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",lt),De=new Map,Z.programs=De,Z.programVariants=new Map);let Ke=De.get(we);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Ce)return fh(S,ye),Ke}else ye.uniforms=ie.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,j,ye),S.onBeforeCompile(ye,I),Ke=ie.acquireProgram(ye,we),De.set(we,Ke),Z.uniforms=ye.uniforms;let Pe=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pe.clippingPlanes=N.uniform),fh(S,ye),Z.needsLights=Hm(S),Z.lightsStateVersion=Ce,Z.needsLights&&(Pe.ambientLightColor.value=K.state.ambient,Pe.lightProbe.value=K.state.probe,Pe.sunLights.value=K.state.sun,Pe.sunLightShadows.value=K.state.sunShadow,Pe.directionalLights.value=K.state.directional,Pe.directionalLightShadows.value=K.state.directionalShadow,Pe.spotLights.value=K.state.spot,Pe.spotLightShadows.value=K.state.spotShadow,Pe.rectAreaLights.value=K.state.rectArea,Pe.ltc_1.value=K.state.rectAreaLTC1,Pe.ltc_2.value=K.state.rectAreaLTC2,Pe.pointLights.value=K.state.point,Pe.pointLightShadows.value=K.state.pointShadow,Pe.hemisphereLights.value=K.state.hemi,Pe.sunShadowMatrix.value=K.state.sunShadowMatrix,Pe.sunShadowCascade.value=K.state.sunShadowCascade,Pe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Pe.spotLightMatrix.value=K.state.spotLightMatrix,Pe.spotLightMap.value=K.state.spotLightMap,Pe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=hh(v.state.lightProbeGridArray),Z.currentProgram=Ke,Z.uniformsList=null,Ke}function Bm(S,U,j,Z,K){let Me=Fe.get(S),Ce=Me.currentProgram.id+","+Z+","+K,ye=Me.programVariants.get(Ce);return ye===void 0?(ye=Yr(S,U,j),Me.programVariants.set(Ce,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=K),ye}function dh(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Dr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function fh(S,U){let j=Fe.get(S);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function km(S,U,j,Z,K){U.isScene!==!0&&(U=$t),Ge.resetTextureUnits();let Me=U.fog,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,ye=re===null?I.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:je.workingColorSpace,we=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,De=P.get(Z.envMap||Ce,we),Xe=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pe=!!j.morphAttributes.position,Qe=!!j.morphAttributes.normal,Et=!!j.morphAttributes.color,mt=zn;Z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(mt=I.toneMapping);let dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Vt=dt!==void 0?dt.length:0,Ie=Fe.get(Z),Jt=v.state.lights;if(Te===!0&&(He===!0||S!==te)){let vt=S===te&&Z.id===Q;N.setState(Z,S,vt)}let it=!1,Ti=!1;Z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Jt.state.version||K.isBatchedMesh&&Ie.batching===!1||!K.isBatchedMesh&&Ie.batching===!0||K.isBatchedMesh&&Ie.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ie.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ie.instancing===!1||!K.isInstancedMesh&&Ie.instancing===!0||K.isSkinnedMesh&&Ie.skinning===!1||!K.isSkinnedMesh&&Ie.skinning===!0||K.isInstancedMesh&&Ie.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ie.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ie.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ie.instancingMorph===!1&&K.morphTexture!==null||Ie.envMap!==De||Z.fog===!0&&Ie.fog!==Me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==N.numPlanes||Ie.numIntersection!==N.numIntersection)||Ie.vertexAlphas!==Xe||Ie.vertexTangents!==Ke||Ie.morphTargets!==Pe||Ie.morphNormals!==Qe||Ie.morphColors!==Et||Ie.morphTargetsCount!==Vt||Ie.numLightProbeGrids!==hh(v.state.lightProbeGridArray)?it=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==mt)&&(Ti=!0):(it=!0,Ie.__version=Z.version);let Wt=Ie.currentProgram;(it===!0||Ti===!0)&&(Wt=Ti===!0?Bm(Z,U,K,ye,mt):Yr(Z,U,K),F&&Z.isNodeMaterial&&F.onUpdateProgram(Z,Wt,Ie));let co=!1,ci=!1,Ai=!1,nt=Wt.getUniforms(),Bt=Ie.uniforms;if(xe.useProgram(Wt.program)&&(co=!0,ci=!0,Ai=!0),Z.id!==Q&&(Q=Z.id,ci=!0),co||te!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),nt.setValue(k,"projectionMatrix",S.projectionMatrix),nt.setValue(k,"viewMatrix",S.matrixWorldInverse);let Lt=nt.map.cameraPosition;Lt!==void 0&&Lt.setValue(k,Gt.setFromMatrixPosition(S.matrixWorld)),pt.logarithmicDepthBuffer&&nt.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&nt.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,ci=!0,Ai=!0)}if(Ie.needsLights&&(Jt.state.sunShadowMap.length>0&&nt.setValue(k,"sunShadowMap",Jt.state.sunShadowMap,Ge),Jt.state.directionalShadowMap.length>0&&nt.setValue(k,"directionalShadowMap",Jt.state.directionalShadowMap,Ge),Jt.state.spotShadowMap.length>0&&nt.setValue(k,"spotShadowMap",Jt.state.spotShadowMap,Ge),Jt.state.pointShadowMap.length>0&&nt.setValue(k,"pointShadowMap",Jt.state.pointShadowMap,Ge)),K.isSkinnedMesh){nt.setOptional(k,K,"bindMatrix"),nt.setOptional(k,K,"bindMatrixInverse");let vt=K.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),nt.setValue(k,"boneTexture",vt.boneTexture,Ge))}K.isBatchedMesh&&(nt.setOptional(k,K,"batchingTexture"),nt.setValue(k,"batchingTexture",K._matricesTexture,Ge),nt.setOptional(k,K,"batchingIdTexture"),nt.setValue(k,"batchingIdTexture",K._indirectTexture,Ge),nt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&nt.setValue(k,"batchingColorTexture",K._colorsTexture,Ge));let Sn=j.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&H.update(K,j,Wt),(ci||Ie.receiveShadow!==K.receiveShadow)&&(Ie.receiveShadow=K.receiveShadow,nt.setValue(k,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(Bt.envMapIntensity.value=U.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Sv()),ci){if(nt.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&zm(Bt,Ai),Me&&Z.fog===!0&&me.refreshFogUniforms(Bt,Me),me.refreshMaterialUniforms(Bt,Z,ue,ve,v.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let vt=E,Lt=0;for(let Wn of v.state.lightProbeGridArray)Wn.texture!==null&&(vt.textures[Lt]=Wn.texture,vt.min[Lt]=Wn.boundingBox.min,vt.max[Lt]=Wn.boundingBox.max,vt.resolution[Lt]=Wn.resolution,Lt++);for(let Wn in vt)vt[Wn].length=Lt;Bt.probesSH.value=vt.textures,Bt.probesMin.value=vt.min,Bt.probesMax.value=vt.max,Bt.probesResolution.value=vt.resolution}Dr.upload(k,dh(Ie),Bt,Ge)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Dr.upload(k,dh(Ie),Bt,Ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&nt.setValue(k,"center",K.center),nt.setValue(k,"modelViewMatrix",K.modelViewMatrix),nt.setValue(k,"normalMatrix",K.normalMatrix),nt.setValue(k,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let vt=Z.uniformsGroups;for(let Lt=0,Wn=vt.length;Lt<Wn;Lt++){let mh=vt[Lt];Le.update(mh,Wt),Le.bind(mh,Wt)}}return Wt}function zm(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Hm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(S,U,j){let Z=Fe.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Fe.get(S.texture).__webglTexture=U,Fe.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let j=Fe.get(S);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,j=0){re=S,X=U,V=j;let Z=null,K=!1,Me=!1;if(S){let ye=Fe.get(S);if(ye.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),Y.copy(S.viewport),ne.copy(S.scissor),ee=S.scissorTest,xe.viewport(Y),xe.scissor(ne),xe.setScissorTest(ee),Q=-1;return}else if(ye.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(ye.__hasExternalTextures)Ge.rebindTextures(S,Fe.get(S.texture).__webglTexture,Fe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xe=S.depthTexture;if(ye.__boundDepthTexture!==Xe){if(Xe!==null&&Fe.has(Xe)&&(S.width!==Xe.image.width||S.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Me=!0);let De=Fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[U])?Z=De[U][j]:Z=De[U],K=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?Z=Fe.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?Z=De[j]:Z=De,Y.copy(S.viewport),ne.copy(S.scissor),ee=S.scissorTest}else Y.copy(fe).multiplyScalar(ue).floor(),ne.copy(Ae).multiplyScalar(ue).floor(),ee=Se;if(j!==0&&(Z=z),xe.bindFramebuffer(k.FRAMEBUFFER,Z)&&xe.drawBuffers(S,Z),xe.viewport(Y),xe.scissor(ne),xe.setScissorTest(ee),K){let ye=Fe.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,j)}else if(Me){let ye=U;for(let we=0;we<S.textures.length;we++){let De=Fe.get(S.textures[we]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+we,De.__webglTexture,j,ye)}}else if(S!==null&&j!==0){let ye=Fe.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,j)}Q=-1};function ph(S){let U=Fe.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=pt.textureFormatReadable(S.format),U.__typeReadable=pt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,j,Z,K,Me,Ce,ye=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we){xe.bindFramebuffer(k.FRAMEBUFFER,we);try{let De=S.textures[ye],Xe=De.format,Ke=De.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let Pe=ph(De);if(Pe.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-Z&&j>=0&&j<=S.height-K&&k.readPixels(U,j,Z,K,ce.convert(Xe),ce.convert(Ke),Me)}finally{let De=re!==null?Fe.get(re).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,U,j,Z,K,Me,Ce,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=S.width-Z&&j>=0&&j<=S.height-K){xe.bindFramebuffer(k.FRAMEBUFFER,we);let De=S.textures[ye],Xe=De.format,Ke=De.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ye);let Pe=ph(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,Me.byteLength,k.STREAM_READ),k.readPixels(U,j,Z,K,ce.convert(Xe),ce.convert(Ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Et=re!==null?Fe.get(re).__webglFramebuffer:null;xe.bindFramebuffer(k.FRAMEBUFFER,Et);let mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yd(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Qe),k.deleteSync(mt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,j=0){let Z=Math.pow(2,-j),K=Math.floor(S.image.width*Z),Me=Math.floor(S.image.height*Z),Ce=U!==null?U.x:0,ye=U!==null?U.y:0;Ge.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ce,ye,K,Me),xe.unbindTexture()},this.copyTextureToTexture=function(S,U,j=null,Z=null,K=0,Me=0){let Ce,ye,we,De,Xe,Ke,Pe,Qe,Et,mt=S.isCompressedTexture?S.mipmaps[Me]:S.image;if(j!==null)Ce=j.max.x-j.min.x,ye=j.max.y-j.min.y,we=j.isBox3?j.max.z-j.min.z:1,De=j.min.x,Xe=j.min.y,Ke=j.isBox3?j.min.z:0;else{let nt=Math.pow(2,-K);Ce=Math.floor(mt.width*nt),ye=Math.floor(mt.height*nt),S.isDataArrayTexture?we=mt.depth:S.isData3DTexture?we=Math.floor(mt.depth*nt):we=1,De=0,Xe=0,Ke=0}Z!==null?(Pe=Z.x,Qe=Z.y,Et=Z.z):(Pe=0,Qe=0,Et=0);let dt=ce.convert(U.format),Vt=ce.convert(U.type),Ie;U.isData3DTexture?(Ge.setTexture3D(U,0),Ie=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Ie=k.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Ie=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Jt=xe.getParameter(k.UNPACK_ROW_LENGTH),it=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),Ti=xe.getParameter(k.UNPACK_SKIP_PIXELS),Wt=xe.getParameter(k.UNPACK_SKIP_ROWS),co=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,De),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);let ci=S.isDataArrayTexture||S.isData3DTexture,Ai=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let nt=Fe.get(S),Bt=Fe.get(U),Sn=Fe.get(nt.__renderTarget),vt=Fe.get(Bt.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Sn.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Lt=0;Lt<we;Lt++)ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(S).__webglTexture,K,Ke+Lt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,Me,Et+Lt)),k.blitFramebuffer(De,Xe,De+Ce,Xe+ye,Pe,Qe,Pe+Ce,Qe+ye,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||S.isRenderTargetTexture||Fe.has(S)){let nt=Fe.get(S),Bt=Fe.get(U);xe.bindFramebuffer(k.READ_FRAMEBUFFER,C),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Sn=0;Sn<we;Sn++)ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.__webglTexture,K,Ke+Sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nt.__webglTexture,K),Ai?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,Me,Et+Sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,Me),K!==0?k.blitFramebuffer(De,Xe,De+Ce,Xe+ye,Pe,Qe,Pe+Ce,Qe+ye,k.COLOR_BUFFER_BIT,k.NEAREST):Ai?k.copyTexSubImage3D(Ie,Me,Pe,Qe,Et+Sn,De,Xe,Ce,ye):k.copyTexSubImage2D(Ie,Me,Pe,Qe,De,Xe,Ce,ye);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ai?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Ie,Me,Pe,Qe,Et,Ce,ye,we,dt,Vt,mt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,Me,Pe,Qe,Et,Ce,ye,we,dt,mt.data):k.texSubImage3D(Ie,Me,Pe,Qe,Et,Ce,ye,we,dt,Vt,mt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Me,Pe,Qe,Ce,ye,dt,Vt,mt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Me,Pe,Qe,mt.width,mt.height,dt,mt.data):k.texSubImage2D(k.TEXTURE_2D,Me,Pe,Qe,Ce,ye,dt,Vt,mt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,it),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ti),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Wt),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,co),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ie),xe.unbindTexture()},this.initRenderTarget=function(S){Fe.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){X=0,V=0,re=null,xe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var bv=2,Mu=new zt(1,1);function Uf(n){return new ot({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Sa,blendSrc:Cs,blendDst:Pr,blendSrcAlpha:Cs,blendDstAlpha:Pr})}function Of(n){let e=new yn(n);return e.colorSpace=Mt,e.generateMipmaps=!1,e.minFilter=Ot,e.magFilter=Ot,e.premultiplyAlpha=!0,e}function Ff(n){let e=new Li,t=new ii(0,1,0,-1,-1e3,1e3),i=Math.min(n.dpr,bv),r=[];function s(){t.left=0,t.right=n.width,t.top=0,t.bottom=-n.height,t.updateProjectionMatrix();for(let u of r)u.scale.set(n.width,n.height,1),u.position.set(n.width/2,-n.height/2,0)}function o(u,d,h){let f=n.makeCanvas(Math.ceil(u*i),Math.ceil(d*i)),g=f.getContext("2d"),x=Of(f),m=Uf(x),p=new Ne(Mu,m);p.renderOrder=h,p.frustumCulled=!1,p.visible=!1,e.add(p);let y=u/2,A=d/2,E=1,w=()=>{p.position.set(y,-A,0),p.scale.set(u*E,d*E,1)};return w(),{w:u,h:d,redraw(v){g.setTransform(1,0,0,1,0,0),g.clearRect(0,0,f.width,f.height),g.setTransform(i,0,0,i,0,0),g.globalAlpha=1,v(g,u,d),x.needsUpdate=!0},at(v,_){y=v+u/2,A=_+d/2,w()},center(v,_){y=v,A=_,w()},setScale(v){E=v,w()},setOpacity(v){let _=Math.max(0,Math.min(1,v));m.opacity=_,m.color.setRGB(_,_,_,Mt)},show(v){p.visible=v},get visible(){return p.visible},dispose(){e.remove(p),x.dispose(),m.dispose()}}}function a(u,d){let h=new ot({color:u,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=new Ne(Mu,h);return f.renderOrder=d,f.frustumCulled=!1,f.visible=!1,e.add(f),r.push(f),s(),{mesh:f,set(g,x){h.color.set(g),h.opacity=x,f.visible=x>.003}}}function c(u,d){let f=Math.max(64,Math.round(256*n.height/Math.max(1,n.width))),g=n.makeCanvas(256,f),x=g.getContext("2d");u(x,256,f);let m=Of(g),p=Uf(m),y=new Ne(Mu,p);return y.renderOrder=d,y.frustumCulled=!1,y.visible=!1,e.add(y),r.push(y),s(),{mesh:y,setOpacity(A){let E=Math.max(0,Math.min(1,A));p.opacity=E,p.color.setRGB(E,E,E,Mt),y.visible=E>.003}}}function l(u){let d=u.autoClear;u.autoClear=!1,u.clearDepth(),u.render(e,t),u.autoClear=d}return s(),{scene:e,dpr:i,layer:o,colorQuad:a,imageQuad:c,resize:s,render:l}}var Su={"{name}\uFF08\u7B2C {n} \u4E2A\u5C0F\u533A\uFF09":"{name} (Neighborhood {n})","\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\uFF0C\u5C0F\u7AD9\u957F\u5C31\u4F1A\u8DD1\u3002\n\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002\n\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002":`Hold and drag to run.
Walk past colored parcels to grab them, then run to the truck with the same building number to load them.
Floor full = overflow. Last until closing time to win.`,"\u7528 WASD \u6216\u65B9\u5411\u952E\u8DD1\uFF0C\u4E5F\u53EF\u4EE5\u6309\u4F4F\u9F20\u6807\u62D6\u52A8\u3002\n\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002\n\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002":`Run with WASD or the arrow keys (or hold the mouse button and drag).
Walk past colored parcels to grab them, then run to the truck with the same building number to load them.
Floor full = overflow. Last until closing time to win.`,"\u4ECA\u5929\u5929\u6C14\uFF1A{name}\uFF08{desc}\uFF09":"Weather: {name} ({desc})","\u4ECA\u5929\u4F1A\u9047\u5230\uFF1A{events}\uFF08\u6765\u4E4B\u524D 8 \u79D2\u6709\u9884\u544A\uFF09":"Today: {events} (8-second warning before each)","\u4ECA\u5929\u65B0\u51FA\u73B0\uFF1A{list}":"New today: {list}","\u3001":", ","\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u770B\u5E7F\u544A\u6551\u573A\u4E00\u6B21":"{n} power-up {n|crate drops|crates drop} today (look for the light beam). Run over one to use it. At 80% full, you can watch an ad for one rescue.","\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u514D\u8D39\u6551\u573A\u4E00\u6B21":"{n} power-up {n|crate drops|crates drop} today (look for the light beam). Run over one to use it. At 80% full, you get one free rescue.",\u5F00\u59CB\u9001\u4EF6:"Start shift",\u9009\u4E00\u4E2A\u5347\u7EA7:"Pick an upgrade","\u6BCF 30 \u79D2\u6765\u4E00\u6B21\uFF0C\u9009\u5B8C\u9A6C\u4E0A\u751F\u6548":"Every 30 seconds. Takes effect right away.","\u90FD\u4E0D\u60F3\u8981\uFF0C\u6362\u4E00\u6279\uFF08\u8FD8\u5269 {n} \u6B21\uFF09":"Reroll ({n} left)","\u94B1\u5305 {n} \u91D1\u5E01":"Wallet: {n} {n|coin|coins}","\u5927\u4FC3\u6765\u4E86\uFF0C\u5305\u88F9\u5F80\u9A7F\u7AD9\u91CC\u6D8C\u3002\u6309\u697C\u53F7\u9001\u4E0A\u8F66\uFF0C\u522B\u8BA9\u4ED3\u5E93\u7206\u4E86\uFF01":"The big sale is on and parcels are flooding the depot. Load them onto the matching building\u2019s truck before the warehouse overflows!",\u6536\u5DE5\u5C0F\u5356\u90E8:"Shop","\u97F3\u6548\uFF1A\u5F00":"Sound: on","\u97F3\u6548\uFF1A\u5173":"Sound: off","\u6682\u65F6\u6CA1\u6709\u89C6\u9891\uFF0C\u7A0D\u540E\u518D\u8BD5":"No video available right now. Try again later.",\u8FD9\u91CC\u653E\u6FC0\u52B1\u89C6\u9891:"Rewarded video plays here","\u770B\u5B8C\uFF1A{reward}":"Reward: {reward}",\u770B\u5B8C\u624D\u80FD\u9886:"Watch to the end to claim",\u9886\u53D6\u5956\u52B1:"Claim reward",\u4E0D\u770B\u4E86:"Skip","\u6E05\u6389\u6700\u9AD8\u51E0\u645E\u4E0A\u7684 {n} \u4EF6":"Clear {n} {n|parcel|parcels} off the tallest piles","\u6551\u573A\uFF01\u6E05\u6389\u4E86 {n} \u4EF6":"Rescued! Cleared {n} {n|parcel|parcels}","\u7206\u4ED3\u4E86\uFF01":"Overflow!","\u770B\u4E2A\u5E7F\u544A\uFF0C\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F":"Watch an ad to clear a third of the parcels and keep going?","\u514D\u8D39\u590D\u6D3B\u4E00\u6B21\uFF1A\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F":"One free revive: clear a third of the parcels and keep going?",\u6BCF\u5C40\u53EA\u80FD\u590D\u6D3B\u4E00\u6B21:"One revive per day","\u25B6 \u770B\u5E7F\u544A\u590D\u6D3B":"\u25B6 Watch ad to revive","\u590D\u6D3B\uFF0C\u63A5\u7740\u5E72":"Revive","\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72":"Clear a third of the parcels and keep going","\u7B97\u4E86\uFF0C\u7ED3\u7B97":"No thanks","\u6E05\u6389\u4E86 {n} \u4EF6\uFF0C\u63A5\u7740\u5E72\uFF01":"Cleared {n} {n|parcel|parcels}. Keep going!","\u25B6 \u770B\u5E7F\u544A\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6":"\u25B6 Watch ad to rescue: clear {n}","\u514D\u8D39\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6":"Free rescue: clear {n}","\u6536\u5DE5\uFF01":"Shift over!",\u6491\u5230\u6536\u5DE5:"Made it to closing time","\u6491\u4E86 {n} \u79D2":"Lasted {n}s","\u4ED3\u5E93\u6700\u6EE1\u4E0D\u8D85\u8FC7 85% \u4E24\u661F\u3001\u4E0D\u8D85\u8FC7 70% \u4E09\u661F":"Peak fill \u2264 85%: 2 stars \xB7 \u2264 70%: 3 stars","\uFF1B\u590D\u6D3B\u8FC7\u6700\u591A\u4E00\u661F":" \xB7 max 1 star after a revive","\u4ECA\u5929\u6536\u5165 {coins}{bonus} \u91D1\u5E01{doubled} \xB7 \u94B1\u5305 {wallet} \u91D1\u5E01":"Earned today: {coins} {coins|coin|coins}{bonus}{doubled} \xB7 Wallet: {wallet} {wallet|coin|coins}"," + \u661F\u661F {n}":" + {n} star bonus","\uFF08\u5DF2\u7FFB\u500D\uFF09":" (doubled)","\u25B6 \u770B\u5E7F\u544A\uFF0C\u4ECA\u5929\u6536\u5165\u7FFB\u500D":"\u25B6 Watch ad to double today\u2019s earnings","\u4ECA\u5929\u7684\u6536\u5165\u518D\u7ED9\u4E00\u4EFD\uFF08{n} \u91D1\u5E01\uFF09":"Get today\u2019s earnings again ({n} {n|coin|coins})","\u5C0F\u5356\u90E8\uFF1A\u4E70\u6C38\u4E45\u5347\u7EA7":"Shop: permanent upgrades","\u4E0B\u4E00\u5929\uFF1A{day}":"Next: {day}",\u8FD9\u4E00\u5929\u518D\u6765:"Replay this day",\u518D\u6765\u4E00\u5C40:"Try again","\uFF08\u6362\u4E2A\u7AD9\u578B\uFF09":" (new layout)","\u94B1\u5305 {n} \u91D1\u5E01 \xB7 \u4E70\u4E86\u4E00\u76F4\u6709\u6548\uFF0C\u4E0B\u4E00\u5C40\u5F00\u5C40\u5C31\u751F\u6548":"Wallet: {n} {n|coin|coins} \xB7 Upgrades are permanent and apply from your next day",\u6EE1\u7EA7:"MAX","{n} \u91D1\u5E01":"{n} coins",\u597D\u4E86:"Done","\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u8F66\u8D70\u4E86":"Gave up, left empty","{title}\uFF01{detail}":"{title}! {detail}","\u6025\u5355\u6CA1\u8D76\u4E0A\uFF0C\u9000\u56DE\u6765 {n} \u4EF6":"Missed the express truck: {n} {n|parcel|parcels} came back","\u6253\u5305\u673A\u538B\u6389\u4E86 {n} \u4EF6":"The packer crushed {n} {n|parcel|parcels}","VIP \u6025\u4EF6\u9001\u5230\uFF01+{bonus} \u91D1\u5E01\uFF0C\u6E05\u6389\u5730\u4E0A {n} \u4EF6":"VIP parcel delivered! +{bonus} coins, {n} {n|parcel|parcels} cleared","VIP \u6025\u4EF6\u6CA1\u8D76\u4E0A":"Missed the VIP parcel","\u9053\u5177\u7BB1\u6389\u4E0B\u6765\u4E86\uFF08{word}\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\uFF01":"A power-up crate dropped ({word}). Run over and grab it!","\u9053\u5177\u7BB1\u6CA1\u6361\u5230\uFF0C\u6CA1\u4E86":"The crate disappeared","\u6025\u5355\u88C5\u6EE1 +{n}":"Express full +{n}","\u88C5\u6EE1 +{n}":"Full +{n}","\u6025\u5355\u8F66\u987A\u624B\u5E26\u8D70\u5730\u4E0A {n} \u4EF6":"The express truck also took {n} {n|parcel|parcels} off the floor",\u5173\u95E8\u4E2D:"Doors closed","{n} \u79D2\u540E\uFF1A{title}\uFF08{short}\uFF09":"In {n}s: {title} ({short})","{title} \xB7 \u8FD8\u5269 {n} \u79D2":"{title} \xB7 {n}s left","{name}{a}/{b}":"{name} {a}/{b}","{name}+{n}":"{name} +{n}","\u4ED3\u5E93 {n}/{cap}":"Warehouse {n}/{cap}",\u5927\u4FC3\u65E5:"Mega Sale Day",\u5927\u4FC3\u9AD8\u5CF0:"Sale rush",\u4E0B\u96E8:"Rain",\u6025\u5355\u8F66:"Express truck",\u95E8\u53E3\u5835\u8F66:"Door jam",\u7A97\u53E3\u5361\u4F4F:"Window jam",\u4F20\u9001\u5E26\u5361\u4F4F:"Conveyor jam",\u5165\u53E3\u5361\u4F4F:"Entrance jam","{n}\u680B\u96C6\u4E2D\u5230\u8D27":"Bldg {n} surge","VIP \u6025\u4EF6":"VIP parcel",\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9:"Temp worker",\u732B\u6253\u7FFB\u4E86\u4E00\u5806:"Cat knocked a pile over",\u4E8B\u4EF6:"Event",\u5305\u88F9\u7FFB\u500D:"Double the parcels",\u8F66\u4F1A\u665A\u5230:"Trucks arrive late","\u88C5\u6EE1\u5E26\u8D70\u5730\u4E0A\u540C\u8272 8 \u4EF6\uFF0C\u6CA1\u88C5\u6EE1\u9000\u56DE 4 \u4EF6":"Fill it to clear 8 matching parcels off the floor. Miss it and 4 come back.","\u5148\u505C\u4E00\u4F1A\u513F\uFF0C\u7136\u540E\u4E00\u53E3\u6C14\u6D8C\u8FDB\u6765":"Stops for a while, then everything floods in at once",\u5927\u90E8\u5206\u5305\u88F9\u662F\u8FD9\u4E00\u680B\u7684:"Most parcels are for one building","\u53D1\u91D1\u5149\u7684\u90A3\u4EF6 25 \u79D2\u5185\u9001\u4E0A\u8F66\uFF1A40 \u91D1\u5E01\uFF0C\u518D\u6E05\u6389\u5730\u4E0A 6 \u4EF6":"Load the glowing parcel within 25s: 40 coins and 6 parcels cleared","30 \u79D2\u5185\u591A\u4E00\u4E2A\u4EBA\u5E2E\u4F60\u642C":"An extra helper for 30s","\u6700\u9AD8\u7684\u90A3\u5806\u5305\u88F9\u584C\u4E86\uFF0C\u644A\u6210\u4E00\u7247":"The tallest pile collapses and spreads out",\u8F66\u665A\u5230:"late trucks",\u88C5\u6EE1\u6709\u5956:"bonus if full",\u4E4B\u540E\u4E00\u4E0B\u6D8C\u8FDB\u6765:"then a flood",\u591A\u662F\u8FD9\u4E00\u680B:"mostly one bldg",\u9650\u65F6\u9001\u5230\u6709\u5927\u5956:"big timed bonus",\u591A\u4E00\u4E2A\u5E2E\u624B:"extra helper",\u6709\u4E00\u5806\u8981\u584C:"a pile will fall",\u8001\u5C0F\u533A:"Old Town",\u65B0\u697C\u76D8:"New Estate",\u5546\u4E1A\u8857:"High Street","\u4E0B\u96E8\u3001\u5929\u6C14":"Rain and weather","\u6025\u5355\u8F66\u3001VIP \u6025\u4EF6":"Express trucks and VIP parcels","\u7B2C 5 \u680B":"Building 5",\u5927\u4FC3\u65E5\u5927\u5173:"Mega Sale Day finale","\u5FEB\u9012\u67DC\uFF08\u7AD9\u91CC\u7684\u88C5\u8D27\u70B9\uFF09":"Parcel lockers (a loading spot inside)","\u5165\u53E3\u5361\u4F4F\u3001\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9":"Jammed entrances and temp workers","\u732B\u6253\u7FFB\u4E00\u5806\u3001\u9AD8\u6E29\u5929":"Cat spills and heatwaves","\u4E00\u5929 3 \u4E2A\u4E8B\u4EF6":"3 events a day","\u4E2D\u95F4\u540A\u8F68\u3001\u4E0B\u96EA\u5929":"Center rail and snow",\u67D0\u680B\u96C6\u4E2D\u5230\u8D27:"Building surges","{name} \u52A0\u73ED\u7B2C {n} \u5929":"{name} overtime {n}"," \u5927\u4FC3\u65E5":" Mega Sale",\u6B63\u95E8\u6D8C\u5165:"Front Door",\u4E24\u6247\u95E8:"Two Doors",\u4E24\u6761\u4F20\u9001\u5E26:"Twin Conveyors",\u4FA7\u9762\u5FEB\u9012\u67DC:"Side Lockers",\u540E\u5C4B\u4ED3\u5E93:"Back Room",\u4E2D\u95F4\u540A\u8F68:"Center Rail",\u4E2D\u95F4\u5FEB\u9012\u67DC:"Center Lockers",\u6674\u5929:"Sunny",\u6CA1\u4EC0\u4E48\u7279\u522B\u7684:"Nothing special",\u5C0F\u96E8:"Drizzle","\u8F66\u665A\u5230 2 \u79D2\uFF0C\u4F46\u53F8\u673A\u613F\u610F\u591A\u7B49 10 \u79D2":"Trucks arrive 2s late but wait 10s longer",\u5927\u98CE:"Windy","\u5305\u88F9\u88AB\u98CE\u5439\u5F97\u843D\u5F97\u66F4\u6563\uFF0C\u8DEF\u66F4\u5BB9\u6613\u88AB\u5835":"Parcels scatter more and block paths more easily",\u9AD8\u6E29:"Heatwave","\u4EBA\u8DD1\u6162\u4E00\u6210\uFF0C\u53EF\u5FEB\u9012\u4E5F\u5C11\u6765\u4E00\u6210":"You run 10% slower, but 10% fewer parcels arrive",\u4E0B\u96EA:"Snow","\u4EBA\u8DD1\u6162\u4E00\u6210\u534A\u3001\u8F66\u665A\u5230 2 \u79D2\uFF0C\u53EF\u5FEB\u9012\u5C11\u6765\u4E24\u6210":"You run 15% slower and trucks are 2s late, but 20% fewer parcels arrive",\u624B\u5927\u4E00\u70B9:"Bigger Hands","\u4E00\u6B21\u591A\u62FF 3 \u4EF6":"Carry 3 more at once",\u8DD1\u5FEB\u4E00\u70B9:"Run Faster","\u79FB\u52A8\u901F\u5EA6 +20%":"Move speed +20%",\u957F\u624B:"Long Arms","\u62FF\u4EF6\u8303\u56F4\u5927\u4E00\u5708\uFF0C\u9694\u7740\u5305\u88F9\u5C71\u4E5F\u591F\u5F97\u7740":"Bigger grab range, even over piles",\u9A7F\u7AD9\u7684\u732B:"Depot Cat","\u5E2E\u4F60\u4E00\u4EF6\u4EF6\u53FC\u4E0A\u8F66\uFF0C\u4F1A\u7FFB\u5305\u88F9\u5C71":"Carries parcels to trucks one by one, climbs over piles",\u4E34\u65F6\u5DE5:"Temp Worker","\u4E00\u6B21\u5E2E\u4F60\u9001 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF":"Delivers 3 at a time, takes detours",\u6269\u4ED3:"More Storage","\u4ED3\u5BB9 +10":"Storage +10",\u8C03\u5EA6\u7535\u8BDD:"Dispatch Call","\u4E4B\u540E\u6765\u7684\u8F66\u4E13\u8981\u4F60\u591F\u5F97\u7740\u7684\u4EF6\u91CC\u6700\u591A\u7684\u90A3\u680B\uFF0C\u8FD8\u591A\u88C5 3 \u4EF6":"New trucks ask for the building you can reach the most parcels for, and carry 3 more",\u52A0\u8F66\u4F4D:"Extra Bay",\u95E8\u53E3\u591A\u505C\u4E00\u8F86\u8F66:"One more truck at the door",\u6253\u5305\u673A:"Packer","\u9A6C\u4E0A\u628A\u5730\u4E0A\u6700\u591A\u7684\u4E24\u680B\u5404\u538B\u6389\u4E00\u534A\uFF08\u53EA\u538B\u8FD9\u4E00\u6B21\uFF09":"Instantly halves the two biggest piles by building (one time)",\u5206\u62E3\u673A\u5668\u4EBA:"Sorting Robot","\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53F0\u5E2E\u4F60\u642C\uFF08\u4E00\u6B21 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF\uFF09":"Helps you carry from the start of every day (3 at a time, takes detours)",\u8DD1\u978B:"Running Shoes","\u6C38\u4E45\u8DD1\u5FEB 8%":"Run 8% faster, permanently",\u5DE5\u5177\u7BB1:"Toolbox","\u9053\u5177\u7BB1\u6BCF\u5929\u591A\u6389 1 \u4E2A":"1 extra power-up crate per day",\u4ED3\u5E93\u6269\u5EFA:"Warehouse Expansion","\u4ED3\u5BB9 +6":"Storage +6",\u5927\u53F7\u63A8\u8F66:"Big Trolley","\u8D77\u624B\u591A\u62FF 1 \u4EF6":"Carry 1 more parcel",\u8DDF\u53F8\u673A\u6253\u597D\u62DB\u547C:"Friendly Drivers","\u8F66\u591A\u7B49 4 \u79D2":"Trucks wait 4s longer",\u517B\u4E00\u53EA\u732B:"Adopt a Cat","\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53EA\u732B\u5E2E\u5FD9\uFF08\u4F1A\u7FFB\u5305\u88F9\u5C71\uFF0C\u4E00\u6B21\u53FC 1 \u4EF6\uFF09":"A cat helps every day (climbs over piles, carries 1 at a time)",\u591A\u95EE\u4E00\u5BB6:"Shop Around","\u4E09\u9009\u4E00\u4E0D\u6EE1\u610F\u53EF\u4EE5\u6362\u4E00\u6279\uFF08\u6BCF\u5929\u6BCF\u7EA7 1 \u6B21\uFF09":"Reroll upgrade offers (1 per day per level)","\u300C{title}\u300D\u90A3\u4E00\u9635\u591A\u6D8C\u8FDB\u6765 {n} \u4EF6":"{n} extra {n|parcel|parcels} flooded in during \u201C{title}\u201D","\u9884\u544A\u4E00\u51FA\u6765\uFF0C\u5148\u628A\u8F66\u8981\u7684\u4EF6\u62FF\u5728\u624B\u4E0A\u3001\u628A\u95E8\u53E3\u6E05\u4E00\u6E05":"When a warning shows, grab what the trucks need and clear the doorway","\u6709 {n} \u79D2\uFF0C\u8981\u7684\u4EF6\u5168\u88AB\u5305\u88F9\u5C71\u6321\u7740\u591F\u4E0D\u7740":"For {n}s, every parcel you needed was blocked by piles","\u522B\u8BA9\u5165\u53E3\u90A3\u8FB9\u5806\u6210\u5899\uFF1B\u300C\u957F\u624B\u300D\u300C\u732B\u300D\u80FD\u9694\u7740\u5305\u88F9\u5C71\u62FF":"Don\u2019t let the entrance wall up. \u201CLong Arms\u201D and the cat can reach over piles.","\u8FD9\u680B\u7684\u8F66\u6765\u5F97\u5C11\uFF0C\u5148\u6E05\u522B\u7684\u680B\u817E\u5730\u65B9":"Few trucks come for this building. Clear the others first to make room.","\u300C\u8C03\u5EA6\u7535\u8BDD\u300D\u80FD\u8BA9\u8F66\u4E13\u8981\u5730\u4E0A\u6700\u591A\u7684\u8FD9\u4E00\u680B":"\u201CDispatch Call\u201D makes trucks ask for the building with the most parcels on the floor","\u5730\u4E0A\u6700\u591A\u7684\u662F {b} \u680B\uFF1A{n} \u4EF6":"Most parcels on the floor: Bldg {b} ({n})","\u624B\u91CC\u8FD8\u538B\u7740 {n} \u4EF6\u6CA1\u5378":"Still holding {n} undelivered {n|parcel|parcels}","\u624B\u6EE1\u4E86\u5148\u53BB\u5378\uFF1B\u6328\u7740\u8F66\u524D\u7684\u5730\u6807\u8FB9\u4E0A\u5C31\u80FD\u5378":"Unload when your hands are full. The edge of the truck pad is close enough.","{n} \u8F86\u8F66\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u7740\u5F00\u8D70\u4E86":"{n} {n|truck|trucks} gave up and left empty","\u8F66\u4E0A\u7684\u6761\u5F00\u59CB\u95EA\uFF0C\u5C31\u662F\u5FEB\u8D70\u4E86":"When a truck\u2019s bar flashes, it\u2019s about to leave","\u6025\u5355\u8F66\u6CA1\u88C5\u6EE1\uFF0C\u9000\u56DE\u6765 4 \u4EF6":"Express truck not filled: 4 parcels came back","\u6025\u5355\u8F66\u53EA\u7B49 25 \u79D2\uFF0C\u6765\u4E86\u5148\u9001\u5B83":"Express trucks only wait 25s. Serve them first.","\u6700\u9669\u7684\u65F6\u5019\u4ED3\u5E93\u5230\u4E86 {p}%":"Peak warehouse fill: {p}%","\u88C5\u6EE1 {n} \u8F86\u6025\u5355\u8F66":"Filled {n} express {n|truck|trucks}",\u6D8C\u8FDB\u6765\u7684\u6BD4\u9001\u8D70\u7684\u5FEB:"Parcels came in faster than they went out","\u524D\u9762\u5148\u9009\u5E2E\u624B\uFF08\u732B\u3001\u4E34\u65F6\u5DE5\uFF09\uFF0C\u540E\u9762\u9009\u6269\u4ED3\u3001\u6253\u5305\u673A":"Pick helpers early (cat, temp worker), then storage and packers later","\u4E0A\u4E00\u5C40\u6CA1\u6491\u4F4F\uFF0C\u8FD9\u5C40\u6491\u4E0B\u6765\u4E86":"Failed last time, made it this time","\u6BD4\u4E0A\u4E00\u5C40\u591A\u6491\u4E86 {n} \u79D2":"Lasted {n}s longer than last time","\u6BD4\u4E0A\u4E00\u5C40\u5C11\u6491\u4E86 {n} \u79D2":"Lasted {n}s less than last time",\u548C\u4E0A\u4E00\u5C40\u6491\u5F97\u4E00\u6837\u4E45:"Lasted exactly as long as last time","\u88AB\u5305\u88F9\u56F4\u4F4F\u4E86\uFF0C\u6309\u4F4F\u5F80\u5916\u8D70\uFF08\u4F1A\u6162\uFF09":"Boxed in! Hold and walk out (slowly)",\u7AD9\u8FDB\u8FD9\u5757\u5730\u6807\u5C31\u88C5\u8F66:"Step onto this pad to load","\u7EB8\u7BB1\u8272\u7684 = \u73B0\u5728\u6CA1\u8F66\u8981\uFF0C\u5148\u522B\u7BA1":"Plain brown = no truck wants it yet","\u9053\u5177\u7BB1\uFF01\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548":"Power-up crate! Run over it to use it","\u53D1\u91D1\u5149\u7684\u662F VIP \u6025\u4EF6\uFF0C25 \u79D2\u5185\u9001\u4E0A\u8F66\u6709\u5927\u5956":"The glowing one is a VIP parcel. Load it within 25s for a big bonus.","\u6025\u5355\u8F66\uFF1A25 \u79D2\u5185\u88C5\u6EE1\uFF0C\u5E26\u8D70\u5730\u4E0A 8 \u4EF6":"Express truck: fill it within 25s to clear 8 parcels","\u5FEB\u9012\u67DC\u4E5F\u8981\u4EF6\uFF0C\u7AD9\u5230\u67DC\u5B50\u524D\u9762\u653E":"Lockers need parcels too. Stand in front to drop them off.",\u8F66:"Big Truck",\u95E8:"Close Doors",\u538B:"Packer",\u5FEB:"Speed Boost","\u53EB\u6765\u4E00\u8F86\u5927\u8F66\uFF01":"Big truck incoming!","\u5173\u95E8 8 \u79D2\uFF01":"Doors closed for 8s!","\u6253\u5305\u673A\uFF01":"Packer!","\u52A0\u901F 15 \u79D2\uFF01":"Speed boost for 15s!",\u6025:"Express",\u53EB:"Called","\u53D6\u4EF6\u4E2D\u2026":"Pickup\u2026"};var Bf={"{name}\uFF08\u7B2C {n} \u4E2A\u5C0F\u533A\uFF09":"{name} (\u043B\u043E\u043A\u0430\u0446\u0438\u044F {n})","\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\uFF0C\u5C0F\u7AD9\u957F\u5C31\u4F1A\u8DD1\u3002\n\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002\n\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002":`\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u044D\u043A\u0440\u0430\u043D \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0431\u0435\u0436\u0430\u0442\u044C.
\u041F\u0440\u043E\u0431\u0435\u0433\u0430\u0439\u0442\u0435 \u043C\u0438\u043C\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u0432\u0437\u044F\u0442\u044C \u0438\u0445, \u0438 \u043D\u0435\u0441\u0438\u0442\u0435 \u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0443 \u0441 \u0442\u0435\u043C \u0436\u0435 \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0434\u043E\u043C\u0430.
\u0421\u043A\u043B\u0430\u0434 \u0437\u0430\u0431\u0438\u0442 \u2014 \u044D\u0442\u043E \u0437\u0430\u0432\u0430\u043B. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0441\u043C\u0435\u043D\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C.`,"\u7528 WASD \u6216\u65B9\u5411\u952E\u8DD1\uFF0C\u4E5F\u53EF\u4EE5\u6309\u4F4F\u9F20\u6807\u62D6\u52A8\u3002\n\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002\n\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002":`\u0411\u0435\u0433\u0438\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C\u0438 WASD \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 (\u0438\u043B\u0438 \u0437\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435).
\u041F\u0440\u043E\u0431\u0435\u0433\u0430\u0439\u0442\u0435 \u043C\u0438\u043C\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u0432\u0437\u044F\u0442\u044C \u0438\u0445, \u0438 \u043D\u0435\u0441\u0438\u0442\u0435 \u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0443 \u0441 \u0442\u0435\u043C \u0436\u0435 \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0434\u043E\u043C\u0430.
\u0421\u043A\u043B\u0430\u0434 \u0437\u0430\u0431\u0438\u0442 \u2014 \u044D\u0442\u043E \u0437\u0430\u0432\u0430\u043B. \u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0442\u0435\u0441\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0441\u043C\u0435\u043D\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u044C.`,"\u4ECA\u5929\u5929\u6C14\uFF1A{name}\uFF08{desc}\uFF09":"\u041F\u043E\u0433\u043E\u0434\u0430: {name} ({desc})","\u4ECA\u5929\u4F1A\u9047\u5230\uFF1A{events}\uFF08\u6765\u4E4B\u524D 8 \u79D2\u6709\u9884\u544A\uFF09":"\u0421\u0435\u0433\u043E\u0434\u043D\u044F: {events} (\u0437\u0430 8 \u0441\u0435\u043A\u0443\u043D\u0434 \u0434\u043E \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435)","\u4ECA\u5929\u65B0\u51FA\u73B0\uFF1A{list}":"\u041D\u043E\u0432\u043E\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F: {list}","\u3001":", ","\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u770B\u5E7F\u544A\u6551\u573A\u4E00\u6B21":"\u042F\u0449\u0438\u043A\u043E\u0432 \u0441 \u0431\u043E\u043D\u0443\u0441\u0430\u043C\u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F: {n} (\u0438\u0449\u0438\u0442\u0435 \u043B\u0443\u0447 \u0441\u0432\u0435\u0442\u0430). \u041F\u0440\u043E\u0431\u0435\u0433\u0438\u0442\u0435 \u043F\u043E \u044F\u0449\u0438\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C. \u041A\u043E\u0433\u0434\u0430 \u0441\u043A\u043B\u0430\u0434 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u043D\u0430 80%, \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0435\u043A\u043B\u0430\u043C\u0443 \u0438 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0440\u0430\u0441\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043C\u0435\u0441\u0442\u043E.","\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u514D\u8D39\u6551\u573A\u4E00\u6B21":"\u042F\u0449\u0438\u043A\u043E\u0432 \u0441 \u0431\u043E\u043D\u0443\u0441\u0430\u043C\u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F: {n} (\u0438\u0449\u0438\u0442\u0435 \u043B\u0443\u0447 \u0441\u0432\u0435\u0442\u0430). \u041F\u0440\u043E\u0431\u0435\u0433\u0438\u0442\u0435 \u043F\u043E \u044F\u0449\u0438\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C. \u041A\u043E\u0433\u0434\u0430 \u0441\u043A\u043B\u0430\u0434 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u043D\u0430 80%, \u043C\u043E\u0436\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E \u0440\u0430\u0441\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043C\u0435\u0441\u0442\u043E.",\u5F00\u59CB\u9001\u4EF6:"\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u043C\u0435\u043D\u0443",\u9009\u4E00\u4E2A\u5347\u7EA7:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0435","\u6BCF 30 \u79D2\u6765\u4E00\u6B21\uFF0C\u9009\u5B8C\u9A6C\u4E0A\u751F\u6548":"\u041A\u0430\u0436\u0434\u044B\u0435 30 \u0441\u0435\u043A\u0443\u043D\u0434. \u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0441\u0440\u0430\u0437\u0443.","\u90FD\u4E0D\u60F3\u8981\uFF0C\u6362\u4E00\u6279\uFF08\u8FD8\u5269 {n} \u6B21\uFF09":"\u0414\u0440\u0443\u0433\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B (\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C {n})","\u94B1\u5305 {n} \u91D1\u5E01":"\u041A\u043E\u0448\u0435\u043B\u0451\u043A: {n} {n|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442}","\u5927\u4FC3\u6765\u4E86\uFF0C\u5305\u88F9\u5F80\u9A7F\u7AD9\u91CC\u6D8C\u3002\u6309\u697C\u53F7\u9001\u4E0A\u8F66\uFF0C\u522B\u8BA9\u4ED3\u5E93\u7206\u4E86\uFF01":"\u041D\u0430\u0447\u0430\u043B\u0430\u0441\u044C \u0431\u043E\u043B\u044C\u0448\u0430\u044F \u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430, \u0438 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u0437\u0430\u0432\u0430\u043B\u0438\u0432\u0430\u044E\u0442 \u0441\u043A\u043B\u0430\u0434. \u0413\u0440\u0443\u0437\u0438\u0442\u0435 \u0438\u0445 \u0432 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u043D\u0443\u0436\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430, \u043F\u043E\u043A\u0430 \u0441\u043A\u043B\u0430\u0434 \u043D\u0435 \u043F\u0435\u0440\u0435\u043F\u043E\u043B\u043D\u0438\u043B\u0441\u044F!",\u6536\u5DE5\u5C0F\u5356\u90E8:"\u041C\u0430\u0433\u0430\u0437\u0438\u043D","\u97F3\u6548\uFF1A\u5F00":"\u0417\u0432\u0443\u043A: \u0432\u043A\u043B.","\u97F3\u6548\uFF1A\u5173":"\u0417\u0432\u0443\u043A: \u0432\u044B\u043A\u043B.","\u6682\u65F6\u6CA1\u6709\u89C6\u9891\uFF0C\u7A0D\u540E\u518D\u8BD5":"\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0442 \u0432\u0438\u0434\u0435\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.",\u8FD9\u91CC\u653E\u6FC0\u52B1\u89C6\u9891:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0435\u0442 \u0432\u0438\u0434\u0435\u043E \u0441 \u043D\u0430\u0433\u0440\u0430\u0434\u043E\u0439","\u770B\u5B8C\uFF1A{reward}":"\u041D\u0430\u0433\u0440\u0430\u0434\u0430: {reward}",\u770B\u5B8C\u624D\u80FD\u9886:"\u0414\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0434\u043E \u043A\u043E\u043D\u0446\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C",\u9886\u53D6\u5956\u52B1:"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443",\u4E0D\u770B\u4E86:"\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","\u6E05\u6389\u6700\u9AD8\u51E0\u645E\u4E0A\u7684 {n} \u4EF6":"\u0423\u0431\u0440\u0430\u0442\u044C {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0443|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A} \u0441 \u0441\u0430\u043C\u044B\u0445 \u0432\u044B\u0441\u043E\u043A\u0438\u0445 \u043A\u0443\u0447","\u6551\u573A\uFF01\u6E05\u6389\u4E86 {n} \u4EF6":"\u0421\u043F\u0430\u0441\u0435\u043D\u043E! \u041C\u0438\u043D\u0443\u0441 {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0430|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A}","\u7206\u4ED3\u4E86\uFF01":"\u0417\u0430\u0432\u0430\u043B!","\u770B\u4E2A\u5E7F\u544A\uFF0C\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F":"\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0435\u043A\u043B\u0430\u043C\u0443, \u0443\u0431\u0440\u0430\u0442\u044C \u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?","\u514D\u8D39\u590D\u6D3B\u4E00\u6B21\uFF1A\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F":"\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u0432\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441: \u0443\u0431\u0440\u0430\u0442\u044C \u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?",\u6BCF\u5C40\u53EA\u80FD\u590D\u6D3B\u4E00\u6B21:"\u0412\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441 \u2014 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0437\u0430 \u0434\u0435\u043D\u044C","\u25B6 \u770B\u5E7F\u544A\u590D\u6D3B":"\u25B6 \u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u2014 \u0432\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441","\u590D\u6D3B\uFF0C\u63A5\u7740\u5E72":"\u0412\u0442\u043E\u0440\u043E\u0439 \u0448\u0430\u043D\u0441","\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72":"\u0423\u0431\u0440\u0430\u0442\u044C \u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","\u7B97\u4E86\uFF0C\u7ED3\u7B97":"\u041D\u0435\u0442, \u0441\u043F\u0430\u0441\u0438\u0431\u043E","\u6E05\u6389\u4E86 {n} \u4EF6\uFF0C\u63A5\u7740\u5E72\uFF01":"\u041C\u0438\u043D\u0443\u0441 {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0430|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A}. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u043C!","\u25B6 \u770B\u5E7F\u544A\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6":"\u25B6 \u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u2014 \u0443\u0431\u0440\u0430\u0442\u044C {n}","\u514D\u8D39\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6":"\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E \u0443\u0431\u0440\u0430\u0442\u044C {n}","\u6536\u5DE5\uFF01":"\u0421\u043C\u0435\u043D\u0430 \u043E\u043A\u043E\u043D\u0447\u0435\u043D\u0430!",\u6491\u5230\u6536\u5DE5:"\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u043B\u0438\u0441\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0441\u043C\u0435\u043D\u044B","\u6491\u4E86 {n} \u79D2":"\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0430\u043B\u0438\u0441\u044C {n} \u0441","\u4ED3\u5E93\u6700\u6EE1\u4E0D\u8D85\u8FC7 85% \u4E24\u661F\u3001\u4E0D\u8D85\u8FC7 70% \u4E09\u661F":"\u0421\u043A\u043B\u0430\u0434 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u043C \u043D\u0430 85%: 2 \u0437\u0432\u0435\u0437\u0434\u044B \xB7 \u043D\u0430 70%: 3 \u0437\u0432\u0435\u0437\u0434\u044B","\uFF1B\u590D\u6D3B\u8FC7\u6700\u591A\u4E00\u661F":" \xB7 \u043F\u043E\u0441\u043B\u0435 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0448\u0430\u043D\u0441\u0430 \u2014 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 1 \u0437\u0432\u0435\u0437\u0434\u0430","\u4ECA\u5929\u6536\u5165 {coins}{bonus} \u91D1\u5E01{doubled} \xB7 \u94B1\u5305 {wallet} \u91D1\u5E01":"\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u0441\u0435\u0433\u043E\u0434\u043D\u044F: {coins} {coins|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442}{bonus}{doubled} \xB7 \u041A\u043E\u0448\u0435\u043B\u0451\u043A: {wallet} {wallet|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442}"," + \u661F\u661F {n}":" + {n} \u0437\u0430 \u0437\u0432\u0451\u0437\u0434\u044B","\uFF08\u5DF2\u7FFB\u500D\uFF09":" (\u0443\u0434\u0432\u043E\u0435\u043D\u043E)","\u25B6 \u770B\u5E7F\u544A\uFF0C\u4ECA\u5929\u6536\u5165\u7FFB\u500D":"\u25B6 \u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u2014 \u0443\u0434\u0432\u043E\u0438\u0442\u044C \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u043E\u043A","\u4ECA\u5929\u7684\u6536\u5165\u518D\u7ED9\u4E00\u4EFD\uFF08{n} \u91D1\u5E01\uFF09":"\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u0439 \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u043E\u043A \u0435\u0449\u0451 \u0440\u0430\u0437 ({n} {n|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442})","\u5C0F\u5356\u90E8\uFF1A\u4E70\u6C38\u4E45\u5347\u7EA7":"\u041C\u0430\u0433\u0430\u0437\u0438\u043D: \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0435 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F","\u4E0B\u4E00\u5929\uFF1A{day}":"\u0414\u0430\u043B\u044C\u0448\u0435: {day}",\u8FD9\u4E00\u5929\u518D\u6765:"\u041F\u0435\u0440\u0435\u0438\u0433\u0440\u0430\u0442\u044C \u0434\u0435\u043D\u044C",\u518D\u6765\u4E00\u5C40:"\u0415\u0449\u0451 \u0440\u0430\u0437","\uFF08\u6362\u4E2A\u7AD9\u578B\uFF09":" (\u043D\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430)","\u94B1\u5305 {n} \u91D1\u5E01 \xB7 \u4E70\u4E86\u4E00\u76F4\u6709\u6548\uFF0C\u4E0B\u4E00\u5C40\u5F00\u5C40\u5C31\u751F\u6548":"\u041A\u043E\u0448\u0435\u043B\u0451\u043A: {n} {n|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442} \xB7 \u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0435 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0434\u043D\u044F",\u6EE1\u7EA7:"\u041C\u0410\u041A\u0421.","{n} \u91D1\u5E01":"{n} {n|\u043C\u043E\u043D\u0435\u0442\u0430|\u043C\u043E\u043D\u0435\u0442\u044B|\u043C\u043E\u043D\u0435\u0442}",\u597D\u4E86:"\u0413\u043E\u0442\u043E\u0432\u043E","\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u8F66\u8D70\u4E86":"\u041D\u0435 \u0434\u043E\u0436\u0434\u0430\u043B\u0441\u044F, \u0443\u0435\u0445\u0430\u043B \u043F\u0443\u0441\u0442\u044B\u043C","{title}\uFF01{detail}":"{title}! {detail}","\u6025\u5355\u6CA1\u8D76\u4E0A\uFF0C\u9000\u56DE\u6765 {n} \u4EF6":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u0443\u0435\u0445\u0430\u043B, \u0432\u0435\u0440\u043D\u0443\u043B\u043E\u0441\u044C \u043F\u043E\u0441\u044B\u043B\u043E\u043A: {n}","\u6253\u5305\u673A\u538B\u6389\u4E86 {n} \u4EF6":"\u041F\u0440\u0435\u0441\u0441 \u0441\u0436\u0430\u043B {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0443|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A}","VIP \u6025\u4EF6\u9001\u5230\uFF01+{bonus} \u91D1\u5E01\uFF0C\u6E05\u6389\u5730\u4E0A {n} \u4EF6":"VIP-\u043F\u043E\u0441\u044B\u043B\u043A\u0430 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430! +{bonus} \u043C\u043E\u043D\u0435\u0442 \u0438 \u043C\u0438\u043D\u0443\u0441 {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0430|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A}","VIP \u6025\u4EF6\u6CA1\u8D76\u4E0A":"VIP-\u043F\u043E\u0441\u044B\u043B\u043A\u0430 \u043D\u0435 \u0443\u0441\u043F\u0435\u043B\u0430","\u9053\u5177\u7BB1\u6389\u4E0B\u6765\u4E86\uFF08{word}\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\uFF01":"\u0423\u043F\u0430\u043B \u044F\u0449\u0438\u043A \u0441 \u0431\u043E\u043D\u0443\u0441\u043E\u043C ({word}). \u0411\u0435\u0433\u0438\u0442\u0435 \u0438 \u0445\u0432\u0430\u0442\u0430\u0439\u0442\u0435!","\u9053\u5177\u7BB1\u6CA1\u6361\u5230\uFF0C\u6CA1\u4E86":"\u042F\u0449\u0438\u043A \u0438\u0441\u0447\u0435\u0437","\u6025\u5355\u88C5\u6EE1 +{n}":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u043F\u043E\u043B\u043E\u043D +{n}","\u88C5\u6EE1 +{n}":"\u041F\u043E\u043B\u043E\u043D +{n}","\u6025\u5355\u8F66\u987A\u624B\u5E26\u8D70\u5730\u4E0A {n} \u4EF6":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u0437\u0430\u043E\u0434\u043D\u043E \u0437\u0430\u0431\u0440\u0430\u043B \u0441 \u043F\u043E\u043B\u0430 {n} {n|\u043F\u043E\u0441\u044B\u043B\u043A\u0443|\u043F\u043E\u0441\u044B\u043B\u043A\u0438|\u043F\u043E\u0441\u044B\u043B\u043E\u043A}",\u5173\u95E8\u4E2D:"\u0414\u0432\u0435\u0440\u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044B","{n} \u79D2\u540E\uFF1A{title}\uFF08{short}\uFF09":"\u0427\u0435\u0440\u0435\u0437 {n} \u0441: {title} ({short})","{title} \xB7 \u8FD8\u5269 {n} \u79D2":"{title} \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C {n} \u0441","{name}{a}/{b}":"{name} {a}/{b}","{name}+{n}":"{name} +{n}","\u4ED3\u5E93 {n}/{cap}":"\u0421\u043A\u043B\u0430\u0434 {n}/{cap}",\u5927\u4FC3\u65E5:"\u041C\u0435\u0433\u0430\u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430",\u5927\u4FC3\u9AD8\u5CF0:"\u041D\u0430\u043F\u043B\u044B\u0432 \u0437\u0430\u043A\u0430\u0437\u043E\u0432",\u4E0B\u96E8:"\u0414\u043E\u0436\u0434\u044C",\u6025\u5355\u8F66:"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A",\u95E8\u53E3\u5835\u8F66:"\u0417\u0430\u0442\u043E\u0440 \u0443 \u0434\u0432\u0435\u0440\u0438",\u7A97\u53E3\u5361\u4F4F:"\u0417\u0430\u0442\u043E\u0440 \u0443 \u043E\u043A\u043D\u0430",\u4F20\u9001\u5E26\u5361\u4F4F:"\u041A\u043E\u043D\u0432\u0435\u0439\u0435\u0440 \u0437\u0430\u0441\u0442\u0440\u044F\u043B",\u5165\u53E3\u5361\u4F4F:"\u0417\u0430\u0442\u043E\u0440 \u043D\u0430 \u0432\u0445\u043E\u0434\u0435","{n}\u680B\u96C6\u4E2D\u5230\u8D27":"\u041D\u0430\u043F\u043B\u044B\u0432 \u0434\u043B\u044F \u0434\u043E\u043C\u0430 {n}","VIP \u6025\u4EF6":"VIP-\u043F\u043E\u0441\u044B\u043B\u043A\u0430",\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9:"\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A",\u732B\u6253\u7FFB\u4E86\u4E00\u5806:"\u041A\u043E\u0442 \u0443\u0440\u043E\u043D\u0438\u043B \u043A\u0443\u0447\u0443",\u4E8B\u4EF6:"\u0421\u043E\u0431\u044B\u0442\u0438\u0435",\u5305\u88F9\u7FFB\u500D:"\u041F\u043E\u0441\u044B\u043B\u043E\u043A \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435",\u8F66\u4F1A\u665A\u5230:"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u043E\u043F\u0430\u0437\u0434\u044B\u0432\u0430\u044E\u0442","\u88C5\u6EE1\u5E26\u8D70\u5730\u4E0A\u540C\u8272 8 \u4EF6\uFF0C\u6CA1\u88C5\u6EE1\u9000\u56DE 4 \u4EF6":"\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u2014 \u043E\u043D \u0437\u0430\u0431\u0435\u0440\u0451\u0442 \u0441 \u043F\u043E\u043B\u0430 8 \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u044D\u0442\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430. \u041D\u0435 \u0443\u0441\u043F\u0435\u0435\u0442\u0435 \u2014 4 \u0432\u0435\u0440\u043D\u0443\u0442\u0441\u044F.","\u5148\u505C\u4E00\u4F1A\u513F\uFF0C\u7136\u540E\u4E00\u53E3\u6C14\u6D8C\u8FDB\u6765":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0430\u0443\u0437\u0430, \u043F\u043E\u0442\u043E\u043C \u0432\u0441\u0451 \u0445\u043B\u044B\u043D\u0435\u0442 \u0440\u0430\u0437\u043E\u043C",\u5927\u90E8\u5206\u5305\u88F9\u662F\u8FD9\u4E00\u680B\u7684:"\u041F\u043E\u0447\u0442\u0438 \u0432\u0441\u0435 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u2014 \u0432 \u043E\u0434\u0438\u043D \u0434\u043E\u043C","\u53D1\u91D1\u5149\u7684\u90A3\u4EF6 25 \u79D2\u5185\u9001\u4E0A\u8F66\uFF1A40 \u91D1\u5E01\uFF0C\u518D\u6E05\u6389\u5730\u4E0A 6 \u4EF6":"\u041F\u043E\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0432\u0435\u0442\u044F\u0449\u0443\u044E\u0441\u044F \u043F\u043E\u0441\u044B\u043B\u043A\u0443 \u0437\u0430 25 \u0441: 40 \u043C\u043E\u043D\u0435\u0442 \u0438 \u043C\u0438\u043D\u0443\u0441 6 \u043F\u043E\u0441\u044B\u043B\u043E\u043A","30 \u79D2\u5185\u591A\u4E00\u4E2A\u4EBA\u5E2E\u4F60\u642C":"\u041B\u0438\u0448\u043D\u0438\u0439 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043D\u0430 30 \u0441","\u6700\u9AD8\u7684\u90A3\u5806\u5305\u88F9\u584C\u4E86\uFF0C\u644A\u6210\u4E00\u7247":"\u0421\u0430\u043C\u0430\u044F \u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043A\u0443\u0447\u0430 \u0440\u0430\u0441\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F",\u8F66\u665A\u5230:"\u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u043E\u043F\u043E\u0437\u0434\u0430\u044E\u0442",\u88C5\u6EE1\u6709\u5956:"\u0431\u043E\u043D\u0443\u0441 \u0437\u0430 \u043F\u043E\u043B\u043D\u044B\u0439",\u4E4B\u540E\u4E00\u4E0B\u6D8C\u8FDB\u6765:"\u043F\u043E\u0442\u043E\u043C \u043D\u0430\u043F\u043B\u044B\u0432",\u591A\u662F\u8FD9\u4E00\u680B:"\u043F\u043E\u0447\u0442\u0438 \u0432\u0441\u0451 \u0432 \u043E\u0434\u0438\u043D \u0434\u043E\u043C",\u9650\u65F6\u9001\u5230\u6709\u5927\u5956:"\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0431\u043E\u043D\u0443\u0441 \u043D\u0430 \u0432\u0440\u0435\u043C\u044F",\u591A\u4E00\u4E2A\u5E2E\u624B:"\u043B\u0438\u0448\u043D\u0438\u0439 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A",\u6709\u4E00\u5806\u8981\u584C:"\u043A\u0443\u0447\u0430 \u0440\u0443\u0445\u043D\u0435\u0442",\u8001\u5C0F\u533A:"\u0421\u0442\u0430\u0440\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",\u65B0\u697C\u76D8:"\u041D\u043E\u0432\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438",\u5546\u4E1A\u8857:"\u0422\u043E\u0440\u0433\u043E\u0432\u0430\u044F \u0443\u043B\u0438\u0446\u0430","\u4E0B\u96E8\u3001\u5929\u6C14":"\u0414\u043E\u0436\u0434\u044C \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","\u6025\u5355\u8F66\u3001VIP \u6025\u4EF6":"\u0421\u0440\u043E\u0447\u043D\u044B\u0435 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u0438 VIP-\u043F\u043E\u0441\u044B\u043B\u043A\u0438","\u7B2C 5 \u680B":"\u0414\u043E\u043C 5",\u5927\u4FC3\u65E5\u5927\u5173:"\u0424\u0438\u043D\u0430\u043B: \u043C\u0435\u0433\u0430\u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430","\u5FEB\u9012\u67DC\uFF08\u7AD9\u91CC\u7684\u88C5\u8D27\u70B9\uFF09":"\u041F\u043E\u0441\u0442\u0430\u043C\u0430\u0442\u044B (\u0442\u043E\u0447\u043A\u0430 \u043F\u043E\u0433\u0440\u0443\u0437\u043A\u0438 \u0432\u043D\u0443\u0442\u0440\u0438 \u0441\u043A\u043B\u0430\u0434\u0430)","\u5165\u53E3\u5361\u4F4F\u3001\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9":"\u0417\u0430\u0442\u043E\u0440\u044B \u043D\u0430 \u0432\u0445\u043E\u0434\u0435 \u0438 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u0438","\u732B\u6253\u7FFB\u4E00\u5806\u3001\u9AD8\u6E29\u5929":"\u041A\u043E\u0442 \u0440\u043E\u043D\u044F\u0435\u0442 \u043A\u0443\u0447\u0438, \u0436\u0430\u0440\u0430","\u4E00\u5929 3 \u4E2A\u4E8B\u4EF6":"3 \u0441\u043E\u0431\u044B\u0442\u0438\u044F \u0432 \u0434\u0435\u043D\u044C","\u4E2D\u95F4\u540A\u8F68\u3001\u4E0B\u96EA\u5929":"\u041C\u043E\u043D\u043E\u0440\u0435\u043B\u044C\u0441 \u0438 \u0441\u043D\u0435\u0433",\u67D0\u680B\u96C6\u4E2D\u5230\u8D27:"\u041D\u0430\u043F\u043B\u044B\u0432\u044B \u0434\u043B\u044F \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430","{name} \u52A0\u73ED\u7B2C {n} \u5929":"{name}, \u0441\u0432\u0435\u0440\u0445\u0443\u0440\u043E\u0447\u043D\u043E {n}"," \u5927\u4FC3\u65E5":" \u041C\u0435\u0433\u0430\u0440\u0430\u0441\u043F\u0440\u043E\u0434\u0430\u0436\u0430",\u6B63\u95E8\u6D8C\u5165:"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0445\u043E\u0434",\u4E24\u6247\u95E8:"\u0414\u0432\u0435 \u0434\u0432\u0435\u0440\u0438",\u4E24\u6761\u4F20\u9001\u5E26:"\u0414\u0432\u0430 \u043A\u043E\u043D\u0432\u0435\u0439\u0435\u0440\u0430",\u4FA7\u9762\u5FEB\u9012\u67DC:"\u041F\u043E\u0441\u0442\u0430\u043C\u0430\u0442\u044B \u0441\u0431\u043E\u043A\u0443",\u540E\u5C4B\u4ED3\u5E93:"\u041F\u043E\u0434\u0441\u043E\u0431\u043A\u0430",\u4E2D\u95F4\u540A\u8F68:"\u041C\u043E\u043D\u043E\u0440\u0435\u043B\u044C\u0441",\u4E2D\u95F4\u5FEB\u9012\u67DC:"\u041F\u043E\u0441\u0442\u0430\u043C\u0430\u0442\u044B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435",\u6674\u5929:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u043E",\u6CA1\u4EC0\u4E48\u7279\u522B\u7684:"\u041D\u0438\u0447\u0435\u0433\u043E \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0433\u043E",\u5C0F\u96E8:"\u041C\u043E\u0440\u043E\u0441\u044C","\u8F66\u665A\u5230 2 \u79D2\uFF0C\u4F46\u53F8\u673A\u613F\u610F\u591A\u7B49 10 \u79D2":"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u043E\u043F\u0430\u0437\u0434\u044B\u0432\u0430\u044E\u0442 \u043D\u0430 2 \u0441, \u043D\u043E \u0436\u0434\u0443\u0442 \u043D\u0430 10 \u0441 \u0434\u043E\u043B\u044C\u0448\u0435",\u5927\u98CE:"\u0412\u0435\u0442\u0440\u0435\u043D\u043E","\u5305\u88F9\u88AB\u98CE\u5439\u5F97\u843D\u5F97\u66F4\u6563\uFF0C\u8DEF\u66F4\u5BB9\u6613\u88AB\u5835":"\u041F\u043E\u0441\u044B\u043B\u043A\u0438 \u0440\u0430\u0437\u043B\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0448\u0438\u0440\u0435 \u0438 \u0447\u0430\u0449\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u0445\u043E\u0434",\u9AD8\u6E29:"\u0416\u0430\u0440\u0430","\u4EBA\u8DD1\u6162\u4E00\u6210\uFF0C\u53EF\u5FEB\u9012\u4E5F\u5C11\u6765\u4E00\u6210":"\u0412\u044B \u0431\u0435\u0433\u0430\u0435\u0442\u0435 \u043D\u0430 10% \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435, \u0437\u0430\u0442\u043E \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043D\u0430 10% \u043C\u0435\u043D\u044C\u0448\u0435",\u4E0B\u96EA:"\u0421\u043D\u0435\u0433","\u4EBA\u8DD1\u6162\u4E00\u6210\u534A\u3001\u8F66\u665A\u5230 2 \u79D2\uFF0C\u53EF\u5FEB\u9012\u5C11\u6765\u4E24\u6210":"\u0412\u044B \u0431\u0435\u0433\u0430\u0435\u0442\u0435 \u043D\u0430 15% \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435, \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u043E\u043F\u0430\u0437\u0434\u044B\u0432\u0430\u044E\u0442 \u043D\u0430 2 \u0441, \u0437\u0430\u0442\u043E \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043D\u0430 20% \u043C\u0435\u043D\u044C\u0448\u0435",\u624B\u5927\u4E00\u70B9:"\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0440\u0443\u043A\u0438","\u4E00\u6B21\u591A\u62FF 3 \u4EF6":"\u041D\u0435\u0441\u0451\u0442\u0435 \u043D\u0430 3 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u0431\u043E\u043B\u044C\u0448\u0435",\u8DD1\u5FEB\u4E00\u70B9:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0431\u0435\u0433","\u79FB\u52A8\u901F\u5EA6 +20%":"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +20%",\u957F\u624B:"\u0414\u043B\u0438\u043D\u043D\u044B\u0435 \u0440\u0443\u043A\u0438","\u62FF\u4EF6\u8303\u56F4\u5927\u4E00\u5708\uFF0C\u9694\u7740\u5305\u88F9\u5C71\u4E5F\u591F\u5F97\u7740":"\u0414\u043E\u0441\u0442\u0430\u0451\u0442\u0435 \u0434\u0430\u043B\u044C\u0448\u0435, \u0434\u0430\u0436\u0435 \u0447\u0435\u0440\u0435\u0437 \u043A\u0443\u0447\u0438",\u9A7F\u7AD9\u7684\u732B:"\u0421\u043A\u043B\u0430\u0434\u0441\u043A\u043E\u0439 \u043A\u043E\u0442","\u5E2E\u4F60\u4E00\u4EF6\u4EF6\u53FC\u4E0A\u8F66\uFF0C\u4F1A\u7FFB\u5305\u88F9\u5C71":"\u041D\u043E\u0441\u0438\u0442 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0430\u043C \u043F\u043E \u043E\u0434\u043D\u043E\u0439, \u043B\u0430\u0437\u0430\u0435\u0442 \u043F\u043E \u043A\u0443\u0447\u0430\u043C",\u4E34\u65F6\u5DE5:"\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A","\u4E00\u6B21\u5E2E\u4F60\u9001 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF":"\u041D\u043E\u0441\u0438\u0442 \u043F\u043E 3 \u043F\u043E\u0441\u044B\u043B\u043A\u0438, \u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0431\u0445\u043E\u0434",\u6269\u4ED3:"\u0411\u043E\u043B\u044C\u0448\u0435 \u043C\u0435\u0441\u0442\u0430","\u4ED3\u5BB9 +10":"\u0412\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0441\u0442\u044C +10",\u8C03\u5EA6\u7535\u8BDD:"\u0417\u0432\u043E\u043D\u043E\u043A \u0434\u0438\u0441\u043F\u0435\u0442\u0447\u0435\u0440\u0443","\u4E4B\u540E\u6765\u7684\u8F66\u4E13\u8981\u4F60\u591F\u5F97\u7740\u7684\u4EF6\u91CC\u6700\u591A\u7684\u90A3\u680B\uFF0C\u8FD8\u591A\u88C5 3 \u4EF6":"\u041D\u043E\u0432\u044B\u0435 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u0435\u0434\u0443\u0442 \u0432 \u0434\u043E\u043C, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0443 \u0432\u0430\u0441 \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0441\u0435\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A, \u0438 \u0431\u0435\u0440\u0443\u0442 \u043D\u0430 3 \u0431\u043E\u043B\u044C\u0448\u0435",\u52A0\u8F66\u4F4D:"\u0415\u0449\u0451 \u043E\u0434\u043D\u0430 \u0441\u0442\u043E\u044F\u043D\u043A\u0430",\u95E8\u53E3\u591A\u505C\u4E00\u8F86\u8F66:"\u0423 \u0432\u0445\u043E\u0434\u0430 \u0432\u0441\u0442\u0430\u0451\u0442 \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A",\u6253\u5305\u673A:"\u041F\u0440\u0435\u0441\u0441","\u9A6C\u4E0A\u628A\u5730\u4E0A\u6700\u591A\u7684\u4E24\u680B\u5404\u538B\u6389\u4E00\u534A\uFF08\u53EA\u538B\u8FD9\u4E00\u6B21\uFF09":"\u0421\u0440\u0430\u0437\u0443 \u0443\u043C\u0435\u043D\u044C\u0448\u0430\u0435\u0442 \u0432\u0434\u0432\u043E\u0435 \u0434\u0432\u0435 \u0441\u0430\u043C\u044B\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043A\u0443\u0447\u0438 (\u043E\u0434\u0438\u043D \u0440\u0430\u0437)",\u5206\u62E3\u673A\u5668\u4EBA:"\u0420\u043E\u0431\u043E\u0442-\u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0449\u0438\u043A","\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53F0\u5E2E\u4F60\u642C\uFF08\u4E00\u6B21 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF\uFF09":"\u041F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0441 \u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0434\u043D\u044F (\u043F\u043E 3 \u043F\u043E\u0441\u044B\u043B\u043A\u0438, \u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0431\u0445\u043E\u0434)",\u8DD1\u978B:"\u041A\u0440\u043E\u0441\u0441\u043E\u0432\u043A\u0438","\u6C38\u4E45\u8DD1\u5FEB 8%":"\u0411\u0435\u0433 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043D\u0430 8% \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430",\u5DE5\u5177\u7BB1:"\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B","\u9053\u5177\u7BB1\u6BCF\u5929\u591A\u6389 1 \u4E2A":"\u041D\u0430 1 \u044F\u0449\u0438\u043A \u0441 \u0431\u043E\u043D\u0443\u0441\u043E\u043C \u0432 \u0434\u0435\u043D\u044C \u0431\u043E\u043B\u044C\u0448\u0435",\u4ED3\u5E93\u6269\u5EFA:"\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u0430","\u4ED3\u5BB9 +6":"\u0412\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0441\u0442\u044C +6",\u5927\u53F7\u63A8\u8F66:"\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0442\u0435\u043B\u0435\u0436\u043A\u0430","\u8D77\u624B\u591A\u62FF 1 \u4EF6":"\u041D\u0435\u0441\u0451\u0442\u0435 \u043D\u0430 1 \u043F\u043E\u0441\u044B\u043B\u043A\u0443 \u0431\u043E\u043B\u044C\u0448\u0435",\u8DDF\u53F8\u673A\u6253\u597D\u62DB\u547C:"\u0414\u043E\u0431\u0440\u044B\u0435 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0438","\u8F66\u591A\u7B49 4 \u79D2":"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u0436\u0434\u0443\u0442 \u043D\u0430 4 \u0441 \u0434\u043E\u043B\u044C\u0448\u0435",\u517B\u4E00\u53EA\u732B:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438 \u043A\u043E\u0442\u0430","\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53EA\u732B\u5E2E\u5FD9\uFF08\u4F1A\u7FFB\u5305\u88F9\u5C71\uFF0C\u4E00\u6B21\u53FC 1 \u4EF6\uFF09":"\u041A\u043E\u0442 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C (\u043B\u0430\u0437\u0430\u0435\u0442 \u043F\u043E \u043A\u0443\u0447\u0430\u043C, \u043D\u043E\u0441\u0438\u0442 \u043F\u043E \u043E\u0434\u043D\u043E\u0439)",\u591A\u95EE\u4E00\u5BB6:"\u0414\u0440\u0443\u0433\u0438\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B","\u4E09\u9009\u4E00\u4E0D\u6EE1\u610F\u53EF\u4EE5\u6362\u4E00\u6279\uFF08\u6BCF\u5929\u6BCF\u7EA7 1 \u6B21\uFF09":"\u041C\u043E\u0436\u043D\u043E \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440 \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0439 (1 \u0440\u0430\u0437 \u0432 \u0434\u0435\u043D\u044C \u0437\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C)","\u300C{title}\u300D\u90A3\u4E00\u9635\u591A\u6D8C\u8FDB\u6765 {n} \u4EF6":"\u0412\u043E \u0432\u0440\u0435\u043C\u044F \xAB{title}\xBB \u043B\u0438\u0448\u043D\u0438\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A: {n}","\u9884\u544A\u4E00\u51FA\u6765\uFF0C\u5148\u628A\u8F66\u8981\u7684\u4EF6\u62FF\u5728\u624B\u4E0A\u3001\u628A\u95E8\u53E3\u6E05\u4E00\u6E05":"\u041A\u043E\u0433\u0434\u0430 \u0432\u0438\u0434\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435, \u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u043E, \u0447\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0430\u043C, \u0438 \u0440\u0430\u0441\u0447\u0438\u0449\u0430\u0439\u0442\u0435 \u0432\u0445\u043E\u0434","\u6709 {n} \u79D2\uFF0C\u8981\u7684\u4EF6\u5168\u88AB\u5305\u88F9\u5C71\u6321\u7740\u591F\u4E0D\u7740":"{n} \u0441 \u0432\u0441\u0435 \u043D\u0443\u0436\u043D\u044B\u0435 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u0431\u044B\u043B\u0438 \u0437\u0430\u0432\u0430\u043B\u0435\u043D\u044B \u043A\u0443\u0447\u0430\u043C\u0438","\u522B\u8BA9\u5165\u53E3\u90A3\u8FB9\u5806\u6210\u5899\uFF1B\u300C\u957F\u624B\u300D\u300C\u732B\u300D\u80FD\u9694\u7740\u5305\u88F9\u5C71\u62FF":"\u041D\u0435 \u0434\u0430\u0432\u0430\u0439\u0442\u0435 \u0437\u0430\u0432\u0430\u043B\u0438\u0442\u044C \u0432\u0445\u043E\u0434. \xAB\u0414\u043B\u0438\u043D\u043D\u044B\u0435 \u0440\u0443\u043A\u0438\xBB \u0438 \u043A\u043E\u0442 \u0434\u043E\u0441\u0442\u0430\u044E\u0442 \u0447\u0435\u0440\u0435\u0437 \u043A\u0443\u0447\u0438.","\u8FD9\u680B\u7684\u8F66\u6765\u5F97\u5C11\uFF0C\u5148\u6E05\u522B\u7684\u680B\u817E\u5730\u65B9":"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043C\u0430\u043B\u043E. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0437\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u044C \u043C\u0435\u0441\u0442\u043E.","\u300C\u8C03\u5EA6\u7535\u8BDD\u300D\u80FD\u8BA9\u8F66\u4E13\u8981\u5730\u4E0A\u6700\u591A\u7684\u8FD9\u4E00\u680B":"\xAB\u0417\u0432\u043E\u043D\u043E\u043A \u0434\u0438\u0441\u043F\u0435\u0442\u0447\u0435\u0440\u0443\xBB \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0438 \u0432 \u0434\u043E\u043C, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043D\u0430 \u043F\u043E\u043B\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0441\u0435\u0433\u043E \u043F\u043E\u0441\u044B\u043B\u043E\u043A","\u5730\u4E0A\u6700\u591A\u7684\u662F {b} \u680B\uFF1A{n} \u4EF6":"\u0411\u043E\u043B\u044C\u0448\u0435 \u0432\u0441\u0435\u0433\u043E \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043D\u0430 \u043F\u043E\u043B\u0443: \u0434\u043E\u043C {b} ({n})","\u624B\u91CC\u8FD8\u538B\u7740 {n} \u4EF6\u6CA1\u5378":"\u041D\u0435 \u0432\u044B\u0433\u0440\u0443\u0436\u0435\u043D\u043E \u043F\u043E\u0441\u044B\u043B\u043E\u043A: {n}","\u624B\u6EE1\u4E86\u5148\u53BB\u5378\uFF1B\u6328\u7740\u8F66\u524D\u7684\u5730\u6807\u8FB9\u4E0A\u5C31\u80FD\u5378":"\u0420\u0443\u043A\u0438 \u043F\u043E\u043B\u043D\u044B\u0435 \u2014 \u043D\u0435\u0441\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u0433\u0440\u0443\u0437\u043A\u0443. \u0414\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0432\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u043A\u0440\u0430\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438.","{n} \u8F86\u8F66\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u7740\u5F00\u8D70\u4E86":"\u0413\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u0443\u0435\u0445\u0430\u043B\u043E \u043F\u0443\u0441\u0442\u044B\u043C\u0438: {n}","\u8F66\u4E0A\u7684\u6761\u5F00\u59CB\u95EA\uFF0C\u5C31\u662F\u5FEB\u8D70\u4E86":"\u0415\u0441\u043B\u0438 \u043F\u043E\u043B\u043E\u0441\u043A\u0430 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u0430 \u043C\u0438\u0433\u0430\u0435\u0442 \u2014 \u043E\u043D \u0441\u043A\u043E\u0440\u043E \u0443\u0435\u0434\u0435\u0442","\u6025\u5355\u8F66\u6CA1\u88C5\u6EE1\uFF0C\u9000\u56DE\u6765 4 \u4EF6":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D: 4 \u043F\u043E\u0441\u044B\u043B\u043A\u0438 \u0432\u0435\u0440\u043D\u0443\u043B\u0438\u0441\u044C","\u6025\u5355\u8F66\u53EA\u7B49 25 \u79D2\uFF0C\u6765\u4E86\u5148\u9001\u5B83":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A \u0436\u0434\u0451\u0442 \u0432\u0441\u0435\u0433\u043E 25 \u0441. \u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0439\u0442\u0435 \u0435\u0433\u043E \u043F\u0435\u0440\u0432\u044B\u043C.","\u6700\u9669\u7684\u65F6\u5019\u4ED3\u5E93\u5230\u4E86 {p}%":"\u041F\u0438\u043A\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u043E\u0441\u0442\u044C \u0441\u043A\u043B\u0430\u0434\u0430: {p}%","\u88C5\u6EE1 {n} \u8F86\u6025\u5355\u8F66":"\u0417\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0441\u0440\u043E\u0447\u043D\u044B\u0445 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432: {n}",\u6D8C\u8FDB\u6765\u7684\u6BD4\u9001\u8D70\u7684\u5FEB:"\u041F\u043E\u0441\u044B\u043B\u043A\u0438 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u043B\u0438 \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0447\u0435\u043C \u0443\u0435\u0437\u0436\u0430\u043B\u0438","\u524D\u9762\u5148\u9009\u5E2E\u624B\uFF08\u732B\u3001\u4E34\u65F6\u5DE5\uFF09\uFF0C\u540E\u9762\u9009\u6269\u4ED3\u3001\u6253\u5305\u673A":"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u043E\u0432 (\u043A\u043E\u0442, \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A), \u043F\u043E\u0442\u043E\u043C \u2014 \u043C\u0435\u0441\u0442\u043E \u0438 \u043F\u0440\u0435\u0441\u0441","\u4E0A\u4E00\u5C40\u6CA1\u6491\u4F4F\uFF0C\u8FD9\u5C40\u6491\u4E0B\u6765\u4E86":"\u0412 \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0440\u0430\u0437 \u043D\u0435 \u0432\u044B\u0448\u043B\u043E, \u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C","\u6BD4\u4E0A\u4E00\u5C40\u591A\u6491\u4E86 {n} \u79D2":"\u041D\u0430 {n} \u0441 \u0434\u043E\u043B\u044C\u0448\u0435, \u0447\u0435\u043C \u0432 \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0440\u0430\u0437","\u6BD4\u4E0A\u4E00\u5C40\u5C11\u6491\u4E86 {n} \u79D2":"\u041D\u0430 {n} \u0441 \u043C\u0435\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u0432 \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0440\u0430\u0437",\u548C\u4E0A\u4E00\u5C40\u6491\u5F97\u4E00\u6837\u4E45:"\u0420\u043E\u0432\u043D\u043E \u0441\u0442\u043E\u043B\u044C\u043A\u043E \u0436\u0435, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432 \u043F\u0440\u043E\u0448\u043B\u044B\u0439 \u0440\u0430\u0437","\u88AB\u5305\u88F9\u56F4\u4F4F\u4E86\uFF0C\u6309\u4F4F\u5F80\u5916\u8D70\uFF08\u4F1A\u6162\uFF09":"\u0412\u044B \u0432 \u043B\u043E\u0432\u0443\u0448\u043A\u0435! \u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u0438 \u0432\u044B\u0431\u0438\u0440\u0430\u0439\u0442\u0435\u0441\u044C (\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E)",\u7AD9\u8FDB\u8FD9\u5757\u5730\u6807\u5C31\u88C5\u8F66:"\u0412\u0441\u0442\u0430\u043D\u044C\u0442\u0435 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0433\u0440\u0443\u0437\u0438\u0442\u044C","\u7EB8\u7BB1\u8272\u7684 = \u73B0\u5728\u6CA1\u8F66\u8981\uFF0C\u5148\u522B\u7BA1":"\u041E\u0431\u044B\u0447\u043D\u044B\u0435 \u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u044B\u0435 \u043F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u043C\u0443 \u043D\u0435 \u043D\u0443\u0436\u043D\u044B","\u9053\u5177\u7BB1\uFF01\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548":"\u042F\u0449\u0438\u043A \u0441 \u0431\u043E\u043D\u0443\u0441\u043E\u043C! \u041F\u0440\u043E\u0431\u0435\u0433\u0438\u0442\u0435 \u043F\u043E \u043D\u0435\u043C\u0443","\u53D1\u91D1\u5149\u7684\u662F VIP \u6025\u4EF6\uFF0C25 \u79D2\u5185\u9001\u4E0A\u8F66\u6709\u5927\u5956":"\u0421\u0432\u0435\u0442\u0438\u0442\u0441\u044F VIP-\u043F\u043E\u0441\u044B\u043B\u043A\u0430. \u041F\u043E\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0435\u0451 \u0437\u0430 25 \u0441 \u2014 \u0431\u0443\u0434\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0431\u043E\u043D\u0443\u0441.","\u6025\u5355\u8F66\uFF1A25 \u79D2\u5185\u88C5\u6EE1\uFF0C\u5E26\u8D70\u5730\u4E0A 8 \u4EF6":"\u0421\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A: \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u0437\u0430 25 \u0441, \u0438 \u043E\u043D \u0437\u0430\u0431\u0435\u0440\u0451\u0442 8 \u043F\u043E\u0441\u044B\u043B\u043E\u043A","\u5FEB\u9012\u67DC\u4E5F\u8981\u4EF6\uFF0C\u7AD9\u5230\u67DC\u5B50\u524D\u9762\u653E":"\u041F\u043E\u0441\u0442\u0430\u043C\u0430\u0442\u0430\u043C \u0442\u043E\u0436\u0435 \u043D\u0443\u0436\u043D\u044B \u043F\u043E\u0441\u044B\u043B\u043A\u0438. \u0412\u0441\u0442\u0430\u043D\u044C\u0442\u0435 \u043F\u0435\u0440\u0435\u0434 \u043D\u0438\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0433\u0440\u0443\u0437\u0438\u0442\u044C.",\u8F66:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A",\u95E8:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0434\u0432\u0435\u0440\u0438",\u538B:"\u041F\u0440\u0435\u0441\u0441",\u5FEB:"\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435","\u53EB\u6765\u4E00\u8F86\u5927\u8F66\uFF01":"\u0415\u0434\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A!","\u5173\u95E8 8 \u79D2\uFF01":"\u0414\u0432\u0435\u0440\u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u044B \u043D\u0430 8 \u0441!","\u6253\u5305\u673A\uFF01":"\u041F\u0440\u0435\u0441\u0441!","\u52A0\u901F 15 \u79D2\uFF01":"\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u043D\u0430 15 \u0441!",\u6025:"\u0421\u0440\u043E\u0447\u043D\u043E",\u53EB:"\u0412\u044B\u0437\u043E\u0432","\u53D6\u4EF6\u4E2D\u2026":"\u0412\u044B\u0434\u0430\u0447\u0430\u2026"};var Ev={en:Su,ru:Bf},Hs="zh",kf=new Set;function zf(n){Hs=n==="en"||n==="ru"?n:"zh"}function _l(){return Hs}function wv(n,e){if(e.length===2)return n===1?e[0]:e[1];let t=Math.abs(n)%100,i=t%10;return t>10&&t<20?e[2]:i===1?e[0]:i>=2&&i<=4?e[1]:e[2]}function J(n,e){let t=n;if(Hs!=="zh"){let i=Ev[Hs][n];i===void 0&&kf.add(n);let r=i!=null?i:Hs==="ru"?Su[n]:void 0;r!==void 0&&(t=r)}return e?(t=t.replace(/\{(\w+)((?:\|[^|{}]*){2,3})\}/g,(i,r,s)=>r in e?wv(Number(e[r]),s.slice(1).split("|")):i),t.replace(/\{(\w+)\}/g,(i,r)=>r in e?String(e[r]):i)):t}function Hf(){return[...kf]}function Hi(){return _l()!=="zh"}function Tv(n,e,t,i,r){n.beginPath(),e.forEach(([s,o],a)=>a?n.lineTo(t+s*r,i+o*r):n.moveTo(t+s*r,i+o*r)),n.closePath()}function Vn(n,e,t,i,r,s,o=.08){Tv(n,e,t,i,r),n.fillStyle=s,n.fill(),o>0&&(n.lineJoin="round",n.lineWidth=Math.max(1,r*o),n.strokeStyle=s,n.stroke())}function Gs(n,e,t,i,r){n.fillStyle=r,n.beginPath(),n.arc(e,t,Math.max(.5,i),0,Math.PI*2),n.fill()}function Av(n,e,t,i,r,s){Vn(n,[[-.46,-.3],[.08,-.3],[.08,.18],[-.46,.18]],e,t,i,r),Vn(n,[[.14,-.12],[.3,-.12],[.46,.04],[.46,.18],[.14,.18]],e,t,i,r),Vn(n,[[.2,-.05],[.29,-.05],[.37,.04],[.2,.04]],e,t,i,s,0);for(let o of[-.26,.3])Gs(n,e+o*i,t+.24*i,.15*i,s),Gs(n,e+o*i,t+.24*i,.1*i,r)}function Rv(n,e,t,i,r,s){let o=.27*i,a=t-.14*i;n.beginPath(),n.moveTo(e-o,t+.4*i),n.lineTo(e-o,a),n.arc(e,a,o,Math.PI,0),n.lineTo(e+o,t+.4*i),n.closePath(),n.fillStyle=r,n.fill(),Gs(n,e+.13*i,t+.08*i,.07*i,s),Vn(n,[[-.42,.4],[.42,.4],[.42,.48],[-.42,.48]],e,t,i,r,.04)}function Cv(n,e,t,i,r,s){Vn(n,[[-.1,-.48],[.1,-.48],[.1,-.24],[.24,-.24],[0,0],[-.24,-.24],[-.1,-.24]],e,t,i,r),Vn(n,[[-.42,.1],[.42,.1],[.42,.44],[-.42,.44]],e,t,i,r),Vn(n,[[-.05,.1],[.05,.1],[.05,.44],[-.05,.44]],e,t,i,s,0)}function Pv(n,e,t,i,r){Vn(n,[[.12,-.48],[-.3,.06],[-.04,.06],[-.14,.48],[.3,-.08],[.04,-.08]],e,t,i,r,.1)}function Iv(n,e,t,i,r,s){let o=t+.07*i,a=.4*i;Vn(n,[[-.11,-.5],[.11,-.5],[.11,-.3],[-.11,-.3]],e,t,i,r,.06),Gs(n,e,o,a,r),Gs(n,e,o,a*.6,s),n.strokeStyle=r,n.lineCap="round",n.lineWidth=Math.max(1.5,i*.12),n.beginPath(),n.moveTo(e,o),n.lineTo(e,o-a*.5),n.moveTo(e,o),n.lineTo(e+a*.38,o+a*.12),n.stroke()}function bu(n,e,t,i,r,s=null,o=2){n.save(),n.beginPath();for(let a=0;a<10;a++){let c=-Math.PI/2+a*Math.PI/5,l=a%2?i*.46:i,u=e+Math.cos(c)*l,d=t+Math.sin(c)*l;a?n.lineTo(u,d):n.moveTo(u,d)}n.closePath(),r&&(n.fillStyle=r,n.fill()),s&&(n.lineJoin="round",n.lineWidth=o,n.strokeStyle=s,n.stroke()),n.restore()}function Lv(n,e,t,i,r){Vn(n,[[-.28,-.38],[.4,0],[-.28,.38]],e,t,i,r,.14)}var Dv={truck:Av,door:Rv,packer:Cv,bolt:Pv,clock:Iv,star:(n,e,t,i,r)=>bu(n,e,t,i*.52,r,r,Math.max(1,i*.08)),play:Lv};function Ur(n,e,t,i,r,s,o="#000000"){let a=Dv[e];a&&(n.save(),a(n,t,i,r,s,o),n.restore())}function yl(n){return!Hi()||typeof n!="string"||!n.startsWith("\u25B6")?null:n.slice(1).trimStart()}var Nv='"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC",sans-serif',yt="#2c241b",Ml="#fffaf1",Or="#e2d8c6",Vs="#8a7c69",Eu="#f08a24",Sl="#d64533",wu="#3a7d44",Gf="#ffe28a";function Tu(n,e=700){return`${typeof e=="number"?e>=600?"bold":"normal":e} ${Math.max(8,Math.round(n))}px ${Nv}`}function St(n,e,t,i,r,s,o,a,c=1){let l=Math.max(0,Math.min(s,i/2,r/2));n.beginPath(),n.moveTo(e+l,t),n.lineTo(e+i-l,t),n.arc(e+i-l,t+l,l,-Math.PI/2,0),n.lineTo(e+i,t+r-l),n.arc(e+i-l,t+r-l,l,0,Math.PI/2),n.lineTo(e+l,t+r),n.arc(e+l,t+r-l,l,Math.PI/2,Math.PI),n.lineTo(e,t+l),n.arc(e+l,t+l,l,Math.PI,Math.PI*1.5),n.closePath(),o&&(n.fillStyle=o,n.fill()),a&&(n.strokeStyle=a,n.lineWidth=c,n.stroke())}function Uv(n,e,t,i,r){n.fillStyle=r,n.beginPath(),n.arc(e,t,Math.max(.5,i),0,Math.PI*2),n.fill()}function Vf(n,e,t,i){Uv(n,e,t,i,"#f5b400"),n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.lineWidth=Math.max(1,i*.2),n.strokeStyle="#c98a00",n.stroke(),n.beginPath(),n.arc(e,t,i*.55,0,Math.PI*2),n.lineWidth=Math.max(1,i*.14),n.strokeStyle="rgba(255,240,180,0.95)",n.stroke()}function rt(n,e,t,i,r,s,o="center",a=700){n.font=Tu(r,a),n.textAlign=o,n.textBaseline="middle",n.fillStyle=s,n.fillText(e,t,i)}function Ws(n,e,t,i,r,s,o,a,c="center",l=900){n.font=Tu(r,l),n.textAlign=c,n.textBaseline="middle",n.lineJoin="round",n.lineWidth=a,n.strokeStyle=o,n.strokeText(e,t,i),n.fillStyle=s,n.fillText(e,t,i)}function cn(n,e,t,i=700){return n.font=Tu(t,i),n.measureText(e).width}function Gi(n,e,t,i,r=700){let s=cn(n,e,t,r);return s>i?t*i/s:t}var vl=.85,Wf=.35;function Xs(n,e,t,i,r,s,o,a=700){let c=vl+Wf,l=Math.min(r,r*s/(cn(n,e,r,a)+r*c)),u=t-(l*c+cn(n,e,l,a))/2;Ur(n,"play",u+l*vl/2,i,l*vl,o),rt(n,e,u+l*c,i,l,o,"left",a)}function Xf(n,e,t,i=700){return t*(vl+Wf)+cn(n,e,t,i)}function tn(n,e,t,i,r=400){var o;let s=[];for(let a of e.split(`
`)){let c=(o=a.match(/[\u2e80-\u9fff\uff00-\uffef]|[^\s\u2e80-\u9fff\uff00-\uffef]+|\s+/g))!=null?o:[],l="";for(let u of c){let d=l+u;l.trim()&&!/^\s+$/.test(u)&&cn(n,d,i,r)>t&&!"\uFF0C\u3002\uFF01\uFF1F\u3001\uFF1B\uFF1A\u201D\uFF09)".includes(u)?(s.push(l.trimEnd()),l=u):l=d}s.push(l.trimEnd())}return s}function Yf(n,e,t,i,r,s=yt){if(n.fillStyle=s,n.beginPath(),n.moveTo(e-i*.55,t-i*.22),n.lineTo(e-i*.25,t-i*.22),n.lineTo(e+i*.08,t-i*.5),n.lineTo(e+i*.08,t+i*.5),n.lineTo(e-i*.25,t+i*.22),n.lineTo(e-i*.55,t+i*.22),n.closePath(),n.fill(),n.strokeStyle=s,n.lineWidth=Math.max(1.5,i*.12),n.lineCap="round",r){n.beginPath(),n.moveTo(e+i*.25,t-i*.22),n.lineTo(e+i*.6,t+i*.22),n.moveTo(e+i*.6,t-i*.22),n.lineTo(e+i*.25,t+i*.22),n.stroke();return}n.beginPath(),n.arc(e+i*.1,t,i*.3,-Math.PI/4,Math.PI/4),n.stroke(),n.beginPath(),n.arc(e+i*.1,t,i*.55,-Math.PI/4,Math.PI/4),n.stroke()}function Ln(n,e,t){return e>=0&&t>=0&&e<n.cols&&t<n.rows}function bl(n,e,t){return Ln(n,e,t)?n.stacks[t*n.cols+e]:null}function El(n,e,t){return Ln(n,e,t)&&n.shelf[t*n.cols+e]===1}function Au(n,e,t){let i=bl(n,e,t);return i!==null&&i.length>=2}function Vi(n,e,t){if(!Ln(n,e,t))return!1;let i=t*n.cols+e;return n.shelf[i]===0&&n.stacks[i].length<2}function Si(n,e,t){return{cx:Math.min(n.cols-1,Math.max(0,Math.floor(e))),cz:Math.min(n.rows-1,Math.max(0,Math.floor(t)))}}function qf(n,e){return e>=n.rows-2}function Zf(n){return{x:(n.pad.x0+n.pad.x1)/2,z:(n.pad.z0+n.pad.z1)/2}}function $f(n,e,t){let i=t.pad;return e.x>=i.x0-.5&&e.x<=i.x1+.5&&e.z>=i.z0-.5&&e.z<=i.z1+.5}function Jf(n,e,t){return!Ln(n,e,t)||n.noLand[t*n.cols+e]===1}function nn(n){let e=0;for(let t of n.parcels.values())(t.state==="floor"||t.state==="flying")&&(e+=1);return e}function Ys(n){let e=new Array(n.colorCount).fill(0);for(let t of n.parcels.values())(t.state==="floor"||t.state==="flying")&&(e[t.color]+=1);return e}function bi(n){let e=new Map;for(let t of n.bays)t.phase!=="docked"||!t.truck||e.set(t.truck.color,(e.get(t.truck.color)||0)+t.truck.cap-t.truck.load);for(let t of[n.player,...n.helpers])for(let i of t.carry){let r=n.parcels.get(i).color;e.has(r)&&e.set(r,e.get(r)-1)}return e}function Fr(n){return new Set(n.bays.filter(e=>e.phase==="docked"&&e.truck).map(e=>e.truck.color))}var Cu=8,Tl=25,Kf=35,Ov=168,Ru={rush:{len:[10,13],weight:3},rain:{len:[16,22],weight:2},express:{len:[28,28],weight:2},jam:{len:[10,12],weight:2},wave:{len:[14,16],weight:2},vip:{len:[25,25],weight:2},helper:{len:[30,30],weight:2},spill:{len:[3,3],weight:1}},Fv=16,Bv={door:"\u95E8\u53E3\u5835\u8F66",window:"\u7A97\u53E3\u5361\u4F4F",belt:"\u4F20\u9001\u5E26\u5361\u4F4F"};function kv(n,e,t){let i=e.reduce((s,o)=>s+t(o),0),r=n()*i;for(let s of e)if(r-=t(s),r<=0)return s;return e[e.length-1]}function zv(n,e){let t=[...e];for(let i=t.length-1;i>0;i--){let r=Math.floor(n()*(i+1));[t[i],t[r]]=[t[r],t[i]]}return t}function jf(n,e,t,i){let r=e.pool.filter(c=>Ru[c]),s=Math.min(r.length,e.count),o=e.mustRush||e.boss?["rush"]:[];for(;o.length<s;){let c=r.filter(l=>!o.includes(l));o.push(kv(n,c,l=>Ru[l].weight))}let a=(Ov-Kf)/s;return zv(n,o).map((c,l)=>{let u=Ru[c],d=e.boss&&c==="rush",h=d?Fv:u.len[0]+n()*(u.len[1]-u.len[0]),g=Kf+a*l+n()*Math.max(0,a-h),x={type:c,at:g,len:h,warned:!1,started:!1,ended:!1,added:0,boss:d};return c==="jam"&&(x.entry=Math.floor(n()*t.length)),c==="wave"&&(x.color=Math.floor(n()*i)),x})}function Wi(n,e){return n.type==="rush"?n.boss?J("\u5927\u4FC3\u65E5"):J("\u5927\u4FC3\u9AD8\u5CF0"):n.type==="rain"?J("\u4E0B\u96E8"):n.type==="express"?J("\u6025\u5355\u8F66"):n.type==="jam"?J(Bv[e.entries[n.entry].kind]||"\u5165\u53E3\u5361\u4F4F"):n.type==="wave"?J("{n}\u680B\u96C6\u4E2D\u5230\u8D27",{n:n.color+1}):n.type==="vip"?J("VIP \u6025\u4EF6"):n.type==="helper"?J("\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9"):n.type==="spill"?J("\u732B\u6253\u7FFB\u4E86\u4E00\u5806"):J("\u4E8B\u4EF6")}function wl(n){return n.type==="rush"?J("\u5305\u88F9\u7FFB\u500D"):n.type==="rain"?J("\u8F66\u4F1A\u665A\u5230"):n.type==="express"?J("\u88C5\u6EE1\u5E26\u8D70\u5730\u4E0A\u540C\u8272 8 \u4EF6\uFF0C\u6CA1\u88C5\u6EE1\u9000\u56DE 4 \u4EF6"):n.type==="jam"?J("\u5148\u505C\u4E00\u4F1A\u513F\uFF0C\u7136\u540E\u4E00\u53E3\u6C14\u6D8C\u8FDB\u6765"):n.type==="wave"?J("\u5927\u90E8\u5206\u5305\u88F9\u662F\u8FD9\u4E00\u680B\u7684"):n.type==="vip"?J("\u53D1\u91D1\u5149\u7684\u90A3\u4EF6 25 \u79D2\u5185\u9001\u4E0A\u8F66\uFF1A40 \u91D1\u5E01\uFF0C\u518D\u6E05\u6389\u5730\u4E0A 6 \u4EF6"):n.type==="helper"?J("30 \u79D2\u5185\u591A\u4E00\u4E2A\u4EBA\u5E2E\u4F60\u642C"):n.type==="spill"?J("\u6700\u9AD8\u7684\u90A3\u5806\u5305\u88F9\u584C\u4E86\uFF0C\u644A\u6210\u4E00\u7247"):""}function Qf(n){return n.type==="rush"?J("\u5305\u88F9\u7FFB\u500D"):n.type==="rain"?J("\u8F66\u665A\u5230"):n.type==="express"?J("\u88C5\u6EE1\u6709\u5956"):n.type==="jam"?J("\u4E4B\u540E\u4E00\u4E0B\u6D8C\u8FDB\u6765"):n.type==="wave"?J("\u591A\u662F\u8FD9\u4E00\u680B"):n.type==="vip"?J("\u9650\u65F6\u9001\u5230\u6709\u5927\u5956"):n.type==="helper"?J("\u591A\u4E00\u4E2A\u5E2E\u624B"):n.type==="spill"?J("\u6709\u4E00\u5806\u8981\u584C"):""}function ep(n){for(let e of n.events){if(!e.started||e.ended||e.type==="spill")continue;let t=e.type==="express"?Hv(n):e.at+e.len-n.t;if(t!==null)return{phase:"active",e,title:Wi(e,n),detail:wl(e),short:Qf(e),seconds:Math.max(0,Math.ceil(t))}}for(let e of n.events)if(!(e.started||n.t<e.at-Cu))return{phase:"soon",e,title:Wi(e,n),detail:wl(e),short:Qf(e),seconds:Math.max(0,Math.ceil(e.at-n.t))};return null}function Hv(n){let e=n.bays.find(t=>t.truck&&t.truck.express&&t.phase==="docked");return e?e.truck.waitLeft:n.bays.some(t=>t.pendingExpress)?Tl:null}var Ei=5,Gv=["rush","rain","express","jam","wave","vip","helper","spill"],Pu=[{name:"\u8001\u5C0F\u533A",layouts:["\u6B63\u95E8\u6D8C\u5165","\u4E24\u6247\u95E8","\u4E24\u6761\u4F20\u9001\u5E26"],events:["rush","rain","express","vip"],ramp:[-.05,0,.04,.08,.1],counts:[1,2,2,2,3],colors:[4,4,4,5,5],news:[[],["\u4E0B\u96E8\u3001\u5929\u6C14"],["\u6025\u5355\u8F66\u3001VIP \u6025\u4EF6"],["\u7B2C 5 \u680B"],["\u5927\u4FC3\u65E5\u5927\u5173"]]},{name:"\u65B0\u697C\u76D8",layouts:["\u4FA7\u9762\u5FEB\u9012\u67DC","\u4E2D\u95F4\u5FEB\u9012\u67DC","\u540E\u5C4B\u4ED3\u5E93"],events:["rush","rain","express","jam","vip","helper","spill"],ramp:[.05,.08,.11,.14,.16],counts:[2,2,2,3,3],colors:[5,5,5,5,5],news:[["\u5FEB\u9012\u67DC\uFF08\u7AD9\u91CC\u7684\u88C5\u8D27\u70B9\uFF09"],["\u5165\u53E3\u5361\u4F4F\u3001\u4E34\u65F6\u5DE5\u6765\u5E2E\u5FD9"],["\u732B\u6253\u7FFB\u4E00\u5806\u3001\u9AD8\u6E29\u5929"],["\u4E00\u5929 3 \u4E2A\u4E8B\u4EF6"],["\u5927\u4FC3\u65E5\u5927\u5173"]]},{name:"\u5546\u4E1A\u8857",layouts:["\u4E2D\u95F4\u540A\u8F68","\u4E24\u6761\u4F20\u9001\u5E26","\u540E\u5C4B\u4ED3\u5E93","\u4FA7\u9762\u5FEB\u9012\u67DC"],events:Gv,ramp:[.1,.13,.16,.19,.21],counts:[2,3,3,3,4],colors:[5,5,5,5,5],news:[["\u4E2D\u95F4\u540A\u8F68\u3001\u4E0B\u96EA\u5929"],["\u67D0\u680B\u96C6\u4E2D\u5230\u8D27"],[],[],["\u5927\u4FC3\u65E5\u5927\u5173"]]}];function Xi(n){let e=Math.max(1,Math.floor(n))-1,t=Math.min(Pu.length-1,Math.floor(e/Ei)),i=Math.max(0,e-Pu.length*Ei+1),r=i>0?Ei:e%Ei+1,s=Pu[t],o=r-1;return{index:t,name:s.name,inChapter:r,boss:r===Ei,extra:i,layouts:s.layouts,events:s.events,ramp:s.ramp[o]+.02*i,count:s.counts[o],colors:s.colors[o],news:i>0?[]:s.news[o]}}function qs(n){let e=Xi(n);return e.extra>0?J("{name} \u52A0\u73ED\u7B2C {n} \u5929",{name:J(e.name),n:e.extra}):`${J(e.name)} ${e.inChapter}/${Ei}${e.boss?J(" \u5927\u4FC3\u65E5"):""}`}var ai=32,Br=26,Lu=30,Yi=10,Du=6;function tp(n){let e=n.capsule,t=e?e.y+(e.h-ai)/2:n.safeTop+8,i=e?e.x-8:n.width-Yi,r=Math.max(t+ai,e?e.y+e.h:0)+Du,s=r+Br+8;return{row1:t,row2:r,badge:s,bottom:r+Br+4,height:s+Lu+4,right:i}}function Iu(n,e,t,i,r,s="rgba(255,250,241,0.94)",o=Or){St(n,e+.5,t+.5,i-1,r-1,12,s,o,1)}function np(n){if(n.over)return null;let e=n.t<n.effects.closedUntil?Math.ceil(n.effects.closedUntil-n.t):0,t=ep(n),i=t&&t.phase==="active"?t:e?{phase:"doors",title:J("\u5173\u95E8\u4E2D"),seconds:e,short:""}:t;return i?{phase:i.phase,text:i.phase==="soon"?J("{n} \u79D2\u540E\uFF1A{title}\uFF08{short}\uFF09",{n:i.seconds,title:i.title,short:i.short}):J("{title} \xB7 \u8FD8\u5269 {n} \u79D2",{title:i.title,n:i.seconds})}:null}function ip(n,e){let t=tp(n),i=e.layer(n.width,t.height,10),r="",s={x:0,y:0,w:0,h:0},o={x:0,y:0,w:0,h:0},a=0,c=!1;function l(){i.dispose(),t=tp(n),i=e.layer(n.width,t.height,10),i.at(0,0),i.show(c),r=""}function u(d,h,f,g){let x=Math.max(0,Math.ceil(h.duration-h.t)),m=`${Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`,p=Xi(h.day),y=h.weather&&h.weather.id!=="sunny"?` ${J(h.weather.name)}`:"",A=`${p.extra>0?J("{name}+{n}",{name:J(p.name),n:p.extra}):J("{name}{a}/{b}",{name:J(p.name),a:p.inChapter,b:Ei})}${y} \xB7 ${m}`,E=36;o={x:t.right-E,y:t.row1,w:E,h:ai},Iu(d,o.x,o.y,o.w,o.h),Yf(d,o.x+E/2,t.row1+ai/2,15,f);let w=String(h.coins),v=7,_=cn(d,w,15,800),b=v*2+5+_,D=Math.max(56,b+20);s={x:o.x-Du-D,y:t.row1,w:D,h:ai},Iu(d,s.x,s.y,s.w,s.h,g?"#ffe28a":void 0,g?"#e5c255":void 0);let I=s.x+(D-b)/2;Vf(d,I+v,t.row1+ai/2,v),rt(d,w,I+v*2+5,t.row1+ai/2+1,15,yt,"left",800);let L=Math.min(s.x-Du-Yi,cn(d,A,15,700)+20);Iu(d,Yi,t.row1,L,ai),rt(d,A,Yi+L/2,t.row1+ai/2+1,Gi(d,A,15,L-14,700),yt,"center",700);let F=nn(h),z=Math.min(1,F/h.storageCap),C=n.width-Yi*2,B=z>.85;if(St(d,Yi+.5,t.row2+.5,C-1,Br-1,12,"rgba(255,250,241,0.94)",B?Sl:Or,B?2:1),z>0){let V=Math.max(Br,z*(C-4));St(d,Yi+2,t.row2+2,V,Br-4,10,z>.8?Sl:z>.6?"#f0a020":wu)}Ws(d,J("\u4ED3\u5E93 {n}/{cap}",{n:F,cap:h.storageCap}),n.width/2,t.row2+Br/2+1,14,"#ffffff",yt,3,"center",800);let X=np(h);if(X){let V=Gi(d,X.text,14,n.width-40,700),re=Math.min(n.width-20,cn(d,X.text,V,700)+24),Q=(n.width-re)/2,te=X.phase==="soon"?"#ffe28a":X.phase==="doors"?wu:Sl,Y=X.phase==="soon"?"#5a4300":"#ffffff";St(d,Q,t.badge,re,Lu,12,te,X.phase==="soon"?"#e5c255":null,1),rt(d,X.text,n.width/2,t.badge+Lu/2+1,V,Y,"center",700)}}return i.at(0,0),{update(d,h,f){let g=f<a,x=Math.max(0,Math.ceil(d.duration-d.t)),m=np(d),p=[d.day,d.weather&&d.weather.id,x,nn(d),d.storageCap,d.coins,h,g,m?`${m.phase}|${m.text}`:""].join("|");p!==r&&(r=p,i.redraw(y=>u(y,d,h,g)))},coinsTarget:()=>({x:s.x+s.w/2,y:s.y+s.h/2}),bumpCoins(d){a=d+350},muteRect:()=>o,layout:()=>t,show(d){c=d,i.show(d)},isShown:()=>i.visible,rebuild:l}}var Vv=900,Wv=900,rp=8,sp=24,Zs=56;function op(n,e){let t=n.safeTop+90,i=Math.min(n.width-32,380),r=e.layer(i,76,40),s="",o=0,a=0,c=40;function l(ae,fe=2200){let Ae=n.now();ae!==s&&(s=ae,r.redraw((Se,ge)=>{let Be=tn(Se,ae,ge-28,15,600).slice(0,2);c=16+Be.length*22;let Te=Math.min(ge,Math.max(...Be.map(He=>cn(Se,He,15,600)))+28);St(Se,(ge-Te)/2,0,Te,c,12,"rgba(44,36,27,0.9)"),Be.forEach((He,Je)=>rt(Se,He,ge/2,19+Je*22,15,"#ffffff","center",600))})),Ae>a&&(o=Ae),a=Ae+fe}let u=e.layer(320,60,30),d="",h=60;function f(ae,fe){if(!ae||!fe){u.show(!1),d="";return}ae!==d&&(d=ae,u.redraw((Se,ge,Be)=>{let Te=Math.min(ge-8,cn(Se,ae,15,700)+22);h=Te/2;let He=(ge-Te)/2;St(Se,He,2,Te,Be-14,12,Ml,yt,2),Se.fillStyle=yt,Se.beginPath(),Se.moveTo(ge/2-8,Be-13),Se.lineTo(ge/2+8,Be-13),Se.lineTo(ge/2,Be-4),Se.closePath(),Se.fill(),rt(Se,ae,ge/2,2+(Be-14)/2+1,15,yt,"center",700)}));let Ae=Math.min(Math.max(fe.x,h+6),n.width-h-6);u.at(Ae-160,fe.y-60),u.show(!0)}let g=[],x=0;for(let ae=0;ae<rp;ae++)g.push({layer:e.layer(240,44,35),t0:-1e9,x:0,y:0});function m(ae,fe,Ae=""){if(!fe)return;let Se=g[x];x=(x+1)%rp;let ge=Ae==="big"?24:Ae==="bad"?16:20,Be=Ae==="big"?"#ffe28a":Ae==="bad"?"#ffd0c8":"#ffffff";Se.layer.redraw((Te,He,Je)=>Ws(Te,ae,He/2,Je/2,ge,Be,yt,4,"center",900)),Se.t0=n.now(),Se.x=fe.x,Se.y=fe.y-34}let p=e.layer(Math.min(n.width,420),80,45),y=-1e9;function A(ae,fe){p.redraw((Ae,Se,ge)=>{let Be=Math.min(38,(Se-30)/Math.max(1,cn(Ae,ae,38,900))*38);rt(Ae,ae,Se/2,ge/2+5,Be,yt,"center",900),Ws(Ae,ae,Se/2,ge/2,Be,fe,"#ffffff",7,"center",900)}),y=n.now()}let E=new ni(7,20),w=new ot({color:"#f5b400",transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),v=[];for(let ae=0;ae<sp;ae++){let fe=new Ne(E,w);fe.renderOrder=50,fe.visible=!1,fe.frustumCulled=!1,e.scene.add(fe),v.push({mesh:fe,t0:-1e9,from:{x:0,y:0},to:{x:0,y:0}})}let _=0;function b(ae,fe,Ae,Se){if(!ae)return;let ge=n.now();for(let Be=0;Be<fe;Be++){let Te=v[_];_=(_+1)%sp,Te.t0=ge+30+Be*45,Te.from={x:ae.x+(Math.random()-.5)*30,y:ae.y+(Math.random()-.5)*20},Te.to=Ae,Te.done=Be===fe-1?Se:void 0}}let D=e.colorQuad("#ffffff",60),I=-1e9,L="#ffffff",F=0;function z(ae,fe){I=n.now(),L=ae,F=fe}let C=e.imageQuad((ae,fe,Ae)=>{let Se=Math.hypot(fe,Ae)/2,ge=ae.createRadialGradient(fe/2,Ae/2,Se*.55,fe/2,Ae/2,Se);ge.addColorStop(0,"rgba(214,69,51,0)"),ge.addColorStop(1,"rgba(214,69,51,0.85)"),ae.fillStyle=ge,ae.fillRect(0,0,fe,Ae)},5);function B(ae,fe){let Ae=.6+.4*Math.sin(fe*(6+ae*8));C.setOpacity(ae*Ae)}let X=e.layer(300,52,25),V="",re=null,Q=240;function te(ae,fe){if(!ae){X.show(!1),re=null;return}ae!==V&&(V=ae,X.redraw((Se,ge)=>{let Be=yl(ae),Te=Math.min(ge-4,(Be!==null?Xf(Se,Be,16,900):cn(Se,ae,16,900))+34);Q=Te;let He=(ge-Te)/2;St(Se,He,6,Te,40,20,yt),St(Se,He,2,Te,40,20,Gf,yt,2),Be!==null?Xs(Se,Be,ge/2,23,16,Te-30,yt,900):rt(Se,ae,ge/2,23,16,yt,"center",900)}));let Ae=t+44+Math.sin(fe/1e3*Math.PI*2)*3;X.at((n.width-300)/2,Ae),X.show(!0),re={x:(n.width-Q)/2-6,y:Ae-4,w:Q+12,h:56}}let Y=new ot({color:"#2c241b",transparent:!0,opacity:.25,depthTest:!1,depthWrite:!1,toneMapped:!1}),ne=new ot({color:"#ffffff",transparent:!0,opacity:.18,depthTest:!1,depthWrite:!1,toneMapped:!1}),ee=new ot({color:"#2b4c7e",transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,toneMapped:!1}),O=new Ne(new ni(Zs,40),ne),se=new Ne(new Bn(Zs-2,Zs,48),Y),oe=new Ne(new ni(22,32),ee);for(let[ae,fe]of[[O,20],[se,21],[oe,22]])ae.renderOrder=fe,ae.visible=!1,ae.frustumCulled=!1,e.scene.add(ae);function ve(ae){let fe=!!ae;if(O.visible=se.visible=oe.visible=fe,!ae)return;O.position.set(ae.ox,-ae.oy,0),se.position.set(ae.ox,-ae.oy,0);let Ae=Math.hypot(ae.dx,ae.dy),Se=Ae>Zs?Zs/Ae:1;oe.position.set(ae.ox+ae.dx*Se,-(ae.oy+ae.dy*Se),0)}function ue(ae){let fe=Math.min(1,(ae-o)/200),Ae=Math.min(1,Math.max(0,(a-ae)/200)),Se=s?Math.min(fe,Ae):0;r.show(Se>.01),r.setOpacity(Se),r.at((n.width-i)/2,t),ae>a+50&&(s="");for(let Te of g){let He=(ae-Te.t0)/Vv;if(He<0||He>1){Te.layer.show(!1);continue}let Je=He<.15?He/.15:1-(He-.15)/.85;Te.layer.show(!0),Te.layer.setOpacity(Je),Te.layer.center(Te.x,Te.y+6-52*(1-(1-He)*(1-He)))}let ge=(ae-y)/Wv;if(ge>=0&&ge<=1){let Te=ge<.18?.6+.5499999999999999*(ge/.18):ge<.3?1.15-.15*((ge-.18)/.12):1,He=ge<.18?ge/.18:ge<.8?1:1-(ge-.8)/.2,Je=ge<.8?0:(ge-.8)/.2*30;p.show(!0),p.setScale(Te),p.setOpacity(He),p.center(n.width/2,n.height*.4-Je)}else p.show(!1);for(let Te of v){let He=(ae-Te.t0)/550;if(He<0||He>1){if(Te.mesh.visible&&He>1){Te.mesh.visible=!1;let xt=Te.done;Te.done=void 0,xt==null||xt()}continue}let Je=He<.3?-.08*Math.sin(He/.3*Math.PI):((He-.3)/.7)**1.6;Te.mesh.visible=!0,Te.mesh.position.set(Te.from.x+(Te.to.x-Te.from.x)*Je,-(Te.from.y+(Te.to.y-Te.from.y)*Je),0);let Gt=1-.4*He;Te.mesh.scale.set(Gt,Gt,1)}let Be=(ae-I)/350;D.set(L,Be>=0&&Be<1?F*(1-Be):0)}function Re(){for(let ae of g)ae.t0=-1e9;y=-1e9,a=0,f(null)}return{toast:l,hint:f,floatText:m,coinsFly:b,flash:z,bigWord:A,vignette:B,rescue:te,rescueRect:()=>re,joystick:ve,update:ue,clear:Re,setTop(ae){t=ae}}}var Al=18,Xv=360,Yv=220,ap={light:{bg:Ml,ink:yt,sub:Vs,body:"#6d5f4e"},dark:{bg:"#26211b",ink:"#ffffff",sub:"#cfc4b3",body:"#cfc4b3"}};function lp(n,e){let t=e.layer(n.width,n.height,70);t.at(0,0);let i=e.colorQuad("#2c241b",69),r=null,s=[],o=-1,a=null,c=-1e9;function l(x,m,p){var y,A,E;switch(m.t){case"title":return((y=m.size)!=null?y:28)+14;case"sub":return tn(x,m.text,p,14,400).length*21+8;case"para":{let w=(A=m.size)!=null?A:15;return tn(x,m.text,p-(m.bg?16:0),w,(E=m.weight)!=null?E:400).length*Math.round(w*1.6)+(m.bg?12:0)+10}case"stars":return 44;case"reasons":return m.items.reduce((w,v)=>w+u(x,v,p)+6,4);case"button":return m.style==="link"?40:58;case"upg":return 10+Math.max(64,30+tn(x,m.desc,p-28,14,400).length*20);case"shop":return 6+Math.max(56,34+tn(x,m.desc,p-20-90,13,400).length*18);case"count":return 72;case"image":return m.h;case"gap":return m.h}return 0}function u(x,m,p){let y=tn(x,m.text,p-20,16,700).length*22,A=m.tip?tn(x,m.tip,p-20,13,400).length*19+2:0;return y+A+16}function d(x,m,p,y,A,E,w,v,_,b){let D=_?p+2:p,I=yl(E);if(w==="link"){let C=b?"#cfc4b3":Vs;I!==null?Xs(x,I,m+y/2,D+A/2,14,y-20,C,600):rt(x,E,m+y/2,D+A/2,14,C,"center",600);return}let L=w==="primary",F=v?b?"#5d5348":"#e2d8c6":L?Eu:"#ffffff",z=v?"#a89c8a":L?"#ffffff":yt;St(x,m,D,y,A,14,F,L||v?null:Or,1),I!==null?Xs(x,I,m+y/2,D+A/2+1,17,y-20,z,700):rt(x,E,m+y/2,D+A/2+1,Gi(x,E,17,y-20,700),z,"center",700)}function h(x){if(!r)return;let m=!!r.dark,p=m?ap.dark:ap.light,y=Math.min(Xv,n.width-40),A=y-Al*2,E=r.blocks.map(L=>l(x,L,A)),w=E.reduce((L,F)=>L+F,0)+Al*2,v=n.height-n.safeTop-n.safeBottom-40,_=Math.min(1,v/w),b=(n.width-y*_)/2,D=Math.max(n.safeTop+20,(n.height-w*_)/2);s=[],x.save(),x.translate(b,D),x.scale(_,_),r.full?(x.restore(),x.fillStyle=r.full,x.fillRect(0,0,n.width,n.height),x.save(),x.translate(b,D),x.scale(_,_)):(St(x,0,6,y,w,18,"rgba(0,0,0,0.12)"),St(x,0,0,y,w,18,p.bg,m?"#8a7c69":null,2));let I=Al;r.blocks.forEach((L,F)=>{var re,Q,te,Y,ne;let z=E[F],C=Al,B=A,X=L.t==="button"?L.text:L.t==="upg"||L.t==="shop"?L.name:L.t,V=(ee,O)=>s.push({r:{x:b+ee.x*_,y:D+ee.y*_,w:ee.w*_,h:ee.h*_},on:O,idx:F,label:X});switch(L.t){case"title":rt(x,L.text,y/2,I+z/2,Gi(x,L.text,(re=L.size)!=null?re:28,B,800),(Q=L.color)!=null?Q:p.ink,"center",800);break;case"sub":tn(x,L.text,B,14,400).forEach((ee,O)=>rt(x,ee,y/2,I+10+O*21,14,p.sub,"center",400));break;case"para":{let ee=(te=L.size)!=null?te:15,O=Math.round(ee*1.6),se=tn(x,L.text,B-(L.bg?16:0),ee,(Y=L.weight)!=null?Y:400);L.bg&&St(x,C,I+2,B,se.length*O+12,10,L.bg),se.forEach((oe,ve)=>{var ue,Re;return rt(x,oe,y/2,I+(L.bg?8:2)+O/2+ve*O,ee,(ue=L.color)!=null?ue:p.ink,"center",(Re=L.weight)!=null?Re:400)});break}case"stars":{let ee=Math.max(0,Math.min(3,L.n));for(let O=0;O<3;O++){let se=y/2+(O-1)*44;Hi()?bu(x,se,I+22,16,O<ee?"#f5a300":null,"#f5a300",2.5):rt(x,O<ee?"\u2605":"\u2606",se,I+22,34,"#f5a300","center",400)}break}case"reasons":{let ee=I+2;for(let O of L.items){let se=u(x,O,B);St(x,C,ee,B,se,12,"#fbe9e5");let oe=ee+8;for(let ve of tn(x,O.text,B-20,16,700))rt(x,ve,C+10,oe+11,16,yt,"left",700),oe+=22;if(O.tip){oe+=2;for(let ve of tn(x,O.tip,B-20,13,400))rt(x,ve,C+10,oe+9,13,"#6d5f4e","left",400),oe+=19}ee+=se+6}break}case"button":{let ee=L.style==="link"?36:48,O=I+(L.style==="link"?2:10);d(x,C,O,B,ee,L.text,(ne=L.style)!=null?ne:"plain",!!L.disabled,o===F,m),L.on&&!L.disabled&&V({x:C,y:O,w:B,h:ee},L.on);break}case"upg":{let ee=z-10,O=I+10+(o===F?2:0);St(x,C,O,B,ee,14,"#ffffff",Or,1),rt(x,L.name,C+14,O+20,18,yt,"left",700),rt(x,L.lv,C+B-14,O+20,13,Vs,"right",700),tn(x,L.desc,B-28,14,400).forEach((se,oe)=>rt(x,se,C+14,O+42+oe*20,14,"#6d5f4e","left",400)),V({x:C,y:I+10,w:B,h:ee},L.on);break}case"shop":{let ee=z-6;St(x,C,I+3,B,ee,12,"#f4ecdf");let O=B-20-90;rt(x,L.name,C+10,I+3+18,16,yt,"left",700),rt(x,L.lv,C+10+O,I+3+18,13,Vs,"right",700),tn(x,L.desc,O,13,400).forEach((ve,ue)=>rt(x,ve,C+10,I+3+38+ue*18,13,"#6d5f4e","left",400));let se=C+B-88,oe=I+3+(ee-40)/2+(o===F?2:0);St(x,se,oe,78,40,12,L.can?Eu:"#e2d8c6"),rt(x,L.price,se+39,oe+21,Gi(x,L.price,15,70,700),L.can?"#ffffff":"#a89c8a","center",700),L.can&&V({x:se-6,y:oe-6,w:90,h:52},L.on);break}case"count":rt(x,L.text,y/2,I+36,54,"#ffd23f","center",800);break;case"image":L.draw(x,C,I,B);break;case"gap":break}I+=z}),x.restore()}function f(){t.redraw(x=>h(x))}function g(x,m){for(let p=s.length-1;p>=0;p--){let y=s[p];if(x>=y.r.x&&x<=y.r.x+y.r.w&&m>=y.r.y&&m<=y.r.y+y.r.h)return y}return null}return{open(x){let m=!r;r=x,o=-1,a=null,m&&(c=n.now()),f(),t.show(!0)},close(){r=null,s=[],o=-1,a=null,t.show(!1),i.set("#2c241b",0)},get isOpen(){return r!==null},pointer(x){if(!r)return!1;if(x.type==="down"){let y=g(x.x,x.y),A=o;return a=y?x.id:null,o=y?y.idx:-1,o!==A&&f(),!0}if(x.id!==a||x.type==="move")return!0;let m=g(x.x,x.y),p=o;return a=null,o=-1,x.type==="up"&&m&&m.idx===p?(m.on(),r&&o===-1&&f()):r&&f(),!0},update(x){var y;if(!r)return;let m=Math.min(1,(x-c)/Yv),p=1-(1-m)*(1-m);t.setOpacity(p),t.setScale(.97+.03*p),t.center(n.width/2,n.height/2+14*(1-p)),i.set("#2c241b",r.full?0:((y=r.dim)!=null?y:.35)*p)},buttons(){return s.map(x=>({label:x.label,r:tt({},x.r)}))},resize(){t.dispose(),t=e.layer(n.width,n.height,70),t.at(0,0),r&&(f(),t.show(!0))}}}function cp(n,e,t){var l;let i={x:0,z:0,touched:!1},r=null,s=new Set;function o(){r=null,s.clear(),i.x=0,i.z=0}function a(u){if(t.firstTouch(),t.busy()){o();return}if(!(u.type==="down"&&t.tapUi(u.x,u.y))){if(e.isOpen){r&&u.id===r.id&&o(),e.pointer(u);return}if(u.type==="down"){r={id:u.id,ox:u.x,oy:u.y,dx:0,dy:0},i.x=0,i.z=0,i.touched=!0;return}if(!(!r||u.id!==r.id)){if(u.type==="move"){r.dx=u.x-r.ox,r.dy=u.y-r.oy;let d=Math.hypot(r.dx,r.dy),h=Math.min(1,d/16);i.x=d>4?r.dx/d*h:0,i.z=d>4?r.dy/d*h:0;return}o()}}}n.onPointer(a),n.onHide(o);let c={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};return(l=n.onKey)==null||l.call(n,(u,d)=>{if(!c[u]||(d?e.isOpen||s.add(u):s.delete(u),e.isOpen))return;i.touched=!0;let h=0,f=0;for(let x of s)h+=c[x][0],f+=c[x][1];let g=Math.hypot(h,f)||1;i.x=h/g,i.z=f/g}),{move:i,joy:()=>r?{ox:r.ox,oy:r.oy,dx:r.dx,dy:r.dy}:null,release:o}}var qv="\u7BB1\u5C71\u544A\u6025",Zv="Box Flood";function $s(){return _l()==="zh"?qv:Zv}var Rl="kg2-",up=["\u62B5\u5236\u4E0D\u826F\u6E38\u620F\uFF0C\u62D2\u7EDD\u76D7\u7248\u6E38\u620F\u3002","\u6CE8\u610F\u81EA\u6211\u4FDD\u62A4\uFF0C\u8C28\u9632\u53D7\u9A97\u4E0A\u5F53\u3002","\u9002\u5EA6\u6E38\u620F\u76CA\u8111\uFF0C\u6C89\u8FF7\u6E38\u620F\u4F24\u8EAB\u3002","\u5408\u7406\u5B89\u6392\u65F6\u95F4\uFF0C\u4EAB\u53D7\u5065\u5EB7\u751F\u6D3B\u3002"];function hp(n){return["1. \u672C\u6E38\u620F\u662F\u4E00\u6B3E\u4F11\u95F2\u5C0F\u6E38\u620F\uFF0C\u9002\u7528\u4E8E\u5E74\u6EE1 8 \u5468\u5C81\u53CA\u4EE5\u4E0A\u7684\u7528\u6237\uFF0C\u5EFA\u8BAE\u672A\u6210\u5E74\u4EBA\u5728\u5BB6\u957F\u76D1\u62A4\u4E0B\u4F7F\u7528\u6E38\u620F\u4EA7\u54C1\u3002","2. \u672C\u6E38\u620F\u4EE5\u5C0F\u533A\u5FEB\u9012\u9A7F\u7AD9\u4E3A\u80CC\u666F\uFF0C\u73A9\u6CD5\u662F\u5728\u4ED3\u5E93\u5806\u6EE1\u524D\u628A\u5305\u88F9\u6309\u697C\u53F7\u9001\u4E0A\u5BF9\u5E94\u7684\u8F66\uFF1B\u6CA1\u6709\u57FA\u4E8E\u771F\u5B9E\u5386\u53F2\u548C\u73B0\u5B9E\u4E8B\u4EF6\u7684\u6539\u7F16\u5185\u5BB9\uFF0C\u6CA1\u6709\u66B4\u529B\u3001\u6050\u6016\u5185\u5BB9\uFF0C\u6CA1\u6709\u804A\u5929\u548C\u964C\u751F\u4EBA\u793E\u4EA4\u529F\u80FD\u3002","3. \u672C\u6E38\u620F\u4E3A\u5355\u673A\u6E38\u620F\uFF0C\u65E0\u9700\u6CE8\u518C\u8D26\u53F7\uFF0C\u4E0D\u6536\u96C6\u4E2A\u4EBA\u4FE1\u606F\u3002\u6E38\u620F\u91CC\u7684\u91D1\u5E01\u53EA\u80FD\u9760\u73A9\u6E38\u620F\u83B7\u5F97\u3001\u53EA\u80FD\u5728\u6E38\u620F\u91CC\u4E70\u5347\u7EA7\uFF0C\u4E0D\u80FD\u5145\u503C\uFF0C\u6CA1\u6709\u4EFB\u4F55\u4ED8\u8D39\u5185\u5BB9\u3002"+(n?"\u6551\u573A\u3001\u590D\u6D3B\u3001\u6536\u5165\u7FFB\u500D\u53EF\u4EE5\u9009\u62E9\u89C2\u770B\u6FC0\u52B1\u89C6\u9891\u83B7\u5F97\uFF0C\u4E0D\u770B\u4E5F\u80FD\u6B63\u5E38\u6E38\u620F\u3002":"\u6551\u573A\u3001\u590D\u6D3B\u514D\u8D39\u4F7F\u7528\uFF0C\u6CA1\u6709\u5E7F\u544A\u3002")+"\u8BF7\u5BB6\u957F\u5E2E\u52A9\u672A\u6210\u5E74\u4EBA\u5408\u7406\u5B89\u6392\u6E38\u620F\u65F6\u95F4\u3002","4. \u6E38\u620F\u9700\u8981\u770B\u6E05\u697C\u53F7\u3001\u5B89\u6392\u8DD1\u52A8\u8DEF\u7EBF\uFF0C\u53EF\u4EE5\u953B\u70BC\u89C2\u5BDF\u3001\u53CD\u5E94\u548C\u89C4\u5212\u80FD\u529B\u3002"]}var fp=[[1,0],[-1,0],[0,1],[0,-1]],dp=-2;function $v(n,e,t,i=!1){let r=e.cz*n.cols+e.cx,s=new Int16Array(n.cols*n.rows).fill(dp);s[r]=-1;let o=[r];for(let a=0;a<o.length;a++){let c=o[a];if(t.has(c))return Kv(s,c);let l=c%n.cols,u=(c-l)/n.cols;for(let[d,h]of fp){let f=l+d,g=u+h;if(!Ln(n,f,g))continue;let x=g*n.cols+f;s[x]!==dp||!Jv(n,f,g,i)||(s[x]=c,o.push(x))}}return null}function Jv(n,e,t,i){return i?!El(n,e,t):Vi(n,e,t)}function Kv(n,e){let t=[];for(let i=e;i!==-1;i=n[i])t.push(i);return t.reverse()}function Cl(n,e){let t=new Uint8Array(n.cols*n.rows),{cx:i,cz:r}=Si(n,e.x,e.z),s=r*n.cols+i;t[s]=1;let o=[s];for(let a=0;a<o.length;a++){let c=o[a],l=c%n.cols,u=(c-l)/n.cols;for(let[d,h]of fp){let f=l+d,g=u+h;if(!Vi(n,f,g))continue;let x=g*n.cols+f;t[x]||(t[x]=1,o.push(x))}}return t}function Nu(n,e){let t=Cl(n,e),i=e.radius+.5,r=Math.ceil(i),s=new Uint8Array(n.cols*n.rows);for(let o=0;o<t.length;o++){if(!t[o])continue;let a=o%n.cols,c=(o-a)/n.cols;for(let l=-r;l<=r;l++)for(let u=-r;u<=r;u++){let d=a+u,h=c+l;Ln(n,d,h)&&Math.hypot(u,l)<=i&&(s[h*n.cols+d]=1)}}return s}function pp(n,e){let t=Cl(n,e);for(let i=n.rows-1;i>=0&&qf(n,i);i--)for(let r=0;r<n.cols;r++)if(t[i*n.cols+r])return!1;return!0}function Pl(n,e,t,i=.25){let r=new Map,s=e.radius+.5-i;for(let o of t){let a=o%n.cols+.5,c=Math.floor(o/n.cols)+.5;for(let l=Math.floor(c-s);l<=Math.floor(c+s);l++)for(let u=Math.floor(a-s);u<=Math.floor(a+s);u++)Vi(n,u,l)&&Math.hypot(u+.5-a,l+.5-c)<=s&&r.set(l*n.cols+u,{x:u+.5,z:l+.5})}return r}function Js(n){let e=bi(n),t=[];return n.stacks.forEach((i,r)=>{i.some(s=>(e.get(n.parcels.get(s).color)||0)>0)&&t.push(r)}),t}function Ks(n,e){let t=new Map,i=new Set(e.carry.map(r=>n.parcels.get(r).color));for(let r of n.bays){if(r.phase!=="docked"||!i.has(r.truck.color))continue;let s=Zf(r);for(let o=Math.floor(r.pad.z0);o<Math.ceil(r.pad.z1);o++)for(let a=Math.floor(r.pad.x0);a<Math.ceil(r.pad.x1);a++)a+.5<r.pad.x0+.2||a+.5>r.pad.x1-.2||Vi(n,a,o)&&t.set(o*n.cols+a,s)}return t}function qi(n,e,t,i=!1){if(!t.size)return null;let r=Si(n,e.x,e.z),s=$v(n,r,t,i);if(!s)return null;if(s.length===1){let a=t.get(s[0]);return kr(e,a.x,a.z)}let o=s[1];return kr(e,o%n.cols+.5,Math.floor(o/n.cols)+.5)}function kr(n,e,t){let i=e-n.x,r=t-n.z,s=Math.hypot(i,r);return s<.08?{x:0,z:0}:{x:i/s,z:r/s}}var Uu=[{name:"\u6B63\u95E8\u6D8C\u5165",entries:[{x:3.5,z:0,kind:"door",w:2},{x:0,z:4,kind:"window",w:1},{x:7,z:4,kind:"window",w:1}],shelves:[]},{name:"\u4E24\u6247\u95E8",entries:[{x:1.5,z:0,kind:"door",w:1},{x:5.5,z:0,kind:"door",w:1},{x:7,z:6,kind:"belt",w:1}],shelves:[[3,3],[3,4],[3,5]]},{name:"\u4E24\u6761\u4F20\u9001\u5E26",rate:.95,entries:[{x:0,z:2,kind:"belt",w:1.5},{x:7,z:2,kind:"belt",w:1.5},{x:3.5,z:0,kind:"window",w:1}],shelves:[[1,6],[2,6],[4,6],[5,6]]},{name:"\u4FA7\u9762\u5FEB\u9012\u67DC",rate:1.06,entries:[{x:3.5,z:0,kind:"door",w:1.5},{x:7,z:4,kind:"window",w:1}],shelves:[],lockers:[{cx:0,cz:4,px:1,pz:4}]},{name:"\u540E\u5C4B\u4ED3\u5E93",entries:[{x:2,z:0,kind:"door",w:1.2},{x:5,z:0,kind:"door",w:1.2},{x:0,z:7,kind:"window",w:.7}],shelves:[[0,3],[1,3],[5,3],[6,3]]},{name:"\u4E2D\u95F4\u540A\u8F68",entries:[{x:3.5,z:4,x0:1,x1:6,kind:"rail",w:1.6,tight:.45},{x:3.5,z:0,kind:"door",w:1.2}],shelves:[]},{name:"\u4E2D\u95F4\u5FEB\u9012\u67DC",rate:1.08,entries:[{x:0,z:2,kind:"belt",w:1.2},{x:7,z:2,kind:"belt",w:1.2}],shelves:[],lockers:[{cx:3,cz:3,px:3,pz:4}]}];var gp=.55,jv=7,eM=.7,tM=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]],rn={landingRadius:1.6,landingSpread:2,rollChance:.55,maxHeight:3,rollForward:0,wadeSpeed:1,scale:1.6};function nM(n){return n.t>=n.effects.rushUntil?null:n.events.find(e=>e.type==="rush"&&e.started&&!e.ended)||null}function xp(n){let e=Math.min(1,n.t/n.duration),t=n.t<n.effects.rushUntil?2:1;return(n.baseRate+n.growRate*e)*t*n.wx.spawn}function js(n,e,t){let i=e.reduce((s,o)=>s+t(o),0),r=n()*i;for(let s of e)if(r-=t(s),r<=0)return s;return e[e.length-1]}function _p(n,e){if(!(n.t<n.effects.closedUntil)){for(n.spawnAcc+=xp(n)*e;n.spawnAcc>=1&&!n.over;)n.spawnAcc-=1,iM(n);sM(n,e)}}function iM(n){let e=n.entries.indexOf(js(n.rng,n.entries,r=>r.w)),t=n.effects.jam;if(t&&t.entry===e){t.held+=1;return}let i=nM(n);i&&(i.added+=.5),yp(n,e,rM(n))}function rM(n){let e=n.effects.wave;return e&&n.rng()<eM?(e.event.added+=1,e.color):Math.floor(n.rng()*n.colorCount)}function sM(n,e){let t=n.burst;if(t){for(t.acc+=jv*e;t.acc>=1&&t.left>0&&!n.over;)t.acc-=1,t.left-=1,yp(n,t.entry,Math.floor(n.rng()*n.colorCount));t.left<=0&&(n.burst=null)}}function yp(n,e,t){let i=n.entries[e],r=Zi(n,i);r<0||eo(n,t,oM(n,i,r),r)}function oM(n,e,t){if(e.x0===void 0)return{x:e.x,z:e.z,y:1.1};let i=t%n.cols+.5;return{x:Math.min(Math.max(i,e.x0),e.x1),z:e.z,y:2.4}}function aM(n,e,t){return(n.x0===void 0?Math.hypot(e-n.x,t-n.z):Math.hypot(e-Math.min(Math.max(e,n.x0),n.x1),t-n.z))/(n.tight||1)}function Il(n,e,t,i){e.state="flying",e.from=t,e.cell=i,e.tt=0,n.incoming[i]+=1}function eo(n,e,t,i){let r=n.nextId++;return n.parcels.set(r,{id:r,color:e,state:"flying",from:t,cell:i,tt:0,seed:n.rng()}),n.incoming[i]+=1,n.stats.spawned+=1,n.log.push({type:"spawn",id:r}),r}function lM(n,e,t){let i=n.player,r=Math.min(Math.max(i.x,e),e+1),s=Math.min(Math.max(i.z,t),t+1);return(i.x-r)**2+(i.z-s)**2<(.28+.08)**2}function Ll(n,e,t){if(!Ln(n,e,t))return!1;let i=t*n.cols+e;return n.noLand[i]===0&&n.shelf[i]===0&&!lM(n,e,t)}function Qs(n,e,t){let i=t*n.cols+e;return n.stacks[i].length+n.incoming[i]}function vp(n){let e=Math.min(1,nn(n)/n.storageCap);return rn.landingRadius+rn.landingSpread*e**1.5+n.wx.spread}function mp(n,e,t){let i=[];for(let r=0;r<n.rows;r++)for(let s=0;s<n.cols;s++){let o=aM(e,s+.5,r+.5);o<=t&&Ll(n,s,r)&&i.push({cx:s,cz:r,w:1/(.5+o)**2})}return i}function Zi(n,e){let t=vp(n),i=mp(n,e,t);for(;!i.length&&t<n.cols+n.rows;)t+=1.5,i=mp(n,e,t);if(!i.length)return-1;let{cx:r,cz:s}=js(n.rng,i,o=>o.w);for(let o=0;o<30;o++){let a=Qs(n,r,s);if(!(a>=rn.maxHeight||a>=2&&n.rng()<rn.rollChance))break;let l=cM(n,r,s);if(!l)break;({cx:r,cz:s}=l)}return s*n.cols+r}function cM(n,e,t){let i=Qs(n,e,t),r=[],s=i;for(let[o,a]of tM){let c=e+o,l=t+a;if(!Ll(n,c,l))continue;let u=Qs(n,c,l)-rn.rollForward*a;u<s-1e-9?(s=u,r=[{cx:c,cz:l}]):Math.abs(u-s)<1e-9&&u<i&&r.push({cx:c,cz:l})}return r.length?r[Math.floor(n.rng()*r.length)]:null}function Mp(n,e){for(let t of n.parcels.values())t.state==="flying"&&(t.tt+=e,!(t.tt<gp)&&(t.state="floor",n.stacks[t.cell].push(t.id),n.incoming[t.cell]-=1))}function Bu(n){return Math.min(1,n.tt/gp)}var Sp=[{id:"sunny",name:"\u6674\u5929",desc:"\u6CA1\u4EC0\u4E48\u7279\u522B\u7684",weight:4,minChapter:0,fx:{}},{id:"drizzle",name:"\u5C0F\u96E8",desc:"\u8F66\u665A\u5230 2 \u79D2\uFF0C\u4F46\u53F8\u673A\u613F\u610F\u591A\u7B49 10 \u79D2",weight:2,minChapter:0,fx:{arriveExtra:2,patience:10}},{id:"windy",name:"\u5927\u98CE",desc:"\u5305\u88F9\u88AB\u98CE\u5439\u5F97\u843D\u5F97\u66F4\u6563\uFF0C\u8DEF\u66F4\u5BB9\u6613\u88AB\u5835",weight:2,minChapter:0,fx:{spread:1.4}},{id:"hot",name:"\u9AD8\u6E29",desc:"\u4EBA\u8DD1\u6162\u4E00\u6210\uFF0C\u53EF\u5FEB\u9012\u4E5F\u5C11\u6765\u4E00\u6210",weight:2,minChapter:1,fx:{speed:.9,spawn:.9}},{id:"snow",name:"\u4E0B\u96EA",desc:"\u4EBA\u8DD1\u6162\u4E00\u6210\u534A\u3001\u8F66\u665A\u5230 2 \u79D2\uFF0C\u53EF\u5FEB\u9012\u5C11\u6765\u4E24\u6210",weight:1,minChapter:2,fx:{speed:.85,arriveExtra:2,spawn:.8}}],uM={speed:1,spawn:1,arriveExtra:0,patience:0,spread:0};function bp(n,e,t){if(e===1)return Sp[0];let i=Sp.filter(o=>o.minChapter<=t),r=i.reduce((o,a)=>o+a.weight,0),s=n()*r;for(let o of i)if(s-=o.weight,s<=0)return o;return i[i.length-1]}function ku(n){return tt(tt({},uM),n.fx)}var Ep=40,hM=6;function to(n,e){let t=0;for(;t<e;){let i=-1,r=0;if(n.stacks.forEach((s,o)=>{s.length>r&&(i=o,r=s.length)}),i<0)break;n.parcels.delete(n.stacks[i].pop()),t+=1}return t}function dM(n){return n.x0===void 0?{x:n.x,z:n.z,y:1.1}:{x:(n.x0+n.x1)/2,z:n.z,y:2.4}}function wp(n,e){let t=n.bays.filter(a=>a.phase==="docked"&&a.truck&&!a.truck.express),i=t.length?t[Math.floor(n.rng()*t.length)].truck.color:Math.floor(n.rng()*n.colorCount),r=n.entries[0],s=Zi(n,r);if(s<0)return;let o=eo(n,i,dM(r),s);n.parcels.get(o).vip=!0,e.vipId=o}function Tp(n){let e=n.events.find(i=>i.type==="vip"&&i.started&&!i.ended);n.coins+=Ep;let t=to(n,hM);e&&(e.ended=!0,e.done=!0),n.log.push({type:"vipDone",bonus:Ep,removed:t}),n.log.push({type:"eventEnd",event:"vip"})}function Ap(n,e){let t=n.parcels.get(e.vipId);t&&(t.vip=!1),e.done||n.log.push({type:"vipFail"})}function Rp(n){var c;let e=-1,t=1;if(n.stacks.forEach((l,u)=>{l.length>t&&(e=u,t=l.length)}),e<0)return 0;let i=n.stacks[e],r=e%n.cols,s=(e-r)/n.cols,o={x:r+.5,z:s+.5,y:.3+i.length*.55},a=0;for(;i.length>1;){let l=(c=fM(n,r,s))!=null?c:Zi(n,{x:r+.5,z:s+.5});if(l<0||l===e)break;Il(n,n.parcels.get(i.pop()),o,l),a+=1}return n.log.push({type:"spill",cell:e,moved:a}),a}function fM(n,e,t){let i=[];for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++){let c=e+a,l=t+o;(a||o)&&Ll(n,c,l)&&i.push({i:l*n.cols+c,w:1/(1+Qs(n,c,l))})}if(!i.length)return null;let r=i.reduce((o,a)=>o+a.w,0),s=n.rng()*r;for(let o of i)if(s-=o.w,s<=0)return o.i;return i[i.length-1].i}var Dl=[{id:"robot",name:"\u5206\u62E3\u673A\u5668\u4EBA",desc:"\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53F0\u5E2E\u4F60\u642C\uFF08\u4E00\u6B21 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF\uFF09",max:2,base:600,step:600},{id:"shoes",name:"\u8DD1\u978B",desc:"\u6C38\u4E45\u8DD1\u5FEB 8%",max:3,base:300,step:250},{id:"toolbox",name:"\u5DE5\u5177\u7BB1",desc:"\u9053\u5177\u7BB1\u6BCF\u5929\u591A\u6389 1 \u4E2A",max:2,base:400,step:400},{id:"cap",name:"\u4ED3\u5E93\u6269\u5EFA",desc:"\u4ED3\u5BB9 +6",max:5,base:300,step:250},{id:"hands",name:"\u5927\u53F7\u63A8\u8F66",desc:"\u8D77\u624B\u591A\u62FF 1 \u4EF6",max:4,base:350,step:300},{id:"patience",name:"\u8DDF\u53F8\u673A\u6253\u597D\u62DB\u547C",desc:"\u8F66\u591A\u7B49 4 \u79D2",max:4,base:250,step:200},{id:"cat",name:"\u517B\u4E00\u53EA\u732B",desc:"\u6BCF\u5929\u5F00\u5C40\u5C31\u6709\u4E00\u53EA\u732B\u5E2E\u5FD9\uFF08\u4F1A\u7FFB\u5305\u88F9\u5C71\uFF0C\u4E00\u6B21\u53FC 1 \u4EF6\uFF09",max:1,base:700,step:0},{id:"reroll",name:"\u591A\u95EE\u4E00\u5BB6",desc:"\u4E09\u9009\u4E00\u4E0D\u6EE1\u610F\u53EF\u4EE5\u6362\u4E00\u6279\uFF08\u6BCF\u5929\u6BCF\u7EA7 1 \u6B21\uFF09",max:2,base:500,step:400}];function zu(n,e){let t=Dl.find(i=>i.id===n);return t?t.base+t.step*e:1/0}function Cp(n,e,t){let i=Dl.find(o=>o.id===t),r=e[t]||0;if(!i||r>=i.max)return null;let s=zu(t,r);return n<s?null:{wallet:n-s,meta:kt(tt({},e),{[t]:r+1})}}var Nl={call:0,doors:0,packer:0,boost:0};var Ip=["call","doors","packer","boost"],Ul=15,Ol=.6,pM=.95,Lp=.8,no=15,Pp=22,mM=165,gM=3;function Dp(n,e,t=0){return(n<=2||e?3:2)+t}function Np(n,e){let t=(mM-Pp)/Math.max(1,e),i=[];return Array.from({length:e},(r,s)=>{i.length||i.push(...Ip);let o=i.splice(Math.floor(n()*i.length),1)[0];return{at:Pp+t*s+n()*t*.7,type:o,done:!1}})}function xM(n){let e=Cl(n,n.player),t=Si(n,n.player.x,n.player.z),i=[];for(let o=gM;o<n.rows;o++)for(let a=0;a<n.cols;a++){let c=o*n.cols+a;if(!e[c]||!Vi(n,a,o)||Jf(n,a,o)||El(n,a,o)||n.boxes.some(u=>u.cell===c))continue;let l=Math.hypot(a-t.cx,o-t.cz);i.push({i:c,w:l<1.5?.2:l<=5?1:.4})}if(!i.length)return-1;let r=i.reduce((o,a)=>o+a.w,0),s=n.rng()*r;for(let o of i)if(s-=o.w,s<=0)return o.i;return i[i.length-1].i}function Up(n,e){for(let i of n.drops){if(i.done||n.t<i.at)continue;i.done=!0;let r=xM(n);if(r<0)continue;let s={id:n.nextBoxId++,type:i.type,cell:r,x:r%n.cols+.5,z:Math.floor(r/n.cols)+.5,born:n.t,until:n.t+Ul};n.boxes=[...n.boxes,s],n.log.push({type:"boxDrop",box:s.type,x:s.x,z:s.z})}if(!n.boxes.length)return;let t=[];for(let i of n.boxes){if(n.t>=i.born+Ol&&Math.hypot(n.player.x-i.x,n.player.z-i.z)<=pM){let s=e(n,i.type);n.stats.boxPicks=(n.stats.boxPicks||0)+1,n.log.push({type:"boxPick",box:s,x:i.x,z:i.z});continue}if(n.t>=i.until){n.log.push({type:"boxGone",box:i.type});continue}t.push(i)}t.length!==n.boxes.length&&(n.boxes=t)}function io(n){return!n.over&&!n.rescueUsed&&nn(n)>=Lp*n.storageCap}function Hu(n){return io(n)?(n.rescueUsed=!0,to(n,no)):0}var _M=180,Op=[30,60,90,120,150],yM=.09,vM=45,MM=2,SM=3,bM=5,EM=6,wM=1,Fp=[4,5,6],Hp=.4,TM=5,AM=8,RM=4,CM=3,PM=7,IM=8,LM=15,DM=2,NM=30,UM=15,OM=.85,FM=.7,BM=.25,fA=Uu.map(n=>n.name),Fl=[{id:"hands",name:"\u624B\u5927\u4E00\u70B9",desc:"\u4E00\u6B21\u591A\u62FF 3 \u4EF6",max:3,apply:n=>{n.player.capacity+=3}},{id:"speed",name:"\u8DD1\u5FEB\u4E00\u70B9",desc:"\u79FB\u52A8\u901F\u5EA6 +20%",max:3,apply:n=>{n.player.speed*=1.2}},{id:"reach",name:"\u957F\u624B",desc:"\u62FF\u4EF6\u8303\u56F4\u5927\u4E00\u5708\uFF0C\u9694\u7740\u5305\u88F9\u5C71\u4E5F\u591F\u5F97\u7740",max:2,apply:n=>{n.player.radius+=.8}},{id:"cat",name:"\u9A7F\u7AD9\u7684\u732B",desc:"\u5E2E\u4F60\u4E00\u4EF6\u4EF6\u53FC\u4E0A\u8F66\uFF0C\u4F1A\u7FFB\u5305\u88F9\u5C71",max:2,apply:n=>ro(n,"cat")},{id:"worker",name:"\u4E34\u65F6\u5DE5",desc:"\u4E00\u6B21\u5E2E\u4F60\u9001 3 \u4EF6\uFF0C\u4F1A\u7ED5\u8DEF",max:2,apply:n=>ro(n,"worker")},{id:"storage",name:"\u6269\u4ED3",desc:"\u4ED3\u5BB9 +10",max:3,apply:n=>{n.storageCap+=10}},{id:"dispatch",name:"\u8C03\u5EA6\u7535\u8BDD",desc:"\u4E4B\u540E\u6765\u7684\u8F66\u4E13\u8981\u4F60\u591F\u5F97\u7740\u7684\u4EF6\u91CC\u6700\u591A\u7684\u90A3\u680B\uFF0C\u8FD8\u591A\u88C5 3 \u4EF6",max:1,apply:n=>{n.dispatch=!0}},{id:"bay",name:"\u52A0\u8F66\u4F4D",desc:"\u95E8\u53E3\u591A\u505C\u4E00\u8F86\u8F66",max:1,apply:n=>mS(n)},{id:"packer",name:"\u6253\u5305\u673A",desc:"\u9A6C\u4E0A\u628A\u5730\u4E0A\u6700\u591A\u7684\u4E24\u680B\u5404\u538B\u6389\u4E00\u534A\uFF08\u53EA\u538B\u8FD9\u4E00\u6B21\uFF09",max:2,apply:n=>Wu(n)}];function kM(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function zM(n){let e=Xi(n);return{chapter:e,colorCount:e.colors,baseRate:(.55+e.ramp)*rn.scale,growRate:(.55+e.ramp)*rn.scale,storageCap:Math.round(60*rn.scale),truckPatience:vM}}function HM(n,e,t){let i=Uu.filter(s=>e.includes(s.name)),r=Math.floor(n()*i.length);return t&&i.length>1&&i[r].name===t&&(r=(r+1+Math.floor(n()*(i.length-1)))%i.length),i[r]}function GM(n,e){n.storageCap+=6*(e.cap||0),n.player.capacity+=e.hands||0,n.truckPatience+=4*(e.patience||0),e.cat&&ro(n,"cat"),n.rerolls=e.reroll||0;for(let t=0;t<(e.robot||0);t++)ro(n,"robot");n.player.speed*=1+.08*(e.shoes||0)}function Gp({seed:n=1,day:e=1,avoidLayout:t=null,meta:i={},props:r=Nl}={}){let s=kM(n),o=zM(e),a=HM(s,o.chapter.layouts,t),c=77,l=new Uint8Array(c),u=new Uint8Array(c);for(let[f,g]of a.shelves)l[g*7+f]=1;for(let f=63;f<c;f++)u[f]=1;for(let f of a.lockers||[])l[f.cz*7+f.cx]=1,u[f.pz*7+f.px]=1;let d=a.entries.map(f=>tt({},f)),h={seed:n,day:e,rng:s,t:0,baseTrucks:a.lockers?2:3,duration:_M,cols:7,rows:11,layoutName:a.name,colorCount:o.colorCount,baseRate:o.baseRate*(a.rate||1),growRate:o.growRate*(a.rate||1),stacks:Array.from({length:c},()=>[]),incoming:new Int16Array(c),shelf:l,noLand:u,lockers:(a.lockers||[]).map(f=>tt({},f)),parcels:new Map,nextId:1,player:{kind:"player",x:3.5,z:9.5,speed:3.4,capacity:Math.round(4*rn.scale),radius:1,carry:[],pickCd:0,facing:Math.PI,enclosed:!1,moving:!1},helpers:[],bays:[],dispatch:!1,entries:d,storageCap:o.storageCap,truckPatience:o.truckPatience,spawnAcc:0,coins:0,delivered:0,trucksFilled:0,trucksMissed:0,peakFill:0,taken:{},offerIndex:0,offer:null,events:jf(s,{pool:o.chapter.events,count:o.chapter.count,mustRush:e===1,boss:o.chapter.boss},d,o.colorCount),effects:{rushUntil:-1,rainUntil:-1,closedUntil:-1,boostUntil:-1,jam:null,wave:null},burst:null,wx:ku({fx:{}}),props:tt(tt({},Nl),r),rerolls:0,reviveUsed:!1,rescueUsed:!1,stars:0,boss:o.chapter.boss,drops:[],boxes:[],nextBoxId:1,stats:{enclosedTime:0,cutoffTime:0,cutoffAcc:0,spawned:0,expressFilled:0,expressMissed:0,lastTruckAt:new Array(o.colorCount).fill(0)},over:!1,won:!1,reason:"",log:[]};h.weather=bp(s,e,o.chapter.index),h.wx=ku(h.weather),h.truckPatience+=h.wx.patience,h.drops=Np(s,Dp(e,o.chapter.boss,i.toolbox||0)),Vp(h,h.baseTrucks);for(let f of h.bays)$p(h,f);return GM(h,i),h}function Vp(n,e){let t=n.bays.filter(a=>a.kind==="truck"),i=n.bays.filter(a=>a.kind==="locker"),r=n.cols/e,s=Array.from({length:e},(a,c)=>{let l=t[c]||{truck:null,phase:"empty",timer:.3,pendingExpress:!1,pendingCall:!1},u=r*(c+.5),d=Math.min(1.1,r/2-.1);return kt(tt({},l),{kind:"truck",x:u,half:d,pad:{x0:u-d,x1:u+d,z0:n.rows-1.3,z1:n.rows}})}),o=n.lockers.map((a,c)=>{let l=i[c]||{truck:null,phase:"empty",timer:.3+c*.4,pendingExpress:!1};return kt(tt({},l),{kind:"locker",x:a.px+.5,half:.5,cabinet:{cx:a.cx,cz:a.cz},pad:{x0:a.px,x1:a.px+1,z0:a.pz,z1:a.pz+1}})});n.bays=[...s,...o].map((a,c)=>kt(tt({},a),{index:c}))}function Yu(n,e,t={x:0,z:0}){return n.log.length=0,n.over||n.offer||(n.t+=e,VM(n),qM(n,e,t),Up(n,pS),_p(n,e),Mp(n,e),Xp(n,n.player,e),Yp(n,n.player),aS(n,e),tS(n,e),cS(n,e),hS(n),n.over||dS(n),!n.over&&n.t>=n.duration&&jp(n,!0,"shift_end")),n.log}function VM(n){for(let e of n.events)!e.warned&&n.t>=e.at-Cu&&(e.warned=!0,n.log.push({type:"forecast",event:e.type})),!e.started&&n.t>=e.at&&(e.started=!0,WM(n,e),n.log.push({type:"event",event:e.type,len:e.len})),e.started&&!e.ended&&e.type!=="express"&&n.t>=e.at+e.len&&(e.ended=!0,XM(n,e),n.log.push({type:"eventEnd",event:e.type,added:Math.round(e.added)}))}function WM(n,e){e.type==="rush"&&(n.effects.rushUntil=e.at+e.len),e.type==="rain"&&(n.effects.rainUntil=e.at+e.len),e.type==="jam"&&(n.effects.jam={entry:e.entry,held:0,event:e}),e.type==="wave"&&(n.effects.wave={color:e.color,event:e}),e.type==="express"&&YM(n),e.type==="vip"&&wp(n,e),e.type==="helper"&&ro(n,"temp",{until:e.at+NM}),e.type==="spill"&&Rp(n)}function XM(n,e){if(e.type==="jam"&&n.effects.jam){let t=n.effects.jam.held;e.added=t,n.effects.jam=null,t>0&&(n.burst={entry:e.entry,left:t,acc:0},n.log.push({type:"burst",entry:e.entry,n:t}))}e.type==="wave"&&(n.effects.wave=null),e.type==="vip"&&Ap(n,e)}function YM(n){let e=n.bays.filter(o=>o.kind==="truck"),t=e.filter(o=>o.phase==="docked"),i=e.filter(o=>o.phase==="empty"),r=t.reduce((o,a)=>!o||a.truck.load/a.truck.cap<o.truck.load/o.truck.cap?a:o,null),s=i[0]||r||e[0];s.pendingExpress=!0,s.phase==="docked"?Bl(n,s,!1,"yield"):s.phase==="empty"&&(s.timer=Math.min(s.timer,.5))}function Wp(n){let e=n.events.find(t=>t.type==="express"&&t.started&&!t.ended);e&&(e.ended=!0,n.log.push({type:"eventEnd",event:"express"}))}function qM(n,e,t){let i=n.player;i.enclosed=pp(n,i);let r=Math.hypot(t.x,t.z);if(i.moving=r>=.05,!i.moving)return;let s=n.t<n.effects.boostUntil?DM:1,o=Math.min(1,r)*i.speed*ZM(n,i)*n.wx.speed*s*e/r,a=t.x*o,c=t.z*o;i.facing=Math.atan2(a,c),kp(n,i,a,0,i.enclosed),kp(n,i,0,c,i.enclosed)}function ZM(n,e){let{cx:t,cz:i}=Si(n,e.x,e.z);return e.enclosed||Au(n,t,i)?Hp:bl(n,t,i).length>0?rn.wadeSpeed:1}function Bp(n,e,t,i,r){let s=[];for(let o=Math.floor(t-i);o<=Math.floor(t+i);o++)for(let a=Math.floor(e-i);a<=Math.floor(e+i);a++){if(!Ln(n,a,o))continue;let c=o*n.cols+a;if(!(n.shelf[c]===1||!r&&n.stacks[c].length>=2))continue;let u=Math.min(Math.max(e,a),a+1),d=Math.min(Math.max(t,o),o+1);(e-u)**2+(t-d)**2<i*i&&s.push(c)}return s}function kp(n,e,t,i,r){let s=e.x+t,o=e.z+i,a=.28;if(s<a||s>n.cols-a||o<a||o>n.rows-a)return;let c=Bp(n,s,o,a,r);if(c.length){let l=Bp(n,e.x,e.z,a,r);if(c.some(u=>!l.includes(u)))return}e.x=s,e.z=o}function $M(n,e){let t=[],i=e.radius+.5;for(let r=Math.floor(e.z-i);r<=Math.floor(e.z+i);r++)for(let s=Math.floor(e.x-i);s<=Math.floor(e.x+i);s++){let o=bl(n,s,r);if(!o||!o.length)continue;let a=Math.hypot(s+.5-e.x,r+.5-e.z);a<=i&&t.push({idx:r*n.cols+s,d:a})}return t.sort((r,s)=>r.d-s.d)}function Xp(n,e,t){if(e.pickCd-=t,e.pickCd>0||e.carry.length>=e.capacity)return;let i=bi(n);for(let{idx:r}of $M(n,e)){let s=n.stacks[r];for(let o=s.length-1;o>=0;o--){let a=n.parcels.get(s[o]);if(!((i.get(a.color)||0)<=0)){s.splice(o,1),a.state="carried",e.carry.push(a.id),e.pickCd=yM,n.log.push({type:"pick",id:a.id,who:e.kind,color:a.color,n:e.carry.length});return}}}}function Yp(n,e){if(e.carry.length)for(let t of n.bays){if(t.phase!=="docked"||!$f(n,e,t))continue;let i=t.truck;for(let r=e.carry.length-1;r>=0&&i.load<i.cap;r--){let s=n.parcels.get(e.carry[r]);s.color===i.color&&(e.carry.splice(r,1),n.parcels.delete(s.id),s.vip&&Tp(n),i.load+=1,n.delivered+=1,n.coins+=1,n.log.push({type:"load",bay:t.index,color:s.color,from:{x:e.x,z:e.z},who:e.kind}))}i.load>=i.cap&&QM(n,t)}}function JM(n){let e=new Set;for(let t of[n.player,...n.helpers])for(let i of t.carry)e.add(n.parcels.get(i).color);return e}function Vu(n,e){let t=new Set(n.bays.filter(s=>s!==e&&s.phase==="docked"&&s.truck).map(s=>s.truck.color)),i=Array.from({length:n.colorCount},(s,o)=>o),r=i.filter(s=>!t.has(s));return r.length?r:i}function qp(n,e,t){let i=Math.max(...e.map(s=>t[s])),r=e.filter(s=>t[s]===i);return r[Math.floor(n.rng()*r.length)]}function Zp(n){let e=new Array(n.colorCount).fill(0),t=Nu(n,n.player);return n.stacks.forEach((i,r)=>{if(t[r])for(let s of i)e[n.parcels.get(s).color]+=1}),e}function KM(n,e){let t=Vu(n,e),i=[...JM(n)].filter(s=>t.includes(s));if(i.length)return i[Math.floor(n.rng()*i.length)];if(n.dispatch)return qp(n,t,Zp(n));let r=Ys(n);return n.rng()<.65?js(n.rng,t,s=>r[s]+1):t[Math.floor(n.rng()*t.length)]}function $p(n,e){if(e.pendingCall){e.pendingCall=!1;let t=qp(n,Vu(n,e),Zp(n));e.truck={color:t,cap:Math.round(PM*rn.scale),load:0,waitLeft:n.truckPatience,patience:n.truckPatience,express:!1,called:!0}}else if(e.pendingExpress){e.pendingExpress=!1;let t=Ys(n),i=js(n.rng,Vu(n,e),r=>t[r]+1);e.truck={color:i,cap:Math.round(TM*rn.scale),load:0,waitLeft:Tl,patience:Tl,express:!0}}else{let t=e.kind==="locker"?SM:Fp[Math.floor(n.rng()*Fp.length)],i=Math.round(t*rn.scale)+(n.dispatch&&e.kind==="truck"?CM:0);e.truck={color:KM(n,e),cap:i,load:0,waitLeft:n.truckPatience,patience:n.truckPatience,express:!1}}e.phase="docked",n.stats.lastTruckAt[e.truck.color]=n.t,n.log.push({type:"arrive",bay:e.index,express:e.truck.express})}function Bl(n,e,t,i=t?"full":"timeout"){e.phase="leaving",e.timer=wM,n.log.push({type:"depart",bay:e.index,full:t,reason:i})}function QM(n,e){let t=e.truck;n.trucksFilled+=1;let i=t.cap*(t.express?2:1);n.coins+=i;let r=[];t.express&&(r=jM(n,t.color,AM),n.stats.expressFilled+=1),n.log.push({type:"full",bay:e.index,bonus:i,express:t.express,taken:r,color:t.color}),Bl(n,e,!0),t.express&&Wp(n)}function jM(n,e,t){let i=[];for(let r=0;r<t;r++){let s=-1,o=-1;if(n.stacks.forEach((u,d)=>{u.length>o&&u.some(h=>n.parcels.get(h).color===e)&&(s=d,o=u.length)}),s<0)break;let a=n.stacks[s],c=a.map(u=>n.parcels.get(u).color).lastIndexOf(e),[l]=a.splice(c,1);n.parcels.delete(l),i.push(s)}return i}function eS(n,e,t){for(let i=0;i<t;i++){let r=Zi(n,{x:e.x,z:e.pad.z0-2+.5});r>=0&&eo(n,e.truck.color,{x:e.x,z:n.rows+.6,y:1.1},r)}n.log.push({type:"returned",bay:e.index,n:t,color:e.truck.color})}function tS(n,e){for(let t of n.bays)if(t.phase==="docked"){if(t.truck.waitLeft-=e,t.truck.waitLeft>0)continue;n.trucksMissed+=1;let i=t.truck.express;i&&(eS(n,t,RM),n.stats.expressMissed+=1),Bl(n,t,!1),i&&Wp(n)}else if(t.phase==="leaving"){if(t.timer-=e,t.timer>0)continue;t.phase="empty",t.truck=null,t.kind==="locker"?t.timer=bM:t.timer=(n.t<n.effects.rainUntil?EM:MM)+n.wx.arriveExtra,t.pendingExpress&&(t.timer=Math.min(t.timer,1)),t.pendingCall&&(t.timer=Math.min(t.timer,.5))}else t.timer-=e,t.timer<=0&&$p(n,t)}var nS={cat:{speed:2.6,capacity:1,radius:.7,climbs:!0},worker:{speed:2,capacity:3,radius:.8,climbs:!1},robot:{speed:2.4,capacity:3,radius:.8,climbs:!1},temp:{speed:2.2,capacity:3,radius:.8,climbs:!1}};function ro(n,e,t={}){n.helpers.push(tt(tt({kind:e,x:n.cols/2,z:n.rows-1.6,carry:[],pickCd:0,facing:Math.PI},nS[e]),t))}function iS(n,e){let t=null;for(let i of e.values()){let r=Math.hypot(i.x-n.x,i.z-n.z);(!t||r<t.d)&&(t=kt(tt({},i),{d:r}))}return t}function rS(n,e){let t=new Map;for(let i of e)t.set(i,{x:i%n.cols+.5,z:Math.floor(i/n.cols)+.5});return t}function sS(n,e,t){let r=t||e.carry.length>=e.capacity?[]:Js(n),s;if(r.length?s=e.climbs?rS(n,r):Pl(n,e,r):s=e.carry.length?Ks(n,e):new Map,!s.size)return null;if(e.climbs){let o=iS(e,s);return kr(e,o.x,o.z)}return qi(n,e,s,!1)||qi(n,e,s,!0)}function oS(n,e,t,i){let{cx:r,cz:s}=Si(n,e.x,e.z),o=!e.climbs&&Au(n,r,s)?Hp:1,a=e.speed*o*i;e.x=Math.min(n.cols-.2,Math.max(.2,e.x+t.x*a)),e.z=Math.min(n.rows-.2,Math.max(.2,e.z+t.z*a)),(t.x||t.z)&&(e.facing=Math.atan2(t.x,t.z))}function aS(n,e){for(let t of n.helpers){let i=t.until!==void 0&&n.t>=t.until,r=sS(n,t,i);r&&oS(n,t,r,e),i||Xp(n,t,e),Yp(n,t),i&&t.carry.length&&n.t>=t.until+UM&&lS(n,t)}n.helpers.some(t=>t.until!==void 0&&n.t>=t.until&&!t.carry.length)&&(n.helpers=n.helpers.filter(t=>!(t.until!==void 0&&n.t>=t.until&&!t.carry.length)))}function lS(n,e){let t=[];for(let i of e.carry){let r=Zi(n,{x:e.x,z:e.z});r<0?t.push(i):Il(n,n.parcels.get(i),{x:e.x,z:e.z,y:1},r)}e.carry=t}function cS(n,e){let t=n.stats;n.player.enclosed&&(t.enclosedTime+=e),t.cutoffAcc+=e,!(t.cutoffAcc<BM)&&(uS(n)&&(t.cutoffTime+=t.cutoffAcc),t.cutoffAcc=0)}function uS(n){let e=n.player;if(e.carry.length>=e.capacity)return!1;let t=Js(n);if(!t.length)return!1;let i=Nu(n,e);return!t.some(r=>i[r])}function hS(n){let e=nn(n);n.peakFill=Math.max(n.peakFill,e/n.storageCap),e>=n.storageCap&&jp(n,!1,"baocang")}function Jp(n,e=[]){let t=Fl.filter(r=>(n.taken[r.id]||0)<r.max&&!e.includes(r.id)),i=[];for(;i.length<3&&t.length;)i.push(t.splice(Math.floor(n.rng()*t.length),1)[0].id);return i}function dS(n){n.offerIndex>=Op.length||n.t<Op[n.offerIndex]||(n.offerIndex+=1,n.offer=Jp(n),n.log.push({type:"offer",ids:n.offer}))}function Kp(n){if(!n.offer||!(n.rerolls>0))return!1;let e=Jp(n,n.offer),t=n.offer.filter(i=>!e.includes(i));return n.offer=[...e,...t].slice(0,3),n.rerolls-=1,!0}function fS(n){let e=n.bays.filter(o=>o.kind==="truck"&&!o.pendingExpress&&!o.pendingCall),t=e.find(o=>o.phase==="empty"),r=e.filter(o=>o.phase==="docked"&&!o.truck.express).reduce((o,a)=>!o||a.truck.load/a.truck.cap<o.truck.load/o.truck.cap?a:o,null),s=t||r;return s?(s.pendingCall=!0,s.phase==="docked"?Bl(n,s,!1,"yield"):s.timer=Math.min(s.timer,.3),!0):!1}function pS(n,e){return e==="call"?fS(n)?"call":(Wu(n),"packer"):(e==="doors"&&(n.effects.closedUntil=n.t+IM),e==="packer"&&Wu(n),e==="boost"&&(n.effects.boostUntil=n.t+LM),e)}function Qp(n){if(!n.over||n.won||n.reviveUsed)return!1;let e=to(n,Math.ceil(nn(n)/3));return n.over=!1,n.reason="",n.reviveUsed=!0,e}function kl(n,e){let t=Fl.find(i=>i.id===e);return!t||!n.offer||!n.offer.includes(e)?!1:(t.apply(n),n.taken[e]=(n.taken[e]||0)+1,n.offer=null,n.log.push({type:"upgrade",id:e}),!0)}function mS(n){let e=n.bays.filter(i=>i.kind==="truck").length;Vp(n,e+1);let t=n.bays[e];t.phase="empty",t.timer=.2,t.truck=null,t.pendingExpress=!1}function Wu(n){let e=new Map;for(let r of n.parcels.values())r.state==="floor"&&(e.has(r.color)||e.set(r.color,[]),e.get(r.color).push(r.id));let t=[...e.values()].sort((r,s)=>s.length-r.length).slice(0,2),i=0;for(let r of t){let s=Math.floor(r.length/2);for(let o of r.slice(0,s)){let a=n.parcels.get(o),c=n.stacks[a.cell];c.splice(c.indexOf(o),1),n.parcels.delete(o),i+=1}}n.log.push({type:"compress",removed:i})}function jp(n,e,t){n.over=!0,n.won=e,n.reason=t,n.stars=e?n.reviveUsed||n.peakFill>OM?1:n.peakFill>FM?2:3:0,n.log.push({type:"over",won:e,reason:t})}function em(n){let e=Fr(n);return n.player.carry.some(t=>e.has(n.parcels.get(t).color))}function gS(n){let e=n.player,t=null;for(let r of n.boxes){let s=Math.hypot(r.x-e.x,r.z-e.z);(!t||s<t.d)&&(t={b:r,d:s})}if(!t)return null;let i=n.parcels.size?n.stacks.reduce((r,s)=>r+s.length,0)/n.storageCap:0;return t.d>5&&i<.6?null:new Map([[t.b.cell,{x:t.b.x,z:t.b.z}]])}function qu(n){let e=n.player,t=gS(n);if(t&&!(e.carry.length>=e.capacity&&em(n))){let l=qi(n,e,t,e.enclosed);if(l)return l}let i=e.carry.length<e.capacity?Js(n):[],r=e.z>=n.rows-1.3-.6,s=em(n),o=s&&(e.carry.length>=e.capacity||!i.length||r),a=o?Ks(n,e):Pl(n,e,i),c=a.size?qi(n,e,a,e.enclosed):null;if(c)return c;if(!o&&s){let l=qi(n,e,Ks(n,e),e.enclosed);if(l)return l}return kr(e,n.cols/2,n.rows-1.5)}var xS=["cat","worker","hands","dispatch","speed","reach","storage","packer","bay"],_S=["storage","packer","dispatch","cat","worker","hands","reach","speed","bay"],yS=95;function tm(n,e="smart",t=Math.random){if(e==="random")return n.offer[Math.floor(t()*n.offer.length)];let i=e==="priority"||n.t<yS?xS:_S;return[...n.offer].sort((r,s)=>i.indexOf(r)-i.indexOf(s))[0]}var vS=25,MS=new Set(["rush","jam","wave"]);function SS(n){let t=n.events.filter(r=>MS.has(r.type)&&r.started&&n.t-r.at<=vS+r.len).sort((r,s)=>s.added-r.added)[0];if(!t||t.added<4)return null;let i=Math.round(t.added);return{score:i*2,text:J("\u300C{title}\u300D\u90A3\u4E00\u9635\u591A\u6D8C\u8FDB\u6765 {n} \u4EF6",{title:Wi(t,n),n:i}),tip:J("\u9884\u544A\u4E00\u51FA\u6765\uFF0C\u5148\u628A\u8F66\u8981\u7684\u4EF6\u62FF\u5728\u624B\u4E0A\u3001\u628A\u95E8\u53E3\u6E05\u4E00\u6E05")}}function bS(n){let e=Math.round(n.stats.cutoffTime);return e<8?null:{score:e*1.5,text:J("\u6709 {n} \u79D2\uFF0C\u8981\u7684\u4EF6\u5168\u88AB\u5305\u88F9\u5C71\u6321\u7740\u591F\u4E0D\u7740",{n:e}),tip:J("\u522B\u8BA9\u5165\u53E3\u90A3\u8FB9\u5806\u6210\u5899\uFF1B\u300C\u957F\u624B\u300D\u300C\u732B\u300D\u80FD\u9694\u7740\u5305\u88F9\u5C71\u62FF")}}function ES(n){let e=Ys(n),t=e.reduce((o,a)=>o+a,0),i=e.indexOf(Math.max(...e)),r=e[i];if(r<8||r<t*.3)return null;let s=n.dispatch?J("\u8FD9\u680B\u7684\u8F66\u6765\u5F97\u5C11\uFF0C\u5148\u6E05\u522B\u7684\u680B\u817E\u5730\u65B9"):J("\u300C\u8C03\u5EA6\u7535\u8BDD\u300D\u80FD\u8BA9\u8F66\u4E13\u8981\u5730\u4E0A\u6700\u591A\u7684\u8FD9\u4E00\u680B");return{score:r,text:J("\u5730\u4E0A\u6700\u591A\u7684\u662F {b} \u680B\uFF1A{n} \u4EF6",{b:i+1,n:r}),tip:s}}function wS(n){let e=n.player.carry.length;return e<3?null:{score:e*3,text:J("\u624B\u91CC\u8FD8\u538B\u7740 {n} \u4EF6\u6CA1\u5378",{n:e}),tip:J("\u624B\u6EE1\u4E86\u5148\u53BB\u5378\uFF1B\u6328\u7740\u8F66\u524D\u7684\u5730\u6807\u8FB9\u4E0A\u5C31\u80FD\u5378")}}function TS(n){let e=n.trucksMissed;return e<2?null:{score:e*4,text:J("{n} \u8F86\u8F66\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u7740\u5F00\u8D70\u4E86",{n:e}),tip:J("\u8F66\u4E0A\u7684\u6761\u5F00\u59CB\u95EA\uFF0C\u5C31\u662F\u5FEB\u8D70\u4E86")}}function AS(n){return n.stats.expressMissed?{score:9,text:J("\u6025\u5355\u8F66\u6CA1\u88C5\u6EE1\uFF0C\u9000\u56DE\u6765 4 \u4EF6"),tip:J("\u6025\u5355\u8F66\u53EA\u7B49 25 \u79D2\uFF0C\u6765\u4E86\u5148\u9001\u5B83")}:null}function nm(n,e=null){let t=[];if(n.won)t.push({text:J("\u6700\u9669\u7684\u65F6\u5019\u4ED3\u5E93\u5230\u4E86 {p}%",{p:Math.round(n.peakFill*100)}),tip:""}),n.stats.expressFilled&&t.push({text:J("\u88C5\u6EE1 {n} \u8F86\u6025\u5355\u8F66",{n:n.stats.expressFilled}),tip:""});else{let i=[SS(n),bS(n),ES(n),wS(n),TS(n),AS(n)].filter(Boolean).sort((r,s)=>s.score-r.score).slice(0,2);i.length?t.push(...i):t.push({text:J("\u6D8C\u8FDB\u6765\u7684\u6BD4\u9001\u8D70\u7684\u5FEB"),tip:J("\u524D\u9762\u5148\u9009\u5E2E\u624B\uFF08\u732B\u3001\u4E34\u65F6\u5DE5\uFF09\uFF0C\u540E\u9762\u9009\u6269\u4ED3\u3001\u6253\u5305\u673A")})}return{lines:t.map(({text:i,tip:r})=>({text:i,tip:r})),compare:RS(n,e)}}function RS(n,e){if(!e)return"";if(n.won)return e.won?"":J("\u4E0A\u4E00\u5C40\u6CA1\u6491\u4F4F\uFF0C\u8FD9\u5C40\u6491\u4E0B\u6765\u4E86");if(e.won)return"";let t=Math.round(n.t-e.t);return t>0?J("\u6BD4\u4E0A\u4E00\u5C40\u591A\u6491\u4E86 {n} \u79D2",{n:t}):t<0?J("\u6BD4\u4E0A\u4E00\u5C40\u5C11\u6491\u4E86 {n} \u79D2",{n:-t}):J("\u548C\u4E0A\u4E00\u5C40\u6491\u5F97\u4E00\u6837\u4E45")}var un={floor:"#f3e4cc",apron:"#efd6ae",wall:"#f3c99a",grid:"#e9d3ae",wood:"#c88a4e",woodDark:"#9a6332",door:"#c4543c",accent:"#ff9a3c",kraft:"#dba86b"},Hr={sunny:"#ffe2c2",drizzle:"#ecdfd4",windy:"#f6dcc0",hot:"#ffd49f",snow:"#e2e6ee",storm:"#dcdad6"},$i={hemi:{sky:"#fff1dc",ground:"#a88d73",intensity:1.25},sun:{color:"#ffe2b8",intensity:2.1,position:[-4,12,8],target:[4,0,6]}},im=1024,zl=10;function CS(n){n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    {
      float base = max(dot(material.diffuseColor, vec3(0.299, 0.587, 0.114)) * RECIPROCAL_PI, 1e-4);
      float lum = dot(reflectedLight.directDiffuse, vec3(0.299, 0.587, 0.114)) / base;
      float stepped = floor(lum * 2.0 + 0.5) / 2.0;
      reflectedLight.directDiffuse *= stepped / max(lum, 1e-4);
    }`)}function at(n){let e=new bs(n);return e.onBeforeCompile=CS,e.customProgramCacheKey=()=>"kg2-toon",e}function rm(n,e){let t=new Ts($i.hemi.sky,$i.hemi.ground,$i.hemi.intensity);n.add(t);let i=new Rs($i.sun.color,$i.sun.intensity);return i.position.set(...$i.sun.position),i.target.position.set(...$i.sun.target),n.add(i,i.target),e.shadowMap.enabled=!0,e.shadowMap.type=Ni,i.castShadow=!0,i.shadow.mapSize.set(im,im),Object.assign(i.shadow.camera,{left:-zl,right:zl,top:zl,bottom:-zl,near:.5,far:40}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-.002,{hemi:t,sun:i}}function Hl(n){n.traverse(e=>{!e.isMesh||e.userData.kg2Shadow||(e.userData.kg2Shadow=!0,(Array.isArray(e.material)?e.material:[e.material]).some(i=>!i||i.transparent))||(e.castShadow=e.position.y>.01||e.isInstancedMesh,e.receiveShadow=!0)})}var sm=()=>document.createElement("canvas");function om(n){sm=n}function Ji(){return sm()}var Zt=["#e8453c","#2e6fdb","#14a37f","#f5a300","#c85cc0","#59c3f0"],cm=un.kraft,Ki='-apple-system, "PingFang SC", "Noto Sans SC", sans-serif';function um(n,e,t){let i=Ji();i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new yn(i);return r.colorSpace=Mt,r.anisotropy=4,r}function Gl(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function hm(n){return um(64,64,e=>{e.fillStyle="#ffffff",Gl(e,3,3,58,58,10),e.fill(),e.lineWidth=6,e.strokeStyle=Zt[n],e.stroke(),e.fillStyle=Zt[n],e.font=`bold 46px ${Ki}`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(n+1),32,35)})}function dm(n){return um(128,128,(e,t,i)=>{e.fillStyle="rgba(255,255,255,0.92)",e.font=`bold 104px ${Ki}`,e.textAlign="center",e.textBaseline="middle",e.fillText(String(n+1),t/2,i/2+6)})}function $u(n=1.5,e=.62){let t=Ji();t.width=192,t.height=80;let i=new yn(t);i.colorSpace=Mt;let r=new ps(new Er({map:i,depthTest:!1}));return r.scale.set(n,e,1),r.renderOrder=10,r.userData={canvas:t,last:""},r}var am=76,lm=184,so=30,Zu=6;function Vl(n,{color:e,text:t,express:i=!1,tag:r=i?J("\u6025"):"",icon:s=i?"clock":""}){let o=!!(r&&s&&Hi()),a=`${e}|${t}|${r}|${o?s:""}`;if(n.userData.last===a)return;n.userData.last=a;let c=n.userData.canvas,l=c.getContext("2d");l.clearRect(0,0,c.width,c.height);let u=e<0?"#8c8780":Zt[e];if(l.fillStyle=u,Gl(l,4,6,184,68,20),l.fill(),r&&(l.lineWidth=7,l.strokeStyle="#ffd23f",l.stroke()),l.textBaseline="middle",e>=0&&(l.fillStyle="#ffffff",l.beginPath(),l.arc(42,40,26,0,Math.PI*2),l.fill(),l.fillStyle=u,l.font=`bold 40px ${Ki}`,l.textAlign="center",l.fillText(String(e+1),42,43)),l.fillStyle="#ffffff",l.font=`bold 36px ${Ki}`,o){let d=lm-am-so-Zu,h=Math.max(20,Math.min(36,36*d/Math.max(1,l.measureText(t).width)));l.font=`bold ${Math.round(h)}px ${Ki}`;let f=so+Zu+l.measureText(t).width,g=(e>=0?(am+lm)/2:96)-f/2;Ur(l,s,g+so/2,40,so,"#ffffff",u),l.fillStyle="#ffffff",l.textAlign="left",l.fillText(t,g+so+Zu,42)}else l.textAlign="center",l.fillText(r?`${r} ${t}`:t,e>=0?120:96,42);n.material.map.needsUpdate=!0}var Ku=.86,Ft=.55,Gr=560,fm=.25,pm=.55,PS=.24,Ju=.46,IS=1.6,LS=new $e().makeRotationX(-Math.PI/2).setPosition(0,Ft/2+.004,0),DS=new $e().makeTranslation(0,0,Ku/2+.004);function NS(n){return 1+2.70158*(n-1)**3+1.70158*(n-1)**2}function mm(n){let e=new ct(Ku,Ft,Ku),t=new ei(e,at(),Gr),i=new ei(e,new ot({color:"#ffffff",side:Ht}),Gr),r=new Oe("#ffffff"),s=new Oe("#ffc21a"),o=new Ne(new an(.3,.45,2.2,16,1,!0),new ot({color:"#ffd23f",transparent:!0,opacity:.45,depthWrite:!1,side:en}));o.visible=!1,n.add(o);let a=null,c=new zt(.5,.5),l=Zt.map((Y,ne)=>new ei(c,new ot({map:hm(ne),transparent:!0}),Gr*2));for(let Y of[t,i,...l])Y.instanceMatrix.setUsage(eu),Y.frustumCulled=!1,n.add(Y);let u=new $e,d=new $e,h=new $e,f=new _n,g=new G,x=new G,m=new Oe,p=new G(0,1,0),y=new Map,A=[],E=[],w=[],v=0,_=0,b=new Array(Zt.length).fill(0),D=0;function I(Y,ne){let ee=l[Y];b[Y]>=Gr*2||(ee.setMatrixAt(b[Y],ne),b[Y]+=1)}function L(Y,ne,ee,O,se,oe,ve,ue=!0,Re=null,ae=!1){if(!(v>=Gr)){if(f.setFromAxisAngle(p,O),u.compose(g.set(Y,ne,ee),f,x.set(se,se,se)),t.setMatrixAt(v,u),t.setColorAt(v,m.set(Re||(ve?Zt[oe]:cm))),v+=1,ae&&(a={x:Y,y:ne,z:ee}),(ve||ae)&&_<Gr){let fe=ae?1.16+.07*Math.sin(D*9):1.09+.035*Math.sin(D*6+Y*1.7+ee);d.copy(u).multiply(h.makeScale(fe,fe*1.02,fe)),i.setMatrixAt(_,d),i.setColorAt(_,ae?s:r),_+=1}ue&&(I(oe,d.multiplyMatrices(u,LS)),I(oe,d.multiplyMatrices(u,DS)))}}function F(Y,ne){for(let ee of Y)if(ee.type==="pick"&&y.set(ee.id,D),ee.type==="load"&&A.push(kt(tt({},ee),{t:0})),ee.type==="full"&&ee.taken)for(let O of ee.taken)E.push({bay:ee.bay,color:ee.color,from:{x:O%ne.cols+.5,z:Math.floor(O/ne.cols)+.5},t:0})}function z(Y,ne){Y.stacks.forEach((ee,O)=>{let se=O%Y.cols+.5,oe=Math.floor(O/Y.cols)+.5;ee.forEach((ve,ue)=>{let Re=Y.parcels.get(ve),ae=Re.seed;L(se+(ae-.5)*.08,Ft/2+ue*Ft,oe+(ae*7%1-.5)*.08,(ae-.5)*.35,1,Re.color,ne(Re.color),!0,null,Re.vip)})})}function C(Y,ne){for(let ee of Y.parcels.values()){if(ee.state!=="flying")continue;let O=Bu(ee),se=ee.cell%Y.cols+.5,oe=Math.floor(ee.cell/Y.cols)+.5,ve=Ft/2+Y.stacks[ee.cell].length*Ft,ue=ee.from.y===void 0?1.1:ee.from.y,Re=ue>2?.3:1.4;L(ee.from.x+(se-ee.from.x)*O,ue+(ve-ue)*O+Math.sin(O*Math.PI)*Re,ee.from.z+(oe-ee.from.z)*O,O*3,1,ee.color,ne(ee.color),!0,null,ee.vip)}}function B(Y,ne){for(let ee of[Y.player,...Y.helpers]){let O=ee.kind==="cat"?.05:.34,se=ee.x-Math.sin(ee.facing)*O,oe=ee.z-Math.cos(ee.facing)*O,ve={x:Math.cos(ee.facing),z:-Math.sin(ee.facing)},ue=(ee.kind==="cat"?.5:ee.kind==="player"?.72:.62)+ne(ee);ee.carry.forEach((Re,ae)=>{let fe=Y.parcels.get(Re),Ae=ee.kind==="cat"?0:(ae%2===0?-1:1)*.13,Se=ee.kind==="cat"?ae:Math.floor(ae/2),ge=y.get(Re),Be=ge===void 0?1:Math.min(1,(D-ge)/PS),Te=Ju*(Be<1?Math.max(.2,NS(Be)):1);L(se+ve.x*Ae,ue+Se*Ft*Ju,oe+ve.z*Ae,ee.facing,Te,fe.color,!1,!1,Zt[fe.color],fe.vip)})}}function X(Y,ne,ee){A=A.filter(O=>(O.t+=ne)<fm);for(let O of A){let se=ee(O.bay,Y),oe=O.t/fm;L(O.from.x+(se.x-O.from.x)*oe,1+Math.sin(oe*Math.PI)*.8,O.from.z+(se.z-O.from.z)*oe,0,Ju*1.2,O.color,!1,!1,Zt[O.color])}E=E.filter(O=>(O.t+=ne)<pm);for(let O of E){let se=ee(O.bay,Y),oe=O.t/pm;L(O.from.x+(se.x-O.from.x)*oe,.6+Math.sin(oe*Math.PI)*2.2,O.from.z+(se.z-O.from.z)*oe,oe*6,.8,O.color,!0,!1)}}function V(Y){w=w.filter(ne=>(ne.t+=Y)<IS);for(let ne of w)ne.vy-=9.8*Y,ne.x+=ne.vx*Y,ne.y=Math.max(Ft/2,ne.y+ne.vy*Y),ne.z+=ne.vz*Y,ne.y<=Ft/2&&(ne.vx*=.8,ne.vz*=.8,ne.vy=Math.abs(ne.vy)*.35),L(ne.x,ne.y,ne.z,ne.rot+ne.t*ne.spin,1,ne.c,!1)}function re(Y){for(let ne of Y.entries)for(let ee=0;ee<9;ee++){let O=ne.x0===void 0?ne.x:ne.x0+Math.random()*(ne.x1-ne.x0),se=Y.cols/2+(Math.random()-.5)*Y.cols,oe=Y.rows*(.45+Math.random()*.45);w.push({x:O,y:ne.kind==="rail"?2.5:1.2,z:ne.z,vx:(se-O)*.9,vy:4+Math.random()*3,vz:(oe-ne.z)*.9,rot:Math.random()*6,spin:(Math.random()-.5)*8,c:Math.floor(Math.random()*Y.colorCount),t:0})}}function Q(Y,ne,ee,O,se){D+=ee,F(ne,Y),v=0,_=0,b.fill(0),a=null;let oe=bi(Y),ve=ue=>(oe.get(ue)||0)>0;if(z(Y,ve),C(Y,ve),B(Y,se),X(Y,ee,O),V(ee),t.count=v,i.count=_,o.visible=!!a,a&&(o.position.set(a.x,a.y+1.1,a.z),o.material.opacity=.45+.2*Math.sin(D*7)),l.forEach((ue,Re)=>{ue.count=b[Re],ue.instanceMatrix.needsUpdate=!0}),t.instanceMatrix.needsUpdate=!0,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),t.instanceColor&&(t.instanceColor.needsUpdate=!0),y.size>200)for(let ue of[...y.keys()].slice(0,100))y.delete(ue)}function te(){y.clear(),A=[],E=[],w=[]}return{sync:Q,burst:re,reset:te}}var Vr={call:{word:"\u8F66",icon:"truck",color:"#2e6fdb",name:"\u53EB\u6765\u4E00\u8F86\u5927\u8F66\uFF01"},doors:{word:"\u95E8",icon:"door",color:"#d64533",name:"\u5173\u95E8 8 \u79D2\uFF01"},packer:{word:"\u538B",icon:"packer",color:"#8a5a3c",name:"\u6253\u5305\u673A\uFF01"},boost:{word:"\u5FEB",icon:"bolt",color:"#14a37f",name:"\u52A0\u901F 15 \u79D2\uFF01"}},Wl=.72,US=6;function OS(n){let e=Ji();e.width=e.height=64;let t=e.getContext("2d");t.fillStyle=n.color,Gl(t,2,2,60,60,12),t.fill(),t.lineWidth=5,t.strokeStyle="#ffffff",t.stroke(),Hi()?Ur(t,n.icon,32,32,40,"#ffffff",n.color):(t.fillStyle="#ffffff",t.font=`bold 40px ${Ki}`,t.textAlign="center",t.textBaseline="middle",t.fillText(J(n.word),32,35));let i=new yn(e);return i.colorSpace=Mt,i}function gm(n){let e=Object.fromEntries(Object.entries(Vr).map(([l,u])=>[l,at({map:OS(u)})])),t=new ct(Wl,Wl,Wl),i=new an(.32,.5,2.6,16,1,!0),r=new Bn(.5,.62,40,1,0,Math.PI*2),s=new Map;function o(l){let u=Vr[l.type],d=new ft,h=new Ne(t,e[l.type]);d.add(h);let f=new Ne(i,new ot({color:u.color,transparent:!0,opacity:.35,depthWrite:!1,side:en}));d.add(f);let g=new Ne(r,new ot({color:u.color,transparent:!0,opacity:.8,depthWrite:!1,side:en}));return g.rotation.x=-Math.PI/2,n.add(g),n.add(d),{g:d,cube:h,beam:f,ring:g,steps:-1}}function a(l,u){let d=new Set(l.boxes.map(h=>h.id));for(let[h,f]of s)d.has(h)||(n.remove(f.g),n.remove(f.ring),f.steps>=0&&f.ring.geometry.dispose(),f.beam.material.dispose(),f.ring.material.dispose(),s.delete(h));for(let h of l.boxes){s.has(h.id)||s.set(h.id,o(h));let f=s.get(h.id),g=l.stacks[h.cell].length*Ft+Wl/2,x=Math.min(1,(l.t-h.born)/Ol),m=g+(1-x*x)*US;f.g.position.set(h.x,m+(x>=1?Math.abs(Math.sin(u*4))*.12:0),h.z),f.cube.rotation.y=u*1.5,f.beam.position.y=1.3,f.beam.material.opacity=.25+.15*Math.sin(u*6);let p=Math.max(0,(h.until-l.t)/Ul),y=Math.ceil(p*40);y!==f.steps&&(f.steps>=0&&f.ring.geometry.dispose(),f.ring.geometry=new Bn(.5,.62,40,1,0,Math.PI*2*Math.max(1,y)/40),f.steps=y),f.ring.position.set(h.x,.03+l.stacks[h.cell].length*Ft,h.z);let A=h.until-l.t<3&&Math.sin(u*16)>0;f.g.visible=!A||x<1}}function c(){for(let l of s.values())n.remove(l.g),n.remove(l.ring),l.steps>=0&&l.ring.geometry.dispose();s.clear()}return{sync:a,reset:c}}function Qi(n,e=new Set){n.traverse(t=>{if(t===n)return;t.isInstancedMesh&&t.dispose(),t.geometry&&!e.has(t.geometry)&&t.geometry.dispose();let i=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let r of i)e.has(r)||(r.map&&!e.has(r.map)&&r.map.dispose(),r.dispose())}),n.clear()}var FS={door:un.door,window:"#7cc0e8",belt:"#45474d",rail:"#3d3f46"},Wr=.7,oo=2.5;function Mn(n,e,t,i){let r=new Ne(new ct(...t),e);return r.position.set(...i),n.add(r),r}function BS(n){let e=[];for(let i=0;i<=n.cols;i++)e.push(i,.005,0,i,.005,n.rows);for(let i=0;i<=n.rows;i++)e.push(0,.005,i,n.cols,.005,i);let t=new Tt;return t.setAttribute("position",new ut(e,3)),new Di(t,new gi({color:un.grid}))}function kS(n,e){let t=new ft,i=at({color:FS[n.kind]});if(n.kind==="rail")return zS(n,e,i);let r=n.x<=0||n.x>=e.cols,s=.9+n.w*.5;if(Mn(t,i,r?[.3,.95,s]:[s,.95,.3],[n.x,.48,n.z]),n.kind==="belt"){let a=at({color:"#f5c542"});Mn(t,a,r?[.32,.1,s]:[s,.1,.32],[n.x,.98,n.z])}if(n.kind==="door"){let a=at({color:un.accent});Mn(t,a,r?[.34,.16,s+.1]:[s+.1,.16,.34],[n.x,1.02,n.z])}return t}function zS(n,e,t){let i=new ft,r=s=>at({color:s,transparent:!0,opacity:.45,depthWrite:!1});Mn(i,r("#3d3f46"),[e.cols+.2,.08,.1],[e.cols/2,oo+.12,n.z]),Mn(i,r("#2a2c31"),[n.x1-n.x0,.08,.3],[(n.x0+n.x1)/2,oo,n.z]);for(let s of[-1,1])Mn(i,r("#f5c542"),[n.x1-n.x0,.05,.04],[(n.x0+n.x1)/2,oo+.05,n.z+s*.16]);for(let s of[0,e.cols])Mn(i,t,[.16,oo+.2,.16],[s,(oo+.2)/2,n.z]);return i}function HS(n,e){let t=new ft,i=at({color:un.wood}),r=at({color:un.woodDark});for(let[s,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])Mn(t,r,[.08,1.3,.08],[n+.5+s*.42,.65,e+.5+o*.42]);for(let s of[.12,.62,1.12])Mn(t,i,[.94,.07,.94],[n+.5,s,e+.5]);return t}function xm(n,e){let t=new ft;n.add(t);let i=new ft;t.add(i);let r=new ft;t.add(r);let s=Zt.map((d,h)=>dm(h)),o=new ot({color:"#d64533",transparent:!0,opacity:.85}),a=[],c="";function l(d){Qi(i,new Set([o]));let h=new Ne(new zt(d.cols,d.rows),at({color:un.floor}));h.rotation.x=-Math.PI/2,h.position.set(d.cols/2,0,d.rows/2),i.add(h);let f=new Ne(new zt(d.cols,2),at({color:un.apron}));f.rotation.x=-Math.PI/2,f.position.set(d.cols/2,.002,d.rows-1),i.add(f),i.add(BS(d));let g=at({color:un.wall});Mn(i,g,[d.cols+.4,Wr,.2],[d.cols/2,Wr/2,-.1]),Mn(i,g,[.2,Wr,d.rows],[-.1,Wr/2,d.rows/2]),Mn(i,g,[.2,Wr,d.rows],[d.cols+.1,Wr/2,d.rows/2]),a=[];for(let x of d.entries){i.add(kS(x,d));let m=x.x<=0||x.x>=d.cols,p=x.kind==="rail"?x.x1-x.x0:1.2+x.w*.5,y=new Ne(new ct(m?.36:p,.18,m?p:.36),o);y.position.set(x.kind==="rail"?(x.x0+x.x1)/2:x.x,x.kind==="rail"?2.7:1.2,x.z),y.visible=!1,i.add(y),a.push(y)}d.shelf.forEach((x,m)=>{let p=m%d.cols,y=Math.floor(m/d.cols),A=d.lockers.some(E=>E.cx===p&&E.cz===y);x&&!A&&i.add(HS(p,y))}),Qi(r,new Set(s));for(let x of d.bays){let m=x.pad.x1-x.pad.x0,p=x.pad.z1-x.pad.z0,y=new Ne(new zt(m,p),new ot({transparent:!0,opacity:.4,color:"#ffffff",depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(x.pad.x0+m/2,.012,x.pad.z0+p/2);let A=new Ne(new zt(Math.min(m,p)*.9,Math.min(m,p)*.9),new ot({transparent:!0,depthWrite:!1,map:s[0]}));A.rotation.x=-Math.PI/2,A.position.set(x.pad.x0+m/2,.014,x.pad.z0+p/2);let E=new ft;E.add(y,A),E.userData={bay:x.index,base:y,num:A},r.add(E)}c=`${d.layoutName}|${d.bays.length}`}l(e);function u(d,h,f){c!==`${d.layoutName}|${d.bays.length}`&&l(d);let g=d.t<d.effects.closedUntil;for(let x of a)x.visible=g&&Math.sin(h*6)>-.6;for(let x of r.children){let m=d.bays[x.userData.bay],p=m&&m.phase==="docked"&&m.truck;if(x.visible=!!p,!p)continue;let y=m.truck.color;x.userData.base.material.color.set(Zt[y]),x.userData.num.material.map=s[y];let A=f.has(y);x.userData.base.material.opacity=A?.55+.3*Math.sin(h*9):.38}}return{sync:u,rebuild:l}}var GS=1.35,VS=12;function ym(n){let e=Qu("#2f6fd6",un.accent,GS);n.add(e);let t=new Ne(new Bn(.94,1,48),new ot({color:"#2b4c7e",transparent:!0,opacity:.28,depthWrite:!1}));t.rotation.x=-Math.PI/2,n.add(t);let i=new Map,r=new Map,s=d=>{n.remove(d),Qi(d),d.geometry&&d.geometry.dispose(),d.material&&d.material.dispose()};function o(){for(let d of i.values())s(d);i.clear(),r.clear()}function a(d,h){let f=Math.floor(h.x),g=Math.floor(h.z);return f<0||g<0||f>=d.cols||g>=d.rows?0:Math.min(3,d.stacks[g*d.cols+f].length)*Ft*.92}function c(d,h,f){let g=a(d,h),x=r.has(h)?r.get(h):g,m=x+(g-x)*Math.min(1,f*VS);return r.set(h,m),m}function l(d,h,f){_m(e,d.player,c(d,d.player,h),f);let g=d.player.radius+.5;t.scale.setScalar(g),t.position.set(d.player.x,.02,d.player.z),t.material.opacity=d.player.carry.length>=d.player.capacity?.12:.28;for(let x of d.helpers){if(!i.has(x)){let m=WS(x.kind);n.add(m),i.set(x,m)}_m(i.get(x),x,c(d,x,h),f)}for(let[x,m]of i)d.helpers.includes(x)||(s(m),i.delete(x))}return{sync:l,reset:o,heightOf:d=>r.get(d)||0}}function _m(n,e,t,i){let r=e.moving!==!1;n.position.set(e.x,t+(r?Math.abs(Math.sin(i*14))*.04:0),e.z),n.rotation.y=e.facing}function Qu(n,e,t=1){let i=new ft,r=new Ne(new Ms(.24,.42,4,10),at({color:n}));r.position.y=.48,i.add(r);let s=new Ne(new an(.255,.255,.18,14),at({color:"#ffd23f"}));s.position.y=.5,i.add(s);let o=new Ne(new an(.2,.22,.12,12),at({color:e}));o.position.y=.86,i.add(o);let a=new Ne(new ct(.1,.06,.16),at({color:e}));a.position.set(0,.84,.2),i.add(a);let c=new Ne(new ni(.3,20),new ot({color:"#000000",transparent:!0,opacity:.2,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.y=.012,i.add(c),i.scale.setScalar(t),i}function WS(n){return n==="cat"?YS():n==="robot"?XS():n==="temp"?Qu("#d6632f","#2c241b",1.05):Qu("#5c7a5c","#d9d2c5",1.05)}function XS(){let n=new ft,e=at({color:"#9aa3ad"}),t=new Ne(new ct(.5,.5,.42),e);t.position.y=.42,n.add(t);let i=new Ne(new ct(.36,.24,.32),e);i.position.y=.8,n.add(i);let r=new Ne(new ct(.26,.07,.04),new ot({color:"#3fb8ff"}));r.position.set(0,.82,.17),n.add(r);let s=at({color:"#2d2b29"});for(let o of[-1,1]){let a=new Ne(new an(.12,.12,.08,12),s);a.rotation.z=Math.PI/2,a.position.set(o*.27,.12,0),n.add(a)}return n.scale.setScalar(1.1),n}function YS(){let n=new ft,e=at({color:un.accent}),t=new Ne(new ct(.36,.28,.56),e);t.position.y=.22,n.add(t);let i=new Ne(new ct(.32,.28,.28),e);i.position.set(0,.42,.28),n.add(i);for(let s of[-1,1]){let o=new Ne(new Ss(.07,.14,4),e);o.position.set(s*.09,.62,.28),n.add(o)}let r=new Ne(new ct(.08,.08,.36),e);return r.position.set(0,.38,-.36),r.rotation.x=.7,n.add(r),n.scale.setScalar(1.2),n}var qS=.45,ZS=3.2,Xl=3,$S=10,eh=.18;function Mm(n,e){let t=new ft;n.add(t);let i=[],r="";function s(l){Qi(t),i=l.bays.map(u=>u.kind==="locker"?KS(t,u):JS(t,u,l)),r=`${l.layoutName}|${l.bays.length}`}s(e);function o(l,u,d,h){r!==`${l.layoutName}|${l.bays.length}`&&s(l);for(let f of u){let g=i[f.bay];g&&(f.type==="arrive"&&(g.arriveT=0),f.type==="load"&&(g.sink=eh))}l.bays.forEach((f,g)=>f.kind==="locker"?tb(i[g],f,d,h):QS(i[g],f,d,h))}function a(l,u){let d=i[l];return d?d.kind==="locker"?{x:d.group.position.x,z:d.group.position.z}:{x:d.group.position.x,z:u.rows+1}:{x:u.cols/2,z:u.rows+1}}function c(l){let u=i[l];if(!u)return null;let d=new G;return u.board.getWorldPosition(d),d}return{sync:o,cargoPoint:a,boardPoint:c,rebuild:s}}function Sm(n,e,t,i){let r=new Ne(new zt(e,.2),new ot({color:"#2c241b",depthTest:!1,transparent:!0,opacity:.55}));r.position.set(0,t,i),r.renderOrder=9,n.add(r);let s=new Ne(new zt(e-.06,.13),new ot({color:"#3a7d44",depthTest:!1,transparent:!0}));return s.position.set(0,t,i+.01),s.renderOrder=10,n.add(s),{bg:r,fg:s,width:e-.06}}function JS(n,e,t){let i=new ft,r=t.rows+1.25;i.position.set(e.x,0,r),n.add(i);let s=new ft;i.add(s);let o=Math.min(1.75,e.half*2-.05),a=at({color:"#ffffff"}),c=new Ne(new ct(o,.18,1.5),at({color:"#5d5a55"}));c.position.set(0,.35,-.1),s.add(c);for(let x of[-1,1]){let m=new Ne(new ct(.08,.36,1.5),a);m.position.set(x*(o/2-.04),.6,-.1),s.add(m)}let l=new Ne(new ct(o*.92,.75,.6),a);l.position.set(0,.62,.95),s.add(l);let u=new Ne(new ct(o*.94,.12,.62),at({color:"#ffd23f"}));u.position.set(0,.86,.95),s.add(u);let d=at({color:"#2d2b29"});for(let[x,m]of[[-1,-.5],[1,-.5],[-1,.9],[1,.9]]){let p=new Ne(new an(.16,.16,.1,12),d);p.rotation.z=Math.PI/2,p.position.set(x*(o/2),.16,m),i.add(p)}let h=new ei(new ct(.3,.24,.3),at(),24);h.frustumCulled=!1,s.add(h);let f=$u(1.5,.62);f.position.set(0,1.75,.4),i.add(f);let g=Sm(i,Math.min(1.5,o),1.32,.4);return{kind:"truck",group:i,body:s,bodyMat:a,stripe:u,slots:h,board:f,wait:g,width:o,arriveT:1,baseZ:r,sink:0}}function KS(n,e){let t=new ft;t.position.set(e.cabinet.cx+.5,0,e.cabinet.cz+.5),n.add(t);let i=at({color:"#5f84a8"}),r=new ft;t.add(r);let s=new Ne(new ct(.92,1.5,.92),i);s.position.y=.75,r.add(s);let o=at({color:"#7fa3c6"}),a={x:e.pad.x0+.5-(e.cabinet.cx+.5),z:e.pad.z0+.5-(e.cabinet.cz+.5)};for(let u=0;u<3;u++)for(let d=0;d<2;d++){let h=new Ne(new ct(a.x?.04:.36,.38,a.x?.36:.04),o),f=(d-.5)*.4;h.position.set(a.x?a.x*.47:f,.3+u*.45,a.x?f:a.z*.47),r.add(h)}let c=$u(1.3,.54);c.position.set(0,2,0),t.add(c);let l=Sm(t,1.1,1.62,.3);return{kind:"locker",group:t,body:r,board:c,wait:l,arriveT:1,sink:0}}function bm(n,e,t){let i=Math.max(0,e.waitLeft/e.patience),r=n.wait;r.fg.scale.x=Math.max(.001,i),r.fg.position.x=-(1-i)*r.width/2;let s=e.waitLeft<$S,o=s&&Math.sin(t*14)>0;return r.fg.material.color.set(s?o?"#ff5a45":"#ffd0c8":i<.5?"#f0a020":"#3a7d44"),s}function QS(n,e,t,i){n.arriveT=Math.min(1,n.arriveT+t/qS),n.sink=Math.max(0,n.sink-t);let r=e.phase!=="empty"&&e.truck;if(n.group.visible=!!r,!r)return;let s=e.phase==="leaving"?1-Math.max(0,e.timer):0,o=1-nb(n.arriveT);n.group.position.set(e.x,0,n.baseZ+(s+o)*ZS),n.body.position.y=-Math.sin(n.sink/eh*Math.PI)*.08;let a=e.truck,l=bm(n,a,i)&&e.phase==="docked"?.25+.25*Math.sin(i*14):0;n.bodyMat.color.set(Zt[a.color]).lerp(new Oe("#ffffff"),l),n.stripe.visible=!!(a.express||a.called),Vl(n.board,{color:a.color,text:`${a.load}/${a.cap}`,tag:a.express?J("\u6025"):a.called?J("\u53EB"):"",icon:a.express?"clock":a.called?"star":""}),n.wait.bg.visible=e.phase==="docked",n.wait.fg.visible=e.phase==="docked",eb(n,a)}var ju=new $e,vm=new Oe,jS=new G(.9,.15,.9);function eb(n,e){let t=Math.min(24,e.cap),i=Math.ceil(t/Xl);for(let r=0;r<t;r++){let s=r%Xl,o=Math.floor(r/Xl),a=(s-(Xl-1)/2)*.4,c=-.75+(o+.5)*(1.4/Math.max(i,3)),l=r<e.load;ju.makeTranslation(a,l?.57:.46,c),l||ju.scale(jS),n.slots.setMatrixAt(r,ju),n.slots.setColorAt(r,l?vm.set(Zt[e.color]):vm.set("#8c8780"))}n.slots.count=t,n.slots.instanceMatrix.needsUpdate=!0,n.slots.instanceColor&&(n.slots.instanceColor.needsUpdate=!0)}function tb(n,e,t,i){n.sink=Math.max(0,n.sink-t),n.body.position.y=Math.sin(n.sink/eh*Math.PI)*.05;let r=e.truck,s=e.phase==="docked"&&r;s?(Vl(n.board,{color:r.color,text:`${r.load}/${r.cap}`}),bm(n,r,i)):Vl(n.board,{color:-1,text:J("\u53D6\u4EF6\u4E2D\u2026")}),n.wait.bg.visible=!!s,n.wait.fg.visible=!!s}function nb(n){return 1-(1-n)**3}var Xr=260,th=220,nh=7;function Em(n,e,t,i){let r={w:i.cols+2,d:i.rows+3},s=new Float32Array(Xr*6),o=new Tt;o.setAttribute("position",new Qt(s,3));let a=new Di(o,new gi({color:"#7b98b8",transparent:!0,opacity:.55}));a.frustumCulled=!1,n.add(a);let c=new Float32Array(th*3),l=new Tt;l.setAttribute("position",new Qt(c,3));let u=(()=>{let v=Ji();v.width=v.height=32;let _=v.getContext("2d"),b=_.createRadialGradient(16,16,2,16,16,15);return b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=b,_.fillRect(0,0,32,32),new yn(v)})(),d=new xs(l,new Tr({color:"#7f9ec0",size:9,sizeAttenuation:!1,map:u,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,n.add(d);let h=(v,_,b)=>{v[_*b]=Math.random()*r.w-1,v[_*b+1]=Math.random()*nh,v[_*b+2]=Math.random()*r.d-1};for(let v=0;v<Xr;v++)h(s,v,6);for(let v=0;v<th;v++)h(c,v,3);let f=e.color.clone(),g=t.color.clone(),x=new Oe("#fff0d2"),m=new Oe("#ffc98a"),p=new Oe("#e6f0ff"),y=new Oe;function A(v,_,b){let D=b==="wind"?9:.6,I=b==="wind"?-1.2:-11,L=b==="wind"?1.6:.45;for(let F=0;F<Xr;F++){let z=F*6;if(F>=_){s[z+1]=s[z+4]=-50;continue}let C=s[z]+D*v,B=s[z+1]+I*v,X=s[z+2];(B<0||C>r.w)&&(C=b==="wind"?-1-Math.random()*2:Math.random()*r.w-1,B=b==="wind"?Math.random()*3+.3:nh,X=Math.random()*r.d-1);let V=Math.hypot(D,I);s[z]=C,s[z+1]=B,s[z+2]=X,s[z+3]=C-D/V*L,s[z+4]=B-I/V*L,s[z+5]=X}o.attributes.position.needsUpdate=!0}function E(v,_){for(let b=0;b<th;b++){let D=b*3;c[D]+=Math.sin(_*1.3+b)*.3*v,c[D+1]-=1.1*v,c[D+1]<0&&(c[D]=Math.random()*r.w-1,c[D+1]=nh,c[D+2]=Math.random()*r.d-1)}l.attributes.position.needsUpdate=!0}function w(v,_,b){let D=v.weather?v.weather.id:"sunny",I=v.t<v.effects.rainUntil,L=D==="windy"?"wind":"rain",F=I?Xr:D==="drizzle"?Math.round(Xr*.35):D==="windy"?Math.round(Xr*.4):0;a.visible=F>0,a.material.color.set(L==="wind"&&!I?"#a59a85":"#6f8fb3"),a.visible&&A(_,F,I?"rain":L),d.visible=D==="snow",d.visible&&E(_,b);let z=D==="hot"?1:0;e.color.copy(f).lerp(D==="snow"?p:x,D==="snow"?1:z),t.color.copy(g).lerp(m,z*.8),n.background.copy(y.set(I?Hr.storm:Hr[D]||Hr.sunny))}return{sync:w}}var Tm=Math.PI/180,Yl=52*Tm,ib=44*Tm,rb=1.5,sb=.12,ob=.1,wm=.2,ab=.5;function Am(n,e,t={}){let i=new ml({canvas:n,antialias:!0});i.setPixelRatio(Math.min(t.pixelRatio||1,2));let r={top:sb,bottom:ob},s=new Li;s.background=new Oe(Hr.sunny);let o=new ii(-5,5,5,-5,.1,100),{hemi:a,sun:c}=rm(s,i),l=0,u=xm(s,e),d=mm(s),h=ym(s),f=Mm(s,e),g=Em(s,a,c,e),x=gm(s);Hl(s);let m={w:1,h:1},p={left:0,amp:0},y=Yl,A=0,E=e;function w(C,B){i.setSize(C,B,!1),m.w=C,m.h=B,v(E,0)}function v(C,B){let X=Math.min(1,nn(C)/C.storageCap),V=Yl+(ib-Yl)*Math.min(1,Math.max(0,(X-.55)/.45));y+=(V-y)*Math.min(1,B*rb);let re=new G(C.cols/2,0,C.rows/2+1);if(o.position.set(re.x,re.y+30*Math.sin(y),re.z+30*Math.cos(y)),o.lookAt(re),lb(o,C,m.w/m.h,r),p.left>0){p.left-=B;let Q=p.amp*Math.max(0,p.left/wm),te=(Math.random()-.5)*2*Q,Y=(Math.random()-.5)*2*Q;o.left+=te,o.right+=te,o.top+=Y,o.bottom+=Y,o.updateProjectionMatrix()}}function _(C,B,X){E=C,A+=X;let V=new Set,re=Fr(C);for(let Q of C.player.carry){let te=C.parcels.get(Q).color;re.has(te)&&V.add(te)}f.sync(C,B,X,A),h.sync(C,X,A),d.sync(C,B,X,f.cargoPoint,h.heightOf),u.sync(C,A,V),g.sync(C,X,A),x.sync(C,A),v(C,X),l+=X,l>=ab&&(l=0,Hl(s)),i.render(s,o)}function b(C){E=C,u.rebuild(C),h.reset(),f.rebuild(C),d.reset(),x.reset(),y=Yl,Hl(s)}function D(C,B,X){let V=new G(C,B,X).project(o);return{x:(V.x+1)/2*m.w,y:(1-V.y)/2*m.h}}function I(C){let B=f.boardPoint(C);return B?D(B.x,B.y,B.z):null}function L(C=.12){p.amp=p.left>0?Math.max(C,p.amp):C,p.left=wm}function F(C){d.burst(C),L(.3)}function z(C,B){r.top=Math.min(.3,Math.max(0,C/Math.max(1,m.h))),r.bottom=Math.min(.25,Math.max(0,B/Math.max(1,m.h))),v(E,0)}return{renderer:i,resize:w,setInsets:z,sync:_,reset:b,toScreen:D,boardScreen:I,shake:L,boom:F,heightOf:h.heightOf}}function lb(n,e,t,i){n.updateMatrixWorld();let r=n.matrixWorldInverse,s=[[-.4,0,-.6],[e.cols+.4,0,-.6],[-.4,0,e.rows+2.6],[e.cols+.4,0,e.rows+2.6],[-.4,1.8,-.6],[e.cols+.4,1.8,-.6],[-.4,2.2,e.rows+1.6],[e.cols+.4,2.2,e.rows+1.6]],o=1/0,a=-1/0,c=1/0,l=-1/0,u=new G;for(let m of s)u.set(m[0],m[1],m[2]).applyMatrix4(r),o=Math.min(o,u.x),a=Math.max(a,u.x),c=Math.min(c,u.y),l=Math.max(l,u.y);let d=a-o,h=(l-c)*1.03/(1-i.top-i.bottom);d/h>t?h=d/t:d=h*t;let f=(o+a)/2,x=l+h*i.top-h/2;n.left=f-d/2,n.right=f+d/2,n.top=x+h/2,n.bottom=x-h/2,n.updateProjectionMatrix()}var cb=4.5;function Rm({view:n,ui:e,load:t,save:i,storageKey:r,enabled:s}){let o=t(r,{}),a=null;function c(g){o[g]||(o[g]=!0,i(r,o))}let l=(g,x,m,p)=>(c(g),{key:g,text:x,at:m,until:p+cb,fixed:!0}),u=g=>n.toScreen((g.pad.x0+g.pad.x1)/2,.2,(g.pad.z0+g.pad.z1)/2);function d(g){let x=bi(g),m=0,p=null;return g.stacks.forEach((y,A)=>{if(!y.length)return;let E=g.parcels.get(y[y.length-1]).color;(x.get(E)||0)>0||(m+=1,p||(p={idx:A,h:y.length}))}),m<3||!p?null:n.toScreen(p.idx%g.cols+.5,p.h*Ft+.4,Math.floor(p.idx/g.cols)+.5)}function h(g,x){let m=g.player;if(m.enclosed)return{key:"enclosed",text:J("\u88AB\u5305\u88F9\u56F4\u4F4F\u4E86\uFF0C\u6309\u4F4F\u5F80\u5916\u8D70\uFF08\u4F1A\u6162\uFF09"),at:n.toScreen(m.x,2.1+n.heightOf(m),m.z)};if(a&&a.until>x)return a;let p=Fr(g),y=m.carry.map(v=>g.parcels.get(v).color).filter(v=>p.has(v));if(!o.loaded&&y.length){let v=g.bays.find(_=>_.phase==="docked"&&_.truck&&_.truck.color===y[0]);if(v)return{key:"load",text:J("\u7AD9\u8FDB\u8FD9\u5757\u5730\u6807\u5C31\u88C5\u8F66"),at:u(v),until:x+.2}}if(!o.gray&&g.t>6){let v=d(g);if(v)return l("gray",J("\u7EB8\u7BB1\u8272\u7684 = \u73B0\u5728\u6CA1\u8F66\u8981\uFF0C\u5148\u522B\u7BA1"),v,x)}let A=g.boxes.find(v=>g.t>=v.born+.6);if(!o.box&&A)return l("box",J("\u9053\u5177\u7BB1\uFF01\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548"),n.toScreen(A.x,g.stacks[A.cell].length*Ft+1.2,A.z),x);if(!o.vip){let v=[...g.parcels.values()].find(_=>_.vip&&_.state==="floor");if(v){let _=v.cell%g.cols+.5,b=Math.floor(v.cell/g.cols)+.5,D=g.stacks[v.cell].length;return l("vip",J("\u53D1\u91D1\u5149\u7684\u662F VIP \u6025\u4EF6\uFF0C25 \u79D2\u5185\u9001\u4E0A\u8F66\u6709\u5927\u5956"),n.toScreen(_,D*Ft+.4,b),x)}}let E=g.bays.find(v=>v.phase==="docked"&&v.truck&&v.truck.express);if(!o.express&&E)return l("express",J("\u6025\u5355\u8F66\uFF1A25 \u79D2\u5185\u88C5\u6EE1\uFF0C\u5E26\u8D70\u5730\u4E0A 8 \u4EF6"),u(E),x);let w=g.bays.find(v=>v.kind==="locker"&&v.phase==="docked");return!o.locker&&w?l("locker",J("\u5FEB\u9012\u67DC\u4E5F\u8981\u4EF6\uFF0C\u7AD9\u5230\u67DC\u5B50\u524D\u9762\u653E"),u(w),x):null}function f(g,x,m){if(!s||!m){e.hint(null);return}let p=h(g,x);p&&p.fixed&&a&&a.key===p.key&&(p.at=a.at),a=p,e.hint(a?a.text:null,a?a.at:null)}return{update:f,markLoaded:()=>c("loaded"),reset:()=>{a=null}}}var ih="kg2-mute",Cm=ih,Pm=.5,Lm=[1,3,6,10],Dm=[1,4,8],ub=["full","express","miss","forecast","event","burst","boom","win","click"],Im=(n,e)=>n.reduce((t,i)=>Math.abs(i-e)<Math.abs(t-e)?i:t),ER=[...Lm.map(n=>({name:`pick${n}`,seconds:.14,play:e=>e.pick(n)})),...Dm.map(n=>({name:`load${n}`,seconds:.16,play:e=>e.load(n)})),{name:"full",seconds:.48,play:n=>n.full()},{name:"express",seconds:.52,play:n=>n.express()},{name:"miss",seconds:.44,play:n=>n.miss()},{name:"forecast",seconds:.32,play:n=>n.forecast()},{name:"event",seconds:.5,play:n=>n.event()},{name:"burst",seconds:.52,play:n=>n.burst()},{name:"boom",seconds:.95,play:n=>n.boom()},{name:"win",seconds:.65,play:n=>n.win()},{name:"click",seconds:.08,play:n=>n.click()}];function hb(n,e){let t=null,i=null,r=null;function s(){if(!t){if(t=n(),!t)return;i=t.createGain(),i.gain.value=e()?0:Pm,i.connect(t.destination)}if(!(typeof OfflineAudioContext!="undefined"&&t instanceof OfflineAudioContext)&&t.state==="suspended"&&t.resume){let u=t.resume();u&&u.catch&&u.catch(()=>{})}}function o(l,u,{type:d="sine",vol:h=.3,slide:f=0,delay:g=0}={}){if(!t||e())return;let x=t.currentTime+g,m=t.createOscillator(),p=t.createGain();m.type=d,m.frequency.setValueAtTime(l,x),f&&m.frequency.exponentialRampToValueAtTime(Math.max(30,l*f),x+u),p.gain.setValueAtTime(1e-4,x),p.gain.exponentialRampToValueAtTime(h,x+.012),p.gain.exponentialRampToValueAtTime(1e-4,x+u),m.connect(p),p.connect(i),m.start(x),m.stop(x+u+.03)}function a(l,u,d){if(!t||e())return;if(!r){r=t.createBuffer(1,t.sampleRate,t.sampleRate);let m=r.getChannelData(0);for(let p=0;p<m.length;p++)m[p]=Math.random()*2-1}let h=t.currentTime,f=t.createBufferSource();f.buffer=r;let g=t.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(d,h),g.frequency.exponentialRampToValueAtTime(80,h+l);let x=t.createGain();x.gain.setValueAtTime(u,h),x.gain.exponentialRampToValueAtTime(1e-4,h+l),f.connect(g),g.connect(x),x.connect(i),f.start(h),f.stop(h+l)}let c=(l,u,d)=>l.forEach((h,f)=>o(h,.18,kt(tt({},d),{delay:f*u})));return{unlock:s,pick:l=>o(620+Math.min(l,10)*60,.07,{type:"triangle",vol:.16}),load:l=>o(300+Math.min(l,8)*25,.1,{type:"square",vol:.07,slide:.6}),full:()=>c([523,659,784,1046],.07,{type:"triangle",vol:.18}),express:()=>c([659,784,988,1318,1568],.06,{type:"triangle",vol:.2}),miss:()=>o(170,.38,{type:"sawtooth",vol:.09,slide:.65}),forecast:()=>{o(880,.1,{vol:.14}),o(660,.14,{vol:.14,delay:.13})},event:()=>o(392,.45,{type:"sawtooth",vol:.09,slide:1.5}),burst:()=>a(.5,.25,1800),boom:()=>{a(.9,.55,900),o(95,.8,{vol:.45,slide:.45})},win:()=>c([523,659,784,1046,1318],.09,{type:"triangle",vol:.2}),click:()=>o(1100,.05,{vol:.08}),setMuted(l){i&&(i.gain.value=l?0:Pm)},state:()=>t?t.state:"none"}}function Nm(n){let e=n.load(Cm)==="1",t=typeof n.playSound=="function",i=t?null:hb(()=>n.audio(),()=>e),r=o=>{e||n.playSound(o)},s={unlock:()=>{i&&i.unlock()},pick:o=>t?r(`pick${Im(Lm,o)}`):i.pick(o),load:o=>t?r(`load${Im(Dm,o)}`):i.load(o),setMuted(o){e=o,n.save(Cm,o?"1":"0"),i&&i.setMuted(o)},isMuted:()=>e,state:()=>t?"files":i.state()};for(let o of ub)s[o]=()=>t?r(o):i[o]();return s}var rh=1/60,db=.1,fb=.1,pb=1100,mb=650,gb=2600,xb=20,_b=5,yb=2,vb=9e4,Mb=18e4,Sb=6e4,Um=18e4,bb=15e3,ql={label:"\u63A8\u8350\u7ED9\u670B\u53CB",frequent:"\u70B9\u5F97\u592A\u5FEB\u4E86\uFF0C\u7A0D\u540E\u518D\u8BD5",failed:"\u63A8\u8350\u6682\u65F6\u6253\u4E0D\u5F00\uFF0C\u7A0D\u540E\u518D\u8BD5"},ji={progress:`${Rl}progress`,tips:`${Rl}tips`,last:`${Rl}last`},YR=[...Object.values(ji),ih],Eb={day:1,wallet:0,meta:{},stars:{},best:{}};function Om(n){var _e;zf((_e=n.lang)!=null?_e:"zh"),om(()=>n.makeCanvas(1,1));let e=n.launchQuery(),t=e.autoplay==="1",i=Number(e.speed||1)||1,r=()=>n.ads.enabled!==!1,s=()=>r()&&n.ads.rewardedEnabled!==!1,o=()=>r()&&n.ads.interstitialEnabled!==!1&&typeof n.ads.interstitial=="function",a=()=>o()&&n.ads.interstitialOnTap===!0;function c(R,N){try{let $=n.load(R),T=$===null?null:JSON.parse($);return T===null||typeof T!="object"?N:T}catch($){return N}}function l(R,N){n.save(R,JSON.stringify(N))}e.reset==="1"&&Object.values(ji).forEach(R=>n.remove(R));let u=tt(tt({},Eb),c(ji.progress,null)||{});function d(R){u=tt(tt({},u),R),l(ji.progress,u)}let h=Nm(n),f=se(Number(e.day||u.day),null),g=Am(n.screen,f,{pixelRatio:n.dpr,style:e.style}),x=Ff(n),m=ip(n,x),p=op(n,x),y=lp(n,x),A=Rm({view:g,ui:{hint:(R,N)=>p.hint(R,N)},load:c,save:l,storageKey:ji.tips,enabled:e.tips!=="0"&&!t}),E="day",w=!1,v=!1,_=!1,b=!1,D=0,I=0,L=n.now(),F=0,z=0,C=!1,B=[],X=()=>{var R;return y.isOpen||_||b||((R=n.hostPaused)==null?void 0:R.call(n))===!0},V=cp(n,y,{tapUi:Fe,firstTouch:()=>h.unlock(),busy:()=>{var R;return _||b||((R=n.hostPaused)==null?void 0:R.call(n))===!0}});n.onShow(()=>h.unlock()),n.onHide(()=>{var R,N;C&&(C=!1,(N=(R=n.host)==null?void 0:R.gameplay)==null||N.call(R,!1))});let re=n.isMiniGame||e.splash==="1",Q=x.layer(46,60,15),te=null,Y={x:10,y:10,w:46,h:60};function ne(R,N,$,T){let H=Math.round(T*1.3);return te?R.drawImage(te,N,$,T,H):(St(R,N,$,T,H,4,"#ffffff",yt,2),St(R,N+4,$+4,T-8,H*.62,3,"#3d9a46"),rt(R,"8+",N+T/2,$+4+H*.25,T*.42,"#ffffff","center",900),rt(R,"CADPA",N+T/2,$+4+H*.5,T*.16,"#ffffff","center",700),rt(R,"\u9002\u9F84\u63D0\u793A",N+T/2,$+H*.84,T*.2,yt,"center",700)),H}function ee(){if(!re)return;Y={x:10,y:m.layout().row1,w:46,h:60},Q.at(Y.x,Y.y),Q.redraw(N=>ne(N,0,0,46))}n.image("age_8.png").then(R=>{te=R,ee()});function O(){g.resize(n.width,n.height);let R=m.layout();g.setInsets(R.bottom+4,Math.max(n.height*.1,n.safeBottom+40)),p.setTop(R.badge+38),ee()}n.onResize(()=>{x.resize(),m.rebuild(),y.resize(),O()});function se(R,N){let $=Number(e.seed)||Math.floor(Math.random()*1e9);return Gp({seed:$,day:R,avoidLayout:N,meta:u.meta})}function oe(R){var $,T;E=R,m.show(R==="day"),Q.show(R==="home"&&re);let N=m.layout();R==="home"&&re?($=n.gameClub)==null||$.show({x:13,y:N.row1+66,w:40,h:40}):(T=n.gameClub)==null||T.hide(),R!=="day"&&(p.rescue(null,0),p.joystick(null),p.vignette(0,0),p.hint(null))}function ve(R,N=null){var $;if(f=se(R,N),($=n.host)==null||$.levelStart(R),g.reset(f),A.reset(),p.clear(),V.release(),v=!1,oe("day"),t){w=!0,y.close();return}w=!1,y.open(ue(f))}function ue(R){let N=Xi(R.day),$=N.inChapter===1&&N.extra===0,T=R.events.map(W=>Wi(W,R)).join(J("\u3001")),H=[{t:"title",text:$?J("{name}\uFF08\u7B2C {n} \u4E2A\u5C0F\u533A\uFF09",{name:J(N.name),n:N.index+1}):$s()},{t:"sub",text:`${qs(R.day)} \xB7 ${J(R.layoutName)}`}];return R.day===1&&H.push({t:"para",text:J(n.desktop?`\u7528 WASD \u6216\u65B9\u5411\u952E\u8DD1\uFF0C\u4E5F\u53EF\u4EE5\u6309\u4F4F\u9F20\u6807\u62D6\u52A8\u3002
\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002
\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002`:`\u6309\u4F4F\u5C4F\u5E55\u62D6\u52A8\uFF0C\u5C0F\u7AD9\u957F\u5C31\u4F1A\u8DD1\u3002
\u9760\u8FD1\u4E0A\u4E86\u8272\u7684\u5305\u88F9\u81EA\u52A8\u62FF\uFF0C\u8DD1\u5230\u540C\u4E00\u4E2A\u697C\u53F7\u7684\u8F66\u524D\u5C31\u88C5\u4E0A\u3002
\u5730\u4E0A\u5806\u6EE1 = \u7206\u4ED3\uFF0C\u6491\u5230\u6536\u5DE5\u5C31\u8D62\u3002`)}),H.push({t:"para",text:J("\u4ECA\u5929\u5929\u6C14\uFF1A{name}\uFF08{desc}\uFF09",{name:J(R.weather.name),desc:J(R.weather.desc)}),size:14,bg:"#e4f0f7"}),H.push({t:"para",text:J("\u4ECA\u5929\u4F1A\u9047\u5230\uFF1A{events}\uFF08\u6765\u4E4B\u524D 8 \u79D2\u6709\u9884\u544A\uFF09",{events:T}),size:14,bg:"#fff1c9"}),N.news.length&&N.extra===0&&H.push({t:"para",text:J("\u4ECA\u5929\u65B0\u51FA\u73B0\uFF1A{list}",{list:N.news.map(W=>J(W)).join(J("\u3001"))}),size:14,color:"#b3261e",weight:700}),H.push({t:"sub",text:J(s()?"\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u770B\u5E7F\u544A\u6551\u573A\u4E00\u6B21":"\u4ECA\u5929\u4F1A\u6389 {n} \u4E2A\u9053\u5177\u7BB1\uFF08\u5E26\u5149\u67F1\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\u5C31\u751F\u6548\uFF1B\u4ED3\u5E93\u5230\u516B\u6210\u53EF\u4EE5\u514D\u8D39\u6551\u573A\u4E00\u6B21",{n:R.drops.length})}),H.push({t:"button",text:J("\u5F00\u59CB\u9001\u4EF6"),style:"primary",on:()=>{h.unlock(),h.click(),y.close(),w=!0}}),{blocks:H}}function Re(){if(t){kl(f,tm(f,"smart"));return}V.release();let R=()=>{let N=[{t:"title",text:J("\u9009\u4E00\u4E2A\u5347\u7EA7"),size:20},{t:"sub",text:J("\u6BCF 30 \u79D2\u6765\u4E00\u6B21\uFF0C\u9009\u5B8C\u9A6C\u4E0A\u751F\u6548")}];for(let $ of f.offer){let T=Fl.find(W=>W.id===$);if(!T)continue;let H=(f.taken[$]||0)+1;N.push({t:"upg",name:J(T.name),lv:`${H}/${T.max}`,desc:J(T.desc),on:()=>{h.click(),kl(f,$),y.close()}})}f.rerolls>0&&N.push({t:"button",style:"link",text:J("\u90FD\u4E0D\u60F3\u8981\uFF0C\u6362\u4E00\u6279\uFF08\u8FD8\u5269 {n} \u6B21\uFF09",{n:f.rerolls}),on:()=>{Kp(f),h.click(),R()}}),y.open({blocks:N})};R()}let ae=0,fe=n.now(),Ae=-1/0,Se=-1/0;function ge(R,N,$){if(_)return;if(!s()){$(!0);return}if(n.ads.mock){Be(N,$);return}_=!0,V.release();let T=!1,H=(W,de)=>{T||(T=!0,_=!1,W&&(Se=n.now()),!W&&de&&de!=="closed"&&p.toast(J("\u6682\u65F6\u6CA1\u6709\u89C6\u9891\uFF0C\u7A0D\u540E\u518D\u8BD5"),1800),$(W))};n.later(Um,()=>H(!1,"timeout")),n.ads.rewarded(R).then(W=>H(W.rewarded,W.reason)).catch(()=>H(!1,"error"))}function Be(R,N){let $=++ae,T=_b,H=ce=>{ae++,ce&&(Se=n.now()),y.close(),N(ce)},W=()=>y.open({dark:!0,dim:.9,blocks:[{t:"title",text:J("\u8FD9\u91CC\u653E\u6FC0\u52B1\u89C6\u9891"),size:20},{t:"sub",text:J("\u770B\u5B8C\uFF1A{reward}",{reward:R})},{t:"count",text:String(Math.max(0,T))},{t:"button",text:T>0?J("\u770B\u5B8C\u624D\u80FD\u9886"):J("\u9886\u53D6\u5956\u52B1"),style:"primary",disabled:T>0,on:()=>H(!0)},{t:"button",text:J("\u4E0D\u770B\u4E86"),style:"link",on:()=>H(!1)}]}),de=()=>{$===ae&&(T-=1,W(),T>0&&n.later(1e3,de))};W(),n.later(1e3,de)}function Te(R,N){_=!0,V.release();let $=!1,T=()=>{$||($=!0,_=!1,Ae=n.now(),N())};n.later(Um,T);let H=n.ads.interstitial;if(!H){T();return}H.call(n.ads,R).catch(()=>{}).then(T)}function He(R,N){if(!_){if(!a()){N();return}Te(R,N)}}function Je(R,N){let $=n.now();if(!(o()&&!a()&&R>=yb&&$-fe>=vb&&$-Ae>=Mb&&$-Se>=Sb)){N();return}Te("day_end",N)}let Gt=0;function xt(){var H;let R=n.recommend;if(!R||b||_)return;let N=++Gt;b=!0,V.release(),(H=n.gameClub)==null||H.hide(),h.click();let $=()=>N!==Gt||!b?!1:(b=!1,E==="home"&&oe("home"),!0);n.later(bb,$);let T;try{T=R.open()}catch(W){T=Promise.resolve({shown:!1,reason:"failed"})}T.then(W=>{$()&&!W.shown&&p.toast(W.reason==="frequent"?ql.frequent:ql.failed,1800)},()=>{$()&&p.toast(ql.failed,1800)})}function $t(){return n.recommend?[{t:"button",style:"link",text:ql.label,on:xt}]:[]}function sn(){!w||X()||v||!io(f)||(V.release(),ge("rescue",J("\u6E05\u6389\u6700\u9AD8\u51E0\u645E\u4E0A\u7684 {n} \u4EF6",{n:no}),R=>{if(!R)return;let N=Hu(f);p.toast(J("\u6551\u573A\uFF01\u6E05\u6389\u4E86 {n} \u4EF6",{n:N}),1800),h.full(),g.shake(.12)}))}function on(){w=!1,v=!0,p.hint(null),V.release();let R=f;if(R.won){h.win(),p.flash("#ffffff",.45),n.later(mb,()=>Pt(R));return}g.boom(R),h.boom(),p.flash("#d64533",.55),n.later(pb,()=>{if(t||R.reviveUsed){Pt(R);return}y.open({blocks:[{t:"title",text:J("\u7206\u4ED3\u4E86\uFF01")},{t:"para",text:s()?J("\u770B\u4E2A\u5E7F\u544A\uFF0C\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F"):J("\u514D\u8D39\u590D\u6D3B\u4E00\u6B21\uFF1A\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72\uFF1F")},{t:"sub",text:J("\u6BCF\u5C40\u53EA\u80FD\u590D\u6D3B\u4E00\u6B21")},{t:"button",text:s()?J("\u25B6 \u770B\u5E7F\u544A\u590D\u6D3B"):J("\u590D\u6D3B\uFF0C\u63A5\u7740\u5E72"),style:"primary",on:()=>{y.close(),ge("revive",J("\u6E05\u6389\u4E09\u5206\u4E4B\u4E00\u7684\u5305\u88F9\uFF0C\u63A5\u7740\u5E72"),N=>N?k(R):Pt(R))}},{t:"button",text:J("\u7B97\u4E86\uFF0C\u7ED3\u7B97"),on:()=>{y.close(),Pt(R)}}]})})}function k(R){let N=Qp(R);if(!N){Pt(R);return}p.toast(J("\u6E05\u6389\u4E86 {n} \u4EF6\uFF0C\u63A5\u7740\u5E72\uFF01",{n:N}),2e3),g.shake(.12),h.full(),v=!1,w=!0}function Pt(R){var pe,Le,Ye;let N=xb*R.stars,$=R.coins+N,T=c(ji.last,{}),H=T[R.day]||null;if(l(ji.last,kt(tt({},T),{[R.day]:{t:Math.round(R.t),won:R.won}})),d({wallet:u.wallet+$,day:R.won?Math.max(u.day,R.day+1):u.day,stars:kt(tt({},u.stars),{[R.day]:Math.max(u.stars[R.day]||0,R.stars)}),best:kt(tt({},u.best),{[R.day]:Math.max(u.best[R.day]||0,R.coins)})}),t){ve(R.won?R.day+1:R.day,R.won?null:R.layoutName);return}let W=nm(R,H),de=!1,ce=()=>{let le=[{t:"title",text:R.won?J("\u6536\u5DE5\uFF01"):J("\u7206\u4ED3\u4E86\uFF01")},{t:"sub",text:`${qs(R.day)} \xB7 ${J(R.layoutName)} \xB7 ${R.won?J("\u6491\u5230\u6536\u5DE5"):J("\u6491\u4E86 {n} \u79D2",{n:Math.floor(R.t)})}`}];R.won&&(le.push({t:"stars",n:R.stars}),le.push({t:"sub",text:J("\u4ED3\u5E93\u6700\u6EE1\u4E0D\u8D85\u8FC7 85% \u4E24\u661F\u3001\u4E0D\u8D85\u8FC7 70% \u4E09\u661F")+(R.reviveUsed?J("\uFF1B\u590D\u6D3B\u8FC7\u6700\u591A\u4E00\u661F"):"")})),W.lines.length&&le.push({t:"reasons",items:W.lines}),W.compare&&le.push({t:"para",text:W.compare,color:"#3a7d44",weight:700}),le.push({t:"para",text:J("\u4ECA\u5929\u6536\u5165 {coins}{bonus} \u91D1\u5E01{doubled} \xB7 \u94B1\u5305 {wallet} \u91D1\u5E01",{coins:R.coins,bonus:N?J(" + \u661F\u661F {n}",{n:N}):"",doubled:de?J("\uFF08\u5DF2\u7FFB\u500D\uFF09"):"",wallet:u.wallet}),weight:700}),s()&&!de&&$>0&&le.push({t:"button",text:J("\u25B6 \u770B\u5E7F\u544A\uFF0C\u4ECA\u5929\u6536\u5165\u7FFB\u500D"),on:()=>ge("double",J("\u4ECA\u5929\u7684\u6536\u5165\u518D\u7ED9\u4E00\u4EFD\uFF08{n} \u91D1\u5E01\uFF09",{n:$}),Ue=>{Ue&&(d({wallet:u.wallet+$}),de=!0,h.full()),ce()})}),le.push({t:"button",text:J("\u5C0F\u5356\u90E8\uFF1A\u4E70\u6C38\u4E45\u5347\u7EA7"),on:()=>ht(ce)}),R.won&&le.push({t:"button",text:J("\u4E0B\u4E00\u5929\uFF1A{day}",{day:qs(R.day+1)}),style:"primary",on:()=>He("next_day",()=>ve(R.day+1))}),le.push({t:"button",text:(R.won?J("\u8FD9\u4E00\u5929\u518D\u6765"):J("\u518D\u6765\u4E00\u5C40"))+J("\uFF08\u6362\u4E2A\u7AD9\u578B\uFF09"),style:R.won?"plain":"primary",on:()=>He("replay",()=>ve(R.day,R.layoutName))}),R.won&&R.stars>=3&&le.push(...$t()),y.open({blocks:le})};R.won?(pe=n.host)==null||pe.levelWin(R.day):(Ye=(Le=n.host)==null?void 0:Le.levelFail)==null||Ye.call(Le,R.day),Je(R.day,ce)}function ht(R){var $;($=n.gameClub)==null||$.hide();let N=()=>{let T=[{t:"title",text:J("\u6536\u5DE5\u5C0F\u5356\u90E8"),size:20},{t:"sub",text:J("\u94B1\u5305 {n} \u91D1\u5E01 \xB7 \u4E70\u4E86\u4E00\u76F4\u6709\u6548\uFF0C\u4E0B\u4E00\u5C40\u5F00\u5C40\u5C31\u751F\u6548",{n:u.wallet})}];for(let H of Dl){let W=u.meta[H.id]||0,de=W>=H.max,ce=zu(H.id,W);T.push({t:"shop",name:J(H.name),lv:`${W}/${H.max}`,desc:J(H.desc),price:de?J("\u6EE1\u7EA7"):J("{n} \u91D1\u5E01",{n:ce}),can:!de&&u.wallet>=ce,on:()=>{let pe=Cp(u.wallet,u.meta,H.id);pe&&(d(pe),h.full()),N()}})}T.push({t:"button",text:J("\u597D\u4E86"),style:"primary",on:R}),y.open({blocks:T})};N()}function pt(R){oe("splash");let N=[{t:"gap",h:20},{t:"title",text:"\u5065\u5EB7\u6E38\u620F\u5FE0\u544A",size:20},...up.map($=>({t:"para",text:$,size:15})),{t:"gap",h:24},{t:"image",h:72,draw:($,T,H,W)=>ne($,T+W/2-26,H+4,52)},{t:"sub",text:"\u672C\u6E38\u620F\u4E3A\u5355\u673A\u6E38\u620F"}];y.open({full:"#fff6e8",blocks:N}),n.later(gb,R)}function xe(){oe("home"),w=!1;let R=[{t:"title",text:$s(),size:26},{t:"sub",text:`${qs(u.day)} \xB7 ${J("\u94B1\u5305 {n} \u91D1\u5E01",{n:u.wallet})}`},{t:"para",text:J("\u5927\u4FC3\u6765\u4E86\uFF0C\u5305\u88F9\u5F80\u9A7F\u7AD9\u91CC\u6D8C\u3002\u6309\u697C\u53F7\u9001\u4E0A\u8F66\uFF0C\u522B\u8BA9\u4ED3\u5E93\u7206\u4E86\uFF01"),size:14},{t:"button",text:J("\u5F00\u59CB\u9001\u4EF6"),style:"primary",on:()=>{h.unlock(),h.click(),He("start",()=>ve(u.day))}},{t:"button",text:J("\u6536\u5DE5\u5C0F\u5356\u90E8"),on:()=>ht(xe)},{t:"button",style:"link",text:h.isMuted()?J("\u97F3\u6548\uFF1A\u5173"):J("\u97F3\u6548\uFF1A\u5F00"),on:()=>{h.unlock(),h.setMuted(!h.isMuted()),xe()}},...$t()];y.open({blocks:R,dim:.2})}function bt(){var N;(N=n.gameClub)==null||N.hide();let R=[{t:"title",text:"\u9002\u9F84\u63D0\u793A 8+",size:20}];for(let $ of hp(r()))R.push({t:"para",text:$,size:14});R.push({t:"button",text:"\u77E5\u9053\u4E86",style:"primary",on:xe}),y.open({blocks:R})}function Fe(R,N){let $=T=>!!(T&&R>=T.x&&R<=T.x+T.w&&N>=T.y&&N<=T.y+T.h);if(E==="day"){if($(m.muteRect()))return h.unlock(),h.setMuted(!h.isMuted()),!0;if($(p.rescueRect()))return sn(),!0}return E==="home"&&re&&$(Y)?(bt(),!0):!1}function Ge(R){for(D+=R;D>=rh&&w&&!X()&&I<=0;){D-=rh;let N=Yu(f,rh,t?qu(f):V.move);for(let $ of N)B.push($);N.some($=>$.type==="full")&&(I=fb),f.offer&&Re(),f.over&&on()}(!w||X())&&(D=0)}function P(R,N){p.coinsFly(R,N,m.coinsTarget(),()=>m.bumpCoins(n.now()))}function M(R){let N=0,$=new Map;for(let T of R){if(T.type==="pick"&&T.who==="player"&&(N=Math.max(N,T.n)),T.type==="load"&&$.set(T.bay,($.get(T.bay)||0)+1),T.type==="load"&&T.who==="player"&&A.markLoaded(),T.type==="full"&&q(T),T.type==="depart"&&T.reason==="timeout"&&(h.miss(),p.floatText(J("\u7B49\u4E0D\u53CA\uFF0C\u7A7A\u8F66\u8D70\u4E86"),g.boardScreen(T.bay),"bad")),T.type==="forecast"&&h.forecast(),T.type==="event"){h.event();let H=f.events.find(W=>W.type===T.event);H&&p.toast(J("{title}\uFF01{detail}",{title:Wi(H,f),detail:wl(H)}),2400)}T.type==="burst"&&(h.burst(),g.shake(.1)),T.type==="returned"&&(h.miss(),p.toast(J("\u6025\u5355\u6CA1\u8D76\u4E0A\uFF0C\u9000\u56DE\u6765 {n} \u4EF6",{n:T.n}),2e3)),T.type==="compress"&&p.toast(J("\u6253\u5305\u673A\u538B\u6389\u4E86 {n} \u4EF6",{n:T.removed}),1600),T.type==="vipDone"&&(h.express(),g.shake(.08),p.toast(J("VIP \u6025\u4EF6\u9001\u5230\uFF01+{bonus} \u91D1\u5E01\uFF0C\u6E05\u6389\u5730\u4E0A {n} \u4EF6",{bonus:T.bonus,n:T.removed}),2200),P(g.toScreen(f.player.x,1.2,f.player.z),10)),T.type==="vipFail"&&(h.miss(),p.toast(J("VIP \u6025\u4EF6\u6CA1\u8D76\u4E0A"),1600)),T.type==="spill"&&(h.burst(),g.shake(.12)),T.type==="boxDrop"&&(h.forecast(),p.toast(J("\u9053\u5177\u7BB1\u6389\u4E0B\u6765\u4E86\uFF08{word}\uFF09\uFF0C\u8DD1\u8FC7\u53BB\u78B0\u4E00\u4E0B\uFF01",{word:J(Vr[T.box].word)}),1800)),T.type==="boxPick"&&(h.express(),g.shake(.06),p.bigWord(J(Vr[T.box].name),Vr[T.box].color)),T.type==="boxGone"&&p.toast(J("\u9053\u5177\u7BB1\u6CA1\u6361\u5230\uFF0C\u6CA1\u4E86"),1200)}N&&h.pick(N);for(let[T,H]of $)h.load(H),p.floatText(`+${H}`,g.boardScreen(T))}function q(R){R.express?h.express():h.full();let N=g.boardScreen(R.bay);p.floatText(R.express?J("\u6025\u5355\u88C5\u6EE1 +{n}",{n:R.bonus}):J("\u88C5\u6EE1 +{n}",{n:R.bonus}),N,"big"),P(N,R.express?10:6),g.shake(.05),R.express&&R.taken.length&&p.toast(J("\u6025\u5355\u8F66\u987A\u624B\u5E26\u8D70\u5730\u4E0A {n} \u4EF6",{n:R.taken.length}),1800)}function he(){var R,N;n.raf(he);try{let $=n.now(),T=Math.max(0,($-L)/1e3),H=Math.min(db,T)*i;L=$,F+=H,B.length=0,E==="day"&&(I>0?I-=H:Ge(H),M(B)),g.sync(f,B,H);let W=E==="day"&&w&&!X();if(W!==C&&(C=W,(N=(R=n.host)==null?void 0:R.gameplay)==null||N.call(R,W)),E==="day"){m.update(f,h.isMuted(),$);let de=Math.min(1,nn(f)/f.storageCap);p.vignette(Math.max(0,(de-.75)/.25),F);let ce=!t&&w&&!X()&&!v&&io(f);p.rescue(ce?J(s()?"\u25B6 \u770B\u5E7F\u544A\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6":"\u514D\u8D39\u6551\u573A\uFF1A\u6E05\u6389 {n} \u4EF6",{n:no}):null,$)}p.joystick(W&&!n.desktop?V.joy():null),A.update(f,F,W),p.update($),y.update($),x.render(g.renderer)}catch($){z++<3&&n.report("error",$&&$.stack||String($))}}O();let ie=()=>{var R;t||e.home==="0"?ve(Number(e.day||u.day)):xe(),(R=n.host)==null||R.loaded()};n.isMiniGame||e.splash==="1"?pt(ie):ie(),n.raf(he);let me=typeof globalThis!="undefined"?globalThis:{};me.__kg2={get state(){return f},get mode(){return E},get ending(){return v},get progress(){return u},get panelOpen(){return y.isOpen},get recommendBusy(){return b},setProgress:R=>d(R),buttons:()=>y.buttons(),rects:()=>({mute:m.muteRect(),rescue:p.rescueRect(),badge:re?Y:null,hud:m.layout(),hudShown:m.isShown()}),gpu:()=>tt({},g.renderer.info.memory),botDir:()=>qu(f),audio:()=>h.state(),startDay:ve,showHome:xe,step:(R,N)=>Yu(f,R,N),applyUpgrade:R=>kl(f,R),missing:()=>Hf()}}var wb=document.getElementById("scene"),ao=Dh(wb);window.addEventListener("error",n=>ao.report("error",n.error&&n.error.stack||n.message));window.addEventListener("unhandledrejection",n=>ao.report("error",`Promise: ${String(n.reason)}`));Om(ao);document.documentElement.lang=ao.lang==="en"?"en":ao.lang==="ru"?"ru":"zh-CN";document.title=$s();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
