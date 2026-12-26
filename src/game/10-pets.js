/* ================= your animals (Sisi, 25 Dec 2026, André's wish: "mehr Tiere haben") =================
   Six animals from the Garden Catalogue (chapter "Animals", pictures in 10-pets-art.js). At most two are out, so the garden
   stays calm: one more out, and the one that was out longest goes into the Store box. The puppy follows you, the cat naps and
   sits down beside you, the others keep to their corner (PETS.z). Tap one: a hop and a heart. Hold and drag: it lives there
   from then on (coins row pl), or goes into the box. Every few days each has a present lying beside it (coins row pg: the day
   you took the last one). Friends see them walking about and can pet them; presents are only for you.
   The hen lays hers (Sisi, 26 Dec 2026: "Huhn soll Eier legen können"): see "the hen's nest" below. */
const PET_MAX=2;
const PETS={   /* z: its corner x0,x1,y0,y1; sp: px a second; nap: how often it sleeps; g: the present, every d days, n of them */
  puppy:{z:[40,200,180,330],sp:34,nap:.1,g:'coin',n:5,d:1},
  kitty:{z:[26,104,176,232],sp:24,nap:.6,g:'',n:0,d:0},
  hen:{z:[78,106,652,704],sp:16,nap:.08,g:'egg',n:1,d:0},
  bunny:{z:[34,96,232,330],sp:32,nap:.15,g:'seed',n:1,d:3},
  lamb:{z:[142,212,270,334],sp:13,nap:.25,g:'wool',n:3,d:3},
  hog:{z:[16,60,176,222],sp:12,nap:.1,g:'berry',n:2,d:1}};
const petDay=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)+(window.__petSkip||0);};
function cleanPg(o){const r={};if(o&&typeof o==='object')Object.keys(PETS).forEach(k=>{const v=Math.floor(+o[k]);if(v>0&&v<1e5)r[k]=v;});return r;}
const petsOut=()=>{const own=visiting?(hereW(),visOwn[String(visiting.id||'')]||[]):wallet().own;return own.filter(id=>PETS[id]&&hereOwns(id)).slice(-PET_MAX);};
/* room for the one that comes out: the first of the others goes into the box */
function petRoom(id){if(!PETS[id])return;const w=wallet(),out=w.own.filter(x=>PETS[x]&&x!==id&&hereOwns(x));if(out.length<PET_MAX)return;
  w.off=w.off||{};out.slice(0,out.length-PET_MAX+1).forEach(x=>{w.off[x]=1;const p=petSt[x];if(p&&scene==='garden')storeFly(x,p.x,p.y);});
  w.own=w.own.filter(x=>x!==id).concat(id);saveWallet();}   /* the newest one out stands last */

let petSt={},petFor='',petDrag=null;
const petCvs={};
function petCv(id,f,blink){const k=id+f+(blink?'b':'');if(petCvs[k])return petCvs[k];
  const rows=PET_ART[id][f],c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='.')return;x.fillStyle=ch==='E'?(blink?PET_PAL[rows[j-1][i]]||'#6e4632':'#2a2430'):PET_PAL[ch];x.fillRect(i,j,1,1);}));
  return petCvs[k]=c;}
/* f: 0 stands, 1 and 2 steps, 3 asleep; up: pixels off the ground */
function petDraw(id,x,y,d,f,blink,up){const c=petCv(id,f,blink),w=c.width,x0=Math.round(x)-(w>>1),y0=Math.round(y)-c.height+1-(up||0);x=Math.round(x);y=Math.round(y);
  if(X===g){X.globalAlpha=.28;ell(x,y,Math.max(3,Math.round(w*.42)-(up>2?2:0)),id==='chick'?1:2,'#1e3a1e');X.globalAlpha=1;}
  if(d<0){X.save();X.translate(2*x0+w,0);X.scale(-1,1);X.drawImage(c,x0,y0);X.restore();}else X.drawImage(c,x0,y0);}

