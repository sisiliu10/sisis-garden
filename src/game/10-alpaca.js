/* ================= the alpaca's care card (Sisi, 14 Dec 2026: "lama sollte so ne anzeige haben", then "Alles ok go") =================
   Tap the alpaca: a card with its name (tap it to rename), a big portrait, four need bars (seven segments, red to green)
   and four stickers. Food takes a vegetable from your crate, Ride is the old ride (riding fills Fun), Nap lies it down for
   three minutes, Brush fluffs it up. Needs fall gently and never below one segment: sleepy or scruffy, never ill. All four
   green: once a day it gives a ball of wool for the crate. Friends who visit may pet it once a day (their own row
   gardens/<friend>/x/pat-<host>, counted by the host as +1 Fun); other visitors only look. Row gardens/<uid>/x/alp. */
const ALP_NEEDS=[['f','Food'],['j','Fun'],['r','Rest'],['c','Fluff']];
/* a sticker of any size: ink outline traced round the drawing (same language as hudSticker) */
function alpStk(w,h,draw){const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d');
  const P=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,ww,hh);};draw(P);
  const d=x.getImageData(0,0,c.width,c.height).data,on=(i,j)=>i>=0&&j>=0&&i<c.width&&j<c.height&&d[(j*c.width+i)*4+3]>0;
  x.fillStyle='#2a2430';for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1);
  return c;}
/* the portrait (Sisi, 15 Dec 2026: "Nicht gut designed", then "sieht aus wie ein Mensch"): the whole alpaca from the side,
   like the one in the garden but big: long neck, muzzle, banana ears, wool cloud on top, four legs, the red saddle cloth.
   43 x 47 art pixels, then (15 Dec, "portrait ugly", "sticker amateur") redrawn with shading from tools/alp_stickers.py:
   a round head with a wool tuft, a big eye, blush, a fluffy body. Sleepy: the eye shut. */
