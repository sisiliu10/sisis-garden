/* ================= the alpaca's care card (Sisi, 14 Dec 2026: "lama sollte so ne anzeige haben", then "Alles ok go") =================
   Tap the alpaca: a card with its name (tap it to rename), a big portrait, four need bars (seven segments, red to green)
   and four stickers. Food takes a vegetable from your crate, Ride is the old ride (riding fills Fun), Nap lies it down for
   three minutes, Brush fluffs it up. Needs fall gently and never below one segment: sleepy or scruffy, never ill. All four
   green: once a day it gives a ball of wool for the crate. Friends who visit may pet it once a day (their own row
   gardens/<friend>/x/pat-<host>, counted by the host as +1 Fun); other visitors only look. Row gardens/<uid>/x/alp. */
const ALP_NEEDS=[['f','Food'],['j','Fun'],['r','Rest'],['c','Fluff']];
const ALP_SEG=['#d9483b','#f2a03a','#ffd23f','#b8e0a8','#8fd17c','#4f9e43','#3c8a3a'];
/* a sticker of any size: ink outline traced round the drawing (same language as hudSticker) */
function alpStk(w,h,draw){const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d');
  const P=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,ww,hh);};draw(P);
  const d=x.getImageData(0,0,c.width,c.height).data,on=(i,j)=>i>=0&&j>=0&&i<c.width&&j<c.height&&d[(j*c.width+i)*4+3]>0;
  x.fillStyle='#2a2430';for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1);
  return c;}
/* the portrait, seen from the front: 44 x 50 art pixels, light from the top left. mood: 'ok', 'sleepy' */
function alpPortrait(mood){const C='#f4ecdc',L='#fffaf0',D='#d8ccb2',DD='#b5aa93',H='#6b5a46',O='#2a2430',K='#e9a0a8';
  return alpStk(44,50,P=>{
    /* thin legs with woolly tops, dark little hooves */
    [[11,0],[17,0],[25,0],[31,0]].forEach(([x])=>{P(x,40,3,8,D);P(x+2,40,1,8,DD);P(x,48,3,2,H);});
    /* body: a wide woolly cloud, bumps along the top and bottom */
    P(8,31,28,10,C);P(6,33,2,7,C);P(36,33,2,7,C);P(5,35,1,3,C);P(38,35,1,3,C);
    [[9,30,6],[16,29,5],[28,30,6]].forEach(([x,y,w])=>P(x,y,w,1,C));P(10,29,3,1,C);P(30,29,3,1,C);
    [[8,41,5],[15,41,4],[25,41,4],[31,41,5]].forEach(([x,y,w])=>P(x,y,w,1,C));
    P(9,31,5,2,L);P(7,34,1,3,L);P(10,30,3,1,L);
    P(35,34,2,6,D);P(30,40,6,1,D);P(37,35,1,4,D);P(9,40,4,1,D);
    /* the saddle cloth, red with a gold edge and little tassels */
    P(13,30,18,7,'#e8506c');P(14,29,16,1,'#e8506c');P(13,37,18,1,'#f2c94c');P(15,31,5,1,'#f4a7b9');P(27,32,3,5,'#c96f6f');
    [14,18,22,26,30].forEach(x=>P(x,38,1,2,'#f2c94c'));P(20,32,4,3,'#f2c94c');P(21,33,2,1,'#e8506c');
    /* neck, fluffy at the sides */
    P(16,22,12,9,C);P(15,24,1,2,C);P(15,27,1,2,C);P(28,24,1,2,C);P(28,27,1,2,C);P(17,23,3,6,L);P(25,23,3,7,D);
    /* ears, leaning out */
    P(11,7,3,3,C);P(12,10,3,3,C);P(10,5,2,2,C);P(12,8,1,3,K);P(13,11,1,1,K);
    P(30,7,3,3,C);P(29,10,3,3,C);P(32,5,2,2,C);P(31,8,1,3,K);P(30,11,1,1,K);
    /* head */
    P(15,10,14,14,C);P(14,12,1,10,C);P(29,12,1,10,C);P(16,24,12,1,C);P(27,14,2,9,D);P(17,24,10,1,D);
    /* the topknot: a puff of wool over the forehead */
    P(16,4,12,7,L);P(14,6,2,5,L);P(28,6,2,5,L);P(18,3,3,1,L);P(23,3,3,1,L);P(15,11,14,1,C);
    P(17,5,3,2,'#ffffff');P(26,8,3,3,C);P(15,10,2,1,C);P(22,9,3,2,C);
    /* eyes */
    if(mood==='sleepy'){P(17,16,3,1,O);P(24,16,3,1,O);P(17,15,1,1,O);P(26,15,1,1,O);}
    else{P(17,14,3,4,O);P(24,14,3,4,O);P(17,14,1,1,'#ffffff');P(24,14,1,1,'#ffffff');P(16,14,1,1,O);P(27,14,1,1,O);}
    /* muzzle, nose, a small smile, rosy cheeks */
    P(18,19,8,5,L);P(19,24,6,1,L);P(21,20,2,1,O);P(20,22,1,1,H);P(23,22,1,1,H);P(21,23,2,1,H);
    P(15,19,2,1,K);P(27,19,2,1,K);});}
