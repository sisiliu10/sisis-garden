/* ================= your own shift in the tree café (Sisi, 28 Dec 2026: "Man sollte da auch selber eigene Schichten übernehmen") =================
   A tap on the board takes a free place: you stand behind the counter in an apron, Ida has her break up on the balcony. The
   town's residents come in and wish for something in a bubble; you take it from the counter's front (two things at most) and
   bring it to them. Friends in the café tap the board too and help, up to three. About a minute; the goal pays what Serve
   paid (15 coins, three times a day), the window Serve is gone.
   More fun and nicer (Sisi, 30 Dec 2026: "visuell nicer und more fun"): the forest's animals come as guests too, you run; five
   served in a row without a mistake = the copper machine whistles: a sugar rush, everything counts double (`rush`). Later some
   wish for two things. Herr Krümel sneaks along the counter: a tap catches him. A garland over the bar counts, one lantern a
   guest, a clock shows the time, the four things stand in the counter's own shelf.
   Whoever took the first place keeps the round (`shf.host`) and shows it to everyone over presence `sf`: the clock, how many
   are served, the guests. Helpers send only whom they served. Nothing is stored but the paid rounds of the day. */
const SRV_PAY=15,SRV_DAY=3,SHF_TIME=70,SHF_GOAL=12,SHF_MAX=3,SHF_SP=92,SHF_EAT=1.9,SHF_RUSH=6,SHF_ROW=5,SHF_KR=[[50,901],[24,902]],SHF_KRT=6;
function srvDayKey(){return 'garden-serve-'+(myId||'me');}
function srvToday(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function srvPaidToday(){try{const o=JSON.parse(localStorage.getItem(srvDayKey()));return o&&o.d===srvToday()?o.n|0:0;}catch(e){return 0;}}
function srvMarkPaid(){try{localStorage.setItem(srvDayKey(),JSON.stringify({d:srvToday(),n:srvPaidToday()+1}));}catch(e){}}
function srvSnd(k,a){try{Sfx[k](a);}catch(e){}}
function srvBuzz(k){try{buzz(k);}catch(e){}}
/* the four things: where you stand behind the counter, the tile on its front, what a guest then holds, how it is drawn */
const SHF_SEATS=[0,3,9,7,10,1,4,8],SHF_HELD=['cappuccino','mint tea','cheesecake','croissant'];
const shfTile=i=>[63+i*21,136,20,18];
/* where you stand for tile i: between the two cakes, so they never hide you (28 Dec 2026: behind the first and the last tile only your hair showed) */
const shfStand=i=>{const a=CF_DX+CT_CAKES[0]+16,b=CF_DX+CT_CAKES[1]-16;return [Math.round(a+(b-a)*i/3),131];};
/* the same four, big: in the counter's shelf and in the bubbles; x,y = the middle */
const SHF_BIG=[['..wwwwwwww....','.wcchcchccw...','.wchhhhhccwyy.','.ywcchhcccwy.y','.yywwwwwwwyy.y','.yyyyyyyyzyyy.','.yyyyyyyyzy...','..yyyyyyzz....','ssssssssssss..','.tttttttttt...'],
  ['....m.nn..','..nnmmn...','wwnmnnmwww','wlnnmnlllw','wlllllllgw','wiilllllgw','wiilmlllgw','wlllllmlgw','wlllllllgw','.wllllgww.','..tttttt..'],
  ['..........r...','.........rfr..','......wwwrrwww','...wwwwwwwwwww','.wwwwwwwwwwwwv','wwwwwwwwwwwwvv','yyyyyyyyyyyyzz','pppppppppppprr','yyyyyyyyyyyyzz','yyyyyyyyyyyyzz'],
  ['....yyyyyy....','..aayaaaayaa..','.yaaybaaybaay.','aayaabaabaayaa','abaabcccccabaa','aab........baa','.b..........b.']];
const SHF_BIGP=[{w:'#fffdf7',c:'#a06c48',h:'#fffdf7',y:'#ffd23f',z:'#f2a03a',s:'#eef3f2',t:'#cfd6da'},{w:'#eef3f2',l:'#c8d88a',g:'#a8c060',m:'#3c8a3a',n:'#6cbc58',i:'#fffdf7',t:'#cfd6da'},{r:'#d9483b',f:'#f4a7b9',w:'#fffdf7',v:'#e2d4bc',y:'#f2d16b',z:'#dfa868',p:'#e8506c'},{y:'#f2d16b',a:'#dfa868',b:'#c99b5c',c:'#a06c48'}];
function shfBig(i,x,y){const A=SHF_BIG[i],x0=Math.round(x-A[0].length/2),y0=Math.round(y-A.length/2);ctIt(x,y,()=>ctRows(x0,y0,A,SHF_BIGP[i]));}
/* the forest's animals among the guests: frog, chick and sheep from 10-chick.js, three more of the same kind (e = eyes) */
const SHF_BEAST={
  h:{hop:4,beat:7,lid:'w',eyes:[[4,8,1,2],[12,8,1,2]],body:'w',feet:'#c99b5c',pal:{O:'#2a2430',e:'#2a2430',w:'#dfa868',s:'#c99b5c',p:'#f4a7b9',c:'#f6ead2',n:'#a06c48'},
    f:['....OOO...OOO....','...OwwwO.OwwwO...','...OwpwO.OwpwO...','...OwpwO.OwpwO...','...OwpwO.OwpwO...','...OwwwOOOwwwO...','..OwwwwwwwwwwwO..','.OwwwwwwwwwwwwwO.','.OwwewwwwwwwewwO.','.OwwewwwpwwwewwO.','.OppwwcccccwwppO.','.OwwwwcncncwwwwO.','..OwwwwcccwwwwO..','...OOwwwwwwwOO...','..OwwwcccccwwwO..','..OwswcccccwswO..','..OsswcccccwssO..','...OOOOOOOOOOO...']},
  x:{hop:3,beat:8,lid:'o',eyes:[[4,7,1,2],[12,7,1,2]],body:'o',feet:'#4a3830',pal:{O:'#2a2430',e:'#2a2430',o:'#f2a03a',d:'#cf7652',w:'#fffdf7',N:'#2a2430',k:'#4a3830'},
    f:['..OO.........OO..','.OkkO.......OkkO.','.OokoO.....OokoO.','.OookoOOOOOokooO.','.OoooooooooooooO.','.OoooooooooooooO.','.OoooooooooooooO.','.OooeoooooooeooO.','.OwweoooooooewwO.','.OwwwwwooowwwwwO.','..OwwwwwNwwwwwO..','...OOwwwwwwwOO...','..OooowwwwwoooO..','..OdoowwwwwoodO..','..OddowwwwwoddO..','...OOOOOOOOOOO...']},
  i:{hop:1,beat:7,lid:'f',eyes:[[4,6,1,2],[12,6,1,2]],body:'s',feet:'#a06c48',pal:{O:'#2a2430',e:'#2a2430',s:'#8a5a36',S:'#c69f72',f:'#f6ead2',p:'#f4a7b9',N:'#2a2430',n:'#a06c48',c:'#eadbbd'},
    f:['...OsOsOsOsOsO...','..OsssssssssssO..','.OssSsssSsssSssO.','OsssssSsssSssssO.','OssSfffffffffSssO','.OssfffffffffssO.','OssfeffffffffssO.','.OsfefffffffefsO.','OssppfffNfffppssO','.OssfffnfnfffssO.','OsssfffffffffsssO','.OssscccccccsssO.','.OsssscccccssssO.','..OOsssssssssOO..','....OOOOOOOOO....']}};
SHF_BEAST.i.f[3]='OssssSsssssSssssO';SHF_BEAST.i.f[6]='OssfefffffffefssO';
Object.entries(SHF_BEAST).forEach(([k,B])=>{CHK_PAL[k]=B.pal;B.blink={f:B.eyes};
  /* from behind: the same shape in the coat's colour, a paler tail */
  const b=B.f.map(r=>[...r].map(c=>c==='.'||c==='O'?c:B.body).join('')),n=b.length-4,T={h:'c',x:'w',i:'S'}[k];[[n,7,3],[n+1,6,5],[n+2,7,3]].forEach(([j,x,w])=>{b[j]=b[j].slice(0,x)+T.repeat(w)+b[j].slice(x+w);});CHK_ART[k]={f:B.f,b};
  CHK_FEET[k]=(r,up)=>{[-5,3].forEach(a=>r(a,-2-up,3,2,B.feet));};});
const SHF_ANI=['r','c','s','h','x','i'].map(k=>({k:'ani-'+k,look:{chick:k,skin:'#eab892',bottomColor:'#5a4a3a'},day:[[0,24,'cafe',0]]}));
const SHF_WHO=[...TOWN,...SHF_ANI];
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
  if(r&&r.left>0){if(shfCrew().length>=SHF_MAX){srvSnd('err');return;}shf={n:r.n,host:false,tray:[],q:[],did:[],lost:0,row:0};}
  else{const here=townIn('cafe').filter(s=>SHF_SEATS.includes(s.seat));shf={n:Date.now()%1e9,host:true,tray:[],q:[],did:[],left:SHF_TIME,count:0,id:0,next:.6,g:[],pay:false,row:0,rush:0,kr:0};
    here.forEach((s,i)=>shf.g.push({id:++shf.id,who:s.R.k,seat:s.seat,w:Math.floor(Math.random()*4),w2:-1,st:'wait',t0:shfNow()+i*.7,pat:24}));}
  if(cSeat!==null)cafeStand();cfHeld=null;cfOrd=null;closeIda();shfEndP=null;lastPres='';srvSnd('paper',.4);srvBuzz('win');shfWalk(...shfStand(1),null);}
