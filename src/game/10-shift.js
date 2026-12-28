/* ================= your own shift in the tree café (Sisi, 28 Dec 2026: "Man sollte da auch selber eigene Schichten übernehmen") =================
   A tap on the board takes a free place: you stand behind the counter in an apron, Ida has her break up on the balcony. The
   town's residents come in and wish for something in a bubble; you take it from the counter's front (two things at most) and
   bring it to them. Friends in the café tap the board too and help, up to three. About a minute; the goal pays what Serve
   paid (15 coins, three times a day), the window Serve is gone.
   Whoever took the first place keeps the round (`shf.host`) and shows it to everyone over presence `sf`: the clock, how many
   are served, the guests. Helpers send only whom they served. Nothing is stored but the paid rounds of the day. */
const SRV_PAY=15,SRV_DAY=3,SHF_TIME=70,SHF_GOAL=12,SHF_MAX=3,SHF_SP=78,SHF_EAT=2.4;
function srvDayKey(){return 'garden-serve-'+(myId||'me');}
function srvToday(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function srvPaidToday(){try{const o=JSON.parse(localStorage.getItem(srvDayKey()));return o&&o.d===srvToday()?o.n|0:0;}catch(e){return 0;}}
function srvMarkPaid(){try{localStorage.setItem(srvDayKey(),JSON.stringify({d:srvToday(),n:srvPaidToday()+1}));}catch(e){}}
function srvSnd(k,a){try{Sfx[k](a);}catch(e){}}
function srvBuzz(k){try{buzz(k);}catch(e){}}
/* the four things: where you stand behind the counter, the tile on its front, what a guest then holds, how it is drawn */
const SHF_SEATS=[0,3,9,7,10,1,4,8],SHF_HELD=['cappuccino','mint tea','cheesecake','croissant'];
const shfTile=i=>[60+i*23,133,21,20];
/* where you stand for tile i: between the two cakes, so they never hide you (28 Dec 2026: behind the first and the last tile only your hair showed) */
const shfStand=i=>{const a=CF_DX+CT_CAKES[0]+16,b=CF_DX+CT_CAKES[1]-16;return [Math.round(a+(b-a)*i/3),131];};
function shfThing(i,x,y){if(i===0)ctCup(x-4,y+1,'#ffd23f');else if(i===1)ctTea(x-3,y+1);else if(i===2)ctSlice(x,y+5,'straw');else ctCroi(x-5,y+4);}   /* its middle at x,y */
let shf=null,shfSeen={},shfEndP=null,shfIdaT=null;   /* my part of the round; when each guest's step was first seen; the end shown on the sign; when Ida went on her break */
const shfPeers=()=>livePeers().filter(p=>p.scene==='house'&&p.hr===5);
/* the round as everyone sees it: my own when I keep it, else the one a friend shows */
function shfRound(){if(shf&&shf.host)return shf;const L=shfPeers().filter(p=>p.sf&&p.sf.g);if(!L.length)return null;const p=shf&&L.find(q=>q.sf.n===shf.n)||L.sort((a,b)=>a.sf.n-b.sf.n)[0];return Object.assign({by:p.id},p.sf);}
const shfOn=()=>{const r=shfRound();return !!(r&&r.left>0);};
const shfMe=()=>!!shf;
const shfTray=()=>shf?shf.tray:null;
const shfCrew=()=>{const r=shfRound();return r?shfPeers().filter(p=>p.id===r.by||p.sf&&p.sf.j===r.n).map(p=>p.id):[];};
const shfNow=()=>performance.now()/1000;
/* ---------- begin, help, end ---------- */
function shfJoin(){if(shf){shfStop();return;}const r=shfRound();
  if(r&&r.left>0){if(shfCrew().length>=SHF_MAX){srvSnd('err');return;}shf={n:r.n,host:false,tray:[],q:[],did:[],lost:0};}
  else{const here=townIn('cafe').filter(s=>SHF_SEATS.includes(s.seat));shf={n:Date.now()%1e9,host:true,tray:[],q:[],did:[],left:SHF_TIME,count:0,id:0,next:.6,g:[],pay:false};
    here.forEach((s,i)=>shf.g.push({id:++shf.id,who:s.R.k,seat:s.seat,w:Math.floor(Math.random()*4),st:'wait',t0:shfNow()+i*.7,pat:26}));}
  if(cSeat!==null)cafeStand();cfHeld=null;cfOrd=null;closeIda();shfEndP=null;lastPres='';srvSnd('paper',.4);srvBuzz('win');shfWalk(...shfStand(1),null);}
function shfWalk(x,y,cb){av.back=false;cGo(x,y,()=>{av.back=false;cb&&cb();});}
/* you leave the counter: whoever keeps the round ends it */
function shfStop(){if(!shf)return;shf=null;lastPres='';srvSnd('paper',.25);if(cafeBlocked(av.x,av.y))cafeOut();}
function cafeOut(){av.target=null;av.hop=null;av.moving=false;const y=av.y;cSeat=null;av.x=CF_BARGAP;av.y=178;if(y<150)srvSnd('jump',.4);}
function shfLeave(){shf=null;shfEndP=null;shfSeen={};}
function shfFinish(count){const win=count>=SHF_GOAL;let pay=0;if(win&&srvPaidToday()<SRV_DAY){srvMarkPaid();pay=SRV_PAY;try{earnCoins(SRV_PAY);}catch(e){}}
  shfEndP={count,win,pay,at:performance.now()};shf=null;lastPres='';srvSnd(win?'yay':'paper');srvBuzz(win?'win':'tap');if(cafeBlocked(av.x,av.y))cafeOut();}
/* ---------- the round ---------- */
function shfTick(dt){if(!shf){if(cSeat===null&&!av.hop&&!av.target&&av.y<150)cafeOut();return;}   /* a jump behind the counter that outlasts the shift */
  const now=shfNow();
  if(shf.host){const older=shfPeers().find(p=>p.sf&&p.sf.g&&p.sf.left>0&&p.sf.n<shf.n&&SHF_TIME-shf.left<3);if(older){shf={n:older.sf.n,host:false,tray:[],q:[],did:[],lost:0};lastPres='';return;}   /* two began at once: the later one helps */
    const was=Math.ceil(shf.left);shf.left-=dt;if(shf.left<=5&&shf.left>0&&Math.ceil(shf.left)!==was)srvSnd('tick');
    shfPeers().forEach(p=>{if(p.sf&&p.sf.j===shf.n)p.sf.s.forEach(id=>shfServed(id));});
    shf.g=shf.g.filter(g=>{const e=now-g.t0;
      if(g.st==='come'&&e>=g.walk){g.st='wait';g.t0=now;}
      else if(g.st==='wait'&&e>g.pat){g.st='go';g.t0=now;srvSnd('err');}
      else if(g.st==='eat'&&e>SHF_EAT){g.st='go';g.t0=now;}
      else if(g.st==='go'&&e>g.walk)return false;return true;});
    shf.next-=dt;if(shf.next<=0&&shf.left>9){const taken=cSeatsTaken();shf.g.forEach(g=>taken.add(g.seat));if(cSeat!==null)taken.add(cSeat);const who=TOWN.filter(R=>!shf.g.some(g=>g.who===R.k)),seat=SHF_SEATS.filter(i=>!taken.has(i));
      if(who.length&&seat.length){const R=who[Math.floor(Math.random()*who.length)],s=seat[Math.floor(Math.random()*seat.length)],p=1-shf.left/SHF_TIME;let w=Math.floor(Math.random()*4);if(w===shf.lastW)w=(w+1)%4;shf.lastW=w;
        shf.g.push({id:++shf.id,who:R.k,seat:s,w,st:'come',t0:now,walk:tLen(tCafePath(s))/SHF_SP,pat:24-8*p});shf.next=1.1+Math.random()*1.2;}else shf.next=.5;}
    if(shf.left<=0){shfFinish(shf.count);return;}
  }else{const r=shfRound();if(!r||r.n!==shf.n){if(!shf.lost)shf.lost=performance.now();else if(performance.now()-shf.lost>3000)shfStop();return;}shf.lost=0;shf.last=r.count;if(r.left<=0){shfFinish(r.count);return;}}
  if(shf.q.length&&!av.target&&!av.hop)shfDo(shf.q.shift());}
/* a guest got what they wished for */
function shfServed(id){const g=shf&&shf.g&&shf.g.find(q=>q.id===id);if(!g||g.st!=='wait')return false;g.st='eat';g.t0=shfNow();g.walk=tLen(tCafePath(g.seat))/SHF_SP;shf.count++;return true;}
function shfDo(a){if(!shf)return;const r=shfRound();if(!r)return;
  if(a.k==='take'){const go=()=>{if(!shf)return;if(shf.tray.length>=2){srvSnd('err');return;}shf.tray.push(a.i);lastPres='';shf.pop=performance.now();srvSnd(a.i===0?'pour':'click',.5);srvBuzz('tick');};
    const [x,y]=shfStand(a.i);if(Math.abs(av.x-x)<5&&Math.abs(av.y-y)<4)go();else shfWalk(x,y,go);}
  else{const g=r.g.find(q=>q.id===a.id);if(!g||g.st!=='wait')return;const P=shfReach(g.seat);
    const go=()=>{if(!shf)return;const q=shfRound(),h=q&&q.g.find(z=>z.id===a.id);if(!h||h.st!=='wait'||shf.did.includes(a.id))return;const i=shf.tray.indexOf(h.w);
      if(i<0){shf.no={id:a.id,at:performance.now()};srvSnd('err');srvBuzz('double');return;}
      shf.tray.splice(i,1);if(shf.host)shfServed(a.id);else shf.did=shf.did.concat(a.id).slice(-6);lastPres='';shfHearts.push({x:CF_SEATS[h.seat][0],y:CF_SEATS[h.seat][1]-34,at:performance.now()});srvSnd('coin');srvBuzz('heart');};
    if(Math.hypot(av.x-P[0],av.y-P[1])<8)go();else shfWalk(P[0],P[1],go);}}
/* where you stand to hand something over: in front of the table, on the path's side of the last one */
function shfReach(seat){return seat<2?[62,236]:seat<5?[64,301]:seat<9?[140,300]:[172,262];}
let shfHearts=[];
/* ---------- taps and keys ---------- */
function shfTap(lx,ly){const b=[CF_PLAN[0]-26,CF_PLAN[1]-40,CF_PLAN[0]+26,CF_PLAN[1]+4];
  if(shf){const i=[0,1,2,3].find(k=>{const [x,y,w,h]=shfTile(k);return lx>=x-1&&lx<=x+w+1&&ly>=y-8&&ly<=y+h+8;});if(i!==undefined){shfAsk({k:'take',i});return true;}
    const r=shfRound(),g=r&&r.g.filter(q=>q.st==='wait').map(q=>({q,d:Math.hypot(lx-CF_SEATS[q.seat][0],(ly-(CF_SEATS[q.seat][1]-24))*.6)})).sort((p,q)=>p.d-q.d)[0];
    if(g&&g.d<20){shfAsk({k:'give',id:g.q.id});return true;}}
  if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){if(shf)shfStop();else{cfSparkOn({box:b});cGo(166,222,shfJoin);}return true;}
  if(!shf)return false;
  const e=CF_OBJ[0].box;if(lx>=e[0]&&lx<=e[2]&&ly>=e[1]&&ly<=e[3])return false;
  shf.q=[];cfWalkTo(lx,ly);return true;}
