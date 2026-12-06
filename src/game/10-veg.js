/* ================= the vegetable patch (Sisi, 6 Dec 2026) =================
   Six little plots in the lower garden, left of the path. Tap an empty plot: pick a seed (it costs a few coins) and it
   grows in real time, from a minute for a radish to hours for a pumpkin (stepped like Sunflower Land, Sisi's wish).
   Tap it when it's ripe: it goes into your vegetable crate next to the patch. Visitors see your patch, but only you plant
   and harvest. Step 2 sells the crate's vegetables at a market stall, step 3 cooks them in the kitchen.
   Saved in your own row gardens/<uid>/x/veg (plots and crate, counts only), public like the forest bag, so a visitor's
   game can draw your patch. In the portal build it stays in the browser. */
const VEG=[
  {k:'radish',n:'Radish',seed:2,ms:60e3},
  {k:'potato',n:'Potato',seed:4,ms:5*60e3},
  {k:'carrot',n:'Carrot',seed:8,ms:3600e3},
  {k:'cabbage',n:'Cabbage',seed:12,ms:2*3600e3},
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
  pumpkin:[['.....G.....','....GG.....','..yoOooOo..','.yOooOooOo.','yoOooOooOoD','ooOooOooOoD','.oOooOooDD.','..oDDDDDD..'],{G:'#4f9e43',o:'#f39a1e',O:'#c46a0c',y:'#ffc766',D:'#a8560a'}],
};
function vegArt(put,k,bx,by){const a=VEG_ART[k];if(!a)return;const [rows,pal]=a,h=rows.length,w=rows[0].length;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])put(bx-Math.floor(w/2)+x,by-h+1+y,pal[ch]);}));}
// a small picture of a vegetable for the cards: at the panel's pixel size (3 screen px per pixel, like Ida's panel)
function vegIcon(k,cut){const a=VEG_ART[k],c=document.createElement('canvas');c.width=13;c.height=11;const x=c.getContext('2d');
  vegArt((px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1);},k,6,9);c.style.width='39px';c.style.height='33px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}

