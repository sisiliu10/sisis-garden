/* ================= visitors: animals that drop by, the mailbox and the album ================= */
// Every garden gets visits in two-hour slots. Who comes is worked out from the garden's id, the slot and what stands in
// the garden, so no server is needed and a friend who visits sees the same animals. Visits while you are away pile up
// as a note in the mailbox, with a small gift; the album keeps everyone who has come by. Every Monday a letter looks
// back on the week (Sisi, 3 Dec 2026).
const ZOO_SLOT=7200000, ZOO_BACK=36, MAILBOX={x:94,y:166};
const Z_DAY=[[7,19]], Z_DUSK=[[5,9],[17,21]];
const ZOO=[
  {k:'sparrow',n:'Sparrow',pl:'sparrows',p:.55,c:1,hr:Z_DAY,gift:'a little feather',hint:'Drops in on most days.',hb:[9,8]},
  {k:'robin',n:'Robin',pl:'robins',p:.5,c:1,hr:Z_DAY,mo:[10,11,0,1,2],gift:'a red feather',hint:'A winter guest, November to March.',hb:[9,8]},
  {k:'duck',n:'Duck',pl:'ducks',p:.4,c:1,hr:[[6,20]],gift:'a smooth pebble',hint:'Paddles on the pond by day.',hb:[13,10]},
  {k:'squirrel',n:'Squirrel',pl:'squirrels',p:.3,c:1,hr:[[7,18]],gift:'a hazelnut',hint:'Comes down from the trees by day.',hb:[11,12]},
  {k:'butterfly',n:'Butterfly',pl:'butterflies',p:.45,c:1,hr:[[9,18]],mo:[2,3,4,5,6,7,8,9],need:z=>z.beds>0,gift:'a petal',hint:'Visits flower beds, spring to autumn.',hb:[10,8]},
  {k:'rabbit',n:'Rabbit',pl:'rabbits',p:.35,c:1,hr:Z_DUSK,need:z=>z.plants>0,gift:'a clover leaf',hint:'Nibbles near your plants at dawn and dusk.',hb:[11,12]},
  {k:'finch',n:'Goldfinch',pl:'goldfinches',p:.5,c:1,hr:Z_DAY,need:z=>z.own('bird'),gift:'a yellow feather',hint:'Pecks seeds under a birdhouse.',hb:[9,8]},
  {k:'frog',n:'Frog',pl:'frogs',p:.35,c:1,hr:[[18,7]],orRain:1,gift:'a lily pad',hint:'Sits by the pond in the evening, and in the rain.',hb:[9,7]},
  {k:'snail',n:'Snail',pl:'snails',p:.7,c:1,rain:1,gift:'a tiny shell',hint:'Only comes out when it rains.',hb:[10,7]},
  {k:'hedgehog',n:'Hedgehog',pl:'hedgehogs',p:.35,c:2,hr:[[21,5]],gift:'a crunchy leaf',hint:'Snuffles round the compost at night.',hb:[12,8]},
  {k:'owl',n:'Owl',pl:'owls',an:1,p:.3,c:3,hr:[[20,6]],need:z=>z.own('lant'),gift:'a soft feather',hint:'Looks for a lantern to sit on at night.',hb:[10,12]},
  {k:'fox',n:'Fox',pl:'foxes',p:.3,c:3,hr:[[19,3]],need:z=>z.own('fire'),gift:'a smooth stick',hint:'Warms up by a campfire at night.',hb:[20,12]},
  {k:'heron',n:'Heron',pl:'herons',p:.25,c:3,hr:[[5,11]],need:z=>z.own('flam'),gift:'a fish scale',hint:'Fishes in the morning, if a flamingo keeps it company.',hb:[12,24]},
  {k:'deer',n:'Deer',pl:'deer',p:.14,c:5,hr:Z_DUSK,need:z=>z.own('arch'),gift:'a sprig of heather',hint:'Shy. Steps through a rose arch at dawn or dusk.',hb:[18,22]},
  {k:'mole',n:'Mole',pl:'moles',p:.1,c:3,need:z=>z.plants>=3,gift:'an old button',hint:'Digs where lots of plants grow.',hb:[13,8]},
];
const zooA=k=>ZOO.find(a=>a.k===k);

/* ---------- who comes when ---------- */
function zooH(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return (h>>>0)/4294967296;}
const zooSlot=t=>Math.floor((t-new Date(t).getTimezoneOffset()*60000)/ZOO_SLOT);   // two-hour slots of local time
function zooStart(s){const a=s*ZOO_SLOT;return a+new Date(a).getTimezoneOffset()*60000;}
const zooInHr=(hr,h)=>hr.some(([a,b])=>a<b?h>=a&&h<b:h>=a||h<b);
function zooOk(a,s,z){
  const h=(s*2)%24+1,m=new Date(zooStart(s)).getMonth();
  if(a.rain&&!z.rain)return false;
  if(a.hr&&!zooInHr(a.hr,h)&&!(a.orRain&&z.rain))return false;
  if(a.mo&&!a.mo.includes(m))return false;
  return !a.need||a.need(z);
}
const zooWho=(id,s,z)=>ZOO.filter(a=>zooOk(a,s,z)&&zooH(id+'|'+s+'|'+a.k)<a.p);
// what the garden you stand in offers (yours at home, the host's when visiting); the rain is today's real weather
function zooCtx(){let rain=false;try{const k=wxKind(WX.c);rain=k==='rain'||k==='storm';}catch(e){}
  return {own:hereOwns,plants:open_(projects()).length,beds:open_(skills()).length,rain};}   // locked plants count for nobody, so friends see the same animals
const zooGid=()=>visiting?String(visiting.id||''):(myId||'me');

