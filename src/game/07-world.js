/* ================= atmosphere ================= */
const sstep=(a,b,x)=>{const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k);};
function hourNow(){let h=NaN;try{const o=localStorage.getItem('garden-hour');if(o)h=+o;}catch(e){}if(isNaN(h)){const d=new Date();h=d.getHours()+d.getMinutes()/60;}return h;}
// real sunrise and sunset for the viewer's place and season (dark at 17:00 in a German November)
let sunCache=null;
function sunTimes(){
  const d=new Date(),key=d.toDateString();if(sunCache&&sunCache.k===key)return sunCache;
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  const y=d.getFullYear(),std=Math.max(new Date(y,0,1).getTimezoneOffset(),new Date(y,6,1).getTimezoneOffset());
  const PL={'Europe/Berlin':[52.5,13.4],'Europe/Vienna':[48.2,16.4],'Europe/Zurich':[47.4,8.5],'Asia/Shanghai':[31.2,121.5],'Asia/Hong_Kong':[22.3,114.2],'Asia/Tokyo':[35.7,139.7],'Europe/London':[51.5,-.1],'America/New_York':[40.7,-74],'America/Los_Angeles':[34,-118.2]};
  const lat=(PL[tz]||[])[0]??(/^Europe\//.test(tz)?50:/^(Asia|America)\//.test(tz)?38:45);
  const lon=(PL[tz]||[])[1]??(/^Europe\/(Berlin|Munich|Vienna)/.test(tz)?10:-std/4);
  const N=Math.floor((d-new Date(y,0,0))/864e5),rad=Math.PI/180;
  const dec=-23.44*Math.cos(2*Math.PI/365*(N+10))*rad,B=2*Math.PI*(N-81)/364;
  const eot=(9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B))/60;
  const c=(Math.sin(-.833*rad)-Math.sin(lat*rad)*Math.sin(dec))/(Math.cos(lat*rad)*Math.cos(dec));
  const w=Math.acos(clamp(c,-1,1))/rad/15, noon=12+(-d.getTimezoneOffset()/4-lon)/15-eot;
  return sunCache={k:key,rise:noon-w,set:noon+w};
}
function skyState(){const h=hourNow(),{rise,set}=sunTimes();
  const night=h<12?1-sstep(rise-1.1,rise+.2,h):sstep(set-.1,set+1.1,h);
  const warm=h<12?sstep(rise-.9,rise,h)*(1-sstep(rise+.4,rise+1.4,h)):sstep(set-1.4,set-.4,h)*(1-sstep(set+.1,set+.8,h));
  return {night,warm};}
function gardenHealthy(gd){const it=gd?gd.projects.concat(gd.skills||[]):[];return it.length>0&&it.every(p=>waterOf(p)>=60);}
function weather(t){
  const k=wxKind(WX.c),c=(t+140)%150,healthy=gardenHealthy(V()),bow=sstep(34,38,c)*(1-sstep(54,60,c));
  if(!k) return healthy?{rain:sstep(0,3,c)*(1-sstep(32,35,c)),rainbow:bow,snow:0,fog:0,grey:0,storm:0}:{rain:0,rainbow:0,snow:0,fog:0,grey:0,storm:0};
  const rain=(k==='rain'||k==='storm')?wxRainAmt(WX.c):0,snow=k==='snow'?1:0;
  return {rain,snow,rainbow:healthy&&!rain&&!snow&&k!=='fog'?bow:0,fog:k==='fog'?1:0,grey:k==='cloud'||rain||snow?1:0,storm:k==='storm'?1:0};
}
function drawRainbow(t,night){
  const wx=weather(t); if(wx.rainbow<=0||night>.5) return;
  const cx=VX+CW*.72, cy=OY+122-camR, cols=['#ff6a6a','#ffaa4a','#ffe45a','#6fd86a','#5aa8ff','#9a7aff'];
  g.globalAlpha=wx.rainbow*.5*(1-night*2);
  for(let b=0;b<6;b++){const r=74-b*2;for(let a=Math.PI;a<=2*Math.PI;a+=.8/r)R(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r*.7),1,2,cols[b]);}
  g.globalAlpha=1;
}
function drawAtmosphere(t){
  const {night,warm}=skyState(), wx=weather(t);
  wxTint(t,wx);
  /* rain darkens no more than a cloudy day (wxTint's grey): Sisi, 13 Dec 2026, "not so dark" */
  g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(night>0)nightLayer(night*(scene==='garden'?.42:.78),'#3a4590','multiply',scene==='garden'?(x,y)=>[VX+x,OY+y-camR]:null);else NL=[];   // lights let the day through (13 Dec 2026)
  if(warm>0){g.globalAlpha=warm*.06;g.fillStyle='#ff9466';g.fillRect(0,0,W,H);}
  g.globalAlpha=1;
  if(night>.15){
    const skyB=OY+86-camR;
    if(skyB>4){
      for(let i=0;i<W/3;i++){const x=(i*73+11)%W,y=(i*131+7)%Math.max(8,Math.floor(skyB));if((i+Math.floor(t*1.5))%9===0)continue;g.globalAlpha=night*(i%3?.6:1);R(x,y,1,1,'#ffffff');}
      g.globalAlpha=night;const mx=Math.round(W*.83),my=Math.round(clamp(Math.max(OY*.35+26-camR,(mx+8)*S>moonHud.l?moonHud.b/S+9:0),9,skyB-14));   /* below the top-right stickers when they would cover it (phone) */
      if(my>-8)drawMoon(mx,my,6);
      g.globalAlpha=1;
    }
    if(scene==='garden'&&camR+H>OY+600){
      g.save();g.globalCompositeOperation='lighter';
      /* the farm's lanterns (the two glows of the old farm house are gone with the barn, Sisi 14 Dec 2026) */
      for(const [x,y,r] of [[31,668,14],[105,762,13],[135,762+82*Math.floor((vgBeds()-1)/2),13]]){
        for(let j=3;j>=1;j--){
          g.globalAlpha=night*(j===1?.36:.12);
          disc(x+VX,y+OY-camR,Math.round(r*j/3),'#f2a03a');
        }
      }
      g.restore();
    }
    // warm light from the cottage window
    g.globalCompositeOperation='lighter';g.globalAlpha=night*.5;
    const wxp=VX+HC+8,wyp=OY+HB-13-camR;disc(wxp,wyp,9,'#3a2a08');disc(wxp,wyp,5,'#7a5a14');
    g.globalCompositeOperation='source-over';g.globalAlpha=1;
  }
  wxParticles(t,wx,OY+142-camR);
  if(winterOn()&&!wx.snow&&!wx.rain)drawFlakes(t,2,.7,true);   // December: a light snowfall in the garden, no grey tint, no fog
  wxOver(t,wx);
}

