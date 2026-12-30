/* ================= the cat ================= */
const cat={x:100,y:230,moving:false,face:1,sit:0,purr:0};
function hasCat(){return !visiting&&!!(home&&home.cat);}
function streakDays(){
  if(!home) return 0; const days=new Set();
  Object.values(home.logs||{}).forEach(L=>L.forEach(e=>days.add(new Date(e.t).toDateString())));
  const d=new Date(); let n=0; if(!days.has(d.toDateString())) d.setDate(d.getDate()-1);
  while(days.has(d.toDateString())){n++;d.setDate(d.getDate()-1);}
  return n;
}
function updateCat(dt){
  if(!hasCat()) return;
  const dx=av.x-cat.x,dy=av.y-cat.y,d=Math.hypot(dx,dy);
  if(d>110){cat.x=av.x-12;cat.y=av.y+2;return;}
  if(d>23){const sp=Math.min(75,35+d*1.2)*dt,nx=cat.x+dx/d*sp,ny=cat.y+dy/d*sp;
    let mv=false;if(!blocked(nx,cat.y)){cat.x=nx;mv=true;}if(!blocked(cat.x,ny)){cat.y=ny;mv=true;}
    cat.moving=mv;if(Math.abs(dx)>2)cat.face=dx>0?1:-1;cat.sit=0;}
  else{cat.moving=false;cat.sit+=dt;if(Math.abs(dx)>3)cat.face=dx>0?1:-1;}
  cat.purr=(!av.moving&&d<26&&cat.sit>2.5)?1:0;
}
/* drawn like the animals you own (10-pets.js): she walks, and sits beside you with a heart when you stay */
function drawCat(t){
  petDraw('grey',cat.x,cat.y,cat.face,cat.moving?Math.floor(t*8)%2+1:0,(t%3.7)<.12,0);
  if(cat.purr){const x=Math.round(cat.x)-2,y=Math.round(cat.y)-23+(Math.sin(t*3)>0?0:-1);['.r.r.','rrrrr','.rrr.','..r..'].forEach((q,b)=>[...q].forEach((c,a)=>{if(c==='r')R(x+a,y+b,1,1,'#f4a7b9');}));}
}

