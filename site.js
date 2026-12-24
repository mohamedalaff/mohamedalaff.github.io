{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;

/* ---------- films ---------- */
const FILMS=[
['story',1256795173,'The Story Behind, Dubai season promo','Edit, colour, kinetic typography and sound mix'],
['cb',1069395985,'Coldwell Banker Egypt, company brand film','Edit and colour grade'],
['takes',1256795593,'All It Takes, for Mohamed Oka','Edit, colour and kinetic typography'],
['nabeeh',1183701944,'Nabeeh, crafted with Saudi precision','Edit and colour grade'],
['farm',1249715138,'Tata Batata, from farm to table','AI commercial',1],
['eye',1235948224,'Real estate lifestyle film','Creative direction, edit and grade',1],
['carely',1213826593,'Carely','Paper cut-out animation ad',1],
['sofa',1243814719,'Ammar Designs, black sofa','Product film',1],
['saudi',1184542390,'Nabeeh, Saudi Founding Day','AI film: direction, edit and grade',1]];
$('#films').innerHTML=FILMS.map(([k,id,t,r,v],i)=>`<a ${v?'class="v"':''} style="--r:${[-1.2,.9,.7,-1,-1.6,1.2,-.8,1.7,-1.1][i]}deg" href="https://vimeo.com/${id}" data-id="${id}" target="_blank" rel="noopener"><figure><img src="${IMG[k]}" alt=""></figure><h3>${t}</h3><p>${r}</p></a>`).join('');
/* On the site's own address films play in the page; inside a frame that blocks players the button opens them. */
const dlg=$('#dlg'),EMB=self===top;
function openItem(q){const[k,ar,t,d,u,v]=q,vm=(u.match(/vimeo\.com\/(\d+)/)||[])[1];dlg.querySelector('section').innerHTML=(EMB&&vm?`<iframe src="https://player.vimeo.com/video/${vm}?autoplay=1" title="${t}" style="--ar:${vm==="1069395985"?1.902:ar<1?.5625:1.778}" allow="autoplay; fullscreen; picture-in-picture"></iframe>`:`<img src="${IMG[k]}" alt="" style="aspect-ratio:${ar}">`)+`<div><h2>${t}</h2><p>${d}</p>${v?`<p><b>${v}</b> views on Instagram</p>`:''}<a class="pill" href="${u}" target="_blank" rel="noopener">${vm?'Watch on Vimeo':'Watch on Instagram'}</a></div>`;dlg.showModal()}
$('#films').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||!EMB||!dlg.showModal||e.metaKey||e.ctrlKey)return;e.preventDefault();const f=FILMS.find(q=>q[1]==a.dataset.id);openItem([f[0],f[4]?.6:1.78,f[2],f[3],a.href])});
dlg.querySelector('button').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.addEventListener('close',()=>dlg.querySelector('section').innerHTML='');
$('#rl').innerHTML=[['r_prompt','DYaO_E-ofvM','428K views','Never hunt for a video prompt again'],['r_edit','Df-OwE-h474','353K views','Claude Code edits a whole reel'],['r_plug','Df77MQKIUB1','172K views','5 free plugins for Claude Code'],['r_4k','DUWQ7lniAdE','172K views','Stop ruining your 4K on export'],['r_log','DZLK49mIpPc','106K views','Shooting in Log and colouring it'],['r_models','DgF7PIVoNdh','105K views','15 AI models, one free API'],['r_motion','DgnxAZookLW','68K views','Better motion graphics with Claude'],['r_phone','DhD-WRqP5B_','53K views','Claude can now use your phone']].map(([k,id,v,t])=>`<a href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener"><img src="${IMG[k]}" alt=""><b>${v}</b><span>${t}</span></a>`).join('');
if(matchMedia('(pointer:coarse)').matches){const c=$('#cp');c.href=$('#em a').href+'?subject=Project%20with%20Mohamed%20Alaff';c.removeAttribute('target')}

/* ---------- scroll position and timeline ---------- */
const S=$$('.s'),COL=['#ece5d8','#0f6272','#0b2034','#b8431b','#c6d5dc','#e79c88','#b8431b'],PAGE=['#ece5d8','#1a8092','#16344f','#d2562a','#f4f7f8','#f6c6b7'],CLIP=['#a63a10','#0b4d5a','#24537a','#b8431b','#4d6672','#a94a39','#8a2f10'],DARK=[1,0,0,0,1,1,0];
const bar=$('#tl>div'),ph=$('#ph');
const veil=document.body.appendChild(document.createElement('div'));veil.id='veil';
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;const id=a.getAttribute('href').slice(1),q=id==='top'?null:document.getElementById(id);if(id!=='top'&&!q)return;e.preventDefault();
 veil.style.background=q?'var(--'+(id==='contact'?'red':'ink')+')':'#cfc6b5';veil.className='on';scrollTo({top:q?q.getBoundingClientRect().top+scrollY:0,behavior:'instant'});if(window.snap)snap();if(q){q.tabIndex=-1;q.focus({preventScroll:true})}
 const off=()=>{veil.className=''};requestAnimationFrame(()=>requestAnimationFrame(off));setTimeout(off,350)});
S.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s.dataset.n;b.style.background=CLIP[i];b.onclick=()=>{scrollTo({top:i?s.offsetTop+(TCH?.12*s.offsetHeight:innerHeight*.35):0,behavior:TCH?'instant':'auto'});if(TCH)A=rawA()};bar.insertBefore(b,ph)});
const clips=$$('#tl button');let target=0,cur=0,scene=-1,hudW=-1;
const TCH=matchMedia('(pointer:coarse)').matches;if(TCH)document.documentElement.classList.add('ph');
/* phones: the scroll drives the story exactly as on a laptop. A is the scroll position, followed smoothly, so a fast flick plays instead of jumping */
let A=-1;const rawA=()=>{const y=scrollY,I=$('#intro'),h=I?I.offsetHeight:0;if(h>50&&y<I.offsetTop+h)return clamp((y-I.offsetTop)/h)-1;let i=0;for(let k=0;k<S.length;k++)if(S[k].offsetTop<=y+1)i=k;return Math.min(6.999,i+clamp((y-S[i].offsetTop)/S[i].offsetHeight))};
const onTone=i=>{const L=window.live,t=window.bookTone;if(!TCH||i===6||!t||L&&L.solid)return DARK[i];if(i===5&&A>5.9)return 0;const v=parseInt(t.slice(1),16);return .3*(v>>16)+.59*(v>>8&255)+.11*(v&255)>135?1:0};
function read(){const y=scrollY;let i=S.findLastIndex?S.findLastIndex(s=>s.offsetTop<=y+1):S.reduce((a,s,k)=>s.offsetTop<=y+1?k:a,0);i=Math.max(0,i);
 const f_=S[i].offsetHeight>50?clamp((y-S[i].offsetTop)/S[i].offsetHeight):0;target=Math.min(i+(i?f_:.26+.74*f_),6.999);
 if(TCH){i=clamp(Math.floor(A),0,6);const q=A<0?0:A-i;target=Math.min(i+(i?q:.26+.74*q),6.999)}
 const b=clips[i];ph.style.left=b.offsetLeft+b.offsetWidth*(target-i)+'px';
 const past=$('#work').getBoundingClientRect().top;$('#tl').classList.toggle('off',past<innerHeight*.98);$$('.tg').forEach(q=>q.style.visibility=i===6&&past>innerHeight*.9?'visible':'hidden');
 const h=past<50?($('#exp').getBoundingClientRect().top<40&&$('#contact').getBoundingClientRect().top>40?1:0):onTone(i);
 if(h!==hudW){hudW=h;document.documentElement.style.setProperty('--hud',h?'#17130f':'#fff');document.documentElement.style.setProperty('--hudi',h?'#fff':'#0d0d0e')}
 if(i!==scene){scene=i;clips.forEach((c,k)=>k===i?c.setAttribute('aria-current','true'):c.removeAttribute('aria-current'))}bars()}
const hdr=$('header'),LOW=[['#work','#0d0d0e'],['#cr','#b8431b'],['#sv','#0d0d0e'],['#tools','#0f6272'],['#exp','#f3f1ec']].map(([q,c])=>[$(q),c]),meta=$('meta[name=theme-color]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'theme-color'}));let tA='',tB='';const eg={};const edge=(n,c)=>{const o=eg[n],t=performance.now();if(!TCH||o&&(o.c===c||t-o.t<140))return;const e=document.createElement('i');e.className='eg '+n;e.style.backgroundColor=c;document.body.append(e);if(o)o.e.remove();eg[n]={e,c,t}};
function bars(){const y=30,H=innerHeight;let a=null,b=null;for(const[e,c]of LOW){const q=e.getBoundingClientRect();if(q.top<=y&&q.bottom>y)a=c;if(q.top<=H-2&&q.bottom>H-2)b=c}hdr.style.background=a||'none';
 const ct=$('#contact').getBoundingClientRect(),ft=$('footer').getBoundingClientRect(),L=window.live;let up=a,dn=b;if(!up)up=ct.top<=y?'#d42b1e':L&&L.solid&&L.tone?L.tone:scene===6?COL[6]:window.bookTone||COL[scene];if(!dn)dn=ft.top<H-2?'#0d0d0e':ct.top<H-2?'#d42b1e':scene===6&&!(L&&L.solid)?(cur>6.12?'#f08a35':COL[6]):up;
 if(TCH){const v=A>5.73&&A<6.27&&!a&&!(L&&L.solid)?'0':'1';if(hdr.style.opacity!==v){hdr.style.opacity=v;hdr.style.pointerEvents=v==='0'?'none':''}}const dm=document.querySelector('dialog[open]');edge('et',dm?'#0d0d0e':up);edge('eb',dm?'#0d0d0e':dn);if(up!==tA){tA=up;meta.content=up;$('#set').style.backgroundColor=up;const l=$('#live');if(l)l.style.backgroundColor=up}if(dn!==tB){tB=dn;document.documentElement.style.setProperty('background',dn,'important');document.body.style.setProperty('background',dn,'important')}}
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);read();

/* ---------- sound: plucked strings that build up with the story ---------- */
let ac,out,next=0,step=0,on=false;const bufs={};
const pluck=(f,t,g)=>{const sr=ac.sampleRate,k=Math.round(f);if(!bufs[k]){const n=Math.round(sr/f),L=sr*2.4|0,b=ac.createBuffer(1,L,sr),d=b.getChannelData(0);let p=0;for(let i=0;i<n;i++){p=.55*p+.45*(Math.random()*2-1);d[i]=p*1.7}for(let i=n;i<L;i++)d[i]=.4985*(d[i-n]+d[i-n+1>i?i-1:i-n+1]);bufs[k]=b}
 const s=ac.createBufferSource(),v=ac.createGain();s.buffer=bufs[k];v.gain.value=g;s.connect(v).connect(out);s.start(t)};
const N=n=>110*2**(n/12),CH=[[0,7,12,15,19,15,12,7],[-4,3,8,12,15,12,8,3],[3,10,15,19,22,19,15,10],[-2,5,10,14,17,14,10,5]];
function play(){if(!on)return;while(next<ac.currentTime+.25){const c=CH[(step>>3)%4],k=step%8,s=scene;
 {const one=s===0;if(!one||k===0||k===4)pluck(N(c[k]),next,one?.3:.26);
  if(s>=1&&k===0)pluck(N(c[0]-12),next,.42);if(s>=2&&(k===2||k===6))pluck(N(c[2]+12),next,.13);if(s>=3&&k%2)pluck(N(c[4]+12),next+.01,.1)}
 next+=.27;step++}setTimeout(play,70)}
const swish=()=>{if(!on)return;const n=ac.sampleRate*.5|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)**2*.35;const s=ac.createBufferSource(),q=ac.createBiquadFilter();q.type='bandpass';q.Q.value=.7;q.frequency.setValueAtTime(900,ac.currentTime);q.frequency.linearRampToValueAtTime(3200,ac.currentTime+.4);s.buffer=b;s.connect(q).connect(ac.destination);s.start()};
$('#snd').onclick=e=>{on=!on;if(!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createBiquadFilter();out.type='lowpass';out.frequency.value=3400;const m=ac.createGain();m.gain.value=.8;out.connect(m).connect(ac.destination)}
 on?ac.resume():ac.suspend();next=ac.currentTime+.05;e.currentTarget.textContent=on?'Sound on':'Sound off';e.currentTarget.setAttribute('aria-pressed',on);play()};

/* ---------- the album: a pop-up book in 3D ---------- */
try{
const T=THREE,cv=$('#set'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.setClearColor('#ece5d8');R.clear();
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const W=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,120);W.background=new T.Color(COL[0]);
const hemi=new T.HemisphereLight('#fff','#a59a94',.6),sun=new T.DirectionalLight('#fff1dc',.72);sun.castShadow=true;{const m=TCH?1024:innerWidth<800?2048:4096;sun.shadow.mapSize.set(m,m)};Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sun.shadow.radius=4;sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;
sun.position.set(-6,12,5);const rim=new T.DirectionalLight('#cfe6ff',.22);rim.position.set(8,5,-7);const fill=new T.DirectionalLight('#fff',.42);fill.position.set(1,4,12);W.add(hemi,sun,rim,fill);
const M=(c,r=.6,m=0,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...x});
const add=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const cyl=(a,b,h,s=32)=>new T.CylinderGeometry(a,b,h,s),sph=(r,s=32)=>new T.SphereGeometry(r,s,s*.7|0);
const rb=(w,h,d,r=.08,b=.03)=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;r=Math.min(r,x,y);s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
 const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-d/2+b);return g};
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;t.x=x;return t};
const rod=(p,a,b,r,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=add(p,cyl(r,r,A.distanceTo(B),16),m);o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o};

const blk=M('#17171a',.42,.25),dk=M('#2b2b30',.5,.3),metal=M('#ccd0d5',.4,.12),white=M('#fbfaf6',.35),red=M('#d42b1e',.45),wood=M('#b56a2d',.5),woodD=M('#4a2817',.55);

/* camera rig with monitor */
const pics={};Object.entries(IMG).forEach(([k,s])=>{const i=new Image;i.onload=()=>{pics[k]=i;(tex[k]||[]).forEach(f=>f(i))};i.src=s});const tex={};
const scr=canvas(1280,720,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h)}),REEL=['story','cb','takes','nabeeh'];
let last=-1,FLOOD='#b8431b';
function reel(t,flood){const x=scr.x,n=Math.floor(t/1.7)%4,key=n+Math.floor(t*12)/1000+flood;if(key===last)return;last=key;const im=pics[REEL[n]];x.globalAlpha=1;
 if(im){const z=1+.05*((t/1.7)%1),w=1280*z,h=720*z;x.drawImage(im,(1280-w)/2,(720-h)/2,w,h)}
 x.strokeStyle='#ffffffb0';x.lineWidth=3;for(const[a,b,c,d]of[[60,60,1,1],[1220,60,-1,1],[60,660,1,-1],[1220,660,-1,-1]]){x.beginPath();x.moveTo(a+c*70,b);x.lineTo(a,b);x.lineTo(a,b+d*50);x.stroke()}
 x.fillStyle='#ff3b2b';x.beginPath();x.arc(1090,105,13,0,7);x.fill();x.fillStyle='#fff';x.font='700 32px Arial';x.fillText('REC',1115,117);
 if(flood){x.globalAlpha=flood;x.fillStyle=FLOOD;x.fillRect(0,0,1280,720);x.globalAlpha=1}scr.needsUpdate=true}
