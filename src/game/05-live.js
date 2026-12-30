/* ================= live: see friends walking around ================= */
let lobby=null, room=null, roomInit=false, roomDead=false, roomUp=false, roomT0=0, roomErr='', lastPres='', lastPresT=0;
const ghosts={}, tagBox=document.createElement('div'); document.body.appendChild(tagBox);
// who I'd like to share a live room with when a place is full: friends and the host of the garden I visit
window.__liveFriends=()=>{const s=new Set((home&&home.fr)||[]);if(visiting)s.add(visiting.id);return s;};
function gardenKey(){if(scene==='island')return 'isle';if(scene==='thought')return 'gx-'+(gxK||'');if(scene==='group')return 'grp-'+(grpId||'');const id=visiting?visiting.id:myId;return id?'g-'+hashStr(id).toString(36):null;}
async function initRoom(){
  if(roomInit) return; roomInit=true; roomT0=performance.now();
  try{
    if(!window.claude||!window.claude.use){roomDead=true;return;}
    lobby=await window.claude.use('room');
    if(!lobby){roomDead=true;roomErr='none';return;}
    room=lobby;
    try{lobby.onConnection(c=>{roomUp=!!c;if(c)lastPres='';},(e)=>{roomDead=true;roomUp=false;roomErr=(e&&e.code)||'error';});}catch(e){}
  }catch(e){lobby=null;room=null;roomDead=true;}
}
function syncRoom(){lastPres='';}
function roomLive(){ if(!room||roomDead) return false; try{return !!room.connected();}catch(e){return roomUp;} }
function roomPeers(){
  if(!room) return []; let ps; try{ps=room.peers();}catch(e){return [];}
  const k=gardenKey(); return ps.filter(p=>(p.isMe&&p.sameTab)||(!!k&&p.presence&&p.presence.g===k&&!isBlocked(peerUid(p))));   // someone you blocked is never here for you
}
/* who can join a game that waits for somebody: everyone here, and your friends wherever they are (the lobby tells it, bridge.js) */
function playPeers(){const L=roomPeers(),h=new Set(L.map(p=>p.peer)),fr=new Set(arcFriends().map(g=>g.id));return L.concat(allPeers().filter(p=>!h.has(p.peer)&&fr.has(peerUid(p))&&!isBlocked(peerUid(p))));}
function isHostPeer(p){ return !p.isMe&&!!visiting&&((!!p.by&&p.by===visiting.id)||(!!p.presence&&p.presence.u===visiting.id)); }
let velT=0,velX=0,velY=0,velPX=null,velPY=null;
// how fast I walk right now (px/s, smoothed over a few frames); 0 when standing
function myVel(now){const x=av.x,y=av.y-(av.kh||0);if(velPX===null||now-velT>250){velPX=x;velPY=y;velT=now;velX=velY=0;return;}
  const dt=(now-velT)/1000;if(dt<=0)return;const ix=(x-velPX)/dt,iy=(y-velPY)/dt;velPX=x;velPY=y;velT=now;
  if(Math.hypot(ix,iy)>400){velX=velY=0;return;} // a jump to another spot, not walking
  const a=.8;velX+=(ix-velX)*a;velY+=(iy-velY)*a;if(!av.moving&&!av.jump&&Math.hypot(ix,iy)<1){velX=velY=0;}}
