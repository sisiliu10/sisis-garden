/* ================= plants you sow (Sisi, 11 Dec 2026) =================
   "The project tracking idea should go everywhere, but I still want to sow single plants and watch them grow." No names,
   no progress you set, no notes, no skills: you pick a seed, it goes into the lawn where you stand (the free spot nearest to
   you in the plant meadow round the fountain) and grows on its own in real time. Watering speeds it up: each watering takes
   a third off the time left, once every half hour per plant. Grown plants stay; tap one, then its shovel bubble, to take it out.
   The old projects and skill beds are no longer drawn (projects() and skills() are empty); their data stays saved.
   Saved in your own row gardens/<uid>/x/flora, public like the vegetable garden, so visitors see your plants (only look).
   The portal build keeps it in the browser. */
const FLORA=[   // ms: time to grow on its own, seed: coins
  {k:'toadstool',ms:10*60e3,seed:2},{k:'sunflower',ms:30*60e3,seed:3},{k:'beet',ms:45*60e3,seed:4},{k:'tea',ms:3600e3,seed:5},
  {k:'lantern',ms:2*3600e3,seed:8},{k:'balloon',ms:2*3600e3,seed:10},{k:'lollipop',ms:3*3600e3,seed:12},{k:'bamboo',ms:4*3600e3,seed:10},
  {k:'flytrap',ms:5*3600e3,seed:14},{k:'plum',ms:6*3600e3,seed:15},{k:'cloud',ms:8*3600e3,seed:20},{k:'tree',ms:24*3600e3,seed:25},
  {k:'crystal',ms:12*3600e3,seed:30},{k:'star',ms:24*3600e3,seed:40},
  // little ones (André, 26 Dec 2026; 10-flora-small.js): close together, no water bubble, you walk through them
  {k:'daisy',ms:5*60e3,seed:1,small:1},{k:'clover',ms:5*60e3,seed:1,small:1},{k:'dandy',ms:10*60e3,seed:2,small:1},{k:'lily',ms:10*60e3,seed:2,small:1},{k:'mushy',ms:15*60e3,seed:2,small:1},{k:'poppy',ms:15*60e3,seed:3,small:1},{k:'tulips',ms:20*60e3,seed:3,small:1},{k:'daff',ms:20*60e3,seed:3,small:1},{k:'forget',ms:30*60e3,seed:3,small:1},{k:'bluelily',ms:30*60e3,seed:4,small:1},{k:'succ',ms:45*60e3,seed:4,small:1},{k:'minirose',ms:3600e3,seed:5,small:1},{k:'cactus',ms:3600e3,seed:5,small:1},
  {k:'bell',ms:3600e3,seed:0,wild:1},{k:'fern',ms:2*3600e3,seed:0,wild:1},{k:'glow',ms:4*3600e3,seed:0,wild:1},   // dug up in the forest (10-ride.js): free, as many as you found
];
const floraBy=k=>FLORA.find(f=>f.k===k);
const flSmall=k=>!!floraBy(k).small,flGapOf=(a,b)=>flSmall(a)?flSmall(b)?11:14:flSmall(b)?14:FL_GAP;   /* two little ones, a little and a big one, two big ones */
const FL_MAX=150,FL_WATER_GAP=30*60e3,FL_GAP=22;   // plants at most (10 until 26 Dec 2026, then 40; André, 28 Dec 2026: "schon wieder alles voll"; the same number in bridge.js), how often one can be watered, how far apart big ones stand
const FL_ZONE={x0:14,x1:226,y0:184,y1:WORLD_H-14};   // the whole garden, meadow to farm (André, 27 Dec 2026: "nicht nur oben"; until then only round the fountain)
const flNow=()=>Date.now()+(window.__flSkip||0);   // the tests can move the clock on
function flClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
  const p=(Array.isArray(o.p)?o.p:[]).filter(q=>q&&typeof q==='object'&&floraBy(q.k==='crocus'?q.k='lily':q.k)&&Number.isFinite(+q.t)&&Number.isFinite(+q.x)&&Number.isFinite(+q.y)).slice(0,FL_MAX)
    .map(q=>({k:q.k,x:Math.round(+q.x),y:Math.round(+q.y),t:Math.floor(+q.t),b:n(q.b,1e10),w:n(q.w,4e12)}));
  const g={};Object.keys(o.g&&typeof o.g==='object'?o.g:{}).slice(0,100).forEach(k=>{if(/^[\w-]{1,64}$/.test(k))g[k]=n(o.g[k],4e12);});
  const s={};FLORA.forEach(f=>{const c=f.wild&&n(o.s&&o.s[f.k],99);if(c)s[f.k]=c;});   // wild plants you haven't sown yet; d: until when the duckling stays
  return {p,v:n(o.v,1e9),g,s,d:n(o.d,4e12),bq:bqClean(o.bq),vs:bqClean(o.vs)};}   // bq, vs: bouquets (10-bouquet.js)
let flMe=null,flMeLoaded=false,flHost=null,flHostId='',flHostAt=0;
const flKey=()=>'garden-flora-'+(myId||'me');
function flMine(){
  if(!flMe){try{flMe=flClean(JSON.parse(localStorage.getItem(flKey())));}catch(e){flMe=flClean(null);}
    if(window.__flora&&myId)window.__flora.load().then(d=>{flMeLoaded=true;if(!d)return;const s=flClean(d);
      if(s.v>flMe.v){flMe=s;try{localStorage.setItem(flKey(),JSON.stringify(s));}catch(e){}}else if(flMe.v>s.v)window.__flora.save(flMe);}).catch(()=>{});}
  return flMe;}
