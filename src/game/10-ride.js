/* ================= riding out (André's wish, Sisi 25 Dec 2026: "In den Wald einbauen", "Yes" to all three finds in turn) =================
   While you sit on Mochi the forest button stands where the tulip is; you ride into the forest (03-forest.js) and there a find
   waits, one per ride, three a day (`rd` in the forest row), in turn:
   sniff  Mochi smells something in the ground: small puffs drift toward it, faster the nearer you are; there it digs out a wild
          plant (bluebells, fern, moon mushrooms: `wild` in FLORA) that you sow on your own meadow for free (stock `s` in the flora row)
   fox    a fox with a purse runs up the trail and back, dropping coins; ride close and it lets go of the purse
   duck   a lost duckling by the stream hops up behind you, rides home and swims in your pond for a day (`d` in the flora row)
   A tap on yourself gets you off, Mochi waits there (rdM); whichever way you leave, it is back in the garden. */
const RD_KINDS=['sniff','fox','duck'],RD_DAY=3,RD_WILD=['bell','fern','glow'],RD_PURSE=8,RD_DUCK_COINS=5;
let rdM=null,rdF=null,rdDuckOn=false,rdCoins=[],rdPuffs=[];
const rdIn=()=>scene==='house'&&hroom===4;
const rdMochi=()=>!gsty().city&&!['gszh','gsgoth','gssafari','gswinter'].includes(gsty().id);   /* the other styles' animals keep their own pose */

/* ---- the pictures, the forest's own pixels and outline ---- */
const rdSpr={},rdArt=(k,f)=>rdSpr[k]||(rdSpr[k]=f());
const rdFoxCv=fr=>rdArt('fox'+fr,()=>wdPaint(34,20,c=>{const O='#f2a03a',D='#cf7652',W='#fffdf7',K='#4a3830';
  wdEll(c,7,8,5,3,D);wdEll(c,8,7,5,2,O);wdEll(c,3,8,2,2,W);   /* the brush, white at the tip */
  wdEll(c,17,10,6,2,O);cR(c,11,9,2,3,O);cR(c,13,8,8,1,'#dfa868');cR(c,14,12,7,1,W);cR(c,21,8,3,4,O);cR(c,22,11,3,2,W);
  wdEll(c,25,7,3,3,O);cR(c,24,9,4,2,W);cR(c,28,8,3,2,W);cR(c,28,7,2,1,O);cR(c,31,8,1,1,'#2a2430');
  cR(c,22,2,2,3,O);cR(c,24,3,1,2,O);cR(c,22,1,1,1,K);cR(c,26,3,3,2,O);cR(c,27,2,2,1,O);cR(c,28,1,1,1,K);cR(c,26,6,1,2,'#2a2430');
  if(fr){cR(c,9,12,3,2,D);cR(c,7,14,3,2,K);cR(c,22,13,3,2,O);cR(c,25,14,3,2,K);}
  else{cR(c,13,13,2,3,D);cR(c,13,16,2,2,K);cR(c,20,13,2,3,O);cR(c,20,16,2,2,K);}},'#2a1c14'));
const rdPurseCv=()=>rdArt('purse',()=>wdPaint(10,10,c=>{cEll(c,4,6,3,2,'#c99b5c');cEll(c,4,5,2,1,'#dfa868');cR(c,3,2,3,1,'#d9483b');cR(c,3,1,3,1,'#c99b5c');},'#2a1c14'));
const rdDuckCv=sw=>rdArt('duck'+(sw?1:0),()=>wdPaint(14,sw?11:13,c=>{const Y='#ffd23f',D='#f2a03a';wdEll(c,5,8,4,2,Y);cR(c,1,6,2,1,Y);cR(c,3,8,4,2,D);cR(c,3,7,4,1,'#f2d16b');wdEll(c,8,4,2,2,Y);cR(c,7,2,2,1,'#f2d16b');
  cR(c,11,4,2,1,D);cR(c,11,5,1,1,'#cf7652');cR(c,9,3,1,2,'#2a2430');if(!sw){cR(c,4,11,1,1,D);cR(c,7,11,1,1,D);}},'#4a3830'));
