/* ================= shop toys: bubble blaster and campfire (Sisi, 2 Dec 2026) ================= */
// Bubble blaster: it rests on a little crate. Tap the crate: you walk over and pick it up, and while you hold it a
// stream of soap bubbles floats out wherever you go. Tap yourself (or space) for a big burst; tap the crate again
// to put it back. Friends see you holding it and see the bubbles too.
// Campfire: two logs to sit on. Tap the fire: you sit down and hold a marshmallow over the flames. It turns golden,
// then brown, then burns. Tap the fire, yourself or space to eat it; tap anywhere else to get up.
const GUN_AT=[14,556], FIRE={x:74,y:236};
let gun=null,pendGun=false,gunKey='',gunBursts=0,bubs=[];
let fireSeat=null,pendFire=null,mallow={t:0};

const toyBusy=()=>av.swim||av.jump||av.hop||knock||fling||slide||passOf||tramp||drive||wsSeat!==null||mySeat!==null||fish;

/* ---------- bubbles ---------- */
// a pixel bubble: thin iridescent rim (white below right, lilac right, cyan left), a faint inside and a shine
const BUB_PX={};
function bubPixels(r){
  if(BUB_PX[r])return BUB_PX[r];const L=[];
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=Math.hypot(dx,dy);if(d>r+.45)continue;
    if(d>r-.7){const a=Math.atan2(dy,dx);let c='#e8f6ff';
      if(a>.15&&a<1.75)c='#ffffff';else if(a>=-1.1&&a<=.15)c='#d4b8ff';else if(a>=1.75||a<-2.4)c='#8eeaff';else c='#e4f4ff';
      L.push([dx,dy,c,.95]);}
    else if(r>=3&&d>r-1.7&&Math.atan2(dy,dx)>.35&&Math.atan2(dy,dx)<1.3)L.push([dx,dy,'#ffffff',.85]);   // the thick shine at the bottom right
    else L.push([dx,dy,(dx+dy>r*.6)?'#a8e6d6':'#b6e0fa',.14]);}
  if(r>=2){L.push([-Math.ceil(r/2),-Math.ceil(r/2),'#ffffff',1]);if(r>=4){L.push([-Math.ceil(r/2)+1,-Math.ceil(r/2),'#ffffff',1],[-Math.ceil(r/2),-Math.ceil(r/2)+1,'#ffffff',.8],[Math.floor(r/2),Math.floor(r/3),'#e2c6ff',.9]);}}
  return BUB_PX[r]=L;
}
function addBubble(x,y,dir,big){
  if(bubs.length>80)bubs.shift();
  const k=Math.random(),r=big?2+Math.floor(k*k*5):1+Math.floor(k*k*5);
  bubs.push({x,y,vx:dir*(20+Math.random()*30)+(Math.random()-.5)*10,vy:-4-Math.random()*12,r,age:0,life:1.8+Math.random()*2.6,ph:Math.random()*6,pop:0});
}
function bubTick(dt){
  for(const b of bubs){b.age+=dt;
    if(b.age<b.life){const f=Math.exp(-1.1*dt);b.vx*=f;b.vy=b.vy*Math.exp(-.5*dt)-3.5*dt;b.x+=b.vx*dt+Math.sin(b.age*3.1+b.ph)*.12;b.y+=b.vy*dt;}
    else b.pop+=dt;}
  bubs=bubs.filter(b=>b.pop<.2);
}
function bubAt(x,y,r){
  if(r<=1){X.globalAlpha=.75;R(x,y,2,2,'#bfe6ff');X.globalAlpha=1;R(x,y,1,1,'#ffffff');return;}
  for(const [dx,dy,c,a] of bubPixels(r)){X.globalAlpha=a;R(x+dx,y+dy,1,1,c);}X.globalAlpha=1;}
function drawSoap(){
  for(const b of bubs){const x=Math.round(b.x),y=Math.round(b.y);
    if(b.age>=b.life){   // pop: a little four-point sparkle, like a glint
      const s=b.pop<.1?Math.max(1,Math.min(2,b.r-1)):1;R(x,y,1,1,'#ffffff');for(let i=1;i<=s;i++){R(x-i,y,1,1,'#8feaff');R(x+i,y,1,1,'#8feaff');R(x,y-i,1,1,'#8feaff');R(x,y+i,1,1,'#8feaff');}continue;}
    bubAt(x,y,b.r);}
}