function shfAsk(a){if(shf.q.length>=3)shf.q.shift();shf.q.push(a);srvBuzz('tap');}   /* tap ahead: up to three things, one after the other */
addEventListener('keydown',e=>{if(!shf||e.repeat||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const i='1234'.indexOf(e.key);if(i>=0&&e.key){shfAsk({k:'take',i});e.preventDefault();}});
/* keyboard: beside a waiting guest, E hands it over */
function shfNear(){const r=shf&&shfRound();if(!r)return null;const g=r.g.filter(q=>q.st==='wait').map(q=>({q,d:Math.hypot(av.x-CF_SEATS[q.seat][0],av.y-CF_SEATS[q.seat][1])})).sort((a,b)=>a.d-b.d)[0];
  return g&&g.d<34?{k:'guest',box:[0,0,0,0],act:()=>shfAsk({k:'give',id:g.q.id})}:null;}
/* ---------- who is where while a round runs ---------- */
function shfTown(){const r=shfRound();if(!r)return [];const now=shfNow();
  return r.g.map(g=>{const R=TOWN.find(q=>q.k===g.who);if(!R)return null;const [x,y]=CF_SEATS[g.seat],base={R,place:'cafe',spot:g.seat,v:R.day[0]};
    if(g.st==='wait'||g.st==='eat')return Object.assign(base,{seat:g.seat,x,y,h:g.st==='eat'?SHF_HELD[g.w]:null});
    let t0=g.t0;if(t0===undefined){const k=g.id+g.st+r.n;t0=shfSeen[k]=shfSeen[k]||now;}   /* a friend's round: from when I first saw it */
    const P=tCafePath(g.seat),L=tLen(P),d=(now-t0)*SHF_SP,p=idaAlong(P,g.st==='come'?d:L-d);if(g.st==='go'&&d>L)return null;
    return Object.assign(base,{x:Math.round(p.x),y:Math.round(p.y),walk:true,back:g.st==='come'?p.dy<-.5:p.dy>.5});}).filter(Boolean);}
/* Ida's break: up the steps to the balcony with a cup, and back when the round is over */
function shfIda(){const on=shfOn(),now=shfNow(),P=[...IDA_HEAD,CF_FOOT],L=tLen(P),SP=62;
  if(on&&!shfIdaT){if(idaNow().a.act==='walk'||idaNow().a.act==='night')return null;shfIdaT={t0:now};}
  if(!on&&shfIdaT&&!shfIdaT.end)shfIdaT.end=now;if(!shfIdaT)return null;
  const w=shfIdaT.end?L-(now-shfIdaT.end)*SP:(now-shfIdaT.t0)*SP;
  if(shfIdaT.end&&w<=0){shfIdaT=null;return null;}
  if(w<L){const p=idaAlong(P,w),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:shfIdaT.end?p.dy>.5:false,wipe:null};}
  const tk=new Set();if(cSeat!==null)tk.add(cSeat);livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs)tk.add(p.cs-1);});const s=[12,11,16,14].find(i=>!tk.has(i))||12;
  return {x:CF_SEATS[s][0],y:CF_SEATS[s][1],sit:s,out:true,walk:false,back:false,wipe:null};}
