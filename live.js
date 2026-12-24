/* ================= the opening: the approved picture itself, alive =================
   units: 1080 wide, 1420 tall. Three layers: body and the open computer are the approved picture itself,
   the head is one of 58 drawn poses, chosen by where he looks. */
(()=>{
const $=q=>document.querySelector(q),host=$('#live'),cv=$('#live canvas'),intro=$('#intro'),hl=$('#live .hl'),scr=$('#scr'),root=document.documentElement;
if(!host||!window.LV)return;
const PHN=matchMedia('(pointer:coarse)').matches,opt={alpha:true,antialias:!PHN,depth:true,premultipliedAlpha:true,powerPreference:'high-performance'},g=cv.getContext('webgl2',opt)||cv.getContext('webgl',opt),G2=!!(g&&g.generateMipmap&&window.WebGL2RenderingContext&&g instanceof WebGL2RenderingContext);
if(!g){host.remove();intro.remove();return}
root.classList.add('lv');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const LUM='.r',
VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
FS=`precision highp float;uniform sampler2D m2;uniform vec2 res,C;uniform float S;uniform vec3 bi0,bi1,bg;
vec2 wal(vec2 p){return texture2D(m2,(p+vec2(160.,40.))/vec2(1400.,1460.)).rg;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec3 P=vec3((px-res*.5)/S+C,1.);vec2 b=vec2(dot(bi0,P),dot(bi1,P)),v=px/res-vec2(.42,.34);vec3 c=bg*(1.075-.23*dot(v,v));
 c*=1.-vec3(.25,.27,.30)*wal(b-vec2(24.,29.)).r*.62;c*=1.-vec3(.20,.22,.25)*wal(b-vec2(58.,72.)).g*.9;gl_FragColor=vec4(c,1.);}`,
/* chest and shoulders lean, the forearms hold the computer: between them the sleeves give */
BV=`attribute vec2 a;uniform vec2 res,C;uniform float S,part;uniform vec3 t0,t1,b0,b1;varying vec2 o;
vec2 M(vec3 x,vec3 y,vec2 p){vec3 q=vec3(p,1.);return vec2(dot(x,q),dot(y,q));}
void main(){o=a;vec2 P=mix(M(t0,t1,a),M(b0,b1,a),part>.5?1.:smoothstep(790.,1118.,a.y));vec2 s=(P-C)*S/(res*.5);gl_Position=vec4(s.x,-s.y,0.,1.);}`,
BF=`precision highp float;uniform sampler2D at,aa;uniform float part,fog;uniform vec3 glc;varying vec2 o;
void main(){vec2 p=vec2(o.x,o.y-79.)*1.7185,q=part<.5?p-vec2(0.,840.):p-vec2(440.,1132.)+vec2(0.,1464.);
 if(part>.5&&(p.x<441.||p.x>1419.||p.y<1133.||p.y>1821.))discard;vec2 u=(q+.0)/vec2(1856.,2454.);
 vec3 c=texture2D(at,u).rgb;float al=texture2D(aa,u).r;
 if(part>.5){vec2 e=min(o-vec2(275.4,768.2),vec2(805.2,1104.1)-o);float k=clamp(min(e.x,e.y)*1.4+.5,0.,1.);vec2 g=(o-vec2(275.4,768.2))/vec2(529.8,335.9);vec3 G=mix(glc*(1.022-.045*g.y-.012*g.x),glc,fog);c=mix(c,G,k);al=max(al,k);}
 if(al<.004)discard;gl_FragColor=vec4(c,al);}`,
HV=`attribute vec2 a;uniform vec2 res,C;uniform float S,lean,sub,nod;uniform vec3 m0,m1_;varying vec2 o;
void main(){o=a;vec2 p=vec2(352.,150.)+a*vec2(384.,576.);float up=smoothstep(716.,600.,p.y);p.x+=lean*up+sub*smoothstep(690.,560.,p.y);p.y+=nod*up;vec3 q=vec3(p,1.);vec2 t=vec2(dot(m0,q),dot(m1_,q));t=(t-C)*S/(res*.5);gl_Position=vec4(t.x,-t.y,0.,1.);}`,
HF=`precision highp float;uniform sampler2D at,aa,hs,ha;uniform vec2 cell;uniform float rest;varying vec2 o;
void main(){vec3 c;float al;if(rest>.5){vec2 u=(vec2(1000.,1464.)+clamp(o*vec2(659.9,989.9),vec2(4.),vec2(656.,986.)))/vec2(1856.,2454.);c=texture2D(at,u).rgb;al=texture2D(aa,u).r;}
 else{vec2 u=(cell+clamp(o,vec2(.004,.003),vec2(.996,.997)))/vec2(10.,6.);c=texture2D(hs,u).rgb;al=texture2D(ha,u).r;}
 if(al<.004)discard;gl_FragColor=vec4(c,al);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};const prog_=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u,a:n=>g.getAttribLocation(p,n)}};
const A=prog_(VS,FS),D=prog_(BV,BF),B=prog_(HV,HF),grid=g.createBuffer(),quad=g.createBuffer(),vb=g.createBuffer();let nT=0,nR=0,nH=0;
{const v=[],cell=(x,y,s)=>v.push(x,y,x+s,y,x,y+s,x+s,y,x+s,y+s,x,y+s);for(let y=570;y<1420;y+=17)for(let x=0;x<1080;x+=20)v.push(x,y,x+20,y,x,y+17,x+20,y,x+20,y+17,x,y+17);nT=v.length/2;v.push(250,730,830,730,250,1140,830,730,830,1140,250,1140);nR=6;g.bindBuffer(g.ARRAY_BUFFER,grid);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);
 const h=[];for(let y=0;y<24;y++)for(let x=0;x<2;x++){const a=x/2,b=y/24,c=(x+1)/2,d=(y+1)/24;h.push(a,b,c,b,a,d,c,b,c,d,a,d)}nH=h.length/2;g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(h),g.STATIC_DRAW)}
g.bindBuffer(g.ARRAY_BUFFER,quad);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
const SM=LV.s&&(g.getParameter(g.MAX_TEXTURE_SIZE)<4000||Math.min(screen.width,screen.height,innerWidth)<700);
const tex=(k,u,n)=>new Promise(ok=>{const im=new Image;im.onload=()=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const one=k==='aa'||k==='ha';if(one&&G2)g.texImage2D(g.TEXTURE_2D,0,g.R8,g.RED,g.UNSIGNED_BYTE,im);else if(one)g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,im);else g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);for(const q of[A,D,B])if(q.u[u]){g.useProgram(q.p);g.uniform1i(q.u[u],n)}if(G2&&(k==='at'||k==='aa')){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const af=g.getExtension('EXT_texture_filter_anisotropic');if(af)g.texParameterf(g.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4)}ok()};im.src=SM&&LV.s[k]||LV[k];if(im.decode)im.decode().catch(()=>{})});
/* words on the glass: each one waits in grey and darkens as you scroll */
const words=[...scr.querySelectorAll('p')].flatMap(p=>{const o=[];const w=(n,cls)=>{for(const c of[...n.childNodes]){if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const s=document.createElement('span');s.textContent=t;f.append(s);o.push(s)});c.replaceWith(f)}else if(c.tagName==='IMG'||c.className==='pl')o.push(c);else w(c)}};w(p);return o});
/* the turn is small on purpose: everything in view is still his own picture; the eyes do the rest */
/* watches the real frame rate and lowers the drawing resolution only on devices that need it */
const gov=window.gov={q:1,lv:0,med:0};{const L=[1,.8,.64,.5];let a=[],l=0,was=0,lock=false,arm=0;const f=n=>{if(lock)return;requestAnimationFrame(f);const d=n-l;l=n;if(document.hidden||!live.go||d>150){a.length=0;arm=n+700;return}if(n<arm)return;a.push(d);if(a.length<50)return;a.sort((x,y)=>x-y);const m=gov.med=a[30];a=[];
 if(was&&m>was*.92){lock=true;gov.lv=Math.max(0,gov.lv-1);gov.q=L[gov.lv];return}was=0;if(m>20.5&&gov.lv<3){was=m;gov.q=L[++gov.lv];arm=n+400}};requestAnimationFrame(f)}
let fit=1.3,ho='',W=0,H=0,gq=1,dpr=1,s0=1,s1=1,C0=[0,0],C1=[540.3,936.2],port=false;
function size(){W=host.clientWidth;H=host.clientHeight;dpr=Math.min(devicePixelRatio||1,PHN?1.75:2,Math.sqrt(6e6/(W*H||1)))*gov.q;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);port=W/H<.95;
 s0=port?Math.min(W/1046,Math.max(.14,(H-hl.offsetTop-hl.offsetHeight-14)/1262)):H/1330;s1=Math.max(W/508,H/320);
 /* beside the words when there is no room for him in the middle */
 let mv=0;if(!port){const R=hl.offsetLeft+hl.offsetWidth+W*.012;mv=clamp(R-(W/2-478*s0),0,Math.max(0,W/2-486*s0))}C0=[540-mv/s0,1395-H/2/s0];
 /* the page waits on the screen, as large as the screen lets it */
 let a=1e9,b=0,c=1e9,d=0;const t0=scr.style.transform;scr.style.transform='none';for(const q of scr.querySelectorAll('p')){const e=q.getBoundingClientRect();a=Math.min(a,e.left);b=Math.max(b,e.right);c=Math.min(c,e.top);d=Math.max(d,e.bottom)}scr.style.transform=t0;fit=clamp(Math.min(529*.9/(b-a||1),335*.86/(d-c||1))*s1,.6,2.6)}
addEventListener('resize',size);size();if(document.fonts)Promise.all(['50px Pacifico','43px "Instrument Serif"','italic 43px "Instrument Serif"'].map(f=>document.fonts.load(f))).then(size,()=>{});
let mx=0,my=0,seen=false,still=9,ps=0,t=0,gx=0,gy=0,hx=0,hy=0,yw=0,pt=0,wx=0,wy=0,wt=1,grv=0,bl=0,nb=1.6,sm=0,br=0,b2=0,mood=0,mt=3,wave=0,test=false,on=true;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;seen=true;still=0},{passive:true});
document.addEventListener('pointerleave',()=>{still=9});
addEventListener('pointerdown',e=>{if(on&&ps<.03&&!e.target.closest('a,button')){sm=1.6;br=7;nb=0}},{passive:true});
/* every visit starts on the hero: a remembered scroll position is undone until the visitor moves by hand */
try{history.scrollRestoration='manual'}catch(e){}let hand=!!location.hash||!!window.BACK;for(const n of['wheel','touchstart','pointerdown','keydown','click'])addEventListener(n,()=>{hand=true},{passive:true,capture:true});
const top0=()=>{if(!hand&&!test&&scrollY>0)scrollTo({top:0,behavior:'instant'})};let tn=0;const tm=setInterval(()=>{top0();if(hand||++tn>40)clearInterval(tm)},100);addEventListener('load',top0);
const prog=()=>{if(window.phA!==undefined)return clamp(phA+1);const r=intro.getBoundingClientRect();return r.height>50?clamp(-r.top/r.height):0};
const inv=(a,b,c,d,e,f)=>{const D=a*d-b*c;return[[d/D,-c/D,(c*f-d*e)/D],[-b/D,a/D,(b*e-a*f)/D]]};
/* rotate by r round (ox,oy), then move */
const rt=(r,ox,oy,x,y)=>{const c=Math.cos(r),s=Math.sin(r);return[c,s,-s,c,ox-c*ox+s*oy+x,oy-s*ox-c*oy+y]};
const mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
function step(dt,p){t+=dt;still+=dt;const k=s=>calm?1:1-Math.exp(-dt*s);if(window.snapL){window.snapL=false;ps=p}else ps+=(p-ps)*k(11);
 const z=ss(.02,.35,ps),dance=calm?0:1-ss(0,.45,z);
 /* camera */
 const e=ss(0,1,z)*.35+z*.65,s=Math.exp(mix(Math.log(s0),Math.log(s1),e)),q=(1/s-1/s1)/(1/s0-1/s1),C=[mix(C1[0],C0[0],q),mix(C1[1],C0[1],q)];
 /* look: eyes first, head after them. Left alone he glances around */
 wt-=dt;if(wt<0){wt=1+Math.random()*2.2;const r=Math.random();wx=r<.6?0:(Math.random()*2-1)*.42;wy=r<.6?0:(Math.random()-.4)*.3}
 const use=seen&&!calm?1-ss(3,3.8,still):0,fx=((540-C[0])*s*2/W),fy=((420-C[1])*s*2/H),dn=ss(.02,.3,z);let tx=clamp((mx-fx)*W/H*.95,-1.2,1.2)*use+(calm?0:wx*(1-use)),ty=clamp((my-fy)*1.1,-1.1,1.1)*use+(calm?0:wy*(1-use));tx=mix(tx,0,dn);ty=mix(ty,.8,dn);
 gx+=(clamp(tx,-1,1)-gx)*k(19);gy+=(clamp(ty,-1,1)-gy)*k(19);hx+=(clamp(tx,-1,1)-hx)*k(5.5);hy+=(clamp(ty,-1,1)-hy)*k(5.5);yw+=(hx-yw)*k(12);pt+=(hy-pt)*k(12);
 nb-=dt;if(nb<0){bl=1;nb=Math.random()<.16?.3:2+Math.random()*3.2}bl=Math.max(0,bl-dt*5.6);const lid=calm?0:Math.pow(Math.sin(Math.PI*clamp(bl)),.7);
 mt-=dt;if(mt<0){mood=mood?0:1;mt=mood?1.1+Math.random():3+Math.random()*3.5}sm=Math.max(0,sm-dt);b2+=(((sm>0?1:0)*7+mood*3.2*(1-(sm>0?1:0)))-b2)*k(10);
 /* the dance, timed on the reference: hips go one way, the head tips the other way with two small lifts on each side,
    the tablet follows late. When the pointer moves the body calms down and only the head turns */
 grv+=((calm||!live.go&&!test?0:mix(1,.16,seen?1-ss(1.1,2.2,still):0))-grv)*k(still<.2?5:2);const G=grv*dance*(.86+.14*Math.sin(t*.7)),w=t*2*Math.PI/1.12,go=Math.cos(w),gl=Math.cos(w-.42),gh=Math.cos(w-.2);
 /* chest leans from the middle: hips go one way, shoulders the other, one shoulder up and one down. Head tips further than the chest */
 const tr=gl*.0205*G+yw*.006*dance,B_=rt(go*.006*G,540,1130,go*9*G+yw*3*dance,(1-Math.cos(2*w))*1.1*G),M=rt(tr,540,1520,gl*4*G+yw*4*dance,Math.sin(t*1.7)*1.2*dance);
 const N=mul(M,rt(-Math.cos(w+.12)*.056*G-gl*.0205*G+yw*.012*dance,540,700,0,0)),lean=(gh*11*G+yw*3*dance);
 /* which of the drawn poses: 0 far left, 26 straight at you, 52 far right */
 let po=26+yw*26,ci=Math.round(po);if(Math.abs(po-26)<.75)ci=26;ci=clamp(ci,0,52);const sub=ci===26||ci<1||ci>51?0:clamp(po-ci,-.5,.5)*(ci>26&&ci<31?0:3.6);let rest=ci===26?1:0;if(lid>.12&&Math.abs(ci-26)<2){ci=53+Math.min(4,Math.floor((lid-.12)/.88*5));rest=0}live.cell=ci;
 const im=inv(...M),off=()=>{for(let i=0;i<3;i++)g.disableVertexAttribArray(i)};let u=A.u;
 g.viewport(0,0,cv.width,cv.height);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.useProgram(A.p);off();g.bindBuffer(g.ARRAY_BUFFER,quad);let l=A.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const cam=u=>{g.uniform2f(u.res,cv.width,cv.height);g.uniform2f(u.C,...C);g.uniform1f(u.S,s*dpr)},m3=(u,a,b,m)=>{g.uniform3f(u[a],m[0],m[2],m[4]);g.uniform3f(u[b],m[1],m[3],m[5])};
 cam(u);g.uniform3f(u.bi0,...im[0]);g.uniform3f(u.bi1,...im[1]);g.uniform3f(u.bg,.812,.776,.710);g.drawArrays(g.TRIANGLES,0,3);
 g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);
 const lay=(part,a,n)=>{off();u=D.u;g.useProgram(D.p);g.bindBuffer(g.ARRAY_BUFFER,grid);l=D.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);cam(u);m3(u,'t0','t1',M);m3(u,'b0','b1',B_);g.uniform3f(u.glc,.9255,.898,.847);g.uniform1f(u.fog,ss(.7,1,z));g.uniform1f(u.part,part);g.drawArrays(g.TRIANGLES,a,n)};
 lay(0,0,nT);
 if((C[1]-760)*s<H/2){off();u=B.u;g.useProgram(B.p);g.bindBuffer(g.ARRAY_BUFFER,vb);l=B.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);cam(u);m3(u,'m0','m1_',N);g.uniform1f(u.lean,lean);g.uniform1f(u.sub,sub);g.uniform1f(u.nod,pt*5*dance);g.uniform2f(u.cell,ci%10,Math.floor(ci/10));g.uniform1f(u.rest,rest);g.drawArrays(g.TRIANGLES,0,nH)}
 lay(1,nT,nR);
 const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
 /* the page on the glass sticks to the tablet, then becomes the page itself */
 const[gxp,gyp]=ap(B_,C1[0],C1[1]),K=s/s1*mix(fit,1,ss(0,.8,z));scr.style.transform=`translate(${(gxp-C[0])*s}px,${(gyp-C[1])*s}px) rotate(${Math.atan2(B_[1],B_[0])}rad) scale(${K})`;
 const rd=ss(0,1,clamp((ps-.36)/.38)),n=words.length,wu=mix(2.4,n+3,clamp((ps-.35)/.39));words.forEach((o,i)=>{const v=clamp((wu-i)/3);if(o._v!==v){o._v=v;if(o.className==='ic'){o.style.opacity=v;o.style.transform=`scale(${v<1?mix(.3,1,v)+.22*Math.sin(v*Math.PI):1}) rotate(${(1-v)*-24}deg)`}else o.style.opacity=mix(o.className==='me'?.55:.17,1,v)}});
 const out=ss(.84,.985,ps);scr.style.opacity=1-ss(.765,.84,ps);host.style.opacity=1-out;host.style.visibility=out>=1?'hidden':'visible';hl.style.opacity=1-ss(.015,.09,ps);hl.style.visibility=ps>.09?'hidden':'visible';
 on=out<1;live.solid=out<=0;live.p=ps;live.tone=z>.8?'#ece5d8':'#cfc6b5';{const h=(1-ss(.86,.985,ps)).toFixed(3);if(h!==ho){ho=h;root.style.setProperty('--ho',h)}}}
const live=window.live={solid:true,p:0,ready:null,go:false};let t9=performance.now();
live.ready=Promise.all([tex('at','at',0),tex('aa','aa',1),tex('hs','hs',2),tex('ha','ha',3),tex('m2','m2',4)]).then(()=>{let shown=0;let l=performance.now();ps=prog();const f=n=>{requestAnimationFrame(f);if(test||document.hidden||host.clientHeight<50){l=n;return}if(host.clientWidth!==W||host.clientHeight!==H||gq!==gov.q){gq=gov.q;size()}if(!live.go&&n-t9>9000)live.go=true;const p=prog();if(p>=1&&!on)window.snapL=false;if(p>=1&&!on){l=n;return}const dt=Math.min(.04,(n-l)/1000);l=n;step(dt,p);if(shown<3&&++shown===2)host.classList.add('in')};requestAnimationFrame(f)});
window.__live=(p,sec=1,x=0,y=0,o={})=>{test=true;host.classList.add('in');mx=x;my=y;seen=true;ps=p;nb=99;for(let n=0;n<sec*30;n++){still=o.idle?9:0;if(o.t!==undefined)t=o.t;if(o.bl!==undefined)bl=o.bl;if(o.sm)sm=1;step(1/30,p)}};
})();
