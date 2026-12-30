/* ---------- the smithy in the forest camp (a wish from André, Sisi's pick 25 Dec 2026: "Ja, mit Selberbauen") ----------
   Sticks and stones lie about in the forest: walk over one and it is in your basket. Six and six build the smithy beside the
   Neanderthals' fire, bit by bit; from then on a stick and a stone make a spear on the anvil, three strokes of the hammer,
   three spears a day. A forged spear comes on top of the day's three and never misses. All counts are in the forest row
   (wdBag: st, sn carried, ss, sg built in, fs forged spears, fd forged today); where things lie is only on this device.
   Everyone sees their own smithy. ---------- */
const SM_AT={x:52,y:176},SM_ANV={x:57,y:196},SM_STAND=[77,194],SM_RACK={x:98,y:146},SK='#2a2430';
const smBuilt=()=>{const b=wdBag();return b.ss>=SM_NEED&&b.sg>=SM_NEED;};
const smArt=(rows,P,x,y)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(P[c])R(x+i,y+j,1,1,P[c]);}));
const SM_STICK=['.........kk.','...kk...khLk','..kLhk.khhk.','..khhkkhhk..','...kkhhhk...','....khhk....','...khhdk....','..khhdk.....','.khhdk......','khhdk.......','kLdk........','.kk.........'],
  SM_STONE=['.kkkkkkkk.','kkLLLLggkk','kLLLgggggk','kggggggggk','kgggggggdk','kkddddddkk','.kkkkkkkk.'],
  SM_SPEAR=['..........kkkk','.........kwwgk','........kwwggk','........kwggk.','........krgk..','.......khrk...','......khdk....','.....khdk.....','....khdk......','...khdk.......','..khdk........','.khdk.........','khdk..........','.kk...........'],
  SM_HAMMER=['...kkkk...','..kLLggk..','.kLgggggk.','.kggggggk.','..kkhhkk..','...khdk...','...khdk...','...khdk...','...khdk...','...khdk...','....kk....'];
const SM_PAL={k:SK,h:'#a06c48',L:'#dab78c',d:'#6b4430'},SM_PALS={k:SK,L:'#cfd6da',g:'#9f9ca2',d:'#7a7480'},SM_PALP={k:SK,h:'#bc966c',d:'#8a5a36',r:'#d9483b',w:'#fffdf7',g:'#9f9ca2'},SM_PALH={k:SK,L:'#cfd6da',g:'#9f9ca2',h:'#bc966c',d:'#8a5a36'};
const smPale=P=>Object.fromEntries(Object.keys(P).map(c=>[c,'#cfd6da']));   // still missing: only its shape
const smShade=(x,y,w,h)=>{X.globalAlpha=.25;ell(x,y+1,w,h,'#13240f');X.globalAlpha=1;};

/* ---------- what lies about ---------- */
let smFinds=[],smSpots=null,smFindT=0;
function smSpotList(){if(smSpots)return smSpots;const w=wdWorld(),r=rng(6203),L=[];
  const under=(x,y)=>w.T.some(t=>t.y>y-2&&t.y-WD_KIND[t.k].up(t.h)-6<y&&Math.abs(t.x-x)<WD_KIND[t.k].hw(t.h)+9);
  for(let i=0;i<4000&&L.length<44;i++){const x=Math.round(30+r()*(WD_W-60)),y=Math.round(206+r()*(WD_H-260));
    if([[0,0],[-8,0],[8,0],[0,-6],[0,5]].some(([a,b])=>forestBlocked(x+a,y+b))||under(x,y)||wdOnBridge(x,y,10)||wdStreamD(x,y)<9||[...WD_SIGNS,...WD_BUSH,...w.M,...w.U].some(o=>Math.hypot(o.x-x,o.y-y)<18)
      ||Math.hypot(x-SM_STAND[0],y-SM_STAND[1])<34||wdSegD(x,y,WD_TRAIL)>64||wdSegD(x,y,WD_TRAIL)<15||wdSegD(x,y,WD_GTR)<15||Math.hypot(x-150,y-222)<22||Math.hypot(x-BOOTH.x,y-BOOTH.y+6)<30||L.some(o=>Math.hypot(o.x-x,o.y-y)<20))continue;
    L.push({x,y});}
  return smSpots=L;}