/* ---------- the blaster ---------- */
// drawn in the hand: (hx,hy) is the hand's left pixel, dir 1 points right, -1 left
function drawGun(hx,hy,dir){
  const P=(a,b,w,h,c)=>R(dir>0?hx+a:hx+2-a-w,hy+b,w,h,c),O='#2a2430';
  P(-2,-5,9,5,O);P(-1,-4,7,3,'#6fd0e8');P(0,-4,4,1,'#c6f2fb');P(-1,-2,7,1,'#3fa6c4');P(-2,-3,1,1,'#f06aa0');
  P(7,-5,3,1,'#ffcf3a');P(7,-1,3,1,'#e0a420');P(7,-4,1,3,'#ffcf3a');P(9,-4,1,3,'#e0a420');P(8,-4,1,3,'#e8f6ff');
  P(1,-1,2,1,'#f06aa0');P(3,-1,2,2,'#bfe6f5');P(3,0,2,1,'#f49ac0');
}
const gunMuzzle=(x,y,dir)=>[Math.round(x)+(dir>0?11:-12),Math.round(y)-11];
function drawGunCrate(x,y,withGun){
  R(x-7,y-7,14,7,'#9a6238');R(x-7,y-7,14,1,'#c98a52');R(x-7,y-4,14,1,'#7a4a2c');R(x-7,y-1,14,1,'#6a3e24');R(x-7,y-7,1,7,'#6a3e24');R(x+6,y-7,1,7,'#6a3e24');
  R(x+3,y-12,3,5,'#f49ac0');R(x+3,y-12,3,1,'#ffd1e2');R(x+4,y-13,1,1,'#ffffff');R(x+3,y-8,3,1,'#c8487e');   // a bottle of bubble soap
  if(withGun)drawGun(x-4,y-6,1);
}
function onGunCrate(lx,ly){if(!hereOwns('gun'))return false;const [x,y]=GUN_AT;return Math.abs(lx-x)<10&&ly>y-15&&ly<y+3;}
function goGun(){if(toyBusy())return;if(riding)dismount();if(fireSeat!==null)fireOff();
  const [x,y]=GUN_AT;pendGun=true;av.run=false;gGo(x+(av.x<x&&x>20?-11:11),y+2);}
function gunPick(){pendGun=false;av.target=null;gun={e:0};gunKey=gardenKey();lastPres='';try{Sfx.click();}catch(e){}
  for(let i=0;i<6;i++){const [mx,my]=gunMuzzle(av.x,av.y,av.dir||1);addBubble(mx,my,av.dir||1,true);}}
function gunPut(){if(!gun)return;gun=null;pendGun=false;lastPres='';try{Sfx.click();}catch(e){}}
function gunBurst(){if(!gun)return;gunBursts++;lastPres='';const d=av.dir||1,[mx,my]=gunMuzzle(av.x,av.y-(av.kh||0),d);
  for(let i=0;i<14;i++)addBubble(mx,my+Math.round(Math.random()*2-1),d,true);try{Sfx.bub(1);}catch(e){}}

/* ---------- the campfire ---------- */
const FIRE_SEATS=[[FIRE.x+14,FIRE.y-2],[FIRE.x-14,FIRE.y-2]];   // right log, left log (where the sitter's feet are)
/* The benches you buy use the same seats (André's wish, Sisi, 26 Dec 2026): seat 2, 3, 4 = the 1st, 2nd, 3rd bench. One sits in
   the middle, two side by side. No marshmallow; the same tap, keys and presence `cf` as at the fire. */
const benchSitters=i=>livePeers().filter(p=>p.scene==='garden'&&p.cf&&p.cf[0]===i).map(p=>p.id);
function seatXY(i,who){if(i<2)return FIRE_SEATS[i];const [x,y]=decoSpots('bench')[i-2]||[av.x,av.y],L=benchSitters(i);if(fireSeat===i)L.push(myPeer());
  L.sort();return [x+(L.length<2||who===undefined?0:L.indexOf(who)?6:-6),y];}
function benchTap(lx,ly){const h=arrDecoAt(lx,ly);if(!h||h.id!=='bench')return false;const y=decoSpots('bench')[h.i][1],s=h.i+2;
  if(ly<y-14||peerAt(lx,ly)&&(ly<y-9||benchSitters(s).length>1))return false;   /* a friend's upper half opens their card, the seat is for you */
  if(toyBusy())return true;if(riding)dismount();if(gun)gunPut();
  if(benchSitters(s).length>1){try{Sfx.err();}catch(e){}return true;}
  pendFire=s;av.run=false;gGo(decoSpots('bench')[h.i][0],y+5);return true;}