const ALP_PORT=[[".................aba.......................",".............aaaacba...a...................","............acccccdeaaaba..................",".........aaacffcccdeaccdg..................","........acccfccbcbdeccdea..................",".......acfccccbbcbdeccdea..................","......acfcbccbbbcbeccbdea..................","......accbbbbbbhcbbbceea...................","......acbbbhhhhhcbbbhbaa...................","......achbhhffccchbcffcba..................",".....acccfffccccccbcccbba..................",".....accfffcicccbbbcbbbha..................","...aaaccfcciicbbbbbbbbhha..................","..acccccccciibbbbbbbbhhha..................",".accfffcccbbbbbbbbbbbhha...................",".jkkfcccbbbhbbbbbbbbhhha...................",".accccbbbbdddbbbbbhhhhha...................",".acccbbbbbhhbbbbbhhhhha....................",".acbbbkbbhhhbbbhhhhhhha....................","..ahkkbhhhhbbbhhhhhhaa.....................","...aahhhhahhhhhhhhhha......................",".....aaaaacfcchbbbbhaaaaa..aaaa............",".........acfcccbbbbhaccccaacccca...........",".........accccbbbbbhcffccbcffccbaaaa.......",".........acccbbbbbhhcfccdddllllbaccca......",".........accbbbbbbhhccdddddllllllfccba.....",".........accbbbbbhhhclllllllllllllcbbhaa...","..........abbbbbhhhbbmmmmmmmmmmmmnbbbhcca..","..........abbbbbhhhbbmmmmmmmmmmmmnbbhhbba..","...........ahbbhhhbhhmmmmmmmmmmmmnbccccbha.","...........ahhhhhhhhhmmmmmmmmmmmmncffccba..","............ahhhhhhccmmmmmmmmmmmmncccbbha..",".............aaacccccnnnnnnnnnnnnnccbbbha..","...............accccccooooooooooobbbbbhha..","...............accccccbbbbbbbbbbhcchhhha...","................acffccbbbbbbbbhhcfcchaa....","................acccbbhbbcffchhcfccbhba....","................acbbbbhbbbbcbhhccbbbbba....","................abbbbbhbbbbbbbhcbbbhhba....",".................abbbbabbbbbbhbbhbhhbba....",".................abbbaabbbbhhbbbaabbba.....",".................abbbaabbbhhabbbaabbba.....",".................abbbaabbbaaabbbaabbba.....",".................abbbaabbba.abbbaabbba.....",".................jkkkkjkkkkjjkkkkjkkkkj....",".................jkkkkjkkkkjjkkkkjkkkkj....","..................jjjj.jjjj..jjjj.jjjj....."],{"a":"#8a5a36","b":"#f6ead2","c":"#fffdf7","d":"#f4a7b9","e":"#d9c4a3","f":"#ffffff","g":"#b97a8c","h":"#e3d2b4","i":"#2a2430","j":"#3b2a22","k":"#5a3420","l":"#e8506c","m":"#d9483b","n":"#c96f6f","o":"#f2d16b"}];
const ALP_STK={"Ride":[["........................","........................","...aa..............aaa..","..abba............abbba.",".abcdba..........abdcbba",".abddba.........abdcdbba",".abddbbaaaaaaaaabddddbba",".abdddbbbbbbbbbbddddbbba",".abddddddddddddddddbbbba","..abbbbdddddddddbbbbbba.","..abbbbbeeeeeebbbbbbba..",".fggggggebbbbeggggggggf.",".fggggggebbbbeggggggggf.",".fhhhhhhebbbbehhhhhhhhf.",".fhhhhhhheeeehhhhhhhhhf.",".ijjjjjjjjjjjjjjjjjjjji.","..iiiiiiiiiiiiiiiiiiii..","........................","........................","........................","........................","........................","........................","........................"],{"a":"#4a3830","b":"#a06c48","c":"#dfa868","d":"#c99b5c","e":"#5a3420","f":"#6b4430","g":"#d9483b","h":"#c96f6f","i":"#8a5a36","j":"#ffd23f"}],"Nap":[["........................","........................","...................a....",".......aa.........aba...","......acba.......aadaa..",".....accba......abdcdba.","....accca........aadaa..","...acccca.........aba...","..accccca..........a....","..accccca...............","..accccca...............","..acccccca..............","..acccccba..............","..acccccbba.............","..acccccbbbaa.....a.....","..acccccbbbbbaaaaaba....","...accccbbbbbbbbbba.....","....accceeeeeeeeea......",".....acceeeeeeeea.......","......aceeeeeeea........",".......aaaaaaaa.........","........................","........................","........................"],{"a":"#8a5a36","b":"#f2d16b","c":"#fff1a8","d":"#ffd23f","e":"#dfa868"}],"Brush":[["........................","........................","........................",".........aaaaaaaa.......","......aaabbbbccccaaa....",".....accbbbbbccccccca...","....acccbbbbbcccccccca..","....acccccccccccccccca..","...adddddddddddddddddda.","...adddddddddddddddddda.","...adddddddddddddddddda.","...aeeeeeeeeeeeeeeeeeea.","....fgggggggggggggggggf.","....ehehehehehehehehehe.","....ehehehehehehehehehe.","....eieieieieieieieieie.","....eieieieieieieieieie.","....ejejejejejejejejeje.","....ejejejejejejejejeje.",".....e.e.e.e.e.e.e.e.e..","........................","........................","........................","........................"],{"a":"#4a3830","b":"#dfa868","c":"#c99b5c","d":"#a06c48","e":"#8a5a36","f":"#3b2a22","g":"#6b4430","h":"#fffdf7","i":"#f6ead2","j":"#d9c4a3"}],"Pet":[["........................","........................","........................","......aaaa....aaaa......","....aabbbbaaaabbbbaa....","...abbbbbbbbbbbbbbcca...","...abbbdbbbbbbbbcccca...","..abbbdbbbbbbbbcccccca..","..abbbebbbbbbbccccccca..","..abbbbbbbbbccccccccca..","..abbbbbbbbcccccccccca..","...abbbbbbcccccccccfa...","...abbbbccccccccccffa...","....aabccccccccccfaa....","......accccccccffa......","......acccccccfffa......",".......acccccfffa.......","........accffffa........",".........affffa.........","..........affa..........","...........aa...........","........................","........................","........................"],{"a":"#6b4430","b":"#e8506c","c":"#d9483b","d":"#ffffff","e":"#f4a7b9","f":"#c96f6f"}]};
/* the face on top of the portrait: eyes open / happy (^) / shut, the mouth open while chewing */
let alpFace={eyes:'',mouth:0};
function alpPortrait(mood,face){const c=document.createElement('canvas');c.width=ALP_PORT[0][0].length;c.height=ALP_PORT[0].length;alpPicDraw(c,mood,face);return c;}
function alpPicDraw(c,mood,face){const x=c.getContext('2d'),[rows,pal]=ALP_PORT,P=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1);};x.clearRect(0,0,c.width,c.height);
  rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(pal[ch])P(i,j,pal[ch]);}));
  face=face||{};const eyes=face.eyes||(mood==='sleepy'?'shut':'open'),ink='#2a2430',wool=pal[rows[12][10]],pink='#f4a7b9',brn='#6b4430';
  if(eyes!=='open'){for(let j=11;j<=13;j++)for(let i=11;i<=12;i++)P(i,j,wool);
    (eyes==='happy'?[[10,13],[11,12],[12,12],[13,13]]:[[10,13],[11,13],[12,13],[13,13]]).forEach(([i,j])=>P(i,j,ink));}
  if(face.mouth){[[3,18],[6,18],[4,18],[5,18]].forEach(([i,j])=>P(i,j,brn));[[4,19],[5,19]].forEach(([i,j])=>P(i,j,pink));}}