const rdPut=(cv,x,y,dir)=>{x=Math.round(x);y=Math.round(y);if(dir<0){const k=cv.rdL||(cv.rdL=wdFlip(cv));cv=k;}X.drawImage(cv,x-(cv.width>>1),y-cv.height+1);};
const rdShade=(x,y,w)=>{X.globalAlpha=.25;ell(Math.round(x),Math.round(y),w,2,'#13240f');X.globalAlpha=1;};
const rdCoin=(x,y)=>{ell(x,y,3,2,'#2a1c14');ell(x,y,2,1,'#ffd23f');R(x-1,y-1,2,1,'#fffdf7');};
/* Mochi with its nose on the ground, you on its back */
function rdNoseDraw(x,y,dir,look,t){x=Math.round(x);y=Math.round(y);const n=Math.floor(t*8)%2,p=(u,v,w,h,c)=>R(x+(dir>0?u:1-u-w),y+v,w,h,c),C='#f4ecdc',Cl='#fffaf0',Cs='#d8ccb2',H='#6b5a46',O='#2a2430';
  ell(x,y,11,2,'rgba(40,80,40,.28)');[-7,-4,2,5].forEach(a=>{p(a,-7,2,6,Cs);p(a,-1,2,1,H);});
  p(-9,-15,18,9,C);p(-8,-16,16,1,C);p(-10,-13,1,5,C);p(9,-13,1,5,C);p(-8,-6,16,1,Cs);p(-7,-16,3,1,Cl);p(2,-16,4,1,Cl);p(-11,-14,2,3,Cl);
  p(8,-15,4,4,C);p(10,-13,4,4,C);p(12,-11,4,4,C);p(10,-9,3,1,Cs);
  p(13,-9+n,6,6,C);p(14,-10+n,4,1,Cl);p(12,-12+n,1,3,C);p(15,-12+n,1,3,C);p(17,-5+n,4,3,Cl);p(20,-4+n,1,1,O);p(16,-7+n,1,1,O);p(15,-5+n,2,1,'#e9a0a8');
  p(-4,-16,8,3,'#e8506c');p(-4,-14,8,1,'#f2c94c');p(-4,-13,1,2,'#f2c94c');p(3,-13,1,2,'#f2c94c');
  drawAvatar(X,x-dir,y-9,look,{sit:true,ride:true,shadow:false,blink:false,t});R(x-dir-2,y-13,4,2,'#e8506c');}
/* you, riding in the forest */
function rdMe(t){const digging=rdF&&rdF.k==='sniff'&&rdF.ph==='dig';
  if(digging&&rdMochi()){rdNoseDraw(av.x,av.y,av.dir||1,meLook(),t);return;}
  drawRider(av.x,av.y,av.dir||1,meLook(),av.moving||digging,t,null,null,rdDuckOn);}
/* the fern in your garden: its rim in a dark green like the little plants', not the forest's near-black */
let rdFernC=[];
function rdFern(){const a=wdSpr('fern',0,1,1,0);if(rdFernC[0]===a)return rdFernC[1];const cv=document.createElement('canvas');cv.width=a.width;cv.height=a.height;const c=cv.getContext('2d');c.drawImage(a,0,0);
  const im=c.getImageData(0,0,cv.width,cv.height),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]&&d[i]+d[i+1]+d[i+2]<120){d[i]=31;d[i+1]=90;d[i+2]=46;}
  c.putImageData(im,0,0);rdFernC=[a,cv];return cv;}
/* the forest's fern on your meadow (drawPlantTile, 02-draw.js): a sprout, half grown, then as in the forest */
function rdWildTile(st,icon){const c=pctx,x=32,y=icon?42:52;   /* in the seed card it sits in the middle */
  if(st<2){cR(c,x,y-4-st,1,4+st,'#2f7a3a');cR(c,x-2,y-5-st,2,2,'#4f9e43');cR(c,x+1,y-6-st,2,2,'#7dc46c');return;}
  const cv=rdFern(),w=cv.width,h=cv.height,q=st===2?.5:st===3?.75:1;
  if(q===1){c.drawImage(cv,x-(w>>1),y-h+1);return;}
  const cut=Math.round(h*q),side=Math.round(w*(1-q)/2);c.drawImage(cv,side,0,w-2*side,cut,x-(w>>1)+side,y-cut+1,w-2*side,cut);}

