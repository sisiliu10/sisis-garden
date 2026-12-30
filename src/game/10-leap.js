/* ================= leaping over the hedge and the pond =================
   Two wishes of 25 Dec 2026: a player's "über den Teich springen können auf den Steg" and Sisi's "Will dass man besser die
   Hecke überqueren kann und den Teich, kommt manchmal im Spielfluss blöd". A tap on the other side simply takes you there, on
   foot and on Mochi: you go straight on, over the hedge with one leap, over the pond by the jetty (bank to jetty, jetty to
   bank). With the keys: walk on against it, or space. Every way in the garden is looked at once (`leapCheck`), so whatever you
   tap over there works too. The Chinese Courtyard has a wall instead of a hedge: there the way goes through its gate.
   Tractor and car can't leap: they find the gate and drive round the pond (gGo, 10-whimsy.js). */
const HEDGE={y0:403,y1:416,mid:410,top:398,bot:420};   /* the hedge's rows (solidAt), where you leap from and land */
const hedgeLow=()=>gsty().fence!=='lattice';
const leapOk=()=>scene==='garden'&&!drive&&!av.swim&&!av.jump&&!av.hop&&!passOf&&av.water<=0;
const leapFree=(a,b)=>!isWater(a,b)&&!blocked(a,b)&&!blocked(a-1,b)&&!blocked(a+1,b)&&!blocked(a,b-1)&&!blocked(a,b+1);
let leapPushT=0;
function leapTo(x,y,cb){
  const d=Math.hypot(x-av.x,y-av.y),r=av.run;startHop(x,y);av.run=r;leapPushT=0;   /* you run on after it */
  if(av.hop)Object.assign(av.hop,{leap:true,h:16+d*.16,d:.42+d/320});
  av.target={x,y,onArrive:cb,w:1};}   /* kept during the flight: whoever waits for you to arrive goes on waiting */
/* ---------- one way of moving everywhere (Sisi, 26 Dec 2026: "Bewegung des Avatar überall gleich, d.h. im Garten bitte z.B. auch
   springen können"; 30 Dec 2026: "Navigation der Figur bisschen verwirrend", three taps in four had begun with a jump): one tap goes
   there, near = walk, farther than JUMP_FAR = run, and a new tap turns you at once; a double tap jumps there, space jumps where
   nothing else is to do. Every way is an `av.target`, so it is looked at once here (`jumpCheck`): after a double tap one jump
   straight over whatever stands in between (`jumpWay`). Steering, stalking an animal, riding,
   driving and swimming stay as they are. */
const JUMP_FAR=70;
const jumpPlace=()=>scene+(scene==='house'?hroom:'');
const jumpOk=()=>!(riding||drive||av.swim||av.jump||av.hop||passOf||av.water>0||voy||wdSteerOn||wdSw||slide||fling||knock||climb||cfDown);
function jumpTo(x,y){const d=Math.hypot(x-av.x,y-av.y);startHop(x,y,{go:1,leap:true,h:clamp(d*.2,9,28),d:clamp(.2+d/800,.26,.5)});}
function jumpCheck(){const q=av.target;if(!q||q.j||!jumpOk())return;q.j=1;
  const dbl=av.dbl,run=av.run;av.dbl=false;const L=Math.hypot(q.x-av.x,q.y-av.y);
  if(q.wk||!dbl||L<14||scene==='garden'&&isWater(q.x,q.y))return;
  /* something solid at the end (a machine, a bush): down right in front of it */
  for(let r=L;r>L*.5;r-=2){const x=av.x+(q.x-av.x)*r/L,y=av.y+(q.y-av.y)*r/L;
    if(!blocked(x,y)&&!(scene==='garden'&&isWater(x,y))){jumpTo(x,y);q.w=1;av.target=q;av.run=run;return;}}}
function jumpWay(x,y,cb){if(!av.dbl||Math.hypot(x-av.x,y-av.y)<14||!jumpOk()||!(scene!=='garden'||leapOk())||blocked(x,y))return false;   /* a solid end: the path knows from which side */
  const was=av.target;av.target={x,y,onArrive:cb,w:1};jumpCheck();if(av.hop)return true;av.target=was;return false;}
/* space: a little jump, on the spot or the way the arrow keys point */
const jumpSits=()=>scene==='house'&&(napping||deskSit||rmSeatOn()||tLie||inBooth||cSeat!==null||kSeat!==null)||scene==='garden'&&comeBusy();
function jumpKey(){if(!jumpOk()||jumpSits())return;
  const dx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),dy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0),u=[dx,dy],l=Math.hypot(...u)||1;
  let x=av.x,y=av.y;if(dx||dy)for(const r of [32,24,16,8]){const a=av.x+u[0]/l*r,b=av.y+u[1]/l*r;if(!blocked(a,b)&&!(scene==='garden'&&isWater(a,b))){x=a;y=b;break;}}
  startHop(x,y,{go:1,leap:true,h:14,d:.36});}