/* ---------- the album and the letters: in this browser, and in gardens/<you>/x/zoo ---------- */
function zooClean(o){
  o=o&&typeof o==='object'?o:{};const int=(v,m)=>Number.isFinite(+v)&&+v>0?Math.min(m,Math.floor(+v)):0,str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
  const kk=e=>Array.isArray(e)&&/^[a-z]{2,10}$/.test(String(e[0])),a={};
  if(o.a&&typeof o.a==='object')Object.keys(o.a).slice(0,40).forEach(k=>{if(!/^[a-z]{2,10}$/.test(k))return;const e=o.a[k]||{};a[k]={n:int(e.n,99999),s:int(e.s,1e9),d:str(e.d,10)};});
  const m=(Array.isArray(o.m)?o.m:[]).filter(x=>x&&typeof x==='object'&&/^[\w-]{1,16}$/.test(String(x.i||''))&&['v','w','h'].includes(x.k)).slice(0,24).map(x=>{
    const L={i:String(x.i),t:int(x.t,9e15),k:x.k,r:x.r?1:0,g:x.g?1:0,c:int(x.c,200),l:(Array.isArray(x.l)?x.l:[]).filter(kk).slice(-80).map(e=>[String(e[0]),int(e[1],1e9)])};
    if(x.x&&typeof x.x==='object'){const w=x.x;L.x={d:int(w.d,7),n:int(w.n,9999),top:str(w.top,40),th:str(w.th,40),v:(Array.isArray(w.v)?w.v:[]).filter(kk).slice(0,15).map(e=>[String(e[0]),int(e[1],999)])};}
    return L;});
  return {a,t:int(o.t,1e9),f:str(o.f,10),w:str(o.w,10),m};
}
let zooZ=null, zooReady=false, zooSaveT=null;
const zooKey=()=>'garden-zoo-'+(myId||'me');
function zooState(){
  if(zooZ&&zooZ._k===zooKey())return zooZ;
  let z=zooClean(null);try{z=zooClean(JSON.parse(localStorage.getItem(zooKey())));}catch(e){}
  z._k=zooKey();zooZ=z;zooReady=!(window.__zoo&&myId);
  if(!zooReady){const k=z._k;window.__zoo.load().then(d=>{if(d&&zooZ&&zooZ._k===k){Object.assign(zooZ,window.__zoo.merge(zooZ,d));zooKeep();}}).catch(()=>{}).finally(()=>{zooReady=true;});}
  return z;
}
function zooKeep(){try{localStorage.setItem(zooKey(),JSON.stringify(zooClean(zooZ)));}catch(e){}}
function zooSave(){
  zooKeep();if(!(window.__zoo&&myId))return;clearTimeout(zooSaveT);
  zooSaveT=setTimeout(()=>{const k=zooZ._k;window.__zoo.save(zooClean(zooZ)).then(d=>{if(d&&typeof d==='object'&&zooZ._k===k){Object.assign(zooZ,zooClean(d));zooKeep();}}).catch(()=>{});},1500);
}
const zooPad=n=>String(n).padStart(2,'0');
const zooDay=t=>{const d=new Date(t);return d.getFullYear()+'-'+zooPad(d.getMonth()+1)+'-'+zooPad(d.getDate());};
function zooWeekKey(t){const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return zooDay(d.getTime());}   // the Monday of that week
// count one visit of an animal in a slot, once (the same slot is never counted twice, also not on a second device)
function zooCount(Z,k,s){const e=Z.a[k]||(Z.a[k]={n:0,s:0,d:''});if(s<=e.s)return false;e.n++;e.s=s;if(!e.d)e.d=zooDay(zooStart(s));if(e.n===1)zooFresh[k]=1;return true;}
let zooFresh={};
function zooLetter(L){const Z=zooState();if(Z.m.some(m=>m.i===L.i))return;Z.m.unshift(Object.assign({r:0,g:0,c:0,l:[]},L));Z.m=Z.m.slice(0,24);}
// the slots that went by since the last look: who came, a note with their gifts; on a new week a letter about the last one
function zooTally(){
  const Z=zooState(),now=Date.now(),cur=zooSlot(now);
  if(!Z.t){Z.t=cur-1;Z.f=zooDay(now);Z.w=zooWeekKey(now);zooLetter({i:'h',t:now,k:'h'});zooSave();return;}
  const z=Object.assign(zooCtx(),{rain:false}),got=[];
  for(let s=Math.max(Z.t+1,cur-ZOO_BACK);s<cur;s++)zooWho(myId,s,z).forEach(a=>{if(zooCount(Z,a.k,s))got.push([a.k,s]);});
  let ch=cur-1>Z.t;if(ch)Z.t=cur-1;
  /* Sisi, 15 Dec 2026: "Zu viele Briefe, sollte eher von Freunden kommen": animals still come and go into the album, but
     write no letters any more, and there is no weekly letter; the mailbox holds what friends did (mailFriendL) */
  const wk=zooWeekKey(now);if(Z.w!==wk){Z.w=wk;ch=true;}
  if(ch||got.length)zooSave();
}
// a look back at the week before the Monday wk: watering, the most cared-for plant, who came, who is thirsty.
// Only what visitors may see goes in (the letter sits in the public zoo file): no locked plants, no hidden logs.
function zooWeek(wk){
  const [Y,M,D]=wk.split('-').map(Number),end=new Date(Y,M-1,D).getTime(),start=new Date(Y,M-1,D-7).getTime();
  let n=0;const days=new Set(),per={};
  Object.entries(sharedPart(home.logs)).forEach(([id,L])=>L.forEach(e=>{if(e.t>=start&&e.t<end){n++;days.add(new Date(e.t).toDateString());per[id]=(per[id]||0)+1;}}));
  const all=home.projects.concat(home.skills||[]).filter(p=>p.vis!==false&&!p.lk),nm=p=>p.name||(p.code.charAt(0)+p.code.slice(1).toLowerCase());
  const topId=Object.keys(per).sort((a,b)=>per[b]-per[a])[0],top=all.find(p=>p.id===topId),th=all.filter(p=>waterOf(p)<35).sort((a,b)=>waterOf(a)-waterOf(b))[0];
  const v={},z=Object.assign(zooCtx(),{rain:false});for(let s=zooSlot(start);s<zooSlot(end);s++)zooWho(myId,s,z).forEach(a=>{v[a.k]=(v[a.k]||0)+1;});
  return {d:days.size,n,top:top?nm(top):'',th:th?nm(th):'',v:Object.entries(v).sort((a,b)=>b[1]-a[1]).slice(0,8)};
}
const zooUnread=()=>zooState().m.filter(m=>m.k==='h'&&!m.r).length+mailFriendL().filter(m=>!mailFrRead(m)).length;