/* ================= real weather (shown only as rain, snow and sky, no place or temperature), the real moon ================= */
const WX={c:-1,temp:null,at:0};
function wxKind(c){if(typeof c!=='number'||c<0)return '';if([71,73,75,77,85,86].includes(c))return 'snow';if(c>=95)return 'storm';if((c>=51&&c<=67)||(c>=80&&c<=82))return 'rain';if(c===45||c===48)return 'fog';if(c===3)return 'cloud';return 'clear';}
function wxRainAmt(c){return (c>=51&&c<=57)?.45:(c===61||c===80)?.7:1;}
function applyWx(o){if(!o||typeof o.c!=='number')return;WX.c=o.c;WX.temp=typeof o.t==='number'?o.t:null;WX.at=o.at||Date.now();}
async function loadWx(){
  try{const f=localStorage.getItem('garden-wx-test');if(f){applyWx(JSON.parse(f));return;}}catch(e){}
  let old=null;try{old=JSON.parse(localStorage.getItem('garden-wx')||'null');}catch(e){}
  if(old){applyWx(old);if(Date.now()-old.at<15*60e3)return;}
  try{const ctl=new AbortController();setTimeout(()=>ctl.abort(),8000);
    const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=48.14&longitude=11.58&current=temperature_2m,weather_code&timezone=Europe%2FBerlin',{signal:ctl.signal});
    const j=await r.json(),cur=j&&j.current;if(!cur||typeof cur.weather_code!=='number')return;
    const o={c:cur.weather_code,t:typeof cur.temperature_2m==='number'?cur.temperature_2m:null,at:Date.now()};applyWx(o);
    try{localStorage.setItem('garden-wx',JSON.stringify(o));}catch(e){}
  }catch(e){}
}
loadWx();setInterval(()=>{if(!document.hidden)loadWx();},15*60e3);
// 0 = new moon, .5 = full moon
function moonPhase(){let f=NaN;try{const o=localStorage.getItem('garden-moon');if(o)f=+o;}catch(e){}if(!isNaN(f))return f;
  const p=(Date.now()-Date.UTC(2000,0,6,18,14))/864e5/29.530588853;return p-Math.floor(p);}
