/* ================= rock, paper, scissors (Sisi, 26 Dec 2026: "Will andere zum Duell herausfordern", like in Panfu) =================
   Tap somebody in the garden, "Duel" stands beside Hug and Kiss. You walk over and a bubble over your head asks; the other one
   takes it (Play) or not (x). Then a card opens for both, laid out like the one in Sisi's pictures (27 Dec 2026), in our own art:
   prize, the two names, the time as a bar, your three hands on the left, the other one's hidden behind ? on the right, two
   pictures with the arms, three points each. Three points win. Everyone in the garden sees the hands in a bubble.
   Nothing is stored. It runs over presence `du`:
   [id, the other one's peer, 0 asks / 1 plays / 2 leaves, round, 1 = has chosen, my hand (-1 until the other one has chosen too),
   my hand of the round before]. So nobody's hand is on the way before both have chosen. */
const DU_N=['Rock','Paper','Scissors'],DU_ASK=20000,DU_SHAKE=1.5,DU_EVEN=2.9,DU_END=3.9,DU_FIN=6.5,DU_WIN=3,DU_TIME=12,DU_PRIZE=15,DU_PAID=3;   /* seconds; points to win, seconds to choose, coins, paid wins a day */
/* l light, s skin, d shade, k fold, c and C the cuff; the outline comes by itself */
const DU_ART=[
 ['.ll..ll..ll..l..','lsskssskssskss..','lsskssskssskss..','lsskssskssskss..','dskkdskkdskkss..','.kkkkkkkkkkkss..','lllllllssskssd..','lsssssssdkssd..','.ddddddkssssd...','..ssssssssdd....','...ccccccc......','...cCCCCCC......'],
 ['.....ll.........','..ll.ls.ll......','..ls.ls.ls.ll...','..ls.ls.ls.ls...','..ls.ls.ls.ls...','..lsklsklskls...','..lsssssssssd...','l.lssssssssd....','lskssssssssd....','.lsssssssskd....','..dsssssssdd....','....ccccccc.....','....cCCCCCC.....'],
 ['.ll......ll.....','.lss....lss.....','.lss....lsd.....','..lss..lss......','..lss..lsd......','...lsklss.......','...lssssskll....','..lsskssksss....','..lssksskssd....','..llllllkssd....','..dsssssskd.....','...ccccccc......','...cCCCCCC......']];
let du=null,duWatch={},duNow=[],duSkip='',duUp=0;   /* du: {id, p: the other one's peer, ph: ask|asked|play|bye, t, r, me, th, pv, show, seen} */
const duBeats=(a,b)=>(a-b+3)%3===1;
function duPaint(P,k,look,lost){const s=look&&look.skin||'#f7d3b5',pal=lost?{l:'#eef3f2',s:'#cfd6da',d:'#9f9ca2',k:'#9f9ca2',c:'#fffdf7',C:'#eef3f2'}
  :{l:shade(s,.16),s,d:shade(s,-.16),k:shade(s,-.42),c:'#fffdf7',C:'#cfd6da'};pxGrid(P,DU_ART[k],0,0,pal);}
const duCv={};
function duHand(k,look,lost,flip){const key=[k,look&&look.skin,lost?1:0,flip?1:0].join();if(duCv[key])return duCv[key];
  const c=document.createElement('canvas');c.width=16;c.height=15;const x=c.getContext('2d');if(flip){x.translate(16,0);x.scale(-1,1);}
  const m=DU_ART[k],on=(i,j)=>!!m[j]&&!!m[j][i]&&m[j][i]!=='.';x.fillStyle='#2a2430';
  for(let j=-1;j<=m.length;j++)for(let i=-1;i<15;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i+1,j+1,1,1);
  duPaint((a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,w,h);},k,look,lost);return duCv[key]=c;}