// a few at a time, never one right beside another or beside you; a picked one comes back somewhere else after a while
function smFindTick(dt){const want=smBuilt()&&bhBuilt()?2:3,b=wdBag();
  if((smFindT-=dt)<=0){smFindT=smFinds.length?20:0;
    ['st','sn'].some(k=>{if(smFinds.filter(f=>f.k===k).length>=want)return false;
      const S1=smSpotList().filter(s=>smFinds.every(f=>Math.hypot(f.x-s.x,f.y-s.y)>44)&&Math.hypot(av.x-s.x,av.y-s.y)>60);if(!S1.length)return false;
      const s=S1[Math.floor(Math.random()*S1.length)];smFinds.push({k,x:s.x,y:s.y});if(smFinds.length<want*2&&!smFindTick.full)smFindT=0;return true;});
    if(smFinds.length>=want*2)smFindTick.full=true;}
  if(wdSw)return;
  const f=smFinds.find(q=>Math.hypot(q.x-av.x,(q.y-av.y)*1.3)<9);if(!f)return;
  smFinds.splice(smFinds.indexOf(f),1);b[f.k]=Math.min(999,b[f.k]+1);wdSave();wdParts.push({kind:'smith',m:f.k,x:f.x,y:f.y-6,age:0,life:.6});
  try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e){}buzz('tick');}
const smFindAt=(lx,ly)=>smFinds.find(f=>Math.abs(f.x-lx)<11&&ly>f.y-15&&ly<f.y+6);
function smThing(k,x,y,P){if(k==='st')smArt(SM_STICK,P||SM_PAL,x-6,y-11);else smArt(SM_STONE,P||SM_PALS,x-5,y-6);}
function smFindDraw(f,t){smShade(f.x,f.y,6,1);smThing(f.k,f.x,f.y);
  const u=(t+f.x*.13)%2.4;if(u<.4){const a=u<.2?1:0,x=f.x+4,y=f.y-10;R(x,y-a,1,1+2*a,'#ffffff');R(x-a,y,1+2*a,1,'#ffffff');}}   // a glint now and then, like the ripe berries

/* ---------- building and forging ---------- */
let smForge=null;   // {n: strokes so far, hit: when the last one fell}
function smPuff(x,y,n,w){for(let i=0;i<n;i++)wdParts.push({kind:'puff',x:x+(Math.random()-.5)*w,y:y+(Math.random()-.5)*20,vx:(Math.random()-.5)*26,vy:-8-Math.random()*12,age:0,life:.5+Math.random()*.4});}
function smClang(big){try{crTone(big?1180:940,big?1120:880,.22,.05,'triangle');crTone(2350,2200,.12,.018,'sine');crTone(180,90,.06,.05,'square');}catch(e){}}
function smGo(){if(riding)rdOff();   /* building and forging happen on foot, Mochi waits */
  if(!smBuilt()){wdGo(...SM_STAND,smPut);return;}
  if(smForge&&Math.hypot(av.x-SM_STAND[0],av.y-SM_STAND[1])<5){smStrike();return;}
  wdGo(...SM_STAND,smStart);}
// everything in your basket that is still missing goes in at once
function smPut(){const b=wdBag(),a=Math.min(b.st,SM_NEED-b.ss),c=Math.min(b.sn,SM_NEED-b.sg);
  if(!a&&!c){wdSayAt('Sticks and stones\nlie in the forest');return;}
  b.st-=a;b.ss+=a;b.sn-=c;b.sg+=c;wdSave();av.back=true;
  for(let i=0;i<a+c;i++)wdParts.push({kind:'smith',m:i<a?'st':'sn',x:av.x,y:av.y-14,to:[SM_AT.x+(Math.random()-.5)*36,SM_AT.y-8],age:-i*.09,life:.5});
  smPuff(SM_AT.x,SM_AT.y-8,6,40);
  if(smBuilt()){smPuff(SM_AT.x,SM_AT.y-26,26,64);smFinds=smFinds.filter((f,i,A)=>A.slice(0,i).filter(q=>q.k===f.k).length<2);try{Sfx.yay(.5);}catch(e){}buzz('win');wdSayAt('A smithy!');}
  else{smClang();buzz('drop');}}