const moonHud={l:1e9,b:0};function moonHudFit(){const r=document.querySelector('.hud.r');if(!r)return;const b=r.getBoundingClientRect();moonHud.l=b.left;moonHud.b=b.bottom;}
addEventListener('resize',moonHudFit);setTimeout(moonHudFit,300);setTimeout(moonHudFit,2500);
function drawMoon(mx,my,r){
  const p=moonPhase(),k=Math.cos(2*Math.PI*(p<.5?p:p-.5)),cr=[[-2,-1],[-1,-1],[-2,0],[-1,0],[2,2],[3,2],[1,-3]];
  for(let dy=-r;dy<=r;dy++){const hw=Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)),w=Math.round(hw);
    for(let dx=-w;dx<=w;dx++){const xn=hw?dx/hw:0,lit=p<.5?xn>k:xn<k;
      if(lit){R(mx+dx,my+dy,1,1,cr.some(c=>c[0]===dx&&c[1]===dy)?'#e9dcae':'#fff3c8');}
      else{const a=X.globalAlpha;X.globalAlpha=a*.28;R(mx+dx,my+dy,1,1,'#aab4d8');X.globalAlpha=a;}}}
}
// the snowflakes for this screen size: place, depth (0 far, 1 middle, 2 near), speed, sway (made once, the same every frame)
let SNOWF=null;
function snowFlakes(){
  if(SNOWF&&SNOWF.W===W&&SNOWF.H===H)return SNOWF.f;
  const n=Math.round(W*H/1100),f=[];
  for(let i=0;i<n;i++){const r=k=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);},z=r(1),l=z<.58?0:z<.92?1:2;
    f.push({l,x:r(2)*(W+20),y:r(3)*(H+20),sp:[8,14,21][l]+r(4)*4,wind:[1.5,3,4.5][l],sw:[1.5,3,4.5][l]*(.6+r(5)*.8),ph:r(6)*6.283,fq:.35+r(7)*.45});}
  SNOWF={W,H,f};return f;
}
// falling rain or snow over the whole screen (garden and island share it)
function wxParticles(t,wx,groundY){
  if(wx.rain>0){
    g.globalAlpha=wx.rain*.5;const n=Math.floor(W*H/1000*Math.max(.5,wx.rain));   /* a gentle rain, a third of the drops (Sisi, 13 Dec 2026) */
    for(let i=0;i<n;i++){const y=Math.floor((i*97.3+t*230+i*i*.37)%(H+12))-6,x=Math.floor((i*53.7+t*20+y*.25)%(W+20))-10;R(x,y,1,3,'#dcefff');}
    for(let k=0;k<4;k++){const x=Math.floor(Math.random()*W),y=Math.floor(groundY+Math.random()*(H-groundY));if(y>0)R(x,y,2,1,'#e6f4ff');}
    g.globalAlpha=1;
  }
  if(wx.snow>0){
    // Snow in three depths, far fewer flakes than before (Sisi: "looks weird", it was a screen full of white squares):
    // far flakes are faint single pixels that fall slowly, nearer ones brighter and faster, the nearest few are a
    // small soft plus. Each flake sways on its own gentle curve, so they drift instead of jittering.
    drawFlakes(t,1,1);
  }
}
// every step-th flake, falling at speed k (December's light snowfall uses a few slow ones, near only: the faint far
// ones vanish against the snow and the pale sky)
let flakesSeen={n:0,at:0,where:''};   // for the checks: how many flakes the last frame drew, and where (counting is exact, pixels are not)
function drawFlakes(t,step,k,near){const f=snowFlakes();let n=0;
  for(let i=0;i<f.length;i+=step){n++;const s=f[i];if(near&&s.l===0)continue;const y=Math.floor((s.y+t*s.sp*k)%(H+20))-10,x=Math.floor(((s.x+t*s.wind*k+Math.sin(t*s.fq+s.ph)*s.sw)%(W+20)+(W+20))%(W+20))-10;
    if(s.l===0){g.globalAlpha=.5;R(x,y,1,1,'#e6edf8');}
    else if(s.l===1){g.globalAlpha=.85;R(x,y,1,1,'#f5f8ff');}
    else{g.globalAlpha=.4;R(x-1,y,3,1,'#ffffff');R(x,y-1,1,3,'#ffffff');g.globalAlpha=.9;R(x,y,1,1,'#ffffff');}}
  g.globalAlpha=1;flakesSeen={n,at:performance.now(),where:scene==='house'?'h'+hroom:scene};
}
window.__flakes=()=>({n:flakesSeen.n,ago:Math.round(performance.now()-flakesSeen.at),where:flakesSeen.where});
function wxTint(t,wx){
  if(wx.grey>0){g.globalCompositeOperation='multiply';g.globalAlpha=.16;g.fillStyle='#b6bccb';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  if(wx.snow>0){g.globalCompositeOperation='multiply';g.globalAlpha=.12;g.fillStyle='#c6cfe0';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
}
function wxOver(t,wx){
  if(wx.storm>0){const f=t%11;if(f<.1||(f>.22&&f<.28)){g.globalAlpha=.32;g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.globalAlpha=1;}}
}

/* ================= who is online, everywhere ================= */
function allPeers(){if(!room)return [];try{return room.peers();}catch(e){return [];}}
function globalOnline(){return roomLive()?allPeers().length:0;}
function keyOf(id){return 'g-'+hashStr(id).toString(36);}
function peopleAt(key){return allPeers().filter(p=>!p.isMe&&p.presence&&p.presence.g===key);}

/* ================= the community island: everyone leaves one small thing ================= */
const IW=232,IH=200,ISL={cx:116,cy:92,rx:98,ry:62},JET={x0:108,x1:124,y0:146,y1:196},LH={x:188,y:58};
let IX=0,IY=0,isleItems=[],isleMine=[],isleLoaded=0,isleBusy=false,isleSig='',isleBg=null,isleT=0;
const ISLE_K=[['flower','Flower'],['tulip','Tulip'],['stone','Stones'],['lantern','Lantern'],['shell','Shell'],['mushroom','Mushroom']];
const ISLE_DAY=3;
function isleOrigin(){IX=Math.floor((W-IW)/2);IY=Math.max(46,Math.floor((H-IH)/2));}
window.__isle=(x,y)=>{isleOrigin();return [(IX+x)*S,(IY+y)*S];}; // automated checks: a spot on the island on the screen
function isleShape(x,y,f){const dx=x-ISL.cx,dy=y-ISL.cy,a=Math.atan2(dy/ISL.ry,dx/ISL.rx),m=1+.06*Math.sin(3*a+1)+.04*Math.sin(5*a+2);const ex=dx/(ISL.rx*f*m),ey=dy/(ISL.ry*f*m);return ex*ex+ey*ey<1;}
function onJetty(x,y){return x>JET.x0+1&&x<JET.x1-1&&y>JET.y0-4&&y<JET.y1;}
function isleBlocked(x,y){
  if(gxDoorBlocked(x,y))return true;
  if(Math.abs(x-LH.x)<9&&y>LH.y-4&&y<LH.y+5)return true;
  return !(isleShape(x,y,.96)||onJetty(x,y));
}
function isleFree(x,y){
  if(!isleShape(x,y,.9)||onJetty(x,y+6)||Math.abs(x-LH.x)<12&&Math.abs(y-LH.y)<10)return false;
  for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(x-d.x)<20&&y>d.y-22&&y<d.y+14)return false;}
  return !isleItems.some(it=>Math.abs(it.x-x)<6&&Math.abs(it.y-y)<5);
}
function cleanIsle(it,n,mine){if(!it||typeof it!=='object')return null;const k=ISLE_K.some(q=>q[0]===it.k)?it.k:null;if(!k)return null;
  const x=Math.round(num(it.x,-1)),y=Math.round(num(it.y,-1));if(!isleShape(x,y,.95))return null;
  return {k,x,y,t:num(it.t,0),n:str(it.n,14)||n||'Someone',c:Math.abs(Math.round(num(it.c,0)))%4,mine:!!mine};}