/* ================= work log ================= */
const dDidForm=document.getElementById('dDidForm'), dDidIn=document.getElementById('dDidIn'), dBtns=document.getElementById('dBtns');
function shortAgo(ts){const m=Math.floor((Date.now()-ts)/60000);if(m<1)return'now';if(m<60)return m+' min';const h=Math.floor(m/60);if(h<24)return h+' h';const d=Math.floor(h/24);if(d<7)return d+'d ago';return new Date(ts).toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function logRows(entries,box){entries.forEach(e=>{const r=document.createElement('div');r.className='lrow';const w=document.createElement('span');w.className='when';w.textContent=shortAgo(e.t);const tx=document.createElement('span');tx.textContent=e.text||'Watered';r.appendChild(w);r.appendChild(tx);box.appendChild(r);});}
let logAll=false,logEdit=null,logSure=false;
const PENCIL='<svg viewBox="0 0 14 5" aria-hidden="true"><rect x="3" y="0" width="1" height="1" fill="#2a2430"/><rect x="4" y="0" width="1" height="1" fill="#2a2430"/><rect x="5" y="0" width="1" height="1" fill="#2a2430"/><rect x="6" y="0" width="1" height="1" fill="#2a2430"/><rect x="7" y="0" width="1" height="1" fill="#2a2430"/><rect x="8" y="0" width="1" height="1" fill="#2a2430"/><rect x="9" y="0" width="1" height="1" fill="#2a2430"/><rect x="10" y="0" width="1" height="1" fill="#2a2430"/><rect x="11" y="0" width="1" height="1" fill="#2a2430"/><rect x="12" y="0" width="1" height="1" fill="#2a2430"/><rect x="1" y="1" width="1" height="1" fill="#2a2430"/><rect x="2" y="1" width="1" height="1" fill="#f1d3a0"/><rect x="3" y="1" width="1" height="1" fill="#f6c533"/><rect x="4" y="1" width="1" height="1" fill="#f6c533"/><rect x="5" y="1" width="1" height="1" fill="#f6c533"/><rect x="6" y="1" width="1" height="1" fill="#f6c533"/><rect x="7" y="1" width="1" height="1" fill="#f6c533"/><rect x="8" y="1" width="1" height="1" fill="#f6c533"/><rect x="9" y="1" width="1" height="1" fill="#f6c533"/><rect x="10" y="1" width="1" height="1" fill="#b9bccb"/><rect x="11" y="1" width="1" height="1" fill="#f28aa3"/><rect x="12" y="1" width="1" height="1" fill="#f28aa3"/><rect x="13" y="1" width="1" height="1" fill="#2a2430"/><rect x="0" y="2" width="1" height="1" fill="#2a2430"/><rect x="1" y="2" width="1" height="1" fill="#2a2430"/><rect x="2" y="2" width="1" height="1" fill="#f1d3a0"/><rect x="3" y="2" width="1" height="1" fill="#f6c533"/><rect x="4" y="2" width="1" height="1" fill="#f6c533"/><rect x="5" y="2" width="1" height="1" fill="#f6c533"/><rect x="6" y="2" width="1" height="1" fill="#f6c533"/><rect x="7" y="2" width="1" height="1" fill="#f6c533"/><rect x="8" y="2" width="1" height="1" fill="#f6c533"/><rect x="9" y="2" width="1" height="1" fill="#f6c533"/><rect x="10" y="2" width="1" height="1" fill="#b9bccb"/><rect x="11" y="2" width="1" height="1" fill="#f28aa3"/><rect x="12" y="2" width="1" height="1" fill="#f28aa3"/><rect x="13" y="2" width="1" height="1" fill="#2a2430"/><rect x="1" y="3" width="1" height="1" fill="#2a2430"/><rect x="2" y="3" width="1" height="1" fill="#f1d3a0"/><rect x="3" y="3" width="1" height="1" fill="#d9952a"/><rect x="4" y="3" width="1" height="1" fill="#d9952a"/><rect x="5" y="3" width="1" height="1" fill="#d9952a"/><rect x="6" y="3" width="1" height="1" fill="#d9952a"/><rect x="7" y="3" width="1" height="1" fill="#d9952a"/><rect x="8" y="3" width="1" height="1" fill="#d9952a"/><rect x="9" y="3" width="1" height="1" fill="#d9952a"/><rect x="10" y="3" width="1" height="1" fill="#b9bccb"/><rect x="11" y="3" width="1" height="1" fill="#f28aa3"/><rect x="12" y="3" width="1" height="1" fill="#f28aa3"/><rect x="13" y="3" width="1" height="1" fill="#2a2430"/><rect x="3" y="4" width="1" height="1" fill="#2a2430"/><rect x="4" y="4" width="1" height="1" fill="#2a2430"/><rect x="5" y="4" width="1" height="1" fill="#2a2430"/><rect x="6" y="4" width="1" height="1" fill="#2a2430"/><rect x="7" y="4" width="1" height="1" fill="#2a2430"/><rect x="8" y="4" width="1" height="1" fill="#2a2430"/><rect x="9" y="4" width="1" height="1" fill="#2a2430"/><rect x="10" y="4" width="1" height="1" fill="#2a2430"/><rect x="11" y="4" width="1" height="1" fill="#2a2430"/><rect x="12" y="4" width="1" height="1" fill="#2a2430"/><rect x="4" y="1" width="6" height="1" fill="#fbe08a"/></svg>';
function renderLog(p){
  const box=document.getElementById('dLog'); box.innerHTML='';
  const src=visiting?visiting.data:home; if(!src) return;
  const L=((src.logs||{})[p.id]||[]); if(!L.length) return;
  const own=!visiting&&!!home;
  const hd=document.createElement('div');hd.className='lhh';
  const h=document.createElement('div');h.className='lh';h.textContent=`${L.length} LOG ENTR${L.length===1?'Y':'IES'}`;hd.appendChild(h);
  if(L.length>3){const mb=document.createElement('button');mb.type='button';mb.className='lmore';mb.textContent=logAll?'show less':'show all';
    mb.onclick=e=>{e.stopPropagation();logAll=!logAll;renderLog(p);};hd.appendChild(mb);}
  box.appendChild(hd);
  const list=document.createElement('div');if(logAll)list.className='lall';box.appendChild(list);
  (logAll?L.slice():L.slice(-3)).reverse().forEach(e=>{
    if(own&&logEdit===e){list.appendChild(logEditor(p,L,e));return;}
    const r=document.createElement('div');r.className='lrow';
    const w=document.createElement('span');w.className='when';w.textContent=shortAgo(e.t);
    const tx=document.createElement('span');tx.className='tx';tx.textContent=e.text||'Watered';if(!e.text)tx.style.color='var(--muted)';
    r.appendChild(w);r.appendChild(tx);
    if(own){const b=document.createElement('button');b.type='button';b.className='led';b.title='Edit or delete';b.setAttribute('aria-label','Edit or delete this entry');b.innerHTML=PENCIL;
      b.onclick=ev=>{ev.stopPropagation();logEdit=e;logSure=false;editing=true;renderLog(p);};r.appendChild(b);}
    list.appendChild(r);
  });
}
function logEditor(p,L,e){
  const f=document.createElement('form');f.className='ledit';f.autocomplete='off';
  const inp=document.createElement('input');inp.className='inp';inp.maxLength=140;inp.value=e.text;f.appendChild(inp);
  const bs=document.createElement('div');bs.className='dbtns';
  const ok=document.createElement('button');ok.className='btn';ok.type='submit';ok.textContent='Save';ok.style.background='var(--water)';ok.style.color='#fff';
  const no=document.createElement('button');no.className='btn';no.type='button';no.textContent='Cancel';
  const del=document.createElement('button');del.className='btn ldel'+(logSure?' sure':'');del.type='button';del.textContent=logSure?'Really delete?':'Delete';
  bs.appendChild(ok);bs.appendChild(no);bs.appendChild(del);f.appendChild(bs);
  const done=()=>{logEdit=null;logSure=false;editing=false;renderLog(p);};
  f.addEventListener('submit',ev=>{ev.preventDefault();const v=inp.value.trim();
    if(!v){inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');inp.focus();try{Sfx.err();}catch(e){}return;}
    e.text=v.slice(0,140);persist();done();});
  no.onclick=ev=>{ev.stopPropagation();done();};
  del.onclick=ev=>{ev.stopPropagation();if(!logSure){logSure=true;del.classList.add('sure');del.textContent='Really delete?';return;}
    const i=L.indexOf(e);if(i>=0)L.splice(i,1);persist();done();refreshLabels();};
  inp.addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.stopPropagation();ev.preventDefault();done();}});
  setTimeout(()=>{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);},30);
  return f;
}
// watering with a note: remember WHICH plant the form belongs to, so nothing else (walking, a re-render, a slow pour) can swallow the entry
let logPlant=null;
dBtns.parentNode.insertBefore(dDidForm,dBtns);
function closeLog(){ dDidIn.value=''; editing=false; const p=active;
  if(p){document.getElementById('dDidQ').textContent=p.bed?'WHAT DID YOU PRACTISE? (OPTIONAL)':'WHAT DID YOU DO? (OPTIONAL)';
    dDidIn.placeholder=p.bed?'Optional, e.g. 20 min of reading':'Optional, e.g. sent the pitch deck';} }
dDidIn.addEventListener('focus',()=>{editing=true;logPlant=active;});
dDidIn.addEventListener('input',()=>{logPlant=active;});
dDidIn.addEventListener('blur',()=>{if(dForm.hidden)editing=false;});
let lastSubmit=0;
function submitLog(){
  const p=logPlant||active; if(!p) return;
  const text=dDidIn.value.trim();
  const now=performance.now(); if(now-lastSubmit<400) return; lastSubmit=now;
  dDidIn.value=''; dDidIn.blur(); closeLog(); logPlant=null;
  if(av.water>0){if(waterFx&&waterFx.grow>waterFx.p.progress)waterFx.p.progress=waterFx.grow;av.water=0;waterFx=null;dlg.classList.remove('pouring');}   // a pour still running never blocks the next one
  doWater(p,text);
}
dDidForm.addEventListener('submit',e=>{e.preventDefault();submitLog();});
document.getElementById('dDidOk').addEventListener('click',e=>{e.preventDefault();submitLog();});
document.getElementById('dDidCancel').onclick=()=>{dDidIn.blur();closeLog();logPlant=null;};
dDidIn.addEventListener('keydown',e=>{
  if(e.key==='Enter'){ if(e.isComposing) return; e.preventDefault(); e.stopPropagation(); submitLog(); return; }
  if(e.key==='Escape'){e.stopPropagation();dDidIn.blur();closeLog();logPlant=null;}
});

