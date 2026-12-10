/* ================= the lawn and the mower (Sisi, 6 Dec 2026) =================
   "The longer you stay away from your garden, the taller the grass and the more weeds, until it hides half of you."
   The lawn grows only while you're away from the game: half a day short tufts, 1 day longer grass and the first weeds,
   2 days knee-high with flowers (it needs mowing: Sisi, 10 Dec 2026), 4 days half your height. It adds up over visits until you mow. A push mower stands by the cottage:
   tap it to take it, walk to mow (each cut leaves a light or dark stripe), tap it again to let go.
   The lawn is a grid of 8 px cells; each cell is grown (g days), regrowing (r days, mown before your last time away) or
   freshly mown (a light or a dark stripe). Saved in your own row gardens/<uid>/x/lawn (public, so visitors see it), in
   the portal version only in the browser. Drawn into one cached layer that is redrawn only when something changes. */
const LAWN={x0:-320,y0:144,c:8,nx:110,ny:62,top:16};   // x -320..560 (wide screens), y 144..640 (past the bottom edge); top: room for tall blades
const LAWN_H=[0,3,5,8,14];                               // blade height per level (14: half of her)
const lwLevel=d=>d>=4?4:d>=2?3:d>=1?2:d>=.5?1:0;   // Sisi, 10 Dec 2026: two days away and it needs mowing (was 1/2/4/7 days)
const LAWN_AWAY=.25;                                     // shorter breaks (under 6 hours) don't count as time away
const lwHash=(i,j,k)=>{let h=(i*73856093)^(j*19349663)^(k*83492791);h=(h^(h>>>13))*1274126177;return ((h^(h>>>16))>>>0)%1000;};

/* ---- the saved state ---- */
function lwBlank(){return {g:0,r:0,s:Date.now(),c:new Uint8Array(LAWN.nx*LAWN.ny),v:0};}
function lwEncode(c){let s='';for(let k=0;k<c.length;k+=4)s+=String.fromCharCode((c[k]&3)|((c[k+1]&3)<<2)|((c[k+2]&3)<<4)|((c[k+3]&3)<<6));return btoa(s);}
function lwDecode(str){const c=new Uint8Array(LAWN.nx*LAWN.ny);try{const b=atob(String(str||''));for(let k=0;k<b.length&&k*4<c.length;k++){const v=b.charCodeAt(k);for(let q=0;q<4;q++)if(k*4+q<c.length)c[k*4+q]=(v>>(q*2))&3;}}catch(e){}return c;}
function lwClean(o){o=o&&typeof o==='object'?o:{};const d=v=>Math.max(0,Math.min(365,+v||0));
  return {g:d(o.g),r:d(o.r),s:Number.isFinite(+o.s)&&+o.s>1.7e12?+o.s:Date.now(),c:o.c instanceof Uint8Array?o.c:lwDecode(o.c),v:Math.max(0,Math.floor(+o.v||0))};}
const lwPack=m=>({g:Math.round(m.g*100)/100,r:Math.round(m.r*100)/100,s:Math.round(m.s),c:lwEncode(m.c),v:m.v});
let lwMe=null,lwGrew=false,lwHost=null,lwHostId='',lwHostAt=0,lwSaveT=0,lwSeenAt=0;
const lwKey=()=>'garden-lawn-'+(myId||'me');
// time away: added to the grass once per visit; freshly mown stripes start regrowing
function lwGrow(m,now){const dd=(now-m.s)/864e5;m.s=now;if(dd<LAWN_AWAY)return false;
  let reg=false;for(let k=0;k<m.c.length;k++)if(m.c[k]===1){reg=true;break;}
  m.g+=dd;m.r=reg?m.r+dd:dd;for(let k=0;k<m.c.length;k++)if(m.c[k]>=2)m.c[k]=1;
  lwSettle(m);return true;}