/* grown moon mushrooms at night: drawn once more over the dark, unless someone stands in front of them */
let rdGlow=[];
function rdGlowDraw(){if(!rdGlow.length)return;const who=[av,alp].concat(livePeers().filter(p=>p.scene==='garden')),cv=fsSpr('glow',2);
  g.save();g.translate(VX,OY-camR);rdGlow.forEach(([x,y])=>{if(who.some(p=>Math.abs(p.x-x)<18&&p.y>y&&p.y-y<40))return;
    ell(x,y,11,4,'#4796a8');ell(x,y,7,2,'#52a3b4');g.drawImage(cv,x-(cv.width>>1),y-cv.height+1);});g.restore();rdGlow=[];}

/* ---- on and off, coming and going ---- */
function rdOff(){if(!riding||!rdIn()||rdF&&rdF.ph==='dig')return;riding=false;const d=av.dir||1;rdM={x:av.x,y:av.y,d};
  const s=[[-13*d,2],[13*d,2],[0,8],[0,-8]].find(([a,b])=>!forestBlocked(av.x+a,av.y+b));if(s){av.x+=s[0];av.y+=s[1];}
  av.target=null;av.run=false;lastPres='';try{Sfx.sit(.5);}catch(e){}}
function rdUp(){if(!rdM||riding)return;riding=true;av.x=rdM.x;av.y=rdM.y;av.dir=rdM.d;av.target=null;rdM=null;lastPres='';try{Sfx.sit();}catch(e){}}
/* a tap on the fox or the duckling: ride there, whatever stands behind it */
function rdTap(lx,ly){const F=rdF;if(!riding||!F||F.k==='sniff'||F.ph==='gone'||Math.abs(lx-F.x)>13||ly<F.y-18||ly>F.y+5)return false;wdGo(...wdNear(F.x,F.y));return true;}
/* every frame (updateAlpaca): out of the forest Mochi is home again, whichever way you went; the duckling comes along */
function rdWatch(dt){
  if(rdIn())return;
  if(rdF||rdM){rdF=null;rdM=null;rdCoins=[];rdPuffs=[];}
  if(riding&&scene!=='garden'){riding=false;pendRide=false;alp.hx=alp.tx=alp.x;alp.hy=alp.ty=alp.y;lastPres='';}
  if(!rdDuckOn)return;
  if(scene!=='garden'||visiting){rdDuckOn=false;return;}
  if(!riding||Math.hypot((av.x-POND.x)/(POND.rx+16),(av.y-POND.y)/(POND.ry+22))<1){rdDuckOn=false;lastPres='';
    for(let i=0;i<6;i++)spawn({kind:'spark',x:av.x+(Math.random()*16-8),y:av.y-14-Math.random()*8,vy:-10,life:.5});
    earnCoins(RD_DUCK_COINS,av.x,av.y-18);try{Sfx.quack(.8);}catch(e){}buzz('double');}}
/* the duckling on your pond, for a day; visitors see it too */
const rdDuckAt=t=>[POND.x-32+Math.round(Math.sin(t*.16)*16),POND.y+5+Math.round(Math.sin(t*.23)*5)];
const rdDuckHome=()=>scene==='garden'&&!(rdDuckOn&&!visiting)&&flHere().d>flNow();
let rdDip=0;
function rdPondItems(t){if(!rdDuckHome())return [];const [x,y]=rdDuckAt(t);
  return [{y,d:()=>{const b=Math.sin(t*2.4)>.3?1:0,hop=Math.max(0,rdDip-performance.now())>0?2:0;R(x-6,y+1,12,1,'#9fc4ef');rdPut(rdDuckCv(true),x,y+b-hop,Math.cos(t*.16)>=0?1:-1);}}];}