// the patch: two rows of three plots, the crate at its right end
const VPLOTS=[[18,467],[34,467],[50,467],[18,484],[34,484],[50,484]],VPATCH={x0:9,y0:459,x1:59,y1:492},VCRATE={x:71,y:490};   // the crate leaves room to stand at the bed's corner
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
  const P=VPATCH;
  R(P.x0-1,P.y0+2,P.x1-P.x0+2,P.y1-P.y0,'#5f9a50');   // its shadow on the grass
  R(P.x0,P.y0,P.x1-P.x0,P.y1-P.y0,'#6a3f27');R(P.x0+1,P.y0+1,P.x1-P.x0-2,1,'#a8714a');
  if(winterOn()){R(P.x0,P.y0,P.x1-P.x0,1,SNW.b);R(P.x0+1,P.y0,P.x1-P.x0-2,1,SNW.hi);}   // December: a line of snow on the frame, like on the hedges
  VPLOTS.forEach(([cx,cy])=>{const x0=cx-7,y0=cy-6;R(x0,y0,14,11,'#8f5a38');R(x0,y0+3,14,1,'#76482d');R(x0,y0+7,14,1,'#76482d');});
}
function drawVegCrop(i,q,t){
  const [cx,cy]=VPLOTS[i],p=vgProg(q);
  if(p<.15){R(cx-3,cy,6,1,'#76482d');R(cx-2,cy-1,4,1,'#b07a50');return;}   // just sown: a little mound, lit on top
  if(p<.5){R(cx,cy-3,1,3,'#4f9e43');R(cx-1,cy-4,1,1,'#8fd17c');R(cx+1,cy-3,1,1,'#8fd17c');return;}   // a sprout
  if(p<1){['.g.g.','gGgGg','.GgG.','..G..'].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')R(cx-2+x,cy-4+y,1,1,ch==='g'?'#8fd17c':'#4f9e43');}));return;}   // a leafy little plant
  vegArt((x,y,c)=>R(x,y,1,1,c),q.c,cx,cy+1);   // ripe
  if(!visiting&&Math.floor(t*1.5+i)%4===0){R(cx+4,cy-8,1,1,'#fff6c8');R(cx+3,cy-7,3,1,'#fff6c8');R(cx+4,cy-6,1,1,'#fff6c8');}   // a little twinkle: ready
}
// a short line above a plot ("Carrot, ready in 40 min"): the same dark name tag as over people, on whole pixels
const vgTag=document.createElement('div');vgTag.className='ptag';vgTag.hidden=true;document.body.appendChild(vgTag);
function vgTagTick(){
  if(!vgLabel||performance.now()>vgLabel.until||scene!=='garden'){vgTag.hidden=true;vgLabel=null;return;}
  const L=vgLabel,[cx,cy]=L.i==='at'?[L.x,L.y]:L.i==='crate'?[VCRATE.x,VCRATE.y-6]:VPLOTS[L.i],w=vgTag.offsetWidth,h=vgTag.offsetHeight;
  vgTag.style.left=Math.round(clamp((OX+cx)*S-w/2,4,innerWidth-w-4))+'px';vgTag.style.top=Math.round(((L.i==='plot'||typeof L.i==='number'?VPATCH.y0-9:cy-18)+OY-camR)*S-h)+'px';
  requestAnimationFrame(vgTagTick);}
function drawVegCrate(){const x=VCRATE.x,y=VCRATE.y,b=vgHere().b;
  R(x-6,y-1,13,2,'#5f9a50');   // shadow
  // what's inside sits in the top of the crate: up to three, the ones you have most of
  VEG.filter(v=>b[v.k]).sort((a,c)=>b[c.k]-b[a.k]).slice(0,3).forEach((v,i)=>{const col=VEG_ART[v.k][1],body=col.o||col.r||col.l||col.b,cx=x-4+i*3;
    R(cx,y-10,3,2,body);R(cx,y-10,1,1,mix(body,'#ffffff',.35));R(cx+1,y-11,1,1,col.G||col.g);});
  R(x-6,y-8,12,8,'#8f5a38');R(x-6,y-8,12,1,winterOn()?SNW.b:'#a8714a');R(x-6,y-4,12,1,'#6a3f27');R(x-6,y-8,1,8,'#6a3f27');R(x+5,y-8,1,8,'#6a3f27');
}
function vegItems(t){const here=vgHere(),L=[{y:VCRATE.y,d:()=>drawVegCrate()}];
  here.p.forEach((q,i)=>{if(q)L.push({y:VPLOTS[i][1]+4,d:()=>drawVegCrop(i,q,t)});});return L;}

/* ---- tapping ---- */
// the whole patch is tappable: each plot owns its cell, and the top row also the space where its crops stand up
const vgPlotAt=(x,y)=>{if(x<VPATCH.x0-1||x>VPATCH.x1+1||y<VPATCH.y0-8||y>VPATCH.y1+2)return -1;
  return clamp(Math.round((x-VPLOTS[0][0])/16),0,2)+(y<476?0:3);};
const vegBlocked=(x,y)=>Math.abs(x-VCRATE.x)<7&&Math.abs(y-VCRATE.y+1)<2;   // the crate stands in the way
const vgCrateAt=(x,y)=>Math.abs(x-VCRATE.x)<8&&y>VCRATE.y-13&&y<VCRATE.y+3;
function vgSayAt(x,y,text){const was=vgLabel;vgLabel={i:'at',x,y,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}   // the same tag anywhere in the garden
function vgSay(i,text){const was=vgLabel;vgLabel={i,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}
function vegTap(x,y){
  if(scene!=='garden')return false;
  if(vgCrateAt(x,y)){gGo(VCRATE.x+9,VCRATE.y+1,()=>{av.back=false;openVegCrate();});return true;}
  const i=vgPlotAt(x,y);if(i<0)return false;
  const q=vgHere().p[i],[cx,cy]=VPLOTS[i];
  if(visiting){vgSay(i,q?vegBy(q.c).n+(vgProg(q)>=1?', ripe':', ready in '+vgLeft(q)):'An empty plot');return true;}   // visitors only look
  gGo(cx+(i%3===2?-10:10),VPATCH.y1+5,()=>{av.back=true;   // on the grass in front of the bed, beside the plot's column (away from the crate), never on a plot
    const m=vgMine(),q2=m.p[i];
    if(!q2){openVegSeeds(i);return;}
    if(vgProg(q2)<1){vgSay(i,vegBy(q2.c).n+', ready in '+vgLeft(q2));return;}
    vgHarvest(i);});
  return true;}
function vgHarvest(i){const m=vgMine(),q=m.p[i];if(!q||vgProg(q)<1)return;
  m.b[q.c]=(m.b[q.c]||0)+1;m.p[i]=null;vgSave();
  const [cx,cy]=VPLOTS[i];for(let k=0;k<5;k++)spawn({kind:'spark',x:cx+(Math.random()*10-5),y:cy-4-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  vgSay(i,'+1 '+vegBy(q.c).n);try{Sfx.plop();}catch(e){}}
function vgPlant(i,k){const v=vegBy(k),w=wallet(),m=vgMine();if(!v||m.p[i]||w.n<v.seed)return false;
  w.n-=v.seed;saveWallet();m.p[i]={c:k,t:vgNow()};vgSave();const [cx,cy]=VPLOTS[i];for(let n=0;n<6;n++)spawn({kind:'puff',x:cx+(Math.random()*10-5),y:cy+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}vgSay(i,v.n+', ready in '+vgTime(v.ms));return true;}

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
