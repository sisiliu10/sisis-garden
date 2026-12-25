/* ================= coins + shop ================= */
// coins come from: shiny coins in the grass, watering a project (once a day each), fish, and mini game wins.
// they buy decorations for the garden and cottage, hats for the wardrobe, and bait for the pond.
const SHOP=[
  {id:'bench',n:'Bench by the pond',p:60,g:'Garden',max:3},
  {id:'lant',n:'Lanterns along the path',p:90,g:'Garden'},
  {id:'arch',n:'Rose arch at the gate',p:120,g:'Garden'},
  {id:'bird',n:'Birdhouse',p:55,g:'Garden',max:3},
  {id:'flam',n:'Flamingo in the pond',p:70,g:'Garden',max:3},
  {id:'gnome',n:'Garden gnome',p:40,g:'Garden',max:3},
  {id:'tramp',n:'Trampoline',p:180,g:'Garden'},
  {id:'fire',n:'Campfire',p:240,g:'Garden'},
  {id:'gun',n:'Bubble blaster',p:600,g:'Garden'},
  {id:'ham',n:'Hammock',p:200,g:'Garden'},
  {id:'scope',n:'Telescope',p:300,g:'Garden'},
  {id:'ice',n:'Ice cream cart',p:350,g:'Garden'},
  {id:'tree',n:'Treehouse',p:5000,g:'Garden'},   // the second dream buy
  {id:'car',n:'Sports car',p:7500,g:'Garden'},   // the dream buy: priced so it takes a long while (Sisi)
  {id:'poster',n:'Poster',p:30,g:'Cottage'},
  {id:'lamp',n:'Floor lamp',p:45,g:'Cottage'},
  {id:'rug',n:'Mint green rug',p:40,g:'Cottage'},
  {id:'sofa',n:'Sofa',p:120,g:'Cottage'},          /* Sisi, 15 Dec 2026: new furniture for the cottage */
  {id:'ctab',n:'Coffee table',p:60,g:'Cottage'},
  {id:'pshelf',n:'Plant shelf',p:80,g:'Cottage'},
  {id:'bow',n:'Bow',p:30,g:'Outfit',acc:1},
  {id:'cap',n:'Cap',p:40,g:'Outfit',acc:1},
  {id:'straw',n:'Straw hat',p:45,g:'Outfit',acc:1},
  {id:'crown',n:'Crown',p:225,g:'Outfit',acc:1},
  {id:'bait',n:'Bait for 5 casts',p:20,g:'Pond',use:1},
  /* Mochi's beds (10-alpaca.js, Sisi 15 Dec 2026): bought here or in the Nap tray, picked in the Nap tray */
  {id:'abpil',n:'Pillow bed',p:80,g:'Alpaca'},
  {id:'abbsk',n:'Basket bed',p:150,g:'Alpaca'},
  {id:'abcld',n:'Cloud bed',p:300,g:'Alpaca'},
  {id:'abroy',n:'Royal bed',p:600,g:'Alpaca'},
  // magic potions (10-potion.js): drunk right away, two minutes each; cheap on purpose, they are for playing with friends
  {id:'potg',n:'Giant potion',p:20,g:'Potions',use:1,pot:'g'},
  {id:'potm',n:'Strong potion',p:15,g:'Potions',use:1,pot:'m'},
  {id:'potf',n:'Lightning potion',p:15,g:'Potions',use:1,pot:'f'},
  {id:'poth',n:'Horse potion',p:25,g:'Potions',use:1,pot:'h'},
  {id:'potw',n:'Wing potion',p:25,g:'Potions',use:1,pot:'w'},
];
const SHOP_ACC=SHOP.filter(s=>s.acc).map(s=>s.id);
// most things exist once; garden decorations that fit in more than one spot can be bought up to three times (Sisi, 2 Dec 2026)
const shopMax=id=>{const s=SHOP.find(x=>x.id===id);return s&&s.max?s.max:1;};
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function cleanWallet(o){
  o=o&&typeof o==='object'?o:{};const n=v=>Number.isFinite(+v)&&+v>0?Math.min(999999,Math.floor(+v)):0;
  return {n:n(o.n),v:n(o.v),own:Array.isArray(o.own)?(c=>o.own.filter(x=>SHOP.some(s=>s.id===x&&!s.use)&&(c[x]=(c[x]||0)+1)<=shopMax(x)))({}).slice(0,60):[],bait:Math.min(99,n(o.bait)),
    day:typeof o.day==='string'?o.day.slice(0,10):'',dg:n(o.dg),dw:Array.isArray(o.dw)?o.dw.filter(x=>typeof x==='string').slice(0,30):[],pl:cleanPl(o.pl,o.ly),ly:2,off:cleanOff(o.off),dug:typeof o.dug==='string'?o.dug.slice(0,10):'',cut:typeof o.cut==='string'?o.cut.slice(0,10):'',hp:cleanHp(o.hp),hb:cleanHb(o.hb),bg:cleanBg(o.bg),vb:cleanVb(o.vb),pa:cleanPa(o.pa),hs:typeof o.hs==='string'&&/^[a-z]{2,8}$/.test(o.hs)?o.hs:'',gt:typeof o.gt==='string'&&/^[a-z]{2,8}$/.test(o.gt)?o.gt:'',gp:typeof o.gp==='string'&&/^([a-z]:[a-z]{0,8},?){0,8}$/.test(o.gp)?o.gp.replace(/,$/,''):'',
    /* this device only (never sent): coins and bait at the last sync with the server, its stamp, unsent changes */
    sy:o.sy===1?1:0,b:n(o.b),bb:n(o.bb),ss:Number.isFinite(+o.ss)&&o.ss!==null?+o.ss:null,dt:o.dt===1?1:0};
}
/* bought things you moved (pl: per item a list of [x,y], one per copy, null = its usual spot) and put away (off: how many
   copies are in the shed). Sisi, 13 Dec 2026: "remove or move what you bought" */
const DECO_MOVE=['bench','bird','flam','gnome','lant'];
function cleanPl(o,ly){const r={};if(!o||typeof o!=='object')return r;DECO_MOVE.forEach(k=>{const a=o[k];if(!Array.isArray(a))return;
  r[k]=a.slice(0,6).map(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v))?[Math.round(clamp(+p[0],-140,380)),Math.round(clamp(layIn(+p[1],ly),150,WORLD_H))]:null);});return r;}
function cleanOff(o){const r={};if(!o||typeof o!=='object')return r;SHOP.filter(s=>s.g==='Garden'||s.g==='Cottage').forEach(s=>{const v=Math.floor(+o[s.id]);if(v>0)r[s.id]=Math.min(3,v);});
  if(Math.floor(+o.line)>0)r.line=1;return r;}   /* the washing line put away (Sisi, 19 Dec 2026) */
let wallets={}, visOwn={}, visWal={};
function walletKey(){return 'garden-coins-'+(myId||'me');}
function wallet(){
  const k=walletKey();if(wallets[k])return wallets[k];
  let w=cleanWallet(null);try{w=cleanWallet(JSON.parse(localStorage.getItem(k)));}catch(e){}
  wallets[k]=w;walSync(w,k);
  return w;
}
/* Coins on more than one device or tab (Sisi, 17 Dec 2026: André sold a lot and had 8 coins). Before, the wallet was
   read from the server once per page load and every save wrote the whole wallet, so an old tab or a second device
   wrote its old coins over the new ones. Now: this device remembers the coins at its last sync (b, bait bb) and the
   server's stamp (ss). It writes only while the server still has that stamp (save_doc_if); if another device saved in
   between, it reads theirs and adds only its own change since then (coins, bait; bought things from both). It checks
   again whenever the game comes back to the front. */
let walBusy={},walAgain={},walReady={};
function walStore(w,k){try{localStorage.setItem(k,JSON.stringify(w));}catch(e){}}
function walMerge(w,s){
  w.n=Math.max(0,s.n+w.n-w.b);w.bait=Math.max(0,Math.min(99,s.bait+w.bait-w.bb));
  const cs={},cm={};s.own.forEach(x=>cs[x]=(cs[x]||0)+1);w.own.forEach(x=>cm[x]=(cm[x]||0)+1);
  Object.keys(cs).forEach(x=>{for(let i=cm[x]||0;i<cs[x];i++)w.own.push(x);});   /* bought on either device */
  w.v=Math.max(w.v,s.v);
}
function walSync(w,k){
  if(!window.__coins||!myId)return;
  window.__coins.load().then(d=>{
    if(wallets[k]!==w)return;
    const sv=d&&Number.isFinite(+d.saved)?+d.saved:null;
    if(d&&!(w.sy&&w.ss===sv)){const s=cleanWallet(d);
      if(w.sy)walMerge(w,s);   /* another device saved since this one last did: keep theirs plus this device's change */
      else if(s.v>=w.v){const keep={};['hp','hb','bg','vb','pa','dug','cut'].forEach(f=>{const v=s[f];if(!v||(Array.isArray(v)?!v.length:typeof v==='object'&&!Object.keys(v).length))keep[f]=w[f];});Object.assign(w,s,keep);   /* paths and moved furniture come from the server too (Sisi, 18 Dec 2026); this device's own only where the server has none */w.dt=0;}   /* first time on this device: the server's wallet */
      else{w.dt=1;w.b=s.n;w.bb=s.bait;}   /* first time, and this device has more (from before the stamps): it goes up */
      w.ss=sv;w.sy=1;if(!w.dt){w.b=w.n;w.bb=w.bait;}if(sv===null)w.dt=1;walStore(w,k);paintCoins();}   /* a wallet without a stamp gets one at once */
    else if(!d){w.sy=1;w.ss=null;if(!w.dt&&(w.n||w.own.length))w.dt=1;}
    walReady[k]=1;if(w.dt||w.n!==w.b||w.bait!==w.bb)walPush(w,k);
  }).catch(()=>{setTimeout(()=>{if(wallets[k]===w)walSync(w,k);},15000);});
}
async function walPush(w,k){
  if(!window.__coins||!myId||!walReady[k])return;
  if(walBusy[k]){walAgain[k]=1;return;}walBusy[k]=1;
  try{for(let i=0;i<4;i++){
    const n=w.n,bait=w.bait,stamp=Math.max(Date.now(),(w.ss||0)+1);w.dt=0;
    let r=window.__coins.saveIf?await window.__coins.saveIf(w,stamp,w.ss):null;
    if(r===null){const d=await window.__coins.load(),sv=d&&Number.isFinite(+d.saved)?+d.saved:null;   /* no database check: look first, then write */
      if(d&&sv!==w.ss){walMerge(w,cleanWallet(d));w.ss=sv;w.dt=1;walStore(w,k);paintCoins();continue;}
      r={ok:await window.__coins.save(Object.assign({},w,{saved:stamp}))};}
    if(r.ok){w.ss=stamp;w.b=n;w.bb=bait;walStore(w,k);break;}
    w.dt=1;if(r.err||r.saved===undefined)break;
    const d=await window.__coins.load();if(!d)break;   /* someone else saved first: take theirs and add this device's change */
    walMerge(w,cleanWallet(d));w.ss=Number.isFinite(+d.saved)?+d.saved:null;walStore(w,k);paintCoins();}
  }catch(e){w.dt=1;}
  walBusy[k]=0;if(walAgain[k]){walAgain[k]=0;walPush(w,k);}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden||!myId)return;const k=walletKey(),w=wallets[k];if(w&&walReady[k]&&!walBusy[k])walSync(w,k);});
function saveWallet(){const w=wallet(),k=walletKey();w.v++;w.dt=1;walStore(w,k);walPush(w,k);paintCoins();}
function dayReset(w){const d=today();if(w.day!==d){w.day=d;w.dg=0;w.dw=[];}}
function owns(id){return wallet().own.includes(id);}
function ownCount(id){return wallet().own.filter(x=>x===id).length;}
// what the garden you are standing in has bought (yours at home, the host's when visiting)
function hereW(){if(!visiting)return wallet();const vid=String(visiting.id||'');
  if(!visOwn[vid]){visOwn[vid]=[];visWal[vid]=cleanWallet(null);if(window.__coins&&/^[\w-]{1,64}$/.test(vid))window.__coins.load(vid).then(d=>{if(d){const c=cleanWallet(d);visOwn[vid]=c.own;visWal[vid]=c;}}).catch(()=>{});}
  return visWal[vid]||cleanWallet(null);}
// what the garden you are standing in has out (yours at home, the host's when visiting): bought, minus what is put away
function hereCount(id){const w=hereW();let n=(visiting?(visOwn[String(visiting.id||'')]||[]):w.own).filter(x=>x===id).length;if(id==='fire'&&!n&&typeof gsty==='function'&&gsty().firepit)n=1;   /* the Fairy Cottage comes with a fire pit to gather round (Sisi, 17 Dec 2026) */
  if(id==='fire'&&gsty().camp)return 1;   /* the safari's camp fire stands in the fountain's place, always out (10-safari.js) */
  return Math.max(0,n-((w.off||{})[id]||0));}
function hereOwns(id){return hereCount(id)>0;}

/* ---------- counter ---------- */
const coinBtn=document.getElementById('coins'),coinNum=document.getElementById('coinN'),coinPop=document.getElementById('coinPop');
let shownCoins=null;
function paintCoins(){const n=wallet().n;if(shownCoins===null)shownCoins=n;coinNum.textContent=n;}
function earnCoins(n,x,y,why){
  n=Math.floor(n||0);if(n<=0)return;
  const w=wallet();w.n+=n;saveWallet();
  try{Sfx.coin(n>=8);}catch(e){}
  coinBtn.classList.remove('bump');void coinBtn.offsetWidth;coinBtn.classList.add('bump');
  if(document.querySelector('.modal.show')||scene!=='garden'||x===undefined){coinPop.textContent='+'+n;coinPop.classList.remove('show');void coinPop.offsetWidth;coinPop.classList.add('show');}
  else for(let i=0;i<Math.min(6,n);i++)spawn({kind:'coin',x:x+(Math.random()*14-7),y:y-Math.random()*4,vy:-22-Math.random()*14,vx:(Math.random()-.5)*16,life:.8+i*.05});
}
coinBtn.onclick=()=>openShop();
{const shopB=document.getElementById('bShop');if(shopB)shopB.onclick=()=>openShop();}

/* ---------- coins in the grass ---------- */
let gcoins=[], gcoinNext=performance.now()+8000;
const GROUND_MAX=25;
function coinSpot(){for(let k=0;k<30;k++){const x=-OX+14+Math.random()*(CW+OX*2-28),y=170+Math.random()*(WORLD_H-190);
  if(!blocked(x,y)&&!isWater(x,y)&&!inPond(x,y,8)&&Math.hypot(x-av.x,y-av.y)>40)return [Math.round(x),Math.round(y)];}return null;}
function coinsUpdate(dt){
  if(scene!=='garden'||!myId)return;
  const now=performance.now(),w=wallet();dayReset(w);
  if(now>gcoinNext){gcoinNext=now+35000+Math.random()*45000;if(gcoins.length<3&&w.dg<GROUND_MAX){const s=coinSpot();if(s)gcoins.push({x:s[0],y:s[1],v:Math.random()<.12?5:1,t:now});}}
  for(let i=gcoins.length-1;i>=0;i--){const c=gcoins[i];if(Math.hypot(av.x-c.x,(av.y-c.y)*1.3)<9){gcoins.splice(i,1);
    const v=Math.min(c.v,GROUND_MAX-w.dg);if(v>0){w.dg+=v;earnCoins(v,c.x,c.y-6,'ground');}}}
}
function drawGroundCoins(t){
  gcoins.forEach((c,i)=>{const ph=Math.floor(t*6+i*2)%6,big=c.v>1,rr=big?4:3,rx=[rr,rr,Math.ceil(rr*.6),1,Math.ceil(rr*.6),rr][ph],x=Math.round(c.x),y=Math.round(c.y-5+Math.sin(t*3+i)*1);
    g.globalAlpha=.3;ell(x,Math.round(c.y),3,1,'#2f5a2a');g.globalAlpha=1;
    // a round coin seen turning: dark rim, gold face, light glint
    ell(x,y,rx,rr,'#a8781c');if(rx>1)ell(x,y,rx-1,rr-1,big?'#ffd76a':'#f2c94c');
    if(rx>=rr){R(x-1,y-rr+2,1,2,'#fff6c8');if(rr>3)R(x+1,y-1,1,2,'#c9962a');}
    if((Math.floor(t*2)+i)%4===0){R(x+rr,y-rr-1,1,3,'#fff8d0');R(x+rr-1,y-rr,3,1,'#fff8d0');}});
}
function coinAt(lx,ly){return gcoins.find(c=>Math.abs(lx-c.x)<8&&Math.abs(ly-c.y)<9);}

/* ---------- earning hooks ---------- */
function coinsForWatering(p){if(!p||visiting||!myId)return;const w=wallet();dayReset(w);if(w.dw.includes(p.id))return;w.dw.push(p.id);const [px,py]=posOf(p);earnCoins(3,px,py-20,'water');}
function coinsForWin(n){earnCoins(n);}

