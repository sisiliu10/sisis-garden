/* ================= wild patches in the lawn (Sisi, 10 Dec 2026) =================
   First the whole lawn grew and you mowed all of it (6 Dec). Sisi: "no fun to mow the whole lawn". Now, while you're away,
   a few wild patches come up instead: tall grass, a thistle, a dandelion. Half a day away: 2, a day: 4, two days: 6 to 8
   (never more than 8). The longer one stays, the taller it gets (it turns to a puffball, the thistle flowers). Tap one: you
   walk over and pull it, with a little plop. Now and then something is in it: a coin, a four-leaf clover (5 coins) or a
   seed (your next sowing is free). The last one pulled: the garden is tidy again. About 30 seconds.
   Where they come up follows from the time you were last here (a seeded random), so a visitor sees the same patches.
   Saved in your own row gardens/<uid>/x/lawn (public: visitors see your patches, but only you pull them); the portal
   version keeps it in the browser. The push mower is gone. */
const LAWN_AWAY=.25;                                     // shorter breaks (under 6 hours) don't count as time away
const LAWN_MAX=8;
const LAWN_ON=false;   /* OFF (Sisi, 16 Dec 2026: "Random Blumen ... nicht mehr haben"): nothing comes up, old patches are hidden; code and rows stay */
const LW_KINDS=['grass','thistle','dandelion'];
const lwLevel=a=>a>=2?3:a>=1?2:1;                       // how tall a patch is after a days

/* ---- the saved state: g days away in all, s last here, w the patches [x, y, kind, age in days], fs free seeds ---- */
function lwBlank(){return {g:0,s:Date.now(),w:[],fs:0,v:0};}
function lwCleanW(w,ly){return (Array.isArray(w)?w:[]).filter(p=>Array.isArray(p)&&p.length>=4&&p.slice(0,4).every(Number.isFinite)).slice(0,LAWN_MAX)
  .map(p=>[Math.round(p[0]),Math.round(layIn(p[1],ly)),Math.max(0,Math.min(2,Math.round(p[2]))),Math.max(0,Math.min(365,+p[3]))]);}
function lwClean(o){o=o&&typeof o==='object'?o:{};
  return {g:Math.max(0,Math.min(3650,+o.g||0)),s:Number.isFinite(+o.s)&&+o.s>1.7e12?+o.s:Date.now(),w:lwCleanW(o.w,o.ly),ly:2,fs:Math.max(0,Math.min(20,Math.floor(+o.fs||0))),v:Math.max(0,Math.floor(+o.v||0))};}
const lwPack=m=>({g:Math.round(m.g*100)/100,s:Math.round(m.s),w:m.w.map(p=>[p[0],p[1],p[2],Math.round(p[3]*100)/100]),fs:m.fs,v:m.v,ly:2});
let lwMe=null,lwGrew=false,lwHost=null,lwHostId='',lwHostAt=0,lwSaveT=0,lwSeenAt=0;
const lwKey=()=>'garden-lawn-'+(myId||'me');
// how many come up after dd days away
function lwNew(dd,r){return !LAWN_ON?0:dd<.5?0:dd<1?2:dd<2?4:6+Math.floor(r()*3);}
// time away: the patches there grow older, new ones come up in free spots of the lawn
function lwGrow(m,now){const dd=(now-m.s)/864e5,from=m.s;m.s=now;if(dd<LAWN_AWAY)return false;
  m.g+=dd;m.w.forEach(p=>{p[3]+=dd;});
  const r=rng(Math.floor(from/1000)%1000000007),want=Math.min(LAWN_MAX-m.w.length,lwNew(dd,r));
  for(let n=0,tries=0;n<want&&tries<400;tries++){
    const x=Math.round(16+r()*(CW-32)),y=Math.round(186+r()*(WORLD_H-236)),k=Math.floor(r()*3);
    if(!lwGrows(x,y)||!lwGrows(x,y-6)||lwNearThing(x,y)||m.w.some(p=>Math.hypot(p[0]-x,(p[1]-y)*1.4)<30))continue;
    m.w.push([x,y,k,dd*(.4+r()*.6)]);n++;}
  return true;}