/* how high someone is in the air right now, outside the garden (which draws its jumps itself): drawAvatar lifts them */
function jumpUp(id){const J=id==='me'?av.hop:hopGh[id];if(!J||scene==='garden')return 0;
  const k=id==='me'?J.t:(performance.now()-J.at)/J.d;return k>0&&k<1?Math.round(Math.sin(Math.PI*k)*J.h):0;}
/* the column nearest to x where both sides of the hedge are free */
function hedgeSpot(x,max){for(let i=0;i<=max;i++)for(const s of i?[1,-1]:[1]){const a=Math.round(x)+i*s;if(leapFree(a,HEDGE.top)&&leapFree(a,HEDGE.bot))return a;}return null;}
function hedgeWay(tx,ty,cb){
  const up=av.y>HEDGE.mid;if(up===ty>HEDGE.mid)return false;
  const r=av.run,on=()=>{av.run=r;gGo(tx,ty,cb);},ty1=up?HEDGE.top:HEDGE.bot,x=av.x+(tx-av.x)*(HEDGE.mid-av.y)/(ty-av.y||1);
  const hx=hedgeLow()&&Math.abs(x-FOUNT.x)>13?hedgeSpot(clamp(x,-OX+12,CW+OX-12),60):null;
  if(hx===null){gGo1(120,ty1+(up?-3:3),on);return true;}   /* through the gate */
  const go=()=>{av.run=r;leapTo(hx,ty1,on);};
  if(Math.abs(av.x-hx)<4&&Math.abs(av.y-HEDGE.mid)<18)go();else gGo(hx,up?HEDGE.bot:HEDGE.top,go);
  return true;}
/* the first free spot on the bank on the straight way from the jetty (x,y) towards (tx,ty) */
function pondBank(x,y,tx,ty){
  const d=Math.hypot(tx-x,ty-y)||1;
  for(let r=6;r<100;r++){const a=x+(tx-x)/d*r,b=y+(ty-y)/d*r;if(!inPond(a,b,3)&&!onDock(a,b)&&leapFree(a,b))return [a,b];}
  return null;}
/* over the pond by the jetty, unless walking round it is shorter; onto the jetty from beside or below always with a leap */
function pondWay(tx,ty,cb){
  const here=onDock(av.x,av.y),onto=!here&&onDock(tx,ty)&&av.y>POND.y-POND.ry-2,down=(here||av.y<DOCK.y0)&&ty>POND.y&&!onDock(tx,ty),up=av.y>POND.y&&ty<DOCK.y0;
  if(!down&&!up&&!onto)return false;
  const end=here&&av.y>DOCK.y1-12,jx=onto?tx:end?av.x:POND.x+clamp(((down?tx:av.x)-POND.x)/8,-7,7),jy=onto?Math.min(ty,DOCK.y1-3):end?av.y:DOCK.y1-3;
  const via=(x,y)=>Math.hypot(x-av.x,y-av.y)+Math.hypot(tx-x,ty-y),side=POND.rx+8;
  if(!onto&&via(jx,jy)>Math.min(via(POND.x-side,POND.y),via(POND.x+side,POND.y)))return false;
  const b=down?pondBank(jx,jy,tx,ty):pondBank(jx,jy,av.x,av.y);if(!b)return false;
  const r=av.run,on=()=>{av.run=r;gGo(tx,ty,cb);};
  if(down){const go=()=>{av.run=r;leapTo(b[0],b[1],on);};if(end)go();else gGo1(jx,jy,go);}
  else gGo1(b[0],b[1],()=>{av.run=r;leapTo(jx,jy,on);});
  return true;}
/* true = the way leads over hedge or pond and you are on it */
const leapWay=(tx,ty,cb)=>leapOk()&&(hedgeWay(tx,ty,cb)||pondWay(tx,ty,cb));
/* a new place to walk to: does hedge or pond lie in between? */
function leapCheck(){const q=av.target;if(!q||q.w||!leapOk())return;q.w=1;const r=av.run;if(leapWay(q.x,q.y,q.onArrive))av.run=r;}
/* a tap into the hedge means the other side of it */
const hedgeTap=(x,y)=>y>HEDGE.y0-7&&y<HEDGE.y1+3&&Math.abs(x-FOUNT.x)>13?(av.y<HEDGE.mid?HEDGE.bot+4:HEDGE.top-4):y;
/* where a leap in the direction (ux,uy) lands: over the hedge, onto the jetty, from its end to the bank; else null */
function leapAim(ux,uy){
  if(Math.abs(uy)>.5&&hedgeLow()&&Math.abs(av.x-FOUNT.x)>=15&&(uy>0?av.y<=HEDGE.y0&&av.y>HEDGE.y0-14:av.y>=HEDGE.y1&&av.y<HEDGE.y1+14)){
    const x=hedgeSpot(av.x+ux*8,10);return x===null?null:[x,uy>0?HEDGE.bot:HEDGE.top];}
  if(onDock(av.x,av.y))return uy>.5&&av.y>DOCK.y1-6?pondBank(av.x,av.y,av.x+ux,av.y+uy):null;
  if(!inPond(av.x,av.y,18))return null;
  for(let r=4;r<100;r++){const x=av.x+ux*r,y=av.y+uy*r;
    if(x>DOCK.x0-3&&x<DOCK.x1+3&&y>DOCK.y0+4&&y<DOCK.y1)return [clamp(x,DOCK.x0+5,DOCK.x1-5),Math.min(y,DOCK.y1-3)];
    if(r>16&&!inPond(x,y,3))return null;}
  return null;}