/* ---------- bait: the next casts pull rarer fish ---------- */
function useBait(){const w=wallet();if(w.bait>0){w.bait--;saveWallet();return true;}return false;}

/* ---------- decorations ---------- */
const DECO_AT={bench:[218,582],bird:[12,334],flam:[176,572],gnome:[64,592],arch:[120,410],car:[206,262],tramp:[28,298]};
// where the 1st, 2nd and 3rd copy stand
const DECO_SPOTS={bench:[[218,582],[30,586],[218,556]],bird:[[12,334],[104,594],[232,594]],flam:[[176,572],[66,568],[148,578]],gnome:[[64,592],[8,578],[236,570]]};   // the lower left is the vegetable patch (10-veg.js): never on the bed, the crate or the grill (Sisi, 11 Dec 2026: a gnome hid André's crate)
DECO_SPOTS.lant=[[108,434],[132,434],[108,466],[132,466],[108,498],[132,498]];   /* one purchase, six lamps along the path */
const decoSpots=id=>{const n=id==='lant'?(hereOwns('lant')?6:0):hereCount(id),pl=(hereW().pl||{})[id]||[];return DECO_SPOTS[id].slice(0,n).map((p,i)=>pl[i]||p);};
function decoBlocked(x,y){
  if(scene!=='garden')return false;
  if(decoSpots('bench').some(([bx,by])=>x>bx-12&&x<bx+12&&y>by-4&&y<by+2))return true;
  if(decoSpots('bird').some(([bx,by])=>Math.hypot(x-bx,(y-by)*1.5)<4))return true;
  if(decoSpots('flam').some(([bx,by])=>Math.abs(x-bx)<4&&Math.abs(y-by)<2))return true;
  if(hereOwns('arch')&&Math.abs(Math.abs(x-DECO_AT.arch[0])-19)<3&&y>DECO_AT.arch[1]-3&&y<DECO_AT.arch[1]+2)return true;   // its posts, you walk through the middle
  if(decoSpots('gnome').some(([bx,by])=>Math.hypot(x-bx,(y-by)*1.5)<5))return true;
  if(hereOwns('tramp')&&!tramp&&Math.hypot((x-DECO_AT.tramp[0])/17,(y-(DECO_AT.tramp[1]-3))/5)<1)return true;
  if(hereOwns('car')&&!carBusy&&Math.abs(x-DECO_AT.car[0])<22&&y>DECO_AT.car[1]-6&&y<DECO_AT.car[1]+3)return true;   // parked (not while someone drives it)
  if(hereOwns('gun')&&Math.abs(x-GUN_AT[0])<8&&y>GUN_AT[1]-4&&y<GUN_AT[1]+1)return true;
  if(hereOwns('fire')){if(Math.hypot((x-FIRE.x)/(gsty().camp?15:10),(y-FIRE.y+1)/(gsty().camp?7:4))<1)return true;if(FIRE_SEATS.some(([sx,sy])=>Math.abs(x-sx)<8&&y>sy-5&&y<sy))return true;}
  if(decoSpots('lant').some(([lx,ly])=>Math.abs(x-lx)<3&&Math.abs(y-ly)<3))return true;
  return false;
}
function drawBench(x,y){R(x-10,y-9,20,3,'#a8714a');R(x-10,y-9,20,1,'#c99260');R(x-11,y-5,22,3,'#b07a4a');R(x-11,y-5,22,1,'#d39a5e');R(x-9,y-2,2,3,'#6a4228');R(x+7,y-2,2,3,'#6a4228');R(x-9,y-6,1,1,'#6a4228');R(x+8,y-6,1,1,'#6a4228');R(x-10,y-10,1,4,'#6a4228');R(x+9,y-10,1,4,'#6a4228');}
function drawLantern(x,y,t,night){R(x,y-14,1,14,'#3a3440');R(x-2,y-19,5,5,'#2a2430');R(x-1,y-18,3,3,night?'#ffe27a':'#f2d16b');R(x-1,y-18,1,1,'#fff6c8');R(x-3,y-20,7,1,'#2a2430');R(x-2,y-21,5,1,'#2a2430');R(x,y-22,1,1,'#2a2430');R(x-1,y-1,3,1,'#3a3440');
  if(night){g.globalAlpha=.22+.04*Math.sin(t*3+x);disc(x,y-16,7,'#ffe9a0');g.globalAlpha=1;}}
function drawArch(x,y,front){ // two posts and a round top covered in roses
  const L=x-20,Rr=x+20;
  if(front){for(let a=0;a<=Math.PI;a+=.08){const px=Math.round(x+Math.cos(a)*20),py=Math.round(y-22-Math.sin(a)*12);R(px-1,py-1,3,3,'#3c8a3a');}
    [[.3,'#e8506c'],[.75,'#f4a7c4'],[1.2,'#e8506c'],[1.6,'#ffffff'],[2.0,'#e8506c'],[2.45,'#f4a7c4'],[2.85,'#e8506c']].forEach(([a,c])=>{const px=Math.round(x+Math.cos(a)*20),py=Math.round(y-22-Math.sin(a)*12);R(px-1,py-1,2,2,c);});}
  else{[L,Rr].forEach(px=>{R(px-1,y-23,3,23,'#3c8a3a');[[-6,'#e8506c'],[-13,'#f4a7c4'],[-19,'#e8506c']].forEach(([dy,c])=>R(px-1,y+dy,2,2,c));});}
}
function drawBird(x,y,t){R(x,y-16,2,16,'#7a4a2c');R(x-5,y-25,12,9,'#c0573a');R(x-6,y-26,14,2,'#8a3a28');R(x-4,y-24,10,8,'#e2a35c');disc(x+1,y-20,2,'#3a2418');R(x,y-16,2,1,'#5a3420');
  const hop=Math.floor(t*1.5)%5,bx=x+(hop<3?-3:4),by=y-27-(hop===1||hop===4?1:0);R(bx,by,3,2,'#5a86e8');R(bx+(hop<3?-1:3),by,1,1,'#f2c94c');R(bx+1,by-1,1,1,'#5a86e8');}
function drawFlamingo(x,y,t){if(scene==='garden'&&gsty().city){R(x-5,y-16,11,16,'#071625');R(x-4,y-15,9,10,'#235067');R(x-2,y-13,5,1,'#52f7ff');R(x-2,y-10,5,1,'#52f7ff');R(x+1,y-3,3,1,'#ff4534');return;}if(scene==='garden'&&gsty().id==='gsgoth')return daRaven(x,y,t);if(scene==='garden'&&typeof gsty==='function'&&gsty().neonflam)return gsNeonFlamingo(x,y,t);const b=Math.round(Math.sin(t*1.2)*.5);R(x,y-8,1,8,'#c96f6f');R(x-4,y-14+b,8,5,'#f4a7b9');R(x-3,y-15+b,5,1,'#f4a7b9');R(x+3,y-22+b,1,8,'#f4a7b9');R(x+3,y-24+b,3,2,'#f4a7b9');R(x+5,y-23+b,2,1,'#2a2430');R(x+4,y-24+b,1,1,'#ffffff');R(x-3,y,7,1,'#a8e0da');} /*palette:off*/
// a lime supercar, parked (our own design, no brand, no badge): pointed nose, long low body, raked glass,
// short roof, sloping engine cover, air intake behind the door, five-spoke rims; x,y = nose, ground line
function drawCar(x,y,night){
  const B='#b5e61d',BL='#dcff6e',BM='#a2d014',BD='#86ad10',BK='#5d7a08',O='#2a2430',GL='#26303c',GH='#6d8296',T='#1d1a22',RM='#c9ced6',RD='#7a8290';
  // the roof line from nose (0) to tail (47): low pointed nose, high front fender, raked glass, short roof, long sloping back
  const P=[[0,-4],[2,-6],[4,-8],[7,-9],[9,-10],[16,-10],[18,-11],[20,-12],[22,-13],[24,-14],[29,-14],[31,-13],[33,-12],[36,-11],[43,-11],[45,-10],[47,-9]];
  const top=i=>{for(let k=1;k<P.length;k++){const [a,ya]=P[k-1],[b,yb]=P[k];if(i<=b)return Math.round(ya+(yb-ya)*(i-a)/(b-a));}return P[P.length-1][1];};
  X.globalAlpha=.28;ell(x+24,y+1,25,2,"#1e3a1e");X.globalAlpha=1;
  // outline one pixel around, then the body column by column, lit from above
  for(let i=-1;i<=48;i++){const tp=Math.min(top(Math.max(0,i-1)),top(Math.min(47,i)),top(Math.min(47,i+1)))-1;R(x+i,y+tp,1,-1-tp+(i<0||i>47?-1:0),O);}
  for(let i=0;i<=47;i++){const tp=top(i);R(x+i,y+tp,1,-2-tp,B);R(x+i,y+tp,1,1,BL);R(x+i,y-4,1,2,BD);R(x+i,y-3,1,1,BK);}
  // a crisp shoulder line along the side and a shade under it
  R(x+3,y-8,25,1,BL);R(x+4,y-7,23,1,BM);R(x+34,y-10,9,1,BL);R(x+14,y-3,19,1,O);R(x,y-3,4,1,O);
  // glass: one long teardrop window, light streak
  R(x+24,y-13,6,1,GL);R(x+22,y-12,10,1,GL);R(x+20,y-11,14,1,GL);R(x+25,y-13,2,1,GH);R(x+23,y-12,2,1,GH);
  R(x+19,y-10,16,1,O);R(x+18,y-11,2,1,O);R(x+21,y-9,1,5,BM);   // sill under the glass, mirror
  // side air intake behind the door
  R(x+30,y-8,5,1,O);R(x+29,y-7,6,1,O);R(x+29,y-6,5,1,O);R(x+30,y-5,3,1,O);R(x+29,y-8,1,1,BL);
  // slim headlight on the nose, thin tail light, exhaust
  R(x+1,y-5,2,1,night?'#ffffff':'#fff3c8');R(x+3,y-6,2,1,night?'#ffffff':'#fff3c8');
  R(x+44,y-8,4,1,'#e8443a');R(x+45,y-7,3,1,'#a8302a');R(x+46,y-3,2,1,RD);
  // wheels: dark arch cut into the body, tyre, silver five-spoke rim, hub
  for(const cx of [x+9,x+38]){
    for(let dy=-5;dy<=-1;dy++){const w=Math.round(Math.sqrt(Math.max(0,30-dy*dy)));R(cx-w,y-4+dy,2*w+1,1,T);}
    disc(cx,y-4,4,T);disc(cx,y-4,3,'#3a404c');
    for(let k=0;k<5;k++){const a=-Math.PI/2+k*Math.PI*2/5;for(const r of [1,2,3])R(cx+Math.round(Math.cos(a)*r*.95),y-4+Math.round(Math.sin(a)*r*.95),1,1,r===3?'#8a929e':RM);}
    R(cx,y-4,1,1,'#ffffff');}
  if(night){X.globalAlpha=.16;disc(x-3,y-5,5,"#fff3c8");X.globalAlpha=1;}
}
// a round trampoline, seen a little from above: pink padded rim, black mat, grey legs; the mat dips as someone lands
function drawTramp(x,y,dip){
  const L='#4a4552',Ll='#8f9aa3',P='#e8506c',Pl='#f8a8b8',Pd='#a83450',M='#24202c',Ml='#3a3446';
  X.globalAlpha=.25;ell(x,y,17,2,'#1e3a1e');X.globalAlpha=1;
  for(const lx of [-14,-5,4,13]){R(x+lx,y-8,2,8,L);R(x+lx,y-8,1,8,Ll);}
  ell(x,y-9,16,5,Pd);ell(x,y-10,16,5,P);
  for(let i=-12;i<=12;i++){const w=Math.round(5*Math.sqrt(Math.max(0,1-(i*i)/(16.5*16.5))));R(x+i,y-10-w,1,1,Pl);}
  ell(x,y-10+dip,12,3,M);R(x-6,y-12+dip,6,1,Ml);
  for(const k of [-9,-3,3,9]){const w=Math.round(3*Math.sqrt(Math.max(0,1-(k*k)/(12.5*12.5))));R(x+k,y-10-w-1,1,1,'#ffffff');R(x+k,y-10+w+1,1,1,Pd);}
}
// a garden gnome: tall red hat with a bent tip, white beard, pink nose, blue coat with a belt, boots, a small shovel
function drawGnome(x,y,k){   // k: which copy; the 2nd and 3rd wear other hat colours
  const O='#2a2430',HC=[['#e0393e','#a82632','#f47a72'],['#3f9a5a','#2a7042','#6cc184'],['#f2b43a','#c98a1e','#fbd77a']][k|0]||[],H=HC[0],Hd=HC[1],Hl=HC[2],S='#f4c7a8',Sd='#e0a888',N='#e8848a',B='#f6f4ee',Bd='#c9ccd4',T='#3f78c8',Td='#2c5a9c',Tl='#6a9be0',L='#6a4426',G='#f2c94c',K='#5a3a22',W='#a8743e',M='#9aa4ae';
  X.globalAlpha=.25;ell(x,y,7,1,'#1e3a1e');X.globalAlpha=1;
  // little shovel in his left hand (your right), stuck in the ground
  R(x+7,y-13,1,11,W);R(x+6,y-14,3,1,W);R(x+6,y-3,3,3,M);R(x+6,y-3,1,3,'#c9d1d8');
  // boots and the tunic hem
  R(x-5,y-2,4,2,K);R(x+1,y-2,4,2,K);R(x-5,y-2,4,1,'#7a5234');R(x+1,y-2,4,1,'#7a5234');
  R(x-5,y-5,11,3,T);R(x+3,y-5,3,3,Td);R(x-5,y-5,1,3,Tl);
  // coat body behind the beard, arms with hands
  R(x-5,y-11,11,6,T);R(x+3,y-11,3,6,Td);R(x-5,y-11,1,6,Tl);
  R(x-6,y-9,1,3,T);R(x+6,y-9,1,3,Td);R(x-6,y-6,2,1,S);R(x+5,y-6,2,1,S);
  // belt with a gold buckle
  R(x-5,y-5,11,1,L);R(x-1,y-5,3,1,G);R(x,y-5,1,1,L);
  // face
  R(x-3,y-14,7,3,S);R(x+3,y-14,1,3,Sd);R(x-2,y-13,1,1,O);R(x+2,y-13,1,1,O);R(x-2,y-14,2,1,B);R(x+1,y-14,2,1,B);
  // big white beard and moustache, a round pink nose on top
  R(x-3,y-12,2,1,B);R(x+2,y-12,2,1,B);R(x-4,y-11,9,2,B);R(x-4,y-9,9,2,B);R(x-3,y-7,7,1,B);R(x-2,y-6,5,1,B);R(x,y-5,1,1,B);
  R(x+3,y-11,2,4,Bd);R(x+2,y-7,2,1,Bd);R(x+1,y-6,1,1,Bd);R(x-1,y-11,3,1,'#ffffff');
  R(x-1,y-12,3,2,N);R(x-1,y-12,1,1,'#f6b0b0');
  // the tall red hat, tip bent over to the right
  R(x-4,y-15,9,1,H);R(x-4,y-15,9,1,H);R(x+3,y-15,2,1,Hd);
  R(x-3,y-16,7,1,H);R(x+2,y-16,2,1,Hd);R(x-3,y-17,6,1,H);R(x+2,y-17,1,1,Hd);
  R(x-2,y-18,5,1,H);R(x+1,y-18,2,1,Hd);R(x-2,y-19,4,1,H);R(x+1,y-19,1,1,Hd);
  R(x-1,y-20,3,1,H);R(x-1,y-21,3,1,H);R(x,y-22,3,1,H);R(x+1,y-23,3,1,Hd);R(x+3,y-22,1,1,Hd);
  R(x-3,y-16,1,1,Hl);R(x-2,y-18,1,2,Hl);R(x-1,y-21,1,2,Hl);
}
// garden decorations as depth-sorted items
/* the catalogue on a little wooden stand by the barn (Sisi, 15 Dec 2026: "irgendwo sollte der Katalog zu sehen sein, so
   wie bei Panfu"): tap it, you walk over and the book opens. Every so often a page lifts. */