/* ---------- presence: the keeper's round, a helper's deeds (checked when read) ---------- */
const SHF_ST=['come','wait','eat','go'];
function shfSend(){if(!shf||scene!=='house'||hroom!==5)return null;const T=shf.tray;
  if(!shf.host)return {j:shf.n,s:shf.did,t:T};const now=shfNow();
  return {n:shf.n,l:Math.ceil(shf.left),c:shf.count,t:T,g:shf.g.map(g=>[g.id,TOWN.findIndex(R=>R.k===g.who),g.seat,g.w,SHF_ST.indexOf(g.st),g.st==='wait'?Math.max(0,Math.ceil((1-(now-g.t0)/g.pat)*8)):8])};}
function shfRead(o,q){o.sf=null;o.tr=null;const s=q.sf;if(!s||q.s!=='h'||q.hr!==5||typeof s!=='object')return;const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
  o.tr=Array.isArray(s.t)?s.t.filter(v=>I(v,0,3)).slice(0,2):[];
  if(I(s.j,0,1e9)){o.sf={j:s.j,s:Array.isArray(s.s)?s.s.filter(v=>I(v,1,999)).slice(-6):[]};return;}
  if(!I(s.n,0,1e9)||!I(s.l,0,SHF_TIME)||!I(s.c,0,99)||!Array.isArray(s.g))return;
  o.sf={n:s.n,left:s.l,count:s.c,g:s.g.slice(0,TOWN.length).filter(g=>Array.isArray(g)&&I(g[0],1,999)&&I(g[1],0,TOWN.length-1)&&SHF_SEATS.includes(g[2])&&I(g[3],0,3)&&I(g[4],0,3)&&I(g[5],0,8)).map(g=>({id:g[0],who:TOWN[g[1]].k,seat:g[2],w:g[3],st:SHF_ST[g[4]],p:g[5]/8}))};}