/* ---------- in the garden ---------- */
let zooNow=[], zooAt=-1e9, zooTallyAt=-1e9, zooTaken=[];
function zooFree(x,y){
  if(blocked(x,y)||zooTaken.some(([a,b])=>Math.hypot(a-x,(b-y)*1.3)<16))return false;
  return !projects().some(p=>{const [px,py]=posOf(p);return Math.hypot(px-x,(py-y)*1.4)<16;})&&!skills().some(b=>{const [bx,by]=posOf(b);return Math.abs(bx-x)<BED_W/2+7&&Math.abs(by-y)<BED_H/2+7;});
}
function zooPick(list,r){const n=list.length,o=Math.floor(r*n);for(let i=0;i<n;i++){const s=list[(o+i)%n];if(zooFree(s[0],s[1]))return s;}return null;}
function zooNear(list,r,offs){const n=list.length;for(let i=0;i<n;i++){const [px,py]=posOf(list[(Math.floor(r*n)+i)%n]);for(const [dx,dy] of offs)if(zooFree(px+dx,py+dy))return [px+dx,py+dy];}return null;}
// where each animal turns up (x,y = where its feet are)
const ZOO_SPOT={
  sparrow:r=>zooPick([[150,206],[34,214],[100,418],[214,240],[62,300]],r),
  robin:r=>zooPick([[154,264],[96,428],[222,406],[30,250]],r),
  duck:r=>[80+Math.round(r*16),562],
  squirrel:r=>zooPick([[146,151],[228,155],[8,157],[112,150]],r),
  butterfly:r=>{const S=skills();if(!S.length)return null;const [bx,by]=posOf(S[Math.floor(r*S.length)]);return [bx,by];},
  rabbit:r=>zooNear(projects(),r,[[18,-5],[-18,-5],[20,2]])||zooPick([[200,300],[40,320]],r),
  finch:()=>{const s=DECO_SPOTS.bird[0];return [s[0]+9,s[1]+2];},
  frog:r=>r<.5?[60,542]:[184,542],
  snail:r=>zooNear(skills(),r,[[BED_W/2+9,BED_H/2+2],[BED_W/2+9,-4]])||zooNear(projects(),r,[[14,-3],[-14,-3]])||zooPick([[40,300],[60,590]],r),
  hedgehog:()=>[COMP.x+25,COMP.y+9],
  owl:r=>[[108,466],[132,434],[132,498]][Math.floor(r*3)],   // on top of a lantern
  fox:()=>[FIRE.x+2,FIRE.y+13],
  heron:()=>[158,546],
  deer:()=>[94,426],
  mole:r=>zooPick([[66,302],[24,330],[58,438],[96,318],[150,442]],r),
};
function zooPresent(now){
  if(window.__zooForce)return window.__zooForce.map(zooA).filter(Boolean);
  const id=zooGid(),s=zooSlot(now),t0=zooStart(s);
  return zooWho(id,s,zooCtx()).filter(a=>{if(a.rain)return true;const off=zooH(id+'|'+s+'|'+a.k+'|o')*50*60000,dur=(45+zooH(id+'|'+s+'|'+a.k+'|d')*65)*60000;return now>=t0+off&&now<t0+off+dur;});
}
function zooRefresh(){
  const now=Date.now(),id=zooGid(),s=zooSlot(now),old=zooNow;zooTaken=[];
  zooNow=zooPresent(now).map(a=>{const r=zooH(id+'|'+s+'|'+a.k+'|p'),sp=ZOO_SPOT[a.k](r);if(!sp)return null;zooTaken.push(sp);
    const was=old.find(o=>o.a===a);return {a,x:sp[0],y:sp[1],d:a.k==='fox'?-1:zooH(id+'|'+s+'|'+a.k+'|f')<.5?-1:1,ph:r*10,hop:was?was.hop:0};}).filter(Boolean);
}
function zooTick(dt){
  const now=performance.now();
  if(now-zooAt>5000){zooAt=now;
    if(scene==='garden'){zooRefresh();if(!visiting&&myId&&zooState().t){const Z=zooState(),s=zooSlot(Date.now());if(zooNow.reduce((c,o)=>zooCount(Z,o.a.k,s)||c,false))zooSave();}}
    if(!visiting&&myId&&home&&zooReady&&now-zooTallyAt>60000){zooTallyAt=now;zooTally();}}
  zooNow.forEach(o=>{if(o.hop>0)o.hop=Math.max(0,o.hop-dt);});
}
function zooItems(t,night){
  const L=zooNow.map(o=>{let x=o.x,y=o.y,d=o.d,sy=o.y,dy=0;
    if(o.a.k==='duck'){x=o.x+Math.round(Math.sin(t*.12+o.ph)*16);d=Math.cos(t*.12+o.ph)>=0?1:-1;}
    if(o.a.k==='butterfly'){x=o.x+Math.round(Math.sin(t*.55+o.ph)*20);y=o.y-16+Math.round(Math.sin(t*1.6+o.ph)*5);d=Math.cos(t*.55+o.ph)>=0?1:-1;sy=o.y+30;}
    if(o.a.k==='owl'){dy=-21;sy=o.y+.1;}
    if(o.a.k==='finch')sy=o.y+.1;
    const hp=o.hop>0?Math.round(Math.sin(o.hop/.4*Math.PI)*3):0;o.sx=x;o.sy=y+dy-hp;
    return {y:sy,d:()=>zooDraw(o.a.k,x,y+dy-hp,t,d,o.ph,night)};});
  L.push({y:MAILBOX.y,d:()=>drawMailbox(t)});
  return L;
}
// a tap on an animal: it hops, a heart, and you say who it is (new ones: that it is new in the album)
function zooTapAt(lx,ly){
  for(const o of zooNow){const [w,h]=o.a.hb,x=o.sx??o.x,y=o.sy??o.y;
    if(Math.abs(lx-x)<w/2+3&&ly>y-h-3&&ly<y+4){
      o.hop=.4;try{o.a.k==='duck'?Sfx.quack():Sfx.hop();}catch(e){}
      spawn({kind:'heart',x,y:y-h-2,vy:-10,life:1});
      const nm=(o.a.an?'An ':'A ')+o.a.n.toLowerCase();
      if(!visiting&&zooFresh[o.a.k]){delete zooFresh[o.a.k];sayFish(nm+'! New in your album.',2600);}else sayFish(nm+'!',1800);
      return true;}}
  return false;
}
const mailboxAt=(lx,ly)=>lx>MAILBOX.x-9&&lx<MAILBOX.x+12&&ly>MAILBOX.y-26&&ly<MAILBOX.y+3;
// the mailbox right of the cottage: blue, a red flag that is up when there is something new
function drawMailbox(t){
  const {x,y}=MAILBOX,up=!visiting&&myId&&zooState().t&&zooUnread()>0,B='#4f7fc0',BL='#7aa6e0',BD='#3a5f96',BK='#2c4a78',RD='#8a2a22';
  X.globalAlpha=.22;ell(x,y,6,1,'#1e3a1e');X.globalAlpha=1;
  R(x-1,y-12,3,12,'#7a5434');R(x-1,y-12,1,12,'#9a6a44');R(x-2,y-1,5,1,'#6a4426');
  R(x-6,y-18,12,6,B);R(x-5,y-19,10,1,B);R(x-4,y-20,8,1,B);
  R(x-2,y-19,6,1,BL);R(x+4,y-18,1,3,BL);R(x-6,y-13,12,1,BD);R(x-6,y-18,1,6,BD);R(x-7,y-17,1,4,BK);R(x-7,y-18,1,1,BD);
  R(x-6,y-12,12,1,BK);
  if(up){const w=Math.floor(t*1.2)%4===0?1:0;R(x-5,y-21,3,2,'#fffdf7');R(x-5,y-21,3,1,'#e8dcc4');   // a letter peeks out
    R(x+6,y-24+w,1,12-w,RD);R(x+7,y-24+w,3,3,'#e8443a');R(x+7,y-24+w,3,1,'#ff7a6a');}
  else if(!giftWaiting()){R(x+6,y-15,1,3,RD);R(x+6,y-14,4,1,RD);R(x+9,y-15,2,3,'#c0453a');}
  giftParcel(t);   /* a friend's gift waits (10-gift.js) */
}