// when nothing of the old grass is left, the regrowing grass becomes the lawn
function lwSettle(m){let full=0,reg=0;for(const v of m.c){if(v===0)full++;else if(v===1)reg++;}
  if(!full){m.g=reg?m.r:0;m.r=0;for(let k=0;k<m.c.length;k++)if(m.c[k]===1)m.c[k]=0;}}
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
        if(s.v>lwMe.v){lwMe=s;lwGrew=false;lwDirty=true;}else if(lwMe.v>s.v)lwSave(true);}).catch(()=>{lwWait=false;});}
    else if(fresh)lwMe.s=lwStart();}
  if(!lwGrew&&!lwWait&&home&&!visiting){lwGrew=true;if(lwGrow(lwMe,Date.now())){lwDirty=true;lwSave(true);}}
  return lwMe;}
function lwSave(now){const m=lwMe;if(!m)return;clearTimeout(lwSaveT);
  const go=()=>{m.v++;const p=lwPack(m);try{localStorage.setItem(lwKey(),JSON.stringify(p));}catch(e){}if(window.__lawn&&myId)window.__lawn.save(p);};
  if(now)go();else lwSaveT=setTimeout(go,4000);}
// while you're here the lawn doesn't grow: "last here" moves along every few minutes and when you leave
setInterval(()=>{if(lwMe&&lwGrew&&!document.hidden&&!visiting){lwMe.s=Date.now();if(Date.now()-lwSeenAt>300000){lwSeenAt=Date.now();lwSave(true);}}},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&lwMe&&lwGrew&&!visiting){lwMe.s=Date.now();lwSave(true);}});
// whose lawn is on screen: yours at home, the host's when visiting (it keeps growing while they're away)
function lwHere(){
  if(!visiting)return lwMine();
  const id=String(visiting.id||'');if(!id||!window.__lawn)return null;
  if(id!==lwHostId||performance.now()-lwHostAt>60000){lwHostAt=performance.now();if(id!==lwHostId){lwHostId=id;lwHost=null;lwDirty=true;}
    window.__lawn.load(id).then(d=>{if(lwHostId!==id)return;
      let m;if(d)m=lwClean(d);else{   // no lawn of theirs saved yet: it has grown since they were last around (their garden says when)
        const sn=+(visiting&&visiting.data&&visiting.data.seen)||0;if(!(sn>1.7e12)){lwHost=null;lwDirty=true;return;}m=lwBlank();m.s=sn;}
      if(!(typeof hostLive==='function'&&hostLive()))lwGrow(m,Date.now());   // away right now: what has grown since
      lwHost=m;lwDirty=true;}).catch(()=>{});}
  return lwHost;}

/* ---- where grass grows: the open lawn, not paths, water, the pool deck, beds, the patch or things that stand there ---- */
function lwGrows(x,y){
  if(x>111&&x<129&&y>350)return false;                                       // the path down to the dock
  if(x>POOL.x0-9&&x<POOL.x1+9&&y>POOL.y0-9&&y<POOL.y1+9)return false;        // the pool and its deck
  if(x>=VPATCH.x0-2&&x<=VPATCH.x1+2&&y>=VPATCH.y0-2&&y<=VPATCH.y1+3)return false;   // the vegetable patch
  if(Math.hypot((x-POND.x)/(POND.rx+4),(y-POND.y)/(POND.ry+4))<1)return false;
  if(x>BOARD.x0-3&&x<BOARD.x1+6&&y>BOARD.y-8&&y<BOARD.y+10)return false;    // the diving board
  const ex=Math.max(-OX+10,Math.min(CW+OX-10,x)),ey=Math.min(y,WORLD_H-8);   // right up to the screen's edges, no frame
  return !blocked(ex,ey)&&!isWater(x,y);}
// how high grass rooted at (x,by) may reach: it never climbs over the hedge or over the front of the vegetable patch
function lwCap(x,by){
  if(by>=362&&by<384)return by-362;
  if(by>=346&&by<354&&(Math.abs(x-101)<5||Math.abs(x-138)<5))return 0;      // the gate posts
  if(x>BOARD.x0-4&&x<BOARD.x1+7&&by>BOARD.y&&by<BOARD.y+18)return by-BOARD.y-2;   // under the diving board
  if(x>=VPATCH.x0-4&&x<=VPATCH.x1+4&&by>VPATCH.y1&&by<VPATCH.y1+18)return by-VPATCH.y1-1;
  return 99;}

