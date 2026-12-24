/* ================= the opening: the approved picture itself, alive =================
   units are the picture's own pixels (768 x 1360). Head, body and glass are layers of that one picture,
   so hands, clothes and face stay exactly as drawn; only position, turn, eyes and brows move. */
(()=>{
const $=q=>document.querySelector(q),host=$('#live'),cv=$('#live canvas'),intro=$('#intro'),hl=$('#live .hl'),scr=$('#scr'),root=document.documentElement;
if(!host||!window.LV)return;
const PHN=matchMedia('(pointer:coarse)').matches,opt={alpha:true,antialias:!PHN,depth:true,premultipliedAlpha:true,powerPreference:'high-performance'},g=cv.getContext('webgl2',opt)||cv.getContext('webgl',opt),G2=!!(g&&g.generateMipmap&&window.WebGL2RenderingContext&&g instanceof WebGL2RenderingContext);
if(!g){host.remove();intro.remove();return}
root.classList.add('lv');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const COM=`precision highp float;
uniform sampler2D th,m1,te;const vec2 SZ=vec2(896.,1360.);vec2 uv(vec2 p){return (p+vec2(64.,0.))/SZ;}
vec3 headC(vec2 p){return texture2D(th,(p*2.+vec2(128.,0.)-vec2(360.,160.))/vec2(1056.,1000.)).rgb;}
float ga(vec2 p,vec2 c,vec2 r){p=(p-c)/r;return exp(-dot(p,p));}
`,
/* wall and his soft shadow on it */
VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
FS=`precision highp float;uniform sampler2D m2;uniform vec2 res,C;uniform float S;uniform vec3 bi0,bi1,bg;
vec2 wal(vec2 p){return texture2D(m2,(p+vec2(144.,80.))/vec2(1056.,1440.)).rg;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec3 P=vec3((px-res*.5)/S+C,1.);vec2 b=vec2(dot(bi0,P),dot(bi1,P)),v=px/res-vec2(.42,.34);vec3 c=bg*(1.075-.23*dot(v,v));
 c*=1.-vec3(.25,.27,.30)*wal(b-vec2(17.,21.)).r*.75;c*=1.-vec3(.20,.22,.25)*wal(b-vec2(46.,58.)).g;gl_FragColor=vec4(c,1.);}`,
/* the body is jointed: chest, two upper arms, and the forearms with the tablet. Parts turn, nothing is pulled */
BV=`attribute vec2 a;uniform vec2 res,C;uniform float S,part,yaw;uniform vec3 t0,t1,l0,l1,r0,r1,b0,b1;varying vec2 o;varying float lt;
vec2 M(vec3 x,vec3 y,vec2 p){vec3 q=vec3(p,1.);return vec2(dot(x,q),dot(y,q));}
void main(){o=a;vec2 p=a;float k=clamp((p.x-374.)/345.,-1.,1.),z=150.*sqrt(max(0.,1.-k*k));vec2 q=p;q.x=374.+(p.x-374.)*cos(yaw)+z*sin(yaw)*smoothstep(470.,640.,p.y);vec2 T=M(t0,t1,q),P=T;lt=0.;
 if(part>.5){float left=step(p.x,378.);vec2 U=left>.5?M(l0,l1,p):M(r0,r1,p),B=M(b0,b1,p);
  float out_=left>.5?smoothstep(150.,95.,p.x):smoothstep(612.,668.,p.x),sh=smoothstep(655.,790.,p.y),el=smoothstep(905.,1015.,p.y);el=mix(1.,el,out_);P=mix(mix(T,U,sh),B,el);}
 lt=yaw*k;vec2 s=(P-C)*S/(res*.5);gl_Position=vec4(s.x,-s.y,0.,1.);}`,
BF=COM+`uniform sampler2D tt,ta,m3;uniform float part,fog,yaw,hy;uniform vec2 hs;uniform vec3 glc;varying vec2 o;varying float lt;
void main(){vec4 m=texture2D(m1,uv(o));vec3 c;float al;
 if(part<.5){c=texture2D(tt,vec2((o.x+64.)/896.,(o.y-400.)/960.)).rgb;al=m.r;if(o.y<700.){${PHN?'float s=ga(o,vec2(376.+hs.x+hy*30.,517.5+hs.y),vec2(104.,62.));':'float s=0.;for(int n=0;n<6;n++){float k=float(n);s+=ga(o,vec2(376.+hs.x+hy*30.,505.+hs.y+k*5.),vec2(104.,58.))/6.;}'}c*=1.-.22*s*smoothstep(700.,600.,o.y);}}
 else{vec2 w4=vec2((o.x+64.)/896.,(o.y-624.)/624.);m=texture2D(m3,w4);c=texture2D(ta,w4).rgb;al=m.g;vec2 q=(o-vec2(206.,855.))/vec2(345.,362.);vec3 G=mix(glc*(1.02-.05*q.y)+vec3(.015,-.004,.0)*(1.-q.y),glc,fog);G*=1.-.21*m.r;c=mix(c,G,m.b);}
 c*=1.+lt*.9*(1.-m.b*step(.5,part));if(al<.004)discard;gl_FragColor=vec4(c,al);}`,
HV=`attribute vec4 p,e;attribute vec3 n;attribute vec2 s;uniform vec2 res,C;uniform float S;uniform vec3 rot,m0,m1_;varying vec2 o,sd;varying float wf;varying vec2 er;varying vec3 n0,n1;
vec3 R(vec3 v){float a=rot.y,b=rot.x;v=vec3(v.x,cos(b)*v.y-sin(b)*v.z,sin(b)*v.y+cos(b)*v.z);return vec3(cos(a)*v.x+sin(a)*v.z,v.y,cos(a)*v.z-sin(a)*v.x);}
void main(){vec3 q=vec3(p.xy*vec2(550.,600.)+vec2(100.,50.),p.z*520.-260.);o=q.xy;sd=s*1.4-.2;wf=p.w;er=e.xy;q.xz+=(q.xz-vec2(374.,-30.))*e.z*.5*.12*smoothstep(.01,.12,abs(rot.y));const float D=1900.;const vec3 K=vec3(374.,455.,-38.);
 vec3 v=q-K;v.xy*=1.-v.z/D;v.y=-v.y;v=R(v);v.y=-v.y;v.xy/=1.-v.z/D;vec3 P=vec3(v.xy+K.xy,1.);vec2 t=vec2(dot(m0,P),dot(m1_,P));t=(t-C)*S/(res*.5);gl_Position=vec4(t.x,-t.y,-v.z/700.,1.);n0=normalize(n);n1=R(n0);}`,
HF=COM+`uniform sampler2D ts;uniform vec4 look,face;uniform float turn,ys;varying vec2 o,sd;varying float wf;varying vec2 er;varying vec3 n0,n1;
vec3 eye(vec2 p,vec3 c){vec2 u=(p-vec2(272.,300.))/vec2(204.,76.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return c;
 vec4 e=texture2D(te,u);if(e.r<.004)return c;float h=(e.g-.25)*2.,sd=step(372.,p.x);
 vec2 o=mix(vec2(315.,336.6),vec2(428.7,335.8),sd)+look.zw*vec2(8.2,3.4);float r=length((p-o)*vec2(1.,.985)),R=13.4;
 vec2 ec=mix(vec2(314.,337.),vec2(428.,336.),sd);float side=length((p-ec)/vec2(31.,16.));
 vec3 w=mix(vec3(.93,.91,.92),vec3(.62,.52,.54),smoothstep(.35,1.08,side));
 vec2 n=(p-o)/R;float a=atan(n.y,n.x),rr=r/R;float fib=.5+.5*sin(a*23.+sin(a*7.)*2.);
 vec3 ir=mix(vec3(.30,.115,.045),vec3(.60,.285,.105),smoothstep(-.35,.95,n.y)*(.82+.18*fib));ir=mix(ir,vec3(.10,.035,.02),smoothstep(.74,1.,rr));ir=mix(vec3(.018,.012,.014),ir,smoothstep(.49,.56,rr));
 w=mix(ir,w,smoothstep(-.9,.9,r-R));
 w*=mix(.45,1.,smoothstep(-.02,.42,h));/* the lid's shadow */
 vec2 k=p-o-vec2(4.4,-5.6);w=mix(w,vec3(1.),1.-smoothstep(2.3,3.5,length(k)));w+=vec3(.20,.13,.08)*(1.-smoothstep(1.,3.6,length(p-o+vec2(5.2,-6.2))));
 float L=face.z;vec3 skin=headC(vec2(p.x,320.+h*5.))*mix(1.,.9,h);float edge=(h-L)*19.;w=mix(skin,w,smoothstep(-.6,.6,edge-1.1));w=mix(w,vec3(.09,.045,.035),(1.-smoothstep(.5,1.7,abs(edge)))*smoothstep(.02,.1,L));
 return mix(c,w,e.r);}
void main(){/* on the side turning away, hair and beard stay in sight as a dark rim */
 float an=(sd.x-.5)*280.,fa=step(0.,an*ys)*min(turn/.29,1.);vec2 su=sd;su.x+=sign(an)*fa*15./280.*smoothstep(38.,56.,abs(an))*(1.-smoothstep(395.,430.,o.y)*.6);vec4 sk=texture2D(ts,su);float und=smoothstep(505.,535.,o.y),al=max(sk.a,max(er.x,wf*(1.-und)));
 if(al<.02)discard;
 vec2 q=o;q.y+=face.x*ga(q,vec2(304.,291.),vec2(46.,20.))+face.y*ga(q,vec2(433.,288.),vec2(46.,20.));
 float a=ga(q,vec2(316.,446.),vec2(24.,20.)),b=ga(q,vec2(426.,446.),vec2(24.,20.));q+=face.w*(a*vec2(1.,.9)+b*vec2(-1.,.9));
 float rt=step(374.,o.x);vec3 et=mix(vec3(.55,.335,.23),vec3(.965,.665,.46),rt);et=mix(et*vec3(.62,.44,.38),et,smoothstep(.45,.95,er.y*1.2))*(.32+.72*er.y*1.2);
 vec3 side=mix(sk.rgb,et,er.x);
 /* facing you, all of it is the picture itself; the modelled sides come in only as he turns */
 float w=max(wf,smoothstep(-.10,.14,normalize(n0).z)*(1.-smoothstep(.05,.17,turn))*smoothstep(560.,500.,o.y));
 vec3 fc=eye(q,headC(q));
 /* the fold between sideburn and ear is only a thin edge in the picture: once it opens, use the painted one */
 w*=1.-smoothstep(.34,.12,normalize(n0).z)*smoothstep(322.,338.,o.y)*(1.-smoothstep(425.,445.,o.y))*(1.-er.x)*smoothstep(56.,64.,abs(an))*smoothstep(.15,.7,abs(ys));
 vec3 X=mix(side,fc,w);
 const vec3 L=vec3(-.42,.50,.76);vec3 a0=normalize(n0),a1=normalize(n1);X*=clamp(1.+.30*(dot(a1,L)-dot(a0,L)),.70,1.16);gl_FragColor=vec4(X,al);}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};const prog_=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u,a:n=>g.getAttribLocation(p,n)}};
const A=prog_(VS,FS),D=prog_(BV,BF),B=prog_(HV,HF),grid=g.createBuffer(),quad=g.createBuffer(),vb=g.createBuffer(),ib=g.createBuffer();let nI=0,nT=0,nR=0;
{const v=[],cell=(x,y,s)=>v.push(x,y,x+s,y,x,y+s,x+s,y,x+s,y+s,x,y+s),s=16;for(let y=400;y<1360;y+=s)for(let x=-64;x<832;x+=s)cell(x,y,s);nT=v.length/2;for(let y=624;y<1248;y+=s)for(let x=-64;x<832;x+=s)cell(x,y,s);nR=v.length/2-nT;g.bindBuffer(g.ARRAY_BUFFER,grid);g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW)}
g.bindBuffer(g.ARRAY_BUFFER,quad);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
const geo=(async()=>{const d=new Uint8Array(await(await fetch(LV.hz)).arrayBuffer()),e=LV.hn[0]*20;g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,d.subarray(0,e),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,d.subarray(e),g.STATIC_DRAW);nI=LV.hn[1]})();
const SM=LV.s&&(g.getParameter(g.MAX_TEXTURE_SIZE)<3600||Math.min(screen.width,screen.height,innerWidth)<700);
const tex=(k,u,n)=>new Promise(ok=>{const im=new Image;im.onload=()=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);for(const q of[A,D,B])if(q.u[u]){g.useProgram(q.p);g.uniform1i(q.u[u],n)}if(G2&&(k==='torso'||k==='arms'||k==='m3')){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const af=g.getExtension('EXT_texture_filter_anisotropic');if(af)g.texParameterf(g.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,4)}ok()};im.src=SM&&LV.s[k]||LV[k];if(im.decode)im.decode().catch(()=>{})});
/* words on the glass: each one waits in grey and darkens as you scroll */
const words=[...scr.querySelectorAll('p')].flatMap(p=>{const o=[];const w=(n,cls)=>{for(const c of[...n.childNodes]){if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const s=document.createElement('span');s.textContent=t;f.append(s);o.push(s)});c.replaceWith(f)}else if(c.tagName==='IMG'||c.className==='pl')o.push(c);else w(c)}};w(p);return o});
/* the turn is small on purpose: everything in view is still his own picture; the eyes do the rest */
/* watches the real frame rate and lowers the drawing resolution only on devices that need it */
const gov=window.gov={q:1,lv:0,med:0};{const L=[1,.8,.64,.5];let a=[],l=0,was=0,lock=false,arm=0;const f=n=>{if(lock)return;requestAnimationFrame(f);const d=n-l;l=n;if(document.hidden||!live.go||d>150){a.length=0;arm=n+700;return}if(n<arm)return;a.push(d);if(a.length<50)return;a.sort((x,y)=>x-y);const m=gov.med=a[30];a=[];
 if(was&&m>was*.92){lock=true;gov.lv=Math.max(0,gov.lv-1);gov.q=L[gov.lv];return}was=0;if(m>20.5&&gov.lv<3){was=m;gov.q=L[++gov.lv];arm=n+400}};requestAnimationFrame(f)}
const TURN=.135;let ho='',W=0,H=0,gq=1,dpr=1,s0=1,s1=1,C0=[0,0],C1=[370,1036],port=false;
function size(){W=host.clientWidth;H=host.clientHeight;dpr=Math.min(devicePixelRatio||1,PHN?1.75:2,Math.sqrt(6e6/(W*H||1)))*gov.q;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);port=W/H<.95;
 s0=port?Math.min(W/770,Math.max(.2,(H-hl.offsetTop-hl.offsetHeight-12)/1165)):H/1196;s1=Math.max(W/188,H/346);const cx=port?374:374-(W/H<1.35?W*.06/s0:0);C0=[cx,1262-H/2/s0]}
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
 const use=seen&&!calm?1-ss(3,3.8,still):0,fx=((374-C[0])*s*2/W),fy=((350-C[1])*s*2/H),dn=ss(.02,.3,z);let tx=clamp((mx-fx)*W/H*.95,-1.2,1.2)*use+(calm?0:wx*(1-use)),ty=clamp((my-fy)*1.1,-1.1,1.1)*use+(calm?0:wy*(1-use));tx=mix(tx,0,dn);ty=mix(ty,.8,dn);
 gx+=(clamp(tx,-1,1)-gx)*k(19);gy+=(clamp(ty,-1,1)-gy)*k(19);hx+=(clamp(tx,-1,1)-hx)*k(5.5);hy+=(clamp(ty,-1,1)-hy)*k(5.5);yw+=(hx-yw)*k(12);pt+=(hy-pt)*k(12);
 nb-=dt;if(nb<0){bl=1;nb=Math.random()<.16?.3:2+Math.random()*3.2}bl=Math.max(0,bl-dt*5.6);const lid=calm?0:Math.pow(Math.sin(Math.PI*clamp(bl)),.7);
 mt-=dt;if(mt<0){mood=mood?0:1;mt=mood?1.1+Math.random():3+Math.random()*3.5}sm=Math.max(0,sm-dt);b2+=(((sm>0?1:0)*7+mood*3.2*(1-(sm>0?1:0)))-b2)*k(10);
 /* the dance, timed on the reference: hips go one way, the head tips the other way with two small lifts on each side,
    the tablet follows late. When the pointer moves the body calms down and only the head turns */
 grv+=((calm||!live.go&&!test?0:mix(1,.16,seen?1-ss(1.1,2.2,still):0))-grv)*k(still<.2?5:2);const G=grv*dance*(.86+.14*Math.sin(t*.7)),w=t*2*Math.PI/1.12,go=Math.cos(w),gl=Math.cos(w-.42),gh=Math.cos(w-.2);
 /* chest leans from the middle: hips go one way, shoulders the other, one shoulder up and one down. Head tips further than the chest */
 const tr=gl*.0205*G+yw*.010*dance,tx_=gl*4*G,ty_=Math.sin(t*1.7)*1.2*dance,twist=clamp(Math.cos(w-.7)*.045*G+yw*.07*dance,-.16,.16);
 const M=rt(tr,374,1290,tx_,ty_),B_=rt(go*.006*G,378,1036,go*7.5*G+twist*26,ty_*.7+(1-Math.cos(2*w))*.9*G);
 const nk=[M[0]*374+M[2]*575+M[4]+Math.sin(twist)*40,M[1]*374+M[3]*575+M[5]],hr=-Math.cos(w+.12)*.064*G+yw*.040*dance;
 const N=rt(hr,374,545,nk[0]-374+(gh*13.5-gl*18)*.55*G+yw*5*dance,nk[1]-575+pt*2*dance);
 /* upper arms: a bone from the shoulder on the chest to the elbow on the forearm */
 const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]],bone=(sx,sy,ex,ey)=>{const a=ap(M,sx,sy),b=ap(B_,ex,ey),ux=ex-sx,uy=ey-sy,vx=b[0]-a[0],vy=b[1]-a[1],q=ux*ux+uy*uy,c=(ux*vx+uy*vy)/q,d=(ux*vy-uy*vx)/q;return[c,d,-d,c,a[0]-c*sx+d*sy,a[1]-d*sx-c*sy]},UL=bone(98,700,42,985),UR=bone(676,700,722,985);
 const im=inv(...M),off=()=>{for(let i=0;i<5;i++)g.disableVertexAttribArray(i)};let u=A.u;
 g.viewport(0,0,cv.width,cv.height);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.useProgram(A.p);off();g.bindBuffer(g.ARRAY_BUFFER,quad);let l=A.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const cam=u=>{g.uniform2f(u.res,cv.width,cv.height);g.uniform2f(u.C,...C);g.uniform1f(u.S,s*dpr)},m3=(u,a,b,m)=>{g.uniform3f(u[a],m[0],m[2],m[4]);g.uniform3f(u[b],m[1],m[3],m[5])};
 cam(u);g.uniform3f(u.bi0,...im[0]);g.uniform3f(u.bi1,...im[1]);g.uniform3f(u.bg,.812,.776,.710);g.drawArrays(g.TRIANGLES,0,3);
 g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);u=D.u;g.useProgram(D.p);off();g.bindBuffer(g.ARRAY_BUFFER,grid);l=D.a('a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 cam(u);m3(u,'t0','t1',M);m3(u,'l0','l1',UL);m3(u,'r0','r1',UR);m3(u,'b0','b1',B_);g.uniform1f(u.yaw,twist);g.uniform1f(u.hy,yw);g.uniform2f(u.hs,(N[4]-M[4])*.0,pt*4);g.uniform3f(u.glc,.9255,.898,.847);g.uniform1f(u.fog,ss(.7,1,z));
 g.uniform1f(u.part,0);g.drawArrays(g.TRIANGLES,0,nT);
 const head_=()=>{if((C[1]-600)*s<H/2){off();u=B.u;g.useProgram(B.p);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.cullFace(g.BACK);g.frontFace(g.CCW);g.bindBuffer(g.ARRAY_BUFFER,vb);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);
  for(const[n,c,t,m,o]of[['p',4,g.UNSIGNED_SHORT,true,0],['n',3,g.BYTE,true,8],['s',2,g.UNSIGNED_SHORT,true,12],['e',4,g.UNSIGNED_BYTE,true,16]]){l=B.a(n);if(l<0)continue;g.enableVertexAttribArray(l);g.vertexAttribPointer(l,c,t,m,20,o)}
  cam(u);g.uniform3f(u.rot,pt*.085,yw*TURN,0);g.uniform1f(u.turn,0);g.uniform1f(u.ys,yw);m3(u,'m0','m1_',N);g.uniform4f(u.look,yw,pt,gx*1.04-yw*.10,gy*1.05-pt*.1);g.uniform4f(u.face,b2,b2,lid,sm>0?3.4:mood*1.3*(1-grv)+grv*1.9);g.drawElements(g.TRIANGLES,nI,g.UNSIGNED_SHORT,0);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE)}};
 g.uniform1f(u.part,1);g.drawArrays(g.TRIANGLES,nT,nR);head_();
 /* the page on the glass sticks to the tablet, then becomes the page itself */
 const[gxp,gyp]=ap(B_,C1[0],C1[1]),K=s/s1*mix(port?1.2:W<1300?1.14:1.34,1,ss(0,.8,z));scr.style.transform=`translate(${(gxp-C[0])*s}px,${(gyp-C[1])*s}px) rotate(${Math.atan2(B_[1],B_[0])}rad) scale(${K})`;
 const rd=ss(0,1,clamp((ps-.36)/.38)),n=words.length,wu=mix(2.4,n+3,clamp((ps-.35)/.39));words.forEach((o,i)=>{const v=clamp((wu-i)/3);if(o._v!==v){o._v=v;if(o.className==='ic'){o.style.opacity=v;o.style.transform=`scale(${v<1?mix(.3,1,v)+.22*Math.sin(v*Math.PI):1}) rotate(${(1-v)*-24}deg)`}else o.style.opacity=mix(o.className==='me'?.55:.17,1,v)}});
 const out=ss(.84,.985,ps);scr.style.opacity=1-ss(.765,.84,ps);host.style.opacity=1-out;host.style.visibility=out>=1?'hidden':'visible';hl.style.opacity=1-ss(.015,.09,ps);hl.style.visibility=ps>.09?'hidden':'visible';
 on=out<1;live.solid=out<=0;live.p=ps;live.tone=z>.8?'#ece5d8':'#cfc6b5';{const h=(1-ss(.86,.985,ps)).toFixed(3);if(h!==ho){ho=h;root.style.setProperty('--ho',h)}}}
const live=window.live={solid:true,p:0,ready:null,go:false};let t9=performance.now();
live.ready=Promise.all([tex('torso','tt',0),tex('head','th',1),tex('m1','m1',2),tex('m2','m2',3),tex('eye','te',4),tex('skin','ts',5),tex('arms','ta',6),tex('m3','m3',7),geo]).then(()=>{let shown=0;let l=performance.now();ps=prog();const f=n=>{requestAnimationFrame(f);if(test||document.hidden||host.clientHeight<50){l=n;return}if(host.clientWidth!==W||host.clientHeight!==H||gq!==gov.q){gq=gov.q;size()}if(!live.go&&n-t9>9000)live.go=true;const p=prog();if(p>=1&&!on)window.snapL=false;if(p>=1&&!on){l=n;return}const dt=Math.min(.04,(n-l)/1000);l=n;step(dt,p);if(shown<3&&++shown===2)host.classList.add('in')};requestAnimationFrame(f)});
window.__live=(p,sec=1,x=0,y=0,o={})=>{test=true;host.classList.add('in');mx=x;my=y;seen=true;ps=p;nb=99;for(let n=0;n<sec*30;n++){still=o.idle?9:0;if(o.t!==undefined)t=o.t;if(o.bl!==undefined)bl=o.bl;if(o.sm)sm=1;step(1/30,p)}};
})();