/* ---------- what goes to the others, what comes from them ---------- */
const duPeer=()=>du&&livePeers().find(p=>p.id===du.p&&p.scene==='garden');
const duHas2=T=>!!T&&(T[3]>du.r||T[3]===du.r&&T[4]===1);
function duSend(){if(!du||scene!=='garden'||du.ph==='asked')return undefined;
  return [du.id,du.p,du.ph==='ask'?0:du.ph==='play'?1:2,du.r,du.me>=0?1:0,du.me>=0&&du.both?du.me:-1,du.pv];}
function duRead(o,q){const a=q.du,I=(v,x,y)=>Number.isInteger(v)&&v>=x&&v<=y;
  o.du=q.s==='g'&&Array.isArray(a)&&a.length===7&&typeof a[0]==='string'&&/^[a-z0-9]{1,10}$/.test(a[0])&&typeof a[1]==='string'&&a[1].length<=80&&I(a[2],0,2)&&I(a[3],0,999)&&I(a[4],0,1)&&I(a[5],-1,2)&&I(a[6],-1,2)?a:null;}

/* ---------- the match ---------- */
const duNew=(id,p,ph)=>({id,p,ph,t:performance.now(),r:0,me:-1,th:-1,pv:-1,both:false,show:0,a:0,b:0,seen:performance.now()});
function duAsk(p){if(du&&du.ph==='asked'&&du.p===p){duPlay();return;}if(du&&du.ph!=='bye')return;
  du=duNew(Math.random().toString(36).slice(2,10),p,'ask');lastPres='';try{Sfx.bub(.5);buzz('tick');}catch(e){}}
function duPlay(){if(!du||du.ph!=='asked')return;du.ph='play';du.t=du.seen=performance.now();lastPres='';av.target=null;duTray();try{Sfx.pop();buzz('tap');}catch(e){}}
function duPick(k){if(!du||du.ph!=='play'||du.me>=0)return;du.me=k;lastPres='';duTray();try{Sfx.click();buzz('tap');}catch(e){}}
/* no, or gone: the other one is told for a moment */
function duBye(){if(!du)return;duSkip=du.id;if(du.ph!=='bye'){du.ph='bye';du.t=performance.now();lastPres='';}duTray();}
function duOver(){const won=duFin()&&du.a>du.b&&du.prize;if(du)duSkip=du.id;du=null;lastPres='';duTray();if(won){duPaid(1);earnCoins(DU_PRIZE,av.x,av.y-20);}}   /* the coins fly once the card is gone */
function duTick(L){const now=performance.now(),mine=myPeer();
  if(!du||du.ph==='bye'){
    const q=!SOLO&&L.find(p=>p.scene==='garden'&&p.du&&p.du[2]===0&&p.du[1]===mine&&p.du[0]!==duSkip);
    if(q&&!av.swim&&!drive){du=duNew(q.du[0],q.id,'asked');duTray();try{Sfx.bub(.6);buzz('double');}catch(e){}}
    else if(du&&now-du.t>3000){du=null;lastPres='';}
    return;}
  const q=L.find(p=>p.id===du.p&&p.scene==='garden'),T=q&&q.du&&q.du[0]===du.id?q.du:null;if(T)du.seen=now;
  if(du.show){duShowTick(now);return;}
  if(du.ph==='ask'){
    if(q&&q.du&&q.du[2]===0&&q.du[1]===mine){if(q.du[0]<du.id){du=duNew(q.du[0],q.id,'play');lastPres='';duTray();}return;}   /* both asked at once: the smaller id counts */
    if(T&&T[2]===1){du.ph='play';du.t=now;lastPres='';duTray();try{Sfx.pop();buzz('double');}catch(e){}}
    else if(!q||T&&T[2]===2||now-du.t>DU_ASK||Math.hypot(av.x-q.x,av.y-q.y)>90)duBye();
    return;}
  if(!q||T&&T[2]===2||now-du.seen>3000){duOver();return;}
  if(du.ph==='asked'){if(now-du.t>DU_ASK)duOver();return;}
  if(Math.hypot(av.x-q.x,av.y-q.y)>90||now-du.t>40000){duBye();return;}
  if(du.me<0&&now-du.t>DU_TIME*1000)duPick(Math.floor(Math.random()*3));   /* time is up: any hand */
  if(!T||T[2]!==1)return;
  if(du.me>=0&&!du.both&&duHas2(T)){du.both=true;lastPres='';}
  const th=T[3]===du.r?T[5]:T[3]===du.r+1?T[6]:-1;
  if(du.both&&th>=0){du.th=th;du.show=now;du.beat=0;du.done=false;duTray();}
}
const duFin=()=>!!du&&(du.a>=DU_WIN||du.b>=DU_WIN);
function duShowTick(now){const e=(now-du.show)/1000,b=Math.floor(e/(DU_SHAKE/3)),even=du.me===du.th;
  if(b<3&&b>=du.beat){du.beat=b+1;try{Sfx.tick();buzz('tick');}catch(x){}}
  if(e>=DU_SHAKE&&!du.done){du.done=true;const win=duBeats(du.me,du.th);if(win)du.a++;else if(!even)du.b++;
    try{if(even)Sfx.hop(.4);else if(win)Sfx.yay(duFin()?.8:.5);else Sfx.sit(.5);buzz(win?'win':'drop');}catch(x){}}
  if(duFin()){if(e>DU_FIN)duOver();}
  else if(e>(even?DU_EVEN:DU_END)){Object.assign(du,{r:du.r+1,pv:du.me,me:-1,th:-1,both:false,show:0,t:now,seen:now});lastPres='';duTray();}}
