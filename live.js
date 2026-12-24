/* ================= the opening: the approved picture itself, alive =================
   units: 1080 wide, 1420 tall. Three layers: body and the open computer are the approved picture itself,
   the head melts between 49 drawn poses. The groove and the nods are movements recorded from a generated scene. */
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
/* every point brings its own place: the recorded movement is worked out before drawing */
BV=`attribute vec4 a;uniform vec2 res,C;uniform float S;varying vec2 o;
void main(){o=a.xy;vec2 s=(a.zw-C)*S/(res*.5);gl_Position=vec4(s.x,-s.y,0.,1.);}`,
BF=`precision highp float;uniform sampler2D at,aa;uniform float part,fog;uniform vec3 glc;varying vec2 o;
void main(){vec2 p=vec2(o.x,o.y-79.)*1.7185,q=part<.5?p-vec2(0.,840.):p-vec2(440.,1132.)+vec2(0.,1464.);
 if(part>.5&&(p.x<441.||p.x>1419.||p.y<1133.||p.y>1821.))discard;vec2 u=(q+.0)/vec2(1856.,2454.);
 vec3 c=texture2D(at,u).rgb;float al=texture2D(aa,u).r;
 if(part>.5){vec2 e=min(o-vec2(275.4,768.2),vec2(805.2,1104.1)-o);float k=clamp(min(e.x,e.y)*1.4+.5,0.,1.);vec2 g=(o-vec2(275.4,768.2))/vec2(529.8,335.9);vec3 G=mix(glc*(1.022-.045*g.y-.012*g.x),glc,fog);c=mix(c,G,k);al=max(al,k);}
 if(al<.004)discard;gl_FragColor=vec4(c,al);}`,
