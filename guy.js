/* Mohamed in 3D: one sculpture made from his approved picture, one skeleton, a living face */
const guyKit=(()=>{const T=THREE;
const TX={};const tex=k=>TX[k]||(TX[k]=(()=>{const t=new T.Texture,i=new Image;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=GUY.tex[k];t.flipY=false;if(k==='h'||k==='b'){t.minFilter=T.LinearMipmapLinearFilter}else{t.minFilter=T.LinearFilter;t.generateMipmaps=false}t.anisotropy=8;return t})());
const unz=async d=>{return (await fetch(d.z)).arrayBuffer()};
const attr=(g,n,b,o,C,c,s,norm)=>g.setAttribute(n,new T.BufferAttribute(new C(b,o,c*s),s,norm));
const LIT=`uniform vec3 sun;uniform float amb,flash;uniform vec3 tint;varying vec3 nn,vp;
/* studio light: a warm key, a cool soft shadow side, darker underneath, a thin bright edge from behind and a little sheen */
vec3 shade(vec3 c){vec3 N=normalize(nn),V=normalize(cameraPosition-vp),L=normalize(sun);float ou=smoothstep(.0,.16,dot(N,V));if(dot(N,V)<0.)N=-N;float d=dot(N,L),k=smoothstep(-.55,.95,d),e=1.-max(dot(N,V),0.);
 vec3 o=c*mix(vec3(.74,.735,.775),vec3(1.05,1.03,1.),k)*(.93+.07*N.y)*(amb/.745);
 float rim=pow(e,3.)*smoothstep(-.35,.5,N.y+.35*abs(N.x));o+=(c*.45+.09)*rim*ou*vec3(1.,.97,.94);
 float dk=1.-smoothstep(.10,.30,max(c.r,max(c.g,c.b)));o+=dk*vec3(.085,.085,.10)*pow(max(dot(N,normalize(L+V)),0.),14.);
 return mix(o*tint,vec3(1.),flash);}`;
const light={sun:{value:new T.Vector3(-.4,.7,.8)},amb:{value:.745},tint:{value:new T.Color(1,1,1)},flash:{value:0}};
const GE={};
const ready=(async()=>{for(const k of['head','body']){const d=GUY[k],h=await unz(d),o=d.o,n=d.nv,g=GE[k]=new T.BufferGeometry,s=new Uint16Array(h,o.p,n*4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let c=0;c<3;c++)p[i*3+c]=s[i*4+c]/65535*2.2-1.1;g.setAttribute('position',new T.BufferAttribute(p,3));attr(g,'normal',h,o.n,Int8Array,n,4,true);attr(g,'uvb',h,o.b,Uint16Array,n,2,true);attr(g,'ww',h,o.w,Uint8Array,n,4,true);attr(g,'ji',h,o.j,Uint8Array,n,4,false);attr(g,'jw',h,o.k,Uint8Array,n,4,true);g.setIndex(new T.BufferAttribute(new Uint16Array(h,o.i,d.ni),1))}
 for(const k of['h','b','front','eye'])tex(k)})();
/* joints: name, parent, place at rest */
const JN=[['hips',-1,0,-.042,-.037],['spine',0,0,.17,-.05],['chest',1,0,.42,-.05],['neck',2,0,.625,-.05],['aL',2,-.218,.46,-.084],['fL',4,-.279,.162,-.080],['hL',5,-.288,-.080,-.014],['aR',2,.218,.46,-.084],['fR',7,.279,.162,-.080],['hR',8,.288,-.080,-.014],['tL',0,-.110,-.088,-.030],['sL',10,-.130,-.459,-.025],['oL',11,-.146,-.837,-.072],['tR',0,.110,-.088,-.030],['sR',13,.130,-.459,-.025],['oR',14,.146,-.837,-.072]];
/* the same joints where the sculpture was made: arms and legs a little apart */
const BP={aL:[-.218,.46,-.084],fL:[-.4057,.2197,-.0728],hL:[-.5581,.0358,.0053],tL:[-.110,-.088,-.030],sL:[-.134,-.456,-.027],oL:[-.170,-.837,-.078]};for(const k of['a','f','h','t','s','o'])BP[k+'R']=[-BP[k+'L'][0],BP[k+'L'][1],BP[k+'L'][2]];
const HC=[0,.838,0],HS=.225;
/* poses: turns in radians, y lifts the hips. Left and right are as seen from the front */
const POSE={
 /* easy stance: weight on one leg, arms loose */
 relax:{y:-.004,hips:[0,0,.028],spine:[0,0,-.03],chest:[-.02,0,-.012],neck:[0,0,.012],tL:[-.05,-.1,-.035],tR:[.03,.08,-.02],sL:[.07,0,0],sR:[.02,0,0],oL:[0,0,.03],oR:[-.04,0,0],aL:[.06,0,.015],fL:[-.30,.1,.06],hL:[0,.3,0],aR:[.05,0,-.005],fR:[-.38,-.12,-.07],hR:[0,-.35,0]},
 stand:{y:0,tL:[0,0,.03],tR:[0,0,-.03],oL:[0,0,-.03],oR:[0,0,.03],aL:[.03,0,-.01],aR:[.03,0,.01],fL:[-.24,0,.04],fR:[-.24,0,-.04]},
 hold:{y:0,aL:[-.35,0,-.05],aR:[-.35,0,.05],fL:[-1.55,-.35,.2],fR:[-1.55,.35,-.2]},
 crouch:{y:-.3,hips:[.42,0,0],spine:[.18,0,0],chest:[.1,0,0],neck:[-.5,0,0],tL:[-1.55,0,-.12],tR:[-1.55,0,.12],sL:[1.75,0,0],sR:[1.75,0,0],oL:[-.62,0,0],oR:[-.62,0,0],aL:[.95,0,-.25],aR:[.95,0,.25],fL:[-.35,0,0],fR:[-.35,0,0]},
 leap:{y:.1,hips:[-.08,0,0],spine:[-.1,0,0],chest:[-.12,0,0],neck:[.1,0,0],tL:[-.95,0,-.1],tR:[.12,0,.1],sL:[1.35,0,0],sR:[.75,0,0],oL:[.5,0,0],oR:[.6,0,0],aL:[-.35,0,-2.05],aR:[-.35,0,2.05],fL:[-.35,0,0],fR:[-.35,0,0]},
 dive:{y:0,hips:[0,0,0],spine:[.12,0,0],chest:[.1,0,0],neck:[-.45,0,0],tL:[.1,0,-.08],tR:[-.2,0,.08],sL:[.35,0,0],sR:[.6,0,0],oL:[.8,0,0],oR:[.8,0,0],aL:[-2.75,0,-.12],aR:[-2.75,0,.12],fL:[-.1,0,0],fR:[-.1,0,0]},
 fall:{y:0,hips:[-.1,0,0],spine:[-.12,0,0],chest:[-.1,0,0],neck:[.15,0,0],tL:[-.7,0,-.45],tR:[-.25,0,.5],sL:[1.05,0,0],sR:[.8,0,0],oL:[.3,0,0],oR:[.3,0,0],aL:[-.3,0,-1.75],aR:[-.3,0,1.85],fL:[-.55,0,0],fR:[-.35,0,0]},
 land:{y:-.36,hips:[.5,0,0],spine:[.2,0,0],chest:[.12,0,0],neck:[-.55,0,0],tL:[-1.75,0,-.3],tR:[-1.6,0,.3],sL:[1.95,0,0],sR:[1.85,0,0],oL:[-.7,0,0],oR:[-.75,0,0],aL:[-.5,0,-1.15],aR:[-.5,0,1.15],fL:[-.3,0,0],fR:[-.3,0,0]},
 wonder:{y:-.012,hips:[0,0,0],chest:[-.04,0,0],tL:[-.05,0,-.03],tR:[-.05,0,.03],sL:[.1,0,0],sR:[.1,0,0],oL:[-.05,0,0],oR:[-.05,0,0],aL:[-.12,0,-.32],aR:[-.12,0,.32],fL:[-1.05,-.5,-.35],fR:[-1.05,.5,.35]},
 scratch:{y:0,chest:[0,0,.04],aL:[0,0,-.12],aR:[-.55,.35,2.05],fL:[-.15,0,0],fR:[-.35,0,1.95]},
 wave:{y:0,aL:[.03,0,-.01],fL:[-.24,0,.04],aR:[-.1,0,1.5],fR:[-.1,0,1.3]}};
/* his face: brows, lids, gaze, smile and jaw are moved inside the picture, live.
   brow = left, right, inner ends, eyes wide; mouth = smile, open, squint, pupil size; lid = left, right */
/* sampled inside the covered part of a pixel only, so no neighbour in the atlas can shine through an edge */
const UV='\n#if __VERSION__>=300\ncentroid varying vec2 u;\n#else\nvarying vec2 u;\n#endif\n';
const SK='uniform mat4 B[16];attribute vec4 ji,jw,ww;attribute vec2 uvb;varying vec3 nn,vp;'+UV;
const SB='vec4 q=jw/(jw.x+jw.y+jw.z+jw.w);mat4 S=B[int(ji.x)]*q.x+B[int(ji.y)]*q.y+B[int(ji.z)]*q.z+B[int(ji.w)]*q.w;u=uvb;nn=mat3(modelMatrix)*mat3(S)*normal;';
const FACE={vertexShader:SK+`uniform vec4 mouth;varying vec2 a;varying float w;void main(){${SB}w=ww.x;
 /* where this point lies in the picture of the face */
 a=vec2(206.+(position.x*1027.8427+(1.4183)),266.+(position.y*(-1027.8427)+(846.4466)));vec3 P=position;float fr=smoothstep(.02,.09,position.z);
 P.y-=max(mouth.y,0.)*.00105*smoothstep(384.,436.,a.y)*(1.-smoothstep(462.,500.,a.y))*exp(-pow((a.x-206.)/82.,2.))*fr;P.z+=max(mouth.x,0.)*.0004*(exp(-pow(length((a-vec2(138.,330.))/vec2(24.,22.)),2.))+exp(-pow(length((a-vec2(274.,330.))/vec2(24.,22.)),2.)))*fr;
 vp=(modelMatrix*S*vec4(P,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*S*vec4(P,1.);}`,
 fragmentShader:'uniform sampler2D t,f,e;uniform vec2 gaze,lid;uniform vec4 brow,mouth;varying vec2 a;varying float w;'+UV+LIT+`
vec3 F(vec2 p){vec2 q=((p-vec2(206.,266.))/.4539+vec2(701.5-430.,580.-330.))/vec2(540.,680.);return texture2D(f,q).rgb;}float G(vec2 p,vec2 c,vec2 r){p=(p-c)/r;return exp(-dot(p,p));}
void main(){vec3 base=texture2D(t,u,-.6).rgb;float k=smoothstep(.25,.75,w)*(1.-smoothstep(92.,106.,abs(a.x-206.)))*smoothstep(160.,172.,a.y)*(1.-smoothstep(424.,440.,a.y));
 if(k<.004){gl_FragColor=vec4(shade(base),1.);return;}
 vec2 p0=a,p=p0;float L=step(p0.x,206.);vec2 C=mix(vec2(260.6,265.2),vec2(147.8,265.4),L);
 /* brows and lids */
 float up=mix(brow.y,brow.x,L),inn=exp(-pow((p0.x-206.)/34.,2.)),bz=smoothstep(170.,204.,p0.y)*(1.-smoothstep(236.,251.,p0.y));p.y+=(up*(1.-.45*inn)+brow.z*inn)*bz*(1.-smoothstep(88.,106.,abs(p0.x-206.)));
 float eg=G(p0,C,vec2(38.,15.));p.y=mix(p.y,C.y+(p.y-C.y)/(1.+.40*brow.w),eg);
 /* smile: corners go up and out, cheeks follow */
 vec2 cl=vec2(154.9,373.),cr=vec2(256.2,371.5);float sl=G(p0,cl,vec2(23.,17.)),sr=G(p0,cr,vec2(23.,17.));p+=mouth.x*.85*(sl*vec2(.75,1.)+sr*vec2(-.75,1.));p.y+=max(mouth.x,0.)*.35*(G(p0,vec2(140.,325.),vec2(28.,24.))+G(p0,vec2(272.,325.),vec2(28.,24.)));
 /* jaw */
 float u1=(p.x-205.6)/mix(49.,43.,clamp(mouth.y/14.-mouth.x*.1,0.,1.)),U=abs(p.x-205.6)/51.,ly=379.3-mix(6.4,8.6,step(205.6,p.x))*pow(U,3.5)+1.1*exp(-pow((p.x-205.6)/9.,2.)),g=max(mouth.y,0.)*pow(max(0.,1.-u1*u1),.8),q1=p.y-ly,D=52.;float in_=0.;vec3 deep=vec3(0.);
 if(q1>0.&&g>.01){in_=(1.-smoothstep(g-1.,g+.3,q1))*smoothstep(0.,1.2,q1);float v=q1/max(g,.01);deep=mix(vec3(.14,.03,.03),vec3(.62,.24,.22),smoothstep(.62,.98,v)*(1.-.6*u1*u1));
  /* a joyful mouth shows the upper teeth */
  float th=smoothstep(.5,3.,mouth.x)*(1.-smoothstep(4.6*(1.-.5*u1*u1)-.5,4.6*(1.-.5*u1*u1)+.4,q1));vec3 tc=vec3(.95,.92,.88)*(1.-.35*u1*u1)*(.80+.20*smoothstep(0.,2.2,q1));tc*=1.-.10*smoothstep(.36,.5,abs(fract((p.x-205.6)/7.2)-.5));deep=mix(deep,tc,th);deep*=.62+.38*smoothstep(0.,.22,v);if(q1<D)p.y=ly+max(0.,q1-g)*D/(D-g);}
 vec3 A=F(p);A=mix(A,deep,in_*smoothstep(.15,1.6,g));
 /* eyes */
 vec2 ev=(p-vec2(110.,235.))/vec2(200.,65.);vec4 E=vec4(0.);if(ev.x>0.&&ev.y>0.&&ev.x<1.&&ev.y<1.)E=texture2D(e,ev);float t_=E.g,r0=12.6;
 vec2 I=C+gaze,d=(p0-I)/r0;d.x/=sqrt(max(.2,1.-pow(gaze.x/26.,2.)));d.y/=sqrt(max(.2,1.-pow(gaze.y/26.,2.)));float r=length(d),pu=.45*(1.+mouth.w);
 float ou=mix(p.x-C.x,C.x-p.x,L);vec3 wh=vec3(.885,.835,.82)*(1.-.16*smoothstep(8.,26.,ou));wh=mix(wh,vec3(.80,.55,.50),.45*smoothstep(20.,27.,-ou));
 vec3 ir=mix(vec3(.15,.06,.04),mix(vec3(.60,.30,.13),vec3(.52,.20,.09),smoothstep(-.4,.6,d.x)),smoothstep(-.45,.85,d.y))*(.93+.07*sin(atan(d.y,d.x)*23.));ir=mix(ir,vec3(.09,.03,.025),smoothstep(.76,1.,r)*.9);ir=mix(vec3(.012,.008,.010),ir,smoothstep(pu-.05,pu+.06,r));
 vec3 ey=mix(ir,wh,smoothstep(.96,1.06,r));ey*=mix(.40,1.,smoothstep(-.04,.36,t_));
 vec2 h=p0-(C+gaze*.72+vec2(5.9,-3.6));ey=mix(ey,vec3(1.),1.-smoothstep(1.7,2.5,length(h*vec2(.92,1.05))));
 A=mix(A,ey,E.r);
 /* lids: the upper one follows the look down and blinks, the lower one lifts with a smile */
 float bk=clamp(mix(lid.y,lid.x,L)+max(0.,gaze.y)*.030-brow.w*.05,0.,1.1),ln=mix(E.r,E.b,smoothstep(.02,.16,bk));if(bk>.004){float c=smoothstep(t_-.05,t_+.05,bk*1.1-.05)*ln;vec3 sk=F(vec2(p.x,mix(p.y-t_*17.,p.y-t_*17.,1.)-5.2));A=mix(A,mix(sk*.97,vec3(.07,.035,.03),smoothstep(.13,.02,abs(t_-bk*1.05))*.9),c);}
 float sq=mouth.z;if(sq>.004){float c=smoothstep(1.-sq-.05,1.-sq+.05,t_)*E.r;vec3 sk=F(p+vec2(0.,(1.-t_)*15.+4.));A=mix(A,sk*(1.-.10*smoothstep(.12,.0,abs(t_-1.+sq))),c);}
 gl_FragColor=vec4(shade(mix(base,A,k)),1.);}`};
const CLOTH={vertexShader:SK+`void main(){${SB}vp=(modelMatrix*S*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*S*vec4(position,1.);}`,fragmentShader:'uniform sampler2D t;'+UV+LIT+'void main(){gl_FragColor=vec4(shade(texture2D(t,u,-.6).rgb),1.);}'};
function guy(){const g=new T.Group,J={},L=[];JN.forEach(([n,p,x,y,z])=>{const o=new T.Object3D;const q=p<0?[0,0,0]:JN[p].slice(2);o.position.set(x-q[0],y-q[1],z-q[2]);o.home=o.position.clone();(p<0?g:L[p]).add(o);L.push(o);J[n]=o});
 /* the way back from the sculpture's pose to each resting bone */
 const M=L.map(()=>new T.Matrix4),at=(n,k)=>new T.Vector3(...(k?JN.find(j=>j[0]===n).slice(2):BP[n])),NX={a:'f',f:'h',t:'s',s:'o'};
 const inv=JN.map(j=>{const n=j[0],b=BP[n];if(!b)return new T.Matrix4().makeTranslation(-j[2],-j[3],-j[4]);const q=new T.Quaternion,t=n[0]==='h'?'f':n[0],m=NX[t];if(m){const s=n[1];q.setFromUnitVectors(at(m+s,1).sub(at(t+s,1)).normalize(),at(m+s).sub(at(t+s)).normalize())}return new T.Matrix4().compose(new T.Vector3(...b),q,new T.Vector3(1,1,1)).invert()}),gi=new T.Matrix4;
 const fu={t:{value:tex('h')},f:{value:tex('front')},e:{value:tex('eye')},B:{value:M},gaze:{value:new T.Vector2},lid:{value:new T.Vector2},brow:{value:new T.Vector4},mouth:{value:new T.Vector4},...light};
 for(const[k,s,u]of[['body',CLOTH,{t:{value:tex('b')},B:{value:M},...light}],['head',FACE,fu]]){const m=new T.Mesh(GE[k],new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,...s}));m.frustumCulled=false;g.add(m)}
 const hd=new T.Object3D;hd.scale.setScalar(HS);hd.position.set(HC[0],HC[1]-JN[3][3],HC[2]-JN[3][4]);J.neck.add(hd);hd.gaze=fu.gaze.value;hd.lid=fu.lid.value;hd.brow=fu.brow.value;hd.mouth=fu.mouth.value;
 /* blend named poses: set({crouch:.3,leap:.7}), then look adds to the neck */
 const set=(mix,look=[0,0],more)=>{let s=0;for(const k in mix)s+=mix[k];for(const[n]of JN){const r=[0,0,0];for(const k in mix){const p=POSE[k][n];if(p)for(let i=0;i<3;i++)r[i]+=p[i]*mix[k]/s}if(n==='neck'){r[1]+=look[0]*.95;r[0]+=look[1]*.42;r[2]-=look[0]*.07}if(n==='chest')r[1]+=look[0]*.22;if(more&&more[n])for(let i=0;i<3;i++)r[i]+=more[n][i];if(n[0]==='a'){/* the shoulder itself lifts with a raised arm */const s=n==='aL'?-1:1,u=Math.max(0,Math.min(1,(Math.abs(r[2])-.7)/1.5)),h=J[n].home;J[n].position.set(h.x-s*.028*u,h.y+.040*u,h.z)}J[n].rotation.set(...r)}let y=0;for(const k in mix)y+=POSE[k].y*mix[k]/s;J.hips.position.y=J.hips.home.y+y;{const X=look[2]??look[0],Y=look[3]??look[1];hd.gaze.set(9.6*Math.tanh(X*1.15),(Y<0?4.2:5)*Math.tanh(Y*1.15))};sync()};
 const sync=()=>{g.updateMatrixWorld(true);gi.copy(g.matrixWorld).invert();L.forEach((o,i)=>M[i].multiplyMatrices(gi,o.matrixWorld).multiply(inv[i]))};
 J.neck.scale.setScalar(1.10);J.neck.position.y-=.034;J.neck.position.z+=.004;const edge=()=>{};set({stand:1});return{g,J,set,head:hd,sync,edge}}
return{ready,guy,POSE,light}})();