const petFree=(x,y)=>x>-OX+12&&x<CW+OX-12&&y>164&&y<WORLD_H-10&&!solidAt(x,y)&&!isWater(x,y)&&!inPond(x,y,8);
function petZone(id){const p=((hereW().pl||{})[id]||[])[0];return p?[p[0]-34,p[0]+34,p[1]-22,p[1]+22]:PETS[id].z;}
function petSpot(id){const z=petZone(id);for(let k=0;k<40;k++){const x=z[0]+Math.random()*(z[1]-z[0]),y=z[2]+Math.random()*(z[3]-z[2]);if(petFree(x,y)&&!arrBad(x,y))return [x,y];}return null;}
/* ---------- the hen's nest ----------
   A little straw nest beside her place. An egg every HEN_H hours, at most HEN_MAX wait for you. Those from while you were away
   lie there already; the newest one she lays when the nest is in the picture: she walks over, sits down, wriggles, clucks.
   pg.hen counts in steps of HEN_H hours (not in days like the others): the step up to which you have taken her eggs. */
const HEN_H=8,HEN_MAX=3,HEN_SIT=3.4;
PET_ART.hen[4]=PET_ART.hen[0].slice(0,16).concat(PET_ART.hen[3].slice(16));   /* sitting with open eyes */
const henStep=()=>petDay()*24/HEN_H+Math.floor(new Date().getHours()/HEN_H);
const henDue=()=>{const p=(wallet().pg||{}).hen;return p?clamp(henStep()-p,0,HEN_MAX):1;};   /* a new hen starts with one */
function henNest(x,y){for(const [a,b] of [[0,-20],[20,4],[-20,4],[0,14],[26,-8],[-26,-8]])if(petFree(x+a,y+b)&&petFree(x+a-9,y+b)&&petFree(x+a+9,y+b)&&!arrBad(x+a,y+b))return {x:Math.round(x+a),y:Math.round(y+b)};return {x:Math.round(x),y:Math.round(y)};}
function henEggs(P,n){P.g=n>0?{x:P.nest.x,y:P.nest.y,t:P.g?P.g.t:0,n}:null;}
/* true while she is busy laying */
function henLay(P,dt,now){if(visiting||!myId)return false;const N=P.nest,due=henDue(),have=P.g?P.g.n:0;
  if(!P.seen||due-have>1){P.seen=true;henEggs(P,due-1);return false;}   /* just come, or the page slept overnight */
  if(have>due){henEggs(P,due);return false;}   /* taken on another device */
  if(P.sit){P.sit+=dt;P.mv=false;P.x=N.x;P.y=N.y;if(P.sit<HEN_SIT)return true;
    P.sit=0;P.lay=false;P.gAt=now+4000;P.next=now+900;P.hop=.4;P.out=true;P.tx=N.x-22*P.dir;P.ty=N.y+10;henEggs(P,Math.min(due,have+1));
    const w=wallet();w.pg=w.pg||{};if(!w.pg.hen){w.pg.hen=henStep()-1;saveWallet();}   /* her first egg: from now on the hours count */
    try{Sfx.pet('hen');}catch(e){}
    for(let k=0;k<5;k++)spawn({kind:'puff',x:N.x+(Math.random()*16-8),y:N.y-2,vy:-7,life:.45});return true;}
  if(P.out){if(petStep(P,dt,26)){P.out=false;P.dir=N.x>P.x?1:-1;P.next=now+2500;}return true;}   /* down again, a look back at it */
  if(!P.lay){const sy=N.y-camR+OY;if(have>=due||now<P.gAt||sy<30||sy>H-30)return false;P.lay=true;P.z=0;}
  P.tx=N.x;P.ty=N.y;if(petStep(P,dt,22)){P.x=N.x;P.y=N.y;P.sit=.001;}return true;}
const NEST_BACK=['......kkkkkkkkkkk......','...kkkyyLyyyyLyyykkk...','..kyLyyooyyoooyyoyyLk..','.kyyoodddddddddddooyyk.','.kyoddddddddddddddddok.'],
  NEST_FRONT=['kLyk...............kyLk','kyyLykk.........kkyLyok','.kyLyyykkkkkkkkkyyyyok.','.kooyyLyyyyLyyyLyyyook.','..kkooyyyLyyyyooyyokk..','....kkkooooooooookk....','.......kkkkkkkkk.......'];