const CAT_STAND={x:88,y:662},CAT_STAND_ON=false;   /* Sisi, 15 Dec 2026: "Katalog bitte nicht im Garten": the stand is off, the catalogue opens from the coins */
function drawCatStand(t){const {x,y}=CAT_STAND,W='#8a5a36',Wl='#c99260',Wd='#5a3420',P='#e8506c',L='#cfd6da';
  X.globalAlpha=.22;ell(x+1,y,8,2,'#1e3a1e');X.globalAlpha=1;
  R(x-4,y-1,10,2,Wd);R(x-4,y-1,10,1,W);R(x,y-10,2,9,W);R(x,y-10,1,9,Wl);   /* foot and post */
  R(x-9,y-13,20,3,Wd);R(x-9,y-14,20,1,Wl);   /* the slanted board */
  R(x-9,y-22,20,8,P);R(x-9,y-22,20,1,'#f3a0b4');   /* pink cover under the pages */
  R(x-8,y-22,8,7,'#fffdf7');R(x+2,y-22,8,7,'#f6ead2');R(x,y-22,2,7,'#d9c4a3');   /* the open book */
  R(x-7,y-20,6,1,L);R(x-7,y-18,5,1,L);R(x-7,y-16,6,1,L);   /* lines of text */
  R(x+3,y-21,4,3,'#7cbf5e');R(x+4,y-22,2,1,'#3f8f4a');R(x+3,y-17,6,1,L);   /* a little plant sticker */
  R(x+6,y-15,1,4,'#ffd24a');   /* ribbon */
  const k=(t%6)/6;if(k<.12){const lift=k<.06?1:2;R(x+2,y-22-lift,8,lift,'#fffdf7');}   /* a page lifts now and then */
  R(x+7,y-4,6,4,'#cf7652');R(x+7,y-4,6,1,'#f2a03a');R(x+8,y-7,1,3,'#4f9e43');R(x+11,y-8,1,4,'#4f9e43');   /* a little pot of flowers */
  R(x+7,y-8,3,1,'#f4a7b9');R(x+8,y-9,1,3,'#f4a7b9');R(x+8,y-8,1,1,'#ffd23f');R(x+10,y-9,3,1,'#fffdf7');R(x+11,y-10,1,3,'#fffdf7');R(x+11,y-9,1,1,'#ffd23f');
  R(x-9,y-22,1,1,'#ffd23f');R(x+10,y-22,1,1,'#ffd23f');R(x-9,y-15,1,1,'#ffd23f');R(x+10,y-15,1,1,'#ffd23f');   /* gold corners */
}
function catStandAt(lx,ly){return CAT_STAND_ON&&scene==='garden'&&Math.abs(lx-CAT_STAND.x)<11&&ly>CAT_STAND.y-26&&ly<CAT_STAND.y+4;}
function catStandBlocked(x,y){return CAT_STAND_ON&&Math.abs(x-CAT_STAND.x)<6&&y>CAT_STAND.y-3&&y<CAT_STAND.y+2;}
function decoItems(t){
  const L=CAT_STAND_ON?[{y:CAT_STAND.y,d:()=>drawCatStand(t)}]:[],night=skyState().night>.3;
  decoSpots('bench').forEach(([x,y])=>L.push({y,d:()=>drawBench(x,y)}));
  decoSpots('lant').forEach(([lx,ly])=>L.push({y:ly,d:()=>drawLantern(lx,ly,t,night)}));
  arrMarks(t).forEach(o=>L.push(o));
  if(hereOwns('arch')){const [x,y]=DECO_AT.arch;L.push({y:y-1,d:()=>drawArch(x,y,false)});L.push({y:y+30,d:()=>drawArch(x,y,true)});}
  decoSpots('bird').forEach(([x,y],k)=>L.push({y,d:()=>drawBird(x,y,t+k*1.7)}));
  decoSpots('flam').forEach(([x,y],k)=>L.push({y,d:()=>drawFlamingo(x,y,t+k*2.3)}));
  decoSpots('gnome').forEach(([x,y],k)=>L.push({y,d:()=>drawGnome(x,y,k)}));
  if(hereOwns('car')&&!carBusy)L.push({y:DECO_AT.car[1],d:()=>drawCarStack(...DECO_AT.car,CAR_PARK,night)});
  if(!tracBusy())L.push({y:TRAC.y,d:()=>drawTractor(TRAC.x,TRAC.y,TRAC.dir)});   /* 10-car.js */
  if(hereOwns('tramp'))L.push({y:DECO_AT.tramp[1],d:()=>drawTramp(...DECO_AT.tramp,trampDip())});
  return L;
}
// cottage decorations
function drawPoster(){R(60,7,20,24,'#2a2430');R(61,8,18,22,'#fff3d6');R(62,9,16,12,'#8fc8f0');disc(70,16,3,'#f2c94c');R(62,18,16,3,'#5aa84a');R(64,23,12,1,'#e8506c');R(64,25,9,1,'#c9b880');R(64,27,11,1,'#c9b880');}
function drawFloorLamp(night){R(38,100,2,30,'#3a3440');R(35,129,8,2,'#3a3440');for(let i=0;i<8;i++){const w=8+Math.round(i*.6)*2;R(39-w/2,92+i,w,1,i===7?'#dfa868':'#f2d16b');R(39-w/2,92+i,1,1,'#dfa868');}R(36,93,2,5,'#f6ead2');if(night){g.globalAlpha=.25;disc(39,104,12,'#fff0b0');g.globalAlpha=1;}}
/* the cottage furniture from the catalogue (15 Dec 2026): (cx, by) = centre and floor line */
const SOFA_AT=[106,118],CTAB_AT=[106,141],PSHELF_AT=[170,160];
function drawSofa(cx,by){
  const D='#b97a8c',M='#eba3bb',L='#f4a7b9',W='#5a3420';
  X.globalAlpha=.2;ell(cx,by,22,3,'#3a2416');X.globalAlpha=1;
  R(cx-20,by-22,40,11,D);R(cx-19,by-21,38,9,M);R(cx-19,by-21,38,1,L);R(cx-1,by-20,2,8,D);   /* back, two panels */
  R(cx-18,by-12,36,7,D);R(cx-18,by-12,36,5,M);R(cx-18,by-12,36,1,L);R(cx,by-12,1,5,D);   /* seat */
  for(const sx of [-1,1]){const ax=sx<0?cx-23:cx+18;R(ax,by-17,5,13,D);R(ax+1,by-16,3,11,M);R(ax,by-17,5,1,L);R(ax+1,by-17,3,1,'#ffffff');}   /* arms */
  R(cx-21,by-4,2,4,W);R(cx+19,by-4,2,4,W);R(cx-6,by-4,2,3,W);R(cx+4,by-4,2,3,W);
  R(cx-15,by-18,8,6,'#f6ead2');R(cx-15,by-18,8,1,'#ffffff');R(cx-15,by-13,8,1,'#d9c4a3');   /* cushions */
  R(cx+7,by-18,8,6,'#f2d16b');R(cx+7,by-18,8,1,'#f6ead2');R(cx+7,by-13,8,1,'#dfa868');R(cx+10,by-16,2,2,'#dfa868');
}
function drawCoffeeTable(cx,by){
  X.globalAlpha=.2;ell(cx,by,12,2,'#3a2416');X.globalAlpha=1;
  R(cx-9,by-6,2,6,'#6b4430');R(cx+7,by-6,2,6,'#6b4430');
  R(cx-11,by-9,22,3,'#8a5a36');R(cx-11,by-10,22,2,'#c99260');R(cx-11,by-10,22,1,'#dab78c');
  R(cx-7,by-12,7,2,'#4b9bd6');R(cx-7,by-12,7,1,'#9fc4ef');R(cx-6,by-14,6,2,'#e8506c');   /* two books */
  R(cx+3,by-14,4,4,'#fffdf7');R(cx+7,by-13,1,2,'#fffdf7');R(cx+3,by-14,4,1,'#8a5a36');   /* a mug of cocoa */
}
function drawPlantShelf(x,by){
  const Wd='#8a5a36',Wl='#c99260',P='#cf7652',Pd='#a06c48',G='#4f9e43',Gl='#7dc46c',Gd='#2f7a3a';
  X.globalAlpha=.2;ell(x+12,by,13,2,'#3a2416');X.globalAlpha=1;
  R(x,by-36,2,36,Wd);R(x+22,by-36,2,36,Wd);R(x,by-36,1,36,Wl);
  for(const sy of [25,13,1]){R(x,by-sy,24,2,Wl);R(x,by-sy+2,24,1,Wd);}
  const pot=(px,py,w)=>{R(px,py-4,w,4,P);R(px,py-4,w,1,'#e9b9a9');R(px+w-1,py-3,1,3,Pd);};
  /* top: a trailing ivy */
  pot(x+4,by-25,6);disc(x+7,by-31,3,G);R(x+6,by-33,2,1,Gl);for(let i=0;i<9;i++)R(x+3-(i%2),by-28+i,1,1,i%3?G:Gd);R(x+11,by-29,1,5,Gd);
  /* top right: a little cactus */
  pot(x+15,by-25,5);R(x+16,by-32,3,7,G);R(x+16,by-32,1,7,Gl);R(x+19,by-30,2,2,G);R(x+17,by-33,1,1,'#f4a7b9');
  /* middle: a fern and a jar */
  pot(x+3,by-13,7);[[0,-4],[-3,-2],[3,-2],[-2,-6],[2,-6]].forEach(([dx,dy])=>R(x+6+dx,by-17+dy,2,3,G));R(x+6,by-22,1,2,Gl);
  R(x+15,by-19,5,6,'#a8e0da');R(x+15,by-19,5,1,'#eef3f2');R(x+16,by-16,3,2,'#f2d16b');
  /* bottom: a watering can and a big pot */
  R(x+3,by-6,7,5,'#7a90c2');R(x+3,by-6,7,1,'#9fc4ef');R(x+10,by-6,3,1,'#7a90c2');R(x+12,by-7,1,1,'#7a90c2');R(x+5,by-8,3,1,'#7a90c2');
  pot(x+14,by-1,7);disc(x+17,by-8,3,Gd);disc(x+16,by-9,2,G);R(x+18,by-11,1,1,'#ffd23f');R(x+15,by-10,1,1,'#ffd23f');
}
function rugColors(){return hereOwns('rug')?['#4fa58a','#8fd6bd','#4fa58a','#bdeedd']:['#d9708f','#f2a8bc','#d9708f','#f7c7d4'];}

/* ---------- hats (drawn on the avatar, front and side view) ---------- */
function drawHat(r,acc,side){
  const s=side?1:0;
  if(acc==='straw'){r(4,-3,6,1,'#b8913e');r(3,-2,8,2,'#f2d27a');r(3,0,8,1,'#d6404a');r(0+s,1,14-s,1,'#e8c46a');r(0+s,2,14-s,1,'#c9a24e');}
  if(acc==='cap'){r(4,-3,6,1,'#3a5fb0');r(3,-2,8,3,'#4f7fe0');r(7,-3,1,1,'#ffffff');if(side)r(10,1,4,1,'#3a5fb0');else r(2,1,10,1,'#3a5fb0');}
  if(acc==='bow'){r(7,-2,2,3,'#e8506c');r(10,-2,2,3,'#e8506c');r(9,-1,1,1,'#b83a50');r(7,-2,1,1,'#ff9ab0');}
  if(acc==='sunhat'){r(4,-4,6,1,'#f2d16b');r(3,-3,8,2,'#f2d16b');r(3,-1,8,1,'#e8506c');r(9,-2,2,2,'#fffdf7');r(9,-2,1,1,'#ffd23f');r(-1+s,0,16-s,1,'#f2d16b');r(-1+s,1,16-s,1,'#dfa868');r(4,-4,2,1,'#f6ead2');}   /* level 6 reward: wide brim, red band, a white flower */
  if(acc==='crown'){r(3,-2,8,2,'#f2c94c');r(3,-4,1,2,'#f2c94c');r(6,-4,2,2,'#f2c94c');r(10,-4,1,2,'#f2c94c');r(3,0,8,1,'#c9962a');r(5,-2,1,1,'#e8506c');r(8,-2,1,1,'#4f7fe0');r(6,-4,1,1,'#fff3b0');}
}

/* ---------- shop ---------- */
const shopM=document.getElementById('shopM');
function shopPreview(it,bare){
  const cv=document.createElement('canvas');const SZ={car:[64,36],tree:[104,118],sofa:[50,26],pshelf:[28,40]}[it.id]||(it.g==='Alpaca'?[48,28]:[32,26]);cv.width=SZ[0];cv.height=SZ[1];const c=cv.getContext('2d'),keep=X;X=c;
  try{
    if(it.acc){drawAvatar(c,16,30,Object.assign({},me().look,{acc:it.id,hat:'none'}),{shadow:false,t:0});}   // a hat you wear would hide the item
    else if(it.pot)potBottle(8,2,it.pot);
    else if(it.g==='Alpaca')c.drawImage(alpBedPic(it.id),0,0);
    else if(it.id==='bench')drawBench(16,23);
    else if(it.id==='lant'){drawLantern(10,25,0,false);drawLantern(22,25,0,false);}
    else if(it.id==='arch'){[4,27].forEach(px=>{R(px,10,2,15,'#3c8a3a');R(px,16,2,2,'#e8506c');R(px,21,2,2,'#f4a7c4');});for(let a=0;a<=Math.PI;a+=.1){const px=Math.round(16+Math.cos(a)*11.5),py=Math.round(11-Math.sin(a)*8);R(px-1,py-1,3,3,'#3c8a3a');}
      [[.35,'#e8506c'],[1,'#f4a7c4'],[1.57,'#ffffff'],[2.15,'#e8506c'],[2.8,'#f4a7c4']].forEach(([a,c])=>R(Math.round(16+Math.cos(a)*11.5)-1,Math.round(11-Math.sin(a)*8)-1,2,2,c));}
    else if(it.id==='bird')drawBird(15,27,0);
    else if(it.id==='flam'){ell(15,23,9,2,'#4796a8');ell(15,23,7,1,'#7fb2e8');drawFlamingo(14,23,0);}   /* standing in a little ring of water */
    else if(it.id==='gnome')drawGnome(15,25,0);
    else if(it.id==='car'){if(carFrames){const f=carFrames[CAR_PARK],[x0,y0,x1,y1]=f.box;X.drawImage(f.cv,Math.round((64-(x1-x0+1))/2)-x0,Math.round((36-(y1-y0+1))/2)-y0);}else drawCar(2,22,false);}
    else if(it.id==='tramp')drawTramp(16,24,0);
    else if(it.id==='fire')drawCampfire(16,22,.3,false,true);
    else if(it.id==='gun'){drawGun(4,20,1);[[21,13,4],[26,7,3],[28,15,2],[17,8,2]].forEach(([bx,by,r])=>{disc(bx,by,r,'#7fb2e8');disc(bx,by,r-1,'#eef3f2');R(bx-1,by-1,1,1,'#ffffff');});}   /* the bubbles as one cloud at the muzzle */
    else if(it.id==='poster'){c.translate(-54,-5);drawPoster();}
    else if(it.id==='lamp'){c.translate(-23,-95);drawFloorLamp(false);}
    else if(it.id==='sofa')drawSofa(25,25);
    else if(it.id==='ctab')drawCoffeeTable(16,22);
    else if(it.id==='line')lineSticker();
    else if(it.id==='pshelf')drawPlantShelf(2,39);
    else if(it.id==='rug'){const k=['#4fa58a','#8fd6bd','#4fa58a','#bdeedd'];ell(16,14,14,7,k[0]);ell(16,14,12,6,k[1]);ell(16,14,8,4,k[2]);ell(16,14,7,3,k[3]);}
    else if(it.id==='ham'){const H={x0:3,x1:29,y:24};for(const x of [H.x0,H.x1]){R(x-1,H.y-16,2,16,'#8a5a36');R(x-1,H.y-16,1,16,'#a8743e');}for(let x=H.x0+3;x<=H.x1-3;x++){const k=(x-16)/10,yb=H.y-8+Math.round(4*(1-k*k));R(x,yb-3,1,1,'#f6efe2');R(x,yb-2,1,1,'#e8506c');R(x,yb-1,1,1,'#f6efe2');R(x,yb,1,1,'#4fb3a8');}}
    else if(it.id==='scope')drawScope(15,25,0,false);
    else if(it.id==='ice')drawIceIcon();
    else if(it.id==='tree'){c.translate(52-TREE.x,117-TREE.y);drawTreehouse(0,false);}   /* the real treehouse, its own page */
    else if(it.id==='bait'){R(9,13,14,10,'#8fa0d6');R(9,13,3,10,'#cfd6da');R(20,13,3,10,'#7a90c2');R(9,16,14,3,'#e8506c');R(8,11,16,2,'#eef3f2');R(10,11,12,1,'#5a3420');R(12,8,1,3,'#eba3bb');R(13,7,2,1,'#eba3bb');R(15,8,1,2,'#eba3bb');R(17,9,1,2,'#f4a7b9');R(18,8,2,1,'#f4a7b9');R(20,9,1,2,'#f4a7b9');R(13,7,1,1,'#2a2430');R(19,8,1,1,'#2a2430');}   /* a tin of worms */
  }finally{X=keep;}
  return pxCanvas(cv);
}
function openShop(kind){catKind=kind||(scene==='house'?'home':'garden');catAt=0;renderShop();shopM.classList.add('show');}
function closeShop(){catNo();shopM.classList.remove('show');}
document.getElementById('shopNo').onclick=closeShop;
shopM.addEventListener('click',e=>{if(e.target===shopM&&!catSwiped)closeShop();catSwiped=false;});
let catSwiped=false;   /* a swipe that ends outside the book is no tap on the backdrop */
/* buying: a tap on the sticker or its price opens a small card with Buy (Sisi, 14 Dec 2026: "mit purchase confirmation") */
function shopPrice(b,it){b.innerHTML='<i class="ci"></i>'+it.p;b.setAttribute('aria-label','Buy '+it.n+' for '+it.p+' coins');}
/* ---------- the catalogue (Sisi, 14 Dec 2026: "wie bei Panfu so ein Katalog", then "Sticker sheet on paper"): a book you
   leaf through. Each paper page holds two things (the dream buys get a page each) as die-cut stickers with the name and
   price under them; a tap opens a small card with Buy. Phone: one page at a time; wider screens: two pages side by side.
   Turn pages with the curled corners, a swipe or the arrow keys. The cover lists the chapters. Own art and names. */
