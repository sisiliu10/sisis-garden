/* ================= world UI ================= */
const labelsEl=document.createElement('div'); worldEl.appendChild(labelsEl);
const signEl=document.createElement('div'); signEl.className='sign'; signEl.textContent='SKILLS ↓'; worldEl.appendChild(signEl);
const signEl2=document.createElement('div'); signEl2.className='sign'; signEl2.textContent='TO-DOS ↓'; worldEl.appendChild(signEl2);
const signMine=document.createElement('div'); signMine.className='sign mine'; signMine.textContent='YOUR GARDEN'; signMine.hidden=true; worldEl.appendChild(signMine);
signMine.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();hideHomeHint(true);goHome();});
let labels={};
function rebuildLabels(){
  labelsEl.innerHTML=''; labels={};
  items().forEach(p=>{
    const el=document.createElement('div'); el.className='label';
    const n=document.createElement('div'); if(p.lk&&!visiting){el.classList.add('lk');n.innerHTML='<svg class="lki" viewBox="0 0 5 7" fill="currentColor"><rect x="1" y="0" width="3" height="1"/><rect x="0" y="1" width="1" height="2"/><rect x="4" y="1" width="1" height="2"/><rect x="0" y="3" width="5" height="4"/></svg>';n.appendChild(document.createTextNode(p.code));}else n.textContent=p.code; el.appendChild(n);
    const wb=document.createElement('div'); wb.className='wb'; wb.appendChild(document.createElement('i')); el.appendChild(wb);
    const [x,y]=posOf(p); el._x=(OX+x)*S; el.style.top=snapPx((OY+y+(p.bed?BED_H/2+2:3))*S);
    labelsEl.appendChild(el); labels[p.id]=el;
  });
  placeLabels(); refreshLabels();
}
// centre each label on its plant, on whole screen pixels (translateX(-50%) would leave half pixels and blur the text)
function placeLabels(){Object.values(labels).forEach(el=>{el.style.left=snapPx(el._x-el.offsetWidth/2);});}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>placeLabels());
function layoutWorldUI(){
  document.getElementById('title').style.top=snapPx(Math.round(Math.max(OY*.42+10,innerWidth<=480?46/S:0))*S);
  const sy=snapPx((OY+344)*S);
  signEl.style.left=snapPx((OX+63)*S); signEl.style.top=sy; signEl2.style.left=snapPx((OX+143)*S); signEl2.style.top=sy;
  signMine.style.left=snapPx((OX+5)*S); signMine.style.top=sy;
  rebuildLabels(); placeDialog();
}
function gardenAvg(gd){const ps=gd?gd.projects.concat(gd.skills||[]):[];return ps.length?ps.reduce((a,p)=>a+waterOf(p),0)/ps.length:100;}
function moodColor(avg){return avg>=60?'#e8506c':avg>=30?'#f0a43a':'#8b93a7';}
function refreshLabels(){
  items().forEach(p=>{const el=labels[p.id];if(!el)return;const w=shownWater(p);el.querySelector('i').style.width=w+'%';el.classList.toggle('low',w<35);el.classList.toggle('on',active===p);});
  const gd=V(), avg=Math.round(gardenAvg(gd));
  const mt=document.getElementById('moodTxt');
  if(visiting){mt.innerHTML='';const s=document.createElement('span');const vv=document.createElement('span');vv.className='long';vv.textContent='Visiting ';mt.appendChild(vv);s.textContent=gd.name;mt.appendChild(s);const l=document.createElement('span');l.className='long';l.textContent=`, ${avg}%`;mt.appendChild(l);}
  else{mt.innerHTML='';const s=document.createElement('span');s.textContent=me().name||'You';mt.appendChild(s);const l=document.createElement('span');l.className='long';l.textContent='’s garden';mt.appendChild(l);mt.appendChild(document.createTextNode(` ${avg}%`));}
  document.querySelector('#mood .h').style.color=moodColor(avg);
}
function refreshChrome(){
  const gd=V();
  document.getElementById('tName').textContent=(gd?gd.name:'My')+"'s";
  document.getElementById('tSub').textContent=visiting?'you are visiting':'';
  document.title=(gd?gd.name:'My')+"'s Garden";
  document.getElementById('bHome').hidden=!(visiting&&home); signMine.hidden=!(visiting&&home);
  document.getElementById('bAdd').hidden=!!visiting||!home||(home.projects.length>=SLOTS.length&&home.skills.length>=BED_SLOTS.length);
  const ban=document.getElementById('banner');
  if(!home&&!visiting){ban.hidden=true;}
  else if(!home){if(!banShown){banShown=true;ban.hidden=false;ban.textContent='You are visiting. Look around as much as you like; nothing here can be changed.';setTimeout(()=>{ban.hidden=true;},7000);}}
  else ban.hidden=true;
}

