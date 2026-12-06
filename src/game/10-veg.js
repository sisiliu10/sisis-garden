/* ================= the vegetable patch (Sisi, 6 Dec 2026) =================
   Six plots in the lower garden, left of the path, behind a white wooden fence with a carrot sign (Sisi, 6 Dec 2026,
   from her picture: a fenced bed full of carrots), each plot full of its crop, two rows of it. Tap an empty plot: pick a seed (it costs a few coins) and it
   grows in real time, from a minute for a radish to hours for a pumpkin (stepped like Sunflower Land, Sisi's wish).
   Tap it when it's ripe: it goes into your vegetable crate next to the patch. Visitors see your patch, but only you plant
   and harvest. Step 2 sells the crate's vegetables at a market stall, step 3 cooks them in the kitchen.
   Saved in your own row gardens/<uid>/x/veg (plots and crate, counts only), public like the forest bag, so a visitor's
   game can draw your patch. In the portal build it stays in the browser. */
const VEG=[
  {k:'radish',n:'Radish',seed:2,ms:60e3},
  {k:'lettuce',n:'Lettuce',seed:3,ms:3*60e3},
  {k:'potato',n:'Potato',seed:4,ms:5*60e3},
  {k:'tomato',n:'Tomato',seed:6,ms:30*60e3},
  {k:'carrot',n:'Carrot',seed:8,ms:3600e3},
  {k:'cabbage',n:'Cabbage',seed:12,ms:2*3600e3},
  {k:'straw',n:'Strawberry',seed:15,ms:3*3600e3},
  {k:'beet',n:'Beetroot',seed:18,ms:4*3600e3},
  {k:'pumpkin',n:'Pumpkin',seed:30,ms:8*3600e3},
];
const vegBy=k=>VEG.find(v=>v.k===k);
// the ripe vegetables, drawn by Bob: each row from the top, anchored at the middle of its bottom row
const VEG_ART={
  radish:[['..g.g..','.gGgGg.','..gGg..','...G...','..rrr..','.rRrrr.','.rrrrr.','..rrr..'],{g:'#8fd17c',G:'#4f9e43',r:'#e8506c',R:'#ff9aa8'}],
  potato:[['...g.g...','..gGGGg..','...GGG...','....G....','.Lbb.Lbb.','.bEd.bEd.','..dd..dd.'],{g:'#8fd17c',G:'#4f9e43',L:'#e8c792',b:'#c99b5c',d:'#a8744a',E:'#7a4a2c'}],
  carrot:[['.g...g.','..g.g..','.gGgGg.','..gGg..','...G...','..ooo..','..oOo..','...o...'],{g:'#8fd17c',G:'#4f9e43',o:'#f39a1e',O:'#ffd06a'}],
  cabbage:[['..LLlgg..','.LLlggGg.','LllgGggGG','llgggGgGD','lggggGGgD','.ggggggD.','..GGDDD..'],{L:'#dff2cf',l:'#b8e0a8',g:'#8fd17c',G:'#4f9e43',D:'#3d7a34'}],
  beet:[['.g...g.','.gG.Gg.','..gRg..','...R...','..Rrr..','.RRrrr.','.rrrrD.','..rDD..'],{g:'#8fd17c',G:'#4f9e43',r:'#8e2f4f',R:'#c04a6e',D:'#64203a'}],
  lettuce:[['..lLl..','.lLgLl.','lLgLgLl','lggLggl','.lgGgl.','..GGG..'],{L:'#eaf8c4',l:'#c3e88a',g:'#9ad06a',G:'#5aa03a'}],
  tomato:[['...s...','.gGsGg.','gGrsGgg','.gRsrr.','gGgsGRg','.rrsGg.','.Rrsgg.','..GsG..','...s...','...s...'],{s:'#a8744a',g:'#8fd17c',G:'#4f9e43',r:'#e0402e',R:'#ff8a6a'}],
  straw:[['..gGg..','.gGgGg.','gGgGgGg','.Rr.Rr.','.rr.rr.','..r..r.'],{g:'#8fd17c',G:'#4f9e43',r:'#e0402e',R:'#ff8a8a'}],   // low round leaves, big berries hanging below
  pumpkin:[['.....G.....','....GG.....','..yoOooOo..','.yOooOooOo.','yoOooOooOoD','ooOooOooOoD','.oOooOooDD.','..oDDDDDD..'],{G:'#4f9e43',o:'#f39a1e',O:'#c46a0c',y:'#ffc766',D:'#a8560a'}],
};
function vegArt(put,k,bx,by){const a=VEG_ART[k];if(!a)return;const [rows,pal]=a,h=rows.length,w=rows[0].length;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])put(bx-Math.floor(w/2)+x,by-h+1+y,pal[ch]);}));}
// a small picture of a vegetable for the cards: at the panel's pixel size (3 screen px per pixel, like Ida's panel)
function vegIcon(k,cut){const a=VEG_ART[k],c=document.createElement('canvas');c.width=13;c.height=11;const x=c.getContext('2d');
  vegArt((px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1);},k,6,9);c.style.width='39px';c.style.height='33px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}