/* ================= watering ================= */
function doWater(p,text){
  if(av.water>0||visiting||!home) return;
  text=String(text||'').trim();
  const L=home.logs[p.id]||(home.logs[p.id]=[]); L.push({t:Date.now(),text:text.slice(0,140)}); if(L.length>LOG_MAX) L.splice(0,L.length-LOG_MAX);
  let catNews=false; if(!home.cat&&streakDays()>=7){home.cat=true;catNews=true;cat.x=av.x-30;cat.y=av.y+6;}
  av.water=WATER_T; av.pourFor=p; av.back=posOf(p)[1]<av.y-6;
  const weeds=weedsOf(p), before=waterOf(p);
  waterFx={p,from:before,t0:performance.now(),m:av.x<=posOf(p)[0]?1:-1,done:false};
  dlg.classList.add('pouring'); Sfx.pour(.3);
  p.w=100; p.t=Date.now(); p.last=Date.now(); coinsForWatering(p);
  // every watering is real work logged, so the plant grows: +4% (the slider can still set any value by hand)
  const st0=stageOf(p),pr0=p.progress,pr1=Math.min(100,pr0+(pr0<100?4:0)),grew=pr1-pr0,stUp=stageOf({progress:pr1})>st0; waterFx.grow=pr1;
  const msg=stUp?`${p.code} grew into a ${(p.bed?BED_STAGES:STAGE_NAMES)[stageOf({progress:pr1})].toLowerCase()}! Now at ${pr1}%.`:catNews?'7 days in a row: a cat moved in! It will follow you around now.':weeds?`Pulled ${weeds} weed${weeds>1?'s':''} and watered. Welcome back to ${p.code}.`:
    (grew?`+${grew}% growth. `:'')+(before<35?'Much better. Logged.':pick(['Logged and watered.','Fresh water, happy plant.','Logged. Keep it going.']));
  if(weeds){const [x,y]=posOf(p);for(let i=0;i<14;i++)spawn({kind:'puff',x:x+(Math.random()*26-13),y:y+(Math.random()*6-2),vy:-6-Math.random()*6,life:.6});}
  persist();
  renderLog(p);
  setTimeout(()=>{if(p.progress<pr1){p.progress=pr1;persist();}dlg.classList.remove('pouring');if(active===p&&!editing){updateDialog(false);msgEl.textContent=msg;}refreshLabels();},WATER_T*1000);
}
const WATER_T=2.4;let waterFx=null;const bounceAt={};
// what the water bar and the plant show while the can is still pouring: it fills up with the stream
function shownWater(p){if(waterFx&&waterFx.p===p){const e=(performance.now()-waterFx.t0)/1000,k=clamp((e-.35)/1.5,0,1);return waterFx.from+(100-waterFx.from)*(1-(1-k)*(1-k));}return waterOf(p);}
const CAN_ROWS=["....OOOOO.........","...O.....O........","..OOOOOOOOOO....OO","..OHHBBBBBSO...ORO","..OHBBBBBBSO..OBO.","..OHBBBBBBSOOOBO..","..OBBBBBBBSBBBO...","..OBBBBBBBSOOO....","..OSSSSSSSSO......","...OOOOOOOO......."];
const canCv=(()=>{const c=document.createElement('canvas');c.width=18;c.height=10;const x=c.getContext('2d'),C={O:'#2a2430',B:'#5aaee6',H:'#a8dcfa',S:'#2f78b8',R:'#8fd0f5'};
  CAN_ROWS.forEach((row,y)=>[...row].forEach((ch,i)=>{if(C[ch]){x.fillStyle=C[ch];x.fillRect(i,y,1,1);}}));return c;})();
const CAN_TIP=[9,-4],CAN_TILT=.8;
function canPose(fx){
  const e=(performance.now()-fx.t0)/1000,p=fx.p,[px,py]=posOf(p),top=p.bed?py-BED_H/2:py-plantTop(p),m=fx.m;
  const ease=k=>k<0?0:k>1?1:1-(1-k)*(1-k);
  const tilt=e<.35?ease(e/.35):e<1.9?1:1-ease((e-1.9)/.3);
  const a=m*CAN_TILT*tilt,full=m*CAN_TILT,rot=(ang)=>[CAN_TIP[0]*m*Math.cos(ang)-CAN_TIP[1]*Math.sin(ang),CAN_TIP[0]*m*Math.sin(ang)+CAN_TIP[1]*Math.cos(ang)];
  const tx=px+m*1,ty=Math.min(top-8,py-26),rf=rot(full),cx=tx-rf[0],cy=ty-rf[1]-(e<.35?(1-ease(e/.35))*8:0)-(e>1.9?ease((e-1.9)/.4)*5:0);
  const rt=rot(a),al=e<.2?e/.2:e>2.0?Math.max(0,1-(e-2.0)/.35):1;
  return {e,a,m,cx,cy,tip:[cx+rt[0],cy+rt[1]],al,px,py,top,pouring:e>.32&&e<1.92};
}
function drawCan(){
  if(!waterFx||scene!=='garden')return;const c=canPose(waterFx);if(c.al<=0)return;
  g.save();g.globalAlpha=c.al;g.translate(Math.round(c.cx),Math.round(c.cy));g.rotate(c.a);g.scale(c.m,1);g.drawImage(canCv,-8,-6);g.restore();
}
function withBounce(p,base,f){const b=bounceAt[p.id];if(b===undefined){f();return;}const k=(performance.now()-b)/700;if(k>=1){delete bounceAt[p.id];f();return;}
  const a=Math.sin(k*Math.PI*3)*(1-k)*.2,px=posOf(p)[0];g.save();g.translate(px,base);g.scale(1-a*.6,1+a);g.translate(-px,-base);f();g.restore();}
function burst(p,n){const [x,y]=posOf(p),top=plantTop(p);setTimeout(()=>{for(let i=0;i<n;i++)spawn({kind:'spark',x:x+(Math.random()*24-12),y:y-Math.random()*top-4,vy:-8-Math.random()*8,life:.9+Math.random()*.5});},500);}

/* ================= particles, critters, avatar ================= */
let parts=[];
function spawn(o){parts.push(Object.assign({life:1,age:0},o));}
const flies=[]; // only neglect flies now (drawFlies); they vanish as soon as a plant is watered
const FARM_START=774;
const av={x:120,y:FARM_START,back:false,moving:false,target:null,water:0,pourFor:null};
const host={x:40,y:172};
function drawSleeper(t){
  const hx=host.x,hy=host.y,L=visiting.data.look;
  g.fillStyle='rgba(40,80,40,.28)';g.fillRect(hx-13,hy+5,27,2);
  g.save();g.translate(hx,hy);g.rotate(-Math.PI/2);drawAvatar(g,0,12,L,{shadow:false,blink:true,t:0});g.restore();
  const ph=(t*.5)%1;[0,1,2].forEach(i=>{const k=(ph+i/3)%1,n=i===2?4:3,zx=Math.round(hx-12-k*5),zy=Math.round(hy-8-k*16);
    const f=k<.15?1-k/.15:(k-.15)/.85;RD(zx,zy,n,1,'#ffffff',f);for(let d=1;d<n-1;d++)RD(zx+n-1-d,zy+d,1,1,'#ffffff',f);RD(zx,zy+n-1,n,1,'#ffffff',f);});
}
const keys={};
let t0=performance.now(),petalT=0,sprayT=0;

