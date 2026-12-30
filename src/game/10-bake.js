/* ---------- the bakehouse on the farm (a wish from André, Sisi's pick of four, 27 Dec 2026: "Backhaus") ----------
   A goal in steps, from garden level 3 (BH_LV) on. A building site lies on the farm right of the path. Sticks and stones from the
   forest build it: 8 and 8 make the oven, 12 and 12 more the house (BH_NEED). The oven already bakes: a tap opens a low tray
   with the recipes, what you grew goes in, it takes real time, a tap takes the finished thing out into the crate.
   One recipe is yours, the others are thanks: once the house stands, one neighbour a day waits at the counter and shows in a
   bubble what they would like (never a must, nothing is lost); the first time each of them gives you their own recipe. Ida
   gives hers for the first thing from your oven that she takes (idaDishTake, 10-house.js). Pictures only, no text in the garden.
   Everything is in the veg row: bk {w,s sticks and stones built in, r recipes (bits), k,t what bakes since when, d day of the
   last guest}; public, so visitors see the house. The house can be moved like the garden's other things (BIG_FIX.bake).
   Tests: window.__bake, __bakeSet, __bakeSpot. ---------- */
const BH={x:167,y:654},BH_LV=3,BH_NEED=[8,20];
/* b: baking time; by: whose recipe; the order is the order of the bits, never change it */
const BH_REC=[
  {k:'bread',n:'Potato bread',need:{potato:3},sell:24,b:10*60e3,by:''},
  {k:'muffin',n:'Berry muffin',need:{berry:4},sell:26,b:20*60e3,by:'pia'},
  {k:'cornb',n:'Corn bread',need:{corn:2},sell:40,b:45*60e3,by:'otto'},
  {k:'carrotc',n:'Carrot cake',need:{carrot:3,egg:1},sell:62,b:90*60e3,by:'leon'},
  {k:'pie',n:'Pumpkin pie',need:{pumpkin:1,berry:2},sell:70,b:3*3600e3,by:'marta'},
  {k:'strawc',n:'Strawberry cake',need:{straw:3,egg:1},sell:98,b:4*3600e3,by:'ida'},
];
/* the small pictures: they fly into the crate and stand in the window */
Object.assign(VEG_ART,{
  bread:[['..kkkkk..','.kywywyk.','kyywywook','kyoooooOk','.kkkkkkk.'],{k:'#6b4430',y:'#f2d16b',w:'#fffdf7',o:'#dfa868',O:'#c99b5c'}],
  muffin:[['..kkkk..','.kyyook.','kyroorok','koorooOk','.kbBbBk.','.kbBbBk.','..kkkk..'],{k:'#6b4430',y:'#f2d16b',o:'#dfa868',O:'#c99b5c',r:'#d9483b',b:'#9fc4ef',B:'#6fa6e3'}],
  cornb:[['.kkkkkkk.','kyoyoyook','kyyyyyyok','koooooook','.kkkkkkk.'],{k:'#6b4430',y:'#ffd23f',o:'#dfa868'}],
  carrotc:[['...gog...','.kkkokkk.','kwwwwwwwk','kwowwowwk','kooooooOk','.kkkkkkk.'],{k:'#6b4430',g:'#4f9e43',o:'#f2a03a',O:'#cf7652',w:'#fffdf7'}],
  strawc:[['...grg...','.kkrrrkk.','kwwwwwwwk','kwpwwpwwk','koooooPPk','.kkkkkkk.'],{k:'#6b4430',g:'#4f9e43',r:'#d9483b',o:'#f4a7b9',p:'#f4a7b9',P:'#eba3bb',w:'#fffdf7'}],
});
BH_REC.forEach(d=>{if(!vegBy(d.k)){DISHES.push({k:d.k,n:d.n,need:d.need,sell:d.sell,bake:1});VEG.push({k:d.k,n:d.n,bush:true,dish:true,sell:d.sell});}});   /* the pie was a dish before */
const bhBy=k=>BH_REC.find(d=>d.k===k);

/* ---------- the state ---------- */
function bhClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0))),k=bhBy(o.k)&&+o.t>1.7e12&&+o.t<4e12?o.k:'';
  return {w:n(o.w,BH_NEED[1]),s:n(o.s,BH_NEED[1]),r:n(o.r,63)|1,k,t:k?Math.floor(+o.t):0,d:/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:''};}