/* the prize: a few wins a day pay, like the other games */
function duPaid(add){const k='garden-duel-'+(myId||'me');let o=null;try{o=JSON.parse(localStorage.getItem(k));}catch(e){}const n=(o&&o.d===srvToday()?o.n|0:0)+(add||0);
  if(add)try{localStorage.setItem(k,JSON.stringify({d:srvToday(),n}));}catch(e){}return n;}

/* ---------- the paper at the bottom that asks ---------- */
const duM=document.createElement('div');duM.id='duM';duM.hidden=true;document.body.appendChild(duM);
function duX(to){const x=document.createElement('button');x.type='button';x.className='mx';x.textContent='×';x.setAttribute('aria-label','Close');x.addEventListener('click',e=>{e.stopPropagation();try{Sfx.click();}catch(z){}if(du&&du.show&&duFin())duOver();else duBye();});to.appendChild(x);}
function duTray(){const ask=!!du&&du.ph==='asked',play=!!du&&du.ph==='play';document.body.classList.toggle('dueling',ask||play);duCard(play);duM.textContent='';duM.hidden=!ask;if(!ask)return;
  const p=duPeer(),f=document.createElement('div'),i=document.createElement('img'),w=document.createElement('b');f.className='acell duwho';i.alt='';if(p)i.src=whHead(p.look,'');w.textContent=p?p.name:'Friend';f.append(i,w);
  const b=document.createElement('button'),bi=document.createElement('img'),bw=document.createElement('b');b.type='button';b.className='acell';b.setAttribute('aria-label','Play');bi.alt='';bi.src=hudSticker(P=>duPaint(P,2,me().look));bw.textContent='Play';b.append(bi,bw);b.addEventListener('click',e=>{e.stopPropagation();duPlay();});
  duM.append(f,b);duX(duM);}

