/* ================= rock, paper, scissors (Sisi, 26 Dec 2026: "Will andere zum Duell herausfordern", like in Panfu) =================
   Tap somebody in the garden, "Duel" stands beside Hug and Kiss. You walk over and a bubble over your head asks; the other one
   takes it (Play) or not (x). Then both choose, the hands shake three times and open. Even = once more, else that was it.
   Nothing is stored, no coins. Everyone in the garden sees it. It runs over presence `du`:
   [id, the other one's peer, 0 asks / 1 plays / 2 leaves, round, 1 = has chosen, my hand (-1 until the other one has chosen too),
   my hand of the round before]. So nobody's hand is on the way before both have chosen. */
const DU_N=['Rock','Paper','Scissors'],DU_ASK=20000,DU_SHAKE=1.5,DU_EVEN=2.7,DU_END=4.2;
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
const duNew=(id,p,ph)=>({id,p,ph,t:performance.now(),r:0,me:-1,th:-1,pv:-1,both:false,show:0,seen:performance.now()});
function duAsk(p){if(du&&du.ph==='asked'&&du.p===p){duPlay();return;}if(du&&du.ph!=='bye')return;
  du=duNew(Math.random().toString(36).slice(2,10),p,'ask');lastPres='';try{Sfx.bub(.5);buzz('tick');}catch(e){}}
function duPlay(){if(!du||du.ph!=='asked')return;du.ph='play';du.t=du.seen=performance.now();lastPres='';duTray();try{Sfx.pop();buzz('tap');}catch(e){}}
function duPick(k){if(!du||du.ph!=='play'||du.me>=0)return;du.me=k;lastPres='';duTray();try{Sfx.click();buzz('tap');}catch(e){}}
/* no, or gone: the other one is told for a moment */
function duBye(){if(!du)return;duSkip=du.id;if(du.ph!=='bye'){du.ph='bye';du.t=performance.now();lastPres='';}duTray();}
function duOver(){if(du)duSkip=du.id;du=null;lastPres='';duTray();}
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
  if(Math.hypot(av.x-q.x,av.y-q.y)>90||now-du.t>60000){duBye();return;}
  if(!T||T[2]!==1)return;
  if(du.me>=0&&!du.both&&duHas2(T)){du.both=true;lastPres='';}
  const th=T[3]===du.r?T[5]:T[3]===du.r+1?T[6]:-1;
  if(du.both&&th>=0){du.th=th;du.show=now;du.beat=0;du.done=false;duTray();}
}
function duShowTick(now){const e=(now-du.show)/1000,b=Math.floor(e/(DU_SHAKE/3));
  if(b<3&&b>=du.beat){du.beat=b+1;try{Sfx.tick();buzz('tick');}catch(x){}}
  if(e>=DU_SHAKE&&!du.done){du.done=true;const win=duBeats(du.me,du.th);try{if(du.me===du.th)Sfx.hop(.4);else if(win)Sfx.yay(.6);else Sfx.sit(.5);buzz(win?'win':'drop');}catch(x){}}
  if(du.me===du.th){if(e>DU_EVEN){Object.assign(du,{r:du.r+1,pv:du.me,me:-1,th:-1,both:false,show:0,t:now,seen:now});lastPres='';duTray();}}
  else if(e>DU_END)duOver();}

/* ---------- the paper at the bottom: a question, or the three hands ---------- */
const duM=document.createElement('div');duM.id='duM';duM.hidden=true;document.body.appendChild(duM);
function duBtn(name,img,fn){const b=document.createElement('button'),i=document.createElement('img'),w=document.createElement('b');b.type='button';b.className='acell';b.setAttribute('aria-label',name);
  i.alt='';i.src=img;w.textContent=name;b.append(i,w);b.addEventListener('click',e=>{e.stopPropagation();fn();});duM.appendChild(b);return b;}
function duTray(){const on=!!du&&!du.show&&(du.ph==='asked'||du.ph==='play'),look=me().look;duM.textContent='';duM.hidden=!on;document.body.classList.toggle('dueling',on);if(!on)return;
  duM.dataset.k=du.ph;
  if(du.ph==='asked'){const p=duPeer(),f=document.createElement('div'),i=document.createElement('img'),w=document.createElement('b');f.className='acell duwho';i.alt='';if(p)i.src=whHead(p.look,'');w.textContent=p?p.name:'Friend';f.append(i,w);duM.appendChild(f);
    duBtn('Play',hudSticker(P=>duPaint(P,2,look)),duPlay);}
  else DU_N.forEach((n,k)=>{const b=duBtn(n,hudSticker(P=>duPaint(P,k,look)),()=>duPick(k));if(du.me>=0){b.disabled=true;b.classList.toggle('on',du.me===k);}});
  const x=document.createElement('button');x.type='button';x.className='mx';x.textContent='×';x.setAttribute('aria-label','Close');x.addEventListener('click',e=>{e.stopPropagation();try{Sfx.click();}catch(z){}duBye();});duM.appendChild(x);}
addEventListener('keydown',e=>{if(duM.hidden||document.querySelector('.modal.show')||/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||''))return;
  const k=+e.key-1;if(e.key==='Escape')duBye();else if(du.ph==='asked'&&e.key==='Enter')duPlay();else if(du.ph==='play'&&k>=0&&k<3)duPick(k);else return;e.preventDefault();e.stopPropagation();},true);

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
  duNow=out;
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
  if(!D.B)return;const s=duSpot(D),e=D.e,L=s.l?[D.A,D.ra,D.va]:[D.B,D.rb,D.vb],Q=s.l?[D.B,D.rb,D.vb]:[D.A,D.ra,D.va],tall=Math.max(loveTall(D.A.look),loveTall(D.B.look));
  const y=Math.round(Math.min(D.A.y,D.B.y))-57-tall,open=e>=DU_SHAKE,win=open&&L[2]!==Q[2]?(duBeats(L[2],Q[2])?0:1):-1;
  duPaper(s.m-22,y,44,24,[Math.min(s.ax,s.bx),Math.max(s.ax,s.bx)].map(v=>clamp(v,s.m-15,s.m+15)));
  [L,Q].forEach(([p,ready,v],i)=>{const x=s.m+(i?3:-19),yy=y+5;
    if(e<0&&!ready){const n=Math.floor(t*3)%4;for(let k=0;k<3;k++)R(x+3+k*4,yy+(k===n?6:7),2,2,'#9f9ca2');return;}
    const bob=e>=0&&!open?-Math.round(Math.abs(Math.sin(e/(DU_SHAKE/3)*Math.PI))*4):0,hit=win===i&&e<DU_SHAKE+.7&&e>DU_SHAKE+.35?(i?-3:3):0,lost=win>=0&&win!==i&&e>DU_SHAKE+.45;
    X.drawImage(duHand(open?v:0,p.look,lost,i===1),x+hit,yy+bob+(lost?1:0));});});}
window.__duel=()=>({me:du&&{ph:du.ph,r:du.r,me:du.me,th:du.th,show:du.show?(performance.now()-du.show)/1000:0},n:duNow.map(D=>({ask:!!D.ask,on:D.on,va:D.va,vb:D.vb,e:D.e}))});   // tests
window.__duelAsk=()=>{const p=livePeers()[0];if(p)goAct('duel',p.id);return !!p;};