const FLAMES=[
['....r......','....r...r..','...ro...r..','...roo.ro..','..rooo.ro..','..royoorr..','.rroyyoor..','.royyyyoor.','.royywyyor.','rooywwwyoor','royywwwyyor','.rooyyyyor.'],
['......r....','.....rr....','..r..ro....','..r.roo..r.','..rrooo..r.','..roooyorr.','.rooyyyoor.','.royyyyyor.','royywwyyor.','rooywwwyoor','royywwwyyor','.rooyyyyor.'],
['...r.......','...rr......','...ror..r..','..roor..r..','..rooo.ror.','.rrooyoroo.','.rooyyyoor.','.royyyyyor.','.royywwyor.','rooywwwyoor','royywwwyyor','.rooyyyyor.']];
const FLAME_C={r:'#d9482b',o:'#f28c28',y:'#ffc93c',w:'#fff2b3'};
function drawFireStones(x,y,front){if(typeof gsty==='function'&&gsty().firepit)return fgFireStones(x,y,front);for(let k=0;k<9;k++){const a=k/9*Math.PI*2+.2,s=Math.sin(a);if(front!==(s>0))continue;
  const px=Math.round(x+Math.cos(a)*8),py=Math.round(y-1+s*3);R(px-1,py-1,3,2,'#7d7a84');R(px-1,py-1,2,1,'#a6a3ad');R(px-1,py+1,3,1,'#4e4b56');}}
function drawCampfire(x,y,t,night,still){
  if(gsty().camp)return svFire(x,y,t);
  if(night&&X===g)nightLight(x,y-1,24+(Math.sin(t*7)>.85?1:0));   // its light lifts the dark round it in two steps (13 Dec 2026)
  drawFireStones(x,y,false);
  R(x-6,y-3,5,2,'#6a3e24');R(x+1,y-3,5,2,'#7a4a2c');R(x-2,y-4,4,2,'#8a5530');R(x-6,y-3,1,1,'#d8a76a');R(x+5,y-3,1,1,'#d8a76a');
  R(x-3,y-2,6,1,'#ff7a2a');
  const F=FLAMES[(Math.floor(t*8)%3+3)%3];
  F.forEach((row,i)=>{for(let j=0;j<row.length;j++){const c=FLAME_C[row[j]];if(c)R(x-5+j,y-15+i,1,1,c);}});
  if(!still)for(let i=0;i<3;i++){const k=(t*.55+i/3)%1;if(k>.8)continue;R(Math.round(x+Math.sin(i*2.3+t*1.7)*3),Math.round(y-15-k*14),1,1,k<.4?'#ffd25a':'#ff8a3a');}   // embers rising
  drawFireStones(x,y,true);
}
function drawLogSeat(x,y,outer){
  R(x-7,y-6,14,4,'#8a5530');R(x-7,y-6,14,1,'#a86c3c');R(x-7,y-3,14,1,'#5e361e');R(x-4,y-5,3,1,'#6e4226');R(x+2,y-4,3,1,'#6e4226');
  const ex=outer>0?x+5:x-7;R(ex,y-6,2,4,'#d8a76a');R(ex+(outer>0?1:0),y-5,1,2,'#b5824c');
}
const MM_C=[['#fffaf0','#e6ddd0'],['#f6d58a','#d9ad5a'],['#c98a4e','#9a6236'],['#3a2a22','#241a16']];
function mallowStage(){return mallow.t<0?-1:mallow.t<3.5?0:mallow.t<7?1:mallow.t<10.5?2:3;}
// the stick from the sitter's hand to just above the flames, with the marshmallow on the end
function drawStick(seat,stage,t){
  const [sx,sy]=FIRE_SEATS[seat],hx=seat?sx+4:sx-5,hy=sy-9,tx=FIRE.x+(seat?-3:3),ty=FIRE.y-16;
  const n=Math.max(Math.abs(tx-hx),Math.abs(ty-hy));for(let i=0;i<=n;i++)R(Math.round(hx+(tx-hx)*i/n),Math.round(hy+(ty-hy)*i/n),1,1,'#7a4a2c');
  if(stage<0)return;const mx=tx+(seat?-2:0),my=ty-3,[c,d]=MM_C[stage];
  R(mx,my,3,3,c);R(mx,my+2,3,1,d);R(mx,my,1,1,shade(c,.15));
  if(stage===3){const f=Math.floor(t*9)%2;R(mx+1,my-1-f,1,1,'#ff8a3a');R(mx+(f?0:2),my-1,1,1,'#ffc93c');}
}
function onFire(lx,ly){if(!hereOwns('fire'))return false;const c=gsty().camp;return Math.abs(lx-FIRE.x)<(c?SV_SEAT+10:10)&&ly>FIRE.y-(c?24:20)&&ly<FIRE.y+(c?7:3);}
function fireSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='garden'&&p.cf)s.add(p.cf[0]);});return s;}
function goFire(){
  if(fireSeat!==null){fireEat();return;}
  if(toyBusy())return;if(riding)dismount();if(gun)gunPut();
  const taken=fireSeatsTaken();let s=[0,1].filter(i=>!taken.has(i));if(!s.length){try{Sfx.err();}catch(e){}return;}
  if(s.length>1&&av.x<FIRE.x)s=[1];   // the log on your side
  const [x,y]=FIRE_SEATS[s[0]];pendFire=s[0];av.run=false;av.target={x,y:y+5};
}
function fireOn(seat){pendFire=null;fireSeat=seat;mallow={t:0};av.target=null;av.moving=false;av.back=false;const [x,y]=seatXY(seat,myPeer());av.x=x;av.y=y;lastPres='';try{Sfx.sit(.6);}catch(e){}}
function fireOff(walkTo){if(fireSeat===null)return;const [x,y]=seatXY(fireSeat,myPeer());fireSeat=null;av.x=x;av.y=y+5;lastPres='';
  if(walkTo)av.target={x:clamp(walkTo.x,-OX+6,CW+OX-6),y:clamp(walkTo.y,145,WORLD_H-6)};}