function sendPresence(now){
  myVel(now);
  if(!room||now-lastPresT<60) return;
  const st={g:gardenKey(),u:myId||null,sw:av.swim||av.jump?1:0,say:(mySay&&mySay.until>performance.now())?{n:mySay.n,t:mySay.t}:null,ty:(document.activeElement===chatIn&&chatIn.value.trim()&&now-typingAt<5000)?1:0,x:Math.round(av.x*2)/2,y:Math.round((av.y-(av.kh||0))*2)/2,vx:Math.round(velX),vy:Math.round(velY),act:myAct,al:riding?(rdDuckOn?2:1):0,rm:rdM&&rdIn()?[Math.round(rdM.x),Math.round(rdM.y),rdM.d]:null,pl:passOf||0,sl:slide?(slide.ph==='climb'?1:2):0,sg:mySeat===null?null:{s:mySeat,a:Math.round(swA*100)/100},ws:wsSeat===null||scene!=='garden'?null:[wsSeat,wsN,wsDown],s:scene==='house'?'h':scene==='island'?'i':scene==='thought'?'t':scene==='group'?'r':'g',gl:scene==='group'&&grpMe()?grpMe().log.length:0,gr:scene==='thought'&&gxR==='out'?1:0,b:av.back?1:0,m:av.moving?1:0,r:av.run&&av.moving?1:0,n:(me().name||'Friend').slice(0,14),l:me().look,w:av.water>0?1:0,nap:napping&&scene==='house'?1:0,dk:deskSit&&scene==='house'?1:0,rs:rmSeatOn()?rmSeat+1:0,fl:scene==='garden'?myFl():0,fg:scene==='garden'&&fling?[fling.n,Math.round(fling.fx),Math.round(fling.fy),Math.round(fling.tx),Math.round(fling.ty),fling.dir]:0,cr:drive&&scene==='garden'?carDir()+1:0,tl:scene==='garden'?fldOn():0,hr:scene==='house'?hroom:0,ks:scene==='house'&&hroom===1&&kSeat!==null?kSeat+1:0,cs:scene==='house'&&hroom===5&&cSeat!==null?cSeat+1:0,dn:0,bo:scene==='house'&&hroom===4&&inBooth?1:0,bb:gun&&scene==='garden'?1+gunBursts%9:0,cf:fireSeat!==null&&scene==='garden'?[fireSeat,mallowStage()+1]:null,hm:hamOn&&scene==='garden'?1:0,ic:ice&&scene==='garden'?[ice.f,ice.s]:null,tn:tLie&&scene==='house'&&hroom===3?1:0,vn:scene==='house'&&hroom===4&&wdSw&&wdSw.ph!=='reach'?1:0};
  {const r=foRun();st.fo=r?[r.end,r.d,r.end?0:Math.round(r.left),r.up?1:0]:null;} // the focus timer: only times, never what you work on
  st.il=scene==='island'?isleMine.length:null;
  st.fi=fishPresence()||null;
  st.tf=trSend();   /* a somersault on the trampoline (10-play.js) */
  st.hp=hopSend();   /* a leap (10-leap.js) */
  st.dv=dvSend();st.dj=dvSendJ();   /* Duck Dive at the pool (10-dive.js) */
  st.du=duSend();   /* rock, paper, scissors (10-duel.js) */
  st.pt=potK()||null;st.bq=bqSendP();   /* a bouquet in my hand (10-bouquet.js) */
  {const l=vgLvMine().l;st.lv=l>1?l:null;st.gs=lvGest?lvGest.k:null;st.lf=lvFpSend();}   /* level rewards: pets, gestures (12-levels.js) */
  if(scene==='house'&&hroom===5){st.cu=cfHeldIdx()||null;st.gf=cfGiftOut();st.sf=shfSend();}   // the café: what you hold, and a treat you just gave someone (03-cafe.js)   // a magic potion: one letter, friends draw it (10-potion.js)
  st.ap=scene==='garden'&&alpIdle()&&alpLeader().me?[Math.round(alp.x),Math.round(alp.y),alp.dir>0?1:-1,alp.moving?1:0]:null;
  st.rb=pbSend();   /* the robin beside me, so the friend it is about sees it too (10-postbird.js) */
  const k=JSON.stringify(st); if(k===lastPres&&now-lastPresT<2500) return;
  lastPres=k; lastPresT=now; try{const pr=room.presence(st);if(pr&&pr.catch)pr.catch(()=>{});}catch(e){}
}
// who is lying in the cottage bed right now: one sleeper in the middle, two side by side (same order on every screen)
function bedSleepers(){
  if(scene!=='house')return [];
  const L=livePeers().filter(p=>p.scene==='house'&&p.nap).map(p=>({id:p.id,look:p.look}));
  if(napping)L.push({id:myPeer(),look:meLook(),me:true});
  L.sort((a,b)=>String(a.id)<String(b.id)?-1:1);
  const two=L.slice(0,2);two.forEach((z,i)=>{const [x,y]=rmPillow(i,two.length);z.x=x;z.y=y+18;});return two;   /* the pillows: 03-room.js */
}
function livePeers(){
  if(!room) return [];
  const ps=roomPeers();
  const out=[], now=performance.now();
  for(const p of ps){
    if(p.isMe||p.kind!=='viewer') continue;
    const q=p.presence||{}; if(typeof q.x!=='number'||typeof q.y!=='number') continue;
    const inside=q.s==='h'||q.s==='i'||q.s==='t'||q.s==='r', cx=x=>inside?clamp(x,-200,q.hr===4||q.hr===7?900:400):clamp(x,-OX+14,CW+OX-14), tx=cx(q.x), ty=clamp(q.y,0,WORLD_H+30);
    let gh=ghosts[p.peer]; if(!gh){ gh=ghosts[p.peer]={x:tx,y:ty,sc:q.s}; if(now-roomT0>4000){try{Sfx.join();}catch(e){}} }
    let fresh=false;if(gh.sc!==q.s){gh.sc=q.s;gh.dr=null;gh.lt0=undefined;gh.x=tx;gh.y=ty;gh.pxx=undefined;fresh=true;}
    if(typeof q._t==='number'){
      // dead reckoning: a friend sends where they are plus how fast and which way they walk (vx, vy in px/s), only when that
      // changes and about once a second on a straight path. Between messages we keep walking them forward ourselves; a new
      // message never makes them jump, the small difference melts away within ~150 ms.
      if(gh.lt0!==q._t){
        const vx=num(q.vx,0),vy=num(q.vy,0),wasX=gh.x,wasY=gh.y;
        gh.dr={x:tx,y:ty,vx:clamp(vx,-260,260),vy:clamp(vy,-260,260),at:now};gh.lt0=q._t;
        if(fresh||Math.hypot(tx-wasX,ty-wasY)>90){gh.ex=0;gh.ey=0;}else{gh.ex=wasX-tx;gh.ey=wasY-ty;}
        gh.et=now;
      }
      const D=gh.dr;if(D){const k=Math.min(1.25,(now-D.at)/1000),dt=Math.min(.1,Math.max(0,(now-(gh.et||now))/1000));gh.et=now;
        const f=Math.exp(-dt/.15);gh.ex=(gh.ex||0)*f;gh.ey=(gh.ey||0)*f;
        const px=cx(D.x+D.vx*k)+gh.ex,py=clamp(D.y+D.vy*k,0,WORLD_H+30)+gh.ey;   /* same bounds as a fresh message (it was 600 from before the garden grew to 700: friends on the jetty jumped) */
        if(Math.hypot(px-gh.x,py-gh.y)>.05)gh.mvT=now;gh.x=px;gh.y=py;}
    }else{const dt=Math.min(250,now-(gh.lt||now));gh.lt=now;const f=1-Math.exp(-dt/85);if(Math.hypot(tx-gh.x,ty-gh.y)>90){gh.x=tx;gh.y=ty;}else{gh.x+=(tx-gh.x)*f;gh.y+=(ty-gh.y)*f;}}
    gh.seen=now;
    {const swn=!!q.sw&&q.s!=='h';if(gh.swp===false&&swn&&scene==='garden')setTimeout(()=>Sfx.splash(false,.45),380);gh.swp=swn;}
    {const inh=q.s==='h'?1:0;if(gh.inh===0&&inh===1)Sfx.door(.4);gh.inh=inh;}
    {const aln=q.al?1:0;if(gh.alp===0&&aln===1&&scene==='garden'&&q.s!=='h')Sfx.sit(.5);if(gh.alp===1&&aln===0&&q.s==='g')alpDrop={x:gh.x,y:gh.y};gh.alp=aln;}
    {const sln=q.sl===1||q.sl===2?q.sl:0;if(scene==='garden'&&q.s!=='h'){if(gh.slp===1&&sln===2)Sfx.whee(.5);if(gh.slp===2&&sln===0)Sfx.yay(.55);}gh.slp=sln;}
    if(q.say&&typeof q.say.t==='string'&&q.say.n!==gh.sayN){if(gh.sayN!==undefined||now-roomT0>4000)logChat({t:Date.now(),n:cleanText(str(q.n,14))||'Friend',text:cleanText(q.say.t.slice(0,80)),u:peerUid(p)});gh.sayN=q.say.n;gh.sayT=cleanText(q.say.t.slice(0,80));gh.sayUntil=now+6000+q.say.t.length*60;}
    const sgq=q.sg&&(q.sg.s===0||q.sg.s===1)?{s:q.sg.s,a:clamp(num(q.sg.a,0),-1.2,1.2)}:null;
    if(gh.pxx!==undefined&&Math.abs(gh.x-gh.pxx)>.02)gh.dir=gh.x>gh.pxx?1:-1;else if(gh.pxx===undefined&&Math.abs(tx-gh.x)>.6)gh.dir=tx>gh.x?1:-1;gh.pxx=gh.x;
    const apq=Array.isArray(q.ap)&&q.ap.length===4&&q.ap.slice(0,2).every(v=>typeof v==='number')?[clamp(q.ap[0],-OX+14,CW+OX-14),clamp(q.ap[1],0,WORLD_H),q.ap[2],q.ap[3]]:null;
    out.push({rs:Number.isInteger(q.rs)&&q.rs>=1&&q.rs<=RM_SEATS.length&&q.s==='h'&&!q.hr?q.rs:0,hr:(q.hr===1||q.hr===2||q.hr===3||q.hr===4||q.hr===5||q.hr===6||q.hr===7)&&q.s==='h'?q.hr:0,hm:q.hm===1&&q.s==='g'?1:0,ic:Array.isArray(q.ic)&&q.ic.length===2&&Number.isInteger(q.ic[0])&&q.ic[0]>=0&&q.ic[0]<=4&&Number.isInteger(q.ic[1])&&q.ic[1]>=0&&q.ic[1]<=2&&q.s==='g'?q.ic.slice():null,tn:q.tn===1&&q.hr===3&&q.s==='h'?1:0,vn:q.vn===1&&q.hr===4&&q.s==='h'?1:0,ks:(q.ks===1||q.ks===2)&&q.hr===1&&q.s==='h'?q.ks:0,as:(q.as===1||q.as===2||q.as===3)&&q.hr===2&&q.s==='h'?q.as:0,cs:Number.isInteger(q.cs)&&q.cs>=1&&q.cs<=(typeof CF_SEATS!=='undefined'?CF_SEATS.length:18)&&q.hr===5&&q.s==='h'?q.cs:0,dn:0,bo:q.bo===1&&q.hr===4&&q.s==='h'?1:0,bb:Number.isInteger(q.bb)&&q.bb>=1&&q.bb<=9&&q.s==='g'?q.bb:0,cf:Array.isArray(q.cf)&&q.cf.length===2&&Number.isInteger(q.cf[0])&&q.cf[0]>=0&&q.cf[0]<=4&&Number.isInteger(q.cf[1])&&q.cf[1]>=0&&q.cf[1]<=4&&q.s==='g'?q.cf.slice():null,fi:Array.isArray(q.fi)&&q.fi.length>=4&&q.fi.length<=5&&q.fi.every(v=>Number.isFinite(v))?q.fi.slice(0,5):null,pl:typeof q.pl==='string'&&q.pl?q.pl.slice(0,64):null,ap:apq,nap:q.nap===1&&q.s==='h'?1:0,dk:q.dk===1&&q.s==='h'?1:0,fo:Array.isArray(q.fo)&&q.fo.length>=3&&q.fo.length<=4&&q.fo.every(v=>typeof v==='number'&&isFinite(v))?q.fo:null,sl:q.sl===1||q.sl===2?q.sl:0,fl:Number.isInteger(q.fl)&&q.fl>=1&&q.fl<=4&&q.s==='g'?q.fl:0,cr:Number.isInteger(q.cr)&&q.cr>=1&&q.cr<=34&&q.s==='g'?q.cr:0,tl:q.tl===1||q.tl===2||q.tl===3?q.tl:0,ride:!!q.al,rdk:q.al===2,rm:Array.isArray(q.rm)&&q.rm.length===3&&q.rm.every(v=>Number.isFinite(v))&&q.hr===4&&q.s==='h'?[clamp(q.rm[0],0,WD_W),clamp(q.rm[1],0,WD_H),q.rm[2]>0?1:-1]:null,sg:sgq,ws:Array.isArray(q.ws)&&q.ws.length===3&&(q.ws[0]===0||q.ws[0]===1)&&Number.isInteger(q.ws[1])&&(q.ws[2]===0||q.ws[2]===1)&&q.s==='g'?q.ws.slice():null,say:gh.sayUntil>now?gh.sayT:'',typing:!!q.ty&&!(gh.sayUntil>now),id:p.peer,by:p.by,u:peerUid(p),x:gh.x,y:gh.y,scene:q.s==='h'?'house':q.s==='i'?'island':q.s==='t'?'thought':q.s==='r'?'group':'garden',gr:q.gr===1?'out':'in',back:!!q.b,moving:!!q.m||now-(gh.mvT||0)<150,run:!!q.r,swim:!!q.sw,water:!!q.w,name:cleanText(str(q.n,14))||'Friend',look:cleanLook(q.l),pt:typeof q.pt==='string'&&/^[gmfhwcrs]$/.test(q.pt)?q.pt:'',cu:Number.isInteger(q.cu)&&q.cu>=1&&q.cu<=CF_MENU.length&&q.hr===5&&q.s==='h'?q.cu:0,gf:Array.isArray(q.gf)&&q.gf.length===3&&typeof q.gf[0]==='string'&&q.gf[0].length<=64&&Number.isInteger(q.gf[1])&&q.gf[1]>=1&&q.gf[1]<=CF_MENU.length&&Number.isInteger(q.gf[2])&&q.hr===5&&q.s==='h'?q.gf.slice():null});
    {const o=out[out.length-1];bqPeers[o.id]=bqReadP(q.bq);if(gh.chk&&gh.chk.until>now)o.pt=gh.chk.k;if(magicBy(o.pt))o.look=chkLook(o.look,o.pt);}   /* a chick, frog or sheep (10-chick.js) */
    {const o=out[out.length-1];o.lv=Number.isInteger(q.lv)&&q.lv>=2&&q.lv<=VG_LV.length?q.lv:0;o.gs=(q.gs===1||q.gs===2)&&q.s==='g'?q.gs:0;o.lf=cleanFp(q.lf);}   /* level rewards (12-levels.js) */
    {const fg=q.s==='g'&&Array.isArray(q.fg)&&q.fg.length===6&&q.fg.every(v=>typeof v==='number'&&Number.isFinite(v))?[q.fg[0],clamp(q.fg[1],-OX,CW+OX),clamp(q.fg[2],0,WORLD_H+30),clamp(q.fg[3],-OX,CW+OX),clamp(q.fg[4],0,WORLD_H+30),q.fg[5]>0?1:-1]:null;
      if(scene==='garden'&&q.s==='g')ghFlApply(out[out.length-1],p.peer,fg);}   // flung off the seesaw: played here, in step
    dvRead(out[out.length-1],q);duRead(out[out.length-1],q);shfRead(out[out.length-1],q);
    trApply(out[out.length-1],p.peer,scene==='garden'&&q.s==='g'?q.tf:0);
    hopApply(out[out.length-1],p.peer,(scene==='garden'?q.s==='g'&&!q.cr:scene==='house'?q.s==='h'&&(q.hr||0)===hroom:q.s===({island:'i',thought:'t',group:'r'})[scene])?q.hp:0);
  }
  return out;
}
function placeTags(list,toScreen){
  const keep=new Set();
  list.forEach(p=>{keep.add(p.id);let el=tagBox.querySelector(`[data-p="${p.id}"]`);
    if(!el){el=document.createElement('div');el.className=String(p.id).startsWith('res-')?'ptag rtag':'ptag';el.dataset.p=p.id;tagBox.appendChild(el);}
    if(el.textContent!==p.name){el.textContent=p.name;el._w=0;}
    if(!el._w){el._w=el.offsetWidth/2+4;el._ow=el.offsetWidth;el._oh=el.offsetHeight;}
    const [sx,sy]=toScreen(p.x,p.y-29-potLift(p.pt)); el.style.left=Math.round(clamp(sx,el._w,Math.max(el._w,innerWidth-el._w))-el._ow/2)+'px'; el.style.top=Math.round(sy-el._oh+chatShift)+'px';});
  [...tagBox.children].forEach(el=>{if(!keep.has(el.dataset.p))el.remove();});
}
function hostLive(){ if(!visiting||!room) return false; return roomPeers().some(isHostPeer); }
function onlineIds(){ const set=new Set(); if(!room) return set; try{room.peers().forEach(p=>{if(p.by)set.add(p.by);else if(p.presence&&typeof p.presence.u==='string')set.add(p.presence.u);});}catch(e){} return set; }