// not on a plant, a bed, the patch, the crate or the path you walk
function lwNearThing(x,y){
  try{if(projects().concat(skills()).some(p=>{const [px,py]=posOf(p);return Math.hypot(px-x,py-y)<20;}))return true;}catch(e){}
  if(x>VZONE.x0-10&&x<VZONE.x1+4&&y>VZONE.y0-10&&y<VZONE.y1+10)return true;   // the vegetable garden
  if(x>CLN.x0-12&&x<CLN.x1+10&&CLN.rows.some(r=>y>r-CLN.h-6&&y<r+8))return true;   // the washing line
  if(Math.abs(x-WS.x)<WS.L+10&&y>WS.y-24&&y<WS.y+8)return true;   // the seesaw
  return false;}
function lwSave(now){const m=lwMe;if(!m)return;clearTimeout(lwSaveT);
  const go=()=>{m.v++;const p=lwPack(m);try{localStorage.setItem(lwKey(),JSON.stringify(p));}catch(e){}if(window.__lawn&&myId)window.__lawn.save(p);};
  if(now)go();else lwSaveT=setTimeout(go,4000);}
// A lawn with no record yet (a new device, or a gardener from before the lawn existed) grows from the last time you were
// around (SEEN0, from your garden), not from now (Sisi, 10 Dec 2026: André was away two days and his grass was short).
// On a device without its own copy the lawn waits for the saved one (at most 6 s) before it grows.
let lwWait=false;
const lwStart=()=>SEEN0>1.7e12&&SEEN0<Date.now()?SEEN0:Date.now();
function lwMine(){
  if(!lwMe){let loc=null;try{loc=JSON.parse(localStorage.getItem(lwKey()));}catch(e){}
    lwMe=lwClean(loc);const fresh=!loc;
    if(window.__lawn&&myId){lwWait=fresh;setTimeout(()=>{if(lwWait){lwWait=false;if(fresh&&!lwGrew)lwMe.s=lwStart();}},6000);
      window.__lawn.load().then(d=>{
        if(!d){if(fresh&&!lwGrew)lwMe.s=lwStart();lwWait=false;return;}
        const s=lwClean(d);lwWait=false;
        if(s.v>lwMe.v){lwMe=s;lwGrew=false;}else if(lwMe.v>s.v)lwSave(true);}).catch(()=>{lwWait=false;});}
    else if(fresh)lwMe.s=lwStart();}
  if(!lwGrew&&!lwWait&&home&&!visiting){lwGrew=true;if(lwGrow(lwMe,Date.now()))lwSave(true);}
  return lwMe;}
// while you're here the lawn doesn't grow: "last here" moves along every few minutes and when you leave
setInterval(()=>{if(lwMe&&lwGrew&&!document.hidden&&!visiting){lwMe.s=Date.now();if(Date.now()-lwSeenAt>300000){lwSeenAt=Date.now();lwSave(true);}}},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&lwMe&&lwGrew&&!visiting){lwMe.s=Date.now();lwSave(true);}});
// whose lawn is on screen: yours at home, the host's when visiting (it keeps growing while they're away)
function lwHere(){
  if(!visiting)return lwMine();
  const id=String(visiting.id||'');if(!id||!window.__lawn)return null;
  if(id!==lwHostId||performance.now()-lwHostAt>60000){lwHostAt=performance.now();if(id!==lwHostId){lwHostId=id;lwHost=null;}
    window.__lawn.load(id).then(d=>{if(lwHostId!==id)return;
      let m;if(d)m=lwClean(d);else{   // no lawn of theirs saved yet: it has grown since they were last around (their garden says when)
        const sn=+(visiting&&visiting.data&&visiting.data.seen)||0;if(!(sn>1.7e12)){lwHost=null;return;}m=lwBlank();m.s=sn;}
      if(!(typeof hostLive==='function'&&hostLive()))lwGrow(m,Date.now());   // away right now: what has grown since
      lwHost=m;}).catch(()=>{});}
  return lwHost;}