function smStart(){const b=wdBag();av.back=false;
  if(b.fd>=SM_DAY){wdSayAt('Three spears a day.\nMore tomorrow!');return;}
  if(!b.st||!b.sn){wdSayAt(!b.st&&!b.sn?'I need a stick\nand a stone':!b.st?'I need a stick':'I need a stone');return;}
  smForge={n:0,hit:-9};smStrike();}
function smStrike(){const F=smForge,now=performance.now()/1000;if(!F||now-F.hit<.28)return;F.n++;F.hit=now;smClang(F.n===3);buzz(F.n===3?'win':'drop');
  for(let i=0;i<7;i++)wdParts.push({kind:'spark',x:SM_ANV.x+3,y:SM_ANV.y-19,vx:(Math.random()-.5)*70,vy:-20-Math.random()*40,age:-.1,life:.35+Math.random()*.2});
  if(F.n<3)return;const b=wdBag();smForge=null;smDone=now;b.st--;b.sn--;b.fd++;b.fs=Math.min(99,b.fs+1);wdSave();
  wdParts.push({kind:'smith',m:'sp',x:SM_ANV.x,y:SM_ANV.y-24,age:-.15,life:1});try{Sfx.yay(.35);}catch(e){}}
let smDone=-9;
function smithTick(dt){smFindTick(dt);if(smForge&&(av.moving||Math.hypot(av.x-SM_STAND[0],av.y-SM_STAND[1])>5))smForge=null;}   // you walk off: nothing is used up
function smithEnter(){smFinds=[];smFindT=0;smFindTick.full=false;smForge=null;}
WD_OBJ.push({x:SM_STAND[0],y:SM_STAND[1],smith:true,get label(){return smBuilt()?'Forge a spear':'Build';},act:smGo,box:[SM_AT.x-32,SM_AT.y-60,SM_AT.x+29,SM_ANV.y+2]});

/* ---------- the pictures ---------- */
const smPost=(x,y,h)=>{R(x-2,y-h,5,h+1,SK);R(x-1,y-h+1,3,h-1,'#8a5a36');R(x-1,y-h+1,1,h-1,'#bc966c');};
// the building site: a trodden floor and a pile of logs, then the back frame, then the half-built forge
function smPlotDraw(){const {x,y}=SM_AT,b=wdBag(),n=b.ss+b.sg;
  X.drawImage(wdSpr('plot',0,1,0,0),x-35,y-24);
  if(n>=4){[-25,25].forEach(a=>smPost(x+a,y-18,24));R(x-28,y-44,57,4,SK);R(x-27,y-43,55,2,'#8a5a36');R(x-27,y-43,55,1,'#bc966c');}
  if(b.sg>0){const h=b.sg>=4?12:7,x0=x-2,y0=y-8-h;R(x0,y0,23,h,SK);R(x0+1,y0+1,21,h-2,'#9f9ca2');R(x0+1,y0+1,21,2,'#cfd6da');R(x0+8,y0+3,1,3,'#7a7480');if(h>8){R(x0+1,y0+6,21,1,'#7a7480');R(x0+15,y0+7,1,4,'#7a7480');}}
  [-25,25].forEach(a=>smPost(x+a,y+2,14));
  [[-17,-4],[-11,-4],[-14,-8]].slice(0,Math.max(1,Math.min(3,b.ss))).forEach(([a,c])=>{R(x+a-3,y+c-3,6,6,SK);R(x+a-2,y+c-2,4,4,'#dab78c');R(x+a-1,y+c-1,2,2,'#a06c48');});}