const bhHere=()=>{const m=vgHere();return m.bk||(m.bk=bhClean(null));};
const bhStage=b=>BH_NEED.filter(n=>b.w>=n&&b.s>=n).length;   /* 0 the site, 1 the oven, 2 the house */
const bhOn=()=>{const b=bhHere();return b.w+b.s>0||!visiting&&vgLevel()>=BH_LV;};   /* someone else's empty site is not shown */
const bhBuilt=()=>bhStage(vgMine().bk||bhClean(null))>1;
const bhKnows=(b,i)=>!!(b.r>>i&1);
const bhProgress=b=>b.k?clamp((vgNow()-b.t)/bhBy(b.k).b,0,1):0;
let bhGoing=null;   /* the served neighbour on the way into the house: {G,t} */

/* ---------- the guest at the counter: one a day, first those whose recipe you don't have; nobody is in two places ---------- */
function bhGuest(){const b=bhHere();if(visiting||bhStage(b)<2||b.d===today())return null;const h=hsHash(today()+'bake'+(myId||'me')),pg=porchGuest();
  const L=TOWN.map((_,i)=>TOWN[(h+i)%TOWN.length]),news=R0=>BH_REC.some((d,i)=>d.by===R0.k&&!bhKnows(b,i));
  return L.filter(news).concat(L.filter(R0=>!news(R0))).find(R0=>{if(pg===R0)return false;try{return !townRes(R0);}catch(e){return false;}})||null;}
function bhWish(){const b=bhHere(),L=BH_REC.filter((d,i)=>bhKnows(b,i));return L[hsHash(today()+'cake'+(myId||'me'))%L.length];}
function bhLearn(who){const b=bhHere(),i=BH_REC.findIndex(d=>d.by===who);if(i<0||bhKnows(b,i))return false;
  b.r|=1<<i;vgSave();const d=BH_REC[i],G=FOLK.find(f=>f.k===who);setTimeout(()=>upWow('NEW RECIPE!',vegSticker(d.k,1),d.n+', from '+(G?G.n:'a friend')),900);return true;}
function bhServe(G){const b=bhHere(),d=bhWish(),m=vgMine();if(!(m.b[d.k]>0)){sqHit('bkbub',.7);bhOpen();return;}
  vgTake(d.k,1);b.d=today();vgSave();bhGoing={G,t:performance.now()};earnCoins(d.sell*2,BH.x-9,BH.y-34);const mem=townMem(G.k);mem.h=(mem.h||0)+1;townMemSave();
  for(let i=0;i<5;i++)spawn({kind:'heart',x:BH.x-9+(Math.random()*10-5),y:BH.y-22,vx:Math.random()*16-8,vy:-14-Math.random()*8,life:1.2});
  try{Sfx.yay();}catch(e){}buzz('win');npcEvent(G.k,'gift',{item:d.n.toLowerCase(),fav:false});bhLearn(G.k);}

/* ---------- tapping: build, take out, serve, or choose what to bake ---------- */
const bhHit=(x,y)=>bhOn()&&x>BH.x-28&&x<BH.x+27&&y>BH.y-(bhStage(bhHere())>1?68:40)&&y<BH.y+9;
function bhTap(x,y){if(scene!=='garden'||visiting||!bhHit(x,y)||peerAt(x,y))return false;
  gGo(BH.x+(bhStage(bhHere())>1&&bhGuest()?6:-2),BH.y+9,()=>{av.back=true;bhAct();});return true;}
function bhAct(){const b=bhHere(),st=bhStage(b),f=wdBag();
  if(st<2){const n=BH_NEED[st],a=Math.min(f.st,Math.max(0,n-b.w)),c=Math.min(f.sn,Math.max(0,n-b.s));
    if(a+c){f.st-=a;f.sn-=c;b.w+=a;b.s+=c;wdSave();vgSave();bhBuildFx(a,c,bhStage(b)>st);return;}
    if(!st){sqHit('bkbub',.7);try{Sfx.tick(.4);}catch(e){}return;}}
  if(b.k&&bhProgress(b)>=1){bhTake();return;}
  const G=bhGuest();if(G&&vgMine().b[bhWish().k]>0){bhServe(G);return;}
  if(b.k){sqHit('bake',.5);sqHit('bkbub',.7);try{Sfx.tick(.4);}catch(e){}return;}   /* still baking: the bubble shows how far it is */
  bhOpen();}