function shfWalk(x,y,cb){av.back=false;cGo(x,y,()=>{av.back=false;cb&&cb();});}
/* you leave the counter: whoever keeps the round ends it */
function shfStop(){if(!shf)return;shf=null;lastPres='';srvSnd('paper',.25);if(cafeBlocked(av.x,av.y))cafeOut();}
function cafeOut(){av.target=null;av.hop=null;av.moving=false;const y=av.y;cSeat=null;av.x=CF_BARGAP;av.y=178;if(y<150)srvSnd('jump',.4);}
function shfLeave(){shf=null;shfEndP=null;shfSeen={};}
function shfFinish(count){const win=count>=SHF_GOAL;let pay=0;if(win&&srvPaidToday()<SRV_DAY){srvMarkPaid();pay=SRV_PAY;try{earnCoins(SRV_PAY);}catch(e){}}
  const best=shfBest(count);shfEndP={count,win,pay,best,at:performance.now()};if(win)shfConfetti();shf=null;lastPres='';srvSnd(win?'yay':'paper');srvBuzz(win?'win':'tap');if(cafeBlocked(av.x,av.y))cafeOut();}
/* the best round, on this device */
function shfBest(n){const k='garden-shift-best-'+(myId||'me');let b=0;try{b=+localStorage.getItem(k)||0;if(n>b)localStorage.setItem(k,String(n));}catch(e){}return n>b&&b>0;}
/* ---------- the round ---------- */
function shfTick(dt){if(!shf){if(cSeat===null&&!av.hop&&!cfDown&&!av.target&&av.y<150)cafeOut();return;}   /* a jump behind the counter that outlasts the shift */
  const now=shfNow();
  if(av.target&&!av.hop)av.run=true;   /* a shift is run, not walked */
  if(shf.host){const older=shfPeers().find(p=>p.sf&&p.sf.g&&p.sf.left>0&&p.sf.n<shf.n&&SHF_TIME-shf.left<3);if(older){shf={n:older.sf.n,host:false,tray:[],q:[],did:[],lost:0,row:0};lastPres='';return;}   /* two began at once: the later one helps */
    const was=Math.ceil(shf.left);shf.left-=dt;if(shf.left<=5&&shf.left>0&&Math.ceil(shf.left)!==was)srvSnd('tick');shf.rush=Math.max(0,shf.rush-dt);
    shfPeers().forEach(p=>{if(p.sf&&p.sf.j===shf.n)p.sf.s.forEach(id=>shfServed(id));});
    shf.g=shf.g.filter(g=>{const e=now-g.t0;
      if(g.st==='come'&&e>=g.walk){g.st='wait';g.t0=now;}
      else if(g.st==='wait'&&e>g.pat){g.st='go';g.t0=now;g.sad=true;shf.row=0;srvSnd('err');}
      else if(g.st==='eat'&&e>SHF_EAT){g.st='go';g.t0=now;}
      else if(g.st==='go'&&e>g.walk)return false;return true;});
    shf.next-=dt;if(shf.next<=0&&shf.left>9){const taken=cSeatsTaken();shf.g.forEach(g=>taken.add(g.seat));if(cSeat!==null)taken.add(cSeat);const who=shf.g.length>=(shf.left>SHF_TIME-14?4:6)?[]:SHF_WHO.filter(R=>!shf.g.some(g=>g.who===R.k)),seat=SHF_SEATS.filter(i=>!taken.has(i));
      if(who.length&&seat.length){const R=who[Math.floor(Math.random()*who.length)],s=seat[Math.floor(Math.random()*seat.length)],p=1-shf.left/SHF_TIME;let w=Math.floor(Math.random()*4);if(w===shf.lastW)w=(w+1)%4;shf.lastW=w;
        const w2=p>.4&&Math.random()<.35?(w+1+Math.floor(Math.random()*3))%4:-1;
        shf.g.push({id:++shf.id,who:R.k,seat:s,w,w2,st:'come',t0:now,walk:tLen(tCafePath(s))/SHF_SP,pat:21-8*p+(w2>=0?5:0)});shf.next=.8+Math.random()*(1.2-.5*p);}else shf.next=.4;}
    if(shf.left<=0){shfFinish(shf.count);return;}
  }else{const r=shfRound();if(!r||r.n!==shf.n){if(!shf.lost)shf.lost=performance.now();else if(performance.now()-shf.lost>3000)shfStop();return;}shf.lost=0;shf.last=r.count;if(r.left<=0){shfFinish(r.count);return;}}
  {const r=shfRound(),l=r?Math.floor(r.count/SHF_GOAL):0;if(l>(shf.lap||0)){shf.lap=l;if(l<4){shfConfetti();srvSnd('yay');srvBuzz('win');}}}   /* all lanterns lit */
  if(shf.q.length&&!av.target&&!av.hop)shfDo(shf.q.shift());}
