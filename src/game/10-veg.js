/* ================= the vegetable patch (Sisi, 6 Dec 2026) =================
   Six plots in one raised wooden bed in the lower garden, left of the path, a little carrot sign on a stake beside it
   (Sisi, 6 Dec 2026: first a white fence from her picture, then "no fence, further from the pond"), each plot full of
   its crop, two rows of it. Tap an empty plot: pick a seed (it costs a few coins) and it
   grows in real time, from a minute for a radish to hours for a pumpkin (stepped like Sunflower Land, Sisi's wish).
   Tap it when it's ripe: it goes into your vegetable crate next to the patch. Visitors see your patch, but only you plant
   and harvest. Step 2 sells the crate's vegetables at a market stall, step 3 cooks them in the kitchen.
   Saved in your own row gardens/<uid>/x/veg (plots and crate, counts only), public like the forest bag, so a visitor's
   game can draw your patch. In the portal build it stays in the browser. */
// sell: what one fetches at the market (Sisi, 8 Dec 2026: "does the waiting make sense?"). Like Hay Day: the quick ones
// pay a little while you play, the long ones pay most per visit (a pumpkin overnight more than doubles its seed).
const VEG=[
  {k:'radish',n:'Radish',seed:2,ms:60e3,sell:3},
  {k:'lettuce',n:'Lettuce',seed:3,ms:3*60e3,sell:5},
  {k:'potato',n:'Potato',seed:4,ms:5*60e3,sell:7},
  {k:'tomato',n:'Tomato',seed:6,ms:30*60e3,sell:11},
  {k:'carrot',n:'Carrot',seed:8,ms:3600e3,sell:15},
  {k:'cabbage',n:'Cabbage',seed:12,ms:2*3600e3,sell:24},
  {k:'straw',n:'Strawberry',seed:15,ms:3*3600e3,sell:30},
  {k:'beet',n:'Beetroot',seed:18,ms:4*3600e3,sell:36},
  {k:'pumpkin',n:'Pumpkin',seed:30,ms:8*3600e3,sell:64},
  {k:'berry',n:'Berries',bush:true,sell:4},   // from the berry bush, every day: not sown
];
const VSEEDS=VEG.filter(v=>!v.bush);
const vegBy=k=>VEG.find(v=>v.k===k);
// the ripe vegetables, drawn by Bob: each row from the top, anchored at the middle of its bottom row
// Bob, 6 Dec 2026 (Sisi: "sharper, not so pixelated"): bigger plants with an ink outline, two per plot (one big cabbage
// or pumpkin), the same pixel size as everything else in the game
const VEG_K='#2a2430',VEG_LEAF={g:'#8fd17c',G:'#4f9e43',D:'#2f6f2c',k:VEG_K};
const VEG_ART={
  radish:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGgGk..','...kGk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,R:'#ff9aa8',r:'#e8506c'}],
  lettuce:[['..kkkkk..','.kLlLlLk.','kLlgLglLk','klgGlGglk','kLgGGGgLk','.klgGglk.','..kkkkk..'],{k:VEG_K,L:'#eaf8c4',l:'#c3e88a',g:'#9ad06a',G:'#5aa03a'}],
  potato:[['...k.k...','..kwkgk..','.kgGgGgk.','kgGgDgGgk','kGgGgGgDk','.kGDGDGk.','.kbbkbbk.','kbLbkbLbk','.kkk.kkk.'],{...VEG_LEAF,w:'#fffdf7',b:'#c99b5c',L:'#e8c792'}],
  tomato:[['..kkskk..','.kgGsGgk.','kRrkskgGk','krrkskGgk','.kkGskRrk','.kgGskrrk','..kgskkk.','..kGsgk..','...ksk...'],{...VEG_LEAF,s:'#a8744a',R:'#ff8a6a',r:'#e0402e'}],
  carrot:[['..k.k.k..','.kgkgkgk.','.kgGgGgk.','..kGgGk..','.kgGDGgk.','..kkDkk..','..kOOok..','.kOooodk.','.koooodk.','..kkkkk..'],{...VEG_LEAF,O:'#ffc06a',o:'#f39a1e',d:'#c8700e'}],
  cabbage:[['...kkkkkkk...','..kLLlgglgk..','.kLlgGGGgGGk.','kLlgGgggGgGDk','klgGgGgGgGGDk','klgGgGGGgGGDk','kLlgGgggGgGDk','.klggGGGgGDk.','..kDDDDDDDk..','...kkkkkkk...'],{k:VEG_K,L:'#dff2cf',l:'#b8e0a8',g:'#8fd17c',G:'#4f9e43',D:'#3d7a34'}],
  straw:[['.k.k.k.','kgkgkgk','kgGgGgk','.kGDGk.','kkGGGkk','kRrrrrk','kryrrrk','krrryrk','.kryrk.','..krk..','...k...'],{...VEG_LEAF,R:'#ff8a8a',r:'#e0402e',y:'#ffe08a'}],   // a leaf clump over one fat berry with seeds (Vera)
  beet:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGsGk..','...ksk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,s:'#c04a6e',R:'#c04a6e',r:'#8e2f4f'}],
  berry:[['...kk....','..kgGk...','.kGgk.kk.','..kkkkrrk','.krrkrRrk','krRrkrrrk','krrrkkkk.','.krrrRrk.','..krrrrk.','...kkkk..'],{...VEG_LEAF,R:'#ff8a8a',r:'#d9483b'}],   // a handful of red berries with a leaf
  pumpkin:[['......kk.....','.....kGk.....','..kkkkGkkkk..','.kyoOooOooOk.','kyoOoooOoooOk','koOoooOoooOok','koOoooOoooODk','koOoooOooODDk','.koOooOooDDk.','..kkkkkkkkk..'],{k:VEG_K,G:'#4f9e43',o:'#f39a1e',O:'#d9780e',y:'#ffc766',D:'#a8560a'}],
};
function vegArt(put,k,bx,by){const a=VEG_ART[k];if(!a)return;const [rows,pal]=a,h=rows.length,w=rows[0].length;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])put(bx-Math.floor(w/2)+x,by-h+1+y,pal[ch]);}));}
// a small picture of a vegetable for the cards: at the panel's pixel size (3 screen px per pixel, like Ida's panel)
function vegIcon(k,cut){const a=VEG_ART[k],c=document.createElement('canvas');c.width=15;c.height=14;const x=c.getContext('2d');
  vegArt((px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1);},k,7,13);c.style.width='45px';c.style.height='42px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}

