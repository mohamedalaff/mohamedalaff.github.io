{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;

/* ---------- films ---------- */
/* name, upright, title, what he did, Vimeo */
const FILMS=[
['long',1,'Tata Batata, Long Fries','AI commercial: concept, AI visuals and edit',1243826017],
['eye',1,'Real estate lifestyle film','Creative direction, edit and grade',1235948224],
['f1rst',0,'F1rst Motors, spec ad','AI film: direction, AI visuals and edit',1259029897],
['nabeeh',0,'Nabeeh, crafted with Saudi precision','Edit and colour grade',1183701944],
['carely',1,'Carely','Paper cut-out animation ad',1213826593],
['story',0,'The Story Behind, Dubai season promo','Edit, colour, kinetic typography and sound mix',1256795173]];
/* On the site's own address films play in the page; inside a frame that blocks players the button opens them. */
const dlg=$('#dlg'),EMB=self===top;
/* what he did is the headline, the company goes under it */
const job=d=>d.replace(/\.$/,'').replace(/\. (\w)/g,(m,c)=>': '+c.toLowerCase());
function openItem(q){const[k,ar,t,d,u,v]=q,vm=(u.match(/vimeo\.com\/(\d+)/)||[])[1];dlg.querySelector('section').innerHTML=(EMB&&vm?`<iframe src="https://player.vimeo.com/video/${vm}?autoplay=1" title="${t}" style="--ar:${vm==="1069395985"?1.902:ar<1?.5625:1.778}" allow="autoplay; fullscreen; picture-in-picture"></iframe>`:`<img src="${IMG[k]}" alt="" style="aspect-ratio:${ar}">`)+`<div><h2>${vm?job(d):t}</h2><p>${vm?t:d}</p>${v?`<p><b>${v}</b> views on Instagram</p>`:''}<a class="pill" href="${u}" target="_blank" rel="noopener">${vm?'Watch on Vimeo':'Watch on Instagram'}</a></div>`;dlg.showModal()}
/* HEVC is half the weight at the same sharpness; players without it get the H.264 copy */let HV=!!document.createElement('video').canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"');
/* ---------- when the phone refuses to start any video before a tap (iPhone Low Power Mode, some in-app browsers) the same files are decoded here and drawn on a canvas that lies exactly over the video. The <video> element keeps its interface, so the rest of the page does not notice. Sound needs the real player: NV.off gives it back inside the tap ---------- */
const NV=(()=>{const can=typeof VideoDecoder==='function'&&typeof EncodedVideoChunk==='function'&&!!window.ReadableStream,GEN=1e10,all=new Set();let run=0,lt=0;
 const hex=(n,l)=>n.toString(16).toUpperCase().padStart(l,'0');
 /* the index of an mp4: where each picture lies in the file, when it is shown, which ones stand alone */
 function parse(b,end){const d=new DataView(b.buffer,b.byteOffset),str=o=>String.fromCharCode(b[o],b[o+1],b[o+2],b[o+3]);
  const kids=(a,z)=>{const r={};for(let o=a;o+8<=z;){const n=d.getUint32(o);if(n<8)break;const k=str(o+4);(r[k]=r[k]||[]).push([o+8,o+n]);o+=n}return r};
  let mv=null;for(let o=0;o+8<=end;){let n=d.getUint32(o);const k=str(o+4);if(k==='moov'){if(o+n>end)return null;mv=[o+8,o+n];break}if(n===1)n=Number(d.getBigUint64(o+8));if(n<8)throw 0;o+=n}if(!mv)return null;
  const M=kids(...mv),ms=d.getUint32(M.mvhd[0][0]+(b[M.mvhd[0][0]]?20:12));for(const t of M.trak){const k=kids(...t),m=kids(...k.mdia[0]);if(str(m.hdlr[0][0]+8)!=='vide')continue;const ts=d.getUint32(m.mdhd[0][0]+(b[m.mdhd[0][0]]?20:12)),s=kids(...kids(...m.minf[0]).stbl[0]);
   let mt=0,D=0;if(k.edts){const e=kids(...k.edts[0]).elst[0][0],v1=b[e],n=d.getUint32(e+4);let o=e+8;for(let i=0;i<n;i++){const sd=v1?Number(d.getBigUint64(o)):d.getUint32(o),x=v1?Number(d.getBigInt64(o+8)):d.getInt32(o+4);if(x>=0){mt=x;D=sd/ms;break}o+=v1?20:12}}
   const e=s.stsd[0][0]+8,fmt=str(e+4),w=d.getUint16(e+32),h=d.getUint16(e+34),sub=kids(e+86,e+d.getUint32(e)),cf=(sub.hvcC||sub.avcC)[0],c=b.slice(cf[0],cf[1]);let codec;
   if(sub.avcC)codec='avc1.'+hex(c[1],2)+hex(c[2],2)+hex(c[3],2);else{let f=(c[2]<<24|c[3]<<16|c[4]<<8|c[5])>>>0,r=0;for(let i=0;i<32;i++){r=r*2+(f&1);f>>>=1}const q=[...c.slice(6,12)];while(q.length&&!q[q.length-1])q.pop();codec=fmt+'.'+['','A','B','C'][c[1]>>6]+(c[1]&31)+'.'+r.toString(16).toUpperCase()+'.'+(c[1]&32?'H':'L')+c[12]+q.map(x=>'.'+x.toString(16).toUpperCase()).join('')}
   const z=s.stsz[0][0],fix=d.getUint32(z+4),n=d.getUint32(z+8),S=[];for(let i=0;i<n;i++)S.push({n:fix||d.getUint32(z+12+i*4),key:!s.stss});
   {let o=s.stts[0][0]+8,i=0,t=0;for(let c_=d.getUint32(o-4);c_--;o+=8)for(let j=d.getUint32(o),x=d.getUint32(o+4);j--;t+=x){S[i].c=t;S[i++].d=x/ts}}
   if(s.ctts){let o=s.ctts[0][0]+8,i=0;for(let c_=d.getUint32(o-4);c_--;o+=8)for(let j=d.getUint32(o),x=d.getInt32(o+4);j--;)S[i++].c+=x}
   if(s.stss){const o=s.stss[0][0]+8;for(let i=d.getUint32(o-4);i--;)S[d.getUint32(o+i*4)-1].key=true}
   const big=!s.stco,co=(s.stco||s.co64)[0][0]+8,sc=s.stsc[0][0]+8,sn=d.getUint32(sc-4),cn=d.getUint32(co-4);for(let c_=0,i=0,e_=0;c_<cn;c_++){while(e_+1<sn&&d.getUint32(sc+(e_+1)*12)<=c_+1)e_++;let o=big?Number(d.getBigUint64(co+c_*8)):d.getUint32(co+c_*4);for(let j=d.getUint32(sc+e_*12+4);j--&&i<n;i++){S[i].o=o;o+=S[i].n}}
   S.forEach((x,i)=>{x.p=(x.c-mt)/ts;x.i=i});const P=[...S].sort((a,b)=>a.p-b.p),L=P[n-1];return{S,P,D:Math.min(D||1e9,L.p+L.d),w,h,cfg:{codec,description:c,codedWidth:w,codedHeight:h,optimizeForLatency:true}}}throw 0}
 const at=(P,t)=>{let a=0,b=P.length-1;while(a<b){const m=a+b+1>>1;P[m].p<=t+2e-4?a=m:b=m-1}return P[a]};
 function make(v){const c=document.createElement('canvas'),x=c.getContext('2d');c.setAttribute('aria-hidden','true');
  const p={v,c,url:'',tk:0,t:0,g:1,f:0,fg:1,q:[],on:false,sk:false,us:false,rs:0,end:false,fl:false,sp:1e9,rate:1,res:[],cb:[],idle:0,err:false};
  const css=()=>{c.className=v.className;c.style.cssText=v.style.cssText;if(v.poster)c.style.backgroundImage=`url("${v.poster}")`};css();p.mo=new MutationObserver(css);p.mo.observe(v,{attributes:true,attributeFilter:['style','class']});v.after(c);
  const say=n=>v.dispatchEvent(new Event(n));
  const fail=()=>{if(p.err)return;p.err=true;shut();setTimeout(()=>{if(p.err&&v._nv===p)say('error')})};
  const shut=()=>{p.q.forEach(f=>f.f.close());p.q=[];if(p.dec&&p.dec.state!=='closed')try{p.dec.close()}catch(e){}p.dec=null;p.sp=1e9;p.fl=false};
  const open=()=>{const d=p.dec=new VideoDecoder({output:f=>{const g=Math.floor(f.timestamp/GEN),u=(f.timestamp-g*GEN)/1e6;if(p.dec!==d||g<p.g||p.sk&&g===p.g&&u<p.w.p-2e-4){if(p.dec===d&&g===p.g)p.sp=Math.max(p.sp>1e8?-1:p.sp,u);/* passed over: cannot be asked for again without going back */f.close();return}p.q.push({g,u,f});p.q.sort((a,b)=>a.g-b.g||a.u-b.u);if(p.sk)step(0)},error:()=>{if(p.dec===d)fail()}});d.configure(p.m.cfg);p.nk=true};
  const seek=(t,us)=>{p.t=clamp(t,0,p.m.D);p.us=us;p.end=false;const w=p.w=at(p.m.P,p.t),S=p.m.S;let k=w.i;while(k>0&&!(S[k].key&&S[k].p<=w.p+2e-4))k--;
   if(!(p.dec&&!p.fl&&p.fg===p.g&&p.sp<=w.p+2e-4&&p.f>k)){p.q.forEach(f=>f.f.close());p.q=[];p.g=++p.fg;p.f=k;p.sp=1e9;p.fl=false}
   else while(p.q.length&&p.q[0].u<w.p-2e-4){const o=p.q.shift();p.sp=Math.max(p.sp,o.u);o.f.close()}p.sk=true;wake();pump();step(0)};
  const pump=()=>{if(!p.m||p.err||!(p.on||p.sk))return;if(!p.dec)open();const S=p.m.S,d=p.dec;
   while(d.state==='configured'&&!p.fl&&d.decodeQueueSize+p.q.length<(p.sk?14:6)){if(p.sk&&p.fg===p.g&&p.f>p.w.i+10)break;
    if(p.f>=S.length){if(v.loop&&p.on){p.f=0;p.fg++}else{p.fl=true;const g=p.fg;d.flush().then(()=>{if(p.dec===d&&p.fg===g)p.nk=true},()=>{});break}}
    const s=S[p.f];if(s.o+s.n>p.got)break;if(p.nk&&!s.key){p.f--;if(p.f<0)break;continue}p.nk=false;try{d.decode(new EncodedVideoChunk({type:s.key?'key':'delta',timestamp:p.fg*GEN+Math.round(s.p*1e6),duration:Math.round(s.d*1e6),data:p.buf.subarray(s.o,s.o+s.n)}))}catch(e){fail();return}p.f++}};
  const draw=f=>{const r=Math.min(1,Math.max(c.clientWidth/p.m.w,c.clientHeight/p.m.h)*Math.min(devicePixelRatio||1,3)||1),W=Math.round(p.m.w*r),H=Math.round(p.m.h*r);if(c.width!==W&&Math.abs(c.width-W)>8){c.width=W;c.height=H}x.drawImage(f.f,0,0,c.width,c.height);p.sp=f.u;f.f.close();const k=p.cb;p.cb=[];k.forEach(q=>q(performance.now(),{mediaTime:f.u}))};
  const step=dt=>{if(!p.m||p.err)return;
   if(p.sk){const f=p.q[0];if(!f||f.g!==p.g||f.u<p.w.p-2e-4)return;p.q.shift();draw(f);p.sk=false;const first=p.rs<4;p.rs=4;if(first)say('loadeddata');if(p.us)say('seeked');if(p.on)p.res.splice(0).forEach(r=>r());return}
   if(!p.on)return;const L=p.q[p.q.length-1],last=L||p.fl;let n=p.t+dt*p.rate;
   if(!L&&!p.fl){const e=p.sp+.05;if(n>e)n=Math.max(p.t,e)}else if(L&&L.g===p.g&&!(p.fl&&p.nk))n=Math.min(n,Math.max(p.t,L.u+.05));
   if(n>=p.m.D){if(v.loop){n-=p.m.D;p.g++;p.sp=-1;if(p.fl)return seek(0,false)}else{n=p.m.D;p.on=false;p.end=true}}p.t=n;
   let s=null;while(p.q.length&&(p.q[0].g<p.g||p.q[0].g===p.g&&p.q[0].u<=p.t+.004)){if(s)s.f.close();s=p.q.shift()}if(s)draw(s);if(p.end){say('pause');say('ended')}};
  p.tick=dt=>{if(p.on||p.sk){p.idle=0;step(dt);pump()}else if(p.dec&&(p.idle+=dt)>4)shut();return p.on||p.sk||!!p.dec};
  p.load=u=>{const k=++p.tk;shut();Object.assign(p,{url:u,m:null,got:0,buf:null,t:0,rs:0,sk:false,end:false,err:false});if(!u)return;
   (async()=>{const r=await fetch(u);if(!r.ok)throw 0;let n=+r.headers.get('content-length')||0;if(r.headers.get('content-encoding'))n=0;p.buf=new Uint8Array(n||1<<20);const rd=r.body.getReader();for(;;){const{done,value}=await rd.read();if(p.tk!==k){rd.cancel().catch(()=>{});return}if(done)break;if(p.got+value.length>p.buf.length){const b=new Uint8Array(Math.max(p.buf.length*2,p.got+value.length));b.set(p.buf.subarray(0,p.got));p.buf=b}p.buf.set(value,p.got);p.got+=value.length;if(!p.m)ready();else pump()}
    if(!p.m)throw 0;pump()})().catch(()=>{if(p.tk===k)fail()});
   const ready=()=>{const m=parse(p.buf,p.got);if(!m)return;p.m=m;p.rs=1;say('loadedmetadata');seek(p.t,false)}};
  const prop=(n,get,set)=>Object.defineProperty(v,n,{configurable:true,get,set:set||(()=>{})}),fn=(n,f)=>Object.defineProperty(v,n,{configurable:true,writable:true,value:f});
  prop('src',()=>p.url,u=>p.load(new URL(u,location.href).href));prop('currentTime',()=>p.t,t=>{p.t=t;if(p.m)seek(t,true)});prop('duration',()=>p.m?p.m.D:NaN);prop('paused',()=>!p.on);prop('ended',()=>p.end);prop('readyState',()=>p.rs);prop('seeking',()=>p.sk&&p.us);prop('playbackRate',()=>p.rate,r=>{p.rate=r});prop('videoWidth',()=>p.m?p.m.w:0);prop('videoHeight',()=>p.m?p.m.h:0);
  fn('load',()=>{});fn('pause',()=>{if(p.on){p.on=false;p.res=[];say('pause')}});fn('requestVideoFrameCallback',f=>p.cb.push(f));
  fn('play',()=>new Promise(r=>{p.on=true;wake();if(p.m&&!p.sk){if(p.end)seek(0,false);else if(!p.dec||p.fl)seek(p.t,false)}if(p.rs>=4&&!p.sk){pump();r()}else p.res.push(r)}));
  p.undo=()=>{['src','currentTime','duration','paused','ended','readyState','seeking','playbackRate','videoWidth','videoHeight','load','pause','requestVideoFrameCallback','play'].forEach(n=>delete v[n]);p.tk++;p.on=p.sk=false;shut()};return p}
 const loop=n=>{const dt=Math.min(.1,Math.max(0,(n-lt)/1000));lt=n;let k=false;if(!document.hidden)all.forEach(p=>{k=p.tick(dt)||k});else k=true;run=k?requestAnimationFrame(loop):0},wake=()=>{if(!run){lt=performance.now();run=requestAnimationFrame(loop)}};
 return{can,all,on(vs){if(!can)return false;let n=0;vs.forEach(v=>{if(v._nv||v._no)return;const u=v.getAttribute('src');v.pause();if(u){v.removeAttribute('src');v.load()}v._nv=make(v);all.add(v._nv);if(u)v.src=u;n++});return n>0},
  /* only inside a tap */off(vs){vs.forEach(v=>{const p=v._nv;if(!p)return;const u=p.url,t=p.t;p.undo();all.delete(p);v._nv=null;v._no=true;const gone=()=>{p.mo.disconnect();p.c.remove()};if(!u){gone();return}v.addEventListener('playing',()=>v.requestVideoFrameCallback?v.requestVideoFrameCallback(gone):setTimeout(gone,120),{once:true});if(t>.2)v.addEventListener('loadedmetadata',()=>{v.currentTime=t},{once:true});v.src=u;v.load()})}}})();
const reel=$('#reel'),rst=reel.firstElementChild.nextElementSibling;reel.style.setProperty('--n',FILMS.length);
rst.innerHTML='<div class="cr"></div><div class="gt"><div class="g1"><span class="eq" aria-hidden="true">'+'<i></i>'.repeat(9)+'</span><h2>For the full experience,<br>turn the sound on.</h2></div><div class="g2"><button type="button" class="gy"><span>Turn on the sound</span></button><button type="button" class="gn">Continue without sound</button></div></div>'+FILMS.map(([k,v,t,r],i)=>`<article class="sl${v?' v':''}"><img class="bk" src="v/${k}-b.jpg?v=8c1032" alt=""><video class="md" muted ${i===FILMS.length-1?"loop ":""}playsinline preload="none" poster="v/${k}.jpg?v=8c1032" data-src="v/${k}.mp4?v=8c1032" tabindex="-1" aria-hidden="true"></video><div class="cp"><small>Selected films, ${i+1} of ${FILMS.length}</small><h2>${r}</h2><p>${t}</p><button type="button" data-i="${i}">Watch the film</button><button type="button" class="snb">Play with sound</button></div></article>`).join('')+'<button type="button" class="tp"><span>Tap to play</span></button><div class="rb" aria-hidden="true">'+'<i></i>'.repeat(FILMS.length)+'</div>';
rst.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.className==='tp')return;if(b.className==='snb'){setFilm(true);return}if(b.className==='gy'||b.className==='gn'){gateGo(b.className==='gy');return}const f=FILMS[b.dataset.i],u='https://vimeo.com/'+f[4];if(dlg.showModal)openItem([f[0],f[1]?.6:1.78,f[2],f[3],u]);else open(u,'_blank','noopener')});
dlg.querySelector('button').onclick=()=>dlg.close();/* the tap that opened it must not also close it */let dlgT=0;dlg.addEventListener('pointerdown',()=>dlgT=1);dlg.onclick=e=>{if(e.target===dlg&&dlgT)dlg.close()};dlg.addEventListener('close',()=>{dlgT=0;dlg.querySelector('section').innerHTML=''});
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
let A=-1;const rawA=()=>{const y=scrollY,I=$('#intro'),h=I?I.offsetHeight:0;if(h>50&&y<I.offsetTop+h)return clamp((y-I.offsetTop)/h)-1;return Math.min(6.999,6+clamp((y-S[6].offsetTop)/S[6].offsetHeight))};
/* the films. rt: 0 the page on the laptop is read, 1 the first film fills the screen, then one film per step */
let rt=0;const SL=[...rst.querySelectorAll('.sl')],SEG=[...rst.querySelectorAll('.rb i')],CRM=rst.querySelector('.cr'),STEP=1.1;
/* the question sits on its own stretch of scroll. An answer opens the first film by itself; scrolling on does the same by hand */
const GP=1.2,GT=rst.querySelector('.gt'),G1=GT.children[0],G2=GT.children[1],GY=GT.querySelector('.gy span'),FULL=matchMedia('(max-width:899px) and (max-aspect-ratio:3/2),(max-aspect-ratio:115/100)');let gGo=0;
function gateGo(o){if(o){mu=true;if(!au){au=new Audio('music.mp3');au.loop=true;au.volume=0;au.load()}}else mu=false;const H=innerHeight,a=scrollY,b=reel.getBoundingClientRect().top+a+(GP+1.04)*H,t0=performance.now(),id=++gGo_;gGo=id;if(o)inF=true;setFilm(o);
 const stop=()=>{if(gGo===id)gGo=0;['wheel','touchstart','keydown'].forEach(k=>removeEventListener(k,stop))};['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,stop,{passive:true}));
 const f=n=>{if(gGo!==id)return;const u=clamp((n-t0)/1900),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;scrollTo({top:mix(a,b,e),behavior:'instant'});if(u<1)requestAnimationFrame(f);else stop()};requestAnimationFrame(f)}
/* asks the browser once, with an empty player, whether films may start by themselves */const noVideo=()=>{if(!NV.on(document.querySelectorAll('#reel video,#story video')))return false;FB=false;rst.classList.remove('fb');dispatchEvent(new Event('freed'));return true};if(!calm&&NV.can){const v=document.createElement('video');v.muted=true;v.playsInline=true;const q=v.play();if(q)q.catch(e=>{if(e.name==='NotAllowedError')noVideo()})}
let FB=false,gGo_=0,gK='',fc=0,fG=0,aGo=0,busy=0,held=false;
{const b=()=>{busy=performance.now()};addEventListener('scroll',()=>{if(!aGo)b()},{passive:true});['wheel','keydown'].forEach(k=>addEventListener(k,b,{passive:true}));addEventListener('touchstart',()=>{held=true},{passive:true});['touchend','touchcancel'].forEach(k=>addEventListener(k,e=>{held=e.touches.length>0;b()},{passive:true}))}
/* waits while the visitor is scrolling, and any touch, wheel or key during the move takes over */
function handOver(i,v){if(!v._h)return;const u=fc-i;if(calm||dlg.open||document.hidden||gGo||rt<.9||u<-.1||u>=1){v._h=0;return}if(held||performance.now()-busy<500){setTimeout(()=>handOver(i,v),200);return}
 const a=scrollY,b=reel.getBoundingClientRect().top+a+(fG+1+STEP*(i+1.1))*innerHeight,t0=performance.now(),id=aGo=t0,ks=['wheel','touchstart','keydown'],end=()=>{if(aGo===id)aGo=0;ks.forEach(k=>removeEventListener(k,cut))},cut=()=>{end();v._h=0};ks.forEach(k=>addEventListener(k,cut,{passive:true}));
 const f=n=>{if(aGo!==id)return;const x=clamp((n-t0)/1100),e=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;scrollTo({top:mix(a,b,e),behavior:'instant'});if(x<1)requestAnimationFrame(f);else end()};requestAnimationFrame(f)}
SL.forEach((e,i)=>{const v=e.children[1];if(i<SL.length-1)v.addEventListener('ended',()=>{v._h=1;handOver(i,v)})});
function films(){const H=innerHeight,q=reel.getBoundingClientRect(),I=$('#intro'),ih=I?I.offsetHeight:0;let y=-q.top;if(TCH&&ih>50&&A<0)y=Math.min(y,(A+1)*ih-(ih-.235*(ih)));
 const G=ih>50&&!calm?GP:0,gp=y/H,t=ih>50?gp-G:Math.max(1,gp),fl=(rt<.93)!==(t<.93);rt=t;if(fl)read();const near=q.top<H*2.5&&q.bottom>-H,g=ss(.32,1,t),c=(t-1)/STEP,n=clamp(Math.floor(c),0,SL.length-1),onS=q.bottom>0&&t>.2;fc=c;fG=G;
 let hear=gGo&&on?.03:0;CRM.style.opacity=G?ss(.02,.3,gp):ss(.22,.36,t);
 {const i=G?ss(.2,.42,gp):0,o=ss(.02,.24,t),v=i*(1-o),k=v.toFixed(3)+on;if(k!==gK){gK=k;GT.style.opacity=v;GT.style.visibility=v>.02?'visible':'hidden';GT.classList.toggle('on',v>.6);GT.classList.toggle('yes',on);G1.style.transform=`translateY(${((1-i)*34-o*H*.2).toFixed(1)}px)`;G2.style.transform=`translateY(${((1-i)*60+o*H*.2).toFixed(1)}px)`;const l=on?'Play the films':'Turn on the sound';if(GY.textContent!==l)GY.textContent=l}}CRM.style.backgroundColor=t>=1?'#0d0d0e':'';rst.style.pointerEvents=t>.9?'auto':'none';if(rst._g!==(t>.9)){rst._g=t>.9;rst.classList.toggle('go',t>.9)}rst.querySelector('.rb').style.opacity=ss(.92,1.05,t);
 SL.forEach((e,i)=>{const u=c-i,inn=i?ss(-.42,0,u):1,vis=onS&&(i?inn>0:true)&&(i===SL.length-1||u<1),v=e.children[1],st=e.style;st.visibility=vis?'visible':'hidden';SEG[i].style.setProperty('--f',Math.max(clamp(i===SL.length-1?u*1.6:u),vis&&u>-.05&&t>.95&&v.duration?v.currentTime/v.duration:0).toFixed(3));
  if(near&&!v.src&&(i<=n+1)&&!calm){v.src=HV?v.dataset.src.replace('.mp4','-h.mp4'):v.dataset.src;v.onerror=()=>{if(HV||v.src.includes('-h.mp4')){HV=false;v.onerror=null;v.src=v.dataset.src}}}const play=vis&&!calm&&!document.hidden&&!dlg.open&&!v._h;if(play&&v.src){if(v.paused&&!(v._w>performance.now()))v.play().then(()=>{if(FB){FB=false;rst.classList.remove('fb')}}).catch(e=>{if(e.name!=='NotAllowedError')return;if(!v.muted){v.muted=true;v.play().catch(()=>{})}else if(noVideo())return;else{v._w=performance.now()+1000;FB=true;rst.classList.add('fb')}})}else if(!v.paused)v.pause();const w=!vis?0:(i?ss(-.3,-.05,u):ss(.45,.95,t))*(i<SL.length-1?1-ss(.7,.95,u):ss(.35,.85,q.bottom/H));hear=Math.max(hear,w);level(v,on&&play?w:0);if(!vis){v._h=0;if(v.currentTime)v.currentTime=0;return}
  if(!i&&t<1){/* an upright film starts as a card in the middle. On a phone it grows until it fills the screen; on a wide screen it takes its place while its own colours open behind it */
   const w=innerWidth,up=FILMS[0][1],W0=up?H*.44*9/16:Math.min(w*.56,H*.95),h0=up?H*.44:W0*9/16,x=(w-W0)/2*(1-g),z=(H-h0)/2*(1-g);st.clipPath=`inset(${z}px ${x}px round ${22*(1-g)}px)`;st.opacity=ss(.2,.34,t);st.transform='none';
   if(up&&!FULL.matches){v.style.scale='';v.style.transform=`translate(-50%,-50%) translateX(${(-.12*w*(1-g)).toFixed(1)}px) scale(${mix(.44/.76,1,g)})`}else{v.style.transform='';v.style.scale=mix(Math.max(W0/w,h0/H),1,g)}st.setProperty('--sh',ss(.8,1,t));st.setProperty('--cp',ss(.86,1,t))}
  else{const go=ss(.58,1,u)*(i<SL.length-1?1:0);if(!i)v.style.scale=v.style.transform='';st.opacity=1;st.clipPath=inn<1?`inset(${(1-inn)*100}% 0 0 0)`:'none';st.transform=go?`scale(${1-.07*go})`:'none';st.setProperty('--sh',1);st.setProperty('--cp',(i?ss(-.12,.02,u):1)*(1-ss(.56,.78,i<SL.length-1?u:0)))}});if(hear>.02!==inF){inF=hear>.02;lab();tune()}}
{const f=()=>{requestAnimationFrame(f);if(!document.hidden&&innerHeight>50)films()};requestAnimationFrame(f)}
const onTone=i=>{const L=window.live,t=window.bookTone;if(!TCH||i===6||!t||L&&L.solid)return DARK[i];if(i===5&&A>5.9)return 0;const v=parseInt(t.slice(1),16);return .3*(v>>16)+.59*(v>>8&255)+.11*(v&255)>135?1:0};
function read(){const i=6,f_=clamp((scrollY-S[6].offsetTop)/S[6].offsetHeight);target=Math.min(6.3+.7*(TCH?clamp(A-6):f_),6.999);
 const past=$('#cr').getBoundingClientRect().top,rm=S[6].getBoundingClientRect().top;$$('.tg').forEach(q=>q.style.visibility=rm<=0&&past>innerHeight*.9?'visible':'hidden');
 const e=$('#exp').getBoundingClientRect(),h=rt<.93||e.top<40&&e.bottom>40?1:0;
 if(h!==hudW){hudW=h;document.documentElement.style.setProperty('--hud',h?'#17130f':'#fff');document.documentElement.style.setProperty('--hudi',h?'#fff':'#0d0d0e')}scene=i;bars()}
const hdr=$('header'),LOW=[['#nums','#0d0d0e'],['#cr','#b8431b'],['#exp','#f3f1ec'],['#sv','#0d0d0e']].map(([q,c])=>[$(q),c]),meta=$('meta[name=theme-color]')||document.head.appendChild(Object.assign(document.createElement('meta'),{name:'theme-color'}));let tA='',tB='';const eg={};const edge=(n,c)=>{const o=eg[n],t=performance.now();if(!TCH||o&&(o.c===c||t-o.t<140))return;const e=document.createElement('i');e.className='eg '+n;e.style.backgroundColor=c;document.body.append(e);if(o)o.e.remove();eg[n]={e,c,t}};
function bars(){const y=30,H=innerHeight;let a=null,b=null;for(const[e,c]of LOW){const q=e.getBoundingClientRect();if(q.top<=y&&q.bottom>y)a=c;if(q.top<=H-2&&q.bottom>H-2)b=c}hdr.style.background=a||'none';
 const ct=$('#contact').getBoundingClientRect(),ft=$('footer').getBoundingClientRect(),L=window.live;let up=a,dn=b;const rq=reel.getBoundingClientRect(),rc=v=>rq.top<=v&&rq.bottom>v?(rt>.9?'#0d0d0e':L&&L.tone||'#ece5d8'):null;up=up||rc(y);dn=dn||rc(H-2);if(!up)up=ct.top<=y?'#d42b1e':L&&L.solid&&L.tone?L.tone:scene===6?(window.stTone?stTone[0]:COL[6]):window.bookTone||COL[scene];if(!dn)dn=ft.top<H-2?'#0d0d0e':ct.top<H-2?'#d42b1e':scene===6&&!(L&&L.solid)?(window.stTone?stTone[1]:'#f08a35'):up;
 if(TCH){const v='1';if(hdr.style.opacity!==v){hdr.style.opacity=v;hdr.style.pointerEvents=v==='0'?'none':''}}const dm=document.querySelector('dialog[open]');edge('et',dm?'#0d0d0e':up);edge('eb',dm?'#0d0d0e':dn);if(up!==tA){tA=up;meta.content=up;$('#set').style.backgroundColor=up;const l=$('#live');if(l)l.style.backgroundColor=up}if(dn!==tB){tB=dn;document.documentElement.style.setProperty('background',dn,'important');document.body.style.setProperty('background',dn,'important')}}
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);read();