/* a guest got what they wished for; of two wishes the second one stays (its number is 400 more). 901, 902 = the mouse is caught */
function shfServed(id){if(!shf||!shf.g)return false;const m=SHF_KR.findIndex(k=>k[1]===id);
  if(m>=0){if(shf.kr&(1<<m))return false;shf.kr|=1<<m;shf.count+=2;lastPres='';return true;}
  const two=id>400,g=shf.g.find(q=>q.id===(two?id-400:id));if(!g||g.st!=='wait'||two!==!!g.two)return false;
  if(g.w2>=0){g.w=g.w2;g.w2=-1;g.two=1;g.t0+=4;if(g.t0>shfNow())g.t0=shfNow();}else{g.st='eat';g.t0=shfNow();g.walk=tLen(tCafePath(g.seat))/SHF_SP;}
  shf.count+=shf.rush>0?2:1;if(shf.rush<=0&&++shf.row>=SHF_ROW){shf.row=0;shf.rush=SHF_RUSH;shfRushOn();}lastPres='';return true;}
const shfWid=g=>g.two?g.id+400:g.id;   /* the number of the wish that is open now */
/* the machine whistles: a sugar rush */
let shfRushAt=0;
function shfRushOn(){shfRushAt=performance.now();srvSnd('kettle');srvSnd('magic',.6);srvBuzz('win');shfConfetti();}
let shfBits=[];
function shfConfetti(){const now=performance.now();for(let i=0;i<34;i++)shfBits.push({x:CF_DX-70+(i*37)%140,y:44+(i*13)%22,vx:((i*29)%21-10)*1.6,vy:-18-(i*7)%26,at:now+(i%6)*40,c:['#ffd23f','#e8506c','#fffdf7','#7cc46a','#4b9bd6','#f4a7b9'][i%6]});}
/* Herr Kr\u00fcmel: which visit is on, and where he is on the counter's edge (the clock says it, so everyone sees the same) */
function shfMouse(r){const i=SHF_KR.findIndex(k=>r.left<=k[0]&&r.left>k[0]-SHF_KRT);if(i<0||(r.kr>>i)&1)return null;if(shf&&shf.did&&shf.did.includes(SHF_KR[i][1]))return null;
  if(!shfMouseT||shfMouseT.k!==r.n+':'+i)shfMouseT={k:r.n+':'+i,at:performance.now()};const e=(performance.now()-shfMouseT.at)/1000/SHF_KRT;if(e>1)return null;
  const x=e<.4?154-e/.4*20:e<.6?134:134+(e-.6)/.4*22;return {i,x:Math.round(x),y:127,eat:e>=.4&&e<.6,d:e<.6?-1:1,cake:e>=.5};}