const ALP_ART={
  Feed:P=>{   /* a carrot from your own beds */
    P(6,5,5,3,'#e8873a');P(6,8,4,3,'#e8873a');P(7,11,3,2,'#e8873a');P(7,13,2,1,'#e8873a');P(8,14,1,1,'#e8873a');
    P(6,5,1,3,'#f2a65a');P(9,8,1,3,'#c9662a');P(8,9,1,1,'#c9662a');P(7,6,1,1,'#c9662a');
    P(7,1,1,4,'#3c8a3a');P(8,0,1,5,'#6bb35c');P(9,1,2,1,'#6bb35c');P(10,2,1,3,'#3c8a3a');P(5,2,2,1,'#6bb35c');P(6,3,1,2,'#6bb35c');},
  Ride:P=>{   /* the red saddle cloth with its gold trim */
    P(2,4,12,7,'#e8506c');P(3,3,10,1,'#e8506c');P(2,11,12,1,'#f2c94c');P(2,4,1,8,'#f2c94c');P(13,4,1,8,'#f2c94c');
    P(4,4,4,1,'#f58aa0');P(5,6,6,3,'#c9384e');P(6,7,4,1,'#f2c94c');P(4,12,1,2,'#f2c94c');P(11,12,1,2,'#f2c94c');},
  Pet:P=>{   /* a heart */
    P(2,3,5,2,'#e8506c');P(9,3,5,2,'#e8506c');P(1,5,14,3,'#e8506c');P(2,8,12,2,'#e8506c');P(4,10,8,2,'#e8506c');P(6,12,4,1,'#e8506c');P(7,13,2,1,'#e8506c');
    P(3,4,2,2,'#f4a7b9');P(2,5,1,2,'#f4a7b9');P(11,8,2,2,'#c96f6f');P(9,10,2,1,'#c96f6f');},
  Brush:P=>{   /* a wooden brush, bristles down */
    P(1,5,14,4,'#a06c48');P(1,5,14,1,'#c9925e');P(2,8,12,1,'#8a5a36');
    for(let i=0;i<6;i++)P(2+i*2,9,1,4,'#f6ead2');P(10,2,4,3,'#c9925e');P(10,2,4,1,'#dab78c');}};
/* Nap's moon: cut the inner circle out after drawing (alpStk can't draw holes) */
function alpBtnArt(k){const c=alpStk(16,16,P=>{if(k!=='Nap')return ALP_ART[k](P);
  P(3,3,7,10,'#f2d16b');P(2,5,1,6,'#f2d16b');P(4,2,4,1,'#f2d16b');P(4,13,4,1,'#f2d16b');P(3,4,2,3,'#fff1a8');
  P(12,2,1,3,'#f2d16b');P(11,3,3,1,'#f2d16b');});
  if(k==='Nap'){const x=c.getContext('2d');x.clearRect(8,4,5,10);x.clearRect(7,5,1,8);x.fillStyle='#2a2430';
    x.fillRect(8,4,1,1);x.fillRect(7,5,1,1);x.fillRect(6,6,1,7);x.fillRect(7,13,1,1);x.fillRect(8,14,1,1);}
  return c;}