/* ---------- the animals: x,y = feet on the ground, d = facing (1 right, -1 left); sil = one colour for the album ---------- */
function zooDraw(k,x,y,t,d,ph,night,sil){
  const P=(dx,dy,w,h,c)=>R(d>0?x+dx:x-dx-w+1,y+dy,w,h,sil||c);
  const sh=r=>{if(sil)return;X.globalAlpha=.22;ell(x,y,r,1,'#1e3a1e');X.globalAlpha=1;};
  (ZOO_DRAW[k]||(()=>{}))(P,sh,t+(ph||0),'#2a2430',night,sil,x,y,d);
}
const ZOO_DRAW={
  sparrow:(P,sh,t,E)=>{const pk=t%3.2<.35?1:0,hp=t%5.3<.2?1:0,u=-hp;sh(3);
    P(-5,-4+u,2,1,'#5e3e26');P(-3,-5+u,5,3,'#8a5a3a');P(-2,-5+u,3,1,'#a8744a');P(-1,-4+u,3,1,'#5e3e26');P(-3,-3+u,2,1,'#c89a6a');
    P(-1,-2+u,4,1,'#e8dcc4');P(2,-3+u,1,1,'#e8dcc4');
    P(1,-7+u+pk,3,2,'#8a6a4a');P(1,-7+u+pk,2,1,'#8a8a92');P(3,-7+u+pk,1,1,E);P(4,-6+u+pk,1,1,'#4a3a2a');P(2,-6+u+pk,1,1,'#e8dcc4');P(3,-5+u+pk,1,1,E);
    if(!hp){P(0,-1,1,1,'#a8845a');P(2,-1,1,1,'#a8845a');}},
  robin:(P,sh,t,E)=>{const pk=t%3.6<.35?1:0,hp=t%4.7<.2?1:0,u=-hp;sh(3);
    P(-5,-5+u,2,1,'#6a5040');P(-3,-6+u,5,4,'#8a6e52');P(-2,-6+u,3,1,'#a08262');
    P(0,-5+u,3,3,'#e8643a');P(1,-2+u,2,1,'#efe4d2');P(-1,-2+u,1,1,'#d8ccb8');
    P(1,-8+u+pk,3,2,'#8a6e52');P(2,-7+u+pk,2,1,'#e8643a');P(3,-8+u+pk,1,1,E);P(4,-7+u+pk,1,1,'#3a2a20');
    if(!hp){P(0,-1,1,1,'#7a5a3a');P(2,-1,1,1,'#7a5a3a');}},
  duck:(P,sh,t,E,n,sil)=>{const b=Math.round(Math.sin(t*2.1)*.6),dip=t%7<.6;
    if(!sil){X.globalAlpha=.55;P(-6,0,13,1,'#bfe9ff');X.globalAlpha=1;}
    if(dip){P(-5,-3,9,3,'#cfcac0');P(-6,-5,3,2,'#3a3440');P(-7,-6,2,1,'#f2b43a');return;}   // head under water, tail up
    P(-5,-3+b,10,3,'#cfcac0');P(-4,-4+b,7,1,'#b8b2a6');P(-2,-3+b,4,1,'#a8a294');P(-6,-4+b,2,2,'#3a3440');P(-6,-5+b,1,1,'#e8e8ec');
    P(2,-4+b,3,3,'#8a4a3a');P(2,-5+b,2,1,'#f6f4ee');
    P(2,-8+b,3,3,'#2f7a4a');P(3,-9+b,2,1,'#2f7a4a');P(3,-8+b,1,1,'#3f9a5a');P(4,-8+b,1,1,E);P(5,-7+b,2,1,'#f2b43a');},
  squirrel:(P,sh,t,E)=>{const fl=Math.floor(t*1.4)%5===0?1:0,nb=Math.floor(t*6)%2&&t%4<1.2?1:0;sh(4);
    const C='#c0622a',CD='#9a4a1e',CL='#e0884a';
    P(-4,-2,3,1,C);P(-5,-3,3,1,C);P(-6,-4,4,1,C);P(-7,-9-fl,4,5+fl,C);P(-6,-10-fl,4,1,C);P(-5,-11-fl,3,1,C);P(-4,-12-fl,2,1,C);   // the bushy tail, curled up the back
    P(-7,-8-fl,1,4,CL);P(-6,-10-fl,1,1,CL);P(-5,-11-fl,1,1,CL);P(-4,-5,1,3,CD);P(-3,-4,1,1,CD);
    P(-2,-6,4,5,C);P(-1,-5,3,4,'#f2d6a8');P(-2,-1,3,1,CD);P(1,-1,2,1,CD);
    P(0,-9,4,3,C);P(0,-10,1,1,C);P(1,-11,1,2,CD);P(2,-8,1,1,E);P(4,-7,1,1,E);P(1,-7,2,1,'#f2d6a8');
    P(2,-5+nb,2,2,'#7a4a2a');P(2,-5+nb,1,1,'#a8744a');},
  butterfly:(P,sh,t,E,n,sil)=>{const f=Math.floor(t*9)%2,A='#f2a03a',AD='#c8642a',W='#fffdf7';
    if(f){P(-4,-3,3,3,A);P(1,-3,3,3,A);P(-4,-3,1,1,AD);P(3,-3,1,1,AD);P(-3,-2,1,1,W);P(2,-2,1,1,W);P(-3,0,2,1,AD);P(1,0,2,1,AD);}
    else{P(-2,-4,2,4,A);P(1,-4,2,4,A);P(-2,-4,1,1,AD);P(2,-4,1,1,AD);}
    P(0,-3,1,4,E);P(-1,-5,1,1,E);P(1,-5,1,1,E);},
  rabbit:(P,sh,t,E)=>{const tw=t%3.1<.25?1:0,nz=Math.floor(t*5)%2,hp=t%6.4<.3?Math.round(Math.sin((t%6.4)/.3*Math.PI)*2):0,u=-hp;sh(5);
    const C='#a8968a',CD='#867468',CL='#c8b8aa';
    P(-5,-5+u,7,4,C);P(-5,-6+u,4,1,C);P(-4,-7+u,2,1,CL);P(-5,-2+u,3,1,CD);P(-6,-5+u,2,2,'#f6f4ee');P(-1,-3+u,3,2,CL);
    P(1,-8+u,4,4,C);P(2,-7+u,3,2,CL);P(4,-7+u,1,1,E);P(5,-6+u,1,1,nz?'#e8a0a8':C);
    P(1,-12+u+tw,2,4,C);P(2,-11+u+tw,1,3,'#e8b8b8');P(0,-11+u,1,3,CD);
    P(-4,-1+u,3,1,CD);P(1,-1+u,2,1,C);},
  finch:(P,sh,t,E)=>{const pk=t%2.2<.4?1:0;sh(3);
    P(-5,-4,2,1,'#2a2430');P(-3,-5,5,3,'#d8b890');P(-2,-4,3,1,'#2a2430');P(-2,-3,3,1,'#f2c94c');P(-1,-2,4,1,'#f6f0e4');
    P(1,-7+pk,3,2,'#f6f0e4');P(1,-7+pk,2,1,'#2a2430');P(3,-7+pk,1,2,'#d8403a');P(4,-6+pk,1,1,'#e8d8b0');P(2,-6+pk,1,1,E);
    P(0,-1,1,1,'#b8a080');P(2,-1,1,1,'#b8a080');},
  frog:(P,sh,t,E)=>{const cr=Math.floor(t*2.6)%3===0,bl=t%3.7<.15;sh(4);
    const G='#5aa84a',GD='#3f8a3a',GL='#8fd06a';
    P(-4,-3,7,3,G);P(-4,-1,2,1,GD);P(2,-1,2,1,GD);P(-3,-4,5,1,G);P(-2,-3,1,1,GD);P(0,-2,1,1,GD);
    P(-3,-5,2,2,G);P(1,-5,2,2,G);P(-3,-5,2,1,bl?G:'#f2e080');P(1,-5,2,1,bl?G:'#f2e080');P(-2,-5,1,1,bl?GD:E);P(2,-5,1,1,bl?GD:E);
    P(-1,-1,3,1,GL);if(cr)P(0,0,2,1,'#e8f0c0');},
  snail:(P,sh,t,E,n,sil)=>{const s=Math.floor(t*.5)%2;sh(4);
    P(-4,-1,9,1,'#c8b898');P(3,-2,2,1,'#c8b898');P(4,-4,1,2,'#b8a888');P(5,-5+s,1,1,'#3a3440');P(3,-4,1,1,'#b8a888');
    P(-3,-6,6,5,'#c08a4a');P(-2,-7,4,1,'#c08a4a');P(-3,-6,1,1,'#d8a868');P(-2,-5,4,1,'#8a5a2a');P(1,-4,1,2,'#8a5a2a');P(-1,-3,2,1,'#8a5a2a');P(-1,-4,1,1,'#e0b070');
    if(!sil)P(-6,0,4,1,'rgba(220,235,255,.5)');},
  hedgehog:(P,sh,t,E)=>{const sn=Math.floor(t*4)%2,w=0;sh(5);
    const S='#6a5040',SL='#a8907a',F='#d8b898';
    P(-5,-4,8,3,S);P(-4,-5,6,1,S);P(-3,-6,4,1,S);P(-6,-3,1,2,S);
    [[-4,-5],[-2,-6],[0,-5],[2,-4],[-5,-3],[-1,-4],[1,-6],[-3,-4]].forEach(([a,b])=>P(a,b,1,1,SL));
    P(3,-3,3,2,F);P(4,-4,1,1,F);P(6,-2+sn,1,1,E);P(4,-3,1,1,E);P(-4,-1,2,1,'#5a4030');P(1,-1,2,1,'#5a4030');},
  owl:(P,sh,t,E)=>{const bl=t%4.1<.18,tn=Math.floor(t/5)%3===1?1:0,O='#8a6a4a',OD='#6a5038',OL='#d8c0a0';
    P(-3,-11,1,1,OD);P(3,-11,1,1,OD);P(-3,-10,7,9,O);P(-2,-1,5,1,O);P(-4,-7,1,5,OD);P(4,-7,1,5,OD);
    P(-2,-9,5,4,OL);P(-2,-8,2,2,bl?OL:'#f2c94c');P(1,-8,2,2,bl?OL:'#f2c94c');if(!bl){P(-1+tn,-7,1,1,E);P(2+tn,-7,1,1,E);}P(0,-6,1,1,'#e0a040');
    P(-2,-4,5,3,'#c8a880');P(-1,-3,1,1,OD);P(1,-4,1,1,OD);P(0,-2,1,1,OD);P(-1,0,1,1,'#e0a040');P(1,0,1,1,'#e0a040');},
  fox:(P,sh,t,E,n,sil)=>{const sw=Math.round(Math.sin(t*1.5)),bl=t%3.3<.15,F='#e0782a',FD='#b85a1e',FL='#f2a060',W='#f6f4ee',K='#2a2430';sh(8);
    P(-10,-3+sw,4,2,F);P(-12,-3+sw,2,2,W);P(-9,-4+sw,2,1,FL);   // tail
    P(-6,-5,9,4,F);P(-5,-6,6,1,F);P(-5,-5,4,1,FL);P(-6,-2,9,1,FD);P(-5,-1,2,1,K);P(1,-1,2,1,K);
    P(2,-6,3,4,W);P(3,-9,4,4,F);P(3,-10,1,1,K);P(5,-10,1,1,K);P(3,-9,1,1,FD);P(6,-7,2,1,W);P(8,-7,1,1,K);P(5,-8,1,1,bl?F:K);P(4,-7,2,1,W);
    if(n&&!sil){X.globalAlpha=.25;P(4,-9,4,3,'#ffcf6a');X.globalAlpha=1;}},
  heron:(P,sh,t,E,n,sil)=>{const st=t%6<.5,b=st?2:0,G='#a8b0b8',GD='#7c848e',GL='#d8dde2',W='#f2f4f6',K='#2a2430',Y='#e8c050',L='#c8a86a';
    if(!sil){X.globalAlpha=.5;P(-5,0,11,1,'#bfe9ff');X.globalAlpha=1;}
    P(-1,-7,1,7,L);P(1,-7,1,7,L);
    P(-5,-12,8,5,G);P(-4,-13,6,1,G);P(-6,-10,2,3,GD);P(-3,-12,5,1,GL);P(-5,-8,7,1,GD);P(-7,-9,2,1,GD);
    P(1,-16+b,2,5-b,W);P(2,-18+b,2,3,W);P(1,-20+b,3,3,W);P(1,-21+b,2,1,K);P(-1,-21+b,2,1,K);P(2,-19+b,1,1,E);P(4,-19+b,4,1,Y);P(1,-15+b,1,3,K);},
  deer:(P,sh,t,E,n,sil)=>{const gr=t%9<2.2,fl=Math.floor(t*1.1)%6===0?1:0,C='#a06a3a',CD='#7c4e28',CL='#c08a5a',W='#f2ece0',K='#2a2430',A='#d8c8a8';sh(7);
    P(-6,-8,1,7,CD);P(-4,-8,1,7,C);P(3,-8,1,7,CD);P(5,-8,1,7,C);P(-6,-1,1,1,K);P(-4,-1,1,1,K);P(3,-1,1,1,K);P(5,-1,1,1,K);   // legs and hooves
    P(-7,-13,13,5,C);P(-6,-14,10,1,C);P(-5,-13,9,1,CL);P(-6,-9,11,1,CD);P(-8,-13,2,3,W);P(-8,-14,1,1,W);
    if(gr){P(5,-12,2,2,C);P(6,-10,2,2,C);P(7,-8,2,2,C);P(7,-6,3,3,C);P(9,-5,1,1,K);P(8,-6,1,1,E);P(7,-8,1,2,CD);P(6,-9,1,1,CD);}   // head down, grazing
    else{P(4,-17,2,4,C);P(5,-19,4,3,C);P(8,-18,1,1,K);P(6,-18,1,1,E);P(4,-20+fl,1,2,CD);P(5,-21,1,2,A);P(7,-21,1,2,A);P(5,-22,1,1,A);P(8,-22,1,1,A);}},
  mole:(P,sh,t,E,n,sil)=>{const ph=(t%7)/7,up=ph<.55?Math.min(1,ph*8):Math.max(0,1-(ph-.55)*8),h=Math.round(up*4),M='#7a5434',MD='#5e3f26',ML='#9a6e48';
    P(-6,-2,13,2,M);P(-5,-3,11,1,M);P(-3,-4,7,1,M);P(-4,-3,3,1,ML);P(-6,-1,13,1,MD);P(4,-2,1,1,ML);P(-2,-3,1,1,MD);
    if(h){P(-2,-3-h,5,h,'#3a3440');P(-1,-4-h,3,1,'#3a3440');P(-1,-3-h,1,1,'#55505e');P(2,-3-h,2,1,'#e8a0a8');P(1,-4-h,1,1,'#8a8a92');if(h>2){P(-3,-4,1,1,'#e8a0a8');P(3,-4,1,1,'#e8a0a8');}}},
};