/* ---- where grass grows: the open lawn, not paths, water, the pool deck, beds, the patch or things that stand there ---- */
function lwGrows(x,y){
  if(x>111&&x<129&&y>404)return false;                                       // the path down to the dock
  if(x>POOL.x0-9&&x<POOL.x1+9&&y>POOL.y0-9&&y<POOL.y1+9)return false;        // the pool and its deck
  if(x>=VPATCH.x0-2&&x<=VPATCH.x1+2&&y>=VPATCH.y0-2&&y<=VPATCH.y1+3)return false;   // the vegetable patch
  if(Math.hypot((x-POND.x)/(POND.rx+4),(y-POND.y)/(POND.ry+4))<1)return false;
  if(x>BOARD.x0-3&&x<BOARD.x1+6&&y>BOARD.y-8&&y<BOARD.y+10)return false;    // the diving board
  const ex=Math.max(-OX+10,Math.min(CW+OX-10,x)),ey=Math.min(y,WORLD_H-8);   // right up to the screen's edges, no frame
  return !blocked(ex,ey)&&!isWater(x,y);}
// how high grass rooted at (x,by) may reach: it never climbs over the hedge or over the front of the vegetable patch

/* ---- drawing: each patch stands up like the other things and is sorted by depth ---- */
const LW_K='#2a2430';
// Drawn by hand in code, bigger than the lawn's own little tufts so they read as "wild" at a glance (Sisi's screenshot:
// the first ones looked like the lawn's pattern): a scruffy clump of long blades on a darker patch, and on top what it is
// (seed heads on the grass, purple thistle heads, dandelions that turn to puffballs). They grow with the days.
const LW_H=[0,7,10,14];   // blade height per level
const lwH=(x,y,k)=>{let h=(x*73856093)^(y*19349663)^(k*83492791);h=(h^(h>>>13))*1274126177;return ((h^(h>>>16))>>>0)%1000;};
function lwDraw1(p,t){const [x,y,k,a]=p,lv=lwLevel(a),H=LW_H[lv],W=lv===1?11:lv===2?15:19,sway=Math.sin(t*1.4+x*.37)>.55?1:0;
  // the patch of rough ground under it
  X.globalAlpha=.55;ell(x,y,Math.ceil(W/2)+1,3,'#4a8f3f');X.globalAlpha=.25;ell(x+1,y+1,Math.ceil(W/2)+1,2,'#2a4a20');X.globalAlpha=1;
  // long blades fanning out, darker inside, light tips; the tallest lean in the breeze
  const n=lv+4;
  for(let b=0;b<n;b++){const u=n===1?0:b/(n-1)-.5,bx=x+Math.round(u*(W-4)),bh=Math.max(4,H-Math.round(Math.abs(u)*H*.7)-lwH(x,y,b)%3),lean=Math.round(u*3)+(bh>H-3?sway:0);
    for(let j=0;j<bh;j++){const f=j/bh,px=bx+Math.round(lean*(1-f)),py=y-j;R(px,py,1,1,f<.3?'#3a7a33':f<.75?'#5aa14b':'#8fd17c');R(px+1,py,1,1,f<.5?'#2f6f2c':'#4f9e43');}
    R(bx+lean,y-bh,1,1,'#b9e69a');}
  // what it is
  const heads=lv===1?1:lv===2?2:3;
  for(let q=0;q<heads;q++){const hx=x+Math.round((q-(heads-1)/2)*Math.max(4,W/3)),hy=y-H-2-(q===1?2:0)-lwH(x,y,q+20)%2;
    R(hx,hy+2,1,H-(q===1?0:2),'#4f9e43');   // its stalk
    if(k===0){R(hx,hy-1,1,3,'#d8c08f');R(hx-1,hy,1,2,'#c4a978');R(hx+1,hy,1,2,'#e8d4a8');}   // a seed head on the grass
    else if(k===1){R(hx-2,hy,5,3,LW_K);R(hx-1,hy-2,3,2,'#a868c8');R(hx-2,hy-3,1,2,'#a868c8');R(hx+2,hy-3,1,2,'#a868c8');R(hx,hy-3,1,1,'#d6a6f0');R(hx-1,hy+1,3,1,'#5aa14b');R(hx-1,hy,3,1,'#4f9e43');}   // a thistle: purple tuft on a green cup
    else if(lv<3){R(hx-1,hy-1,3,3,'#f2c94c');R(hx,hy-2,1,5,'#f2c94c');R(hx-2,hy,5,1,'#f2c94c');R(hx,hy,1,1,'#fff3b0');R(hx-1,hy-1,1,1,'#ffe27a');}   // a dandelion
    else{X.globalAlpha=.9;R(hx-1,hy-3,3,1,'#ffffff');R(hx-2,hy-2,5,3,'#ffffff');R(hx-1,hy+1,3,1,'#ffffff');X.globalAlpha=1;R(hx,hy-1,1,1,'#c9d4e0');R(hx-2,hy,1,1,'#e6ecef');R(hx+2,hy-2,1,1,'#e6ecef');}}   // ...turned to a puffball
}
function lawnItems(t){if(!LAWN_ON||scene!=='garden')return [];const m=lwHere();if(!m)return [];return m.w.map(p=>({y:p[1],d:()=>lwDraw1(p,t)}));}
// the old lawn layer and the grass in front of feet are gone with the mower
function drawLawn(){}
function lawnFront(){}
function lawnUpdate(){}