async function loadIsle(){
  if(isleBusy||!window.__isle)return;isleBusy=true;
  try{const rows=await window.__isle.load();if(Array.isArray(rows)){const out=[],mine=[];
      rows.forEach(r=>{(Array.isArray(r.list)?r.list:[]).slice(-60).forEach(x=>{const c=cleanIsle(x,'',r.me);if(c){out.push(c);if(r.me)mine.push(c);}});});
      isleItems=out.sort((a,b)=>a.t-b.t);isleMine=mine;isleLoaded=Date.now();isleHudTxt();if(mapM.classList.contains('show'))renderMap();}}
  catch(e){}
  isleBusy=false;
}
function isleToday(){const d=new Date().toDateString();return isleMine.filter(i=>new Date(i.t).toDateString()===d).length;}
function isleLeft(){return Math.max(0,ISLE_DAY-isleToday());}
function isleSpot(){
  const d=av.dir||1;for(const [ox,oy] of [[d*8,0],[-d*8,0],[0,7],[0,-7],[d*7,6],[-d*7,6]]){const x=Math.round(av.x+ox),y=Math.round(av.y+oy);if(isleFree(x,y))return [x,y];}
  return null;
}
async function isleDrop(k){
  isleM.classList.remove('show');
  if(!myId||!window.__isle){toast('Sign in to leave something here.',2600);return;}
  if(!isleLeft()){toast('That’s enough for today. More tomorrow.',2600);return;}
  const sp=isleSpot();if(!sp){toast('No room here. Walk on a little.',2400);return;}
  const it={k,x:sp[0],y:sp[1],t:Date.now(),n:(me().name||'Someone').slice(0,14),c:Math.floor(Math.random()*4)};
  const c=cleanIsle(it,'',true);if(!c)return;
  isleItems.push(c);isleMine.push(c);isleHudTxt();
  for(let i=0;i<8;i++)spawn({kind:'spark',x:c.x+(Math.random()*10-5),y:c.y-2-Math.random()*6,vy:-8-Math.random()*6,life:.6});
  try{Sfx.grow();}catch(e){}
  const ok=await window.__isle.save(isleMine.slice(-60).map(i=>({k:i.k,x:i.x,y:i.y,t:i.t,n:i.n,c:i.c})));
  if(!ok){toast('Couldn’t save. Check your connection.',3000);isleItems=isleItems.filter(i=>i!==c);isleMine=isleMine.filter(i=>i!==c);isleHudTxt();return;}
  syncRoom();
}
function enterIsland(){if(ISLE_OFF)return;
  if(!started)return;hideHomeHint(false);
  if(scene==='house')exitHouse();
  if(mySeat!==null)standUp();
  if(riding)dismount();riding=false;pendRide=false;slide=null;pendSlide=false;av.swim=false;av.jump=null;if(moving)endMove();
  scene='island';isleOrigin();try{Sfx.door(.5);}catch(e){}
  av.x=116;av.y=188;av.back=true;av.target={x:116,y:150};av.water=0;
  closePanel();editing=false;
  worldEl.style.visibility='hidden';bJump.hidden=true;setPrompt(null);isleHud.hidden=false;
  cat.x=av.x+12;cat.y=av.y;syncRoom();if(Date.now()-isleLoaded>4000)loadIsle();isleHudTxt();
}
function exitIsland(){
  scene='garden';worldEl.style.visibility='';isleHud.hidden=true;isleM.classList.remove('show');
  returnOutdoors();setPrompt(null);
  cat.x=av.x+14;cat.y=av.y+4;syncRoom();rebuildLabels();refreshChrome();
}
function isleNearExit(){return onJetty(av.x,av.y)&&av.y>180;}
function isleUpdate(dt,t){
  if(av.y>JET.y1-3&&onJetty(av.x,av.y-2)){exitIsland();return;}
  const canDrop=!av.moving&&!av.target&&isleShape(av.x,av.y,.96)&&!!isleSpot()&&isleLeft()>0&&!!myId;
  const gd=gxDoorNear();
  if(gd&&!av.moving)setPrompt(GX_DOOR[gd].n,'E');else if(isleNearExit())setPrompt('Back to the garden','↓');else if(canDrop)setPrompt('Leave something','E');else setPrompt(null);
  // someone placed something: fetch the new state right away; otherwise look again every 20 s
  let sig='';roomPeers().forEach(p=>{if(!p.isMe&&p.presence&&p.presence.s==='i')sig+=p.peer+':'+(p.presence.il||0)+',';});
  if(sig!==isleSig){const grew=isleSig&&sig.length>=isleSig.length;isleSig=sig;if(grew)loadIsle();}
  isleT+=dt;if(isleT>20){isleT=0;loadIsle();}
}
function islePointer(lx,ly){
  const it=isleItems.slice().reverse().find(i=>Math.abs(i.x-lx)<6&&ly>i.y-10&&ly<i.y+3);
  if(it){const nm=(ISLE_K.find(q=>q[0]===it.k)||['',''])[1],d=new Date(it.t);toast(nm+' from '+(it.mine?'you':it.n)+', '+d.toLocaleDateString('en-GB',{day:'numeric',month:'short'}),2600);return;}
  {const gd=gxDoorAt(lx,ly);if(gd){const d=GX_DOOR[gd];if(gxDoorNear()===gd){sailTo(gd);return;}av.target={x:d.x,y:d.y,onArrive:()=>sailTo(gd)};return;}}
  if(onJetty(lx,ly)&&ly>176){av.target={x:116,y:JET.y1};return;}
  let tx=lx,ty=ly;if(isleBlocked(tx,ty)){for(let k=1;k<=12;k++){const x=ISL.cx+(lx-ISL.cx)*(1-k/14),y=ISL.cy+(ly-ISL.cy)*(1-k/14);if(!isleBlocked(x,y)){tx=x;ty=y;break;}}}
  av.target={x:tx,y:ty};
}
function sailTo(k){startVoyage({s:'isle',k},{s:'hub',k},()=>enterGx(k));}
function isleAct(){if(voy)return;{const gd=gxDoorNear();if(gd){sailTo(gd);return;}}if(isleNearExit()){av.target={x:116,y:JET.y1};return;}openIslePick();}
// small pixel things; also drawn big as icons in the picker
const ISLE_COL=[['#e8506c','#ffb3c4'],['#f2c94c','#fff0a8'],['#ffffff','#f4e9ff'],['#7f8cff','#c8cfff']];
function drawIsleThing(k,x,y,c,t,night){
  const [a,b]=ISLE_COL[c||0];
  if(k==='flower'){R(x,y-5,1,5,'#4f9e3f');R(x+1,y-3,1,1,'#6fc25a');R(x-1,y-8,3,1,a);R(x-1,y-6,3,1,a);R(x-2,y-7,1,1,a);R(x+2,y-7,1,1,a);R(x,y-7,1,1,'#f2c94c');}
  else if(k==='tulip'){R(x,y-5,1,5,'#4f9e3f');R(x-1,y-3,1,2,'#6fc25a');R(x-1,y-8,3,3,a);R(x-1,y-9,1,1,a);R(x+1,y-9,1,1,a);R(x,y-8,1,1,b);}
  else if(k==='stone'){R(x-3,y-2,6,2,'#8f939c');R(x-2,y-3,4,1,'#a7abb3');R(x-1,y-5,3,2,'#b9bdc4');R(x,y-6,1,1,'#cfd2d8');R(x-3,y-1,6,1,'#6f737c');}
  else if(k==='lantern'){R(x,y-7,1,7,'#5a4636');R(x-2,y-11,5,1,'#3a2f38');R(x-2,y-10,1,3,'#3a2f38');R(x+2,y-10,1,3,'#3a2f38');R(x-1,y-10,3,3,night>.15?'#ffe08a':'#f6d77a');R(x-1,y-7,3,1,'#3a2f38');
    if(night>.15){g.globalCompositeOperation='lighter';g.globalAlpha=night*.55*(.85+.15*Math.sin(t*3+x));disc(x,y-9,6,'#3a2a08');disc(x,y-9,3,'#7a5a14');g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
  else if(k==='shell'){R(x-2,y-2,5,2,'#f6d3c4');R(x-1,y-3,3,1,'#f9e2d8');R(x-2,y-1,5,1,'#e0a994');R(x-1,y-3,1,2,'#e0a994');R(x+1,y-3,1,2,'#e0a994');}
  else if(k==='mushroom'){R(x,y-3,2,3,'#f4ead8');R(x-2,y-5,6,2,'#d84a4a');R(x-1,y-6,4,1,'#d84a4a');R(x-1,y-5,1,1,'#ffffff');R(x+2,y-6,1,1,'#ffffff');}
}
function buildIsleBg(){
  isleBg=document.createElement('canvas');isleBg.width=IW;isleBg.height=IH;const c=isleBg.getContext('2d'),keep=X;X=c;const r=rng(31);
  for(let y=0;y<IH;y++)for(let x=0;x<IW;x++){
    if(isleShape(x,y,1)){R(x,y,1,1,'#86c96f');}
    else if(isleShape(x,y,1.1)){R(x,y,1,1,isleShape(x,y-2,1)?'#6fb35c':'#f0d8a0');}
    else if(isleShape(x,y,1.2)){R(x,y,1,1,'#7cc4ea');}
  }
  for(let i=0;i<260;i++){const x=Math.floor(r()*IW),y=Math.floor(r()*IH);if(isleShape(x,y,.97)&&isleShape(x+2,y,.97)){R(x,y,1,2,'#73b85e');R(x+2,y,1,2,'#73b85e');R(x+1,y+1,1,1,'#73b85e');}}
  for(let i=0;i<70;i++){const x=Math.floor(r()*IW),y=Math.floor(r()*IH);if(!isleShape(x,y,1.01)&&isleShape(x,y,1.09))R(x,y,1,1,'#e2c588');}
  // jetty
  R(JET.x0,JET.y0,JET.x1-JET.x0,JET.y1-JET.y0,'#b98a5a');for(let y=JET.y0+3;y<JET.y1;y+=4)R(JET.x0,y,JET.x1-JET.x0,1,'#93673f');
  R(JET.x0-1,JET.y0,1,JET.y1-JET.y0,'#7a5434');R(JET.x1,JET.y0,1,JET.y1-JET.y0,'#7a5434');
  [[JET.x0-2,JET.y1-6],[JET.x1,JET.y1-6],[JET.x0-2,JET.y0+18],[JET.x1,JET.y0+18]].forEach(([x,y])=>{R(x,y,3,6,'#6b4a2e');R(x,y,3,1,'#8f6a46');});
  // lighthouse, top right
  const lx=LH.x,ly=LH.y;R(lx-6,ly-1,13,3,'#9aa0a8');R(lx-5,ly-24,11,23,'#fdfaf2');
  for(let y=ly-21;y<ly-1;y+=8)R(lx-5,y,11,4,'#e8506c');R(lx+3,ly-24,2,23,'rgba(0,0,0,.12)');
  R(lx-6,ly-28,13,4,'#3a2f38');R(lx-4,ly-27,9,2,'#ffe08a');R(lx-5,ly-31,11,3,'#e8506c');R(lx-3,ly-33,7,2,'#e8506c');R(lx,ly-35,1,2,'#3a2f38');
  R(lx-1,ly-9,3,5,'#5a4636');
  X=keep;
}
function renderIsland(t){
  isleOrigin();if(!isleBg)buildIsleBg();
  const {night}=skyState(),wx=weather(t);
  g.fillStyle='#4b9bd6';g.fillRect(0,0,W,H);
  for(let i=0;i<Math.floor(W*H/450);i++){const x=Math.floor((i*61.3+t*(3+i%3))%(W+8))-4,y=Math.floor((i*37.9)%H),ph=Math.sin(t*1.3+i);if(ph>.2)R(x,y,3,1,'#6fb5e6');}
  g.save();g.translate(IX,IY);
  g.drawImage(isleBg,0,0);
  for(let i=0;i<40;i++){const a=i/40*6.283+t*.05,f=1.105+.012*Math.sin(t*1.7+i*2.1);
    const dx=Math.cos(a)*ISL.rx*f,dy=Math.sin(a)*ISL.ry*f;let fx=ISL.cx+dx,fy=ISL.cy+dy;
    const m=1+.06*Math.sin(3*a+1)+.04*Math.sin(5*a+2);fx=ISL.cx+dx*m;fy=ISL.cy+dy*m;if(!onJetty(fx,fy))R(Math.round(fx),Math.round(fy),2,1,'#eaf6ff');}
  if(av.target){const tx=Math.round(av.target.x),ty=Math.round(av.target.y);R(tx-2,ty,1,1,'#fff');R(tx+2,ty,1,1,'#fff');R(tx,ty-1,1,1,'#fff');R(tx,ty+1,1,1,'#fff');}
  const list=isleItems.map(it=>({y:it.y,d:()=>drawIsleThing(it.k,it.x,it.y,it.c,t,night)}));
  for(const k in GX_DOOR)if(!voyHidesBoat('isle',k))list.push({y:GX_DOOR[k].y+22,d:()=>drawGxDoor(k,t)});
  if(voy)list.push({y:Math.max(av.y,voy.by),d:()=>drawVoyage(t)});
  if(!voy)list.push({y:av.y,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;drawAvatar(g,av.x,av.y,me().look,{pk:'me',pot:myPot(),run:rn,frame:fr,back:av.back,blink:(t%4)<.12,t});}});
  livePeers().filter(p=>p.scene==='island').forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  parts.forEach(q=>{if(q.kind==='spark'){const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=1-q.age/q.life;R(x,y-1,1,3,'#fff6b0');R(x-1,y,3,1,'#fff6b0');g.globalAlpha=1;}});
  g.restore();
  wxTint(t,wx);
  if(night>0){g.globalCompositeOperation='multiply';g.globalAlpha=night*.72;g.fillStyle='#3a4590';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
    if(night>.15){g.globalCompositeOperation='lighter';
      isleItems.forEach(it=>{if(it.k==='lantern'){g.globalAlpha=night*.5;disc(IX+it.x,IY+it.y-9,6,'#3a2a08');disc(IX+it.x,IY+it.y-9,3,'#7a5a14');}});
      const bx=IX+LH.x,by=IY+LH.y-26,sw=Math.sin(t*.9);g.globalAlpha=night*.35;for(let i=1;i<26;i++)R(Math.round(bx+sw*i*2.2),by+Math.round(i*.15),2,1,'#ffe9a8');
      g.globalAlpha=night*.6;disc(bx,by,5,'#3a2a08');g.globalCompositeOperation='source-over';g.globalAlpha=1;
      isleItems.forEach(it=>{if(it.k==='lantern')R(IX+it.x-1,IY+it.y-10,3,3,'#ffe08a');});R(IX+LH.x-4,IY+LH.y-27,9,2,'#ffe08a');}}
  wxParticles(t,wx,IY+30);wxOver(t,wx);
  placeTags(livePeers().filter(p=>p.scene==='island'),(x,y)=>[(IX+x)*S,(IY+y)*S]);
  {const ty=Math.round(innerHeight-(IY+20)*S)+'px';if(isleHud.style.bottom!==ty)isleHud.style.bottom=ty;}
}
function islandSparkTick(dt){parts.forEach(q=>{if(q.kind==='spark'){q.age+=dt;q.y+=q.vy*dt;}});parts=parts.filter(q=>q.age<q.life);}

/* counter on the island */
const isleHud=document.createElement('div');isleHud.id='isleHud';isleHud.hidden=true;isleHud.innerHTML='<div class="ih1">Idea Island</div><div class="ih2" id="isleN"></div>';document.body.appendChild(isleHud);
function isleHudTxt(){const el=document.getElementById('isleN');if(!el)return;const n=isleItems.length;el.textContent=n===1?'1 thing is here':n?n+' things are here':'';}

/* picker: what to leave here */
const isleM=document.createElement('div');isleM.className='modal';isleM.id='isleM';
isleM.innerHTML='<div class="panel ipanel"><div class="askt">What do you leave here?</div><div class="ipick" id="iPick"></div><p class="ileft" id="iLeft"></p><button class="gclose" id="iNo" type="button">Cancel</button></div>';
document.body.appendChild(isleM);
(function(){const box=isleM.querySelector('#iPick');ISLE_K.forEach(([k,l],i)=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;
  const c=document.createElement('canvas');c.width=16;c.height=14;const keep=X;X=c.getContext('2d');drawIsleThing(k,8,13,i%4===0?0:i%4,0,0);X=keep;pxCanvas(c);
  const s=document.createElement('span');s.textContent=l;b.appendChild(c);b.appendChild(s);b.onclick=()=>isleDrop(k);box.appendChild(b);});})();