/* the action stickers (tools/alp_stickers.py), plain art with its own outline; Feed is the seed catalogue's own carrot */
function alpBtnArt(k){const [rows,pal]=k==='Feed'?VEG_STK.carrot:ALP_STK[k],c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;
  const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}}));
  c.style.width=c.width*2+'px';c.style.height=c.height*2+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* one calm colour per bar (Sisi, 15 Dec 2026: "simpler aber ästhetisch"): pink when low, butter in between, mint when fine */
const alpBarCol=n=>n<=2?'#f4a7b9':n<=4?'#ffd23f':'#8fd17c';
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
  if(k==='Feed'){const v=alpFood();if(!v||st.f>=6.99||alpBusy)return;const m=vgMine();m.b[v.k]--;if(!m.b[v.k])delete m.b[v.k];vgSave();
    alpFeedShow(v.k,()=>{const s2=alpMine();alpCommit(s2);s2.f=Math.min(7,s2.f+2);alpFilling=true;const wool=alpWool(s2);alpSave();alpPaint('Feed','',wool);if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');}});return;}
  else if(k==='Nap'){if(alpNapping(st))return;st.z=alpNow()+ALP_NAP;alp.tx=alp.x;alp.ty=alp.y;alp.moving=false;try{Sfx.yawn();}catch(e){}buzz('tap');}
  else if(k==='Brush'){alpBrushSet(!alpBrushOn);return;}
  else if(k==='Ride'){alpM.classList.remove('show');if(alpNapping(st)){st.z=0;}alpSave();goRide();return;}
  alpFilling=true;const wool=alpWool(st);alpSave();alpPaint(k,fx,wool);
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
alpM.innerHTML='<div class="alpp"><div class="alptop"><div class="alpwho"><div class="alptile"><div class="alppic"></div></div><b id="alpN"></b></div><div class="alpbars"></div></div><div class="alpbtns"></div></div>';
document.body.appendChild(alpM);
alpM.addEventListener('pointerdown',e=>{if(e.target===alpM)alpM.classList.remove('show');});
let alpTimer=null,alpPicMood='';
new MutationObserver(()=>{if(!alpM.classList.contains('show')&&alpTimer){clearInterval(alpTimer);alpTimer=null;}}).observe(alpM,{attributes:true,attributeFilter:['class']});
function openAlpCard(){alpPicMood='';alpShown={};alpFilling=false;alpBrushSet(false);alpM.classList.add('show');alpPaint();alpPats(true);if(!alpTimer)alpTimer=setInterval(()=>alpPaint(),1000);}
/* draw the card from the row; fx = what just happened (the portrait hops, the bar that grew blinks, the food or wool pops up) */
function alpPaint(fx,food,wool){if(!alpM.classList.contains('show'))return;const st=alpHere(),own=!visiting,nap=alpNapping(st);
  const nm=alpM.querySelector('#alpN');if(!nm.querySelector('input')){nm.textContent=alpName(st);nm.classList.toggle('own',own);}
  const mood=nap||alpSegs(st,'r')<=2?'sleepy':'ok',pic=alpM.querySelector('.alppic'),fk=mood+alpFace.eyes+alpFace.mouth;
  if(fk!==alpPicMood){alpPicMood=fk;let cv=pic.querySelector('canvas');if(!cv){cv=alpPortrait(mood,alpFace);pic.prepend(cv);}else alpPicDraw(cv,mood,alpFace);}
  alpWish(st,own,nap);
  if(fx){pic.classList.remove('hop');void pic.offsetWidth;pic.classList.add('hop');}
  if(wool){const st2=vegSticker('wool');st2.className='alpfly';st2.style.width=st2.width*3+'px';st2.style.marginLeft=-Math.round(st2.width*3/2)+'px';st2.style.height=st2.height*3+'px';pic.append(st2);setTimeout(()=>st2.remove(),1100);}
  const grew={Feed:'f',Brush:'c',Pet:'j'}[fx]||'';
  const bars=alpM.querySelector('.alpbars');if(!bars.children.length)ALP_NEEDS.forEach(([k,w])=>{const b=document.createElement('b');b.textContent=w;
    const s=document.createElement('span');s.className='alpseg';s.dataset.k=k;s.setAttribute('role','meter');s.setAttribute('aria-label',w);s.setAttribute('aria-valuemin','1');s.setAttribute('aria-valuemax','7');
    for(let i=0;i<7;i++)s.append(document.createElement('i'));bars.append(b,s);});
  bars.querySelectorAll('.alpseg').forEach(s=>{const k=s.dataset.k,n=alpSegs(st,k)+(fx==='Pet'&&k==='j'&&visiting?1:0),v=Math.min(7,n);s.setAttribute('aria-valuenow',String(v));
    alpWant[k]=v;if(!(k in alpShown)||v<alpShown[k]||!alpFilling)alpShown[k]=alpFilling&&k in alpShown?Math.min(alpShown[k],v):v;
    [...s.children].forEach((q,i)=>{q.style.background=i<alpShown[k]?alpBarCol(alpShown[k]):'';});});
  if(Object.keys(alpWant).some(k=>alpWant[k]>alpShown[k]))alpFillTick();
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
/* ================= making care fun (Sisi, 15 Dec 2026: "das füttern und pflegen spaßiger machen") =================
   Feed: the vegetable floats to its mouth and it chews three bites (crumbs fly), then happy eyes and hearts. Brush: the
   brush sticker follows your finger over its wool; rubbing back and forth makes tufts fly, every few strokes one more
   segment of Fluff. Tap it: it smiles, hops and hums (a little Fun, at most every 20 minutes). Bars fill one segment at a
   time with a rising bell. A small bubble in the picture shows what it wants most. */
let alpBusy=false,alpBrushOn=false,alpRub=0,alpRubN=0,alpLast=null,alpBrushIdle=null,alpShown={},alpWant={},alpFilling=false,alpFillT=null,alpPetAt=0;
const alpTile=()=>alpM.querySelector('.alptile');
function alpFaceSet(f,ms){alpFace=Object.assign({eyes:'',mouth:0},f);alpPaintFace();if(ms){clearTimeout(alpFaceSet.t);alpFaceSet.t=setTimeout(()=>{alpFace={eyes:'',mouth:0};alpPaintFace();},ms);}}
function alpPaintFace(){const cv=alpM.querySelector('.alppic canvas');if(!cv)return;const st=alpHere(),mood=alpNapping(st)||alpSegs(st,'r')<=2?'sleepy':'ok';alpPicDraw(cv,mood,alpFace);alpPicMood=mood+alpFace.eyes+alpFace.mouth;}
/* little pixel pictures that pop in the tile: heart, crumb, wool tuft, sparkle */
const ALP_POP={heart:['.rr.rr.','rRrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],tuft:['.ww.','wwww','wwwd','.dd.'],crumb:['oo','oO'],spark:['..y..','..y..','yyyyy','..y..','..y..']};
const ALP_POPC={r:'#e8506c',R:'#f4a7b9',w:'#fffdf7',d:'#d9c4a3',o:'#f2a03a',O:'#cf7652',y:'#ffd23f'};
function alpPop(kind,x,y,anim){const tile=alpTile();if(!tile)return;const art=ALP_POP[kind],c=alpStk(art[0].length,art.length,P=>art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_POPC[ch])P(i,j,1,1,ALP_POPC[ch]);})));
  c.className='alppop '+(anim||'up');c.style.width=c.width*3+'px';c.style.height=c.height*3+'px';c.style.left=Math.round(x)+'px';c.style.top=Math.round(y)+'px';
  c.style.setProperty('--dx',(Math.round(Math.random()*8-4)*3)+'px');tile.append(c);setTimeout(()=>c.remove(),1000);}
/* the bars: each segment lights up on its own, with a bell one step higher */
function alpFillTick(){if(alpFillT)return;alpFillT=setInterval(()=>{const k=Object.keys(alpWant).find(q=>alpWant[q]>alpShown[q]);
  if(!k){clearInterval(alpFillT);alpFillT=null;alpFilling=false;return;}alpShown[k]++;const s=alpM.querySelector('.alpseg[data-k='+k+']');
  if(s){const q=s.children[alpShown[k]-1];if(q){[...s.children].forEach((o,i)=>{o.style.background=i<alpShown[k]?alpBarCol(alpShown[k]):'';});q.classList.remove('new');void q.offsetWidth;q.classList.add('new');}}
  try{Sfx.ding(alpShown[k]);}catch(e){}},130);}
/* the vegetable as the game draws it in the beds (art pixels, so it matches the portrait's pixel size) */
function alpVegArt(k){const a=VEG_ART[k]||VEG_ART.carrot,[rows,pal]=a,c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}}));return c;}
/* Feed: float, three bites, happy */
function alpFeedShow(vk,done){const tile=alpTile();if(!tile){done();return;}alpBusy=true;alpBrushSet(false);
  const v=alpVegArt(vk);v.className='alpfood';v.style.width=v.width*3+'px';v.style.height=v.height*3+'px';tile.append(v);
  try{Sfx.pop?Sfx.pop():Sfx.plop();}catch(e){}let n=0;
  const step=()=>{if(!alpM.classList.contains('show')){v.remove();alpBusy=false;alpFace={eyes:'',mouth:0};done();return;}
    if(n>=6){v.remove();alpFaceSet({eyes:'happy'},1100);for(let i=0;i<3;i++)setTimeout(()=>alpPop('heart',30+Math.random()*50,30,'up'),i*160);
      try{Sfx.sit(.5);}catch(e){}buzz('double');alpBusy=false;done();return;}
    const open=n%2===0;alpFaceSet({eyes:n>3?'happy':'',mouth:open?1:0});
    if(!open){try{Sfx.bite();}catch(e){}buzz('tick');const b=(n+1)/2;v.style.clipPath='inset('+Math.round(b*30)+'% 0 0 0)';
      for(let i=0;i<2;i++)alpPop('crumb',14+Math.random()*12,62+Math.random()*6,'fall');}
    n++;setTimeout(step,n===1?380:170);};
  setTimeout(step,450);}