/* the keys: walking on against hedge or water for a moment */
function leapPush(dt,ux,uy){
  const to=leapOk()&&blocked(av.x+ux*3,av.y+uy*3)?leapAim(ux,uy):null;if(!to){leapPushT=0;return false;}
  leapPushT+=dt;if(leapPushT<.14)return false;
  leapTo(...to);return true;}
/* space in front of hedge or pond; at the jetty's end space casts the line */
function leapKey(){
  if(!leapOk()||riding||onDock(av.x,av.y))return false;
  let to=leapAim(0,av.y<HEDGE.mid?1:-1);
  if(!to&&av.y>POND.y-POND.ry&&inPond(av.x,av.y,18)){fishPickSpot();to=[FSPOT.x,FSPOT.y];}
  if(!to)return false;leapTo(...to);return true;}
/* the landing: on the jetty the wood knocks and rings run out from its posts */
function leapLand(){
  buzz('drop');if(!onDock(av.x,av.y))return;
  try{Sfx.sit(.45);}catch(e){}for(const x of [DOCK.x0-1,DOCK.x1+1])spawn({kind:'ring',x,y:DOCK.y1+4,r:6,life:.7});}
function hopShadow(x,y,lift,h,big){g.globalAlpha=.22*(1-lift/(h+20));ell(x,y,Math.max(3,(big?11:7)-lift*.12),2,'#1d1a22');g.globalAlpha=1;}
/* friends play every leap themselves, the same arc, from its start, end and height, sent until shortly after the landing */
let hopN=0,hopLast=null;const hopGh={};
function hopSend(){const J=hopLast;return J&&J.in===jumpPlace()&&performance.now()-J.at<J.d*1000+500?[J.n,Math.round(J.fx),Math.round(J.fy),Math.round(J.tx),Math.round(J.ty),Math.round(J.h),Math.round(J.d*1000)]:0;}
function hopApply(o,id,q){const now=performance.now();
  if(Array.isArray(q)&&q.length===7&&q.every(v=>Number.isFinite(v))&&(!hopGh[id]||hopGh[id].n!==q[0])){const X1=v=>clamp(v,-OX,CW+OX),Y1=v=>clamp(v,0,WORLD_H+30);
    hopGh[id]={n:q[0],fx:X1(q[1]),fy:Y1(q[2]),tx:X1(q[3]),ty:Y1(q[4]),h:clamp(q[5],0,40),d:clamp(q[6],200,1200),at:now};}
  const F=hopGh[id];if(!F)return;const k=(now-F.at)/F.d;
  if(k>=1){if(!F.down){F.down=true;if(scene==='garden')for(let i=0;i<5;i++)spawn({kind:'puff',x:F.tx+(Math.random()*12-6),y:F.ty-1,vy:-4,life:.4});}if(!q)delete hopGh[id];return;}
  if(scene!=='garden'){o.x=F.fx+(F.tx-F.fx)*k;o.y=F.fy+(F.ty-F.fy)*k;o.moving=false;o.back=F.ty<F.fy-Math.abs(F.tx-F.fx);return;}
  const y=F.fy+(F.ty-F.fy)*k,lift=Math.sin(Math.PI*k)*F.h;
  o.x=F.fx+(F.tx-F.fx)*k;o.y=y-lift;o.moving=!!o.ride;o.fi=0;o.back=F.ty<F.fy-Math.abs(F.tx-F.fx);o.hop={k,y,lift,h:F.h};}
window.__leap=()=>({on:!!(av.hop&&av.hop.leap),up:jumpUp('me'),at:jumpPlace(),go1:!!(av.hop&&av.hop.go),dock:onDock(av.x,av.y),n:hopN,x:av.x,y:av.y,ride:!!riding,go:!!av.target});window.__leapPeer=()=>livePeers().map(p=>p.hop?Math.round(p.hop.lift):0);   // tests
window.__placeAt=(x,y)=>[(RX+x)*S,(RY+y)*S];window.__placePut=(x,y)=>{av.x=x;av.y=y;av.target=null;av.hop=null;};window.__rmSpot=(u,v)=>rmXY(u,v);   // tests: a spot in the café or the cottage