/* ---------- the mailbox: letters and the album ---------- */
const mailM=document.getElementById('mailM');
let mailTab='l', mailOpenI=null, mailHost=null;
function openMail(){
  mailTab=visiting?'a':'l';mailOpenI=null;mailHost=null;ltrTo=null;ltrSent=null;try{Sfx.paper();}catch(e){}
  if(visiting){const vid=String(visiting.id||'');if(window.__zoo&&/^[\w-]{1,64}$/.test(vid))window.__zoo.load(vid).then(d=>{mailHost=zooClean(d);if(mailM.classList.contains('show'))renderMail();}).catch(()=>{});}
  renderMail();mailM.classList.add('show');
}
function closeMail(){mailM.classList.remove('show');ltrTo=null;ltrSent=null;}
document.getElementById('mailNo').onclick=closeMail;
mailM.addEventListener('click',e=>{if(e.target===mailM)closeMail();});
document.querySelectorAll('#mailTabs button').forEach(b=>b.onclick=()=>{mailTab=b.dataset.t;mailOpenI=null;ltrTo=null;renderMail();});
const zooNum=['no','a','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const zooCnt=(n,a)=>n===1?(a.an?'an ':'a ')+a.n.toLowerCase():(zooNum[n]||n)+' '+a.pl;
const zooList=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
const zooCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function zooWhen(s){   // "last night", "this morning", "on Tuesday evening"
  const st=new Date(zooStart(s)),h=st.getHours(),part=h<5||h>=21?'night':h<11?'morning':h<17?'afternoon':'evening';
  const day=new Date(st);if(h<5)day.setDate(day.getDate()-1);day.setHours(0,0,0,0);
  const t0=new Date();t0.setHours(0,0,0,0);if(new Date().getHours()<5&&part==='night')t0.setDate(t0.getDate()-1);
  const dd=Math.round((t0-day)/864e5),wd=day.toLocaleDateString('en-GB',{weekday:'long'});
  if(part==='night')return dd<=0?'tonight':dd===1?'last night':'on '+wd+' night';
  return dd<=0?'this '+part:dd===1?'yesterday '+part:'on '+wd+' '+part;
}
function mailDate(t){const d=new Date(t),a=new Date();a.setHours(0,0,0,0);const dd=Math.round((a-new Date(d).setHours(0,0,0,0))/864e5);
  return dd<=0?'Today':dd===1?'Yesterday':d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});}