/* ================= locks: things only I can see ================= */
function lockSvg(open){
  const px=open?[[1,0,3],[0,1,1],[0,2,1],[4,1,1]]:[[1,0,3],[0,1,1],[4,1,1],[0,2,1],[4,2,1]];
  let r='';px.forEach(([x,y,w])=>r+=`<rect x="${x}" y="${y}" width="${w}" height="1"/>`);
  r+='<rect x="0" y="3" width="5" height="4"/><rect x="2" y="4" width="1" height="2" fill="var(--paper,#fbf8f0)"/>';
  return `<svg viewBox="0 0 5 7" fill="currentColor" aria-hidden="true">${r}</svg>`;
}
function paintLock(btn,lk,what){btn.classList.toggle('on',!!lk);btn.innerHTML=lockSvg(!lk);
  btn.title=lk?'Only you can see this '+what+'. Tap to show it to visitors.':'Visitors can see this '+what+'. Tap to keep it to yourself.';btn.setAttribute('aria-label',btn.title);}
function toggleLock(o,what){if(!o||visiting||!home)return;o.lk=!o.lk;persist();toast(o.lk?'🔒 Only you can see this '+what+' now.':'Visitors can see this '+what+' again.',2200);}
/* ================= dialog ================= */
const dlg=document.getElementById('dlg'),dView=document.getElementById('dView'),dForm=document.getElementById('dForm');
document.getElementById('bkLock').addEventListener('click',()=>{if(!home||visiting)return;home.sb=home.sb===false;persist();writePubBooks();paintBkLock();toast(home.sb===false?'🔒 Only you can see this bookshelf now.':'Visitors can see this bookshelf again.',2200);});
document.getElementById('dLock').addEventListener('click',e=>{e.stopPropagation();if(!active)return;toggleLock(active,active.bed?'bed':'plant');paintLock(e.currentTarget,active.lk,active.bed?'bed':'plant');rebuildLabels();});
const dNote=document.getElementById('dNote'),dProg=document.getElementById('dProg'),msgEl=document.getElementById('dMsg');
let active=null,lastActive=undefined,editing=false,pendingEdit=null,banShown=false;
function closePanel(){active=null;lastActive=undefined;dlg.classList.remove('show');}
function placeDialog(){
  const titleTop=(OY*.42+10)*S, ax=(OX+av.x)*S, ay=(OY+av.y-camR)*S, gw=CW*S, side=(innerWidth-gw)/2;
  const dock=innerWidth>=820&&side>=170;   // enough empty grass next to the garden for a side panel
  dlg.classList.toggle('dock',dock);dlg.classList.toggle('dl',dock&&ax>innerWidth/2);dlg.classList.toggle('dr',dock&&ax<=innerWidth/2);
  const low=!dock&&ay<innerHeight*.5;
  dlg.classList.toggle('low',low);
  dlg.style.top=dock?'60px':low?'':Math.max(56,Math.min(titleTop-6,(OY+114)*S-280))+'px';
}
function fmtAgo(ts){
  if(!ts) return 'not watered yet';
  const m=Math.floor((Date.now()-ts)/60000);
  if(m<1) return 'watered just now'; if(m<60) return `watered ${m} min ago`;
  const h=Math.floor(m/60); if(h<24) return `watered ${h} h ago`;
  const d=Math.floor(h/24); return `watered ${d} day${d>1?'s':''} ago`;
}
function updateDialog(full){
  const p=active; if(!p) return;
  const own=!visiting;
  if(full){
    editing=false; dForm.hidden=true; dView.hidden=false;
    document.getElementById('dCode').textContent=p.code;
    {const lb=document.getElementById('dLock');lb.hidden=!own;if(own)paintLock(lb,p.lk,p.bed?'bed':'plant');}
    const dn=document.getElementById('dName'); dn.innerHTML='';
    if(p.sub){const s=document.createElement('span'); s.textContent=p.sub; dn.appendChild(s);}
    document.getElementById('dWhy').textContent='';
    dNote.hidden=true; dDidForm.hidden=!own;
    document.getElementById('dNoteRO').textContent='';   // there is no "next step" any more (Sisi); old ones stay saved, just not shown
    dNote.placeholder=p.bed?'Next practice step…':'Next step for this project…';
    const dl=document.getElementById('dLinks'); dl.innerHTML='';
    (p.links||[]).forEach(l=>{if(l.lk&&!own)return;const a=document.createElement('a');a.className='lnk'+(l.lk?' priv':'');a.href=l.u;a.target='_blank';a.rel='noopener';
      if(l.lk){const k=document.createElement('span');k.className='lk';k.innerHTML=lockSvg(false);k.title='Only you can see this link';a.appendChild(k);}
      a.appendChild(document.createTextNode(l.t+' ↗'));dl.appendChild(a);});
    document.getElementById('dWater').hidden=!own; document.getElementById('dEdit').hidden=!own; document.getElementById('dMove').hidden=!own; document.getElementById('fKill').hidden=!own; closeKill();
    logAll=false; logEdit=null; logSure=false; closeLog(); renderLog(p);
    dProg.disabled=!own; dProg.value=p.progress;
    msgEl.textContent='';
  }
  const w=shownWater(p),st=stageOf(p),s=scaleOf(p);
  document.getElementById('dLv').textContent=((active.bed?BED_STAGES:STAGE_NAMES)[st]+(s>1?` ×${s.toFixed(2).replace(/0$/,'')}`:'')).toUpperCase();
  if(document.activeElement!==dProg) dProg.value=p.progress;
  dProg.style.setProperty('--p',p.progress+'%');
  document.getElementById('dProgV').textContent=p.progress+'%';
  document.getElementById('dBar').style.width=w+'%';
  document.getElementById('dBarW').classList.toggle('low',w<35);
  document.getElementById('dPct').textContent=Math.round(w)+'%';
  const nd=neglectDays(p), wd=weedsOf(p), fl=fliesOf(p);
  const meta=document.getElementById('dMeta'); meta.innerHTML='';
  const mood=w<=0?'Wilted.':w<35?'Thirsty!':w<70?'Doing okay.':'Happy and hydrated.';
  meta.appendChild(document.createTextNode(`${mood} ${cap(fmtAgo(p.last))}.`));
  if(wd){const bb=document.createElement('b');bb.textContent=` Untouched for ${Math.floor(nd)} days: ${wd} weed${wd>1?'s':''}${fl?', flies':''}.`;meta.appendChild(bb);}
}
// the description box wraps over a few lines but stays one paragraph: Enter saves, like the other fields
const fSubEl=document.getElementById('fSub');
// the lock next to the link: closed = only you see the link (visitors still see the plant)
const fLinkLk=document.getElementById('fLinkLk');let fLinkPriv=false;
fLinkLk.onclick=()=>{fLinkPriv=!fLinkPriv;paintLock(fLinkLk,fLinkPriv,'link');};
fSubEl.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();try{dForm.requestSubmit();}catch(x){}}});
// it grows with the text, so the whole description is always in view
function fitSub(){fSubEl.style.height='auto';fSubEl.style.height=(fSubEl.scrollHeight+4)+'px';}
fSubEl.addEventListener('input',fitSub);
dNote.addEventListener('input',()=>{if(!active||!home)return;home.notes[active.id]=dNote.value;persist();});
dProg.addEventListener('input',()=>{
  if(!active||visiting) return;
  const before=stageOf(active), sb=scaleOf(active);
  active.progress=+dProg.value; updateDialog(false);
  const after=stageOf(active), sa=scaleOf(active);
  if(after>before||sa>sb){burst(active,10);msgEl.textContent=after>before?`${active.code} grew → ${(active.bed?BED_STAGES:STAGE_NAMES)[after]}!`:`${active.code} is getting bigger.`;}
  persist();
});
dProg.addEventListener('change',()=>dProg.blur());
document.getElementById('dWater').addEventListener('click',()=>{if(active)submitLog();});