function rig(p){const g=new T.Group(),h=new T.Group();p.add(g);h.position.y=2.15;g.add(h);
 for(const a of[.5,2.6,4.7]){rod(g,[0,2,0],[Math.sin(a)*1.25,.03,Math.cos(a)*1.25],.055,blk);rod(g,[Math.sin(a)*.62,1.03,Math.cos(a)*.62],[Math.sin(a)*1.25,.03,Math.cos(a)*1.25],.075,dk);add(g,sph(.09,16),red,Math.sin(a)*1.25,.08,Math.cos(a)*1.25)}
 add(g,cyl(.24,.3,.3),dk,0,2.02,0);rod(h,[.2,-.05,.2],[.95,-.75,1.15],.035,blk);add(h,cyl(.06,.06,.4),dk,.88,-.68,1.06,.9,.6,0);
 add(h,rb(1.05,.95,1.5,.12,.05),blk,0,.55,-.45);add(h,rb(.86,.2,1.2,.08,.03),dk,0,1.08,-.45);
 add(h,cyl(.4,.4,.75),dk,0,.55,-1.5,Math.PI/2);add(h,cyl(.5,.44,.5),blk,0,.55,-2,Math.PI/2);add(h,cyl(.425,.425,.1),red,0,.55,-1.42,Math.PI/2);
 rod(h,[0,1.1,-.9],[0,1.42,-.9],.05,blk);rod(h,[0,1.42,-1],[0,1.42,.15],.07,dk);
 rod(h,[-.62,1.25,.1],[-.62,1.25,-1.5],.085,M('#3b3b40',.95));
 const m=new T.Group();m.position.set(0,1.45,.62);h.add(m);add(m,rb(3.5,2.1,.2,.14,.04),blk);add(m,cyl(.07,.07,.5),metal,0,-1.1,-.1);
 const s=add(m,new T.PlaneGeometry(3.2,1.8),new T.MeshBasicMaterial({map:scr,fog:false}),0,0,.102);s.castShadow=s.receiveShadow=false;
 const l=add(m,sph(.055,16),new T.MeshBasicMaterial({color:'#ff4a36'}),1.55,.98,.1);l.castShadow=false;
 for(let i=0;i<4;i++)add(m,cyl(.045,.045,.05),metal,-1.5+i*.17,-.975,.1,Math.PI/2);return{g,h,m}}



const edit=n=>canvas(640,400,(x,w,h)=>{x.fillStyle='#17181b';x.fillRect(0,0,w,h);x.fillStyle='#2d3036';x.fillRect(16,16,390,215);x.fillRect(422,16,202,215);const c=['#d42b1e','#2f9fb3','#e9a94f','#f0b9a8'];
 for(let r=0;r<4;r++){x.fillStyle='#24262b';x.fillRect(16,247+r*35,608,30);if(n>1)for(let i=0,p=20+r*30;p<560;i++){const l=60+((i*53+r*37)%90);x.fillStyle=c[(i+r)%4];x.fillRect(p,250+r*35,l,24);p+=l+5}else if(!r){x.fillStyle=c[0];x.fillRect(150,250,120,24)}}
 x.fillStyle='#fff';x.fillRect(n>1?320:210,240,3,146);x.beginPath();x.moveTo(190,95);x.lineTo(240,124);x.lineTo(190,153);x.fill()});
function laptop(p,x,y,z,ry,n,s=1){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);p.add(g);add(g,rb(2,1.35,.09,.1,.02),metal,0,.05,0,-Math.PI/2);add(g,new T.PlaneGeometry(1.72,.62),dk,0,.099,-.22,-Math.PI/2);
 const l=new T.Group();l.position.set(0,.09,-.66);l.rotation.x=-.24;g.add(l);add(l,rb(2,1.3,.06,.08,.02),metal,0,.65,0);const e=add(l,new T.PlaneGeometry(1.86,1.16),new T.MeshBasicMaterial({map:edit(n)}),0,.66,.034);e.castShadow=false;return g}

/* guitar */
function guitar(p){const g=new T.Group(),s=new T.Shape();s.moveTo(0,-1.25);s.bezierCurveTo(1.15,-1.25,1.2,-.15,.68,.12);s.bezierCurveTo(.5,.25,.6,.42,.72,.62);s.bezierCurveTo(.95,1.12,.4,1.3,0,1.22);s.bezierCurveTo(-.4,1.3,-.95,1.12,-.72,.62);s.bezierCurveTo(-.6,.42,-.5,.25,-.68,.12);s.bezierCurveTo(-1.2,-.15,-1.15,-1.25,0,-1.25);
 const b=new T.ExtrudeGeometry(s,{depth:.36,bevelSize:.035,bevelThickness:.035,bevelSegments:4,curveSegments:28});add(g,b,[M('#d98f43',.32),M('#7a3d1a',.4)]);
 add(g,cyl(.31,.31,.02,48),woodD,0,.3,.4,Math.PI/2);add(g,new T.TorusGeometry(.34,.022,10,48),white,0,.3,.405);add(g,rb(.72,.13,.07,.03,.01),woodD,0,-.6,.43);
 add(g,rb(.25,2.35,.1,.03,.01),woodD,0,1.92,.43);for(let i=0;i<11;i++)add(g,new T.BoxGeometry(.235,.014,.012),metal,0,1+i*.19,.487);add(g,rb(.36,.62,.1,.06,.01),M('#7a3d1a',.4),0,3.36,.39,-.12);
 for(let i=0;i<6;i++){const o=add(g,cyl(.006,.006,3.68,6),metal,-.085+i*.034,1.23,.5);o.castShadow=false;add(g,cyl(.035,.035,.12,12),metal,i<3?-.22:.22,3.18+(i%3)*.17,.38,0,0,Math.PI/2)}p.add(g);return g}


const BC=COL.slice(0,6),PW=5,PH=6.5,bk=new T.Group();W.add(bk);
{const f=new T.Mesh(new T.PlaneGeometry(90,60),new T.ShadowMaterial({opacity:.3}));f.rotation.x=-Math.PI/2;f.position.y=-.52;f.receiveShadow=true;W.add(f)}
/* paper grain shared by everything printed */
const grain=document.createElement('canvas');grain.width=grain.height=512;{const x=grain.getContext('2d'),d=x.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}x.putImageData(d,0,0);x.lineWidth=1;for(let i=0;i<220;i++){x.strokeStyle=i%2?'#ffffff16':'#00000012';x.beginPath();const a=Math.random()*512,b=Math.random()*512;x.moveTo(a,b);x.quadraticCurveTo(a+20*Math.random(),b+12,a+26*Math.random()-10,b+20*Math.random());x.stroke()}}
const TW=1400,TH=1820,INK=['#fff','#fff','#fff','#fff','#14222a','#2a0f08'],SX=i=>S[i];
const HAND=['','nice to meet you','frame by frame','@mohamed_alaff','right now','all in one'];
function wrap(x,t,w){const o=[];let l='';for(const k of t.split(' ')){const n=l?l+' '+k:k;if(x.measureText(n).width>w&&l){o.push(l);l=k}else l=n}o.push(l);return o}
function paintPage(x,i,left,text){x.setTransform(PQ,0,0,PQ,0,0);x.globalAlpha=1;x.fillStyle=PAGE[i];x.fillRect(0,0,TW,TH);
 const g=x.createLinearGradient(left?TW:0,0,left?TW-260:260,0);g.addColorStop(0,'#0000004d');g.addColorStop(.35,'#00000016');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,TW,TH);
 x.strokeStyle=INK[i];x.globalAlpha=.28;x.lineWidth=3;x.setLineDash([18,14]);x.strokeRect(60,60,TW-120,TH-120);x.setLineDash([]);x.globalAlpha=1;
 if(left&&text){const s=SX(i).querySelector('h2').textContent,p=SX(i).querySelector('p');x.fillStyle=INK[i];x.textBaseline='alphabetic';x.save();x.translate(0,0);x.scale(1,1.42);
  x.font='58px "Covered By Your Grace",cursive';x.globalAlpha=.85;if(HAND[i]){x.save();x.translate(130,322);x.rotate(-.03);x.fillText(HAND[i],0,0);x.restore()}x.globalAlpha=1;
  x.font='780 134px Archivo,Arial';let y=478;for(const l of wrap(x,s,1130)){x.fillText(l,126,y);y+=136}
  if(p){x.font='500 58px Archivo,Arial';y+=8;x.globalAlpha=.93;for(const l of wrap(x,p.textContent,1150)){x.fillText(l,130,y);y+=76}}
  x.restore();x.globalAlpha=1}
 const pt=x.createPattern(grain,'repeat');x.fillStyle=pt;x.fillRect(0,0,TW,TH)}
const PQ=TCH?.5:1;const mkTex=()=>{const t=canvas(TW*PQ,TH*PQ,()=>{});t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
const LT=[],RT=[];for(let i=1;i<6;i++){LT[i]=mkTex();LT[i].wrapS=T.RepeatWrapping;LT[i].repeat.x=-1;LT[i].offset.x=1;RT[i]=mkTex()}
const cover=mkTex();
function paintCover(){const x=cover.x;x.setTransform(PQ,0,0,PQ,0,0);x.fillStyle='#17171a';x.fillRect(0,0,TW,TH);x.globalAlpha=.5;for(let i=0;i<TW;i+=5){x.fillStyle=i%2?'#ffffff0a':'#0000002a';x.fillRect(i,0,2,TH)}for(let i=0;i<TH;i+=5){x.fillStyle=i%2?'#ffffff0a':'#0000002a';x.fillRect(0,i,TW,2)}x.globalAlpha=1;
 x.fillStyle='#0004';x.fillRect(0,0,130,TH);x.fillStyle='#ffffff14';x.fillRect(130,0,4,TH);
 {const cx=760,cy=610,R=330;x.save();x.translate(cx,cy);x.scale(1,1.0);x.fillStyle='#ff7a1f';x.beginPath();x.arc(0,0,R,0,7);x.fill();x.lineWidth=5;x.strokeStyle='#ff7a1f';x.globalAlpha=.55;x.beginPath();x.arc(0,0,R+34,0,7);x.stroke();x.globalAlpha=1;
 x.strokeStyle='#17171a';x.lineWidth=11;x.lineCap='round';const n=7,ri=112;for(let i=0;i<n;i++){const a=i/n*6.2832,b=a+1.28;x.beginPath();x.moveTo(Math.cos(a)*ri,Math.sin(a)*ri);x.lineTo(Math.cos(b)*(R-6),Math.sin(b)*(R-6));x.stroke()}
 x.fillStyle='#17171a';x.beginPath();for(let i=0;i<n;i++){const a=i/n*6.2832;x.lineTo(Math.cos(a)*ri,Math.sin(a)*ri)}x.closePath();x.fill();x.fillStyle='#fff6e6';x.beginPath();x.moveTo(-34,-52);x.lineTo(58,0);x.lineTo(-34,52);x.closePath();x.fill();x.restore()}
 x.fillStyle='#fff';x.font='800 176px Archivo,Arial';x.textBaseline='alphabetic';x.fillText('Mohamed',230,1390);x.fillText('Alaff',230,1565);x.font='64px "Covered By Your Grace",cursive';x.fillStyle='#ff6a55';x.fillText('my work',240,1690);cover.needsUpdate=true}
let printed=null;
function printAll(w){if(printed===w)return;printed=w;for(let i=1;i<6;i++){paintPage(LT[i].x,i,1,w);LT[i].needsUpdate=true;paintPage(RT[i].x,i,0,0);RT[i].needsUpdate=true}paintCover()}
/* boards and page blocks */
const cloth=M('#17171a',.85),pages=M('#f1ece0',.9);
const boardR=add(bk,new T.BoxGeometry(PW+.24,.1,PH+.36),cloth,PW/2+.06,-.42,0);
const blockR=add(bk,new T.BoxGeometry(PW-.03,.34,PH-.04),pages,PW/2,-.19,0),blockL=add(bk,new T.BoxGeometry(PW-.03,.34,PH-.04),pages,-PW/2,-.19,0);
const spine=add(bk,cyl(.2,.2,PH+.34,24),cloth,0,-.3,0,Math.PI/2);
const NS=26,leaves=[];
for(let k=0;k<6;k++){const hard=k===0,w=hard?PW+.18:PW,h=hard?PH+.36:PH,g=new T.PlaneGeometry(1,1,NS,1),mt=(map,side)=>new T.MeshStandardMaterial({map,side,color:hard&&side===T.FrontSide?'#fff':'#d9d9d9',roughness:hard&&side===T.FrontSide?.8:.88});
 const f=new T.Mesh(g,mt(hard?cover:RT[k],T.FrontSide)),b=new T.Mesh(g,mt(k<5?LT[k+1]:RT[5],T.BackSide));for(const m of[f,b]){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;bk.add(m)}
 leaves.push({g,f,b,w,h,hard,t:-1})}
function turn(l,t){if(Math.abs(l.t-t)<1e-4)return;l.t=t;const p=l.g.attributes.position;let x=0,y=0;const cu=l.hard?0:2.0*t*(1-t)*Math.cos(Math.PI*t);for(let i=0;i<=NS;i++){const u=i/NS,e=ss(0,1,clamp(t+cu*(u-.5))),a=Math.PI*e;if(i){x+=Math.cos(a)*l.w/NS;y+=Math.sin(a)*l.w/NS}p.setXYZ(i,x,y,-l.h/2);p.setXYZ(i+NS+1,x,y,l.h/2)}p.needsUpdate=true;l.g.computeVertexNormals()}
/* the hinge window on the cover shows the reel */
const win=new T.Group();bk.add(win);const wf=add(win,rb(2.5,3.05,.05,.05,.01),M('#fbfaf6',.6),0,0,0),wm=new T.MeshBasicMaterial({color:'#b8431b'}),wp=add(win,new T.PlaneGeometry(2.28,2.72),wm,0,.08,.03);(tex.me=tex.me||[]).push(g=>{const t=new T.Texture(g),ar=2.28/2.72,ia=g.width/g.height;if(ia>ar){t.repeat.x=ar/ia;t.offset.x=(1-ar/ia)/2}else{t.repeat.y=ia/ar;t.offset.y=(1-ia/ar)*.6}t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;wm.map=t;wm.color.set('#fff');wm.needsUpdate=true});wp.castShadow=wp.receiveShadow=false;

/* ---- paper cut-outs ---- */
const pm={};const face=c=>pm[c]||(pm[c]=[M(c,.9),M('#fffdf7',.95)]);
const cut=(sh,c,d=.045)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:20});return new T.Mesh(g,face(c))};
const shp=(pts)=>{const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));return s};
const disc=r=>{const s=new T.Shape();s.absarc(0,0,r,0,Math.PI*2);return s};
const P=[...Array(6)].map(()=>{const g=new T.Group();g.visible=false;bk.add(g);return{g,e:[],on:false,at:0}});
/* a pop: folds up from the page on a spring. mode fold | grow | drop */
function pop(s,o,x,y,z,delay,mode='fold',extra){const h=new T.Group();h.position.set(x,y,z);h.add(o);o.traverse(m=>{if(m.isMesh){if(m.castShadow!==false||!m.material.isMeshBasicMaterial){m.castShadow=!m.material.isMeshBasicMaterial;m.receiveShadow=true}}});P[s].g.add(h);const e={h,o,mode,delay,q:0,v:0,y,k:extra||85};P[s].e.push(e);return h}
function springs(p,now,dt){for(const e of p.e){const tg=p.on&&now-p.at>e.delay?1:0,st=calm?0:1;if(!st){e.q=tg}else{const k=tg?e.k:170,c=tg?10.5:25;for(let n=0;n<2;n++){e.v+=((tg-e.q)*k-e.v*c)*dt/2;e.q+=e.v*dt/2}}
  const q=Math.max(.0001,e.q);e.h.visible=e.q>.012;if(e.mode==='fold'){e.h.rotation.x=-(1-q)*Math.PI/2;e.h.scale.setScalar(clamp(.35+q*.65,.01,1.2))}else if(e.mode==='grow')e.h.scale.setScalar(clamp(q,.001,1.3));else{e.h.position.y=e.y+(1-q)*5;e.h.scale.setScalar(clamp(q*2,.001,1))}}}

