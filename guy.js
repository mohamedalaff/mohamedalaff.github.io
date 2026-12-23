/* Mohamed in 3D: one sculpted head, one jointed body, coloured from the approved character pictures */
const guyKit=(()=>{const T=THREE;
const TX={};const tex=k=>TX[k]||(TX[k]=(()=>{const t=new T.Texture,i=new Image;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=GUY.tex[k];t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.anisotropy=8;return t})());
const unz=async d=>{return (await fetch(d.z)).arrayBuffer()};
const attr=(g,n,b,o,C,c,s,norm)=>g.setAttribute(n,new T.BufferAttribute(new C(b,o,c*s),s,norm));
const LIT='uniform vec3 sun;uniform float amb,flash;uniform vec3 tint;varying vec3 nn;vec3 shade(vec3 c){float d=dot(normalize(nn),normalize(sun));return mix(c*(amb+.27*smoothstep(-.6,1.,d))*tint,vec3(1.),flash);}';
const light={sun:{value:new T.Vector3(-.4,.7,.8)},amb:{value:.76},tint:{value:new T.Color(1,1,1)},flash:{value:0}};
let HG,BG,NG;const ready=(async()=>{const h=await unz(GUY.head),o=GUY.head.o,n=GUY.head.nv,g=HG=new T.BufferGeometry;
 const P=(b,o,n,R=1.1)=>{const s=new Uint16Array(b,o,n*4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]=s[i*4+k]/65535*2*R-R;return new T.BufferAttribute(p,3)};
 g.setAttribute('position',P(h,o.p,n));attr(g,'normal',h,o.n,Int8Array,n,4,true);attr(g,'ab',h,o.a,Uint16Array,n,4,true);attr(g,'cc',h,o.b,Uint16Array,n,2,true);attr(g,'ww',h,o.w,Uint8Array,n,4,true);attr(g,'fc',h,o.c,Uint8Array,n,4,true);g.setIndex(new T.BufferAttribute(new Uint16Array(h,o.i,GUY.head.ni),1));
 const b=await unz(GUY.body),q=GUY.body.o,m=GUY.body.nv,B=BG=new T.BufferGeometry;
 B.setAttribute('position',P(b,q.p,m));attr(B,'normal',b,q.n,Int8Array,m,4,true);attr(B,'uvb',b,q.b,Uint16Array,m,2,true);attr(B,'ww',b,q.w,Uint8Array,m,4,true);attr(B,'fc',b,q.c,Uint8Array,m,4,true);attr(B,'ji',b,q.j,Uint8Array,m,4,false);attr(B,'jw',b,q.k,Uint8Array,m,4,true);B.setIndex(new T.BufferAttribute(new Uint16Array(b,q.i,GUY.body.ni),1));
 const d=await unz(GUY.hand),r=GUY.hand.o,c=GUY.hand.nv,N=NG=new T.BufferGeometry;N.setAttribute('position',P(d,r.p,c,.25));attr(N,'normal',d,r.n,Int8Array,c,4,true);attr(N,'fc',d,r.c,Uint8Array,c,4,true);N.setIndex(new T.BufferAttribute(new Uint16Array(d,r.i,GUY.hand.ni),1))})();
const plain=(col,smooth)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms:{col:{value:new T.Color(col||'#fff')},...light},vertexShader:(col?'':'attribute vec4 fc;')+'varying vec3 k,nn;varying vec2 v;void main(){v=uv;k='+(col?'vec3(1.)':'fc.rgb')+';nn=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 col;varying vec3 k;varying vec2 v;'+LIT+'void main(){vec3 c=k*col;'+(smooth===2?'if(v.y>1.5)c*=.80;else{c*=1.-.09*smoothstep(.16,0.,v.y);c*=1.-.13*(smoothstep(.018,.0,abs(v.y-.86)));c*=1.-.06*smoothstep(.93,1.,v.y);}':col&&!smooth?'c*=.955+.045*sin(v.x*250.);c*=1.-.12*smoothstep(.82,1.,abs(v.y*2.-1.));':'')+'gl_FragColor=vec4(shade(c),1.);}'});
/* forearm: sleeve with soft folds, then the ribbed cuff */
const slvG=()=>{const p=[];for(let i=0;i<=40;i++){const t=i/40,y=.07-t*.295,cap=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(y-.005)/.066),2)));p.push(new T.Vector2(Math.max(.001,(.0655+.0035*Math.sin(t*3.1)+.0022*Math.sin(t*23)*Math.sin(t*3.1))*cap),y))}const g=new T.LatheGeometry(p.reverse(),36),q=g.attributes.position;for(let i=0;i<q.count;i++){const a=Math.atan2(q.getZ(i),q.getX(i)),y=q.getY(i),k=1+.028*Math.sin(a*2+y*34)*Math.min(1,(.06-y)*9);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}g.computeVertexNormals();return g};
const cuffG=()=>{const p=[[.046,-.056],[.053,-.05],[.0565,-.035],[.0575,0],[.0575,.03],[.0555,.044],[.05,.052]].map(a=>new T.Vector2(...a));return new T.LatheGeometry(p,48)};
/* neck: top ring rides with the head, bottom ring with the chest, skin in between */
const N_R=22,N_S=40,NP=[[.50,.106,.094,-.056],[.53,.094,.088,-.058],[.56,.083,.082,-.061],[.59,.077,.078,-.064],[.62,.0742,.0765,-.066],[.645,.0725,.075,-.066],[.67,.068,.070,-.066],[.70,.060,.060,-.064]];
function neckMesh(){const pos=[],col=[],ix=[],wt=[];for(let i=0;i<=N_R;i++){const t=i/N_R*(NP.length-1),k=Math.min(NP.length-2,t|0),u=t-k,q=NP[k].map((a,n)=>a+(NP[k+1][n]-a)*u);for(let j=0;j<N_S;j++){const a=j/N_S*6.28318;pos.push(Math.sin(a)*q[1],q[0],q[3]+Math.cos(a)*q[2]);const f=Math.max(0,Math.cos(a)),sh=1-.17*f*Math.max(0,(q[0]-.55)/.1)*Math.max(0,Math.min(1,(.70-q[0])/.03))-.16*Math.max(0,(.57-q[0])/.07);col.push(232*sh,180*sh*(1-.05*(1-sh)*3),136*sh*(1-.09*(1-sh)*3),255);const w=Math.max(0,Math.min(1,(q[0]-.535)/.105));wt.push(w*w*(3-2*w));if(i<N_R){const a0=i*N_S+j,b0=i*N_S+(j+1)%N_S;ix.push(a0,b0,a0+N_S,b0,b0+N_S,a0+N_S)}}}
 const G=new T.BufferGeometry,P0=Float32Array.from(pos),P=new Float32Array(pos),a=new T.BufferAttribute(P,3);G.setAttribute('position',a);G.setAttribute('fc',new T.BufferAttribute(Uint8Array.from(col),4,true));G.setIndex(ix);G.computeVertexNormals();const m=new T.Mesh(G,plain());m.frustumCulled=false;const A=new T.Vector3,B=new T.Vector3;
 return{m,bend(H,C){for(let i=0;i<wt.length;i++){A.set(P0[i*3],P0[i*3+1],P0[i*3+2]);B.copy(A).applyMatrix4(C);A.applyMatrix4(H).lerp(B,1-wt[i]);P[i*3]=A.x;P[i*3+1]=A.y;P[i*3+2]=A.z}a.needsUpdate=true;G.computeVertexNormals()}}}