/* two books (Sisi, 15 Dec 2026: "getrennte Kataloge für Garten & Haus"): the garden one opens outside, the home one
   in the cottage; two tabs above the book switch between them */
const CAT_BOOKS={garden:{t:'Garden Catalogue',tab:'Garden',g:['Garden','Pond','Alpaca'],cov:['bench','gnome'],bg:'#b8e0a8',ln:'#6f9f4a',sh:'#82b05a',rb:'#f4a7b9',rd:'#e8506c',re:'#eba3bb'},
  home:{t:'Home Catalogue',tab:'Home',g:['Cottage'],cov:['sofa','lamp'],bg:'#e9b9a9',ln:'#b97a8c',sh:'#c96f6f',rb:'#b8e0a8',rd:'#6f9f4a',re:'#8fd17c',floor:1},
  outfit:{t:'Outfit Catalogue',tab:'Outfit',g:['Outfit'],cov:['straw','crown'],bg:'#c9a6e8',ln:'#8fa0d6',sh:'#8fa0d6',rb:'#fffdf7',rd:'#c9a6e8',re:'#eef3f2',floor:1},
  mine:{t:'Mine',tab:'Mine',g:[],bg:'#f2d16b'}};   /* all you own (ownPages) */   /* Sisi 15 Dec 2026: "Outfit bitte separater Katalog" */
let catKind='garden';
const catGrps=()=>CAT_BOOKS[catKind].g;
const CAT_GRPS=[].concat(CAT_BOOKS.garden.g,CAT_BOOKS.home.g);
const CAT_SOLO=['tree','car'];
let catAt=0,catPages=null;
function catBuild(){
  if(catKind==='mine')return ownPages();
  const P=[{cover:1}];
  catGrps().forEach(grp=>{let k=0;const L=SHOP.filter(s=>s.g===grp),add=items=>P.push({grp,items,k:k++,first:!P.some(p=>p.grp===grp)});
    let pair=[];L.forEach(it=>{if(CAT_SOLO.includes(it.id)){add([it]);return;}pair.push(it);if(pair.length===2){add(pair);pair=[];}});if(pair.length)add(pair);});
  return P;
}
function catWide(){return innerWidth>=720&&innerHeight>=520;}
/* q: CSS px per art pixel of the stickers (the same on one page) */
function catSmall(){return innerWidth<356;}
function catQ(pg){if(pg.own)return 2;const has=id=>pg.items&&pg.items.some(x=>x.id===id);return has('tree')?2:has('pshelf')&&!catSmall()?3:pg.cover?(catSmall()?2:3):catSmall()?2:has('car')?3:4;}
/* a thing as a die-cut sticker, like the seed stickers: white edge, a thin paper rim, a hard shadow below right */
function catSticker(pv){
  const src=pv._src||pv,w=src.width,h=src.height,P=2,c=document.createElement('canvas');c.width=w+P*2+1;c.height=h+P*2+1;const x=c.getContext('2d');
  const a=src.getContext('2d').getImageData(0,0,w,h).data,on=new Uint8Array((w+P*2+1)*(h+P*2+1)),W=w+P*2+1;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(a[(j*w+i)*4+3]>120)on[(j+P)*W+i+P]=1;
  const put=(m,col,d)=>{x.fillStyle=col;for(let j=0;j<c.height;j++)for(let i=0;i<W;i++)if(m[j*W+i])x.fillRect(i+d,j+d,1,1);};
  put(on,'#eef3f2',1);   /* Sisi 15 Dec 2026: no thick beige rim, the thing stands free with a faint shadow */
  const im=src.getContext('2d').getImageData(0,0,w,h);for(let k=3;k<im.data.length;k+=4)if(im.data[k]<=120)im.data[k]=0;   /* soft floor shadows stay off the sticker */
  const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;tmp.getContext('2d').putImageData(im,0,0);x.drawImage(tmp,P,P);
  const o=pxCanvas(c);o.className='cart-pic';o.style.setProperty('--sw',c.width);o.style.setProperty('--sh',c.height);return o;
}
function catSlot(w,it,side){
  const cnt=w.own.filter(x=>x===it.id).length,mx=it.max||1,have=!it.use&&cnt>=mx,d=document.createElement('div');
  d.className='shi '+side+(have?' have':'')+(it.id==='car'?' wide':'');
  const pv=catSticker(shopPreview(it));
  const tag=document.createElement('div');tag.className='ctag';
  const nm=document.createElement('span');nm.className='n';nm.textContent=it.id==='bait'&&w.bait?'Bait ('+w.bait+' left)':it.n.replace(/ (by|along|at|in|for) .*$/,'');
  const b=document.createElement('button');b.type='button';b.className='shb';
  if(have){b.textContent='Show';b.setAttribute('aria-label','Show '+it.n);b.onclick=()=>ownShow(it.id);}
  else{shopPrice(b,it);const poor=w.n<it.p;b.classList.toggle('poor',poor);b.setAttribute('aria-disabled',poor?'true':'false');
    b.onclick=()=>{if(wallet().n<it.p){try{Sfx.err();}catch(e){}b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return;}
      catAsk(it);try{Sfx.click();}catch(e){}};}
  tag.append(nm);
  if(mx>1&&cnt){const tg=document.createElement('span');tg.className='shc';tg.textContent=cnt+' of '+mx;tag.append(tg);}
  tag.append(b);d.append(pv,tag);pv.onclick=()=>b.click();return d;
}
function catCurl(dir){
  const b=document.createElement('button');b.type='button';b.className='curl '+dir;b.setAttribute('aria-label',dir==='next'?'Next page':'Previous page');
  b.onclick=e=>{e.stopPropagation();catGo(catAt+(dir==='next'?1:-1)*(catWide()?2:1));};return b;
}
/* page art (Sisi, 15 Dec 2026: "sieht bisschen lieblos aus"): a sage cloth cover with a stitched edge, flowers in the
   corners, a cream label for the title, a pink ribbon for the season, a cream card for the chapters and a flowery
   meadow at the foot; inner pages are paper with a stitched edge and a sprig in each top corner. Drawn on the
   3 CSS px grid of the stickers, once per size. */
const catArtCache={},CAT_COL={Mine:'#f2d16b',Garden:'#b8e0a8',Potions:'#c9a6e8',Cottage:'#f4a7b9',Alpaca:'#a8e0da',Outfit:'#f2d16b',Pond:'#9fc4ef'};
function catPageArt(cover,grp){
  const sm=catSmall(),pw=(sm?198:300)+20,ph=(sm?240:360)+66,k=(cover?'c'+catKind:'p'+grp)+pw,U=3,cc=CAT_COL[grp]||'#e9b9a9';
  if(catArtCache[k])return catArtCache[k];
  const AW=Math.ceil(pw/U),AH=Math.ceil(ph/U),c=document.createElement('canvas');c.width=AW*U;c.height=AH*U;
  const x=c.getContext('2d'),P=(i,j,w,h,col)=>{x.fillStyle=col;x.fillRect(i*U,j*U,w*U,h*U);};
  const stitch=(col,m)=>{for(let i=m;i<AW-m;i++)if(i%3!==2){P(i,m,1,1,col);P(i,AH-1-m,1,1,col);}for(let j=m;j<AH-m;j++)if(j%3!==2){P(m,j,1,1,col);P(AW-1-m,j,1,1,col);}};
  const flower=(i,j,pt,mid)=>{P(i,j-1,1,1,pt);P(i-1,j,1,1,pt);P(i+1,j,1,1,pt);P(i,j+1,1,1,pt);P(i,j,1,1,mid);};
  const leaf=(i,j,d)=>{P(i,j,2,1,'#6f9f4a');P(i+(d>0?1:0),j-1,1,1,'#8fd17c');};
  const card=(i0,j0,w,h,fill,line)=>{P(i0+1,j0,w-2,h,fill);P(i0,j0+1,w,h-2,fill);P(i0+1,j0+h,w-2,1,CAT_BOOKS[catKind].sh);};
  if(cover){
    const bk=CAT_BOOKS[catKind],hm=!!bk.floor,BG=bk.bg,LN=bk.ln,SH=bk.sh,RB=bk.rb,RD=bk.rd,RE=bk.re;
    P(0,0,AW,AH,BG);
    stitch('#fffdf7',2);
    const ty=Math.round((26+(sm?240:360)*.06-10)/U),th=Math.round(50/U);
    card(6,ty,AW-12,th,'#fffdf7',LN);
    const sy=ty+th+3,rw=Math.round(AW*.5),rx=Math.round((AW-rw)/2);   /* the ribbon */
    P(rx,sy,rw,6,RB);P(rx,sy+6,rw,1,RD);P(rx-3,sy+1,3,6,RE);P(rx-3,sy+2,1,1,BG);P(rx-3,sy+5,1,1,BG);P(rx+rw,sy+1,3,6,RE);P(rx+rw+2,sy+2,1,1,BG);P(rx+rw+2,sy+5,1,1,BG);
    const cy=Math.round((26+(sm?240:360)*.06+76)/U),chh=Math.round((catGrps().length*(sm?30:40)+(sm?16:24))/U);
    const gy=AH-Math.round((sm?50:72)/U);   /* the meadow */
    if(hm){   /* a honey plank floor */
      P(0,gy,AW,AH-gy,'#dfa868');P(0,gy,AW,1,'#c99b5c');for(let j=gy+4;j<AH;j+=4)P(0,j,AW,1,'#c99b5c');
      for(let j=gy+1,r=0;j<AH;j+=4,r++)for(let i=(r*7)%11;i<AW;i+=11)P(i,j,1,3,'#c99b5c');
    }else{
    for(let i=0;i<AW;i++){const h=gy+((i*7)%5===0?-1:0);P(i,h,1,AH-h,'#82b05a');}
    for(let i=1;i<AW;i+=3)P(i,gy-1-(i%2),1,1,'#6f9f4a');
    P(0,gy+3,AW,AH-gy-3,'#79a852');
    [[.08,4,'#f4a7b9'],[.22,7,'#ffd23f'],[.36,3,'#fffdf7'],[.5,8,'#c9a6e8'],[.64,4,'#f4a7b9'],[.78,7,'#fffdf7'],[.92,3,'#ffd23f']].forEach(([f,d,col])=>{const i=Math.round(AW*f);P(i,gy+d+1,1,3,'#4f9e43');flower(i,gy+d,col,col==='#ffd23f'?'#f2a03a':'#ffd23f');});
    }
    stitch('#fffdf7',2);
    [[5,5],[AW-6,5]].forEach(([i,j])=>{flower(i,j+1,'#f4a7b9','#ffd23f');flower(i+(i<AW/2?3:-3),j+4,'#fffdf7','#ffd23f');leaf(i+(i<AW/2?1:-2),j+4,1);});
    flower(7,ty+th-1,'#f4a7b9','#ffd23f');flower(AW-8,ty+1,'#ffd23f','#f2a03a');leaf(AW-10,ty+2,-1);
  }else{
    P(0,0,AW,AH,'#fffdf7');stitch(cc,1);
    const sprig=(i,j,d)=>{P(i,j,1,4,'#6f9f4a');P(i+d,j+1,2*d>0?2:2,1,'#8fd17c');P(d>0?i-2:i+1,j+2,2,1,'#8fd17c');flower(i,j-1,'#f4a7b9','#ffd23f');};
    sprig(4,4,1);sprig(AW-5,4,-1);
  }
  return catArtCache[k]='url('+c.toDataURL()+')';
}
function renderShop(){
  const w=wallet();
  document.getElementById('shopN').textContent=w.n;
  const box=document.getElementById('shopList');box.innerHTML='';
  const tabs=document.getElementById('catTabs');if(tabs){tabs.textContent='';Object.keys(CAT_BOOKS).forEach(k=>{const b=document.createElement('button');b.type='button';b.className='cattab'+(k===catKind?' on':'');b.dataset.k=k;b.textContent=CAT_BOOKS[k].tab;if(k===catKind)b.style.background=CAT_BOOKS[k].bg;b.setAttribute('aria-pressed',k===catKind?'true':'false');b.onclick=()=>{if(catKind===k)return;catKind=k;catAt=0;renderShop();try{Sfx.click();}catch(e){}};tabs.appendChild(b);});}
  catPages=catBuild();
  const book=document.createElement('div');book.className='cbook';box.appendChild(book);
  catPages.forEach((pg,i)=>{
    const p=document.createElement('div');p.className='cpg'+(i%2?' rt':' lf')+(pg.cover?' cov':'');p.dataset.i=i;p.style.backgroundImage=catPageArt(!!pg.cover,pg.grp);if(pg.cover)p.style.backgroundColor=CAT_BOOKS[catKind].bg;if(pg.grp)p.style.setProperty('--cc',CAT_COL[pg.grp]||'#e9b9a9');
    const head=document.createElement('div');head.className='chead';
    const pan=document.createElement('div');pan.className='cpan';pan.style.setProperty('--q',catQ(pg)+'px');
    if(pg.own)ownPage(pan,pg,head);
    else if(pg.cover){
      const t=document.createElement('div');t.className='ctitle';t.id='shopT';t.textContent=CAT_BOOKS[catKind].t;
      const m=new Date().getMonth(),s=document.createElement('div');s.className='csub';s.textContent=(m<2||m===11?'Winter':m<5?'Spring':m<8?'Summer':'Autumn')+' '+new Date().getFullYear();
      const toc=document.createElement('div');toc.className='ctoc';
      catGrps().forEach(grp=>{const at=catPages.findIndex(q=>q.grp===grp);const b=document.createElement('button');b.type='button';
        b.textContent=grp;b.style.setProperty('--cc',CAT_COL[grp]);b.setAttribute('aria-label',grp+', page '+at);b.onclick=()=>catGo(at);toc.appendChild(b);});
      const pics=document.createElement('div');pics.className='ccov';
      CAT_BOOKS[catKind].cov.forEach(id=>{const it=SHOP.find(x=>x.id===id);if(it)pics.appendChild(catSticker(shopPreview(it)));});
      pan.append(t,s,toc,pics);head.textContent=' ';
    }else{
      const g=document.createElement('span');g.className='shg';g.textContent=pg.grp;const n=document.createElement('span');n.textContent=i;head.append(g,n);
      pg.items.forEach((it,k)=>pan.appendChild(catSlot(w,it,pg.items.length===1?'solo':k?'lo':'hi')));
    }
    const foot=document.createElement('div');foot.className='cfoot';
    if(pg.grp==='Potions'&&pg.first){const n=document.createElement('span');n.className='shnote';n.textContent='You drink it at once. It lasts 2 minutes.';foot.appendChild(n);}
    p.append(head,pan,foot);
    if(i>0)p.appendChild(catCurl('prev'));if(i<catPages.length-1)p.appendChild(catCurl('next'));
    book.appendChild(p);
  });
  catShow(false);
  const ad=adCoinsRow();if(ad)box.prepend(ad);   /* always in the same place: right under the wallet */
}
function catShow(anim){
  if(!catPages)return;const wide=catWide(),n=catPages.length;
  if(wide)catAt-=catAt%2;catAt=Math.max(0,Math.min(n-1,catAt));
  document.querySelectorAll('#shopList .cpg').forEach(p=>{const i=+p.dataset.i,on=wide?i===catAt||i===catAt+1:i===catAt;
    p.classList.toggle('on',on);if(on&&anim){p.classList.remove('turn');void p.offsetWidth;p.classList.add('turn');}});
  const bk=document.querySelector('#shopList .cbook');if(bk)bk.classList.toggle('two',wide);
}
function catGo(i){if(!catPages)return;const was=catAt;catAt=i;catShow(false);if(catAt!==was){catShow(true);try{Sfx.click();}catch(e){}}}
/* the purchase confirmation (Sisi, 14 Dec 2026): a pixel card over the book with the picture, "Buy X for N?", Buy / Not now */
function catAsk(it){
  catNo();const cat=shopM.querySelector('.cat'),d=document.createElement('div');d.className='cconf';d.setAttribute('role','alertdialog');d.setAttribute('aria-label','Purchase confirmation');
  const card=document.createElement('div');card.className='ccard';
  const h=document.createElement('div');h.className='ccth';h.textContent='Buy this?';
  const pic=catSticker(shopPreview(it));if(it.id==='car')pic.classList.add('wide');
  const q=document.createElement('div');q.className='cctq';q.append(document.createTextNode(it.n));
  const pr=document.createElement('div');pr.className='cctp';pr.innerHTML='<i class="ci"></i>';pr.append(document.createTextNode(String(it.p)));
  const row=document.createElement('div');row.className='ccrow';
  const ok=document.createElement('button');ok.type='button';ok.className='ccok';ok.textContent='Buy';ok.onclick=()=>{catNo();buy(it);};
  row.append(ok);   /* no Cancel (Sisi's sticker rule): a tap beside the card, the X or Escape closes it */card.append(h,pic,q,pr,row);d.appendChild(card);
  d.addEventListener('click',e=>{if(e.target===d)catNo();});
  cat.appendChild(d);ok.focus({preventScroll:true});
}
function catNo(){shopM.querySelectorAll('.cconf').forEach(x=>x.remove());}
/* swipe and arrow keys */
let catSw=null;
shopM.addEventListener('pointerdown',e=>{catSw=e.target.closest('button')||shopM.querySelector('.cconf')?null:{x:e.clientX,y:e.clientY};});
shopM.addEventListener('pointerup',e=>{if(!catSw)return;const dx=e.clientX-catSw.x,dy=e.clientY-catSw.y;catSw=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){catSwiped=true;setTimeout(()=>catSwiped=false,400);}if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)catGo(catAt+(dx<0?1:-1)*(catWide()?2:1));});
addEventListener('keydown',e=>{if(!shopM.classList.contains('show'))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();catGo(catAt+(e.key==='ArrowRight'?1:-1)*(catWide()?2:1));}
  });