let shfMouseT=null;
function shfDo(a){if(!shf)return;const r=shfRound();if(!r)return;
  if(a.k==='take'){const go=()=>{if(!shf)return;if(shf.tray.length>=2){srvSnd('err');return;}shf.tray.push(a.i);lastPres='';shf.pop=performance.now();srvSnd(a.i===0?'pour':'click',.5);srvBuzz('tick');};
    const [x,y]=shfStand(a.i);if(Math.abs(av.x-x)<5&&Math.abs(av.y-y)<4)go();else shfWalk(x,y,go);}
  else{const g=r.g.find(q=>q.id===a.id);if(!g||g.st!=='wait')return;const P=shfReach(g.seat);
    const go=()=>{if(!shf)return;const q=shfRound(),h=q&&q.g.find(z=>z.id===a.id);if(!h||h.st!=='wait'||shf.did.includes(shfWid(h)))return;const id=shfWid(h);const i=shf.tray.indexOf(h.w),j=h.w2>=0?shf.tray.indexOf(h.w2):-1;
      if(i<0&&j<0){shf.no={id:a.id,at:performance.now()};if(shf.host)shf.row=0;srvSnd('err');srvBuzz('double');return;}
      /* both things on the tray: both are handed over; only the second one: that one first */
      if(i<0&&shf.host){const z=shf.g.find(q=>q.id===h.id);[z.w,z.w2]=[z.w2,z.w];}else if(i<0){shf.no={id:a.id,at:performance.now()};srvSnd('err');return;}
      const twice=i>=0&&j>=0;shf.tray=twice?[]:shf.tray.filter((q,n)=>n!==(i<0?j:i));const L=twice?[id,h.id+400]:[id],row=shf.host?shf.row:shf.row=(shf.row+1)%SHF_ROW,rush=(q.rush||0)>0;
      if(shf.host)L.forEach(n=>shfServed(n));else shf.did=shf.did.concat(L).slice(-6);lastPres='';const [hx,hy]=CF_SEATS[h.seat],n=L.length*(rush?2:1);for(let k=0;k<n;k++)shfHearts.push({x:hx+(k%2?7:-4)*(n>1),y:hy-34-(k>>1)*7,at:performance.now()+k*70});
      srvSnd('ding',row);srvSnd('coin');srvBuzz('heart');};
    if(Math.hypot(av.x-P[0],av.y-P[1])<8)go();else shfWalk(P[0],P[1],go);}}