// the patch: a white fence on three sides (open at the front, where you stand), two rows of three plots, the carrot sign
// hung on the back fence, the crate outside the fence on the right (above the grill)
const VPLOTS=[[20,479],[44,479],[68,479],[20,495],[44,495],[68,495]],VPATCH={x0:6,y0:469,x1:81,y1:503},VCRATE={x:98,y:474};   // a way stays open between the fence and the grill
// where the copies of a crop stand in its plot (dx, dy of their feet): small crops two rows of three, big ones three
const VLAY={big:[[-6,-1],[6,-1],[0,5]],row:[[-7,4],[0,4],[7,4]],small:[[-7,-2],[0,-2],[7,-2],[-7,5],[0,5],[7,5]]};
const vgLay=k=>VLAY[k==='cabbage'||k==='pumpkin'?'big':k==='tomato'?'row':'small'];
const vgNow=()=>Date.now()+(window.__vgSkip||0);   // the tests can move the clock on
function vgClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
  const p=VPLOTS.map((_,i)=>{const q=Array.isArray(o.p)?o.p[i]:null;return q&&vegBy(q.c)&&Number.isFinite(+q.t)?{c:q.c,t:Math.floor(+q.t)}:null;});
  const b={};VEG.forEach(v=>{const c=o.b&&typeof o.b==='object'?n(o.b[v.k],9999):0;if(c)b[v.k]=c;});
  return {p,b,v:n(o.v,1e9)};}
let vgMe=null,vgHost=null,vgHostId='',vgHostAt=0,vgLabel=null;
const vgKey=()=>'garden-veg-'+(myId||'me');
function vgMine(){
  if(!vgMe){try{vgMe=vgClean(JSON.parse(localStorage.getItem(vgKey())));}catch(e){vgMe=vgClean(null);}
    if(window.__veg&&myId)window.__veg.load().then(d=>{if(!d)return;const s=vgClean(d);
      if(s.v>vgMe.v){vgMe=s;try{localStorage.setItem(vgKey(),JSON.stringify(s));}catch(e){}}else if(vgMe.v>s.v)window.__veg.save(vgMe);}).catch(()=>{});}
  return vgMe;}
function vgSave(){const m=vgMine();m.v++;try{localStorage.setItem(vgKey(),JSON.stringify(m));}catch(e){}if(window.__veg&&myId)window.__veg.save(m);}
// whose patch is on screen: yours at home, the host's when visiting (read again every half minute)
function vgHere(){
  if(!visiting)return vgMine();
  const id=String(visiting.id||'');if(!id||!window.__veg)return vgClean(null);
  if(id!==vgHostId||performance.now()-vgHostAt>30000){vgHostAt=performance.now();if(id!==vgHostId){vgHostId=id;vgHost=null;}
    window.__veg.load(id).then(d=>{if(vgHostId===id)vgHost=d?vgClean(d):vgClean(null);}).catch(()=>{});}
  return vgHost||vgClean(null);}
const vgProg=q=>q?clamp((vgNow()-q.t)/vegBy(q.c).ms,0,1):0;
function vgLeft(q){const s=Math.max(0,Math.ceil((q.t+vegBy(q.c).ms-vgNow())/1000));
  if(s<60)return s+' s';const m=Math.ceil(s/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'');}
function vgTime(ms){const m=Math.round(ms/60e3);return m<60?m+' min':Math.round(m/60)+' h';}