/* ---- drawing: one cached layer ---- */
const lwCv=document.createElement('canvas');lwCv.width=LAWN.nx*LAWN.c;lwCv.height=LAWN.ny*LAWN.c+LAWN.top;
const lwX=lwCv.getContext('2d');
let lwDirty=true,lwDrawnAt=0,lwEmpty=true,lwMask=null,lwMaskKey='';
const LW_COL={d:'#4f9e43',m:'#6bb35c',t:'#8fd17c',hi:'#a6dc8f'};
function lwCellH(m,k){const v=m.c[k];return v>=2?0:LAWN_H[lwLevel(v===1?m.r:m.g)];}
// one cell: one or two tufts of blades fanning out from a root, and now and then a weed
function lwBlades(put,m,i,j,from){
  const k=i+j*LAWN.nx,v=m.c[k],h=lwCellH(m,k);if(!h)return;
  const x0=LAWN.x0+i*LAWN.c,y0=LAWN.y0+j*LAWN.c,lv=lwLevel(v===1?m.r:m.g);
  const tuft=(bx,by,hh,q)=>{const n=lv>=3?5:3;hh=Math.min(hh,lwCap(bx,by));if(hh<2)return;
    for(let b=0;b<n;b++){const o=b-(n>>1),bh=Math.max(2,hh-Math.abs(o)*(lv>=3?2:1)-lwHash(i,j,q+b)%2),lean=o?Math.sign(o)*(bh>=7?1:0):0,half=bh>>1;
      put(bx+o-lean,by-half,1,half,LW_COL.d);put(bx+o,by-bh,1,bh-half,LW_COL.m);put(bx+o,by-bh,1,1,lv>=3&&b===n>>1?LW_COL.hi:LW_COL.t);}};
  const n=lv>=2?2:1;
  for(let q=0;q<n;q++){const bx=x0+2+lwHash(i,j,q*7)%4+(q?2:0),by=y0+3+lwHash(i,j,q*7+3)%5;if(from!==undefined&&by<from)continue;tuft(bx,by,h+(q?-1:0),q*11);}
  // weeds from 2 days: a flat rosette of leaves around a centre, lit top left, darkest on the bottom rim
  const wd=lv>=4?100:lv>=3?80:lv>=2?60:0,hh=lwHash(i,j,77);
  if(hh<wd){const wx=x0+3+lwHash(i,j,78)%3,wy=y0+4+lwHash(i,j,79)%3;
    if(from===undefined||wy>=from){const C={l:'#7cc464',m:'#5aa14b',c:'#4a8f3f',d:'#3a7a33'};
      ['..l.l..','.lmlmm.','lmmcmmm','.dd.dd.'].forEach((r,y)=>[...r].forEach((ch,x)=>{if(C[ch])put(wx-3+x,wy-3+y,1,1,C[ch]);}));}}
  // flowers from 4 days, in loose patches with plain grass between: buds, heads and now and then an open head
  if(lv>=3){const pv=lwHash(i>>2,(j/3)|0,501),fh=lwHash(i,j,91);
    if(pv<(lv>=4?190:120)&&fh<420){const fx=x0+2+lwHash(i,j,92)%4,fy=y0+4+lwHash(i,j,93)%3;if(from!==undefined&&fy<from)return;
      const sh=Math.min(h+2,lwCap(fx,fy)),sz=fh%10<1?5:fh%10<5?3:2,purple=fh%4===0;if(sh<3)return;
      const A=purple?'#a868c8':'#f2c94c',L=purple?'#c9a6e8':'#fff3b0',top=fy-sh;
      put(fx,top+1,1,sh-1,'#4f9e43');
      if(sz===2){put(fx,top-1,1,2,A);put(fx,top-1,1,1,L);}
      else if(sz===3){put(fx-1,top-1,3,1,A);put(fx,top-2,1,3,A);put(fx,top-2,1,1,L);put(fx-1,top-1,1,1,L);}
      else{put(fx-1,top-3,3,1,A);put(fx-2,top-2,5,2,A);put(fx-1,top,3,1,A);put(fx-1,top-3,1,1,L);put(fx-2,top-2,1,1,L);put(fx,top-2,1,1,L);}}}}