/* ---------- sound: his track ---------- */
/* on: the films are heard. mu: his track plays around them. Browsers allow sound only after a first tap, click or key. */
let on=false,mu=false,chose=false,inF=false,au=null,fd=0;const snd=$('#snd'),lab=()=>{const o=inF?on:mu;snd.textContent=o?'Sound on':'Sound off';snd.setAttribute('aria-pressed',o);document.documentElement.classList.toggle('fs',on)};
const fade=(to,then)=>{clearInterval(fd);const a=au.volume,t=performance.now();fd=setInterval(()=>{const u=clamp((performance.now()-t)/450);au.volume=clamp(a+(to-a)*u);if(u>=1){clearInterval(fd);if(then)then()}},30)};
const tune=()=>{if(!au)return;const ok=()=>mu&&!inF&&!document.hidden&&!dlg.open;if(ok()){if(au.paused){const q=au.play();if(q)q.catch(()=>{if(ok()){mu=false;lab()}})}fade(1)}else if(!au.paused){if(document.hidden){clearInterval(fd);au.pause()}else fade(0,()=>au.pause())}};
const VOL=(()=>{const v=document.createElement('video');v.volume=.5;return v.volume===.5})();
function level(v,w){if(!VOL){const m=w<.5;if(v.muted!==m)v.muted=m;return}if(v.paused||w<=0&&v.muted){if(!v.muted){v.muted=true;v.volume=0}return}const n=v.volume+(w-v.volume)*.16;v.volume=clamp(w<=0&&n<.01?0:n);const m=v.volume<=0&&w<=0;if(v.muted!==m){if(!m)v.volume=Math.min(v.volume,.05);v.muted=m}}
/* phones unlock each player inside the tap itself */
const unlock=()=>rst.querySelectorAll('video').forEach(v=>{if(v.paused){v.load();v._w=0}});
{let done=false;const free=e=>{const a=navigator.userActivation;if(done&&!FB||(a?!a.isActive:e.type!=='click'))return;done=true;if(FB||TCH)unlock();FB=false;rst.classList.remove('fb');dispatchEvent(new Event('freed'))};['click','touchend'].forEach(k=>addEventListener(k,free,{capture:true,passive:true}))}
function setFilm(o){chose=true;on=o;if(o){NV.off(rst.querySelectorAll('video'));unlock()}lab();tune()}
snd.onclick=()=>{if(inF){setFilm(!on);if(!on)mu=false;return}mu=!mu;if(mu&&!au){au=new Audio('music.mp3');au.loop=true;au.volume=0}setFilm(mu)};
{const first=e=>{if(chose){off();return}if(!e.target.closest||!e.target.closest('a[href="#work"]'))return;const a=navigator.userActivation;if(a&&!a.hasBeenActive)return;off();setFilm(true)},off=()=>{removeEventListener('click',first,true);removeEventListener('keydown',first,true)};addEventListener('click',first,true);addEventListener('keydown',first,true)}
document.addEventListener('visibilitychange',tune);addEventListener('pagehide',()=>{if(au)au.pause()});new MutationObserver(tune).observe(dlg,{attributes:true,attributeFilter:['open']});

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
/* the same sheet as an arc: it leaves the spine at a0 and arrives at a1 */
function turnA(l,a0,a1){l.t=-9;const p=l.g.attributes.position;let x=0,y=0;for(let i=0;i<=NS;i++){if(i){const a=mix(a0,a1,(i-.5)/NS);x+=Math.cos(a)*l.w/NS;y+=Math.sin(a)*l.w/NS}const Y=Math.max(0,y);p.setXYZ(i,x,Y,-l.h/2);p.setXYZ(i+NS+1,x,Y,l.h/2)}p.needsUpdate=true;l.g.computeVertexNormals()}
/* which arc of length L ends exactly at x,y */
function arcTo(x,y,L){const c=Math.hypot(x,y),f=Math.atan2(y,x);if(c>=L*.9995)return[f,f];let a=0,b=3.1;for(let n=0;n<26;n++){const h=(a+b)/2;Math.sin(h)/h>c/L?a=h:b=h}return[f+a,f-a]}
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
  const o=new T.Group();o.add(g);pop(s,o,.45+i*w,.02,-.35-i*.06,.25+i*.16,'grow',70)})}