const ALP_RATE={f:4*3600e3,j:5*3600e3,r:6*3600e3,c:8*3600e3},ALP_NAP=180e3;
const alpNow=()=>Date.now()+(window.__alpSkip||0);   /* the tests can move the clock on */
const alpDay=()=>{const d=new Date(alpNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function alpClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0))),lv=(v,d)=>Math.round(Math.max(1,Math.min(7,+v||d))*100)/100,day=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?v:'';
  return {v:n(o.v,1e9),n:String(o.n||'').replace(/[^A-Za-z0-9 '\-]/g,'').replace(/\s+/g,' ').trim().slice(0,12),f:lv(o.f,5),j:lv(o.j,5),r:lv(o.r,6),c:lv(o.c,4),
    t:n(o.t,4e12)||alpNow(),z:n(o.z,4e12),w:day(o.w),pd:day(o.pd),pn:n(o.pn,999),rb:n(o.rb,4e12)};}
let alpMe=null,alpHost=null,alpHostId='',alpHostAt=0,alpRideAcc=0,alpPatAt=0;
const alpKey=()=>'garden-alp-'+(myId||'me');
function alpMine(){
  if(!alpMe){try{alpMe=alpClean(JSON.parse(localStorage.getItem(alpKey())));}catch(e){alpMe=alpClean(null);}
    if(window.__alp&&myId)window.__alp.load().then(d=>{if(!d)return;const s=alpClean(d);
      if(s.v>alpMe.v){alpMe=s;try{localStorage.setItem(alpKey(),JSON.stringify(s));}catch(e){}alpPaint();}else if(alpMe.v>s.v)window.__alp.save(alpMe);}).catch(()=>{});}
  return alpMe;}
function alpSave(){const m=alpMine();m.v++;try{localStorage.setItem(alpKey(),JSON.stringify(m));}catch(e){}if(window.__alp&&myId)window.__alp.save(m);}
function alpHere(){
  if(!visiting)return alpMine();
  const id=String(visiting.id||'');if(!id||!window.__alp)return alpClean(null);
  if(id!==alpHostId||performance.now()-alpHostAt>30000){alpHostAt=performance.now();if(id!==alpHostId){alpHostId=id;alpHost=null;}
    window.__alp.load(id).then(d=>{if(alpHostId===id){alpHost=alpClean(d);alpPaint();}}).catch(()=>{});}
  return alpHost||alpClean(null);}
/* a need right now: falls one segment per ALP_RATE, never below 1; while napping, Rest climbs to full */
function alpLv(st,k){const now=alpNow();
  if(k==='r'&&st.z>st.t){if(now<st.z)return st.r+(7-st.r)*(now-st.t)/(st.z-st.t);return Math.max(1,7-(now-st.z)/ALP_RATE.r);}
  return Math.max(1,st[k]-(now-st.t)/ALP_RATE[k]);}
const alpSegs=(st,k)=>Math.max(1,Math.min(7,Math.ceil(alpLv(st,k)-.001)));
const alpNapping=st=>st.z>alpNow();
function alpCommit(st){const now=alpNow();ALP_NEEDS.forEach(([k])=>{st[k]=Math.round(alpLv(st,k)*100)/100;});if(st.z&&now>=st.z)st.z=0;st.t=now;}
const alpName=st=>st.n||'Mochi';
/* all four green: once a day a ball of wool goes into the crate */
function alpWool(st){if(visiting||st.w===alpDay()||ALP_NEEDS.some(([k])=>alpSegs(st,k)<6))return false;
  st.w=alpDay();const m=vgMine();m.b.wool=(m.b.wool||0)+1;vgSave();return true;}
/* what it eats: the cheapest vegetable in your crate (never firewood or wool) */
function alpFood(){const b=vgMine().b||{};return VEG.filter(v=>v.k!=='wood'&&v.k!=='wool'&&(b[v.k]||0)>0).sort((a,b2)=>a.sell-b2.sell)[0]||null;}
function alpAct(k){if(visiting)return;const st=alpMine();alpCommit(st);let fx='';
  if(k==='Feed'){const v=alpFood();if(!v||st.f>=6.99)return;const m=vgMine();m.b[v.k]--;if(!m.b[v.k])delete m.b[v.k];vgSave();
    st.f=Math.min(7,st.f+2);fx=v.k;try{Sfx.munch();}catch(e){}buzz('double');}
  else if(k==='Nap'){if(alpNapping(st))return;st.z=alpNow()+ALP_NAP;alp.tx=alp.x;alp.ty=alp.y;alp.moving=false;try{Sfx.yawn();}catch(e){}buzz('tap');}
  else if(k==='Brush'){st.c=Math.min(7,st.c+1);try{Sfx.brush();}catch(e){}buzz('tap');
    for(let i=0;i<4;i++)spawn({kind:'spark',x:alp.x+(Math.random()*18-9),y:alp.y-12-Math.random()*10,vy:-8,life:.5});}
  else if(k==='Ride'){alpM.classList.remove('show');if(alpNapping(st)){st.z=0;}alpSave();goRide();return;}
  const wool=alpWool(st);alpSave();alpPaint(k,fx,wool);
  if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');heartBurst(alp.x,alp.y-8,4);}}
/* riding fills Fun: +1 on getting on (at most every 10 minutes) and +1 for every 20 seconds in the saddle */
function alpOnMount(){if(visiting)return;const st=alpMine();alpCommit(st);st.z=0;if(alpNow()-st.rb>600e3){st.j=Math.min(7,st.j+1);st.rb=alpNow();}alpRideAcc=0;alpWool(st);alpSave();}
function alpRideTick(dt){if(visiting)return;alpRideAcc+=dt;if(alpRideAcc<20)return;alpRideAcc=0;const st=alpMine();alpCommit(st);if(st.j<7){st.j=Math.min(7,st.j+1);alpWool(st);alpSave();}}
/* a friend's pat: their own row, once a day; the host counts today's pats from friends as Fun */
const alpPatKey=h=>'garden-pat-'+(myId||'me')+'-'+h;
const alpPatted=h=>{try{return localStorage.getItem(alpPatKey(h))===alpDay();}catch(e){return false;}};
const alpCanPat=()=>!SOLO&&visiting&&myId&&typeof isFriend==='function'&&isFriend(visiting)&&!alpPatted(visiting.id);
function alpPat(){if(!alpCanPat())return;const h=visiting.id;try{localStorage.setItem(alpPatKey(h),alpDay());}catch(e){}
  if(window.__alp)window.__alp.pat(h,alpDay());hrtAdd(h,'pet');try{Sfx.sit(.6);}catch(e){}buzz('double');heartBurst(alp.x,alp.y-8,5);alpPaint('Pet');}
function alpPats(force){if(visiting||SOLO||!myId||!window.__alp)return;if(!force&&performance.now()-alpPatAt<300e3)return;alpPatAt=performance.now();
  window.__alp.pats(myId).then(list=>{if(visiting)return;const fr=new Set((home&&home.fr)||[]),day=alpDay();
    const n=new Set(list.filter(p=>p.d===day&&fr.has(p.by)&&!isBlocked(p.by)).map(p=>p.by)).size,st=alpMine();
    if(st.pd!==day){st.pd=day;st.pn=0;}if(n<=st.pn)return;alpCommit(st);st.j=Math.min(7,st.j+n-st.pn);st.pn=n;alpWool(st);alpSave();
    if(scene==='garden')heartBurst(alp.x,alp.y-8,3);alpPaint();}).catch(()=>{});}
/* in the garden: lying down while it naps (with little z's), and a small white bubble over its head when a need runs low */
const ALP_BUB={f:['..g.g..','...g...','.oooo..','..ooo..','..oo...','..o....'],j:['.rrrrr.','rrRRRrr','rrryrrr','rrrrrrr','yyyyyyy','y.y.y.y'],
  z:['.kkkkk.','....k..','...k...','..k....','.kkkkk.'],r:['..yyy..','.yy....','yy.....','yy.....','.yy....','..yyy..'],c:['.....bb','bbbbbbb','BBBBBBB','w.w.w.w','w.w.w.w']};
const ALP_BCOL={k:'#2a2430',g:'#4f9e43',o:'#f2a03a',r:'#e8506c',R:'#f4a7b9',y:'#f2c94c',b:'#c9925e',B:'#a06c48',w:'#cfd6da'};
function alpLow(st){let lo=null,v=3;ALP_NEEDS.forEach(([k])=>{const s=alpSegs(st,k);if(s<v){v=s;lo=k;}});return lo;}
function alpDrawHere(t){const st=alpHere(),nap=alpNapping(st);
  drawAlpaca(alp.x,alp.y,alp.dir,nap?0:alp.moving?Math.floor(t*5)%2+1:0,t,nap);
  const x=Math.round(alp.x),y=Math.round(alp.y);
  if(nap){const ex=x+alp.dir*8+alp.dir,ey=y+5-26;R(ex,ey,1,1,'#f4ecdc');R(alp.dir>0?ex-1:ex,ey,2,1,'#2a2430');   /* eyes shut */
    alpBubble(x,y,t,'z');return;}
  if(visiting||alp.moving)return;const lo=alpLow(st);if(lo)alpBubble(x,y,t,lo);}
/* the same little white bubble as the game's prompts: ink outline, a tail, a 7-pixel picture */
function alpBubble(x,y,t,k){const art=ALP_BUB[k],bx=x+alp.dir*8-5,by=y-(k==='z'?41:46)+(Math.floor(t*2)%2);
  R(bx-1,by,13,10,'#2a2430');R(bx,by-1,11,12,'#2a2430');R(bx,by,11,10,'#fffdf7');R(bx+4,by+10,3,2,'#2a2430');R(bx+5,by+10,1,1,'#fffdf7');R(bx+5,by+12,1,1,'#2a2430');
  art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_BCOL[ch])R(bx+2+i,by+2+j+(art.length<6?1:0),1,1,ALP_BCOL[ch]);}));}