function flSave(){const m=flMine();m.v++;try{localStorage.setItem(flKey(),JSON.stringify(m));}catch(e){}if(window.__flora&&myId)window.__flora.save(m);}
function flHere(){
  if(!visiting)return flMine();
  const id=String(visiting.id||'');if(!id||!window.__flora)return flClean(null);
  if(id!==flHostId||performance.now()-flHostAt>30000){flHostAt=performance.now();if(id!==flHostId){flHostId=id;flHost=null;}
    window.__flora.load(id).then(d=>{if(flHostId===id)flHost=d?flClean(d):flClean(null);}).catch(()=>{});}
  return flHost?fwShow(flHost):flClean(null);}
const flProg=q=>clamp((flNow()-q.t+q.b)/floraBy(q.k).ms,0,1);
function flLeft(q){const s=Math.max(0,Math.ceil((floraBy(q.k).ms-(flNow()-q.t+q.b))/1000));
  if(s<60)return s+' s';const m=Math.ceil(s/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'');}
// the old plant art draws each one: as a plant object with a made-up progress (a grown one as big as a well-kept project was)
const flObj=(q,i)=>{const p=flProg(q);return {id:'fl'+i,slot:i,kind:q.k,progress:p>=1?80:Math.round(p*64),pos:{x:q.x,y:q.y},w:100,t:Date.now(),one:flSmall(q.k)};};
const flName=k=>({fern:'Fern'})[k]||FS_NAME[k]||KIND_LABEL[k]||k;
const flHave=(f,m)=>!f.wild||(m.s[f.k]||0)>0;

/* ---- where a new plant goes: any open grass from the cottage down to the farm, nearest to where you point ----
   Kept clear: whatever stands there (BIG_FOOT), the hedge and its gate, sand, the way down the middle (jetty, tractor between the
   beds), the pond's bank, tree crowns, and round the built beds and the next lot. The lots after that step aside (vbLotAside). */
const flTall=k=>plantTop(flPutObj({k,x:0,y:0}));   /* full grown */
let flSandM={a:null,s:null},flKeepM={t:-1e9,L:[]};
const flSand=(x,y)=>{const a=pthHere();if(flSandM.a!==a)flSandM={a,s:new Set(a)};return flSandM.s.has(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C)));};
function flKeep(){const n=performance.now();if(n-flKeepM.t>200)flKeepM={t:n,L:[bhPlot(BH.x,BH.y)].concat(BIG_IDS.filter(id=>id==='arch'?hereOwns(id):id!=='bake'&&!rigOut(id)&&!(id==='line'&&lineOff())).map(id=>{const [x,y]=bigAnchor(id),f=BIG_FOOT[id];return [x+f[0]-4,y+f[1]-2,x+f[2]+4,y+f[3]+3];}))};return flKeepM.L;}
function flFarmFree(x,y,k){const n=Math.min(vgBeds(),VBEDS.length-1),up=Math.max(18,flTall(k)+4);let end=gsty().id==='gsgoth'?WORLD_H:DOCK.y0;   /* the academy's walk goes on to the fence */
  for(let i=0;i<=n;i++){const b=VBEDS[i];if(x>b.x0-12&&x<b.x1+12&&y>b.y0-20&&y<b.y1+up)return false;end=Math.max(end,b.y1+24);}   /* a tall one below a bed would hide its front row */
  return !(Math.abs(x-120)<15&&y>394&&y<end);}
function flFree(x,y,m,k){k=k||'tree';const r=flSmall(k)?3:6;
  if(x<FL_ZONE.x0||x>FL_ZONE.x1||y<FL_ZONE.y0||y>FL_ZONE.y1)return false;
  if(Math.hypot((x-FOUNT.x)/36,(y-FOUNT.y)/17)<1)return false;
  if(x>36&&x<96&&y<178)return false;   // the cottage's front
  if(Math.abs(x-MAILBOX.x)<16&&y<MAILBOX.y+14)return false;
  if(ALP_FEED_ON&&Math.abs(x-ALP_BOWL.x)<20&&y>ALP_BOWL.y-14&&y<ALP_BOWL.y+22)return false;   /* Mochi's trough (10-alpaca.js) */
  if(y>394&&y<424||inPond(x,y,8)||flSand(x,y)||flKeep().some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])||treeOver(x,y)||!flFarmFree(x,y,k))return false;
  if(blocked(x,y)||blocked(x-r,y)||blocked(x+r,y)||isWater(x,y)||grAt(x,y)>1)return false;   /* nor in the water or on the boards you laid (10-paths.js) */
  return !m.p.some(q=>Math.hypot(q.x-x,(q.y-y)*1.4)<flGapOf(k,q.k));}
/* the free spot nearest to a point: the point itself where it is free */
function flNear(m,ax,ay,k){ax=Math.round(clamp(ax,FL_ZONE.x0,FL_ZONE.x1));ay=Math.round(clamp(ay,FL_ZONE.y0,FL_ZONE.y1));if(flFree(ax,ay,m,k))return [ax,ay];
  for(let d=2;d<=260;d+=d<60?2:6)for(let i=0,n=Math.ceil(d*1.6);i<n;i++){const a=i/n*Math.PI*2,x=Math.round(ax+Math.cos(a)*d),y=Math.round(ay+Math.sin(a)*d);if(flFree(x,y,m,k))return [x,y];}   /* rings outwards */
  return null;}
/* ---- easy rows (Sisi, 30 Dec 2026: "Es sollte einfacher sein Pflanzen in einer Reihe zu ordnen") ----
   A plant in your hand clicks gently into the row (same y) or the column (same x) of one nearby, there at the same distance as its
   neighbours; a few px further off it stands wherever you like. A dotted line shows what it lines up with. */