const SM_FL=[3,6,8,9,11,10,12,9,7,6,3];
function smHouseDraw(t){const {x,y}=SM_AT,f=Math.floor(t*8);smShade(x+1,y,32,4);
  R(x-27,y-3,54,5,'#5a3420');R(x-25,y+2,50,1,'#5a3420');   // the trodden floor
  R(x-24,y-32,48,30,SK);R(x-23,y-31,46,28,'#4a3830');for(let i=-16;i<23;i+=8)R(x+i,y-31,1,28,'#3b2a22');   // the back wall
  {const a=x+21;R(a-23,y-24,25,25,SK);R(a-22,y-23,23,23,'#9f9ca2');R(a-22,y-23,23,2,'#cfd6da');   // the forge
    [[-22,-17,8],[-13,-17,3],[-4,-17,5],[-22,-11,4],[-3,-11,4],[-22,-5,6],[-3,-5,4]].forEach(([p,q,w])=>{R(a+p,y+q,w,1,'#7a7480');R(a+p+w-1,y+q,1,5,'#7a7480');});
    R(a-17,y-15,13,15,SK);R(a-16,y-17,11,3,SK);R(a-16,y-14,11,12,'#6b2a22');
    SM_FL.forEach((h,i)=>{const hh=Math.min(13,h+((f+i*2)%3)),c=(k,col)=>{const n=Math.round(hh*k);R(a-16+i,y-2-n,1,n,col);};c(1,'#d9483b');c(.7,'#f2a03a');if(i>1&&i<9)c(.4,'#ffd23f');});
    R(a-18,y-2,15,3,SK);R(a-17,y-2,13,1,'#9f9ca2');}
  {const a=x-28;R(a+7,y-27,14,2,'#8a5a36');R(a+8,y-25,5,4,SK);R(a+9,y-24,3,2,'#9f9ca2');R(a+10,y-21,1,7,'#bc966c');   // hammer and tongs on the wall
    R(a+16,y-25,1,10,'#9f9ca2');R(a+19,y-25,1,10,'#9f9ca2');R(a+17,y-18,2,2,'#cfd6da');}
  smPost(x-25,y,31);smPost(x+25,y,31);
  {const a=x+24;R(a-18,y-59,13,15,SK);R(a-17,y-58,11,14,'#9f9ca2');R(a-17,y-58,3,14,'#cfd6da');R(a-19,y-61,15,4,SK);R(a-18,y-60,13,2,'#cfd6da');R(a-13,y-53,5,1,'#7a7480');R(a-17,y-49,5,1,'#7a7480');}   // the chimney
  for(let j=0;j<21;j++){const hw=20+Math.round(j*.62),yy=y-49+j,row=Math.floor(j/5),e=j%5;R(x-hw-1,yy,2*hw+3,1,SK);R(x-hw,yy,2*hw+1,1,e===4?'#5a3420':e===0?'#bc966c':'#a06c48');   // shingles
    if(e<4&&e>0)for(let a=-hw+3+(row%2)*4;a<hw;a+=8)R(x+a,yy,1,1,'#6b4430');}
  R(x-21,y-50,43,1,SK);R(x-34,y-28,69,2,SK);R(x-32,y-29,65,1,'#5a3420');
  R(x-17,y-49,14,2,'#5f9a50');R(x-15,y-47,9,1,'#5f9a50');R(x-15,y-49,8,1,'#84bc52');R(x+20,y-37,10,2,'#5f9a50');R(x+22,y-37,6,1,'#84bc52');R(x-31,y-31,9,2,'#5f9a50');   // moss
  for(let i=0;i<3;i++){const u=(t*.22+i/3)%1,sx=Math.round(x+13+u*7),sy=Math.round(y-64-u*22),w=u<.4?3:u<.7?5:4;if(u<.92){R(sx-1,sy-1,w+1,w-1,'#cfd6da');R(sx-1,sy+w-2,w+1,1,'#9f9ca2');}}}
function smAnvilDraw(){const {x,y}=SM_ANV,F=smForge;smShade(x,y,11,2);
  R(x-7,y-8,15,9,SK);R(x-6,y-7,13,7,'#8a5a36');R(x-6,y-7,13,1,'#dab78c');R(x-6,y-6,2,6,'#a06c48');R(x+4,y-6,3,6,'#6b4430');
  R(x-5,y-12,11,5,SK);R(x-10,y-18,21,7,SK);R(x-12,y-17,3,4,SK);R(x-4,y-12,9,4,'#7a7480');R(x-9,y-17,19,4,'#9f9ca2');R(x-11,y-16,3,2,'#9f9ca2');R(x-9,y-17,19,1,'#eef3f2');R(x-3,y-12,3,3,'#9f9ca2');
  if(F){const w=6+F.n*2;R(x-5,y-20,w+2,3,SK);R(x-4,y-20,w,1,'#ffd23f');R(x-4,y-19,w,1,'#f2a03a');}}   // the glowing tip grows with every stroke