/* ---------- pictures ---------- */
/* apron and tray of whoever works */
function shfApron(x,y,back,tray,t){if(!back){R(x-3,y-12,6,7,'#fffdf7');R(x-3,y-12,6,1,'#e2d4bc');R(x-1,y-9,3,2,'#e2d4bc');R(x-4,y-13,1,2,'#fffdf7');R(x+3,y-13,1,2,'#fffdf7');}else{R(x-4,y-9,9,1,'#fffdf7');R(x-1,y-8,2,3,'#fffdf7');}
  if(!tray||!tray.length)return;const w=tray.length>1?24:15,cy=y-33;ctIt(x,cy,()=>{R(x-(w>>1),cy,w,2,'#c69f72');R(x-(w>>1),cy,w,1,'#dab78c');});tray.forEach((k,i)=>shfThing(k,x+(tray.length>1?(i?6:-6):0),cy-5));}
/* the board with three places: a face = works now, a plus = free; three coins = rounds that still pay today */
function shfBoard(t){const [bx,by]=CF_PLAN,x=bx-24,y=by-38;ctSpr('plan',60,48,30,44,()=>{X.globalAlpha=.25;ell(1,1,24,3,'#10241a');X.globalAlpha=1;
    ctIt(0,-18,()=>{R(-18,-4,5,5,'#6b4430');R(14,-4,5,5,'#6b4430');R(-24,-38,48,36,'#a06c48');R(-24,-38,48,1,'#c69f72');R(-21,-35,42,30,'#f6ead2');});
    for(let i=0;i<3;i++){R(-19+i*13,-33,12,3,['#ffd23f','#d9483b','#4b9bd6'][i]);R(-19+i*13,-29,12,16,'#fffdf7');}})(bx,by);
  const r=shfRound(),L=[];if(r&&r.left>0){if(shf)L.push(meLook());const c=shfCrew();shfPeers().forEach(p=>{if(c.includes(p.id))L.push(p.look);});}
  for(let i=0;i<3;i++){const cx=x+5+i*13;if(L[i]){g.save();g.beginPath();g.rect(cx,y+9,12,16);g.clip();drawAvatar(g,cx+6,y+35,L[i],{shadow:false,t:0});g.restore();}
    else{const c=!r&&Math.floor(t*1.5)%6===i?'#5c9a3c':'#c69f72';R(cx+5,y+13,2,8,c);R(cx+2,y+16,8,2,c);}}
  const left=SRV_DAY-srvPaidToday();for(let i=0;i<SRV_DAY;i++){const c=i<left;R(x+15+i*6,y+27,4,4,c?'#d8962e':'#d9c4a3');R(x+15+i*6,y+27,3,3,c?'#ffd23f':'#e2d4bc');}}