isleM.querySelector('#iNo').onclick=()=>isleM.classList.remove('show');
let isleOpenT=0;
isleM.addEventListener('click',e=>{if(e.target===isleM&&performance.now()-isleOpenT>600)isleM.classList.remove('show');});
function openIslePick(){
  if(!myId){toast('Sign in to leave something here.',2600);return;}
  const left=isleLeft();if(!left){toast('That’s enough for today. More tomorrow.',2600);return;}
  if(!isleSpot()){toast('No room here. Walk on a little.',2400);return;}
  document.getElementById('iLeft').textContent=left===1?'One more today.':'Today: '+left+' more.';
  isleOpenT=performance.now();isleM.classList.add('show');
}

/* ================= the map: every garden as a small island ================= */
const mapM=document.createElement('div');mapM.className='modal';mapM.id='mapM';
mapM.innerHTML='<div class="panel mapp"><div class="maph"><h2>Map</h2><span class="mapon" id="mapOn"></span><button class="islbtn" id="mapIsl" type="button" aria-label="My island" hidden><img alt=""><b>My island</b></button><button class="btn" id="mapClose" type="button" aria-label="Close">×</button></div><div class="sea" id="mapSea"></div></div>';
document.body.appendChild(mapM);
mapM.querySelector('#mapClose').onclick=()=>mapM.classList.remove('show');
{const b=mapM.querySelector('#mapIsl');b.onclick=e=>{e.stopPropagation();islOpen();};}
mapM.addEventListener('click',e=>{if(e.target===mapM)mapM.classList.remove('show');});
let mapTimer=null;
function openMap(){mapM.classList.add('show');{const b=mapM.querySelector('#mapIsl');b.hidden=SOLO||!myId||!home;if(!b.hidden){const i=islMine();b.querySelector('img').src=islFlagSticker(i.c,i.m);}}renderMap();if(Date.now()-isleLoaded>30000)loadIsle();clearInterval(mapTimer);mapTimer=setInterval(()=>{if(!mapM.classList.contains('show')){clearInterval(mapTimer);return;}renderMap(true);},2000);}
function mapGardens(){const fr=(home&&home.fr)||[];
  const all=myId&&home&&!gardensList.some(gd=>gd.id===myId)?gardensList.concat([{id:myId,data:home}]):gardensList;
  return all.filter(gd=>gd.id===myId||gd.data.owner||gd.data.listed||fr.includes(gd.id)||(visiting&&visiting.id===gd.id))
    .sort((a,b)=>(b.data.owner-a.data.owner)||((b.id===myId)-(a.id===myId))||(mapLikes(b)-mapLikes(a))||String(a.data.name||'').localeCompare(String(b.data.name||'')));}
