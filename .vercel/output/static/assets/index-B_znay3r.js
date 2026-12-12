import{r as f,j as o}from"./index-Z9ikjP-z.js";function hr(){const[e,t]=f.useState({x:-100,y:-100}),[n,s]=f.useState(!1),[a,r]=f.useState(!1);return f.useEffect(()=>{const i=d=>{t({x:d.clientX,y:d.clientY});const u=d.target instanceof Element?d.target:null,c=!!u?.closest("#top");r(!c),s(!c&&!!u?.closest("a, button, [data-cursor-hover]"))},l=()=>r(!1);return window.addEventListener("mousemove",i),document.addEventListener("mouseleave",l),()=>{window.removeEventListener("mousemove",i),document.removeEventListener("mouseleave",l)}},[]),a?o.jsx(o.Fragment,{children:o.jsx("div",{className:"pointer-events-none fixed z-[100] hidden md:block rounded-full mix-blend-screen transition-[width,height] duration-200",style:{left:e.x,top:e.y,width:n?56:16,height:n?56:16,transform:"translate(-50%, -50%)",background:"radial-gradient(circle, oklch(0.68 0.20 40 / 0.9), oklch(0.68 0.20 40 / 0.1) 60%, transparent 70%)",filter:"blur(2px)"}})}):null}const As=f.createContext({});function Xe(e){const t=f.useRef(null);return t.current===null&&(t.current=e()),t.current}const pr=typeof window<"u",tn=pr?f.useLayoutEffect:f.useEffect,gt=f.createContext(null);function fr(e,t){e.indexOf(t)===-1&&e.push(t)}function nn(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}const me=(e,t,n)=>n>t?t:n<e?e:n;let sn=()=>{};const ge={},Cs=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);function Ms(e){return typeof e=="object"&&e!==null}const Ns=e=>/^0[^.\s]+$/u.test(e);function Vs(e){let t;return()=>(t===void 0&&(t=e()),t)}const Pe=e=>e,mr=(e,t)=>n=>t(e(n)),xt=(...e)=>e.reduce(mr),an=(e,t,n)=>{const s=t-e;return s===0?1:(n-e)/s};class Ps{constructor(){this.subscriptions=[]}add(t){return fr(this.subscriptions,t),()=>nn(this.subscriptions,t)}notify(t,n,s){const a=this.subscriptions.length;if(a)if(a===1)this.subscriptions[0](t,n,s);else for(let r=0;r<a;r++){const i=this.subscriptions[r];i&&i(t,n,s)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const te=e=>e*1e3,se=e=>e/1e3;function Es(e,t){return t?e*(1e3/t):0}const gr=(e,t,n)=>{const s=t-e;return((n-e)%s+s)%s+e},Rs=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,xr=1e-7,yr=12;function br(e,t,n,s,a){let r,i,l=0;do i=t+(n-t)/2,r=Rs(i,s,a)-e,r>0?n=i:t=i;while(Math.abs(r)>xr&&++l<yr);return i}function Ue(e,t,n,s){if(e===t&&n===s)return Pe;const a=r=>br(r,0,1,e,n);return r=>r===0||r===1?r:Rs(a(r),t,s)}const Is=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Fs=e=>t=>1-e(1-t),Ls=Ue(.33,1.53,.69,.99),rn=Fs(Ls),Os=Is(rn),Ds=e=>e>=1?1:(e*=2)<1?.5*rn(e):.5*(2-Math.pow(2,-10*(e-1))),on=e=>1-Math.sin(Math.acos(e)),vr=Fs(on),Bs=Is(on),wr=Ue(.42,0,1,1),kr=Ue(0,0,.58,1),zs=Ue(.42,0,.58,1),$s=e=>Array.isArray(e)&&typeof e[0]!="number";function Ks(e,t){return $s(e)?e[gr(0,e.length,t)]:e}const Ys=e=>Array.isArray(e)&&typeof e[0]=="number",Sr={linear:Pe,easeIn:wr,easeInOut:zs,easeOut:kr,circIn:on,circInOut:Bs,circOut:vr,backIn:rn,backInOut:Os,backOut:Ls,anticipate:Ds},Tr=e=>typeof e=="string",Pn=e=>{if(Ys(e)){sn(e.length===4);const[t,n,s,a]=e;return Ue(t,n,s,a)}else if(Tr(e))return Sr[e];return e},Qe=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function jr(e,t){let n=new Set,s=new Set,a=!1,r=!1;const i=new WeakSet;let l={delta:0,timestamp:0,isProcessing:!1};function d(c){i.has(c)&&(u.schedule(c),e()),c(l)}const u={schedule:(c,h=!1,p=!1)=>{const m=p&&a?n:s;return h&&i.add(c),m.add(c),c},cancel:c=>{s.delete(c),i.delete(c)},process:c=>{if(l=c,a){r=!0;return}a=!0;const h=n;n=s,s=h,n.forEach(d),n.clear(),a=!1,r&&(r=!1,u.process(c))}};return u}const Ar=40;function Gs(e,t){let n=!1,s=!0;const a={delta:0,timestamp:0,isProcessing:!1},r=()=>n=!0,i=Qe.reduce((k,w)=>(k[w]=jr(r),k),{}),{setup:l,read:d,resolveKeyframes:u,preUpdate:c,update:h,preRender:p,render:g,postRender:m}=i,y=()=>{const k=ge.useManualTiming,w=k?a.timestamp:performance.now();n=!1,k||(a.delta=s?1e3/60:Math.max(Math.min(w-a.timestamp,Ar),1)),a.timestamp=w,a.isProcessing=!0,l.process(a),d.process(a),u.process(a),c.process(a),h.process(a),p.process(a),g.process(a),m.process(a),a.isProcessing=!1,n&&t&&(s=!1,e(y))},b=()=>{n=!0,s=!0,a.isProcessing||e(y)};return{schedule:Qe.reduce((k,w)=>{const A=i[w];return k[w]=(V,R=!1,C=!1)=>(n||b(),A.schedule(V,R,C)),k},{}),cancel:k=>{for(let w=0;w<Qe.length;w++)i[Qe[w]].cancel(k)},state:a,steps:i}}const{schedule:Z,cancel:ct,state:dt}=Gs(typeof requestAnimationFrame<"u"?requestAnimationFrame:Pe,!0);let st;function Cr(){st=void 0}const Q={now:()=>(st===void 0&&Q.set(dt.isProcessing||ge.useManualTiming?dt.timestamp:performance.now()),st),set:e=>{st=e,queueMicrotask(Cr)}},Ws=e=>t=>typeof t=="string"&&t.startsWith(e),_s=Ws("--"),Mr=Ws("var(--"),ln=e=>Mr(e)?Nr.test(e.split("/*")[0].trim()):!1,Nr=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function En(e){return typeof e!="string"?!1:e.split("/*")[0].includes("var(--")}const Ee={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},Ge={...Ee,transform:e=>me(0,1,e)},et={...Ee,default:1},$e=e=>Math.round(e*1e5)/1e5,cn=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function Vr(e){return e==null}const Pr=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,dn=(e,t)=>n=>!!(typeof n=="string"&&Pr.test(n)&&n.startsWith(e)||t&&!Vr(n)&&Object.prototype.hasOwnProperty.call(n,t)),qs=(e,t,n)=>s=>{if(typeof s!="string")return s;const[a,r,i,l]=s.match(cn);return{[e]:parseFloat(a),[t]:parseFloat(r),[n]:parseFloat(i),alpha:l!==void 0?parseFloat(l):1}},Er=e=>me(0,255,e),kt={...Ee,transform:e=>Math.round(Er(e))},be={test:dn("rgb","red"),parse:qs("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:s=1})=>"rgba("+kt.transform(e)+", "+kt.transform(t)+", "+kt.transform(n)+", "+$e(Ge.transform(s))+")"};function Rr(e){let t="",n="",s="",a="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),s=e.substring(5,7),a=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),s=e.substring(3,4),a=e.substring(4,5),t+=t,n+=n,s+=s,a+=a),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(s,16),alpha:a?parseInt(a,16)/255:1}}const Ft={test:dn("#"),parse:Rr,transform:be.transform},Ze=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),pe=Ze("deg"),Me=Ze("%"),T=Ze("px"),Ir=Ze("vh"),Fr=Ze("vw"),Rn={...Me,parse:e=>Me.parse(e)/100,transform:e=>Me.transform(e*100)},Ce={test:dn("hsl","hue"),parse:qs("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:s=1})=>"hsla("+Math.round(e)+", "+Me.transform($e(t))+", "+Me.transform($e(n))+", "+$e(Ge.transform(s))+")"},D={test:e=>be.test(e)||Ft.test(e)||Ce.test(e),parse:e=>be.test(e)?be.parse(e):Ce.test(e)?Ce.parse(e):Ft.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?be.transform(e):Ce.transform(e),getAnimatableNone:e=>{const t=D.parse(e);return t.alpha=0,D.transform(t)}},Lr=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Or(e){return isNaN(e)&&typeof e=="string"&&(e.match(cn)?.length||0)+(e.match(Lr)?.length||0)>0}const Hs="number",Xs="color",Dr="var",Br="var(",In="${}",zr=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ne(e){const t=e.toString(),n=[],s={color:[],number:[],var:[]},a=[];let r=0;const l=t.replace(zr,d=>(D.test(d)?(s.color.push(r),a.push(Xs),n.push(D.parse(d))):d.startsWith(Br)?(s.var.push(r),a.push(Dr),n.push(d)):(s.number.push(r),a.push(Hs),n.push(parseFloat(d))),++r,In)).split(In);return{values:n,split:l,indexes:s,types:a}}function $r(e){return Ne(e).values}function Us({split:e,types:t}){const n=e.length;return s=>{let a="";for(let r=0;r<n;r++)if(a+=e[r],s[r]!==void 0){const i=t[r];i===Hs?a+=$e(s[r]):i===Xs?a+=D.transform(s[r]):a+=s[r]}return a}}function Kr(e){return Us(Ne(e))}const Yr=e=>typeof e=="number"?0:D.test(e)?D.getAnimatableNone(e):e,Gr=(e,t)=>typeof e=="number"?t?.trim().endsWith("/")?e:0:Yr(e);function Wr(e){const t=Ne(e);return Us(t)(t.values.map((s,a)=>Gr(s,t.split[a])))}const ae={test:Or,parse:$r,createTransformer:Kr,getAnimatableNone:Wr};function St(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function _r({hue:e,saturation:t,lightness:n,alpha:s}){e/=360,t/=100,n/=100;let a=0,r=0,i=0;if(!t)a=r=i=n;else{const l=n<.5?n*(1+t):n+t-n*t,d=2*n-l;a=St(d,l,e+1/3),r=St(d,l,e),i=St(d,l,e-1/3)}return{red:Math.round(a*255),green:Math.round(r*255),blue:Math.round(i*255),alpha:s}}function ut(e,t){return n=>n>0?t:e}const Re=(e,t,n)=>e+(t-e)*n,Tt=(e,t,n)=>{const s=e*e,a=n*(t*t-s)+s;return a<0?0:Math.sqrt(a)},qr=[Ft,be,Ce],Hr=e=>qr.find(t=>t.test(e));function Fn(e){const t=Hr(e);if(!t)return!1;let n=t.parse(e);return t===Ce&&(n=_r(n)),n}const Ln=(e,t)=>{const n=Fn(e),s=Fn(t);if(!n||!s)return ut(e,t);const a={...n};return r=>(a.red=Tt(n.red,s.red,r),a.green=Tt(n.green,s.green,r),a.blue=Tt(n.blue,s.blue,r),a.alpha=Re(n.alpha,s.alpha,r),be.transform(a))},Lt=new Set(["none","hidden"]);function Xr(e,t){return Lt.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Ur(e,t){return n=>Re(e,t,n)}function un(e){return typeof e=="number"?Ur:typeof e=="string"?ln(e)?ut:D.test(e)?Ln:Qr:Array.isArray(e)?Zs:typeof e=="object"?D.test(e)?Ln:Zr:ut}function Zs(e,t){const n=[...e],s=n.length,a=e.map((r,i)=>un(r)(r,t[i]));return r=>{for(let i=0;i<s;i++)n[i]=a[i](r);return n}}function Zr(e,t){const n={...e,...t},s={};for(const a in n)e[a]!==void 0&&t[a]!==void 0&&(s[a]=un(e[a])(e[a],t[a]));return a=>{for(const r in s)n[r]=s[r](a);return n}}function Jr(e,t){const n=[],s={color:0,var:0,number:0};for(let a=0;a<t.values.length;a++){const r=t.types[a],i=e.indexes[r][s[r]],l=e.values[i]??0;n[a]=l,s[r]++}return n}const Qr=(e,t)=>{const n=ae.createTransformer(t),s=Ne(e),a=Ne(t);return s.indexes.var.length===a.indexes.var.length&&s.indexes.color.length===a.indexes.color.length&&s.indexes.number.length>=a.indexes.number.length?Lt.has(e)&&!a.values.length||Lt.has(t)&&!s.values.length?Xr(e,t):xt(Zs(Jr(s,a),a.values),n):ut(e,t)};function Js(e,t,n){return typeof e=="number"&&typeof t=="number"&&typeof n=="number"?Re(e,t,n):un(e)(e,t)}const ei=e=>{const t=({timestamp:n})=>e(n);return{start:(n=!0)=>Z.update(t,n),stop:()=>ct(t),now:()=>dt.isProcessing?dt.timestamp:Q.now()}},Qs=(e,t,n=10)=>{let s="";const a=Math.max(Math.round(t/n),2);for(let r=0;r<a;r++)s+=Math.round(e(r/(a-1))*1e4)/1e4+", ";return`linear(${s.substring(0,s.length-2)})`},ht=2e4;function hn(e){let t=0;const n=50;let s=e.next(t);for(;!s.done&&t<ht;)t+=n,s=e.next(t);return t>=ht?1/0:t}function ea(e,t=100,n){const s=n({...e,keyframes:[0,t]}),a=Math.min(hn(s),ht);return{type:"keyframes",ease:r=>s.next(a*r).value/t,duration:se(a)}}const O={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Ot(e,t){return e*Math.sqrt(1-t*t)}const ti=12;function ni(e,t,n){let s=n;for(let a=1;a<ti;a++)s=s-e(s)/t(s);return s}const jt=.001;function si({duration:e=O.duration,bounce:t=O.bounce,velocity:n=O.velocity,mass:s=O.mass}){let a,r,i=1-t;i=me(O.minDamping,O.maxDamping,i),e=me(O.minDuration,O.maxDuration,se(e)),i<1?(a=u=>{const c=u*i,h=c*e,p=c-n,g=Ot(u,i),m=Math.exp(-h);return jt-p/g*m},r=u=>{const h=u*i*e,p=h*n+n,g=Math.pow(i,2)*Math.pow(u,2)*e,m=Math.exp(-h),y=Ot(Math.pow(u,2),i);return(-a(u)+jt>0?-1:1)*((p-g)*m)/y}):(a=u=>{const c=Math.exp(-u*e),h=(u-n)*e+1;return-jt+c*h},r=u=>{const c=Math.exp(-u*e),h=(n-u)*(e*e);return c*h});const l=5/e,d=ni(a,r,l);if(e=te(e),isNaN(d))return{stiffness:O.stiffness,damping:O.damping,duration:e};{const u=Math.pow(d,2)*s;return{stiffness:u,damping:i*2*Math.sqrt(s*u),duration:e}}}const ai=["duration","bounce"],ri=["stiffness","damping","mass"];function On(e,t){return t.some(n=>e[n]!==void 0)}function ii(e){let t={velocity:O.velocity,stiffness:O.stiffness,damping:O.damping,mass:O.mass,isResolvedFromDuration:!1,...e};if(!On(e,ri)&&On(e,ai))if(t.velocity=0,e.visualDuration){const n=e.visualDuration,s=2*Math.PI/(n*1.2),a=s*s,r=2*me(.05,1,1-(e.bounce||0))*Math.sqrt(a);t={...t,mass:O.mass,stiffness:a,damping:r}}else{const n=si({...e,velocity:0});t={...t,...n,mass:O.mass},t.isResolvedFromDuration=!0}return t}function We(e=O.visualDuration,t=O.bounce){const n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:s,restDelta:a}=n;const r=n.keyframes[0],i=n.keyframes[n.keyframes.length-1],l={done:!1,value:r},{stiffness:d,damping:u,mass:c,duration:h,velocity:p,isResolvedFromDuration:g}=ii({...n,velocity:-se(n.velocity||0)}),m=p||0,y=u/(2*Math.sqrt(d*c)),b=i-r,x=se(Math.sqrt(d/c)),v=Math.abs(b)<5;s||(s=v?O.restSpeed.granular:O.restSpeed.default),a||(a=v?O.restDelta.granular:O.restDelta.default);let k,w,A,V,R,C;if(y<1)A=Ot(x,y),V=(m+y*x*b)/A,k=j=>{const P=Math.exp(-y*x*j);return i-P*(V*Math.sin(A*j)+b*Math.cos(A*j))},R=y*x*V+b*A,C=y*x*b-V*A,w=j=>Math.exp(-y*x*j)*(R*Math.sin(A*j)+C*Math.cos(A*j));else if(y===1){k=P=>i-Math.exp(-x*P)*(b+(m+x*b)*P);const j=m+x*b;w=P=>Math.exp(-x*P)*(x*j*P-m)}else{const j=x*Math.sqrt(y*y-1);k=_=>{const G=Math.exp(-y*x*_),K=Math.min(j*_,300);return i-G*((m+y*x*b)*Math.sinh(K)+j*b*Math.cosh(K))/j};const P=(m+y*x*b)/j,I=y*x*P-b*j,B=y*x*b-P*j;w=_=>{const G=Math.exp(-y*x*_),K=Math.min(j*_,300);return G*(I*Math.sinh(K)+B*Math.cosh(K))}}const S={calculatedDuration:g&&h||null,velocity:j=>te(w(j)),next:j=>{if(!g&&y<1){const I=Math.exp(-y*x*j),B=Math.sin(A*j),_=Math.cos(A*j),G=i-I*(V*B+b*_),K=te(I*(R*B+C*_));return l.done=Math.abs(K)<=s&&Math.abs(i-G)<=a,l.value=l.done?i:G,l}const P=k(j);if(g)l.done=j>=h;else{const I=te(w(j));l.done=Math.abs(I)<=s&&Math.abs(i-P)<=a}return l.value=l.done?i:P,l},toString:()=>{const j=Math.min(hn(S),ht),P=Qs(I=>S.next(j*I).value,j,30);return j+"ms "+P},toTransition:()=>{}};return S}We.applyToOptions=e=>{const t=ea(e,100,We);return e.ease=t.ease,e.duration=te(t.duration),e.type="keyframes",e};const oi=5;function ta(e,t,n){const s=Math.max(t-oi,0);return Es(n-e(s),t-s)}function Dt({keyframes:e,velocity:t=0,power:n=.8,timeConstant:s=325,bounceDamping:a=10,bounceStiffness:r=500,modifyTarget:i,min:l,max:d,restDelta:u=.5,restSpeed:c}){const h=e[0],p={done:!1,value:h},g=C=>l!==void 0&&C<l||d!==void 0&&C>d,m=C=>l===void 0?d:d===void 0||Math.abs(l-C)<Math.abs(d-C)?l:d;let y=n*t;const b=h+y,x=i===void 0?b:i(b);x!==b&&(y=x-h);const v=C=>-y*Math.exp(-C/s),k=C=>x+v(C),w=C=>{const S=v(C),j=k(C);p.done=Math.abs(S)<=u,p.value=p.done?x:j};let A,V;const R=C=>{g(p.value)&&(A=C,V=We({keyframes:[p.value,m(p.value)],velocity:ta(k,C,p.value),damping:a,stiffness:r,restDelta:u,restSpeed:c}))};return R(0),{calculatedDuration:null,next:C=>{let S=!1;return!V&&A===void 0&&(S=!0,w(C),R(C)),A!==void 0&&C>=A?V.next(C-A):(!S&&w(C),p)}}}function li(e,t,n){const s=[],a=n||ge.mix||Js,r=e.length-1;for(let i=0;i<r;i++){let l=a(e[i],e[i+1]);if(t){const d=Array.isArray(t)?t[i]||Pe:t;l=xt(d,l)}s.push(l)}return s}function na(e,t,{clamp:n=!0,ease:s,mixer:a}={}){const r=e.length;if(sn(r===t.length),r===1)return()=>t[0];if(r===2&&t[0]===t[1])return()=>t[1];const i=e[0]===e[1];e[0]>e[r-1]&&(e=[...e].reverse(),t=[...t].reverse());const l=li(t,s,a),d=l.length,u=c=>{if(i&&c<e[0])return t[0];let h=0;if(d>1)for(;h<e.length-2&&!(c<e[h+1]);h++);const p=an(e[h],e[h+1],c);return l[h](p)};return n?c=>u(me(e[0],e[r-1],c)):u}function sa(e,t){const n=e[e.length-1];for(let s=1;s<=t;s++){const a=an(0,t,s);e.push(Re(n,1,a))}}function aa(e){const t=[0];return sa(t,e.length-1),t}function ci(e,t){return e.map(n=>n*t)}function di(e,t){return e.map(()=>t||zs).splice(0,e.length-1)}function Ke({duration:e=300,keyframes:t,times:n,ease:s="easeInOut"}){const a=$s(s)?s.map(Pn):Pn(s),r={done:!1,value:t[0]},i=ci(n&&n.length===t.length?n:aa(t),e),l=na(i,t,{ease:Array.isArray(a)?a:di(t,a)});return{calculatedDuration:e,next:d=>(r.value=l(d),r.done=d>=e,r)}}const ui=e=>e!==null;function yt(e,{repeat:t,repeatType:n="loop"},s,a=1){const r=e.filter(ui),l=a<0||t&&n!=="loop"&&t%2===1?0:r.length-1;return!l||s===void 0?r[l]:s}const hi={decay:Dt,inertia:Dt,tween:Ke,keyframes:Ke,spring:We};function ra(e){typeof e.type=="string"&&(e.type=hi[e.type])}class pn{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,n){return this.finished.then(t,n)}}const pi=e=>e/100;class _e extends pn{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{const{motionValue:n}=this.options;n&&n.updatedAt!==Q.now()&&this.tick(Q.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){const{options:t}=this;ra(t);const{type:n=Ke,repeat:s=0,repeatDelay:a=0,repeatType:r,velocity:i=0}=t;let{keyframes:l}=t;const d=n||Ke;d!==Ke&&typeof l[0]!="number"&&(this.mixKeyframes=xt(pi,Js(l[0],l[1])),l=[0,100]);const u=d({...t,keyframes:l});r==="mirror"&&(this.mirroredGenerator=d({...t,keyframes:[...l].reverse(),velocity:-i})),u.calculatedDuration===null&&(u.calculatedDuration=hn(u));const{calculatedDuration:c}=u;this.calculatedDuration=c,this.resolvedDuration=c+a,this.totalDuration=this.resolvedDuration*(s+1)-a,this.generator=u}updateTime(t){const n=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(t,n=!1){const{generator:s,totalDuration:a,mixKeyframes:r,mirroredGenerator:i,resolvedDuration:l,calculatedDuration:d}=this;if(this.startTime===null)return s.next(0);const{delay:u=0,keyframes:c,repeat:h,repeatType:p,repeatDelay:g,type:m,onUpdate:y,finalKeyframe:b}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-a/this.speed,this.startTime)),n?this.currentTime=t:this.updateTime(t);const x=this.currentTime-u*(this.playbackSpeed>=0?1:-1),v=this.playbackSpeed>=0?x<0:x>a;this.currentTime=Math.max(x,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=a);let k=this.currentTime,w=s;if(h){const C=Math.min(this.currentTime,a)/l;let S=Math.floor(C),j=C%1;!j&&C>=1&&(j=1),j===1&&S--,S=Math.min(S,h+1),S%2&&(p==="reverse"?(j=1-j,g&&(j-=g/l)):p==="mirror"&&(w=i)),k=me(0,1,j)*l}let A;v?(this.delayState.value=c[0],A=this.delayState):A=w.next(k),r&&!v&&(A.value=r(A.value));let{done:V}=A;!v&&d!==null&&(V=this.playbackSpeed>=0?this.currentTime>=a:this.currentTime<=0);const R=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&V);return R&&m!==Dt&&(A.value=yt(c,this.options,b,this.speed)),y&&y(A.value),R&&this.finish(),A}then(t,n){return this.finished.then(t,n)}get duration(){return se(this.calculatedDuration)}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+se(t)}get time(){return se(this.currentTime)}set time(t){t=te(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=t,this.tick(t))}getGeneratorVelocity(){const t=this.currentTime;if(t<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(t);const n=this.generator.next(t).value;return ta(s=>this.generator.next(s).value,t,n)}get speed(){return this.playbackSpeed}set speed(t){const n=this.playbackSpeed!==t;n&&this.driver&&this.updateTime(Q.now()),this.playbackSpeed=t,n&&this.driver&&(this.time=se(this.currentTime))}play(){if(this.isStopped)return;const{driver:t=ei,startTime:n}=this.options;this.driver||(this.driver=t(a=>this.tick(a))),this.options.onPlay?.();const s=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=s):this.holdTime!==null?this.startTime=s-this.holdTime:this.startTime||(this.startTime=n??s),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Q.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}}function fi(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}const ve=e=>e*180/Math.PI,Bt=e=>{const t=ve(Math.atan2(e[1],e[0]));return zt(t)},mi={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:Bt,rotateZ:Bt,skewX:e=>ve(Math.atan(e[1])),skewY:e=>ve(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},zt=e=>(e=e%360,e<0&&(e+=360),e),Dn=Bt,Bn=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),zn=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),gi={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Bn,scaleY:zn,scale:e=>(Bn(e)+zn(e))/2,rotateX:e=>zt(ve(Math.atan2(e[6],e[5]))),rotateY:e=>zt(ve(Math.atan2(-e[2],e[0]))),rotateZ:Dn,rotate:Dn,skewX:e=>ve(Math.atan(e[4])),skewY:e=>ve(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function $t(e){return e.includes("scale")?1:0}function Kt(e,t){if(!e||e==="none")return $t(t);const n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let s,a;if(n)s=gi,a=n;else{const l=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);s=mi,a=l}if(!a)return $t(t);const r=s[t],i=a[1].split(",").map(yi);return typeof r=="function"?r(i):i[r]}const xi=(e,t)=>{const{transform:n="none"}=getComputedStyle(e);return Kt(n,t)};function yi(e){return parseFloat(e.trim())}const Ie=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Fe=new Set(Ie),$n=e=>e===Ee||e===T,bi=new Set(["x","y","z"]),vi=Ie.filter(e=>!bi.has(e));function wi(e){const t=[];return vi.forEach(n=>{const s=e.getValue(n);s!==void 0&&(t.push([n,s.get()]),s.set(n.startsWith("scale")?1:0))}),t}const fe={width:({x:e},{paddingLeft:t="0",paddingRight:n="0",boxSizing:s})=>{const a=e.max-e.min;return s==="border-box"?a:a-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t="0",paddingBottom:n="0",boxSizing:s})=>{const a=e.max-e.min;return s==="border-box"?a:a-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Kt(t,"x"),y:(e,{transform:t})=>Kt(t,"y")};fe.translateX=fe.x;fe.translateY=fe.y;const we=new Set;let Yt=!1,Gt=!1,Wt=!1;function ia(){if(Gt){const e=Array.from(we).filter(s=>s.needsMeasurement),t=new Set(e.map(s=>s.element)),n=new Map;t.forEach(s=>{const a=wi(s);a.length&&(n.set(s,a),s.render())}),e.forEach(s=>s.measureInitialState()),t.forEach(s=>{s.render();const a=n.get(s);a&&a.forEach(([r,i])=>{s.getValue(r)?.set(i)})}),e.forEach(s=>s.measureEndState()),e.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}Gt=!1,Yt=!1,we.forEach(e=>e.complete(Wt)),we.clear()}function oa(){we.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Gt=!0)})}function ki(){Wt=!0,oa(),ia(),Wt=!1}class fn{constructor(t,n,s,a,r,i=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=s,this.motionValue=a,this.element=r,this.isAsync=i}scheduleResolve(){this.state="scheduled",this.isAsync?(we.add(this),Yt||(Yt=!0,Z.read(oa),Z.resolveKeyframes(ia))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:s,motionValue:a}=this;if(t[0]===null){const r=a?.get(),i=t[t.length-1];if(r!==void 0)t[0]=r;else if(s&&n){const l=s.readValue(n,i);l!=null&&(t[0]=l)}t[0]===void 0&&(t[0]=i),a&&r===void 0&&a.set(t[0])}fi(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),we.delete(this)}cancel(){this.state==="scheduled"&&(we.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const Si=e=>e.startsWith("--");function la(e,t,n){Si(t)?e.style.setProperty(t,n):e.style[t]=n}const Ti={};function ca(e,t){const n=Vs(e);return()=>Ti[t]??n()}const ji=ca(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),da=ca(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),ze=([e,t,n,s])=>`cubic-bezier(${e}, ${t}, ${n}, ${s})`,Kn={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ze([0,.65,.55,1]),circOut:ze([.55,0,1,.45]),backIn:ze([.31,.01,.66,-.59]),backOut:ze([.33,1.53,.69,.99])};function ua(e,t){if(e)return typeof e=="function"?da()?Qs(e,t):"ease-out":Ys(e)?ze(e):Array.isArray(e)?e.map(n=>ua(n,t)||Kn.easeOut):Kn[e]}function Ai(e,t,n,{delay:s=0,duration:a=300,repeat:r=0,repeatType:i="loop",ease:l="easeOut",times:d}={},u=void 0){const c={[t]:n};d&&(c.offset=d);const h=ua(l,a);Array.isArray(h)&&(c.easing=h);const p={delay:s,duration:a,easing:Array.isArray(h)?"linear":h,fill:"both",iterations:r+1,direction:i==="reverse"?"alternate":"normal"};return u&&(p.pseudoElement=u),e.animate(c,p)}function mn(e){return typeof e=="function"&&"applyToOptions"in e}function Ci({type:e,...t}){return mn(e)&&da()?e.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}class ha extends pn{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!t)return;const{element:n,name:s,keyframes:a,pseudoElement:r,allowFlatten:i=!1,finalKeyframe:l,onComplete:d}=t;this.isPseudoElement=!!r,this.allowFlatten=i,this.options=t,sn(typeof t.type!="string");const u=Ci(t);this.animation=Ai(n,s,a,u,r),u.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!r){const c=yt(a,this.options,l,this.speed);this.updateMotionValue&&this.updateMotionValue(c),la(n,s,c),this.animation.cancel()}d?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){const t=this.options?.element;!this.isPseudoElement&&t?.isConnected&&this.animation.commitStyles?.()}get duration(){const t=this.animation.effect?.getComputedTiming?.().duration||0;return se(Number(t))}get iterationDuration(){const{delay:t=0}=this.options||{};return this.duration+se(t)}get time(){return se(Number(this.animation.currentTime)||0)}set time(t){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=te(t),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(t){this.manualStartTime=this.animation.startTime=t}attachTimeline({timeline:t,rangeStart:n,rangeEnd:s,observe:a}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&ji()?(this.animation.timeline=t,n&&(this.animation.rangeStart=n),s&&(this.animation.rangeEnd=s),Pe):a(this)}}const pa={anticipate:Ds,backInOut:Os,circInOut:Bs};function Mi(e){return e in pa}function Ni(e){typeof e.ease=="string"&&Mi(e.ease)&&(e.ease=pa[e.ease])}const At=10;class Vi extends ha{constructor(t){Ni(t),ra(t),super(t),t.startTime!==void 0&&t.autoplay!==!1&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){const{motionValue:n,onUpdate:s,onComplete:a,element:r,...i}=this.options;if(!n)return;if(t!==void 0){n.set(t);return}const l=new _e({...i,autoplay:!1}),d=Math.max(At,Q.now()-this.startTime),u=me(0,At,d-At),c=l.sample(d).value,{name:h}=this.options;r&&h&&la(r,h,c),n.setWithVelocity(l.sample(Math.max(0,d-u)).value,c,u),l.stop()}}const Yn=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(ae.test(e)||e==="0")&&!e.startsWith("url("));function Pi(e){const t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function Ei(e,t,n,s){const a=e[0];if(a===null)return!1;if(t==="display"||t==="visibility")return!0;const r=e[e.length-1],i=Yn(a,t),l=Yn(r,t);return!i||!l?!1:Pi(e)||(n==="spring"||mn(n))&&s}function _t(e){e.duration=0,e.type="keyframes"}const fa=new Set(["opacity","clipPath","filter","transform"]),Ri=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Ii(e){for(let t=0;t<e.length;t++)if(typeof e[t]=="string"&&Ri.test(e[t]))return!0;return!1}const Fi=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Li=Vs(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Oi(e){const{motionValue:t,name:n,repeatDelay:s,repeatType:a,damping:r,type:i,keyframes:l}=e;if(!(t?.owner?.current instanceof HTMLElement))return!1;const{onUpdate:u,transformTemplate:c}=t.owner.getProps();return Li()&&n&&(fa.has(n)||Fi.has(n)&&Ii(l))&&(n!=="transform"||!c)&&!u&&!s&&a!=="mirror"&&r!==0&&i!=="inertia"}const Di=40;class Bi extends pn{constructor({autoplay:t=!0,delay:n=0,type:s="keyframes",repeat:a=0,repeatDelay:r=0,repeatType:i="loop",keyframes:l,name:d,motionValue:u,element:c,...h}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Q.now();const p={autoplay:t,delay:n,type:s,repeat:a,repeatDelay:r,repeatType:i,name:d,motionValue:u,element:c,...h},g=c?.KeyframeResolver||fn;this.keyframeResolver=new g(l,(m,y,b)=>this.onKeyframesResolved(m,y,p,!b),d,u,c),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,n,s,a){this.keyframeResolver=void 0;const{name:r,type:i,velocity:l,delay:d,isHandoff:u,onUpdate:c}=s;this.resolvedAt=Q.now();let h=!0;Ei(t,r,i,l)||(h=!1,(ge.instantAnimations||!d)&&c?.(yt(t,s,n)),t[0]=t[t.length-1],_t(s),s.repeat=0);const g={startTime:a?this.resolvedAt?this.resolvedAt-this.createdAt>Di?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...s,keyframes:t},m=h&&!u&&Oi(g),y=g.motionValue?.owner?.current;let b;if(m)try{b=new Vi({...g,element:y})}catch{b=new _e(g)}else b=new _e(g);b.finished.then(()=>{this.notifyFinished()}).catch(Pe),this.pendingTimeline&&(this.stopTimeline=b.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=b}get finished(){return this._animation?this.animation.finished:this._finished}then(t,n){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),ki()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}class zi{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}setAll(t,n){for(let s=0;s<this.animations.length;s++)this.animations[s][t]=n}attachTimeline(t){const n=this.animations.map(s=>s.attachTimeline(t));return()=>{n.forEach((s,a)=>{s&&s(),this.animations[a].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Gn(this.animations,"duration")}get iterationDuration(){return Gn(this.animations,"iterationDuration")}runAll(t){this.animations.forEach(n=>n[t]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function Gn(e,t){let n=0;for(let s=0;s<e.length;s++){const a=e[s][t];a!==null&&a>n&&(n=a)}return n}class $i extends zi{then(t,n){return this.finished.finally(t).then(()=>{})}}function ma(e,t,n,s=0,a=1){const r=Array.from(e).sort((u,c)=>u.sortNodePosition(c)).indexOf(t),i=e.size,l=(i-1)*s;return typeof n=="function"?n(r,i):a===1?r*s:l-r*s}const Ki=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Yi(e){const t=Ki.exec(e);if(!t)return[,];const[,n,s,a]=t;return[`--${n??s}`,a]}function ga(e,t,n=1){const[s,a]=Yi(e);if(!s)return;const r=window.getComputedStyle(t).getPropertyValue(s);if(r){const i=r.trim();return Cs(i)?parseFloat(i):i}return ln(a)?ga(a,t,n+1):a}const Gi={type:"spring",stiffness:500,damping:25,restSpeed:10},Wi=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),_i={type:"keyframes",duration:.8},qi={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Hi=(e,{keyframes:t})=>t.length>2?_i:Fe.has(e)?e.startsWith("scale")?Wi(t[1]):Gi:qi;function xa(e,t){if(e?.inherit&&t){const{inherit:n,...s}=e;return{...t,...s}}return e}function ya(e,t){const n=e?.[t]??e?.default??e;return n!==e?xa(n,e):n}const Xi=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Ui(e){for(const t in e)if(!Xi.has(t))return!0;return!1}const ba=(e,t,n,s={},a,r)=>i=>{const l=ya(s,e)||{},d=l.delay||s.delay||0;let{elapsed:u=0}=s;u=u-te(d);const c={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...l,delay:-u,onUpdate:p=>{t.set(p),l.onUpdate&&l.onUpdate(p)},onComplete:()=>{i(),l.onComplete&&l.onComplete()},name:e,motionValue:t,element:r?void 0:a};Ui(l)||Object.assign(c,Hi(e,c)),c.duration&&(c.duration=te(c.duration)),c.repeatDelay&&(c.repeatDelay=te(c.repeatDelay)),c.from!==void 0&&(c.keyframes[0]=c.from);let h=!1;if((c.type===!1||c.duration===0&&!c.repeatDelay)&&(_t(c),c.delay===0&&(h=!0)),(ge.instantAnimations||ge.skipAnimations||a?.shouldSkipAnimations)&&(h=!0,_t(c),c.delay=0),c.allowFlatten=!l.type&&!l.ease,h&&!r&&t.get()!==void 0){const p=yt(c.keyframes,l);if(p!==void 0){Z.update(()=>{c.onUpdate(p),c.onComplete()});return}}return l.isSync?new _e(c):new Bi(c)};function Wn(e){const t=[{},{}];return e?.values.forEach((n,s)=>{t[0][s]=n.get(),t[1][s]=n.getVelocity()}),t}function gn(e,t,n,s){if(typeof t=="function"){const[a,r]=Wn(s);t=t(n!==void 0?n:e.custom,a,r)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){const[a,r]=Wn(s);t=t(n!==void 0?n:e.custom,a,r)}return t}function ke(e,t,n){const s=e.getProps();return gn(s,t,n!==void 0?n:s.custom,e)}const va=new Set(["width","height","top","left","right","bottom",...Ie]),_n=30,Zi=e=>!isNaN(parseFloat(e)),Ye={current:void 0};class Ji{constructor(t,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=s=>{const a=Q.now();if(this.updatedAt!==a&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(s),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const r of this.dependents)r.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=Q.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=Zi(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new Ps);const s=this.events[t].add(n);return t==="change"?()=>{s(),Z.read(()=>{this.events.change.getSize()||this.stop()})}:s}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,n,s){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-s}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return Ye.current&&Ye.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const t=Q.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>_n)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,_n);return Es(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Se(e,t){return new Ji(e,t)}const qt=e=>Array.isArray(e);function Qi(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Se(n))}function eo(e){return qt(e)?e[e.length-1]||0:e}function to(e,t){const n=ke(e,t);let{transitionEnd:s={},transition:a={},...r}=n||{};r={...r,...s};for(const i in r){const l=eo(r[i]);Qi(e,i,l)}}const L=e=>!!(e&&e.getVelocity);function no(e){return!!(L(e)&&e.add)}function so(e,t){const n=e.getValue("willChange");if(no(n))return n.add(t);if(!n&&ge.WillChange){const s=new ge.WillChange("auto");e.addValue("willChange",s),s.add(t)}}function xn(e){return e.replace(/([A-Z])/g,t=>`-${t.toLowerCase()}`)}const ao="framerAppearId",wa="data-"+xn(ao);function ro(e){return e.props[wa]}function io({protectedKeys:e,needsAnimating:t},n){const s=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,s}function yn(e,t,{delay:n=0,transitionOverride:s,type:a}={}){let{transition:r,transitionEnd:i,...l}=t;const d=e.getDefaultTransition();r=r?xa(r,d):d;const u=r?.reduceMotion;s&&(r=s);const c=[],h=a&&e.animationState&&e.animationState.getState()[a];for(const p in l){const g=e.getValue(p,e.latestValues[p]??null),m=l[p];if(m===void 0||h&&io(h,p))continue;const y={delay:n,...ya(r||{},p)},b=g.get();if(b!==void 0&&!g.isAnimating()&&!Array.isArray(m)&&m===b&&!y.velocity){Z.update(()=>g.set(m));continue}let x=!1;if(window.MotionHandoffAnimation){const w=ro(e);if(w){const A=window.MotionHandoffAnimation(w,p,Z);A!==null&&(y.startTime=A,x=!0)}}so(e,p);const v=u??e.shouldReduceMotion;g.start(ba(p,g,m,v&&va.has(p)?{type:!1}:y,e,x));const k=g.animation;k&&c.push(k)}if(i){const p=()=>Z.update(()=>{i&&to(e,i)});c.length?Promise.all(c).then(p):p()}return c}function Ht(e,t,n={}){const s=ke(e,t,n.type==="exit"?e.presenceContext?.custom:void 0);let{transition:a=e.getDefaultTransition()||{}}=s||{};n.transitionOverride&&(a=n.transitionOverride);const r=s?()=>Promise.all(yn(e,s,n)):()=>Promise.resolve(),i=e.variantChildren&&e.variantChildren.size?(d=0)=>{const{delayChildren:u=0,staggerChildren:c,staggerDirection:h}=a;return oo(e,t,d,u,c,h,n)}:()=>Promise.resolve(),{when:l}=a;if(l){const[d,u]=l==="beforeChildren"?[r,i]:[i,r];return d().then(()=>u())}else return Promise.all([r(),i(n.delay)])}function oo(e,t,n=0,s=0,a=0,r=1,i){const l=[];for(const d of e.variantChildren)d.notify("AnimationStart",t),l.push(Ht(d,t,{...i,delay:n+(typeof s=="function"?0:s)+ma(e.variantChildren,d,s,a,r)}).then(()=>d.notify("AnimationComplete",t)));return Promise.all(l)}function lo(e,t,n={}){e.notify("AnimationStart",t);let s;if(Array.isArray(t)){const a=t.map(r=>Ht(e,r,n));s=Promise.all(a)}else if(typeof t=="string")s=Ht(e,t,n);else{const a=typeof t=="function"?ke(e,t,n.custom):t;s=Promise.all(yn(e,a,n))}return s.then(()=>{e.notify("AnimationComplete",t)})}const co={test:e=>e==="auto",parse:e=>e},ka=e=>t=>t.test(e),Sa=[Ee,T,Me,pe,Fr,Ir,co],qn=e=>Sa.find(ka(e));function uo(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||Ns(e):!0}const ho=new Set(["brightness","contrast","saturate","opacity"]);function po(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[s]=n.match(cn)||[];if(!s)return e;const a=n.replace(s,"");let r=ho.has(t)?1:0;return s!==n&&(r*=100),t+"("+r+a+")"}const fo=/\b([a-z-]*)\(.*?\)/gu,Xt={...ae,getAnimatableNone:e=>{const t=e.match(fo);return t?t.map(po).join(" "):e}},Ut={...ae,getAnimatableNone:e=>{const t=ae.parse(e);return ae.createTransformer(e)(t.map(s=>typeof s=="number"?0:typeof s=="object"?{...s,alpha:1}:s))}},Hn={...Ee,transform:Math.round},mo={rotate:pe,rotateX:pe,rotateY:pe,rotateZ:pe,scale:et,scaleX:et,scaleY:et,scaleZ:et,skew:pe,skewX:pe,skewY:pe,distance:T,translateX:T,translateY:T,translateZ:T,x:T,y:T,z:T,perspective:T,transformPerspective:T,opacity:Ge,originX:Rn,originY:Rn,originZ:T},bn={borderWidth:T,borderTopWidth:T,borderRightWidth:T,borderBottomWidth:T,borderLeftWidth:T,borderRadius:T,borderTopLeftRadius:T,borderTopRightRadius:T,borderBottomRightRadius:T,borderBottomLeftRadius:T,width:T,maxWidth:T,height:T,maxHeight:T,top:T,right:T,bottom:T,left:T,inset:T,insetBlock:T,insetBlockStart:T,insetBlockEnd:T,insetInline:T,insetInlineStart:T,insetInlineEnd:T,padding:T,paddingTop:T,paddingRight:T,paddingBottom:T,paddingLeft:T,paddingBlock:T,paddingBlockStart:T,paddingBlockEnd:T,paddingInline:T,paddingInlineStart:T,paddingInlineEnd:T,margin:T,marginTop:T,marginRight:T,marginBottom:T,marginLeft:T,marginBlock:T,marginBlockStart:T,marginBlockEnd:T,marginInline:T,marginInlineStart:T,marginInlineEnd:T,fontSize:T,backgroundPositionX:T,backgroundPositionY:T,...mo,zIndex:Hn,fillOpacity:Ge,strokeOpacity:Ge,numOctaves:Hn},go={...bn,color:D,backgroundColor:D,outlineColor:D,fill:D,stroke:D,borderColor:D,borderTopColor:D,borderRightColor:D,borderBottomColor:D,borderLeftColor:D,filter:Xt,WebkitFilter:Xt,mask:Ut,WebkitMask:Ut},Ta=e=>go[e],xo=new Set([Xt,Ut]);function ja(e,t){let n=Ta(e);return xo.has(n)||(n=ae),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const yo=new Set(["auto","none","0"]);function bo(e,t,n){let s=0,a;for(;s<e.length&&!a;){const r=e[s];typeof r=="string"&&!yo.has(r)&&Ne(r).values.length&&(a=e[s]),s++}if(a&&n)for(const r of t)e[r]=ja(n,a)}class vo extends fn{constructor(t,n,s,a,r){super(t,n,s,a,r,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:s}=this;if(!n||!n.current)return;super.readKeyframes();for(let c=0;c<t.length;c++){let h=t[c];if(typeof h=="string"&&(h=h.trim(),ln(h))){const p=ga(h,n.current);p!==void 0&&(t[c]=p),c===t.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!va.has(s)||t.length!==2)return;const[a,r]=t,i=qn(a),l=qn(r),d=En(a),u=En(r);if(d!==u&&fe[s]){this.needsMeasurement=!0;return}if(i!==l)if($n(i)&&$n(l))for(let c=0;c<t.length;c++){const h=t[c];typeof h=="string"&&(t[c]=parseFloat(h))}else fe[s]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,s=[];for(let a=0;a<t.length;a++)(t[a]===null||uo(t[a]))&&s.push(a);s.length&&bo(t,s,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:s}=this;if(!t||!t.current)return;s==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=fe[s](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const a=n[n.length-1];a!==void 0&&t.getValue(s,a).jump(a,!1)}measureEndState(){const{element:t,name:n,unresolvedKeyframes:s}=this;if(!t||!t.current)return;const a=t.getValue(n);a&&a.jump(this.measuredOrigin,!1);const r=s.length-1,i=s[r];s[r]=fe[n](t.measureViewportBox(),window.getComputedStyle(t.current)),i!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=i),this.removedTransforms?.length&&this.removedTransforms.forEach(([l,d])=>{t.getValue(l).set(d)}),this.resolveNoneKeyframes()}}function Aa(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e=="string"){let s=document;t&&(s=t.current);const a=n?.[e]??s.querySelectorAll(e);return a?Array.from(a):[]}return Array.from(e).filter(s=>s!=null)}const Ca=(e,t)=>t&&typeof e=="number"?t.transform(e):e;function at(e){return Ms(e)&&"offsetHeight"in e&&!("ownerSVGElement"in e)}const{schedule:wo}=Gs(queueMicrotask,!1),ko={y:!1};function So(){return ko.y}function Ma(e,t){const n=Aa(e),s=new AbortController,a={passive:!0,...t,signal:s.signal};return[n,a,()=>s.abort()]}function To(e){return!(e.pointerType==="touch"||So())}function jo(e,t,n={}){const[s,a,r]=Ma(e,n);return s.forEach(i=>{let l=!1,d=!1,u;const c=()=>{i.removeEventListener("pointerleave",m)},h=b=>{u&&(u(b),u=void 0),c()},p=b=>{l=!1,window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",p),d&&(d=!1,h(b))},g=()=>{l=!0,window.addEventListener("pointerup",p,a),window.addEventListener("pointercancel",p,a)},m=b=>{if(b.pointerType!=="touch"){if(l){d=!0;return}h(b)}},y=b=>{if(!To(b))return;d=!1;const x=t(i,b);typeof x=="function"&&(u=x,i.addEventListener("pointerleave",m,a))};i.addEventListener("pointerenter",y,a),i.addEventListener("pointerdown",g,a)}),r}const Na=(e,t)=>t?e===t?!0:Na(e,t.parentElement):!1,Ao=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,Co=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Mo(e){return Co.has(e.tagName)||e.isContentEditable===!0}const rt=new WeakSet;function Xn(e){return t=>{t.key==="Enter"&&e(t)}}function Ct(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const No=(e,t)=>{const n=e.currentTarget;if(!n)return;const s=Xn(()=>{if(rt.has(n))return;Ct(n,"down");const a=Xn(()=>{Ct(n,"up")}),r=()=>Ct(n,"cancel");n.addEventListener("keyup",a,t),n.addEventListener("blur",r,t)});n.addEventListener("keydown",s,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",s),t)};function Un(e){return Ao(e)&&!0}const Zn=new WeakSet;function Vo(e,t,n={}){const[s,a,r]=Ma(e,n),i=l=>{const d=l.currentTarget;if(!Un(l)||Zn.has(l))return;rt.add(d),n.stopPropagation&&Zn.add(l);const u=t(d,l),c=(g,m)=>{window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",p),rt.has(d)&&rt.delete(d),Un(g)&&typeof u=="function"&&u(g,{success:m})},h=g=>{c(g,d===window||d===document||n.useGlobalTarget||Na(d,g.target))},p=g=>{c(g,!1)};window.addEventListener("pointerup",h,a),window.addEventListener("pointercancel",p,a)};return s.forEach(l=>{(n.useGlobalTarget?window:l).addEventListener("pointerdown",i,a),at(l)&&(l.addEventListener("focus",u=>No(u,a)),!Mo(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),r}function Va(e){return Ms(e)&&"ownerSVGElement"in e}function Po(e){return Va(e)&&e.tagName==="svg"}function Eo(...e){const t=!Array.isArray(e[0]),n=t?0:-1,s=e[0+n],a=e[1+n],r=e[2+n],i=e[3+n],l=na(a,r,i);return t?l(s):l}function Ro(e,t,n={}){const s=e.get();let a=null,r=s,i;const l=typeof s=="string"?s.replace(/[\d.-]/g,""):void 0,d=()=>{a&&(a.stop(),a=null),e.animation=void 0},u=()=>{const h=Jn(e.get()),p=Jn(r);if(h===p){d();return}const g=a?a.getGeneratorVelocity():e.getVelocity();d(),a=new _e({keyframes:[h,p],velocity:g,type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:i})},c=()=>{u(),e.animation=a??void 0,e.events.animationStart?.notify(),a?.then(()=>{e.animation=void 0,e.events.animationComplete?.notify()})};if(e.attach((h,p)=>{r=h,i=g=>p(Mt(g,l)),Z.postRender(c)},d),L(t)){let h=n.skipInitialAnimation===!0;const p=t.on("change",m=>{h?(h=!1,e.jump(Mt(m,l),!1)):e.set(Mt(m,l))}),g=e.on("destroy",p);return()=>{p(),g()}}return d}function Mt(e,t){return t?e+t:e}function Jn(e){return typeof e=="number"?e:parseFloat(e)}const Io=[...Sa,D,ae],Fo=e=>Io.find(ka(e)),Qn=()=>({min:0,max:0}),vn=()=>({x:Qn(),y:Qn()}),qe=new WeakMap;function bt(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}function He(e){return typeof e=="string"||Array.isArray(e)}const wn=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],kn=["initial",...wn];function vt(e){return bt(e.animate)||kn.some(t=>He(e[t]))}function Pa(e){return!!(vt(e)||e.variants)}function Lo(e,t,n){for(const s in t){const a=t[s],r=n[s];if(L(a))e.addValue(s,a);else if(L(r))e.addValue(s,Se(a,{owner:e}));else if(r!==a)if(e.hasValue(s)){const i=e.getValue(s);i.liveStyle===!0?i.jump(a):i.hasAnimated||i.set(a)}else{const i=e.getStaticValue(s);e.addValue(s,Se(i!==void 0?i:a,{owner:e}))}}for(const s in n)t[s]===void 0&&e.removeValue(s);return t}const pt={current:null},Sn={current:!1},Oo=typeof window<"u";function Ea(){if(Sn.current=!0,!!Oo)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>pt.current=e.matches;e.addEventListener("change",t),t()}else pt.current=!1}const es=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let ft={};function Ra(e){ft=e}function Do(){return ft}class Ia{scrapeMotionValuesFromProps(t,n,s){return{}}constructor({parent:t,props:n,presenceContext:s,reducedMotionConfig:a,skipAnimations:r,blockInitialAnimation:i,visualState:l},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=fn,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const g=Q.now();this.renderScheduledAt<g&&(this.renderScheduledAt=g,Z.render(this.render,!1,!0))};const{latestValues:u,renderState:c}=l;this.latestValues=u,this.baseTarget={...u},this.initialValues=n.initial?{...u}:{},this.renderState=c,this.parent=t,this.props=n,this.presenceContext=s,this.depth=t?t.depth+1:0,this.reducedMotionConfig=a,this.skipAnimationsConfig=r,this.options=d,this.blockInitialAnimation=!!i,this.isControllingVariants=vt(n),this.isVariantNode=Pa(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:h,...p}=this.scrapeMotionValuesFromProps(n,{},this);for(const g in p){const m=p[g];u[g]!==void 0&&L(m)&&m.set(u[g])}}mount(t){if(this.hasBeenMounted)for(const n in this.initialValues)this.values.get(n)?.jump(this.initialValues[n]),this.latestValues[n]=this.initialValues[n];this.current=t,qe.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,s)=>this.bindToMotionValue(s,n)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Sn.current||Ea(),this.shouldReduceMotion=pt.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),ct(this.notifyUpdate),ct(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const n=this.features[t];n&&(n.unmount(),n.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,n){if(this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)(),n.accelerate&&fa.has(t)&&this.current instanceof HTMLElement){const{factory:i,keyframes:l,times:d,ease:u,duration:c}=n.accelerate,h=new ha({element:this.current,name:t,keyframes:l,times:d,ease:u,duration:te(c)}),p=i(h);this.valueSubscriptions.set(t,()=>{p(),h.cancel()});return}const s=Fe.has(t);s&&this.onBindTransform&&this.onBindTransform();const a=n.on("change",i=>{this.latestValues[t]=i,this.props.onUpdate&&Z.preRender(this.notifyUpdate),s&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let r;typeof window<"u"&&window.MotionCheckAppearSync&&(r=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{a(),r&&r(),n.owner&&n.stop()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in ft){const n=ft[t];if(!n)continue;const{isEnabled:s,Feature:a}=n;if(!this.features[t]&&a&&s(this.props)&&(this.features[t]=new a(this)),this.features[t]){const r=this.features[t];r.isMounted?r.update():(r.mount(),r.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):vn()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let s=0;s<es.length;s++){const a=es[s];this.propEventSubscriptions[a]&&(this.propEventSubscriptions[a](),delete this.propEventSubscriptions[a]);const r="on"+a,i=t[r];i&&(this.propEventSubscriptions[a]=this.on(a,i))}this.prevMotionValues=Lo(this,this.scrapeMotionValuesFromProps(t,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const s=this.values.get(t);n!==s&&(s&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let s=this.values.get(t);return s===void 0&&n!==void 0&&(s=Se(n===null?void 0:n,{owner:this}),this.addValue(t,s)),s}readValue(t,n){let s=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return s!=null&&(typeof s=="string"&&(Cs(s)||Ns(s))?s=parseFloat(s):!Fo(s)&&ae.test(n)&&(s=ja(t,n)),this.setBaseTarget(t,L(s)?s.get():s)),L(s)?s.get():s}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){const{initial:n}=this.props;let s;if(typeof n=="string"||typeof n=="object"){const r=gn(this.props,n,this.presenceContext?.custom);r&&(s=r[t])}if(n&&s!==void 0)return s;const a=this.getBaseTargetFromProps(this.props,t);return a!==void 0&&!L(a)?a:this.initialValues[t]!==void 0&&s===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new Ps),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}scheduleRenderMicrotask(){wo.render(this.render)}}class Fa extends Ia{constructor(){super(...arguments),this.KeyframeResolver=vo}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){const s=t.style;return s?s[n]:void 0}removeValueFromRenderState(t,{vars:n,style:s}){delete n[t],delete s[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;L(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class Le{constructor(t){this.isMounted=!1,this.node=t}update(){}}function Bo({top:e,left:t,right:n,bottom:s}){return{x:{min:t,max:n},y:{min:e,max:s}}}function zo(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),s=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:s.y,right:s.x}}function $o(e,t){return Bo(zo(e.getBoundingClientRect(),t))}const Ko={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Yo=Ie.length;function Go(e,t,n){let s="",a=!0;for(let r=0;r<Yo;r++){const i=Ie[r],l=e[i];if(l===void 0)continue;let d=!0;if(typeof l=="number")d=l===(i.startsWith("scale")?1:0);else{const u=parseFloat(l);d=i.startsWith("scale")?u===1:u===0}if(!d||n){const u=Ca(l,bn[i]);if(!d){a=!1;const c=Ko[i]||i;s+=`${c}(${u}) `}n&&(t[i]=u)}}return s=s.trim(),n?s=n(t,a?"":s):a&&(s="none"),s}function Tn(e,t,n){const{style:s,vars:a,transformOrigin:r}=e;let i=!1,l=!1;for(const d in t){const u=t[d];if(Fe.has(d)){i=!0;continue}else if(_s(d)){a[d]=u;continue}else{const c=Ca(u,bn[d]);d.startsWith("origin")?(l=!0,r[d]=c):s[d]=c}}if(t.transform||(i||n?s.transform=Go(t,e.transform,n):s.transform&&(s.transform="none")),l){const{originX:d="50%",originY:u="50%",originZ:c=0}=r;s.transformOrigin=`${d} ${u} ${c}`}}function La(e,{style:t,vars:n},s,a){const r=e.style;let i;for(i in t)r[i]=t[i];a?.applyProjectionStyles(r,s);for(i in n)r.setProperty(i,n[i])}function ts(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Be={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(T.test(e))e=parseFloat(e);else return e;const n=ts(e,t.target.x),s=ts(e,t.target.y);return`${n}% ${s}%`}},Wo={correct:(e,{treeScale:t,projectionDelta:n})=>{const s=e,a=ae.parse(e);if(a.length>5)return s;const r=ae.createTransformer(e),i=typeof a[0]!="number"?1:0,l=n.x.scale*t.x,d=n.y.scale*t.y;a[0+i]/=l,a[1+i]/=d;const u=Re(l,d,.5);return typeof a[2+i]=="number"&&(a[2+i]/=u),typeof a[3+i]=="number"&&(a[3+i]/=u),r(a)}},_o={borderRadius:{...Be,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Be,borderTopRightRadius:Be,borderBottomLeftRadius:Be,borderBottomRightRadius:Be,boxShadow:Wo};function Oa(e,{layout:t,layoutId:n}){return Fe.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!_o[e]||e==="opacity")}function jn(e,t,n){const s=e.style,a=t?.style,r={};if(!s)return r;for(const i in s)(L(s[i])||a&&L(a[i])||Oa(i,e)||n?.getValue(i)?.liveStyle!==void 0)&&(r[i]=s[i]);return r}function qo(e){return window.getComputedStyle(e)}class Da extends Fa{constructor(){super(...arguments),this.type="html",this.renderInstance=La}readValueFromInstance(t,n){if(Fe.has(n))return this.projection?.isProjecting?$t(n):xi(t,n);{const s=qo(t),a=(_s(n)?s.getPropertyValue(n):s[n])||0;return typeof a=="string"?a.trim():a}}measureInstanceViewportBox(t,{transformPagePoint:n}){return $o(t,n)}build(t,n,s){Tn(t,n,s.transformTemplate)}scrapeMotionValuesFromProps(t,n,s){return jn(t,n,s)}}function Ho(e,t){return e in t}class Xo extends Ia{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,n){if(Ho(n,t)){const s=t[n];if(typeof s=="string"||typeof s=="number")return s}}getBaseTargetFromProps(){}removeValueFromRenderState(t,n){delete n.output[t]}measureInstanceViewportBox(){return vn()}build(t,n){Object.assign(t.output,n)}renderInstance(t,{output:n}){Object.assign(t,n)}sortInstanceNodePosition(){return 0}}const Uo={offset:"stroke-dashoffset",array:"stroke-dasharray"},Zo={offset:"strokeDashoffset",array:"strokeDasharray"};function Jo(e,t,n=1,s=0,a=!0){e.pathLength=1;const r=a?Uo:Zo;e[r.offset]=`${-s}`,e[r.array]=`${t} ${n}`}const Qo=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Ba(e,{attrX:t,attrY:n,attrScale:s,pathLength:a,pathSpacing:r=1,pathOffset:i=0,...l},d,u,c){if(Tn(e,l,u),d){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:h,style:p}=e;h.transform&&(p.transform=h.transform,delete h.transform),(p.transform||h.transformOrigin)&&(p.transformOrigin=h.transformOrigin??"50% 50%",delete h.transformOrigin),p.transform&&(p.transformBox=c?.transformBox??"fill-box",delete h.transformBox);for(const g of Qo)h[g]!==void 0&&(p[g]=h[g],delete h[g]);t!==void 0&&(h.x=t),n!==void 0&&(h.y=n),s!==void 0&&(h.scale=s),a!==void 0&&Jo(h,a,r,i,!1)}const za=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),$a=e=>typeof e=="string"&&e.toLowerCase()==="svg";function el(e,t,n,s){La(e,t,void 0,s);for(const a in t.attrs)e.setAttribute(za.has(a)?a:xn(a),t.attrs[a])}function Ka(e,t,n){const s=jn(e,t,n);for(const a in e)if(L(e[a])||L(t[a])){const r=Ie.indexOf(a)!==-1?"attr"+a.charAt(0).toUpperCase()+a.substring(1):a;s[r]=e[a]}return s}class Ya extends Fa{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=vn}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(Fe.has(n)){const s=Ta(n);return s&&s.default||0}return n=za.has(n)?n:xn(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,s){return Ka(t,n,s)}build(t,n,s){Ba(t,n,this.isSVGTag,s.transformTemplate,s.style)}renderInstance(t,n,s,a){el(t,n,s,a)}mount(t){this.isSVGTag=$a(t.tagName),super.mount(t)}}const tl=kn.length;function Ga(e){if(!e)return;if(!e.isControllingVariants){const n=e.parent?Ga(e.parent)||{}:{};return e.props.initial!==void 0&&(n.initial=e.props.initial),n}const t={};for(let n=0;n<tl;n++){const s=kn[n],a=e.props[s];(He(a)||a===!1)&&(t[s]=a)}return t}function Wa(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let s=0;s<n;s++)if(t[s]!==e[s])return!1;return!0}const nl=[...wn].reverse(),sl=wn.length;function al(e){return t=>Promise.all(t.map(({animation:n,options:s})=>lo(e,n,s)))}function rl(e){let t=al(e),n=ns(),s=!0,a=!1;const r=u=>(c,h)=>{const p=ke(e,h,u==="exit"?e.presenceContext?.custom:void 0);if(p){const{transition:g,transitionEnd:m,...y}=p;c={...c,...y,...m}}return c};function i(u){t=u(e)}function l(u){const{props:c}=e,h=Ga(e.parent)||{},p=[],g=new Set;let m={},y=1/0;for(let x=0;x<sl;x++){const v=nl[x],k=n[v],w=c[v]!==void 0?c[v]:h[v],A=He(w),V=v===u?k.isActive:null;V===!1&&(y=x);let R=w===h[v]&&w!==c[v]&&A;if(R&&(s||a)&&e.manuallyAnimateOnMount&&(R=!1),k.protectedKeys={...m},!k.isActive&&V===null||!w&&!k.prevProp||bt(w)||typeof w=="boolean")continue;if(v==="exit"&&k.isActive&&V!==!0){k.prevResolvedValues&&(m={...m,...k.prevResolvedValues});continue}const C=il(k.prevProp,w);let S=C||v===u&&k.isActive&&!R&&A||x>y&&A,j=!1;const P=Array.isArray(w)?w:[w];let I=P.reduce(r(v),{});V===!1&&(I={});const{prevResolvedValues:B={}}=k,_={...B,...I},G=M=>{S=!0,g.has(M)&&(j=!0,g.delete(M)),k.needsAnimating[M]=!0;const z=e.getValue(M);z&&(z.liveStyle=!1)};for(const M in _){const z=I[M],U=B[M];if(m.hasOwnProperty(M))continue;let q=!1;qt(z)&&qt(U)?q=!Wa(z,U):q=z!==U,q?z!=null?G(M):g.add(M):z!==void 0&&g.has(M)?G(M):k.protectedKeys[M]=!0}k.prevProp=w,k.prevResolvedValues=I,k.isActive&&(m={...m,...I}),(s||a)&&e.blockInitialAnimation&&(S=!1);const K=R&&C;S&&(!K||j)&&p.push(...P.map(M=>{const z={type:v};if(typeof M=="string"&&(s||a)&&!K&&e.manuallyAnimateOnMount&&e.parent){const{parent:U}=e,q=ke(U,M);if(U.enteringChildren&&q){const{delayChildren:re}=q.transition||{};z.delay=ma(U.enteringChildren,e,re)}}return{animation:M,options:z}}))}if(g.size){const x={};if(typeof c.initial!="boolean"){const v=ke(e,Array.isArray(c.initial)?c.initial[0]:c.initial);v&&v.transition&&(x.transition=v.transition)}g.forEach(v=>{const k=e.getBaseTarget(v),w=e.getValue(v);w&&(w.liveStyle=!0),x[v]=k??null}),p.push({animation:x})}let b=!!p.length;return s&&(c.initial===!1||c.initial===c.animate)&&!e.manuallyAnimateOnMount&&(b=!1),s=!1,a=!1,b?t(p):Promise.resolve()}function d(u,c){if(n[u].isActive===c)return Promise.resolve();e.variantChildren?.forEach(p=>p.animationState?.setActive(u,c)),n[u].isActive=c;const h=l(u);for(const p in n)n[p].protectedKeys={};return h}return{animateChanges:l,setActive:d,setAnimateFunction:i,getState:()=>n,reset:()=>{n=ns(),a=!0}}}function il(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!Wa(t,e):!1}function ye(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function ns(){return{animate:ye(!0),whileInView:ye(),whileHover:ye(),whileTap:ye(),whileDrag:ye(),whileFocus:ye(),exit:ye()}}function ol(e,t,n){const s=L(e)?e:Se(e);return s.start(ba("",s,t,n)),s.animation}function ss(e,t,n,s={passive:!0}){return e.addEventListener(t,n,s),()=>e.removeEventListener(t,n)}function ll(e){return L(e)?e.get():e}const Je=f.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});function as(e,t){if(typeof e=="function")return e(t);e!=null&&(e.current=t)}function cl(...e){return t=>{let n=!1;const s=e.map(a=>{const r=as(a,t);return!n&&typeof r=="function"&&(n=!0),r});if(n)return()=>{for(let a=0;a<s.length;a++){const r=s[a];typeof r=="function"?r():as(e[a],null)}}}}function dl(...e){return f.useCallback(cl(...e),e)}class ul extends f.Component{getSnapshotBeforeUpdate(t){const n=this.props.childRef.current;if(at(n)&&t.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const s=n.offsetParent,a=at(s)&&s.offsetWidth||0,r=at(s)&&s.offsetHeight||0,i=getComputedStyle(n),l=this.props.sizeRef.current;l.height=parseFloat(i.height),l.width=parseFloat(i.width),l.top=n.offsetTop,l.left=n.offsetLeft,l.right=a-l.width-l.left,l.bottom=r-l.height-l.top}return null}componentDidUpdate(){}render(){return this.props.children}}function hl({children:e,isPresent:t,anchorX:n,anchorY:s,root:a,pop:r}){const i=f.useId(),l=f.useRef(null),d=f.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:u}=f.useContext(Je),c=e.props?.ref??e?.ref,h=dl(l,c);return f.useInsertionEffect(()=>{const{width:p,height:g,top:m,left:y,right:b,bottom:x}=d.current;if(t||r===!1||!l.current||!p||!g)return;const v=n==="left"?`left: ${y}`:`right: ${b}`,k=s==="bottom"?`bottom: ${x}`:`top: ${m}`;l.current.dataset.motionPopId=i;const w=document.createElement("style");u&&(w.nonce=u);const A=a??document.head;return A.appendChild(w),w.sheet&&w.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${p}px !important;
            height: ${g}px !important;
            ${v}px !important;
            ${k}px !important;
          }
        `),()=>{l.current?.removeAttribute("data-motion-pop-id"),A.contains(w)&&A.removeChild(w)}},[t]),o.jsx(ul,{isPresent:t,childRef:l,sizeRef:d,pop:r,children:r===!1?e:f.cloneElement(e,{ref:h})})}const pl=({children:e,initial:t,isPresent:n,onExitComplete:s,custom:a,presenceAffectsLayout:r,mode:i,anchorX:l,anchorY:d,root:u})=>{const c=Xe(fl),h=f.useId();let p=!0,g=f.useMemo(()=>(p=!1,{id:h,initial:t,isPresent:n,custom:a,onExitComplete:m=>{c.set(m,!0);for(const y of c.values())if(!y)return;s&&s()},register:m=>(c.set(m,!1),()=>c.delete(m))}),[n,c,s]);return r&&p&&(g={...g}),f.useMemo(()=>{c.forEach((m,y)=>c.set(y,!1))},[n]),f.useEffect(()=>{!n&&!c.size&&s&&s()},[n]),e=o.jsx(hl,{pop:i==="popLayout",isPresent:n,anchorX:l,anchorY:d,root:u,children:e}),o.jsx(gt.Provider,{value:g,children:e})};function fl(){return new Map}function ml(e=!0){const t=f.useContext(gt);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:s,register:a}=t,r=f.useId();f.useEffect(()=>{if(e)return a(r)},[e]);const i=f.useCallback(()=>e&&s&&s(r),[r,s,e]);return!n&&s?[!1,i]:[!0]}const tt=e=>e.key||"";function rs(e){const t=[];return f.Children.forEach(e,n=>{f.isValidElement(n)&&t.push(n)}),t}const _a=({children:e,custom:t,initial:n=!0,onExitComplete:s,presenceAffectsLayout:a=!0,mode:r="sync",propagate:i=!1,anchorX:l="left",anchorY:d="top",root:u})=>{const[c,h]=ml(i),p=f.useMemo(()=>rs(e),[e]),g=i&&!c?[]:p.map(tt),m=f.useRef(!0),y=f.useRef(p),b=Xe(()=>new Map),x=f.useRef(new Set),[v,k]=f.useState(p),[w,A]=f.useState(p);tn(()=>{m.current=!1,y.current=p;for(let C=0;C<w.length;C++){const S=tt(w[C]);g.includes(S)?(b.delete(S),x.current.delete(S)):b.get(S)!==!0&&b.set(S,!1)}},[w,g.length,g.join("-")]);const V=[];if(p!==v){let C=[...p];for(let S=0;S<w.length;S++){const j=w[S],P=tt(j);g.includes(P)||(C.splice(S,0,j),V.push(j))}return r==="wait"&&V.length&&(C=V),A(rs(C)),k(p),null}const{forceRender:R}=f.useContext(As);return o.jsx(o.Fragment,{children:w.map(C=>{const S=tt(C),j=i&&!c?!1:p===w||g.includes(S),P=()=>{if(x.current.has(S))return;if(b.has(S))x.current.add(S),b.set(S,!0);else return;let I=!0;b.forEach(B=>{B||(I=!1)}),I&&(R?.(),A(y.current),i&&h?.(),s&&s())};return o.jsx(pl,{isPresent:j,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:a,mode:r,root:u,onExitComplete:j?void 0:P,anchorX:l,anchorY:d,children:C},S)})})},An=f.createContext({strict:!1}),is={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let os=!1;function gl(){if(os)return;const e={};for(const t in is)e[t]={isEnabled:n=>is[t].some(s=>!!n[s])};Ra(e),os=!0}function qa(){return gl(),Do()}function Zt(e){const t=qa();for(const n in e)t[n]={...t[n],...e[n]};Ra(t)}function xl({children:e,features:t,strict:n=!1}){const[,s]=f.useState(!Nt(t)),a=f.useRef(void 0);if(!Nt(t)){const{renderer:r,...i}=t;a.current=r,Zt(i)}return f.useEffect(()=>{Nt(t)&&t().then(({renderer:r,...i})=>{Zt(i),a.current=r,s(!0)})},[]),o.jsx(An.Provider,{value:{renderer:a.current,strict:n},children:e})}function Nt(e){return typeof e=="function"}const yl=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function mt(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||yl.has(e)}let Ha=e=>!mt(e);function bl(e){typeof e=="function"&&(Ha=t=>t.startsWith("on")?!mt(t):e(t))}try{bl(require("@emotion/is-prop-valid").default)}catch{}function vl(e,t,n){const s={};for(const a in e)a==="values"&&typeof e.values=="object"||L(e[a])||(Ha(a)||n===!0&&mt(a)||!t&&!mt(a)||e.draggable&&a.startsWith("onDrag"))&&(s[a]=e[a]);return s}const wt=f.createContext({});function wl(e,t){if(vt(e)){const{initial:n,animate:s}=e;return{initial:n===!1||He(n)?n:void 0,animate:He(s)?s:void 0}}return e.inherit!==!1?t:{}}function kl(e){const{initial:t,animate:n}=wl(e,f.useContext(wt));return f.useMemo(()=>({initial:t,animate:n}),[ls(t),ls(n)])}function ls(e){return Array.isArray(e)?e.join(" "):e}const Cn=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Xa(e,t,n){for(const s in t)!L(t[s])&&!Oa(s,n)&&(e[s]=t[s])}function Sl({transformTemplate:e},t){return f.useMemo(()=>{const n=Cn();return Tn(n,t,e),Object.assign({},n.vars,n.style)},[t])}function Tl(e,t){const n=e.style||{},s={};return Xa(s,n,e),Object.assign(s,Sl(e,t)),s}function jl(e,t){const n={},s=Tl(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,s.userSelect=s.WebkitUserSelect=s.WebkitTouchCallout="none",s.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=s,n}const Ua=()=>({...Cn(),attrs:{}});function Al(e,t,n,s){const a=f.useMemo(()=>{const r=Ua();return Ba(r,t,$a(s),e.transformTemplate,e.style),{...r.attrs,style:{...r.style}}},[t]);if(e.style){const r={};Xa(r,e.style,e),a.style={...r,...a.style}}return a}const Cl=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Mn(e){return typeof e!="string"||e.includes("-")?!1:!!(Cl.indexOf(e)>-1||/[A-Z]/u.test(e))}function Ml(e,t,n,{latestValues:s},a,r=!1,i){const d=(i??Mn(e)?Al:jl)(t,s,a,e),u=vl(t,typeof e=="string",r),c=e!==f.Fragment?{...u,...d,ref:n}:{},{children:h}=t,p=f.useMemo(()=>L(h)?h.get():h,[h]);return f.createElement(e,{...c,children:p})}function Nl({scrapeMotionValuesFromProps:e,createRenderState:t},n,s,a){return{latestValues:Vl(n,s,a,e),renderState:t()}}function Vl(e,t,n,s){const a={},r=s(e,{});for(const p in r)a[p]=ll(r[p]);let{initial:i,animate:l}=e;const d=vt(e),u=Pa(e);t&&u&&!d&&e.inherit!==!1&&(i===void 0&&(i=t.initial),l===void 0&&(l=t.animate));let c=n?n.initial===!1:!1;c=c||i===!1;const h=c?l:i;if(h&&typeof h!="boolean"&&!bt(h)){const p=Array.isArray(h)?h:[h];for(let g=0;g<p.length;g++){const m=gn(e,p[g]);if(m){const{transitionEnd:y,transition:b,...x}=m;for(const v in x){let k=x[v];if(Array.isArray(k)){const w=c?k.length-1:0;k=k[w]}k!==null&&(a[v]=k)}for(const v in y)a[v]=y[v]}}}return a}const Za=e=>(t,n)=>{const s=f.useContext(wt),a=f.useContext(gt),r=()=>Nl(e,t,s,a);return n?r():Xe(r)},Pl=Za({scrapeMotionValuesFromProps:jn,createRenderState:Cn}),El=Za({scrapeMotionValuesFromProps:Ka,createRenderState:Ua}),Rl=Symbol.for("motionComponentSymbol");function Il(e,t,n){const s=f.useRef(n);f.useInsertionEffect(()=>{s.current=n});const a=f.useRef(null);return f.useCallback(r=>{r&&e.onMount?.(r);const i=s.current;if(typeof i=="function")if(r){const l=i(r);typeof l=="function"&&(a.current=l)}else a.current?(a.current(),a.current=null):i(r);else i&&(i.current=r);t&&(r?t.mount(r):t.unmount())},[t])}const Fl=f.createContext({});function Ll(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function Ol(e,t,n,s,a,r){const{visualElement:i}=f.useContext(wt),l=f.useContext(An),d=f.useContext(gt),u=f.useContext(Je),c=u.reducedMotion,h=u.skipAnimations,p=f.useRef(null),g=f.useRef(!1);s=s||l.renderer,!p.current&&s&&(p.current=s(e,{visualState:t,parent:i,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:c,skipAnimations:h,isSVG:r}),g.current&&p.current&&(p.current.manuallyAnimateOnMount=!0));const m=p.current,y=f.useContext(Fl);m&&!m.projection&&a&&(m.type==="html"||m.type==="svg")&&Dl(p.current,n,a,y);const b=f.useRef(!1);f.useInsertionEffect(()=>{m&&b.current&&m.update(n,d)});const x=n[wa],v=f.useRef(!!x&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(x)&&window.MotionHasOptimisedAnimation?.(x));return tn(()=>{g.current=!0,m&&(b.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),f.useEffect(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(x)}),v.current=!1),m.enteringChildren=void 0)}),m}function Dl(e,t,n,s){const{layoutId:a,layout:r,drag:i,dragConstraints:l,layoutScroll:d,layoutRoot:u,layoutAnchor:c,layoutCrossfade:h}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:Ja(e.parent)),e.projection.setOptions({layoutId:a,layout:r,alwaysMeasureLayout:!!i||l&&Ll(l),visualElement:e,animationType:typeof r=="string"?r:"both",initialPromotionConfig:s,crossfade:h,layoutScroll:d,layoutRoot:u,layoutAnchor:c})}function Ja(e){if(e)return e.options.allowProjection!==!1?e.projection:Ja(e.parent)}function Vt(e,{forwardMotionProps:t=!1,type:n}={},s,a){s&&Zt(s);const r=n?n==="svg":Mn(e),i=r?El:Pl;function l(u,c){let h;const p={...f.useContext(Je),...u,layoutId:Bl(u)},{isStatic:g}=p,m=kl(u),y=i(u,g);if(!g&&typeof window<"u"){zl();const b=$l(p);h=b.MeasureLayout,m.visualElement=Ol(e,y,p,a,b.ProjectionNode,r)}return o.jsxs(wt.Provider,{value:m,children:[h&&m.visualElement?o.jsx(h,{visualElement:m.visualElement,...p}):null,Ml(e,u,Il(y,m.visualElement,c),y,g,t,r)]})}l.displayName=`motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;const d=f.forwardRef(l);return d[Rl]=e,d}function Bl({layoutId:e}){const t=f.useContext(As).id;return t&&e!==void 0?t+"-"+e:e}function zl(e,t){f.useContext(An).strict}function $l(e){const t=qa(),{drag:n,layout:s}=t;if(!n&&!s)return{};const a={...n,...s};return{MeasureLayout:n?.isEnabled(e)||s?.isEnabled(e)?a.MeasureLayout:void 0,ProjectionNode:a.ProjectionNode}}function Kl(e,t){if(typeof Proxy>"u")return Vt;const n=new Map,s=(r,i)=>Vt(r,i,e,t),a=(r,i)=>s(r,i);return new Proxy(a,{get:(r,i)=>i==="create"?s:(n.has(i)||n.set(i,Vt(i,void 0,e,t)),n.get(i))})}const N=Kl(),Yl=(e,t)=>t.isSVG??Mn(e)?new Ya(t):new Da(t,{allowProjection:e!==f.Fragment});class Gl extends Le{constructor(t){super(t),t.animationState||(t.animationState=rl(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();bt(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let Wl=0;class _l extends Le{constructor(){super(...arguments),this.id=Wl++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:s}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===s)return;if(t&&s===!1){if(this.isExitComplete){const{initial:r,custom:i}=this.node.getProps();if(typeof r=="string"){const l=ke(this.node,r,i);if(l){const{transition:d,transitionEnd:u,...c}=l;for(const h in c)this.node.getValue(h)?.jump(c[h])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const a=this.node.animationState.setActive("exit",!t);n&&!t&&a.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:t,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),t&&(this.unmount=t(this.id))}unmount(){}}const ql={animation:{Feature:Gl},exit:{Feature:_l}};function Qa(e){return{point:{x:e.pageX,y:e.pageY}}}function cs(e,t,n){const{props:s}=e;e.animationState&&s.whileHover&&e.animationState.setActive("whileHover",n==="Start");const a="onHover"+n,r=s[a];r&&Z.postRender(()=>r(t,Qa(t)))}class Hl extends Le{mount(){const{current:t}=this.node;t&&(this.unmount=jo(t,(n,s)=>(cs(this.node,s,"Start"),a=>cs(this.node,a,"End"))))}unmount(){}}class Xl extends Le{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=xt(ss(this.node.current,"focus",()=>this.onFocus()),ss(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function ds(e,t,n){const{props:s}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&s.whileTap&&e.animationState.setActive("whileTap",n==="Start");const a="onTap"+(n==="End"?"":n),r=s[a];r&&Z.postRender(()=>r(t,Qa(t)))}class Ul extends Le{mount(){const{current:t}=this.node;if(!t)return;const{globalTapTarget:n,propagate:s}=this.node.props;this.unmount=Vo(t,(a,r)=>(ds(this.node,r,"Start"),(i,{success:l})=>ds(this.node,i,l?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:s?.tap===!1})}unmount(){}}const Jt=new WeakMap,Pt=new WeakMap,Zl=e=>{const t=Jt.get(e.target);t&&t(e)},Jl=e=>{e.forEach(Zl)};function Ql({root:e,...t}){const n=e||document;Pt.has(n)||Pt.set(n,{});const s=Pt.get(n),a=JSON.stringify(t);return s[a]||(s[a]=new IntersectionObserver(Jl,{root:e,...t})),s[a]}function ec(e,t,n){const s=Ql(t);return Jt.set(e,n),s.observe(e),()=>{Jt.delete(e),s.unobserve(e)}}const tc={some:0,all:1};class nc extends Le{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();const{viewport:t={}}=this.node.getProps(),{root:n,margin:s,amount:a="some",once:r}=t,i={root:n?n.current:void 0,rootMargin:s,threshold:typeof a=="number"?a:tc[a]},l=d=>{const{isIntersecting:u}=d;if(this.isInView===u||(this.isInView=u,r&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);const{onViewportEnter:c,onViewportLeave:h}=this.node.getProps(),p=u?c:h;p&&p(d)};this.stopObserver=ec(this.node.current,i,l)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(sc(t,n))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}}function sc({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const ac={inView:{Feature:nc},tap:{Feature:Ul},focus:{Feature:Xl},hover:{Feature:Hl}},rc={renderer:Yl,...ql,...ac};function H(e){const t=Xe(()=>Se(e)),{isStatic:n}=f.useContext(Je);if(n){const[,s]=f.useState(e);f.useEffect(()=>t.on("change",s),[])}return t}function Nn(e,t){const n=H(t()),s=()=>n.set(t());return s(),tn(()=>{const a=()=>Z.preRender(s,!1,!0),r=e.map(i=>i.on("change",a));return()=>{r.forEach(i=>i()),ct(s)}}),n}function it(e,...t){const n=e.length;function s(){let a="";for(let r=0;r<n;r++){a+=e[r];const i=t[r];i&&(a+=L(i)?i.get():i)}return a}return Nn(t.filter(L),s)}function ic(e){Ye.current=[],e();const t=Nn(Ye.current,e);return Ye.current=void 0,t}function J(e,t,n,s){if(typeof e=="function")return ic(e);const r=typeof t=="function"?t:Eo(t,n,s),i=Array.isArray(e)?us(e,r):us([e],([d])=>r(d)),l=Array.isArray(e)?void 0:e.accelerate;return l&&!l.isTransformed&&typeof t!="function"&&Array.isArray(n)&&s?.clamp!==!1&&(i.accelerate={...l,times:t,keyframes:n,isTransformed:!0}),i}function us(e,t){const n=Xe(()=>[]);return Nn(e,()=>{n.length=0;const s=e.length;for(let a=0;a<s;a++)n[a]=e[a].get();return t(n)})}function oc(e,t={}){const{isStatic:n}=f.useContext(Je),s=()=>L(e)?e.get():e;if(n)return J(s);const a=H(s());return f.useInsertionEffect(()=>Ro(a,e,t),[a,JSON.stringify(t)]),a}function ie(e,t={}){return oc(e,{type:"spring",...t})}function lc(){!Sn.current&&Ea();const[e]=f.useState(pt.current);return e}function Vn(e){return typeof e=="object"&&!Array.isArray(e)}function er(e,t,n,s){return e==null?[]:typeof e=="string"&&Vn(t)?Aa(e,n,s):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(a=>a!=null):[e]}function cc(e,t,n){return e*(t+1)}function hs(e,t,n,s){return typeof t=="number"?t:t.startsWith("-")||t.startsWith("+")?Math.max(0,e+parseFloat(t)):t==="<"?n:t.startsWith("<")?Math.max(0,n+parseFloat(t.slice(1))):s.get(t)??e}function dc(e,t,n){for(let s=0;s<e.length;s++){const a=e[s];a.at>t&&a.at<n&&(nn(e,a),s--)}}function uc(e,t,n,s,a,r){dc(e,a,r);for(let i=0;i<t.length;i++)e.push({value:t[i],at:Re(a,r,s[i]),easing:Ks(n,i)})}function hc(e,t){for(let n=0;n<e.length;n++)e[n]=e[n]/(t+1)}function pc(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}const fc="easeInOut";function mc(e,{defaultTransition:t={},...n}={},s,a){const r=t.duration||.3,i=new Map,l=new Map,d={},u=new Map;let c=0,h=0,p=0;for(let g=0;g<e.length;g++){const m=e[g];if(typeof m=="string"){u.set(m,h);continue}else if(!Array.isArray(m)){u.set(m.name,hs(h,m.at,c,u));continue}let[y,b,x={}]=m;x.at!==void 0&&(h=hs(h,x.at,c,u));let v=0;const k=(w,A,V,R=0,C=0)=>{const S=gc(w),{delay:j=0,times:P=aa(S),type:I=t.type||"keyframes",repeat:B,repeatType:_,repeatDelay:G=0,...K}=A;let{ease:Y=t.ease||"easeOut",duration:M}=A;const z=typeof j=="function"?j(R,C):j,U=S.length,q=mn(I)?I:a?.[I||"keyframes"];if(U<=2&&q){let ee=100;if(U===2&&bc(S)){const oe=S[1]-S[0];ee=Math.abs(oe)}const E={...t,...K};M!==void 0&&(E.duration=te(M));const F=ea(E,ee,q);Y=F.ease,M=F.duration}M??(M=r);const re=h+z;P.length===1&&P[0]===0&&(P[1]=1);const xe=P.length-S.length;if(xe>0&&sa(P,xe),S.length===1&&S.unshift(null),B){M=cc(M,B);const ee=[...S],E=[...P];Y=Array.isArray(Y)?[...Y]:[Y];const F=[...Y];for(let oe=0;oe<B;oe++){S.push(...ee);for(let le=0;le<ee.length;le++)P.push(E[le]+(oe+1)),Y.push(le===0?"linear":Ks(F,le-1))}hc(P,B)}const ue=re+M;uc(V,S,Y,P,re,ue),v=Math.max(z+M,v),p=Math.max(ue,p)};if(L(y)){const w=ps(y,l);k(b,x,fs("default",w))}else{const w=er(y,b,s,d),A=w.length;for(let V=0;V<A;V++){b=b,x=x;const R=w[V],C=ps(R,l);for(const S in b)k(b[S],xc(x,S),fs(S,C),V,A)}}c=h,h+=v}return l.forEach((g,m)=>{for(const y in g){const b=g[y];b.sort(pc);const x=[],v=[],k=[];for(let R=0;R<b.length;R++){const{at:C,value:S,easing:j}=b[R];x.push(S),v.push(an(0,p,C)),k.push(j||"easeOut")}v[0]!==0&&(v.unshift(0),x.unshift(x[0]),k.unshift(fc)),v[v.length-1]!==1&&(v.push(1),x.push(null)),i.has(m)||i.set(m,{keyframes:{},transition:{}});const w=i.get(m);w.keyframes[y]=x;const{type:A,...V}=t;w.transition[y]={...V,duration:p,ease:k,times:v,...n}}}),i}function ps(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function fs(e,t){return t[e]||(t[e]=[]),t[e]}function gc(e){return Array.isArray(e)?e:[e]}function xc(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}const yc=e=>typeof e=="number",bc=e=>e.every(yc);function vc(e){const t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=Va(e)&&!Po(e)?new Ya(t):new Da(t);n.mount(e),qe.set(e,n)}function wc(e){const t={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},n=new Xo(t);n.mount(e),qe.set(e,n)}function kc(e,t){return L(e)||typeof e=="number"||typeof e=="string"&&!Vn(t)}function tr(e,t,n,s){const a=[];if(kc(e,t))a.push(ol(e,Vn(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return a;const r=er(e,t,s),i=r.length;for(let l=0;l<i;l++){const d=r[l],u=d instanceof Element?vc:wc;qe.has(d)||u(d);const c=qe.get(d),h={...n};"delay"in h&&typeof h.delay=="function"&&(h.delay=h.delay(l,i)),a.push(...yn(c,{...t,transition:h},{}))}}return a}function Sc(e,t,n){const s=[],a=e.map(i=>{if(Array.isArray(i)&&typeof i[0]=="function"){const l=i[0],d=Se(0);return d.on("change",l),i.length===1?[d,[0,1]]:i.length===2?[d,[0,1],i[1]]:[d,i[1],i[2]]}return i});return mc(a,t,n,{spring:We}).forEach(({keyframes:i,transition:l},d)=>{s.push(...tr(d,i,l))}),s}function Tc(e){return Array.isArray(e)&&e.some(Array.isArray)}function jc(e={}){const{scope:t,reduceMotion:n}=e;function s(a,r,i){let l=[],d;if(Tc(a)){const{onComplete:c,...h}=r||{};typeof c=="function"&&(d=c),l=Sc(a,n!==void 0?{reduceMotion:n,...h}:h,t)}else{const{onComplete:c,...h}=i||{};typeof c=="function"&&(d=c),l=tr(a,r,n!==void 0?{reduceMotion:n,...h}:h,t)}const u=new $i(l);return d&&u.finished.then(d),t&&(t.animations.push(u),u.finished.then(()=>{nn(t.animations,u)})),u}return s}const Qt=jc();const nr=(...e)=>e.filter((t,n,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===n).join(" ").trim();const Ac=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const Cc=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,s)=>s?s.toUpperCase():n.toLowerCase());const ms=e=>{const t=Cc(e);return t.charAt(0).toUpperCase()+t.slice(1)};var Mc={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Nc=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};const Vc=f.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:s,className:a="",children:r,iconNode:i,...l},d)=>f.createElement("svg",{ref:d,...Mc,width:t,height:t,stroke:e,strokeWidth:s?Number(n)*24/Number(t):n,className:nr("lucide",a),...!r&&!Nc(l)&&{"aria-hidden":"true"},...l},[...i.map(([u,c])=>f.createElement(u,c)),...Array.isArray(r)?r:[r]]));const sr=(e,t)=>{const n=f.forwardRef(({className:s,...a},r)=>f.createElement(Vc,{ref:r,iconNode:t,className:nr(`lucide-${Ac(ms(e))}`,`lucide-${e}`,s),...a}));return n.displayName=ms(e),n};const Pc=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ec=sr("arrow-right",Pc);const Rc=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],en=sr("arrow-up-right",Rc),Ve=(...e)=>e.filter(Boolean).join(" "),ce=[.16,1,.3,1],Ae={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:"Click"}},Ic={drawAt:.1,drawDuration:.75,floodAt:.7,floodDuration:.65,openAt:1.4,openDuration:.85,fontTimeout:1.2},ot={finePointer:"(hover: hover) and (pointer: fine)",composition:"(min-width: 1024px) and (min-aspect-ratio: 5/4)",reducedMotion:"(prefers-reduced-motion: reduce)"},Fc={eyebrow:"",greeting:"",stamp:"",postmark:"",seal:"",sealing:"",messages:[],counter:""},ar=f.createContext(null),ne=()=>{const e=f.useContext(ar);if(!e)throw new Error("Elias parts must render inside <Elias>");return e},de=()=>{const{REDUCED:e}=ne(),t=lc();return e??t},rr=f.createContext(!0),Te=()=>f.useContext(rr),ir=f.createContext(!0),or=()=>f.useContext(ir),lt=e=>{const t=f.useCallback(n=>{const s=window.matchMedia(e);return s.addEventListener("change",n),()=>s.removeEventListener("change",n)},[e]);return f.useSyncExternalStore(t,()=>window.matchMedia(e).matches,()=>!1)},W=(e,t,n=1)=>e?{duration:0}:{delay:t,duration:n,ease:ce},Lc=e=>o.jsxs("svg",{width:"0",height:"0","aria-hidden":!0,focusable:"false",className:"absolute",...e,children:[o.jsxs("filter",{id:"ea-ink-duotone",colorInterpolationFilters:"sRGB",children:[o.jsx("feColorMatrix",{type:"matrix",values:"0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"}),o.jsxs("feComponentTransfer",{children:[o.jsx("feFuncR",{type:"table",tableValues:"0.090 0.25 1 0.965"}),o.jsx("feFuncG",{type:"table",tableValues:"0.078 0.215 0.282 0.957"}),o.jsx("feFuncB",{type:"table",tableValues:"0.071 0.195 0.161 0.941"})]})]}),o.jsxs("filter",{id:"ea-ink-outline",children:[o.jsx("feMorphology",{in:"SourceAlpha",operator:"erode",radius:"2",result:"inside"}),o.jsx("feComposite",{in:"SourceGraphic",in2:"inside",operator:"out"})]})]}),Oc=e=>{const t=Array.from({length:20},(n,s)=>({x:20+s%5*15,y:84+Math.floor(s/5)*11,marked:s===12}));return o.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...e,children:[o.jsx("rect",{width:"100",height:"139",fill:"#d3e6f1"}),t.map(n=>o.jsx("circle",{cx:n.x,cy:n.y,r:n.marked?5:3.4,fill:n.marked?"#ff9f80":"#a3c8de"},`${n.x}-${n.y}`))]})},Dc=e=>o.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...e,children:[o.jsx("rect",{width:"100",height:"139",fill:"#d3e3d2"}),o.jsx("circle",{cx:"70",cy:"86",r:"30",fill:"#e6efdf"}),o.jsx("circle",{cx:"70",cy:"86",r:"14",fill:"#f6efd9"}),o.jsx("rect",{x:"12",y:"112",width:"56",height:"10",rx:"1.5",fill:"#8fb59a"}),o.jsx("rect",{x:"18",y:"102",width:"46",height:"10",rx:"1.5",fill:"#a9c8b1"}),o.jsx("rect",{x:"14",y:"92",width:"40",height:"10",rx:"1.5",fill:"#f2e9d6"}),o.jsx("rect",{x:"0",y:"122",width:"100",height:"17",fill:"#bcd4bd"})]}),Bc=e=>o.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...e,children:[o.jsx("rect",{width:"100",height:"139",fill:"#e2daf0"}),o.jsx("circle",{cx:"84",cy:"30",r:"7",fill:"#f6f1fb"}),o.jsx("path",{d:"M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",fill:"none",stroke:"#b4a6d8",strokeWidth:"8",strokeLinecap:"round"}),o.jsxs("g",{fill:"#f6f1fb",children:[o.jsx("circle",{cx:"79",cy:"128",r:"1.6"}),o.jsx("circle",{cx:"65",cy:"116",r:"1.6"}),o.jsx("circle",{cx:"73",cy:"100",r:"1.6"}),o.jsx("circle",{cx:"60",cy:"88",r:"1.6"}),o.jsx("circle",{cx:"42",cy:"82",r:"1.6"})]})]}),zc=e=>o.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...e,children:[o.jsx("rect",{width:"100",height:"139",fill:"#f8dccb"}),o.jsx("circle",{cx:"50",cy:"96",r:"38",fill:"#fbe7da"}),o.jsx("path",{d:"M20 96a30 30 0 0 1 60 0Z",fill:"#ff9f80"}),o.jsx("rect",{y:"96",width:"100",height:"43",fill:"#f3c7ae"}),o.jsx("rect",{x:"14",y:"104",width:"72",height:"2.4",rx:"1.2",fill:"#eab295"}),o.jsx("rect",{x:"24",y:"112",width:"52",height:"2.4",rx:"1.2",fill:"#eab295"}),o.jsx("rect",{x:"34",y:"120",width:"32",height:"2.4",rx:"1.2",fill:"#eab295"})]}),$c=({label:e,icon:t="right",href:n,disabled:s=!1,onClick:a,className:r})=>{const i=t==="up-right"?en:Ec,l=Ve("ea-cta",t==="up-right"&&"ea-cta-diagonal",r),d=o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"ea-cta-label",children:e}),o.jsxs("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[o.jsx(i,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),o.jsx(i,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})]});return n?o.jsx("a",{href:n,className:l,children:d}):o.jsx("button",{type:"button",className:l,disabled:s,onClick:a,children:d})},Kc=(e,t)=>{const n=document.createElement("canvas").getContext("2d");if(!n)return[];const s=getComputedStyle(e),a=s.textTransform==="uppercase"?t.toUpperCase():t;n.font=`${s.fontWeight} 100px ${s.fontFamily}`;const r=i=>n.measureText(i).width;return[...a].map((i,l)=>{const d=a[l+1];return d?(r(i+d)-r(i)-r(d))/100:0})},gs=({text:e,delay:t,from:n,reverse:s=!1})=>{const{MOTION:a}=ne(),[r,i]=f.useState([]),l=f.useRef(null),d=de(),u=Te(),c=[...e],h=n==="below"?"105%":"-105%";return f.useEffect(()=>{let p=!0;return document.fonts.ready.then(()=>{p&&l.current&&i(Kc(l.current,e))}),()=>{p=!1}},[e]),o.jsx("span",{ref:l,"aria-hidden":!0,className:"inline-block whitespace-nowrap",children:c.map((p,g)=>{const m=s?c.length-1-g:g;return o.jsx("span",{className:"ea-letter-mask inline-block",style:r[g]?{marginRight:`${r[g]}em`}:void 0,children:o.jsx(N.span,{className:"inline-block",initial:{transform:`translateY(${h})`},animate:u?{transform:"translateY(0%)"}:void 0,transition:W(d,t+m*a.letterStagger,1.05),children:p})},`${p}-${g}`)})})},xs={stiffness:420,damping:34,mass:.5},Yc=e=>e instanceof Element?e.closest(".ea-book-frame")?"read":e.closest("a, button")?"link":"dot":"dot",Gc=()=>{const[e,t]=f.useState("dot"),n=f.useRef(null),s=f.useRef("dot"),a=H(-100),r=H(-100),i=H(0),l=ie(a,xs),d=ie(r,xs),{MOTION:u}=ne(),{dot:c,ring:h,disc:p,readLabel:g}=u.cursor;return f.useEffect(()=>{const m=n.current?.parentElement;if(!m)return;const y=x=>{const v=m.getBoundingClientRect(),k=Yc(x.target);a.set(x.clientX-v.left),r.set(x.clientY-v.top),i.set(1),k!==s.current&&(s.current=k,t(k))},b=()=>i.set(0);return m.addEventListener("pointermove",y,{passive:!0}),m.addEventListener("pointerleave",b),()=>{m.removeEventListener("pointermove",y),m.removeEventListener("pointerleave",b)}},[a,r,i]),o.jsxs("div",{ref:n,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[60] overflow-hidden",children:[o.jsxs(N.div,{className:"absolute top-0 left-0",style:{x:l,y:d,opacity:i},children:[o.jsx(N.div,{className:"border-ea-accent absolute rounded-full border-[1.5px]",style:{width:h,height:h,left:-h/2,top:-h/2},initial:{transform:"scale(0.2)",opacity:0},animate:e==="link"?{transform:"scale(1)",opacity:1}:{transform:"scale(0.2)",opacity:0},transition:{duration:.35,ease:ce}}),o.jsx(N.div,{className:"bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",style:{width:p,height:p,left:-p/2,top:-p/2},initial:{transform:"scale(0)",opacity:0},animate:e==="read"?{transform:"scale(1)",opacity:1}:{transform:"scale(0)",opacity:0},transition:{duration:.4,ease:ce},children:g})]}),o.jsx(N.div,{className:"absolute top-0 left-0",style:{x:a,y:r,opacity:i},children:o.jsx(N.div,{className:"bg-ea-accent ring-ea-page absolute rounded-full ring-2",style:{width:c,height:c,left:-c/2,top:-c/2},animate:{transform:e==="dot"?"scale(1)":e==="link"?"scale(0.5)":"scale(0)"},transition:{duration:.3,ease:ce}})})]})},ys=[.76,0,.24,1],Et={fromRadius:70,toRadius:760},Wc=({onOpen:e})=>{const{INTRO:t,NAME:n,SPLASH:s}=ne(),[a,r]=f.useState(!1),[i,l]=f.useState(!1),d=f.useRef(!1),u=f.useId(),c=H(0),h=J(c,x=>x-1),p=it`radial-gradient(circle ${c}px at 50% 50%, transparent ${h}px, #000 ${c}px)`,g=f.useId(),m=f.useCallback(()=>{if(d.current)return;d.current=!0,e();const x=Math.hypot(window.innerWidth,window.innerHeight)/2+24;Qt(c,x,{duration:s.openDuration,ease:ys}).then(()=>l(!0))},[c,e]);f.useEffect(()=>{let x=!0;const v=new Promise(k=>window.setTimeout(k,s.fontTimeout*1e3));return Promise.race([document.fonts.ready,v]).then(()=>{x&&r(!0)}),()=>{x=!1}},[]),f.useEffect(()=>{if(!a)return;const x=window.setTimeout(m,s.openAt*1e3);return()=>window.clearTimeout(x)},[a,m]),f.useEffect(()=>{if(i)return;const x=document.documentElement,v=x.style.overflow;return x.style.overflow="hidden",window.addEventListener("keydown",m),()=>{x.style.overflow=v,window.removeEventListener("keydown",m)}},[i,m]);const y=n.first.length>5?Math.round(300*Math.min(1,4.3/n.first.length)):300,b=n.last.length>6?Math.round(196*Math.min(1,6/n.last.length)):196;return i?null:o.jsxs(N.div,{"aria-hidden":!0,className:"ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col",style:{maskImage:p,WebkitMaskImage:p},onPointerDown:m,children:[o.jsx("div",{className:"ea-wrap flex h-19 shrink-0 items-center",children:o.jsx(N.p,{className:"text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",initial:{opacity:0},animate:a?{opacity:1}:void 0,transition:{delay:.2,duration:.8},children:t.roles.map((x,v)=>o.jsxs(f.Fragment,{children:[v>0&&o.jsx("span",{className:"text-ea-accent",children:"/"}),o.jsx("span",{children:x})]},x))})}),o.jsx("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:o.jsxs("svg",{viewBox:"0 23 1000 414",className:"ea-splash-name font-ea-display font-black",children:[o.jsxs("defs",{children:[o.jsx("clipPath",{id:g,children:o.jsx(N.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:a?{scaleX:1}:void 0,transition:{delay:s.drawAt,duration:s.drawDuration,ease:ce}})}),o.jsx("clipPath",{id:u,children:o.jsx(N.circle,{cx:0,cy:230,r:Et.fromRadius,initial:{x:-260,scale:1},animate:a?{x:500,scale:Et.toRadius/Et.fromRadius}:void 0,transition:{delay:s.floodAt,duration:s.floodDuration,ease:ys}})})]}),o.jsxs("g",{clipPath:`url(#${g})`,filter:"url(#ea-ink-outline)",textAnchor:"middle",children:[o.jsx("text",{x:500,y:255,fontSize:y,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:n.first.toUpperCase()}),o.jsx("text",{x:500,y:424,fontSize:b,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:n.last.toUpperCase()})]}),o.jsxs("g",{clipPath:`url(#${u})`,textAnchor:"middle",children:[o.jsx("text",{x:500,y:255,fontSize:y,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:n.first.toUpperCase()}),o.jsx("text",{x:500,y:424,fontSize:b,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:n.last.toUpperCase()})]})]})})]})},bs=({label:e,href:t,active:n=!1,step:s})=>{const{MOTION:a}=ne(),r=de(),i=Te();return o.jsx(N.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:i?{opacity:1,transform:"translateY(0px)"}:void 0,transition:W(r,a.delays.nav+.15+s*.08,.8),children:o.jsx("a",{href:t,"aria-current":n?"page":void 0,className:Ve("ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase",n?"text-ea-accent":"text-ea-ink"),children:o.jsxs("span",{className:"ea-roll",children:[o.jsx("span",{children:e}),o.jsx("span",{"aria-hidden":!0,children:e})]})})})},_c=()=>{const{BRAND:e,MOTION:t,NAV_CTA:n,NAV_LINKS:s,NAV_STATUS:a}=ne(),r=de(),i=Te(),{left:l,right:d}=s;return o.jsx("header",{className:"ea-wrap",children:o.jsxs("nav",{"aria-label":"Main",className:"ea-nav",children:[o.jsx("a",{href:e.href,className:"ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase",children:o.jsx(N.span,{className:"block",initial:{transform:"translateY(105%)"},animate:i?{transform:"translateY(0%)"}:void 0,transition:W(r,t.delays.nav,.9),children:e.name})}),o.jsxs(N.p,{className:"ea-nav-status",initial:{opacity:0},animate:i?{opacity:1}:void 0,transition:W(r,t.delays.nav+.5,.8),children:[o.jsx("span",{"aria-hidden":!0,className:"ea-nav-status-dot"}),a.label,o.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"·"}),o.jsx("span",{className:"text-ea-ink",children:a.detail})]}),o.jsx("ul",{className:"ea-nav-left",children:l.map((u,c)=>o.jsx(bs,{...u,step:l.length-1-c},u.label))}),o.jsx("ul",{className:"ea-nav-right",children:d.map((u,c)=>o.jsx(bs,{...u,step:c},u.label))}),o.jsx(N.div,{className:"ea-nav-cta",initial:{opacity:0,transform:"translateY(8px)"},animate:i?{opacity:1,transform:"translateY(0px)"}:void 0,transition:W(r,t.delays.nav+.15+d.length*.08,.8),children:n&&o.jsx($c,{label:n.label,href:n.href,icon:"up-right"})})]})})},nt={hidden:{opacity:0,transform:"translateY(0.45em)",clipPath:"inset(0% 0% 100% 0%)"},shown:{opacity:1,transform:"translateY(0em)",clipPath:"inset(-20% -5% -35% -5%)"}},qc=()=>{const{INTRO:e,MOTION:t}=ne(),n=de(),s=Te(),a=t.delays.intro;return o.jsxs("div",{className:"ea-intro",children:[o.jsx(N.p,{className:"ea-intro-roles text-ea-ink font-medium uppercase",initial:nt.hidden,animate:s?nt.shown:void 0,transition:W(n,a,.9),children:e.roles.map((r,i)=>o.jsxs(f.Fragment,{children:[i>0&&o.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"/"}),o.jsx("span",{children:r})]},r))}),o.jsx("p",{className:"ea-intro-headline text-ea-ink font-medium",children:e.headline.map((r,i)=>o.jsx(N.span,{className:"block",initial:nt.hidden,animate:s?nt.shown:void 0,transition:W(n,a+.1+i*.09,1),children:r},r))}),o.jsx(N.hr,{className:"ea-intro-rule bg-ea-accent origin-left border-0",initial:{transform:"scaleX(0)"},animate:s?{transform:"scaleX(1)"}:void 0,transition:W(n,a+.45,.9)}),o.jsx(N.p,{className:"ea-intro-description text-ea-muted font-light",initial:{opacity:0,transform:"translateY(10px)"},animate:s?{opacity:1,transform:"translateY(0px)"}:void 0,transition:W(n,a+.55,.9),children:e.description})]})},Hc=()=>{const{MOTION:e,SOCIAL_LINKS:t}=ne(),n=de(),s=Te(),a=r=>W(n,e.delays.socials+r*.07,.8);return o.jsx("ul",{"aria-label":"Social links",className:"ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",children:t.map((r,i)=>o.jsxs(f.Fragment,{children:[i>0&&o.jsx(N.li,{"aria-hidden":!0,className:"text-ea-accent",initial:{opacity:0},animate:s?{opacity:1}:void 0,transition:a(i*2-1),children:"/"}),o.jsx(N.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:s?{opacity:1,transform:"translateY(0px)"}:void 0,transition:a(i*2),children:o.jsx("a",{href:r.href,target:"_blank",rel:"noreferrer",className:"ea-link inline-flex min-h-10 items-center",children:r.label})})]},r.label))})},vs=()=>{const e=new Date;return e.setDate(e.getDate()+1),e.toLocaleDateString("en-US",{month:"short",day:"numeric"})},ws=e=>String(e).padStart(2,"0"),Xc=({date:e})=>{const{LETTER:t}=ne(),n=de(),s=(a,r)=>n?{duration:0}:{delay:a,duration:r,ease:ce};return o.jsxs("span",{"aria-hidden":!0,className:"ea-envelope",children:[o.jsx(N.span,{className:"ea-envelope-letter",initial:{transform:"translateY(-78%)"},animate:{transform:"translateY(6%)"},transition:s(.2,1.05)}),o.jsx("span",{className:"ea-envelope-side ea-envelope-left"}),o.jsx("span",{className:"ea-envelope-side ea-envelope-right"}),o.jsx("span",{className:"ea-envelope-bottom"}),o.jsx(N.span,{className:"ea-envelope-flap",initial:{transform:"rotateX(180deg)",opacity:0},animate:{transform:"rotateX(0deg)",opacity:1},transition:s(1.2,.95),children:o.jsx("span",{className:"ea-envelope-flap-shape"})}),o.jsx(N.span,{className:"ea-wax-seal font-ea-display",initial:{transform:"scale(2.2)",opacity:0},animate:{transform:"scale(1)",opacity:1},transition:s(2.25,.55),children:t.seal}),o.jsxs(N.span,{className:"ea-postmark",initial:{transform:"scale(1.7) rotate(-34deg)",opacity:0},animate:{transform:"scale(1) rotate(-12deg)",opacity:1},transition:s(2.75,.55),children:[o.jsx("span",{children:t.postmark}),o.jsx("span",{className:"ea-postmark-date",children:e})]})]})},Uc=()=>{const{LETTER:e,MOTION:t}=ne(),[n,s]=f.useState(0),[a,r]=f.useState(0),[i,l]=f.useState("typing"),d=f.useRef({step:"",ms:0}),u=de(),c=Te(),h=or(),p=t.letter,g=e.messages[n],m=u?g:g.slice(0,a),y=m.length===g.length,b=u?{duration:0}:{duration:.75,ease:ce};return f.useEffect(()=>{if(!c||u||!h)return;let x,v;if(i==="typing"&&a<g.length){const R=g[a-1]??"";x=p.perCharacter+(/[,.]/.test(R)?p.pauseAfterPunctuation:0),v=()=>r(C=>C+1)}else i==="typing"?(x=p.beforeSeal,v=()=>l("pressing")):i==="pressing"?(x=p.press,v=()=>l("sealing")):(x=p.sealHold,v=()=>{s(R=>(R+1)%e.messages.length),r(0),l("typing")});const k=`${n}:${i}:${a}`,w=d.current.step===k?d.current.ms:0,A=performance.now()-w,V=window.setTimeout(v,Math.max(0,x*1e3-w));return()=>{d.current={step:k,ms:performance.now()-A},window.clearTimeout(V)}},[c,u,h,n,i,a,g,p]),o.jsxs(N.section,{"aria-label":e.eyebrow,className:"ea-pad",initial:{clipPath:"inset(0% 0% 0% 100%)"},animate:c?{clipPath:"inset(-10% -10% 0% -10%)"}:void 0,transition:W(u,t.delays.pad,1.15),children:[o.jsx("p",{className:"sr-only",children:`${e.greeting} ${e.messages[0]}`}),o.jsx("div",{"aria-hidden":!0,className:"ea-pad-inner",children:o.jsx(_a,{mode:"wait",initial:!1,children:i!=="sealing"?o.jsxs(N.div,{className:"ea-letter-sheet",initial:{opacity:0,transform:"translateY(28px) rotate(-1.4deg)"},animate:{opacity:1,transform:"translateY(0px) rotate(-1.4deg)"},exit:{opacity:0,transform:"translateY(40px) scale(0.94) rotate(-1.4deg)"},transition:b,children:[o.jsx("p",{className:"ea-letter-eyebrow",children:e.eyebrow}),o.jsx("span",{className:Ve("ea-letter-stamp",y&&"is-ready",i==="pressing"&&"is-pressed"),children:e.stamp}),o.jsx("p",{className:"ea-letter-greeting",children:e.greeting}),o.jsxs("p",{className:"ea-letter-field ea-letter-read",children:[m,i==="typing"&&!u&&o.jsx("span",{className:"ea-letter-caret"})]}),o.jsxs("p",{className:"ea-letter-meta",children:[e.counter," ",ws(n+1)," / ",ws(e.messages.length)]})]},`sheet-${n}`):o.jsxs(N.div,{className:"ea-letter-envelope-view",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:"70%",rotate:8},transition:u?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[o.jsxs("p",{className:"ea-letter-eyebrow",children:[e.sealing," · ",vs()]}),o.jsx(Xc,{date:vs()})]},`envelope-${n}`)})})]})},Zc={sunrise:zc,lamp:Dc,path:Bc,days:Oc},Rt={stiffness:160,damping:20,mass:.7},Jc={stiffness:90,damping:17,mass:.9},ks={rotateY:-24,rotateX:6},Qc=()=>{const{BOOK_CARD:e,BOOKS:t,MOTION:n,NAME:s}=ne(),[a,r]=f.useState(0),[i,l]=f.useState(!1),[d,u]=f.useState(!1),[c,h]=f.useState(!1),p=f.useRef(null),g=f.useRef(null),m=de(),y=Te(),b=or(),x=lt(ot.finePointer),v=H(0),k=H(0),w=H(0),A=H(0),V=ie(v,Rt),R=ie(k,Rt),C=ie(w,Rt),S=ie(A,Jc),j=J([V,S],([E,F])=>(ks.rotateY+E*n.bookTilt)*(1-F)+E*3*F),P=J([R,S],([E,F])=>(ks.rotateX-E*n.bookTilt*.5)*(1-F)-E*2*F),I=J(S,E=>`${E*50}%`),B=J(S,E=>1+E*.2),_=J(S,E=>1+E*1.1),G=J([C,S],([E,F])=>-Math.max(E*n.bookOpen,F*178)),K=x&&!m,{delays:Y}=n,M=t[a],z=Zc[M.art],U={rotateY:j,rotateX:P,x:I,scale:B,"--ea-cover":M.colors.cover,"--ea-cover-type":M.colors.type,"--ea-spine":M.colors.spine},q=()=>{l(!1),A.set(0)};f.useEffect(()=>{if(!i)return;const E=F=>{F.key==="Escape"&&q()};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)}),f.useEffect(()=>()=>{p.current&&window.clearTimeout(p.current)},[]);const re=()=>{if(w.set(0),!i){l(!0),m&&S.jump(1),A.set(1);return}q(),m&&S.jump(0),p.current=window.setTimeout(()=>{u(!0),r(E=>(E+1)%t.length)},m?0:650)};f.useEffect(()=>{if(!y||c||i||m||!b)return;const E=g.current?.index===a?g.current.ms:0,F=performance.now()-E,oe=window.setTimeout(()=>{u(!0),r(le=>(le+1)%t.length)},Math.max(0,n.bookCycle*1e3-E));return()=>{g.current={index:a,ms:performance.now()-F},window.clearTimeout(oe)}},[y,c,i,m,b,a]),f.useEffect(()=>{g.current=null},[c,i]);const xe=()=>{h(!0),K&&!i&&w.set(1)},ue=E=>{if(!K)return;const F=E.currentTarget.getBoundingClientRect();v.set((E.clientX-F.left)/F.width*2-1),k.set((E.clientY-F.top)/F.height*2-1)},ee=()=>{h(!1),v.set(0),k.set(0),w.set(0)};return o.jsxs("figure",{className:"ea-book",children:[o.jsx(N.button,{type:"button","aria-expanded":i,"aria-label":`${i?e.close:e.open} ${M.title}`,className:"ea-book-frame block w-full overflow-hidden",initial:{clipPath:"inset(0% 0% 100% 0%)"},animate:y?{clipPath:"inset(0% 0% 0% 0%)"}:void 0,transition:W(m,Y.book,1.05),onPointerEnter:xe,onPointerMove:ue,onPointerLeave:ee,onClick:re,children:o.jsxs("span",{"aria-hidden":!0,className:"ea-book-stage",children:[o.jsx(N.span,{className:"ea-book-shadow",style:{scaleX:_}}),o.jsx(_a,{initial:!1,children:o.jsx(N.span,{className:"ea-book-slot",initial:{transform:"translateX(100%)"},animate:{transform:"translateX(0%)"},exit:{transform:"translateX(-100%)"},transition:m?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:o.jsxs(N.span,{className:"ea-book-3d",style:U,initial:d?!1:{y:"18%",opacity:0},animate:y?{y:"0%",opacity:1}:void 0,transition:W(m,Y.book+.35,1.1),children:[o.jsx("span",{className:"ea-book-back"}),o.jsx("span",{className:"ea-book-edge"}),o.jsx("span",{className:"ea-book-spine",children:o.jsx("span",{children:M.title})}),o.jsxs("span",{className:"ea-book-page",children:[o.jsx("span",{className:"ea-book-page-text",children:M.text}),o.jsx("span",{className:"ea-book-folio",children:e.folio})]}),o.jsx("span",{className:"ea-book-hinge",children:o.jsxs(N.span,{className:"ea-book-cover",style:{rotateY:G},children:[o.jsxs("span",{className:"ea-book-cover-front",children:[o.jsx(z,{className:"ea-book-art"}),o.jsx("span",{className:"ea-book-title font-ea-display",children:M.coverLines.map(E=>o.jsx("span",{className:"block",children:E},E))}),o.jsx("span",{className:"ea-book-byline",children:o.jsx("span",{children:`${s.first} ${s.last}`.trim()})})]}),o.jsxs("span",{className:"ea-book-cover-inside",children:[o.jsx("span",{className:"ea-book-page-chapter",children:M.chapter}),o.jsx("span",{className:"ea-book-inside-title font-ea-display",children:M.chapterTitle})]})]})})]})},a)})]})}),o.jsx("p",{className:"sr-only","aria-live":"polite",children:i?`${M.title}. ${M.chapter}: ${M.chapterTitle}. ${M.text}`:""}),o.jsxs("figcaption",{className:"ea-book-caption flex items-center gap-3",children:[o.jsx(N.span,{className:"ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",initial:{opacity:0,transform:"translateX(-12px)"},animate:y?{opacity:1,transform:"translateX(0px)"}:void 0,transition:W(m,Y.book+.45,.8),children:o.jsx(N.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:M.label},a)}),o.jsx(N.span,{className:"ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",initial:{opacity:0},animate:y?{opacity:1}:void 0,transition:W(m,Y.book+.6,.8),children:o.jsx(N.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:M.topics.map((E,F)=>o.jsxs(f.Fragment,{children:[F>0&&o.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:" / "}),E]},E))},a)}),o.jsx(N.a,{href:e.href,"aria-label":`Read about ${M.title}`,className:"ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",initial:{transform:"scale(0) rotate(-90deg)"},animate:y?{transform:"scale(1) rotate(0deg)"}:void 0,transition:W(m,Y.book+.7,.7),children:o.jsxs("span",{className:"ea-cta-mark ea-cta-diagonal",children:[o.jsx(en,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),o.jsx(en,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})})]})]})},Ss={stiffness:50,damping:18,mass:.9},Ts={stiffness:380,damping:36,mass:.6},ed=()=>{const{BOOKS:e,IMAGES:t,LETTER:n,MOTION:s,NAME:a,REDUCED:r}=ne(),[i,l]=f.useState(!1),[d,u]=f.useState(!1),[c,h]=f.useState(!0),p=f.useRef(null),g=f.useRef(null),m=f.useRef(!1),y=de(),b=lt(ot.finePointer),x=lt(ot.composition),v=lt(ot.reducedMotion),k=r??v,w=H(0),A=H(0),V=ie(w,Ss),R=ie(A,Ss),C=J(V,$=>$*-s.depth.first),S=J(R,$=>$*-s.depth.first*.4),j=J(V,$=>$*-s.depth.last),P=J(R,$=>$*-s.depth.last*.3),I=J(V,$=>$*s.depth.portrait),B=H(0),_=H(0),G=H(0),K=ie(B,Ts),Y=ie(_,Ts),M=it`${K}px`,z=it`${Y}px`,U=it`${G}px`,{delays:q,spotlight:re}=s,xe=b&&!y,ue=xe&&x&&d,ee=i||k,E=b&&!k,F=a.first.length>5?Math.min(1,4.1/a.first.length):1,oe=a.last.length>6?Math.min(1,6/a.last.length):1,le={"--ea-spot-x":M,"--ea-spot-y":z,"--ea-spot-r":U,"--ea-first-scale":F,"--ea-last-scale":oe};f.useEffect(()=>{if(!ee)return;const $=window.setTimeout(()=>u(!0),re.readyAfter*1e3);return()=>window.clearTimeout($)},[ee,re.readyAfter]),f.useEffect(()=>{const $=p.current;if(!$)return;let Oe=!0;const je=()=>h(Oe&&!document.hidden),De=new IntersectionObserver(([ur])=>{Oe=ur.isIntersecting,je()});return De.observe($),document.addEventListener("visibilitychange",je),()=>{De.disconnect(),document.removeEventListener("visibilitychange",je)}},[]);const lr=f.useCallback(()=>l(!0),[]),cr=$=>{if(!xe||(w.set($.clientX/window.innerWidth*2-1),A.set($.clientY/window.innerHeight*2-1),!ue||!g.current))return;const Oe=g.current.getBoundingClientRect(),je=$.clientX-Oe.left,De=$.clientY-Oe.top;m.current||(m.current=!0,G.get()<1&&(K.jump(je),Y.jump(De)),Qt(G,re.radius,{duration:.6,ease:ce})),B.set(je),_.set(De)},dr=()=>{w.set(0),A.set(0),m.current=!1,Qt(G,0,{duration:.45,ease:ce})};return o.jsxs("section",{ref:p,id:"top","aria-label":`${a.first} ${a.last}`,className:Ve("ea-hero bg-ea-page text-ea-ink font-ea-sans relative",E&&"ea-has-cursor"),onPointerMove:cr,onPointerLeave:dr,children:[o.jsx(Lc,{}),E&&o.jsx(Gc,{}),!k&&o.jsx(Wc,{onOpen:lr}),o.jsxs(rr.Provider,{value:ee,children:[o.jsx(_c,{}),o.jsx("div",{className:"ea-wrap ea-stage",children:o.jsxs(N.div,{ref:g,className:"ea-canvas",style:le,children:[o.jsxs("div",{className:Ve("ea-figure",!t.portrait&&"ea-figure--no-portrait"),children:[o.jsx("div",{className:"ea-layer ea-layer-name ea-layer-base",children:o.jsxs("h1",{className:"ea-name font-ea-display font-black uppercase",children:[o.jsx("span",{className:"sr-only",children:`${a.first} ${a.last}`}),o.jsx(N.span,{className:"ea-name-first text-ea-accent",style:{x:C,y:S},children:o.jsx(gs,{text:a.first,delay:q.first,from:"below"})}),o.jsx(N.span,{className:"ea-name-last text-ea-ink",style:{x:j,y:P},children:o.jsx(gs,{text:a.last,delay:q.last,from:"above",reverse:!0})})]})}),ue&&o.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-name ea-layer-ink",children:o.jsxs("div",{className:"ea-name font-ea-display font-black uppercase",children:[o.jsx(N.span,{className:"ea-name-first ea-ink-first",style:{x:C,y:S},children:a.first}),o.jsx(N.span,{className:"ea-name-last ea-ink-last",style:{x:j,y:P},children:a.last})]})}),o.jsx("div",{className:"ea-layer ea-layer-portrait ea-layer-base",children:t.portrait&&o.jsx(N.img,{src:t.portrait.src,alt:t.portrait.alt,width:t.portrait.width,height:t.portrait.height,fetchPriority:"high",decoding:"async",className:"ea-portrait origin-bottom",style:{x:I},initial:{clipPath:"inset(100% 0% 0% 0%)",scale:1.06},animate:ee?{clipPath:"inset(0% 0% 0% 0%)",scale:1}:void 0,transition:W(y,q.portrait,1.3)})}),ue&&t.portrait&&o.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-portrait ea-layer-ink",children:o.jsx(N.img,{src:t.portrait.src,alt:"",width:t.portrait.width,height:t.portrait.height,decoding:"async",className:"ea-portrait ea-ink-portrait",style:{x:I}})})]}),o.jsx(qc,{}),o.jsxs(ir.Provider,{value:c,children:[n.messages.length>0&&o.jsx(Uc,{}),e.length>0&&o.jsx(Qc,{})]}),o.jsx(Hc,{})]})})]})]})},td={width:"100%"},nd=`/* Theme tokens of the block (its @theme), scoped to the component */
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #ff4829;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

/* The utilities the block's @theme generated (bg-ea-page, text-ea-ink, font-ea-display, ...), defined here because the host's Tailwind does not know these tokens */
@layer utilities {
  .bg-ea-page {
    background-color: var(--color-ea-page);
  }
  .bg-ea-ink {
    background-color: var(--color-ea-ink);
  }
  .bg-ea-accent {
    background-color: var(--color-ea-accent);
  }
  .text-ea-page {
    color: var(--color-ea-page);
  }
  .text-ea-page\\/70 {
    color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  }
  .text-ea-ink {
    color: var(--color-ea-ink);
  }
  .text-ea-accent {
    color: var(--color-ea-accent);
  }
  .text-ea-muted {
    color: var(--color-ea-muted);
  }
  .border-ea-accent {
    border-color: var(--color-ea-accent);
  }
  .ring-ea-page {
    --tw-ring-color: var(--color-ea-page);
  }
  .font-ea-display {
    font-family: var(--font-ea-display);
  }
  .font-ea-sans {
    font-family: var(--font-ea-sans);
  }
  .font-ea-mono {
    font-family: var(--font-ea-mono);
  }
}

/**
 * The navbar and the composition share one centred container with a 16, 24 then 40px gutter; the hero is the
 * size container they measure it from. On the wide composition the container fills the screen's width up to
 * 1440px (--ea-w) and the design scales with it; past that nothing grows and the extra space goes to the sides.
 */
.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

/**
 * Navbar below 1024px: the logo centred on the first row with the contact button at its right end, and the four
 * links spread across the second row with equal space between them (the two link lists dissolve into the grid,
 * which spaces its four columns evenly). From 1024px it becomes a single row.
 */
.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: center;
}

.ea-nav-cta {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: end;
}

.ea-nav-left,
.ea-nav-right {
  display: contents;
  white-space: nowrap;
}

.ea-nav-left > li,
.ea-nav-right > li {
  grid-row: 2;
}

/**
 * Below 1024px (phones and tablets) the contact button is its arrow disc alone; its label stays for screen
 * readers. On a desktop it shows the label beside the disc.
 */
@media (max-width: 1023px) {
  .ea-nav-cta .ea-cta {
    gap: 0;
    padding: 4px;
  }

  .ea-nav-cta .ea-cta-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* The note at the navbar's left edge: shown from 1024px, where it balances the contact button */
.ea-nav-status {
  display: none;
}

/* Rolling labels: the visible copy slides up and out as its twin slides up into place */
.ea-roll {
  position: relative;
  display: inline-block;
  overflow: hidden;
  line-height: 1.25;
}

.ea-roll > span {
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-roll > span + span {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
}

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child {
    transform: translateY(-100%);
  }

  .ea-nav-link:hover .ea-roll > span + span {
    transform: translateY(0);
  }
}

/* Menu type: medium capitals with open tracking; the current page is marked with a small orange dot */
.ea-nav-link {
  font-size: clamp(12px, 3.4vw, 13px);
  letter-spacing: 0.06em;
}

.ea-nav-link[aria-current='page']::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.ea-nav-logo {
  font-size: 28px;
}

/**
 * From 640px the navbar is one row: the wordmark in the exact centre and the four links mirroring each other
 * around it with one equal gap (--ea-nav-gap); the contact button ends on the right edge. Type and spacing
 * follow the screen only within set limits, tighter on a tablet so everything fits on the row.
 */
@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }

  .ea-nav-logo {
    grid-area: logo;
  }

  .ea-nav-left,
  .ea-nav-right {
    display: flex;
  }

  .ea-nav-left {
    grid-area: left;
    justify-self: end;
    gap: var(--ea-nav-gap);
    margin-right: var(--ea-nav-gap);
  }

  .ea-nav-right {
    grid-area: right;
    justify-self: start;
    gap: var(--ea-nav-gap);
    margin-left: var(--ea-nav-gap);
  }

  .ea-nav-cta {
    grid-area: right;
  }

  .ea-nav-link {
    font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
  }

  .ea-nav-logo {
    font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
  }
}

@media (min-width: 1024px) {
  .ea-nav {
    --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
  }
}

/* The navbar's status note needs the room a wider screen gives, so it appears from 1280px */
@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left;
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* A live dot: a soft ring breathes out from it, slowly, so it reads as present without pulling focus */
  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

/**
 * The ink button (CONTACT and the letter's actions): an outlined pill with an orange arrow disc at its end. On
 * hover or keyboard focus a circle of ink grows out of the disc until it fills the pill, the label turns to
 * the page colour, and the arrow leaves its disc as a fresh one arrives from the other side.
 */
.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(23 20 18 / 0.4);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The ink starts as a dot at the disc's centre; scaled up 14 times it covers any of these pills */
.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

/**
 * Phones and tablets: the name and portrait form one framed figure, the portrait standing on a sheet of paper;
 * the introduction, the writing pad, the book and the social links follow it
 */
.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

/* The name and portrait layers only matter on the wide composition; on smaller screens they leave no box */
.ea-layer {
  display: contents;
}

/* The ink spotlight's twins: the name as outlined type, the portrait through the ink duotone filter */
.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.8;
}

/* Set on each line, not the heading, so the em resolves against the giant size rather than 16px */
.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

/**
 * Each letter of the name is revealed inside a mask that hugs the capitals (overshoot included) rather than the
 * line box, so a letter in motion only ever shows within its own line and never crosses the other one
 */
.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

/**
 * Inter's capitals start 0.039em inside their box and MONROE's box ends 0.05em past its last stroke (its
 * trailing letter-spacing included), so the margins put the ink itself on the container edges
 */

.ea-name-first {
  font-size: calc(27.4cqw * var(--ea-first-scale, 1));
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: calc(22.3cqw * var(--ea-last-scale, 1));
  margin-right: -0.05em;
}

/* The paper the portrait stands on, where the composition's desk sits on a wide screen */
.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-figure.ea-figure--no-portrait::after {
  display: none;
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 260px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

/**
 * The letter to tomorrow. The area holds one view at a time: the letter sheet, the sealed envelope, the sent note,
 * the waiting envelope, or the opened letter. The sheet is the paper, tipped slightly as if just set down.
 */
.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 380px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #fbf9f5;
  box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

/* Dim while the letter is being typed, full once it is finished, and pressed flat in orange as it seals */
.ea-letter-stamp {
  opacity: 0.35;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 17px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 17px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

/* The typewriter's caret: an orange block that blinks after the last typed character */
.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% {
    opacity: 0;
  }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

/* The sealing view: its label above the envelope, both centred in the letter's space at every width */
.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

/* The label here has no stamp to clear, so it drops the sheet's right inset and stays truly centred */
.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

/**
 * The envelope from the back: paper body, two side folds and a bottom fold meeting under a top flap that is
 * hinged at the top edge. Sized in its own width (cqw) so the seal and postmark keep their proportions.
 */
.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(23 20 18 / 0.55),
    0 2px 6px -2px rgb(23 20 18 / 0.18);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

/* The letter being packed: a folded sheet with a few typed lines, slid down behind the folds */
.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(23 20 18 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40%
      no-repeat,
    #fbf9f5;
  box-shadow: 0 2px 6px rgb(23 20 18 / 0.15);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left {
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.ea-envelope-right {
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

/* The flap's soft shadow comes from a filter on its wrapper, since a clip-path would cut a box-shadow off */
.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(23 20 18 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* The wax seal, pressed where the flap's tip meets the folds: a slightly domed disc with a raised rim */
.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ff7457, var(--color-ea-accent) 55%, #c9361c);
  box-shadow:
    0 3px 6px rgb(23 20 18 / 0.3),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(246 244 240 / 0.9);
  font-size: 7.5cqw;
  font-weight: 900;
  line-height: 1;
}

/* A round postmark on the bottom fold, with cancellation bars running off to its left */
.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.6cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/**
 * Landscape screens from 1024px: the design's composition, measured on a 1280px grid in units of --ea-u, so
 * it scales with the container (1.0625px at 1440, never more). The canvas fills the hero below the navbar.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  /**
   * Never shorter than the name, the introduction and the social links need at their smallest scale, so nothing
   * can collide; only a very short window scrolls
   */
  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  /**
   * --ea-slack is the height beyond the composition's minimum. A small share opens above the name and the rest
   * lengthens the portrait and the writing pad, which both run to the bottom edge. The portrait stops at
   * 738 units (784px at 1440, never under 640px); past that the name moves down so the head stays over ELIAS.
   */
  /**
   * --ea-u follows the width, but on a wide, short window it follows the height instead (the name, introduction
   * and social links need 621 units plus 40px), so the design still fits one screen while staying anchored to
   * both edges; it never drops below 80% of the width's unit
   */
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);

    /* The portrait keeps its place against MONROE (which is set from the right edge), never nearer than 221px */
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    /* The name's two lines: ELIAS's cap top, then MONROE's, then MONROE's baseline */
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 406 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure {
    display: contents;
  }

  /**
   * Each layer covers the composition exactly, so the twins inside it land on the same pixels as the originals.
   * The originals are masked to everything outside the spotlight and the twins to the inside. The twins reach
   * 1px past the originals' soft edge, so no seam of page shows between them; at a radius of 0 the originals
   * show whole and the twins not at all.
   */
  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name {
    z-index: 0;
  }

  .ea-layer-portrait {
    z-index: 2;
  }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  /* At a line height of 1 the capitals sit 0.124em below the box top and end 0.124em above its bottom */
  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  /**
   * Placed by their cap tops (0.136em is the gap Inter leaves above a capital at a line height of 1): ELIAS
   * 220px tall and 881px wide, MONROE 164px tall and 1008px wide, with the ink on the container edges
   */
  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(302 * var(--ea-u) * var(--ea-first-scale, 1));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(225 * var(--ea-u) * var(--ea-last-scale, 1));
  }

  .ea-figure::after {
    display: none;
  }

  /* Fills the space under MONROE, sharing the book's right edge; the letter inside runs off the bottom edge */
  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  /**
   * The letter starts clear of the portrait's coat, which reaches the full width of the cut-out (1072 of its
   * 1336px height) and drifts up to 14px with the cursor; the inset is measured from the portrait's real size
   */
  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        120 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(9px, 10.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(22 * var(--ea-u));
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  /**
   * Stands on the bottom edge with the top of its head 55px under the top of ELIAS. Its left edge stays put as
   * it grows, never nearer than 221px, so the coat clears the social links and leaves MONROE's M readable
   */
  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(250 * var(--ea-u));
  }

  /* Spacing grows down the stack: label to heading, then heading to rule and rule to description */
  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 26 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(240 * var(--ea-u));
    font-size: max(14px, 15.5 * var(--ea-u));
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* Its image spans ELIAS's upper 200px and its caption ends just above MONROE */
  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
  }

  .ea-book-frame {
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label {
    font-size: max(12px, 14 * var(--ea-u));
  }

  .ea-book-topics {
    font-size: max(11px, 12.5 * var(--ea-u));
  }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));

    /* Near the bottom edge, or just under the introduction when the screen is too short for that */
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

/**
 * Hover feedback, only where the device can hover: a hairline drawn in from the left and wiped out to the
 * right, the contact button filling with ink from below, and the book's arrow swapping for a fresh one
 */
.ea-link {
  position: relative;
}

/**
 * The book's arrow is the CONTACT disc at a smaller size, shrinking with the composition on a smaller desktop
 * so the caption always clears the top of MONROE (--ea-u exists only there; elsewhere it stays 28px)
 */
.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

/* The splash's name fills most of the width but never grows past its 1440 size, and keeps clear of the edges */
.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

/* With reduced motion the splash never shows, even for the moment before the script decides to skip it */
@media (prefers-reduced-motion: reduce) {
  .ea-splash {
    display: none;
  }
}

/* The custom cursor stands in for the system one everywhere in the hero, links and the splash included */
.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

/**
 * The code-built hardcover, sized from its frame (cqh) so it keeps its proportion at every width. It is a box:
 * back, page edges, orange spine, the first page, and a cover hinged on its left edge so it can swing open.
 */
/**
 * Holds one book while it slides in or out, so the book's own turning and opening stay independent of the swap.
 * Each fills the card, so the leaving and arriving books share the same place as they pass.
 */
.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Left-aligned like a printed page, rather than centred like the button the book sits in */
.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span {
  position: absolute;
}

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

/* The page block's fore-edge, finely ruled like stacked leaves */
.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.4cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.8cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

/* Motion writes the cover's whole transform as it swings, so the front-face depth lives on this wrapper */
.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

/* The cover's two faces: the dark front, and the inside that faces the reader once the cover has swung over */
.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 8cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9.6cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

/* The cover's pastel illustration fills the board behind the title and byline */
.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`,sd=({brand:e={name:"",href:"#"},navLinks:t={left:[],right:[]},navCta:n,navStatus:s={label:"",detail:""},name:a={first:"",last:""},intro:r={roles:[],headline:[],description:""},portrait:i,books:l=[],bookCard:d={href:"#",open:"Open",close:"Close and show the next book",folio:"1"},letter:u,socialLinks:c=[],motion:h,splash:p,reducedMotion:g,className:m})=>{const y={BRAND:e,NAV_LINKS:t,NAV_CTA:n,NAV_STATUS:s,NAME:a,INTRO:r,IMAGES:{portrait:i},BOOKS:l,BOOK_CARD:d,LETTER:u??Fc,SOCIAL_LINKS:c,MOTION:{...Ae,...h,delays:{...Ae.delays,...h?.delays},depth:{...Ae.depth,...h?.depth},letter:{...Ae.letter,...h?.letter},spotlight:{...Ae.spotlight,...h?.spotlight},cursor:{...Ae.cursor,...h?.cursor}},SPLASH:{...Ic,...p},REDUCED:g};return o.jsx(ar.Provider,{value:y,children:o.jsxs(xl,{features:rc,children:[o.jsx("style",{children:nd}),o.jsx("div",{"data-slot":"elias",className:Ve("bg-ea-page",m),style:td,children:o.jsx(ed,{})})]})})},ad={src:"/protrait.png",alt:"Portrait of Yeshwanth V",width:1122,height:1402},he={brand:{name:"YV",href:"#top"},navLinks:{left:[{label:"About",href:"#about"},{label:"Work",href:"#work"}],right:[{label:"Stack",href:"#stack"},{label:"Journey",href:"#timeline"}]},navCta:{label:"Contact",href:"#contact"},navStatus:{label:"Open to work",detail:"Bengaluru · SWE & AI/ML"},name:{first:"Yeshwanth",last:"V."},intro:{roles:["Full-Stack","AI/ML","Embedded"],headline:["I build systems","that think","and ship."],description:"CS Engineering student in Bengaluru blending ML models, full-stack apps, and hardware circuits into products that work."},socialLinks:[{label:"GitHub",href:"https://github.com/The-Yesh21"},{label:"LinkedIn",href:"https://www.linkedin.com/in/the-yesh21"},{label:"Email",href:"mailto:yeshwanth9750@gmail.com"}],bookCard:{href:"#work",open:"Open",close:"Close and show the next project",folio:"01"}},rd=[{label:"Featured Build · 01",title:"Cognitive Stress Detection System",coverLines:["Cognitive","Stress","Detection"],topics:["XGBoost","React","Healthcare"],art:"sunrise",colors:{cover:"#f8dccb",type:"#4a2518",spine:"#e0a98d"},chapter:"Project 01",chapterTitle:"Four Modalities, One Signal",text:"Facial landmarks, vocal intensity, cognitive puzzles, and biometric telemetry fused through ensemble models into a single real-time stress readout."},{label:"Social Impact · 02",title:"FairLens",coverLines:["Fair","Lens"],topics:["FastAPI","AIF360","Gemini"],art:"lamp",colors:{cover:"#d3e3d2",type:"#1e3524",spine:"#94b89c"},chapter:"Project 02",chapterTitle:"Auditing Three Layers of Bias",text:"Shipped under a 4-day Google Solution Challenge sprint to expose social-graph, behavioral, and ideological skew across AI outputs."},{label:"Live SaaS · 03",title:"Alma — AI Learning Platform",coverLines:["Alma","AI Learning","Platform"],topics:["EdTech","Node.js","SaaS"],art:"path",colors:{cover:"#e2daf0",type:"#2c2246",spine:"#b4a6d8"},chapter:"Project 03",chapterTitle:"Built for Real Academies",text:"An intelligent LMS engineered for coaching centres and academies — turning classroom workflows into adaptive learning experiences in production."},{label:"Simulation & RL · 04",title:"ARTEMIS — Planetary Rover Sim",coverLines:["ARTEMIS","Planetary","Rover Sim"],topics:["Three.js","TF.js","RL"],art:"days",colors:{cover:"#d3e6f1",type:"#183044",spine:"#94bdd6"},chapter:"Project 04",chapterTitle:"Navigating Lunar & Martian Terrain",text:"Self-learning rover simulation pairing A* pathfinding, sensor fusion, and a TensorFlow.js reinforcement-learning agent across Moon and Mars maps."}],id={eyebrow:"Builder's Note",greeting:"Dear tomorrow,",stamp:"Ship / Iterate",postmark:"BLR",seal:"YV",sealing:"Sealing for",counter:"Note",messages:["Build AI systems that earn trust outside the notebook — measured on real latency, real edge cases, and real people.","Bridge software and silicon: let models talk to APIs, browsers talk to microcontrollers, and prototypes become products.","Choose clarity over noise. Every full-stack route, inference pipeline, and circuit trace should exist to solve something tangible.","Stay relentless from zero to launch: ship fast, listen closely to users, and keep refining until the craft holds up in production."]},It=[{id:1,title:"Cognitive Stress Detection System",tag:"AI/ML · Healthcare",desc:"Multi-modal stress detection fusing facial analysis, voice intensity, cognitive puzzles, and biometric input into one prediction.",stack:["React","Node.js","XGBoost","RandomForest","GradientBoost","Colab"],highlight:"4 detection modalities fused into one prediction",link:"https://stress-mv6f.onrender.com/",accent:"primary"},{id:2,title:"FairLens",tag:"AI · Social Impact · GSC",desc:"Detects 3 layers of AI bias — social network, behavioral profiling, and ideological/geopolitical bias.",stack:["React","Vite","FastAPI","AIF360","NetworkX","Gemini"],highlight:"Built under a 4-day hackathon deadline",link:"https://github.com/The-Yesh21/Fairness.git",accent:"secondary"},{id:3,title:"Alma — AI Learning Platform",tag:"EdTech · Full-Stack · SaaS",desc:"Intelligent LMS for academies & coaching centres with AI-powered features. A live SaaS being pitched to real clients.",stack:["React","Node","AI","SaaS"],highlight:"Real-world SaaS in active sales pipeline",link:"https://alma-ebon-ten.vercel.app/",accent:"primary"},{id:4,title:"Driver Drowsiness Detection",tag:"Computer Vision · Edge AI",desc:"Real-time drowsiness detection with MediaPipe + ONNX at the edge, FastAPI backend, React dashboard, ESP32 BLE alerts.",stack:["MediaPipe","ONNX","FastAPI","MongoDB","ESP32","BLE"],highlight:"Full hardware-to-cloud pipeline",link:"https://github.com/The-Yesh21/Drowsy",accent:"secondary"},{id:5,title:"ARTEMIS — Planetary Rover Sim",tag:"Simulation · RL · Space",desc:"Self-learning rover sim with Moon & Mars terrain, A* pathfinding, sensor fusion, and a TensorFlow.js RL agent.",stack:["Three.js","Cannon.js","TF.js","RL","NASA Data"],highlight:"Recognised at planetary surface hackathon",link:"https://github.com/The-Yesh21/Rover.git",accent:"primary"},{id:6,title:"Anvaya — Legal AI",tag:"NLP · Expert Systems · LegalTech",desc:"AI-assisted decision support for Indian law (Constitution, IPC, CrPC) — NLP + computer vision + rule-based expert systems.",stack:["NLP","CV","Expert Systems","Python"],highlight:"Synthesised from 14+ research papers",accent:"secondary"},{id:7,title:"GRC — Get Rid of CAPTCHA",tag:"Browser Extension · Security",desc:"Manifest V3 extension with a real-time CAPTCHA risk meter — 3-tier additive scoring across network, fingerprint & behaviour.",stack:["Chrome","Manifest V3","Security","JS"],highlight:"Real-time risk scoring engine",accent:"primary"},{id:8,title:"Talk-to-PDF",tag:"RAG · LLM · Productivity",desc:"RAG-based PDF Q&A using Cohere embed + command-r-plus, ChromaDB, pdfplumber, LangChain, and Streamlit.",stack:["Cohere","ChromaDB","LangChain","Streamlit"],highlight:"End-to-end RAG pipeline",accent:"secondary"}],js=["React","Node.js","FastAPI","Python","XGBoost","TensorFlow.js","Three.js","MediaPipe","OpenCV","ESP32","MongoDB","PostgreSQL","ChromaDB","LangChain","Cohere","Gemini API","Unity","C++","Docker"],od=[{label:"Frontend",items:["React","Vite","Tailwind","Three.js","HTML/CSS"]},{label:"Backend",items:["Node.js","Express","FastAPI","Flask"]},{label:"AI / ML",items:["Python","XGBoost","RandomForest","TensorFlow.js","MediaPipe","OpenCV","LangChain","Cohere","Gemini API","AIF360"]},{label:"Databases",items:["MongoDB","PostgreSQL","ChromaDB","SQLAlchemy"]},{label:"Hardware / Embedded",items:["ESP32","BLE","GSM","I2C","Arduino"]},{label:"Tools",items:["Git","Google Colab","Unity","Cannon.js","Docker"]}],ld=[{year:"2024",title:"Google Solution Challenge",desc:"Built FairLens — an AI bias detection platform — under a brutal 4-day deadline.",kind:"Competition",accent:"primary"},{year:"2024",title:"Planetary Rover Hackathon",desc:"Designed ARTEMIS: ResNet-50 terrain classification + PPO reinforcement learning + sensor fusion.",kind:"Competition",accent:"secondary"},{year:"2024 — Ongoing",title:"Co-Founder · Near By",desc:"Co-founding Near By — a hyperlocal delivery & commerce platform. Owning product, architecture, and the full-stack build from zero to launch.",kind:"Founding",accent:"primary"},{year:"Ongoing",title:"Software Engineering Intern · GreenNetSpark",desc:"Interning at GreenNetSpark, a fast-moving startup. Shipping production features across the stack and learning how real products scale beyond the demo.",kind:"Internship",accent:"secondary"},{year:"Ongoing",title:"Freelance Web Developer",desc:"Building production sites for coaching centres and academies across Bengaluru and Mysore.",kind:"Freelance",accent:"secondary"},{year:"Now",title:"Founder · Alma EdTech LMS",desc:"Pitching an AI-powered LMS to academy operators — building, selling, iterating.",kind:"Founding",accent:"primary"}];function cd(){return o.jsx(sd,{brand:he.brand,navLinks:he.navLinks,navCta:he.navCta,navStatus:he.navStatus,name:he.name,intro:he.intro,socialLinks:he.socialLinks,bookCard:he.bookCard,books:rd,letter:id,portrait:ad})}function X({children:e,delay:t=0,className:n="",as:s="div"}){const a=f.useRef(null);f.useEffect(()=>{const i=a.current;if(!i)return;const l=new IntersectionObserver(d=>{d.forEach(u=>{u.isIntersecting&&(u.target.classList.add("in"),l.unobserve(u.target))})},{threshold:.12});return l.observe(i),()=>l.disconnect()},[]);const r=s;return o.jsx(r,{ref:a,className:`reveal ${n}`,style:{transitionDelay:`${t}ms`},children:e})}const dd=[{v:"10+",l:"Projects Built"},{v:"4",l:"Domains · Web · AI · Embedded · Sim"},{v:"GSC",l:"Google Solution Challenge"},{v:"1",l:"Mission · Build what matters"}];function ud(){return o.jsxs("section",{id:"about",className:"relative py-24 md:py-32 border-t border-border/50 overflow-hidden",children:[o.jsxs("div",{className:"max-w-7xl mx-auto px-6 md:px-10",children:[o.jsx(X,{children:o.jsxs("div",{className:"font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 md:mb-12 flex items-center gap-3",children:[o.jsx("span",{children:"01"}),o.jsx("span",{className:"w-12 h-px bg-primary"}),"About"]})}),o.jsxs("div",{className:"grid lg:grid-cols-12 gap-10 md:gap-12 items-start",children:[o.jsxs(X,{className:"lg:col-span-7",children:[o.jsxs("h2",{className:"font-display font-bold text-3xl md:text-6xl leading-[1.1] tracking-tight",children:["I'm a CS student who doesn't ",o.jsx("span",{className:"text-outline",children:"wait"})," for permission to build."]}),o.jsxs("p",{className:"mt-6 md:mt-8 text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed",children:["I orchestrate complex systems — blending ML models, full-stack apps, and hardware circuits into things that ",o.jsx("span",{className:"text-primary",children:"actually work"}),". Currently studying Computer Science Engineering at Dr. Ambedkar Institute of Technology, Bengaluru."]})]}),o.jsx("div",{className:"lg:col-span-5 grid grid-cols-2 gap-3",children:dd.map((e,t)=>o.jsx(X,{delay:t*80,children:o.jsxs("div",{className:"border border-border bg-card/40 p-5 md:p-6 h-full hover:border-primary transition-colors group",children:[o.jsx("div",{className:"font-display font-bold text-3xl md:text-4xl text-primary group-hover:scale-110 transition-transform origin-left",children:e.v}),o.jsx("div",{className:"mt-2 md:mt-3 font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground leading-relaxed",children:e.l})]})},e.l))})]})]}),o.jsx("div",{className:"mt-20 md:mt-24 relative overflow-hidden border-y border-border py-4 md:py-6 bg-ink/40",children:o.jsx("div",{className:"flex animate-marquee whitespace-nowrap",children:[...js,...js].map((e,t)=>o.jsxs("span",{className:"mx-4 md:mx-8 font-display text-2xl md:text-5xl font-bold text-foreground/30 hover:text-primary transition-colors",children:[e," ",o.jsx("span",{className:"text-primary mx-2",children:"✦"})]},t))})})]})}function hd(){const[e,t]=f.useState(!1),n=e?It:It.slice(0,4);return o.jsx("section",{id:"work",className:"relative py-32 border-t border-border/50",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-6 md:px-10",children:[o.jsx(X,{children:o.jsxs("div",{className:"font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3",children:[o.jsx("span",{children:"02"}),o.jsx("span",{className:"w-12 h-px bg-primary"}),"Selected Work"]})}),o.jsx(X,{delay:80,children:o.jsxs("h2",{className:"font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl",children:["Projects that span ",o.jsx("span",{className:"text-outline-primary",children:"software"}),","," ",o.jsx("span",{className:"text-primary",children:"AI"}),", and silicon."]})}),o.jsx("div",{className:"mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:n.map((s,a)=>{const r=s.accent==="primary";return o.jsx(X,{delay:a%3*80,children:o.jsxs("article",{"data-cursor-hover":!0,className:"group relative border border-border bg-card/40 p-7 h-full flex flex-col hover:-translate-y-2 transition-all duration-500 hover:border-primary/60 hover:bg-card/70",style:{boxShadow:"none"},children:[o.jsx("div",{className:"absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",style:{background:r?"radial-gradient(circle at 50% 0%, oklch(0.68 0.20 40 / 0.25), transparent 70%)":"radial-gradient(circle at 50% 0%, oklch(0.55 0.22 260 / 0.25), transparent 70%)"}}),o.jsxs("div",{className:"relative flex items-start justify-between gap-3",children:[o.jsx("span",{className:`font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border ${r?"border-primary/40 text-primary bg-primary/10":"border-secondary/40 text-secondary bg-secondary/10"}`,children:s.tag}),o.jsxs("span",{className:"font-mono text-xs text-muted-foreground",children:["/ ",String(s.id).padStart(2,"0")]})]}),o.jsx("h3",{className:"relative mt-6 font-display font-bold text-2xl leading-tight tracking-tight",children:s.title}),o.jsx("p",{className:"relative mt-4 text-sm text-foreground/70 leading-relaxed flex-1",children:s.desc}),o.jsx("div",{className:"relative mt-5 flex flex-wrap gap-2",children:s.stack.map(i=>o.jsx("span",{className:"font-mono text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-1",children:i},i))}),o.jsxs("div",{className:"relative mt-6 pt-5 border-t border-border/60 flex items-center justify-between gap-3",children:[o.jsxs("p",{className:"font-mono text-[10px] uppercase tracking-widest text-foreground/60 leading-snug",children:["✦ ",s.highlight]}),s.link&&o.jsx("a",{href:s.link,target:"_blank",rel:"noreferrer",className:"font-mono text-[10px] uppercase tracking-widest text-primary hover:underline whitespace-nowrap",children:"Live →"})]})]})},s.id)})}),o.jsx("div",{className:"mt-12 flex justify-center",children:o.jsx("button",{onClick:()=>t(s=>!s),className:"font-mono uppercase text-xs tracking-widest border border-foreground/30 px-8 py-4 hover:border-primary hover:text-primary transition-colors",children:e?"← Show Less":`Show All ${It.length} Projects →`})})]})})}function pd(){return o.jsx("section",{id:"stack",className:"relative py-32 border-t border-border/50",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-6 md:px-10",children:[o.jsx(X,{children:o.jsxs("div",{className:"font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3",children:[o.jsx("span",{children:"03"}),o.jsx("span",{className:"w-12 h-px bg-primary"}),"Stack & Skills"]})}),o.jsx(X,{delay:80,children:o.jsxs("h2",{className:"font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl",children:["The toolkit. ",o.jsx("span",{className:"text-outline",children:"End to end."})]})}),o.jsx("div",{className:"mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5",children:od.map((e,t)=>o.jsx(X,{delay:t%3*60,children:o.jsxs("div",{className:"border border-border bg-card/40 p-6 h-full hover:border-primary/60 transition-colors group",children:[o.jsxs("div",{className:"flex items-center justify-between mb-5",children:[o.jsx("h3",{className:"font-display font-bold text-xl",children:e.label}),o.jsxs("span",{className:"font-mono text-xs text-primary",children:["0",t+1]})]}),o.jsx("ul",{className:"flex flex-wrap gap-2",children:e.items.map(n=>o.jsx("li",{className:"font-mono text-xs text-foreground/80 border border-border px-3 py-1.5 group-hover:border-primary/30 transition-colors",children:n},n))})]})},e.label))})]})})}function fd(){return o.jsx("section",{id:"timeline",className:"relative py-32 border-t border-border/50",children:o.jsxs("div",{className:"max-w-7xl mx-auto px-6 md:px-10",children:[o.jsx(X,{children:o.jsxs("div",{className:"font-mono text-xs uppercase tracking-[0.3em] text-primary mb-6 flex items-center gap-3",children:[o.jsx("span",{children:"04"}),o.jsx("span",{className:"w-12 h-px bg-primary"}),"Journey"]})}),o.jsx(X,{delay:80,children:o.jsxs("h2",{className:"font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl",children:["Highlights from the ",o.jsx("span",{className:"text-primary",children:"build"})," log."]})}),o.jsxs("div",{className:"mt-16 md:mt-20 relative",children:[o.jsx("div",{className:"absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2"}),o.jsx("div",{className:"space-y-10 md:space-y-12",children:ld.map((e,t)=>{const n=e.accent==="primary",s=n?"bg-primary":"bg-secondary",a=n?"text-primary":"text-secondary";return o.jsx(X,{delay:t*100,children:o.jsxs("div",{className:"relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center",children:[o.jsx("div",{className:`absolute left-2 md:left-1/2 w-2.5 h-2.5 rounded-full ${s} md:-translate-x-1/2 ring-4 ring-background z-10`}),o.jsxs("div",{className:`${t%2===0?"md:text-right md:pr-12":"md:col-start-2 md:pl-12"}`,children:[o.jsxs("div",{className:`flex items-center gap-3 mb-2 ${t%2===0?"md:justify-end":""}`,children:[o.jsx("span",{className:`font-mono text-[10px] md:text-xs uppercase tracking-widest ${a}`,children:e.year}),o.jsx("span",{className:`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border ${n?"border-primary/40 text-primary bg-primary/10":"border-secondary/40 text-secondary bg-secondary/10"}`,children:e.kind})]}),o.jsx("h3",{className:"font-display font-bold text-xl md:text-2xl mb-2 leading-tight",children:e.title}),o.jsx("p",{className:"text-sm md:text-base text-foreground/70 leading-relaxed",children:e.desc})]})]})},t)})})]})]})})}function md(){const[e,t]=f.useState(!1),n=s=>{s.preventDefault();const a=s.currentTarget,r=new FormData(a),i=encodeURIComponent(`Portfolio enquiry — ${r.get("name")}`),l=encodeURIComponent(`${r.get("message")}

— ${r.get("name")} (${r.get("email")})`);window.location.href=`mailto:yeshwanth9750@gmail.com?subject=${i}&body=${l}`,t(!0)};return o.jsxs("section",{id:"contact",className:"relative py-32 border-t border-border/50 overflow-hidden noise",children:[o.jsx("div",{className:"absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl"}),o.jsxs("div",{className:"max-w-7xl mx-auto px-6 md:px-10 relative",children:[o.jsx(X,{children:o.jsxs("div",{className:"font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-3",children:[o.jsx("span",{children:"05"}),o.jsx("span",{className:"w-12 h-px bg-primary"}),"Contact"]})}),o.jsxs("div",{className:"grid lg:grid-cols-12 gap-12 items-start",children:[o.jsxs(X,{className:"lg:col-span-7",children:[o.jsxs("h2",{className:"font-display font-extrabold text-6xl md:text-8xl leading-[0.9] tracking-tight",children:["Let's build ",o.jsx("span",{className:"text-outline-primary",children:"something."})]}),o.jsx("p",{className:"mt-8 text-xl text-foreground/70 max-w-xl leading-relaxed",children:"Open to internships, freelance projects, and ambitious collaborations. If you're working on something that matters — let's talk."}),o.jsxs("a",{href:"mailto:yeshwanth9750@gmail.com",className:"mt-10 inline-flex items-center gap-4 bg-primary text-primary-foreground font-display font-bold text-lg md:text-2xl px-8 py-6 hover:bg-primary/90 transition-all hover:-translate-y-1 group",children:["yeshwanth9750@gmail.com",o.jsx("span",{className:"transition-transform group-hover:translate-x-2",children:"→"})]}),o.jsxs("div",{className:"mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest",children:[o.jsx("a",{href:"https://github.com/The-Yesh21",target:"_blank",rel:"noreferrer",className:"border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors",children:"GitHub ↗"}),o.jsx("a",{href:"https://www.linkedin.com/in/the-yesh21",target:"_blank",rel:"noreferrer",className:"border-b border-foreground/30 pb-1 hover:border-primary hover:text-primary transition-colors",children:"LinkedIn ↗"}),o.jsx("span",{className:"text-muted-foreground",children:"Bengaluru, India"})]})]}),o.jsx(X,{className:"lg:col-span-5",delay:120,children:o.jsxs("form",{onSubmit:n,className:"border border-border bg-card/50 p-8 space-y-5",children:[o.jsx("div",{className:"font-mono text-[10px] uppercase tracking-widest text-primary mb-2",children:"/ Quick message"}),["name","email"].map(s=>o.jsxs("div",{children:[o.jsx("label",{className:"block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2",children:s}),o.jsx("input",{name:s,required:!0,type:s==="email"?"email":"text",className:"w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground transition-colors"})]},s)),o.jsxs("div",{children:[o.jsx("label",{className:"block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2",children:"Message"}),o.jsx("textarea",{name:"message",required:!0,rows:4,className:"w-full bg-transparent border-b border-border focus:border-primary outline-none py-2 font-body text-foreground resize-none transition-colors"})]}),o.jsx("button",{type:"submit",className:"w-full bg-primary text-primary-foreground font-mono uppercase text-xs tracking-widest py-4 hover:bg-primary/90 transition-colors",children:e?"✓ Opening mail…":"Send Message →"})]})})]}),o.jsxs("footer",{className:"mt-32 pt-8 border-t border-border flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-muted-foreground",children:[o.jsxs("div",{children:["© ",new Date().getFullYear()," Yeshwanth V — Built from scratch in Bengaluru."]}),o.jsx("div",{children:"Engineered with ✦ React · Tailwind · Caffeine"})]})]})]})}function xd(){return o.jsxs(o.Fragment,{children:[o.jsx(hr,{}),o.jsxs("main",{children:[o.jsx(cd,{}),o.jsx(ud,{}),o.jsx(hd,{}),o.jsx(pd,{}),o.jsx(fd,{}),o.jsx(md,{})]})]})}export{xd as component};