/* 5 the work: a strip of film and a team of fifteen */
{const s=2,keys=['cb','farm','nabeeh','eye','story','carely','takes','saudi','sofa'],FW=300,strip=canvas(FW*9,230,(x,w,h)=>{x.fillStyle='#0c0c0e';x.fillRect(0,0,w,h)});strip.wrapS=T.RepeatWrapping;strip.repeat.x=2;U.strip=strip;
 keys.forEach((k,i)=>(tex[k]=tex[k]||[]).push(im=>{const x=strip.x,W0=FW-14,H0=164,r=Math.max(W0/im.width,H0/im.height),sw=W0/r,sh=H0/r;x.drawImage(im,(im.width-sw)/2,(im.height-sh)*.45,sw,sh,i*FW+7,33,W0,H0);x.fillStyle='#e9eef2';for(let n=0;n<10;n++)for(const y of[9,205]){x.fillRect(i*FW+8+n*30,y,15,15)}strip.needsUpdate=true}));
 const N=260,g=new T.BufferGeometry(),pos=[],uv=[],ix=[];for(let i=0;i<=N;i++){const u=i/N,a=u*Math.PI*4.1+2.2,r=1.95-.75*u,x=Math.cos(a)*r,z=Math.sin(a)*r*.62,y=.25+u*3.5+Math.sin(u*9)*.07;pos.push(x,y-.0,z,x*1.02,y+1.02,z*1.02);uv.push(u,0,u,1);if(i<N){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshBasicMaterial({map:strip,side:T.DoubleSide})),h=new T.Group();h.add(m);U.film=m;P[s].g.add(h);h.position.set(2.65,0,-1.05);m.castShadow=true;U.filmN=N*6;
 U.team=[];const cc=['#ff8a73','#ffd58a','#fffdf7','#7fd0cf','#d42b1e'];for(let i=0;i<15;i++){const q=new T.Shape(),k=.92+.16*((i*7)%5)/4;q.moveTo(-.2,0);q.lineTo(-.2,.62*k);q.quadraticCurveTo(-.2,.86*k,0,.86*k);q.quadraticCurveTo(.2,.86*k,.2,.62*k);q.lineTo(.2,0);q.lineTo(.04,0);q.lineTo(.02,.36);q.lineTo(-.02,.36);q.lineTo(-.04,0);const o=new T.Group(),hd=cut(disc(.145),cc[i%5],.05);o.add(cut(q,cc[i%5],.05));hd.position.y=1.03*k;o.add(hd);U.team.push(o);const row=i<8?0:1;pop(s,o,.22+(row?i-8:i)*.425+row*.21,.02,1.35+row*.75,.7+i*.06)}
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
 tag('12.5K','followers','#fffdf7','#17130f',.95,.15,.75,1.5);tag('1.8M+','reel views','#17171a','#fff',1.3,1.3,.9,1.75);tag('428K','top reel','#ffd58a','#2a1503',1.72,2.5,1.05,1.6)}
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
const FEEL={calm:{b:[0,0,0,0],m:[0,0,0,0]},smile:{b:[2.5,2.5,0,.05],m:[4.5,0,.16,.08]},joy:{b:[5.5,5.5,0,.25],m:[5,9.5,.1,.12]},wow:{b:[8,8,2,.95],m:[.5,12.5,0,-.14]},doubt:{b:[6.5,-.5,1,.12],m:[-1,0,0,0]},doubt2:{b:[-.5,6.5,1,.12],m:[-.8,1,0,0]},focus:{b:[0,0,0,.05],m:[1.5,0,.12,0]},scared:{b:[6,6,5.5,.95],m:[-2.5,11,0,-.2]},heave:{b:[1,1,1,.1],m:[1,5,.22,0]},ouch:{b:[0,0,1.5,0],m:[-2,4,.35,0],l:.62},look:{b:[3.5,3.5,.5,.2],m:[1,1.5,0,.05]}};
const FB=[0,0,0,0],FM=[0,0,0,0],FB1=[0,0,0,0],FM1=[0,0,0,0];
function feel(name,k=1){const o=fx&&fxT>0?FEEL[fx]:FEEL[name]||FEEL.calm,q=calm?1:1-Math.exp(-DT*(o===FEEL.wow||o===FEEL.scared||o===FEEL.ouch?26:15));for(let n=0;n<4;n++){FB1[n]+=(o.b[n]*k-FB1[n])*q;FM1[n]+=(o.m[n]*k-FM1[n])*q;FB[n]+=(FB1[n]-FB[n])*q;FM[n]+=(FM1[n]-FM[n])*q}const L=o.l||0;me.head.brow.set(FB[0]+2.6,FB[1]+2.6,FB[2]+3.,FB[3]+.2);me.head.mouth.set(FM[0]+2.4,FM[1],FM[2],FM[3]);const b=calm?0:Math.sin(clamp(1-bl)*Math.PI)*(bl>0?1:0);lidL=damp(lidL,L,16);lidR=damp(lidR,Math.max(L,fxT>0&&fx==='smile'&&pokeN%4===3?1:0),16);me.head.lid.set(Math.max(b,lidL),Math.max(b,lidR))}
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
function poke(){if(cool>0||!me||calm)return;cool=.9;fTap=true;const n=pokeN=(pokeN+1)%4;if(n===1){react('wow',.75);jv=6.2;setTimeout(()=>react('joy',1.4),760)}else if(n===2){react('joy',2);joy=2.2}else if(n===3){react('smile',.9)}else{react('doubt',1.5)}}
addEventListener('pointerdown',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;seen=true;still=0;if(!me||!me.g.visible||e.target.closest('a,button,dialog'))return;const dy=my-hy,z=cam.fov?1:1;if(Math.abs(mx-hx)*asp<.34*z&&dy>-.4&&dy<.5)poke()},{passive:true});
addEventListener('pointermove',()=>{seen=true},{passive:true});
$$('.hl a,#contact a,#contact button').forEach(b=>{b.addEventListener('pointerenter',()=>{react('joy',1.2)});});
let fMv=-1e9,fD=null,fE=null,fH=null,fT=null,fO=0,fA=0,fP=0,fTap=false,fLook=null,fSide=0,fNext=6;const fTint=new T.Color;
/* where he should look, -1 to 1 across the screen as seen from him; null: nobody is moving */
function filmLook(dt,M=fE){let L=null;if(seen&&performance.now()-fMv<6000){const dx=(mx-M.head[0])*asp,dy=my-M.head[1];/* one straight line from his eyes to the pointer: its angle is kept, only its length is softened */const r=Math.hypot(dx,dy)||1e-6,m=Math.min(1,Math.atan(r/.5)/1.02);L={x:clamp(dx/r*m*1.12,-1,1),y:clamp(dy/r*m*(dy>0?.92:1.12),-1,1)}}
 if(!L&&!calm){fNext-=dt;if(fNext<0){if(fSide){fSide=0;fNext=5+Math.random()*7}else{fSide=(Math.random()<.5?-1:1)*(.45+Math.random()*.4);fUp=(Math.random()-.5)*.7;fNext=1.1+Math.random()*1.3}}if(fSide)L={x:fSide,y:fUp}}else{fSide=0;fNext=5}return L}