function mailTitle(L){
  if(L.k==='f'&&L.f==='letter')return L.y?L.n+' said yes!':'From '+L.n;
  if(L.k==='f')return L.f==='gift'?L.n+' sent you '+(vegBy(L.veg)?'a '+vegBy(L.veg).n.toLowerCase():'a gift'):L.n+' watered your plants';
  if(L.k==='h')return 'Welcome to your mailbox';
  if(L.k==='w')return 'Your week in the garden';
  const ks=[...new Set(L.l.map(e=>e[0]))];
  return ks.length===1&&L.l.length===1?zooCap(zooCnt(1,zooA(ks[0])))+' came by':L.l.length+' visitors came by';
}
function mailParas(L){
  if(L.k==='f')return L.f==='letter'&&!L.pic&&!L.drw&&!L.g?[cleanText(L.txt)]:[];
  if(L.k==='h')return ['Friends write here: letters, and when they water your plants or leave you a gift.','Animals visit your garden too. The album keeps everyone who has come by.'];
  if(L.k==='w'){const x=L.x||{},P=[];
    P.push(!x.n?'No watering this week. The garden is patient.':x.n===1?'You watered once this week.':'You watered '+x.n+' times, on '+(x.d===1?'one day':x.d+' days')+'.');
    if(x.top)P.push(x.top+' got the most care.');
    if(x.th)P.push(x.th+' could use some water.');
    if(x.v&&x.v.length)P.push('Who came by:');
    return P;}
  const ks=zooByKind(L).map(r=>r[0]);
  return [(L.l.length===1?'It':'They')+' left you '+(ks.length<=3?zooList(ks.map(k=>zooA(k).gift)):'little gifts')+'.'];
}
// the visits of a note, one row per kind: [kind, how many, last slot], most frequent first
function zooByKind(L){const by={};L.l.forEach(([k,s])=>{if(zooA(k))(by[k]=by[k]||[]).push(s);});
  return Object.keys(by).map(k=>[k,by[k].length,Math.max(...by[k])]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);}
function envCanvas(open){
  const c=document.createElement('canvas');c.width=12;c.height=9;const keep=X;X=c.getContext('2d');
  try{R(0,0,12,9,'#2a2430');R(1,1,10,7,open?'#efe6d4':'#fffdf7');
    for(let i=0;i<5;i++){R(1+i,1+i,1,1,'#2a2430');R(10-i,1+i,1,1,'#2a2430');}
    if(!open){R(5,4,2,2,'#e8443a');}}finally{X=keep;}
  pxCanvas(c);c.className='env';return c;
}
/* a letter in the mailbox (Sisi, 14 Dec 2026: "Mailbox zu langweilig"): a pixel envelope with a stamp of who wrote it.
   New: the flap is shut with a red wax seal. Read: the flap is open and the letter peeks out. 2 screen px per pixel. */