function bhBuildFx(a,c,up){const st=bhStage(bhHere());sqHit('bake',.8);
  for(let i=0;i<Math.min(a+c,14);i++)bhBits.push({m:i<a?'st':'sn',x:av.x,y:av.y-14,tx:BH.x+(Math.random()*36-18),ty:BH.y-8,t:performance.now()+i*70});
  for(let i=0;i<(up?22:7);i++)spawn({kind:'puff',x:BH.x+(Math.random()*52-26),y:BH.y-Math.random()*(up?44:12),vy:-7,life:.6});
  if(!up){try{Sfx.drop();}catch(e){}buzz('drop');return;}
  const pic=document.createElement('canvas');pic.width=66;pic.height=74;const keep=X;X=pic.getContext('2d');try{X.translate(33-BH.x,72-BH.y);(st>1?bhHouseDraw:bhOvenDraw)(0,Object.assign(bhClean(null),{r:3}),true);}finally{X=keep;}
  setTimeout(()=>upWow('UPGRADE!',pxCanvas(pic),st>1?'Your own bakehouse!':'Your oven is ready!'),500);}
function bhTake(){const b=bhHere(),k=b.k,m=vgMine();if(!k)return;b.k='';b.t=0;m.b[k]=(m.b[k]||0)+1;vgSave();
  vgFly.push({c:k,n:1,x:BH.x,y:BH.y-20,t:performance.now(),d:820,h:34});sqHit('bake',.8);try{Sfx.pop?Sfx.pop():Sfx.coin();}catch(e){}buzz('win');}
function bhBake(k){const b=bhHere(),i=BH_REC.findIndex(d=>d.k===k),d=BH_REC[i];if(!d||visiting||b.k||!bhStage(b)||!bhKnows(b,i)||!dishHave(d))return false;
  Object.entries(d.need).forEach(([q,n])=>vgTake(q,n));b.k=k;b.t=vgNow();vgSave();sqHit('bake',.8);
  try{Sfx.sizzle&&Sfx.sizzle(.6);}catch(e){}buzz('double');for(let j=0;j<5;j++)spawn({kind:'spark',x:BH.x-4+(Math.random()*16-8),y:BH.y-20,vy:-14,life:.5});return true;}
/* the recipes: the same low tray as the seeds, three in a row; what is missing is pale, a recipe you don't have yet shows whose it is */
/* a neighbour with the recipe they still keep: their head, beside it the grey shape of their cake */
function bhKeeper(d){const w=FOLK.find(f=>f.k===d.by),c=document.createElement('canvas');c.width=38;c.height=26;const x=c.getContext('2d');
  const [rows,pal]=VEG_STK[d.k],grey=h=>{const n=parseInt(h.slice(1),16),l=(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11;return l<130?'#a9b4bd':l<215?'#cfd6da':'#eef3f2';};
  rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=grey(pal[ch]);x.fillRect(i+14,y+1,1,1);}}));
  const a=document.createElement('canvas');a.width=20;a.height=36;const keep=X;try{X=a.getContext('2d');drawAvatar(X,10,34,w.look||CF_LOOK,{shadow:false,t:0});}finally{X=keep;}
  x.drawImage(a,1,0,18,21,0,5,18,21);
  c.style.width=c.width*2+'px';c.style.height=c.height*2+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
