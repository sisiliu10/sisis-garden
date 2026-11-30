/* ================= group gardens: one shared garden for a course, a community or a cohort ================= */
// Separate from your own garden and from the island. Everyone in the group has one bed for their goal and
// waters it after working on it (a short note). Each member keeps their part in their own doc
// gardens/<uid>/x/grp-<gid>; the person who founds the group also stores its name there.
const GRW=232,GRH=200,GR_GATE={x:116,y:188},GR_BOARD={x:200,y:46};
let grpId=null,grpMembers=[],grpLoaded=0,grpBusy=false,grpT=0,grpSig='',grpOX=0,grpOY=0,grpMine=[],grpMode='';
function grpOrigin(){grpOX=Math.floor((W-GRW)/2);grpOY=Math.max(46,Math.floor((H-GRH)/2));}
const grpOk=g=>typeof g==='string'&&/^[a-z0-9]{8}$/.test(g);
function grpNewId(){const a='abcdefghijkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<8;i++)s+=a[Math.floor(Math.random()*a.length)];return s;}
function grpClean(d){d=d&&typeof d==='object'?d:{};return {meta:d.meta&&typeof d.meta==='object'?{n:str(d.meta.n,40),d:str(d.meta.d,120),by:str(d.meta.by,64),at:num(d.meta.at,0)}:null,
  name:str(d.name,14)||'Jemand',look:cleanLook(d.look),goal:str(d.goal,60),at:num(d.at,0),left:!!d.left,
  log:(Array.isArray(d.log)?d.log:[]).filter(x=>x&&typeof x==='object').slice(-30).map(x=>({t:num(x.t,0),x:str(x.x,140)}))};}
function grpMeta(){const m=grpMembers.filter(p=>p.meta&&p.meta.by===p.uid).sort((a,b)=>a.meta.at-b.meta.at)[0];return m?m.meta:{n:'Gruppe',d:''};}
function grpMe(){return grpMembers.find(p=>p.me);}
async function grpLoad(){
  if(grpBusy||!grpId||!window.__grp)return;grpBusy=true;
  try{const rows=await window.__grp.load(grpId);if(Array.isArray(rows))grpMembers=rows.map(r=>Object.assign(grpClean(r.data),{uid:r.uid,me:r.me})).filter(p=>!p.left).sort((a,b)=>a.at-b.at);grpLoaded=Date.now();grpHudTxt();}catch(e){}
  grpBusy=false;
}
async function grpSaveMe(p){if(!window.__grp||!grpId)return false;const o={g:grpId,name:(me().name||'Ich').slice(0,14),look:me().look,goal:p.goal||'',log:(p.log||[]).slice(-30),at:p.at||Date.now()};if(p.meta)o.meta=p.meta;return window.__grp.save(grpId,o);}
// beds: four per row, three rows
function grpBed(i){return {x:44+(i%4)*48,y:78+Math.floor(i/4)*42};}
function grpRecent(p,days){const c=Date.now()-days*864e5;return p.log.filter(x=>x.t>c).length;}
function grpToday(p){const d=new Date().toDateString();return p.log.filter(x=>new Date(x.t).toDateString()===d).length;}

/* ---------- entering and leaving ---------- */
async function enterGrp(gid){
  if(!grpOk(gid))return;if(!myId||!window.__grp){toast('Melde dich an, um Gruppen zu nutzen.',2600);return;}
  if(scene==='thought')exitGxAll();if(scene==='island')exitIsland();if(scene==='house')exitHouse();
  if(mySeat!==null)standUp();if(riding)dismount();riding=false;pendRide=false;slide=null;pendSlide=false;av.swim=false;av.jump=null;if(moving)endMove();
  grpId=gid;grpMembers=[];scene='group';grpOrigin();closePanel();editing=false;
  worldEl.style.visibility='hidden';bJump.hidden=true;setPrompt(null);grpHud.hidden=false;grpHudTxt();
  av.x=GR_GATE.x;av.y=GR_GATE.y-2;av.back=true;av.target={x:116,y:170};av.water=0;syncRoom();
  await grpLoad();
  if(grpId===gid&&!grpMe()){await grpSaveMe({goal:'',log:[],at:Date.now()});grpRemember(gid);await grpLoad();toast('Willkommen in „'+grpMeta().n+'“. Tipp dein Beet an und schreib dein Ziel rein.',3600);}
}
function exitGrp(){
  grpId=null;grpMembers=[];grpHud.hidden=true;grpM.classList.remove('show');
  scene='garden';worldEl.style.visibility='';av.x=120;av.y=216;av.back=false;av.target=null;camY=clamp(av.y+OY-H*.55,0,Math.max(0,TH-H));camR=-1;setPrompt(null);
  cat.x=av.x+14;cat.y=av.y+4;syncRoom();rebuildLabels();refreshChrome();
}
function grpRemember(gid){try{const a=JSON.parse(localStorage.getItem('garden-grp')||'[]').filter(x=>x!==gid);a.unshift(gid);localStorage.setItem('garden-grp',JSON.stringify(a.slice(0,20)));}catch(e){}}

/* ---------- walking around ---------- */
function grpBlocked(x,y){
  if(Math.abs(x-GR_GATE.x)<8&&y>180&&y<196)return false;
  if(x<14||x>GRW-14||y<40||y>184)return true;
  if(Math.abs(x-GR_BOARD.x)<11&&y>GR_BOARD.y-4&&y<GR_BOARD.y+3)return true;
  for(let i=0;i<Math.min(12,grpMembers.length);i++){const b=grpBed(i);if(Math.abs(x-b.x)<16&&y>b.y-6&&y<b.y+3)return true;}
  return false;
}
function grpThings(){
  const out=[];grpMembers.slice(0,12).forEach((p,i)=>{const b=grpBed(i);out.push({x:b.x,y:b.y+8,r:13,p:p.me?(grpToday(p)?'Dein Beet':'Gießen: was hast du heute gemacht?'):p.name+'s Beet ansehen',k:'E',a:()=>grpOpenBed(p)});});
  out.push({x:GR_BOARD.x,y:GR_BOARD.y+9,r:13,p:'Pinnwand lesen',k:'E',a:()=>grpOpenBoard()});
  out.push({x:GR_GATE.x,y:GR_GATE.y,r:9,p:'Zurück in deinen Garten',k:'↓',a:()=>exitGrp()});
  return out;
}
function grpNear(){let best=null,bd=1e9;for(const o of grpThings()){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<o.r&&d<bd){bd=d;best=o;}}return best;}
function grpUpdate(dt){
  if(av.y>192){exitGrp();return;}
  const o=grpNear();if(o&&!av.moving)setPrompt(o.p,o.k);else setPrompt(null);
  // someone watered: load right away; otherwise look again every 20 s
  let sig='';roomPeers().forEach(p=>{if(!p.isMe&&p.presence&&p.presence.s==='r')sig+=p.peer+':'+(p.presence.gl||0)+',';});
  if(sig!==grpSig){const grew=grpSig&&sig.length>=grpSig.length;grpSig=sig;if(grew)grpLoad();}
  grpT+=dt;if(grpT>20){grpT=0;grpLoad();}
  {const ty=Math.round(innerHeight-Math.max(grpHud.offsetHeight+48,Math.round(grpOY*S-10)))+'px';if(grpHud.style.bottom!==ty)grpHud.style.bottom=ty;}
}
function grpAct(){const o=grpNear();if(o)o.a();}
function grpPointer(lx,ly){
  for(const o of grpThings()){if(Math.abs(lx-o.x)<13&&ly>o.y-24&&ly<o.y+6){if(Math.hypot(av.x-o.x,av.y-o.y)<o.r){o.a();return;}av.target={x:o.x,y:o.y,onArrive:()=>o.a()};return;}}
  let tx=lx,ty=ly;if(grpBlocked(tx,ty)){for(let k=1;k<=14;k++){const x=av.x+(lx-av.x)*(1-k/15),y=av.y+(ly-av.y)*(1-k/15);if(!grpBlocked(x,y)){tx=x;ty=y;break;}}}
  av.target={x:tx,y:ty};
}