function fireEat(){
  if(fireSeat>1){fireOff();return;}   /* the bench: just get up */
  const st=mallowStage();if(st<0)return;const [sx,sy]=FIRE_SEATS[fireSeat];
  if(st===3){try{Sfx.err();}catch(e){}for(let i=0;i<5;i++)spawn({kind:'smoke',x:FIRE.x+(fireSeat?-4:4)+(Math.random()*4-2),y:FIRE.y-20,vx:(Math.random()-.5)*6,vy:-8-Math.random()*5,life:1.2});}
  else if(st===0){try{Sfx.plop();}catch(e){}}
  else{try{Sfx.yay(.35);}catch(e){}for(let i=0;i<3;i++)spawn({kind:'heart',x:sx+(Math.random()*8-4),y:sy-26,vx:(Math.random()-.5)*14,vy:-14-Math.random()*6,life:1.1});}
  mallow={t:-.9};lastPres='';
}
const seatThere=i=>i<2?hereOwns('fire'):i-2<decoSpots('bench').length;
function fireSim(dt){
  if(pendFire!==null&&fireSeat===null){const [x,y]=seatXY(pendFire),d=Math.hypot(av.x-x,av.y-(y+5));
    if(!seatThere(pendFire)||scene!=='garden')pendFire=null;
    else if(d<6||pendFire>1&&!av.target&&d<26){if(pendFire<2?fireSeatsTaken().has(pendFire):benchSitters(pendFire).length>1)pendFire=null;else fireOn(pendFire);}
    else if(!av.target)pendFire=null;}
  if(fireSeat===null)return false;
  if(scene!=='garden'||!seatThere(fireSeat)){fireSeat=null;return false;}
  const was=mallowStage();mallow.t+=dt;if(mallowStage()!==was)lastPres='';
  const [x,y]=seatXY(fireSeat,myPeer());av.x=x;av.y=y;av.moving=false;av.target=null;av.kh=0;
  return true;
}