let fUp=0;
const hide3D=on=>{if(me.off===on)return;me.off=on;me.g.traverse(o=>o.layers.set(on?7:0))};
function guyStart(){me=guyKit.guy();W.add(me.g);const kit=filmKit(T,R);fE=kit.man(filmMeta.eye,TCH);fH=kit.man(filmMeta.high,TCH);fD=kit.faller(filmFall,TCH);W.add(fD.m);fT=kit.turner(filmFlip,TCH);W.add(fE.m,fH.m,fT.m);{const go=()=>{fH.load();fE.load()};if(TCH&&window.IntersectionObserver){const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();go()}},{rootMargin:'100% 0px'});o.observe($('#reel'));o.observe($('#nums'));o.observe($('#contact'))}else setTimeout(go,1500)}
 const sh=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#000a');g.addColorStop(.5,'#0005');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,128,128)});shad=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false}));shad.rotation.x=-Math.PI/2;shad.renderOrder=2;W.add(shad);me.g.traverse(o=>{if(o.isMesh){o.material.transparent=true;o.renderOrder=o.isEdge?2.5:3}});wall=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshBasicMaterial({color:COL[0],transparent:true,depthTest:false,depthWrite:false}));wall.renderOrder=-4;W.add(wall);
 const dg=canvas(1024,1024,x=>{let g=x.createRadialGradient(512,512,0,512,512,512);g.addColorStop(0,'#ffa03c');g.addColorStop(.62,'#ff7a1f');g.addColorStop(.7,'#fb6a14');g.addColorStop(.705,'#ff7a1f55');g.addColorStop(1,'#ff7a1f00');x.fillStyle=g;x.fillRect(0,0,1024,1024)});sunD=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:dg,transparent:true,depthTest:false,depthWrite:false}));sunD.renderOrder=-3;W.add(sunD);
 const word=t=>{const c=canvas(2048,440,(x,w,h)=>{x.fillStyle='#fff6e6';x.font='800 330px Archivo,Arial';x.textBaseline='alphabetic';if('letterSpacing' in x)x.letterSpacing='-12px';c0=x.measureText(t).width;x.fillText(t,20,320)});c.repeat.x=(c0+40)/2048;c.wrapS=T.ClampToEdgeWrapping;const m=new T.Mesh(new T.PlaneGeometry((c0+40)/440,1),new T.MeshBasicMaterial({map:c,transparent:true,depthTest:false,depthWrite:false}));m.w=(c0+40)/440;m.renderOrder=-2;W.add(m);return m};let c0=0;nameL=word('Mohamed');nameR=word('Alaff')}
/* the opening is one real pull-back: he already stands beside the giant book, the camera was only close to his face */
const PS=1.5,FT=1.02,EX=6.36,EZ=1.7,GF=-.5,KK=PS/GS;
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
const SPOT=()=>[0,1,2,3,4,5].map(n=>[HX,.02,EZ,0]),HX=3.9;
const qA=new T.Vector3,qB=new T.Vector3;
function place(x,y,z,s){me.g.scale.setScalar(s);me.g.position.set(x,y+(FT+jy)*s,z)}
function shadow(x,y,z,s,h){h+=jy*1.4;shad.visible=s>.02;shad.position.set(x,y+.015,z);shad.scale.setScalar(Math.max(.001,s*(1+h*.35)));shad.material.opacity=clamp(1-h*.42)*.9}
/* ---- turning a page by hand: he goes to the edge, bends, lifts it, walks it over and comes back ---- */
/* the turn of a page as one performance. Every filmed frame knows how far his hips travel, so his feet never slide */
const TALL=PS*2.1,FPX=filmFlip.px*TALL,HIP=(545-505)*.819/1640*TALL,HIPE=(569-520)/1737*TALL;
const PLAY=[0,1].map(hard=>{const Q=filmFlip.seq,E=[];let t=0,x=hard?EX:HX;const add=(n,sp)=>{const o=[];for(const[c,m,dx,dt,cutt,hx,hy]of Q[n]){t+=(E.length?dt:0)*sp;x+=dx*FPX;const e=[t,c,m,x,cutt,hx,hy];E.push(e);o.push(e)}return o},T_=o=>o[o.length-1];
 add(hard?'rev':'walk',hard?.75:.6);const r=T_(add(hard?'reachh':'reach',hard?.9:1)),mt_=T_(add(hard?'meeth':'meet',1)),l=T_(add('lift',.85)),p=T_(add(hard?'shove':'push',.8)),z=T_(add('rel',.85)),t1=z[0];
 return{E,t1,hard,l0:r[0]/t1,lm:mt_[0]/t1,mt:mt_,l1:l[0]/t1,p1:p[0]/t1,r,l,p,z}});