function lwRedraw(m){
  lwX.clearRect(0,0,lwCv.width,lwCv.height);lwEmpty=true;if(!m)return;
  // only what can be on screen: the world plus the sides a wide screen shows
  const i0=Math.max(0,Math.floor((-OX-LAWN.x0)/LAWN.c)-1),i1=Math.min(LAWN.nx-1,Math.ceil((CW+OX-LAWN.x0)/LAWN.c)+1);
  const mk=OX+'|'+skills().map(b=>posOf(b).join()).join()+'|'+projects().map(p=>posOf(p).join()).join()+'|'+(visiting?visiting.id:'');
  if(!lwMask||mk!==lwMaskKey){lwMaskKey=mk;lwMask=new Uint8Array(LAWN.nx*LAWN.ny);
    for(let j=0;j<LAWN.ny;j++)for(let i=i0;i<=i1;i++)lwMask[i+j*LAWN.nx]=lwGrows(LAWN.x0+i*LAWN.c+4,LAWN.y0+j*LAWN.c+4)?1:2;}
  const put=(x,y,w,h,c)=>{lwX.fillStyle=c;lwX.fillRect(x-LAWN.x0,y-LAWN.y0+LAWN.top,w,h);};
  for(let j=0;j<LAWN.ny;j++)for(let i=i0;i<=i1;i++){const k=i+j*LAWN.nx;if(lwMask[k]!==1)continue;const v=m.c[k];
    }   // mown cells simply show the normal lawn again (Sisi, 6 Dec 2026: no flat stripes, the plain lawn is perfect)
  // the grown grass: a darker meadow floor first, then the tufts row by row (lower rows in front)
  for(let j=0;j<LAWN.ny;j++)for(let i=i0;i<=i1;i++){const k=i+j*LAWN.nx;if(lwMask[k]!==1||m.c[k]>=2)continue;const h=lwCellH(m,k);if(!h)continue;
    lwX.globalAlpha=Math.min(.55,.15+h*.04);put(LAWN.x0+i*LAWN.c,LAWN.y0+j*LAWN.c,LAWN.c,LAWN.c,'#4f9a42');lwX.globalAlpha=1;}
  for(let j=0;j<LAWN.ny;j++)for(let i=i0;i<=i1;i++){const k=i+j*LAWN.nx;if(lwMask[k]===1&&m.c[k]<2&&lwCellH(m,k)){lwBlades(put,m,i,j);lwEmpty=false;}}}
function drawLawn(){
  if(scene!=='garden')return;const m=lwHere();
  if(lwDirty&&performance.now()-lwDrawnAt>180){lwDirty=false;lwDrawnAt=performance.now();lwRedraw(m);}
  if(!lwEmpty)g.drawImage(lwCv,LAWN.x0,LAWN.y0-LAWN.top);}
// standing in tall grass: blades in the field's own mottled greens in front of her feet, rooted at different heights,
// tips leaning both ways, a few sticking out past her sides; at 7 days they hide half of her
function lawnFront(x,y){
  if(scene!=='garden'||lwEmpty||!lwMask)return;const m=lwHere();if(!m)return;
  const i=Math.floor((x-LAWN.x0)/LAWN.c),j=Math.floor((y-LAWN.y0)/LAWN.c);if(i<0||j<0||i>=LAWN.nx||j>=LAWN.ny)return;
  const k=i+j*LAWN.nx;if(lwMask[k]!==1||m.c[k]>=2)return;const h=lwCellH(m,k);if(h<5)return;
  const X0=Math.round(x),Y=Math.round(y)+2,hs=(a,b)=>lwHash(i*31+a,j*17+b,333);
  const mot=(px,py)=>{const q=lwHash(px,py,444)%20;return q<11?LW_COL.m:q<16?'#5ea94f':q<19?LW_COL.d:LW_COL.t;};   // the field's speckle
  for(let dx=-8;dx<=8;dx++){const ad=Math.abs(dx),r=hs(dx+20,0);
    if(ad>=6&&r%3)continue;                                   // the sides fray: only some blades out there
    // over her the blades start at her feet and their tips change height smoothly, so no lone pixel of her shows;
    // only out at the sides do they start higher and lean
    const root=ad>=6?Y-r%4:Y,bh=ad>=6?Math.max(2,h-3-r%3-(Y-root)):h-1+Math.round(1.4*Math.sin(dx*1.1+(r%7))),lean=ad>=6?(r>>4)%3-1:0,px=X0+dx;
    for(let yy=root-bh+2;yy<root;yy++)R(px,yy,1,1,mot(px,yy));
    R(px+lean,root-bh,1,2,LW_COL.m);R(px+lean,root-bh,1,1,(r>>8)%3?LW_COL.t:LW_COL.hi);}}