/* ---- drawing: the soil lies flat on the grass (drawn under everything), each plot's crop stands up and is sorted by depth ---- */
function drawVegSoil(){
  const P=VPATCH,x0=P.x0+2,y0=P.y0+1,w=P.x1-P.x0-4,h=P.y1-P.y0-1;
  R(x0-1,y0+2,w+2,h,'#5f9a50');   // its shadow on the grass
  R(x0,y0,w,h,'#6a3f27');R(x0+1,y0+h,w-2,1,'#6a3f27');
  [[8,0],[28,1],[52,0],[64,1]].forEach(([dx,k])=>{R(x0+dx,y0+h+1,5+k*2,1,'#7a4a2f');});   // a little soil spills onto the grass at the front
  VPLOTS.forEach(([cx,cy])=>{const a=cx-11,b=cy-6;R(a,b,22,13,'#8f5a38');R(a,b,22,1,'#a8714a');R(a,cy-2,22,1,'#76482d');R(a,cy+5,22,1,'#76482d');});   // tilled, a furrow under each row
  if(winterOn())VPLOTS.forEach(([cx,cy])=>{R(cx-11,cy-6,22,1,SNW.b);});
}
function vgPlant1(k,p,px,py){
  if(p<.15){R(px-2,py,5,1,'#76482d');R(px-1,py-1,3,1,'#b07a50');return;}   // just sown: a little mound, lit on top
  if(p<.5){R(px,py-3,1,3,'#4f9e43');R(px-1,py-4,1,1,'#8fd17c');R(px+1,py-3,1,1,'#8fd17c');return;}   // a sprout
  if(p<1){['.g.g.','gGgGg','.GgG.','..G..'].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')R(px-2+x,py-4+y,1,1,ch==='g'?'#8fd17c':'#4f9e43');}));return;}   // a leafy little plant
  vegArt((x,y,c)=>R(x,y,1,1,c),k,px,py);}   // ripe
function drawVegCrop(i,q,t){
  const [cx,cy]=VPLOTS[i],p=vgProg(q);
  vgLay(q.c).forEach(([dx,dy])=>vgPlant1(q.c,p,cx+dx,cy+dy));
  const tx=i===0?cx-8:cx+9;   // (not over the sign on the fence)
  if(p>=1&&!visiting&&Math.floor(t*1.5+i)%4===0){R(tx,cy-10,1,1,'#fff6c8');R(tx-1,cy-9,3,1,'#fff6c8');R(tx,cy-8,1,1,'#fff6c8');}   // a little twinkle: ready
}
// the fence: white-washed posts with a cut wooden top, two rails between them (Bob, from Sisi's picture)
function vgPost(x,y){const sn=winterOn();
  R(x-2,y,6,1,'#5f9a50');R(x-2,y-11,5,11,'#2a2430');R(x-1,y-10,3,9,'#eeecf3');R(x+1,y-9,1,8,'#c9c4d6');R(x-1,y-10,3,1,sn?SNW.hi:'#d8b878');R(x-1,y-9,2,1,'#b8925a');
  R(x-1,y-5,1,1,'#d4d0de');R(x-1,y-2,3,1,'#b8a890');}
function vgRail(xa,xb,y){[8,4].forEach(hh=>{R(xa,y-hh-1,xb-xa,1,'#2a2430');R(xa,y-hh,xb-xa,2,'#eeecf3');R(xa,y-hh+1,xb-xa,1,'#c9c4d6');R(xa,y-hh+2,xb-xa,1,'#2a2430');});
  if(winterOn())R(xa,y-9,xb-xa,1,SNW.hi);}
function drawVegBack(){const P=VPATCH,xs=[P.x0,P.x0+19,P.x0+38,P.x0+56,P.x1];
  for(let k=0;k<xs.length-1;k++)vgRail(xs[k]+2,xs[k+1]-2,P.y0);xs.forEach(x=>vgPost(x,P.y0));drawVegSign(P.x0+10,P.y0-10);}
function drawVegSide(x){const P=VPATCH,ys=[P.y0,P.y0+17,P.y1];
  R(x-2,P.y0-9,5,P.y1-P.y0-4,'#2a2430');R(x-1,P.y0-9,3,P.y1-P.y0-4,'#eeecf3');R(x+1,P.y0-9,1,P.y1-P.y0-4,'#c9c4d6');   // the rails going back, seen from above
  ys.slice(1).forEach(y=>vgPost(x,y));}
// the sign: a little white board with a carrot painted on it, hung on the back fence (x, y: its top left corner)
function drawVegSign(x,y){R(x+4,y-2,1,2,'#2a2430');R(x+10,y-2,1,2,'#2a2430');R(x+4,y-3,7,1,'#2a2430');   // the string over the rail
  R(x,y,15,12,'#2a2430');R(x+1,y+1,13,10,'#eeecf3');R(x+2,y+2,11,8,'#e9dcc0');R(x+13,y+1,1,10,'#c9c4d6');R(x+1,y+1,13,1,winterOn()?SNW.hi:'#ffffff');
  vegArt((a,b,c)=>R(a,b,1,1,c),'carrot',x+7,y+9);}
// a short line above a plot ("Carrot, ready in 40 min"): the same dark name tag as over people, on whole pixels
const vgTag=document.createElement('div');vgTag.className='ptag';vgTag.hidden=true;document.body.appendChild(vgTag);
function vgTagTick(){
  if(!vgLabel||performance.now()>vgLabel.until||scene!=='garden'){vgTag.hidden=true;vgLabel=null;return;}
  const L=vgLabel,[cx,cy]=L.i==='at'?[L.x,L.y]:L.i==='crate'?[VCRATE.x,VCRATE.y-6]:VPLOTS[L.i],w=vgTag.offsetWidth,h=vgTag.offsetHeight;
  vgTag.style.left=Math.round(clamp((OX+cx)*S-w/2,4,innerWidth-w-4))+'px';vgTag.style.top=Math.round(((L.i==='plot'||typeof L.i==='number'?VPATCH.y0-13:cy-18)+OY-camR)*S-h)+'px';
  requestAnimationFrame(vgTagTick);}
function drawVegCrate(){const x=VCRATE.x,y=VCRATE.y,b=vgHere().b;
  R(x-6,y-1,13,2,'#5f9a50');   // shadow
  // what's inside sits in the top of the crate: up to three, the ones you have most of
  VEG.filter(v=>b[v.k]).sort((a,c)=>b[c.k]-b[a.k]).slice(0,3).forEach((v,i)=>{const col=VEG_ART[v.k][1],body=col.o||col.r||col.l||col.b,cx=x-4+i*3;
    R(cx,y-10,3,2,body);R(cx,y-10,1,1,mix(body,'#ffffff',.35));R(cx+1,y-11,1,1,col.G||col.g);});
  R(x-6,y-8,12,8,'#8f5a38');R(x-6,y-8,12,1,winterOn()?SNW.b:'#a8714a');R(x-6,y-4,12,1,'#6a3f27');R(x-6,y-8,1,8,'#6a3f27');R(x+5,y-8,1,8,'#6a3f27');
}
function vegItems(t){const here=vgHere(),P=VPATCH,L=[{y:VCRATE.y,d:()=>drawVegCrate()},{y:P.y0,d:drawVegBack},{y:P.y1,d:()=>drawVegSide(P.x0)},{y:P.y1,d:()=>drawVegSide(P.x1)}];
  here.p.forEach((q,i)=>{if(q)L.push({y:VPLOTS[i][1]+6,d:()=>drawVegCrop(i,q,t)});});return L;}

/* ---- tapping ---- */
// the whole patch is tappable: each plot owns its cell, and the top row also the space where its crops stand up
const vgPlotAt=(x,y)=>{if(x<VPATCH.x0-1||x>VPATCH.x1+1||y<VPATCH.y0-10||y>VPATCH.y1+2)return -1;
  return clamp(Math.round((x-VPLOTS[0][0])/24),0,2)+(y<487?0:3);};
// the fenced bed and the crate stand in the way (you plant from the open front)
const vegBlocked=(x,y)=>(Math.abs(x-VCRATE.x)<7&&Math.abs(y-VCRATE.y+1)<2)||(x>VPATCH.x0-1&&x<VPATCH.x1+1&&y>VPATCH.y0-2&&y<VPATCH.y1+1);
const vgCrateAt=(x,y)=>Math.abs(x-VCRATE.x)<8&&y>VCRATE.y-13&&y<VCRATE.y+3;
function vgSayAt(x,y,text){const was=vgLabel;vgLabel={i:'at',x,y,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}   // the same tag anywhere in the garden
function vgSay(i,text){const was=vgLabel;vgLabel={i,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}
function vegTap(x,y){
  if(scene!=='garden')return false;
  if(vgCrateAt(x,y)){gGo(VCRATE.x+9,VCRATE.y+1,()=>{av.back=false;openVegCrate();});return true;}
  const i=vgPlotAt(x,y);if(i<0)return false;
  const q=vgHere().p[i],[cx,cy]=VPLOTS[i];
  if(visiting){vgSay(i,q?vegBy(q.c).n+(vgProg(q)>=1?', ripe':', ready in '+vgLeft(q)):'An empty plot');return true;}   // visitors only look
  gGo(cx,VPATCH.y1+5,()=>{av.back=true;   // on the grass at the open front of the bed, below the plot's column
    const m=vgMine(),q2=m.p[i];
    if(!q2){openVegSeeds(i);return;}
    if(vgProg(q2)<1){vgSay(i,vegBy(q2.c).n+', ready in '+vgLeft(q2));return;}
    vgHarvest(i);});
  return true;}
function vgHarvest(i){const m=vgMine(),q=m.p[i];if(!q||vgProg(q)<1)return;
  m.b[q.c]=(m.b[q.c]||0)+1;m.p[i]=null;vgSave();
  const [cx,cy]=VPLOTS[i];for(let k=0;k<5;k++)spawn({kind:'spark',x:cx+(Math.random()*20-10),y:cy-4-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  vgSay(i,'+1 '+vegBy(q.c).n);try{Sfx.plop();}catch(e){}}
function vgPlant(i,k){const v=vegBy(k),w=wallet(),m=vgMine();if(!v||m.p[i]||w.n<v.seed)return false;
  w.n-=v.seed;saveWallet();m.p[i]={c:k,t:vgNow()};vgSave();const [cx,cy]=VPLOTS[i];for(let n=0;n<6;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}vgSay(i,v.n+', ready in '+vgTime(v.ms));return true;}

/* ---- the cards: pick a seed, look into the crate ---- */
const vgM=document.createElement('div');vgM.className='modal';vgM.id='vegM';
vgM.innerHTML='<div class="panel ipanel vegp"><div class="askt" id="vegT"></div><div class="vegl" id="vegL"></div><p class="vegn" id="vegN"></p><button class="gclose" id="vegX" type="button">Close</button></div>';
document.body.appendChild(vgM);
const vgClose=()=>vgM.classList.remove('show');
vgM.querySelector('#vegX').onclick=vgClose;vgM.addEventListener('click',e=>{if(e.target===vgM)vgClose();});
function openVegSeeds(i){
  const box=vgM.querySelector('#vegL'),coins=wallet().n;vgM.querySelector('#vegT').textContent='Plant a seed';box.textContent='';box.className='vegl seeds';
  VEG.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='vegs';b.disabled=coins<v.seed;b.dataset.k=v.k;
    b.setAttribute('aria-label',v.n+', '+v.seed+' coins, grows in '+vgTime(v.ms));
    const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','',v.n),pgEl('span','','Grows in '+vgTime(v.ms)));
    const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(v.seed)));pr.firstChild.className='ci';
    b.append(vegIcon(v.k),tx,pr);b.onclick=()=>{if(vgPlant(i,v.k))vgClose();};box.appendChild(b);});
  vgM.querySelector('#vegN').textContent=coins<VEG[0].seed?'You need a few coins for seeds. Shiny coins hide in the grass.':'It keeps growing while you are away.';
  vgM.classList.add('show');}
function openVegCrate(){
  const here=vgHere(),box=vgM.querySelector('#vegL');vgM.querySelector('#vegT').textContent=visiting?'Their vegetables':'Your vegetables';box.textContent='';box.className='vegl crate';
  const have=VEG.filter(v=>here.b[v.k]);
  have.forEach(v=>{const d=document.createElement('div');d.className='vegs';d.append(vegIcon(v.k),pgEl('span','vegt',''),pgEl('span','vegc n',''));
    d.querySelector('.vegt').appendChild(pgEl('b','',v.n));d.querySelector('.vegc').textContent='×'+here.b[v.k];box.appendChild(d);});
  vgM.querySelector('#vegN').textContent=have.length?'Soon you can sell them at a market stall and cook with them.':'Nothing in here yet. Plant something in the patch next to it.';
  vgM.classList.add('show');}

// for the automated checks
window.__veg_state=()=>{const m=vgHere();return {plots:m.p.map(q=>q?{c:q.c,ripe:vgProg(q)>=1}:null),crate:Object.assign({},m.b),coins:wallet().n,open:vgM.classList.contains('show')};};
window.__vegSpot=k=>{const [x,y]=k==='crate'?[VCRATE.x,VCRATE.y-4]:VPLOTS[k];return window.__garden(x,y-2);};
window.__vegAv=()=>({x:Math.round(av.x),y:Math.round(av.y),t:av.target?[Math.round(av.target.x),Math.round(av.target.y),!!av.target.onArrive]:null});