/* the paper sign over the menu: served of the goal, the time as a bar; at the end the coins */
function shfSign(t){const r=shfRound(),e=shfEndP&&performance.now()-shfEndP.at<5200?shfEndP:null;if(!e&&!(r&&r.left>0))return;const x=CF_DX-20,y=42,n=e?e.count:r.count;
  ctIt(CF_DX,56,()=>{R(x,y,41,27,'#fffdf7');R(x,y,41,1,'#ffffff');});const s=n+'/'+SHF_GOAL,w=s.length*4-1;
  if(e){for(let k=0;k<3;k++)ctHeart(x+9+k*11,y+8,n>=[1,SHF_GOAL/2,SHF_GOAL][k]?'#e8506c':'#e2d4bc');if(e.pay){ctIt(x+12,y+19,()=>disc(x+12,y+19,3,'#ffd23f'));ctNum('+'+e.pay,x+18,y+17,'#2a2430');}else ctNum(s,x+21-(w>>1),y+17,'#2a2430');return;}
  ctHeart(x+9,y+9,'#e8506c');ctNum(s,x+17,y+6,'#2a2430');const f=clamp(r.left/SHF_TIME,0,1),c=f>.4?'#5c9a3c':f>.15?'#f2a03a':'#d9483b';R(x+5,y+18,31,4,'#e2d4bc');R(x+5,y+18,Math.round(31*f),4,c);}