/* edit form */
const fKind=document.getElementById('fKind'),fKindN=document.getElementById('fKindN'); let fKindVal='sunflower', delArmed=false;
// each choice is the plant itself, fully grown (flowers: three in bloom on a strip of soil). Every picture is cut
// around its own plant, centred on the pot, and the cells sit on one line per row, so the pots line up
let kindPics=null;
function kindPics_(){
  if(kindPics)return kindPics;
  const out={};
  const cut=(sc)=>{const d=pctx.getImageData(0,0,64,56).data;let x0=64,y0=56,x1=0,y1=0;
    for(let y=0;y<56;y++)for(let x=0;x<64;x++)if(d[(y*64+x)*4+3]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);}
    const half=Math.max(32-x0,x1-32),w=half*2,h=y1-y0,c=document.createElement('canvas');c.width=w;c.height=h;
    c.getContext('2d').drawImage(pcv,32-half,y0,w,h,0,0,w,h);c.style.width=w*sc+'px';c.style.height=h*sc+'px';return c;};
  KINDS.forEach(k=>{drawPlantTile({id:'pick',kind:k,progress:100,w:100,t:Date.now(),slot:0},.5);out[k]=cut(2);});
  FLOWERS.forEach(k=>{X=pctx;pctx.clearRect(0,0,64,56);R(22,46,21,6,'#6a3f27');R(23,46,19,5,'#8f5a38');R(23,46,19,1,'#a8714a');
    [[26,48],[32,47],[38,48]].forEach(([cx,cy],j)=>drawBloom(k,cx,cy,1,'#4f9e3f','#2f6f2c',0,0,0,j));X=g;out[k]=cut(3);});
  return kindPics=out;
}
const kindName=k=>(KIND_LABEL[k]||FLOWER_LABEL[k]||'').toUpperCase();
function pickKind(k){fKindVal=k;[...fKind.children].forEach(x=>{const on=x.dataset.k===k;x.classList.toggle('on',on);x.setAttribute('aria-checked',on?'true':'false');});
  fKindN.textContent=kindName(k);}