const bhHow=(d,n)=>d.by==='ida'?'Bring Ida something from your oven':bhStage(bhHere())>1?'Bake what '+n+' wishes for at your door':n+' visits once the house stands';
/* a stick or a stone as a small sticker */
function bhMat(k){const c=document.createElement('canvas');c.width=14;c.height=14;const keep=X;try{X=c.getContext('2d');smThing(k,7,k==='st'?13:11);}finally{X=keep;}c.style.width=c.style.height='28px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* what you can bake on top: name, what goes in (red = missing) and a gold Bake with its time (Sisi, 30 Dec 2026: "Bissel unklar");
   below, how you get more: what the house still needs, then the neighbours with the recipes they keep. A tap on one says how to get it */
function bhOpen(){const b=bhHere(),st=bhStage(b);if(!st)return;const have=vgCrateB(),box=vgTrayBox('Bake',BH_REC.length),mine=pgEl('div','bhmine',''),keep=pgEl('div','bhkeep','');box.classList.add('bhtray');
  const more=pgEl('div','bhmore',''),say=pgEl('p','bhsay',st>1?'Bake a wish, get a recipe':'Neighbours then visit and bring their recipes');say.setAttribute('aria-live','polite');
  if(st<2)more.append(pgEl('b','','Build the house'));
  if(st<2)[['st','w','sticks'],['sn','s','stones']].forEach(([m,q,w])=>{const e=pgEl('span','bhmat',''),h=Math.min(b[q],BH_NEED[1]);e.append(bhMat(m),pgEl('span','vn',h+'/'+BH_NEED[1]));e.title=h+' of '+BH_NEED[1]+' '+w+' from the forest';more.append(e);});
  BH_REC.forEach((d,i)=>{const e=document.createElement('button'),win=document.createElement('span');e.type='button';e.dataset.k=d.k;win.className='vgwin';
    if(!bhKnows(b,i)){const n=(FOLK.find(f=>f.k===d.by)||{n:''}).n;e.className='vegs locked';e.setAttribute('aria-label',d.n+', a recipe from '+n);win.append(bhKeeper(d));e.append(win,pgEl('span','vgmeta',n));
      e.onclick=()=>{say.textContent=bhHow(d,n);keep.querySelectorAll('.on').forEach(q=>q.classList.remove('on'));e.classList.add('on');buzz('tap');try{Sfx.tick(.3);}catch(er){}};keep.appendChild(e);return;}
    const ok=dishHave(d),lack=Object.entries(d.need).reduce((a,[k,n])=>a+Math.max(0,n-(have[k]||0)),0),nd=document.createElement('span');e.className='vegs';e.disabled=!ok;win.append(vegSticker(d.k));
    nd.className='bkneed';Object.entries(d.need).forEach(([k,n])=>{const s=document.createElement('span'),h=Math.min(n,have[k]||0);s.className=h>=n?'':'miss';s.append(vegSticker(k,VEG_STK[k]?1:2),pgEl('span','vn',h+'/'+n));nd.append(s);});
    e.setAttribute('aria-label',d.n+', takes '+Object.entries(d.need).map(([k,n])=>n+' '+vegBy(k).n).join(' and ')+', bakes '+vgSeedTime(d.b)+(ok?'':', not enough yet'));
    e.append(win,pgEl('span','bhname',d.n),nd,pgEl('span','bhgo',ok?'Bake '+vgSeedTime(d.b):'Need '+lack+' more'));e.onclick=()=>{if(bhBake(d.k))vgClose();};mine.appendChild(e);});
  box.append(mine);if(keep.children.length){if(st>1)more.append(say);box.append(more);if(st<2)box.append(say);box.append(keep);};
  vgTrayShow([BH.y-72,BH.y+12]);}

/* ---------- the pictures: x,y = the middle of the foot ---------- */
let bhBits=[];   /* sticks and stones on their way from you into the building */
const BH_INK='#2a2430';
const bhBeam=(x,y,w)=>{R(x,y,w,4,BH_INK);R(x+1,y+1,w-2,2,'#8a5a36');R(x+1,y+1,w-2,1,'#bc966c');};
function bhStones(x,y,w,h){R(x,y,w,h,BH_INK);R(x+1,y+1,w-2,h-2,'#9f9ca2');R(x+1,y+1,w-2,1,'#cfd6da');
  for(let j=5,q=0;j<h-2;j+=5,q++){R(x+1,y+j,w-2,1,'#7a90c2');for(let a=4+(q%2)*4;a<w-2;a+=8)R(x+a,y+j+1,1,Math.min(4,h-j-2),'#7a90c2');}}
function bhFire(x,y,t){const f=Math.floor(t*8);[3,6,8,10,9,11,8,6,4].forEach((h0,i)=>{const h=h0-((f+i*2)%3);R(x+i,y-h,1,h,'#d9483b');R(x+i,y-Math.round(h*.7),1,Math.round(h*.7),'#f2a03a');if(i>1&&i<7)R(x+i,y-Math.round(h*.4),1,Math.round(h*.4),'#ffd23f');});}
function bhSmoke(x,y,t){for(let i=0;i<3;i++){const u=(t*.2+i/3)%1,sx=Math.round(x+u*7),sy=Math.round(y-u*18),w=u<.4?3:u<.7?5:4;if(u<.9){R(sx-1,sy-1,w+2,w-1,'#eef3f2');R(sx,sy-2,w,w+1,'#eef3f2');R(sx,sy+w-2,w,1,'#cfd6da');}}}
function bhSiteDraw(b){const {x,y}=BH;ell(x,y-6,28,9,'#8a5a36');ell(x,y-7,26,8,'#a06c48');
  if(b.w>=4){smPost(x-20,y-9,26);smPost(x+20,y-9,26);bhBeam(x-23,y-38,47);}else{smPost(x-20,y-9,9);smPost(x+20,y-9,9);}
  if(b.s>0)bhStones(x-8,y-7-Math.min(14,5+b.s),18,Math.min(14,5+b.s));
  [[0,0],[6,0],[3,-4]].slice(0,Math.max(1,Math.min(3,b.w))).forEach(([a,c])=>{const p=x-19+a,q=y+c;R(p-3,q-6,6,6,BH_INK);R(p-2,q-5,4,4,'#dab78c');R(p-1,q-4,2,2,'#a06c48');});}
function bhOvenDraw(t,b,quiet){const {x,y}=BH,on=!!b.k&&bhProgress(b)<1;
  X.globalAlpha=.25;ell(x,y+1,20,3,'#1e3a1e');X.globalAlpha=1;
  R(x+7,y-44,8,16,BH_INK);R(x+8,y-43,6,15,'#9f9ca2');R(x+8,y-43,2,15,'#cfd6da');R(x+6,y-46,10,3,BH_INK);R(x+7,y-45,8,1,'#cfd6da');
  ell(x,y-20,18,14,BH_INK);ell(x,y-20,17,13,'#dab78c');ell(x-3,y-24,11,7,'#f6ead2');bhStones(x-19,y-17,38,18);
  for(let j=0;j<11;j++){const w=j<3?4+j:j<5?7:8;R(x-w-1,y-29+j,2*w+3,12-j,BH_INK);}
  for(let j=0;j<10;j++){const w=j<3?3+j:j<5?6:7;R(x-w,y-28+j,2*w+1,1,'#3b2a22');}
  if(on)bhFire(x-4,y-18,t);else if(b.k)vegArt((a,c,q)=>R(a,c,1,1,q),b.k,x,y-19);else{R(x-4,y-20,9,2,'#6b4430');R(x-2,y-20,3,1,'#cf7652');}
  R(x-19,y-19,38,3,BH_INK);R(x-18,y-18,36,1,'#cfd6da');
  if(on&&!quiet){bhSmoke(x+9,y-49,t);if(skyState().night>.18)nightLight(x,y-22,16);}
  if(gsVisualWinter(winterOn(),gsty())){R(x-8,y-34,14,2,'#ffffff');R(x-11,y-33,20,1,'#ffffff');R(x+6,y-47,10,2,'#ffffff');}
  if(!quiet){   /* what the house still needs lies beside it: a few beams */
    [[0,0],[6,0],[3,-4]].slice(0,Math.min(3,Math.floor((b.w-BH_NEED[0])/3)+1)).forEach(([a,c])=>{const p=x+22+a,q=y+c;R(p-3,q-6,6,6,BH_INK);R(p-2,q-5,4,4,'#dab78c');R(p-1,q-4,2,2,'#a06c48');});}}
function bhHouseDraw(t,b,quiet){const {x,y}=BH,on=!!b.k&&bhProgress(b)<1,night=!quiet&&skyState().night>.18,snow=gsVisualWinter(winterOn(),gsty());
  X.globalAlpha=.25;ell(x+1,y+1,29,3,'#1e3a1e');X.globalAlpha=1;
  R(x+14,y-65,9,20,BH_INK);R(x+15,y-64,7,19,'#9f9ca2');R(x+15,y-64,2,19,'#cfd6da');R(x+13,y-66,11,3,BH_INK);R(x+14,y-65,9,1,snow?'#ffffff':'#cfd6da');
  R(x-26,y-35,52,36,BH_INK);R(x-25,y-34,50,34,'#f6ead2');R(x-25,y-34,50,3,'#d9c4a3');bhStones(x-26,y-6,52,7);
  /* the window with its counter: one of each recipe you know stands on the shelf */
  R(x-21,y-28,27,17,BH_INK);R(x-20,y-27,25,15,night?'#8a5a36':'#4a3830');R(x-18,y-21,21,1,'#a06c48');
  BH_REC.filter((d,i)=>bhKnows(b,i)).slice(0,3).forEach((d,i)=>{const at=[[x-13,y-22],[x-2,y-22],[x-14,y-13]][i];vegArt((a,c,q)=>R(a,c,1,1,q),d.k,at[0],at[1]);});
  if(b.k&&!on)vegArt((a,c,q)=>R(a,c,1,1,q),b.k,x-1,y-13);
  else if(on){R(x-5,y-18,9,6,BH_INK);[2,4,3,5,3,4,2].forEach((h,i)=>{const n=h-((Math.floor(t*8)+i)%2);R(x-4+i,y-12-n,1,n,'#f2a03a');R(x-4+i,y-12-Math.ceil(n/2),1,Math.ceil(n/2),'#ffd23f');});}
  R(x-23,y-12,31,5,BH_INK);R(x-22,y-11,29,2,'#dab78c');R(x-22,y-9,29,1,'#a06c48');
  /* the green door with a lit pane */
  R(x+11,y-26,12,27,BH_INK);R(x+12,y-25,10,25,'#4f9e43');R(x+12,y-25,10,1,'#7dc46c');R(x+14,y-22,6,7,BH_INK);R(x+15,y-21,4,5,night?'#ffd23f':'#9fc4ef');R(x+20,y-11,1,2,'#ffd23f');
  for(let j=0;j<19;j++){const w=18+Math.round(j*.62),e=j%4;R(x-w-2,y-55+j,2*w+3,1,BH_INK);R(x-w-1,y-55+j,2*w+1,1,e===3?'#a06c48':'#cf7652');if(e===1)for(let a=-w+1+(j%8>3?3:0);a<w-1;a+=6)R(x+a,y-55+j,2,1,'#f2a03a');}
  R(x-19,y-56,37,1,BH_INK);R(x-31,y-36,61,2,BH_INK);
  if(snow){R(x-18,y-57,35,2,'#ffffff');R(x-19,y-55,36,1,'#ffffff');[[-18,7],[-8,4],[1,9],[12,5]].forEach(([a,w])=>R(x+a,y-54,w,1,'#eef3f2'));}
  for(let i=0;i<9;i++){const c=i%2?'#fffdf7':'#e8506c';R(x-24+i*4,y-34,4,6,c);R(x-23+i*4,y-28,2,1,c);R(x-24+i*4,y-34,4,1,i%2?'#eef3f2':'#f4a7b9');}   /* the awning */
  if(!quiet){if(on)bhSmoke(x+16,y-69,t);if(night)nightLight(x-7,y-18,20);}}
/* what stands round it and flies into it */
function bakeItems(t){if(!bhOn())return [];const b=bhHere(),st=bhStage(b),L=[{y:BH.y,d:()=>sqDraw('bake',BH.x,BH.y+2,76,96,()=>st>1?bhHouseDraw(t,b):st?bhOvenDraw(t,b):bhSiteDraw(b))}],now=performance.now();
  const G=bhGuest();if(G)L.push({y:BH.y+5,d:()=>drawAvatar(g,BH.x-10,BH.y+5,G.look,{t,blink:((t+3)%4)<.12})});
  if(bhGoing){const u=(now-bhGoing.t)/1000;if(u>3)bhGoing=null;   /* happy, then in through the green door */
    else{const k=clamp((u-1.6)/1.2,0,1),x=Math.round(BH.x-10+27*k),y=Math.round(BH.y+5-2*k),GG=bhGoing.G;if(k<1)L.push({y:BH.y+5,d:()=>drawAvatar(g,x,y-(u<1.4?Math.round(Math.abs(Math.sin(u*7))*3):0),GG.look,{t,walk:k>0,back:k>.85})});}}
  bhBits=bhBits.filter(q=>now-q.t<450);bhBits.forEach(q=>{const k=(now-q.t)/450;if(k>=0)L.push({y:9990,d:()=>smThing(q.m,Math.round(q.x+(q.tx-q.x)*k),Math.round(q.y+(q.ty-q.y)*k-Math.sin(k*Math.PI)*16))});});
  if(!visiting)L.push({y:9995,d:()=>bhTop(b,st,G)});return L;}
/* the bubbles: pictures and numbers, only while you are near (a finished bake shows from anywhere on the farm) */
function bhStk(k,x,y){const st=VEG_STK[k];st[0].forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=st[1][r[i]];if(c)R(x+i,y+j,1,1,c);}});}
function bhTop(b,st,G){const {x,y}=BH,d=Math.hypot(av.x-x,av.y-y),done=b.k&&bhProgress(b)>=1;if(vgTrayOn())return;const bub=f=>sqDraw('bkbub',x,y-40,80,60,f);
  if(G&&d<90){const w=bhWish();bub(()=>{smBox(x-18,y-37,17,13,x-10);vegArt((a,c,q)=>R(a,c,1,1,q),w.k,x-10,y-28);});}
  const top=st>1?y-70:y-51;
  if(st<2&&!b.k&&d<90){const n=BH_NEED[st],ty=st?y-72:y-66;bub(()=>{smBox(x-39,ty,79,22,x);smThing('st',x-28,ty+17);smNum(Math.min(b.w,n)+'/'+n,x-20,ty+8);smThing('sn',x+10,ty+14);smNum(Math.min(b.s,n)+'/'+n,x+17,ty+8);});return;}
  if(b.k&&(done||d<90)){const h=done?28:33;bub(()=>{smBox(x-16,top-h-3,32,h,x);bhStk(b.k,x-12,top-h-2);if(!done){R(x-12,top-8,24,3,BH_INK);R(x-11,top-7,22,1,'#cfd6da');R(x-11,top-7,Math.round(22*bhProgress(b)),1,'#4f9e43');}});}}