function rdPondTap(lx,ly){if(!rdDuckHome())return false;const [x,y]=rdDuckAt(performance.now()/1000);if(Math.abs(lx-x)>10||ly<y-13||ly>y+4)return false;
  rdDip=performance.now()+260;try{Sfx.quack(.7);}catch(e){}buzz('tap');spawn({kind:'heart',x,y:y-12,vx:3,vy:-12,life:1});return true;}

/* ---- which find ---- */
const rdFree=(x,y)=>!forestBlocked(x,y)&&!forestBlocked(x-3,y)&&!forestBlocked(x+3,y)&&!forestBlocked(x,y-3)&&!forestBlocked(x,y+3);
const rdHidden=(x,y)=>wdWorld().T.some(q=>q.k!=='stump'&&q.y>y-2&&q.y-WD_KIND[q.k].up(q.h)<y+3&&Math.abs(q.x-x)<WD_KIND[q.k].hw(q.h)+9);   /* under a crown */
function rdSpots(k){const L=[];
  if(k==='sniff')for(let y=250;y<=690;y+=8)for(let x=36;x<=204;x+=8){   /* near the way, room for Mochi on both sides, open to the sky */
    if(rdFree(x,y)&&rdFree(x-21,y)&&rdFree(x+21,y)&&!rdHidden(x,y)&&wdStreamD(x,y)>12&&!wdOnBridge(x,y,26)&&WD_BUSH.every(b=>Math.hypot(b.x-x,b.y-y)>34)&&Math.hypot(WD_LOG.x-x,WD_LOG.y-y)>32&&WD_SIGNS.every(b=>Math.hypot(b.x-x,b.y-y)>24)&&(wdSegD(x,y,WD_TRAIL)<46||wdInEll(x,y,WD_CLEAR,-8)))L.push([x,y]);}
  else wdStr().forEach((q,i)=>{if(i%4)return;[-1,1].forEach(s=>{const x=Math.round(q.x+q.nx*s*(q.hw+9)),y=Math.round(q.y+q.ny*s*(q.hw+9));   /* on the bank */
    if(x>30&&x<210&&rdFree(x,y)&&!rdHidden(x,y)&&!wdOnBridge(x,y,14)&&Math.hypot(x-WD_PV.x,y-WD_VG)>30&&Math.hypot(x-TF_FISH[0],y-TF_FISH[1])>20)L.push([x,y]);});});
  return L;}
const rdFoxWay=()=>{const up=[[142,640],[168,608],[186,578],[WD_BR.x,WD_BR.y+18],[WD_BR.x,WD_BR.y-18],[190,474],[180,434],[160,394],[130,354],[108,316],[104,284]];
  return wdCurve(up.concat([[112,268],[126,284],[134,322],[152,362],[172,398],[184,436],[191,476],[WD_BR.x,WD_BR.y-16],[WD_BR.x,WD_BR.y+18],[184,580],[164,606],[130,622],[98,612],[76,628],[44,634],[14,630]]),12);};
function rdStart(){rdF=null;rdCoins=[];rdPuffs=[];rdM=null;if(!riding||visiting)return;flMine();const b=wdBag();if(b.rd>=RD_DAY)return;
  rdSet(RD_KINDS[(Math.floor(Date.parse(wdDay())/864e5)+b.rd)%3]);}
function rdSet(k){
  if(k==='fox'){const P=rdFoxWay();rdF={k,ph:'sit',P,i:0,x:P[0][0],y:P[0][1],d:-1,run:0,puff:4.2,drop:0,n:0,t:0};return;}
  const L=rdSpots(k);if(!L.length)return;const [x,y]=L[Math.floor(Math.random()*L.length)];
  rdF=k==='sniff'?{k,ph:'hide',x,y,t:0,next:1.2}:{k,ph:'wait',x,y,t:0,next:1,d:x<120?1:-1};}
function rdDone(){const b=wdBag();b.rd=Math.min(RD_DAY,b.rd+1);wdSave();}
const rdDust=(x,y,n)=>{for(let i=0;i<n;i++)wdParts.push({kind:'puff',x:x+(Math.random()-.5)*12,y:y-2-Math.random()*4,vx:(Math.random()-.5)*34,vy:-8-Math.random()*12,age:0,life:.4+Math.random()*.25});};