/* what stands in the way of your feet; a tractor is wider than that (rigHits, 10-car.js), and its way is planned with some room to spare */
function blocked(x,y){
  if(scene==='garden'&&drive&&rigPlan)return !rigFits(x,y,25,...(drive.tr?[7,3]:[12,5]))||drive.plan>1&&alpBodies().some(b=>alpIn(b,x,y,26));
  return solidAt(x,y)||scene==='garden'&&!!drive&&!!drive.tr&&rigHits(x,y)>0;}
function solidAt(x,y){
  if(scene==='house') return houseBlocked(x,y);
  if(scene==='island') return isleBlocked(x,y);
  if(scene==='thought') return gxBlocked(x,y);
  if(scene==='group') return grpBlocked(x,y);
  if(scene!=='garden'||!gsty().camp){const fx=(x-FOUNT.x)/(riding?34:30),fy=(y-(FOUNT.y-1))/13; if(fx*fx+fy*fy<1) return true;}
  if(y<144||y>WORLD_H-5||x<-OX+6||x>CW+OX-6) return true;
  if(scene==='garden'&&y<162&&x>31&&x<101&&gsty().house==='pavilion'&&!houseKind()&&!(x>55&&x<65))return true;
  {const hs=houseSpan();if(x>hs[0]&&x<hs[1]&&y<159&&!(x>55&&x<65)) return true;}
  if(scene==='garden'&&porchBlocked(x,y)) return true;
  if(scene==='garden'&&y>399&&y<416&&Math.abs(x-120)>9&&gsty().fence==='lattice')return true;
  if(y>403&&y<416&&(x<105||x>135)) return true;   // the hedge, open at the gate
  for(const b of skills()){const [bx,by]=posOf(b);if(x>bx-BED_W/2-3&&x<bx+BED_W/2+3&&y>by-BED_H/2+3&&y<by+BED_H/2+3)return true;}

  if(scene==='garden'&&Math.hypot(x-(SL.x+15),(y-(SL.y-1))*1.5)<7) return true;
  if(scene==='garden'&&!slide&&x>SL.x-29&&x<SL.x-12&&y>SL.y-2&&y<SL.y+4) return true;   // the foot of the chute
  if(scene==='garden'&&lvBlocked(x,y)) return true;   // scarecrow, beehive, golden gnome
  if(scene==='garden'&&Math.abs(x-WS.x)<WS.L+1&&Math.abs(y-(WS.y-1))<3) return true;   // the seesaw
  if(scene==='garden'&&lineBlocked(x,y)) return true;
  if(scene==='garden'&&(pondBlocked(x,y)||bucketBlocked(x,y)||grillBlocked(x,y)||vegBlocked(x,y)||floraBlocked(x,y))) return true;
  if(decoBlocked(x,y)) return true;
  if(scene==='garden'&&x>COMP.x-14&&x<COMP.x+19&&y>COMP.y-6&&y<COMP.y+2) return true;
  if(scene==='garden'&&Math.abs(x-MAILBOX.x)<4&&y>MAILBOX.y-3&&y<MAILBOX.y+2) return true;   // the mailbox post
  if(scene==='garden'&&farmSignBlocked(x,y)) return true;
  if(scene==='garden'&&gpBlocked(x,y)) return true;   // the games' things
  if(scene==='garden'&&bakeBlocked(x,y)) return true;   // the bakehouse
  if(scene==='garden'&&abedBlocked(x,y)) return true;   // Mochi's bed
  if(scene==='garden'&&catStandBlocked(x,y)) return true;   // the catalogue stand   // the farm signs' posts
  if(scene==='garden'&&(tracBlocked(x,y)||farmTreeBlocked(x,y))) return true;
  if(scene==='garden'&&whimBlocked(x,y)) return true;
  if(scene==='garden'&&forestGateBlocked(x,y)) return true;
  if(visiting&&Math.abs(x-host.x)<14&&Math.abs(y-host.y)<5) return true;
  for(const p of projects()){const s=Math.min(scaleOf(p),1.6),[px,py]=posOf(p),rx=(p.kind==='tree'?7:6)*s;const ex=(x-px)/rx,ey=(y-py)/(4*s);if(ex*ex+ey*ey<1)return true;}
  return false;
}
addEventListener('keydown',e=>{
  const tg=e.target.tagName;
  if(tg==='INPUT'||tg==='TEXTAREA'||tg==='BUTTON'&&e.key===' '){ if(e.key==='Escape')e.target.blur(); return; }
  if(document.querySelector('.modal.show')){if(e.key==='Escape')closeModals();return;}
  if(e.key==='Enter'&&!e.isComposing){e.preventDefault();focusChatIn();return;}   // Enter: write in the field at the bottom
  if(e.key==='Escape'&&chatOpen()){closeChat();return;}
  const k=e.key.toLowerCase();
  if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)){keys[k]=true;av.target=null;av.run=false;fish=null;e.preventDefault();}
  if(k==='e'||k===' '){
    if(scene==='house'){if(hroom===4){if(!(k===' '&&e.repeat))forestAct(k===' ');}else if(houseNear)houseNear.act();else if(k===' '&&!e.repeat)jumpKey();e.preventDefault();}
    else if(scene==='island'){isleAct();e.preventDefault();}
    else if(scene==='thought'){gxAct();e.preventDefault();}
    else if(scene==='group'){grpAct();e.preventDefault();}
    else if(fish){if(!e.repeat)fishTap();e.preventDefault();}   // holding the key down does not reel
    else if(atSpot()){castLine();e.preventDefault();}
    else if(leapKey())e.preventDefault();
    else if(active&&!editing){logPlant=active;submitLog();e.preventDefault();}
    else if(promptEl.dataset.on){goToDoor();e.preventDefault();}
    else if(k===' '){e.preventDefault();if(!e.repeat)jumpKey();}
  }
});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
let lastTap={t:0,x:0,y:0};
/* input buffering (Sisi, 13 Dec 2026, gamedev-cheatsheet): a tap while you can't act (sliding down, flung off the seesaw,
   swinging on the liana) is kept for a moment and carried out as soon as you can, instead of getting lost. Only the last tap
   counts, in the same place, and for a few seconds at most. */
let tapBuf=null;
const tapBusy=()=>!!(slide||fling||av.hop&&av.hop.leap||(scene==='house'&&hroom===4&&typeof wdSw!=='undefined'&&wdSw));
function tapBufTick(){if(!tapBuf||tapBusy())return;const b=tapBuf;tapBuf=null;if(performance.now()-b.at<6000&&b.where===placeKey())gardenDown({clientX:b.x,clientY:b.y+(scene==='garden'?b.cam-camR:RY-b.ry)*S,button:0,buffered:true});}   /* the view may have glided on meanwhile: the tap means the spot, not the glass */
window.__tapBuf=()=>tapBuf&&{x:tapBuf.x,y:tapBuf.y};
cvs.addEventListener('pointerdown',beginTravelTouch);
/* the alpaca answers a tap only where it is in front (20 Dec 2026): it grazes in the plant meadow, and a friend or a plant
   standing lower on the screen than its hooves is drawn over it, so that one gets the tap (water, pull up, the friend card) */