/* ---------- the card: one canvas of DW x DH game pixels, words and buttons on top (CSS --q = one pixel) ---------- */
const DW=176,DH=154,DU_PX=[31,89],DU_PY=54,DU_PW=56,DU_PH=76,DU_CY=[65,92,119];   /* the two pictures, the round hands */
const DU_COL=[2,1,0];   /* from top to bottom: scissors, paper, rock */
const duW=document.createElement('div');duW.id='duW';duW.hidden=true;duW.innerHTML='<div class="dubox" role="dialog" aria-label="Rock Paper Scissors"><canvas width="'+DW+'" height="'+DH+'"></canvas><b class="duprize"></b><b class="duname l"></b><b class="duname r"></b><b class="dupts">Points</b></div>';document.body.appendChild(duW);
const duBox=duW.firstChild,duG=duBox.querySelector('canvas').getContext('2d');let duRival=null;
duX(duBox);
DU_COL.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.className='duh';b.dataset.k=k;b.setAttribute('aria-label',DU_N[k]);b.style.top='calc(var(--q)*'+(DU_CY[i]-13)+')';b.addEventListener('click',e=>{e.stopPropagation();duPick(k);});duBox.appendChild(b);});
function duFit(){const q=Math.max(1.5,Math.min(3,Math.floor(Math.min((innerWidth-8)/DW,(innerHeight-SAT-SAB-24)/(DH+6))*2)/2));duW.style.setProperty('--q',q+'px');}
addEventListener('resize',()=>{if(!duW.hidden)duFit();});
function duCard(on){if(!on){duW.hidden=true;duRival=null;return;}
  const p=duPeer();if(p)duRival={look:p.look,name:p.name};if(!duRival)duRival={look:me().look,name:'Friend'};
  if(duW.hidden){duFit();du.prize=duPaid()<DU_PAID;duW.hidden=false;}
  duBox.querySelector('.duname.l').textContent=(me().name||'Me').slice(0,14);duBox.querySelector('.duname.r').textContent=duRival.name;
  duBox.querySelectorAll('.duh').forEach(b=>{b.disabled=du.me>=0;b.setAttribute('aria-pressed',du.me===+b.dataset.k);});duDraw();}
addEventListener('keydown',e=>{if(!du||duM.hidden&&duW.hidden||document.querySelector('.modal.show')||/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||''))return;
  const k=+e.key-1;if(e.key==='Escape')(duBox.offsetParent?duBox:duM).querySelector('.mx').click();else if(du.ph==='asked'&&e.key==='Enter')duPlay();else if(du.ph==='play'&&k>=0&&k<3)duPick(DU_COL[k]);
  else if(du.ph!=='play'||!/^(Arrow| $|[wasd]$)/i.test(e.key))return;e.preventDefault();e.stopPropagation();},true);

/* a big hand that points inwards, built from round-ended strokes, each with a fold where it lies on the one before */
const duBigs={};
function duSleeve(l){return l.coat==='fur'?FUR.base:l.coat==='shrug'?SHRUG.c:l.bottom==='swim'||bareArms(l)?l.skin:l.bottom==='dress'?l.bottomColor:l.top;}
function duBig(k,look,flip,lost){const key=[k,look.skin,duSleeve(look),flip,lost].join();if(duBigs[key])return duBigs[key];
  const s=lost?mix(look.skin,'#b97a8c',.45):look.skin,sl=lost?mix(duSleeve(look),'#6b4430',.45):duSleeve(look),px=new Map(),c=document.createElement('canvas');c.width=DU_PW+8;c.height=DU_PH+8;const x=c.getContext('2d');
  const skin={l:shade(s,.16),s,d:shade(s,-.16),k:shade(s,-.42)},arm={l:shade(sl,.14),s:sl,d:shade(sl,-.18),k:shade(sl,-.42)},WX=17,WY=44;
  const cap=(x0,y0,x1,y1,r,edge,C)=>{C=C||skin;const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1,d=(a,b)=>{const t=clamp(((a-x0)*dx+(b-y0)*dy)/L,0,1);return Math.hypot(a-x0-t*dx,b-y0-t*dy);};
    for(let b=Math.floor(Math.min(y0,y1)-r-2);b<=Math.max(y0,y1)+r+2;b++)for(let a=Math.floor(Math.min(x0,x1)-r-2);a<=Math.max(x0,x1)+r+2;a++){const q=d(a,b),id=(b+99)*1000+a+99;
      if(q<=r)px.set(id,d(a,b+1.6)>r?C.d:d(a,b-1.6)>r?C.l:C.s);else if(edge&&q<=r+1&&px.has(id))px.set(id,C.k);}};
  /* the arm comes in from the side, a little from above */
  for(let i=0;i<8;i++){const t=i/7,u=(i+1)/7;cap(-26+26*t,-16+16*Math.sqrt(t),-26+26*Math.min(1,u),-16+16*Math.sqrt(Math.min(1,u)),5.6,0,arm);}
  if(k===0){cap(9,-1,14,0,8);cap(11,3,15,3,6);[[-6,19],[-1.5,21],[3,21],[7,18]].forEach(([b,a])=>cap(15,b,a,b,2.3,1));cap(8,-6,15,-7.5,2.4,1);}
  else if(k===1){cap(8,0,14,0,7);[[-5.5,-9,24],[-2,-3,28],[2,2.6,28],[5.5,8,25]].forEach(([a,b,z])=>cap(14,a,z,b,2.3,1));cap(8,-6,14,-13,2.3,1);cap(9,0,14,0,5);}
  else{cap(8,1,13,1,7);cap(13,-4,27,-9,2.3,1);cap(14,0,29,2,2.3,1);cap(13,4.6,18,5,2.3,1);cap(12,8,15,8.4,2,1);cap(8,1,15,4.4,2.3,1);}
  for(let b=-6;b<=7;b++)for(let a=-2;a<=2;a++)if(!((b===-6||b===7)&&(a===-2||a===2)))px.set((b+99)*1000+a+99,a>0?'#cfd6da':'#fffdf7');
  const at=(id,col)=>{const b=Math.floor(id/1000)-99+WY,a=id%1000-99+WX;x.fillStyle=col;x.fillRect(flip?DU_PW-1-a:a,b,1,1);};
  px.forEach((_,id)=>[1,-1,1000,-1000].forEach(d=>{if(!px.has(id+d))at(id+d,'#2a2430');}));px.forEach((col,id)=>at(id,col));return duBigs[key]=c;}