const playAt=(P_,u)=>{const E=P_.E,t=u*P_.t1;let a=0,b=E.length-1;while(b-a>1){const c=a+b>>1;E[c][0]<=t?a=c:b=c}const k=clamp((t-E[a][0])/Math.max(1e-4,E[b][0]-E[a][0]));return[E[a],E[b],k]};
const LAND=.968,over=(v,h)=>h*v+(1-h)*v*v*(3-2*v);
/* how far the turn is, for light, colours and camera */
const flipT=(u,hard)=>{const P_=PLAY[hard?1:0];if(u<=P_.l0)return 0;if(u<P_.l1)return .11*ss(0,1,(u-P_.l0)/(P_.l1-P_.l0));if(u<P_.p1)return mix(.11,.22,(u-P_.l1)/(P_.p1-P_.l1));return mix(.22,1,over(clamp((u-P_.p1)/(LAND-P_.p1)),.35))};
/* scroll inside a page -> how far along the turn he is */
const flipU=(i,f)=>i?clamp((f-.44)/.55):clamp((f-.46)/.53);
const ground=x=>mix(0,GF,ss(5.08,5.36,x)),footing=x=>mix(0,GF,ss(4.8,5.6,x));
const hP=new T.Vector3,hG={x:0,y:0};
/* the point he holds: seen from the camera his hand and the edge of the page must be one and the same */
const grip=(x,hx,hy,z)=>{fT.point(x,footing(x),EZ,TALL,cam,-hx,hy,hP);const C=cam.position,k=(z-C.z)/(hP.z-C.z);hG.x=C.x+(hP.x-C.x)*k;hG.y=C.y+(hP.y-C.y)*k;return hG};
/* where he must stand so that his hands are on the edge of a sheet of length L */
const stand=(hx,hy,z,L)=>{let x=5.8;for(let n=0;n<7;n++){const g=grip(x,hx,hy,z),y=clamp(g.y,.02,L*.8);x+=Math.sqrt(L*L-y*y)*.997-g.x}return x};
function flip(i,A,B,u,m){const P_=PLAY[i?0:1],[a,b,k]=playAt(P_,u),K=k,tr=mix(a[3],b[3],k),hx=mix(a[5],b[5],K),hy=mix(a[6],b[6],K),l=leaves[i],L=l.w,hz=EZ-.1,{mt:q0,l:lf,p,z,l0,lm,l1,p1}=P_;let x;
 /* the page comes up to meet his hands, and from there on both hands are on it */
 const xc=stand(q0[5],q0[6],hz,L);
 if(u<=lm){x=tr+(xc-q0[3])*ss(0,1,u/lm);if(u>l0){const e=ss(0,1,(u-l0)/(lm-l0));grip(xc,q0[5],q0[6],hz);hG.x=mix(L,hG.x,e);hG.y=mix(.02,hG.y,e)}}
 else if(u<=l1){x=stand(hx,hy,hz,L);grip(x,hx,hy,hz)}
 else{const xl=stand(lf[5],lf[6],hz,L),dr=HX-(xl+z[3]-lf[3]),X=(tr_,u_)=>xl+tr_-lf[3]+dr*(u_-l1)/(1-l1);x=X(tr,u);if(u<=p1)grip(x,hx,hy,hz);else grip(X(p[3],p1),p[5],p[6],hz)}
 if(u>l0){let[a0,a1]=arcTo(hG.x,Math.max(.02,hG.y),L);if(P_.hard)a0=a1=Math.atan2(Math.max(.02,hG.y),hG.x);
  if(u>p1){const v=clamp((u-p1)/(LAND-p1)),e=over(v,.35);if(P_.hard)a0=a1=mix(a0,Math.PI,e);else{a0=mix(a0,Math.PI,ss(0,.66,v));a1=mix(a1,Math.PI,e)}}turnA(l,a0,a1)}
 fT.m.material.depthTest=!(u>l0&&u<mix(p1,1,.5));
 const gy=footing(x);fT.cell(a[1],a[2],b[1],b[2],K);fT.at=[x,gy];place(x,gy,EZ,PS);turnTo(0);act({stand:1},[0,0,0,0]);shadow(x,ground(x),EZ+.05,PS*.86,0)}
let landed=0,atI=-1;
const camPitch=(x,y,z)=>Math.atan2(cam.position.y-y-TALL*.6,Math.hypot(cam.position.x-x,cam.position.z-z));
function pageGuy(i,f,m,dt,zm,k){if(!me)return;gazeStep(dt);hide3D(true);me.g.visible=true;const A=[i?HX:EX,i?.02:GF,EZ],u=i<5?flipU(i,f):0;light0(i);joy=Math.max(0,joy-dt);fTap=false;turnTo(0);act({stand:1},[0,0,0,0]);const [r_,g_,b_]=TI[i];fTint.setRGB(r_,g_,b_);
 fD.m.visible=false;let x=A[0],y=A[1],e=0,L=filmLook(dt,i||fP>.5?fH:fE),on=0;const see=i?0:ss(.16,.24,f)*(1-ss(.41,.45,f));cam.updateMatrixWorld();
 if(u>0&&u<1){flip(i,0,0,u,m);[x,y]=fT.at;on=1;L=null}
 else if(u>=1){x=HX;y=.02;L=null}
 if(see>.4)L={x:-.9,y:0};if(!i&&f>.41)L=null;
 /* pictures and frames hand over to each other in a blink */
 fO=calm?on:clamp(fO+(on?1:-1)*dt/.10);
 if(!on&&u<=0)fT.hold=[A[0],A[1]];
 if(i===5){const w=clamp((f-.5)/.34);if(w>0){U.eyeM.updateWorldMatrix(true,false);qA.setFromMatrixPosition(U.eyeM.matrixWorld);fA=ss(.02,.12,w);
   /* the whirlpool takes him: arms out, spinning, smaller and smaller */
   const e_=clamp((w-.14)/.86),t=ss(0,1,e_),a=e_*e_*9,rr=(1-t)*1.15*ss(0,.4,e_),sc=mix(1,.05,Math.pow(e_,1.5)),h=TALL*.5;
   const cx_=mix(x,qA.x,t)+Math.sin(a)*rr*.9,cy_=mix(y+h,qA.y,t)+Math.sin(e_*Math.PI)*1.3+(1-Math.cos(a))*rr*.4,cz_=mix(EZ,qA.z+.25,t)+Math.sin(e_*Math.PI)*.9;
   fE.m.visible=false;fD.m.visible=fD.ready&&e_<.985;fD.put(cx_,cy_,cz_,TALL*sc,cam,calm?0:m,-a*.8,fTint,fA);
   fH.m.visible=fH.ready&&fA<1;fH.step(dt,null,calm,m);fH.put(x-HIP,y,EZ,TALL,cam,fTint);fT.m.visible=false;place(cx_,cy_-h*sc,cz_,PS*sc);me.g.visible=e_<.97;shadow(x,0,EZ,PS*1.1*(1-e_),e_*2);return}}
 if(fE.ina||fE.isAir){fE.ina=false;fE.reset()}
 /* close to him the camera is level, over the book it looks down: one picture for each, same pose, same place */
 const w_=i||camPitch(x,y,EZ)>(fP>.5?.25:.29)?1:0;fP=calm||dt>.2?w_:clamp(fP+(w_?1:-1)*dt/.11);if(i)fP=1;const pt=ss(0,1,fP);
 fE.m.visible=fE.ready&&pt<1;if(fE.m.visible){fE.step(dt,L,calm,m);fE.put(x-HIPE,y,EZ,TALL,cam,fTint)}
 fH.m.visible=fH.ready&&pt>0&&(fO<1||!fT.ready);if(fH.m.visible||!i){fH.step(dt,on?null:L,calm,m);const p_=on||fO>0&&u<=0?(on?(u<.5?[i?HX:EX,i?.02:GF]:[HX,.02]):[x,y]):[x,y];fH.put(p_[0]-HIP,p_[1],EZ,TALL,cam,fTint,pt)}
 fT.m.visible=fT.ready&&fO>0;if(fT.m.visible)fT.put(x,y,EZ,TALL,cam,fTint,fO);
 if(!on){place(x,y,EZ,PS);shadow(x,y-.02,EZ+.05,PS*.86,0)}me.g.updateMatrixWorld(true)}
/* the room: drops in, finds his balance, looks left and right (where am I?), then follows you */
let rs=-1,ry=0,rl=false;
function roomGuy(f,m,dt,spin){if(!me)return;gazeStep(dt);light0(6);const S=1.4,top=.6,tall=3.25,FALL=.95,here=ST.ov!==null||stEl.getBoundingClientRect().top<innerHeight*.42;
 hide3D(true);fH.m.visible=fT.m.visible=false;fE.ina=false;me.g.visible=here;turnTo(0);act({stand:1},[0,0,0,0]);
 if(!here){rs=-1;rl=false}else if(rs<0){fE.reset();rs=ST.t>.5?9:0;rl=ST.t>.5}else rs+=dt;
 rA=clamp(rA+(here?1:-1)*dt/.12);const t=calm?9:rs,q=t-FALL;roomPut=null;fD.m.visible=false;ry=damp(ry,clamp(spin,-1,1),4);
 let L=filmLook(dt,fE);if(ST.L)L=ST.L;if(ST.close>=1&&Math.abs(ry)>.25)L={x:clamp((L?L.x*.4:0)+ry*1.1,-1,1),y:L?L.y*.6:0};
 if(here&&q<0){/* coming down: arms, legs, wind */const e=t/FALL,h=9*(1-e*e);fE.air(true);fE.m.visible=false;fD.m.visible=fD.ready;roomFall=[.35*Math.sin(e*3.1)*(1-e),top+h+tall*.47,t+.3,.16*Math.sin(e*5)*(1-e),1+.05*e];shadow(.03,top,.03,S*.95,h*.25)}
 else{roomFall=null;if(here&&!rl){rl=true;fTap=false;if(!calm)fE.play('land',true,1);else fE.air(false)}if(calm)fE.air(false);
  const k=calm||q>1||q<0?0:Math.exp(-q*8)*Math.cos(q*16),sy=1-.07*k*ss(0,.03,q),sx=1+.045*k*ss(0,.03,q);
  if(fTap){fTap=false;if(!fE.clip||fE.clip==='idle')fE.play('wave',false,1.15)}
  fE.m.visible=fE.ready&&rA>0;fE.step(dt,L,calm,m);roomPut=[top,sx,sy,0];shadow(.03,top,.03,S*.95,0)}
 place(0,top,0,S);me.g.updateMatrixWorld(true)}