// pointing at a plant shows its name; leaving shows the chosen one again
KINDS.concat(FLOWERS).forEach(k=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',KIND_LABEL[k]||FLOWER_LABEL[k]);
  b.dataset.k=k;b.dataset.bed=FLOWERS.includes(k)?'1':'';b.onclick=()=>pickKind(k);
  const show=()=>{fKindN.textContent=kindName(k);fKindN.classList.toggle('hov',k!==fKindVal);},back=()=>{fKindN.textContent=kindName(fKindVal);fKindN.classList.remove('hov');};
  b.addEventListener('pointerenter',show);b.addEventListener('pointerleave',back);b.addEventListener('focus',show);b.addEventListener('blur',back);
  fKind.appendChild(b);});
function paintKindPics(){const P=kindPics_();[...fKind.children].forEach(b=>{if(!b.firstChild)b.appendChild(P[b.dataset.k]);});}
function openEdit(p){
  editing=true; dView.hidden=true; dForm.hidden=false; delArmed=false;
  document.getElementById('fCode').value=p.code; document.getElementById('fWhy').value=p.why;
  document.getElementById('fName').value=p.name; document.getElementById('fSub').value=p.sub; requestAnimationFrame(fitSub); document.getElementById('fLink').value=(p.links&&p.links[0]&&p.links[0].u)||''; fLinkPriv=!!(p.links&&p.links[0]&&p.links[0].lk); paintLock(fLinkLk,fLinkPriv,'link'); document.getElementById('fVis').checked=p.vis!==false;
  paintKindPics(); [...fKind.children].forEach(x=>{x.hidden=!!x.dataset.bed!==!!p.bed;}); pickKind(p.kind);
  document.getElementById('fKindL').textContent=p.bed?'FLOWERS':'PLANT';
  document.getElementById('fTitle').textContent=p.bed?'Edit skill bed':'Edit plant';
  document.getElementById('fDel').textContent=p.bed?'Compost bed':'Compost plant';
  setTimeout(()=>document.getElementById('fCode').focus(),50);
}
document.getElementById('dEdit').onclick=()=>{if(active&&!visiting)openEdit(active);};
let moving=null, moveHover=null;
const moveBar=document.getElementById('moveBar');
document.getElementById('dMove').onclick=()=>{if(!active||visiting)return;moving=active;moveHover=null;dlg.classList.remove('show');
  document.getElementById('moveTxt').textContent=`Tap where ${moving.code} should go`;moveBar.hidden=false;av.target=null;};
