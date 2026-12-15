/* ================= focus desk: sit down at your desk, pick one thing, the timer keeps you company ================= */
// you sit on the chair in front of the computer, back to the room. A session runs on its own clock (timestamps), so it
// keeps going in another tab, on the phone in your pocket or after a reload, and it is saved in the private garden doc.
// A session of 10 minutes or more on a project or skill waters it, like logging work by hand.
const DESK={x:60,y:92};                 // where you stand to sit down (and stand up again)
const FO_LENS=[15,25,50,90];
let FOL=null;try{FOL=cleanFocus(JSON.parse(localStorage.getItem('garden-focus')));}catch(e){}if(!FOL)FOL=cleanFocus(null);
let foUi=null, foTO=0, foKey='', foPick=null, foMin=25;
const TITLE0=document.title;
// which tab started the session (kept over a reload of the same tab, a new tab gets its own)
let FO_TAB='';try{FO_TAB=sessionStorage.getItem('garden-fo-tab')||'';if(!FO_TAB){FO_TAB=Math.random().toString(36).slice(2,10);sessionStorage.setItem('garden-fo-tab',FO_TAB);}}catch(e){FO_TAB='t';}
const focusM=document.getElementById('focusM'), foHud=document.getElementById('foHud');
const $fo=id=>document.getElementById(id);

function foData(){if(home){if(!home.fo)home.fo=cleanFocus(null);return home.fo;}return FOL;}
function foSave(){if(home)persist();else try{localStorage.setItem('garden-focus',JSON.stringify(FOL));}catch(e){}}
function foRun(){const r=foData().run;return r&&r.d>0?r:null;}
function foLeft(r){return r.end?Math.max(0,r.end-Date.now()):Math.max(0,r.left);}
// a stopwatch (up) counts the time you sat there, from 00:01; the old countdown sessions show the time left
function foShow(r){return r.up?r.d-foLeft(r):foLeft(r);}
function foRunning(){const r=foRun();return !!(r&&r.end);}
function foBreakLen(d){return clamp(Math.round(d/60000/5),5,15);}
function mmss(ms){const s=Math.ceil(ms/1000),m=Math.floor(s/60);return String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function fmtMin(m){m=Math.round(m);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return r?h+'h '+r+'min':h+'h';}
function hhmm(t){return new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});}
function foOwnItems(){return home?home.projects.concat(home.skills||[]):[];}

/* ---------- the session ---------- */
// every session is a stopwatch now: it counts up while you sit, at most 3 hours (then it ends and logs them)
function foStart(l,p){
  const d=foData(),now=Date.now(),mins=180;
  d.run={s:now,d:mins*60000,end:now+mins*60000,left:0,l:str(l,24)||'Focus',p:str(p,24),up:1,tab:FO_TAB};
  d.last={l:d.run.l,p:d.run.p,d:mins};
  foUi=null;foSave();foSchedule();foPaint();lastPres='';
  try{Snd.unlock();Lofi.mood('focus');if(musicWanted&&!Lofi.on)Lofi.start();}catch(e){}
}
// sitting down starts a plain timer right away (no project; the length you used last, or 25 min).
// A project can be picked afterwards on the card, then the session waters it.
function foAutoStart(){foPick={l:'Focus',p:''};foOther=false;foStart('Focus','');}
// change what the running session is about, or how long it is, without starting over
function foRetarget(l,p){const d=foData(),r=foRun();if(!r)return;r.l=str(l,24)||'Focus';r.p=str(p,24);d.last={l:r.l,p:r.p,d:Math.round(r.d/60000)};foSave();foPaint();lastPres='';}
function foSetLen(mins){const d=foData(),r=foRun();if(!r)return;const done=r.d-foLeft(r),nd=clamp(Math.round(mins),5,180)*60000,left=Math.max(0,nd-done);
  r.d=nd;if(r.end)r.end=Date.now()+left;else r.left=left;d.last={l:r.l,p:r.p,d:Math.round(nd/60000)};foSave();foSchedule();foPaint();lastPres='';}
