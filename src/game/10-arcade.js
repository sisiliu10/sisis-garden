/* ================= Arcade: score games with friends-only leaderboards ================= */
// Each cabinet keeps your best score in gardens/<you>/x/arcade (friends can read it).
// While you play, your score goes out live, so friends see you at the same cabinet and can race you.
// Coins per round, at most ARC_DAY_MAX a day from the arcade.
const ARC_DAY_MAX=30;
const ARC={bee:{n:'Bee Flight',s:'Fly through the flowers'},rain:{n:'Rain Catch',s:'Catch every drop'},quiz:{n:'Quiz Show'},hang:{n:'Hangman'}};
const ARC_W=160,ARC_H=120;
const arcM=document.getElementById('arcM'),arcCv=document.getElementById('arcCv'),arcX=arcCv.getContext('2d');
// the game thinks in 160x120 pixels and is drawn straight at the screen's own resolution: every game pixel is exactly
// k x k screen pixels (k as big as the window allows), so pixels and the lettering are sharp on every screen
let ARC_K=4;arcCv.width=ARC_W*ARC_K;arcCv.height=ARC_H*ARC_K;arcX.setTransform(ARC_K,0,0,ARC_K,0,0);arcX.imageSmoothingEnabled=false;
function arcFit(){
  const box=arcCv.parentElement,cs=getComputedStyle(box),avail=box.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-6;if(avail<60)return;
  const dpr=devicePixelRatio||1,k=Math.max(1,Math.floor(avail*dpr/ARC_W+.001));
  if(arcCv.width!==ARC_W*k){ARC_K=k;arcCv.width=ARC_W*k;arcCv.height=ARC_H*k;}
  arcCv.style.width=(ARC_W*k/dpr+6)+'px';arcCv.style.height=(ARC_H*k/dpr+6)+'px';arcCv.style.aspectRatio='auto';arcCv.style.marginLeft=arcCv.style.marginRight='auto';
  arcX.setTransform(k,0,0,k,0,0);arcX.imageSmoothingEnabled=false;
}
addEventListener('resize',()=>{if(arcM.classList.contains('show')){arcFit();if(arcK)arcDraw();}});
const arcSub=document.getElementById('arcSub'),arcTitle=document.getElementById('arcT'),arcLive=document.getElementById('arcLive'),arcBoard=document.getElementById('arcBoard'),arcGo=document.getElementById('arcGo'),arcMsg=document.getElementById('arcMsg');
arcX.imageSmoothingEnabled=false;

/* ---------- my bests ---------- */
function cleanArc(o){const best={},at={};o=o&&typeof o==='object'?o:{};
  for(const k in (o.best||{})){const v=+o.best[k];if(/^[a-z]{2,8}$/.test(k)&&Number.isFinite(v)&&v>0)best[k]=Math.min(99999,Math.floor(v));}
  for(const k in (o.at||{})){const v=+o.at[k];if(best[k]&&Number.isFinite(v)&&v>0)at[k]=Math.floor(v);}
  return {best,at};}
let arcMine=null;
function arcKey(){return 'garden-arcade-'+(myId||'me');}
function arcMe(){
  if(arcMine)return arcMine;
  try{arcMine=cleanArc(JSON.parse(localStorage.getItem(arcKey())));}catch(e){arcMine=cleanArc(null);}
  if(window.__arcade&&myId)window.__arcade.load().then(d=>{if(!d)return;const s=cleanArc(d);let more=false;
    for(const k in s.best){if((arcMine.best[k]||0)<s.best[k]){arcMine.best[k]=s.best[k];arcMine.at[k]=s.at[k]||0;}}
    for(const k in arcMine.best)if((s.best[k]||0)<arcMine.best[k])more=true;
    try{localStorage.setItem(arcKey(),JSON.stringify(arcMine));}catch(e){}if(more)window.__arcade.save(arcMine);}).catch(()=>{});
  return arcMine;
}
function arcBest(k){return arcMe().best[k]||0;}
// a finished round: returns true for a new personal best
function arcRecord(k,score){
  score=Math.floor(score||0);if(score<=0)return false;const m=arcMe();
  if(score<=(m.best[k]||0))return false;
  m.best[k]=score;m.at[k]=Date.now();
  try{localStorage.setItem(arcKey(),JSON.stringify(m));}catch(e){}
  if(window.__arcade&&myId)window.__arcade.save(m);
  return true;
}