let rA=0,roomFall=null;
let roomPut=null,hiRoom=false;
/* the goodbye: he lands beside "get in touch" and stays with you */
let cs=-1,byeOn=false;const CB=new T.Color(getComputedStyle(document.documentElement).getPropertyValue('--red').trim()||'#c0392b');
function drawBye(t,dt,topPx){const m=calm?0:t,H=cv.clientHeight;bk.visible=wd.visible=U.dust.visible=false;if(sunD)sunD.visible=nameL.visible=nameR.visible=wall.visible=false;if(W.fog){W.fog.near=900;W.fog.far=1000}W.background.copy(CB);gazeStep(dt);joy=Math.max(0,joy-dt);guyKit.light.tint.value.setRGB(1.03,.97,.94);
 if(topPx>H*.55){cs=-1}else if(cs<0)cs=0;if(cs>=0)cs+=dt;const q=calm?9:cs,F=.62;me.g.visible=q>0;const V=wide?3.05:4.9,d=V/2/Math.tan(Math.PI/12);if(cam.fov!==30){cam.fov=30;cam.updateProjectionMatrix()}cam.up.set(0,1,0);cam.position.set(0,wide?1.4:1.2,d);tv.set(0,wide?1.24:1.0,0);cam.lookAt(tv);
 const w=cv.width,h=cv.height;let oy=-topPx/H*h;if(!wide){cam.clearViewOffset();cam.updateMatrixWorld();tv.set(0,-.06,.25).project(cam);oy=((1-tv.y)/2*H-($('#contact h2').getBoundingClientRect().top-10))/H*h}cam.setViewOffset(w,h,wide?-w*.28:0,oy,w,h);
 hide3D(true);fH.m.visible=fT.m.visible=fD.m.visible=false;if(fE.ina||fE.isAir){fE.ina=false;fE.reset()}me.g.visible=true;place(0,0,0,1);turnTo(0);act({stand:1},[0,0,0,0]);me.g.updateMatrixWorld(true);
 if(cs<0){if(byeOn){fE.reset();byeOn=false}}else if(!byeOn&&cs>.45){byeOn=true;fTap=false;if(!calm)fE.play('wave',false,1.15)}if(fTap){fTap=false;if(!fE.clip||fE.clip==='idle')fE.play('wave',false,1.15)}
 fE.m.visible=fE.ready;fE.step(dt,filmLook(dt),calm,t);cam.updateMatrixWorld();fE.put(0,0,0,2.06,cam,fTint.setRGB(1,1,1));shadow(.02,0,.02,.86,0);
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
/* the label beside him ends before his hair */let tgW=0,tgI=0;const tagX=el=>{if(tgI!==innerWidth||!tgW){tgI=innerWidth;tgW=el.offsetWidth}return innerWidth/2-tgW-Math.max(26,innerHeight*.06)};
const TAGS=[[$('#tg1'),(WY[0]+WY[1])/2],[$('#tg2'),WY[2]+WH/2+.18]];let lastF=0;
/* ================= the story: one long take of him walking through his work. Scrolling moves the film; when you stop, he keeps moving a little. It ends in the empty room, then the work flies in ================= */
const SN=4.9,stEl=$('#story'),stC=[...stEl.querySelectorAll('.sc')],stI=[...stEl.querySelectorAll('.st3 picture')],stV=stEl.querySelector('.fm'),ST={p:SN,t:SN,h:4.2,ov:null,close:1,cov:0,L:null,tr:0,want:-1,off:0,so:0,an:0,rest:0,dr:0,md:0,mx:0,my:0};
/* the stretches of scroll where a scene is complete. Stop between two of them and the film plays on by itself to the next one, so it never freezes mid-step */const STZ=[[-9,.18],[1.22,1.53],[2.82,3.03],[4.3,9]];
const stL=[...stEl.querySelectorAll('.lp')],stW=[...stEl.querySelectorAll('.wk')];
const stF=stEl.querySelector('.film'),stS=stEl.querySelector('.scr'),stSv=stS.firstElementChild;if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{ST.px=e.clientX/innerWidth*2-1;ST.py=e.clientY/innerHeight*2-1},{passive:true});
/* what each scene does while the reader stays on it: a short film that runs forward and joins its own beginning. A,B = the stretch of the big film it shows; m = seconds of join; s = it sways (one eased there-and-back) */
const LP={pc:[{A:0,B:.625,d:5,s:1},{A:5.417,B:7.833,m:.458,h:1.15},{A:14.417,B:16.125,d:6.5,s:1,h:3.25}],ph:[{A:0,B:.5,d:5,s:1},{A:5.25,B:7,m:.458,h:1},{A:13.375,B:16.042,m:.125,h:1.67}]};
const lpT=(q,l)=>q.s?q.A+(q.B-q.A)*(.5-.5*Math.cos(6.28319*l/q.d)):l<q.m?(l<q.m/2?q.B:q.A):Math.min(q.B,q.A+l-q.m),lpL=(q,t)=>q.s?Math.acos(clamp(1-2*(t-q.A)/(q.B-q.A),-1,1))/6.28319*q.d:q.m+clamp(t-q.A,0,q.B-q.A-.03);
const TONE=[['#3a3340','#1b2230'],['#06302f','#17393a'],['#7a2c0c','#8d3a16'],['#7e2c0b','#f08a35']];
/* scroll place -> second of the film; [from,to] pairs that stand still are where he idles. One list per film */
const STT={pc:[[-9,0,0],[.2,.15,0],[1.2,5.45,1],[1.55,7.78,0],[2.8,14.45,1],[3.05,16.08,0],[4.12,23.1,1],[9,23.1,0]],ph:[[-9,0,0],[.2,.12,0],[1.2,5.28,1],[1.55,6.95,0],[2.8,13.4,1],[3.05,16,0],[3.78,21.93,1],[9,21.93,0]]};let stK=null,stT_=null;
/* HEVC is half the weight and sharper; anything that cannot play it gets the H.264 copy */let stH=!!stV.canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"');
const stLoad=()=>{const k=innerWidth/innerHeight<.8?'ph':'pc';if(stK===k)return;stK=k;stT_=STT[k];ST.h=k==='ph'?3.86:4.2;STZ[3][0]=ST.h+.68;ST.ok=false;stV.style.opacity=0;const hv=stH;stV.onerror=()=>{if(hv&&stV._u&&stK===k){stH=false;stK=null;stLoad()}};fetch('v/story-'+k+(hv?'-h':'')+'.mp4?v=25a04e').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(stK!==k)return;if(stV._u)URL.revokeObjectURL(stV._u);stV._u=URL.createObjectURL(b);stV.src=stV._u;stV.load();const go=()=>{const q=stV.play();if(q)q.then(()=>stV.pause()).catch(()=>{})};stV.onloadeddata=go}).catch(()=>{stK=null;ST.no=true})};
/* leaving a loop: the big film first finds the same picture, only then the loop goes away */
const lpLeave=()=>{const p=ST.p,q=filmAt(p);if(ST.md===2){const l=ST.lp;ST.so=lpT(LP[stK][ST.li],l.currentTime)-q.t;l.pause();ST.hd=l;ST.want=-1}else if(ST.md===1){stV.pause();ST.so=stV.currentTime-q.t;ST.want=-1}ST.md=0;ST.lp=null;ST.tk=(ST.tk|0)+1};
const lpSrc=i=>{const l=stL[i],w=stK+(stH?'h':'');if(l._w!==w){l._w=w;l.src='v/l'+(i+1)+'-'+stK+(stH?'-h':'')+'.mp4?v=9cebef';l.preload='auto';l.load()}return l};
const lpStart=(i,t)=>{const l=lpSrc(i);if(l.readyState<3)return;ST.md=2;ST.li=i;ST.lp=l;if(ST.hd===l)ST.hd=null;const k=ST.tk=(ST.tk|0)+1,at=lpL(LP[stK][i],t);if(Math.abs(l.currentTime-at)>.02)l.currentTime=at;
 const show=()=>{if(ST.tk!==k)return;l.style.opacity=1;if(i&&ST.dn===i)l.pause()};ST.lt=at;l.playbackRate=1;if(ST.pi!==i){ST.pi=i;ST.pl=0}const q=l.play();if(q)q.then(()=>l.requestVideoFrameCallback?l.requestVideoFrameCallback(show):setTimeout(show,60)).catch(()=>{if(ST.tk===k){ST.nop=true;lpLeave()}})};
stV.addEventListener('seeked',()=>{if(ST.hd&&ST.md===0){const h=ST.hd;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ST.hd===h){h.style.opacity=0;ST.hd=null}}))}if(!ST.ok&&stV.readyState>1){ST.ok=true;stV.style.opacity=1}});
/* the first tap anywhere also frees his scenes on a phone in Low Power Mode */addEventListener('freed',()=>{stL.forEach(l=>{if(!l.src||l.paused&&ST.lp!==l)l.load()});ST.nop=false;if(!stV.src)stV.load();else if(ST.md!==1){const q=stV.play();if(q)q.then(()=>{if(ST.md!==1)stV.pause()}).catch(()=>{})}});
/* iOS paints a paused film only after it was once allowed to play */addEventListener('touchend',()=>{if(stV.src&&!ST.tap){ST.tap=true;const q=stV.play();if(q)q.then(()=>stV.pause()).catch(()=>{})}},{passive:true});
/* start fetching while the films play, so it is ready before he appears */
if(!calm&&window.IntersectionObserver){const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();stLoad()}},{rootMargin:'0px 0px 350% 0px'});o.observe($('#nums'))}
/* the first scene holds for HO screens so his experience can be read, then the film moves on */const HO=.9;
function storyT(){const q=stEl.getBoundingClientRect();if(q.height<=50)return SN;const v=-q.top/(q.height/(SN+HO-.1));return clamp(v<0?v:v<HO?v*.1/HO:v-HO+.1,-1.3,SN+.1)}
const filmAt=p=>{const K=stT_;for(let i=1;i<K.length;i++)if(p<=K[i][0]||i===K.length-1){const a=K[i-1],b=K[i],u=clamp((p-a[0])/(b[0]-a[0]));return{t:mix(a[1],b[1],b[2]?u*u*(3-2*u)*.35+u*.65:u),idle:b[2]?null:[a[1],b[1]]}}};
function story(m,dt){ST.t=ST.ov??storyT();const o=ST.p,d=Math.abs(ST.t-ST.an),go_=!calm&&ST.ov===null&&d<=1.4&&ST.t<=SN&&ST.t>-1&&stT_&&ST.ok&&!document.hidden;
 if(!go_){if(ST.md)lpLeave();ST.off=ST.so=ST.rest=0;ST.an=ST.t}
 else{const zi=v=>STZ.findIndex(z=>v>=z[0]&&v<=z[1]),z0=ST.t+ST.off<.12;
  if(d>.004){ST.an=ST.t;ST.rest=ST.dr=ST.gl=0;ST.off-=Math.sign(ST.off)*Math.min(Math.abs(ST.off),d*.6);if(ST.md&&!(z0&&ST.md===2&&ST.li===0))lpLeave()}else ST.rest+=dt;
  const v=ST.t+ST.off,near=Math.abs(v-ST.p)<.012||v>=ST.h-.001&&v<SN;
  if((ST.rest>.12&&near||z0)&&!dlg.open){const z=zi(v);
   if(z>=0&&z<3){if(ST.md===1)stV.pause();if(ST.md!==2&&!ST.nop&&!stV.seeking){const t=ST.md===1?stV.currentTime:filmAt(ST.p).t+ST.so;ST.md=0;ST.so=t-filmAt(ST.p).t;lpStart(z,t)}}
   else if(z<0){const i=STZ.findIndex(q=>q[0]>v),a=STZ[i-1][1],b=STZ[i][0],K=stT_,ta=K[i*2-1][1],tb=K[i*2][1];
    if(v>=ST.h-.001){/* he is on the stage: his videos finish coming in by themselves */if(ST.md){stV.pause();ST.md=0;ST.so=0}ST.gl=mix(ST.gl||0,1,1-Math.exp(-dt*5));ST.off=Math.min(b,v+dt*.75*ST.gl)-ST.t}
    else if(ST.md!==1&&((v-a)/(b-a)<.2||ST.nop)){const back=(v-a)/(b-a)<.2;ST.dr=mix(ST.dr,1,1-Math.exp(-dt*4));const sp=(b-a)/(tb-ta)*1.1*ST.dr*dt;ST.off=(back?Math.max(a,v-sp):Math.min(b,v+sp))-ST.t}
    else if(!ST.md){ST.md=1;ST.want=-1;const q=stV.play();if(q)q.catch(()=>{ST.nop=true;if(ST.md===1)lpLeave()})}
    else if(ST.md===1){/* the film itself is running: read the place in the story from it */const T=stV.currentTime;if(T>=tb||stV.ended){if(i===3){stV.pause();ST.md=0;ST.so=0;ST.gl=0}ST.off=(i===3?ST.h:b)-ST.t;if(i<3&&T>=tb+.02){stV.pause();ST.md=0;ST.so=T-filmAt(b).t}}else{let x=v,y=b;for(let n=0;n<14;n++){const m_=(x+y)/2;filmAt(m_).t<T?x=m_:y=m_}ST.off=x-ST.t}}}}}
 /* marketing and AI scenes: the movement runs twice, slows down and stands still on its best pose (h). Leaving the scene winds it up again */
 if(ST.dn&&stC[ST.dn]._k==='0.00')ST.dn=0;if(ST.pi&&stC[ST.pi]._k==='0.00')ST.pl=0;
 if(ST.md===2&&ST.li&&ST.dn!==ST.li){const l=ST.lp,q=LP[stK][ST.li],D=l.duration||9,n=l.currentTime,w_=(n-ST.lt+D)%D,w=w_>D-.3?0:w_,o_=(q.h-ST.lt+D)%D,left=(q.h-n+D)%D;ST.pl+=w;if(w&&ST.pl>D*1.05&&o_<=w&&w<.5){ST.dn=ST.li;l.pause();l.playbackRate=1}else if(!q.s&&ST.pl+left>D*1.05&&left<.5)l.playbackRate=Math.max(.3,left*2);if(w)ST.lt=n}
 const g_=ST.t+ST.off;ST.p=calm||ST.ov!==null||Math.abs(g_-ST.p)>1.4?g_:mix(ST.p,g_,1-Math.exp(-dt*15));const p=ST.p,dp=Math.abs(p-o),mv=dp/Math.max(dt,.001);
 if(p>-1.25&&p<SN&&ST.ov===null&&!calm&&!ST.no)stLoad();
 stC.forEach((e,i)=>{const w=[[-.3,-.1,.5,.65],[1.02,1.16,1.65,1.78],[2.3,2.45,3.08,3.22]][i],a=ss(w[0],w[1],p)*(1-ss(w[2],w[3],p));const k=a.toFixed(2);if(e._k!==k){e._k=k;e.style.opacity=k;e.style.visibility=a>.01?'visible':'hidden';e.classList.toggle('on',a>.25);e.style.setProperty('--y',calm?'0px':((1-a)*(p>(w[1]+w[2])/2?-12:16)).toFixed(1)+'px')}});
 {const v=Math.max(0,...stC.map(e=>+e._k||0)).toFixed(2);if(ST.sd!==v){ST.sd=v;stEl.firstElementChild.style.setProperty('--sd',v)}}
 /* the film covers the canvas until he stands on the stage */
 /* the live room takes over only when the film really shows its last picture, and he waits in that same pose, seen by the same still camera, so nothing jumps */
 const held=!calm&&stT_&&ST.ok&&!ST.nop&&p<ST.h+.4&&(stV.seeking||ST.md===1||stV.currentTime<stT_[6][1]-.06),on_=p<(calm?3.5:ST.h)||held;ST.cov=p>-1.3&&p<SN&&(p<(calm?3.4:ST.h-.08)||held)?1:0;ST.cam=calm?1:ss(ST.h+.1,ST.h+.7,p);if(ST.ck!==on_){ST.ck=on_;stEl.querySelector('.film').classList.toggle('off',!on_)}
 /* pinned to the screen for the handover: it must not slide away while the room appears under it */{const f=p>3.1&&p<SN&&on_||p>3.1&&ST.pin&&p<SN;if(ST.pin!==f){ST.pin=f;stF.classList.toggle('pin',f)}}
 stI.forEach((e,i)=>{const a=i===0?1:ss(i===1?.6:1.95,i===1?.85:2.2,p),k=a.toFixed(2);if(e._k!==k){e._k=k;e.style.opacity=k}});
 if(stK&&!calm&&!ST.nop)[-1.3,.5,2].forEach((a,i)=>{if(p>a&&p<a+2)lpSrc(i)});
 if(stT_&&on_&&!calm&&stV.readyState>0){let t=ST.md===2?lpT(LP[stK][ST.li],ST.lp.currentTime):stV.currentTime;
  if(!ST.md){ST.so*=Math.exp(-dp*9);t=filmAt(p).t+ST.so;t=clamp(t,0,(stV.duration||30)-.03);t=Math.floor(t*48)/48+.006;if(!stV.seeking&&Math.abs(t-ST.want)>.01){ST.want=t;stV.currentTime=t}}
  /* a camera that breathes and follows the pointer; it is square again before the canvas takes over */
  {const k=1-ss(3.2,ST.h-.15,p),c=performance.now()/1000,e=1-Math.exp(-dt*4);ST.mx=mix(ST.mx,ST.px||0,e);ST.my=mix(ST.my,ST.py||0,e);ST.br=mix(ST.br??1,ST.dn?0:1,1-Math.exp(-dt*1.5));if(ST.wz>=0)stW[ST.wz].style.transform=`translate3d(${(ST.mx*14).toFixed(1)}px,${(ST.my*10).toFixed(1)}px,0)`;stF.style.transform=k?`translate3d(${((-ST.mx*.8+Math.sin(c*.37)*.35*ST.br)*k).toFixed(3)}%,${((-ST.my*.6+Math.sin(c*.29+1)*.35*ST.br)*k).toFixed(3)}%,0) scale(${(1+(.036+.006*ST.br*Math.sin(c*.23))*k).toFixed(4)})`:'none'}
  /* his own Coldwell Banker film plays on the edit monitor while the shot is steady */
  {const v=stK==='pc'&&ST.ok&&p>-1?1-ss(1.05,1.3,t):0,k=v.toFixed(2);if(stS._k!==k){stS._k=k;stS.style.opacity=k;if(v>0){if(!stSv.src)stSv.src='v/car.mp4?v=ebd2b3';const q_=stSv.play();if(q_)q_.catch(()=>{})}else stSv.pause()}}}
 /* stay on a scene and the real films he made there float in */
 {const z=ST.md===2&&(ST.rest>.45&&p>-.12||ST.li===0&&p>-.02&&p<.13)?ST.li:-1;if(ST.wz!==z){ST.wz=z;stW.forEach((e,i)=>e.classList.toggle('on',i===z))}}
 const c=ST.close=ss(ST.h-.1,ST.h+.66,p);
 rows.forEach((r,i)=>{const e=1-Math.pow(1-clamp((c-.04-(i===1?.12:i===2?.24:0))/.7),3);r.g.visible=e>0;{const k=i?1:1+.2*(1-e);r.g.scale.set(k,1,k)}r.g.position.y=WY[i]+(1-e)*(i===2?-5:8);r.g.rotation.y=r.rot+(1-e)*(i===1?-.55:.55)});
 window.stTone=c>=1?null:TONE[p<.8?0:p<2.05?1:p<3.55?2:3];ST.L=p>3&&p<ST.h+.12&&!calm?{x:0,y:0}:null;if(ST.L&&ST.cov&&fE)fE.reset()}