const U={};
/* 1 who I am: the whole job as steps that climb */
{const s=1;U.steps=[];const N=[['1','Strategy','#ffd58a'],['2','Content','#fffdf7'],['3','Filming','#ff8a73'],['4','Editing','#7fd0cf'],['5','Ads','#ffb347']],w=.74;
 const icon=[()=>{const g=new T.Group();for(const[r,c,z]of[[.27,'#d42b1e',0],[.18,'#fffdf7',.05],[.09,'#d42b1e',.1]]){const m=cut(disc(r),c,.045);m.position.set(0,.29,z);g.add(m)}return g},
  ()=>{const g=new T.Group(),q=new T.Shape();q.moveTo(-.3,.14);q.lineTo(-.3,.56);q.lineTo(.3,.56);q.lineTo(.3,.14);q.lineTo(-.02,.14);q.lineTo(-.16,0);q.lineTo(-.14,.14);g.add(cut(q,'#fffdf7',.06));for(let i=0;i<3;i++){const m=cut(shp([[-.19,0],[-.19,.045],[i===2?.02:.19,.045],[i===2?.02:.19,0]]),'#0f6272',.02);m.position.set(0,.43-i*.1,.06);g.add(m)}return g},
  ()=>{const g=new T.Group();g.add(cut(shp([[-.3,.06],[-.3,.4],[.14,.4],[.14,.06]]),'#17171a',.16));const l=cut(shp([[.14,.17],[.32,.07],[.32,.39],[.14,.29]]),'#17171a',.1);l.position.z=.03;g.add(l);for(const x of[-.2,.03]){const m=cut(disc(.115),'#ff6a3a',.07);m.position.set(x,.5,.05);g.add(m)}return g},
  ()=>{const g=new T.Group();g.add(cut(shp([[-.33,.04],[-.33,.48],[.33,.48],[.33,.04]]),'#17171a',.07));const m=cut(shp([[-.09,.13],[.15,.26],[-.09,.39]]),'#ffd58a',.03);m.position.z=.07;g.add(m);return g},
  ()=>{const g=new T.Group();g.add(cut(shp([[-.28,.17],[-.28,.37],[-.1,.39],[.24,.58],[.24,-.02],[-.1,.15]]),'#d42b1e',.1));const h=cut(shp([[-.19,-.0],[-.14,.16],[-.04,.16],[-.08,0]]),'#17171a',.07);g.add(h);const r=cut(shp([[.24,-.05],[.24,.61],[.3,.61],[.3,-.05]]),'#fffdf7',.12);g.add(r);return g}];
 N.forEach(([n,t,c],i)=>{const h=.62+i*.46,g=new T.Group(),lab=canvas(296,Math.round(400*h),(x,W0,H0)=>{x.fillStyle=c;x.fillRect(0,0,W0,H0);x.fillStyle='#10262c';x.textAlign='center';x.textBaseline='alphabetic';x.font='750 62px Archivo,Arial';x.fillText(t,148,84);x.globalAlpha=.9;x.font='800 '+(i?120:92)+'px Archivo,Arial';x.fillText(n,148,H0-34)});
  const side=M(c,.9),b=new T.Mesh(new T.BoxGeometry(w-.03,h,.8),[side,side,side,side,new T.MeshBasicMaterial({map:lab}),side]);b.position.y=h/2;b.castShadow=b.receiveShadow=true;g.add(b);const ic=icon[i]();ic.position.set(0,h+.02,-.02);ic.scale.setScalar(1.02);g.add(ic);U.steps.push(ic);ic.y0=h+.02;
  const o=new T.Group();o.add(g);pop(s,o,1.62+i*w,.02,-.35-i*.06,.25+i*.16,'grow',70)})}

/* 5 the work: a strip of film and a team of fifteen */
{const s=2,keys=['cb','farm','nabeeh','eye','story','carely','takes','saudi','sofa'],FW=300,strip=canvas(FW*9,230,(x,w,h)=>{x.fillStyle='#0c0c0e';x.fillRect(0,0,w,h)});strip.wrapS=T.RepeatWrapping;strip.repeat.x=2;U.strip=strip;
 keys.forEach((k,i)=>(tex[k]=tex[k]||[]).push(im=>{const x=strip.x,W0=FW-14,H0=164,r=Math.max(W0/im.width,H0/im.height),sw=W0/r,sh=H0/r;x.drawImage(im,(im.width-sw)/2,(im.height-sh)*.45,sw,sh,i*FW+7,33,W0,H0);x.fillStyle='#e9eef2';for(let n=0;n<10;n++)for(const y of[9,205]){x.fillRect(i*FW+8+n*30,y,15,15)}strip.needsUpdate=true}));
 const N=260,g=new T.BufferGeometry(),pos=[],uv=[],ix=[];for(let i=0;i<=N;i++){const u=i/N,a=u*Math.PI*4.1+2.2,r=1.95-.75*u,x=Math.cos(a)*r,z=Math.sin(a)*r*.62,y=.25+u*3.5+Math.sin(u*9)*.07;pos.push(x,y-.0,z,x*1.02,y+1.02,z*1.02);uv.push(u,0,u,1);if(i<N){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshBasicMaterial({map:strip,side:T.DoubleSide})),h=new T.Group();h.add(m);U.film=m;P[s].g.add(h);h.position.set(2.65,0,-1.05);m.castShadow=true;U.filmN=N*6;
 U.team=[];const cc=['#ff8a73','#ffd58a','#fffdf7','#7fd0cf','#d42b1e'];for(let i=0;i<15;i++){const q=new T.Shape(),k=.92+.16*((i*7)%5)/4;q.moveTo(-.2,0);q.lineTo(-.2,.62*k);q.quadraticCurveTo(-.2,.86*k,0,.86*k);q.quadraticCurveTo(.2,.86*k,.2,.62*k);q.lineTo(.2,0);q.lineTo(.04,0);q.lineTo(.02,.36);q.lineTo(-.02,.36);q.lineTo(-.04,0);const o=new T.Group(),hd=cut(disc(.145),cc[i%5],.05);o.add(cut(q,cc[i%5],.05));hd.position.y=1.03*k;o.add(hd);U.team.push(o);const row=i<8?0:1;pop(s,o,.45+(row?i-8:i)*.585+row*.29,.02,1.35+row*.75,.7+i*.06)}
 const cl=new T.Group();add(cl,rb(1.35,.85,.1,.04,.01),blk,0,.48,0);const st=new T.Group();st.position.set(-.66,.95,0);cl.add(st);const stt=canvas(256,40,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#fff';for(let i=-1;i<8;i++){x.beginPath();x.moveTo(i*40,h);x.lineTo(i*40+20,h);x.lineTo(i*40+40,0);x.lineTo(i*40+20,0);x.fill()}});add(st,new T.BoxGeometry(1.35,.17,.1),[blk,blk,blk,blk,new T.MeshStandardMaterial({map:stt}),blk],.67,.085,0);U.clap=st;const ct=canvas(270,170,(x,w,h)=>{x.fillStyle='#17171a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(10,10,w-20,h-20);x.beginPath();x.moveTo(10,95);x.lineTo(w-10,95);x.moveTo(135,95);x.lineTo(135,h-10);x.stroke();x.fillStyle='#fff';x.font='700 38px Arial';x.fillText('Take 15',26,66)});const cp=add(cl,new T.PlaneGeometry(1.28,.78),new T.MeshBasicMaterial({map:ct}),0,.48,.053);cp.castShadow=false;const cr=new T.Group();cl.rotation.y=.35;cr.add(cl);pop(s,cr,-.95,.02,-1.9,.5)}

/* 6 the full picture: five rings make one lens */
{const s=5,hub=new T.Group();U.rings=[];hub.rotation.x=-.42;[['Strategy','#1a8092',2.62],['Content','#efa23f',2.18],['Filming','#24537a',1.74],['Editing','#d42b1e',1.3],['Media buying','#17171a',.9]].forEach(([n,c,r],i)=>{const q=disc(r),hole=new T.Path();const ri=i<4?r-.5:.62;hole.absarc(0,0,ri,0,Math.PI*2,true);q.holes.push(hole);const g=new T.Group(),m=cut(q,c,.1);g.add(m);const px=1024,t=canvas(px,px,(x)=>{x.fillStyle='#fff';x.translate(px/2,px/2);const R0=px/2,fs=(i<4?.27:.17)/r*R0,rr=(r+ri)/2/r*R0;x.font=`750 ${fs}px Archivo,Arial`;x.textBaseline='middle';x.textAlign='center';for(let k=0;k<(i===4?2:2);k++){let w=0;const cs=[...n].map(ch=>{const v=x.measureText(ch).width*1.06;w+=v;return[ch,v]});let a=-w/2/rr-Math.PI/2+k*Math.PI;for(const[ch,v]of cs){a+=v/2/rr;x.save();x.rotate(a);x.translate(rr,0);x.rotate(Math.PI/2);x.fillText(ch,0,0);x.restore();a+=v/2/rr}
   for(let d=0;d<20;d++){const an=-Math.PI/2+k*Math.PI+w/2/rr+.12+d*(Math.PI-w/rr-.24)/19;x.save();x.rotate(an);x.globalAlpha=.5;const hh=fs*(.2+.7*Math.abs(Math.sin(d*.9+i)));x.fillRect(rr-hh/2,-2.5,hh,5);x.restore()}}});
  const l=new T.Mesh(new T.CircleGeometry(r,72),new T.MeshBasicMaterial({map:t,transparent:true}));l.position.z=.105;l.castShadow=false;g.add(l);U.rings.push(g);const w=new T.Group();w.add(g);w.position.z=i*.24;const e=new T.Group();e.add(w);hub.add(w)});
 const ey=new T.Mesh(new T.CircleGeometry(.63,64),new T.MeshBasicMaterial({map:(()=>{const t=scr.clone();t.needsUpdate=true;t.repeat.set(.5625,1);t.offset.x=.22;U.eye=t;return t})()}));ey.position.z=0;U.eyeW=ey;ey.castShadow=false;hub.add(ey);U.eyeM=ey;
 const st=new T.Group();st.add(cut(shp([[-.9,0],[-.35,1.3],[.35,1.3],[.9,0]]),'#c9705a',.12));pop(s,st,2.35,.02,-1.35,.05);const h=new T.Group();h.add(hub);pop(s,h,2.35,2.75,-1.2,.2,'grow',55);
 U.hub=hub}

/* 8 London, Ontario */
{const s=4,hill=(c,h,z,ph,d)=>{const q=new T.Shape();q.moveTo(-5.1,0);q.lineTo(-5.1,h);for(let x=-5.1;x<=5.11;x+=.3)q.lineTo(x,h+Math.sin(x*.7+ph)*.32);q.lineTo(5.1,0);const g=new T.Group();g.add(cut(q,c));pop(s,g,0,.02,z,d)};
 hill('#a9c0ca',1.7,-3,0,.05);hill('#c9d9e0',1.15,-2.6,2,.15);
 const pine=(x,z,k,d)=>{const g=new T.Group();[[0,1.25,1.5],[.62,1,1.35],[1.2,.72,1.15]].forEach(([y,w,h],i)=>{const p=cut(shp([[-w,y+.35],[0,y+.35+h],[w,y+.35]]),['#1c4a42','#23594f','#2d6c60'][i],.05);p.position.z=i*.05;g.add(p);const c=cut(shp([[-w*.36,y+.35+h*.64],[0,y+.35+h],[w*.36,y+.35+h*.64],[w*.12,y+.35+h*.54],[-w*.14,y+.35+h*.57]]),'#fff',.03);c.position.z=i*.05+.05;g.add(c)});g.add(cut(shp([[-.1,0],[-.1,.4],[.1,.4],[.1,0]]),'#4a2817'));g.scale.setScalar(k);const o=new T.Group();o.add(g);pop(s,o,x,.02,z,d)};
 pine(-4.1,-2.3,.72,.25);pine(-2.7,-2.45,.9,.3);pine(4.4,-2.35,1.05,.4);pine(.05,-2.4,.8,.35);
 U.lit=[];const house=(x,z,w,h,c,d)=>{const g=new T.Group();g.add(cut(shp([[-w/2,0],[-w/2,h],[0,h+w*.52],[w/2,h],[w/2,0]]),c,.5));const rf=cut(shp([[-w/2-.16,h-.12],[0,h+w*.52+.1],[w/2+.16,h-.12],[w/2+.16,h+.05],[0,h+w*.52+.27],[-w/2-.16,h+.05]]),'#fff',.62);rf.position.z=-.04;g.add(rf);const dr=cut(shp([[-.15,0],[-.15,.55],[.15,.55],[.15,0]]),'#17171a',.02);dr.position.z=.5;g.add(dr);for(const[a,b]of[[-w*.29,.42],[w*.29,.42],[0,h*.82]]){const m=new T.Mesh(new T.PlaneGeometry(.24,.3),new T.MeshBasicMaterial({color:'#ffd58a'}));m.position.set(a,b,.505);g.add(m);U.lit.push(m)}add(g,new T.BoxGeometry(.18,.6,.18),M(c),w*.27,h+w*.36,.25);const o=new T.Group();o.rotation.y=-.12;o.add(g);const v=new T.Group();v.add(o);pop(s,v,x,.02,z,d)};
 house(1.35,-2.05,1.35,1.05,'#b4452f',.45);house(2.95,-1.95,1.2,1.35,'#8d3322',.52);
 const tr=new T.Group();rod(tr,[0,0,0],[.04,1.7,0],.09,woodD);rod(tr,[.03,1.1,0],[.55,1.95,0],.05,woodD);rod(tr,[.03,1.2,0],[-.5,2,0],.05,woodD);const lf=['#d42b1e','#e8553a','#b81f14'],ML=[[0,1],[.18,.62],[.42,.72],[.36,.3],[.62,.42],[.7,.26],[1,.2],[.78,-.02],[.84,-.2],[.4,-.42],[.44,-.58],[.05,-.52],[.05,-1],[-.05,-1],[-.05,-.52]],leaf=(k)=>shp([...ML,...ML.slice(1,11).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x*k,y*k]));U.leaf=[];for(let i=0;i<60;i++){const a=i*2.4,r=.95*Math.sqrt((i+.5)/46),m=cut(leaf(.29),lf[i%3],.02);m.position.set(Math.cos(a)*r*1.12,2.3+Math.sin(a)*r*.86,Math.sin(i*5.1)*.36);m.rotation.set(Math.sin(i)*.35-.15,Math.cos(i*2)*.4,i);tr.add(m)}pop(s,tr,3.95,.02,.35,.6);
 for(let i=0;i<9;i++){const m=cut(leaf(.17),lf[i%3],.012);m.userData=i;U.leaf.push(m);pop(s,m,0,0,0,1+i*.05,'grow')}
 const rg=new T.Group(),q=rig(rg);q.g.scale.setScalar(.56);q.g.rotation.y=.42;U.rig=q;pop(s,rg,.7,.02,1.3,.75,'grow');
 const n=260,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=Math.random()*11-5.2;a[i*3+1]=Math.random()*5.5;a[i*3+2]=Math.random()*6.4-3.2}const bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(a,3));const dot=canvas(32,32,x=>{x.fillStyle='#fff';x.beginPath();x.arc(16,16,14,0,7);x.fill()});U.snow=new T.Points(bg,new T.PointsMaterial({map:dot,size:.085,transparent:true,depthWrite:false}));P[s].g.add(U.snow)}