/* ---------- drawing ---------- */
const GR_FLOWER=['#e8506c','#f2c94c','#c98aff','#4fb3e8','#ff9a3c','#ffffff'];
function drawGrpBed(p,i,t){
  const {x,y}=grpBed(i),n=grpRecent(p,14),last=p.log.length?p.log[p.log.length-1].t:0,dry=last&&Date.now()-last>3*864e5,st=Math.min(5,n);
  ell(x,y+2,17,3,'rgba(30,58,30,.25)');R(x-15,y-6,30,8,'#8a5a36');R(x-14,y-6,28,2,'#a8714a');R(x-13,y-4,26,5,dry?'#8a6a4a':'#5a3a22');
  if(p.me){R(x-16,y-7,32,1,'#f2c94c');}
  const c=GR_FLOWER[hashStr(p.uid||p.name)%GR_FLOWER.length];
  if(!p.log.length){R(x,y-6,1,2,'#6fc25a');return;}
  for(let k=0;k<Math.max(1,Math.ceil(st/2)+1);k++){const px=x-8+k*8,h=4+st*3-(k%2)*2,sway=Math.round(Math.sin(t*1.5+k+i)*.6);
    if(dry){R(px,y-5-h/2,1,h/2,'#a8a060');R(px+1,y-5-h/2,2,1,'#a8a060');continue;}
    R(px+sway,y-4-h,1,h,'#4f9e3f');R(px+1+sway,y-2-h/2,2,1,'#6fc25a');R(px-2+sway,y-h/2,2,1,'#6fc25a');
    if(st>=3){R(px-1+sway,y-7-h,3,3,c);R(px+sway,y-6-h,1,1,'#f2c94c');}}
  if(grpToday(p))R(x+12,y-10,2,3,'#4fb3e8');
}
function renderGrp(t){
  grpOrigin();g.fillStyle='#9cc8f1';g.fillRect(0,0,W,grpOY+26);g.fillStyle='#5aa84a';g.fillRect(0,grpOY+26,W,6);g.fillStyle='#7dc46c';g.fillRect(0,grpOY+32,W,H);
  g.save();g.translate(grpOX,grpOY);
  R(0,0,GRW,GRH,'#7dc46c');R(0,0,GRW,30,'#9cc8f1');R(0,26,GRW,6,'#5aa84a');
  const r=rng(17);for(let i=0;i<110;i++){const x=Math.floor(r()*GRW),y=34+Math.floor(r()*160);R(x,y,1,2,'#6bb35c');}
  R(108,150,16,50,'#d8c08f');
  // fence with a gate
  for(let x=8;x<GRW-6;x+=6){if(Math.abs(x-116)<10)continue;R(x,34,2,8,'#c9a26e');R(x,184,2,8,'#c9a26e');}
  R(8,36,GRW-16,1,'#a8814e');R(8,40,GRW-16,1,'#a8814e');R(8,186,96,1,'#a8814e');R(8,190,96,1,'#a8814e');R(128,186,96,1,'#a8814e');R(128,190,96,1,'#a8814e');
  for(let y=40;y<186;y+=6){R(8,y,2,6,'#c9a26e');R(GRW-10,y,2,6,'#c9a26e');}
  const list=[];
  grpMembers.slice(0,12).forEach((p,i)=>{const b=grpBed(i);list.push({y:b.y,d:()=>drawGrpBed(p,i,t)});});
  list.push({y:GR_BOARD.y,d:()=>{const x=GR_BOARD.x,y=GR_BOARD.y;R(x-1,y-6,2,8,'#7a4a2c');R(x-11,y-20,22,15,'#a8714a');R(x-10,y-19,20,13,'#e8d4a8');
    const n=Math.min(4,grpFeed().length);for(let i=0;i<n;i++)R(x-8+(i%2)*9,y-17+Math.floor(i/2)*6,7,4,['#fff6b0','#ffd1dc','#d6f3ff','#e2ffd0'][i]);}});
  list.push({y:av.y,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;drawAvatar(g,av.x,av.y,me().look,{run:rn,frame:fr,back:av.back,blink:(t%4)<.12,t});}});
  const peers=livePeers().filter(p=>p.scene==='group');
  peers.forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{run:p.run&&p.moving,frame:p.moving?[1,0,2,0][Math.floor(t*8+p.x)%4]:0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(av.target){const tx=Math.round(av.target.x),ty=Math.round(av.target.y);R(tx-2,ty,1,1,'#fff');R(tx+2,ty,1,1,'#fff');R(tx,ty-1,1,1,'#fff');R(tx,ty+1,1,1,'#fff');}
  g.restore();
  // names under the beds, and the people walking around
  const tags=peers.map(p=>({id:p.id,name:p.name,x:p.x,y:p.y}));
  grpMembers.slice(0,12).forEach((p,i)=>{const b=grpBed(i);tags.push({id:'bed-'+i,name:p.me?'Du':p.name,x:b.x,y:b.y+38});});
  placeTags(tags,(x,y)=>[(grpOX+x)*S,(grpOY+y)*S]);
}