/* ---- every frame in the forest (forestUpdate) ---- */
function rdTick(dt){
  if(riding){alpRideTick(dt);if(av.moving)buzzRide('trot');}
  rdPuffs=rdPuffs.filter(p=>(p.a+=dt)<p.l);
  rdCoins=rdCoins.filter(c=>{c.a+=dt;if(riding&&Math.hypot(c.x-av.x,(c.y-av.y)*1.2)<13){earnCoins(1);buzz('tick');return false;}return c.a<14;});
  const F=rdF;if(!F||F.ph==='gone')return;F.t+=dt;const dx=F.x-av.x,dy=F.y-av.y,d=Math.hypot(dx,dy);
  if(F.k==='sniff')rdSniff(F,dt,dx,dy,d);else if(F.k==='fox')rdFox(F,dt,d);else rdDuck(F,dt,d);}
function rdSniff(F,dt,dx,dy,d){
  if(F.ph==='dig'){const k=Math.min(1,F.t/.25);av.x=F.ax+(F.bx-F.ax)*k;av.y=F.ay+(F.y-F.ay)*k;av.dir=F.d;av.target=null;av.vx=av.vy=0;av.moving=false;av.run=false;
    if(F.t>.3&&(F.next-=dt)<0&&F.t<1.5){F.next=.22;rdDust(F.x,F.y,2);try{Sfx.brush(.25);}catch(e){}buzz('tick');}
    if(F.t>=1.6){F.ph='pop';F.t=0;const m=flMine();m.s[F.w]=Math.min(99,(m.s[F.w]||0)+1);flSave();rdDone();try{Sfx.pluck?Sfx.pluck():Sfx.pop(.5);Sfx.yay(.35);}catch(e){}buzz('double');wdSayAt(flName(F.w)+'\nfor your garden');}
    return;}
  if(F.ph==='pop'){if(F.t>1.5)F.ph='gone';return;}
  if(!riding)return;
  if(d<24){const s=dx>0?1:-1;F.ph='dig';F.t=0;F.next=0;F.d=s;F.ax=av.x;F.ay=av.y;F.bx=F.x-s*20;F.w=rdNextWild();for(const k in keys)keys[k]=false;return;}
  if((F.next-=dt)>0)return;F.next=d<60?.4:d<120?.8:1.7;   /* warmer, colder */
  const u=dx/d,v=dy/d;for(let i=0;i<3;i++)rdPuffs.push({x:av.x+(av.dir||1)*13+u*(3+i*5),y:av.y-22+v*(3+i*5),u,v,a:-i*.09,l:.7});if(d<120)buzz('tick');}
/* the kind you have least of, so all three come round */
const rdNextWild=()=>{const m=flMine(),n=k=>(m.s[k]||0)+m.p.filter(q=>q.k===k).length;return RD_WILD.slice().sort((a,b)=>n(a)-n(b))[0];};
function rdFox(F,dt,d){
  if(F.ph==='sit'){F.d=av.x<F.x?-1:1;if(riding&&d<72){F.ph='go';F.t=0;try{Sfx.hop(.4);}catch(e){}buzz('tap');}return;}
  if(F.ph==='flee'){F.run+=dt;F.x+=F.d*150*dt;if(F.x<-24||F.x>WD_W+24)F.ph='gone';return;}
  if(riding&&F.t>.6&&d<17){F.ph='flee';F.d=F.x<WD_W/2?-1:1;rdDust(F.x,F.y,8);rdDone();earnCoins(RD_PURSE);for(let i=0;i<5;i++)rdPuffs.push({coin:1,x:F.x,y:F.y-6,u:(i-2)*.5,v:-1,a:0,l:.6});try{Sfx.yay(.5);}catch(e){}buzz('win');return;}
  /* close behind it sprints, but not for long; far ahead it stops and looks back */
  let sp=F.wait?0:124;if(d>112&&F.t>1)F.wait=true;else if(d<74)F.wait=false;if(F.wait){F.d=av.x<F.x?-1:1;sp=0;}
  else if(d<42&&F.puff>0){sp=176;F.puff-=dt;}
  if(!sp){F.run=0;return;}F.run+=dt;let s=sp*dt;F.drop+=s;
  while(s>0&&F.i<F.P.length-1){const [nx,ny]=F.P[F.i+1],l=Math.hypot(nx-F.x,ny-F.y);if(l<=s){F.x=nx;F.y=ny;F.i++;s-=l;}else{if(Math.abs(nx-F.x)>.6)F.d=nx>F.x?1:-1;F.x+=(nx-F.x)/l*s;F.y+=(ny-F.y)/l*s;s=0;}}
  if(F.drop>58&&F.n<10){F.drop=0;F.n++;rdCoins.push({x:Math.round(F.x),y:Math.round(F.y),a:0});}
  if(F.i>=F.P.length-1){F.ph='gone';rdDone();}}   /* it got away into the thicket */