/* 7 the creator: a paper phone with his real reels running */
{const s=3,ph=new T.Group(),bod=new T.Group();ph.add(bod);add(bod,rb(2.35,4.35,.2,.34,.04),M('#17171a',.45),0,2.3,0);
 const rk=['r_prompt','r_edit','r_plug','r_motion','r_4k','r_models','r_phone','r_log'],FH=500,feed=canvas(420,FH*8,(x,w,h)=>{x.fillStyle='#120804';x.fillRect(0,0,w,h)});feed.wrapT=T.RepeatWrapping;feed.repeat.y=(4.05/2.09)*420/(FH*8);U.feed=feed;const vw=['428K','353K','172K','68K','172K','105K','53K','106K'];
 rk.forEach((k,i)=>(tex[k]=tex[k]||[]).push(im=>{const x=feed.x,y=i*FH,q=Math.max(420/im.width,(FH-10)/im.height),sw=420/q,sh=(FH-10)/q;x.drawImage(im,(im.width-sw)/2,(im.height-sh)*.4,sw,sh,0,y,420,FH-10);const g=x.createLinearGradient(0,y+FH-90,0,y+FH-10);g.addColorStop(0,'#0000');g.addColorStop(1,'#000c');x.fillStyle=g;x.fillRect(0,y+FH-90,420,80);x.fillStyle='#fff';x.font='750 36px Archivo,Arial';x.beginPath();x.moveTo(22,y+FH-56);x.lineTo(44,y+FH-43);x.lineTo(22,y+FH-30);x.fill();x.fillText(vw[i],56,y+FH-30);feed.needsUpdate=true}));
 const sc=add(bod,new T.PlaneGeometry(2.09,4.05),new T.MeshBasicMaterial({map:feed}),0,2.3,.104);sc.castShadow=false;add(bod,rb(.6,.15,.02,.07,.004),blk,0,4.16,.112).castShadow=false;ph.rotation.set(-.06,-.24,0);U.phone=ph;const pw=new T.Group();pw.add(ph);pop(s,pw,2.75,.02,-1.1,.2,'fold',70);
 const heart=()=>{const h=new T.Shape();h.moveTo(0,-.3);h.bezierCurveTo(-.5,.02,-.32,.38,0,.16);h.bezierCurveTo(.32,.38,.5,.02,0,-.3);return h},book=()=>shp([[-.18,.28],[.18,.28],[.18,-.28],[0,-.12],[-.18,-.28]]),bub=()=>{const q=new T.Shape();q.absarc(0,.03,.27,-1.9,Math.PI*2-2.4,false);q.lineTo(-.24,-.32);return q};
 U.icons=[];for(let i=0;i<9;i++){const k=i%3,o=new T.Group();o.add(cut([heart,book,bub][k](),['#ff5a47','#ffd58a','#fffdf7'][k],.07));o.userData=i;U.icons.push(o);pop(s,o,0,0,0,.6+i*.07,'grow')}
 const tag=(t,sub,c,ink,x,z,d,w)=>{const g=new T.Group();g.add(cut(shp([[-w/2,0],[-w/2,.98],[w/2,.98],[w/2,0]]),c,.07));const m=new T.Mesh(new T.PlaneGeometry(w-.12,.86),new T.MeshBasicMaterial({transparent:true,map:canvas(Math.round((w-.12)*340),Math.round(.86*340),(q,W0,H0)=>{q.fillStyle=ink;q.textAlign='center';q.font=`800 ${H0*.5}px Archivo,Arial`;q.fillText(t,W0/2,H0*.52);q.font=`600 ${H0*.2}px Archivo,Arial`;q.fillText(sub,W0/2,H0*.84)})}));m.position.set(0,.49,.075);m.castShadow=false;g.add(m);const o=new T.Group();o.add(g);pop(s,o,x,.02,z,d)};
 tag('12.5K','followers','#fffdf7','#17130f',.95,.15,.75,1.5);tag('1.8M+','reel views','#17171a','#fff',1.35,1.35,.9,1.75);tag('428K','top reel','#ffd58a','#2a1503',3.35,1.45,1.05,1.6)}
/* dust in the light */
{const n=90,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=Math.random()*16-8;a[i*3+1]=Math.random()*6+.4;a[i*3+2]=Math.random()*9-4}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));U.dust=new T.Points(g,new T.PointsMaterial({color:'#fff',size:.035,transparent:true,opacity:.5,depthWrite:false}));W.add(U.dust)}

let mx=0,my=0,px=0,py=0,wide=true,asp=1.6;const tv=new T.Vector3;
/* ================= Mohamed himself, in every scene ================= */
const X0=2.6,GS=17,hv=new T.Vector3,hq=new T.Vector3,HC={t:new T.Vector3,p:new T.Vector3};const HY=8.4,HZ=-3;let me,nameL,nameR,sunD,shad,wall;
const lerpA=(a,b,t)=>a.map((v,n)=>mix(v,b[n],t));let ex=0,ey=0,lx=0,ly=0,nb=2,bl=0;
/* ---- his nerves: everything he does is blended here, so no pose, look or feeling ever jumps ---- */
let DT=.016,ex_=0,ey_=0,hx=0,hy=0,still=0,wanX=0,wanY=0,wanT=1,near=0,fx=null,fxT=0,pokeN=0,shk=0,lmx=0,ldx=0,dizzy=0,joy=0,sq=0,sqv=0,jy=0,jv=0,RY=0,RX=0,RZ=0,cool=0,talk=0,moodT=4,mood='calm',lidL=0,lidR=0,seen=false;
const damp=(a,b,s)=>calm?b:a+(b-a)*(1-Math.exp(-DT*s));
/* b: brow left, brow right, inner ends, eyes wide. m: smile, open, squint, pupils */
const FEEL={calm:{b:[0,0,0,0],m:[0,0,0,0]},smile:{b:[2.5,2.5,0,.05],m:[4.5,0,.16,.08]},joy:{b:[5.5,5.5,0,.25],m:[5,9.5,.1,.12]},wow:{b:[8,8,2,.95],m:[.5,12.5,0,-.14]},doubt:{b:[8,-3.5,0,.08],m:[-1.6,0,0,0]},doubt2:{b:[-3.5,8,0,.08],m:[-1.2,1,0,0]},focus:{b:[-3.5,-3.5,-2.5,0],m:[1.5,0,.12,0]},scared:{b:[6,6,5.5,.95],m:[-2.5,11,0,-.2]},heave:{b:[-3,-3,-1,0],m:[1,5,.22,0]},ouch:{b:[-4,-4,-3,0],m:[-2,4,.35,0],l:.62},look:{b:[3.5,3.5,.5,.2],m:[1,1.5,0,.05]}};
const FB=[0,0,0,0],FM=[0,0,0,0],FB1=[0,0,0,0],FM1=[0,0,0,0];
function feel(name,k=1){const o=fx&&fxT>0?FEEL[fx]:FEEL[name]||FEEL.calm,q=calm?1:1-Math.exp(-DT*(o===FEEL.wow||o===FEEL.scared||o===FEEL.ouch?26:15));for(let n=0;n<4;n++){FB1[n]+=(o.b[n]*k-FB1[n])*q;FM1[n]+=(o.m[n]*k-FM1[n])*q;FB[n]+=(FB1[n]-FB[n])*q;FM[n]+=(FM1[n]-FM[n])*q}const L=o.l||0;me.head.brow.set(...FB);me.head.mouth.set(FM[0],FM[1],FM[2],FM[3]);const b=calm?0:Math.sin(clamp(1-bl)*Math.PI)*(bl>0?1:0);lidL=damp(lidL,L,16);lidR=damp(lidR,Math.max(L,fxT>0&&fx==='smile'&&pokeN%4===3?1:0),16);me.head.lid.set(Math.max(b,lidL),Math.max(b,lidR))}
const react=(n,t)=>{fx=n;fxT=t};
/* eyes first, then head, then shoulders. Looks are measured from his own face, not the middle of the screen */
function gazeStep(dt){DT=dt;const a=s=>1-Math.exp(-dt*s);if(me&&me.g.visible){hv.set(0,.1,0).applyMatrix4(me.head.matrixWorld).project(cam);if(Math.abs(hv.x)<1.4&&Math.abs(hv.y)<1.6){hx=hv.x;hy=-hv.y}}
 const dx=mx-lmx;lmx=mx;still=Math.abs(dx)>.0004?0:still+dt;if(Math.abs(dx)>.012){if(dx*ldx<0)shk+=1;ldx=dx}shk=Math.max(0,shk-dt*2.2);if(shk>5.5&&!(dizzy>0)&&!calm){dizzy=1.7;shk=0;react('ouch',1.5)}dizzy=Math.max(0,dizzy-dt);
 /* nobody moving: he glances around by himself */
 wanT-=dt;if(wanT<0){wanT=.9+Math.random()*2.1;const q=Math.random();wanX=q<.4?0:(Math.random()*2-1)*.8;wanY=q<.4?0:(Math.random()*1.3-.5)*.6}
 const id=calm?0:ss(3.2,3.8,still)*1,use=seen?1-id:0;let tx=clamp((mx-hx)*Math.min(asp,1.8)*.95,-1.3,1.3)*use+wanX*(1-use),ty=clamp((my-hy)*1.25,-1.2,1.2)*use+wanY*(1-use);
 if(dizzy>0){tx=Math.sin(clock*13)*dizzy*.8;ty=Math.cos(clock*13)*dizzy*.6}if(calm&&!seen)tx=ty=0;
 ex=mix(ex,tx,a(18));ey=mix(ey,ty,a(18));lx=mix(lx,clamp(tx,-1,1),a(5));ly=mix(ly,clamp(ty,-1,1),a(5));
 const d=Math.hypot((mx-hx)*asp,my-hy);near=mix(near,seen&&still<6&&d<.42?1:0,a(4));fxT=Math.max(0,fxT-dt);cool=Math.max(0,cool-dt);
 nb-=dt;if(nb<0){bl=1;nb=Math.random()<.18?.26:1.8+Math.random()*3.2}bl=Math.max(0,bl-dt*6);
 moodT-=dt;if(moodT<0){mood=mood==='calm'?['smile','look','smile','doubt'][Math.random()*4|0]:'calm';moodT=mood==='calm'?2.5+Math.random()*3:1.3+Math.random()*1.2}
 /* weight: knees give when he lands, then settle */
 for(let n=0;n<2;n++){sqv+=(-sq*150-sqv*15)*dt/2;sq+=sqv*dt/2}if(jv||jy>0){jv-=24*dt;jy+=jv*dt;if(jy<=0){jy=0;jv=0;sqv+=5.5}}}
const LK=(k=1,ox=0,oy=0)=>[clamp(lx*.66*k+ox,-1.15,1.15),clamp(ly*.85*k+oy,-1,1),(ex-lx*.32)*k+ox*.8,(ey-ly*.3)*k+oy*.6];
/* one body: weights, look and joints all glide to where they should be */
const PW_={relax:1},P1={relax:1},M1={},LV=[0,0,0,0],MO={};
function act(mix_,look,more,rate=9){let s=0;for(const k in mix_)s+=Math.max(0,mix_[k]);const q=calm?1:1-Math.exp(-DT*rate*1.8);for(const k in mix_)if(!(k in PW_))PW_[k]=P1[k]=0;let t=0;for(const k in PW_){P1[k]+=(Math.max(0,mix_[k]||0)/s-P1[k])*q;PW_[k]+=(P1[k]-PW_[k])*q;if(PW_[k]<.0008&&P1[k]<.0008&&!mix_[k])delete PW_[k];else t+=PW_[k]}
 const l=[look[0],look[1],look[2]??look[0],look[3]??look[1]];for(let n=0;n<4;n++)LV[n]=damp(LV[n],l[n],n<2?13:24);
 for(const k in more||{})if(!MO[k]){MO[k]=[0,0,0];M1[k]=[0,0,0]}for(const k in MO)for(let n=0;n<3;n++){M1[k][n]=damp(M1[k][n],more&&more[k]?more[k][n]:0,24);MO[k][n]=damp(MO[k][n],M1[k][n],24)}
 const w={...PW_},c=clamp(sq*1.15,0,.75);if(c>.002){for(const k in w)w[k]*=1-c;w.land=(w.land||0)+t*c}else if(sq<-.01){w.leap=(w.leap||0)+t*Math.min(.12,-sq*.3)}if(jy>0){const u=clamp(jy*2.2,0,.75);for(const k in w)w[k]*=1-u;w.leap=(w.leap||0)+t*u}
 me.set(w,LV,MO)}
const turnTo=(ry,rx=0,rz=0,s=10)=>{ry+=Math.round((RY-ry)/6.28318)*6.28318;{const q=damp(RY,ry,s)-RY,M=DT*8.5;RY=calm?ry:RY+clamp(q,-M,M)}RX=damp(RX,rx,s);RZ=damp(RZ,rz,s);me.g.rotation.set(RX,RY,RZ)};
/* tap him and he reacts, a different way each time */
function poke(){if(cool>0||!me||calm)return;cool=.9;const n=pokeN=(pokeN+1)%4;if(n===1){react('wow',.75);jv=6.2;setTimeout(()=>react('joy',1.4),760)}else if(n===2){react('joy',2);joy=2.2}else if(n===3){react('smile',.9)}else{react('doubt',1.5)}}
addEventListener('pointerdown',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;seen=true;still=0;if(!me||!me.g.visible||e.target.closest('a,button,dialog'))return;const dy=my-hy,z=cam.fov?1:1;if(Math.abs(mx-hx)*asp<.34*z&&dy>-.4&&dy<.5)poke()},{passive:true});
addEventListener('pointermove',()=>{seen=true},{passive:true});
$$('.hl a,#contact a,#contact button').forEach(b=>{b.addEventListener('pointerenter',()=>{react('joy',1.2)});});
function guyStart(){me=guyKit.guy();W.add(me.g);
 const sh=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#000a');g.addColorStop(.5,'#0005');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,128,128)});shad=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false}));shad.rotation.x=-Math.PI/2;shad.renderOrder=2;W.add(shad);me.g.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.renderOrder=o.isEdge?2.5:3}});wall=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshBasicMaterial({color:COL[0],transparent:true,depthTest:false,depthWrite:false}));wall.renderOrder=-4;W.add(wall);
 const dg=canvas(1024,1024,x=>{let g=x.createRadialGradient(512,512,0,512,512,512);g.addColorStop(0,'#ffa03c');g.addColorStop(.62,'#ff7a1f');g.addColorStop(.7,'#fb6a14');g.addColorStop(.705,'#ff7a1f55');g.addColorStop(1,'#ff7a1f00');x.fillStyle=g;x.fillRect(0,0,1024,1024)});sunD=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:dg,transparent:true,depthTest:false,depthWrite:false}));sunD.renderOrder=-3;W.add(sunD);
 const word=t=>{const c=canvas(2048,440,(x,w,h)=>{x.fillStyle='#fff6e6';x.font='800 330px Archivo,Arial';x.textBaseline='alphabetic';if('letterSpacing' in x)x.letterSpacing='-12px';c0=x.measureText(t).width;x.fillText(t,20,320)});c.repeat.x=(c0+40)/2048;c.wrapS=T.ClampToEdgeWrapping;const m=new T.Mesh(new T.PlaneGeometry((c0+40)/440,1),new T.MeshBasicMaterial({map:c,transparent:true,depthTest:false,depthWrite:false}));m.w=(c0+40)/440;m.renderOrder=-2;W.add(m);return m};let c0=0;nameL=word('Mohamed');nameR=word('Alaff')}