const DU_CUP=['.ggggggg.','gwyyyyydg','gwyyyyydg','.wyyyyyd.','..yyyyd..','...yyd...','....y....','...yyd...','..yyyyd..'];
function duDraw(){if(duW.hidden||!du)return;const x=duG,P=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);},O='#2a2430',now=performance.now(),e=du.show?(now-du.show)/1000:-1,open=e>=DU_SHAKE,even=du.me===du.th,win=open&&!even?(duBeats(du.me,du.th)?0:1):-1;
  const rr=(a,b,w,h,c)=>{P(a+2,b,w-4,h,c);P(a+1,b+1,w-2,h-2,c);P(a,b+2,w,h-4,c);},disc2=(cx,cy,r,c)=>{for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt((r+.4)*(r+.4)-j*j)-.5);P(cx-w,cy+j,2*w+1,1,c);}};
  x.clearRect(0,0,DW,DH);
  /* names and VS */
  rr(5,23,DW-10,18,O);rr(6,24,DW-12,16,'#f6ead2');P(8,38,DW-16,1,'#d9c4a3');disc2(88,32,11,O);disc2(88,32,10,'#ffd23f');disc2(88,32,8,'#fffdf7');
  ['O...O..OOO','O...O.O...','O...O..OO.','.O.O.....O','..O...OOO.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='O')P(83+i,30+j,1,1,O);}));
  /* the time */
  const T=DU_PX[1]+DU_PW-DU_PX[0],left=du.show?0:clamp(1-(now-du.t)/1000/DU_TIME,0,1);P(DU_PX[0],45,T,5,O);P(DU_PX[0]+1,46,T-2,3,'#f6ead2');if(du.me<0&&left>0)P(DU_PX[0]+1,46,Math.round((T-2)*left),3,left<.3?'#e8506c':'#7dc46c');
  /* the pictures */
  const q=duPeer(),ready=[du.me>=0,du.show?true:duHas2(q&&q.du&&q.du[0]===du.id?q.du:null)],look=[me().look,duRival.look],hand=[du.me,du.th];
  [0,1].forEach(i=>{const X0=DU_PX[i],Y=DU_PY,lost=win===1-i,won=win===i;
    const f=won?['#4f9e43','#8fd17c']:lost?['#d9483b','#e8506c']:ready[i]&&!open?['#4f9e43','#8fd17c']:['#7a90c2','#cfd6da'];
    rr(X0,Y,DU_PW,DU_PH,O);rr(X0+1,Y+1,DU_PW-2,DU_PH-2,f[0]);P(X0+2,Y+2,DU_PW-4,DU_PH-4,f[1]);P(X0+3,Y+3,DU_PW-6,DU_PH-6,O);
    x.save();x.beginPath();x.rect(X0+4,Y+4,DU_PW-8,DU_PH-8);x.clip();P(X0,Y,DU_PW,DU_PH,lost?'#eba3bb':'#9fc4ef');
    /* soft rays from the outer side */
    for(let j=0;j<DU_PH;j++)for(let r=0;r<3;r++){const w=Math.round(12-Math.pow((j-DU_PH/2)/15,2)),a=r*20-6;if(r%2===0&&w>-9)P(i?X0+DU_PW-a-w-6:X0+a+w-4,Y+j,10,1,lost?'#f4a7b9':'#a8e0da');}
    const beat=e>=0&&!open?Math.round(Math.abs(Math.sin(e/(DU_SHAKE/3)*Math.PI))*10):0,push=open?Math.round(3*Math.max(0,1-(e-DU_SHAKE)*5)):0;
    x.drawImage(duBig(open?hand[i]:0,look[i],i===1,lost),X0,Y-beat+(i?0:0)+push);
    if(won){const cx=X0+(i?17:DU_PW-17),cy=Y+16,up=Math.round(Math.max(0,1-(e-DU_SHAKE)*4)*-10);
      [[-10,-3],[-8,-9],[0,-11],[8,-9],[10,-3]].forEach(([a,b],n)=>{const z=Math.floor(e*4+n)%2;P(cx+a-1,cy+b+up,3,1,'#ffd23f');P(cx+a,cy+b-1+up,1,3,'#ffd23f');if(z)P(cx+a,cy+b+up,1,1,'#fffdf7');});
      const on=(a,b)=>DU_CUP[b]&&DU_CUP[b][a]&&DU_CUP[b][a]!=='.';for(let b=-1;b<10;b++)for(let a=-1;a<10;a++){const c=on(a,b)?{g:'#f2a03a',w:'#fffdf7',y:'#ffd23f',d:'#f2a03a'}[DU_CUP[b][a]]:on(a-1,b)||on(a+1,b)||on(a,b-1)||on(a,b+1)?O:null;if(c)P(cx-4+a,cy-4+b+up,1,1,c);}}
    x.restore();});
  /* the hands to choose from; the other one's stay hidden until both have chosen */
  DU_CY.forEach((cy,j)=>{const k=DU_COL[j];[0,1].forEach(i=>{const cx=i?DW-17:16,mine=!i,pick=mine?du.me===k:open&&du.th===k,dim=mine&&du.me>=0&&!pick;
      disc2(cx,cy,12,pick?'#1f5a2e':dim?'#9f9ca2':O);disc2(cx,cy,11,pick?'#7dc46c':dim?'#cfd6da':'#7a90c2');disc2(cx,cy,9,dim?'#eef3f2':'#9fc4ef');
      if(mine||pick)x.drawImage(duHand(k,look[i],dim,i===1),cx-8,cy-7);
      else['.OOO.','O...O','....O','...O.','..O..','.....','..O..'].forEach((r,b)=>[...r].forEach((c,a)=>{if(c==='O'){P(cx-4+a*2,cy-6+b*2,2,2,'#fffdf7');}}));});});
  /* the points: coins drop into three places */
  [du.a,du.b].forEach((n,i)=>{for(let c=0;c<DU_WIN;c++){const cx=i?DU_PX[1]+DU_PW-7-(DU_WIN-1-c)*15:DU_PX[0]+6+c*15,cy=141,on=c<n,fall=on&&c===n-1&&win===i?Math.round(Math.max(0,1-(e-DU_SHAKE-.2)*4)*-6):0;
    disc2(cx,cy,6,O);disc2(cx,cy,5,'#d9c4a3');if(on){disc2(cx,cy+fall,5,'#f2a03a');disc2(cx,cy+fall,4,'#ffd23f');P(cx-2,cy-2+fall,1,2,'#fffdf7');P(cx,cy-2+fall,1,5,'#f2a03a');}}});
  const fin=duFin()&&open,t=fin?(du.a>du.b?'You win!':duRival.name+' wins!'):du.prize?'Prize '+DU_PRIZE:'Rock Paper Scissors',pr=duBox.querySelector('.duprize');if(pr.textContent!==t)pr.textContent=t;}