function mailEnvCanvas(m,open){
  const W2=38,H2=32,c=document.createElement('canvas');c.width=W2;c.height=H2;const keep=X;X=c.getContext('2d');
  try{const ink='#2a2430',pap='#fffdf7',cream='#f6ead2',sh='#d9c4a3',by=11,bh=21;
    /* a triangle with a solid ink edge: apex at (19, ay), base on row b0, pointing up (dir -1) or down (dir 1) */
    const tri=(b0,ay,fill)=>{const n=Math.abs(ay-b0),dir=ay<b0?-1:1;let pw=18;
      for(let k=0;k<=n;k++){const y=b0+dir*k,w=Math.max(1,Math.round(18*(1-k/n)));R(19-w,y,2*w,1,fill);
        R(19-pw,y,pw-w+1,1,ink);R(19+w-1,y,pw-w+1,1,ink);pw=w;}};
    if(open){tri(by,1,cream);R(8,5,22,9,pap);R(8,5,22,1,ink);R(8,5,1,9,ink);R(29,5,1,9,ink);R(11,8,13,1,sh);R(11,10,16,1,sh);}
    R(0,by,W2,bh,ink);R(1,by+1,W2-2,bh-2,cream);
    for(let k=0;k<10;k++){const w=Math.round(18*k/10);R(1+w,by+bh-2-k,2,1,sh);R(W2-3-w,by+bh-2-k,2,1,sh);}   /* the folds of the front */
    if(!open){tri(by,by+12,pap);R(0,by,W2,1,ink);R(17,by+10,5,4,'#d9483b');R(16,by+11,7,2,'#d9483b');R(17,by+11,2,1,'#e8506c');R(18,by+13,3,1,'#c96f6f');}   /* the shut flap and its wax seal */
    /* the stamp: perforated edge, a picture of who wrote */
    const sx=24,sy=by+3,SW=12,SH=12;R(sx,sy,SW,SH,pap);for(let k=0;k<SW;k+=2){R(sx+k,sy,1,1,sh);R(sx+k,sy+SH-1,1,1,sh);}for(let k=0;k<SH;k+=2){R(sx,sy+k,1,1,sh);R(sx+SW-1,sy+k,1,1,sh);}
    const bg=m.k==='f'?'#ffb3c4':m.k==='w'?'#9fc4ef':m.k==='h'?'#b8e0a8':'#a8e0da';R(sx+1,sy+1,SW-2,SH-2,bg);
    const ks=m.k==='v'?[...new Set((m.l||[]).map(e=>e[0]))]:[];
    if(m.k==='f'&&m.f==='letter'){const H=(x,y,w)=>R(sx+x,sy+y,w,1,'#e8506c');H(2,3,3);H(6,3,3);H(1,4,9);H(1,5,9);H(2,6,7);H(3,7,5);H(4,8,3);H(5,9,1);R(sx+2,sy+4,2,1,'#fffdf7');R(sx+6,sy+6,2,1,'#c9384e');}
    else if(m.k==='f'&&m.f==='water'){R(sx+5,sy+2,2,1,'#5b9bd5');R(sx+4,sy+3,4,2,'#5b9bd5');R(sx+3,sy+5,6,3,'#5b9bd5');R(sx+4,sy+8,4,1,'#3f6fae');R(sx+4,sy+5,1,2,'#9fd4e8');}
    else if(m.k==='f'){R(sx+2,sy+4,8,6,'#c9925e');R(sx+2,sy+4,8,1,'#e6b17e');R(sx+5,sy+4,2,6,'#d9483b');R(sx+2,sy+6,8,1,'#d9483b');R(sx+4,sy+2,1,2,'#d9483b');R(sx+7,sy+2,1,2,'#d9483b');}
    else if(m.k==='w'){const cx=sx+5,cy=sy+5;R(cx-1,cy-1,4,4,'#ffd23f');R(cx,cy-2,2,6,'#ffd23f');R(cx-2,cy,6,2,'#ffd23f');R(cx,cy,2,2,'#f2a03a');}
    else if(m.k==='h'||!ks.length||!zooA(ks[0])){R(sx+5,sy+4,1,5,'#2f7a3a');R(sx+3,sy+4,2,1,'#4f9e43');R(sx+2,sy+3,2,1,'#4f9e43');R(sx+6,sy+3,2,1,'#4f9e43');R(sx+7,sy+2,2,1,'#4f9e43');R(sx+3,sy+9,5,1,'#8a5a36');}
    else{X.save();X.beginPath();X.rect(sx+1,sy+1,SW-2,SH-2);X.clip();zooDraw(ks[0],sx+6,sy+SH-2,1.1,1,0,false,null);X.restore();}
  }finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;
}
function animalCanvas(k,seen,w,h){
  w=w||28;h=h||26;const c=document.createElement('canvas');c.width=w;c.height=h;const keep=X;X=c.getContext('2d');
  try{zooDraw(k,Math.floor(w/2),h-(k==='duck'||k==='heron'?2:1),1.1,1,0,false,seen?null:'#d6cdc2');}finally{X=keep;}
  pxCanvas(c);return c;
}
/* letters from friends (Sisi, 15 Dec 2026): made from what friends did, read from their own rows (10-gift.js, 10-flora.js);
   nothing stored but which ones you opened, on this device */
function mailFriendL(){if(visiting)return [];const out=[],old=Date.now()-14*864e5;
  (typeof giftAll!=='undefined'?giftAll:[]).forEach(r=>{if(r.at>old)out.push({i:'fg'+r.by+r.at,t:r.at,k:'f',f:'gift',n:r.n||'A friend',veg:r.k});});
  (typeof fwAll!=='undefined'?fwAll:[]).forEach(r=>{const at=Math.max(0,...r.p.map(e=>e.at));if(at>old)out.push({i:'fw'+r.by+at,t:at,k:'f',f:'water',n:r.n||'A friend'});});
  const lold=Date.now()-60*864e5;
  (typeof ltrAll!=='undefined'?ltrAll:[]).forEach(e=>{if(e.at>lold)out.push({i:'fl'+e.by+e.at,t:e.at,k:'f',f:'letter',n:e.n||'A friend',txt:e.t,pic:e.p,drw:e.d,g:e.g,y:e.y,by:e.by});});
  return out;}