/* the opening is one real pull-back: he already stands beside the giant book, the camera was only close to his face */
const PS=1.12,FT=1.02,EX=5.66,EZ=2.9,GF=-.5,KK=PS/GS;
const inHero=v=>v.set(EX+(v.x-X0)*KK,GF+(v.y-(HY-FT*GS))*KK,EZ+(v.z-HZ)*KK);
const ZO=f=>ss(.02,.38,f),heroOff=(i,f)=>i?0:1-ZO(f);
const qa=new T.Quaternion,qb=new T.Quaternion,qc=new T.Quaternion,AX=new T.Vector3(1,0,0);
function heroBook(i,f,m){bk.visible=true;bk.position.set(0,0,0);bk.rotation.set(0,0,0);
 if(sunD){const o=i?0:1-ss(.02,.17,f),w=i?0:1-ss(.05,.24,f);for(const q of[sunD,nameL,nameR])q.visible=false;wall.visible=w>.004;wall.material.opacity=w}
 if(!window.live)document.documentElement.style.setProperty('--ho',i?0:1-ss(.02,.1,f))}
function heroCam(i,f){if(i||!me)return 0;const h=1-ZO(f),vis=wide?22.6:Math.max(24,15.2/asp),d=vis/2/Math.tan(Math.PI/12),cy=(wide?6.9:6.4)+vis/2;inHero(HC.t.set(X0+px*.12,cy,-2));inHero(HC.p.set(X0+px*.9,cy+.6-py*.4,-2+d));
 if(sunD.visible||wall.visible){const D=d+13,V=D*2*Math.tan(Math.PI/12),VW=V*asp,z=-15,up=1+ss(0,.2,f)*.5,put=(o,x,y,z,s)=>{inHero(o.position.set(x,y,z));o.scale.setScalar(s*KK)};put(sunD,X0,cy+(wide?.4:2.4)*V/21,z-1,V*(wide?1.28:.94)*up);inHero(wall.position.set(X0,cy,z-2));
  if(wide){const H=Math.min(VW*.094,V*.2),y=cy+V*.205,gap=VW*.047;put(nameL,X0-VW/2+gap*.72+nameL.w*H/2-px*.5,y,z,H);put(nameR,X0+VW/2-gap*.72-nameR.w*H/2-px*.5,y,z,H)}
  else{const H=VW*.92/nameL.w;put(nameL,X0-VW*.46+nameL.w*H/2-px*.4,cy+V*.345,z,H);put(nameR,X0+VW*.46-nameR.w*H/2-px*.4,cy+V*.345-H*.78,z,H)}}
 return h}
/* camera between his face and the whole scene: distance on a log scale, so the pull-back feels even */
const hd1=new T.Vector3,hd2=new T.Vector3;
function pullBack(hc){const e=1-hc;hd1.copy(HC.p).sub(HC.t);hd2.copy(cam.position).sub(tv);const a=hd1.length(),b=hd2.length(),d=Math.exp(mix(Math.log(a),Math.log(b),e)),q=(d-a)/(b-a);hd1.divideScalar(a).lerp(hd2.divideScalar(b),ss(0,1,e)).normalize();hv.copy(tv);tv.copy(HC.t).lerp(hv,q);cam.position.copy(tv).addScaledVector(hd1,d);cam.lookAt(tv)}
/* where he stands on each page: x, y, z, turn. Always on the right page, clear of the turning leaf */
const SPOT=()=>wide?[[0,0,0,0],[.72,.02,1.5,.3],[.8,.02,-2.35,.2],[.75,.02,-2.1,.12],[2.55,.02,.95,-.12],[.95,.02,1.55,.35]]:[[0,0,0,0],[.78,.02,1.75,.25],[.75,.02,-2.3,.2],[.95,.02,-2,.12],[2.5,.02,1.2,-.1],[.85,.02,1.9,.35]];
const qA=new T.Vector3,qB=new T.Vector3;
function place(x,y,z,s){me.g.scale.setScalar(s);me.g.position.set(x,y+(FT+jy)*s,z)}
function shadow(x,y,z,s,h){h+=jy*1.4;shad.visible=s>.02;shad.position.set(x,y+.015,z);shad.scale.setScalar(Math.max(.001,s*(1+h*.35)));shad.material.opacity=clamp(1-h*.42)*.9}
/* ---- turning a page by hand: he goes to the edge, bends, lifts it, walks it over and comes back ---- */
const U1=.27,U2=.35,U3=.84;
/* the leaf turns only as fast as he can walk under it: time is shared out by the distance his hands travel */
const PACE=[1,0].map(hard=>{const N=240,W=hard?PW+.18:PW,o=[0];let last=W;for(let n=1;n<=N;n++){const t=n/N,cu=hard?0:2*t*(1-t)*Math.cos(Math.PI*t);let x=0,y=0,c=null;for(let k=1;k<=NS;k++){const a=Math.PI*ss(0,1,clamp(t+cu*(k/NS-.5))),y0=y,x0=x;x+=Math.cos(a)*W/NS;y+=Math.sin(a)*W/NS;if(c===null&&y>=2.02)c=mix(x0,x,(2.02-y0)/(y-y0))}if(c===null)c=x;o.push(o[n-1]+6.5/N+(t<.62?clamp(last-Math.max(c,.2),0,9):0));last=Math.max(c,.2)}return o.map(v=>v/o[N])});
const paceT=(q,hard)=>{const o=PACE[hard?0:1];let a=0,b=o.length-1;while(b-a>1){const c=a+b>>1;o[c]<=q?a=c:b=c}return clamp((a+(q-o[a])/(o[b]-o[a]))/(o.length-1))};
const flipT=(u,hard)=>{const x=clamp((u-U2)/(U3-U2));return paceT(mix(x,ss(0,1,x),.45),hard)};
/* scroll inside a page -> how far along the turn he is */
const flipU=(i,f)=>i?clamp((f-.44)/.55):f<.46?0:mix(U1,1,clamp((f-.46)/.53));
const ground=x=>mix(0,GF,ss(5.08,5.36,x)),footing=x=>mix(0,GF,ss(4.8,5.6,x));
const v1=new T.Vector3,v2=new T.Vector3,v3=new T.Vector3,q1=new T.Quaternion,q2=new T.Quaternion,q3=new T.Quaternion,FS={tL:[0,0,0],tR:[0,0,0]};let ftOn=-9;
/* two bones reach for a point given in the space of the joint's parent */
function limb(A,B,ax,ay,az,bx,by,bz,to,sg,w){v1.set(ax,ay,az);v2.set(bx,by,bz);const a=v1.length(),b=v2.length();v3.copy(to).sub(A.position);let D=v3.length();const mx_=a+b,m0=mx_*.88,m1=mx_*.11,n0=Math.abs(a-b)+.16;if(D>m0)D=m0+m1*(1-Math.exp(-(D-m0)/m1));if(D<n0)D=n0-.12*(1-Math.exp(-(n0-D)/.12));const be=Math.PI-Math.acos(clamp((a*a+b*b-D*D)/(2*a*b),-1,1));q1.setFromAxisAngle(AX,sg*be);v2.applyQuaternion(q1).add(v1).normalize();v3.normalize();/* swing forward and back first, then the small sideways part, so it never twists */const ph=Math.atan2(v3.z,v3.y)-Math.atan2(v2.z,v2.y);q3.setFromAxisAngle(AX,ph);q2.setFromUnitVectors(v2.applyQuaternion(q3),v3).multiply(q3);A.quaternion.slerp(q2,w);B.quaternion.slerp(q1,w)}
/* feet stay planted: each one holds its place on the ground, then swings to the next */
function legs(phi,w,C,st,k){const J=me.J,S=C*st,cold=clock-ftOn>.2;ftOn=clock;J.hips.updateMatrix();for(const[s,t,n,o,off]of[[-1,'tL','sL','oL',0],[1,'tR','sR','oR',.5]]){const p=((phi+off)%1+1)%1;let z,l=0,pt=0,gy;const X=me.g.position.x,Z=Math.sin(RY)*PS;if(p<st){z=S/2-S*p/st;gy=ground(X+Z*z*w);pt=.35*ss(st*.6,st,p)*w}else{const q=(p-st)/(1-st);z=mix(-S/2,S/2,ss(0,1,q));l=Math.sin(q*Math.PI);const a=ground(X-Z*(q*C*(1-st)+S/2)*w),b=ground(X+Z*((1-q)*C*(1-st)+S/2)*w);gy=mix(a,b,ss(.05,.6,q))+.32*Math.abs(a-b)*l;pt=.35*(1-ss(0,.5,q))*w+.4*l*(1-q)*w}
  const F=FS[t],Yf=gy+(l*.15*w+pt*.09)*PS,Zf=-.08+z*w;for(const[n,v,sp]of[[0,Yf,38],[1,Zf,55],[2,pt,30]])F[n]=cold?v:damp(F[n],v,sp);pt=F[2];qA.set(s*.138,(F[0]-me.g.position.y)/PS+FT-.837,F[1]);qA.sub(J.hips.position).applyQuaternion(qc.copy(J.hips.quaternion).invert());limb(J[t],J[n],s*.038,-.371,.005,-s*.006,-.381,-.045,qA,1,k);qb.copy(J.hips.quaternion).multiply(J[t].quaternion).multiply(J[n].quaternion).invert().multiply(q1.setFromAxisAngle(AX,pt));J[o].quaternion.slerp(qb,k)}}
/* both hands on a point in the world */
function hands(x,y,z,w){if(w<.002)return;const J=me.J;me.g.updateMatrixWorld(true);for(const[s,a,f]of[[-1,'aL','fL'],[1,'aR','fR']]){qA.set(x,y,z+s*.27);J.chest.worldToLocal(qA);limb(J[a],J[f],s*.056,-.271,.004,s*.009,-.33,.08,qA,-1,w)}}
/* where a hand meets the page: its edge while that is low, then further in as it rises over him */
function touch(l,R){const p=l.g.attributes.position,N=NS;if(p.getY(N)<=R)return[p.getX(N),p.getY(N)];for(let n=1;n<=N;n++){const b=p.getY(n);if(b>=R){const a=p.getY(n-1),q=(R-a)/Math.max(1e-5,b-a);return[mix(p.getX(n-1),p.getX(n),q),R]}}return[p.getX(N),p.getY(N)]}
function flip(i,A,B,u,m){const l=leaves[i];let x,z=EZ,phi=0,w=0,C=2/PS,drop=0,lean=0,hw=0,cx=5,cy=.03,ry,jog=0;const LX=.86,st=.46;
 const dA=i?Math.hypot(EX-A[0],EZ-A[2]):0,ph0=dA/2,go=i?ss(0,1,clamp(u/U1)):1;
 if(u<U1){x=mix(A[0],EX,go);z=mix(A[2],EZ,go);phi=dA*go/2;w=ss(0,.12,go)*(1-ss(.93,1,go));jog=w;ry=go>.955?-Math.PI/2:Math.atan2(EX-A[0],EZ-A[2]);if(go<.02)ry=A[3];drop=.05*w}
 else{const T=flipT(u,l.hard);[cx,cy]=touch(l,2.02);const off=mix(.66,.40,ss(.1,1.5,cy)),bend=ss(U1,U2-.01,u)*(1-ss(.2,1.1,cy))*(1-ss(.3,.42,T));x=T<=0?EX:Math.min(EX,Math.max(LX,cx+off));const d=EX-x;phi=ph0+d/1.15;const done=T>.25?1-ss(.1,1.0,cx):0;hw=ss(U1+.01,U2,u)*(1-done);w=.85*ss(.02,.3,d)*ss(LX+.02,LX+.35,x);C=1.15/PS;drop=.33*bend+.03;lean=bend+.16*hw*(1-bend);ry=-Math.PI/2;
  const g=ss(0,1,clamp((u-.755)/.24));if(g>0){const dB=Math.hypot(B[0]-x,B[2]-EZ),x0=x;x=mix(x0,B[0],g);z=mix(EZ,B[2],g);phi+=dB*g/2;w=Math.max(w*(1-ss(0,.05,g)),ss(0,.12,g)*(1-ss(.9,1,g)));C=mix(C,2/PS,ss(0,.1,g));jog=w;drop=.05*w;hw*=1-ss(0,.06,g);if(g>.02)ry=Math.atan2(B[0]-x0,B[2]-EZ);if(g>.9)ry=B[3]}}
 const gy=footing(x),s1=Math.sin(phi*6.28318),bob=jog*.035*Math.abs(Math.cos(phi*6.28318));place(x,gy+(bob-drop)*PS,z,PS);turnTo(ry,0,0,11);
 const up=ss(.4,1.6,cy)*hw;act({stand:1},[0,jog>.3?0:lean*.25-up*.55,0,jog>.3?0:lean*.4-up*.8],{spine:[lean*.5+jog*.1,0,0],chest:[lean*.5+jog*.06,-s1*.16*jog,0],neck:[-lean*.35,0,0],aL:[-s1*.85*jog,0,-.05*jog],aR:[s1*.85*jog,0,.05*jog],fL:[-1.15*jog,0,0],fR:[-1.15*jog,0,0]},14);
 legs(phi,w,C,st,(i?ss(0,.045,u):ss(U1,U1+.05,u))*(1-ss(.955,1,u)));hands(cx+.05*ss(.2,1,cy),cy-.04-.09*ss(.2,1,cy),z,hw);me.sync();
 if(window.__dbg)__dbg.push([u,cx,cy,x,hw,w,phi%1,drop]);feel(lean>.35?'focus':hw>.5&&cy<1.9?'heave':hw>.3?'joy':'smile');shadow(x,gy,z,PS*1.1,0)}
