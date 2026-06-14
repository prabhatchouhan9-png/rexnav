var pn=Object.defineProperty;var hn=(t,e,r)=>e in t?pn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var S=(t,e,r)=>hn(t,typeof e!="symbol"?e+"":e,r);import{g as m}from"./gsap-CzGW6FVa.js";import{S as Mr,P as Lr,W as Dr,B as Li,a as fs,b as Or,A as Di,c as Rr,V as fn,L as vn,d as gn}from"./three-ClxHFoYd.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function r(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(s){if(s.ep)return;s.ep=!0;const n=r(s);fetch(s.href,n)}})();function _n(t,e){for(var r=0;r<e.length;r++){var i=e[r];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}function mn(t,e,r){return e&&_n(t.prototype,e),t}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Se,ni,Qe,Wt,Nt,vs,Ir,Vt,gs,zr,At,lt,Wr,Nr=function(){return Se||typeof window<"u"&&(Se=window.gsap)&&Se.registerPlugin&&Se},Fr=1,hs=[],z=[],ft=[],Ds=Date.now,Oi=function(e,r){return r},yn=function(){var e=gs.core,r=e.bridge||{},i=e._scrollers,s=e._proxies;i.push.apply(i,z),s.push.apply(s,ft),z=i,ft=s,Oi=function(a,o){return r[a](o)}},Ft=function(e,r){return~ft.indexOf(e)&&ft[ft.indexOf(e)+1][r]},Os=function(e){return!!~zr.indexOf(e)},Ne=function(e,r,i,s,n){return e.addEventListener(r,i,{passive:s!==!1,capture:!!n})},We=function(e,r,i,s){return e.removeEventListener(r,i,!!s)},Vs="scrollLeft",Us="scrollTop",Ri=function(){return At&&At.isPressed||z.cache++},_i=function(e,r){var i=function s(n){if(n||n===0){Fr&&(Qe.history.scrollRestoration="manual");var a=At&&At.isPressed;n=s.v=Math.round(n)||(At&&At.iOS?1:0),e(n),s.cacheID=z.cache,a&&Oi("ss",n)}else(r||z.cache!==s.cacheID||Oi("ref"))&&(s.cacheID=z.cache,s.v=e());return s.v+s.offset};return i.offset=0,e&&i},He={s:Vs,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:_i(function(t){return arguments.length?Qe.scrollTo(t,he.sc()):Qe.pageXOffset||Wt[Vs]||Nt[Vs]||vs[Vs]||0})},he={s:Us,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:He,sc:_i(function(t){return arguments.length?Qe.scrollTo(He.sc(),t):Qe.pageYOffset||Wt[Us]||Nt[Us]||vs[Us]||0})},$e=function(e,r){return(r&&r._ctx&&r._ctx.selector||Se.utils.toArray)(e)[0]||(typeof e=="string"&&Se.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},wn=function(e,r){for(var i=r.length;i--;)if(r[i]===e||r[i].contains(e))return!0;return!1},Bt=function(e,r){var i=r.s,s=r.sc;Os(e)&&(e=Wt.scrollingElement||Nt);var n=z.indexOf(e),a=s===he.sc?1:2;!~n&&(n=z.push(e)-1),z[n+a]||Ne(e,"scroll",Ri);var o=z[n+a],p=o||(z[n+a]=_i(Ft(e,i),!0)||(Os(e)?s:_i(function(f){return arguments.length?e[i]=f:e[i]})));return p.target=e,o||(p.smooth=Se.getProperty(e,"scrollBehavior")==="smooth"),p},Ii=function(e,r,i){var s=e,n=e,a=Ds(),o=a,p=r||50,f=Math.max(500,p*3),w=function(h,C){var P=Ds();C||P-a>p?(n=s,s=h,o=a,a=P):i?s+=h:s=n+(h-n)/(P-o)*(a-o)},g=function(){n=s=i?0:s,o=a=0},u=function(h){var C=o,P=n,N=Ds();return(h||h===0)&&h!==s&&w(h),a===o||N-o>f?0:(s+(i?P:-P))/((i?N:a)-C)*1e3};return{update:w,reset:g,getVelocity:u}},Es=function(e,r){return r&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},er=function(e){var r=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(r)>=Math.abs(i)?r:i},Br=function(){gs=Se.core.globals().ScrollTrigger,gs&&gs.core&&yn()},qr=function(e){return Se=e||Nr(),!ni&&Se&&typeof document<"u"&&document.body&&(Qe=window,Wt=document,Nt=Wt.documentElement,vs=Wt.body,zr=[Qe,Wt,Nt,vs],Se.utils.clamp,Wr=Se.core.context||function(){},Vt="onpointerenter"in vs?"pointer":"mouse",Ir=ie.isTouch=Qe.matchMedia&&Qe.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Qe||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,lt=ie.eventTypes=("ontouchstart"in Nt?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Nt?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Fr=0},500),ni=1),gs||Br(),ni};He.op=he;z.cache=0;var ie=(function(){function t(r){this.init(r)}var e=t.prototype;return e.init=function(i){ni||qr(Se)||console.warn("Please gsap.registerPlugin(Observer)"),gs||Br();var s=i.tolerance,n=i.dragMinimum,a=i.type,o=i.target,p=i.lineHeight,f=i.debounce,w=i.preventDefault,g=i.onStop,u=i.onStopDelay,c=i.ignore,h=i.wheelSpeed,C=i.event,P=i.onDragStart,N=i.onDragEnd,R=i.onDrag,q=i.onPress,b=i.onRelease,j=i.onRight,H=i.onLeft,T=i.onUp,ye=i.onDown,xe=i.onChangeX,x=i.onChangeY,fe=i.onChange,k=i.onToggleX,gt=i.onToggleY,ce=i.onHover,De=i.onHoverEnd,Oe=i.onMove,V=i.ignoreCheck,re=i.isNormalizer,ne=i.onGestureStart,l=i.onGestureEnd,de=i.onWheel,qt=i.onEnable,kt=i.onDisable,Je=i.onClick,_t=i.scrollSpeed,Ee=i.capture,oe=i.allowClicks,Re=i.lockAxis,Ae=i.onLockAxis;this.target=o=$e(o)||Nt,this.vars=i,c&&(c=Se.utils.toArray(c)),s=s||1e-9,n=n||0,h=h||1,_t=_t||1,a=a||"wheel,touch,pointer",f=f!==!1,p||(p=parseFloat(Qe.getComputedStyle(vs).lineHeight)||22);var Ct,Ie,ze,B,ee,je,Ye,d=this,Xe=0,mt=0,Pt=i.passive||!w&&i.passive!==!1,J=Bt(o,He),yt=Bt(o,he),Mt=J(),Ht=yt(),ve=~a.indexOf("touch")&&!~a.indexOf("pointer")&&lt[0]==="pointerdown",Lt=Os(o),te=o.ownerDocument||Wt,it=[0,0,0],Ze=[0,0,0],wt=0,ws=function(){return wt=Ds()},ae=function(A,$){return(d.event=A)&&c&&wn(A.target,c)||$&&ve&&A.pointerType!=="touch"||V&&V(A,$)},$s=function(){d._vx.reset(),d._vy.reset(),Ie.pause(),g&&g(d)},bt=function(){var A=d.deltaX=er(it),$=d.deltaY=er(Ze),v=Math.abs(A)>=s,M=Math.abs($)>=s;fe&&(v||M)&&fe(d,A,$,it,Ze),v&&(j&&d.deltaX>0&&j(d),H&&d.deltaX<0&&H(d),xe&&xe(d),k&&d.deltaX<0!=Xe<0&&k(d),Xe=d.deltaX,it[0]=it[1]=it[2]=0),M&&(ye&&d.deltaY>0&&ye(d),T&&d.deltaY<0&&T(d),x&&x(d),gt&&d.deltaY<0!=mt<0&&gt(d),mt=d.deltaY,Ze[0]=Ze[1]=Ze[2]=0),(B||ze)&&(Oe&&Oe(d),ze&&(P&&ze===1&&P(d),R&&R(d),ze=0),B=!1),je&&!(je=!1)&&Ae&&Ae(d),ee&&(de(d),ee=!1),Ct=0},is=function(A,$,v){it[v]+=A,Ze[v]+=$,d._vx.update(A),d._vy.update($),f?Ct||(Ct=requestAnimationFrame(bt)):bt()},rs=function(A,$){Re&&!Ye&&(d.axis=Ye=Math.abs(A)>Math.abs($)?"x":"y",je=!0),Ye!=="y"&&(it[2]+=A,d._vx.update(A,!0)),Ye!=="x"&&(Ze[2]+=$,d._vy.update($,!0)),f?Ct||(Ct=requestAnimationFrame(bt)):bt()},Dt=function(A){if(!ae(A,1)){A=Es(A,w);var $=A.clientX,v=A.clientY,M=$-d.x,E=v-d.y,L=d.isDragging;d.x=$,d.y=v,(L||(M||E)&&(Math.abs(d.startX-$)>=n||Math.abs(d.startY-v)>=n))&&(ze||(ze=L?2:1),L||(d.isDragging=!0),rs(M,E))}},jt=d.onPress=function(D){ae(D,1)||D&&D.button||(d.axis=Ye=null,Ie.pause(),d.isPressed=!0,D=Es(D),Xe=mt=0,d.startX=d.x=D.clientX,d.startY=d.y=D.clientY,d._vx.reset(),d._vy.reset(),Ne(re?o:te,lt[1],Dt,Pt,!0),d.deltaX=d.deltaY=0,q&&q(d))},W=d.onRelease=function(D){if(!ae(D,1)){We(re?o:te,lt[1],Dt,!0);var A=!isNaN(d.y-d.startY),$=d.isDragging,v=$&&(Math.abs(d.x-d.startX)>3||Math.abs(d.y-d.startY)>3),M=Es(D);!v&&A&&(d._vx.reset(),d._vy.reset(),w&&oe&&Se.delayedCall(.08,function(){if(Ds()-wt>300&&!D.defaultPrevented){if(D.target.click)D.target.click();else if(te.createEvent){var E=te.createEvent("MouseEvents");E.initMouseEvent("click",!0,!0,Qe,1,M.screenX,M.screenY,M.clientX,M.clientY,!1,!1,!1,!1,0,null),D.target.dispatchEvent(E)}}})),d.isDragging=d.isGesturing=d.isPressed=!1,g&&$&&!re&&Ie.restart(!0),ze&&bt(),N&&$&&N(d),b&&b(d,v)}},$t=function(A){return A.touches&&A.touches.length>1&&(d.isGesturing=!0)&&ne(A,d.isDragging)},rt=function(){return(d.isGesturing=!1)||l(d)},nt=function(A){if(!ae(A)){var $=J(),v=yt();is(($-Mt)*_t,(v-Ht)*_t,1),Mt=$,Ht=v,g&&Ie.restart(!0)}},ot=function(A){if(!ae(A)){A=Es(A,w),de&&(ee=!0);var $=(A.deltaMode===1?p:A.deltaMode===2?Qe.innerHeight:1)*h;is(A.deltaX*$,A.deltaY*$,0),g&&!re&&Ie.restart(!0)}},Yt=function(A){if(!ae(A)){var $=A.clientX,v=A.clientY,M=$-d.x,E=v-d.y;d.x=$,d.y=v,B=!0,g&&Ie.restart(!0),(M||E)&&rs(M,E)}},ns=function(A){d.event=A,ce(d)},St=function(A){d.event=A,De(d)},bs=function(A){return ae(A)||Es(A,w)&&Je(d)};Ie=d._dc=Se.delayedCall(u||.25,$s).pause(),d.deltaX=d.deltaY=0,d._vx=Ii(0,50,!0),d._vy=Ii(0,50,!0),d.scrollX=J,d.scrollY=yt,d.isDragging=d.isGesturing=d.isPressed=!1,Wr(this),d.enable=function(D){return d.isEnabled||(Ne(Lt?te:o,"scroll",Ri),a.indexOf("scroll")>=0&&Ne(Lt?te:o,"scroll",nt,Pt,Ee),a.indexOf("wheel")>=0&&Ne(o,"wheel",ot,Pt,Ee),(a.indexOf("touch")>=0&&Ir||a.indexOf("pointer")>=0)&&(Ne(o,lt[0],jt,Pt,Ee),Ne(te,lt[2],W),Ne(te,lt[3],W),oe&&Ne(o,"click",ws,!0,!0),Je&&Ne(o,"click",bs),ne&&Ne(te,"gesturestart",$t),l&&Ne(te,"gestureend",rt),ce&&Ne(o,Vt+"enter",ns),De&&Ne(o,Vt+"leave",St),Oe&&Ne(o,Vt+"move",Yt)),d.isEnabled=!0,d.isDragging=d.isGesturing=d.isPressed=B=ze=!1,d._vx.reset(),d._vy.reset(),Mt=J(),Ht=yt(),D&&D.type&&jt(D),qt&&qt(d)),d},d.disable=function(){d.isEnabled&&(hs.filter(function(D){return D!==d&&Os(D.target)}).length||We(Lt?te:o,"scroll",Ri),d.isPressed&&(d._vx.reset(),d._vy.reset(),We(re?o:te,lt[1],Dt,!0)),We(Lt?te:o,"scroll",nt,Ee),We(o,"wheel",ot,Ee),We(o,lt[0],jt,Ee),We(te,lt[2],W),We(te,lt[3],W),We(o,"click",ws,!0),We(o,"click",bs),We(te,"gesturestart",$t),We(te,"gestureend",rt),We(o,Vt+"enter",ns),We(o,Vt+"leave",St),We(o,Vt+"move",Yt),d.isEnabled=d.isPressed=d.isDragging=!1,kt&&kt(d))},d.kill=d.revert=function(){d.disable();var D=hs.indexOf(d);D>=0&&hs.splice(D,1),At===d&&(At=0)},hs.push(d),re&&Os(o)&&(At=d),d.enable(C)},mn(t,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),t})();ie.version="3.15.0";ie.create=function(t){return new ie(t)};ie.register=qr;ie.getAll=function(){return hs.slice()};ie.getById=function(t){return hs.filter(function(e){return e.vars.id===t})[0]};Nr()&&Se.registerPlugin(ie);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var _,ds,I,X,Ke,Y,Yi,mi,Hs,Rs,Ts,Gs,Pe,Si,zi,Be,tr,sr,us,Hr,Ei,jr,Fe,Wi,$r,Yr,It,Ni,Xi,_s,Vi,Is,Fi,Ai,Ks=1,Me=Date.now,Ti=Me(),st=0,ks=0,ir=function(e,r,i){var s=Ge(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+r+"Clamp"]=s,s?e.substr(6,e.length-7):e},rr=function(e,r){return r&&(!Ge(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bn=function t(){return ks&&requestAnimationFrame(t)},nr=function(){return Si=1},or=function(){return Si=0},pt=function(e){return e},Cs=function(e){return Math.round(e*1e5)/1e5||0},Xr=function(){return typeof window<"u"},Vr=function(){return _||Xr()&&(_=window.gsap)&&_.registerPlugin&&_},es=function(e){return!!~Yi.indexOf(e)},Ur=function(e){return(e==="Height"?Vi:I["inner"+e])||Ke["client"+e]||Y["client"+e]},Gr=function(e){return Ft(e,"getBoundingClientRect")||(es(e)?function(){return di.width=I.innerWidth,di.height=Vi,di}:function(){return Et(e)})},Sn=function(e,r,i){var s=i.d,n=i.d2,a=i.a;return(a=Ft(e,"getBoundingClientRect"))?function(){return a()[s]}:function(){return(r?Ur(n):e["client"+n])||0}},xn=function(e,r){return!r||~ft.indexOf(e)?Gr(e):function(){return di}},ht=function(e,r){var i=r.s,s=r.d2,n=r.d,a=r.a;return Math.max(0,(i="scroll"+s)&&(a=Ft(e,i))?a()-Gr(e)()[n]:es(e)?(Ke[i]||Y[i])-Ur(s):e[i]-e["offset"+s])},Qs=function(e,r){for(var i=0;i<us.length;i+=3)(!r||~r.indexOf(us[i+1]))&&e(us[i],us[i+1],us[i+2])},Ge=function(e){return typeof e=="string"},Le=function(e){return typeof e=="function"},Ps=function(e){return typeof e=="number"},Ut=function(e){return typeof e=="object"},As=function(e,r,i){return e&&e.progress(r?0:1)&&i&&e.pause()},os=function(e,r,i){if(e.enabled){var s=e._ctx?e._ctx.add(function(){return r(e,i)}):r(e,i);s&&s.totalTime&&(e.callbackAnimation=s)}},as=Math.abs,Kr="left",Qr="top",Ui="right",Gi="bottom",Qt="width",Jt="height",zs="Right",Ws="Left",Ns="Top",Fs="Bottom",le="padding",et="margin",ys="Width",Ki="Height",pe="px",tt=function(e){return I.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},En=function(e){var r=tt(e).position;e.style.position=r==="absolute"||r==="fixed"?r:"relative"},ar=function(e,r){for(var i in r)i in e||(e[i]=r[i]);return e},Et=function(e,r){var i=r&&tt(e)[zi]!=="matrix(1, 0, 0, 1, 0, 0)"&&_.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),s=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),s},yi=function(e,r){var i=r.d2;return e["offset"+i]||e["client"+i]||0},Jr=function(e){var r=[],i=e.labels,s=e.duration(),n;for(n in i)r.push(i[n]/s);return r},An=function(e){return function(r){return _.utils.snap(Jr(e),r)}},Qi=function(e){var r=_.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(s,n){return s-n});return i?function(s,n,a){a===void 0&&(a=.001);var o;if(!n)return r(s);if(n>0){for(s-=a,o=0;o<i.length;o++)if(i[o]>=s)return i[o];return i[o-1]}else for(o=i.length,s+=a;o--;)if(i[o]<=s)return i[o];return i[0]}:function(s,n,a){a===void 0&&(a=.001);var o=r(s);return!n||Math.abs(o-s)<a||o-s<0==n<0?o:r(n<0?s-e:s+e)}},Tn=function(e){return function(r,i){return Qi(Jr(e))(r,i.direction)}},Js=function(e,r,i,s){return i.split(",").forEach(function(n){return e(r,n,s)})},me=function(e,r,i,s,n){return e.addEventListener(r,i,{passive:!s,capture:!!n})},_e=function(e,r,i,s){return e.removeEventListener(r,i,!!s)},Zs=function(e,r,i){i=i&&i.wheelHandler,i&&(e(r,"wheel",i),e(r,"touchmove",i))},lr={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ei={toggleActions:"play",anticipatePin:0},wi={top:0,left:0,center:.5,bottom:1,right:1},oi=function(e,r){if(Ge(e)){var i=e.indexOf("="),s=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(s*=r/100),e=e.substr(0,i-1)),e=s+(e in wi?wi[e]*r:~e.indexOf("%")?parseFloat(e)*r/100:parseFloat(e)||0)}return e},ti=function(e,r,i,s,n,a,o,p){var f=n.startColor,w=n.endColor,g=n.fontSize,u=n.indent,c=n.fontWeight,h=X.createElement("div"),C=es(i)||Ft(i,"pinType")==="fixed",P=e.indexOf("scroller")!==-1,N=C?Y:i.tagName==="IFRAME"?i.contentDocument.body:i,R=e.indexOf("start")!==-1,q=R?f:w,b="border-color:"+q+";font-size:"+g+";color:"+q+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((P||p)&&C?"fixed;":"absolute;"),(P||p||!C)&&(b+=(s===he?Ui:Gi)+":"+(a+parseFloat(u))+"px;"),o&&(b+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),h._isStart=R,h.setAttribute("class","gsap-marker-"+e+(r?" marker-"+r:"")),h.style.cssText=b,h.innerText=r||r===0?e+"-"+r:e,N.children[0]?N.insertBefore(h,N.children[0]):N.appendChild(h),h._offset=h["offset"+s.op.d2],ai(h,0,s,R),h},ai=function(e,r,i,s){var n={display:"block"},a=i[s?"os2":"p2"],o=i[s?"p2":"os2"];e._isFlipped=s,n[i.a+"Percent"]=s?-100:0,n[i.a]=s?"1px":0,n["border"+a+ys]=1,n["border"+o+ys]=0,n[i.p]=r+"px",_.set(e,n)},O=[],Bi={},js,cr=function(){return Me()-st>34&&(js||(js=requestAnimationFrame(Tt)))},ls=function(){(!Fe||!Fe.isPressed||Fe.startX>Y.clientWidth)&&(z.cache++,Fe?js||(js=requestAnimationFrame(Tt)):Tt(),st||ss("scrollStart"),st=Me())},ki=function(){Yr=I.innerWidth,$r=I.innerHeight},Ms=function(e){z.cache++,(e===!0||!Pe&&!jr&&!X.fullscreenElement&&!X.webkitFullscreenElement&&(!Wi||Yr!==I.innerWidth||Math.abs(I.innerHeight-$r)>I.innerHeight*.25))&&mi.restart(!0)},ts={},kn=[],Zr=function t(){return _e(y,"scrollEnd",t)||Gt(!0)},ss=function(e){return ts[e]&&ts[e].map(function(r){return r()})||kn},Ue=[],en=function(e){for(var r=0;r<Ue.length;r+=5)(!e||Ue[r+4]&&Ue[r+4].query===e)&&(Ue[r].style.cssText=Ue[r+1],Ue[r].getBBox&&Ue[r].setAttribute("transform",Ue[r+2]||""),Ue[r+3].uncache=1)},tn=function(){return z.forEach(function(e){return Le(e)&&++e.cacheID&&(e.rec=e())})},Ji=function(e,r){var i;for(Be=0;Be<O.length;Be++)i=O[Be],i&&(!r||i._ctx===r)&&(e?i.kill(1):i.revert(!0,!0));Is=!0,r&&en(r),r||ss("revert")},sn=function(e,r){z.cache++,(r||!qe)&&z.forEach(function(i){return Le(i)&&i.cacheID++&&(i.rec=0)}),Ge(e)&&(I.history.scrollRestoration=Xi=e)},qe,Zt=0,dr,Cn=function(){if(dr!==Zt){var e=dr=Zt;requestAnimationFrame(function(){return e===Zt&&Gt(!0)})}},rn=function(){Y.appendChild(_s),Vi=!Fe&&_s.offsetHeight||I.innerHeight,Y.removeChild(_s)},ur=function(e){return Hs(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r){return r.style.display=e?"none":"block"})},Gt=function(e,r){if(Ke=X.documentElement,Y=X.body,Yi=[I,X,Ke,Y],st&&!e&&!Is){me(y,"scrollEnd",Zr);return}rn(),qe=y.isRefreshing=!0,Is||tn();var i=ss("refreshInit");Hr&&y.sort(),r||Ji(),z.forEach(function(s){Le(s)&&(s.smooth&&(s.target.style.scrollBehavior="auto"),s(0))}),O.slice(0).forEach(function(s){return s.refresh()}),Is=!1,O.forEach(function(s){if(s._subPinOffset&&s.pin){var n=s.vars.horizontal?"offsetWidth":"offsetHeight",a=s.pin[n];s.revert(!0,1),s.adjustPinSpacing(s.pin[n]-a),s.refresh()}}),Fi=1,ur(!0),O.forEach(function(s){var n=ht(s.scroller,s._dir),a=s.vars.end==="max"||s._endClamp&&s.end>n,o=s._startClamp&&s.start>=n;(a||o)&&s.setPositions(o?n-1:s.start,a?Math.max(o?n:s.start+1,n):s.end,!0)}),ur(!1),Fi=0,i.forEach(function(s){return s&&s.render&&s.render(-1)}),z.forEach(function(s){Le(s)&&(s.smooth&&requestAnimationFrame(function(){return s.target.style.scrollBehavior="smooth"}),s.rec&&s(s.rec))}),sn(Xi,1),mi.pause(),Zt++,qe=2,Tt(2),O.forEach(function(s){return Le(s.vars.onRefresh)&&s.vars.onRefresh(s)}),qe=y.isRefreshing=!1,ss("refresh")},qi=0,li=1,Bs,Tt=function(e){if(e===2||!qe&&!Is){y.isUpdating=!0,Bs&&Bs.update(0);var r=O.length,i=Me(),s=i-Ti>=50,n=r&&O[0].scroll();if(li=qi>n?-1:1,qe||(qi=n),s&&(st&&!Si&&i-st>200&&(st=0,ss("scrollEnd")),Ts=Ti,Ti=i),li<0){for(Be=r;Be-- >0;)O[Be]&&O[Be].update(0,s);li=1}else for(Be=0;Be<r;Be++)O[Be]&&O[Be].update(0,s);y.isUpdating=!1}js=0},Hi=[Kr,Qr,Gi,Ui,et+Fs,et+zs,et+Ns,et+Ws,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ci=Hi.concat([Qt,Jt,"boxSizing","max"+ys,"max"+Ki,"position",et,le,le+Ns,le+zs,le+Fs,le+Ws]),Pn=function(e,r,i){ms(i);var s=e._gsap;if(s.spacerIsNative)ms(s.spacerState);else if(e._gsap.swappedIn){var n=r.parentNode;n&&(n.insertBefore(e,r),n.removeChild(r))}e._gsap.swappedIn=!1},Ci=function(e,r,i,s){if(!e._gsap.swappedIn){for(var n=Hi.length,a=r.style,o=e.style,p;n--;)p=Hi[n],a[p]=i[p];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[Gi]=o[Ui]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Qt]=yi(e,He)+pe,a[Jt]=yi(e,he)+pe,a[le]=o[et]=o[Qr]=o[Kr]="0",ms(s),o[Qt]=o["max"+ys]=i[Qt],o[Jt]=o["max"+Ki]=i[Jt],o[le]=i[le],e.parentNode!==r&&(e.parentNode.insertBefore(r,e),r.appendChild(e)),e._gsap.swappedIn=!0}},Mn=/([A-Z])/g,ms=function(e){if(e){var r=e.t.style,i=e.length,s=0,n,a;for((e.t._gsap||_.core.getCache(e.t)).uncache=1;s<i;s+=2)a=e[s+1],n=e[s],a?r[n]=a:r[n]&&r.removeProperty(n.replace(Mn,"-$1").toLowerCase())}},si=function(e){for(var r=ci.length,i=e.style,s=[],n=0;n<r;n++)s.push(ci[n],i[ci[n]]);return s.t=e,s},Ln=function(e,r,i){for(var s=[],n=e.length,a=i?8:0,o;a<n;a+=2)o=e[a],s.push(o,o in r?r[o]:e[a+1]);return s.t=e.t,s},di={left:0,top:0},pr=function(e,r,i,s,n,a,o,p,f,w,g,u,c,h){Le(e)&&(e=e(p)),Ge(e)&&e.substr(0,3)==="max"&&(e=u+(e.charAt(4)==="="?oi("0"+e.substr(3),i):0));var C=c?c.time():0,P,N,R;if(c&&c.seek(0),isNaN(e)||(e=+e),Ps(e))c&&(e=_.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,u,e)),o&&ai(o,i,s,!0);else{Le(r)&&(r=r(p));var q=(e||"0").split(" "),b,j,H,T;R=$e(r,p)||Y,b=Et(R)||{},(!b||!b.left&&!b.top)&&tt(R).display==="none"&&(T=R.style.display,R.style.display="block",b=Et(R),T?R.style.display=T:R.style.removeProperty("display")),j=oi(q[0],b[s.d]),H=oi(q[1]||"0",i),e=b[s.p]-f[s.p]-w+j+n-H,o&&ai(o,H,s,i-H<20||o._isStart&&H>20),i-=i-H}if(h&&(p[h]=e||-.001,e<0&&(e=0)),a){var ye=e+i,xe=a._isStart;P="scroll"+s.d2,ai(a,ye,s,xe&&ye>20||!xe&&(g?Math.max(Y[P],Ke[P]):a.parentNode[P])<=ye+1),g&&(f=Et(o),g&&(a.style[s.op.p]=f[s.op.p]-s.op.m-a._offset+pe))}return c&&R&&(P=Et(R),c.seek(u),N=Et(R),c._caScrollDist=P[s.p]-N[s.p],e=e/c._caScrollDist*u),c&&c.seek(C),c?e:Math.round(e)},Dn=/(webkit|moz|length|cssText|inset)/i,hr=function(e,r,i,s){if(e.parentNode!==r){var n=e.style,a,o;if(r===Y){e._stOrig=n.cssText,o=tt(e);for(a in o)!+a&&!Dn.test(a)&&o[a]&&typeof n[a]=="string"&&a!=="0"&&(n[a]=o[a]);n.top=i,n.left=s}else n.cssText=e._stOrig;_.core.getCache(e).uncache=1,r.appendChild(e)}},nn=function(e,r,i){var s=r,n=s;return function(a){var o=Math.round(e());return o!==s&&o!==n&&Math.abs(o-s)>3&&Math.abs(o-n)>3&&(a=o,i&&i()),n=s,s=Math.round(a),s}},ii=function(e,r,i){var s={};s[r.p]="+="+i,_.set(e,s)},fr=function(e,r){var i=Bt(e,r),s="_scroll"+r.p2,n=function a(o,p,f,w,g){var u=a.tween,c=p.onComplete,h={};f=f||i();var C=nn(i,f,function(){u.kill(),a.tween=0});return g=w&&g||0,w=w||o-f,u&&u.kill(),p[s]=o,p.inherit=!1,p.modifiers=h,h[s]=function(){return C(f+w*u.ratio+g*u.ratio*u.ratio)},p.onUpdate=function(){z.cache++,a.tween&&Tt()},p.onComplete=function(){a.tween=0,c&&c.call(u)},u=a.tween=_.to(e,p),u};return e[s]=i,i.wheelHandler=function(){return n.tween&&n.tween.kill()&&(n.tween=0)},me(e,"wheel",i.wheelHandler),y.isTouch&&me(e,"touchmove",i.wheelHandler),n},y=(function(){function t(r,i){ds||t.register(_)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ni(this),this.init(r,i)}var e=t.prototype;return e.init=function(i,s){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ks){this.update=this.refresh=this.kill=pt;return}i=ar(Ge(i)||Ps(i)||i.nodeType?{trigger:i}:i,ei);var n=i,a=n.onUpdate,o=n.toggleClass,p=n.id,f=n.onToggle,w=n.onRefresh,g=n.scrub,u=n.trigger,c=n.pin,h=n.pinSpacing,C=n.invalidateOnRefresh,P=n.anticipatePin,N=n.onScrubComplete,R=n.onSnapComplete,q=n.once,b=n.snap,j=n.pinReparent,H=n.pinSpacer,T=n.containerAnimation,ye=n.fastScrollEnd,xe=n.preventOverlaps,x=i.horizontal||i.containerAnimation&&i.horizontal!==!1?He:he,fe=!g&&g!==0,k=$e(i.scroller||I),gt=_.core.getCache(k),ce=es(k),De=("pinType"in i?i.pinType:Ft(k,"pinType")||ce&&"fixed")==="fixed",Oe=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],V=fe&&i.toggleActions.split(" "),re="markers"in i?i.markers:ei.markers,ne=ce?0:parseFloat(tt(k)["border"+x.p2+ys])||0,l=this,de=i.onRefreshInit&&function(){return i.onRefreshInit(l)},qt=Sn(k,ce,x),kt=xn(k,ce),Je=0,_t=0,Ee=0,oe=Bt(k,x),Re,Ae,Ct,Ie,ze,B,ee,je,Ye,d,Xe,mt,Pt,J,yt,Mt,Ht,ve,Lt,te,it,Ze,wt,ws,ae,$s,bt,is,rs,Dt,jt,W,$t,rt,nt,ot,Yt,ns,St;if(l._startClamp=l._endClamp=!1,l._dir=x,P*=45,l.scroller=k,l.scroll=T?T.time.bind(T):oe,Ie=oe(),l.vars=i,s=s||i.animation,"refreshPriority"in i&&(Hr=1,i.refreshPriority===-9999&&(Bs=l)),gt.tweenScroll=gt.tweenScroll||{top:fr(k,he),left:fr(k,He)},l.tweenTo=Re=gt.tweenScroll[x.p],l.scrubDuration=function(v){$t=Ps(v)&&v,$t?W?W.duration(v):W=_.to(s,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:$t,paused:!0,onComplete:function(){return N&&N(l)}}):(W&&W.progress(1).kill(),W=0)},s&&(s.vars.lazy=!1,s._initted&&!l.isReverted||s.vars.immediateRender!==!1&&i.immediateRender!==!1&&s.duration()&&s.render(0,!0,!0),l.animation=s.pause(),s.scrollTrigger=l,l.scrubDuration(g),Dt=0,p||(p=s.vars.id)),b&&((!Ut(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in Y.style&&_.set(ce?[Y,Ke]:k,{scrollBehavior:"auto"}),z.forEach(function(v){return Le(v)&&v.target===(ce?X.scrollingElement||Ke:k)&&(v.smooth=!1)}),Ct=Le(b.snapTo)?b.snapTo:b.snapTo==="labels"?An(s):b.snapTo==="labelsDirectional"?Tn(s):b.directional!==!1?function(v,M){return Qi(b.snapTo)(v,Me()-_t<500?0:M.direction)}:_.utils.snap(b.snapTo),rt=b.duration||{min:.1,max:2},rt=Ut(rt)?Rs(rt.min,rt.max):Rs(rt,rt),nt=_.delayedCall(b.delay||$t/2||.1,function(){var v=oe(),M=Me()-_t<500,E=Re.tween;if((M||Math.abs(l.getVelocity())<10)&&!E&&!Si&&Je!==v){var L=(v-B)/J,ge=s&&!fe?s.totalProgress():L,F=M?0:(ge-jt)/(Me()-Ts)*1e3||0,se=_.utils.clamp(-L,1-L,as(F/2)*F/.185),Te=L+(b.inertia===!1?0:se),Z,G,U=b,at=U.onStart,Q=U.onInterrupt,Ve=U.onComplete;if(Z=Ct(Te,l),Ps(Z)||(Z=Te),G=Math.max(0,Math.round(B+Z*J)),v<=ee&&v>=B&&G!==v){if(E&&!E._initted&&E.data<=as(G-v))return;b.inertia===!1&&(se=Z-L),Re(G,{duration:rt(as(Math.max(as(Te-ge),as(Z-ge))*.185/F/.05||0)),ease:b.ease||"power3",data:as(G-v),onInterrupt:function(){return nt.restart(!0)&&Q&&os(l,Q)},onComplete:function(){l.update(),Je=oe(),s&&!fe&&(W?W.resetTo("totalProgress",Z,s._tTime/s._tDur):s.progress(Z)),Dt=jt=s&&!fe?s.totalProgress():l.progress,R&&R(l),Ve&&os(l,Ve)}},v,se*J,G-v-se*J),at&&os(l,at,Re.tween)}}else l.isActive&&Je!==v&&nt.restart(!0)}).pause()),p&&(Bi[p]=l),u=l.trigger=$e(u||c!==!0&&c),St=u&&u._gsap&&u._gsap.stRevert,St&&(St=St(l)),c=c===!0?u:$e(c),Ge(o)&&(o={targets:u,className:o}),c&&(h===!1||h===et||(h=!h&&c.parentNode&&c.parentNode.style&&tt(c.parentNode).display==="flex"?!1:le),l.pin=c,Ae=_.core.getCache(c),Ae.spacer?yt=Ae.pinState:(H&&(H=$e(H),H&&!H.nodeType&&(H=H.current||H.nativeElement),Ae.spacerIsNative=!!H,H&&(Ae.spacerState=si(H))),Ae.spacer=ve=H||X.createElement("div"),ve.classList.add("pin-spacer"),p&&ve.classList.add("pin-spacer-"+p),Ae.pinState=yt=si(c)),i.force3D!==!1&&_.set(c,{force3D:!0}),l.spacer=ve=Ae.spacer,rs=tt(c),ws=rs[h+x.os2],te=_.getProperty(c),it=_.quickSetter(c,x.a,pe),Ci(c,ve,rs),Ht=si(c)),re){mt=Ut(re)?ar(re,lr):lr,d=ti("scroller-start",p,k,x,mt,0),Xe=ti("scroller-end",p,k,x,mt,0,d),Lt=d["offset"+x.op.d2];var bs=$e(Ft(k,"content")||k);je=this.markerStart=ti("start",p,bs,x,mt,Lt,0,T),Ye=this.markerEnd=ti("end",p,bs,x,mt,Lt,0,T),T&&(ns=_.quickSetter([je,Ye],x.a,pe)),!De&&!(ft.length&&Ft(k,"fixedMarkers")===!0)&&(En(ce?Y:k),_.set([d,Xe],{force3D:!0}),$s=_.quickSetter(d,x.a,pe),is=_.quickSetter(Xe,x.a,pe))}if(T){var D=T.vars.onUpdate,A=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){l.update(0,0,1),D&&D.apply(T,A||[])})}if(l.previous=function(){return O[O.indexOf(l)-1]},l.next=function(){return O[O.indexOf(l)+1]},l.revert=function(v,M){if(!M)return l.kill(!0);var E=v!==!1||!l.enabled,L=Pe;E!==l.isReverted&&(E&&(ot=Math.max(oe(),l.scroll.rec||0),Ee=l.progress,Yt=s&&s.progress()),je&&[je,Ye,d,Xe].forEach(function(ge){return ge.style.display=E?"none":"block"}),E&&(Pe=l,l.update(E)),c&&(!j||!l.isActive)&&(E?Pn(c,ve,yt):Ci(c,ve,tt(c),ae)),E||l.update(E),Pe=L,l.isReverted=E)},l.refresh=function(v,M,E,L){if(!((Pe||!l.enabled)&&!M)){if(c&&v&&st){me(t,"scrollEnd",Zr);return}!qe&&de&&de(l),Pe=l,Re.tween&&!E&&(Re.tween.kill(),Re.tween=0),W&&W.pause(),C&&s&&(s.revert({kill:!1}).invalidate(),s.getChildren?s.getChildren(!0,!0,!1).forEach(function(Ot){return Ot.vars.immediateRender&&Ot.render(0,!0,!0)}):s.vars.immediateRender&&s.render(0,!0,!0)),l.isReverted||l.revert(!0,!0),l._subPinOffset=!1;var ge=qt(),F=kt(),se=T?T.duration():ht(k,x),Te=J<=.01||!J,Z=0,G=L||0,U=Ut(E)?E.end:i.end,at=i.endTrigger||u,Q=Ut(E)?E.start:i.start||(i.start===0||!u?0:c?"0 0":"0 100%"),Ve=l.pinnedContainer=i.pinnedContainer&&$e(i.pinnedContainer,l),ct=u&&Math.max(0,O.indexOf(l))||0,we=ct,be,ke,Xt,Ys,Ce,ue,dt,xi,Zi,Ss,ut,xs,Xs;for(re&&Ut(E)&&(xs=_.getProperty(d,x.p),Xs=_.getProperty(Xe,x.p));we-- >0;)ue=O[we],ue.end||ue.refresh(0,1)||(Pe=l),dt=ue.pin,dt&&(dt===u||dt===c||dt===Ve)&&!ue.isReverted&&(Ss||(Ss=[]),Ss.unshift(ue),ue.revert(!0,!0)),ue!==O[we]&&(ct--,we--);for(Le(Q)&&(Q=Q(l)),Q=ir(Q,"start",l),B=pr(Q,u,ge,x,oe(),je,d,l,F,ne,De,se,T,l._startClamp&&"_startClamp")||(c?-.001:0),Le(U)&&(U=U(l)),Ge(U)&&!U.indexOf("+=")&&(~U.indexOf(" ")?U=(Ge(Q)?Q.split(" ")[0]:"")+U:(Z=oi(U.substr(2),ge),U=Ge(Q)?Q:(T?_.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,B):B)+Z,at=u)),U=ir(U,"end",l),ee=Math.max(B,pr(U||(at?"100% 0":se),at,ge,x,oe()+Z,Ye,Xe,l,F,ne,De,se,T,l._endClamp&&"_endClamp"))||-.001,Z=0,we=ct;we--;)ue=O[we]||{},dt=ue.pin,dt&&ue.start-ue._pinPush<=B&&!T&&ue.end>0&&(be=ue.end-(l._startClamp?Math.max(0,ue.start):ue.start),(dt===u&&ue.start-ue._pinPush<B||dt===Ve)&&isNaN(Q)&&(Z+=be*(1-ue.progress)),dt===c&&(G+=be));if(B+=Z,ee+=Z,l._startClamp&&(l._startClamp+=Z),l._endClamp&&!qe&&(l._endClamp=ee||-.001,ee=Math.min(ee,ht(k,x))),J=ee-B||(B-=.01)&&.001,Te&&(Ee=_.utils.clamp(0,1,_.utils.normalize(B,ee,ot))),l._pinPush=G,je&&Z&&(be={},be[x.a]="+="+Z,Ve&&(be[x.p]="-="+oe()),_.set([je,Ye],be)),c&&!(Fi&&l.end>=ht(k,x)))be=tt(c),Ys=x===he,Xt=oe(),Ze=parseFloat(te(x.a))+G,!se&&ee>1&&(ut=(ce?X.scrollingElement||Ke:k).style,ut={style:ut,value:ut["overflow"+x.a.toUpperCase()]},ce&&tt(Y)["overflow"+x.a.toUpperCase()]!=="scroll"&&(ut.style["overflow"+x.a.toUpperCase()]="scroll")),Ci(c,ve,be),Ht=si(c),ke=Et(c,!0),xi=De&&Bt(k,Ys?He:he)(),h?(ae=[h+x.os2,J+G+pe],ae.t=ve,we=h===le?yi(c,x)+J+G:0,we&&(ae.push(x.d,we+pe),ve.style.flexBasis!=="auto"&&(ve.style.flexBasis=we+pe)),ms(ae),Ve&&O.forEach(function(Ot){Ot.pin===Ve&&Ot.vars.pinSpacing!==!1&&(Ot._subPinOffset=!0)}),De&&oe(ot)):(we=yi(c,x),we&&ve.style.flexBasis!=="auto"&&(ve.style.flexBasis=we+pe)),De&&(Ce={top:ke.top+(Ys?Xt-B:xi)+pe,left:ke.left+(Ys?xi:Xt-B)+pe,boxSizing:"border-box",position:"fixed"},Ce[Qt]=Ce["max"+ys]=Math.ceil(ke.width)+pe,Ce[Jt]=Ce["max"+Ki]=Math.ceil(ke.height)+pe,Ce[et]=Ce[et+Ns]=Ce[et+zs]=Ce[et+Fs]=Ce[et+Ws]="0",Ce[le]=be[le],Ce[le+Ns]=be[le+Ns],Ce[le+zs]=be[le+zs],Ce[le+Fs]=be[le+Fs],Ce[le+Ws]=be[le+Ws],Mt=Ln(yt,Ce,j),qe&&oe(0)),s?(Zi=s._initted,Ei(1),s.render(s.duration(),!0,!0),wt=te(x.a)-Ze+J+G,bt=Math.abs(J-wt)>1,De&&bt&&Mt.splice(Mt.length-2,2),s.render(0,!0,!0),Zi||s.invalidate(!0),s.parent||s.totalTime(s.totalTime()),Ei(0)):wt=J,ut&&(ut.value?ut.style["overflow"+x.a.toUpperCase()]=ut.value:ut.style.removeProperty("overflow-"+x.a));else if(u&&oe()&&!T)for(ke=u.parentNode;ke&&ke!==Y;)ke._pinOffset&&(B-=ke._pinOffset,ee-=ke._pinOffset),ke=ke.parentNode;Ss&&Ss.forEach(function(Ot){return Ot.revert(!1,!0)}),l.start=B,l.end=ee,Ie=ze=qe?ot:oe(),!T&&!qe&&(Ie<ot&&oe(ot),l.scroll.rec=0),l.revert(!1,!0),_t=Me(),nt&&(Je=-1,nt.restart(!0)),Pe=0,s&&fe&&(s._initted||Yt)&&s.progress()!==Yt&&s.progress(Yt||0,!0).render(s.time(),!0,!0),(Te||Ee!==l.progress||T||C||s&&!s._initted)&&(s&&!fe&&(s._initted||Ee||s.vars.immediateRender!==!1)&&s.totalProgress(T&&B<-.001&&!Ee?_.utils.normalize(B,ee,0):Ee,!0),l.progress=Te||(Ie-B)/J===Ee?0:Ee),c&&h&&(ve._pinOffset=Math.round(l.progress*wt)),W&&W.invalidate(),isNaN(xs)||(xs-=_.getProperty(d,x.p),Xs-=_.getProperty(Xe,x.p),ii(d,x,xs),ii(je,x,xs-(L||0)),ii(Xe,x,Xs),ii(Ye,x,Xs-(L||0))),Te&&!qe&&l.update(),w&&!qe&&!Pt&&(Pt=!0,w(l),Pt=!1)}},l.getVelocity=function(){return(oe()-ze)/(Me()-Ts)*1e3||0},l.endAnimation=function(){As(l.callbackAnimation),s&&(W?W.progress(1):s.paused()?fe||As(s,l.direction<0,1):As(s,s.reversed()))},l.labelToScroll=function(v){return s&&s.labels&&(B||l.refresh()||B)+s.labels[v]/s.duration()*J||0},l.getTrailing=function(v){var M=O.indexOf(l),E=l.direction>0?O.slice(0,M).reverse():O.slice(M+1);return(Ge(v)?E.filter(function(L){return L.vars.preventOverlaps===v}):E).filter(function(L){return l.direction>0?L.end<=B:L.start>=ee})},l.update=function(v,M,E){if(!(T&&!E&&!v)){var L=qe===!0?ot:l.scroll(),ge=v?0:(L-B)/J,F=ge<0?0:ge>1?1:ge||0,se=l.progress,Te,Z,G,U,at,Q,Ve,ct;if(M&&(ze=Ie,Ie=T?oe():L,b&&(jt=Dt,Dt=s&&!fe?s.totalProgress():F)),P&&c&&!Pe&&!Ks&&st&&(!F&&B<L+(L-ze)/(Me()-Ts)*P?F=1e-4:F===1&&ee>L+(L-ze)/(Me()-Ts)*P&&(F=.9999)),F!==se&&l.enabled){if(Te=l.isActive=!!F&&F<1,Z=!!se&&se<1,Q=Te!==Z,at=Q||!!F!=!!se,l.direction=F>se?1:-1,l.progress=F,at&&!Pe&&(G=F&&!se?0:F===1?1:se===1?2:3,fe&&(U=!Q&&V[G+1]!=="none"&&V[G+1]||V[G],ct=s&&(U==="complete"||U==="reset"||U in s))),xe&&(Q||ct)&&(ct||g||!s)&&(Le(xe)?xe(l):l.getTrailing(xe).forEach(function(Xt){return Xt.endAnimation()})),fe||(W&&!Pe&&!Ks?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",F,s._tTime/s._tDur):(W.vars.totalProgress=F,W.invalidate().restart())):s&&s.totalProgress(F,!!(Pe&&(_t||v)))),c){if(v&&h&&(ve.style[h+x.os2]=ws),!De)it(Cs(Ze+wt*F));else if(at){if(Ve=!v&&F>se&&ee+1>L&&L+1>=ht(k,x),j)if(!v&&(Te||Ve)){var we=Et(c,!0),be=L-B;hr(c,Y,we.top+(x===he?be:0)+pe,we.left+(x===he?0:be)+pe)}else hr(c,ve);ms(Te||Ve?Mt:Ht),bt&&F<1&&Te||it(Ze+(F===1&&!Ve?wt:0))}}b&&!Re.tween&&!Pe&&!Ks&&nt.restart(!0),o&&(Q||q&&F&&(F<1||!Ai))&&Hs(o.targets).forEach(function(Xt){return Xt.classList[Te||q?"add":"remove"](o.className)}),a&&!fe&&!v&&a(l),at&&!Pe?(fe&&(ct&&(U==="complete"?s.pause().totalProgress(1):U==="reset"?s.restart(!0).pause():U==="restart"?s.restart(!0):s[U]()),a&&a(l)),(Q||!Ai)&&(f&&Q&&os(l,f),Oe[G]&&os(l,Oe[G]),q&&(F===1?l.kill(!1,1):Oe[G]=0),Q||(G=F===1?1:3,Oe[G]&&os(l,Oe[G]))),ye&&!Te&&Math.abs(l.getVelocity())>(Ps(ye)?ye:2500)&&(As(l.callbackAnimation),W?W.progress(1):As(s,U==="reverse"?1:!F,1))):fe&&a&&!Pe&&a(l)}if(is){var ke=T?L/T.duration()*(T._caScrollDist||0):L;$s(ke+(d._isFlipped?1:0)),is(ke)}ns&&ns(-L/T.duration()*(T._caScrollDist||0))}},l.enable=function(v,M){l.enabled||(l.enabled=!0,me(k,"resize",Ms),ce||me(k,"scroll",ls),de&&me(t,"refreshInit",de),v!==!1&&(l.progress=Ee=0,Ie=ze=Je=oe()),M!==!1&&l.refresh())},l.getTween=function(v){return v&&Re?Re.tween:W},l.setPositions=function(v,M,E,L){if(T){var ge=T.scrollTrigger,F=T.duration(),se=ge.end-ge.start;v=ge.start+se*v/F,M=ge.start+se*M/F}l.refresh(!1,!1,{start:rr(v,E&&!!l._startClamp),end:rr(M,E&&!!l._endClamp)},L),l.update()},l.adjustPinSpacing=function(v){if(ae&&v){var M=ae.indexOf(x.d)+1;ae[M]=parseFloat(ae[M])+v+pe,ae[1]=parseFloat(ae[1])+v+pe,ms(ae)}},l.disable=function(v,M){if(v!==!1&&l.revert(!0,!0),l.enabled&&(l.enabled=l.isActive=!1,M||W&&W.pause(),ot=0,Ae&&(Ae.uncache=1),de&&_e(t,"refreshInit",de),nt&&(nt.pause(),Re.tween&&Re.tween.kill()&&(Re.tween=0)),!ce)){for(var E=O.length;E--;)if(O[E].scroller===k&&O[E]!==l)return;_e(k,"resize",Ms),ce||_e(k,"scroll",ls)}},l.kill=function(v,M){l.disable(v,M),W&&!M&&W.kill(),p&&delete Bi[p];var E=O.indexOf(l);E>=0&&O.splice(E,1),E===Be&&li>0&&Be--,E=0,O.forEach(function(L){return L.scroller===l.scroller&&(E=1)}),E||qe||(l.scroll.rec=0),s&&(s.scrollTrigger=null,v&&s.revert({kill:!1}),M||s.kill()),je&&[je,Ye,d,Xe].forEach(function(L){return L.parentNode&&L.parentNode.removeChild(L)}),Bs===l&&(Bs=0),c&&(Ae&&(Ae.uncache=1),E=0,O.forEach(function(L){return L.pin===c&&E++}),E||(Ae.spacer=0)),i.onKill&&i.onKill(l)},O.push(l),l.enable(!1,!1),St&&St(l),s&&s.add&&!J){var $=l.update;l.update=function(){l.update=$,z.cache++,B||ee||l.refresh()},_.delayedCall(.01,l.update),J=.01,B=ee=0}else l.refresh();c&&Cn()},t.register=function(i){return ds||(_=i||Vr(),Xr()&&window.document&&t.enable(),ds=ks),ds},t.defaults=function(i){if(i)for(var s in i)ei[s]=i[s];return ei},t.disable=function(i,s){ks=0,O.forEach(function(a){return a[s?"kill":"disable"](i)}),_e(I,"wheel",ls),_e(X,"scroll",ls),clearInterval(Gs),_e(X,"touchcancel",pt),_e(Y,"touchstart",pt),Js(_e,X,"pointerdown,touchstart,mousedown",nr),Js(_e,X,"pointerup,touchend,mouseup",or),mi.kill(),Qs(_e);for(var n=0;n<z.length;n+=3)Zs(_e,z[n],z[n+1]),Zs(_e,z[n],z[n+2])},t.enable=function(){if(I=window,X=document,Ke=X.documentElement,Y=X.body,_){if(Hs=_.utils.toArray,Rs=_.utils.clamp,Ni=_.core.context||pt,Ei=_.core.suppressOverwrites||pt,Xi=I.history.scrollRestoration||"auto",qi=I.pageYOffset||0,_.core.globals("ScrollTrigger",t),Y){ks=1,_s=document.createElement("div"),_s.style.height="100vh",_s.style.position="absolute",rn(),bn(),ie.register(_),t.isTouch=ie.isTouch,It=ie.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Wi=ie.isTouch===1,me(I,"wheel",ls),Yi=[I,X,Ke,Y],_.matchMedia?(t.matchMedia=function(w){var g=_.matchMedia(),u;for(u in w)g.add(u,w[u]);return g},_.addEventListener("matchMediaInit",function(){tn(),Ji()}),_.addEventListener("matchMediaRevert",function(){return en()}),_.addEventListener("matchMedia",function(){Gt(0,1),ss("matchMedia")}),_.matchMedia().add("(orientation: portrait)",function(){return ki(),ki})):console.warn("Requires GSAP 3.11.0 or later"),ki(),me(X,"scroll",ls);var i=Y.hasAttribute("style"),s=Y.style,n=s.borderTopStyle,a=_.core.Animation.prototype,o,p;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),s.borderTopStyle="solid",o=Et(Y),he.m=Math.round(o.top+he.sc())||0,He.m=Math.round(o.left+He.sc())||0,n?s.borderTopStyle=n:s.removeProperty("border-top-style"),i||(Y.setAttribute("style",""),Y.removeAttribute("style")),Gs=setInterval(cr,250),_.delayedCall(.5,function(){return Ks=0}),me(X,"touchcancel",pt),me(Y,"touchstart",pt),Js(me,X,"pointerdown,touchstart,mousedown",nr),Js(me,X,"pointerup,touchend,mouseup",or),zi=_.utils.checkPrefix("transform"),ci.push(zi),ds=Me(),mi=_.delayedCall(.2,Gt).pause(),us=[X,"visibilitychange",function(){var w=I.innerWidth,g=I.innerHeight;X.hidden?(tr=w,sr=g):(tr!==w||sr!==g)&&Ms()},X,"DOMContentLoaded",Gt,I,"load",Gt,I,"resize",Ms],Qs(me),O.forEach(function(w){return w.enable(0,1)}),p=0;p<z.length;p+=3)Zs(_e,z[p],z[p+1]),Zs(_e,z[p],z[p+2])}else if(X){var f=function w(){t.enable(),X.removeEventListener("DOMContentLoaded",w)};X.addEventListener("DOMContentLoaded",f)}}},t.config=function(i){"limitCallbacks"in i&&(Ai=!!i.limitCallbacks);var s=i.syncInterval;s&&clearInterval(Gs)||(Gs=s)&&setInterval(cr,s),"ignoreMobileResize"in i&&(Wi=t.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Qs(_e)||Qs(me,i.autoRefreshEvents||"none"),jr=(i.autoRefreshEvents+"").indexOf("resize")===-1)},t.scrollerProxy=function(i,s){var n=$e(i),a=z.indexOf(n),o=es(n);~a&&z.splice(a,o?6:2),s&&(o?ft.unshift(I,s,Y,s,Ke,s):ft.unshift(n,s))},t.clearMatchMedia=function(i){O.forEach(function(s){return s._ctx&&s._ctx.query===i&&s._ctx.kill(!0,!0)})},t.isInViewport=function(i,s,n){var a=(Ge(i)?$e(i):i).getBoundingClientRect(),o=a[n?Qt:Jt]*s||0;return n?a.right-o>0&&a.left+o<I.innerWidth:a.bottom-o>0&&a.top+o<I.innerHeight},t.positionInViewport=function(i,s,n){Ge(i)&&(i=$e(i));var a=i.getBoundingClientRect(),o=a[n?Qt:Jt],p=s==null?o/2:s in wi?wi[s]*o:~s.indexOf("%")?parseFloat(s)*o/100:parseFloat(s)||0;return n?(a.left+p)/I.innerWidth:(a.top+p)/I.innerHeight},t.killAll=function(i){if(O.slice(0).forEach(function(n){return n.vars.id!=="ScrollSmoother"&&n.kill()}),i!==!0){var s=ts.killAll||[];ts={},s.forEach(function(n){return n()})}},t})();y.version="3.15.0";y.saveStyles=function(t){return t?Hs(t).forEach(function(e){if(e&&e.style){var r=Ue.indexOf(e);r>=0&&Ue.splice(r,5),Ue.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),_.core.getCache(e),Ni())}}):Ue};y.revert=function(t,e){return Ji(!t,e)};y.create=function(t,e){return new y(t,e)};y.refresh=function(t){return t?Ms(!0):(ds||y.register())&&Gt(!0)};y.update=function(t){return++z.cache&&Tt(t===!0?2:0)};y.clearScrollMemory=sn;y.maxScroll=function(t,e){return ht(t,e?He:he)};y.getScrollFunc=function(t,e){return Bt($e(t),e?He:he)};y.getById=function(t){return Bi[t]};y.getAll=function(){return O.filter(function(t){return t.vars.id!=="ScrollSmoother"})};y.isScrolling=function(){return!!st};y.snapDirectional=Qi;y.addEventListener=function(t,e){var r=ts[t]||(ts[t]=[]);~r.indexOf(e)||r.push(e)};y.removeEventListener=function(t,e){var r=ts[t],i=r&&r.indexOf(e);i>=0&&r.splice(i,1)};y.batch=function(t,e){var r=[],i={},s=e.interval||.016,n=e.batchMax||1e9,a=function(f,w){var g=[],u=[],c=_.delayedCall(s,function(){w(g,u),g=[],u=[]}).pause();return function(h){g.length||c.restart(!0),g.push(h.trigger),u.push(h),n<=g.length&&c.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&Le(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Le(n)&&(n=n(),me(y,"refresh",function(){return n=e.batchMax()})),Hs(t).forEach(function(p){var f={};for(o in i)f[o]=i[o];f.trigger=p,r.push(y.create(f))}),r};var vr=function(e,r,i,s){return r>s?e(s):r<0&&e(0),i>s?(s-r)/(i-r):i<0?r/(r-i):1},Pi=function t(e,r){r===!0?e.style.removeProperty("touch-action"):e.style.touchAction=r===!0?"auto":r?"pan-"+r+(ie.isTouch?" pinch-zoom":""):"none",e===Ke&&t(Y,r)},ri={auto:1,scroll:1},On=function(e){var r=e.event,i=e.target,s=e.axis,n=(r.changedTouches?r.changedTouches[0]:r).target,a=n._gsap||_.core.getCache(n),o=Me(),p;if(!a._isScrollT||o-a._isScrollT>2e3){for(;n&&n!==Y&&(n.scrollHeight<=n.clientHeight&&n.scrollWidth<=n.clientWidth||!(ri[(p=tt(n)).overflowY]||ri[p.overflowX]));)n=n.parentNode;a._isScroll=n&&n!==i&&!es(n)&&(ri[(p=tt(n)).overflowY]||ri[p.overflowX]),a._isScrollT=o}(a._isScroll||s==="x")&&(r.stopPropagation(),r._gsapAllow=!0)},on=function(e,r,i,s){return ie.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:r,onWheel:s=s&&On,onPress:s,onDrag:s,onScroll:s,onEnable:function(){return i&&me(X,ie.eventTypes[0],_r,!1,!0)},onDisable:function(){return _e(X,ie.eventTypes[0],_r,!0)}})},Rn=/(input|label|select|textarea)/i,gr,_r=function(e){var r=Rn.test(e.target.tagName);(r||gr)&&(e._gsapAllow=!0,gr=r)},In=function(e){Ut(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var r=e,i=r.normalizeScrollX,s=r.momentum,n=r.allowNestedScroll,a=r.onRelease,o,p,f=$e(e.target)||Ke,w=_.core.globals().ScrollSmoother,g=w&&w.get(),u=It&&(e.content&&$e(e.content)||g&&e.content!==!1&&!g.smooth()&&g.content()),c=Bt(f,he),h=Bt(f,He),C=1,P=(ie.isTouch&&I.visualViewport?I.visualViewport.scale*I.visualViewport.width:I.outerWidth)/I.innerWidth,N=0,R=Le(s)?function(){return s(o)}:function(){return s||2.8},q,b,j=on(f,e.type,!0,n),H=function(){return b=!1},T=pt,ye=pt,xe=function(){p=ht(f,he),ye=Rs(It?1:0,p),i&&(T=Rs(0,ht(f,He))),q=Zt},x=function(){u._gsap.y=Cs(parseFloat(u._gsap.y)+c.offset)+"px",u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(u._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},fe=function(){if(b){requestAnimationFrame(H);var re=Cs(o.deltaY/2),ne=ye(c.v-re);if(u&&ne!==c.v+c.offset){c.offset=ne-c.v;var l=Cs((parseFloat(u&&u._gsap.y)||0)-c.offset);u.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+l+", 0, 1)",u._gsap.y=l+"px",c.cacheID=z.cache,Tt()}return!0}c.offset&&x(),b=!0},k,gt,ce,De,Oe=function(){xe(),k.isActive()&&k.vars.scrollY>p&&(c()>p?k.progress(1)&&c(p):k.resetTo("scrollY",p))};return u&&_.set(u,{y:"+=0"}),e.ignoreCheck=function(V){return It&&V.type==="touchmove"&&fe()||C>1.05&&V.type!=="touchstart"||o.isGesturing||V.touches&&V.touches.length>1},e.onPress=function(){b=!1;var V=C;C=Cs((I.visualViewport&&I.visualViewport.scale||1)/P),k.pause(),V!==C&&Pi(f,C>1.01?!0:i?!1:"x"),gt=h(),ce=c(),xe(),q=Zt},e.onRelease=e.onGestureStart=function(V,re){if(c.offset&&x(),!re)De.restart(!0);else{z.cache++;var ne=R(),l,de;i&&(l=h(),de=l+ne*.05*-V.velocityX/.227,ne*=vr(h,l,de,ht(f,He)),k.vars.scrollX=T(de)),l=c(),de=l+ne*.05*-V.velocityY/.227,ne*=vr(c,l,de,ht(f,he)),k.vars.scrollY=ye(de),k.invalidate().duration(ne).play(.01),(It&&k.vars.scrollY>=p||l>=p-1)&&_.to({},{onUpdate:Oe,duration:ne})}a&&a(V)},e.onWheel=function(){k._ts&&k.pause(),Me()-N>1e3&&(q=0,N=Me())},e.onChange=function(V,re,ne,l,de){if(Zt!==q&&xe(),re&&i&&h(T(l[2]===re?gt+(V.startX-V.x):h()+re-l[1])),ne){c.offset&&x();var qt=de[2]===ne,kt=qt?ce+V.startY-V.y:c()+ne-de[1],Je=ye(kt);qt&&kt!==Je&&(ce+=Je-kt),c(Je)}(ne||re)&&Tt()},e.onEnable=function(){Pi(f,i?!1:"x"),y.addEventListener("refresh",Oe),me(I,"resize",Oe),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=h.smooth=!1),j.enable()},e.onDisable=function(){Pi(f,!0),_e(I,"resize",Oe),y.removeEventListener("refresh",Oe),j.kill()},e.lockAxis=e.lockAxis!==!1,o=new ie(e),o.iOS=It,It&&!c()&&c(1),It&&_.ticker.add(pt),De=o._dc,k=_.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:nn(c,c(),function(){return k.pause()})},onUpdate:Tt,onComplete:De.vars.onComplete}),o};y.sort=function(t){if(Le(t))return O.sort(t);var e=I.pageYOffset||0;return y.getAll().forEach(function(r){return r._sortY=r.trigger?e+r.trigger.getBoundingClientRect().top:r.start+I.innerHeight}),O.sort(t||function(r,i){return(r.vars.refreshPriority||0)*-1e6+(r.vars.containerAnimation?1e6:r._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};y.observe=function(t){return new ie(t)};y.normalizeScroll=function(t){if(typeof t>"u")return Fe;if(t===!0&&Fe)return Fe.enable();if(t===!1){Fe&&Fe.kill(),Fe=t;return}var e=t instanceof ie?t:In(t);return Fe&&Fe.target===e.target&&Fe.kill(),es(e.target)&&(Fe=e),e};y.core={_getVelocityProp:Ii,_inputObserver:on,_scrollers:z,_proxies:ft,bridge:{ss:function(){st||ss("scrollStart"),st=Me()},ref:function(){return Pe}}};Vr()&&_.registerPlugin(y);var mr="1.3.23";function an(t,e,r){return Math.max(t,Math.min(e,r))}function zn(t,e,r){return(1-r)*t+r*e}function Wn(t,e,r,i){return zn(t,e,1-Math.exp(-r*i))}function Nn(t,e){return(t%e+e)%e}var Fn=class{constructor(){S(this,"isRunning",!1);S(this,"value",0);S(this,"from",0);S(this,"to",0);S(this,"currentTime",0);S(this,"lerp");S(this,"duration");S(this,"easing");S(this,"onUpdate")}advance(t){var r;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=t;const i=an(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=Wn(this.value,this.to,this.lerp*60,t),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(r=this.onUpdate)==null||r.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:r,duration:i,easing:s,onStart:n,onUpdate:a}){this.from=this.value=t,this.to=e,this.lerp=r,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,n==null||n(),this.onUpdate=a}};function Bn(t,e){let r;return function(...i){clearTimeout(r),r=setTimeout(()=>{r=void 0,t.apply(this,i)},e)}}var qn=class{constructor(t,e,{autoResize:r=!0,debounce:i=250}={}){S(this,"width",0);S(this,"height",0);S(this,"scrollHeight",0);S(this,"scrollWidth",0);S(this,"debouncedResize");S(this,"wrapperResizeObserver");S(this,"contentResizeObserver");S(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});S(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});S(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=t,this.content=e,r&&(this.debouncedResize=Bn(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var t,e;(t=this.wrapperResizeObserver)==null||t.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ln=class{constructor(){S(this,"events",{})}emit(t,...e){var i;const r=this.events[t]||[];for(let s=0,n=r.length;s<n;s++)(i=r[s])==null||i.call(r,...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{var r;this.events[t]=(r=this.events[t])==null?void 0:r.filter(i=>e!==i)}}off(t,e){var r;this.events[t]=(r=this.events[t])==null?void 0:r.filter(i=>e!==i)}destroy(){this.events={}}};const Hn=100/6,Rt={passive:!1};function yr(t,e){return t===1?Hn:t===2?e:1}var jn=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){S(this,"touchStart",{x:0,y:0});S(this,"lastDelta",{x:0,y:0});S(this,"window",{width:0,height:0});S(this,"emitter",new ln);S(this,"onTouchStart",t=>{const{clientX:e,clientY:r}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=r,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})});S(this,"onTouchMove",t=>{const{clientX:e,clientY:r}=t.targetTouches?t.targetTouches[0]:t,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(r-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=r,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:t})});S(this,"onTouchEnd",t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})});S(this,"onWheel",t=>{let{deltaX:e,deltaY:r,deltaMode:i}=t;const s=yr(i,this.window.width),n=yr(i,this.window.height);e*=s,r*=n,e*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:r,event:t})});S(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Rt),this.element.addEventListener("touchstart",this.onTouchStart,Rt),this.element.addEventListener("touchmove",this.onTouchMove,Rt),this.element.addEventListener("touchend",this.onTouchEnd,Rt)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Rt),this.element.removeEventListener("touchstart",this.onTouchStart,Rt),this.element.removeEventListener("touchmove",this.onTouchMove,Rt),this.element.removeEventListener("touchend",this.onTouchEnd,Rt)}};const wr=t=>Math.min(1,1.001-2**(-10*t));var $n=class{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:n=.075,touchInertiaExponent:a=1.7,duration:o,easing:p,lerp:f=.1,infinite:w=!1,orientation:g="vertical",gestureOrientation:u=g==="horizontal"?"both":"vertical",touchMultiplier:c=1,wheelMultiplier:h=1,autoResize:C=!0,prevent:P,virtualScroll:N,overscroll:R=!0,autoRaf:q=!1,anchors:b=!1,autoToggle:j=!1,allowNestedScroll:H=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:ye=T,stopInertiaOnNavigate:xe=!1}={}){S(this,"_isScrolling",!1);S(this,"_isStopped",!1);S(this,"_isLocked",!1);S(this,"_preventNextNativeScrollEvent",!1);S(this,"_resetVelocityTimeout",null);S(this,"_rafId",null);S(this,"isTouching");S(this,"time",0);S(this,"userData",{});S(this,"lastVelocity",0);S(this,"velocity",0);S(this,"direction",0);S(this,"options");S(this,"targetScroll");S(this,"animatedScroll");S(this,"animate",new Fn);S(this,"emitter",new ln);S(this,"dimensions");S(this,"virtualScroll");S(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});S(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});S(this,"onTransitionEnd",t=>{var e;(e=t.propertyName)!=null&&e.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});S(this,"onClick",t=>{const e=t.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),r=new URL(window.location.href);if(this.options.anchors){const i=e.find(s=>r.host===s.host&&r.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,n=`#${i.hash.split("#")[1]}`;this.scrollTo(n,s);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>r.host===i.host&&r.pathname!==i.pathname)){this.reset();return}});S(this,"onPointerDown",t=>{t.button===1&&this.reset()});S(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:e,deltaY:r,event:i}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const s=i.type.includes("touch"),n=i.type.includes("wheel");this.isTouching=i.type==="touchstart"||i.type==="touchmove";const a=e===0&&r===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.reset();return}const o=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&e===0;if(a||o)return;let p=i.composedPath();p=p.slice(0,p.indexOf(this.rootElement));const f=this.options.prevent,w=Math.abs(e)>=Math.abs(r)?"horizontal":"vertical";if(p.find(h=>{var C,P,N,R,q;return h instanceof HTMLElement&&(typeof f=="function"&&(f==null?void 0:f(h))||((C=h.hasAttribute)==null?void 0:C.call(h,"data-lenis-prevent"))||w==="vertical"&&((P=h.hasAttribute)==null?void 0:P.call(h,"data-lenis-prevent-vertical"))||w==="horizontal"&&((N=h.hasAttribute)==null?void 0:N.call(h,"data-lenis-prevent-horizontal"))||s&&((R=h.hasAttribute)==null?void 0:R.call(h,"data-lenis-prevent-touch"))||n&&((q=h.hasAttribute)==null?void 0:q.call(h,"data-lenis-prevent-wheel"))||this.options.allowNestedScroll&&this.hasNestedScroll(h,{deltaX:e,deltaY:r}))}))return;if(this.isStopped||this.isLocked){i.cancelable&&i.preventDefault();return}if(!(this.options.syncTouch&&s||this.options.smoothWheel&&n)){this.isScrolling="native",this.animate.stop(),i.lenisStopPropagation=!0;return}let g=r;this.options.gestureOrientation==="both"?g=Math.abs(r)>Math.abs(e)?r:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&r>0||this.animatedScroll===this.limit&&r<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const u=s&&this.options.syncTouch,c=s&&i.type==="touchend";c&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...u?{lerp:c?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});S(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});S(this,"raf",t=>{const e=t-(this.time||t);this.time=t,this.animate.advance(e*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=mr,window.lenis||(window.lenis={}),window.lenis.version=mr,g==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),(!t||t===document.documentElement)&&(t=window),typeof o=="number"&&typeof p!="function"?p=wr:typeof p=="function"&&typeof o!="number"&&(o=1),this.options={wrapper:t,content:e,eventsTarget:r,smoothWheel:i,syncTouch:s,syncTouchLerp:n,touchInertiaExponent:a,duration:o,easing:p,lerp:f,infinite:w,gestureOrientation:u,orientation:g,touchMultiplier:c,wheelMultiplier:h,autoResize:C,prevent:P,virtualScroll:N,overscroll:R,autoRaf:q,anchors:b,autoToggle:j,allowNestedScroll:H,naiveDimensions:ye,stopInertiaOnNavigate:xe},this.dimensions=new qn(t,e,{autoResize:C}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new jn(r,{touchMultiplier:c,wheelMultiplier:h}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(t,{offset:e=0,immediate:r=!1,lock:i=!1,programmatic:s=!0,lerp:n=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:o=s?this.options.easing:void 0,onStart:p,onComplete:f,force:w=!1,userData:g}={}){if((this.isStopped||this.isLocked)&&!w)return;let u=t,c=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let h=null;if(typeof u=="string"?(h=document.querySelector(u),h||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof HTMLElement&&(u!=null&&u.nodeType)&&(h=u),h){if(this.options.wrapper!==window){const b=this.rootElement.getBoundingClientRect();c-=this.isHorizontal?b.left:b.top}const C=h.getBoundingClientRect(),P=getComputedStyle(h),N=this.isHorizontal?Number.parseFloat(P.scrollMarginLeft):Number.parseFloat(P.scrollMarginTop),R=getComputedStyle(this.rootElement),q=this.isHorizontal?Number.parseFloat(R.scrollPaddingLeft):Number.parseFloat(R.scrollPaddingTop);u=(this.isHorizontal?C.left:C.top)+this.animatedScroll-(Number.isNaN(N)?0:N)-(Number.isNaN(q)?0:q)}}if(typeof u=="number"){if(u+=c,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const h=u-this.animatedScroll;h>this.limit/2?u-=this.limit:h<-this.limit/2&&(u+=this.limit)}}else u=an(0,u,this.limit);if(u===this.targetScroll){p==null||p(this),f==null||f(this);return}if(this.userData=g??{},r){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),f==null||f(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof a=="number"&&typeof o!="function"?o=wr:typeof o=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:o,lerp:n,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(h,C)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),s&&(this.targetScroll=h),C||this.emit(),C&&(this.reset(),this.emit(),f==null||f(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(t,{deltaX:e,deltaY:r}){const i=Date.now();t._lenis||(t._lenis={});const s=t._lenis;let n,a,o,p,f,w,g,u,c,h;if(i-(s.time??0)>2e3){s.time=Date.now();const H=window.getComputedStyle(t);if(s.computedStyle=H,n=["auto","overlay","scroll"].includes(H.overflowX),a=["auto","overlay","scroll"].includes(H.overflowY),f=["auto"].includes(H.overscrollBehaviorX),w=["auto"].includes(H.overscrollBehaviorY),s.hasOverflowX=n,s.hasOverflowY=a,!(n||a))return!1;g=t.scrollWidth,u=t.scrollHeight,c=t.clientWidth,h=t.clientHeight,o=g>c,p=u>h,s.isScrollableX=o,s.isScrollableY=p,s.scrollWidth=g,s.scrollHeight=u,s.clientWidth=c,s.clientHeight=h,s.hasOverscrollBehaviorX=f,s.hasOverscrollBehaviorY=w}else o=s.isScrollableX,p=s.isScrollableY,n=s.hasOverflowX,a=s.hasOverflowY,g=s.scrollWidth,u=s.scrollHeight,c=s.clientWidth,h=s.clientHeight,f=s.hasOverscrollBehaviorX,w=s.hasOverscrollBehaviorY;if(!(n&&o||a&&p))return!1;const C=Math.abs(e)>=Math.abs(r)?"horizontal":"vertical";let P,N,R,q,b,j;if(C==="horizontal")P=Math.round(t.scrollLeft),N=g-c,R=e,q=n,b=o,j=f;else if(C==="vertical")P=Math.round(t.scrollTop),N=u-h,R=r,q=a,b=p,j=w;else return!1;return!j&&(P>=N||P<=0)?!0:(R>0?P<N:P>0)&&q&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Nn(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};const Ls={};let ps=null,Mi=!1;function xt(t,e){Ls[t]=e}function ji(){return window.location.pathname}function cn(t){return Ls[t]?Ls[t]:Ls["/404"]||Ls["/"]}function dn(t){document.querySelectorAll(".nav__link, .mobile-menu__link").forEach(e=>{const r=e.getAttribute("href");r===t||t!=="/"&&r!=="/"&&t.startsWith(r)?e.classList.add("active"):e.classList.remove("active")})}async function un(t,e=!0){if(Mi||t===ji())return;Mi=!0;const r=document.getElementById("app"),i=document.getElementById("page-transition"),s=i.querySelector(".page-transition__layer--1"),n=i.querySelector(".page-transition__layer--2"),a=i.querySelector(".page-transition__label"),o=document.getElementById("mobile-menu"),p=document.getElementById("hamburger");o!=null&&o.classList.contains("active")&&(o.classList.remove("active"),p==null||p.classList.remove("active"),document.body.style.overflow="");const f={"/":"Home","/services":"Services","/work":"Work","/ai-solutions":"AI Solutions","/about":"About","/contact":"Contact","/discovery":"Discovery","/blog":"Blog"};a&&(a.textContent=f[t]||"");const w=m.timeline();w.to(r,{opacity:0,y:-30,duration:.4,ease:"power3.in"}).set(s,{clipPath:"polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",visibility:"visible"}).set(n,{clipPath:"polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",visibility:"visible"}).to(s,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",duration:.7,ease:"power4.inOut"},"-=0.1").to(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",duration:.6,ease:"power4.inOut"},"-=0.4"),a&&w.fromTo(a,{opacity:0,y:20},{opacity:1,y:0,duration:.4,ease:"power3.out"},"-=0.3"),await w,ps!=null&&ps.destroy&&ps.destroy(),e&&window.history.pushState({},"",t);const g=cn(t);ps=g,r.innerHTML=g.render(),dn(t),window.scrollTo(0,0),window.__lenis&&window.__lenis.scrollTo(0,{immediate:!0}),m.set(r,{opacity:1,y:0});const u=m.timeline();a&&u.to(a,{opacity:0,y:-15,duration:.3,ease:"power3.in"}),u.to(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.6,ease:"power4.inOut"},"-=0.1").to(s,{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.7,ease:"power4.inOut",onComplete:()=>{m.set([s,n],{visibility:"hidden"})}},"-=0.4"),g.init&&g.init(),window.ScrollTrigger&&window.ScrollTrigger.refresh(),await u,Mi=!1}function Yn(t){un(t,!0)}function Xn(){document.addEventListener("click",i=>{const s=i.target.closest("[data-link]");if(s){i.preventDefault();const n=s.getAttribute("href");n&&Yn(n)}}),window.addEventListener("popstate",()=>{un(ji(),!1)});const t=ji(),e=cn(t),r=document.getElementById("app");ps=e,r.innerHTML=e.render(),dn(t),e.init&&e.init()}let K,cs,br=!1;function Vn(){if(br="ontouchstart"in window||navigator.maxTouchPoints>0,br||(K=document.getElementById("cursor"),cs=document.getElementById("cursor-glow"),!K||!cs))return;const t=m.quickTo(K,"left",{duration:.1,ease:"power2.out"}),e=m.quickTo(K,"top",{duration:.1,ease:"power2.out"}),r=m.quickTo(cs,"left",{duration:.8,ease:"power3.out"}),i=m.quickTo(cs,"top",{duration:.8,ease:"power3.out"});document.addEventListener("mousemove",a=>{t(a.clientX),e(a.clientY),r(a.clientX),i(a.clientY)}),document.addEventListener("mouseleave",()=>{m.to(K,{opacity:0,duration:.3}),m.to(cs,{opacity:0,duration:.3})}),document.addEventListener("mouseenter",()=>{m.to(K,{opacity:1,duration:.3}),m.to(cs,{opacity:1,duration:.3})}),Sr();const s=new MutationObserver(()=>{Sr(),Pr()}),n=document.getElementById("app");n&&s.observe(n,{childList:!0,subtree:!1}),Un(),Pr()}function Sr(){document.querySelectorAll('a, button, .magnetic-btn, [data-cursor="hover"]').forEach(t=>{t.removeEventListener("mouseenter",xr),t.removeEventListener("mouseleave",Er),t.addEventListener("mouseenter",xr),t.addEventListener("mouseleave",Er)}),document.querySelectorAll('h1, h2, .hero__heading, [data-cursor="text"]').forEach(t=>{t.removeEventListener("mouseenter",Ar),t.removeEventListener("mouseleave",Tr),t.addEventListener("mouseenter",Ar),t.addEventListener("mouseleave",Tr)}),document.querySelectorAll('.card, .project-card, .blog-card, [data-cursor="view"]').forEach(t=>{t.removeEventListener("mouseenter",kr),t.removeEventListener("mouseleave",Cr),t.addEventListener("mouseenter",kr),t.addEventListener("mouseleave",Cr)})}function xr(){K==null||K.classList.add("cursor--hover")}function Er(){K==null||K.classList.remove("cursor--hover")}function Ar(){K==null||K.classList.add("cursor--text")}function Tr(){K==null||K.classList.remove("cursor--text")}function kr(){K==null||K.classList.add("cursor--view")}function Cr(){K==null||K.classList.remove("cursor--view")}function Un(){document.addEventListener("mousemove",t=>{document.querySelectorAll(".magnetic-btn").forEach(e=>{const r=e.getBoundingClientRect(),i=r.left+r.width/2,s=r.top+r.height/2,n=t.clientX-i,a=t.clientY-s,o=Math.sqrt(n*n+a*a),p=120;if(o<p){const f=(1-o/p)*.4;m.to(e,{x:n*f,y:a*f,duration:.4,ease:"power3.out"})}else m.to(e,{x:0,y:0,duration:.6,ease:"elastic.out(1, 0.5)"})})})}function Pr(){document.querySelectorAll(".card, .project-card, .ai-card, .why-card, [data-tilt]").forEach(t=>{t.addEventListener("mousemove",e=>{const r=t.getBoundingClientRect(),i=(e.clientX-r.left)/r.width-.5,s=(e.clientY-r.top)/r.height-.5;m.to(t,{rotateY:i*8,rotateX:-s*8,transformPerspective:800,duration:.4,ease:"power2.out"})}),t.addEventListener("mouseleave",()=>{m.to(t,{rotateY:0,rotateX:0,duration:.6,ease:"elastic.out(1, 0.5)"})})})}let ui,pi,zt,Kt;function Gn(){const t=document.getElementById("loader-canvas");if(!t)return;ui=new Mr,pi=new Lr(75,window.innerWidth/window.innerHeight,.1,1e3),pi.position.z=5,zt=new Dr({canvas:t,alpha:!0,antialias:!0}),zt.setSize(window.innerWidth,window.innerHeight),zt.setPixelRatio(Math.min(window.devicePixelRatio,2));const e=500,r=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e);for(let p=0;p<e;p++){const f=p*3,w=Math.random()*Math.PI*2,g=Math.acos(2*Math.random()-1),u=2+Math.random()*3;r[f]=u*Math.sin(g)*Math.cos(w),r[f+1]=u*Math.sin(g)*Math.sin(w),r[f+2]=u*Math.cos(g);const c=Math.random();i[f]=.9+c*.1,i[f+1]=.1*(1-c),i[f+2]=.37*c+.5*(1-c),s[p]=Math.random()*3+1}const n=new Li;n.setAttribute("position",new fs(r,3)),n.setAttribute("color",new fs(i,3)),n.setAttribute("size",new fs(s,1));const a=new Or({size:.03,vertexColors:!0,transparent:!0,opacity:.6,blending:Di,depthWrite:!1});Kt=new Rr(n,a),ui.add(Kt);function o(){zt&&(requestAnimationFrame(o),Kt.rotation.x+=.002,Kt.rotation.y+=.003,zt.render(ui,pi))}o()}function Kn(){zt&&(zt.dispose(),zt=null),Kt&&(Kt.geometry.dispose(),Kt.material.dispose()),ui=null,pi=null}function Qn(){return new Promise(t=>{const e=document.getElementById("loader");if(!e){t();return}const r=e.querySelector(".loader__logo-svg"),i=e.querySelector(".loader__tagline"),s=e.querySelector(".loader__progress"),n=e.querySelector(".loader__progress-bar");Gn(),m.timeline({onComplete:()=>{m.to(e,{opacity:0,duration:.8,ease:"power4.inOut",onComplete:()=>{e.style.display="none",Kn(),t()}})}}).to(r,{opacity:1,duration:.8,ease:"power2.out"},.3).to(i,{opacity:1,duration:.6,ease:"power2.out"},.8).to(s,{opacity:1,duration:.4,ease:"power2.out"},1).to(n,{width:"100%",duration:2,ease:"power2.inOut"},1.2).to(r,{scale:1.1,duration:.3,ease:"power2.out"},3.2).to(r,{scale:1,duration:.2,ease:"power2.in"},3.5)})}function Jn(){const t=document.getElementById("navbar"),e=document.getElementById("hamburger"),r=document.getElementById("mobile-menu");if(!t)return;function i(){(window.scrollY||document.documentElement.scrollTop)>80?t.classList.add("nav--scrolled"):t.classList.remove("nav--scrolled")}window.addEventListener("scroll",i,{passive:!0}),i(),e&&r&&e.addEventListener("click",()=>{if(r.classList.contains("active"))r.classList.remove("active"),e.classList.remove("active"),document.body.style.overflow="";else{r.classList.add("active"),e.classList.add("active"),document.body.style.overflow="hidden";const n=r.querySelectorAll(".mobile-menu__link, .mobile-menu__cta");m.fromTo(n,{y:30,opacity:0},{y:0,opacity:1,duration:.5,stagger:.08,ease:"power4.out",delay:.1})}})}m.registerPlugin(y);function Zn(){vt()}function vt(){y.getAll().forEach(t=>{var e,r;(r=(e=t.vars)==null?void 0:e.id)!=null&&r.startsWith("reveal-")&&t.kill()}),m.utils.toArray(".reveal-text").forEach((t,e)=>{if(!t.dataset.split){const s=t.innerHTML.split(/\s+/).map(n=>`<span class="word-wrap"><span class="word">${n}</span></span>`).join(" ");t.innerHTML=s,t.dataset.split="true"}const r=t.querySelectorAll(".word");m.fromTo(r,{y:"110%",opacity:0},{y:"0%",opacity:1,duration:.8,ease:"power4.out",stagger:.03,scrollTrigger:{id:`reveal-text-${e}`,trigger:t,start:"top 85%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal-heading").forEach((t,e)=>{if(!t.dataset.split){const s=t.textContent.split("").map(n=>n===" "?" ":`<span class="char-wrap"><span class="char">${n}</span></span>`).join("");t.innerHTML=s,t.dataset.split="true"}const r=t.querySelectorAll(".char");m.fromTo(r,{y:"100%",opacity:0},{y:"0%",opacity:1,duration:.6,ease:"power4.out",stagger:.015,scrollTrigger:{id:`reveal-heading-${e}`,trigger:t,start:"top 85%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal").forEach((t,e)=>{m.fromTo(t,{opacity:0,y:50},{opacity:1,y:0,duration:1.2,ease:"power4.out",scrollTrigger:{id:`reveal-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal--up").forEach((t,e)=>{m.fromTo(t,{opacity:0,y:80},{opacity:1,y:0,duration:1.4,ease:"power4.out",scrollTrigger:{id:`reveal-up-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal--left").forEach((t,e)=>{m.fromTo(t,{opacity:0,x:-60},{opacity:1,x:0,duration:1.2,ease:"power4.out",scrollTrigger:{id:`reveal-left-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal--right").forEach((t,e)=>{m.fromTo(t,{opacity:0,x:60},{opacity:1,x:0,duration:1.2,ease:"power4.out",scrollTrigger:{id:`reveal-right-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal--scale").forEach((t,e)=>{m.fromTo(t,{opacity:0,scale:.85},{opacity:1,scale:1,duration:1.2,ease:"power4.out",scrollTrigger:{id:`reveal-scale-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray(".reveal--fade").forEach((t,e)=>{m.fromTo(t,{opacity:0},{opacity:1,duration:1.5,ease:"power2.out",scrollTrigger:{id:`reveal-fade-${e}`,trigger:t,start:"top 88%",toggleActions:"play none none none"}})}),m.utils.toArray("[data-stagger]").forEach((t,e)=>{const r=t.children;m.fromTo(r,{opacity:0,y:50,scale:.97},{opacity:1,y:0,scale:1,duration:1,ease:"power4.out",stagger:.12,scrollTrigger:{id:`reveal-stagger-${e}`,trigger:t,start:"top 85%",toggleActions:"play none none none"}})}),m.utils.toArray("[data-parallax]").forEach((t,e)=>{const r=parseFloat(t.dataset.parallax)||.1;m.to(t,{y:()=>-y.maxScroll(window)*r*.15,ease:"none",scrollTrigger:{id:`reveal-parallax-${e}`,trigger:t,start:"top bottom",end:"bottom top",scrub:1.5}})}),m.utils.toArray(".reveal-image").forEach((t,e)=>{m.fromTo(t,{clipPath:"polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",duration:1.4,ease:"power4.inOut",scrollTrigger:{id:`reveal-image-${e}`,trigger:t,start:"top 85%",toggleActions:"play none none none"}})}),m.utils.toArray("[data-counter]").forEach((t,e)=>{const r=parseFloat(t.dataset.counter)||0,i=t.dataset.counterSuffix||"",s=t.dataset.counterPrefix||"";m.fromTo(t,{innerText:0},{innerText:r,duration:2,ease:"power2.out",snap:{innerText:1},scrollTrigger:{id:`reveal-counter-${e}`,trigger:t,start:"top 85%",toggleActions:"play none none none"},onUpdate:function(){t.textContent=s+Math.round(m.getProperty(t,"innerText"))+i}})}),m.utils.toArray(".footer__line, .line-reveal").forEach((t,e)=>{m.fromTo(t,{scaleX:0},{scaleX:1,duration:1.8,ease:"power4.inOut",scrollTrigger:{id:`reveal-line-${e}`,trigger:t,start:"top 92%",toggleActions:"play none none none"}})}),m.utils.toArray(".section-divider").forEach((t,e)=>{m.fromTo(t,{scaleX:0},{scaleX:1,duration:1.5,ease:"power4.inOut",transformOrigin:"left center",scrollTrigger:{id:`reveal-divider-${e}`,trigger:t,start:"top 90%",toggleActions:"play none none none"}})})}function eo(t,e){if(!t||!e)return null;const r=e.scrollWidth-t.offsetWidth;return m.to(e,{x:-r,ease:"none",scrollTrigger:{trigger:t,start:"top top",end:()=>`+=${r}`,scrub:1.5,pin:!0,anticipatePin:1,invalidateOnRefresh:!0}})}class bi{constructor(e,r={}){this.canvas=e,this.options={particleCount:r.particleCount||120,particleColor:r.particleColor||15014238,lineColor:r.lineColor||15014238,connectionDistance:r.connectionDistance||1.8,mouseInfluence:r.mouseInfluence||2,spread:r.spread||8,...r},this.mouse=new fn(0,0),this.isDestroyed=!1,this.animationId=null,this.init()}init(){this.scene=new Mr,this.camera=new Lr(60,this.canvas.clientWidth/this.canvas.clientHeight,.1,100),this.camera.position.z=6,this.renderer=new Dr({canvas:this.canvas,alpha:!0,antialias:!0}),this.renderer.setSize(this.canvas.clientWidth,this.canvas.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.createParticles(),this.createLines(),this.handleResize=this.onResize.bind(this),this.handleMouseMove=this.onMouseMove.bind(this),window.addEventListener("resize",this.handleResize),window.addEventListener("mousemove",this.handleMouseMove),this.animate()}createParticles(){const{particleCount:e,spread:r}=this.options;this.particlePositions=new Float32Array(e*3),this.particleVelocities=[];for(let n=0;n<e;n++){const a=n*3;this.particlePositions[a]=(Math.random()-.5)*r,this.particlePositions[a+1]=(Math.random()-.5)*r,this.particlePositions[a+2]=(Math.random()-.5)*r*.5,this.particleVelocities.push({x:(Math.random()-.5)*.005,y:(Math.random()-.5)*.005,z:(Math.random()-.5)*.002})}const i=new Li;i.setAttribute("position",new fs(this.particlePositions,3));const s=new Or({color:this.options.particleColor,size:.04,transparent:!0,opacity:.8,blending:Di,depthWrite:!1});this.particles=new Rr(i,s),this.scene.add(this.particles)}createLines(){const e=this.options.particleCount*3;this.linePositions=new Float32Array(e*6),this.lineColors=new Float32Array(e*6);const r=new Li;r.setAttribute("position",new fs(this.linePositions,3)),r.setAttribute("color",new fs(this.lineColors,3)),r.setDrawRange(0,0);const i=new vn({vertexColors:!0,transparent:!0,opacity:.3,blending:Di,depthWrite:!1});this.lines=new gn(r,i),this.scene.add(this.lines)}updateParticles(){const{particleCount:e,spread:r,connectionDistance:i}=this.options,s=this.particlePositions,n=r*.5;for(let u=0;u<e;u++){const c=u*3,h=this.particleVelocities[u];s[c]+=h.x,s[c+1]+=h.y,s[c+2]+=h.z,s[c]>n&&(s[c]=-n),s[c]<-n&&(s[c]=n),s[c+1]>n&&(s[c+1]=-n),s[c+1]<-n&&(s[c+1]=n),s[c+2]>n*.5&&(s[c+2]=-n*.5),s[c+2]<-n*.5&&(s[c+2]=n*.5)}this.particles.geometry.attributes.position.needsUpdate=!0;let a=0;const o=this.linePositions,p=this.lineColors,f=.898,w=.098,g=.369;for(let u=0;u<e;u++){for(let c=u+1;c<e;c++){const h=u*3,C=c*3,P=s[h]-s[C],N=s[h+1]-s[C+1],R=s[h+2]-s[C+2],q=Math.sqrt(P*P+N*N+R*R);if(q<i){const b=1-q/i,j=a*6;if(o[j]=s[h],o[j+1]=s[h+1],o[j+2]=s[h+2],o[j+3]=s[C],o[j+4]=s[C+1],o[j+5]=s[C+2],p[j]=f*b,p[j+1]=w*b,p[j+2]=g*b,p[j+3]=f*b,p[j+4]=w*b,p[j+5]=g*b,a++,a>=this.options.particleCount*3)break}}if(a>=this.options.particleCount*3)break}this.lines.geometry.setDrawRange(0,a*2),this.lines.geometry.attributes.position.needsUpdate=!0,this.lines.geometry.attributes.color.needsUpdate=!0}animate(){this.isDestroyed||(this.animationId=requestAnimationFrame(()=>this.animate()),this.updateParticles(),this.camera.position.x+=(this.mouse.x*.5-this.camera.position.x)*.02,this.camera.position.y+=(this.mouse.y*.3-this.camera.position.y)*.02,this.camera.lookAt(0,0,0),this.renderer.render(this.scene,this.camera))}onResize(){if(!this.canvas)return;const e=this.canvas.clientWidth,r=this.canvas.clientHeight;this.camera.aspect=e/r,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,r)}onMouseMove(e){this.mouse.x=e.clientX/window.innerWidth*2-1,this.mouse.y=-(e.clientY/window.innerHeight)*2+1}destroy(){this.isDestroyed=!0,this.animationId&&cancelAnimationFrame(this.animationId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("mousemove",this.handleMouseMove),this.particles&&(this.particles.geometry.dispose(),this.particles.material.dispose()),this.lines&&(this.lines.geometry.dispose(),this.lines.material.dispose()),this.renderer&&this.renderer.dispose()}}m.registerPlugin(y);let hi=null,fi=null;function to(){return`
    <!-- ═══════ HERO ═══════ -->
    <section class="hero">
      <div class="hero__content">
        <div class="hero__text">
          <div class="hero__label">
            <span class="hero__label-dot"></span>
            AI-FIRST DIGITAL STUDIO
          </div>
          <h1 class="hero__heading">
            Building AI-Powered<br>Digital Experiences<br>That Drive <span class="gradient-text">Growth</span>
          </h1>
          <p class="hero__desc">
            We help startups and growing businesses launch websites, SaaS platforms, e-commerce experiences, and AI-powered solutions that are built for scale.
          </p>
          <div class="hero__buttons">
            <a href="/contact" data-link class="btn btn--primary magnetic-btn">
              Start Your Project
              <span class="btn__arrow">→</span>
            </a>
            <a href="/work" data-link class="btn btn--secondary magnetic-btn">
              Explore Our Work
              <span class="btn__arrow">→</span>
            </a>
          </div>
        </div>
        <div class="hero__visual">
          <canvas class="hero__logo-3d" id="hero-canvas"></canvas>
        </div>
      </div>
    </section>

    <!-- ═══════ TECH MARQUEE ═══════ -->
    <div class="marquee">
      <div class="marquee__track">
        <span class="marquee__item"><span class="marquee__dot"></span> Next.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> React</span>
        <span class="marquee__item"><span class="marquee__dot"></span> TypeScript</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Node.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> OpenAI</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Claude</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Supabase</span>
        <span class="marquee__item"><span class="marquee__dot"></span> PostgreSQL</span>
        <span class="marquee__item"><span class="marquee__dot"></span> AWS</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Docker</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Vercel</span>
        <!-- Duplicated for seamless loop -->
        <span class="marquee__item"><span class="marquee__dot"></span> Next.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> React</span>
        <span class="marquee__item"><span class="marquee__dot"></span> TypeScript</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Node.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> OpenAI</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Claude</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Supabase</span>
        <span class="marquee__item"><span class="marquee__dot"></span> PostgreSQL</span>
        <span class="marquee__item"><span class="marquee__dot"></span> AWS</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Docker</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Vercel</span>
      </div>
    </div>

    <!-- ═══════ FEATURED PROJECT ═══════ -->
    <div class="section-divider"></div>

    <section class="section featured-project">
      <div class="container">
        <div class="featured-project__inner">
          <div class="featured-project__content reveal--left">
            <span class="section-label">Featured Project</span>
            <h2 class="featured-project__title reveal-text">Prisham Energy</h2>
            <p class="featured-project__desc">
              A modern EV charging solutions platform designed to help businesses showcase services, build credibility, and generate qualified leads.
            </p>
            <div class="featured-project__tags">
              <span class="tag">Strategy</span>
              <span class="tag">UI/UX Design</span>
              <span class="tag">Development</span>
              <span class="tag">SEO</span>
              <span class="tag">Performance Optimization</span>
            </div>
            <a href="/work" data-link class="card__link">
              View Case Study <span>→</span>
            </a>
          </div>
          <div class="featured-project__visual reveal-image" data-parallax="0.08">
            <div class="featured-project__mockup">
              <div class="featured-project__mockup-screen">
                <div class="featured-project__mockup-topbar">
                  <span class="featured-project__mockup-dot"></span>
                  <span class="featured-project__mockup-dot"></span>
                  <span class="featured-project__mockup-dot"></span>
                </div>
                <div class="featured-project__mockup-body">
                  <div class="featured-project__mockup-logo">Prisham Energy</div>
                  <div class="featured-project__mockup-text">Powering Sustainable Mobility</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ SERVICES GRID ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">What We Do</span>
          <h2 class="section-title reveal-text">Services Designed For Growth</h2>
        </div>
        <div class="services-grid" data-stagger>
          <div class="card">
            <div class="card__icon">🌐</div>
            <h3 class="card__title">Website Development</h3>
            <p class="card__text">Premium websites designed for performance and growth.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🛒</div>
            <h3 class="card__title">E-Commerce Development</h3>
            <p class="card__text">Scalable online stores that convert.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">💻</div>
            <h3 class="card__title">SaaS Development</h3>
            <p class="card__text">Custom SaaS products from MVP to enterprise.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🤖</div>
            <h3 class="card__title">AI Solutions</h3>
            <p class="card__text">Automation, AI agents, and intelligent systems.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">☁️</div>
            <h3 class="card__title">Cloud & DevOps</h3>
            <p class="card__text">Infrastructure and deployment optimization.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🛡️</div>
            <h3 class="card__title">Support & Maintenance</h3>
            <p class="card__text">Continuous improvement after launch.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ WHY REXNAV ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-divider" style="margin-bottom: var(--space-section)"></div>
        <div class="section-header reveal">
          <span class="section-label">Why Choose Us</span>
          <h2 class="section-title reveal-text">Why Businesses Choose RexNav</h2>
        </div>
        <div class="why-grid" data-stagger>
          <div class="why-card">
            <div class="why-card__icon">🧠</div>
            <h3 class="why-card__title">AI-First Thinking</h3>
            <p class="why-card__text">We use AI to solve real business problems.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">⚡</div>
            <h3 class="why-card__title">Modern Tech Stack</h3>
            <p class="why-card__text">We build with the latest, most reliable tools.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">💬</div>
            <h3 class="why-card__title">Transparent Communication</h3>
            <p class="why-card__text">Clear updates, timelines, and honest communication.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">🤝</div>
            <h3 class="why-card__title">Long-Term Partnership</h3>
            <p class="why-card__text">We grow together with your business.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">📐</div>
            <h3 class="why-card__title">Scalable Architecture</h3>
            <p class="why-card__text">Future-ready solutions built for growth.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">👤</div>
            <h3 class="why-card__title">Founder-Led</h3>
            <p class="why-card__text">Direct communication and accountability.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ PROCESS (Horizontal Scroll) ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">How We Work</span>
          <h2 class="section-title reveal-text">Our Process</h2>
        </div>
      </div>
      <div class="process" id="process-container">
        <div class="process__track" id="process-track">
          <div class="process__card">
            <div class="process__card-number">01</div>
            <h3 class="process__card-title">Discovery</h3>
            <p class="process__card-text">We understand your goals, challenges, and requirements.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">02</div>
            <h3 class="process__card-title">Strategy</h3>
            <p class="process__card-text">We define the scope, timeline, and strategic plan.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">03</div>
            <h3 class="process__card-title">Design</h3>
            <p class="process__card-text">We create modern, user-focused designs and high-fidelity mockups.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">04</div>
            <h3 class="process__card-title">Development</h3>
            <p class="process__card-text">We build secure, scalable, and high-performance systems.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">05</div>
            <h3 class="process__card-title">Testing</h3>
            <p class="process__card-text">We test, deploy, and ensure quality performance.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">06</div>
            <h3 class="process__card-title">Launch & Growth</h3>
            <p class="process__card-text">We provide continuous optimization and support.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ AI SOLUTIONS PREVIEW ═══════ -->
    <section class="section ai-section">
      <canvas class="ai-section__canvas" id="ai-canvas"></canvas>
      <div class="container ai-section__content">
        <div class="section-header reveal">
          <span class="section-label">AI Solutions</span>
          <h2 class="section-title reveal-text">AI-Powered Intelligence</h2>
        </div>
        <div class="ai-cards" data-stagger>
          <div class="ai-card">
            <div class="ai-card__icon">🤖</div>
            <h3 class="ai-card__title">AI Chatbots</h3>
            <p class="ai-card__text">Intelligent chatbots for customer support and lead generation.</p>
          </div>
          <div class="ai-card">
            <div class="ai-card__icon">🔄</div>
            <h3 class="ai-card__title">Workflow Automation</h3>
            <p class="ai-card__text">Automate repetitive tasks and increase operational efficiency.</p>
          </div>
          <div class="ai-card">
            <div class="ai-card__icon">🧠</div>
            <h3 class="ai-card__title">AI Agents</h3>
            <p class="ai-card__text">Autonomous AI agents that handle complex tasks and decisions for you.</p>
          </div>
        </div>
        <div style="text-align: center; margin-top: var(--space-2xl);" class="reveal">
          <a href="/ai-solutions" data-link class="btn btn--primary magnetic-btn">
            Explore AI Solutions
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="section-divider" style="margin-bottom: var(--space-3xl)"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title reveal-text">Ready To Build Something Great?</h2>
        <p class="cta-section__desc">Let's discuss your next website, product, or AI initiative.</p>
        <div class="cta-section__buttons">
          <a href="/discovery" data-link class="btn btn--primary magnetic-btn">
            Book Discovery Call
            <span class="btn__arrow">→</span>
          </a>
          <a href="/contact" data-link class="btn btn--secondary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function so(){const t=document.getElementById("hero-canvas");t&&(hi=new bi(t,{particleCount:120,spread:8,connectionDistance:1.8}));const e=document.getElementById("ai-canvas");e&&(fi=new bi(e,{particleCount:80,spread:10,connectionDistance:2})),vt();const r=document.getElementById("process-container"),i=document.getElementById("process-track");r&&i&&eo(r,i),m.timeline({delay:.2}).from(".hero__label",{opacity:0,y:20,duration:.8,ease:"power4.out"}).from(".hero__heading",{opacity:0,y:30,duration:1,ease:"power4.out"},"-=0.5").from(".hero__desc",{opacity:0,y:20,duration:.8,ease:"power4.out"},"-=0.6").from(".hero__buttons",{opacity:0,y:20,duration:.8,ease:"power4.out"},"-=0.5").from(".hero__visual",{opacity:0,scale:.9,duration:1.2,ease:"power4.out"},"-=0.8")}function io(){hi&&(hi.destroy(),hi=null),fi&&(fi.destroy(),fi=null),y.getAll().forEach(t=>t.kill())}const ro=Object.freeze(Object.defineProperty({__proto__:null,destroy:io,init:so,render:to},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);function no(){return`
    <!-- ═══════ PAGE HERO ═══════ -->
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content">
        <h1 class="page-hero__title reveal--up">Digital Services Built For Growth</h1>
        <p class="page-hero__desc reveal--up">
          We combine design, engineering, and AI to create digital experiences that drive measurable business outcomes.
        </p>
      </div>
    </section>

    <!-- ═══════ SERVICE DETAILS ═══════ -->
    <section class="section">
      <div class="container">

        <!-- 01 — Website Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">01</span>
            <h2 class="service-detail__title">Website Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  We build modern, fast, and SEO-friendly websites that represent your brand and drive results.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Corporate Websites</div>
                  <div class="service-detail__list-item">Landing Pages</div>
                  <div class="service-detail__list-item">Startup Websites</div>
                  <div class="service-detail__list-item">Portfolio Websites</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Next.js</span>
                <span class="tag">React</span>
                <span class="tag">WordPress</span>
                <span class="tag">Webflow</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 02 — E-Commerce Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">02</span>
            <h2 class="service-detail__title">E-Commerce Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Scalable e-commerce platforms that deliver seamless shopping experiences and drive revenue.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Shopify Stores</div>
                  <div class="service-detail__list-item">WooCommerce</div>
                  <div class="service-detail__list-item">Headless Commerce</div>
                  <div class="service-detail__list-item">Custom Stores</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Shopify</span>
                <span class="tag">WooCommerce</span>
                <span class="tag">Stripe</span>
                <span class="tag">Medusa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 03 — SaaS Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">03</span>
            <h2 class="service-detail__title">SaaS Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Custom SaaS solutions from MVP to enterprise-grade applications.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">MVP Development</div>
                  <div class="service-detail__list-item">Dashboards</div>
                  <div class="service-detail__list-item">Subscription Systems</div>
                  <div class="service-detail__list-item">Admin Panels</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">React</span>
                <span class="tag">Node.js</span>
                <span class="tag">PostgreSQL</span>
                <span class="tag">AWS</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 04 — AI Solutions -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">04</span>
            <h2 class="service-detail__title">AI Solutions</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  AI agents, automation, chatbots, and intelligent solutions that transform your operations.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">AI Chatbots</div>
                  <div class="service-detail__list-item">AI Agents</div>
                  <div class="service-detail__list-item">Knowledge Base AI</div>
                  <div class="service-detail__list-item">Workflow Automation</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">OpenAI</span>
                <span class="tag">LangChain</span>
                <span class="tag">Python</span>
                <span class="tag">Vector DBs</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 05 — Cloud & DevOps -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">05</span>
            <h2 class="service-detail__title">Cloud & DevOps</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Reliable infrastructure, CI/CD, monitoring, and deployment optimization.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">CI/CD Pipelines</div>
                  <div class="service-detail__list-item">AWS Infrastructure</div>
                  <div class="service-detail__list-item">Docker/Kubernetes</div>
                  <div class="service-detail__list-item">Monitoring</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">AWS</span>
                <span class="tag">Docker</span>
                <span class="tag">GitHub Actions</span>
                <span class="tag">Terraform</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 06 — Support & Maintenance -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">06</span>
            <h2 class="service-detail__title">Support & Maintenance</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Ongoing support, security updates, and feature improvements after launch.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Bug Fixes</div>
                  <div class="service-detail__list-item">Security Updates</div>
                  <div class="service-detail__list-item">Performance Optimization</div>
                  <div class="service-detail__list-item">Feature Additions</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Varies by project</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title">Ready To Get Started?</h2>
        <p class="cta-section__desc">Let's discuss which services are right for your project.</p>
        <div class="cta-section__buttons">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function oo(){vt();const t=document.querySelectorAll("[data-service]");t.forEach(r=>{r.querySelector(".service-detail__header").addEventListener("click",()=>{const s=r.classList.contains("active");t.forEach(n=>n.classList.remove("active")),s||r.classList.add("active")})}),m.timeline({delay:.2}).from(".page-hero__title",{opacity:0,y:30,duration:1,ease:"power4.out"}).from(".page-hero__desc",{opacity:0,y:20,duration:.8,ease:"power4.out"},"-=0.5")}function ao(){y.getAll().forEach(t=>t.kill())}const lo=Object.freeze(Object.defineProperty({__proto__:null,destroy:ao,init:oo,render:no},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);function co(){return`
    <!-- ═══════ PAGE HERO ═══════ -->
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content">
        <h1 class="page-hero__title reveal--up">Our Work</h1>
        <p class="page-hero__desc reveal--up">Real projects. Real impact.</p>
      </div>
    </section>

    <!-- ═══════ FEATURED PROJECT — PRISHAM ENERGY ═══════ -->
    <section class="section project-showcase">
      <div class="container">
        <div class="project-showcase__grid">
          <div class="project-card reveal--up">
            <div class="project-card__visual">
              <div class="featured-project__mockup">
                <div class="featured-project__mockup-screen">
                  <div class="featured-project__mockup-topbar">
                    <span class="featured-project__mockup-dot"></span>
                    <span class="featured-project__mockup-dot"></span>
                    <span class="featured-project__mockup-dot"></span>
                  </div>
                  <div class="featured-project__mockup-body">
                    <div class="featured-project__mockup-logo">Prisham Energy</div>
                    <div class="featured-project__mockup-text">Powering Sustainable Mobility</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="project-card__info">
              <span class="tag">Featured Project</span>
              <h2 class="project-card__title">Prisham Energy</h2>
              <p style="color: var(--color-text-secondary); font-size: var(--fs-body);">
                EV Charging Solutions Website
              </p>
              <div class="project-card__meta">
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Challenge</span>
                  <p class="project-card__meta-text">
                    Create a modern web presence for an EV charging company to showcase services, build credibility, and generate qualified leads.
                  </p>
                </div>
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Solution</span>
                  <p class="project-card__meta-text">
                    Designed and developed a responsive, SEO-optimized website with modern UI/UX, performance optimization, and lead generation features.
                  </p>
                </div>
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Deliverables</span>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.25rem;">
                    <span class="tag">Strategy</span>
                    <span class="tag">Responsive Development</span>
                    <span class="tag">SEO Optimization</span>
                    <span class="tag">Performance Optimization</span>
                    <span class="tag">Modern UI/UX Design</span>
                  </div>
                </div>
              </div>
              <a href="/work" data-link class="btn btn--primary magnetic-btn" style="align-self: flex-start; margin-top: var(--space-sm);">
                View Case Study
                <span class="btn__arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ COMING SOON ═══════ -->
    <section class="section">
      <div class="container">
        <div class="coming-soon reveal--scale">
          <div class="coming-soon__icon">🚀</div>
          <h3 class="coming-soon__title">More success stories coming soon.</h3>
          <p class="coming-soon__text">
            We're actively partnering with startups and businesses to create our next showcase projects.
          </p>
        </div>
      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title">Become Our Next Featured Project</h2>
        <p class="cta-section__desc">Let's create something extraordinary together.</p>
        <div class="cta-section__buttons">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function uo(){vt(),m.timeline({delay:.2}).from(".page-hero__title",{opacity:0,y:30,duration:1,ease:"power4.out"}).from(".page-hero__desc",{opacity:0,y:20,duration:.8,ease:"power4.out"},"-=0.5")}function po(){y.getAll().forEach(t=>t.kill())}const ho=Object.freeze(Object.defineProperty({__proto__:null,destroy:po,init:uo,render:co},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);let vi=null;const fo=[{icon:"💬",title:"AI Chatbots",text:"Intelligent chatbots for customer support with next-gen conversational AI. Handle queries, qualify leads, and provide 24/7 support."},{icon:"🤖",title:"AI Agents",text:"Autonomous AI agents that handle complex tasks, make decisions, and execute workflows independently."},{icon:"🔄",title:"Workflow Automation",text:"Automate repetitive tasks and streamline business operations for maximum operational efficiency."},{icon:"📚",title:"Knowledge Base AI",text:"AI-powered internal knowledge assistants that help teams find information instantly from your company documents."},{icon:"📄",title:"Document Intelligence",text:"Extract, analyze, and process information from documents using AI. Handle invoices, contracts, and reports."},{icon:"🔗",title:"Custom AI Integrations",text:"Integrate AI capabilities into your existing systems. Connect AI with your CRM, ERP, or custom applications."}],vo=[{value:"1+",label:"Years of Innovation"},{value:"100%",label:"Client Satisfaction"},{value:"Modern",label:"Tech Stack"},{value:"Founder-Led",label:"Approach"}];function go(){return`
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">AI Solutions That Drive <span class="gradient-text">Real Business Results</span></h1>
        <p class="page-hero__desc reveal reveal--up">We build AI-powered solutions and automation systems that help businesses save time, reduce costs, and scale smarter.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">What We Build</span>
          <h2 class="section-title">AI-Powered <span class="gradient-text">Solutions</span></h2>
          <p class="section-desc">From intelligent chatbots to autonomous agents — we build AI systems that deliver measurable impact.</p>
        </div>
        <div class="ai-cards" data-stagger>
          ${fo.map(t=>`
            <div class="ai-card">
              <span class="ai-card__icon">${t.icon}</span>
              <h3 class="ai-card__title">${t.title}</h3>
              <p class="ai-card__text">${t.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="ai-section">
      <canvas class="ai-section__canvas"></canvas>
      <div class="ai-section__content container">
        <h2 class="section-title reveal reveal--up" style="max-width: 700px; margin: 0 auto;">The Future of <span class="gradient-text">Business Intelligence</span></h2>
        <p class="section-desc reveal reveal--up" style="max-width: 560px; margin: 1.5rem auto 0;">AI is transforming how businesses operate, make decisions, and serve customers. We help you harness that power with practical, scalable solutions tailored to your needs.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">Impact</span>
          <h2 class="section-title">Why <span class="gradient-text">RexNav</span></h2>
        </div>
        <div class="reveal" style="display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap; text-align: center; padding: 2rem 0;">
          ${vo.map(t=>`
            <div style="flex: 1; min-width: 180px; max-width: 240px;">
              <div class="gradient-text" style="font-size: 2.5rem; font-weight: 800; line-height: 1.2; margin-bottom: 0.5rem;">${t.value}</div>
              <p style="color: #A1A1A1; font-size: 0.95rem; font-weight: 500;">${t.label}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-section__bg"></div>
      <div class="cta-section__content container">
        <h2 class="cta-section__title reveal reveal--up">Ready To <span class="gradient-text">Leverage AI?</span></h2>
        <p class="cta-section__desc reveal reveal--up">Let's discuss how AI can transform your business operations.</p>
        <div class="cta-section__buttons reveal reveal--up">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function _o(){vt();const t=document.querySelector(".ai-section__canvas");t&&(vi=new bi(t,{particleCount:80,spread:10,connectionDistance:2}))}function mo(){vi&&(vi.destroy(),vi=null),y.getAll().forEach(t=>t.kill())}const yo=Object.freeze(Object.defineProperty({__proto__:null,destroy:mo,init:_o,render:go},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);const wo=[{icon:"💡",title:"Innovation",text:"Constantly exploring new technologies"},{icon:"🔍",title:"Transparency",text:"Open communication always"},{icon:"⚡",title:"Reliability",text:"Delivering on promises"},{icon:"✨",title:"Quality",text:"Excellence in every detail"},{icon:"🤝",title:"Partnership",text:"Growing together with clients"}];function bo(){return`
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Building Digital Products <span class="gradient-text">With Purpose</span></h1>
        <p class="page-hero__desc reveal reveal--up">Technology, design, and AI — working together to help businesses grow.</p>
      </div>
    </section>

    <section class="section story-section">
      <div class="container container--narrow">
        <p class="story-section__text reveal reveal--up" style="font-size: 1.75rem; font-weight: 500; color: #F8F8F8; line-height: 1.6; margin-bottom: 2rem;">
          RexNav was founded with a simple goal: <strong>help businesses leverage modern technology, AI, and design to grow faster.</strong>
        </p>
        <p class="reveal reveal--up" style="font-size: 1.1rem; color: #A1A1A1; line-height: 1.8;">
          We focus on delivering scalable, high-quality digital solutions without unnecessary complexity. Every project is approached with the same commitment to excellence, whether it's a startup website or an enterprise AI integration.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">What Drives Us</span>
          <h2 class="section-title">Mission & <span class="gradient-text">Vision</span></h2>
        </div>
        <div class="mission-vision" data-stagger>
          <div class="card" style="padding: 2.5rem;">
            <span class="card__icon" style="font-size: 1.5rem; margin-bottom: 1rem; display: block;">🎯</span>
            <h3 class="card__title" style="margin-bottom: 1rem;">Our Mission</h3>
            <p class="card__text">Empower businesses through scalable, modern digital solutions that combine design excellence with technical innovation and AI intelligence.</p>
          </div>
          <div class="card" style="padding: 2.5rem;">
            <span class="card__icon" style="font-size: 1.5rem; margin-bottom: 1rem; display: block;">🔭</span>
            <h3 class="card__title" style="margin-bottom: 1rem;">Our Vision</h3>
            <p class="card__text">Become a trusted technology partner for startups and modern businesses globally, known for quality, transparency, and long-term impact.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">Our Values</span>
          <h2 class="section-title">What We <span class="gradient-text">Stand For</span></h2>
        </div>
        <div class="values-grid" data-stagger>
          ${wo.map(t=>`
            <div class="value-card">
              <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">${t.icon}</span>
              <h3 style="font-size: 1.1rem; font-weight: 700; color: #F8F8F8; margin-bottom: 0.5rem;">${t.title}</h3>
              <p style="font-size: 0.9rem; color: #A1A1A1; line-height: 1.6;">${t.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section founder-section">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; align-items: center;">
          <div class="reveal reveal--left" style="background: #0A0A0A; border: 1px solid rgba(229, 25, 94, 0.15); border-radius: 16px; padding: 4rem; display: flex; align-items: center; justify-content: center; aspect-ratio: 1;">
            <span style="font-size: 6rem; opacity: 0.6;">👤</span>
          </div>
          <div class="reveal reveal--right">
            <span class="section-label" style="margin-bottom: 1.5rem; display: block;">Founder-Led</span>
            <blockquote style="font-size: 1.5rem; font-weight: 600; color: #F8F8F8; line-height: 1.5; margin-bottom: 1.5rem; border-left: 3px solid #E5195E; padding-left: 1.5rem;">
              Every project receives direct founder involvement to ensure quality, communication, and execution. We don't just build products — we build partnerships.
            </blockquote>
            <p style="font-size: 1.05rem; color: #A1A1A1; line-height: 1.8;">
              At RexNav, you work directly with the founder and a dedicated team. This means faster decisions, clearer communication, and higher accountability on every project.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-section__bg"></div>
      <div class="cta-section__content container">
        <h2 class="cta-section__title reveal reveal--up">Let's Build <span class="gradient-text">Together</span></h2>
        <p class="cta-section__desc reveal reveal--up">Ready to start your next project with a team that cares?</p>
        <div class="cta-section__buttons reveal reveal--up">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `}function So(){vt()}function xo(){y.getAll().forEach(t=>t.kill())}const Eo=Object.freeze(Object.defineProperty({__proto__:null,destroy:xo,init:So,render:bo},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);let qs=null;function Ao(){return`
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Let's Build Something <span class="gradient-text">Great Together</span></h1>
        <p class="page-hero__desc reveal reveal--up">Have a project in mind? Let's discuss how we can help bring it to life.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-info reveal reveal--left">
            <div class="contact-info__item">
              <span class="contact-info__label">Email</span>
              <a href="mailto:hello@rexnav.com" class="contact-info__value">hello@rexnav.com</a>
            </div>
            <div class="contact-info__item">
              <span class="contact-info__label">Schedule a Call</span>
              <a href="/discovery" data-link class="contact-info__value">Book a meeting with us</a>
            </div>
            <div class="contact-info__item">
              <span class="contact-info__label">Location</span>
              <span class="contact-info__value">India (Working with clients worldwide)</span>
            </div>
          </div>

          <div class="contact-form reveal reveal--right">
            <form id="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required>
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required>
                </div>
              </div>
              <div class="form-group">
                <label for="company">Company Name</label>
                <input type="text" id="company" name="company" placeholder="Your company">
              </div>
              <div class="form-group">
                <label for="budget">Budget</label>
                <select id="budget" name="budget">
                  <option value="">Select Budget Range</option>
                  <option value="5k-10k">$5K - $10K</option>
                  <option value="10k-25k">$10K - $25K</option>
                  <option value="25k-50k">$25K - $50K</option>
                  <option value="50k+">$50K+</option>
                </select>
              </div>
              <div class="form-group">
                <label for="details">Project Details</label>
                <textarea id="details" name="details" rows="5" placeholder="Tell us about your project, goals, and timeline..."></textarea>
              </div>
              <button type="submit" class="btn btn--primary" style="width: 100%; justify-content: center;">
                Send Message
                <span class="btn__arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `}function To(){vt();const t=document.getElementById("contact-form");t&&(qs=e=>{e.preventDefault();const r=t.querySelector('button[type="submit"]'),i=r.innerHTML;r.innerHTML="Message Sent ✓",r.style.pointerEvents="none",r.style.opacity="0.7",setTimeout(()=>{r.innerHTML=i,r.style.pointerEvents="",r.style.opacity="",t.reset()},3e3)},t.addEventListener("submit",qs))}function ko(){const t=document.getElementById("contact-form");t&&qs&&(t.removeEventListener("submit",qs),qs=null),y.getAll().forEach(e=>e.kill())}const Co=Object.freeze(Object.defineProperty({__proto__:null,destroy:ko,init:To,render:Ao},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);const Po=[{icon:"🌐",title:"Website Projects",text:"New websites, redesigns, and web applications"},{icon:"💻",title:"SaaS Development",text:"MVP development, dashboards, and subscription platforms"},{icon:"🤖",title:"AI Solutions",text:"Chatbots, AI agents, and automation systems"},{icon:"🛒",title:"E-Commerce",text:"Online stores, payment integration, and scaling"}];function Mo(){return`
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Book A Free <span class="gradient-text">Discovery Call</span></h1>
        <p class="page-hero__desc reveal reveal--up">Schedule a 30-minute call to discuss your project, goals, and how we can help.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="discovery-layout">
          <div class="discovery-info reveal reveal--left">
            <h2 style="font-size: 1.75rem; font-weight: 700; color: #F8F8F8; margin-bottom: 2rem;">What We'll Discuss</h2>
            <div class="discovery-features">
              ${Po.map(t=>`
                <div class="discovery-feature">
                  <span class="discovery-feature__icon">${t.icon}</span>
                  <div class="discovery-feature__content">
                    <h3 class="discovery-feature__title">${t.title}</h3>
                    <p class="discovery-feature__text">${t.text}</p>
                  </div>
                </div>
              `).join("")}
            </div>
            <p style="color: #A1A1A1; font-size: 0.95rem; margin-top: 2rem; font-style: italic;">No commitment required. Let's just talk about your vision.</p>
          </div>

          <div class="discovery-embed reveal reveal--right">
            <div style="background: #0A0A0A; border: 1px solid rgba(229, 25, 94, 0.15); border-radius: 16px; padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; min-height: 400px; gap: 1rem;">
              <span style="font-size: 4rem; display: block; margin-bottom: 0.5rem;">📅</span>
              <h3 style="font-size: 1.25rem; font-weight: 600; color: #F8F8F8;">Calendly Integration</h3>
              <p style="color: #A1A1A1; font-size: 0.9rem; max-width: 280px; line-height: 1.6;">Connect your Calendly account to enable booking</p>
              <div style="width: 60px; height: 1px; background: rgba(229, 25, 94, 0.3); margin: 0.5rem 0;"></div>
              <p style="color: #A1A1A1; font-size: 0.85rem;">Or schedule a call directly</p>
              <a href="mailto:hello@rexnav.com" class="btn btn--primary" style="margin-top: 0.5rem;">
                hello@rexnav.com
                <span class="btn__arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function Lo(){vt()}function Do(){y.getAll().forEach(t=>t.kill())}const Oo=Object.freeze(Object.defineProperty({__proto__:null,destroy:Do,init:Lo,render:Mo},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);const Ro=[{category:"AI",title:"How AI Chatbots Are Transforming Customer Support",excerpt:"Discover how businesses are using AI-powered chatbots to improve response times and customer satisfaction.",date:"Coming Soon",gradient:"linear-gradient(135deg, #E5195E 0%, #8B0F3A 100%)"},{category:"Web Development",title:"Why Next.js Is The Future of Web Development",excerpt:"A deep dive into why Next.js has become the go-to framework for modern web applications.",date:"Coming Soon",gradient:"linear-gradient(135deg, #1E3A5F 0%, #0D1B2A 100%)"},{category:"SaaS",title:"Building Your First SaaS MVP: A Complete Guide",excerpt:"Everything you need to know about building, launching, and scaling your first SaaS product.",date:"Coming Soon",gradient:"linear-gradient(135deg, #5E1E8E 0%, #2A0D4E 100%)"},{category:"Startups",title:"Digital Strategy For Startups: Where To Begin",excerpt:"A practical guide to building your digital presence as a startup founder.",date:"Coming Soon",gradient:"linear-gradient(135deg, #1E5E3A 0%, #0D2A1B 100%)"},{category:"Design",title:"The Psychology of Premium Web Design",excerpt:"How design choices influence user perception, trust, and conversion rates.",date:"Coming Soon",gradient:"linear-gradient(135deg, #5E4A1E 0%, #2A210D 100%)"},{category:"AI",title:"AI Agents: The Next Evolution of Automation",excerpt:"Understanding autonomous AI agents and how they can revolutionize your business workflows.",date:"Coming Soon",gradient:"linear-gradient(135deg, #E5195E 0%, #4A0D2A 100%)"}],Io=["All","Web Development","SaaS","AI","Startups","Design"];function zo(t){return`
    <article class="blog-card reveal reveal--up">
      <div class="blog-card__image" style="background: ${t.gradient}; min-height: 200px; display: flex; align-items: center; justify-content: center; border-radius: 12px 12px 0 0;">
        <span style="color: #F8F8F8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7;">${t.category}</span>
      </div>
      <div class="blog-card__content">
        <span class="blog-card__category">${t.category}</span>
        <h3 class="blog-card__title">${t.title}</h3>
        <p class="blog-card__excerpt">${t.excerpt}</p>
        <span class="blog-card__date">${t.date}</span>
      </div>
    </article>
  `}function Wo(){return`
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Insights On Design, <span class="gradient-text">Technology & AI</span></h1>
        <p class="page-hero__desc reveal reveal--up">Thoughts, guides, and deep dives into web development, SaaS, AI, and modern technology.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="blog-filters reveal reveal--up">
          ${Io.map((t,e)=>`
            <button class="blog-filter${e===0?" active":""}" data-filter="${t}">${t}</button>
          `).join("")}
        </div>

        <div class="blog-grid" data-stagger>
          ${Ro.map(t=>zo(t)).join("")}
        </div>
      </div>
    </section>
  `}let $i=[];function No(){vt();const t=document.querySelectorAll(".blog-filter");t.forEach(e=>{const r=()=>{t.forEach(i=>i.classList.remove("active")),e.classList.add("active")};e.addEventListener("click",r),$i.push({el:e,handler:r})})}function Fo(){$i.forEach(({el:t,handler:e})=>{t.removeEventListener("click",e)}),$i=[],y.getAll().forEach(t=>t.kill())}const Bo=Object.freeze(Object.defineProperty({__proto__:null,destroy:Fo,init:No,render:Wo},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);let gi=null;function qo(){return`
    <section class="not-found">
      <canvas class="not-found__canvas"></canvas>
      <div class="not-found__content">
        <h1 class="not-found__code gradient-text reveal reveal--scale">404</h1>
        <h2 class="not-found__text reveal reveal--up">Page Not Found</h2>
        <p class="not-found__subtitle reveal reveal--up" style="color: #A1A1A1; font-size: 1.05rem; max-width: 440px; margin: 1rem auto 2rem; line-height: 1.7;">The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" data-link class="btn btn--primary magnetic-btn reveal reveal--up">
          Return Home
          <span class="btn__arrow">→</span>
        </a>
      </div>
    </section>
  `}function Ho(){vt();const t=document.querySelector(".not-found__canvas");t&&(gi=new bi(t,{particleCount:60,spread:6}))}function jo(){gi&&(gi.destroy(),gi=null),y.getAll().forEach(t=>t.kill())}const $o=Object.freeze(Object.defineProperty({__proto__:null,destroy:jo,init:Ho,render:qo},Symbol.toStringTag,{value:"Module"}));m.registerPlugin(y);window.ScrollTrigger=y;function Yo(){const t=new $n({duration:1.4,easing:e=>Math.min(1,1.001-Math.pow(2,-10*e)),orientation:"vertical",gestureOrientation:"vertical",smoothWheel:!0,syncTouch:!1,touchMultiplier:2});return t.on("scroll",y.update),m.ticker.add(e=>{t.raf(e*1e3)}),m.ticker.lagSmoothing(0),window.__lenis=t,t}function Xo(){xt("/",ro),xt("/services",lo),xt("/work",ho),xt("/ai-solutions",yo),xt("/about",Eo),xt("/contact",Co),xt("/discovery",Oo),xt("/blog",Bo),xt("/404",$o)}async function Vo(){Xo(),await Qn(),Yo(),Vn(),Jn(),Xn(),Zn(),console.log("%c REXNAV %c AI-Powered Digital Experiences ","background: #E5195E; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;","background: #111; color: #F8F8F8; padding: 4px 8px; border-radius: 0 4px 4px 0;")}document.addEventListener("DOMContentLoaded",Vo);