const NEST_PAL={k:'#6e4632',y:'#dfa868',L:'#f2d16b',o:'#c99b5c',d:'#8a5a36'};
const nestArt=(rows,x,y)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')R(x-11+i,y+j,1,1,NEST_PAL[c]);}));
function nestItems(P,t){const {x,y}=P.nest,n=P.g?P.g.n:0;return [
  {y:y-.5,d:()=>{X.globalAlpha=.28;ell(x,y+4,11,2,'#1e3a1e');X.globalAlpha=1;nestArt(NEST_BACK,x,y-6);
    if(!P.sit){const e=(a,b)=>vegArt((i,j,c)=>R(i,j,1,1,c),'egg',x+a,y+b);if(n>1){e(-5,0);e(5,0);}if(n!==2&&n)e(0,1);if(n&&t%2.4<.3){R(x+7,y-13,1,3,'#fffdf7');R(x+6,y-12,3,1,'#fffdf7');}}}},
  {y:y+.5,d:()=>nestArt(NEST_FRONT,x,y-3)}];}

function petNew(id){const p=((hereW().pl||{})[id]||[])[0],s=p&&petFree(...p)?p:petSpot(id)||[(PETS[id].z[0]+PETS[id].z[1])/2,(PETS[id].z[2]+PETS[id].z[3])/2];
  const Z=petZone(id);
  return {id,nest:id==='hen'?henNest((Z[0]+Z[1])/2,(Z[2]+Z[3])/2):null,x:s[0],y:s[1],tx:s[0],ty:s[1],dir:Math.random()<.5?1:-1,mv:false,z:0,next:performance.now()+1500+Math.random()*4000,hop:0,far:0,ph:Math.random()*9,g:null,gAt:performance.now()+2500,
    kids:id==='hen'?[{x:s[0]-13,y:s[1]+1,d:1},{x:s[0]+12,y:s[1]+4,d:-1}]:null};}
/* who the puppy and the cat belong to: you, on a visit the host when they are there */
function petMaster(){if(!visiting)return av;return livePeers().find(p=>p.scene==='garden'&&isHostPeer(p))||null;}
const petSeated=()=>!visiting&&(mySeat!==null||hamOn||fireSeat!==null);
const hogDay=()=>{const h=hourNow();return h>=8&&h<16.5;};   /* the hedgehog sleeps by day and is out from dusk on */

function petStep(P,dt,sp){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy);if(d<1.5){P.mv=false;return true;}
  const k=Math.min(1,sp*dt/d),nx=P.x+dx*k,ny=P.y+dy*k;let mv=false;
  if(petFree(nx,P.y)||!petFree(P.x,P.y)){mv=mv||Math.abs(nx-P.x)>.02;P.x=nx;}
  if(petFree(P.x,ny)||!petFree(P.x,P.y)){mv=mv||Math.abs(ny-P.y)>.02;P.y=ny;}
  if(Math.abs(dx)>1.5)P.dir=dx>0?1:-1;P.mv=mv;return !mv;}
function petsUpdate(dt){
  if(scene!=='garden')return;const who=visiting?String(visiting.id||''):'',now=performance.now();
  if(who!==petFor){petFor=who;petSt={};petDrag=null;}
  const out=petsOut();Object.keys(petSt).forEach(id=>{if(!out.includes(id))delete petSt[id];});
  out.forEach(id=>{const P=petSt[id]||(petSt[id]=petNew(id)),I=PETS[id];P.hop=Math.max(0,P.hop-dt);
    if(petDrag&&petDrag.on&&petDrag.id===id){P.mv=false;return;}
    if(ownAt&&ownAt.id===id){P.mv=false;P.z=0;P.next=now+2500;}   /* it waits while the view glides to it (10-coins.js) */
    else if(!P.nest||!henLay(P,dt,now))petLive(P,I,dt,now);
    if(P.kids)P.kids.forEach((c,i)=>{const s=i?1:-1,gx=P.mv?P.x-P.dir*(13+i*9):P.x+s*13,gy=P.y+(P.mv?0:i?4:1),dx=gx-c.x,dy=gy-c.y,d=Math.hypot(dx,dy);
      c.mv=d>(P.mv?2:4)||c.mv&&d>1;if(c.mv&&d>.5){const k=Math.min(1,24*dt/d);c.x+=dx*k;c.y+=dy*k;if(Math.abs(dx)>1)c.d=dx>0?1:-1;}});
    petGift(P,I,now);});}