let landed=0,atI=-1;
function pageGuy(i,f,m,dt,zm,k){if(!me)return;gazeStep(dt);me.g.visible=true;const SP=SPOT(),br=calm?0:Math.sin(m*1.7)*.012,B2={chest:[br,0,0],aL:[br*2,0,-br],aR:[br*2,0,br]};light0(i);joy=Math.max(0,joy-dt);if(atI!==i){atI=i;landed=0}landed+=dt;
 if(i===0&&f<.46){const e=ZO(f),h=1-e,see=ss(.24,.34,f),su=see*(1-ss(.41,.46,f)),hi=joy>0?ss(0,.4,joy):0,K=LK(1-.8*see);/* he grooves: hips lead, shoulders answer, the head comes last */
  const gv=calm?0:(1-see)*(1-.35*near)*(1-hi*.6),bt=m*3.05,g1=Math.sin(bt),g2=Math.sin(bt-.75),g3=Math.sin(bt-1.35),dn=.5-.5*Math.cos(bt*2);place(EX+g1*.030*gv,GF-dn*.016*gv,EZ,PS);turnTo(mix(lx*.12+g2*.045*gv,-.95,see),0,0,14);me.edge(mix(.9,1.25,e));
  /* he turns, sees the size of it, likes the idea */
  act({relax:(1-su*.7)*(1-hi)+.0001,wonder:su*.7,wave:hi},[K[0]-see*.25,K[1]+see*.22,K[2]-see*.5,K[3]+see*.35],{hips:[0,g1*.05*gv,g1*.050*gv],spine:[dn*.02*gv,0,-g2*.060*gv],chest:[br+dn*.02*gv,-lx*.05*h-g2*.05*gv,-g2*.045*gv],neck:[-dn*.035*gv,0,g3*.085*gv],tL:[0,0,-g1*.05*gv],tR:[0,0,-g1*.05*gv],aL:[br*2-g2*.10*gv,0,-br-.05*gv-dn*.03*gv],aR:[br*2+g2*.10*gv,0,br+.05*gv+dn*.03*gv],fL:[-(.16+.10*g2)*gv,0,0],fR:[-(.16-.10*g2)*gv,0,hi*Math.sin(m*11)*.32]});feel(see>.3?(f>.36?'joy':'wow'):near>.45?'smile':mood);shadow(EX,GF,EZ,PS*1.1,0);return}
 if(i||f>=.4)me.edge(1.25);const A=i?SP[i]:[EX,GF,EZ,0],B=SP[Math.min(5,i+1)],u=i<5?flipU(i,f):0;
 if(u>0&&u<1){flip(i,A,B,u,m);return}
 if(u>=1){place(B[0],B[1],B[2],PS);turnTo(B[3]);act({stand:1},LK(.6),B2);feel('smile');shadow(B[0],0,B[2],PS*1.1,0);return}
 if(i===5){const u=clamp((f-.5)/.34);if(u>0){U.eyeM.updateWorldMatrix(true,false);qA.setFromMatrixPosition(U.eyeM.matrixWorld);if(u<.24){const c=ss(.02,.24,u);place(A[0],A[1],A[2],PS);turnTo(mix(A[3],.75,c));act({stand:1-c+.0001,crouch:c*.8},LK(1-c,.35*c,-.35*c));feel('look');shadow(A[0],0,A[2],PS*1.1,0);return}
   /* into the whirlpool: head first, spinning, smaller and smaller */
   const e=clamp((u-.24)/.76),t=ss(0,1,e),a=e*e*9,rr=(1-t)*1.15*ss(0,.4,e),s=PS*mix(1,.05,Math.pow(e,1.5));qB.set(mix(A[0],qA.x,t)+Math.sin(a)*rr*.9,mix(A[1]+FT*PS,qA.y,t)+Math.sin(e*Math.PI)*1.5+(1-Math.cos(a))*rr*.4,mix(A[2],qA.z,t)+Math.sin(e*Math.PI)*1.1);me.g.scale.setScalar(s);me.g.position.copy(qB);RZ=-a*.8;turnTo(.75*(1-t),-ss(.08,.55,e)*1.5,RZ,16);act({leap:Math.max(.0001,1-ss(.1,.4,e)),dive:ss(.1,.4,e)},[0,-.3,0,-.5],null,16);feel(e<.35?'joy':'wow');me.g.visible=e<.97;shadow(A[0],0,A[2],PS*(1-e),e*2);return}}
 /* on the page: breathes, follows you, waves hello on arrival at his own pages, looks at the pop-ups */
 const hello=i===1||i===3?ss(.5,.8,landed)*(1-ss(2.5,3,landed)):0,w=calm?0:Math.max(hello,joy>0?ss(0,.4,joy):0),peek=calm||w>.1?0:ss(.6,1,Math.sin(m*.55+i*2))*.8*(1-near);place(A[0],A[1],A[2],PS);turnTo(A[3]+lx*.2+peek*.25);const K=LK(1-peek);act({stand:.12+(1-w)*.55,relax:(1-w)*.45,wave:w},[K[0]+peek*.55,K[1]-peek*.18,K[2]+peek*.7,K[3]-peek*.3],{...B2,fR:[0,0,w*Math.sin(m*10)*.32]});feel(w>.3?'joy':peek>.4?'look':near>.4||landed<2?'smile':i===4&&mood==='doubt'?'look':mood);shadow(A[0],0,A[2],PS*1.1,0)}
/* the room: drops in, finds his balance, looks left and right (where am I?), then follows you */
let rs=-1,ry=0,rl=false;
function roomGuy(f,m,dt,spin){if(!me)return;gazeStep(dt);light0(6);joy=Math.max(0,joy-dt);me.g.visible=true;const S=1.4,top=.6;if(f<.14){rs=-1;rl=false}else if(rs<0)rs=0;if(rs>=0)rs+=dt;const t=calm?9:rs,br=calm?0:Math.sin(m*1.7)*.012,FALL=.7;
 if(t<FALL){const e=t<0?0:t/FALL,y=top+11*(1-e*e);place(0,y,0,S);if(t<0){RX=-.9;RZ=.8;RY=0}else{RX=-.9*(1-ss(0,1,e));RZ=.8*(1-ss(0,1,e));RY=0}me.g.rotation.set(RX,RY,RZ);act({fall:1},[Math.sin(m*8)*.2,.5,Math.sin(m*8)*.6,.8],{aL:[0,0,Math.sin(m*22)*.35],aR:[0,0,Math.sin(m*22+2)*.35]},14);feel('scared');shadow(0,top,0,S*1.2,(y-top)*.25);return}
 if(!rl){rl=true;if(t<FALL+.3){sqv+=13;react('ouch',.42)}}
 const q=t-FALL,wb=calm?0:Math.exp(-q*1.7)*Math.sin(q*9)*(q<3.5?1:0)*ss(.1,.5,q),L=ss(.8,1.25,q)*(1-ss(1.9,2.35,q)),Rr=ss(1.95,2.5,q)*(1-ss(3.2,3.7,q)),wo=ss(1.0,1.6,q)*(1-ss(4.2,4.9,q)),sc=ss(3.4,3.9,q)*(1-ss(4.9,5.5,q)),fr=ss(4.7,5.6,q),hi=calm?0:Math.max(ss(5.6,6,q)*(1-ss(7.6,8.1,q)),joy>0?ss(0,.4,joy):0);
 ry=damp(ry,clamp(spin,-1,1)*.75,4);place(0,top,0,S);turnTo((Rr-L)*.4+(ry+lx*.15)*fr,0,wb*.07,9);const K=LK(fr),sp=clamp(ry*1.1,-.7,.7)*fr;
 act({stand:Math.max(.02,(1-Math.max(wo*.85,sc))*(1-hi)),wonder:wo*.85*(1-sc),scratch:sc*(1-hi),wave:hi},[clamp((Rr-L)*1.0+K[0]+sp,-1.15,1.15),clamp(-(L+Rr)*.28+K[1],-1,1),(Rr-L)*1.2+K[2]+sp,-(L+Rr)*.3+K[3]],{chest:[br+wb*.05,0,-wb*.1],spine:[0,0,wb*.08],aL:[0,0,-Math.abs(wb)*.7],aR:[0,0,Math.abs(wb)*.7],fR:[0,0,hi*Math.sin(m*10)*.32]},10);
 feel(q<.8?'look':L>.4?'doubt':Rr>.4?'doubt2':sc>.3?'doubt':hi>.3?'joy':Math.abs(ry)>.25?'joy':near>.4?'smile':q<6?'look':mood);shadow(0,top,0,S*1.2,0)}
/* the goodbye: he lands beside "get in touch" and stays with you */
let cs=-1,cl2=false;const CB=new T.Color(getComputedStyle(document.documentElement).getPropertyValue('--red').trim()||'#c0392b');
function drawBye(t,dt,topPx){const m=calm?0:t,H=cv.clientHeight;bk.visible=wd.visible=U.dust.visible=false;if(sunD)sunD.visible=nameL.visible=nameR.visible=wall.visible=false;if(W.fog){W.fog.near=900;W.fog.far=1000}W.background.copy(CB);gazeStep(dt);joy=Math.max(0,joy-dt);guyKit.light.tint.value.setRGB(1.03,.97,.94);
 if(topPx>H*.55){cs=-1;cl2=false}else if(cs<0)cs=0;if(cs>=0)cs+=dt;const q=calm?9:cs,F=.62;me.g.visible=q>0;const V=wide?3.05:6.5,d=V/2/Math.tan(Math.PI/12);if(cam.fov!==30){cam.fov=30;cam.updateProjectionMatrix()}cam.up.set(0,1,0);cam.position.set(0,wide?1.4:1.2,d);tv.set(0,wide?1.24:1.0,0);cam.lookAt(tv);
 const w=cv.width,h=cv.height;let oy=-topPx/H*h;if(!wide){cam.clearViewOffset();cam.updateMatrixWorld();tv.set(0,-.06,.25).project(cam);oy=((1-tv.y)/2*H-($('#contact h2').getBoundingClientRect().top-10))/H*h}cam.setViewOffset(w,h,wide?-w*.28:0,oy,w,h);
 if(q<F){const e=clamp(q/F),y=4.2*(1-e*e);place(0,y,0,1);turnTo(0,-.35*(1-e),0,14);act({fall:1},[0,.4,0,.7],null,16);feel('joy');shadow(0,0,0,1.15,y)}
 else{if(!cl2){cl2=true;if(!calm)sqv+=10}const p=q-F,hi=calm?0:Math.max(ss(.5,.9,p)*(1-ss(3,3.5,p)),joy>0?ss(0,.4,joy):0,.0),br=calm?0:Math.sin(m*1.7)*.012;place(0,0,0,1);turnTo(-.12+lx*.2);act({relax:1-hi+.001,wave:hi},LK(1),{chest:[br,0,0],fR:[0,0,hi*Math.sin(m*10)*.32]});feel(hi>.3?'joy':near>.4||p<6?'smile':mood);shadow(0,0,0,1.15,0)}
 if(!hush)R.render(W,cam)}
const TI=[[1,1,1],[.95,1.0,1.0],[.93,.95,1.03],[1.03,.96,.92],[1,1.01,1.03],[1.02,.98,.97],[1.05,.95,.87]];function light0(i){if(i&&sunD)sunD.visible=nameL.visible=nameR.visible=wall.visible=false;guyKit.light.tint.value.setRGB(...TI[i])}