// the patch: a raised bed with a wooden rim (no fence, Sisi), two rows of three plots, a carrot sign on a stake at its
// left, the crate on the right (above the grill); a way stays open between the bed and the grill
const VPLOTS=[[26,468],[48,468],[70,468],[26,480],[48,480],[70,480]],VPATCH={x0:14,y0:460,x1:84,y1:491},VCRATE={x:98,y:474},VSIGN={x:5,y:494};   // grass shows between the sign and the bed (Vera)
// where the copies of a crop stand in its plot (dx, dy of their feet): small crops two rows of three, big ones three
const VLAY={big:[[0,4]],two:[[-5,4],[5,4]]};
const vgLay=k=>VLAY[k==='cabbage'||k==='pumpkin'?'big':'two'];
const vgNow=()=>Date.now()+(window.__vgSkip||0);   // the tests can move the clock on
function vgClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
  const p=VPLOTS.map((_,i)=>{const q=Array.isArray(o.p)?o.p[i]:null;return q&&vegBy(q.c)&&!vegBy(q.c).bush&&Number.isFinite(+q.t)?Object.assign({c:q.c,t:Math.floor(+q.t)},q.f===1?{f:1}:{}):null;});
  const b={};VEG.forEach(v=>{const c=o.b&&typeof o.b==='object'?n(o.b[v.k],9999):0;if(c)b[v.k]=c;});
  return {p,b,v:n(o.v,1e9),d:typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:''};}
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
  const P=VPATCH,x0=P.x0,y0=P.y0,w=P.x1-P.x0,h=P.y1-P.y0;
  R(x0+2,y0+3,w,h,'#5f9a50');   // its shadow on the grass, falling right and down like the crate's
  R(x0,y0,w,h,'#2a2430');R(x0+1,y0+1,w-2,h-6,'#6a3f27');   // the rim: dark outline, soil inside
  R(x0+1,y0+1,w-2,2,'#b07a4a');R(x0+1,y0+1,w-2,1,'#c99a6a');R(x0+1,y0+1,2,h-6,'#a8744a');R(x0+w-3,y0+1,2,h-6,'#8f5f38');   // the back and side planks, lit from above
  R(x0+1,y0+h-5,w-2,4,'#8f5f38');R(x0+1,y0+h-5,w-2,1,'#b07a4a');R(x0+1,y0+h-2,w-2,1,'#6a3f27');for(let x=x0+12;x<x0+w-4;x+=18)R(x,y0+h-4,1,3,'#6a3f27');   // the front plank
  VPLOTS.forEach(([cx,cy])=>{const a=cx-10,b=cy-5;R(a,b,21,11,'#8f5a38');R(a,b,21,1,'#a8714a');R(a,cy+4,21,1,'#76482d');});   // tilled, a furrow where the plants stand
  if(winterOn()){vgSnow(x0+1,y0+1,w-2,true);vgSnow(x0+1,y0+h-5,w-2);}
}
// snow lying on a plank: uneven lumps with gaps where the wood shows, a pale blue-grey row under them (Vera)
function vgSnow(x,y,w,flat){for(let i=0;i<w;i++){const k=(i*7+((i/5)|0)*3)%11;if(k<2)continue;R(x+i,y,1,1,'#ffffff');if(k>8&&!flat)R(x+i,y-1,1,1,'#ffffff');R(x+i,y+1,1,1,'#c9d4e0');}}   // flat: no bumps over an outline
function vgPlant1(k,p,px,py){
  if(p<.15){R(px-2,py,5,1,'#76482d');R(px-1,py-1,3,1,'#b07a50');return;}   // just sown: a little mound, lit on top
  if(p<.5){R(px,py-3,1,3,'#4f9e43');R(px-1,py-4,1,1,'#8fd17c');R(px+1,py-3,1,1,'#8fd17c');return;}   // a sprout
  if(p<1){['..k.k..','.kgkgk.','kgGgGgk','.kGgGk.','..kGk..'].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')R(px-3+x,py-4+y,1,1,VEG_LEAF[ch]);}));return;}   // a leafy little plant
  vegArt((x,y,c)=>R(x,y,1,1,c),k,px,py);}   // ripe
function drawVegCrop(i,q,t){
  const [cx,cy]=VPLOTS[i],p=vgProg(q);
  vgLay(q.c).forEach(([dx,dy])=>vgPlant1(q.c,p,cx+dx,cy+dy));
  const tx=cx+8;
  if(p>=1&&!visiting&&Math.floor(t*1.5+i)%4===0){R(tx,cy-4,1,1,'#fff6c8');R(tx-1,cy-3,3,1,'#fff6c8');R(tx,cy-2,1,1,'#fff6c8');}   // a little twinkle inside the plot: ready
}
// the sign: a little board on a stake with a carrot painted on it, stuck in the grass beside the bed
function drawVegSign(){const {x,y}=VSIGN;R(x-1,y,4,1,'#5f9a50');R(x,y-8,2,8,'#2a2430');R(x+1,y-8,1,7,'#a8744a');
  R(x-4,y-17,11,10,'#2a2430');R(x-3,y-16,9,8,'#e9dcc0');R(x-3,y-16,9,1,winterOn()?SNW.hi:'#f6ecd4');R(x+5,y-16,1,8,'#c9b48e');
  R(x+1,y-14,1,1,'#4f9e43');R(x-1,y-15,1,2,'#8fd17c');R(x+2,y-15,1,2,'#8fd17c');R(x,y-13,2,1,'#f39a1e');R(x,y-12,2,1,'#f39a1e');R(x,y-11,1,1,'#f39a1e');}   // a carrot
// a short line above a plot ("Carrot, ready in 40 min"): the same dark name tag as over people, on whole pixels
const vgTag=document.createElement('div');vgTag.className='ptag';vgTag.hidden=true;document.body.appendChild(vgTag);
function vgTagTick(){
  if(!vgLabel||performance.now()>vgLabel.until||scene!=='garden'){vgTag.hidden=true;vgLabel=null;return;}
  const L=vgLabel,[cx,cy]=L.i==='at'?[L.x,L.y]:L.i==='crate'?[VCRATE.x,VCRATE.y-6]:VPLOTS[L.i],w=vgTag.offsetWidth,h=vgTag.offsetHeight;
  vgTag.style.left=Math.round(clamp((VX+cx)*S-w/2,4,innerWidth-w-4))+'px';vgTag.style.top=Math.round(((L.i==='plot'||typeof L.i==='number'?VPATCH.y0-6:cy-18)+OY-camR)*S-h)+'px';
  requestAnimationFrame(vgTagTick);}
function vgSoldOnce(){try{return !!localStorage.getItem('garden-sold-once');}catch(e){return true;}}
function drawVegCrate(t){const x=VCRATE.x,y=VCRATE.y,b=vgHere().b;
  // something to sell in your own crate: a little coin bobs over it (it pays when you tap it)
  if(!visiting&&VEG.some(v=>b[v.k])&&t!==undefined){const cy=y-17-(Math.floor(t*2.2)%2);R(x-2,cy,4,4,'#2a2430');R(x-1,cy-1,2,6,'#2a2430');R(x-1,cy,2,4,'#f2c94c');R(x-1,cy,1,1,'#fff3b0');}
  R(x-6,y-1,13,2,'#5f9a50');   // shadow
  // what's inside sits in the top of the crate: up to three, the ones you have most of
  VEG.filter(v=>b[v.k]).sort((a,c)=>b[c.k]-b[a.k]).slice(0,3).forEach((v,i)=>{const col=VEG_ART[v.k][1],body=col.o||col.r||col.l||col.b,cx=x-4+i*3;
    R(cx,y-10,3,2,body);R(cx,y-10,1,1,mix(body,'#ffffff',.35));R(cx+1,y-11,1,1,col.G||col.g);});
  R(x-6,y-8,12,8,'#8f5a38');R(x-6,y-8,12,1,'#a8714a');if(winterOn())vgSnow(x-6,y-8,12,true);R(x-6,y-4,12,1,'#6a3f27');R(x-6,y-8,1,8,'#6a3f27');R(x+5,y-8,1,8,'#6a3f27');
}
function vegItems(t){const here=vgHere(),P=VPATCH,L=[{y:VCRATE.y,d:()=>drawVegCrate(t)},{y:VSIGN.y,d:drawVegSign},{y:VBUSH.y,d:()=>drawVegBush(t)}];
  here.p.forEach((q,i)=>{if(q)L.push({y:VPLOTS[i][1]+6,d:()=>drawVegCrop(i,q,t)});});return L;}

/* ---- tapping ---- */
// the whole patch is tappable: each plot owns its cell, and the top row also the space where its crops stand up
const vgPlotAt=(x,y)=>{if(x<VPATCH.x0-1||x>VPATCH.x1+1||y<VPATCH.y0-10||y>VPATCH.y1+2)return -1;
  return clamp(Math.round((x-VPLOTS[0][0])/22),0,2)+(y<474?0:3);};
// the bed, the crate and the sign stand in the way (you plant from the front)
const vegBlocked=(x,y)=>(Math.abs(x-VBUSH.x)<6&&Math.abs(y-VBUSH.y+1)<3)||(Math.abs(x-VCRATE.x)<7&&Math.abs(y-VCRATE.y+1)<2)||(x>VPATCH.x0-1&&x<VPATCH.x1+1&&y>VPATCH.y0-1&&y<VPATCH.y1+1)||(Math.abs(x-VSIGN.x-.5)<2&&Math.abs(y-VSIGN.y)<2);
const vgCrateAt=(x,y)=>Math.abs(x-VCRATE.x)<8&&y>VCRATE.y-13&&y<VCRATE.y+3;
function vgSayAt(x,y,text){const was=vgLabel;vgLabel={i:'at',x,y,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}   // the same tag anywhere in the garden
function vgSay(i,text){const was=vgLabel;vgLabel={i,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}
function vegTap(x,y){
  if(scene!=='garden')return false;
  if(vgCrateAt(x,y)){gGo(VCRATE.x+9,VCRATE.y+1,()=>{av.back=false;openVegCrate();});return true;}
  if(vgBushAt(x,y)){if(visiting){vgSayAt(VBUSH.x,VBUSH.y,vgBushRipe()?'Ripe berries':'Picked today');return true;}gGo(VBUSH.x,VBUSH.y+5,()=>{av.back=true;vgPickBush();});return true;}
  const i=vgPlotAt(x,y);if(i<0)return false;
  const q=vgHere().p[i],[cx,cy]=VPLOTS[i];
  if(visiting){vgSay(i,q?vegBy(q.c).n+(vgProg(q)>=1?', ripe':', ready in '+vgLeft(q)):'An empty plot');return true;}   // visitors only look
  gGo(cx,VPATCH.y1+5,()=>{av.back=true;   // on the grass at the open front of the bed, below the plot's column
    const m=vgMine(),q2=m.p[i];
    if(!q2){openVegSeeds(i);return;}
    if(vgProg(q2)<1){openVegPlot(i);return;}
    vgHarvest(i);});
  return true;}
function vgHarvest(i){const m=vgMine(),q=m.p[i];if(!q||vgProg(q)<1)return;
  m.b[q.c]=(m.b[q.c]||0)+1;m.p[i]=null;vgSave();
  const [cx,cy]=VPLOTS[i];for(let k=0;k<5;k++)spawn({kind:'spark',x:cx+(Math.random()*20-10),y:cy-4-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  // a run of harvests climbs (Sisi, 9 Dec 2026: a happy sound); a tiny buzz on phones that have one
  const now=Date.now();vgRun=now-vgRunT<4000?Math.min(6,vgRun+1):0;vgRunT=now;
  for(let k=0;k<4+vgRun;k++)spawn({kind:'spark',x:cx+(Math.random()*16-8),y:cy-6-Math.random()*4,vy:-18-Math.random()*10,life:.5+Math.random()*.3});
  // until you have sold once, the line says where the money is (Sisi, 10 Dec 2026: André didn't know what to do with his pumpkins)
  vgSay(i,'+1 '+vegBy(q.c).n+(vgSoldOnce()||frOn()?'':'. Sell it at the crate'));try{Sfx.harvest(vgRun);}catch(e){}try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}}
let vgRun=0,vgRunT=0;
function vgPlant(i,k){const v=vegBy(k),w=wallet(),m=vgMine(),fr=frFreeSeed(k),lw=!fr&&lwSeedFree(),cost=fr||lw?0:v.seed;if(!v||m.p[i]||w.n<cost)return false;
  if(lw)lwTakeSeed();w.n-=cost;saveWallet();m.p[i]={c:k,t:vgNow()};vgSave();const [cx,cy]=VPLOTS[i];for(let n=0;n<6;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}vgSay(i,v.n+', ready in '+vgTime(v.ms));return true;}

/* ---- the berry bush (Sisi, 8 Dec 2026: "daily crops"): it ripens every day by itself; tap it once a day for a handful of
   berries. The day you picked is kept in your veg row (d). ---- */
const VBUSH={x:34,y:444};
const vgToday=()=>{const d=new Date(vgNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const vgBushRipe=()=>vgHere().d!==vgToday();
const vgBushAt=(x,y)=>Math.abs(x-VBUSH.x)<10&&y>VBUSH.y-16&&y<VBUSH.y+3;
function drawVegBush(t){const {x,y}=VBUSH,ripe=vgBushRipe(),sn=winterOn();
  X.globalAlpha=.28;ell(x+1,y,9,2,'#2f5a2a');X.globalAlpha=1;
  const A=['....kkkkk.....','..kkgGgGgkk...','.kgGgGGgGgGk..','kgGgGGDgGGgGk.','kGgGDGgGGDgGk.','kgGGgGGgGgGDk.','.kGgDGgGGDGk..','..kkDDkDDkk...','....k..k......'];
  A.forEach((r,j)=>[...r].forEach((c,i)=>{const col=c==='k'?VEG_K:c==='g'?'#8fd17c':c==='G'?'#4f9e43':c==='D'?'#2f6f2c':null;if(col)R(x-6+i,y-9+j,1,1,col);}));
  if(sn){R(x-3,y-9,6,1,'#ffffff');R(x-5,y-8,3,1,'#ffffff');R(x+2,y-8,3,1,'#e8f0f6');}
  if(ripe)[[-3,-6],[1,-7],[4,-5],[-1,-4],[2,-3],[-4,-3],[5,-2]].forEach(([a,b],i)=>{R(x+a,y+b,2,2,i%3===2?'#5a3a9a':'#d9483b');R(x+a,y+b,1,1,i%3===2?'#8a6ad0':'#ff8a8a');});
  if(ripe&&!visiting&&Math.floor(t*1.5)%4===0){R(x+7,y-10,1,1,'#fff6c8');R(x+6,y-9,3,1,'#fff6c8');R(x+7,y-8,1,1,'#fff6c8');}}
function vgPickBush(){const m=vgMine();if(m.d===vgToday()){vgSayAt(VBUSH.x,VBUSH.y,'Fresh berries tomorrow');return;}
  m.d=vgToday();m.b.berry=(m.b.berry||0)+3;vgSave();
  for(let k=0;k<5;k++)spawn({kind:'spark',x:VBUSH.x+(Math.random()*14-7),y:VBUSH.y-8-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  try{Sfx.plop();}catch(e){}vgSayAt(VBUSH.x,VBUSH.y,'+3 Berries');}
/* ---- fertilizer (Sisi, 8 Dec 2026: "with fertilizer, for extra coins, plants should grow faster"): once per crop, for about
   a third of its seed price, the time it still needs is halved ---- */
const vgFertCost=v=>Math.max(1,Math.ceil(v.seed/3));
function vgFertilize(i){const m=vgMine(),q=m.p[i];if(!q||q.f||vgProg(q)>=1)return false;const v=vegBy(q.c),c=vgFertCost(v),w=wallet();if(w.n<c)return false;
  const left=q.t+v.ms-vgNow();w.n-=c;saveWallet();q.t=Math.floor(q.t-left/2);q.f=1;vgSave();
  const [cx,cy]=VPLOTS[i];for(let n=0;n<8;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*4-2),vy:-6,life:.5});try{Sfx.grow();}catch(e){}
  vgSay(i,v.n+', ready in '+vgLeft(q));return true;}
/* ---- selling from the crate: today's price of each kind comes from the date (the same for everyone), and every one of a
   kind you sell today fetches a little less (the market fills up), down to half. What you sold today stays in this browser. ---- */
function vgDayF(k){let h=0;const s=vgToday()+k;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return .85+(h%31)/100;}   // .85 to 1.15
function vgSold(){let o=null;try{o=JSON.parse(localStorage.getItem('garden-vegsold-'+(myId||'me')));}catch(e){}if(!o||o.d!==vgToday()||typeof o.c!=='object')o={d:vgToday(),c:{}};return o;}
function vgPrice(k,nth){const v=vegBy(k);return Math.max(1,Math.round(v.sell*vgDayF(k)*Math.max(.5,Math.pow(.92,nth))));}
function vgSellAll(k){const m=vgMine(),n=m.b[k]||0;if(!n||visiting)return 0;try{localStorage.setItem('garden-sold-once','1');}catch(e){}const so=vgSold();let sum=0;
  for(let i=0;i<n;i++)sum+=vgPrice(k,(so.c[k]||0)+i);
  so.c[k]=(so.c[k]||0)+n;try{localStorage.setItem('garden-vegsold-'+(myId||'me'),JSON.stringify(so));}catch(e){}
  delete m.b[k];vgSave();earnCoins(sum,undefined,undefined,'veg');return sum;}
/* ---- the cards: pick a seed, look into the crate ---- */
const vgM=document.createElement('div');vgM.className='modal';vgM.id='vegM';
vgM.innerHTML='<div class="panel ipanel vegp"><div class="askt" id="vegT"></div><div class="vegl" id="vegL"></div><p class="vegn" id="vegN"></p><button class="gclose" id="vegX" type="button">Close</button></div>';
document.body.appendChild(vgM);
const vgClose=()=>vgM.classList.remove('show');
vgM.querySelector('#vegX').onclick=vgClose;vgM.addEventListener('click',e=>{if(e.target===vgM)vgClose();});
function openVegSeeds(i){
  const box=vgM.querySelector('#vegL'),coins=wallet().n;vgM.querySelector('#vegT').textContent='Plant a seed';box.textContent='';box.className='vegl seeds';
  VSEEDS.forEach(v=>{const b=document.createElement('button');b.type='button';b.className='vegs';const free=frFreeSeed(v.k)||lwSeedFree();b.disabled=!free&&coins<v.seed;b.dataset.k=v.k;
    b.setAttribute('aria-label',v.n+', '+(free?'free':v.seed+' coins')+', grows in '+vgTime(v.ms));
    const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','',v.n),pgEl('span','','Grows in '+vgTime(v.ms)+', sells for '+v.sell));
    const pr=document.createElement('span');pr.className='vegc';if(free)pr.append(pgEl('span','vn','Free'));else{pr.append(document.createElement('i'),pgEl('span','vn',String(v.seed)));pr.firstChild.className='ci';}
    b.append(vegIcon(v.k),tx,pr);b.onclick=()=>{if(vgPlant(i,v.k))vgClose();};box.appendChild(b);});
  vgM.querySelector('#vegN').textContent=frFreeSeed('radish')?'The first radish is on the house.':lwSeedFree()?'You found a seed in the lawn: one sowing is free.':coins<VEG[0].seed?'You need a few coins for seeds. Shiny coins hide in the grass.':'It keeps growing while you are away.';
  vgM.classList.add('show');}
function openVegCrate(){
  const here=vgHere(),box=vgM.querySelector('#vegL');vgM.querySelector('#vegT').textContent=visiting?'Their vegetables':'Your vegetables';box.textContent='';box.className='vegl crate';
  const have=VEG.filter(v=>here.b[v.k]),so=visiting?null:vgSold();
  have.forEach(v=>{const n=here.b[v.k],tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','',v.n+' ×'+n));
    if(visiting){const d=document.createElement('div');d.className='vegs';d.append(vegIcon(v.k),tx,pgEl('span','vegc',''));box.appendChild(d);return;}
    let sum=0;for(let i=0;i<n;i++)sum+=vgPrice(v.k,(so.c[v.k]||0)+i);
    tx.append(pgEl('span','','Today '+vgPrice(v.k,so.c[v.k]||0)+' each'));
    const b=document.createElement('button');b.type='button';b.className='vegs';b.dataset.k=v.k;b.setAttribute('aria-label','Sell '+n+' '+v.n+' for '+sum+' coins');
    const pr=document.createElement('span');pr.className='vegc';pr.append(pgEl('span','vsell','Sell'),document.createElement('i'),pgEl('span','vn',String(sum)));pr.children[1].className='ci';
    b.append(vegIcon(v.k),tx,pr);b.onclick=()=>{vgSellAll(v.k);openVegCrate();};box.appendChild(b);});
  vgM.querySelector('#vegN').textContent=have.length?(visiting?'What they grew.':'Prices change every day. The more of one kind you sell today, the less it fetches.'):'Nothing in here yet. Plant something in the patch next to it.';
  vgM.classList.add('show');}
// a growing plot of yours: how long still, and the fertilizer
function openVegPlot(i){const m=vgMine(),q=m.p[i];if(!q)return;const v=vegBy(q.c),box=vgM.querySelector('#vegL');
  vgM.querySelector('#vegT').textContent=v.n;box.textContent='';box.className='vegl seeds';
  const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','','Ready in '+vgLeft(q)),pgEl('span','',q.f?'Fertilized: growing twice as fast':'Sells for '+v.sell));
  const d=document.createElement('div');d.className='vegs';d.append(vegIcon(v.k),tx,pgEl('span','vegc',''));box.appendChild(d);
  if(!q.f){const c=vgFertCost(v),b=document.createElement('button');b.type='button';b.className='vegs vfert';b.disabled=wallet().n<c;b.dataset.k='fert';
    const t2=document.createElement('span');t2.className='vegt';t2.append(pgEl('b','','Fertilize'),pgEl('span','','Halves the time it still needs'));
    const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(c)));pr.firstChild.className='ci';
    const ic=document.createElement('canvas');ic.width=15;ic.height=14;const x=ic.getContext('2d');   // a little sack of fertilizer
    ['....kkk....','...kbbbk...','..kkkkkkk..','.kSSSSSSSk.','.kSsSSSsSk.','.kSSgGgSSk.','.kSSGgGSSk.','.kSSSSSSSk.','.kssssssk..','..kkkkkkk..'].forEach((r,yy)=>[...r].forEach((ch,xx)=>{const col={k:VEG_K,b:'#a8744a',S:'#e9dcc0',s:'#c9b48e',g:'#8fd17c',G:'#4f9e43'}[ch];if(col){x.fillStyle=col;x.fillRect(xx+2,yy+3,1,1);}}));
    ic.style.width='45px';ic.style.height='42px';ic.setAttribute('aria-hidden','true');
    b.append(pxCanvas(ic),t2,pr);b.onclick=()=>{if(vgFertilize(i))vgClose();};box.appendChild(b);}
  vgM.querySelector('#vegN').textContent=q.f?'Come back when it is ripe.':wallet().n<vgFertCost(v)?'You need a few more coins for fertilizer.':'It keeps growing while you are away.';
  vgM.classList.add('show');}

// for the automated checks
window.__veg_state=()=>{const m=vgHere();return {bush:m.d,plots:m.p.map(q=>q?{c:q.c,ripe:vgProg(q)>=1,f:!!q.f}:null),crate:Object.assign({},m.b),coins:wallet().n,open:vgM.classList.contains('show')};};
window.__vegSpot=k=>{const [x,y]=k==='crate'?[VCRATE.x,VCRATE.y-4]:k==='bush'?[VBUSH.x,VBUSH.y-4]:VPLOTS[k];return window.__garden(x,y-2);};
window.__vegAv=()=>({x:Math.round(av.x),y:Math.round(av.y),t:av.target?[Math.round(av.target.x),Math.round(av.target.y),!!av.target.onArrive]:null});