// the rack holds the spears you really have, up to three
function smRackDraw(){const {x,y}=SM_RACK,n=Math.min(3,wdBag().fs);smShade(x,y,10,2);
  [[-5,25],[7,25],[1,27]].slice(0,n).forEach(([a,h])=>{R(x+a-1,y-h-1,3,h,SK);R(x+a,y-h,1,h-1,'#bc966c');const q=y-h-1;R(x+a-2,q-8,5,7,SK);R(x+a-1,q-10,3,10,SK);R(x+a,q-11,1,1,SK);R(x+a-1,q-7,3,5,'#cfd6da');R(x+a,q-9,1,2,'#fffdf7');R(x+a+1,q-7,1,5,'#9f9ca2');R(x+a-1,q-1,3,3,'#d9483b');});
  [-8,10].forEach(a=>{R(x+a-1,y-13,3,13,SK);R(x+a,y-12,1,11,'#8a5a36');});
  R(x-9,y-13,20,4,SK);R(x-8,y-12,18,2,'#8a5a36');R(x-8,y-12,18,1,'#bc966c');R(x-9,y-4,20,5,SK);R(x-8,y-3,18,3,'#8a5a36');R(x-8,y-3,18,1,'#bc966c');}
// the hammer in your hand: up, and down on the anvil just after a stroke
function smHammerDraw(){const F=smForge,now=performance.now()/1000,at=F?F.hit:smDone;if(!F&&now-smDone>.3)return;const x=Math.round(av.x)-5,y=Math.round(av.y)-10;
  if(now-at<.14){R(x-9,y-5,10,3,SK);R(x-8,y-4,9,1,'#bc966c');R(x-13,y-8,6,8,SK);R(x-12,y-7,4,6,'#9f9ca2');R(x-12,y-7,4,2,'#cfd6da');}
  else{R(x-3,y-12,3,13,SK);R(x-2,y-11,1,11,'#bc966c');R(x-6,y-17,9,6,SK);R(x-5,y-16,7,4,'#9f9ca2');R(x-5,y-16,7,1,'#cfd6da');}}
function smithItems(t){const L=smFinds.map(f=>({y:f.y,d:()=>smFindDraw(f,t)}));
  if(!smBuilt()){L.push({y:SM_AT.y-6,d:smPlotDraw});return L;}
  L.push({y:SM_AT.y-1,d:()=>smHouseDraw(t)},{y:SM_ANV.y,d:smAnvilDraw},{y:SM_RACK.y,d:smRackDraw},{y:SM_ANV.y+.5,d:smHammerDraw});return L;}
// the forge glows at night (the light map, 03-forest.js)
function smithGlow(ca,ad){if(!smBuilt())return;wdPool(ca,SM_AT.x+11,SM_AT.y-6,30,22,'#000000',ad('#4a2806'),5);wdPool(ca,SM_AT.x+11,SM_AT.y-6,15,12,'#000000',ad('#5a3410'),4);}   /*palette:off*/
// what flies: into the basket, into the building, the finished spear to you; sparks
function smithPart(q){if(q.age<0)return;const k=q.age/q.life,x=Math.round(q.x),y=Math.round(q.y);
  if(q.kind==='spark'){R(x,y,k<.4?2:1,k<.4?2:1,k<.4?'#ffd23f':k<.75?'#f2a03a':'#d9483b');return;}
  if(q.m==='sp')smArt(SM_SPEAR,SM_PALP,x-7,y-7);else smThing(q.m,x,y);}
function smithPartMove(q,dt){if(q.age<0)return;if(q.kind==='spark'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=160*dt;return;}
  if(q.kind!=='smith')return;const [a,b]=q.to||[av.x,av.y-14],k=q.m==='sp'&&q.age<.4?0:Math.min(1,dt*(q.to?9:7));q.x+=(a-q.x)*k;q.y+=(b-q.y)*k;}