function rdDuck(F,dt,d){
  if(F.ph==='hop'){if(F.t>=.45){F.ph='gone';rdDuckOn=true;lastPres='';const m=flMine();m.d=flNow()+864e5;flSave();rdDone();try{Sfx.quack(.8);}catch(e){}buzz('double');}return;}
  if((F.next-=dt)<0){F.next=d<90?1.1:2.4;F.call=.5;if(d<170)try{Sfx.quack(d<90?.4:.2);}catch(e){}}
  F.call=Math.max(0,(F.call||0)-dt);if(Math.abs(av.x-F.x)>3)F.d=av.x<F.x?-1:1;F.go=false;
  if(!riding)return;
  if(d<18){F.ph='hop';F.t=0;F.ax=F.x;F.ay=F.y;return;}
  if(d<58){const nx=F.x+(av.x-F.x)/d*20*dt,ny=F.y+(av.y-F.y)/d*20*dt;if(!forestBlocked(nx,ny)){F.x=nx;F.y=ny;F.go=true;}}}

/* ---- drawing in the forest (renderForest), by depth with everything else ---- */
function rdItems(t){const L=[],F=rdF;
  if(rdM&&!riding)L.push({y:rdM.y,d:()=>drawAlpaca(rdM.x,rdM.y,rdM.d,0,t)});
  rdCoins.forEach(c=>{if(c.a<11||Math.floor(c.a*6)%2)L.push({y:c.y-2,d:()=>rdCoin(c.x,c.y)});});
  if(!F||F.ph==='gone')return L;const x=Math.round(F.x),y=Math.round(F.y);
  if(F.k==='sniff'){
    if(F.ph==='hide'){const d=Math.hypot(F.x-av.x,F.y-av.y);if(riding&&d<56)L.push({y:y-3,d:()=>{const w=Math.floor(t*10)%2;ell(x,y,5,2,'#6b4430');ell(x,y-1,3,1,'#8a5a36');R(x+w,y-5,1,3,'#4f9e43');R(x+w-1,y-6,1,1,'#7dc46c');R(x+w+1,y-5,1,1,'#7dc46c');}});return L;}
    const k=F.ph==='pop'?1:Math.min(1,F.t/1.4);
    L.push({y:y-9,d:()=>{const w=Math.round(4+5*k);ell(x,y,w,Math.round(1+2*k),'#6b4430');ell(x,y+1,w-2,Math.round(2*k),'#4a3830');if(k>.4)[[-10,1,4],[9,2,4],[-4,4,3]].forEach(([a,b,r])=>{ell(x+a,y+b,r,k>.8?2:1,'#8a5a36');R(x+a-1,y+b-1,2,1,'#bc966c');});}});
    if(F.ph==='pop'&&F.t<1.3)L.push({y:y+30,d:()=>{const u=Math.min(1,F.t/.35),up=Math.round(18*u*(2-u)),cv=wdSpr(F.w,0,1,F.w==='fern'?1:0,0);X.drawImage(cv,x-(cv.width>>1),y-up-cv.height+3);ell(x,y-up+2,4,2,'#6b4430');
      if(Math.floor(F.t*8)%2===0)[[-13,-9],[13,-13],[11,1]].forEach(([a,b])=>{R(x+a,y-up+b-1,1,3,'#fffdf7');R(x+a-1,y-up+b,3,1,'#fffdf7');});}});}
  else if(F.k==='fox')L.push({y,d:()=>{const run=F.run>0,fr=run?Math.floor(F.run*9)%2:0,up=run&&fr?2:0;rdShade(x,y+1,11);rdPut(rdFoxCv(fr),x,y-up,F.d);if(F.ph!=='flee')rdPut(rdPurseCv(),x+F.d*17,y-up-2,1);}});
  else if(F.ph==='hop')L.push({y:av.y+.2,d:()=>{const k=Math.min(1,F.t/.45);rdPut(rdDuckCv(false),F.ax+(av.x-av.dir*10-F.ax)*k,F.ay+(av.y-14-F.ay)*k-Math.sin(Math.PI*k)*12,av.dir);}});
  else L.push({y,d:()=>{rdShade(x,y+1,4);rdPut(rdDuckCv(false),x,y-(F.go&&Math.floor(t*8)%2?1:0),F.d);if(F.call>0)[[9,-13,2],[12,-9,2],[9,-5,2]].forEach(([a,b,w])=>R(F.d>0?x+a:x-a-w+1,y+b,w,1,'#fffdf7'));}});
  return L;}