document.getElementById('moveCancel').onclick=()=>endMove();
function endMove(){moving=null;moveHover=null;moveBar.hidden=true;lastActive=undefined;}
function canPlace(p,x,y){
  if(p.bed){
    if(y<376||y>470||x<-OX+BED_W/2+2||x>88) return false;
    if(Math.abs(x-120)<BED_W/2+9) return false;
    return !skills().some(b=>b!==p&&Math.abs(posOf(b)[0]-x)<BED_W+4&&Math.abs(posOf(b)[1]-y)<BED_H+4);
  }
  if(y<165||y>340||x<-OX+12||x>CW+OX-12) return false;
  if(Math.hypot((x-FOUNT.x)/34,(y-FOUNT.y)/16)<1) return false;
  if(x>POOL.x0-26&&x<BOARD.x1+6&&y>POOL.y0-10&&y<POOL.y1+10) return false;
  if(x>36&&x<96&&y<175) return false;
  return !projects().some(q=>q!==p&&Math.hypot(posOf(q)[0]-x,(posOf(q)[1]-y)*1.4)<26);
}
function placeAt(lx,ly){
  const p=moving,x=Math.round(lx),y=Math.round(ly);
  if(!canPlace(p,x,y)){document.getElementById('moveTxt').textContent=p.bed?'The bed doesn’t fit there. Bottom left, with the skills.':'The plant doesn’t fit there. Try another spot on the lawn.';return;}
  p.pos={x,y};persist();rebuildLabels();
  for(let i=0;i<10;i++)spawn({kind:'puff',x:x+(Math.random()*20-10),y:y+(Math.random()*4-2),vy:-6,life:.5});
  av.target=besideTarget(p);endMove();
}
cvs.addEventListener('pointermove',e=>{if(!moving||scene!=='garden')return;moveHover={x:e.clientX/S-OX,y:e.clientY/S+camR-OY};});
dForm.addEventListener('submit',e=>{
  e.preventDefault(); if(!active||visiting) return;
  const p=active;
  p.code=(document.getElementById('fCode').value.trim()||'PROJECT').toUpperCase().slice(0,24);
  p.why=document.getElementById('fWhy').value.trim().slice(0,160);
  p.name=p.code.charAt(0)+p.code.slice(1).toLowerCase();
  p.sub=document.getElementById('fSub').value.replace(/\s*\n\s*/g,' ').trim().slice(0,200);   // one paragraph; the box just wraps
  // one link per plant; its label is the old name if the address stayed the same, otherwise the site's name (p99.de)
  {let u=document.getElementById('fLink').value.trim().slice(0,300);if(u&&!/^[a-z]+:\/\//i.test(u))u='https://'+u;
   const old=(p.links||[])[0],host=(()=>{try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return '';}})();
   p.links=/^https:\/\//.test(u)&&host?[Object.assign({t:old&&old.u===u?old.t:host.slice(0,40),u},fLinkPriv?{lk:1}:{})]:[];}
  p.url=p.links[0]?p.links[0].u:'';
  p.kind=fKindVal; p.vis=document.getElementById('fVis').checked;
  persist(); rebuildLabels(); updateDialog(true);
});
document.getElementById('fCancel').onclick=()=>updateDialog(true);

// take the open plant out of the garden (its notes and log too) and close the panel
function dropActive(){
  home.projects=home.projects.filter(x=>x!==active); home.skills=home.skills.filter(x=>x!==active); delete home.notes[active.id]; if(home.logs)delete home.logs[active.id];
  closePanel();
}
document.getElementById('fDel').onclick=()=>{
  if(!active||visiting) return;
  if(!delArmed){delArmed=true;document.getElementById('fDel').textContent='Tap again to compost';return;}
  {const c=JSON.parse(JSON.stringify(active));c.ct=Date.now();c.note=home.notes[active.id]||'';c.lg=(home.logs&&home.logs[active.id])||[];delete c.pos;
   home.compost=[c].concat(home.compost||[]).slice(0,30);compostFx(active.code);}
  dropActive();
  persist(); rebuildLabels(); refreshChrome();
};
function closeKill(){document.getElementById('dKillBar').hidden=true;document.getElementById('dBtns').hidden=false;}
document.getElementById('fKill').onclick=e=>{
  e.stopPropagation(); if(!active||visiting) return;
  document.getElementById('dKillTxt').textContent='Put '+active.code+' on the compost? You can replant it any time.';
  document.getElementById('dBtns').hidden=true; document.getElementById('dKillBar').hidden=false;
};
document.getElementById('dKillNo').onclick=e=>{e.stopPropagation();closeKill();};
document.getElementById('dKillYes').onclick=e=>{
  e.stopPropagation(); if(!active||visiting) return;
  // the trash button composts too: nothing is lost by accident, deleting for good happens in the compost heap
  {const c=JSON.parse(JSON.stringify(active));c.ct=Date.now();c.note=home.notes[active.id]||'';c.lg=(home.logs&&home.logs[active.id])||[];delete c.pos;
   home.compost=[c].concat(home.compost||[]).slice(0,30);compostFx(active.code);}
  dropActive(); closeKill();
  persist(); rebuildLabels(); refreshChrome();
};
const addM=document.getElementById('addM');
document.getElementById('bAdd').onclick=()=>{
  if(!home||visiting) return;
  document.getElementById('aPlant').disabled=home.projects.length>=SLOTS.length;
  document.getElementById('aBed').disabled=home.skills.length>=BED_SLOTS.length;
  document.getElementById('aTodo').disabled=(home.todos||[]).length>=CLN.max;
  addM.classList.add('show');
};
document.getElementById('aCancel').onclick=()=>addM.classList.remove('show');
document.getElementById('aPlant').onclick=()=>addItem(false);
document.getElementById('aBed').onclick=()=>addItem(true);
document.getElementById('aTodo').onclick=()=>{addM.classList.remove('show');openLine();setTimeout(()=>{const i=document.getElementById('lnIn');if(i)i.focus();},60);};
function addItem(bed){
  addM.classList.remove('show');
  const arr=bed?home.skills:home.projects, max=(bed?BED_SLOTS:SLOTS).length;
  if(arr.length>=max) return;
  const used=new Set(arr.map(p=>p.slot)); let slot=0; while(used.has(slot)) slot++;
  const p=cleanProject({id:'p'+Date.now().toString(36),slot,code:bed?'NEW SKILL':'NEW SEED',why:'',name:bed?'New skill':'New project',sub:bed?'Skill':'',kind:pick(bed?FLOWERS:KINDS),progress:bed?10:0,w:100,t:Date.now(),last:0},slot,bed);
  arr.push(p); persist(); rebuildLabels(); refreshChrome();
  av.target=besideTarget(p); pendingEdit=p.id;
}