let mailFrSeen=null;
function mailFrSet(){if(!mailFrSeen){try{mailFrSeen=new Set(JSON.parse(localStorage.getItem('garden-fmail-'+(myId||'me')))||[]);}catch(e){mailFrSeen=new Set();}}return mailFrSeen;}
const mailFrRead=m=>mailFrSet().has(m.i);
function mailFrMark(m){const s=mailFrSet();if(s.has(m.i))return;s.add(m.i);try{localStorage.setItem('garden-fmail-'+(myId||'me'),JSON.stringify([...s].slice(-200)));}catch(e){}}
const mailAll=Z=>mailFriendL().concat(Z.m.filter(m=>m.k==='h')).sort((a,b)=>b.t-a.t);
function renderMail(){
  const own=!visiting,Z=own?zooState():(mailHost||{a:{},m:[]}),body=document.getElementById('mailBody');body.innerHTML='';
  if(ltrTo){ltrRender(body);return;}
  document.getElementById('mailT').textContent=own?'Mailbox':((visiting.data&&visiting.data.name)||'Friend')+'’s album';
  const tabs=document.getElementById('mailTabs');tabs.style.display=own?'':'none';
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===mailTab));
  if(mailTab==='a'||!own){
    const seen=ZOO.filter(a=>Z.a[a.k]&&Z.a[a.k].n);
    const sub=document.createElement('p');sub.className='stillsub';
    sub.textContent=seen.length?seen.length+' of '+ZOO.length+' have come by.':(own?'Nobody yet. Come back later, animals visit while you are away.':'Nobody has come by yet.');
    const grid=document.createElement('div');grid.className='zgrid';
    ZOO.forEach(a=>{const e=Z.a[a.k],n=e&&e.n||0,d=document.createElement('div');d.className='zc'+(n?'':' no');
      const nm=document.createElement('span');nm.className='n';nm.textContent=n?a.n:'???';
      const c=document.createElement('span');c.className=n?'c':'h';c.textContent=n?(n===1?'1 visit':n+' visits'):a.hint;
      d.append(animalCanvas(a.k,!!n),nm,c);grid.appendChild(d);});
    body.append(sub,grid);return;
  }
  const L=mailOpenI&&mailAll(Z).find(m=>m.i===mailOpenI);
  if(L){
    if(L.k==='f')mailFrMark(L);else if(!L.r){L.r=1;zooSave();}
    const v=document.createElement('div');v.className='mlv';
    const h=document.createElement('div');h.className='mh';h.textContent=mailTitle(L);
    const dt=document.createElement('div');dt.className='md';dt.textContent=mailDate(L.t);v.append(h,dt);
    const rows=R0=>{const box=document.createElement('div');box.className='mvis';
      R0.forEach(([k,n,last])=>{const a=zooA(k);if(!a)return;const r=document.createElement('div');r.className='mvr';
        const nm=document.createElement('span');nm.className='mvn';nm.textContent=n===1?zooCap((a.an?'an ':'a ')+a.n.toLowerCase()):n+' '+a.pl;
        const wh=document.createElement('span');wh.className='mvw';wh.textContent=last?zooWhen(last):'';
        r.append(animalCanvas(k,true,24,24),nm,wh);box.appendChild(r);});return box;};
    if(L.k==='v')v.appendChild(rows(zooByKind(L)));
    mailParas(L).forEach(t=>{const p=document.createElement('p');p.textContent=t;v.appendChild(p);});
    if(L.k==='w'&&L.x&&L.x.v&&L.x.v.length)v.appendChild(rows(L.x.v.map(([k,n])=>[k,n,0])));
    if(L.k==='v'&&L.c){const b=document.createElement('button');b.type='button';b.className='btn mgift';
      if(L.g){b.disabled=true;b.textContent=L.c+' coins taken';}
      else{b.textContent='Take '+L.c+' coins';b.onclick=()=>{if(L.g)return;L.g=1;zooSave();earnCoins(L.c);renderMail();};}
      v.appendChild(b);}
    if(L.drw)v.appendChild(ltrSketch(L.drw));else if(L.pic)v.appendChild(ltrPicCanvas(L.pic));
    if(L.g&&L.y)v.appendChild(ltrCoupon(L.g,'from you',''));
    else if(L.g){v.appendChild(ltrCoupon(L.g,'for you',L.txt));ltrMine(L.by);}
    if(L.f==='letter'){v.classList.add('ltrv');const ft=document.createElement('div');ft.className='ltrfoot';
      if(L.g&&!L.y&&ltrCan(L.by)){if(ltrSaidYes(L.by,L.t)){const y=document.createElement('span');y.className='ltryes';y.textContent='You said yes';ft.appendChild(y);}
        else ft.appendChild(ltrStk('Yes!',()=>ltrYes(L),'',LTR_V_STK));}
      else if(ltrCan(L.by))ft.appendChild(ltrStk('Reply',()=>ltrWrite(L.by)));
      const rp=document.createElement('button');rp.type='button';rp.className='mlback ltrrep';rp.textContent='Report';
      rp.onclick=()=>{closeMail();openReport({mode:'report',u:L.by,n:L.n,text:L.pic||L.drw?'(a picture)':L.txt,g:L.pic||L.drw?'picture':'letter'});};ft.appendChild(rp);v.appendChild(ft);}
    const back=document.createElement('button');back.type='button';back.className='mlback';back.textContent='All letters';back.onclick=()=>{mailOpenI=null;renderMail();};
    body.append(v,back);return;
  }
  const list=document.createElement('div');list.className='mltl';
  if(!SOLO&&myId&&window.__letter&&ltrFriends().length){const w=document.createElement('button');w.type='button';w.className='mlt mlw';w.setAttribute('aria-label','Write');const wt=document.createElement('span');wt.className='mt';wt.textContent='Write';w.append(ltrPadCanvas(),wt);w.onclick=()=>ltrWrite('');list.appendChild(w);
    const dw=document.createElement('button');dw.type='button';dw.className='mlt mlw';dw.setAttribute('aria-label','Draw');const dt=document.createElement('span');dt.className='mt';dt.textContent='Draw';dw.append(ltrArtCanvas(),dt);dw.onclick=()=>ltrWrite('','p');list.appendChild(dw);
    const vw=document.createElement('button');vw.type='button';vw.className='mlt mlw';vw.setAttribute('aria-label','Voucher');const vt=document.createElement('span');vt.className='mt';vt.textContent='Voucher';vw.append(ltrVCanvas(),vt);vw.onclick=()=>ltrWrite('','v');list.appendChild(vw);}
  if(!mailAll(Z).length&&!list.children.length){const p=document.createElement('p');p.className='stillsub';p.textContent='No letters yet.';body.appendChild(p);return;}
  mailAll(Z).forEach(m=>{const b=document.createElement('button');b.type='button';const nw=m.k==='f'?!mailFrRead(m):!m.r;b.className='mlt'+(nw?' new':'');
    const tt=document.createElement('span');tt.className='mt';tt.textContent=m.k==='h'?'Welcome':m.k==='f'?m.n:mailTitle(m);
    const dd=document.createElement('span');dd.className='md';dd.textContent=mailDate(m.t);
    b.setAttribute('aria-label',mailTitle(m)+', '+mailDate(m.t)+(nw?', new':''));
    b.append(mailEnvCanvas(m,!nw),tt,dd);b.onclick=()=>{mailOpenI=m.i;renderMail();};list.appendChild(b);});
  if(!mailAll(Z).length){const p=document.createElement('p');p.className='stillsub';p.textContent='No letters yet.';body.appendChild(p);}
  body.appendChild(list);
}

// test hooks: screen spots of the mailbox and of an animal, the album, and letting time pass
window.__mailSpot=()=>[(VX+MAILBOX.x)*S,(OY+MAILBOX.y-10-camR)*S];
window.__zooSpot=k=>{zooRefresh();const o=zooNow.find(o=>o.a.k===k);if(!o)return null;return [(VX+(o.sx??o.x))*S,(OY+(o.sy??o.y)-4-camR)*S];};
window.__zooState=()=>JSON.parse(JSON.stringify(zooClean(zooState())));
window.__zooBack=h=>{const Z=zooState();if(Z.t)Z.t=Math.max(1,Z.t-Math.round(h/2));zooTally();return zooUnread();};