stEl.addEventListener('click',e=>{const b=e.target.closest('.wk button');if(!b)return;const q={"cb": [1.9, "Coldwell Banker Egypt, company brand film", "Edit and colour grade.", "https://vimeo.com/1069395985"], "iftar": [1.78, "Coldwell Banker Egypt, iftar and awards night", "Event film. Shot, edited and graded.", "https://vimeo.com/1184538897"], "talk": [0.75, "Coldwell Banker Egypt, talking-head interview", "Edit and colour grade.", "https://vimeo.com/1184539758"], "eye": [0.6, "Real estate lifestyle film", "Creative direction, scenario, edit and grade.", "https://vimeo.com/1235948224"], "story": [1.78, "The Story Behind, Dubai season promo", "Edit, colour, kinetic typography and sound mix.", "https://vimeo.com/1256795173"], "sofa": [0.6, "Ammar Designs, black sofa", "Product film.", "https://vimeo.com/1243814719"], "last": [0.75, "Tata Batata, The Last Fry", "AI commercial. A short comedy about one last fry.", "https://vimeo.com/1243825558"], "long": [0.75, "Tata Batata, Long Fries", "AI commercial. Concept, AI visuals and edit.", "https://vimeo.com/1243826017"], "farm": [0.6, "Tata Batata, from farm to table", "AI commercial.", "https://vimeo.com/1249715138"], "nabeeh": [1.78, "Nabeeh, crafted with Saudi precision", "Edit and colour grade.", "https://vimeo.com/1183701944"], "saudi": [0.6, "Nabeeh, Saudi Founding Day", "AI film. Direction of every scene, edit and grade.", "https://vimeo.com/1184542390"], "carely": [0.6, "Carely", "Paper cut-out animation ad.", "https://vimeo.com/1213826593"], "cbp": [1.78, "Coldwell Banker CORE, project video", "Script, edit and grade.", "https://vimeo.com/1183707765"]}[b.dataset.k];if(dlg.showModal)openItem([b.dataset.k,...q]);else open(q[3],'_blank','noopener')});
function drawWorld(f,t,dt){const m=calm?0:t;story(m,dt);const sf=clamp((f-lastF)/Math.max(dt,.001),-1.2,1.2);lastF=f;
 let v=0;rows.forEach((r,i)=>{if(!drag||drag.r!==i){r.rest=Math.max(0,(r.rest||0)-(Math.abs(r.v)<.03?dt:0));r.idk=mix(r.idk??1,calm||hot||drag||r.rest>0||Math.abs(r.v)>.05?0:1,1-Math.exp(-dt*3));r.rot+=(r.v+r.idle*r.idk+sf*[.5,-.4,.45][i])*dt;r.v*=Math.exp(-dt*1.35)}else r.v*=Math.exp(-dt*6);if(ST.close>=1)r.g.rotation.y=r.rot;if(Math.abs(r.v)>Math.abs(v))v=r.v});
 hit.forEach(o=>{const s=mix(o.userData.s,o===hot?1.045:1,1-Math.exp(-dt*10));if(Math.abs(s-o.userData.s)>1e-4){o.userData.s=s;o.scale.set(s,s,s>1?1-(s-1)*2:1)}const c=o===hot?1:hot?.72:1;o.material.color.setScalar(mix(o.material.color.r,c,1-Math.exp(-dt*8)))});
 roomGuy(f,m,dt,v+sf*.8);
 /* camera: falls through the ring of screens, then settles in front of him */
 const e=1,x=TCH?0:ss(.86,1,f);const pw=wide?[0,3.7,9.5]:[0,3.8,10],lk=wide?3.45:3.3;
 cam.position.set(mix(0,pw[0]+px*.5*(ST.cam??1),e),mix(27,pw[1]-py*.25*(ST.cam??1),e)+x*4,mix(.05,pw[2],Math.pow(e,1.6))+x*1);tv.set(0,mix(0,lk,Math.pow(e,2)),mix(0,-1,e));cam.up.set(0,e<.5?mix(0,1,e*2):1,e<.5?mix(-1,0,e*2):0).normalize();cam.lookAt(tv);cam.up.set(0,1,0);
 const h0=cam.fov,fv=wide?clamp(53*1.55/asp,48,64):70;/* at the handover the lens shows exactly what the film showed (it covers the screen, so it is cropped), then opens to the room's own */const fk=stK==='ph'?.5625:16/9,fz=Math.max(1,asp/fk),fm=2*Math.atan(Math.tan((stK==='ph'?35:24)*Math.PI/180)/fz)*180/Math.PI,cq=stK?ST.cam??1:1,oy=mix(stK==='ph'?.085*fz:0,wide?0:.085,cq);cam.fov=mix(fm,fv,cq);cam.updateProjectionMatrix();cam.clearViewOffset();if(oy)cam.setViewOffset(cv.width,cv.height,0,cv.height*oy,cv.width,cv.height);
 cam.updateMatrixWorld();fTint.setRGB(1.05,.965,.90);if(roomPut)fE.put(0,roomPut[0],0,3.25,cam,fTint,rA,roomPut[1],roomPut[2],roomPut[3]);if(roomFall)fD.put(roomFall[0],roomFall[1],0,3.25,cam,roomFall[2],roomFall[3],fTint,1,1/roomFall[4],roomFall[4]);for(const[el,y]of TAGS){const q=tv.set(Math.sin(wide?-.62:-.3)*WR,y,-Math.cos(wide?-.62:-.3)*WR).project(cam),o=ss(.3,.42,f)*(1-ss(.84,.94,f));el.style.opacity=o;el.style.transform=`translate(${Math.max(14,Math.min((q.x+1)/2*innerWidth,el===TAGS[1][0]?tagX(el):9e9))}px,${(1-q.y)/2*cv.clientHeight-(wide||el!==TAGS[1][0]?0:16)}px) translateY(-50%) scale(${.8+.2*o}) rotate(-3deg)`}
 const fog=Math.max(1-ss(0,TCH?.035:.09,f),x);W.fog=W.fog||new T.Fog(COL[6],1,2);W.fog.color.set(COL[6]);W.fog.near=mix(60,.1,fog);W.fog.far=mix(90,.6,Math.pow(fog,.5));W.background.set(COL[6]);
 hemi.intensity=.62;sun.intensity=.62;fill.intensity=.3;rim.intensity=.5}

/* ---- camera ---- */
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;fMv=performance.now()},{passive:true});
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
const REST=[[-1,-.975],[-.645,99]];let gl=null,quiet=0,lastY=scrollY,dirY=1;
let moved=false;const stopG=()=>{moved=true;gl=null;quiet=0};for(const n of['wheel','touchstart','pointerdown','keydown'])addEventListener(n,stopG,{passive:true});
const yOf=c=>{const I=$('#intro');if(c<0)return I.offsetTop+(c+1)*I.offsetHeight;if(c<6.01)return S[6].offsetTop-2;const n=6;return S[n].offsetTop+(n?c-n:Math.max(0,(c-.26)/.74))*S[n].offsetHeight};let touch_=false;addEventListener('touchstart',()=>touch_=true,{passive:true});for(const n of['touchend','touchcancel'])addEventListener(n,()=>{touch_=false;quiet=0},{passive:true});
const live_p=()=>{const q=$('#intro').getBoundingClientRect();return clamp(-q.top/q.height)};
window.snap=()=>{gl=null;quiet=0;moved=false;lastY=scrollY;A=rawA();if(TCH)window.phA=A;read();cur=target;window.snapL=true};
function phStep(dt){const T=rawA(),D=T-A,d=Math.abs(D);if(d<1e-5){if(window.phA!==A){window.phA=A;read()}return}
 if(calm||d>2.6)A=T;else{const v=.95+2.4*Math.max(0,d-.9);A+=Math.sign(D)*Math.min(d*(1-Math.exp(-dt*10)),v*dt);if(Math.abs(T-A)<2e-4)A=T}window.phA=A;read()}