function alpBehindTap(lx,ly){const pt=petHit(lx,ly);if(pt&&pt.y>=alp.y||petGiftAt(lx,ly))return true;const p=peerAt(lx,ly);if(p&&p.y>=alp.y)return true;
  const i=floraTapAt(lx,ly);return i>=0&&flHere().p[i].y>=alp.y;}
function alpBowlBehind(lx,ly){const p=peerAt(lx,ly);if(p&&p.y>=ALP_BOWL.y)return true;
  if(alpHit(lx,ly)&&alp.y>=ALP_BOWL.y)return true;const i=floraTapAt(lx,ly);return i>=0&&flHere().p[i].y>=ALP_BOWL.y;}
window.__alpAt=(x,y)=>{alp.x=alp.hx=alp.tx=x;alp.y=alp.hy=alp.ty=y;alp.next=performance.now()+1e9;};   /* the tests: the alpaca stands still here */
function gardenDown(e){
  if(voy||pth)return;   /* laying paths: taps lay sand (10-paths.js) */
  if(!lvGestBox.hidden){lvGestHide();return;}   /* the gesture stickers (12-levels.js): a tap beside them closes them */
  if(arr){if(scene!=='garden'||visiting)gkStop();return;}   /* the gardener mode has its own touches (10-gardener.js) */
  if(tapBusy()){if(av.hop&&onPondTap(e.clientX/S-VX,e.clientY/S+camR-OY))return;   /* already on the way to the jetty */
    tapBuf={x:e.clientX,y:e.clientY,cam:camR,ry:RY,at:performance.now(),where:placeKey()};return;}
  pendAct=null;pendSit=null;pendRide=false;pendSlide=false;pendWs=null;pendTramp=false;pendDrive=false;pendGun=false;pendFire=null;
  if(scene==='garden'&&dvTap(e.clientX/S-VX,e.clientY/S+camR-OY))return;   /* the pool's duck: Duck Dive, also from a seat or the tractor (10-dive.js) */
  if(drive&&drive.tr&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;   /* the tractor (10-car.js): tap it to get out, anywhere else drives there */
    if(fldHold(lx0,ly0))return;
    if(Math.abs(lx0-av.x)<TRACS[TRAC_KIND].ax&&ly0>av.y-44&&ly0<av.y+4)carExit();else if(!fldTap(lx0,ly0))gagAim(lx0,ly0),gGo(...treeFront(clamp(lx0,-OX+26,CW+OX-26),clamp(hedgeTap(lx0,ly0),175,WORLD_H-8)));return;}
  if(drive&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;if(Math.abs(lx0-drive.x)<18&&ly0>drive.y-18&&ly0<drive.y+5)carExit();else{gagAim(lx0,ly0);carGo(clamp(lx0,-OX+14,CW+OX-14),clamp(ly0,150,WORLD_H-8));}return;}
  if(tramp&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;if(onTramp(lx0,ly0)){goTramp();return;}if(!peerAt(lx0,ly0)){trampOff({x:lx0,y:ly0});return;}}
  if(fireSeat!==null&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;
    if(fireSeat<2&&onFire(lx0,ly0)||Math.abs(lx0-av.x)<8&&ly0>av.y-26&&ly0<av.y+3){fireEat();return;}if(!peerAt(lx0,ly0)){fireOff({x:lx0,y:ly0});return;}}
  if(wsSeat!==null&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;const pp0=peerAt(lx0,ly0);
    if(onSeesaw(lx0,ly0)){wsPush();return;}if(!pp0){wsStandUp({x:lx0,y:ly0});return;}}   // a tap on a friend still opens their menu
  if(mySeat!==null&&scene==='garden'){const lx0=e.clientX/S-VX,ly0=e.clientY/S+camR-OY;const pp0=peerAt(lx0,ly0);if(!pp0){if(onSwing(lx0,ly0)){pump(.9);return;}leaveSwing({x:lx0,y:ly0});return;}}
  {const now=performance.now(),dbl=!e.buffered&&now-lastTap.t<350&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<40;lastTap={t:dbl?0:now,x:e.clientX,y:e.clientY};av.dbl=dbl;
    const at=scene==='garden'?[e.clientX/S-VX,e.clientY/S+camR-OY]:scene==='house'?[e.clientX/S-RX,e.clientY/S-RY]:null;av.run=dbl||!riding&&!!at&&Math.hypot(at[0]-av.x,at[1]-av.y)>JUMP_FAR;}   /* near = walk, far = run (10-leap.js) */
  if(document.activeElement&&document.activeElement.tagName==='INPUT')document.activeElement.blur();
  if(scene==='house'){housePointer(e.clientX/S-RX,e.clientY/S-RY);return;}
  if(scene==='island'){islePointer(e.clientX/S-IX,e.clientY/S-IY);return;}
  if(scene==='thought'){gxPointer(e.clientX/S-gxOX,e.clientY/S-gxOY);return;}
  if(scene==='group'){grpPointer(e.clientX/S-grpOX,e.clientY/S-grpOY);return;}
  const lx=e.clientX/S-VX,ly=e.clientY/S+camR-OY;
  if(fish){if(fish.ph==='bite'||fish.ph==='fight'||fish.ph==='show'||fish.ph==='reel'||onPondTap(lx,ly)){fishTap();return;}fish=null;}
  if(moving){av.run=false;placeAt(lx,ly);return;}
  if(passOf){hopOff();return;}
  if(riding&&Math.abs(lx-av.x)<17&&ly>av.y-39&&ly<av.y+5){dismount();return;}
  if(gagTap(lx,ly))return;   /* the mole (10-gags.js) */
  if(pbTap(lx,ly))return;   /* the robin with an envelope (10-postbird.js) */
  if(alpBowlHit(lx,ly)&&!alpBowlBehind(lx,ly)){alpBowlTap();return;}   /* Mochi's feeding trough (10-alpaca.js); a friend, plant or Mochi in front keeps the tap */
  if(alpHit(lx,ly)&&!alpBehindTap(lx,ly)){alpTap();return;}   /* a friend or a sown plant in front of the alpaca keeps its tap */
  if(!moving&&petTap(lx,ly))return;   /* your animals and what they brought (10-pets.js) */
  if(!moving&&lvPetTap(lx,ly))return;   /* the hedgehog that follows you: put down, or along again (12-levels.js) */
  if(!moving&&tracTap(lx,ly))return;   /* the tractor (10-car.js) */
  if(!moving&&!riding&&!gun&&lvMeTap(lx,ly))return;   /* tap yourself: Wave, Dance (12-levels.js) */
  if(!moving&&bhTap(lx,ly))return;   /* the bakehouse (10-bake.js) */
  if(benchTap(lx,ly))return;   /* sit down on a bench, in any garden (10-toys.js) */
  if(whimTap(lx,ly))return;   // hammock, ice cream, telescope, treehouse
  if(zooTapAt(lx,ly))return;   // an animal visiting
  if(digTap(lx,ly))return;   /* the shovel's dig spot (03-barn.js) */
  if(lawnTap(lx,ly))return;   // pull a wild patch (10-lawn.js)
  if(rdPondTap(lx,ly))return;   /* the duckling on the pond (10-ride.js) */
  if(floraTap(lx,ly))return;   // a thirsty plant you sowed: water it; the others let the tap through
  vgPullLetGo(lx,ly);   // a tap that isn't on a ripe plot lets go of the crop being pulled
  if(farmTap(lx,ly)||vegTap(lx,ly))return;   // the vegetable patch and its crate
  if(gvTap(lx,ly))return;   /* the traveller at the gate, its post, the keepsakes (10-gate.js) */
  if(gpTap(lx,ly))return;   /* beehive, egg: the games in the garden (10-places.js) */
  if(bucketAt(lx,ly)){goBucket();return;}   /* Rain Catch (10-rain.js) */
  if(grillAt(lx,ly)){goGrill();return;}
  if(onPondTap(lx,ly)){goFish();return;}
  if(lx>=BOARD.x0-4&&lx<=BOARD.x1+2&&Math.abs(ly-BOARD.y)<8&&!av.swim&&!poolIce()){av.target={x:BOARD.x1-3,y:BOARD.y,onArrive:()=>{av.target={x:BOARD.x0+2,y:BOARD.y,onArrive:()=>startJump(BOARD.x0-20,BOARD.y+4,true)};}};return;}
  if(!moving&&abedTap(lx,ly))return;   /* Mochi's bed (10-alpaca.js) */
  if(!moving&&catStandAt(lx,ly)){av.target={x:CAT_STAND.x+14,y:CAT_STAND.y+2,onArrive:()=>{av.dir=-1;openShop();}};try{Sfx.click();}catch(e){}return;}   /* the catalogue on its stand */
  if(!moving&&mailboxAt(lx,ly)&&(!visiting||giftFriend())){av.target={x:MAILBOX.x+4,y:MAILBOX.y+5};if(!giftMailTap())openMail();return;}   /* gifts first (10-gift.js) */
  if(porchTap(lx,ly))return;   /* the porch bench and today's neighbour (10-house.js) */
  if(gsty().house==='conservatory'&&Math.abs(lx-HX)<59&&ly>HB-78&&ly<HB+2){
    if(Math.hypot(lx-HX,ly-HB+49)<17)daSecret();else goToDoor();return;}
  if(lx>(svLodgeOn()?22:36)&&lx<(svLodgeOn()?106:96)&&ly>HB-(svLodgeOn()?68:54)&&ly<HB+2){goToDoor();return;}
  let hit=null;
  for(const p of projects()){const [px,py]=posOf(p),s=scaleOf(p),top=plantTop(p);if(Math.abs(lx-px)<12*Math.min(s,1.6)+2&&ly>py-top-14&&ly<py+12){hit=p;break;}}
  if(!hit)for(const b of skills()){const [bx,by]=posOf(b);if(Math.abs(lx-bx)<BED_W/2+2&&ly>by-BED_H/2-12&&ly<by+BED_H/2+6){hit=b;break;}}
  {const pp=peerAt(lx,ly);if(pp&&!moving){av.run=false;openActMenu(pp,e.clientX,e.clientY);return;}}

  if(!moving&&onSlide(lx,ly)){goSlide();return;}
  if(!moving&&onSeesaw(lx,ly)){goSeesaw(lx);return;}
  if(!moving&&onTramp(lx,ly)){goTramp();return;}
  if(!moving&&onCar(lx,ly)){goCar();return;}
  if(!moving&&onFire(lx,ly)){goFire();return;}
  if(gun&&!moving&&Math.abs(lx-av.x)<8&&ly>av.y-26&&ly<av.y+3){gunBurst();return;}
  if(!moving&&onGunCrate(lx,ly)){goGun();return;}
  if(!moving&&lx>COMP.x-15&&lx<COMP.x+21&&ly>COMP.y-26&&ly<COMP.y+4){av.target={x:COMP.x+23,y:COMP.y+3};vgSayAt(COMP.x+3,COMP.y-24,'Good soil in the making');return;}   // no composted projects any more (11 Dec 2026)
  if(!moving&&onLine(lx,ly)){av.target=null;const gi=garmentAt(lx,ly);if(gi>=0)openTip(gi,e.clientX,e.clientY);else openLine();return;}
  if(hit){av.target=besideTarget(hit);return;}
  if(!gsty().camp&&Math.abs(lx-FOUNT.x)<28&&ly>FOUNT.y-28&&ly<FOUNT.y+12){gGo(FOUNT.x,FOUNT.y+(drive?22:16));return;}
  {const [tx,ty]=treeFront(clamp(lx,-OX+6,CW+OX-6),clamp(gsty().fence==='lattice'?ly:hedgeTap(lx,ly),145,WORLD_H-6));
    if(gsty().fence==='lattice'){
      // A wall tap aims at the doorway. Walk through the arch even on a double tap.
      if(ty>=399&&ty<416){gGo(120,av.y<408?424:394);return;}
      if((av.y<416&&ty>=416)||(av.y>399&&ty<399)){
        if(!blocked(tx,ty)&&!isWater(tx,ty)){gGo(tx,ty);return;}
        gGo(120,ty>=416?424:394);return;
      }
    }
    // double tap on the grass: leap there instead of running
    if(av.dbl&&!riding&&!av.swim&&!passOf&&!av.hop){
      if(!poolIce()&&tx>POOL.x0+4&&tx<POOL.x1-4&&ty>POOL.y0+4&&ty<POOL.y1-2){startJump(tx,ty,true);return;}
      if(!blocked(tx,ty)){jumpTo(tx,ty);return;}}
    if(!riding&&!blocked(tx,ty)&&!(tx>POOL.x0&&tx<POOL.x1&&ty>POOL.y0&&ty<POOL.y1)){gGo(tx,ty);return;}   /* round whatever stands there; into the pool straight on */
    av.target={x:tx,y:ty};}
}