/* most liked islands first (12-likes.js) */
function mapLikes(gd){try{const i=islOf(gd.data);return i.l.g+i.l.h;}catch(e){return 0;}}
function islandSprite(gd,big){
  const w=big?64:44,h=big?40:30,c=document.createElement('canvas');c.width=w;c.height=h;const keep=X;X=c.getContext('2d');
  const cx=w/2,cy=h/2+1,rx=w/2-3,ry=h/2-5;
  ell(cx,cy+2,rx+2,ry+2,'#7cc4ea');ell(cx,cy+1,rx,ry,'#f0d8a0');
  const dry=gd&&gardenAvg(gd.data)<35;ell(cx,cy-1,rx-3,ry-3,dry?'#b7b46a':'#86c96f');ell(cx,cy+ry-4,rx-6,1,dry?'#a3a05c':'#6fb35c');
  if(big){R(cx-1,cy-14,3,12,'#fdfaf2');R(cx-1,cy-10,3,3,'#e8506c');R(cx-2,cy-16,5,2,'#3a2f38');R(cx-1,cy-15,3,1,'#ffe08a');R(cx-2,cy-18,5,2,'#e8506c');
    const pick=isleItems.slice(-40);pick.forEach((it,i)=>{const x=Math.round(cx+(it.x-ISL.cx)/ISL.rx*(rx-5)),y=Math.round(cy-1+(it.y-ISL.cy)/ISL.ry*(ry-4));
      if(Math.abs(x-cx)<3&&y<cy)return;R(x,y,1,1,it.k==='stone'?'#9aa0a8':it.k==='lantern'?'#ffe08a':it.k==='mushroom'?'#d84a4a':it.k==='shell'?'#f6d3c4':ISLE_COL[it.c||0][0]);});}
  else if(gd){const ps=(gd.data.projects||[]).slice(0,6),r=rng(hashStr(gd.id));
    ps.forEach((p,i)=>{const x=Math.round(cx-12+i*5+r()*2),y=Math.round(cy-2+(i%2?2:-1));const tall=p.progress>60;R(x,y-(tall?5:3),1,tall?5:3,'#4f9e3f');R(x-1,y-(tall?7:4),3,2,p.kind==='tree'||p.kind==='plum'?'#3f8f44':ISLE_COL[i%4][0]);});
    R(cx+10,cy-6,6,4,'#f6ead2');R(cx+9,cy-8,8,2,'#c55a3c');R(cx+12,cy-4,2,2,'#7a5434');}
  X=keep;return pxCanvas(c);
}
function renderMap(soft){
  const sea=document.getElementById('mapSea');if(!sea)return;
  {const b=document.getElementById('mapIsl');if(b&&!b.hidden){const i=islMine(),src=islFlagSticker(i.c,i.m);if(b.dataset.f!==i.c+':'+i.m){b.dataset.f=i.c+':'+i.m;b.querySelector('img').src=src;}}}
  const gs=mapGardens(),on=globalOnline();
  document.getElementById('mapOn').textContent=on>1?on+' online':roomLive()?'1 online':'';
  const sig=gs.map(gd=>gd.id+':'+peopleAt(keyOf(gd.id)).length+':'+JSON.stringify(gd.id===myId?islPub():gd.data.isl||0)).join('|')+'#'+peopleAt('isle').length+':'+isleItems.length+':'+(visiting?visiting.id:'')+scene+':'+sea.clientWidth;
  if(soft&&sea.dataset.sig===sig)return;sea.dataset.sig=sig;sea.innerHTML='';
  const Wd=sea.clientWidth||340,rings=[];let left=gs.length,ri=0;while(left>0){const cap=6+ri*5;rings.push(Math.min(cap,left));left-=cap;ri++;}
  const narrow=Wd<420,sx=Wd/2,ringX=Wd*(narrow?.3:.3),ringY=narrow?112:108,top=narrow?104:84;
  /* a phone: Idea Island on top, the gardens' islands below in two staggered columns, so names never overlap */
  const cols=narrow?2:3,g0=ISLE_OFF?70:184;
  const Hd=(narrow||ISLE_OFF)?g0-18+Math.max(1,Math.ceil(gs.length/cols))*118:Math.max(320,top*2+ringY*2*Math.max(1,rings.length)-ringY*.6);sea.style.height=Math.round(Hd)+'px';const sy=(narrow||ISLE_OFF)?78:Hd/2;
  // centred on (x,y) on whole pixels: no -50% transform, so the names stay sharp
  const place=(el,x,y)=>{sea.appendChild(el);const w=el.offsetWidth,h=el.offsetHeight;
    if(!w){el.style.transform='translate(-50%,-50%)';el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px';return;}   // map not on screen yet: measured next time
    el.style.left=Math.round(x-w/2)+'px';el.style.top=Math.round(y-h/2)+'px';};
  const mk=(name,sprite,count,cls,onTap,sub)=>{const b=document.createElement('button');b.type='button';b.className='isl '+(cls||'');b.appendChild(sprite);
    const n=document.createElement('span');n.className='in';n.textContent=name;b.appendChild(n);
    if(count>0){const o=document.createElement('span');o.className='io';o.textContent=count;o.title=count+' here now';n.appendChild(o);}
    if(sub){const s=document.createElement('span');s.className='is';s.textContent=sub;b.appendChild(s);}
    b.onclick=onTap;return b;};
  const isleN=peopleAt('isle').length+(scene==='island'?1:0);
  if(!ISLE_OFF)place(mk('Idea Island',islandSprite(null,true),isleN,'big'+(scene==='island'?' here':''),()=>{mapM.classList.remove('show');if(scene!=='island')enterIsland();},isleItems.length?(isleItems.length===1?'1 thing':isleItems.length+' things'):''),sx,sy);
  let idx=0;rings.forEach((cnt,r)=>{for(let j=0;j<cnt;j++,idx++){const gd=gs[idx],h=hashStr(gd.id);
      const a=-Math.PI/2+2*Math.PI*(j+(narrow?0:.5))/cnt+r*.45+((h%100)/100-.5)*.22,rx=ringX*(1+r*.78),ry=ringY*(1+r*.92);
      const grid=narrow||ISLE_OFF,col=idx%cols,row=Math.floor(idx/cols),nRow=Math.min(cols,gs.length-row*cols),x=grid?Math.round(Wd*(.5+(col-(nRow-1)/2)*(cols===2?.48:.3))):clamp(sx+Math.cos(a)*rx,52,Wd-52),y=grid?g0+row*118+((col&1)?40:0):sy+Math.sin(a)*ry;
      const mine=gd.id===myId,here=scene!=='island'&&((mine&&!visiting)||(visiting&&visiting.id===gd.id));
      const cnt2=peopleAt(keyOf(gd.id)).length+(here?1:0);
      const isb=mk(islTitle(gd,mine),islDraw(gd,mine),cnt2,here?'here':'',()=>{mapM.classList.remove('show');
        if(mine){if(visiting)goHome();else if(scene!=='garden')goScene('garden');}
        else if(visiting&&visiting.id===gd.id){if(scene!=='garden')goScene('garden');}
        else{visit(gd);toast('Welcome to '+gd.data.name+"'s garden 🌱",2600);}});
      isb.appendChild(islCounts(mine?islOf({isl:islPub()}):islOf(gd.data)));place(isb,x,y);}});
}