const FL_ROW=72,FL_COL=48;
/* the even place among the others in a line (L their places, gap the least distance), v itself when none is near */
function flEven(v,L,gap){const lo=L.filter(a=>a<=v).sort((a,b)=>b-a),hi=L.filter(a=>a>v).sort((a,b)=>a-b),c=[];
  if(lo.length&&v-lo[0]<gap)v=lo[0]+gap;else if(hi.length&&hi[0]-v<gap)v=hi[0]-gap;   /* too close: along the line, not out of it */
  if(lo.length>1)c.push(2*lo[0]-lo[1]);if(hi.length>1)c.push(2*hi[0]-hi[1]);if(lo.length&&hi.length)c.push(Math.round((lo[0]+hi[0])/2));
  const b=c.sort((a,d)=>Math.abs(a-v)-Math.abs(d-v))[0];return b!==undefined&&Math.abs(b-v)<=5?b:v;}
function flSnap(m,ax,ay,k){const x=Math.round(ax),y=Math.round(ay),gap=(a,f)=>Math.ceil(Math.max(...a.map(q=>flGapOf(k,q.k)))/f),
    L=m.p.filter(q=>Math.abs(q.x-x)<=FL_ROW&&Math.abs(q.y-y)<=FL_ROW),best=(a,n)=>a.sort((p,q)=>n(p)-n(q))[0],
    row=best(L.filter(q=>Math.abs(q.y-y)<=5),q=>Math.abs(q.y-y)*8+Math.abs(q.x-x)),col=best(L.filter(q=>Math.abs(q.x-x)<=4&&Math.abs(q.y-y)<=FL_COL),q=>Math.abs(q.x-x)*8+Math.abs(q.y-y));
  if(!row&&!col)return flNear(m,x,y,k);let sx=x,sy=y;
  if(row){const a=L.filter(q=>q.y===row.y);sy=row.y;sx=flEven(x,a.map(q=>q.x),gap(a,1));if(sx===x&&col)sx=col.x;}
  else{const a=L.filter(q=>q.x===col.x);sx=col.x;sy=flEven(y,a.map(q=>q.y),gap(a,1.4));}
  return [[sx,sy],[x,sy],[sx,y]].find(c=>(c[0]!==x||c[1]!==y)&&flFree(c[0],c[1],m,k))||flNear(m,x,y,k);}
/* the next plant on each side that stands exactly in line with (x,y) */
const flInLine=(x,y,own)=>{const L=flMine().p.filter(q=>q!==own),near=(a,n)=>[-1,1].map(s=>a.map(n).filter(v=>v*s>0).sort((p,q)=>p*s-q*s)[0]);
  return [near(L.filter(q=>q.y===y&&Math.abs(q.x-x)<=FL_ROW),q=>q.x-x),near(L.filter(q=>q.x===x&&Math.abs(q.y-y)<=FL_COL),q=>q.y-y)];};
const flLined=(x,y,own)=>flInLine(x,y,own).flat().some(v=>v!==undefined);   /* in line it stands on the ground, not hovering, so the row looks straight */
function flLineDraw(x,y,k,own){const r=flSmall(k)?11:13;flInLine(x,y,own).forEach((a,up)=>a.forEach(v=>{if(v===undefined)return;const s=Math.sign(v),n=Math.abs(v);
  for(let i=up?8:r;i<n-(up?2:4);i+=4)R(up?x:x+s*i-(s<0?1:0),up?y+1+s*i-(s<0?1:0):y+1,up?1:2,up?2:1,'#fffdf7');}));}
function flClick(d,x,y,own){const key=flInLine(x,y,own).map(a=>a.some(v=>v!==undefined)?1:0).join('');if(key!==d.line&&key!=='00')buzz('tap');d.line=key;}   /* felt once as it clicks in */
/* ---- you choose the spot (Sisi, 24 Dec 2026: "sollte man vorher auswählen können, wo man die sät") ----
   After picking a seed the plant hovers beside you, wherever in the garden you are, over a dashed footprint. Dragging it (at the
   screen's edge the view moves along) or tapping somewhere else only moves it, as often as you like, a swipe beside it moves the view; the green tick over it (`flOk`, Enter) sows it (André, 26 Dec 2026: it was
   planted at once where you let go). It is paid for only when it is in the ground. The Plant button is a × meanwhile (Escape too).
   A little one (small) is rarely planted alone: the next of its kind hovers beside it at once (`more`), until the ×, a tap off the
   meadow, or the coins or the room run out.
   flPut: {k,x,y, pid while a finger is down, grab: that finger holds the plant, ox/oy from the finger to it, cx/cy the finger, ts/view while it may be a swipe, look: the view still glides to it, go once you are on your way} */
let flPut=null;
/* beside you; when you are out of the picture, where you look */
const flAim=()=>{const y=av.y+OY-camY;return [av.x+(av.x<120?28:-28),y>H*.12&&y<H*.9?av.y:camY-OY+H*.45];};
function flPutStart(k,at){const f=floraBy(k),m=flMine();if(!f||visiting||m.p.length>=FL_MAX||wallet().n<f.seed||!flHave(f,m))return false;
  const s=flNear(m,...(at||flAim()),k);
  if(!s){vgSayAt(av.x,av.y-20,'No free spot left here');return false;}
  flPut={k,x:s[0],y:s[1],more:!!at,look:true};scrollFling=null;try{Sfx.lift();}catch(e){}buzz('tap');return true;}