function foPause(){const r=foRun();if(!r||!r.end)return;r.left=foLeft(r);r.end=0;r.ps=Date.now();foSave();foSchedule();foPaint();lastPres='';}
function foResume(){const r=foRun();if(!r||r.end)return;r.end=Date.now()+r.left;r.left=0;delete r.ps;foSave();foSchedule();foPaint();lastPres='';}
// full: the timer ran out (now or while you were away); otherwise you stopped early and the minutes so far count
// at: count only up to this time (a session left behind by a reload counts until the last moment you sat there)
function foFinish(full,quiet,at){
  const d=foData(),r=d.run;if(!r)return;
  const now=Date.now(),away=full&&r.end>0&&now-r.end>60000,
    done=full?r.d:(at!==undefined&&r.end?clamp(at-(r.end-r.d),0,r.d):r.d-foLeft(r)),m=Math.round(done/60000);
  d.run=null;let wp=null;
  if(m>=1){if(!d.log.some(e=>e.s===r.s)){d.log.push({s:r.s,e:full&&r.end?Math.min(r.end,now):at!==undefined?Math.max(r.s,at):now,m,l:r.l,p:r.p});if(d.log.length>400)d.log.splice(0,d.log.length-400);}
    if(r.p&&m>=10)wp=foWater(r.p,m);}
  foSave();lastPres='';
  if(full&&!(away&&now-r.end>15*60000)){foUi={k:'done',m,l:r.l,wp:wp?wp.code:'',b:foBreakLen(r.d),again:{l:r.l,p:r.p,d:Math.round(r.d/60000)}};if(!away)foChime(false);}
  else{foUi=null;if(m>=1)toast((away?`Your focus session ended while you were away. Logged ${fmtMin(m)}.`:`Logged ${fmtMin(m)}${r.l?' on '+r.l:''}.`)+(wp?` ${wp.code} is watered.`:''),4200);
    else if(!away&&!quiet)toast('Stopped. Under a minute, so nothing was logged.',3200);}
  foSchedule();foPaint();if(focusM.classList.contains('show'))renderFocus();
}
// the same as logging work on the plant by hand: fresh water, a line in its log, a little growth and the daily coins
function foWater(pid,m){
  const p=foOwnItems().find(x=>x.id===pid);if(!p)return null;
  const L=home.logs[p.id]||(home.logs[p.id]=[]);L.push({t:Date.now(),text:'Focus, '+fmtMin(m)});if(L.length>LOG_MAX)L.splice(0,L.length-LOG_MAX);
  p.w=100;p.t=Date.now();p.last=Date.now();if(p.progress<100)p.progress=Math.min(100,p.progress+4);
  if(!home.cat&&streakDays()>=7)home.cat=true;
  try{coinsForWatering(p);}catch(e){}
  try{refreshLabels();}catch(e){}
  return p;
}
function foBreak(mins){foUi={k:'brk',end:Date.now()+mins*60000};foSchedule();foPaint();}
// one timeout for the exact end, set from the tap that started it: background tabs keep those on time
function foSchedule(){clearTimeout(foTO);foTO=0;const r=foRun();const at=r&&r.end?r.end:foUi&&foUi.k==='brk'?foUi.end:0;
  foKey=r?r.s+':'+r.end:'';if(at)foTO=setTimeout(foCheck,Math.max(0,at-Date.now())+80);}
function foCheck(){const r=foRun();
  if(r&&r.end&&r.end<=Date.now()){foFinish(true);return;}
  if(foUi&&foUi.k==='brk'&&foUi.end<=Date.now()){foUi={k:'over'};foChime(true);foSchedule();foPaint();return;}}