/* where you stand to hand something over: in front of the table, on the path's side of the last one */
function shfReach(seat){return seat<2?[62,236]:seat<5?[64,301]:seat<9?[140,300]:[172,262];}
let shfHearts=[];
/* ---------- taps and keys ---------- */
function shfTap(lx,ly){const M=shf&&shfRound(),m=M&&shfMouse(M);if(m&&Math.abs(lx-m.x)<13&&ly>m.y-16&&ly<m.y+7){shfCatch(m);return true;}
  const b=[CF_PLAN[0]-26,CF_PLAN[1]-40,CF_PLAN[0]+26,CF_PLAN[1]+4];
  if(shf){const i=[0,1,2,3].find(k=>{const [x,y,w,h]=shfTile(k);return lx>=x-1&&lx<=x+w+1&&ly>=y-8&&ly<=y+h+8;});if(i!==undefined){shfAsk({k:'take',i});return true;}
    const r=shfRound(),g=r&&r.g.filter(q=>q.st==='wait').map(q=>({q,d:Math.hypot(lx-CF_SEATS[q.seat][0],(ly-(CF_SEATS[q.seat][1]-24))*.6)})).sort((p,q)=>p.d-q.d)[0];
    if(g&&g.d<20){shfAsk({k:'give',id:g.q.id});return true;}}
  if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){if(shf)shfStop();else{cfSparkOn({box:b});cGo(166,222,shfJoin);}return true;}
  if(!shf)return false;
  const e=CF_OBJ[0].box;if(lx>=e[0]&&lx<=e[2]&&ly>=e[1]&&ly<=e[3])return false;
  shf.q=[];cfWalkTo(lx,ly);return true;}
function shfCatch(m){const id=SHF_KR[m.i][1];if(shf.host)shfServed(id);else shf.did=shf.did.concat(id).slice(-6);lastPres='';shfGotcha={x:m.x,y:m.y,at:performance.now()};srvSnd('peep',.8);srvSnd('pluck');srvBuzz('double');for(let k=0;k<2;k++)shfHearts.push({x:m.x+(k?5:-5),y:m.y-10,at:performance.now()+k*80});}
let shfGotcha=null;
function shfAsk(a){if(shf.q.length>=3)shf.q.shift();shf.q.push(a);srvBuzz('tap');}   /* tap ahead: up to three things, one after the other */
addEventListener('keydown',e=>{if(!shf||e.repeat||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const i='1234'.indexOf(e.key);if(i>=0&&e.key){shfAsk({k:'take',i});e.preventDefault();}});
/* keyboard: beside a waiting guest, E hands it over */
function shfNear(){const r=shf&&shfRound();if(!r)return null;const g=r.g.filter(q=>q.st==='wait').map(q=>({q,d:Math.hypot(av.x-CF_SEATS[q.seat][0],av.y-CF_SEATS[q.seat][1])})).sort((a,b)=>a.d-b.d)[0];
  return g&&g.d<34?{k:'guest',box:[0,0,0,0],act:()=>shfAsk({k:'give',id:g.q.id})}:null;}
/* ---------- who is where while a round runs ---------- */
function shfTown(){const r=shfRound();if(!r)return [];const now=shfNow();
  return r.g.map(g=>{const R=SHF_WHO.find(q=>q.k===g.who);if(!R)return null;const [x,y]=CF_SEATS[g.seat],base={R,place:'cafe',spot:g.seat,v:R.day[0]};
    if(g.st==='wait'||g.st==='eat')return Object.assign(base,{seat:g.seat,x,y,h:g.st==='eat'?SHF_HELD[g.w]:null});
    let t0=g.t0;if(t0===undefined){const k=g.id+g.st+r.n;t0=shfSeen[k]=shfSeen[k]||now;}   /* a friend's round: from when I first saw it */
    const P=tCafePath(g.seat),L=tLen(P),d=(now-t0)*SHF_SP,p=idaAlong(P,g.st==='come'?d:L-d);if(g.st==='go'&&d>L)return null;
    return Object.assign(base,{x:Math.round(p.x),y:Math.round(p.y),walk:true,back:g.st==='come'?p.dy<-.5:p.dy>.5});}).filter(Boolean);}
/* Ida's break: up the steps to the balcony with a cup, and back when the round is over */
function shfIda(){const on=shfOn(),now=shfNow(),P=[...IDA_HEAD,CF_FOOT,...CF_STEPS,[186,62]],L=tLen(P),SP=62;
  if(on&&!shfIdaT){if(idaNow().a.act==='walk'||idaNow().a.act==='night')return null;shfIdaT={t0:now};}
  if(!on&&shfIdaT&&!shfIdaT.end)shfIdaT.end=now;if(!shfIdaT)return null;
  const w=shfIdaT.end?L-(now-shfIdaT.end)*SP:(now-shfIdaT.t0)*SP;
  if(shfIdaT.end&&w<=0){shfIdaT=null;return null;}
  if(w<L){const p=idaAlong(P,w),x=Math.round(p.x),st=w>tLen([...IDA_HEAD,CF_FOOT]),y=Math.round(p.y)-(st?Math.round(Math.abs(Math.sin(p.y/16*Math.PI))*3):0);return {x,y,out:st||idaOutAt(x,y),walk:true,back:shfIdaT.end?p.dy>.5:false,wipe:null};}
  const tk=new Set();if(cSeat!==null)tk.add(cSeat);livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs)tk.add(p.cs-1);});const s=[11,12].find(i=>!tk.has(i))||11;
  return {x:CF_SEATS[s][0],y:CF_SEATS[s][1],sit:s,out:true,walk:false,back:false,wipe:null};}