/* ---------- the picture, the same on every screen ---------- */
/* once a frame, before the people are drawn: who duels here (null = me) */
function duScene(){const L=livePeers(),now=performance.now(),mine=myPeer(),out=[],seen={};duTick(L);
  const who=id=>{if(id===null)return {x:av.x,y:av.y,look:me().look,st:loveMe()};const p=L.find(q=>q.id===id);return p&&{x:p.x,y:p.y,look:p.look,st:lovePeer(id,L)};};
  const put=(a,b,o)=>{const A=who(a),B=b===undefined?null:who(b);if(!A)return;const D=Object.assign({a,b,A,B},o);
    D.on=!!B&&!!A.st&&!!B.st&&!A.st.mv&&!B.st.mv&&Math.hypot(A.x-B.x,A.y-B.y)<40;out.push(D);};
  if(du&&du.ph==='ask')put(null,undefined,{ask:true,to:du.p});
  else if(du&&du.ph==='play'){const q=duPeer();put(null,du.p,{ra:du.me>=0,rb:duHas2(q&&q.du&&q.du[0]===du.id?q.du:null),va:du.me,vb:du.th,e:du.show?(now-du.show)/1000:-1});}
  L.forEach(p=>{const T=p.du;if(p.scene!=='garden'||!T||T[2]===2)return;
    if(T[2]===0){put(p.id,undefined,{ask:true,to:T[1]});return;}
    if(T[1]===mine)return;const q=L.find(z=>z.id===T[1]),U=q&&q.du;if(!U||U[0]!==T[0]||U[2]!==1||p.id>q.id)return;   /* two others: watch */
    seen[T[0]]=1;const W=duWatch[T[0]]||(duWatch[T[0]]={r:-1,t:0}),r=Math.min(T[3],U[3]),v=z=>z[3]===r?z[5]:z[3]===r+1?z[6]:-1,a=v(T),b=v(U);
    if(a>=0&&b>=0&&W.r!==r)Object.assign(W,{r,t:now,a,b});
    const e=(now-W.t)/1000,sh=W.r>=0&&e<(W.a===W.b?DU_EVEN:DU_END);
    put(p.id,q.id,sh?{ra:true,rb:true,va:W.a,vb:W.b,e}:{ra:T[4]===1,rb:U[4]===1,va:-1,vb:-1,e:-1});});
  for(const k in duWatch)if(!seen[k]&&now-duWatch[k].t>9000)delete duWatch[k];
  duNow=out;duDraw();
  /* the picture slides up when the paper would lie over the two of you (12-chatview.js) */
  duUp=0;if(!duM.hidden)duUp=Math.max(0,Math.round(scrXY('garden',av.x,av.y)[1]+14-duM.getBoundingClientRect().top));}