/* stand collar of the quarter zip, open at the front */
function collarG(){const D=Math.PI/180,ip=(x,X,Y)=>{let k=0;while(k<X.length-2&&x>X[k+1])k++;let u=Math.max(0,Math.min(1,(x-X[k])/(X[k+1]-X[k])));u=u*u*(3-2*u)*.5+u*.5;return Y[k]+(Y[k+1]-Y[k])*u},A=[0,25,50,90,130,180],RB=[.127,.133,.146,.152,.143,.124],YB=[.513,.538,.568,.600,.603,.600],RT=[.092,.095,.097,.099,.097,.096],YT=[.606,.618,.634,.660,.672,.676],NU=72,NV=14,p=[],ix=[];
 const at=(s,v,o)=>{const a0=3+27*Math.pow(v,.9),a=a0+(180-a0)*Math.abs(s),b=ip(a,A,RB),t=ip(a,A,RT),y0=ip(a,A,YB),y1=ip(a,A,YT),r=b+(t-b)*(1-Math.pow(1-v,3.4))+.0065*Math.sin(Math.min(1,v)*Math.PI*.5)*(v>.8?(v-.8)*5:0)-o,y=y0+(y1-y0)*v;const sg=s<0?-1:1;return[Math.sin(a*D)*r*sg,y,-.055+Math.cos(a*D)*r*(a<60?.94:1)]};
 /* outside, over the rim, inside */
 const ROW=[];for(let k=0;k<=NV;k++)ROW.push([k/NV,0]);ROW.push([1.03,.003],[1.03,.008]);for(let k=NV;k>=0;k--)ROW.push([k/NV,.011]);
 for(const sd of[-1,1]){const b0=p.length/3;for(let i=0;i<=NU/2;i++)for(const[v,o]of ROW)p.push(...at(sd*Math.max(1e-4,i/(NU/2)),v,o));const n=ROW.length;for(let i=0;i<NU/2;i++)for(let k=0;k<n-1;k++){const a=b0+i*n+k,c=a+n;sd>0?ix.push(a,c,a+1,a+1,c,c+1):ix.push(a,a+1,c,a+1,c+1,c)}
  /* front edge */for(let k=0;k<NV;k++){const a=b0+k,c=b0+n-1-k;ix.push(a,a+1,c,a+1,c-1,c)}}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(p,3));{const u=[],n=ROW.length;for(let i=0;i<p.length/3;i++)u.push(0,Math.min(1,ROW[i%n][0])+(ROW[i%n][1]>.005?2:0));G.setAttribute('uv',new T.Float32BufferAttribute(u,2))}G.setIndex(ix);G.computeVertexNormals();return G}