const bakeBlocked=(x,y)=>bhOn()&&x>BH.x-28&&x<BH.x+27&&y>BH.y-(bhStage(bhHere())>1?16:12)&&y<BH.y+2;
/* the house's ground and what its roof would hide: nobody plants there, also before level 3 (flKeep in 10-flora.js), and it never lands on a plant */
const bhPlot=(x,y)=>[x-34,y-66,x+33,y+8];
const bhOnPlant=(x,y)=>{const [x0,y0,x1,y1]=bhPlot(x,y);return flHere().p.some(q=>q.x>x0&&q.x<x1&&q.y>y0&&q.y<y1);};
/* the usual place taken by something you moved or sowed there: the next free spot, looked for now and then until you move the house yourself */
let bhAuto=null,bhFor='',bhLook=0;
function bakeTick(){const who=visiting?String(visiting.id||''):'';if(who!==bhFor){bhFor=who;bhAuto=null;bhLook=0;bhGoing=null;}
  if(scene!=='garden'||!bhOn()||(hereW().bg||{}).bake||bigDrag||performance.now()<bhLook)return;bhLook=performance.now()+4000;
  const c=bhAuto||[0,0];if(!bigFree('bake',c[0],c[1]))bhAuto=bigNear('bake',0,0)||c;}
/* tests */
window.__bake=()=>{const b=bhHere(),G=bhGuest();return {on:bhOn(),stage:bhStage(b),w:b.w,s:b.s,k:b.k,p:bhProgress(b),rec:BH_REC.filter((d,i)=>bhKnows(b,i)).map(d=>d.k),guest:G&&G.k,wish:bhStage(b)>1?bhWish().k:null,at:[BH.x,BH.y],open:vgTrayOn()&&vgM.querySelector('#vegL').classList.contains('bhtray')};};
window.__bakeSet=o=>{Object.assign(bhHere(),o);vgSave();return window.__bake();};
window.__bakeSpot=()=>window.__garden(BH.x+8,BH.y-12);