const rawC=()=>{const a=rawA();return a<0||a>=1?a:.26+.74*a};
if(TCH){
 if(/[?&]fps/.test(location.search)){const o=document.body.appendChild(document.createElement('pre'));o.style.cssText='position:fixed;left:8px;bottom:80px;z-index:99;margin:0;padding:8px;background:#000c;color:#7f7;font:13px monospace;pointer-events:none';let c=0,m=0,l=0,s0=0;const f=n=>{requestAnimationFrame(f);c++;m=Math.max(m,n-l);l=n;if(n-s0>1000){o.textContent=c+' fps  max '+Math.round(m)+'ms\nat '+A.toFixed(2)+'\nq '+(window.gov||{}).q+'  '+innerWidth+'x'+innerHeight+'@'+devicePixelRatio+' lost '+(window.GLlost?GLlost():'?');c=0;m=0;s0=n}};requestAnimationFrame(f)}}
function glide(dt){const y=scrollY;if(gl){gl.t+=dt;const u=clamp(gl.t/gl.d),e=.5-.5*Math.cos(Math.PI*u);scrollTo({top:mix(gl.a,gl.b,e),behavior:'instant'});lastY=scrollY;if(u>=1)gl=null;return}
 if(Math.abs(y-lastY)>.5){dirY=Math.sign(y-lastY);lastY=y;quiet=0;return}quiet+=dt;if(!moved||innerHeight<50||calm||touch_||quiet<.22||drag||document.querySelector('dialog[open]'))return;const lp=$('#intro')?live_p():1,c=TCH?rawC():lp<1?lp-1:target;if(REST.some(q=>c>=q[0]-.004&&c<=q[1]+.004))return;let to=null;for(const q of REST){if(dirY>0&&q[0]>c){to=q[0]+(q[0]>=1&&q[0]<6?.02:q[0]===.39?.03:0);break}if(dirY<0&&q[1]<c)to=q[1]-.01}if(to===null)return;const b=yOf(to);gl={a:y,b,t:0,d:c>.45&&c<5&&to>.4?clamp(Math.abs(to-c)*(TCH?7:7.6),.6,TCH?4.2:4.6):clamp(Math.abs(b-y)/innerHeight*1.15,.55,2.4)}}
/* one scene per frame is drawn small under the opening, so nothing has to load while someone scrolls */
const WARM=[4.2,4.6,5,6.45,6.7,6.92];let wn=-1,wT=0;
function warm(now){if(wn>=WARM.length+1)return false;const done=()=>{wn=99;R.setPixelRatio(pr(cv.clientWidth,cv.clientHeight));R.setSize(cv.clientWidth,cv.clientHeight,false);cur=target;born=null;if(window.live)live.go=true;return false};
 if(!window.live||!live.solid||live.p>(TCH?.8:.6)||hold)return done();if(TCH&&wn>=0&&A>-.99&&A<-.645)return false;if(printed===null)return false;if(wn<0){if(!wT)wT=now;if(Object.keys(pics).length<Object.keys(IMG).length&&now-wT<4000)return true;wn=0;R.setPixelRatio(.2);R.setSize(cv.clientWidth,cv.clientHeight,false)}
 if(wn===WARM.length){drawBye(clock+=.03,.03,0);wn++;return done()}{const w=WARM[wn++];ST.ov=w<5.9?w:SN;cur=w<5.9?6.3:w}draw(clock+=.03,.03);ST.ov=null;return true}
let skip=0,barN=0;let hold=false;function frame(now){requestAnimationFrame(frame);if(hold)return;const rdt=Math.min(.1,(now-t0)/1000),dt=Math.min(.04,rdt);t0=now;if(document.hidden||innerHeight<50)return;if(window.gov&&gov.q!==gq)regrade();if(TCH&&wn<99)phStep(rdt);if(warm(now))return;if($('#cr').getBoundingClientRect().top<-5){gl=null;const q=$('#contact').getBoundingClientRect().top;if(q<innerHeight){if(TCH){words_(-9);A=rawA()}clock+=dt;drawBye(clock,dt,q)}return}if(++barN%6===0)TCH?read():bars();clock+=dt;if(TCH&&wn>=99)phStep(rdt);glide(dt);if(window.live&&live.solid&&live.p<.7&&++skip>4&&printed!==null)return;if(stEl.getBoundingClientRect().top>innerHeight+4&&printed!==null){cur=target;return}
 if(TCH||Math.abs(target-cur)>1.7||calm)cur=target;else cur=mix(cur,target,1-Math.exp(-dt*13));draw(clock,dt)}
let vo=[];const words_=u=>S.forEach((q,n)=>{if(!n)return;const c=u-n,o=n===6?ss(.303,.34,c):c<0||c>1?0:ss(0,.02,c)*(1-(n===5?ss(.5,.56,c):ss(.43,.5,c))),k=o.toFixed(2);if(vo[n]===k)return;vo[n]=k;if(n===6)document.documentElement.classList.toggle('inroom',o>.5);const e=q.firstElementChild;e.style.opacity=k;e.style.visibility=o>.01?'visible':'hidden'});function draw(t,dt){if(born===null)born=t;if(TCH)words_(cur);const sc=Math.min(6,Math.floor(cur)),f=cur-sc,i=Math.min(sc,5),room=sc===6,tn=!room&&i<5?flipT(flipU(i,f),!i):0,k=ss(0,1,tn),zm=sc===5?ss(.62,.97,f):0;px=mix(px,mx,.05);py=mix(py,my,.05);const m=calm?0:t;bk.visible=!room;wd.visible=room;if(!room)TAGS.forEach(q=>q[0].style.opacity=0);U.dust.visible=!room;if(room){drawWorld(f,t,dt);if(!hush&&ST.cov<1)R.render(W,cam);P.forEach(p=>{p.on=false;p.e.forEach(e=>e.q=e.v=0)});return}lastF=0;hot=null;if(cam.fov!==30){cam.fov=30;cam.updateProjectionMatrix()}if(W.fog){W.fog.near=900;W.fog.far=1000}
 if(tn>.02&&!wasTurn)wasTurn=true;else if(tn<=.02)wasTurn=false;
 leaves.forEach((l,n)=>{if(!(n===i&&tn>0&&tn<1&&fT))turn(l,n<i?1:n===i?tn:0);const act=n===i&&tn>0;l.f.position.y=l.b.position.y=act?.03:(n<i?.0:0)+(n===i?.012:n===i-1?.012:n<i?-.004*(i-n):-.004*(n-i));l.f.visible=l.b.visible=n>=i-1&&n<=i+1});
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
 const pi=L(4)+py*.05,ya=mix(A[5]*(1-f*1.6),B[5],k)+px*.07;const bmp=i<5?(i?ss(.44,.56,f)*(1-ss(.78,.96,f)):ss(.02,.38,f)*(1-ss(.78,.96,f))):0,pan=wide?0:clamp((.75-asp)/.3,0,1)*(i?2.35*ss(.43,.56,f)*(1-ss(.63,.95,f)):1.15*ss(.05,.24,f)*(1-ss(.66,.9,f)));tv.set(L(0)+pan,L(1)+Math.sin(k*Math.PI)*(i?.85:.3),L(2)+.75*bmp);cam.position.set(tv.x+Math.sin(ya)*Math.cos(pi)*d,tv.y+Math.sin(pi)*d,tv.z+Math.cos(ya)*Math.cos(pi)*d);cam.lookAt(tv);if(hc>0){pullBack(hc)}

 if(zm){U.eyeM.updateWorldMatrix(true,false);const ep=new T.Vector3().setFromMatrixPosition(U.eyeM.matrixWorld),en=new T.Vector3(0,0,1).transformDirection(U.eyeM.matrixWorld);cam.position.lerp(ep.clone().addScaledVector(en,.55),zm);if(!calm)cam.up.set(Math.sin(zm*zm*1.1),Math.cos(zm*zm*1.1),0);tv.lerp(ep,ss(0,.6,zm));cam.lookAt(tv);cam.up.set(0,1,0)}
 pageGuy(i,f,m,dt,zm,k);
 const w=cv.width,h=cv.height,cl=heroOff(i,f)*(TCH?.3:1);cam.setViewOffset(w,h,0,(wide?h*.012:h*oy)*(1-zm)*(1-cl),w,h);if(me&&zm<1){/* the camera tips up so a jump never leaves the frame */const s=me.g.scale.x,g_=(i?1:ss(.3,.4,f))*(1-ss(0,.5,zm));cam.updateMatrixWorld();cam.setViewOffset(w,h,0,(wide?h*.012:h*oy*(1-.8*bmp))*(1-zm)*(1-cl),w,h);if(g_>0){hv.copy(me.g.position);hv.y+=1.62*s;hv.project(cam);const o=.05*Math.log(1+Math.exp(Math.min(20,(hv.y-.8)/.05)))*g_;cam.setViewOffset(w,h,0,(wide?h*.012:h*oy*(1-.8*bmp))*(1-zm)*(1-cl)-o*h/2,w,h)}}
 if(!hush)R.render(W,cam)}
size();addEventListener('resize',size);
/* test hook: jump to a page and let its motion settle */
window.__bye=(sec,x=0,y=0)=>{hold=true;mx=x;my=y;seen=true;hush=true;const q=$('#contact').getBoundingClientRect().top;cs=-1;for(let n=0;n<sec*30;n++)drawBye(clock+=1/30,1/30,q);hush=false;drawBye(clock+=1/30,1/30,q)};
/* walks the whole story in small steps and reports every number that could jump */
window.__walk=(a,b,sec,x=.2,y=-.1)=>{hold=true;mx=x;my=y;seen=true;hush=true;const N=Math.round(sec*60),o=[];cur=target=a;for(let n=0;n<60;n++)draw(clock+=1/60,1/60);for(let n=0;n<=N;n++){still=0;cur=target=mix(a,b,n/N);draw(clock+=1/60,1/60);const v=new T.Vector3().setFromMatrixPosition(me.head.matrixWorld).project(cam),r=me.g.rotation;o.push([cur,v.x,v.y,me.g.scale.x,r.x,r.y,r.z,...['neck','chest','aL','aR','fR','tL','sL','hips'].flatMap(j=>{const q=me.J[j].quaternion,s=q.w<0?-2:2;return[q.x*s,q.y*s,q.z*s]}),me.g.visible?1:0,me.g.position.x,me.g.position.y,me.g.position.z,...me.head.mouth.toArray(),...me.head.brow.toArray()])}hush=false;return o};
window.__go=(c,sec,x=0,y=0)=>{hold=true;mx=x;my=y;seen=true;still=0;cur=target=c;hush=true;for(let n=0;n<sec*30;n++)draw(clock+=1/30,1/30);hush=false;draw(clock+=1/30,1/30);return[R.info.render.calls,R.info.render.triangles]};
(document.fonts?Promise.race([Promise.all(['800 60px Archivo','780 40px Archivo','450 40px Archivo','40px "Covered By Your Grace"'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]):Promise.resolve()).catch(()=>{}).then(()=>guyKit.ready).then(()=>{guyStart();document.documentElement.classList.add('gl');if(window.BACK)scrollTo({top:BACK,behavior:'instant'});printed=null;size();requestAnimationFrame(frame)});
}catch(e){console.error(e);document.documentElement.classList.remove('book');document.documentElement.classList.add('flat');S.forEach((q,n)=>q.style.background=COL[n]);const f=()=>{document.body.style.background=COL[scene]};addEventListener('scroll',f,{passive:true});f();/* no 3D on this device: his picture still says goodbye */const C=$('#contact'),im=new Image;im.src=filmMeta.eye.still;im.alt='';im.style.cssText='position:absolute;pointer-events:none;z-index:1';if(getComputedStyle(C).position==='static')C.style.position='relative';C.appendChild(im);const fit=()=>{const c=C.getBoundingClientRect(),h=C.querySelector('h2').getBoundingClientRect(),wd=innerWidth/innerHeight>1.15&&innerWidth>=900,H=wd?Math.min(c.height,innerHeight)*.7:Math.max(120,Math.min(h.top-c.top-110,innerHeight*.5));im.style.height=H+'px';im.style.left=(wd?c.width*.78:c.width/2)-H*.287+'px';im.style.top=(wd?c.height*.5-H*.5:h.top-c.top-H-16)+'px'};im.onload=fit;addEventListener('resize',fit);fit()}
}