/* ---------- presence: the keeper's round, a helper's deeds (checked when read) ---------- */
const SHF_ST=['come','wait','eat','go'];
function shfSend(){if(!shf||scene!=='house'||hroom!==5)return null;const T=shf.tray;
  if(!shf.host)return {j:shf.n,s:shf.did,t:T};const now=shfNow();
  return {n:shf.n,l:Math.ceil(shf.left),c:shf.count,r:Math.ceil(shf.rush),m:shf.kr,w:shf.row,t:T,g:shf.g.map(g=>[g.id,SHF_WHO.findIndex(R=>R.k===g.who),g.seat,g.w,SHF_ST.indexOf(g.st),g.st==='wait'?Math.max(0,Math.ceil((1-(now-g.t0)/g.pat)*8)):8,g.w2,g.two?1:0,g.sad?1:0])};}
function shfRead(o,q){o.sf=null;o.tr=null;const s=q.sf;if(!s||q.s!=='h'||q.hr!==5||typeof s!=='object')return;const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
  o.tr=Array.isArray(s.t)?s.t.filter(v=>I(v,0,3)).slice(0,2):[];
  if(I(s.j,0,1e9)){o.sf={j:s.j,s:Array.isArray(s.s)?s.s.filter(v=>I(v,1,999)).slice(-6):[]};return;}
  if(!I(s.n,0,1e9)||!I(s.l,0,SHF_TIME)||!I(s.c,0,99)||!Array.isArray(s.g))return;
  o.sf={n:s.n,left:s.l,count:s.c,rush:I(s.r,0,SHF_RUSH)?s.r:0,kr:I(s.m,0,3)?s.m:0,row:I(s.w,0,SHF_ROW)?s.w:0,g:s.g.slice(0,8).filter(g=>Array.isArray(g)&&I(g[0],1,999)&&I(g[1],0,SHF_WHO.length-1)&&SHF_SEATS.includes(g[2])&&I(g[3],0,3)&&I(g[4],0,3)&&I(g[5],0,8)).map(g=>({id:g[0],who:SHF_WHO[g[1]].k,seat:g[2],w:g[3],st:SHF_ST[g[4]],p:g[5]/8,w2:I(g[6],0,3)?g[6]:-1,two:g[7]===1,sad:g[8]===1}))};}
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
/* on the wall over the counter: a clock while the round runs, at the end a paper with three hearts and the coins */
function shfSign(t){const r=shfRound(),e=shfEndP&&performance.now()-shfEndP.at<6000?shfEndP:null;
  if(e){const x=CF_DX-28,y=52,n=e.count,pop=Math.min(3,Math.floor((performance.now()-shfEndP.at)/260));ctIt(CF_DX,68,()=>{R(x,y,57,33,'#8a5a36');R(x+2,y+2,53,29,'#fffdf7');});
    for(let k=0;k<3;k++)ctHeart(x+16+k*12,y+10,k<pop&&n>=SHF_GOAL*(k+1)?'#e8506c':'#e2d4bc');
    const s=String(n),w=s.length*4-1+(e.pay?23:0)+(e.best?12:0);let q=CF_DX-(w>>1);if(e.best){ctIt(q+4,y+23,()=>ctRows(q,y+20,['y...y...y','yy.yyy.yy','yyyyyyyyy','ooooooooo'],{y:'#ffd23f',o:'#f2a03a'}));q+=13;}q=ctNum(s,q,y+20,'#2a2430');
    if(e.pay){ctIt(q+5,y+22,()=>disc(q+7,y+22,3,'#ffd23f'));R(q+6,y+20,1,3,'#fffdf7');ctNum(String(e.pay),q+14,y+20,'#d8962e');}return;}
  if(!(r&&r.left>0))return;const cx=CF_DX+1,cy=71,f=clamp(r.left/SHF_TIME,0,1),c=f>.4?'#7cc46a':f>.15?'#f2a03a':'#d9483b',low=r.left<10&&Math.floor(t*4)%2?1:0;R(CF_DX-11,49,25,22,'#f2c25e');   /* the menu is off the wall meanwhile */
  ctIt(cx,cy,()=>{disc(cx,cy,11+low,'#8a5a36');disc(cx,cy,9+low,'#fffdf7');R(cx-2,cy-14-low,5,2,'#ffd23f');});
  for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++)if(x*x+y*y<=68){let a=Math.atan2(x,-y)/(2*Math.PI);if(a<0)a++;if(a<f)R(cx+x,cy+y,1,1,c);}
  for(const [a,b] of [[0,-8],[8,0],[0,8],[-8,0]])R(cx+a,cy+b,1,1,'#2a2430');const h=f*2*Math.PI;for(let i=0;i<7;i++)R(cx+Math.round(Math.sin(h)*i),cy-Math.round(Math.cos(h)*i),1,1,'#2a2430');}