const alpM=document.createElement('div');alpM.className='modal';alpM.id='alpM';
alpM.innerHTML='<div class="alpp"><button class="alpx" type="button" aria-label="Close">×</button><div class="alptile"><div class="alppic"></div><b id="alpN"></b></div><div class="alpbars"></div><div class="alpbtns"></div></div>';
document.body.appendChild(alpM);
alpM.addEventListener('pointerdown',e=>{if(e.target===alpM||e.target.closest('.alpx'))alpM.classList.remove('show');});
let alpTimer=null,alpPicMood='';
new MutationObserver(()=>{if(!alpM.classList.contains('show')&&alpTimer){clearInterval(alpTimer);alpTimer=null;}}).observe(alpM,{attributes:true,attributeFilter:['class']});
function openAlpCard(){alpPicMood='';alpM.classList.add('show');alpPaint();alpPats(true);if(!alpTimer)alpTimer=setInterval(()=>alpPaint(),1000);}
/* draw the card from the row; fx = what just happened (the portrait hops, the bar that grew blinks, the food or wool pops up) */
function alpPaint(fx,food,wool){if(!alpM.classList.contains('show'))return;const st=alpHere(),own=!visiting,nap=alpNapping(st);
  const nm=alpM.querySelector('#alpN');if(!nm.querySelector('input')){nm.textContent=alpName(st);nm.classList.toggle('own',own);}
  const mood=nap||alpSegs(st,'r')<=2?'sleepy':'ok',pic=alpM.querySelector('.alppic');
  if(mood!==alpPicMood){alpPicMood=mood;pic.textContent='';const cv=alpPortrait(mood);cv.style.width=cv.width*3+'px';cv.style.height=cv.height*3+'px';pic.append(cv);}
  if(fx){pic.classList.remove('hop');void pic.offsetWidth;pic.classList.add('hop');}
  if(food||wool){const st2=vegSticker(wool?'wool':food);st2.className='alpfly';st2.style.width=st2.width*3+'px';st2.style.marginLeft=-Math.round(st2.width*3/2)+'px';st2.style.height=st2.height*3+'px';pic.append(st2);setTimeout(()=>st2.remove(),1100);}
  const grew={Feed:'f',Brush:'c',Pet:'j'}[fx]||'';
  const bars=alpM.querySelector('.alpbars');if(!bars.children.length)ALP_NEEDS.forEach(([k,w])=>{const b=document.createElement('b');b.textContent=w;
    const s=document.createElement('span');s.className='alpseg';s.dataset.k=k;s.setAttribute('role','meter');s.setAttribute('aria-label',w);s.setAttribute('aria-valuemin','1');s.setAttribute('aria-valuemax','7');
    for(let i=0;i<7;i++)s.append(document.createElement('i'));bars.append(b,s);});
  bars.querySelectorAll('.alpseg').forEach(s=>{const k=s.dataset.k,n=alpSegs(st,k)+(fx==='Pet'&&k==='j'&&visiting?1:0),v=Math.min(7,n);s.setAttribute('aria-valuenow',String(v));
    [...s.children].forEach((q,i)=>{q.style.background=i<v?ALP_SEG[i]:'';q.classList.toggle('new',k===grew&&i===v-1);});});
  const btns=alpM.querySelector('.alpbtns'),list=own?['Feed','Ride','Nap','Brush']:alpCanPat()||fx==='Pet'?['Pet']:[];
  if(btns.dataset.l!==list.join()){btns.dataset.l=list.join();btns.textContent='';
    list.forEach(w=>{const b=document.createElement('button');b.type='button';b.className='acell';b.dataset.k=w;b.setAttribute('aria-label',w);
      const i=document.createElement('img');i.src=alpBtnArt(w).toDataURL();i.alt='';const t=document.createElement('b');t.textContent=w;b.append(i,t);
      b.onclick=()=>w==='Pet'?alpPat():alpAct(w);btns.append(b);});}
  btns.hidden=!list.length;
  btns.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.disabled=k==='Feed'?(!alpFood()||alpLv(st,'f')>=6.99):k==='Nap'?nap:k==='Pet'?!alpCanPat():false;});}