/* the head alone. The irises are drawn live, so they really travel inside the eye. The face moves too:
   brow = left, right, inner ends, eyes wide; mouth = smile, open, squint, pupil size; lid = left, right */
function head(){const u={f:{value:tex('front')},s:{value:tex('side')},b:{value:tex('back')},e:{value:tex('eye')},gaze:{value:new T.Vector2},lid:{value:new T.Vector2},brow:{value:new T.Vector4},mouth:{value:new T.Vector4},...light};
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,vertexShader:`attribute vec4 ab,ww,fc;attribute vec2 cc;uniform vec4 mouth;varying vec2 a,s2,c2;varying vec4 w;varying vec3 k,nn;
void main(){vec4 q=ab*1.4-.2;a=q.xy;s2=q.zw;c2=cc*1.4-.2;w=ww;k=fc.rgb;nn=mat3(modelMatrix)*normal;vec3 P=position;vec2 p=q.xy*vec2(420.,500.);float fr=smoothstep(.0,.5,position.z+.1);
 P.y-=mouth.y*.0042*smoothstep(392.,440.,p.y)*exp(-pow((p.x-207.)/105.,2.))*fr;P.z+=max(mouth.x,0.)*.0016*(exp(-pow(length((p-vec2(136.,335.))/vec2(26.,24.)),2.))+exp(-pow(length((p-vec2(276.,330.))/vec2(26.,24.)),2.)))*fr;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,
 fragmentShader:'uniform sampler2D f,s,b,e;uniform vec2 gaze,lid;uniform vec4 brow,mouth;varying vec2 a,s2,c2;varying vec4 w;varying vec3 k;'+LIT+`vec3 F(vec2 p){return texture2D(f,vec2(p.x/420.,1.-p.y/500.)).rgb;}float G(vec2 p,vec2 c,vec2 r){p=(p-c)/r;return exp(-dot(p,p));}
void main(){vec2 p0=a*vec2(420.,500.),p=p0;float L=step(p0.x,205.);vec2 C=mix(vec2(263.4,265.4),vec2(147.2,266.4),L);
 /* brows and lids */
 float up=mix(brow.y,brow.x,L),inn=exp(-pow((p0.x-206.)/34.,2.)),bz=smoothstep(168.,204.,p0.y)*(1.-smoothstep(238.,259.,p0.y));p.y+=(up*(1.-.45*inn)+brow.z*inn)*bz*(1.-smoothstep(96.,128.,abs(p0.x-206.)));
 float eg=G(p0,C,vec2(40.,17.));p.y=mix(p.y,C.y+(p.y-C.y)/(1.+.42*brow.w),eg);
 /* smile: corners go up and out, cheeks follow */
 vec2 cl=vec2(149.,376.),cr=vec2(262.,371.);float sl=G(p0,cl,vec2(25.,19.)),sr=G(p0,cr,vec2(25.,19.));p+=mouth.x*(sl*vec2(.75,1.)+sr*vec2(-.75,1.));p.y+=max(mouth.x,0.)*.4*(G(p0,vec2(135.,325.),vec2(32.,26.))+G(p0,vec2(276.,320.),vec2(32.,26.)));
 /* jaw */
 float u1=(p.x-206.)/mix(56.,49.,clamp(mouth.y/14.-mouth.x*.1,0.,1.)),ly=389.5-mix(14.,19.,step(206.,p.x))*pow((p.x-206.)/57.,2.),g=max(mouth.y,0.)*pow(max(0.,1.-u1*u1),.85),q1=p.y-ly,D=84.;float in_=0.;vec3 deep=vec3(0.);
 if(q1>0.&&g>.01){in_=1.-smoothstep(g-1.1,g+.3,q1);float v=q1/max(g,.01);deep=mix(vec3(.13,.035,.035),vec3(.60,.22,.20),smoothstep(.55,.95,v)*(1.-.6*u1*u1));deep*=.55+.45*smoothstep(0.,.35,v);if(q1<D)p.y=ly+max(0.,q1-g)*D/(D-g);}
 vec3 A=F(p);A=mix(A,deep,in_*smoothstep(.15,1.6,g));
 /* eyes */
 vec2 ev=(p-vec2(110.,235.))/vec2(200.,65.);vec4 E=vec4(0.);if(ev.x>0.&&ev.y>0.&&ev.x<1.&&ev.y<1.)E=texture2D(e,vec2(ev.x,1.-ev.y));float t=E.g,r0=mix(13.4,13.9,L);
 vec2 I=C+gaze,d=(p0-I)/r0;d.x/=sqrt(max(.2,1.-pow(gaze.x/24.,2.)));d.y/=sqrt(max(.2,1.-pow(gaze.y/24.,2.)));float r=length(d),pu=.56*(1.+mouth.w);
 vec3 wh=vec3(.90,.875,.875)*mix(1.,.90,L);wh*=1.-.30*pow(abs(p.x-C.x)/28.,2.);wh=mix(wh,vec3(.80,.52,.46),.55*smoothstep(20.,27.,mix(C.x-p.x,p.x-C.x,L)));
 vec3 ir=mix(vec3(.13,.055,.03),vec3(.42,.20,.09),smoothstep(-.5,.95,d.y))*(.92+.08*sin(atan(d.y,d.x)*23.));ir=mix(ir,vec3(.09,.035,.02),smoothstep(.70,1.,r)*.85);ir=mix(vec3(.018,.012,.012),ir,smoothstep(pu-.07,pu+.09,r));
 vec3 ey=mix(ir,wh,smoothstep(.95,1.07,r));ey*=mix(.50,1.,smoothstep(-.02,.34,t));
 vec2 h=p0-(C+gaze*vec2(.62,.5)+vec2(3.9,-4.7));ey=mix(ey,vec3(1.),1.-smoothstep(2.1,3.1,length(h*vec2(.95,1.15))));h=p0-(C+gaze*.8+vec2(-4.6,5.));ey+=.20*(1.-smoothstep(.6,2.6,length(h)));
 A=mix(A,ey,E.r);
 /* lids: the upper one follows the look down and blinks, the lower one lifts with a smile */
 float bk=clamp(mix(lid.y,lid.x,L)+max(0.,gaze.y)*.030-brow.w*.05,0.,1.1),ln=mix(E.r,E.b,smoothstep(.02,.16,bk));if(bk>.004){float c=smoothstep(t-.05,t+.05,bk*1.1-.05)*ln;vec3 sk=F(p-vec2(0.,t*15.+8.5));A=mix(A,mix(sk*.96,vec3(.07,.045,.04),smoothstep(.13,.02,abs(t-bk*1.05))*.9),c);}
 float sq=mouth.z;if(sq>.004){float c=smoothstep(1.-sq-.05,1.-sq+.05,t)*E.r;vec3 sk=F(p+vec2(0.,(1.-t)*16.+4.5));A=mix(A,sk*(1.-.10*smoothstep(.12,.0,abs(t-1.+sq))),c);}
 vec4 q=w/(w.x+w.y+w.z+w.w);q=mix(q,vec4(1.,0.,0.,0.),max(E.r,E.b)*smoothstep(.12,.4,q.x));gl_FragColor=vec4(shade(A*q.x+texture2D(s,vec2(s2.x,1.-s2.y)).rgb*q.y+texture2D(b,vec2(c2.x,1.-c2.y)).rgb*q.z+k*q.w),1.);}`});
 const o=new T.Mesh(HG,m);o.frustumCulled=false;o.gaze=u.gaze.value;o.lid=u.lid.value;o.brow=u.brow.value;o.mouth=u.mouth.value;return o}
/* joints: name, parent, place */
const JN=[['hips',-1,0,-.042,-.037],['spine',0,0,.17,-.05],['chest',1,0,.42,-.05],['neck',2,0,.6,-.05],['aL',2,-.215,.5,-.074],['fL',4,-.271,.229,-.07],['hL',5,-.28,-.011,0],['aR',2,.215,.5,-.074],['fR',7,.271,.229,-.07],['hR',8,.28,-.011,0],['tL',0,-.106,-.085,-.04],['sL',10,-.144,-.456,-.035],['oL',11,-.138,-.837,-.08],['tR',0,.106,-.085,-.04],['sR',13,.144,-.456,-.035],['oR',14,.138,-.837,-.08]];
const HS=.225,HP=[.002,.832,-.014];
/* poses: turns in radians, y lifts the hips. Left and right are as seen from the front */
const POSE={
 /* easy stance: weight on one leg, arms loose */
 relax:{y:-.004,hips:[0,0,.028],spine:[0,0,-.03],chest:[-.02,0,-.012],neck:[0,0,.012],tL:[-.05,-.1,-.075],tR:[.03,.08,.02],sL:[.07,0,0],sR:[.02,0,0],oL:[0,0,.03],oR:[-.04,0,0],aL:[.05,0,-.1],fL:[-.24,.1,.04],hL:[0,.3,0],aR:[.03,0,.12],fR:[-.3,-.12,-.05],hR:[0,-.35,0]},
 stand:{y:0,aL:[0,0,-.1],aR:[0,0,.1],fL:[-.12,0,0],fR:[-.12,0,0]},
 hold:{y:0,aL:[-.35,0,-.05],aR:[-.35,0,.05],fL:[-1.55,-.35,.2],fR:[-1.55,.35,-.2]},
 crouch:{y:-.3,hips:[.42,0,0],spine:[.18,0,0],chest:[.1,0,0],neck:[-.5,0,0],tL:[-1.55,0,-.12],tR:[-1.55,0,.12],sL:[1.75,0,0],sR:[1.75,0,0],oL:[-.62,0,0],oR:[-.62,0,0],aL:[.95,0,-.25],aR:[.95,0,.25],fL:[-.35,0,0],fR:[-.35,0,0]},
 leap:{y:.1,hips:[-.08,0,0],spine:[-.1,0,0],chest:[-.12,0,0],neck:[.1,0,0],tL:[-.95,0,-.1],tR:[.12,0,.1],sL:[1.35,0,0],sR:[.75,0,0],oL:[.5,0,0],oR:[.6,0,0],aL:[-.35,0,-2.35],aR:[-.35,0,2.35],fL:[-.35,0,0],fR:[-.35,0,0]},
 dive:{y:0,hips:[0,0,0],spine:[.12,0,0],chest:[.1,0,0],neck:[-.45,0,0],tL:[.1,0,-.08],tR:[-.2,0,.08],sL:[.35,0,0],sR:[.6,0,0],oL:[.8,0,0],oR:[.8,0,0],aL:[-2.75,0,-.12],aR:[-2.75,0,.12],fL:[-.1,0,0],fR:[-.1,0,0]},
 fall:{y:0,hips:[-.1,0,0],spine:[-.12,0,0],chest:[-.1,0,0],neck:[.15,0,0],tL:[-.7,0,-.45],tR:[-.25,0,.5],sL:[1.05,0,0],sR:[.8,0,0],oL:[.3,0,0],oR:[.3,0,0],aL:[-.3,0,-1.75],aR:[-.3,0,1.85],fL:[-.55,0,0],fR:[-.35,0,0]},
 land:{y:-.36,hips:[.5,0,0],spine:[.2,0,0],chest:[.12,0,0],neck:[-.55,0,0],tL:[-1.75,0,-.3],tR:[-1.6,0,.3],sL:[1.95,0,0],sR:[1.85,0,0],oL:[-.7,0,0],oR:[-.75,0,0],aL:[-.5,0,-1.15],aR:[-.5,0,1.15],fL:[-.3,0,0],fR:[-.3,0,0]},
 wonder:{y:-.012,hips:[0,0,0],chest:[-.04,0,0],tL:[-.05,0,-.03],tR:[-.05,0,.03],sL:[.1,0,0],sR:[.1,0,0],oL:[-.05,0,0],oR:[-.05,0,0],aL:[-.12,0,-.32],aR:[-.12,0,.32],fL:[-1.05,-.5,-.35],fR:[-1.05,.5,.35]},
 scratch:{y:0,chest:[0,0,.04],aL:[0,0,-.12],aR:[-.55,.35,2.05],fL:[-.15,0,0],fR:[-.35,0,1.95]},
 wave:{y:0,aL:[0,0,-.1],fL:[-.15,0,0],aR:[-.1,0,1.75],fR:[-.1,0,1.1]}};
function guy(){const g=new T.Group,J={},L=[];JN.forEach(([n,p,x,y,z])=>{const o=new T.Object3D;const q=p<0?[0,0,0]:JN[p].slice(2);o.position.set(x-q[0],y-q[1],z-q[2]);o.home=o.position.clone();(p<0?g:L[p]).add(o);L.push(o);J[n]=o});
 const M=L.map(()=>new T.Matrix4),inv=JN.map(j=>new T.Matrix4().makeTranslation(-j[2],-j[3],-j[4])),gi=new T.Matrix4;
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{f:{value:tex('bf')},b:{value:tex('bb')},B:{value:M},...light},vertexShader:'uniform mat4 B[16];attribute vec4 ji,jw,ww,fc;attribute vec2 uvb;varying vec2 u;varying vec3 w,k,nn;void main(){vec4 q=jw/(jw.x+jw.y+jw.z+jw.w);mat4 S=B[int(ji.x)]*q.x+B[int(ji.y)]*q.y+B[int(ji.z)]*q.z+B[int(ji.w)]*q.w;u=uvb*1.4-.2;w=ww.xyz;k=fc.rgb;nn=mat3(modelMatrix)*mat3(S)*normal;gl_Position=projectionMatrix*modelViewMatrix*S*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D f,b;varying vec2 u;varying vec3 w,k;'+LIT+'void main(){vec3 q=w/(w.x+w.y+w.z);vec2 v=vec2(u.x,1.-u.y);gl_FragColor=vec4(shade(texture2D(f,v).rgb*q.x+texture2D(b,v).rgb*q.y+k*q.z),1.);}'});
 const body=new T.Mesh(BG,m);body.frustumCulled=false;g.add(body);const hd=head();hd.scale.setScalar(HS);hd.position.set(HP[0],HP[1]-.6,HP[2]+.05);J.neck.add(hd);
 const cg=cuffG(),sg=slvG(),sm=plain('#f3ecdd',1),cm=plain('#efe8d8'),hm=plain();for(const[s,f,h]of[[1,'fL','hL'],[-1,'fR','hR']]){const c=new T.Mesh(cg,cm);const a=new T.Group;a.rotation.set(-.27,0,0);J[f].add(a);const sl=new T.Mesh(sg,sm);a.add(sl);sl.frustumCulled=false;c.position.set(0,-.235,0);a.add(c);const o=new T.Mesh(NG,hm);o.position.set(.0,-.022,.006);o.rotation.x=-.25;o.scale.set(s*1.08,1.08,1.08);J[h].add(o);c.frustumCulled=o.frustumCulled=false}
 const nk=neckMesh();g.add(nk.m);const cl=new T.Mesh(collarG(),plain('#f7f3ea',2));cl.frustumCulled=false;const cb=new T.Group;cb.position.set(0,-.42,.05);cb.add(cl);J.chest.add(cb);
 /* blend named poses: set({crouch:.3,leap:.7}), then look adds to the neck */
 const set=(mix,look=[0,0],more)=>{let s=0;for(const k in mix)s+=mix[k];for(const[n]of JN){const r=[0,0,0];for(const k in mix){const p=POSE[k][n];if(p)for(let i=0;i<3;i++)r[i]+=p[i]*mix[k]/s}if(n==='neck'){r[1]+=look[0]*.95;r[0]+=look[1]*.42;r[2]-=look[0]*.07}if(n==='chest')r[1]+=look[0]*.22;if(more&&more[n])for(let i=0;i<3;i++)r[i]+=more[n][i];J[n].rotation.set(...r)}let y=0;for(const k in mix)y+=POSE[k].y*mix[k]/s;J.hips.position.y=J.hips.home.y+y;{const X=look[2]??look[0],Y=look[3]??look[1];hd.gaze.set(10.5*Math.tanh(X*1.15),(Y<0?4.6:5.4)*Math.tanh(Y*1.15))};sync()};
 const sync=()=>{g.updateMatrixWorld(true);gi.copy(g.matrixWorld).invert();L.forEach((o,i)=>M[i].multiplyMatrices(gi,o.matrixWorld).multiply(inv[i]));nk.bend(M[3],M[2])};
 /* a thin white edge around him, like a sticker */
 const EM=[];const OW={value:.010};g.updateMatrixWorld(true);const todo=[];g.traverse(o=>o.isMesh&&todo.push(o));for(const o of todo){const v=o.material.vertexShader,sc=o===hd?HS:1,m=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,uniforms:{...o.material.uniforms,OW,OA:{value:1}},vertexShader:'uniform float OW;'+v.replace('vec4(P,1.);}',`vec4(P+normal*OW/${sc.toFixed(3)},1.);}`).replace('vec4(position,1.);}','vec4(position+normal*OW,1.);}'),fragmentShader:'uniform float OA;void main(){gl_FragColor=vec4(1.,1.,1.,OA);}'});const e=new T.Mesh(o.geometry,m);e.frustumCulled=false;e.isEdge=true;o.add(e);EM.push(e)}
 const edge=a=>{a=0;for(const e of EM){e.visible=a>.02;e.material.uniforms.OA.value=1}OW.value=.010*a};edge(0);
 set({stand:1});return{g,J,set,head:hd,sync,edge}}
return{ready,head,guy,POSE,light}})();