const duIn=id=>duNow.some(D=>D.on&&(D.a===id||D.b===id)),duTag=id=>duNow.some(D=>D.a===id||D.b===id||D.to===id);
const duItems=()=>duNow.filter(D=>D.on).map(D=>({y:Math.max(D.A.y,D.B.y),d:()=>duPeople(D)}));
const duSpot=D=>{const l=D.A.x<=D.B.x,m=(D.A.x+D.B.x)/2,g=Math.max(11,Math.abs(D.A.x-D.B.x)/2);return {l,m:Math.round(m),ax:Math.round(m+(l?-g:g)),bx:Math.round(m+(l?g:-g))};};
function duPeople(D){const s=duSpot(D),e=D.e,shake=e>=0&&e<DU_SHAKE,end=e>=DU_SHAKE+.25&&D.va!==D.vb,wa=end&&duBeats(D.va,D.vb),wb=end&&!wa;
  [[D.A,s.ax,s.l?1:-1,wa,wb],[D.B,s.bx,s.l?-1:1,wb,wa]].forEach(([p,x,dir,win,lost])=>{const y=Math.round(p.y),hop=win&&e<3.4?Math.round(Math.abs(Math.sin((e-DU_SHAKE)*7))*4):0;loveShade(x,y);
    drawAvatar(X,x,y-hop,p.st.look,{side:true,dir,shadow:false,hold:shake&&e%.5<.25,happy:win,blink:lost});});}