/* ---------- every frame (all scenes) ---------- */
function toysTick(dt){
  if(scene!=='garden'||gardenKey()!==gunKey&&gun){if(gun){gun=null;lastPres='';}pendGun=false;if(scene!=='garden'){bubs=[];return;}}
  if(gun&&(!hereOwns('gun')||toyBusy()||riding||fireSeat!==null))gunPut();
  if(pendGun){const [x,y]=GUN_AT;if(!hereOwns('gun'))pendGun=false;else if(Math.abs(av.x-x)<14&&Math.abs(av.y-(y+2))<5){if(gun)gunPut();else gunPick();}else if(!av.target)pendGun=false;}
  const emit=(G,x,y,d)=>{G.e=(G.e||0)+dt;if(G.e>.17){G.e=0;const [mx,my]=gunMuzzle(x,y,d);addBubble(mx,my,d,false);}};
  if(gun&&!av.jump&&!av.hop)emit(gun,av.x,av.y-(av.kh||0),av.dir||1);
  livePeers().forEach(p=>{const gh=ghosts[p.id];if(!gh)return;
    if(p.scene==='garden'&&p.bb){const d=gh.dir||1;emit(gh,p.x,p.y,d);
      if(gh.bbN&&gh.bbN!==p.bb){const [mx,my]=gunMuzzle(p.x,p.y,d);for(let i=0;i<14;i++)addBubble(mx,my,d,true);}gh.bbN=p.bb;}
    else gh.bbN=0;});
  bubTick(dt);
}
// depth-sorted things for the garden: crate, fire, logs, sitters, sticks, blasters in hands
function toyItems(t,night){
  const L=[];
  if(hereOwns('gun')){const [x,y]=GUN_AT,free=!gun&&!livePeers().some(p=>p.scene==='garden'&&p.bb);L.push({y,d:()=>drawGunCrate(x,y,free)});}
  const myL=myWetUntil>performance.now()?wetLook(me().look):me().look,bench=(seat,who,look,blink)=>{if(!seatThere(seat))return;const [x,y]=seatXY(seat,who);
    L.push({y:y+.1,d:()=>drawAvatar(g,x,y,look,{sit:true,ride:true,shadow:false,t,blink})});};
  if(fireSeat>1)bench(fireSeat,myPeer(),myL,(t%4)<.12);
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.cf&&p.cf[0]>1)bench(p.cf[0],p.id,wetL(p),((t+p.x)%4)<.12);});
  if(hereOwns('fire')){
    L.push({y:FIRE.y,d:()=>drawCampfire(FIRE.x,FIRE.y,t,night)});
    FIRE_SEATS.forEach(([x,y],i)=>L.push({y:y-1,d:()=>gsty().camp?svChair(x,y):drawLogSeat(x,y,i?-1:1)}));
    const sit=(seat,look,stage,blink)=>{const [x,y]=FIRE_SEATS[seat];
      L.push({y,d:()=>drawAvatar(g,x,y,look,{sit:true,ride:true,shadow:false,t,blink})});
      L.push({y:FIRE.y+.5,d:()=>drawStick(seat,stage,t)});};
    if(fireSeat!==null&&fireSeat<2)sit(fireSeat,myL,mallowStage(),(t%4)<.12);
    livePeers().forEach(p=>{if(p.scene==='garden'&&p.cf&&p.cf[0]<2&&p.cf[0]!==fireSeat)sit(p.cf[0],wetL(p),p.cf[1]-1,false);});
  }
  // the blaster in a hand (mine follows the walking and running arm swing)
  if(gun&&!av.swim&&!av.jump&&!av.hop&&!drive&&!tramp){
    L.push({y:av.y+.1,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,d=av.dir||1,
      ox=Math.round(av.x)-7,oy=Math.round(av.y-(av.kh||0)-(rn&&fr===1?1:0))-25,A=fr!==2,hy=!rn?17:(d>0?(A?17:14):(A?14:17));
      drawGun(ox+(d>0?10:2),oy+hy,d);}});}
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.bb&&!p.swim&&!p.cr&&!p.cf){const d=(ghosts[p.id]&&ghosts[p.id].dir)||1;
    L.push({y:p.y+.1,d:()=>drawGun(Math.round(p.x)-7+(d>0?10:2),Math.round(p.y)-25+17,d)});}});
  return L;
}
addEventListener('keydown',e=>{if(document.activeElement&&document.activeElement.tagName==='INPUT'||scene!=='garden')return;const k=e.key.toLowerCase();
  if(fireSeat!==null){
    if(k===' '){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)fireEat();}
    else if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k))fireOff();
    return;}
  if(gun&&k===' '&&!active){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)gunBurst();}
},true);
// automated checks
window.__gunSpot=()=>window.__garden(GUN_AT[0],GUN_AT[1]-6);window.__fireSpot=()=>window.__garden(FIRE.x,FIRE.y-8);
window.__toys=()=>({gun:!!gun,bubs:bubs.length,seat:fireSeat,mallow:mallowStage(),me:window.__garden(av.x,av.y-12)});