function flPutStop(){if(!flPut)return;flPut=null;try{Sfx.tick(.3);}catch(e){}}
const flPutXY=e=>[e.clientX/S-VX,e.clientY/S+camR-OY];
const flPutObj=d=>flObj({k:d.k,x:d.x,y:d.y,t:0,b:0,w:0},'put');
function flPutOn(e){const d=flPut,[x,y]=flPutXY(e);return Math.abs(x-d.x)<16&&y>d.y-plantTop(flPutObj(d))-8&&y<d.y+12;}
function flPutMove(e){const d=flPut,[x,y]=flPutXY(e),s=flSnap(flMine(),x+(d.ox||0),y+(d.oy||0),d.k);if(!s)return;
  if(Math.hypot(s[0]-(d.lx||d.x),s[1]-(d.ly||d.y))>=10){d.lx=s[0];d.ly=s[1];try{Sfx.tick(.2);}catch(er){}}d.x=s[0];d.y=s[1];flClick(d,d.x,d.y);}
/* the first look at every touch in the garden (beginTravelTouch): true = the seed took it */
function flPutDown(e){const d=flPut;if(!d)return false;if(d.go){if(flPutOn(e))return true;flPut=null;return false;}if(!e.isPrimary)return true;
  const [x,y]=flPutXY(e),on=flPutOn(e);scrollFling=null;
  if(d.more&&!on&&(x<FL_ZONE.x0-16||x>FL_ZONE.x1+16||y<FL_ZONE.y0-24||y>FL_ZONE.y1+12)){flPutStop();return false;}
  Object.assign(d,{pid:e.pointerId,grab:on,look:false,cx:e.clientX,cy:e.clientY,ox:on?d.x-x:0,oy:on?d.y-y:0,sx:e.clientX,sy:e.clientY,ts:[],view:null});   /* grabbed: it keeps where you hold it, no jump */
  if(!on)scrollTrack(d,e);try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
cvs.addEventListener('pointermove',e=>{const d=flPut;if(!d||d.go||d.pid!==e.pointerId)return;d.cx=e.clientX;d.cy=e.clientY;if(d.grab){flPutMove(e);return;}
  scrollTrack(d,e);const dy=e.clientY-d.sy;if(d.view===null){if(Math.abs(dy)<8)return;d.sy+=Math.sign(dy)*8;d.view=camY;}scrollSetY(d.view-(e.clientY-d.sy)/S);});
cvs.addEventListener('pointerup',e=>{const d=flPut;if(!d||d.pid!==e.pointerId)return;d.pid=undefined;if(d.go)return;if(d.grab){d.look=true;return;}   /* look: its tick must be in the picture */
  if(d.view!==null){scrollTrack(d,e);scrollRelease(d);}else if(Math.abs(e.clientX-d.sx)<=12){flPutMove(e);d.look=true;}});
cvs.addEventListener('pointercancel',e=>{if(flPut&&flPut.pid===e.pointerId)flPut.pid=undefined;});
addEventListener('keydown',e=>{if(!flPut||flPut.go)return;if(e.key==='Escape')flPutStop();else if(e.key==='Enter'&&e.target===document.body){e.preventDefault();flSow();}});
/* the green tick over the hovering plant: the only thing that sows it; away while a finger moves the plant */
const flOk=document.createElement('button');flOk.type='button';flOk.id='flOk';flOk.hidden=true;flOk.title='Plant it here';flOk.setAttribute('aria-label',flOk.title);
flOk.onclick=()=>{if(flPut&&!flPut.go)flSow();};document.body.appendChild(flOk);
const FL_OK_ART=P=>{   /* a white tick on a round green button (sticker in 12-polish.js) */
  P(5,1,6,14,'#4f9e43');P(3,2,10,12,'#4f9e43');P(2,3,12,10,'#4f9e43');P(1,5,14,6,'#4f9e43');P(5,14,6,1,'#2f7a3a');P(3,13,2,1,'#2f7a3a');P(11,13,2,1,'#2f7a3a');
  for(let i=0;i<3;i++)P(4+i,7+i,2,2,'#fffdf7');for(let i=0;i<5;i++)P(7+i,9-i,2,2,'#fffdf7');};
let flOkPos='';
function flOkTick(){const d=flPut,on=!!d&&!d.go&&d.pid===undefined;if(flOk.hidden===on)flOk.hidden=!on;if(!on)return;
  const [x,y]=scrXY('garden',d.x,d.y,plantTop(flPutObj(d))+6),w=flOk.offsetWidth,p=Math.round(clamp(x-w/2,4,innerWidth-w-4))+'px,'+Math.round(y-w+chatShift)+'px';
  if(p!==flOkPos){flOkPos=p;[flOk.style.left,flOk.style.top]=p.split(',');}}
function flPutTick(){const d=flPut;if(!d)return;if(scene!=='garden'||visiting||!home||arr){flPut=null;return;}
  if(d.go){if(av.hop)d.idle=0;else if(!av.target&&++d.idle>20)flPut=null;return;}   /* on the way, but something else came up: let go */
  if(d.pid!==undefined){if(d.grab){const v=d.cy<SAT+90?-1:d.cy>innerHeight-SAB-90?1:0;if(v){scrollSetY(camY+v*3);flPutMove({clientX:d.cx,clientY:d.cy});}}return;}
  if(!d.look){if(!scrollFling)browseY=camY;return;}   /* the view stays where you look */
  const y=d.y+OY,lo=y-H*.78,hi=y-plantTop(flPutObj(d))-(SAT+120)/S,goal=clamp(clamp(camY,Math.min(lo,hi),hi),0,Math.max(0,TH-H));
  browseY=camY+=Math.abs(goal-camY)<.5?goal-camY:(goal-camY)*.14;if(camY===goal)d.look=false;}
const flSide=q=>[av.x<q.x?-14:14,av.x<q.x?14:-14].find(a=>!blocked(q.x+a,q.y+1)&&!isWater(q.x+a,q.y+1));   /* the free side of a plant, nearer one first */
function flSow(){const d=flPut,m=flMine(),{k,x,y}=d;d.go=true;d.idle=0;tapInView();buzz('drop');
  const side=flSide(d);   /* you stand beside it, so you see the sprout come up */
  gGo(x+(side||0),y+(side?1:5),()=>{const w=wallet(),f=floraBy(k),mine=flPut===d;if(mine)flPut=null;if(visiting||m.p.length>=FL_MAX||w.n<f.seed||!flHave(f,m)||!flFree(x,y,m,k))return;if(f.wild)m.s[k]--;else{w.n-=f.seed;saveWallet();}
    if(side)av.dir=-Math.sign(side);else av.back=true;const q={k,x,y,t:flNow(),b:0,w:0};m.p.push(q);flSave();sqHit('fl'+q.x+','+q.y,-1.2);   // the sprout pops up
    for(let n=0;n<6;n++)spawn({kind:'puff',x:x+(Math.random()*12-6),y:y+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}
    vgSayAt(x,y-8,flName(k)+', grown in '+vgTime(f.ms));
    if(f.small&&mine)flPutStart(k,[x+13,y]);});}
/* the plant in your hand: full grown, so you see how it will look there, bobbing over its footprint */
function flPutItems(t){const d=flPut;if(!d||visiting)return [];const {x,y}=d,up=d.go||flLined(x,y)?0:2+(Math.sin(t*5)>0?1:0);
  return [{y:y-.1,d:()=>{g.globalAlpha=.25;const r=flSmall(d.k)?8:10;ell(x,y+1,r,4,'#2a2430');g.globalAlpha=1;dashEll(x,y+1,r+1,5,'#fffdf7');if(d.go)return;flLineDraw(x,y,d.k);
    g.save();g.translate(0,-up);drawPlant(flPutObj(d),t);g.restore();}}];}
window.__flAdd=(k,x,y)=>{const p=flMine().p;let t=flNow()-p.length;while(p.some(q=>q.t===t))t--;p.push({k,x,y,t,b:0,w:0});flSave();};   /* t is a plant's id: two added 1 ms apart got the same one and a hold took the other (2 Jan 2027) */
window.__flDrop=i=>{flMine().p.splice(i,1);flSave();};
window.__flPut=()=>flPut&&{k:flPut.k,x:flPut.x,y:flPut.y,go:!!flPut.go};
const flGap=()=>!visiting&&toolLv('can')>=3?FL_WATER_GAP/2:FL_WATER_GAP;   /* the watering can's level 3: twice as often */
function flWater(i){const m=flMine(),q=m.p[i];if(!q)return;const f=floraBy(q.k);
  if(flProg(q)>=1){vgSayAt(q.x,q.y-24,flName(q.k));return;}
  if(flNow()-q.w<flGap()){vgSayAt(q.x,q.y-20,'Freshly watered. Grown in '+flLeft(q));return;}
  const left=f.ms-(flNow()-q.t+q.b);q.b+=Math.max(0,Math.round(left/(toolLv('can')>=2?2:3)));q.w=flNow();flSave();sqHit('fl'+q.x+','+q.y,.7);
  for(let n=0;n<10;n++)spawn({kind:'drop',x:q.x+Math.round(Math.random()*10-5),y:q.y-16+Math.random()*6,vy:10,floor:q.y,life:1});
  try{Sfx.pour(.3);}catch(e){}buzzBeat('pour');
  vgSayAt(q.x,q.y-20,flProg(q)>=1?flName(q.k)+', fully grown':'Watered. Grown in '+flLeft(q));}
/* the watering can (03-barn.js): watering one plant waters every other one that can take water now */
/* near: only the little ones round the one you water, a whole patch with one can */
function flWaterRest(skip,near){const m=flMine(),o=m.p[skip];let n=0;m.p.forEach((q,j)=>{if(j===skip||near&&!(o&&flSmall(q.k)&&Math.hypot(q.x-o.x,q.y-o.y)<34)||flProg(q)>=1||flNow()-q.w<flGap())return;
  const f=floraBy(q.k),left=f.ms-(flNow()-q.t+q.b);q.b+=Math.max(0,Math.round(left/(toolLv('can')>=2?2:3)));q.w=flNow();n++;sqHit('fl'+q.x+','+q.y,.7);
  for(let k=0;k<6;k++)spawn({kind:'drop',x:q.x+Math.round(Math.random()*10-5),y:q.y-16+Math.random()*6,vy:10,floor:q.y,life:1});});
  if(n)flSave();return n;}
function flPullUp(i){const m=flMine(),q=m.p[i];if(!q)return;m.p.splice(i,1);flSave();
  for(let n=0;n<8;n++)spawn({kind:'puff',x:q.x+(Math.random()*14-7),y:q.y-Math.random()*8,vy:-6,life:.5});try{Sfx.plop();}catch(e){}}

/* ---- drawing and tapping ---- */
function floraItems(t){const own=!visiting,held=flDrag&&flDrag.on&&flDrag.q;return flPutItems(t).concat(flHere().p.map((q,i)=>{if(q===held)return {y:q.y,d:()=>{g.save();g.translate(0,flLined(q.x,q.y,q)?0:-2-(Math.sin(t*5)>0?1:0));drawPlant(flPutObj(q),t);g.restore();}};   /* in your hand: full grown, like when you plant it, so a sprout is not lost under the finger */
  const o=flObj(q,i);return {y:q.y,d:()=>{const sy=q.y+OY-camR;if(sy<-8||sy>H+90||bqHid(q))return;   /* out of the picture */
    if(bqM&&bqCan(q)&&(t*1.6+i*.37)%1<.3)o.pos={x:q.x,y:q.y-1};   /* what you can pick nods */
    sqDraw('fl'+q.x+','+q.y,q.x,q.y+6,60,90,()=>drawPlant(o,t));if(q.k==='glow'&&flProg(q)>=1&&skyState().night>.3)rdGlow.push([q.x,q.y]);
  if(!flSmall(q.k)&&(own?flNow()-q.w>=flGap():fwCan(q))&&flProg(q)<1)actBubble(q.x,q.y-plantTop(o)-3,'water',t+i*.7);}};}));}   /* thirsty: a water bubble (14 Dec 2026) */
function floraAt(x,y,ok){const L=flHere().p;let hit=-1;L.forEach((q,i)=>{if((!ok||ok(q))&&Math.abs(x-q.x)<(flSmall(q.k)?7:9)&&y>q.y-plantTop(flObj(q,i))-4&&y<q.y+4&&(hit<0||q.y>=L[hit].y))hit=i;});return hit;}   /* the one in front */
/* the plant a finger means when it wants to move one (Sisi, 28 Dec 2026: "Nicht so einfach diese kleinen Samen zu verschieben"): the one
   right under it, the front one first, else the nearest within FL_REACH screen px; a sprout is only a few pixels big */
const FL_REACH=20;
function floraGrab(x,y,far){let hit=-1,best=far?FL_REACH/S:0;flHere().p.forEach((q,i)=>{const w=flSmall(q.k)?5:8,d=Math.hypot(Math.max(0,Math.abs(x-q.x)-w),Math.max(0,q.y-plantTop(flObj(q,i))-y,y-q.y-1));
    if(d<best||d===best&&(hit<0||q.y>=flHere().p[hit].y)){best=d;hit=i;}});return hit;}
/* only a thirsty plant takes a tap; every other one lets it through to what stands behind (André, 27 Dec 2026: "dahinter nichts mehr anklicken") */
const flWants=q=>flProg(q)<1&&(visiting?fwCan(q):flNow()-q.w>=flGap());
const floraTapAt=(x,y)=>floraAt(x,y,flWants);
function floraBlocked(x,y){if(scene!=='garden')return false;return flHere().p.some(q=>{if(flSmall(q.k))return false;const ex=(x-q.x)/6,ey=(y-q.y)/4;return ex*ex+ey*ey<1;});}
/* digging up and moving plants is the gardener mode's (10-gardener.js) */
function floraTap(x,y){
  if(scene!=='garden')return false;const i=floraTapAt(x,y);
  if(i<0){const j=floraAt(x,y);if(j>=0){const q=flHere().p[j];sqHit('fl'+q.x+','+q.y,.4);}return false;}   /* it only nods */
  const q=flHere().p[i];if(visiting){gGo(q.x,q.y+5,()=>{av.back=true;fwWater(q);});return true;}
  gGo(q.x,q.y+5,()=>{av.back=true;const s=flMine().p[i];flWater(i);if(toolOwn('can'))flWaterRest(i);else if(s&&flSmall(s.k))flWaterRest(i,true);});return true;}

/* ---- watering a friend's plants (Sisi, 14 Dec 2026: "viel mit Freunden interagieren", visitors may water now) ----
   A signed-in friend may water each of your thirsty plants once a day, like you do: a third off the time left. It is written
   only in the friend's own row (gardens/<friend>/x/fw-<you>, bridge __fwater); your game folds it into your plants when you
   are home (fwFold) and tells you who it was. Both of you get 2 coins, once a day per friend. Not in the portal build. */
const FW_COINS=2;let fwAll=[],fwRow=null,fwRowHost='',fwFoldAt=0;
const fwDay=()=>{const d=new Date(flNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function fwFriend(){return !SOLO&&!!myId&&!!visiting&&!!window.__fwater&&((home&&home.fr)||[]).includes(visiting.id);}
function fwMine(){const id=visiting&&visiting.id;if(!id)return null;
  if(fwRowHost!==id){fwRowHost=id;fwRow={d:'',n:'',p:[]};window.__fwater.mine(id).then(d=>{if(d&&fwRowHost===id)fwRow=d;}).catch(()=>{});}
  if(fwRow.d!==fwDay())fwRow={d:fwDay(),n:'',p:fwRow.p.filter(e=>Date.now()-e.at<3*864e5)};   /* a new day: water again (the last days stay until your friend has seen them) */
  return fwRow;}
const fwToday=(r,q)=>r.p.some(e=>e.t===q.t&&fwDayOf(e.at)===r.d);
function fwDayOf(at){const d=new Date(at);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
/* what I see at a friend's: my own watering shows at once, before my friend's game has folded it in */
function fwShow(h){const r=fwRowHost&&visiting&&fwRowHost===visiting.id?fwRow:null;if(!r||!r.p.length)return h;const seen=(h.g||{})[myId]||0;
  return Object.assign({},h,{p:h.p.map(q=>{let b=q.b,w=q.w;r.p.forEach(e=>{if(e.t===q.t&&e.at>seen){b+=e.b;w=Math.max(w,e.at);}});return b===q.b&&w===q.w?q:Object.assign({},q,{b,w});})});}
function fwCan(q){if(!fwFriend())return false;const r=fwMine();return !!r&&!fwToday(r,q)&&flNow()-q.w>=FL_WATER_GAP;}
function fwWater(q){const r=fwMine();if(!r)return;
  if(fwToday(r,q)||flNow()-q.w<FL_WATER_GAP){vgSayAt(q.x,q.y-20,'Freshly watered');return;}
  const f=floraBy(q.k),left=f.ms-(flNow()-q.t+q.b),b=Math.max(0,Math.round(left/3)),first=!r.p.some(e=>fwDayOf(e.at)===r.d);
  r.p=r.p.filter(e=>e.t!==q.t).concat([{t:q.t,b,at:flNow()}]).slice(-FL_MAX);r.n=(me().name||'Friend').slice(0,14);window.__fwater.save(visiting.id,r);hrtAdd(visiting.id,'water');
  sqHit('fl'+q.x+','+q.y,.7);for(let n=0;n<10;n++)spawn({kind:'drop',x:q.x+Math.round(Math.random()*10-5),y:q.y-16+Math.random()*6,vy:10,floor:q.y,life:1});
  try{Sfx.pour(.3);}catch(e){}buzzBeat('pour');
  if(first)earnCoins(FW_COINS,q.x,q.y-18);
  const nq=flHere().p.find(z=>z.t===q.t)||q;vgSayAt(q.x,q.y-20,flProg(nq)>=1?flName(q.k)+', fully grown':'Watered!');}
/* at home: fold friends' new waterings into my plants, now and then */
window.__fwNow=()=>{fwFoldAt=0;fwFold();};
window.__fwDbg=()=>({loaded:flMeLoaded,fr:(home&&home.fr)||null,vis:!!visiting,scene,my:!!myId,api:!!window.__fwater,at:fwFoldAt,g:flMine().g});
function fwFold(){
  if(SOLO||visiting||!myId||!window.__fwater||scene!=='garden')return;flMine();if(!flMeLoaded)return;   /* wait for my plants from the server first */
  const now=performance.now();if(now-fwFoldAt<60000&&fwFoldAt)return;fwFoldAt=now;
  window.__fwater.list(myId).then(rows=>{if(visiting)return;const m=flMine(),fr=(home&&home.fr)||[],who=[];let ch=false;fwAll=rows.filter(r=>fr.includes(r.by)&&!isBlocked(r.by)&&r.p.length);
    rows.forEach(r=>{if(!fr.includes(r.by)||isBlocked(r.by))return;const seen=m.g[r.by]||0;let top=seen,n=0;
      r.p.forEach(e=>{if(e.at<=seen||e.at>Date.now()+6e4)return;top=Math.max(top,e.at);const q=m.p.find(z=>z.t===e.t);if(!q||flProg(q)>=1)return;
        const f=floraBy(q.k),left=Math.max(0,f.ms-(flNow()-q.t+q.b));q.b+=Math.min(e.b,Math.round(left/2));q.w=Math.max(q.w,e.at);n++;sqHit('fl'+q.x+','+q.y,.7);});
      if(top>seen){m.g[r.by]=top;ch=true;}if(n)who.push(r);});
    if(!ch)return;flSave();if(!who.length)return;
    let paid={};try{paid=JSON.parse(localStorage.getItem('garden-fw-paid'))||{};}catch(e){}
    const day=fwDay();let coins=0;who.forEach(r=>{if(paid[r.by]!==day){paid[r.by]=day;coins+=FW_COINS;}});
    try{localStorage.setItem('garden-fw-paid',JSON.stringify(paid));}catch(e){}
    const names=who.map(r=>r.n||'A friend');const line=(names.length>2?names.length+' friends':names.join(' and '))+' watered your plants';
    vgSayAt(av.x,av.y-30,line);if(coins)earnCoins(coins,av.x,av.y-20);try{Sfx.pour(.25);buzz('double');}catch(e){}
  }).catch(()=>{});}

/* ---- the seed card ---- */
/* a grown plant for the tray, as big as the vegetables there (2 screen px per pixel), cut to its own size */
function flIcon(k){const w=64,h=56,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
  drawPlantTile({id:'ic',slot:0,kind:k,progress:80,w:100,t:Date.now()},0);x.drawImage(pcv,0,0,w,h,0,0,w,h);
  const d0=x.getImageData(0,0,w,h).data,at=(a,b)=>a<0||b<0||a>=w||b>=h?0:(b*w+a)*4;
  x.fillStyle='#9fc4ef';if(k==='cloud')for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(!d0[at(a,b)+3]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>{const i=at(a+p,b+q);return i&&d0[i+3]&&Math.min(d0[i],d0[i+1],d0[i+2])>200;}))x.fillRect(a,b,1,1);   /* white on white paper: the cloud gets a blue rim */
  const d=x.getImageData(0,0,w,h).data;let x0=w,x1=0,y0=h,y1=0;for(let i=0;i<w*h;i++)if(d[i*4+3]>9){const a=i%w,b=i/w|0;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b);}
  const o=document.createElement('canvas');o.width=Math.max(1,x1-x0+1);o.height=Math.max(1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);
  o.style.width=o.width*2+'px';o.style.height=o.height*2+'px';o.setAttribute('aria-hidden','true');return pxCanvas(o);}
/* the same low tray as for the vegetables (Sisi, 26 Dec 2026): the meadow stays in sight; what you found in the forest first, then by growing time.
   Two tabs since 26 Dec 2026, else it would cover the meadow: little ones (with the forest finds) and big ones; the last one stays open */
let flTab='small';
function flTabs(on){const tabs=pgEl('div','fltabs','');[['small','Small'],['big','Big'],['bq','Bouquet']].forEach(([id,word])=>{const b=pgEl('button',on===id?'on':'',word);b.type='button';b.setAttribute('aria-pressed',String(on===id));
    b.onclick=()=>{if(on===id)return;try{Sfx.tick(.3);}catch(e){}if(id==='bq'){bqOpen();return;}flTab=id;openFloraSeeds();};tabs.append(b);});return tabs;}
function openFloraSeeds(){
  if(visiting||!home)return;const m=flMine(),coins=wallet().n,full=m.p.length>=FL_MAX,L=FLORA.filter(f=>flHave(f,m)&&(flTab==='small')===!!(f.small||f.wild)).sort((a,c)=>(c.wild||0)-(a.wild||0)||a.ms-c.ms||a.seed-c.seed);
  vgSel=[];const box=vgTrayBox('Sow a plant',L.length);box.classList.add('fl');box.classList.toggle('sm',flTab==='small');
  box.appendChild(flTabs(flTab));
  if(full)box.appendChild(pgEl('span','vgfull','The garden is full'));
  L.forEach(f=>{const b=vgTrayBtn(f.k,flIcon(f.k),f.ms,f.wild?'x'+m.s[f.k]:f.seed,!f.wild);b.disabled=full||coins<f.seed;b.classList.toggle('short',!full&&coins<f.seed);
    b.title=flName(f.k);b.setAttribute('aria-label',flName(f.k)+', '+(f.wild?m.s[f.k]+' from the forest':f.seed+' coins')+', grows in '+vgSeedTime(f.ms));
    b.onclick=()=>{vgClose();flPutStart(f.k);};box.appendChild(b);});
  {const y=clamp(flAim()[1],FL_ZONE.y0,FL_ZONE.y1);vgTrayShow([y-50,y+20]);}}
// for the tests
/* tests: a garden full of plants, only where they may really stand; how many, how low the lowest one */
window.__flFill=(n,ks)=>{const m=flMine(),r=rng(7);for(let i=0;i<9000&&m.p.length<n;i++){const k=ks[m.p.length%ks.length],x=Math.round(FL_ZONE.x0+r()*(FL_ZONE.x1-FL_ZONE.x0)),y=Math.round(FL_ZONE.y0+r()*(FL_ZONE.y1-FL_ZONE.y0));
  if(flFree(x,y,m,k))m.p.push({k,x,y,t:flNow()-9e8+i,b:0,w:0});}flSave();return {n:m.p.length,max:FL_MAX,low:Math.max(...m.p.map(q=>q.y))};};
window.__flora_state=()=>{const m=flHere();return {n:m.p.length,plants:m.p.map(q=>({k:q.k,x:q.x,y:q.y,prog:Math.round(flProg(q)*100)/100})),coins:wallet().n,open:vgM.classList.contains('show')};};
window.__flFreeAt=(x,y,k)=>flFree(x,y,flMine(),k);
window.__floraSpot=i=>{const q=flHere().p[i];return q?window.__garden(q.x,q.y-6):null;};

/* ================= the Plant button (Sisi, 24 Dec 2026: planting was "zu dolle versteckt oben" in + Add) =================
   A tulip sticker beside the map, always there in your own garden; it opens the seed card. The vegetable bed is only for food. */
const flBtn=document.createElement('button');flBtn.type='button';flBtn.id='bPlant';flBtn.hidden=true;flBtn.title='Plant';flBtn.setAttribute('aria-label','Plant');
flBtn.onclick=()=>{if(flPut&&!flPut.go){flPutStop();return;}flPut=null;openFloraSeeds();};document.body.appendChild(flBtn);
const FL_BTN_ART=P=>{   /* a tulip in a little mound of soil; made into a sticker with the others (12-polish.js) */
  P(4,12,8,1,'#a06c48');P(3,13,10,1,'#8a5a3c');P(2,14,12,1,'#8a5a3c');P(5,13,2,1,'#6e4632');P(10,14,2,1,'#6e4632');
  P(7,6,2,6,'#2f7a3a');P(3,7,1,2,'#4f9e43');P(4,8,1,2,'#4f9e43');P(5,9,2,2,'#3c8a3a');P(12,6,1,2,'#4f9e43');P(11,7,1,2,'#4f9e43');P(9,8,2,2,'#3c8a3a');
  P(5,1,6,4,'#e8506c');P(5,0,1,1,'#e8506c');P(7,0,2,1,'#e8506c');P(10,0,1,1,'#e8506c');P(6,5,4,1,'#c9384e');P(10,2,1,3,'#c9384e');P(6,1,1,3,'#ff8fa6');};
/* every frame (13-loop.js): only in your own garden, and not while you move things (the Store box stands there) */
function flBtnTick(){const h=!home||!!visiting||scene!=='garden'||!!arr||!!bqM||!!moving||riding&&!flPut;rdBtnTick();if(flBtn.hidden!==h)flBtn.hidden=h;
  const x=!!flPut&&!flPut.go;if(flBtn.classList.contains('put')!==x){flBtn.classList.toggle('put',x);flBtn.title=x?'Put it back':'Plant';flBtn.setAttribute('aria-label',flBtn.title);}
  flPutTick();flOkTick();bqTick();}
const FL_X_ART=P=>{for(let i=0;i<9;i++){P(3+i,3+i,3,2,'#fffdf7');P(11-i,3+i,3,2,'#fffdf7');}};   /* the × while you choose a spot */