/* ---- the mower ---- */
const MOWER0={x:150,y:168};   // its spot by the cottage
let mowing=false,mwPark=null,mwLast=null,mwSnd=null,mwCut=0;
const mwKey=()=>'garden-mower-'+(myId||'me');
function mwParked(){if(visiting)return MOWER0;if(!mwPark){try{const p=JSON.parse(localStorage.getItem(mwKey()));if(p&&Number.isFinite(p.x)&&Number.isFinite(p.y))mwPark=p;}catch(e){}mwPark=mwPark||{...MOWER0};}return mwPark;}
function mwPos(){return mowing?{x:Math.round(av.x+(av.dir||1)*11),y:Math.round(av.y+1),d:av.dir||1}:{...mwParked(),d:mwParked().d||1};}
// the mower (Bob, 6 Dec 2026, Sisi: "too simple"): a red deck with a white stripe, the engine on top with its yellow cap and
// pull cord, a grass bag at the back, a small front wheel and a big back wheel with silver hubs, a loop handle with a grip
const MOWER_ART=['.......kkkkk.......','......kEEEyEk......','kkkkk.keeeeek......','kBBBk.kesseek......','kBbbkkkkkkkkkkkk...',
  'kbbbkRRRRRRRRRRRk..','kbbbkrrwwwwwwrrrRk.','kbbbkrrrrrrrrrrrrrk','kkkkkDDDDDDDDDDDDDk','.kttttk.....kttk...','.kthhtk.....kthk...','..kkkk.......kk....'];
const MOWER_PAL={k:'#2a2430',E:'#6a6476',e:'#3a3440',y:'#f2c94c',s:'#c9ccd6',B:'#8d9b7c',b:'#65735a',R:'#f07a6a',r:'#d9483b',w:'#f3e4c6',D:'#8a2a22',t:'#3a3440',h:'#c9ccd6'};
function drawMower(x,y,d){
  X.globalAlpha=.25;ell(x,y+1,10,2,'#2a4a20');X.globalAlpha=1;
  // the handle: two silver bars from the back of the deck up to her hands when she pushes, leaning back when it stands
  const bx=x-d*6,by=y-8,hx=mowing?Math.round(av.x+d*3):x-d*12,hy=mowing?Math.round(av.y-11):y-19,n=Math.max(Math.abs(hx-bx),Math.abs(hy-by));
  for(let s=0;s<=n;s++){const px=Math.round(bx+(hx-bx)*s/n),py=Math.round(by+(hy-by)*s/n);R(px,py,1,2,'#2a2430');R(px+d,py,1,1,'#9a94a6');}
  R(hx-2,hy-1,5,3,'#2a2430');R(hx-1,hy,3,1,'#5a5466');
  MOWER_ART.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.')R(x+d*(i-9),y-11+j,1,1,MOWER_PAL[c]);}));
  if(mowing&&Math.floor(performance.now()/90)%2)R(x+d*(-9),y-9,1,1,'#2a2430');}   // the engine shakes a little
function mowerItems(){if(scene!=='garden')return [];const p=mwPos();return [{y:p.y+(mowing?.1:0),d:()=>drawMower(p.x,p.y,p.d)}];}
const mwAt=(x,y)=>{const p=mwPos();return Math.abs(x-p.x)<12&&y>p.y-20&&y<p.y+4;};
function mowTap(x,y){
  if(scene!=='garden')return false;
  if(mowing){if(mwAt(x,y)||Math.hypot(x-av.x,y-(av.y-10))<10){mowStop();return true;}return false;}
  if(!mwAt(x,y)||riding||drive)return false;
  if(visiting){vgSayAt(mwParked().x,mwParked().y,'Their lawn mower');return true;}
  const p=mwParked(),side=av.x<p.x?-1:1;
  gGo(p.x+side*11,p.y-1,()=>{av.dir=-side;mowing=true;mwLast={x:av.x,y:av.y};mwSound(true);try{Sfx.click(true);}catch(e){}});
  return true;}