// a soft bell, also when the game is in a background tab (the shared sound is already running then)
function foChime(brk){
  const c=Snd.started()&&Snd.get();if(!c)return;if(c.state==='suspended'){try{c.resume();}catch(e){}}
  const t0=c.currentTime+.03,out=c.createGain();out.gain.value=1;out.connect(c.destination);
  const echo=c.createDelay();echo.delayTime.value=.22;const fb=c.createGain();fb.gain.value=.3;out.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(c.destination);
  (brk?[[784,0],[1047,.22]]:[[1047,0],[1319,.2],[1568,.4],[2093,.68]]).forEach(([f,dt],i,a)=>{const t=t0+dt,long=i===a.length-1;
    [['triangle',.09],['sine',.06]].forEach(([ty,v],k)=>{const o=c.createOscillator(),g2=c.createGain();o.type=ty;o.frequency.value=f*(k?2.01:1);
      g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(k?v*.35:v,t+.008);g2.gain.exponentialRampToValueAtTime(.0004,t+(long?1.8:.9));
      o.connect(g2);g2.connect(out);o.start(t);o.stop(t+(long?1.9:1));});});
}

/* ---------- sitting down ---------- */
function deskSpot(){const [dx,dy]=hbOff('desk');DESK.x=60+dx;DESK.y=92+dy;}   /* the desk can be dragged (10-coins.js) */
function sitDesk(card){
  if(visiting||scene!=='house')return;deskSpot();
  napping=false;napT=0;deskSit=true;av.x=DESK.x;av.y=DESK.y;av.target=null;av.moving=false;lastPres='';
  try{Sfx.chair();}catch(e){}
  // no card first: you sit down and the timer runs (tap the computer to pause, stop or pick a project).
  // It only runs while you sit: getting up ends the session (the minutes are logged), the next time starts at 00:00.
  if(card!==false){const r=foRun();if(!r)foAutoStart();else if(!r.end)foResume();}
}
function standDesk(){if(!deskSit)return;deskSit=false;av.x=DESK.x;av.y=DESK.y;lastPres='';}
function openFocus(){if(visiting)return;renderFocus();focusM.classList.add('show');}
function closeFocus(){focusM.classList.remove('show');}

/* ---------- the card at the desk: what, how long, start; today's sessions ---------- */
function foChoices(){
  const d=foData(),own=foOwnItems().slice().sort((a,b)=>(b.last||0)-(a.last||0)).slice(0,8).map(p=>({l:p.code,p:p.id,t:p.name}));
  const gen=['Read','Write','Study'].map(l=>({l,p:''}));
  const all=own.concat(gen.filter(x=>!own.some(o=>o.l.toLowerCase()===x.l.toLowerCase())));
  if(d.last&&d.last.l&&!all.some(x=>x.l.toLowerCase()===d.last.l.toLowerCase())&&!(d.last.p&&!foOwnItems().some(o=>o.id===d.last.p)))all.unshift({l:d.last.l,p:d.last.p});
  return all;
}
let foCardSig='',foOther=false;
function foCardTick(){const r=foRun(),el=$fo('foLeftT');if(!r||!el){if(focusM.classList.contains('show')&&!!r!==!$fo('foNow').hidden)renderFocus();return;}
  const sig=r.s+':'+r.end+':'+Math.floor((r.d-foLeft(r))/60000);if(sig!==foCardSig){renderFocus();return;}
  const tx=r.up?(r.end?mmss(foShow(r)):`paused at ${mmss(foShow(r))}`):r.end?`${mmss(foLeft(r))} left`:`paused, ${mmss(foLeft(r))} left`;if(el.textContent!==tx)el.textContent=tx;}