/* ---------- the bubble over it: pictures and numbers, no words. Only while you are in the camp ---------- */
const SM_DIG={0:['###','#.#','#.#','#.#','###'],1:['.#.','##.','.#.','.#.','###'],2:['###','..#','###','#..','###'],3:['###','..#','###','..#','###'],4:['#.#','#.#','###','..#','..#'],5:['###','#..','###','..#','###'],6:['###','#..','###','#.#','###'],7:['###','..#','..#','.#.','.#.'],8:['###','#.#','###','#.#','###'],9:['###','#.#','###','..#','###'],'/':['..#','..#','.#.','#..','#..']};
const smNum=(s,x,y)=>[...s].forEach((c,i)=>smArt(SM_DIG[c],{'#':SK},x+i*4,y));
function smBox(x,y,w,h,m){R(x+1,y,w-2,h,SK);R(x,y+1,w,h-2,SK);R(x+2,y+1,w-4,h-2,'#fffdf7');R(x+1,y+2,w-2,h-4,'#fffdf7');R(m-3,y+h-1,7,1,SK);R(m-2,y+h,5,1,SK);R(m-1,y+h+1,3,1,SK);R(m,y+h+2,1,1,SK);R(m-2,y+h-1,5,1,'#fffdf7');R(m-1,y+h,3,1,'#fffdf7');R(m,y+h+1,1,1,'#fffdf7');}
function smithTop(){const {x,y}=SM_AT,b=wdBag(),d=Math.hypot(av.x-x,av.y-y),plus=(a,c)=>{R(a,c,5,1,SK);R(a+2,c-2,1,5,SK);};
  if(!smBuilt()){if(d>110)return;const up=b.ss+b.sg>=4?0:18;smBox(x-35,y-72+up,71,22,x);smThing('st',x-23,y-55+up);smNum(b.ss+'/'+SM_NEED,x-14,y-64+up);smThing('sn',x+8,y-58+up);smNum(b.sg+'/'+SM_NEED,x+17,y-64+up);return;}
  if(smForge){smBox(x-24,y-85,49,22,x);smArt(SM_HAMMER,SM_PALH,x-19,y-80);for(let i=0;i<3;i++){const a=x-5+i*8;R(a,y-77,6,6,SK);R(a+1,y-76,4,4,i<smForge.n?'#f2a03a':'#eef3f2');}return;}
  if(d>62||b.fd>=SM_DAY)return;
  smBox(x-34,y-85,69,22,x);smThing('st',x-22,y-68,b.st?null:smPale(SM_PAL));plus(x-13,y-75);smThing('sn',x-1,y-71,b.sn?null:smPale(SM_PALS));R(x+9,y-76,5,1,SK);R(x+9,y-74,5,1,SK);smArt(SM_SPEAR,SM_PALP,x+17,y-82);}
// solid: the building (or its site) and the anvil
const smithIn=(x,y)=>{const b=WD_OBJ.find(o=>o.smith).box;return x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3];};
function smithBlocked(x,y){const q=SM_AT;if(x>q.x-28&&x<q.x+28&&y>q.y-(smBuilt()?26:18)&&y<q.y+3)return true;
  return smBuilt()&&(Math.abs(x-SM_ANV.x)<10&&y>SM_ANV.y-6&&y<SM_ANV.y+2||Math.abs(x-SM_RACK.x)<10&&y>SM_RACK.y-4&&y<SM_RACK.y+2);}
// tests and screenshots
window.__smith=()=>{const b=wdBag();return {st:b.st,sn:b.sn,ss:b.ss,sg:b.sg,fs:b.fs,fd:b.fd,built:smBuilt(),forge:smForge?smForge.n:null,finds:smFinds.map(f=>({k:f.k,x:f.x,y:f.y}))};};
window.__smithAway=()=>{smFinds=[];smFindT=1e9;};   /* no sticks or stones lying about (a tap on one walks there) */
window.__smithSet=o=>{Object.assign(wdBag(),o);wdSave();return window.__smith();};
window.__smithSpot=()=>[(RX+SM_AT.x)*S,(RY+SM_AT.y-12)*S];