/* ---------- top line: name, people, invite ---------- */
const grpHud=document.createElement('div');grpHud.id='grpHud';grpHud.hidden=true;
grpHud.innerHTML='<div class="gr1" id="grpN"></div><div class="gr2"><span id="grpC"></span> <button type="button" class="blink" id="grpInv">Einladen</button></div>';
document.body.appendChild(grpHud);
function grpHudTxt(){const m=grpMeta(),n=grpMembers.length;document.getElementById('grpN').textContent=m.n;document.getElementById('grpC').textContent=n===1?'1 Person':n+' Leute';}
grpHud.querySelector('#grpInv').onclick=async()=>{const u=location.origin+location.pathname+'?grp='+grpId;let ok=false;try{await navigator.clipboard.writeText(u);ok=true;}catch(e){}
  toast(ok?'Link kopiert. Wer ihn öffnet, kommt in eure Gruppe.':'Link: '+u,4000);};

/* ---------- the panel: list, found, water, look at a bed, board ---------- */
const grpM=document.createElement('div');grpM.className='modal';grpM.id='grpM';grpM.innerHTML='<div class="panel grpp" id="grpP"></div>';document.body.appendChild(grpM);
grpM.addEventListener('click',e=>{if(e.target===grpM)grpM.classList.remove('show');});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function grpDate(t){const d=new Date(t);return d.getDate()+'.'+(d.getMonth()+1)+'.';}
function grpLogHtml(list){return list.length?'<ul class="grlog">'+list.map(x=>'<li><b>'+esc(grpDate(x.t))+(x.n?' '+esc(x.n):'')+'</b> '+esc(x.x)+'</li>').join('')+'</ul>':'<p class="grnone">Noch nichts gegossen.</p>';}
async function openGroups(){
  if(!myId||!window.__grp){toast('Melde dich an, um Gruppen zu nutzen.',2600);return;}
  grpMode='list';const P=document.getElementById('grpP');
  P.innerHTML='<h2 class="askt">Gruppen</h2><p class="grlead">Ein gemeinsamer Garten für einen Kurs, eine Community oder eine Cohort. Jede Person hat dort ein Beet für ihr Ziel und gießt es, wenn sie daran gearbeitet hat.</p>'+
    '<div id="grList" class="grlist"><p class="grnone">Lädt…</p></div>'+
    '<form id="grNew" class="grnew"><div class="grk">Neue Gruppe</div><input class="inp" id="grName" maxlength="40" placeholder="Name, z. B. Bootcamp Herbst" required><input class="inp" id="grDesc" maxlength="120" placeholder="Worum geht es? (optional)"><button class="btn dark" type="submit">Gründen</button></form>'+
    '<p class="grnone">Zum Beitreten brauchst du einen Einladungslink.</p><button class="gclose" type="button" id="grX">Schließen</button>';
  grpM.classList.add('show');P.querySelector('#grX').onclick=()=>grpM.classList.remove('show');
  P.querySelector('#grNew').onsubmit=async e=>{e.preventDefault();const n=P.querySelector('#grName').value.trim().slice(0,40);if(!n)return;
    const gid=grpNewId(),d=P.querySelector('#grDesc').value.trim().slice(0,120);
    grpId=gid;const ok=await grpSaveMe({goal:'',log:[],at:Date.now(),meta:{n,d,by:myId,at:Date.now()}});grpId=null;
    if(!ok){toast('Konnte nicht speichern. Prüf deine Verbindung.',3000);return;}
    grpRemember(gid);grpM.classList.remove('show');enterGrp(gid);};
  let rows=null;try{rows=await window.__grp.mine();}catch(e){}
  const box=P.querySelector('#grList');if(!box||grpMode!=='list')return;
  const mine=(rows||[]).map(r=>({g:r.g,d:grpClean(r.data)})).filter(x=>grpOk(x.g)&&!x.d.left);
  if(!mine.length){box.innerHTML='<p class="grnone">Du bist noch in keiner Gruppe.</p>';return;}
  // names come from the founder's doc
  const names={};await Promise.all(mine.map(async x=>{if(x.d.meta){names[x.g]=x.d.meta.n;return;}try{const all=await window.__grp.load(x.g);const f=(all||[]).map(r=>grpClean(r.data)).find(d=>d.meta);if(f)names[x.g]=f.meta.n;}catch(e){}}));
  box.innerHTML='';mine.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='grrow';b.textContent=names[x.g]||'Gruppe';b.onclick=()=>{grpM.classList.remove('show');enterGrp(x.g);};box.appendChild(b);});
}
function grpOpenBed(p){
  const P=document.getElementById('grpP');grpMode='bed';
  if(!p.me){P.innerHTML='<h2 class="askt">'+esc(p.name)+'</h2><p class="grgoal">'+(p.goal?esc(p.goal):'Noch kein Ziel eingetragen.')+'</p>'+grpLogHtml(p.log.slice(-6).reverse())+'<button class="gclose" type="button" id="grX">Schließen</button>';}
  else{P.innerHTML='<h2 class="askt">Dein Beet</h2><form id="grW" class="grnew"><div class="grk">Dein Ziel in dieser Gruppe</div><input class="inp" id="grGoal" maxlength="60" placeholder="z. B. Jeden Tag 30 Minuten Python" value="'+esc(p.goal)+'">'+
    '<div class="grk">Was hast du heute dafür gemacht?</div><textarea class="inp" id="grTxt" maxlength="140" rows="3" placeholder="Kurz und ehrlich, das reicht"></textarea><button class="btn dark" type="submit">Gießen</button></form>'+
    grpLogHtml(p.log.slice(-5).reverse())+'<button class="gclose" type="button" id="grX">Schließen</button>';
    P.querySelector('#grW').onsubmit=async e=>{e.preventDefault();const goal=P.querySelector('#grGoal').value.trim().slice(0,60),txt=P.querySelector('#grTxt').value.trim().slice(0,140);
      if(!txt&&goal===p.goal){grpM.classList.remove('show');return;}
      if(txt&&grpToday(p)>=3){toast('Für heute ist genug gegossen. Morgen wieder.',2600);return;}
      const np=Object.assign({},p,{goal,log:txt?p.log.concat([{t:Date.now(),x:txt}]):p.log});
      const ok=await grpSaveMe(np);if(!ok){toast('Konnte nicht speichern. Prüf deine Verbindung.',3000);return;}
      grpM.classList.remove('show');if(txt){try{Sfx.water();}catch(e){}const i=grpMembers.indexOf(p),b=grpBed(Math.max(0,i));for(let k=0;k<6;k++)spawn({kind:'spark',x:b.x+(Math.random()*20-10),y:b.y-12,vy:-10,life:.6});}
      await grpLoad();syncRoom();};}
  P.querySelector('#grX').onclick=()=>grpM.classList.remove('show');grpM.classList.add('show');
}
function grpFeed(){const all=[];grpMembers.forEach(p=>p.log.forEach(x=>all.push({t:x.t,x:x.x,n:p.me?'Du':p.name})));return all.sort((a,b)=>b.t-a.t).slice(0,20);}
function grpOpenBoard(){const P=document.getElementById('grpP'),m=grpMeta();grpMode='board';
  P.innerHTML='<h2 class="askt">'+esc(m.n)+'</h2>'+(m.d?'<p class="grlead">'+esc(m.d)+'</p>':'')+'<div class="grk">Zuletzt gegossen</div>'+grpLogHtml(grpFeed())+'<button class="gclose" type="button" id="grX">Schließen</button>';
  P.querySelector('#grX').onclick=()=>grpM.classList.remove('show');grpM.classList.add('show');}

/* ---------- invite links: ?grp=<id> ---------- */
(function(){let gid=null;try{gid=new URLSearchParams(location.search).get('grp');}catch(e){}if(!grpOk(gid))return;
  const tick=setInterval(()=>{if(typeof started==='undefined'||!started||!myId||!window.__grp)return;clearInterval(tick);
    try{const u=new URL(location.href);u.searchParams.delete('grp');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}
    enterGrp(gid);},700);
  setTimeout(()=>clearInterval(tick),10*60*1000);})();