/* Brush: the brush follows your finger over the wool */
function alpBrushSet(on){alpBrushOn=!!on&&!visiting;const tile=alpTile();if(!tile)return;tile.classList.toggle('brushing',alpBrushOn);
  let b=tile.querySelector('.alpbrush');if(alpBrushOn&&!b){b=alpBtnArt('Brush');b.className='alpbrush';b.style.left='66px';b.style.top='58px';tile.append(b);}
  if(!alpBrushOn&&b)b.remove();const bt=alpM.querySelector('.alpbtns [data-k=Brush]');if(bt)bt.classList.toggle('on',alpBrushOn);
  clearTimeout(alpBrushIdle);if(alpBrushOn){alpLast=null;alpBrushIdle=setTimeout(()=>alpBrushSet(false),8000);}}
function alpRubAt(px,py){const b=alpTile().querySelector('.alpbrush');if(b){b.style.left=(Math.round((px-27)/3)*3)+'px';b.style.top=(Math.round((py-30)/3)*3)+'px';}
  if(alpLast){alpRub+=Math.hypot(px-alpLast[0],py-alpLast[1]);}alpLast=[px,py];
  clearTimeout(alpBrushIdle);alpBrushIdle=setTimeout(()=>alpBrushSet(false),8000);
  if(alpRub<70)return;alpRub=0;alpRubN++;try{Sfx.brush();}catch(e){}buzz('tick');alpFaceSet({eyes:'happy'},700);
  alpPop('tuft',px-6,py-8,'puff');if(alpRubN%2)alpPop('spark',px+6,py-14,'up');
  if(alpRubN%3===0){const st=alpMine();alpCommit(st);if(st.c<7){st.c=Math.min(7,st.c+1);alpFilling=true;const wool=alpWool(st);alpSave();alpPaint('Brush','',wool);if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');}}
    else{for(let i=0;i<3;i++)alpPop('spark',20+Math.random()*90,20+Math.random()*80,'up');}}}
/* Tap it: a smile, a hop, a hum (and a little Fun now and then) */
function alpPet(px,py){if(alpBusy)return;alpFaceSet({eyes:'happy'},900);const pic=alpM.querySelector('.alppic');pic.classList.remove('hop');void pic.offsetWidth;pic.classList.add('hop');
  alpPop('heart',px-10,py-20,'up');try{Sfx.sit(.5);}catch(e){}buzz('tap');
  if(visiting){if(alpCanPat())alpPat();return;}
  if(alpNow()-alpPetAt>1200e3){alpPetAt=alpNow();const st=alpMine();alpCommit(st);if(st.j<7){st.j=Math.min(7,st.j+1);alpFilling=true;const wool=alpWool(st);alpSave();alpPaint('Pet','',wool);}}}
{const tile=alpTile();let down=false;
  const at=e=>{const r=tile.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  tile.addEventListener('pointerdown',e=>{down=true;const [x,y]=at(e);if(alpBrushOn){alpLast=null;alpRubAt(x,y);}else alpPet(x,y);e.preventDefault();});
  tile.addEventListener('pointermove',e=>{if(!alpBrushOn)return;const [x,y]=at(e);if(down||e.pointerType==='mouse')alpRubAt(x,y);});
  addEventListener('pointerup',()=>{down=false;alpLast=null;});}
/* what it wants most, as a little bubble in the picture (the same bubble as in the garden) */
function alpWish(st,own,nap){const tile=alpTile();let w=tile.querySelector('.alpwish');const lo=nap?'z':own&&!alpBusy?alpLow(st):null;
  if(!lo){if(w)w.remove();return;}if(w&&w.dataset.k===lo)return;if(w)w.remove();
  const art=ALP_BUB[lo],c=alpStk(11,10,P=>{P(0,0,11,10,'#fffdf7');art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_BCOL[ch])P(2+i,2+j+(art.length<6?1:0),1,1,ALP_BCOL[ch]);}));});
  const t=document.createElement('canvas');t.width=c.width;t.height=c.height+2;const x=t.getContext('2d');x.drawImage(c,0,0);x.fillStyle='#2a2430';x.fillRect(5,c.height-1,3,2);x.fillRect(6,c.height+1,1,1);x.fillStyle='#fffdf7';x.fillRect(6,c.height-1,1,1);
  t.className='alpwish';t.dataset.k=lo;t.style.width=t.width*3+'px';t.style.height=t.height*3+'px';tile.append(t);}
/* tests: hold the alpaca still and get its body on screen; fill the crate; is someone riding */
window.__alpSpot=()=>{alp.next=alpNow()+1e9;alp.tx=alp.x;alp.ty=alp.y;alp.hx=alp.x;alp.hy=alp.y;return window.__garden(alp.x,alp.y-12);};
window.__alpCrate=o=>{const m=vgMine();m.b=Object.assign({},o);vgSave();alpPaint();return m.b;};
window.__alpRiding=()=>riding;
window.__alpRub=n=>{alpBrushSet(true);for(let i=0;i<n;i++){alpLast=[20,60];alpRubAt(100,60);}return alpRubN;};