/* Escape with the card open closes only the card (before the general Escape that closes every panel) */
addEventListener('keydown',e=>{if(e.key==='Escape'&&shopM.classList.contains('show')&&shopM.querySelector('.cconf')){e.stopImmediatePropagation();e.preventDefault();catNo();}},true);
let catSmallWas=null;addEventListener('resize',()=>{if(!shopM.classList.contains('show'))return;if(catSmallWas!==catSmall()){catSmallWas=catSmall();renderShop();}else catShow(false);});
/* tests: open the page that holds a thing */
window.__catGo=id=>{if(!catPages)return -1;{const it=SHOP.find(x=>x.id===id),k=it&&Object.keys(CAT_BOOKS).find(b=>CAT_BOOKS[b].g.includes(it.g));if(k&&k!==catKind){catKind=k;renderShop();}}const i=catPages.findIndex(p=>p.items&&p.items.some(x=>x.id===id));if(i>=0)catGo(i);return catAt;};
function buy(it){
  const w=wallet();if(w.n<it.p)return;
  if(!it.use&&w.own.filter(x=>x===it.id).length>=(it.max||1))return;
  w.n-=it.p;if(it.pot){}else if(it.use)w.bait+=5;else w.own.push(it.id);
  saveWallet();
  if(it.pot){closeShop();drinkPotion(it.pot);return;}   // straight to your lips
  if(it.g==='Alpaca'){alpMine().b=it.id;alpSave();}   /* the new bed is the one that stands out */
  try{Sfx.yay(.45);}catch(e){}
  if(it.use){renderShop();return;}
  if(!visiting&&(scene==='garden'||scene==='house'&&hroom===0)){ownShow(it.id);return;}   /* straight to where it stands */
  catKind='mine';catAt=0;renderShop();   /* on a visit, in the café...: you stay where you are, it lies on top of your things */
}
/* ---------- finding what you bought (Sisi, 25 Dec 2026: "Mach es so dass man es intuitiver findet") ----------
   The catalogue has a tab "Mine" with everything you own, the newest first. A tap leads you there: the garden view glides
   to the thing and a yellow frame breathes round it for a moment, furniture opens the cottage, hats the wardrobe; a thing
   from the Store box comes out again. The same happens right after buying, and with "Show" in the other books. */
const OWN_PER=6;
function ownList(){const seen=new Set();return wallet().own.slice().reverse().filter(id=>!seen.has(id)&&seen.add(id)).map(id=>SHOP.find(s=>s.id===id)).filter(it=>it&&CAT_ANY.has(it.g));}
const CAT_ANY=new Set(['Garden','Alpaca','Cottage','Outfit']);
function ownPages(){const L=ownList(),P=[];for(let i=0;i<L.length||!i;i+=OWN_PER)P.push({own:1,grp:'Mine',items:L.slice(i,i+OWN_PER)});return P;}
function ownPage(pan,pg,head){
  const g=document.createElement('span');g.className='shg';g.textContent='Mine';head.append(g);
  const box=document.createElement('div');box.className='ownG';pan.append(box);const w=wallet(),cw=catSmall()?94:140,ch=catSmall()?56:88;
  if(!pg.items.length){const p=document.createElement('p');p.className='ownE';p.textContent='Nothing yet';box.append(p);return;}
  pg.items.forEach(it=>{const b=document.createElement('button'),n=w.own.filter(x=>x===it.id).length,off=(w.off||{})[it.id]||0;b.type='button';b.className='ownT';b.setAttribute('aria-label','Show '+it.n);
    const pv=catSticker(shopPreview(it)),sw=+pv.style.getPropertyValue('--sw'),sh=+pv.style.getPropertyValue('--sh');
    b.style.setProperty('--q',Math.max(1,Math.min(2,Math.floor(cw/sw),Math.floor(ch/sh)))+'px');
    const pic=document.createElement('span');pic.className='ownP';pic.append(pv);
    const t=document.createElement('b');t.textContent=(arrShort[it.id]||it.n)+(n>1?' x'+n:'');b.append(pic,t);
    if(off>=n){const s=document.createElement('i');s.textContent='Stored';b.append(s);}
    b.onclick=()=>ownShow(it.id);box.append(b);});}
let ownAt=null;   /* {id, t0, seen: when the view got there} */
function ownShow(id){const it=SHOP.find(s=>s.id===id);if(!it||!owns(id))return;closeShop();try{Sfx.pop();}catch(e){}
  if(it.acc){openCreator(true);wTab='acc';buildCreator();return;}
  const w=wallet();if(w.off&&w.off[id]>=ownCount(id)){w.off[id]--;if(!w.off[id])delete w.off[id];saveWallet();}
  if(visiting)goHome();
  if(it.g==='Cottage'){if(scene==='house'&&hroom!==0)goScene('garden');goScene('house');return;}
  if(it.g==='Alpaca'&&alpMine().b!==id){alpMine().b=id;alpSave();}
  if(scene!=='garden')goScene('garden');
  ownAt={id,t0:performance.now(),seen:0};}
/* middle, foot, width and height of it in the garden */
const OWN_H={tree:104,arch:36,car:22,ice:36,scope:26,ham:22,tramp:16,gun:16,fire:20,bench:14,flam:20,gnome:18,bird:28,lant:24};
function ownBox(id){const bed=id in ALP_BEDS;if(DECO_MOVE.includes(id)){const L=decoSpots(id),p=L[id==='lant'?0:L.length-1];return p&&[p[0],p[1],24,OWN_H[id]];}
  const k=bed?'abed':id,f=BIG_FOOT[k],a=bigAnchor(k);return f&&[a[0]+(f[0]+f[2])/2,a[1]+(bed?6:2),f[2]-f[0]+4,bed?28:OWN_H[id]||26];}
function ownTick(){const o=ownAt;if(!o)return;const now=performance.now(),b=scene==='garden'&&!visiting&&ownBox(o.id);
  if(o.seen?now-o.seen>3500||scene!=='garden':now-o.t0>6000){ownAt=null;return;}
  if(!b||o.seen)return;if(travelTouch){o.seen=now;return;}
  const goal=clamp(b[1]-b[3]/2+OY-H*.46,0,Math.max(0,TH-H)),d=goal-camY;scrollFling=null;
  scrollSetY(Math.abs(d)<1?goal:camY+d*.14);
  if(Math.abs(d)<1){o.seen=now;buzz('tap');for(let i=0;i<8;i++)spawn({kind:'spark',x:b[0]+(Math.random()-.5)*b[2],y:b[1]-Math.random()*b[3],vy:-10,life:.6});}}
function ownMark(t){const o=ownAt;if(!o||!o.seen||visiting)return [];const b=ownBox(o.id);if(!b)return [];
  const m=Math.sin(t*6)>0?3:2,x0=Math.round(b[0]-b[2]/2)-m,x1=Math.round(b[0]+b[2]/2)+m,y0=Math.round(b[1]-b[3])-m,y1=Math.round(b[1])+m;
  return [{y:9999,d:()=>[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]].forEach(([x,y,a,c])=>{
    R(a>0?x-1:x-6,c>0?y-1:y-2,8,4,'#2a2430');R(a>0?x-1:x-2,c>0?y-1:y-6,4,8,'#2a2430');
    R(a>0?x:x-5,c>0?y:y-1,6,2,'#ffd23f');R(a>0?x:x-1,c>0?y:y-5,2,6,'#ffd23f');})}];}
window.__ownBox=id=>{const b=ownBox(id);return b&&window.__garden(b[0],b[1]-b[3]/2);};window.__ownAt=()=>ownAt&&{id:ownAt.id,seen:!!ownAt.seen};   /* tests */
// tests that count coins exactly: no coin appears on the lawn to be picked up on the way (a walk to the patch found one, 7 Dec)
window.__noGroundCoins=()=>{gcoins.length=0;gcoinNext=Infinity;};
// tests and screenshots: own n copies of a decoration
window.__avAt=(x,y)=>{av.x=x;av.y=y;av.target=null;browseY=null;scrollFling=null;};   /* tests: put you somewhere, the view follows */
window.__decoOwn=(id,n)=>{const w=wallet();w.own=w.own.filter(x=>x!==id).concat(Array(n).fill(id));saveWallet();if(visiting){const v=String(visiting.id||"");visOwn[v]=(visOwn[v]||[]).filter(x=>x!==id).concat(Array(n).fill(id));}return {spots:decoSpots(id),own:ownCount(id),vis:visiting?String(visiting.id):null};};

/* ---------- moving and putting away what you bought (Sisi, 13 Dec 2026) ----------
   "+ Add" -> "Move things": small white arrows mark what you can move. Tap one to pick it up, tap a free spot to set it down.
   "Put away" sends it to the shed (it stays yours); a put-away thing comes back from the bar's "Put back" buttons.
   Bigger things (trampoline, hammock, car...) stay in their place but can be put away. Only in your own garden. */
const ARR_FIXED=[['arch',(x,y)=>Math.abs(x-DECO_AT.arch[0])<24&&y>DECO_AT.arch[1]-40&&y<DECO_AT.arch[1]+4],['tramp',(x,y)=>typeof onTramp==='function'&&onTramp(x,y)],
  ['car',(x,y)=>typeof onCar==='function'&&onCar(x,y)],['ham',(x,y)=>typeof onHam==='function'&&onHam(x,y)],['ice',(x,y)=>typeof onIceCart==='function'&&onIceCart(x,y)],
  ['scope',(x,y)=>typeof onScope==='function'&&onScope(x,y)],['tree',(x,y)=>typeof onTree==='function'&&onTree(x,y)],['gun',(x,y)=>typeof onGunCrate==='function'&&onGunCrate(x,y)],
  ['fire',(x,y)=>typeof onFire==='function'&&onFire(x,y)]];
let arr=null;   /* null, or {hold:null|{id,i,fixed}} */
const arrBar=document.createElement('div');arrBar.id='arrBar';arrBar.hidden=true;document.body.appendChild(arrBar);
const shopName=id=>{const s=SHOP.find(x=>x.id===id);return s?s.n:id;};
const arrShort={line:'Washing line',bench:'Bench',bird:'Birdhouse',flam:'Flamingo',gnome:'Gnome',lant:'Lanterns',arch:'Rose arch',tramp:'Trampoline',car:'Sports car',ham:'Hammock',ice:'Ice cream cart',scope:'Telescope',tree:'Treehouse',gun:'Bubble blaster',fire:'Campfire',sofa:'Sofa',ctab:'Coffee table',pshelf:'Plant shelf',lamp:'Floor lamp',rug:'Rug',poster:'Poster'};
function arrCanStart(){return scene==='garden'&&!visiting&&SHOP.some(s=>s.g==='Garden'&&owns(s.id));}
function arrStart(){if(!arrCanStart())return;arr={hold:null};document.body.classList.add('arranging');arrPaint();}
function arrStop(){arr=null;arrBar.hidden=true;document.body.classList.remove('arranging');}
function arrPaint(){if(!arr||(decoDrag&&decoDrag.moved)){arrBar.hidden=true;return;}   /* while you drag, nothing in the way */arrBar.hidden=false;arrBar.textContent='';const h=arr.hold,w=wallet();
  const line=document.createElement('p');line.className='arrl';
  line.textContent=h?(h.fixed?arrShort[h.id]+' stays where it is.':'Tap where the '+arrShort[h.id].toLowerCase()+' should go.'):'Drag a thing, or tap it.';arrBar.appendChild(line);
  const row=document.createElement('div');row.className='arrb';
  const btn=(t,f,dark)=>{const b=document.createElement('button');b.type='button';b.className='btn'+(dark?' dark':'');b.textContent=t;b.onclick=e=>{e.stopPropagation();f();};row.appendChild(b);return b;};
  if(h){btn('Put away',()=>arrPutAway(h.id,h.i));btn('Cancel',()=>{if(arr.quick){arrStop();return;}arr.hold=null;arrPaint();});}
  else{if(storedIds().length){const st=document.createElement('p');st.className='arrs';st.textContent='Stored';arrBar.appendChild(st);arrBar.appendChild(storedTiles(arrPutBack));}
    btn('Done',arrStop,true);}
  arrBar.appendChild(row);}
function arrPutAway(id,i,fromBin){const w=wallet();w.off=w.off||{};w.off[id]=(w.off[id]||0)+1;
  const at=arr.hold&&arr.hold.at;
  if(id!=='lant'&&w.pl&&w.pl[id]){w.pl[id].splice(i,1);}   /* the others keep their spots */
  saveWallet();try{Sfx.lift();}catch(e){}if(fromBin)binStore(id);else if(at)storeFly(id,at[0],at[1]);if(arr.quick){arrStop();return;}arr.hold=null;arrPaint();}
/* where put-away things go (Sisi, 14 Dec 2026: "besser kenntlich machen, wo man das hingetan hat"): the thing flies as its
   shop sticker in an arc into the "+ Add" button, which hops; "+ Add" then shows a "Stored" row (sticker, name, count),
   the Move bar the same row. Tap one to take it out again. */
/* the washing line is no shop thing, but it goes into the store box and comes back like one (Sisi, 19 Dec 2026) */
const LINE_IT={id:'line',n:'Washing line',g:'Garden'};
const stItem=id=>id==='line'?LINE_IT:SHOP.find(s=>s.id===id);
function storedIds(){const w=wallet();return Object.keys(w.off||{}).filter(id=>w.off[id]>0&&arrShort[id]);}
function storedTiles(pick){const w=wallet(),row=document.createElement('div');row.className='stRow';
  storedIds().forEach(id=>{const it=stItem(id);if(!it)return;const b=document.createElement('button');b.type='button';b.className='stT'+(id==='car'?' wide':id==='tree'?' tall':'');
    b.setAttribute('aria-label','Put back '+arrShort[id]);const n=document.createElement('b');n.textContent=arrShort[id]+(w.off[id]>1?' x'+w.off[id]:'');
    b.append(shopPreview(it,true),n);b.onclick=e=>{e.stopPropagation();pick(id);};row.appendChild(b);});
  return row;}
function storeFly(id,x,y,sx,sy){const it=stItem(id),add=document.getElementById('bAdd');if(!it||!add||add.offsetParent===null)return;
  const cv=shopPreview(it,true);cv.className='stFly'+(id==='car'?' wide':id==='tree'?' tall':'');document.body.appendChild(cv);
  const w=id==='car'?128:id==='tree'?104:64,h=id==='car'?72:id==='tree'?118:52,x0=sx!==undefined?sx-w/2:(x+VX)*S-w/2,y0=sy!==undefined?sy-h/2:(y-camR+OY)*S-h,r=add.getBoundingClientRect(),x1=r.left+r.width/2-w/2,y1=r.top+r.height/2-h/2,t0=performance.now(),D=620;
  const step=now=>{const k=Math.min(1,(now-t0)/D),e=k*k*(3-2*k),lift=Math.min(140,Math.abs(y1-y0)*.5+60)*4*k*(1-k);
    cv.style.left=Math.round(x0+(x1-x0)*e)+'px';cv.style.top=Math.round(y0+(y1-y0)*e-lift)+'px';
    if(k<1){requestAnimationFrame(step);return;}cv.remove();add.classList.remove('stHop');void add.offsetWidth;add.classList.add('stHop');buzz('tap');try{Sfx.stow();}catch(e){}};
  cv.style.left=Math.round(x0)+'px';cv.style.top=Math.round(y0)+'px';requestAnimationFrame(step);}