/* ---- pulling one ---- */
const lwAt=(x,y)=>{const m=lwHere();if(!m||!LAWN_ON)return -1;let best=-1,bd=1e9;
  m.w.forEach((p,i)=>{const d=Math.hypot(p[0]-x,(p[1]-8)-y);if(Math.abs(x-p[0])<12&&y>p[1]-24&&y<p[1]+5&&d<bd){bd=d;best=i;}});return best;};
function lawnTap(x,y){
  if(scene!=='garden')return false;const i=lwAt(x,y);if(i<0)return false;const m=lwHere(),p=m.w[i];
  if(visiting){vgSayAt(p[0],p[1]-20,['Tall grass','A thistle','A dandelion'][p[2]]);return true;}
  const side=av.x<p[0]?-1:1;
  gGo(p[0]+side*4,p[1]+2,()=>{av.dir=-side;if(toolOwn('rake'))[...lwMine().w].forEach(lwPull);else lwPull(p);});   /* the rake: every patch at once (03-barn.js) */   // right next to it (it stands on open lawn, so you can get there)
  return true;}
function lwPull(p){const m=lwMine(),i=m.w.indexOf(p);if(i<0)return;m.w.splice(i,1);
  for(let k=0;k<7;k++)spawn({kind:'clip',x:p[0]+(Math.random()*10-5),y:p[1]-4-Math.random()*6,vx:(Math.random()-.5)*36,vy:-22-Math.random()*16,life:.55});
  if(p[2]===2&&lwLevel(p[3])===3)for(let k=0;k<6;k++)spawn({kind:'spark',x:p[0]+(Math.random()*8-4),y:p[1]-8,vy:-10-Math.random()*8,life:.9});   // the puffball's seeds fly
  try{Sfx.plop();}catch(e){}try{navigator.vibrate&&navigator.vibrate(10);}catch(e){}
  {const rl=toolLv('rake');if(rl>=2)earnCoins(rl-1,p[0],p[1]-12);}   /* the rake's levels: a coin or two per patch */
  const r=Math.random();let say='';
  if(r<.08){earnCoins(5);say='A four-leaf clover! +5';try{Sfx.yay();}catch(e){}}
  else if(r<.18){m.fs=Math.min(20,m.fs+1);say='A seed! Your next sowing is free';}
  else if(r<.43){earnCoins(1);say='+1 coin';}
  if(!m.w.length)say=say?say+'. All tidy again':'All tidy again';   // the last one
  if(say)vgSayAt(p[0],p[1]-20,say);
  lwSave(true);}
// a free seed from a patch: the seed card and the patch ask
function lwSeedFree(){const m=lwMe;return !!(m&&m.fs>0&&!visiting);}
function lwTakeSeed(){if(!lwSeedFree())return false;lwMe.fs--;lwSave(true);return true;}

// for the automated checks
window.__lawn_state=()=>{const m=lwHere();if(!m)return null;return {g:m.g,n:m.w.length,w:m.w.map(p=>({x:p[0],y:p[1],k:LW_KINDS[p[2]],lv:lwLevel(p[3])})),fs:m.fs};};
window.__lawnNear=i=>{const m=lwHere(),p=m&&m.w[i];if(!p)return false;av.x=p[0]+14;av.y=p[1]+2;av.target=null;return true;};   // tests: stand near it so it is on screen
window.__lawnSpot=i=>{const m=lwHere();const p=m&&m.w[i];return p?window.__garden(p[0],p[1]-8):null;};
window.__lawnFresh=d=>{SEEN0=Date.now()-d*864e5;lwMe=null;lwGrew=false;lwWait=false;try{localStorage.removeItem(lwKey());}catch(e){}};   // tests: a gardener from before, last around d days ago