function petLive(P,I,dt,now){const id=P.id,M=id==='puppy'?petMaster():id==='kitty'&&petSeated()?av:null;
  if(M){P.z=0;const side=P.x<M.x?-1:1,dx=M.x+side*15-P.x,dy=M.y+2-P.y,d=Math.hypot(dx,dy);
    if(d>(P.mv?4:20)){P.tx=M.x+side*15;P.ty=M.y+2;const stuck=petStep(P,dt,Math.min(105,26+d*1.5));
      P.far=d>150||stuck&&d>34?P.far+dt:0;
      if(P.far>1.5){P.far=0;for(const [a,b] of [[-16,3],[16,3],[0,14],[-26,8],[26,8]])if(petFree(M.x+a,M.y+b)){P.x=M.x+a;P.y=M.y+b;for(let k=0;k<4;k++)spawn({kind:'puff',x:P.x+(Math.random()*10-5),y:P.y,vy:-5,life:.4});break;}}}
    else{P.mv=false;P.far=0;if(Math.abs(M.x-P.x)>3)P.dir=M.x>P.x?1:-1;}
    return;}
  if(id==='hog'&&hogDay()){P.z=now+4000;P.mv=false;return;}
  if(P.z>now){P.mv=false;return;}P.z=0;
  if(P.mv){if(petStep(P,dt,I.sp))P.next=now+(P.mv=false,1800+Math.random()*5000);return;}
  if(now<P.next)return;
  if(Math.random()<I.nap){P.z=now+14000+Math.random()*16000;P.next=P.z+1500;return;}
  const s=petSpot(id);P.next=now+3000;if(s&&!(P.nest&&Math.hypot(s[0]-P.nest.x,s[1]-P.nest.y)<20)){P.tx=s[0];P.ty=s[1];P.mv=true;}}
/* the present: it lies beside the animal until you tap it or walk over it */
function petGift(P,I,now){if(visiting||!myId||!I.g)return;const w=wallet();
  if(!P.g){if(P.nest||now<P.gAt||P.mv||P.z>now&&P.id!=='hog')return;P.gAt=now+3000;if(petDay()-((w.pg||{})[P.id]||0)<I.d)return;
    for(const [a,b] of [[15,3],[-15,3],[0,9],[20,-4],[-20,-4]]){const x=P.x+a*P.dir,y=P.y+b;if(petFree(x,y)&&!arrBad(x,y)&&Math.hypot(x-av.x,y-av.y)>12){P.g={x:Math.round(x),y:Math.round(y),t:now};P.hop=.4;
      for(let k=0;k<5;k++)spawn({kind:'puff',x:x+(Math.random()*10-5),y,vy:-6,life:.45});break;}}
    return;}
  if(P.id==='puppy'&&Math.hypot(av.x-P.g.x,av.y-P.g.y)>170){P.g=null;return;}   /* you went on: it digs again where you are */
  if(Math.hypot(av.x-P.g.x,(av.y-P.g.y)*1.2)<9&&!av.jump&&!av.hop)petTake(P,I);}
function petTake(P,I){const G=P.g,w=wallet();P.g=null;P.gAt=performance.now()+3000;w.pg=w.pg||{};const n=G.n||I.n;w.pg[P.id]=P.nest?henStep()-Math.max(0,henDue()-n):petDay();if(!P.sit)P.hop=.4;
  if(I.g==='coin'){earnCoins(I.n,G.x,G.y-6);return;}   /* saves the wallet too */
  saveWallet();try{Sfx.harvest();}catch(e){try{Sfx.pluck();}catch(er){}}buzz('win');
  if(I.g==='seed'){const m=lwMine();if(m){m.fs=Math.min(20,(m.fs||0)+I.n);lwSave(true);}for(let k=0;k<6;k++)spawn({kind:'spark',x:G.x+(Math.random()*14-7),y:G.y-3,vy:-14,life:.7});return;}
  const m=vgMine();m.b[I.g]=(m.b[I.g]||0)+n;vgSave();vgFly.push({c:I.g,n,x:G.x,y:G.y,t:performance.now(),d:900,h:34});}