function renderFocus(){
  const d=foData(),r=foRun();foCardSig=r?r.s+':'+r.end+':'+Math.floor((r.d-foLeft(r))/60000):'';
  $fo('foGo').hidden=!!r;$fo('foNow').hidden=!r;
  if(r&&!focusM.classList.contains('show')){foPick={l:r.l,p:r.p};foOther=false;foMin=Math.round(r.d/60000);}
  if(r){
    const now=$fo('foNow');now.textContent='';
    const t=document.createElement('div');t.className='fonow';const b=document.createElement('b');b.textContent=r.l||'Focus';t.appendChild(b);
    const lt=document.createElement('span');lt.id='foLeftT';lt.textContent=r.up?(r.end?mmss(foShow(r)):`paused at ${mmss(foShow(r))}`):r.end?`${mmss(foLeft(r))} left`:`paused, ${mmss(foLeft(r))} left`;t.appendChild(lt);now.appendChild(t);
    const bs=document.createElement('div');bs.className='dbtns';
    const pb=document.createElement('button');pb.type='button';pb.className='btn';pb.textContent=r.end?'Pause':'Resume';pb.onclick=()=>{r.end?foPause():foResume();renderFocus();};
    const sb=document.createElement('button');sb.type='button';sb.className='btn';sb.textContent='Stop and log it';sb.onclick=()=>{foFinish(false);closeFocus();standDesk();};
    bs.appendChild(pb);bs.appendChild(sb);now.appendChild(bs);
  }
  {
    const ch=foChoices();if(r&&!ch.some(x=>x.l===r.l&&x.p===r.p))ch.unshift({l:r.l,p:r.p});
    if(!foPick)foPick=d.last&&ch.find(x=>x.l===d.last.l&&x.p===d.last.p)||ch[0]||null;
    if(d.last&&!focusM.classList.contains('show'))foMin=d.last.d;
    const wh=$fo('foWhat');wh.textContent='';
    const ownIn=$fo('foOwn');if(ownIn.value.trim())foOther=true;ownIn.hidden=!foOther;
    ch.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='foc'+(x.p?' proj':'');b.textContent=x.l;if(x.t)b.title=x.t+(x.p?', watered after 10 min':'');
      const on=!foOther&&foPick&&foPick.l===x.l&&foPick.p===x.p;b.setAttribute('aria-pressed',on?'true':'false');
      b.onclick=()=>{foPick=x;foOther=false;ownIn.value='';if(foRun())foRetarget(x.l,x.p);renderFocus();};wh.appendChild(b);});
    // something that is not in the list: a small + opens a text field
    const plus=document.createElement('button');plus.type='button';plus.className='foc foplus';plus.textContent='+';plus.setAttribute('aria-label','Something else');plus.setAttribute('aria-pressed',foOther?'true':'false');
    plus.onclick=()=>{foOther=!foOther;if(!foOther)ownIn.value='';renderFocus();if(foOther)ownIn.focus();};wh.appendChild(plus);
    $fo('foLen').hidden=true;   // no lengths to pick: it is a stopwatch
  }
  // today, the way a day planner shows it: from, to, what, how long
  const day=new Date();day.setHours(0,0,0,0);
  const td=d.log.filter(e=>e.s>=+day);const list=$fo('foToday');list.textContent='';
  const tot=td.reduce((a,e)=>a+e.m,0)+(r?Math.floor((r.d-foLeft(r))/60000):0);
  $fo('foSum').textContent=td.length||r?`${td.length+(r?1:0)} session${td.length+(r?1:0)===1?'':'s'}, ${fmtMin(tot)}`:'';
  $fo('foDay').hidden=!td.length&&!r;
  td.slice(r?-3:-4).forEach(e=>list.appendChild(foRow(hhmm(e.s)+'–'+hhmm(e.e),e.l,fmtMin(e.m))));
  if(r)list.appendChild(foRow(hhmm(r.s)+'–now',r.l,fmtMin(Math.floor((r.d-foLeft(r))/60000)),true));
}
function foRow(tm,l,mn,live){const row=document.createElement('div');row.className='fos'+(live?' live':'');
  const a=document.createElement('span');a.className='tm';a.textContent=tm;const b=document.createElement('b');b.textContent=l||'Focus';
  const c=document.createElement('span');c.className='mn';c.textContent=mn;row.appendChild(a);row.appendChild(b);row.appendChild(c);return row;}