function besideTarget(p){if(p.bed){const [bx,by]=posOf(p);return {x:bx,y:by+BED_H/2+7,plant:p};}const [px,py]=posOf(p),s=Math.min(scaleOf(p),1.6),side=px<120?1:-1;return {x:px+side*(10+6*s),y:py+3,plant:p};}

/* ================= creator ================= */
const creator=document.getElementById('creator'),nm=document.getElementById('nm');
const pv=pxCanvas(document.getElementById('prev'),{live:true}),pvc=pv.getContext('2d');
/* girl or boy (Sisi, 20 Dec 2026: "man muss am Anfang auswählen"): two stickers on the first tab; a pick sets hair and
   clothes that fit, everything stays changeable after. A new avatar can't go into the garden before one is picked. */
const BODY_LABEL={f:'Girl',m:'Boy'};
function bodyLook(v,L){const o={g:v};
  if(v==='m'){o.hair='short';o.bottom='pants';if(['crop','star','tank'].includes(L.shirt))o.shirt='tee';if(['clip','headband','bow'].includes(L.acc))o.acc='none';}
  else{if(L.hair==='short')o.hair='long';if(L.bottom==='pants'||L.bottom==='shorts')o.bottom='skirt';}
  return o;}
function wBody(){const o=document.createElement('div');o.className='wbodyo';o.id='wBody';
  const box=document.createElement('div');box.className='wbody';o.appendChild(box);const L=me().look;
  ['f','m'].forEach(v=>{const b=document.createElement('button');b.type='button';b.className='witem'+(L.g===v?' on':'');b.setAttribute('aria-label',BODY_LABEL[v]);
    const P=Object.assign({},L,bodyLook(v,L),{hat:'none'});b.appendChild(miniCv(18,34,x=>drawAvatar(x,9,32,P,{shadow:false,t:0}),'mini body'));
    const n=document.createElement('span');n.textContent=BODY_LABEL[v];b.appendChild(n);
    b.onclick=()=>{const M=me().look;Object.assign(M,bodyLook(v,M));wxHopT=performance.now();buildCreator();};box.appendChild(b);});
  return o;}