/* a bubble with stepped corners; it points down to x1 and x2 */
function duPaper(x,y,w,h,pts){const O='#2a2430',C='#fffdf7';R(x+3,y,w-6,h,O);R(x+1,y+1,w-2,h-2,O);R(x,y+3,w,h-6,O);pts.forEach(p=>{R(p-3,y+h,7,1,O);R(p-2,y+h+1,5,1,O);R(p-1,y+h+2,3,1,O);R(p,y+h+3,1,1,O);});
  R(x+3,y+1,w-6,h-2,C);R(x+2,y+2,w-4,h-4,C);R(x+1,y+3,w-2,h-6,C);pts.forEach(p=>{R(p-2,y+h-1,5,1,C);R(p-1,y+h,3,1,C);R(p,y+h+1,1,2,C);});}
function duBubbles(t){duNow.forEach(D=>{
  if(D.ask){const x=Math.round(D.A.x),y=Math.round(D.A.y)-54-loveTall(D.A.look);duPaper(x-12,y,24,21,[x]);X.drawImage(duHand(Math.floor(t/.7)%3,D.A.look),x-8,y+3);return;}
  if(!D.B||D.a===null)return;   /* your own duel is on the card */
  const s=duSpot(D),e=D.e,L=s.l?[D.A,D.ra,D.va]:[D.B,D.rb,D.vb],Q=s.l?[D.B,D.rb,D.vb]:[D.A,D.ra,D.va],tall=Math.max(loveTall(D.A.look),loveTall(D.B.look));
  const y=Math.round(Math.min(D.A.y,D.B.y))-57-tall,open=e>=DU_SHAKE,win=open&&L[2]!==Q[2]?(duBeats(L[2],Q[2])?0:1):-1;
  duPaper(s.m-22,y,44,24,[Math.min(s.ax,s.bx),Math.max(s.ax,s.bx)].map(v=>clamp(v,s.m-15,s.m+15)));
  [L,Q].forEach(([p,ready,v],i)=>{const x=s.m+(i?3:-19),yy=y+5;
    if(e<0&&!ready){const n=Math.floor(t*3)%4;for(let k=0;k<3;k++)R(x+3+k*4,yy+(k===n?6:7),2,2,'#9f9ca2');return;}
    const bob=e>=0&&!open?-Math.round(Math.abs(Math.sin(e/(DU_SHAKE/3)*Math.PI))*4):0,hit=win===i&&e<DU_SHAKE+.7&&e>DU_SHAKE+.35?(i?-3:3):0,lost=win>=0&&win!==i&&e>DU_SHAKE+.45;
    X.drawImage(duHand(open?v:0,p.look,lost,i===1),x+hit,yy+bob+(lost?1:0));});});}
window.__duel=()=>({me:du&&{ph:du.ph,r:du.r,a:du.a,b:du.b,me:du.me,th:du.th,show:du.show?(performance.now()-du.show)/1000:0},n:duNow.map(D=>({ask:!!D.ask,on:D.on,va:D.va,vb:D.vb,e:D.e}))});   // tests
window.__duelPeer=()=>{const p=duPeer();return p&&p.du;};
window.__duelAsk=()=>{const p=livePeers()[0];if(p)goAct('duel',p.id);return !!p;};