/* the garland over the bar: twelve lanterns, one for each guest served; all lit = the goal, a heart, and they start again in pink, then in all colours */
const SHF_LAMPC=['#ffd23f','#f2a03a','#e8506c','#7cc46a'];
function shfGarland(t){const r=shfRound(),e=shfEndP&&performance.now()-shfEndP.at<6000?shfEndP:null;if(!e&&!(r&&r.left>0))return;const n=e?e.count:r.count,rush=!e&&(r.rush||0)>0||e&&e.win,x0=CF_DX-66,w=132,at=i=>{const u=(i+.5)/SHF_GOAL;return [Math.round(x0+w*u),Math.round(33+Math.sin(u*Math.PI)*11+Math.sin(t*1.3+i)*.6)];};
  let px=x0,py=33;for(let k=1;k<=66;k++){const u=k/66;R(Math.round(x0+w*u),Math.round(32+Math.sin(u*Math.PI)*10),2,1,'#3b2a22');}
  for(let i=0;i<SHF_GOAL;i++){const [x,y]=at(i),lap=n>i?Math.floor((n-1-i)/SHF_GOAL)+1:0,on=lap>0,c=rush?SHF_LAMPC[(i+Math.floor(t*7))%4]:lap>2?SHF_LAMPC[i%4]:lap>1?'#f4a7b9':'#ffd23f';
    ctIt(x,y+3,()=>{R(x-1,y-1,3,1,'#6b4430');R(x-2,y,5,6,on||rush?c:'#a8a8b0');R(x-3,y+1,7,4,on||rush?c:'#a8a8b0');R(x-1,y+6,3,1,'#6b4430');});if(on||rush){R(x-1,y+1,2,4,'#fffdf7');R(x-2,y+2,1,2,'#fff3b0');}else R(x-2,y+1,1,3,'#cfd6da');}}
/* the four things in the counter's front: a little shelf with a warm light in each box */
function shfShelf(t){const r=shfRound(),want=new Set();if(r)r.g.forEach(g=>{if(g.st==='wait'){want.add(g.w);if(g.w2>=0)want.add(g.w2);}});
  ctIt(CF_DX-10,146,()=>{R(61,134,87,23,'#8a5a36');R(61,134,87,1,'#c69f72');});
  /* five hearts on the counter's edge: served in a row; full = the machine whistles */
  if(r)for(let i=0;i<SHF_ROW;i++){const rush=(r.rush||0)>0,on=rush||i<(shf.host?shf.row:r.row||0),x=CF_DX-31+i*10;ctHeart(x,130,on?rush&&(Math.floor(t*8)+i)%2?'#ffd23f':'#e8506c':'#c99b5c');}
  for(let i=0;i<4;i++){const [x,y,w,h]=shfTile(i),has=shf.tray.includes(i),q=shf.q.some(a=>a.k==='take'&&a.i===i);R(x,y,w,h,'#5a3420');R(x+1,y+1,w-2,h-2,has||q?'#ffd23f':'#f2d9a8');R(x+1,y+1,w-2,2,has||q?'#f2a03a':'#dfa868');R(x+1,y+h-3,w-2,2,'#c69f72');
    shfBig(i,x+w/2,y+h/2+(q?-2:0)-(want.has(i)&&Math.floor(t*2.2+i)%4===0?1:0));}}
/* a sugar rush: the machine blows hearts */
function shfGauge(t){const r=shfRound();if(!r||r.left<=0)return;const rush=(r.rush||0)>0;
  if(rush)for(let k=0;k<4;k++){const p=(t*.9+k*.25)%1,x=CF_MACH+16+Math.round(Math.sin(p*7+k)*5),v=84-Math.round(p*34);if(p<.85)ctHeart(x,v,k%2?'#f4a7b9':'#e8506c');}}
function shfMouseDraw(t){const r=shfRound(),now=performance.now();let m=r&&r.left>0?shfMouse(r):null,dy=0;
  if(shfGotcha){const e=(now-shfGotcha.at)/600;if(e>1)shfGotcha=null;else{m={x:shfGotcha.x+Math.round(e*26),y:shfGotcha.y,d:1};dy=Math.round(Math.sin(e*Math.PI)*16)-Math.round(e*e*20);}}
  if(!m)return;const y=m.y-dy,f=Math.floor(t*10)%2,d=m.d,q=(a,b,w,h,c)=>R(d<0?m.x-a-w+1:m.x+a,y+b,w,h,c);
  ctIt(m.x,y-4,()=>{q(-5,-6,8,6,'#a8a8b0');q(-4,-7,6,1,'#a8a8b0');q(2,-5,4,4,'#a8a8b0');q(0,-10,3,4,'#a8a8b0');q(-9,-2-f,4,1,'#f4a7b9');q(-4,0,2,1,'#f4a7b9');q(1+f,0,2,1,'#f4a7b9');});
  q(1,-9,1,2,'#f4a7b9');q(3,-5,1,2,'#2a2430');q(6,-3,1,1,'#e8506c');q(-4,-6,4,1,'#c8ccd2');if(m.eat||m.cake){ctIt(m.x+d*8,y-5,()=>{q(7,-6,4,4,'#fffdf7');q(7,-4,4,1,'#e8506c');});}}