let crNew=false;   /* the creator is making a new avatar (not the wardrobe): girl or boy must be picked */
const GUEST_LOOK={skin:'#fde4d0',hair:'short',hairColor:'#c27a42',top:'#2b3550',bottom:'pants',bottomColor:'#2d2d35',acc:'glasses',hat:'none',feet:'shoes'};
// first visit: pick a look; later the wardrobe in your own cottage opens the same editor
function openCreator(ward){crNew=!ward;creator.classList.toggle('crfirst',!ward);creator.classList.toggle('wx',!!ward);document.getElementById('crT').textContent=ward?'Your wardrobe':'Create your avatar';document.getElementById('done').textContent=ward?'Ready!':'Into the garden →';const m=me(),fresh=!!m&&(!m.name||m.name==='Me'||m.name==='Visitor');if(!isOwner&&fresh&&!m.tailored){m.look=Object.assign({},GUEST_LOOK);['skin','hair','hairColor','top','bottom','bottomColor','acc'].forEach(k=>m.look[k]=pick(OPT[k]));lookApart(m.look);m.tailored=1;}wxCat=ward?'tops':'look';nm.dataset.kept='';buildCreator();nm.dataset.kept='1';if(fresh){nm.value='';nm.placeholder='Your name';if(SOLO&&!ward)soloName().then(n=>{if(n&&!nm.value)nm.value=n;});}creator.classList.add('show');}
// portal build: the CrazyGames name of a signed-in player (without its #tag), otherwise a garden name; both can be changed
const SOLO_NAMES=['Fern','Clover','Juniper','Basil','Willow','Hazel','Maple','Sage','Poppy','Moss','Rowan','Ivy','Olive','Pip','Bramble','Daisy'];
async function soloName(){let u=null;try{u=PLAT&&await PLAT.user();}catch(e){}const n=u&&String(u.username||'').split('.')[0].replace(/[^\w\- ]/g,'').trim().slice(0,14);
  return n||SOLO_NAMES[Math.floor(Math.random()*SOLO_NAMES.length)];}
function closeCreator(){
  if(loadFailed){try{Sfx.err();}catch(e){}toast('Could not load your garden. Check your connection and reload the page.',4000);return;}
  const m=me(),typed=(nm.value||'').trim().slice(0,14);
  if(!typed&&(!m.name||m.name==='Me'||m.name==='Visitor')){nm.focus();toast('Give your gardener a name first.',2400);return;}
  if(crNew&&!m.look.g){buildCreator();const w=document.getElementById('wBody');if(w){w.classList.remove('want');void w.offsetWidth;w.classList.add('want');w.scrollIntoView({block:'nearest'});}try{Sfx.err();}catch(e){}return;}
  m.name=typed||m.name||'Me';crNew=false;
  const wasCreated=!!(home&&home.created);
  if(home) home.created=true;
  if(home&&!wasCreated&&!home.fr1){home.fr1=1;firstLook();}   // a brand-new gardener: the first round starts (12-first.js)
  const first=!!home&&!wasCreated&&!homeHintSeen()&&!home.fr1;
  creator.classList.remove('show'); persist(); refreshLabels(); refreshChrome();
  if(first)setTimeout(showHomeHint,900);
}
// first visit: a new gardener lands in someone else's garden, so point at the way to their own
const homeHint=document.createElement('div');homeHint.id='homeHint';document.body.appendChild(homeHint);
function homeHintSeen(){try{return localStorage.getItem('garden-homehint')==='1';}catch(e){return false;}}
function hideHomeHint(done){homeHint.classList.remove('show');document.getElementById('bHome').classList.remove('nudge');if(done){try{localStorage.setItem('garden-homehint','1');}catch(e){}}}
function showHomeHint(){const b=document.getElementById('bHome');if(!visiting||!home||b.hidden||homeHintSeen())return;
  homeHint.textContent='This is '+visiting.data.name+'’s garden. Your own garden is waiting here.';
  const r=b.getBoundingClientRect(),up=r.top>innerHeight/2;homeHint.classList.toggle('up',up);const hl=Math.max(6,Math.min(r.left,innerWidth-homeHint.offsetWidth-6));homeHint.style.left=hl+'px';homeHint.style.setProperty('--ax',Math.round(r.left+r.width/2-hl-6)+'px');homeHint.style.top=(up?Math.max(6,r.top-10-(homeHint.offsetHeight||60)):(r.bottom+10))+'px';
  homeHint.classList.add('show');b.classList.add('nudge');setTimeout(()=>hideHomeHint(false),12000);}
addEventListener('resize',()=>hideHomeHint(false));
// a random top never in (almost) the skin's colour: a peach top on light skin read as no top at all (Vera, 5 Dec 2026)
function lookApart(l){const rgb=h=>[1,3,5].map(i=>parseInt(String(h).slice(i,i+2),16)||0),d=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);};
  for(let k=0;k<12&&d(l.skin,l.top)<90;k++)l.top=pick(OPT.top);}