/* ================= the gallery: everything he has made, in one round room ================= */
const VM=id=>'https://vimeo.com/'+id,IG=id=>'https://www.instagram.com/reel/'+id+'/';
/* key, aspect, title, what it is, link, views */
const ROWS=[[
['saudi',.6,'Nabeeh, Saudi Founding Day','AI film. Direction of every scene, edit and grade.',VM(1184542390)],['long',.75,'Tata Batata, Long Fries','AI commercial. Concept, AI visuals and edit.',VM(1243826017)],['iftar',1.78,'Coldwell Banker Egypt, iftar and awards night','Event film. Shot, edited and graded.',VM(1184538897)],['carely',.6,'Carely','Paper cut-out animation ad.',VM(1213826593)],['last',.75,'Tata Batata, The Last Fry','AI commercial. A short comedy about one last fry.',VM(1243825558)],['eye',.6,'Real estate lifestyle film','Creative direction, scenario, edit and grade.',VM(1235948224)],['cbp',1.78,'Coldwell Banker CORE, project video','Script, edit and grade.',VM(1183707765)],['navy',.75,'Ammar Designs, navy sofa','Product film.',VM(1243815594)],['farm',.6,'Tata Batata, from farm to table','AI commercial.',VM(1249715138)],['every',.75,'Tata Batata, Tata Everywhere','AI commercial.',VM(1243825725)],['offw',.75,'Ammar Designs, off-white sofa','Product film.',VM(1243816143)],['sofa',.6,'Ammar Designs, black sofa','Product film.',VM(1243814719)]],[
['cb',1.78,'Coldwell Banker Egypt, company brand film','Edit and colour grade.',VM(1069395985)],['skaik',.75,'Dr. Mahmoud Skaik, Tiara Dental Clinic','Personal branding reel for a clinic director.',VM(1256795916)],['story',1.78,'The Story Behind, Dubai season promo','Edit, colour, kinetic typography and sound mix.',VM(1256795173)],['cheesy',.75,'Tata Batata, Cheesy Loaded Potato','Product film.',VM(1256796397)],['nabeeh',1.78,'Nabeeh, crafted with Saudi precision','Edit and colour grade.',VM(1183701944)],['poland',.75,'Tiara Dental Clinic, from Poland to Cairo','Patient story reel.',VM(1256795915)],['takes',1.78,'All It Takes, for Mohamed Oka','Edit, colour and kinetic typography.',VM(1256795593)],['talk',.75,'Coldwell Banker Egypt, talking-head interview','Edit and colour grade.',VM(1184539758)]],[
['r_prompt',.75,'Never hunt for a video prompt again','My most watched reel. How to find strong prompts for AI video.',IG('DYaO_E-ofvM'),'428K'],['r_edit',.75,'Claude Code edited this whole reel for me','What an AI editing session looks like while it runs.',IG('Df-OwE-h474'),'353K'],['r_plug',.75,'5 free plugins for Claude Code','The ones worth installing first.',IG('Df77MQKIUB1'),'172K'],['r_4k',.75,'You shoot in 4K, then ruin it on export','Export settings that keep the quality.',IG('DUWQ7lniAdE'),'172K'],['r_log',.75,'Shooting in Log, then colouring it','How the look comes together in the grade.',IG('DZLK49mIpPc'),'106K'],['r_models',.75,'15 AI models through one free API','For side projects and agents.',IG('DgF7PIVoNdh'),'105K'],['r_motion',.75,'Better motion graphics with Claude','A free site that fixes the usual result.',IG('DgnxAZookLW'),'68K'],['r_phone',.75,'Claude can now use your phone','How the tool works, step by step.',IG('DhD-WRqP5B_'),'53K'],['r_slow',.75,'Slow motion, done properly','Frame rates and the right settings.',IG('DVRbUnfiAX7'),'52.9K'],['r_mute',.75,'The muffled sound you hear in films','A low-pass effect in Premiere.',IG('DfxgkAKoRSX'),'22.7K'],['r_blend',.75,'94 Blender skills for Claude Code','3D scenes from a sentence.',IG('DgLOEdOIRpC'),'13.9K'],['r_smooth',.75,'The secret of smooth movement in video','Easing and rhythm.',IG('DUjQpF0iIQI'),'13.9K'],['r_soft',.75,'Which editing software is best?','A straight answer.',IG('DUoiP6XiEcM'),'6.1K'],['r_day',.75,'One day to get good at Claude','Four simple steps.',IG('DfiEMPbIAvz'),'2.9K']]];
const wd=new T.Group();wd.visible=false;W.add(wd);const WR=10.6,WH=2.95,WY=[9,5.9,2.2],rows=[],hit=[];
{/* room: a warm drum with light behind the figure */
 const gx=canvas(1024,512,(x,w,h)=>{x.fillStyle='#b8431b';x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5e1c08');g.addColorStop(.42,'#c24a1f');g.addColorStop(.62,'#ff9a4d');g.addColorStop(.7,'#e06a2c');g.addColorStop(1,'#7a270d');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const wall=add(wd,new T.CylinderGeometry(15,15,17,64,1,true),new T.MeshBasicMaterial({map:gx,side:T.BackSide}),0,6.4,0);wall.castShadow=wall.receiveShadow=false;U.wall=wall;
 const fx=canvas(1024,1024,(x,w,h)=>{const g=x.createRadialGradient(512,512,30,512,512,512);g.addColorStop(0,'#ffb067');g.addColorStop(.2,'#e2702f');g.addColorStop(.55,'#a83c17');g.addColorStop(1,'#6b210a');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#00000014';x.lineWidth=3;for(let r=60;r<512;r+=17){x.beginPath();x.arc(512,512,r+Math.sin(r)*3,0,7);x.stroke()}});
 const fl=add(wd,new T.CircleGeometry(15,72),new T.MeshStandardMaterial({map:fx,roughness:.95}),0,0,0,-Math.PI/2);fl.castShadow=false;
 /* the lens he came through is now the stage */
 [['#1a8092',2.1,.12],['#efa23f',1.78,.24],['#24537a',1.46,.36],['#d42b1e',1.14,.48],['#17171a',.84,.6]].forEach(([c,r,h],i)=>{add(wd,cyl(r,r+.03,h,72),M(c,.45),0,h/2,0);const e=add(wd,new T.TorusGeometry(r,.018,8,90),M('#fffdf7',.5),0,h,0,Math.PI/2);e.castShadow=false});
 const round=(k,ar)=>{const H=ar>1?300:400,Wd=Math.round(H*ar),t=canvas(Wd,H,()=>{}),x=t.x;const paint=im=>{x.clearRect(0,0,Wd,H);x.save();x.beginPath();const r=H*.045;x.moveTo(r,0);x.arcTo(Wd,0,Wd,H,r);x.arcTo(Wd,H,0,H,r);x.arcTo(0,H,0,0,r);x.arcTo(0,0,Wd,0,r);x.closePath();x.clip();if(im){const q=Math.max(Wd/im.width,H/im.height),sw=Wd/q,sh=H/q;x.drawImage(im,(im.width-sw)/2,(im.height-sh)*.4,sw,sh,0,0,Wd,H)}else{x.fillStyle='#3a1206';x.fillRect(0,0,Wd,H)}x.restore();t.needsUpdate=true};paint();(tex[k]=tex[k]||[]).push(paint);return t};
 ROWS.forEach((list,r)=>{const g=new T.Group();g.position.y=WY[r];wd.add(g);const gap=.26,ws=list.map(q=>WH*q[1]+gap),one=ws.reduce((a,b)=>a+b),full=2*Math.PI*WR,rep=Math.max(1,Math.round(full/one)),sc=full/(one*rep),mats=list.map(q=>new T.MeshBasicMaterial({map:round(q[0],q[1]),transparent:true,alphaTest:.5,side:T.DoubleSide}));let a=0;
  for(let n=0;n<rep;n++)list.forEach((q,i)=>{const da=ws[i]*sc/WR,w=da-gap/WR,hh=Math.min(WH,w*WR/q[1]),N=14,ps=[],uv=[],ix=[];for(let j=0;j<=N;j++){const u=j/N,b=-w/2+u*w;ps.push(Math.sin(b)*WR,-hh/2,-Math.cos(b)*WR,Math.sin(b)*WR,hh/2,-Math.cos(b)*WR);uv.push(u,0,u,1);if(j<N){const z=j*2;ix.push(z,z+2,z+1,z+1,z+2,z+3)}}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(ps,3));ge.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();ge.computeBoundingSphere();const m=new T.Mesh(ge,mats[i].clone());m.material.map=mats[i].map;m.rotation.y=-(a+da/2);m.userData={q,r,s:1};g.add(m);hit.push(m);a+=da});
  rows.push({g,rot:[0,.35,.1][r],v:0,idle:[.035,-.028,.032][r]})});
 }
/* drag a row to spin it, tap a card to open it */
const ray=new T.Raycaster(),nd=new T.Vector2,sec=$('.world');let drag=null,hot=null;
const at=e=>{nd.set(e.clientX/cv.clientWidth*2-1,1-e.clientY/cv.clientHeight*2);ray.setFromCamera(nd,cam);const h=ray.intersectObjects(hit)[0];return h&&h.distance>6?h:null};
const rowAt=e=>{const h=at(e);if(h)return h.object.userData.r;const y=e.clientY/innerHeight;return y<.3?0:y<.55?1:2};
sec.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||!wd.visible)return;drag={x:e.clientX,y:e.clientY,r:rowAt(e),m:0,id:e.pointerId,v:0,at:e.timeStamp};rows[drag.r].v=0});
addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x;drag.m+=Math.abs(dx);drag.x=e.clientX;const k=dx*2.3/innerWidth*(wide?1:.75);const n_=e.timeStamp,el=Math.max(4,n_-drag.at)/1000;drag.at=n_;rows[drag.r].rot-=k;drag.v=mix(el>.09?0:drag.v,-k/el,.35);if(drag.m>6)sec.classList.add('grab')}else if(wd.visible&&e.pointerType==='mouse'){const h=e.target.closest('.world')&&!e.target.closest('a,button')?at(e):null;hot=h?h.object:null;sec.style.cursor=hot?'pointer':'grab'}},{passive:true});
const up=e=>{if(!drag)return;const d=drag;drag=null;if(d.m>6&&e.timeStamp-d.at<80&&Math.abs(d.v)>.12){rows[d.r].v=clamp(d.v*.8,-1.7,1.7);rows[d.r].idle=Math.sign(d.v)*Math.abs(rows[d.r].idle)}rows[d.r].rest=d.m>6?2.6:0;sec.classList.remove('grab');if(e.type==='pointerup'&&d.m<7){const h=at(e);if(h)openItem(h.object.userData.q)}};sec.addEventListener('wheel',e=>{if(!wd.visible||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const q=rows[rowAt(e)],k=e.deltaX*2.0/innerWidth;q.rot+=k;q.v=mix(q.v,clamp(k*22,-1.5,1.5),.25);q.rest=2.6},{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);
$$('.world [data-spin]').forEach(b=>b.onclick=()=>rows.forEach((r,i)=>r.v+=(+b.dataset.spin)*(1.6-.25*i)));
const TAGS=[[$('#tg1'),(WY[0]+WY[1])/2],[$('#tg2'),WY[2]+WH/2+.18]];let lastF=0;
function drawWorld(f,t,dt){const m=calm?0:t,sf=clamp((f-lastF)/Math.max(dt,.001),-1.2,1.2);lastF=f;
 let v=0;rows.forEach((r,i)=>{if(!drag||drag.r!==i){r.rest=Math.max(0,(r.rest||0)-(Math.abs(r.v)<.03?dt:0));r.idk=mix(r.idk??1,calm||hot||drag||r.rest>0||Math.abs(r.v)>.05?0:1,1-Math.exp(-dt*3));r.rot+=(r.v+r.idle*r.idk+sf*[.5,-.4,.45][i])*dt;r.v*=Math.exp(-dt*1.35)}else r.v*=Math.exp(-dt*6);r.g.rotation.y=r.rot;if(Math.abs(r.v)>Math.abs(v))v=r.v});
 hit.forEach(o=>{const s=mix(o.userData.s,o===hot?1.045:1,1-Math.exp(-dt*10));if(Math.abs(s-o.userData.s)>1e-4){o.userData.s=s;o.scale.set(s,s,s>1?1-(s-1)*2:1)}const c=o===hot?1:hot?.72:1;o.material.color.setScalar(mix(o.material.color.r,c,1-Math.exp(-dt*8)))});
 roomGuy(f,m,dt,v+sf*.8);
 /* camera: falls through the ring of screens, then settles in front of him */
 const e=1-Math.pow(1-clamp(f/.34),3),x=TCH?0:ss(.86,1,f);const pw=wide?[0,3.7,9.5]:[0,3.8,10],lk=wide?3.45:3.3;
 cam.position.set(mix(0,pw[0]+px*.5,e),mix(27,pw[1]-py*.25,e)+x*4,mix(.05,pw[2],Math.pow(e,1.6))+x*1);tv.set(0,mix(0,lk,Math.pow(e,2)),mix(0,-1,e));cam.up.set(0,e<.5?mix(0,1,e*2):1,e<.5?mix(-1,0,e*2):0).normalize();cam.lookAt(tv);cam.up.set(0,1,0);
 const h0=cam.fov,fv=wide?clamp(53*1.55/asp,48,64):70;cam.fov=fv;cam.updateProjectionMatrix();cam.clearViewOffset();if(!wide)cam.setViewOffset(cv.width,cv.height,0,cv.height*.085*e,cv.width,cv.height);
 cam.updateMatrixWorld();for(const[el,y]of TAGS){const q=tv.set(Math.sin(wide?-.62:-.3)*WR,y,-Math.cos(wide?-.62:-.3)*WR).project(cam),o=ss(.3,.42,f)*(1-ss(.84,.94,f));el.style.opacity=o;el.style.transform=`translate(${Math.max(14,(q.x+1)/2*innerWidth)}px,${(1-q.y)/2*cv.clientHeight}px) translateY(-50%) scale(${.8+.2*o}) rotate(-3deg)`}
 const fog=Math.max(1-ss(0,TCH?.035:.09,f),x);W.fog=W.fog||new T.Fog(COL[6],1,2);W.fog.color.set(COL[6]);W.fog.near=mix(60,.1,fog);W.fog.far=mix(90,.6,Math.pow(fog,.5));W.background.set(COL[6]);
 hemi.intensity=.62;sun.intensity=.62;fill.intensity=.3;rim.intensity=.5}

/* ---- camera ---- */
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
let gq=1;const pr=(w,h)=>Math.min(devicePixelRatio||1,TCH?1.5:w<800?1.6:2,Math.sqrt(6e6/(w*h||1)))*gq;function regrade(){gq=(window.gov||{q:1}).q;const w=cv.clientWidth,h=cv.clientHeight,m=TCH?1024:gq>.95?(innerWidth<800?2048:4096):gq>.7?2048:1024;R.setPixelRatio(pr(w,h));R.setSize(w,h,false);if(sun.shadow.mapSize.x!==m){sun.shadow.mapSize.set(m,m);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
let sw=0,sh=0;function size(){const w=cv.clientWidth,h=cv.clientHeight;if(w===sw&&h===sh&&printed!==null)return;sw=w;sh=h;R.setPixelRatio(pr(w,h));R.setSize(w,h,false);asp=w/h;cam.aspect=asp;wide=asp>1.15&&(w>=900||asp>1.5);document.documentElement.classList.toggle('book',wide);cam.updateProjectionMatrix();printAll(wide);fitAll()}
/* where the camera sits for each spread: target x,y,z, distance, pitch, yaw */
const V=[[3.0,0,.1,18.4,.86,0],[.15,1.55,-.5,17,.6,-.03],[.15,1.75,-.6,17.2,.64,.04],[.15,1.8,-.6,17,.64,.04],[.15,1.4,-.6,16.4,.64,-.035],[.15,1.7,-.6,17,.68,-.03]];
const NV=[[3.0,.3,.1,20.4,.9,0],[2.45,1.9,-.5,20.5,.6,-.05],[2.5,2,-.5,19.5,.62,.06],[2.5,2.2,-.6,21.5,.64,-.05],[2.4,1.5,-.5,21.5,.6,.06],[2.35,2.95,-.6,23.2,.68,-.04]];
/* phones: for every spread, how far to step back and how high to lift the picture so it ends above its words */
const TOPS=[0,3.4,5.4,5.3,4.3,6.1],FIT=[[1,.225],[1,.225],[1,.225],[1,.225],[1,.225],[1,.225]];
function fitAll(){if(wide)return;const H=cv.clientHeight,c=new T.PerspectiveCamera(30,asp,.1,200),v=new T.Vector3,hd=$('header').offsetHeight+6;for(let i=1;i<6;i++){const A=NV[i],D=(A[3]-.25)*clamp(.62/asp,1.1,1.45),q=S[i].firstElementChild,t=q.querySelector('h2'),top=q.getBoundingClientRect().height-(q.getBoundingClientRect().bottom-t.getBoundingClientRect().top)-14;let m=1,o=0;
 for(let n=0;n<14;n++){const d=D*m,ya=A[5]*.68,pi=A[4];c.position.set(A[0]+Math.sin(ya)*Math.cos(pi)*d,A[1]+Math.sin(pi)*d,A[2]+Math.cos(ya)*Math.cos(pi)*d);c.lookAt(A[0],A[1],A[2]);c.updateMatrixWorld();let b=-9;for(const x of[0,2.5,5.2]){v.set(x,-.5,3.62).project(c);b=Math.max(b,(1-v.y)/2*H)}v.set(2.6,TOPS[i],-1.6).project(c);const u=(1-v.y)/2*H,k=(b-u)/(top-hd);o=(b-top)/H;if(k<=1.002)break;m*=Math.min(1.25,k)}FIT[i]=[m,Math.max(.1,o)]}FIT[0]=[1,FIT[1][1]]}
const ca=new T.Color,cb=new T.Color;let hush=false,t0=performance.now(),clock=0,born=null,wasTurn=false;
const REST=[[-1,-.975],[-.645,-.21],[.39,.455],[1,1.43],[2,2.43],[3,3.43],[4,4.43],[5,5.49],[6.43,99]];let gl=null,quiet=0,lastY=scrollY,dirY=1;
let moved=false;const stopG=()=>{moved=true;gl=null;quiet=0};for(const n of['wheel','touchstart','pointerdown','keydown'])addEventListener(n,stopG,{passive:true});
const yOf=c=>{const I=$('#intro');if(c<0)return I.offsetTop+(c+1)*I.offsetHeight;const n=Math.floor(c);return S[n].offsetTop+(n?c-n:Math.max(0,(c-.26)/.74))*S[n].offsetHeight};let touch_=false;addEventListener('touchstart',()=>touch_=true,{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,()=>{touch_=false;quiet=0},{passive:true});
const live_p=()=>{const q=$('#intro').getBoundingClientRect();return clamp(-q.top/q.height)};
window.snap=()=>{gl=null;quiet=0;moved=false;lastY=scrollY;A=rawA();if(TCH)window.phA=A;read();cur=target;window.snapL=true};
function phStep(dt){const T=rawA(),D=T-A,d=Math.abs(D);if(d<1e-5){if(window.phA!==A){window.phA=A;read()}return}
 if(calm||d>2.6)A=T;else{const v=.95+2.4*Math.max(0,d-.9);A+=Math.sign(D)*Math.min(d*(1-Math.exp(-dt*10)),v*dt);if(Math.abs(T-A)<2e-4)A=T}window.phA=A;read()}
const rawC=()=>{const a=rawA();return a<0||a>=1?a:.26+.74*a};
if(TCH){
 if(/[?&]fps/.test(location.search)){const o=document.body.appendChild(document.createElement('pre'));o.style.cssText='position:fixed;left:8px;bottom:80px;z-index:99;margin:0;padding:8px;background:#000c;color:#7f7;font:13px monospace;pointer-events:none';let c=0,m=0,l=0,s0=0;const f=n=>{requestAnimationFrame(f);c++;m=Math.max(m,n-l);l=n;if(n-s0>1000){o.textContent=c+' fps  max '+Math.round(m)+'ms\nat '+A.toFixed(2)+'\nq '+(window.gov||{}).q+'  '+innerWidth+'x'+innerHeight+'@'+devicePixelRatio+' lost '+(window.GLlost?GLlost():'?');c=0;m=0;s0=n}};requestAnimationFrame(f)}}
function glide(dt){const y=scrollY;if(gl){gl.t+=dt;const u=clamp(gl.t/gl.d),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;scrollTo({top:mix(gl.a,gl.b,e),behavior:'instant'});lastY=scrollY;if(u>=1)gl=null;return}
 if(Math.abs(y-lastY)>.5){dirY=Math.sign(y-lastY);lastY=y;quiet=0;return}quiet+=dt;if(!moved||innerHeight<50||calm||touch_||quiet<.22||drag||document.querySelector('dialog[open]'))return;const lp=$('#intro')?live_p():1,c=TCH?rawC():lp<1?lp-1:target;if(REST.some(q=>c>=q[0]-.004&&c<=q[1]+.004))return;let to=null;for(const q of REST){if(dirY>0&&q[0]>c){to=q[0]+(q[0]>=1&&q[0]<6?.02:q[0]===.39?.03:0);break}if(dirY<0&&q[1]<c)to=q[1]-.01}if(to===null)return;const b=yOf(to);gl={a:y,b,t:0,d:c>.45&&c<5&&to>.4?clamp(Math.abs(to-c)*(TCH?6.5:9),.7,TCH?3.9:5.4):clamp(Math.abs(b-y)/innerHeight*1.15,.55,2.4)}}
/* one scene per frame is drawn small under the opening, so nothing has to load while someone scrolls */
const WARM=[.05,.3,.7,1.2,1.7,2.2,2.7,3.2,3.7,4.2,4.7,5.2,5.6,5.9,6.08,6.25,6.45,6.7,6.92,.05,1.2,2.2,3.2,4.2,5.2,5.5,5.62,5.75,5.9];let wn=-1,wT=0;
function warm(now){if(wn>=WARM.length+1)return false;const done=()=>{wn=99;R.setPixelRatio(pr(cv.clientWidth,cv.clientHeight));R.setSize(cv.clientWidth,cv.clientHeight,false);cur=target;born=null;if(window.live)live.go=true;return false};
 if(!window.live||!live.solid||live.p>(TCH?.8:.6)||hold)return done();if(TCH&&wn>=0&&A>-.99&&A<-.645)return false;if(printed===null)return false;if(wn<0){if(!wT)wT=now;if(Object.keys(pics).length<Object.keys(IMG).length&&now-wT<4000)return true;wn=0;R.setPixelRatio(.2);R.setSize(cv.clientWidth,cv.clientHeight,false)}
 if(wn===WARM.length){drawBye(clock+=.03,.03,0);wn++;return done()}cur=WARM[wn++];draw(clock+=.03,.03);return true}
let skip=0,barN=0;let hold=false;function frame(now){requestAnimationFrame(frame);if(hold)return;const rdt=Math.min(.1,(now-t0)/1000),dt=Math.min(.04,rdt);t0=now;if(document.hidden||innerHeight<50)return;if(window.gov&&gov.q!==gq)regrade();if(TCH&&wn<99)phStep(rdt);if(warm(now))return;if($('#work').getBoundingClientRect().top<-5){gl=null;const q=$('#contact').getBoundingClientRect().top;if(q<innerHeight){if(TCH){words_(-9);A=rawA()}clock+=dt;drawBye(clock,dt,q)}return}if(++barN%6===0)TCH?read():bars();clock+=dt;if(TCH&&wn>=99)phStep(rdt);glide(dt);if(window.live&&live.solid&&live.p<.7&&++skip>4&&printed!==null)return;
 if(TCH||Math.abs(target-cur)>1.7||calm)cur=target;else cur=mix(cur,target,1-Math.exp(-dt*6));draw(clock,dt)}
let vo=[];const words_=u=>S.forEach((q,n)=>{if(!n)return;const c=u-n,o=n===6?ss(.27,.4,c):c<0||c>1?0:ss(0,.02,c)*(1-(n===5?ss(.5,.56,c):ss(.43,.5,c))),k=o.toFixed(2);if(vo[n]===k)return;vo[n]=k;if(n===6)document.documentElement.classList.toggle('inroom',o>.5);const e=q.firstElementChild;e.style.opacity=k;e.style.visibility=o>.01?'visible':'hidden'});function draw(t,dt){if(born===null)born=t;if(TCH)words_(cur);const sc=Math.min(6,Math.floor(cur)),f=cur-sc,i=Math.min(sc,5),room=sc===6,tn=!room&&i<5?flipT(flipU(i,f),!i):0,k=ss(0,1,tn),zm=sc===5?ss(.62,.97,f):0;px=mix(px,mx,.05);py=mix(py,my,.05);const m=calm?0:t;bk.visible=!room;wd.visible=room;if(!room)TAGS.forEach(q=>q[0].style.opacity=0);U.dust.visible=!room;if(room){drawWorld(f,t,dt);if(!hush)R.render(W,cam);P.forEach(p=>{p.on=false;p.e.forEach(e=>e.q=e.v=0)});return}lastF=0;hot=null;if(cam.fov!==30){cam.fov=30;cam.updateProjectionMatrix()}if(W.fog){W.fog.near=900;W.fog.far=1000}
 if(tn>.02&&!wasTurn){wasTurn=true;swish()}else if(tn<=.02)wasTurn=false;
 leaves.forEach((l,n)=>{turn(l,n<i?1:n===i?tn:0);const act=n===i&&tn>0;l.f.position.y=l.b.position.y=act?.03:(n<i?.0:0)+(n===i?.012:n===i-1?.012:n<i?-.004*(i-n):-.004*(n-i));l.f.visible=l.b.visible=n>=i-1&&n<=i+1});
 const open=i?1:k;blockL.scale.y=clamp((i+(i?0:k*.6))/5,.05,1);blockL.position.y=-.365+.17*blockL.scale.y*2-.005;blockL.position.y=-.02-.17*blockL.scale.y;blockL.visible=open>.995;blockR.scale.y=clamp(1-i/7,.2,1);blockR.position.y=-.02-.17*blockR.scale.y;boardR.position.y=-.42;
 /* closed album floats and faces you, then lies down as it opens */
 const intro=calm?1:1-Math.pow(1-clamp((t-born)/1.5),4),fl=1-ss(0,.75,i?1:f/.75);
 if(!wide&&!TCH)S.forEach((q,n)=>{if(n&&n<6)q.firstElementChild.style.opacity=n===i?1-ss(.36,.46,f):n===i+1?ss(.985,1,f):0});heroBook(i,f,m);
 win.visible=false;if(win.visible){const l=leaves[0],a=Math.PI*ss(0,1,tn),r=2.62;win.position.set(Math.cos(a)*r-Math.sin(a)*.05,Math.sin(a)*r+Math.cos(a)*.05,-1.12);win.rotation.set(0,0,0);win.rotation.set(-Math.PI/2,0,0);win.rotation.order='ZXY';win.rotation.z=a;win.visible=tn<.5}
 /* which spread is standing */
 P.forEach((p,n)=>{const on=n>0&&n===i&&(f<.44||n===5);if(on!==p.on){p.on=on;p.at=t}p.g.visible=n>0&&(n===i&&tn<.35||p.on);if(!p.g.visible)p.e.forEach(e=>{e.q=e.v=0});else springs(p,t,dt)});
 /* light and colour */
 ca.set(BC[i]);if(k)ca.lerp(cb.set(BC[i+1]),ss(.3,.7,k));W.background.copy(ca);if(TCH&&i===5)ca.lerp(cb.set(COL[6]),ss(.77,.84,f));window.bookTone='#'+ca.getHexString();if(TCH&&i===5)ca.copy(W.background);
 const dim=1;hemi.intensity=.5*dim;sun.intensity=.58*dim;fill.intensity=.42*dim;
 rim.intensity=.22;U.dust.rotation.y=m*.02;U.dust.position.y=Math.sin(m*.3)*.2;U.dust.material.opacity=.4;
 if(i===2||i===1&&k){U.fg=mix(U.fg||0,i===2&&P[2].on?1:0,1-Math.exp(-dt*(P[2].on?1.9:9)));U.film.geometry.setDrawRange(0,Math.floor(U.fg*U.filmN/6)*6);U.strip.offset.x=-m*.02-f*.35;U.film.rotation.y=m*.06+f*.6;U.team.forEach((o,n)=>{o.position.y=Math.max(0,Math.sin(m*2.3-n*.42))*.13});const c=(m%3.4);U.clap.rotation.z=c<.22?.55*(1-c/.22):.55*ss(.5,1.2,c)}
 else U.fg=0;
 if(i===5){reel(m,ss(.55,1,zm));U.eye.needsUpdate=true;const a=P[5].on?t-P[5].at:0;U.rings.forEach((r,n)=>{const e=1-Math.pow(1-clamp((a-.3-n*.13)/1.5),4),d=n%2?-1:1;r.rotation.z=d*((1-e)*3.4)+Math.sin(m*.35+n*.8)*.09+zm*zm*(1.5+n*1.35)*(calm?0:1)*1.6;r.parent.position.z=(n*.24*e+(1-e)*(-.1))*(1-zm)-zm*n*.34});U.eyeM.position.z=.98*(1-zm)-1.3*zm+.02;U.hub.rotation.y=px*.22;U.hub.rotation.x=-.42+py*.1}
 if(i===3){U.feed.offset.y=-(m*.045+f*.25);U.phone.rotation.y=-.24+px*.15+Math.sin(m*.6)*.03;U.icons.forEach((o,n)=>{const u=(m*.14+n/9)%1;o.position.set(3.95+Math.sin(u*6+n*2)*.42+(n%2)*.35,1.1+u*4.1,-.7+(n%3)*.3);o.rotation.set(0,Math.sin(m*1.2+n)*.5,Math.sin(m+n)*.2);o.children[0].scale.setScalar(Math.sin(u*Math.PI)*1.05+.001)})}
 if(i===4){reel(m,0);const a=U.snow.geometry.attributes.position;if(!calm){for(let n=1;n<a.array.length;n+=3){a.array[n]-=.4*dt;a.array[n-1]+=Math.sin(t+n)*.0018;if(a.array[n]<0)a.array[n]=5.5}a.needsUpdate=true}U.rig.h.rotation.y=px*.3+Math.sin(m*.5)*.1;U.lit.forEach((o,n)=>o.material.color.setScalar(1).multiply(cb.set(Math.sin(m*1.3+n*2.1)>-.92?'#ffd58a':'#e8a94f')));U.leaf.forEach((o,n)=>{const u=(m*.11+n/9)%1;o.position.set(3.7+Math.sin(u*8+n)*.7-u*.9,2.4*(1-u)+.03,.5+n*.09+u*.7);o.rotation.set(u*9+n,u*6,n)})}
 if(i===0)reel(m,0);
 /* camera */
 const Q=wide?V:NV,A=Q[i],B=Q[Math.min(5,i+1)],L=n=>mix(A[n],B[n],k),lift=Math.sin(k*Math.PI)*(i?2.1:.9),push=i?-1.1*ss(0,.7,f)*(1-k):0;
 let d=L(3)+lift+push;const hc=heroCam(i,f)*(TCH?.3:1);if(wide){d*=clamp(1.62/asp,1,1.42)}else d*=clamp(.62/asp,1.1,1.45)*mix(FIT[i][0],FIT[Math.min(5,i+1)][0],k);const oy=wide?0:mix(FIT[i][1],FIT[Math.min(5,i+1)][1],k);
 const pi=L(4)+py*.05,ya=mix(A[5]*(1-f*1.6),B[5],k)+px*.07;const bmp=i<5?(i?ss(.44,.56,f)*(1-ss(.78,.96,f)):ss(.02,.38,f)*(1-ss(.78,.96,f))):0,pan=wide?0:clamp((.75-asp)/.3,0,1)*(i?.95:mix(.15,.8,ss(.5,.62,f)*(1-ss(.62,.7,f))))*bmp;tv.set(L(0)+pan,L(1)+Math.sin(k*Math.PI)*(i?.85:.3),L(2)+.75*bmp);cam.position.set(tv.x+Math.sin(ya)*Math.cos(pi)*d,tv.y+Math.sin(pi)*d,tv.z+Math.cos(ya)*Math.cos(pi)*d);cam.lookAt(tv);if(hc>0){pullBack(hc)}
 pageGuy(i,f,m,dt,zm,k);
 if(zm){U.eyeM.updateWorldMatrix(true,false);const ep=new T.Vector3().setFromMatrixPosition(U.eyeM.matrixWorld),en=new T.Vector3(0,0,1).transformDirection(U.eyeM.matrixWorld);cam.position.lerp(ep.clone().addScaledVector(en,.55),zm);if(!calm)cam.up.set(Math.sin(zm*zm*1.1),Math.cos(zm*zm*1.1),0);tv.lerp(ep,ss(0,.6,zm));cam.lookAt(tv);cam.up.set(0,1,0)}
 const w=cv.width,h=cv.height,cl=heroOff(i,f)*(TCH?.3:1);cam.setViewOffset(w,h,0,(wide?h*.012:h*oy)*(1-zm)*(1-cl),w,h);if(me&&zm<1){/* the camera tips up so a jump never leaves the frame */const s=me.g.scale.x,g_=(i?1:ss(.3,.4,f))*(1-ss(0,.5,zm));cam.updateMatrixWorld();cam.setViewOffset(w,h,0,(wide?h*.012:h*oy*(1-.8*bmp))*(1-zm)*(1-cl),w,h);if(g_>0){hv.copy(me.g.position);hv.y+=1.62*s;hv.project(cam);const o=.05*Math.log(1+Math.exp(Math.min(20,(hv.y-.8)/.05)))*g_;cam.setViewOffset(w,h,0,(wide?h*.012:h*oy*(1-.8*bmp))*(1-zm)*(1-cl)-o*h/2,w,h)}}
 if(!hush)R.render(W,cam)}
size();addEventListener('resize',size);
/* test hook: jump to a page and let its motion settle */
window.__bye=(sec,x=0,y=0)=>{hold=true;mx=x;my=y;seen=true;hush=true;const q=$('#contact').getBoundingClientRect().top;cs=-1;for(let n=0;n<sec*30;n++)drawBye(clock+=1/30,1/30,q);hush=false;drawBye(clock+=1/30,1/30,q)};
/* walks the whole story in small steps and reports every number that could jump */
window.__walk=(a,b,sec,x=.2,y=-.1)=>{hold=true;mx=x;my=y;seen=true;hush=true;const N=Math.round(sec*60),o=[];cur=target=a;for(let n=0;n<60;n++)draw(clock+=1/60,1/60);for(let n=0;n<=N;n++){still=0;cur=target=mix(a,b,n/N);draw(clock+=1/60,1/60);const v=new T.Vector3().setFromMatrixPosition(me.head.matrixWorld).project(cam),r=me.g.rotation;o.push([cur,v.x,v.y,me.g.scale.x,r.x,r.y,r.z,...['neck','chest','aL','aR','fR','tL','sL','hips'].flatMap(j=>{const q=me.J[j].quaternion,s=q.w<0?-2:2;return[q.x*s,q.y*s,q.z*s]}),me.g.visible?1:0,me.g.position.x,me.g.position.y,me.g.position.z,...me.head.mouth.toArray(),...me.head.brow.toArray()])}hush=false;return o};
window.__go=(c,sec,x=0,y=0)=>{hold=true;mx=x;my=y;seen=true;still=0;cur=target=c;hush=true;for(let n=0;n<sec*30;n++)draw(clock+=1/30,1/30);hush=false;draw(clock+=1/30,1/30);return[R.info.render.calls,R.info.render.triangles]};
(document.fonts?Promise.race([Promise.all(['800 60px Archivo','780 40px Archivo','450 40px Archivo','40px "Covered By Your Grace"'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]):Promise.resolve()).catch(()=>{}).then(()=>guyKit.ready).then(()=>{guyStart();document.documentElement.classList.add('gl');if(window.BACK)scrollTo({top:BACK,behavior:'instant'});printed=null;size();requestAnimationFrame(frame)});
}catch(e){console.error(e);document.documentElement.classList.remove('book');document.documentElement.classList.add('flat');S.forEach((q,n)=>q.style.background=COL[n]);const f=()=>{document.body.style.background=COL[scene]};addEventListener('scroll',f,{passive:true});f()}
}