/* ---------- friends ---------- */
function arcFriends(){return (gardensList||[]).filter(gd=>gd.id!==myId&&isFriend(gd));}
let arcFB={},arcFBat=0;
async function arcLoadFriends(force){
  if(!window.__arcade)return arcFB;
  if(!force&&Date.now()-arcFBat<60000)return arcFB;arcFBat=Date.now();
  const fs=arcFriends();const out={};
  await Promise.all(fs.map(gd=>window.__arcade.load(gd.id).then(d=>{if(d)out[gd.id]=cleanArc(d);}).catch(()=>{})));
  arcFB=out;return out;
}
function arcName(id){const gd=(gardensList||[]).find(x=>x.id===id);return (gd&&str(gd.data.name,14))||'Friend';}
// friends playing a cabinet right now, anywhere in the game
function arcLivePeers(k){
  if(!room)return [];let ps=[];try{ps=room.peers();}catch(e){return [];}
  const fr=new Set(arcFriends().map(g=>g.id));
  return ps.filter(p=>!p.isMe&&p.presence&&p.presence.arc&&p.presence.arc.g===k&&fr.has(p.presence.u))
    .map(p=>({n:str(p.presence.arc.n,14)||arcName(p.presence.u),s:Math.max(0,Math.floor(num(p.presence.arc.s,0))),over:!!p.presence.arc.o}));
}
function arcLiveLabel(k){const L=arcLivePeers(k);return L.length?(L.length===1?L[0].n+' is playing':L.length+' friends are playing'):'';}
// "André hat deinen Rekord in Bienenflug geknackt": once per new record
async function arcNotify(){
  if(!myId||!window.__arcade)return;
  const fb=await arcLoadFriends(true);let seen={};try{seen=JSON.parse(localStorage.getItem('garden-arc-seen-'+myId)||'{}')||{};}catch(e){}
  const msgs=[];
  for(const id in fb)for(const k in fb[id].best){const mine=arcBest(k),theirs=fb[id].best[k],t=fb[id].at[k]||0,key=id+'|'+k;
    if(mine>0&&theirs>mine&&t>(seen[key]||0)){msgs.push(arcName(id)+' beat your record in '+(ARC[k]?ARC[k].n:k)+': '+theirs);}
    if(t)seen[key]=Math.max(seen[key]||0,t);}
  try{localStorage.setItem('garden-arc-seen-'+myId,JSON.stringify(seen));}catch(e){}
  if(msgs.length)toast(msgs[0]+(msgs.length>1?' (and '+(msgs.length-1)+' more)':''),5000);
}
setTimeout(()=>arcNotify().catch(()=>{}),9000);
setInterval(()=>{if(!document.hidden)arcNotify().catch(()=>{});},300000);

/* ---------- coins with a daily cap ---------- */
function arcCoins(score){
  const n=Math.min(6,Math.floor(score/4));if(n<=0)return 0;
  const d=today();let c={d:'',n:0};try{c=JSON.parse(localStorage.getItem('garden-arc-coins-'+myId))||c;}catch(e){}
  if(c.d!==d)c={d,n:0};const give=Math.max(0,Math.min(n,ARC_DAY_MAX-c.n));if(!give)return 0;
  c.n+=give;try{localStorage.setItem('garden-arc-coins-'+myId,JSON.stringify(c));}catch(e){}
  if(typeof earnCoins==='function')earnCoins(give);return give;
}