/* over everything: the four things on the counter's front, the guests' wishes, hearts */
function shfTop(t){const r=shfRound(),now=performance.now();
  if(shf)for(let i=0;i<4;i++){const [x,y,w,h]=shfTile(i),has=shf.tray.includes(i),up=shf.q.some(a=>a.k==='take'&&a.i===i)?1:0;ctIt(x+w/2,y+h/2,()=>{cfRR(x,y-up,w,h,'#fffdf7',2);R(x+2,y+h-2-up,w-4,1,'#e2d4bc');});shfThing(i,x+(w>>1),y+(h>>1)-1-up);}
  if(r&&r.left>0)r.g.forEach(g=>{if(g.st!=='wait'||shf&&shf.did.includes(g.id))return;const [sx,sy]=CF_SEATS[g.seat],p=g.p!==undefined?g.p:clamp(1-(shfNow()-g.t0)/g.pat,0,1),no=shf&&shf.no&&shf.no.id===g.id&&now-shf.no.at<400?Math.round(Math.sin(now/30)*2):0,x=clamp(sx,CF_DX-W/2+14,CF_DX+W/2-14)+no,y=sy-53;
    ctIt(x,y+8,()=>{cfRR(x-12,y-3,24,20,'#fffdf7',2);R(x-2,y+17,4,2,'#fffdf7');R(x-1,y+19,2,1,'#fffdf7');});shfThing(g.w,x,y+5);const w=Math.round(18*p),c=p>.5?'#5c9a3c':p>.22?'#f2a03a':'#d9483b';R(x-9,y+13,18,2,'#e2d4bc');R(x-9,y+13,w,2,c);});
  shfHearts=shfHearts.filter(h=>now-h.at<900);shfHearts.forEach(h=>ctHeart(h.x,h.y-Math.round((now-h.at)/70)));}
/* tests */
window.__shift=()=>{const r=shfRound();return {me:!!shf,host:!!(shf&&shf.host),on:shfOn(),left:r&&r.left,count:r?r.count:null,tray:shf?shf.tray.slice():null,crew:shfCrew().length+(shf?1:0),end:shfEndP&&{count:shfEndP.count,win:shfEndP.win,pay:shfEndP.pay},paid:srvPaidToday(),
  guests:r?r.g.map(g=>({id:g.id,who:g.who,seat:g.seat,w:g.w,st:g.st})):[]};};
window.__shiftStand=()=>({at:[0,1,2,3].map(i=>shfStand(i)[0]),cakes:CT_CAKES.map(c=>CF_DX+c)});
window.__shiftSet=o=>{if(shf&&shf.host)Object.assign(shf,o);};
window.__shiftAt=k=>{const s=(x,y)=>{cafeFocus(x,y);return [(RX+x)*S,(RY+y)*S];};if(k==='board')return s(CF_PLAN[0],CF_PLAN[1]-20);if(typeof k==='number'){const [x,y,w,h]=shfTile(k);return s(x+w/2,y+h/2);}
  const r=shfRound(),q=r&&r.g.find(z=>z.id===k.id);return q?s(CF_SEATS[q.seat][0],CF_SEATS[q.seat][1]-18):null;};