document.getElementById('rnd').onclick=()=>{const L=me().look;['skin','hair','hairColor','top','bottom','bottomColor','acc','hat','feet'].forEach(k=>L[k]=pick(OPT[k]));lookApart(L);if(L.g==='m'){Object.assign(L,bodyLook('m',L));L.bottom=pick(['pants','shorts']);}else if(L.g==='f')Object.assign(L,bodyLook('f',L));buildCreator();wxHopT=performance.now();};
document.getElementById('done').onclick=closeCreator;
const help=document.getElementById('help');
document.getElementById('bHelp').onclick=()=>{renderNeighbours();help.classList.add('show');};
document.getElementById('helpOk').onclick=()=>help.classList.remove('show');
const gardensM=document.getElementById('gardens');
document.getElementById('bGardens').onclick=()=>fbkOpen();
document.getElementById('gClose').onclick=()=>gardensM.classList.remove('show');
document.getElementById('bHome').onclick=()=>{hideHomeHint(true);goHome();};
function closeModals(){if(typeof coM!=='undefined'&&coM.classList.contains('show'))coClose();shopM.classList.remove('show');arcM.classList.remove('show');if(fishM.classList.contains('show'))closeAquarium();document.querySelectorAll('.modal.pgm.show').forEach(m=>m._close());compM.classList.remove('show');isleM.classList.remove('show');lineM.classList.remove('show');if(quizM.classList.contains('show'))closeQuiz();if(c4M.classList.contains('show'))closeC4();dashM.classList.remove('show');focusM.classList.remove('show');booksM.classList.remove('show');if(creator.classList.contains('show'))closeCreator();help.classList.remove('show');gardensM.classList.remove('show');addM.classList.remove('show');
  if(typeof closeModal==='function')document.querySelectorAll('.modal.show').forEach(closeModal);}   // anything not listed above (groups, the world map, …)

/* ================= gardens (visiting) ================= */
function renderNeighbours(){
  const mine=document.getElementById('gMine'); mine.hidden=!home||!!visiting; if(mine.hidden) return;
  document.getElementById('gSB').checked=home.sb!==false;
  const box=document.getElementById('nbList'); box.innerHTML='';
  (home.nb||[]).forEach((n,i)=>{const r=document.createElement('div');r.className='nbrow';const a=document.createElement('a');a.href=n.u;a.target='_blank';a.rel='noopener';a.textContent=n.n+'’s garden ↗';
    const x=document.createElement('button');x.className='btn';x.type='button';x.textContent='×';x.onclick=()=>{home.nb.splice(i,1);persist();renderNeighbours();};
    r.appendChild(a);r.appendChild(x);box.appendChild(r);});
}
document.getElementById('nbAdd').addEventListener('submit',e=>{e.preventDefault();if(!home)return;
  const n=document.getElementById('nbN').value.trim(),u=document.getElementById('nbU').value.trim();
  if(!/^https:\/\//.test(u)){document.getElementById('nbU').focus();return;}
  home.nb=(home.nb||[]).concat([{n:(n||'Friend').slice(0,30),u:u.slice(0,300)}]).slice(0,10);
  document.getElementById('nbN').value='';document.getElementById('nbU').value='';persist();renderNeighbours();});

document.getElementById('gSB').addEventListener('change',e=>{if(!home)return;home.sb=e.target.checked;persist();writePubBooks();});
// friendship = both sides have each other in their (public) fr list; adding someone is sending them a request
function addFriend(id){if(!home||!id||id===myId)return;home.fr=home.fr||[];if(!home.fr.includes(id)){home.fr.push(id);home.frT=Object.assign({},home.frT,{[id]:Date.now()});home.fdecl=(home.fdecl||[]).filter(x=>x!==id);persist();
  // tell them (their friend book updates right away) once my garden with the new friend list is saved
  setTimeout(()=>{try{flushSave();}catch(e){}setTimeout(()=>{if(window.__gardens)window.__gardens.ping(id);},1200);},50);}}
function isListed(){return !!home&&(home.listed===undefined?!!home.owner:!!home.listed);}
/* the small page invite/ only carries the picture a chat app shows for the link, then it leads on to ?g=…&n=… (the name for the card before the login) */
const inviteUrl=()=>location.origin+location.pathname.replace(/[^/]*$/,'')+'invite/?g='+encodeURIComponent(myId||'')+'&n='+encodeURIComponent(home&&home.name||'');
// invite links: ?g=<garden id> brings a friend straight into that garden and remembers it as a friend
let inviteId='';try{inviteId=new URLSearchParams(location.search).get('g')||localStorage.getItem('garden-invite')||'';}catch(e){}
function handleInvite(){
  if(!inviteId||!myId||stayHome)return false; if(inviteId===myId){inviteId='';try{localStorage.removeItem('garden-invite');}catch(e){}return false;}
  const gd=gardensList.find(x=>x.id===inviteId); if(!gd){if(!gLoading)refreshGardens();return false;}
  if(home&&!home.inv){home.inv=gd.id;}addFriend(gd.id);
  inviteId='';try{localStorage.removeItem('garden-invite');localStorage.removeItem('garden-invite-n');history.replaceState(null,'',location.pathname+location.hash);}catch(e){}
  ownerVisited=true;visiting={id:gd.id,data:gd.data};visBooksFor=null;if(started)enterGarden();toast('Welcome to '+gd.data.name+"'s garden 🌱",3000);return true;
}
function visit(gd){visiting={id:gd.id,data:gd.data};visBooksFor=null;enterGarden();refreshGarden(gd.id);}
let stayHome=false;
function goHome(){if(!home)return;stayHome=true;if(home.created&&!home.hs){home.hs=true;persist();}visiting=null;enterGarden();}
const bJump=document.getElementById('bJump');
// the "Skills ↓" button is gone (Sisi, 6 Dec 2026: the game is no longer mainly a habit tracker); you walk down instead.
// The jump itself stays for the tests: window.__toLower().
function updateJump(){bJump.hidden=true;}
window.__toLower=()=>{av.target=null;av.x=120;av.y=428;av.back=false;camY=clamp(av.y+OY-H*.4,0,Math.max(0,TH-H));camR=-1;};   /* the lower garden: pool, seesaw, pond (the farm: __area('farm')) */
// for the tests since the projects left the screen (11 Dec 2026): what the saved garden here holds, and a save like any change makes
window.__homeCodes=()=>(home&&home.projects||[]).map(p=>p.code).join();window.__saveNow=()=>{if(home){home.saved=Date.now();persist();}};
bJump.onclick=()=>focusArea(camR<=(TH-H)/2?'farm':'garden');   /* down to the farm, or back up to the cottage */
function enterGarden(){
  slide=null;pendSlide=false;
  riding=false;pendRide=false;
  av.swim=false;av.jump=null;
  if(moving)endMove();
  if(scene==='house')exitHouse();
  if(scene==='thought')exitGxAll();
  if(scene==='group')exitGrp();
  if(scene==='island')exitIsland();
  syncRoom();
  returnOutdoors();av.water=0;closePanel();
  document.getElementById('title').style.opacity=1;
  rebuildLabels();refreshChrome();
}