/* ---------- the cabinet window ---------- */
let arcK=null,arcG=null,arcState='idle',arcScore=0,arcLast=0,arcPresT=0;
function arcPres(over){if(!room)return;const now=performance.now();if(!over&&now-arcPresT<400)return;arcPresT=now;
  const a=arcK&&arcState!=='idle'?{g:arcK,s:arcScore,n:str(me().name||'',14),o:over?1:0}:null;try{const pr=room.presence({arc:a});if(pr&&pr.catch)pr.catch(()=>{});}catch(e){}}
function openArcade(k){
  arcK=k;arcG=ARC_GAMES[k];arcState='idle';arcScore=0;arcTitle.textContent=ARC[k].n;arcMsg.textContent='';
  arcGo.textContent='Start';arcGo.hidden=false;arcM.classList.add('show');arcFit();arcG.reset();
  arcSub.textContent=arcG.sub||'Leaderboard among friends';arcBoard.dataset.k='';arcBoard.className='arcboard';if(arcG.opened)arcG.opened();   // a game may bring its own list and button
  arcDraw();arcBoardPaint();
  arcLoadFriends().then(arcBoardPaint);setTimeout(()=>arcGo.focus(),30);
}
function arcClose(){arcM.classList.remove('show');arcState='idle';arcPres(true);arcK=null;}
function arcStart(){if(arcState==='over'&&!arcStart.ok){adBreak(()=>{arcStart.ok=1;arcStart();});return;}arcStart.ok=0;
  if(arcG.pay&&!arcG.pay())return;   // a game that costs coins takes them here
  Sfx.click();arcG.reset();arcScore=0;arcState='play';arcGo.hidden=true;arcMsg.textContent='';arcLast=performance.now();arcCv.focus();}
function arcOver(){
  if(arcG.finish){arcState='over';arcPres(true);arcG.finish();arcGo.hidden=false;arcBoardPaint();setTimeout(()=>arcGo.focus(),50);return;}   // a puzzle with its own result
  arcState='over';arcPres(true);try{if(!arcG.quiet)Sfx.splash&&Sfx.splash();}catch(e){}
  const rec=arcRecord(arcK,arcScore),c=arcCoins(arcScore);
  arcMsg.textContent=(rec?'New record: '+arcScore+'!':'Score: '+arcScore)+(c?'  +'+c+' coins':'');
  arcGo.textContent='Again';arcGo.hidden=false;arcBoardPaint();setTimeout(()=>arcGo.focus(),50);
}
function arcBoardPaint(){
  if(!arcK)return;if(arcG&&arcG.board){arcG.board();return;}const L=[{n:'You',s:arcBest(arcK),me:true}];
  for(const id in arcFB){const s=arcFB[id].best[arcK];if(s)L.push({n:arcName(id),s});}
  L.sort((a,b)=>b.s-a.s);arcBoard.innerHTML='';
  const live=arcLivePeers(arcK);
  live.forEach(p=>{const li=pgEl('li','live');li.appendChild(pgEl('span','',p.n+(p.over?' (done)':' playing')));li.appendChild(pgEl('b','',String(p.s)));arcBoard.appendChild(li);});
  L.slice(0,8).forEach((r,i)=>{const li=pgEl('li',r.me?'me':'');li.appendChild(pgEl('span','',(i+1)+'. '+r.n));li.appendChild(pgEl('b','',r.s?String(r.s):'–'));arcBoard.appendChild(li);});
  if(L.length===1&&!live.length&&!SOLO)arcBoard.appendChild(pgEl('li','hint','No friends here yet. Their records show up once they play.'));
  arcLive.textContent=live.length?'Live: '+live.map(p=>p.n+' '+p.s).join(', '):'';
}
setInterval(()=>{if(arcM.classList.contains('show'))arcBoardPaint();},1000);