function petGiftDraw(k,G,t){const {x,y}=G,up=Math.max(0,Math.round(5*Math.sin(Math.min(1,(performance.now()-G.t)/350)*Math.PI)));
  X.globalAlpha=.28;ell(x,y,4,1,'#1e3a1e');X.globalAlpha=1;
  if(k==='coin'){disc(x,y-4-up,4,'#2a2430');disc(x,y-4-up,3,'#ffd23f');R(x-1,y-6-up,1,3,'#f6ead2');R(x+1,y-5-up,1,3,'#f2a03a');}
  else if(k==='seed')['..kk.kk..','.kgGkGgk.','..kgGgk..','...kGk...','..kkkkk..','.kLoooDk.','.kLoooDk.','..kkkkk..'].forEach((r,j)=>[...r].forEach((c,i)=>{const q={k:'#2a2430',g:'#8fd17c',G:'#4f9e43',L:'#dfa868',o:'#a06c48',D:'#6e4632'}[c];if(q)R(x-4+i,y-7+j-up,1,1,q);}));
  else vegArt((a,b,c)=>R(a,b,1,1,c),k,x,y-up);
  if(t%2.4<.3){R(x+5,y-10,1,3,'#fffdf7');R(x+4,y-9,3,1,'#fffdf7');}}

function petItems(t){if(scene!=='garden')return [];const L=[],now=performance.now();
  Object.values(petSt).forEach(P=>{const f0=Math.floor(t*(P.id==='puppy'?9:6)+P.ph)%2+1,blink=(t+P.ph)%3.7<.13,asleep=P.z>now&&P.hop<=0;
    let up=P.hop>0?Math.round(Math.sin(P.hop/.4*Math.PI)*5):0,f=P.sit?(P.sit>2?3:4):asleep?3:P.mv?f0:0;if(P.sit)up=2;const wr=P.sit>2?Math.round(Math.sin(P.sit*22)):0;const held=petDrag&&petDrag.on&&petDrag.id===P.id;if(held)up=5;
    if(P.id==='bunny'&&P.mv)up=Math.max(up,Math.round(Math.abs(Math.sin(t*7+P.ph))*5));
    L.push({y:held?9998:P.y,d:()=>{petDraw(P.id,P.x+wr,P.y,P.dir,f,blink,up);if(asleep&&P.id!=='hog')alpZs(R,Math.round(P.x)+P.dir*7,Math.round(P.y)-19,t+P.ph,P.dir,'#2a2430');}});
    if(P.kids&&!held)P.kids.forEach((c,i)=>L.push({y:c.y,d:()=>petDraw('chick',c.x,c.y,c.d,asleep?3:0,(t+i*1.3)%3.1<.13,c.mv?Math.floor(t*8+i)%2:P.hop>0?up>>1:0)}));
    if(P.nest)L.push(...nestItems(P,t));else if(P.g)L.push({y:P.g.y,d:()=>petGiftDraw(PETS[P.id].g,P.g,t)});});
  return L;}

/* ---------- tap, hold and drag ---------- */
const petAt=(x,y)=>Object.values(petSt).filter(P=>{const c=petCv(P.id,0);return Math.abs(x-P.x)<c.width/2+2&&y>P.y-c.height-2&&y<P.y+4;}).sort((a,b)=>b.y-a.y)[0]||null;
const petGiftAt=(x,y)=>Object.values(petSt).find(P=>P.g&&Math.abs(x-P.g.x)<9&&y>P.g.y-13&&y<P.g.y+5)||null;
/* a friend, Mochi or a plant that stands in front keeps the tap */
function petHit(x,y){const P=petAt(x,y);if(!P)return null;const p=peerAt(x,y);if(p&&p.y>=P.y)return null;if(alpHit(x,y)&&alp.y>P.y)return null;
  const i=floraAt(x,y);if(i>=0&&flHere().p[i].y>P.y)return null;return P;}
function petTap(x,y){if(scene!=='garden')return false;const G=petGiftAt(x,y);
  if(G&&!visiting){av.run=false;if(Math.hypot(av.x-G.g.x,av.y-G.g.y)<9)petTake(G,PETS[G.id]);else gGo(G.g.x,G.g.y);return true;}
  const P=petHit(x,y);if(!P)return false;if(!P.sit)P.hop=.4;P.z=0;P.mv=false;P.next=performance.now()+3500;if(Math.abs(av.x-P.x)>3)P.dir=av.x>P.x?1:-1;
  spawn({kind:'heart',x:P.x,y:P.y-petCv(P.id,0).height-2,vy:-10,life:1});buzz('double');
  try{P.id==='puppy'?Sfx.woof():P.id==='bunny'||P.id==='hog'?Sfx.hop():Sfx.pet(P.id);}catch(e){}return true;}