/* over the trees: what Mochi smells, and the coins that fly out of the purse */
function rdOver(){rdPuffs.forEach(p=>{if(p.a<0)return;const k=p.a/p.l;
  if(p.coin){R(Math.round(p.x+p.u*30*k)-1,Math.round(p.y-26*Math.sin(Math.PI*k)),3,2,'#ffd23f');return;}
  RD(Math.round(p.x+p.u*13*k),Math.round(p.y+p.v*13*k),3,2,'#fffdf7',k);});}

/* ---- the button where the tulip is, while you ride in your own garden ---- */
const rdBtn=document.createElement('button');rdBtn.type='button';rdBtn.id='bRide';rdBtn.hidden=true;rdBtn.title='Ride out';rdBtn.setAttribute('aria-label','Ride out');
rdBtn.onclick=()=>{if(riding&&scene==='garden'&&!av.jump)goScene('forest');};
document.getElementById('barS').append(rdBtn);
const RD_BTN_ART=P=>{   /* two firs and the path between them */
  const fir=(x,y,s)=>{for(let i=0;i<3;i++){const w=2+i*2+(s?1:0);P(x-(w>>1),y+i*3,w,2,'#3c8a3a');P(x-(w>>1)-1,y+i*3+2,w+2,1,'#1f5a2e');P(x-(w>>1),y+i*3,1,2,'#7dc46c');}P(x-1,y+9,2,2,'#6b4430');};
  P(1,12,14,3,'#6f9f4a');P(8,10,2,2,'#c69f72');P(7,12,3,1,'#c69f72');P(6,13,4,2,'#c69f72');fir(4,1,0);fir(12,2,0);};
function rdBtnTick(){const h=!home||!!visiting||scene!=='garden'||!riding||!!moving||!!arr;if(rdBtn.hidden!==h)rdBtn.hidden=h;}

/* tests and pictures */
window.__ride=()=>({riding,wait:rdM&&{x:rdM.x,y:rdM.y},f:rdF&&{k:rdF.k,ph:rdF.ph,x:rdF.x,y:rdF.y},duck:rdDuckOn,pond:rdDuckHome(),rd:wdBag().rd,s:Object.assign({},flMine().s),coins:rdCoins.map(c=>[c.x,c.y]),me:[av.x,av.y],
  pondAt:rdDuckHome()?window.__garden(...rdDuckAt(performance.now()/1000).map((v,i)=>v-(i?5:0))):null});
window.__rideSet=k=>{rdPuffs=[];rdCoins=[];rdSet(k);return window.__ride().f;};
window.__rideSpots=()=>({sniff:rdSpots('sniff').length,duck:rdSpots('duck').length});
window.__rideNow=()=>{if(scene==='garden'&&!riding)mount();return riding;};