function mowStop(){if(!mowing)return;const p=mwPos();mowing=false;mwPark={x:p.x,y:p.y,d:p.d};try{localStorage.setItem(mwKey(),JSON.stringify(mwPark));}catch(e){}mwSound(false);lwSave(true);}
// a soft motor hum while you push it
function mwSound(on){try{
  if(!on){if(mwSnd){const s=mwSnd;mwSnd=null;s.g.gain.setTargetAtTime(0,s.c.currentTime,.08);setTimeout(()=>{try{s.o.stop();s.o2.stop();}catch(e){}},500);}return;}
  const c=Snd.unlock();if(!c||mwSnd)return;
  const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g2=c.createGain();
  o.type='sawtooth';o.frequency.value=58;o2.type='square';o2.frequency.value=29.5;f.type='lowpass';f.frequency.value=380;g2.gain.value=0;
  o.connect(f);o2.connect(f);f.connect(g2);g2.connect(c.destination);o.start();o2.start();mwSnd={c,o,o2,g:g2};}catch(e){}}
// every frame: what's under the blades gets cut
function lawnUpdate(){
  if(!mowing)return;
  if(scene!=='garden'||av.swim||visiting||riding||drive||slide||av.jump||mySeat!==null||wsSeat!==null){mowStop();return;}   // you can't mow from the alpaca, the car, the slide or a seat
  const m=lwMine(),moved=mwLast&&Math.hypot(av.x-mwLast.x,av.y-mwLast.y)>.4;
  if(mwSnd)mwSnd.g.gain.setTargetAtTime(moved?.05:.025,mwSnd.c.currentTime,.1);
  if(!moved)return;
  const dx=av.x-mwLast.x,dy=av.y-mwLast.y;mwLast={x:av.x,y:av.y};
  const shade=Math.abs(dy)>Math.abs(dx)?(dy<0?2:3):(dx>0?2:3),p=mwPos();let cut=0;
  for(let yy=p.y-3;yy<=p.y+1;yy+=2)for(let xx=p.x-5;xx<=p.x+5;xx+=2){
    const i=Math.floor((xx-LAWN.x0)/LAWN.c),j=Math.floor((yy-LAWN.y0)/LAWN.c);if(i<0||j<0||i>=LAWN.nx||j>=LAWN.ny)continue;
    const k=i+j*LAWN.nx;if(lwMask&&lwMask[k]!==1)continue;
    if(m.c[k]<2){if(lwCellH(m,k)>=5&&Math.random()<.5)spawn({kind:'clip',x:LAWN.x0+i*LAWN.c+4,y:LAWN.y0+j*LAWN.c+4,vx:(Math.random()-.5)*30,vy:-18-Math.random()*14,life:.5});
      m.c[k]=shade;cut++;}}
  if(cut){mwCut+=cut;lwSettle(m);lwDirty=true;lwSave(false);}}

// for the automated checks
window.__lawn_state=()=>{const m=lwHere();if(!m)return null;let full=0,reg=0,mown=0;for(const v of m.c){if(v===0)full++;else if(v===1)reg++;else mown++;}
  return {g:m.g,r:m.r,level:lwLevel(m.g),mown,mowing,cut:mwCut,mower:mwPos(),drawn:!lwEmpty};};
window.__lawnSpot=k=>{const p=k==='mower'?mwPos():{x:av.x,y:av.y-10};return window.__garden(p.x,p.y-6);};
window.__lawnFresh=d=>{SEEN0=Date.now()-d*864e5;lwMe=null;lwGrew=false;lwWait=false;try{localStorage.removeItem(lwKey());}catch(e){}};   // tests: a gardener from before the lawn, last around d days ago