/* over everything: the garland, the guests' wishes, hearts, confetti */
function shfTop(t){const r=shfRound(),now=performance.now();shfGarland(t);shfMouseDraw(t);
  if(r&&r.left>0)r.g.slice().sort((a,b)=>CF_SEATS[a.seat][1]-CF_SEATS[b.seat][1]).forEach(g=>{const [sx,sy]=CF_SEATS[g.seat];
    if(g.st==='go'&&g.sad){const e=shfNow()-(g.t0===undefined?(shfSeen[g.id+g.st+r.n]||shfNow()):g.t0);if(e<1.4)ctIt(sx,sy-42,()=>{R(sx-6,sy-44,12,5,'#cfd6da');R(sx-3,sy-47,7,3,'#cfd6da');R(sx-4,sy-37,1,3,'#4b9bd6');R(sx+3,sy-38,1,3,'#4b9bd6');});return;}   /* a small cloud: it took too long */
    if(g.st!=='wait'||shf&&shf.did.includes(shfWid(g)))return;const two=g.w2>=0,p=g.p!==undefined?g.p:clamp(1-(shfNow()-g.t0)/g.pat,0,1),no=shf&&shf.no&&shf.no.id===g.id&&now-shf.no.at<400?Math.round(Math.sin(now/30)*2):0,can=shf&&(shf.tray.includes(g.w)||two&&shf.host&&shf.tray.includes(g.w2)),
      hw=two?18:11,x=Math.round(clamp(sx,CF_DX-W/2+hw+3,CF_DX+W/2-hw-3))+no,y=sy-(SHF_WHO.find(q=>q.k===g.who).look.chick?46:56)-(can&&Math.floor(t*3)%2?1:0),c=p>.5?'#5c9a3c':p>.22?'#f2a03a':'#d9483b',bg=can?'#ffe98a':'#fffdf7';
    ctIt(x,y+8,()=>{cfRR(x-hw,y-3,hw*2+1,22,bg,3);R(x-2,y+19,5,1,bg);R(x-1,y+20,3,1,bg);R(x,y+21,1,1,bg);});
    if(two){shfBig(g.w,x-8,y+5);shfBig(g.w2,x+9,y+5);}else shfBig(g.w,x+.5,y+5);const L=hw*2-7,w=Math.max(1,Math.round(L*p));R(x-hw+4,y+14,L,2,'#e2d4bc');R(x-hw+4,y+14,w,2,c);});
  shfHearts=shfHearts.filter(h=>now-h.at<900);shfHearts.forEach(h=>{if(now>=h.at)ctHeart(h.x+Math.round(Math.sin((now-h.at)/120)*2),h.y-Math.round((now-h.at)/45),'#e8506c');});
  shfBits=shfBits.filter(b=>now-b.at<2200);shfBits.forEach(b=>{const e=(now-b.at)/1000;if(e>0)R(Math.round(b.x+b.vx*e+Math.sin(e*6+b.x)*2),Math.round(b.y+b.vy*e+34*e*e),2,(Math.floor(e*8+b.x)%2)+1,b.c);});}
/* how much of the evening's dark is lifted while a round runs (0..1, slowly up and down) */
let shfLift=0,shfLiftAt=0;
function shfDusk(nt){const n=performance.now(),dt=Math.min(.1,(n-shfLiftAt)/1000),on=shfOn()||shfEndP&&n-shfEndP.at<6000;shfLiftAt=n;shfLift=clamp(shfLift+(on?dt:-dt)*1.2,0,1);return nt*(1-.62*shfLift);}
/* tests */
window.__shift=()=>{const r=shfRound();return {me:!!shf,host:!!(shf&&shf.host),on:shfOn(),left:r&&r.left,count:r?r.count:null,tray:shf?shf.tray.slice():null,crew:shfCrew().length+(shf?1:0),end:shfEndP&&{count:shfEndP.count,win:shfEndP.win,pay:shfEndP.pay},paid:srvPaidToday(),
  guests:r?r.g.map(g=>({id:g.id,who:g.who,seat:g.seat,w:g.w,w2:g.w2===undefined?-1:g.w2,st:g.st})):[],row:r&&r.row,rush:r&&r.rush||0,mouse:!!(r&&r.left>0&&shfMouse(r))};};
window.__shiftWant=o=>{const g=shf&&shf.host&&shf.g.find(q=>q.st==='wait');if(g)Object.assign(g,o);return g&&g.id;};
window.__shiftStand=()=>({at:[0,1,2,3].map(i=>shfStand(i)[0]),cakes:CT_CAKES.map(c=>CF_DX+c)});
window.__shiftSet=o=>{if(shf&&shf.host)Object.assign(shf,o);};
window.__shiftAt=k=>{const s=(x,y)=>{cafeFocus(x,y);return [(RX+x)*S,(RY+y)*S];};if(k==='board')return s(CF_PLAN[0],CF_PLAN[1]-20);if(k==='mouse'){const r=shfRound(),m=r&&shfMouse(r);return m?s(m.x,m.y-4):null;}if(typeof k==='number'){const [x,y,w,h]=shfTile(k);return s(x+w/2,y+h/2);}
  const r=shfRound(),q=r&&r.g.find(z=>z.id===k.id);return q?s(CF_SEATS[q.seat][0],CF_SEATS[q.seat][1]-18):null;};