/* "+ Add" -> a stored thing: a small decoration comes back into your hand (tap where it goes), a big one back to its place */
function storedPick(id){document.getElementById('addM').classList.remove('show');
  if(DECO_MOVE.includes(id)){arrStart();if(!arr)return;arrPutBack(id);if(arr.hold)arr.quick=true;arrPaint();return;}
  const w=wallet();if(!w.off||!w.off[id])return;w.off[id]--;if(!w.off[id])delete w.off[id];if(id==='line'&&w.bg)delete w.bg.line;saveWallet();try{Sfx.yay(.4);}catch(e){}}
function storedMenu(){const m=document.getElementById('addM');if(!m)return;let box=document.getElementById('aStored');
  if(!box){box=document.createElement('div');box.id='aStored';const d=m.querySelector('.dbtns');d.parentNode.insertBefore(box,d.nextSibling);}
  box.textContent='';const ids=visiting?[]:storedIds();box.hidden=!ids.length;if(!ids.length)return;
  const h=document.createElement('p');h.className='arrs';h.textContent='Stored';box.append(h,storedTiles(storedPick));}
function arrPutBack(id){const w=wallet();if(!w.off||!w.off[id])return;w.off[id]--;if(!w.off[id])delete w.off[id];if(id==='line'&&w.bg)delete w.bg.line;saveWallet();
  if(DECO_MOVE.includes(id)){const n=id==='lant'?0:hereCount(id)-1;arr.hold={id,i:n};}   /* back at its usual spot, in your hand: tap where it goes */
  arrPaint();}
function arrSpot(h,x,y){const w=wallet();w.pl=w.pl||{};const L=(w.pl[h.id]||[]).slice();
  const n=h.id==='lant'?6:hereCount(h.id);while(L.length<n)L.push(null);
  L[h.i]=[Math.round(clamp(x,-OX+8,CW+OX-8)),Math.round(clamp(y,170,WORLD_H-6))];w.pl[h.id]=L.slice(0,6);}
/* not on a tree's crown, a bed or the house: it slides to the nearest free spot (Sisi, 24 Dec 2026) */
const arrBad=(x,y)=>{const hs=houseSpan();return treeOver(x,y)||farmTreeBlocked(x,y)||vegBlocked(x,y)||x>hs[0]&&x<hs[1]&&y<159;};
function arrClear(x,y){if(!arrBad(x,y))return [x,y];
  for(let r=3;r<=90;r+=3)for(let k=0;k<16;k++){const a=k/16*Math.PI*2,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;if(u>-OX+8&&u<CW+OX-8&&v>170&&v<WORLD_H-6&&!arrBad(u,v))return [u,v];}return [x,y];}
function arrPlace(x,y){const h=arr.hold;[x,y]=arrClear(clamp(x,-OX+8,CW+OX-8),clamp(y,170,WORLD_H-6));arrSpot(h,x,y);saveWallet();
  sqHit('arr',1);try{Sfx.drop();}catch(e){}buzz('drop');for(let k=0;k<4;k++)spawn({kind:'puff',x:x+(Math.random()*12-6),y:y,vy:-5,life:.4});if(arr.quick){arrStop();return;}arr.hold=null;arrPaint();}
function arrDecoAt(x,y){let best=null,bd=1e9;DECO_MOVE.forEach(id=>decoSpots(id).forEach(([dx,dy],i)=>{const d=Math.abs(x-dx)+Math.abs(y-(dy-8))*.7;
    if(Math.abs(x-dx)<12&&y>dy-28&&y<dy+5&&d<bd){bd=d;best={id,i,fixed:false};}}));return best;}
/* a tap straight on a small decoration in your own garden picks it up (Sisi, 13 Dec 2026: tap the flamingo to move it);
   the next tap sets it down and the move ends by itself ('quick'), Cancel or Put away end it too */
function arrQuickTap(x,y){if(arr||!arrCanStart())return false;const h=arrDecoAt(x,y);if(!h)return false;h.at=[x,y];
  arr={hold:h,quick:true};document.body.classList.add('arranging');av.target=null;buzz('tap');try{Sfx.lift();}catch(e){}arrPaint();return true;}
function arrTap(e){const x=e.clientX/S-VX,y=e.clientY/S+camR-OY;
  if(arr.hold&&!arr.hold.fixed){arrPlace(x,y);return;}
  let best=arrDecoAt(x,y);
  if(!best){const f=ARR_FIXED.find(([id,hit])=>hereOwns(id)&&hit(x,y));if(f)best={id:f[0],i:0,fixed:true};}
  if(best)best.at=[x,y];arr.hold=best;if(best){buzz('tap');try{Sfx.lift();}catch(e){}if(!best.fixed&&e.pointerId!==undefined)decoDragBegin(e,best,true);}arrPaint();}
/* drag and drop (Sisi, 14 Dec 2026): press on a small decoration in your own garden and drag it; it follows your finger and
   lands where you let go (soft click per step, a thunk and a buzz on landing). A press without dragging is still a tap. */
let decoDrag=null;   /* {pid,cx,cy,h,held,moved,lx,ly} */
function decoDragBegin(e,h,held){const sp=decoSpots(h.id)[h.i]||[0,0],x=e.clientX/S-VX,y=e.clientY/S+camR-OY;
  decoDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,h,held,moved:false,lx:0,ly:0,ox:sp[0]-x,oy:sp[1]-y};   /* keep where you grabbed it: no jump */try{cvs.setPointerCapture(e.pointerId);}catch(er){}}
function decoDragDown(e){if(arr||!arrCanStart()||!e.isPrimary)return false;const x=e.clientX/S-VX,y=e.clientY/S+camR-OY;if(peerAt(x,y))return false;
  const h=arrDecoAt(x,y);if(!h)return false;h.at=[x,y];decoDragBegin(e,h,false);return true;}
cvs.addEventListener('pointermove',e=>{const d=decoDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;
    if(!d.held){arr={hold:d.h,quick:true,drag:true};document.body.classList.add('arranging');av.target=null;try{Sfx.lift();}catch(er){}arrPaint();}
    else{arr.quick=true;arr.drag=true;arrPaint();}
    buzzNow('tap');}
  if(!arr||!arr.hold)return;const x=e.clientX/S-VX+d.ox,y=e.clientY/S+camR-OY+d.oy;
  binShow(true,e);arrSpot(arr.hold,x,y);if(Math.abs(x-d.lx)+Math.abs(y-d.ly)>=10){d.lx=x;d.ly=y;try{Sfx.tick(.2);}catch(er){}}});
cvs.addEventListener('pointerup',e=>{const d=decoDrag;if(!d||d.pid!==e.pointerId)return;decoDrag=null;
  if(d.moved){const inBin=binOver(e);binShow(false);if(arr&&arr.hold){if(inBin){arr.quick=true;arrPutAway(arr.hold.id,arr.hold.i,true);}else arrPlace(e.clientX/S-VX+d.ox,e.clientY/S+camR-OY+d.oy);}return;}
  if(!d.held)gardenDown(e);});   /* no drag: an ordinary tap (picks it up, the next tap sets it down) */
cvs.addEventListener('pointercancel',e=>{const d=decoDrag;if(!d||d.pid!==e.pointerId)return;decoDrag=null;binShow(false);if(d.moved&&arr&&arr.hold){const [x,y]=d.h.at;arrPlace(x,y);}});
/* ---------- the store box (Sisi, 15 Dec 2026: "schnell löschen") ----------
   While you drag a thing, a cardboard box sticker comes up at the bottom. Let go over it and the thing is put away: the box
   gulps, the thing's sticker flies on into "+ Add" (Stored), where a tap brings it back. Nothing is ever lost. */
const BIN_ART=open=>P=>{const C='#c98a52',L='#e2a870',D='#a8714a',K='#6b4430',T='#f6ead2';
  if(open){P(0,1,5,2,L);P(1,0,3,1,L);P(11,1,5,2,L);P(12,0,3,1,L);P(3,3,10,3,K);P(4,4,8,1,'#4a2e20');}
  else{P(1,3,6,2,L);P(9,3,6,2,L);P(2,5,12,1,K);}
  P(2,6,12,9,C);P(2,6,12,1,L);P(12,7,2,8,D);P(7,6,2,9,T);P(7,6,2,1,'#fffdf7');P(2,14,12,1,D);};
const binEl=document.createElement('div');binEl.id='binBox';binEl.hidden=true;
const binImg=document.createElement('img');binImg.alt='';const binWord=document.createElement('b');binWord.textContent='Store';
binEl.append(binImg,binWord);document.body.appendChild(binEl);
let binArt=null;
function binOver(e){if(binEl.hidden)return false;const r=binEl.getBoundingClientRect();return e.clientX>r.left-14&&e.clientX<r.right+14&&e.clientY>r.top-18&&e.clientY<r.bottom+10;}
function binShow(on,e){document.body.classList.toggle('binOn',!!on);if(!on){binEl.hidden=true;binEl.classList.remove('hot');return;}
  if(!binArt)binArt=[hudSticker(BIN_ART(false)),hudSticker(BIN_ART(true))];
  if(binEl.hidden){binEl.hidden=false;binImg.src=binArt[0];binEl.classList.remove('pop');void binEl.offsetWidth;binEl.classList.add('pop');}
  const hot=!!e&&binOver(e);if(hot!==binEl.classList.contains('hot')){binEl.classList.toggle('hot',hot);binImg.src=binArt[hot?1:0];if(hot){buzzNow('tap');try{Sfx.tick(.5);}catch(er){}}}}
/* the box keeps standing a moment and gulps, then the sticker flies on to "+ Add" */
function binStore(id){const r=binEl.getBoundingClientRect(),sx=r.left+r.width/2,sy=r.top+r.height/2-10;
  binEl.hidden=false;binImg.src=(binArt||[])[0]||'';binEl.classList.remove('hot','pop','gulp');void binEl.offsetWidth;binEl.classList.add('gulp');buzz('drop');
  setTimeout(()=>{binEl.hidden=true;binEl.classList.remove('gulp');storeFly(id,0,0,sx,sy);},260);}

/* ---------- cottage furniture you drag (Sisi, 15 Dec 2026, after a cozy room game: "Objekte per drag & drop bewegen",
   then "alles soll ziehbar sein") ----------
   In your own cottage, press on any furniture (the bought sofa, coffee table, plant shelf, floor lamp, the rug, and the
   cottage's own bookshelf, desk, nightstand, bed, wardrobe, record player and plant) and drag: it lifts, follows
   your finger and lands where you let go. It never lands on other furniture or in a doorway: it slides to the nearest free
   spot, or back. Bought things: positions in the coins row hp ({id:[x,y]}, x,y = the thing's foot point); the cottage's own
   (CB in 03-cottage.js): offsets from their usual place in hb ({id:[dx,dy]}). A press without dragging stays a tap. */
const HF_MOVE=['sofa','ctab','pshelf','lamp','rug'];
const HF_AT={sofa:SOFA_AT,ctab:CTAB_AT,pshelf:PSHELF_AT,lamp:[39,170],rug:[106,136]};
/* hit box (to grab it) and foot box (you walk round it), relative to the foot point */
const HF_HIT={sofa:[-23,-24,23,1],ctab:[-11,-15,11,1],pshelf:[0,-37,24,1],lamp:[-6,-40,6,1],rug:[-36,-12,36,12]};
const HF_FOOT={sofa:[-25,-10,25,2],ctab:[-12,-5,12,2],pshelf:[-2,-8,26,2],lamp:[-7,-6,7,3]};
function cleanHp(o){const r={};if(!o||typeof o!=='object')return r;['sofa','ctab','pshelf','lamp','rug'].forEach(k=>{const p=o[k];if(Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)))r[k]=[Math.round(clamp(+p[0],0,212)),Math.round(clamp(+p[1],54,212))];});return r;}
function cleanHb(o){const r={};if(!o||typeof o!=='object')return r;['shelf','desk','night','bed','ward','rec','plant'].forEach(k=>{const p=o[k];if(Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)))r[k]=[Math.round(clamp(+p[0],-212,212)),Math.round(clamp(+p[1],-212,212))];});return r;}
let hfDrag=null;   /* {pid,cx,cy,id,ox,oy,moved,x,y,lx,ly} */
const hfFix=id=>!!CB[id];
const hfHere=id=>hfFix(id)||id==='rug'||hereOwns(id);
const hfStorable=id=>!hfFix(id)&&hereOwns(id);
const hfAt=id=>hfFix(id)?((hereW().hb||{})[id]||[0,0]):(((hereW().hp||{})[id])||HF_AT[id]);
const hfDrawAt=id=>hfDrag&&hfDrag.moved&&hfDrag.id===id?[hfDrag.x,hfDrag.y]:hfAt(id);
function hbOff(id){return hfAt(id);}
/* how a built-in is drawn now: its offset, and 3 px up while you hold it */
function hbDraw(id){const [dx,dy]=hfDrawAt(id),up=hfDrag&&hfDrag.moved&&hfDrag.id===id?3:0;return [dx,dy,up];}
function hbPlace(list){list.forEach(o=>{if(!o.pc)return;const f=o.d,[dx,dy,up]=hbDraw(o.pc);if(!dx&&!dy&&!up)return;o.y+=dy+(up?.5:0);o.d=()=>{g.save();g.translate(dx,dy-up);f();g.restore();};});}
/* where it stands on the floor: one or two boxes */
function hfFeet(id,p,moved){if(hfFix(id))return moved?[hbFoot(id,p)]:hbRects(id,p);const f=HF_FOOT[id];return f?[[p[0]+f[0],p[1]+f[1],p[0]+f[2],p[1]+f[3]]]:[];}
function hfHitBox(id,p){if(hfFix(id)){const h=CB[id].hit;return [h[0]+p[0],h[1]+p[1],h[2]+p[0],h[3]+p[1]];}const h=HF_HIT[id];return [p[0]+h[0],p[1]+h[1],p[0]+h[2],p[1]+h[3]];}
function hfBlocked(x,y){return HF_MOVE.some(id=>{if(!hereOwns(id))return false;return hfFeet(id,hfAt(id)).some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d);});}
/* where it will land (Sisi, 15 Dec 2026, after the room game: "Vorschau wo das Objekt am Ende landet"): a dashed footprint on
   the floor, green where it lands; where it can't stand, a red one under your finger and the green one shows where it slides to */
function dashRect(x0,y0,x1,y1,c){for(let x=x0;x<=x1;x++)if(((x-x0)>>1)%2===0){R(x,y0,1,1,c);R(x,y1,1,1,c);}for(let y=y0;y<=y1;y++)if(((y-y0)>>1)%2===0){R(x0,y,1,1,c);R(x1,y,1,1,c);}}
function dashEll(cx,cy,rx,ry,c){const n=Math.round((rx+ry)*2.2);for(let k=0;k<n;k++)if(k%3!==2){const a=k/n*Math.PI*2;R(Math.round(cx+Math.cos(a)*rx),Math.round(cy+Math.sin(a)*ry),1,1,c);}}
function footMark(id,p,ok){if(!ok)return;   /* calm (Sisi, 15 Dec 2026): only where it lands, no red */const c=ok?'#2f7a3a':'#a83450',l=ok?'#7dc46c':'#e8506c';
  if(id==='rug'){g.globalAlpha=.4;ell(p[0],p[1],36,12,l);g.globalAlpha=1;dashEll(p[0],p[1],36,12,c);return;}
  hfFeet(id,p,true).forEach(([x0,y1,x1,y2])=>{const y0=y1-3;g.globalAlpha=.25;R(x0+1,y0+1,x1-x0-1,y2-y0-1,l);g.globalAlpha=1;dashRect(x0,y0,x1,y2,c);});}
function hfMarks(){const d=hfDrag;if(!d||!d.moved||binEl.classList.contains('hot'))return [];
  const p=d.id==='rug'?[d.x,d.y]:hfNear(d.id,d.x,d.y),L=[];
  if(!p||p[0]!==d.x||p[1]!==d.y)L.push({y:d.id==='rug'?-60:997,d:()=>footMark(d.id,[d.x,d.y],false)});
  L.push({y:d.id==='rug'?-59:998,d:()=>footMark(d.id,p||hfAt(d.id),true)});return L;}