HV=`attribute vec4 a;uniform vec2 res,C;uniform float S;varying vec2 o;
void main(){o=a.xy;vec2 t=(a.zw-C)*S/(res*.5);gl_Position=vec4(t.x,-t.y,0.,1.);}`,
HF=`precision highp float;uniform sampler2D at,aa,hs,ha,em,fl,bk;uniform vec2 ca,cb;uniform float t,ra,rb,lid,mid;uniform vec4 e0,e1;varying vec2 o;
vec4 pose(vec2 c,float hi,vec2 q){vec2 k=clamp(q,vec2(.006,.004),vec2(.994,.996)),u=(c+k)/vec2(10.,5.);vec4 p=vec4(texture2D(hs,u).rgb,texture2D(ha,u).r);
 if(hi>0.){u=(vec2(1000.,1464.)+clamp(q*vec2(659.9,989.9),vec2(4.),vec2(656.,986.)))/vec2(1856.,2454.);p=mix(p,vec4(texture2D(at,u).rgb,texture2D(aa,u).r),hi);}return p;}
vec3 emap(vec2 c,vec2 q){float y=(q.y*576.-240.)/64.;if(y<.02||y>.98)return vec3(0.);return texture2D(em,vec2((c.x+clamp(q.x,.004,.996))/10.,(c.y+y)/5.)).rgb;}
vec3 shut(vec2 c,vec2 q,float k){float y=clamp((q.y*576.-240.)/64.,.01,.99);return texture2D(bk,vec2((c.x+clamp(q.x,.004,.996))/10.,(c.y+k+y)/10.)).rgb;}
/* one iris for both eyes and every pose, so his eyes never change colour */
vec3 iris(vec2 p,vec4 e,vec3 w,float h){vec2 n=(p-e.xy)/vec2(e.z,13.5);float d=length(n);vec3 c=texture2D(at,(vec2(1764.,1544.)+clamp(n,-1.05,1.05)*60.)/vec2(1856.,2454.)).rgb;
 c*=(.34+.66*smoothstep(-.02,.42,h))*mix(.62,1.,e.w);w*=1.-.13*exp(-max(d-1.,0.)*8.);w=mix(c,w,smoothstep(.94,1.05,d));
 vec2 g=p-e.xy-vec2(5.3,-4.3);g=vec2(g.x*.86+g.y*.5,g.y*.86-g.x*.5);g.y*=1.7;return mix(w,vec3(.95,.95,.95)*mix(.8,1.,e.w),(1.-smoothstep(1.2,2.9,length(g)))*.92);}
void main(){vec2 f=(texture2D(fl,(ca+clamp(o,vec2(.012,.008),vec2(.988,.992)))/vec2(10.,5.)).rg*255.-128.)/127.*8./vec2(384.,576.),qa=o-f*t,qb=o+f*(1.-t);
 vec4 A=pose(ca,ra,qa),B=pose(cb,rb,qb);float al=mix(A.a,B.a,t);if(al<.004)discard;vec3 c=mix(A.rgb*A.a,B.rgb*B.a,t)/al;
 vec3 m=mix(emap(ca,qa),emap(cb,qb),t);if(m.g>.2){vec2 p=o*vec2(384.,576.);vec4 e=p.x<mid?e0:e1;float h=m.g*2.2-.6;
  c=mix(c,iris(p,e,c,h),smoothstep(-.09,-.01,h)*(1.-smoothstep(.97,1.04,h)));
}
 /* closed eyes are real drawn ones: open, nearly shut, shut */
 if(lid>.01){vec3 n=mix(shut(ca,qa,0.),shut(cb,qb,0.),t),z=mix(shut(ca,qa,5.),shut(cb,qb,5.),t);float y=o.y*576.,w=smoothstep(242.,248.,y)*smoothstep(303.,298.,y);c=mix(c,mix(n,z,smoothstep(.5,.95,lid)),smoothstep(.04,.5,lid)*w);}
 gl_FragColor=vec4(c,al);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};const prog_=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u,a:n=>g.getAttribLocation(p,n)}};
const A=prog_(VS,FS),D=prog_(BV,BF),B=prog_(HV,HF),grid=g.createBuffer(),quad=g.createBuffer(),vb=g.createBuffer();
const MC=LV.mc,PO=LV.po,i8=b=>Int8Array.from(atob(b),c=>c.charCodeAt(0)),FB=i8(MC.B),nb_=MC.bx[2]*MC.by[2],nh_=MC.hx[2]*MC.hy[2];
/* two sheets of points, body and head, drawn as triangles */
const net=(nx,ny)=>{const v=[];for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const a=y*nx+x;v.push(a,a+1,a+nx,a+1,a+nx+1,a+nx)}return v},TB=net(MC.bx[2],MC.by[2]),TH=net(MC.hx[2],MC.hy[2]),VB=new Float32Array(TB.length*4+24),VH=new Float32Array(TH.length*4),QB=new Float32Array(nb_*2),QH=new Float32Array(nh_*2);
/* the head is one solid piece: shift, shift, tilt and a hair of nod (per 100 units) */
const HM=[0,0,0,0],solid=(F,n,t,k)=>{t*=24;if(t<=0||t>=n-1||!k)return;const i=Math.floor(t),f=t-i;for(let j=0;j<4;j++)HM[j]+=(F[i*4+j]+(F[i*4+4+j]-F[i*4+j])*f)*k};
/* adds a recorded movement at time t (seconds, 24 pictures a second) */
const play=(to,F,n,cnt,t,k)=>{t*=24;if(t<=0||t>=n-1||!k)return;const i=Math.floor(t),f=t-i,a=i*cnt*2,b=a+cnt*2;for(let j=0;j<cnt*2;j++)to[j]+=(F[a+j]+(F[b+j]-F[a+j])*f)*k};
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
const CY=12.6,AMP=.66;let was=null,clk=0,side=1,vy=0,vp=0,lb=9,Gw=0,mx=0,my=0,seen=false,still=9,ps=0,t=0,gx=0,gy=0,hx=0,hy=0,yw=0,pt=0,wx=0,wy=0,wt=1,grv=0,bl=0,nb=1.6,sm=0,br=0,b2=0,mood=0,mt=3,wave=0,test=false,on=true;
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
 const act=seen&&!calm&&still<1.5,use=act?1:0,dn=ss(.02,.3,z),HX=((540-C[0])*s+W/2),HY=((432-C[1])*s+H/2),dx=(mx+1)/2*W-HX,dy=(my+1)/2*H-HY,dd=Math.hypot(dx,dy,H*.24);
 if(act!==was){was=act;if(!act){clk=0;side=Math.random()<.5?-1:1}}clk+=dt;
 /* left alone: he grooves, then simply stands, breathes and takes one slow look to a side */
 const cy=clk%CY,gl0=calm?0:ss(7.2,8,cy)*(1-ss(10,10.9,cy))*side;if(cy<dt)side=-side;
 const gxT=mix(gl0*.42,dx/dd,use),gyT=mix(Math.abs(gl0)*-.05,dy/dd,use),edge=dx>0?dx/Math.max(60,W-HX):dx/Math.max(60,HX);
 const hxT=mix(mix(gl0*.26,clamp(.62*edge+.40*dx/dd,-1,1),use),0,dn),hyT=mix(mix(0,clamp(dy/dd*.85,-1,1),use),.9,dn);
 /* the head has weight: it starts soft, catches up and settles without a jump. The eyes are there first */
 const sp=(x,v,T,o)=>{const e=Math.exp(-o*dt),c=x-T,q=(v+o*c)*dt;return[T+(c+q)*e,(v-o*q)*e]};
 if(calm){yw=hxT;pt=hyT}else{const O=use?8.2:2.6;[yw,vy]=sp(yw,vy,hxT,O);[pt,vp]=sp(pt,vp,hyT,O)}
 gx+=(clamp(mix(gxT*1.35-yw*.34,0,dn),-1,1)-gx)*k(24);gy+=(clamp(mix(gyT*1.35-pt*.25,.9,dn),-1,1)-gy)*k(24);
 if(use&&Math.abs(hxT-yw)>.75&&nb<2&&bl<=0&&lb>1.6)nb=0;lb+=dt;
 nb-=dt;if(nb<0){bl=1;lb=0;nb=Math.random()<.12?.32:2.6+Math.random()*3.4}bl=Math.max(0,bl-dt*5.6);const lid=calm?0:Math.pow(Math.sin(Math.PI*clamp(bl)),.7);
 /* the recorded movement. It fades out softly as soon as the pointer moves and begins again from rest */
 Gw+=((use||calm||(!live.go&&!test)?0:1)-Gw)*k(use?6.5:3.2);const G=Gw*dance*(use?1:1),A1=AMP*G,br=Math.sin(t*1.55)*dance*(calm?0:1);
 QB.fill(0);HM.fill(0);const LM=[1,0,0,0,1,0];
 for(const t0 of[0,2.62]){const c=cy-t0;play(QB,FB,MC.nA,nb_,c,A1*MC.Bs);solid(MC.H,MC.nA,c,A1);const n=c*24;if(n>0&&n<MC.nA-1){const i=Math.floor(n),f=n-i,a=MC.L[i],b=MC.L[i+1];for(let q=0;q<6;q++)LM[q]+=(a[q]+(b[q]-a[q])*f)*A1}}
 /* he breathes, and looking up or down is the same recorded nod */
 {const [x0,xs,nx]=MC.bx,[y0,ys,ny]=MC.by;for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)QB[(y*nx+x)*2+1]-=br*1.5*ss(1080,760,y0+y*ys)}
 {const F=pt>0?MC.dn:MC.up,k_=Math.abs(pt)*dance*(pt>0?.72:1.1);for(let j=0;j<4;j++)HM[j]+=F[j]*k_;HM[1]-=br*1.5;HM[2]+=yw*.35*dance;
  /* below the chin the neck goes over into the movement of the chest */
  const [x0,xs,nx]=MC.hx,[y0,ys,ny]=MC.hy,[bx,bs,bn]=MC.bx,[by,bt,bm]=MC.by;for(let y=0;y<ny;y++){const Y=y0+y*ys,v=(Y-430)/100,w=ss(652,728,Y);for(let x=0;x<nx;x++){const X=x0+x*xs,u=(X-544)/100,j=(y*nx+x)*2;let a=HM[0]-HM[2]*v,b=HM[1]+HM[2]*u+HM[3]*v;
   if(w>0){const p=(X-bx)/bs,q=clamp((Y-by)/bt,0,bm-1.001),i=Math.floor(p),h=Math.floor(q),f=p-i,e=q-h,z=(h*bn+i)*2,m=c=>mix(mix(QB[z+c],QB[z+2+c],f),mix(QB[z+bn*2+c],QB[z+bn*2+2+c],f),e);a=mix(a,m(0),w);b=mix(b,m(1),w)}
   QH[j]=a;QH[j+1]=b}}}
 LM[5]-=br*.5;const B_=[LM[0],LM[3],LM[1],LM[4],LM[2],LM[5]];
 {const [x0,xs,nx]=MC.bx,[y0,ys]=MC.by;let o=0;for(const n of TB){const X=x0+(n%nx)*xs,Y=y0+Math.floor(n/nx)*ys;VB[o++]=X;VB[o++]=Y;VB[o++]=X+QB[n*2];VB[o++]=Y+QB[n*2+1]}
  for(const[X,Y]of[[250,730],[830,730],[250,1140],[830,730],[830,1140],[250,1140]]){VB[o++]=X;VB[o++]=Y;VB[o++]=B_[0]*X+B_[2]*Y+B_[4];VB[o++]=B_[1]*X+B_[3]*Y+B_[5]}}
 {const [x0,xs,nx]=MC.hx,[y0,ys]=MC.hy;let o=0;for(const n of TH){const X=x0+(n%nx)*xs,Y=y0+Math.floor(n/nx)*ys;VH[o++]=(X-352)/384;VH[o++]=(Y-150)/576;VH[o++]=X+QH[n*2];VH[o++]=Y+QH[n*2+1]}}
 /* between which two drawn poses he is, and how far */
 const nz=clamp(yw*(yw>0?96:106.8),PO.n[0],PO.n[PO.n.length-1]);let pi=0;while(pi<PO.n.length-2&&PO.n[pi+1]<nz)pi++;const pf=clamp((nz-PO.n[pi])/(PO.n[pi+1]-PO.n[pi])),pa=PO.p[pi],pb=PO.p[pi+1],lerp=(e,q)=>mix(pa[e][q],pb[e][q],pf),low=clamp(gy)*.17;live.cell=pi+pf;live.look=[gx,gy,yw,pt];
 /* both eyes turn by the same angle: the narrower one decides how far, so they never cross */
 const rho=Math.min(.45,...[0,1].map(e=>1-lerp(e,2)/lerp(e,1)))*.94;
 const eyeU=e=>{const w=lerp(e,1),r=lerp(e,2);return[lerp(e,0)+(gx*rho+(e?.008:.012))*w,278.8+gy*(gy>0?6.2:4.8),r,Math.min(1,lerp(e,3))]};
 const mid=QB[(5*MC.bx[2]+9)*2],M=[1,0,0,1,mid,QB[(5*MC.bx[2]+9)*2+1]];
 const im=inv(...M),off=()=>{for(let i=0;i<3;i++)g.disableVertexAttribArray(i)};let u=A.u;
 g.viewport(0,0,cv.width,cv.height);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.useProgram(A.p);off();g.bindBuffer(g.ARRAY_BUFFER,quad);let l=A.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const cam=u=>{g.uniform2f(u.res,cv.width,cv.height);g.uniform2f(u.C,...C);g.uniform1f(u.S,s*dpr)},m3=(u,a,b,m)=>{g.uniform3f(u[a],m[0],m[2],m[4]);g.uniform3f(u[b],m[1],m[3],m[5])};
 cam(u);g.uniform3f(u.bi0,...im[0]);g.uniform3f(u.bi1,...im[1]);g.uniform3f(u.bg,.812,.776,.710);g.drawArrays(g.TRIANGLES,0,3);
 g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);
 const nT=TB.length,nR=6,lay=(part,a,n)=>{off();u=D.u;g.useProgram(D.p);g.bindBuffer(g.ARRAY_BUFFER,grid);if(!part)g.bufferData(g.ARRAY_BUFFER,VB,g.DYNAMIC_DRAW);l=D.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);cam(u);g.uniform3f(u.glc,.9255,.898,.847);g.uniform1f(u.fog,ss(.7,1,z));g.uniform1f(u.part,part);g.drawArrays(g.TRIANGLES,a,n)};
 lay(0,0,nT);
 if((C[1]-760)*s<H/2){off();u=B.u;g.useProgram(B.p);g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,VH,g.DYNAMIC_DRAW);l=B.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);cam(u);const E0=eyeU(0),E1=eyeU(1);
  g.uniform2f(u.ca,pi%10,Math.floor(pi/10));g.uniform2f(u.cb,(pi+1)%10,Math.floor((pi+1)/10));g.uniform1f(u.t,pf);g.uniform1f(u.ra,pi===26?dn:0);g.uniform1f(u.rb,pi+1===26?dn:0);g.uniform1f(u.lid,lid);g.uniform1f(u.mid,(lerp(0,0)+lerp(1,0))/2);g.uniform4f(u.e0,...E0);g.uniform4f(u.e1,...E1);g.drawArrays(g.TRIANGLES,0,TH.length)}
 lay(1,nT,nR);
 const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
 /* the page on the glass sticks to the tablet, then becomes the page itself */
 const[gxp,gyp]=ap(B_,C1[0],C1[1]),K=s/s1*mix(fit,1,ss(0,.8,z));scr.style.transform=`translate(${(gxp-C[0])*s}px,${(gyp-C[1])*s}px) rotate(${Math.atan2(B_[1],B_[0])}rad) scale(${K})`;
 const rd=ss(0,1,clamp((ps-.36)/.38)),n=words.length,wu=mix(2.4,n+3,clamp((ps-.35)/.39));words.forEach((o,i)=>{const v=clamp((wu-i)/3);if(o._v!==v){o._v=v;if(o.className==='ic'){o.style.opacity=v;o.style.transform=`scale(${v<1?mix(.3,1,v)+.22*Math.sin(v*Math.PI):1}) rotate(${(1-v)*-24}deg)`}else o.style.opacity=mix(o.className==='me'?.55:.17,1,v)}});
 const out=ss(.84,.985,ps);scr.style.opacity=1-ss(.765,.84,ps);host.style.opacity=1-out;host.style.visibility=out>=1?'hidden':'visible';hl.style.opacity=1-ss(.015,.09,ps);hl.style.visibility=ps>.09?'hidden':'visible';
 on=out<1;live.solid=out<=0;live.p=ps;live.tone=z>.8?'#ece5d8':'#cfc6b5';{const h=(1-ss(.86,.985,ps)).toFixed(3);if(h!==ho){ho=h;root.style.setProperty('--ho',h)}}}
const live=window.live={solid:true,p:0,ready:null,go:false};let t9=performance.now();
live.ready=Promise.all([tex('at','at',0),tex('aa','aa',1),tex('hs','hs',2),tex('ha','ha',3),tex('m2','m2',4),tex('em','em',5),tex('fl','fl',6),tex('bk','bk',7)]).then(()=>{let shown=0;let l=performance.now();ps=prog();const f=n=>{requestAnimationFrame(f);if(test||document.hidden||host.clientHeight<50){l=n;return}if(host.clientWidth!==W||host.clientHeight!==H||gq!==gov.q){gq=gov.q;size()}if(!live.go&&n-t9>9000)live.go=true;const p=prog();if(p>=1&&!on)window.snapL=false;if(p>=1&&!on){l=n;return}const dt=Math.min(.04,(n-l)/1000);l=n;step(dt,p);if(shown<3&&++shown===2)host.classList.add('in')};requestAnimationFrame(f)});
window.__one=(x,y,st)=>{test=true;mx=x;my=y;seen=true;still=st;nb=9;step(1/30,0)};
window.__live=(p,sec=1,x=0,y=0,o={})=>{test=true;host.classList.add('in');mx=x;my=y;seen=true;ps=p;nb=99;for(let n=0;n<sec*30;n++){still=o.idle?9:0;if(o.t!==undefined){t=o.t;clk=o.t;was=!o.idle}if(o.bl!==undefined)bl=o.bl;if(o.sm)sm=1;step(1/30,p)}};
})();