/* tap the name on your own card to rename it */
alpM.querySelector('#alpN').addEventListener('click',()=>{if(visiting)return;const nm=alpM.querySelector('#alpN');if(nm.querySelector('input'))return;
  const inp=document.createElement('input');inp.maxLength=12;inp.value=alpName(alpMine());inp.setAttribute('aria-label','Name');inp.className='alpin';inp.autocomplete='off';nm.textContent='';nm.append(inp);inp.focus();inp.select();
  const done=()=>{if(!inp.isConnected)return;const v=inp.value.replace(/[^A-Za-z0-9 '\-]/g,'').replace(/\s+/g,' ').trim().slice(0,12);const st=alpMine();
    if(v&&v!==st.n){st.n=v;alpSave();}nm.textContent=alpName(st);};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();done();}if(e.key==='Escape'){inp.value='';done();}});inp.addEventListener('blur',done);});
window.__alpState=()=>{const st=alpHere();const o={n:alpName(st),nap:alpNapping(st),w:st.w};ALP_NEEDS.forEach(([k])=>o[k]=alpSegs(st,k));return o;};
window.__alpSet=o=>{const st=alpMine();alpCommit(st);Object.assign(st,o);alpSave();alpPaint();};
/* tests: hold the alpaca still and get its body on screen; fill the crate; is someone riding */
window.__alpSpot=()=>{alp.next=alpNow()+1e9;alp.tx=alp.x;alp.ty=alp.y;alp.hx=alp.x;alp.hy=alp.y;return window.__garden(alp.x,alp.y-12);};
window.__alpCrate=o=>{const m=vgMine();m.b=Object.assign({},o);vgSave();alpPaint();return m.b;};
window.__alpRiding=()=>riding;