function hfList(nt){return hfMarks().concat(HF_MOVE.filter(id=>id!=='rug'&&hereOwns(id)).map(id=>{const [x,y]=hfDrawAt(id),up=hfDrag&&hfDrag.moved&&hfDrag.id===id?3:0;
  return {y:y+(up?.5:0),d:()=>{if(up&&binEl.classList.contains('hot'))return;   /* over the box: it is already going in */if(up){g.globalAlpha=.22;ell(x+(id==='pshelf'?12:0),y,id==='sofa'?22:12,3,'#3a2416');g.globalAlpha=1;}const yy=y-up;
    if(id==='sofa')drawSofa(x,yy);else if(id==='ctab')drawCoffeeTable(x,yy);else if(id==='pshelf')drawPlantShelf(x,yy);
    else{g.save();g.translate(x-39,yy-130);drawFloorLamp(nt>.3);g.restore();}}};}));}
/* may a thing stand here? inside the room, out of the doorways, off every other piece of furniture */
function hfFree(id,x,y){if(id==='rug')return true;const fix=hfFix(id),moved=!fix||x||y,A=hfFeet(id,[x,y],moved);
  const ov=(a,b)=>a[0]<b[2]-3&&a[2]>b[0]+3&&a[1]<b[3]-3&&a[3]>b[1]+3;   /* a few pixels may touch, as the cottage's own pieces do */
  for(const a of A){if(moved&&(a[0]<3||a[2]>RW-3||a[1]<(fix?WALL-16:WALL)||a[3]>RH-3))return false;
    if(ov(a,[RW/2-15,RH-26,RW/2+15,RH+4])||!KITCHEN_OFF&&ov(a,[RW-34,KDOOR.y0-8,RW+4,KDOOR.y1+6]))return false;
    if(xmasOn()&&id!=='plant'){const [px,py]=hfAt('plant');if(ov(a,[180+px,178+py,210+px,190+py]))return false;}
    for(const o of CB_IDS.concat(HF_MOVE))if(o!==id&&o!=='rug'&&hfHere(o)&&hfFeet(o,hfAt(o)).some(b=>ov(a,b)))return false;}
  return true;}
function hfClamp(id,x,y){const h=hfHitBox(id,[0,0]);
  if(hfFix(id)){const f=hbFoot(id,[0,0]);return [Math.round(clamp(x,3-h[0],RW-3-h[2])),Math.round(clamp(y,WALL-16-f[1],RH-3-f[3]))];}
  return [Math.round(clamp(x,8-h[0],RW-8-h[2])),Math.round(clamp(y,WALL+(id==='rug'?14:4),RH-(id==='rug'?14:4)))];}
function hfNear(id,x,y){if(hfFree(id,x,y))return [x,y];
  for(let r=3;r<=48;r+=3)for(let k=0;k<16;k++){const a=k/16*Math.PI*2,p=hfClamp(id,x+Math.cos(a)*r,y+Math.sin(a)*r*.7);if(hfFree(id,p[0],p[1]))return p;}return null;}
function hfAtPoint(lx,ly){let best=null,by=-1e9;
  CB_IDS.concat(HF_MOVE).forEach(id=>{if(!hfHere(id))return;const p=hfAt(id),h=hfHitBox(id,p);
    const inside=id==='rug'?Math.hypot((lx-p[0])/36,(ly-p[1])/12)<1:lx>=h[0]&&lx<=h[2]&&ly>=h[1]&&ly<=h[3];
    const key=id==='rug'?-1e6:h[3];if(inside&&key>by){by=key;best=id;}});return best;}   /* the front-most; the rug only where nothing stands */
function hfDragDown(e){if(scene!=='house'||hroom!==0||visiting||napping||deskSit||!e.isPrimary)return false;
  const lx=e.clientX/S-RX,ly=e.clientY/S-RY;if(Math.hypot(lx-av.x,(ly-av.y+10)*.8)<7)return false;   /* tapping yourself stays yours */
  const id=hfAtPoint(lx,ly);if(!id)return false;const [x,y]=hfAt(id);
  hfDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,id,ox:x-lx,oy:y-ly,moved:false,x,y,lx:x,ly:y};try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
cvs.addEventListener('pointermove',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;av.target=null;try{Sfx.lift();}catch(er){}buzzNow('tap');}
  [d.x,d.y]=hfClamp(d.id,e.clientX/S-RX+d.ox,e.clientY/S-RY+d.oy);if(hfStorable(d.id))binShow(true,e);
  if(Math.abs(d.x-d.lx)+Math.abs(d.y-d.ly)>=10){d.lx=d.x;d.ly=d.y;try{Sfx.tick(.2);}catch(er){}}});
cvs.addEventListener('pointerup',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;
  if(!d.moved){gardenDown(e);return;}   /* no drag: an ordinary tap */
  const inBin=hfStorable(d.id)&&binOver(e);binShow(false);const w=wallet();
  if(inBin){w.off=w.off||{};w.off[d.id]=(w.off[d.id]||0)+1;saveWallet();try{Sfx.lift();}catch(er){}binStore(d.id);return;}
  const p=hfNear(d.id,d.x,d.y);
  if(p){const k=hfFix(d.id)?'hb':'hp';w[k]=w[k]||{};w[k][d.id]=p;saveWallet();try{Sfx.drop();}catch(er){}buzz('drop');
    if(houseBlocked(av.x,av.y)){for(let r=4;r<80;r+=4){if(!houseBlocked(av.x,av.y+r)){av.y+=r;break;}if(!houseBlocked(av.x,av.y-r)){av.y-=r;break;}}}}   /* never stuck inside it */
  else{try{Sfx.tick(.6);}catch(er){}}});   /* no room anywhere near: back where it was */
cvs.addEventListener('pointercancel',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;binShow(false);});
window.__hf={at:id=>hfAt(id).slice(),drag:()=>hfDrag?{id:hfDrag.id,moved:hfDrag.moved}:null,free:(id,x,y)=>hfFree(id,x,y),
  screen:id=>{const h=hfHitBox(id,hfAt(id));return [((h[0]+h[2])/2+RX)*S,((h[1]+h[3])/2+RY)*S];}};
/* ---------- the big garden things you drag (Sisi, 15 Dec 2026: "alles soll ziehbar sein") ----------
   Trampoline, sports car, rose arch, bubble blaster, campfire, hammock, ice cream cart, telescope and treehouse: in your own
   garden press on one and drag. A dashed footprint shows where it lands (green), or red where it can't stand (water, beds,
   paths of other things) and the green one where it slides to. Into the store box at the bottom: put away. Offsets from their
   usual place in the coins row bg ({id:[dx,dy]}); each frame bigApply() moves their spots (DECO_AT, FIRE, HAM...) there. */
/* Sisi, 15 Dec 2026: "will generell dass alles movable ist auch Vogelscheuche auch wippe": the garden's own things move too.
   They can't go into the store box, and you hold them a moment before they lift (a swipe over the pool still scrolls). */
const BIG_FIX={
  ws:{a:()=>[WS.x,WS.y],s:(x,y)=>{WS.x=x;WS.y=y;},f:[-34,-4,34,3],hit:(x,y)=>onSeesaw(x,y),busy:()=>wsSeat!==null},
  pool:{a:()=>[POOL.x0,POOL.y0],s:(x,y)=>{const w=POOL.x1-POOL.x0,h=POOL.y1-POOL.y0,bx=BOARD.x0-POOL.x0,bw=BOARD.x1-BOARD.x0,by=BOARD.y-POOL.y0;
    POOL.x0=x;POOL.y0=y;POOL.x1=x+w;POOL.y1=y+h;BOARD.x0=x+bx;BOARD.x1=x+bx+bw;BOARD.y=y+by;},f:[-8,-8,74,44],
    hit:(x,y)=>x>POOL.x0-7&&x<BOARD.x1+1&&y>POOL.y0-8&&y<POOL.y1+7,busy:()=>!!(av.swim||av.jump)||onIce(av.x,av.y)},
  slide:{a:()=>[SL.x,SL.y],s:(x,y)=>{SL.x=x;SL.y=y;},f:[-28,-6,34,3],hit:(x,y)=>onSlide(x,y),busy:()=>!!slide},
  mail:{a:()=>[MAILBOX.x,MAILBOX.y],s:(x,y)=>{MAILBOX.x=x;MAILBOX.y=y;},f:[-8,-4,11,2],hit:(x,y)=>mailboxAt(x,y)},
  comp:{a:()=>[COMP.x,COMP.y],s:(x,y)=>{COMP.x=x;COMP.y=y;},f:[-14,-6,19,2],hit:(x,y)=>x>COMP.x-14&&x<COMP.x+19&&y>COMP.y-24&&y<COMP.y+2},
  scare:{a:()=>LV_SPOT.scare,s:(x,y)=>{LV_SPOT.scare[0]=x;LV_SPOT.scare[1]=y;},f:[-10,-4,10,2],on:()=>lvHere()>=2,hit:(x,y)=>Math.abs(x-LV_SPOT.scare[0])<12&&y>LV_SPOT.scare[1]-26&&y<LV_SPOT.scare[1]+3},
  hive:{a:()=>LV_SPOT.hive,s:(x,y)=>{LV_SPOT.hive[0]=x;LV_SPOT.hive[1]=y;},f:[-10,-4,10,2],on:()=>lvHere()>=4,hit:(x,y)=>Math.abs(x-LV_SPOT.hive[0])<12&&y>LV_SPOT.hive[1]-26&&y<LV_SPOT.hive[1]+3},
  ggnome:{a:()=>LV_SPOT.ggnome,s:(x,y)=>{LV_SPOT.ggnome[0]=x;LV_SPOT.ggnome[1]=y;},f:[-10,-4,10,2],on:()=>lvHere()>=10,hit:(x,y)=>Math.abs(x-LV_SPOT.ggnome[0])<12&&y>LV_SPOT.ggnome[1]-26&&y<LV_SPOT.ggnome[1]+3},
  crate:{a:()=>[VCRATE.x,VCRATE.y],s:(x,y)=>{VCRATE.x=x;VCRATE.y=y;},f:[-14,-5,14,2],hit:(x,y)=>vgCrateAt(x,y)},
  bush:{a:()=>[VBUSH.x,VBUSH.y],s:(x,y)=>{VBUSH.x=x;VBUSH.y=y;},f:[-10,-5,10,2],on:()=>VBUSH_ON,hit:(x,y)=>vgBushAt(x,y)},
  stand:{a:()=>[CAT_STAND.x,CAT_STAND.y],s:(x,y)=>{CAT_STAND.x=x;CAT_STAND.y=y;},f:[-10,-4,10,2],on:()=>CAT_STAND_ON,hit:(x,y)=>catStandAt(x,y)},
  grill:{a:()=>[GRILL.x,GRILL.y],s:(x,y)=>{GRILL.x=x;GRILL.y=y;},f:[-9,-4,9,2],hit:(x,y)=>grillAt(x,y)},
  tractor:{a:()=>[TRAC.x,TRAC.y],s:(x,y)=>{TRAC.x=x;TRAC.y=y;},f:[-22,-6,22,2],busy:()=>tracBusy(),hit:(x,y)=>onTractor(x,y)},
  abed:{a:()=>[ABED.x,ABED.y],s:(x,y)=>{ABED.x=x;ABED.y=y;},f:[-24,-9,24,6],on:()=>!!abedKind(),hit:(x,y)=>abedHit(x,y)},
  bucket:{a:()=>[BUCKET.x,BUCKET.y],s:(x,y)=>{BUCKET.x=x;BUCKET.y=y;},f:[-7,-4,7,2],hit:(x,y)=>bucketAt(x,y)},
  /* the washing line (Sisi, 16 Dec 2026: "Wäscheleine soll auch verschiebbar sein"): both lines and the basket move together;
     its foot covers the second line once that one is up (BIG_FOOT.line) */
  line:{a:()=>[CLN.x0,CLN.rows[0]],s:(x,y)=>{const dx=x-CLN.x0,dy=y-CLN.rows[0];CLN.x0+=dx;CLN.x1+=dx;CLN.bx+=dx;CLN.rows[0]+=dy;CLN.rows[1]+=dy;CLN.by+=dy;},
    on:()=>!lineOff(),hit:(x,y)=>onLine(x,y)}};
const BIG_IDS=['tramp','car','arch','gun','fire','ham','ice','scope','tree',...Object.keys(BIG_FIX)];
/* foot box per thing, relative to its anchor (what blocks you, and the footprint you see) */
const BIG_FOOT={tramp:[-17,-8,17,2],car:[-22,-6,22,3],arch:[-21,-4,21,2],gun:[-8,-4,8,1],fire:[-22,-7,22,1],ham:[-3,-4,47,2],ice:[-15,-6,15,3],scope:[-6,-4,6,2],tree:[-28,-8,28,3]};
Object.keys(BIG_FIX).forEach(k=>{BIG_FOOT[k]=BIG_FIX[k].f;});
Object.defineProperty(BIG_FOOT,'line',{get:()=>[-4,lineRows()>1?-40:-27,94,2]});   /* the washing line: its second line only once it is up */
function cleanBg(o){const r={};if(!o||typeof o!=='object')return r;BIG_IDS.forEach(k=>{const p=o[k];if(Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)))r[k]=[Math.round(clamp(+p[0],-400,400)),Math.round(clamp(+p[1],-900,900))];});return r;}
let bigBase=null,bigDrag=null,bigOver=null;   /* bigDrag: {pid,cx,cy,id,o0,dx,dy,moved,land,lk} */
function bigAnchor(id){switch(id){case 'tramp':return DECO_AT.tramp;case 'car':return DECO_AT.car;case 'arch':return DECO_AT.arch;case 'gun':return GUN_AT;
  case 'fire':return [FIRE.x,FIRE.y];case 'ham':return [HAM.x0,HAM.y];case 'ice':return [ICE.x,ICE.y];case 'scope':return [SCOPE.x,SCOPE.y];case 'tree':return [TREE.x,TREE.y];}return BIG_FIX[id]?BIG_FIX[id].a():[0,0];}
function bigSet(id,x,y){switch(id){case 'tramp':DECO_AT.tramp[0]=x;DECO_AT.tramp[1]=y;break;case 'car':DECO_AT.car[0]=x;DECO_AT.car[1]=y;break;case 'arch':DECO_AT.arch[0]=x;DECO_AT.arch[1]=y;break;
  case 'gun':GUN_AT[0]=x;GUN_AT[1]=y;break;case 'fire':FIRE.x=x;FIRE.y=y;{const k=gsty().camp?SV_SEAT:14;FIRE_SEATS[0][0]=x+k;FIRE_SEATS[0][1]=y-2;FIRE_SEATS[1][0]=x-k;}FIRE_SEATS[1][1]=y-2;break;
  case 'ham':{const w=bigBase.ham[2];HAM.x0=x;HAM.x1=x+w;HAM.y=y;HAM_MID=x+w/2;break;}case 'ice':ICE.x=x;ICE.y=y;break;case 'scope':SCOPE.x=x;SCOPE.y=y;break;case 'tree':TREE.x=x;TREE.y=y;break;default:if(BIG_FIX[id])BIG_FIX[id].s(x,y);}}
const bigOff=id=>id==='fire'&&gsty().camp?[FOUNT.x-bigBase.fire[0],FOUNT.y+4-bigBase.fire[1]]:bigOver&&bigOver[id]||(bigDrag&&bigDrag.moved&&bigDrag.on!==false&&bigDrag.id===id?[bigDrag.dx,bigDrag.dy]:((hereW().bg||{})[id]||id==='abed'&&abedAuto||[0,0]));
function bigApply(){if(!bigBase){bigBase={};BIG_IDS.forEach(id=>{const a=bigAnchor(id);bigBase[id]=[a[0],a[1]];});bigBase.ham[2]=HAM.x1-HAM.x0;}
  BIG_IDS.forEach(id=>{const [dx,dy]=bigOff(id),b=bigBase[id];bigSet(id,b[0]+dx,b[1]+dy);});}
const bigStorable=id=>!BIG_FIX[id]||id==='line';   /* of the garden's own things only the washing line goes into the store box */
const bigBusy=id=>BIG_FIX[id]?!!(BIG_FIX[id].busy&&BIG_FIX[id].busy()):id==='tramp'?!!tramp:id==='car'?!!(drive||carBusy):id==='gun'?!!gun:id==='fire'?fireSeat!==null:id==='ham'?hamOn:id==='tree'?!!climb:false;
/* may it stand there? every point of its foot on open ground: not in the water, the pool, the beds, the house or another thing */
function bigFree(id,dx,dy){const b=bigBase[id],f=BIG_FOOT[id],x0=b[0]+dx+f[0],x1=b[0]+dx+f[2],y0=b[1]+dy+f[1],y1=b[1]+dy+f[3];
  if(x0<-OX+8||x1>CW+OX-8||y0<160||y1>WORLD_H-6)return false;
  bigOver={[id]:[-5000,-5000]};bigApply();   /* itself out of the way while we look */
  let ok=true;for(let x=x0;x<=x1&&ok;x+=Math.max(1,Math.min(6,x1-x0)))for(let y=y0;y<=y1;y+=Math.max(1,Math.min(5,y1-y0))){if(blocked(x,y)||isWater(x,y)||inPond(x,y,4)){ok=false;break;}}
  if(ok&&[f[0],0,f[2]].some(a=>treeOver(b[0]+dx+a,b[1]+dy)))ok=false;   /* never hidden behind a tree's crown */
  if(ok&&id!=='arch'){const g0=(y0+y1)/2;if(g0>396&&g0<420&&!(x0>105&&x1<135))ok=false;
    if(BIG_FIX[id]&&y1>398&&y0<424&&!(x0>105&&x1<135))ok=false;
    if(BIG_FIX[id]&&x1>110&&x0<130&&y1>410&&y0<DOCK.y0+2)ok=false;}   /* and not on the path down to the jetty */   /* nothing of the garden's own on or right under the hedge */
  bigOver=null;bigApply();return ok;}