/* like the garden's own things: hold, then drag; before that a swipe scrolls and a tap is a tap */
function petHold(e){if(visiting||!myId||!e.isPrimary||arr||moving)return false;const P=petHit(e.clientX/S-VX,e.clientY/S+camR-OY);if(!P)return false;
  const d=petDrag={pid:e.pointerId,id:P.id,cx:e.clientX,cy:e.clientY,on:false,ox:P.x-(e.clientX/S-VX),oy:P.y-(e.clientY/S+camR-OY),x0:P.x,y0:P.y};
  d.tm=setTimeout(()=>{if(petDrag!==d||scene!=='garden'||!petSt[d.id])return;d.on=true;petSt[d.id].sit=0;petSt[d.id].lay=petSt[d.id].out=false;travelTouch=null;browseY=null;av.target=null;const Q=petSt[d.id];Q.z=0;d.x0=Q.x;d.y0=Q.y;
    d.ox=Q.x-(d.cx/S-VX);d.oy=Q.y-(d.cy/S+camR-OY);buzzNow('tap');try{Sfx.lift();}catch(er){}},VB_HOLD);
  return true;}
cvs.addEventListener('pointermove',e=>{const d=petDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.on){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)>8){clearTimeout(d.tm);petDrag=null;}return;}
  const P=petSt[d.id];if(!P)return;binShow(true,e);P.x=clamp(e.clientX/S-VX+d.ox,-OX+12,CW+OX-12);P.y=clamp(e.clientY/S+camR-OY+d.oy,166,WORLD_H-10);if(P.kids)P.kids.forEach((c,i)=>{c.x=P.x+(i?13:-13);c.y=P.y+2;});});
function petDrop(e,back){const d=petDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);petDrag=null;if(!d.on)return;const P=petSt[d.id],inBin=!back&&binOver(e);binShow(false);if(!P)return;
  const w=wallet();if(inBin){w.off=w.off||{};w.off[d.id]=1;delete petSt[d.id];saveWallet();binStore(d.id);return;}
  let [x,y]=back?[d.x0,d.y0]:arrClear(P.x,P.y);
  for(let r=0;r<=80&&!petFree(x,y);r+=4)for(let k=0;k<12;k++){const u=P.x+Math.cos(k*Math.PI/6)*r,v=P.y+Math.sin(k*Math.PI/6)*r;if(petFree(u,v)&&!arrBad(u,v)){x=u;y=v;break;}}
  if(!petFree(x,y)){x=d.x0;y=d.y0;}
  P.x=P.tx=x;P.y=P.ty=y;P.mv=false;P.next=performance.now()+4000;if(back)return;if(P.nest){P.nest=henNest(x,y);if(P.g)henEggs(P,P.g.n);}w.pl=w.pl||{};w.pl[d.id]=[[Math.round(x),Math.round(y)]];saveWallet();
  try{Sfx.drop();}catch(er){}buzz('drop');for(let k=0;k<4;k++)spawn({kind:'puff',x:x+(Math.random()*12-6),y,vy:-5,life:.4});}
cvs.addEventListener('pointerup',e=>petDrop(e,false));cvs.addEventListener('pointercancel',e=>petDrop(e,true));
/* tests */
window.__pets=()=>Object.values(petSt).map(P=>({id:P.id,x:Math.round(P.x),y:Math.round(P.y),at:window.__garden(P.x,P.y-7),mv:P.mv,z:P.z>performance.now(),hop:P.hop>0,nest:P.nest&&window.__garden(P.nest.x,P.nest.y-2),sit:!!P.sit,g:P.g&&{k:PETS[P.id].g,n:P.g.n||1,at:window.__garden(P.g.x,P.g.y-4)}}));
window.__petPut=(id,x,y)=>{const P=petSt[id];if(!P)return;P.x=P.tx=x;P.y=P.ty=y;P.mv=false;P.z=0;P.next=performance.now()+1e9;P.gAt=0;};