function foPickNow(){
  const own=foOther?$fo('foOwn').value.trim():'';
  if(own){const p=foOwnItems().find(x=>x.code.toLowerCase()===own.toLowerCase()||x.name.toLowerCase()===own.toLowerCase());return {l:p?p.code:own.slice(0,24),p:p?p.id:''};}
  return foPick||{l:'Focus',p:''};
}
$fo('foGo').onclick=()=>{const pk=foPickNow();foPick=pk;foOther=false;$fo('foOwn').value='';closeFocus();foStart(pk.l,pk.p);};
$fo('foOwn').addEventListener('input',()=>{renderFocus();});
$fo('foOwn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(foRun()){const pk=foPickNow();foPick=pk;foOther=false;$fo('foOwn').value='';foRetarget(pk.l,pk.p);renderFocus();}else $fo('foGo').click();}if(e.key==='Escape'){e.stopPropagation();$fo('foOwn').blur();closeFocus();}});
// closing the card without a session running also gets you up from the desk
$fo('foClose').onclick=()=>{closeFocus();if(!foRun())standDesk();};
$fo('foDash').onclick=()=>{closeFocus();openDash();};

/* ---------- the timer at the top: big numbers, what you work on, pause and stop ---------- */
const FO_ICON={pause:'<rect x="2" y="1" width="2" height="8"/><rect x="6" y="1" width="2" height="8"/>',
  play:'<rect x="2" y="1" width="2" height="8"/><rect x="4" y="2" width="2" height="6"/><rect x="6" y="3" width="2" height="4"/><rect x="8" y="4" width="1" height="2"/>',
  stop:'<rect x="2" y="2" width="6" height="6"/>'};
let foShown='';
function foBtn(txt,fn,icon,dark){const b=document.createElement('button');b.type='button';
  if(icon){b.className='foi';b.setAttribute('aria-label',txt);b.title=txt;b.innerHTML='<svg viewBox="0 0 10 10" aria-hidden="true">'+FO_ICON[icon]+'</svg>';}
  else{b.className='btn'+(dark?' dark':'');b.textContent=txt;}
  b.onclick=e=>{e.stopPropagation();fn();};return b;}
function foPaint(){
  const r=foRun(),u=foUi;
  const k0=r?(r.end?'run':'pause'):u?u.k:'',k=k0==='run'||k0==='pause'?'':k0;
  document.body.classList.toggle('foOn',!!k);
  if(!k){if(!foHud.hidden){foHud.hidden=true;}foShown='';
    const tt=k0&&r?(r.end?mmss(foShow(r))+' '+(r.l||'Focus'):'Paused '+mmss(foShow(r))):k0==='brk'?'Break '+mmss(Math.max(0,u.end-Date.now())):TITLE0;
    if(document.title!==tt)document.title=tt;return;}
  foHud.hidden=false;foHud.dataset.k=k;
  const sig=k+'|'+(r?r.l:u.l||'')+'|'+(u&&u.k==='done'?u.m+u.wp:'');
  const tEl=$fo('foTime'),lEl=$fo('foLbl'),mEl=$fo('foMsg'),bEl=$fo('foBtns');
  if(sig!==foShown){foShown=sig;bEl.textContent='';mEl.textContent='';
    if(k==='run'||k==='pause'){lEl.textContent=k==='pause'?'Paused':r.l||'Focus';bEl.appendChild(foBtn(k==='run'?'Pause':'Resume',k==='run'?foPause:foResume,k==='run'?'pause':'play'));bEl.appendChild(foBtn('Stop and log it',()=>foFinish(false),'stop'));}
    else if(k==='brk'){lEl.textContent='Break';bEl.appendChild(foBtn('Skip',()=>{foUi=null;foSchedule();foPaint();}));}
    else if(k==='done'){const a=document.createElement('b');a.textContent=fmtMin(u.m)+' done.';mEl.appendChild(a);
      mEl.appendChild(document.createTextNode((u.wp?' '+u.wp+' is watered.':'')));const s=document.createElement('span');s.textContent='Time for a little break.';mEl.appendChild(s);
      bEl.appendChild(foBtn('Break, '+u.b+' min',()=>foBreak(u.b),null,true));bEl.appendChild(foBtn('Later',()=>{foUi=null;foPaint();}));}
    else if(k==='over'){const a=document.createElement('b');a.textContent='Break is over.';mEl.appendChild(a);const s=document.createElement('span');s.textContent='Ready for another round?';mEl.appendChild(s);
      bEl.appendChild(foBtn('Done',()=>{foUi=null;foPaint();},null,true));}
  }
  const timed=k==='run'||k==='pause'||k==='brk';$fo('foT').hidden=!timed;mEl.hidden=timed;
  {const bt=foHud.offsetTop+foHud.offsetHeight;if(bt!==foHud._b){foHud._b=bt;document.body.style.setProperty('--foB',bt+'px');}} // toasts go below the timer
  if(timed){const left=k==='brk'?Math.max(0,u.end-Date.now()):foShow(r),tx=mmss(left);if(tEl.textContent!==tx)tEl.textContent=tx;
    const tt=k==='brk'?'Break '+tx:k==='pause'?'Paused '+tx:tx+' '+(r.l||'Focus');if(document.title!==tt)document.title=tt;}
  else{const tt=k==='done'?'Time for a little break':TITLE0;if(document.title!==tt)document.title=tt;}
}
foHud.addEventListener('pointerdown',e=>e.stopPropagation());
// tap the time or the name to change what the session is about or how long it runs
$fo('foT').addEventListener('click',()=>{if(foRun()&&!visiting)openFocus();});

// four times a second: the numbers, the title, and anything that changed on the other device (phone and laptop share a session)
let foBooted=false,foWasSit=false,foHbT=0;
function foSitting(){return deskSit&&scene==='house'&&!visiting;}
// the stopwatch only runs while you sit at the desk: getting up (walking off, leaving the cottage, closing the page) ends it
addEventListener('pagehide',()=>{if(foSitting()&&foRun())foFinish(false,true);});
setInterval(()=>{
  if(!started||!bootSynced)return;   // first the saved garden from the server (see bootSynced)
  {const s=foSitting(),r=foRun();
    if(!s&&r){
      if(foWasSit)foFinish(false,true);
      // still running from before a reload of this tab (or from an older version), but nobody sits: end it, counted until the last second you sat there
      else if(r.tab===FO_TAB||!r.tab){let hb=null;try{hb=JSON.parse(localStorage.getItem('garden-fo-hb'));}catch(e){}
        foFinish(false,true,hb&&hb.s===r.s?num(hb.t,0):0);}
    }else if(s&&r&&Date.now()-foHbT>2000){foHbT=Date.now();try{localStorage.setItem('garden-fo-hb',JSON.stringify({s:r.s,t:foHbT}));}catch(e){}}
    foWasSit=s;}
  const r=foRun();
  if(!foBooted){foBooted=true;if(r&&r.end&&r.end<=Date.now()){foFinish(true);return;}foSchedule();}
  if((r?r.s+':'+r.end:'')!==foKey)foSchedule();
  if(r&&r.end&&r.end<=Date.now()-1500){foFinish(true);return;}
  if(foUi&&foUi.k==='brk'&&foUi.end<=Date.now()-1500){foCheck();return;}
  foPaint();
  if(focusM.classList.contains('show'))foCardTick();
},250);

/* ---------- drawing: the chair, you on it, and what the computer shows ---------- */
// what the screen shows: your own session in your own cottage, or the host's when you visit and they sit there
function deskScreen(){
  if(!visiting){const r=foRun();if(r)return {left:foLeft(r),d:r.d,pause:!r.end,up:!!r.up};if(foUi&&foUi.k==='brk')return {brk:true};return null;}
  const h=livePeers().find(p=>p.scene==='house'&&p.dk&&p.fo);if(!h)return null;
  const [end,d,left,up]=h.fo;return {left:end?Math.max(0,end-Date.now()):left,d,pause:!end,up:!!up};
}
const DIG3=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
function drawDigits3(n,x,y,c){String(n).split('').forEach((ch,i)=>{const b=DIG3[+ch];if(!b)return;for(let k=0;k<15;k++)if(b[k]==='1')R(x+i*4+k%3,y+Math.floor(k/3),1,1,c);});}
function drawDeskScreen(t,sc){
  R(50,36,21,12,'#22343f');
  if(sc.brk){ // a little cup with steam: break time
    R(57,41,6,5,'#f4ead2');R(63,42,2,2,'#f4ead2');R(58,42,4,1,'#c98a4e');const s=Math.floor(t*3)%2;R(58+s,38,1,2,'#9fb3bd');R(61-s,38,1,2,'#9fb3bd');return;}
  // minutes and seconds, 24:48 (from 100 minutes on just the minutes, they would not fit)
  const s=Math.ceil((sc.up?sc.d-sc.left:sc.left)/1000),mm=Math.floor(s/60),ss=s%60,G='#7cf08a';
  if(!sc.pause||Math.floor(t*2)%2){
    // 17 pixels wide (2+2 digits of 3, gaps of 1, the colon) on a 21-pixel screen: 2 pixels free on each side
    if(mm>=100){const w=String(mm).length*4-1;drawDigits3(mm,50+Math.floor((21-w)/2),38,G);}
    else{const a=String(mm).padStart(2,'0'),b=String(ss).padStart(2,'0'),x0=52;drawDigits3(a,x0,38,G);R(x0+8,39,1,1,G);R(x0+8,41,1,1,G);drawDigits3(b,x0+10,38,G);}}
  // under the time: a countdown fills its bar; the stopwatch shows a dot that moves once a second
  if(sc.up){R(52,45,17,1,'#2f4c58');R(52+s%17,45,1,1,G);}
  else{const k=sc.d?clamp(1-sc.left/sc.d,0,1):0;R(52,45,17,1,'#2f4c58');R(52,45,Math.round(17*k),1,G);}
}
function drawChairLow(){ // legs and seat; drawn before whoever sits on it
  g.globalAlpha=.16;ell(60,80,9,2,'#3a2416');g.globalAlpha=1;
  R(53,74,2,7,'#6a3f27');R(65,74,2,7,'#6a3f27');R(53,80,2,1,'#4a2e20');R(65,80,2,1,'#4a2e20');
  R(52,72,16,3,'#b07a4a');R(52,72,16,1,'#c99260');R(52,74,16,1,'#8a5a36');
}
function drawChairBack(){ // a low backrest with a pink cushion; drawn over the sitter, so head and shoulders stay visible
  R(53,67,2,6,'#8a5a36');R(65,67,2,6,'#8a5a36');
  R(52,66,16,2,'#8a5a36');R(52,66,16,1,'#a8714a');
  R(55,68,10,4,'#e8a3b5');R(55,68,10,1,'#f6c9d4');R(55,71,10,1,'#c97f93');R(55,68,1,4,'#d48ea2');
}
// sitting with your back to the room: only the part above the seat shows, the backrest covers the rest
function drawDeskSitter(look,t,busy){
  const bob=busy&&Math.sin(t*2.2)>.55?1:0;
  g.save();g.beginPath();g.rect(48,0,24,72);g.clip();   /* drawn inside the desk's own place (it can be dragged) */
  drawAvatar(g,60,76+bob,look,{back:true,frame:0,shadow:false,blink:false,t});
  g.restore();
}
function drawMug(t){R(41,47,4,5,'#f4ead2');R(45,48,1,2,'#f4ead2');R(41,47,4,1,'#ffffff');R(42,48,2,1,'#8a5a36');
  const s=Math.floor(t*2.5)%3;g.globalAlpha=.55;R(42+(s===1?1:0),43-s%2,1,2,'#ffffff');R(43-(s===2?1:0),41+s%2,1,2,'#ffffff');g.globalAlpha=1;}