function bigNear(id,dx,dy){if(bigFree(id,dx,dy))return [dx,dy];
  for(let r=4;r<=60;r+=4)for(let k=0;k<12;k++){const a=k/12*Math.PI*2,p=[Math.round(dx+Math.cos(a)*r),Math.round(dy+Math.sin(a)*r*.7)];if(bigFree(id,p[0],p[1]))return p;}return null;}
function bigAt(x,y){const f=ARR_FIXED.find(([id,hit])=>!(id==='fire'&&gsty().camp)&&BIG_IDS.includes(id)&&hereOwns(id)&&hit(x,y));if(f)return f[0];
  return Object.keys(BIG_FIX).find(id=>{const F=BIG_FIX[id];return (!F.on||F.on())&&F.hit(x,y);})||null;}
function bigDragDown(e){if(scene!=='garden'||visiting||!myId||!e.isPrimary)return false;const x=e.clientX/S-VX,y=e.clientY/S+camR-OY;if(peerAt(x,y))return false;
  const id=bigAt(x,y);if(!id||bigBusy(id))return false;const o=bigOff(id);
  if(BIG_FIX[id]){   /* the garden's own things: hold, then drag; before that a swipe scrolls and a tap is a tap */
    const d=bigDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY,id,o0:o.slice(),dx:o[0],dy:o[1],moved:false,on:false,land:null,lk:''};
    d.tm=setTimeout(()=>{if(bigDrag!==d||Math.hypot(d.lx-d.cx,d.ly-d.cy)>6||scene!=='garden'||bigBusy(id))return;
      d.on=true;d.moved=true;travelTouch=null;browseY=null;av.target=null;buzzNow('tap');try{Sfx.lift();}catch(er){}d.land=[d.dx,d.dy];},VB_HOLD);
    return false;}
  bigDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,id,o0:o.slice(),dx:o[0],dy:o[1],moved:false,land:null,lk:''};try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
cvs.addEventListener('pointermove',e=>{const d=bigDrag;if(!d||d.pid!==e.pointerId)return;
  if(d.on===false){d.lx=e.clientX;d.ly=e.clientY;if(Math.hypot(d.lx-d.cx,d.ly-d.cy)>6){clearTimeout(d.tm);bigDrag=null;}return;}
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;av.target=null;try{Sfx.lift();}catch(er){}buzzNow('tap');}
  const nx=Math.round(d.o0[0]+(e.clientX-d.cx)/S),ny=Math.round(d.o0[1]+(e.clientY-d.cy)/S);if(bigStorable(d.id))binShow(true,e);
  if(Math.abs(nx-d.dx)+Math.abs(ny-d.dy)>=10)try{Sfx.tick(.2);}catch(er){}
  d.dx=nx;d.dy=ny;const k=nx+','+ny;if(k!==d.lk){d.lk=k;d.land=bigNear(d.id,nx,ny);}});
cvs.addEventListener('pointerup',e=>{const d=bigDrag;if(!d||d.pid!==e.pointerId)return;bigDrag=null;clearTimeout(d.tm);
  if(d.on===false)return;   /* not held long enough: the travel touch makes it a tap or a swipe */
  if(!d.moved){gardenDown(e);return;}   /* no drag: an ordinary tap (sit on it, ride it...) */
  const inBin=bigStorable(d.id)&&binOver(e);binShow(false);const w=wallet();
  if(inBin){w.off=w.off||{};w.off[d.id]=d.id==='line'?1:(w.off[d.id]||0)+1;saveWallet();try{Sfx.lift();}catch(er){}binStore(d.id);return;}
  const p=bigNear(d.id,d.dx,d.dy);
  if(p){w.bg=w.bg||{};w.bg[d.id]=p;saveWallet();try{Sfx.drop();}catch(er){}buzz('drop');const b=bigBase[d.id];
    for(let i=0;i<6;i++)spawn({kind:'puff',x:b[0]+p[0]+(Math.random()*24-12),y:b[1]+p[1],vy:-5,life:.4});
    if(blocked(av.x,av.y)){for(let r=4;r<60;r+=4){if(!blocked(av.x,av.y+r)){av.y+=r;break;}if(!blocked(av.x,av.y-r)){av.y-=r;break;}}}}
  else{try{Sfx.tick(.6);}catch(er){}}});
cvs.addEventListener('pointercancel',e=>{const d=bigDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);bigDrag=null;binShow(false);});
function bigMarks(){const d=bigDrag;if(!d||!d.moved||binEl.classList.contains('hot'))return [];const b=bigBase[d.id],f=BIG_FOOT[d.id],L=[];
  const mark=(dx,dy,ok)=>{const c=ok?'#2f7a3a':'#a83450',l=ok?'#7dc46c':'#e8506c',x0=b[0]+dx+f[0],y0=b[1]+dy+f[1]-2,x1=b[0]+dx+f[2],y1=b[1]+dy+f[3];
    g.globalAlpha=.25;R(x0+1,y0+1,x1-x0-1,y1-y0-1,l);g.globalAlpha=1;dashRect(x0,y0,x1,y1,c);};
  if(d.land)L.push({y:9998,d:()=>mark(d.land[0],d.land[1],true)});return L;}
window.__big={at:id=>bigOff(id).slice(),anchor:id=>bigAnchor(id).slice(),screen:id=>{const a=bigAnchor(id),f=BIG_FOOT[id];return window.__garden(a[0]+(f[0]+f[2])/2,a[1]-6);},free:(id,dx,dy)=>bigFree(id,dx,dy)};
/* ---------- vegetable beds you drag (Sisi, 15 Dec 2026: "Will Beete auch verschieben können") ----------
   In your own garden hold a built bed for a moment (a quick swipe still scrolls the view, a tap still sows or harvests):
   it lifts with a buzz, then follows your finger with everything growing in it. The dashed footprint shows where it lands
   (green) or can't (red: on another bed or lot, the barn, the pond...), then it slides to the nearest free spot. Offsets
   from the bed's usual place in the coins row vb ({k:[dx,dy]}); vbApply() moves VBEDS and VPLOTS there every frame. */
const VB_HOLD=380;   /* the garden's own things */
const VB_BED=900;   /* a bed waits longer: the finger often rests on a plot before it swipes across several (Sisi, 25 Dec 2026) */
function cleanVb(o){const r={};if(!o||typeof o!=='object')return r;for(let k=0;k<6;k++){const p=o[k];if(Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)))r[k]=[Math.round(clamp(+p[0],-300,300)),Math.round(clamp(+p[1],-500,500))];}return r;}
let vbBase=null,vbDrag=null,vbOver=null;   /* vbDrag: {pid,k,cx,cy,lx,ly,o0,dx,dy,on,land,lk,tm} */
let vbAuto={key:'',k:-1,o:[0,0]};   /* the next lot steps aside when a moved bed stands on its spot */
const vbRawOffset=k=>vbOver&&vbOver[k]||(vbDrag&&vbDrag.on&&vbDrag.k===k?[vbDrag.dx,vbDrag.dy]:((hereW().vb||{})[k]||(vbAuto.k===k?vbAuto.o:[0,0])));
// Snap only slight offsets in this theme. Keep intentional moves and stored positions intact.
function vbOff(k){
  const p=vbRawOffset(k);
  if(!vbBase||vbDrag?.on||vbOver||gsty().id!=='gsgoth'||Math.max(Math.abs(p[0]),Math.abs(p[1]))>8||(!p[0]&&!p[1]))return p;
  const [x,y]=vbBase[k];
  for(let i=0;i<Math.min(vgBeds()+1,vbBase.length);i++){
    if(i===k)continue;
    const [dx,dy]=vbRawOffset(i);
    if(Math.abs(x-vbBase[i][0]-dx)<VBW+4&&Math.abs(y-vbBase[i][1]-dy)<VBH+4)return p;
  }
  return [0,0];
}
function vbLotAside(){const nb=vgBeds();if(nb>=VBEDS.length||vbDrag&&vbDrag.on||vbOver){return;}const vb=hereW().vb||{},key=nb+JSON.stringify(vb);if(vbAuto.key===key)return;
  vbAuto={key,k:-1,o:[0,0]};if(vb[nb])return;const P=VBEDS[nb];
  let hit=false;for(let o=0;o<nb;o++){const q=VBEDS[o];if(P.x0<q.x1+4&&P.x1>q.x0-4&&P.y0<q.y1+4&&P.y1>q.y0-4)hit=true;}
  if(hit){const p=vbNear(nb,0,0);if(p)vbAuto={key,k:nb,o:p};}vbApply();}
function vbApply(){if(!vbBase)vbBase=VBEDS.map(b=>[b.x0,b.y0]);
  VBEDS.forEach((b,k)=>{const [dx,dy]=vbOff(k),x0=vbBase[k][0]+dx,y0=vbBase[k][1]+dy;b.x0=x0;b.y0=y0;b.x1=x0+VBW;b.y1=y0+VBH;
    for(let j=0;j<6;j++){const p=VPLOTS[k*6+j];p[0]=x0+15+(j%3)*VG_STEP;p[1]=y0+15+Math.floor(j/3)*VG_STEP;}});}
function vbTick(){vbApply();if(scene==='garden')vbLotAside();}
function vbAt(x,y){const nb=vgBeds();for(let k=0;k<nb;k++){const b=VBEDS[k];if(x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1+2)return k;}return -1;}
/* may the bed stand there? on open farm ground, off the other beds and lots, off the barn, the crate, the pond */
function vbFree(k,dx,dy){const b=vbBase[k],x0=b[0]+dx,y0=b[1]+dy,x1=x0+VBW,y1=y0+VBH;
  if(x0<-OX+4||x1>CW+OX-4||y0<VZONE.y0+20||y1>WORLD_H-8)return false;
  for(let o=0;o<=Math.min(vgBeds(),VBEDS.length-1);o++){if(o===k)continue;   /* built beds and the next lot (the one with the sign) */const q=VBEDS[o];if(x0<q.x1+4&&x1>q.x0-4&&y0<q.y1+4&&y1>q.y0-4)return false;}
  vbOver={[k]:[-5000,-5000]};vbApply();
  let ok=true;for(let x=x0;x<=x1&&ok;x+=10)for(let y=y0;y<=y1+2;y+=10){if(blocked(x,y)||inPond(x,y,4)){ok=false;break;}}
  vbOver=null;vbApply();return ok;}
function vbNear(k,dx,dy){if(vbFree(k,dx,dy))return [dx,dy];
  for(let r=6;r<=126;r+=6)for(let n=0;n<16;n++){const a=n/16*Math.PI*2,p=[Math.round(dx+Math.cos(a)*r),Math.round(dy+Math.sin(a)*r)];if(vbFree(k,p[0],p[1]))return p;}return null;}
function vbDown(e){if(scene!=='garden'||visiting||!myId||!e.isPrimary||vgPull)return;const x=e.clientX/S-VX,y=e.clientY/S+camR-OY;if(peerAt(x,y))return;
  const k=vbAt(x,y);if(k<0)return;const o=(wallet().vb||{})[k]||[0,0];
  vbDrag={pid:e.pointerId,k,cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY,o0:o.slice(),dx:o[0],dy:o[1],on:false,land:null,lk:''};
  const d=vbDrag;d.tm=setTimeout(()=>{if(vbDrag!==d||Math.hypot(d.lx-d.cx,d.ly-d.cy)>6||scene!=='garden')return;
    d.on=true;travelTouch=null;browseY=null;av.target=null;buzzNow('tap');try{Sfx.lift();}catch(er){}d.land=[d.dx,d.dy];sqHit('vb'+k,1);},VB_BED);}
cvs.addEventListener('pointermove',e=>{const d=vbDrag;if(!d||d.pid!==e.pointerId)return;d.lx=e.clientX;d.ly=e.clientY;
  if(!d.on){if(Math.hypot(d.lx-d.cx,d.ly-d.cy)>6){clearTimeout(d.tm);vbDrag=null;}return;}   /* moved before the hold: a swipe */
  const nx=Math.round(d.o0[0]+(e.clientX-d.cx)/S),ny=Math.round(d.o0[1]+(e.clientY-d.cy)/S);
  if(Math.abs(nx-d.dx)+Math.abs(ny-d.dy)>=10)try{Sfx.tick(.2);}catch(er){}
  d.dx=nx;d.dy=ny;const key=nx+','+ny;if(key!==d.lk){d.lk=key;d.land=vbNear(d.k,nx,ny);}});
cvs.addEventListener('pointerup',e=>{const d=vbDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);vbDrag=null;if(!d.on)return;
  if(Math.hypot(d.dx-d.o0[0],d.dy-d.o0[1])<4)return;   /* only held, not dragged: it stays exactly where it was */
  const p=vbNear(d.k,d.dx,d.dy),w=wallet();
  if(p){w.vb=w.vb||{};w.vb[d.k]=p;saveWallet();try{Sfx.drop();}catch(er){}buzz('drop');const b=vbBase[d.k];
    for(let i=0;i<8;i++)spawn({kind:'puff',x:b[0]+p[0]+Math.random()*VBW,y:b[1]+p[1]+VBH,vy:-5,life:.4});
    if(blocked(av.x,av.y)){for(let r=4;r<80;r+=4){if(!blocked(av.x,av.y+r)){av.y+=r;break;}if(!blocked(av.x,av.y-r)){av.y-=r;break;}}}}
  else{try{Sfx.tick(.6);}catch(er){}}});
cvs.addEventListener('pointercancel',e=>{const d=vbDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);vbDrag=null;});
function vbMarks(){const d=vbDrag,b=vbBase[d.k],L=[];
  const mark=(dx,dy,ok)=>{const c=ok?'#2f7a3a':'#a83450',l=ok?'#7dc46c':'#e8506c',x0=b[0]+dx-1,y0=b[1]+dy-1,x1=x0+VBW+2,y1=y0+VBH+3;
    g.globalAlpha=.25;R(x0+1,y0+1,x1-x0-1,y1-y0-1,l);g.globalAlpha=1;dashRect(x0,y0,x1,y1,c);};
  if(d.land)L.push({y:9998,d:()=>mark(d.land[0],d.land[1],true)});return L;}
window.__vb={at:k=>vbOff(k).slice(),rect:k=>{const b=VBEDS[k];return [b.x0,b.y0,b.x1,b.y1];},free:(k,dx,dy)=>vbFree(k,dx,dy),
  screen:k=>{const b=VBEDS[k];return window.__garden((b.x0+b.x1)/2,(b.y0+b.y1)/2);},hold:VB_BED};
function arrMarks(t){if(scene==='garden'&&bigDrag&&bigDrag.on!==false)return bigMarks();if(scene==='garden'&&vbDrag&&vbDrag.on)return vbMarks();if(!arr||scene!=='garden')return [];const L=[],bob=Math.floor(t*3)%2;
  if(decoDrag&&decoDrag.moved&&arr.hold&&!binEl.classList.contains('hot')){const h=arr.hold,sp=decoSpots(h.id)[h.i];
    if(sp){const [x,y]=sp,rx=h.id==='bench'?13:h.id==='flam'?6:h.id==='lant'?3:6,ry=h.id==='bench'?3:2;L.push({y:999,d:()=>{g.globalAlpha=.3;ell(x,y,rx+2,ry+1,'#2a2430');g.globalAlpha=1;dashEll(x,y,rx+2,ry+1,'#fffdf7');}});}}
  DECO_MOVE.forEach(id=>decoSpots(id).forEach(([x,y],i)=>{const on=arr.hold&&arr.hold.id===id&&(id==='lant'||arr.hold.i===i);if(arr.hold&&!on)return;
    const ty=y-(id==='bird'?34:id==='lant'?26:id==='flam'?30:id==='gnome'?28:16)-bob;L.push({y:998,d:()=>{R(x-2,ty,5,1,'#2a2430');R(x-1,ty+1,3,1,'#2a2430');R(x,ty+2,1,1,'#2a2430');R(x-1,ty,3,1,on?'#ffd23f':'#fffdf7');R(x,ty+1,1,1,on?'#ffd23f':'#fffdf7');}});}));
  return L;}
window.__arr={start:arrStart,stop:arrStop,state:()=>arr?{hold:arr.hold,quick:!!arr.quick}:null,spots:id=>decoSpots(id),pick:storedPick,off:()=>Object.assign({},wallet().off||{})};