/* ---------- input ---------- */
// arcHold: pressed right now (mouse, finger or space), for games where you hold instead of tap
let arcPtr=null,arcHold=false;
function arcXY(e){const r=arcCv.getBoundingClientRect(),cl=arcCv.clientLeft||0,k=(r.width-2*cl)/ARC_W||1;return [(e.clientX-r.left-cl)/k,(e.clientY-r.top-cl)/k];}
// a tap starts a round, except in games that cost coins: those start with their button only
arcCv.addEventListener('pointerdown',e=>{e.preventDefault();arcHold=true;const [x,y]=arcXY(e);arcPtr=x;
  if(arcState!=='play'){if((arcState==='idle'||arcState==='over')&&!arcG.pay)arcStart();return;}arcG.tap&&arcG.tap(x,y);});
['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,()=>{arcHold=false;if(arcG&&arcG.up&&arcState==='play')arcG.up();}));addEventListener('blur',()=>{arcHold=false;});
arcCv.addEventListener('contextmenu',e=>e.preventDefault());
arcCv.addEventListener('pointermove',e=>{if(arcState!=='play')return;const [x,y]=arcXY(e);arcPtr=x;arcG.aim&&arcG.aim(x);arcG.move&&arcG.move(x,y);});
const arcKeys={};
addEventListener('keydown',e=>{if(!arcM.classList.contains('show'))return;
  if(e.key==='Escape'){arcClose();return;}
  if(arcState==='play'&&arcG&&arcG.key&&arcG.key(e)){e.preventDefault();return;}   // a game with its own keys (arrows, undo)
  if(e.key===' '||e.key==='ArrowUp'||e.key==='w'){e.preventDefault();arcHold=true;if(e.repeat&&arcG&&arcG.ownHud)return;if(arcState==='play')arcG.tap&&arcG.tap();else if(document.activeElement!==arcGo)arcStart();}
  arcKeys[e.key]=true;});
addEventListener('keyup',e=>{arcKeys[e.key]=false;if(e.key===' '||e.key==='ArrowUp'||e.key==='w')arcHold=false;});
arcGo.onclick=()=>arcStart();
document.getElementById('arcX').onclick=()=>arcClose();
arcM.addEventListener('click',e=>{if(e.target===arcM)arcClose();});

/* ---------- drawing helpers ---------- */
const AR=(x,y,w,h,c)=>{arcX.fillStyle=c;arcX.fillRect(Math.round(x),Math.round(y),w,h);};
function arcText(s,x,y,c,big){arcX.fillStyle=c;arcX.font=(big?'16px':'8px')+' Silkscreen, monospace';arcX.textAlign='center';arcX.fillText(s,x,y);}
let arcSeed=1;const arcRnd=()=>{arcSeed=arcSeed*16807%2147483647;return arcSeed/2147483647;};

/* ---------- Bienenflug: tap to rise, slip between the stems ---------- */
const BEE={
  reset(){this.y=56;this.vy=0;this.t=0;this.cols=[];this.next=40;this.speed=42;this.wing=0;arcSeed=(Date.now()%9999)+1;},
  tap(){this.vy=-78;this.wing=0.12;try{Sfx.click();}catch(e){}},
  step(dt){
    this.t+=dt;this.speed=42+Math.min(40,this.t*1.4);this.vy+=230*dt;this.y+=this.vy*dt;this.wing=Math.max(0,this.wing-dt);
    this.next-=this.speed*dt;if(this.next<=0){const gap=Math.max(34,46-this.t*0.4);this.cols.push({x:ARC_W+6,g:22+arcRnd()*(ARC_H-36-gap-22),h:gap,done:false,c:Math.floor(arcRnd()*4)});this.next=62+arcRnd()*16;}
    this.cols.forEach(c=>{c.x-=this.speed*dt;if(!c.done&&c.x+8<40){c.done=true;arcScore++;try{Sfx.coin(false);}catch(e){}}});
    this.cols=this.cols.filter(c=>c.x>-14);
    if(this.y<2||this.y>ARC_H-16)return false;
    for(const c of this.cols){if(c.x<46&&c.x+8>36&&(this.y-3<c.g||this.y+3>c.g+c.h))return false;}
    return true;
  },
  draw(){
    const sky=arcX.createLinearGradient(0,0,0,ARC_H);sky.addColorStop(0,'#7cc7ef');sky.addColorStop(1,'#cdeefc');arcX.fillStyle=sky;arcX.fillRect(0,0,ARC_W,ARC_H);
    const off=(this.t*10)%40;for(let i=-1;i<6;i++){AR(i*40-off,18+(i%2)*6,18,4,'#ffffff');AR(i*40-off+4,15+(i%2)*6,10,3,'#ffffff');}
    const PET=['#e8506c','#f2c94c','#c98aff','#ff9a3c'];
    this.cols.forEach(c=>{ // a hanging vine from the top, a flower stem from the bottom
      AR(c.x+3,0,2,c.g,'#3f8f3a');for(let y=6;y<c.g;y+=9)AR(c.x+(y%18?5:0),y,3,2,'#5aa84a');
      AR(c.x,c.g-4,8,4,'#2f6f2a');
      const top=c.g+c.h;AR(c.x+3,top+6,2,ARC_H-12-top,'#3f8f3a');AR(c.x+5,top+16,4,2,'#5aa84a');AR(c.x-1,top+24,4,2,'#5aa84a');
      AR(c.x,top,8,6,PET[c.c]);AR(c.x+2,top+2,4,2,'#7a4a1a');});
    AR(0,ARC_H-12,ARC_W,12,'#5aa84a');AR(0,ARC_H-12,ARC_W,2,'#7cc85e');for(let x=-(this.t*this.speed)%6;x<ARC_W;x+=6)AR(x,ARC_H-10,2,2,'#4a9a3e');
    // the bee
    const by=Math.round(this.y),bx=37,up=this.wing>0||Math.floor(this.t*12)%2;
    AR(bx,by-3,9,6,'#f2c94c');AR(bx+2,by-3,2,6,'#2a2430');AR(bx+5,by-3,2,6,'#2a2430');AR(bx+9,by-1,1,2,'#2a2430');AR(bx+7,by-2,1,1,'#fff');
    AR(bx+2,by-(up?7:5),4,up?4:2,'rgba(255,255,255,.85)');
  },
};
/* ---------- Regenfang: move the barrel, catch the drops, golden ones count three ---------- */
const RAIN={
  reset(){this.x=80;this.tx=80;this.drops=[];this.t=0;this.next=0.6;this.lives=3;this.splash=[];arcSeed=(Date.now()%9999)+1;},
  aim(x){this.tx=clamp(x,10,ARC_W-10);},tap(x){if(x!==undefined)this.aim(x);},
  step(dt){
    this.t+=dt;if(arcKeys.ArrowLeft||arcKeys.a)this.tx=clamp(this.x-120*dt*1.5,10,ARC_W-10);if(arcKeys.ArrowRight||arcKeys.d)this.tx=clamp(this.x+120*dt*1.5,10,ARC_W-10);
    this.x+=(this.tx-this.x)*Math.min(1,dt*14);
    this.next-=dt;if(this.next<=0){const gold=arcRnd()<0.1;this.drops.push({x:8+arcRnd()*(ARC_W-16),y:-4,v:34+Math.min(70,this.t*2.2)+arcRnd()*14,gold});this.next=Math.max(0.28,0.85-this.t*0.012)*(0.7+arcRnd()*0.6);}
    for(const d of this.drops){d.y+=d.v*dt;
      if(!d.hit&&d.y>ARC_H-26&&d.y<ARC_H-16&&Math.abs(d.x-this.x)<11){d.hit=1;arcScore+=d.gold?3:1;try{Sfx.coin(d.gold);}catch(e){}}
      if(!d.hit&&d.y>ARC_H-8){d.hit=2;this.lives--;this.splash.push({x:d.x,t:0.4});try{Sfx.click();}catch(e){}}}
    this.drops=this.drops.filter(d=>!d.hit);this.splash.forEach(s=>s.t-=dt);this.splash=this.splash.filter(s=>s.t>0);
    return this.lives>0;
  },
  draw(){
    const sky=arcX.createLinearGradient(0,0,0,ARC_H);sky.addColorStop(0,'#5b6b8c');sky.addColorStop(1,'#9fb1c9');arcX.fillStyle=sky;arcX.fillRect(0,0,ARC_W,ARC_H);
    for(let i=0;i<5;i++){const x=i*38-((this.t*6)%38);AR(x,4,30,8,'#e9edf4');AR(x+6,1,18,4,'#e9edf4');AR(x,11,30,2,'#c9d1de');}
    AR(0,ARC_H-8,ARC_W,8,'#5aa84a');AR(0,ARC_H-8,ARC_W,2,'#7cc85e');
    this.drops.forEach(d=>{const c=d.gold?'#f2c94c':'#4fb3e8';AR(d.x,d.y,2,4,c);AR(d.x-1,d.y+2,4,2,c);AR(d.x,d.y,1,1,'#fff');});
    this.splash.forEach(s=>{AR(s.x-3,ARC_H-10,2,2,'#4fb3e8');AR(s.x+3,ARC_H-11,2,2,'#4fb3e8');});
    const x=Math.round(this.x);AR(x-10,ARC_H-22,20,14,'#8a5a36');AR(x-10,ARC_H-22,20,2,'#b07a4a');AR(x-10,ARC_H-17,20,1,'#5a3a22');AR(x-10,ARC_H-12,20,1,'#5a3a22');AR(x-8,ARC_H-21,16,2,'#2f6fa8');
    for(let i=0;i<3;i++)AR(ARC_W-10-i*9,4+14,6,5,i<this.lives?'#e8506c':'rgba(255,255,255,.35)');
  },
};
const ARC_GAMES={bee:BEE,rain:RAIN};

function arcDraw(){
  arcG.draw();
  if(arcG.ownHud){arcG.hud();return;} // a game that draws its own score bar and start/end screens
  AR(0,0,ARC_W,13,'rgba(29,18,56,.55)');arcText(String(arcScore),ARC_W/2,10,'#fff');
  arcX.textAlign='left';arcX.fillStyle='#f2c94c';arcX.font='8px Silkscreen, monospace';arcX.fillText('RECORD '+arcBest(arcK),4,10);
  const live=arcLivePeers(arcK).filter(p=>!p.over);if(live.length){arcX.textAlign='right';arcX.fillStyle='#7cf08a';arcX.fillText(live[0].n.toUpperCase()+' '+live[0].s,ARC_W-4,10);}
  if(arcState==='idle'){AR(0,ARC_H/2-16,ARC_W,30,'rgba(29,18,56,.7)');arcText(ARC[arcK].n.toUpperCase(),ARC_W/2,ARC_H/2-2,'#fff');arcText(arcK==='bee'?'TAP = FLY':'DRAG OR ARROWS',ARC_W/2,ARC_H/2+9,'#f2c94c');}
  if(arcState==='over'){AR(0,ARC_H/2-16,ARC_W,30,'rgba(29,18,56,.75)');arcText('GAME OVER',ARC_W/2,ARC_H/2-2,'#fff');arcText(arcScore+' POINTS',ARC_W/2,ARC_H/2+9,'#f2c94c');}
}
(function arcFrame(t){requestAnimationFrame(arcFrame);if(!arcK||!arcM.classList.contains('show'))return;
  if(arcState==='play'){const dt=Math.min(0.05,(t-arcLast)/1000);arcLast=t;if(!arcG.step(dt))arcOver();else arcPres(false);}else arcLast=t;
  arcDraw();})(0);

/* a friend playing right now lights a green dot on the cottage cabinet */
function arcAnyLive(){return Object.keys(ARC_GAMES).some(k=>arcLivePeers(k).length>0);}
