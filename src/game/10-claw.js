/* ================= the claw machine: put in coins, steer the claw, drop it and maybe a plush falls into the chute =================
   Sisi, 3 Dec 2026: the claw machine in the arcade hall is a real game now. One try costs CLAW_COST coins. Move the claw
   left and right (arrow keys, the buttons under the glass, or tap where it should go), then drop it. It grabs well when it
   comes down right over a plush; heavy ones and the rare star are harder, and sometimes a plush slips on the way up.
   What you win goes into your plush collection (gardens/<you>/x/plush, friends may read it). Our own plush animals,
   no known characters. */
const CLAW_COST=5,CLAW_TIME=15,CLAW_HOME=21,CLAW_TOP=24,CLAW_FLOOR=100,CLAW_BTN=[{k:'l',x:4,w:40},{k:'drop',x:52,w:56},{k:'r',x:116,w:40}];
const PLUSH=[
  {k:'bunny',n:'Bunny',c:'#ffb8cc',d:'#e486a6',wt:.05,p:5},{k:'bear',n:'Bear',c:'#c98a5a',d:'#96603a',wt:.1,p:5},
  {k:'frog',n:'Frog',c:'#86d87e',d:'#4fa852',wt:.05,p:5},{k:'cat',n:'Cat',c:'#ffb466',d:'#de8a3c',wt:.05,p:5},
  {k:'duck',n:'Duck',c:'#ffe26a',d:'#ddb43c',wt:0,p:4},{k:'octo',n:'Octopus',c:'#c6a0ff',d:'#9468e0',wt:.1,p:3},
  {k:'whale',n:'Whale',c:'#82c6ff',d:'#4a8ed8',wt:.15,p:3},{k:'star',n:'Lucky Star',c:'#ffd23f',d:'#dc9c1c',wt:.22,p:1}];
const PLUSH_STAR=['......#......','.....###.....','.....###.....','#############','.###########.','..#########..','...#######...','...#######...','..####.####..','..###...###..','.##.......##.'];
const plushOf=k=>PLUSH.find(p=>p.k===k)||PLUSH[0];

/* ---------- a plush, about 14 x 14 pixels, standing on (x, y) ---------- */
function plushDraw(P,k,x,y,dark){
  const T=plushOf(k),ink='#2a2430',c=dark?'#3a2f5a':T.c,d=dark?'#2e2550':T.d,lt=dark?c:mix(T.c,'#ffffff',.45),r=(a,b,w,h,col)=>P(x+a,y+b,w,h,col);
  const body=()=>{r(-6,-10,12,9,ink);r(-7,-9,14,7,ink);r(-5,-9,10,8,c);r(-6,-8,12,6,c);r(-3,-5,6,3,lt);r(-5,-1,4,1,ink);r(1,-1,4,1,ink);r(-4,-2,3,1,d);r(1,-2,3,1,d);};
  const face=(ey)=>{if(dark)return;r(-3,ey,1,1,ink);r(2,ey,1,1,ink);r(-4,ey+1,1,1,'#ff8fa8');r(3,ey+1,1,1,'#ff8fa8');r(0,ey+1,1,1,ink);};
  if(k==='bunny'){r(-5,-15,4,7,ink);r(1,-15,4,7,ink);r(-4,-14,2,5,c);r(2,-14,2,5,c);if(!dark){r(-4,-13,1,3,'#ff8fa8');r(3,-13,1,3,'#ff8fa8');}body();face(-7);}
  else if(k==='bear'){r(-7,-12,4,4,ink);r(3,-12,4,4,ink);r(-6,-11,2,2,d);r(4,-11,2,2,d);body();face(-7);if(!dark)r(-1,-5,2,1,d);}
  else if(k==='frog'){r(-6,-12,5,4,ink);r(1,-12,5,4,ink);r(-5,-11,3,3,c);r(2,-11,3,3,c);body();if(!dark){r(-4,-10,1,1,'#ffffff');r(3,-10,1,1,'#ffffff');r(-4,-9,1,1,ink);r(3,-9,1,1,ink);r(-2,-6,4,1,ink);r(-5,-6,1,1,'#ff8fa8');r(4,-6,1,1,'#ff8fa8');}}
  else if(k==='cat'){[[-6,-12],[-5,-13],[-4,-12],[3,-12],[4,-13],[5,-12]].forEach(([a,b])=>r(a-1,b-1,3,3,ink));r(-6,-11,3,2,c);r(-5,-12,1,1,c);r(3,-11,3,2,c);r(4,-12,1,1,c);body();face(-7);
    if(!dark){r(-7,-5,2,1,ink);r(5,-5,2,1,ink);}}
  else if(k==='duck'){r(-3,-12,3,3,ink);r(-2,-11,1,2,c);body();face(-8);if(!dark){r(-2,-6,4,2,ink);r(-1,-6,2,1,'#ff9a3c');r(-2,-5,4,1,'#ff9a3c');}}
  else if(k==='octo'){r(-6,-12,12,10,ink);r(-5,-11,10,9,c);r(-6,-9,12,5,c);r(-4,-10,3,1,lt);[-6,-3,0,3].forEach(a=>{r(a,-2,3,3,ink);r(a+1,-2,1,2,c);});face(-7);}
  else if(k==='whale'){r(-7,-9,13,8,ink);r(-8,-7,15,5,ink);r(-6,-8,11,7,c);r(-7,-6,13,4,c);r(-5,-3,8,2,lt);r(5,-11,4,4,ink);r(6,-10,2,2,c);r(-6,-1,11,1,ink);
    if(!dark){r(-4,-6,1,1,ink);r(-5,-5,1,1,'#ff8fa8');r(-2,-13,1,2,'#bfefff');r(-3,-14,1,1,'#bfefff');r(-1,-14,1,1,'#bfefff');}}
  else if(k==='star'){   // a five-pointed star with a face
    const pts=[];PLUSH_STAR.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')pts.push([i-6,j-12]);}));
    pts.forEach(([a,b])=>{r(a-1,b,3,1,ink);r(a,b-1,1,3,ink);});pts.forEach(([a,b])=>r(a,b,1,1,c));if(!dark)r(-1,-10,3,1,lt);face(-7);}
}

/* ---------- my plush collection ---------- */
function plushClean(o){o=o&&typeof o==='object'?o:{};const src=o.c&&typeof o.c==='object'?o.c:{},c={};
  PLUSH.forEach(p=>{const v=Math.floor(+src[p.k]||0);if(v>0)c[p.k]=Math.min(9999,v);});return {c,v:Math.max(0,Math.min(1e9,Math.floor(+o.v||0)))};}
let plushMe=null;
const plushKey=()=>'garden-plush-'+(myId||'me');
function plushMine(){
  if(plushMe)return plushMe;
  try{plushMe=plushClean(JSON.parse(localStorage.getItem(plushKey())));}catch(e){plushMe=plushClean(null);}
  if(window.__plush&&myId)window.__plush.load().then(d=>{if(!d)return;const s=plushClean(d);
    if(s.v>plushMe.v){plushMe=s;try{localStorage.setItem(plushKey(),JSON.stringify(s));}catch(e){}if(arcK==='claw')CLAW.board();}
    else if(plushMe.v>s.v)window.__plush.save(plushMe);}).catch(()=>{});
  return plushMe;
}
function plushWin(k){const m=plushMine(),first=!m.c[k];m.c[k]=(m.c[k]||0)+1;m.v++;
  try{localStorage.setItem(plushKey(),JSON.stringify(m));}catch(e){}if(window.__plush&&myId)window.__plush.save(m);return first;}
function plushIcon(k,dark){const cv=document.createElement('canvas');cv.width=18;cv.height=17;const x=cv.getContext('2d');
  plushDraw((a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);},k,9,16,dark);cv.className='plushi';return cv;}

/* ---------- the game ---------- */
const clawR=(a,b)=>a+Math.random()*(b-a);
const CLAW={
  ownHud:true,quiet:true,sub:'Your plushies',pile:[],
  stock(){   // up to seven plushies in the machine, two rows; the rare star at most once
    const want=7;while(this.pile.length<want){
      const tot=PLUSH.reduce((a,p)=>a+(p.k==='star'&&this.pile.some(q=>q.k==='star')?0:p.p),0);let x=Math.random()*tot,k='bunny';
      for(const p of PLUSH){const w=p.k==='star'&&this.pile.some(q=>q.k==='star')?0:p.p;x-=w;if(x<=0){k=p.k;break;}}
      const spots=[[56,93],[92,93],[128,93],[44,100],[74,100],[108,100],[142,100]].filter(([sx,sy])=>!this.pile.some(q=>Math.abs(q.hx-sx)<6&&q.y===sy));
      const [sx,sy]=spots[Math.floor(Math.random()*spots.length)]||[100,100];this.pile.push({k,hx:sx,x:sx+Math.round(clawR(-3,3)),y:sy});}
    this.pile.sort((a,b)=>a.y-b.y);
  },
  reset(){
    this.stock();this.cx=CLAW_HOME;this.cy=CLAW_TOP;this.ph='aim';this.left=CLAW_TIME;this.open=1;this.tx=null;this.hold='';this.held=null;this.fall=null;
    this.win=null;this.first=false;this.wt=0;this.slipAt=null;this.target=null;this.dropT=0;arcScore=0;
  },
  opened(){arcGo.textContent='Insert coin ('+CLAW_COST+')';const n=wallet().n;arcMsg.textContent='You have '+n+(n===1?' coin.':' coins.');this.board();},
  // the coin: no coins, no game
  pay(){const w=wallet();if(w.n<CLAW_COST){arcMsg.textContent='You need '+CLAW_COST+' coins for a try. You have '+w.n+'.';try{Sfx.err();}catch(e){}return false;}
    w.n-=CLAW_COST;saveWallet();try{Sfx.coin(false);}catch(e){}arcMsg.textContent='';return true;},
  drop(){if(this.ph!=='aim')return;this.ph='down';this.tx=null;this.hold='';try{crTone(500,300,.12,.03,'square');}catch(e){}},
  btnAt(x,y){if(y<102)return null;return CLAW_BTN.find(b=>x>=b.x&&x<=b.x+b.w)||null;},
  tap(x,y){if(y===undefined)return;const b=this.btnAt(x,y);
    if(b){if(b.k==='drop')this.drop();else if(this.ph==='aim'){this.hold=b.k;this.tx=null;this.cx=clamp(this.cx+(b.k==='l'?-6:6),CLAW_HOME,150);}return;}   // a tap nudges, holding keeps moving
    if(this.ph==='aim'&&y>14&&y<CLAW_FLOOR)this.tx=clamp(x,CLAW_HOME,150);},
  move(x,y){if(this.ph==='aim'&&!this.hold&&this.tx!==null&&y>14&&y<CLAW_FLOOR)this.tx=clamp(x,CLAW_HOME,150);},
  up(){this.hold='';},
  key(e){const k=e.key;if(k===' '||k==='Enter'||k==='ArrowDown'||k==='s'){this.drop();return true;}return false;},
  under(){   // the highest plush right under the claw
    let best=null;for(const p of this.pile){if(Math.abs(p.x-this.cx)<=7&&(!best||p.y-14<best.y-14))best=p;}return best;},
  step(dt){
    const sp=46;
    if(this.ph==='aim'){
      this.left-=dt;let dir=0;if(arcKeys.ArrowLeft||arcKeys.a||this.hold==='l')dir=-1;else if(arcKeys.ArrowRight||arcKeys.d||this.hold==='r')dir=1;
      if(dir){this.tx=null;this.cx=clamp(this.cx+dir*sp*dt,CLAW_HOME,150);}else if(this.tx!==null){const d=this.tx-this.cx;this.cx+=Math.sign(d)*Math.min(Math.abs(d),sp*dt);}
      if(this.left<=0)this.drop();
    }else if(this.ph==='down'){
      // over the chute it stops at its rim
      const p=this.cx<40?null:this.under(),stop=this.cx<40?48:p?p.y-15:CLAW_FLOOR-11;this.cy+=40*dt;
      if(this.cy>=stop){this.cy=stop;this.ph='close';this.dropT=0;this.target=p;}
    }else if(this.ph==='close'){
      this.dropT+=dt;this.open=Math.max(0,1-this.dropT/.35);
      if(this.dropT>=.45){const p=this.target;this.ph='up';
        if(p){const T=plushOf(p.k),off=Math.abs(this.cx-p.x),ch=clamp(.82-off*.1-T.wt,.05,.82);
          if(Math.random()<ch){this.held=p;this.pile=this.pile.filter(q=>q!==p);this.slipAt=Math.random()<.2?clawR(CLAW_TOP+6,p.y-24):null;try{crTone(700,900,.06,.025,'square');}catch(e){}}
          else{p.wob=.4;try{crTone(400,300,.08,.025,'square');}catch(e){}}}}
    }else if(this.ph==='up'){
      this.cy-=30*dt;if(this.held&&this.slipAt!==null&&this.cy<this.slipAt)this.letGo();
      if(this.cy<=CLAW_TOP){this.cy=CLAW_TOP;this.ph=this.held?'carry':'back';}
    }else if(this.ph==='carry'||this.ph==='back'){
      const d=CLAW_HOME-this.cx;this.cx+=Math.sign(d)*Math.min(Math.abs(d),38*dt);
      if(Math.abs(d)<.5){this.cx=CLAW_HOME;if(this.ph==='carry'){this.letGo();this.ph='chute';}else{this.ph='done';this.win=false;try{Sfx.err();}catch(e){}}}
    }else if(this.ph==='chute'){if(!this.fall){this.ph='done';}}
    else if(this.ph==='done')this.wt+=dt;
    if(this.ph==='aim'||this.ph==='done')this.open=Math.min(1,this.open+dt*3);
    if(this.held){this.held.x=Math.round(this.cx);this.held.y=Math.round(this.cy)+20;}
    // a plush falling: into the chute (a win) or back onto the pile
    const F=this.fall;if(F){F.vy+=220*dt;F.p.y+=F.vy*dt;
      const inChute=F.p.x<38,floor=inChute?CLAW_FLOOR-2:(F.p.hy||CLAW_FLOOR);
      if(F.p.y>=floor){F.p.y=floor;this.fall=null;
        if(inChute){this.win=F.p.k;this.first=plushWin(F.p.k);this.prize=F.p;arcScore=1;try{Sfx.yay();}catch(e){}}
        else{F.p.y=Math.round(F.p.y);this.pile.push(F.p);this.pile.sort((a,b)=>a.y-b.y);try{crTone(300,200,.1,.03,'triangle');}catch(e){}}}}
    this.pile.forEach(p=>{if(p.wob)p.wob=Math.max(0,p.wob-dt);});
    return !(this.ph==='done'&&this.wt>1.1);
  },
  letGo(){const p=this.held;if(!p)return;this.held=null;this.open=1;
    if(p.x>=38){p.hy=CLAW_FLOOR-(Math.random()<.4?7:0);p.hx=p.x;}this.fall={p,vy:0};},
  finish(){
    if(this.win){const T=plushOf(this.win);arcMsg.textContent='You won '+(T.k==='octo'?'an ':'a ')+T.n+'!'+(this.first?' New in your collection.':'');}
    else arcMsg.textContent='It slipped. Try again?';
    if(this.prize){this.prize=null;}this.stock();arcGo.textContent='Insert coin ('+CLAW_COST+')';this.board();
  },
  // the list beside the game: every plush, with how many you have (the ones you never won as a dark shape)
  board(){
    const m=plushMine(),key=JSON.stringify(m.c);arcBoard.classList.add('plushes');if(arcBoard.dataset.k===key)return;arcBoard.dataset.k=key;arcBoard.innerHTML='';
    PLUSH.forEach(p=>{const n=m.c[p.k]||0,li=pgEl('li',n?'':'dim');li.appendChild(pxCanvas(plushIcon(p.k,!n)));
      li.appendChild(pgEl('span','',n?p.n:'???'));li.appendChild(pgEl('b','',n?'×'+n:''));arcBoard.appendChild(li);});
    arcLive.textContent='';
  },

  draw(){
    const t=performance.now()/1000;
    AR(0,0,ARC_W,ARC_H,'#1d1238');
    // inside the machine: a pink back wall with soft stripes, a glass shine, the rail at the top
    AR(0,14,ARC_W,CLAW_FLOOR-14,'#3a1f5a');for(let x=-20;x<ARC_W;x+=16)for(let y=14;y<CLAW_FLOOR;y++)AR(x+(y-14)/2,y,6,1,'#40236a');
    AR(0,CLAW_FLOOR,ARC_W,2,'#2a1640');AR(40,CLAW_FLOOR-3,ARC_W-40,3,'#4a2a70');
    // the chute on the left: a box with a glass front, the prize falls in here
    AR(4,60,34,CLAW_FLOOR-60,'#0a0816');AR(5,61,32,CLAW_FLOOR-61,'#2a1840');AR(5,61,32,2,'#ff5fa8');AR(6,66,30,CLAW_FLOOR-68,'#1a0f30');
    X_txt('PRIZE',21,80,'#ff8fc8');
    // the plushies: back row first, the one that just wobbled shakes
    this.pile.forEach(p=>{const w=p.wob?Math.round(Math.sin(p.wob*40)):0;plushDraw(AR,p.k,p.x+w,p.y);});
    if(this.prize)plushDraw(AR,this.prize.k,this.prize.x,this.prize.y);
    if(this.fall)plushDraw(AR,this.fall.p.k,Math.round(this.fall.p.x),Math.round(this.fall.p.y));
    // the rail, the carriage and the cable
    AR(0,16,ARC_W,3,'#5a5a76');AR(0,16,ARC_W,1,'#8a8aa8');const cx=Math.round(this.cx),cy=Math.round(this.cy);
    AR(cx-6,15,13,5,'#8a8aa8');AR(cx-6,15,13,1,'#cfd6da');AR(cx,20,1,cy-20,'#cfd6da');
    if(this.held)plushDraw(AR,this.held.k,this.held.x,this.held.y);
    // the claw: a head and three prongs that open and close
    const o=Math.round(this.open*3);AR(cx-3,cy,7,3,'#cfd6da');AR(cx-3,cy,7,1,'#ffffff');AR(cx-1,cy+3,3,1,'#8a8aa8');
    for(let k=0;k<6;k++){const dx=Math.round((o+1)*k/5);AR(cx-2-dx,cy+3+k,1,1,'#cfd6da');AR(cx+2+dx,cy+3+k,1,1,'#cfd6da');}
    AR(cx-2-o-1,cy+9,2,1,'#cfd6da');AR(cx+2+o,cy+9,2,1,'#cfd6da');AR(cx,cy+3,1,6,'#aab0be');
    // the controls under the glass
    AR(0,102,ARC_W,18,'#14102a');
    CLAW_BTN.forEach(b=>{const on=this.ph==='aim'&&arcState==='play',hot=on&&(this.hold===b.k||(b.k==='l'&&(arcKeys.ArrowLeft||arcKeys.a))||(b.k==='r'&&(arcKeys.ArrowRight||arcKeys.d)));
      const c=b.k==='drop'?(on?'#ff5fa8':'#4a2a5a'):(on?'#3a3170':'#241a40');AR(b.x,105+(hot?1:0),b.w,12,c);AR(b.x,105+(hot?1:0),b.w,1,on?mix(c,'#ffffff',.35):c);
      if(!hot)AR(b.x,117,b.w,1,'#0a0816');
      if(b.k==='drop')arcText('DROP',b.x+b.w/2+1,114+(hot?1:0),on?'#fffdf7':'#6a5a7a');
      else{const ax=b.x+b.w/2,ay=111+(hot?1:0),d=b.k==='l'?-1:1,col=on?'#fffdf7':'#5a4a7a';for(let k=0;k<4;k++)AR(ax-d*(k-2)-(d>0?1:0),ay-k,1,2*k+1,col);}});
  },
  hud(){
    AR(0,0,ARC_W,14,'#000000');arcX.font='8px Silkscreen, monospace';arcX.textAlign='left';arcX.fillStyle='#ff8fc8';arcX.fillText('CLAW',4,10);
    if(arcState==='play'&&this.ph==='aim'){tfText(String(Math.max(0,Math.ceil(this.left))),74,3,2,this.left<4&&Math.floor(this.left*4)%2?'#ff5fa8':'#fffdf7');}
    arcX.textAlign='right';arcX.fillStyle='#ffd23f';arcX.fillText(wallet().n+' COINS',ARC_W-4,10);
    if(arcState==='idle'){AR(0,14,ARC_W,88,'rgba(20,12,30,.78)');crGoldWord('CLAW MACHINE',ARC_W/2,40);
      arcText(CLAW_COST+' COINS A TRY',ARC_W/2,58,'#ffd34d');arcText('MOVE THE CLAW',ARC_W/2,72,'#fffdf7');arcText('THEN DROP IT',ARC_W/2,82,'#fffdf7');arcText('WIN A PLUSH',ARC_W/2,96,'#ff8fc8');}
    if(arcState==='over'||this.ph==='done'){AR(0,30,ARC_W,26,'rgba(20,12,30,.85)');
      if(this.win){arcText('YOU WON',ARC_W/2,42,'#ffd34d');arcText(plushOf(this.win).n.toUpperCase()+'!',ARC_W/2,52,'#ff8fc8');}
      else{arcText('SO CLOSE',ARC_W/2,42,'#ffd34d');arcText('IT SLIPPED',ARC_W/2,52,'#fffdf7');}}
  },
};
function X_txt(s,x,y,c){arcX.font='8px Silkscreen, monospace';arcX.textAlign='center';arcX.fillStyle=c;arcX.fillText(s,x,y);}

/* ---------- into the arcade ---------- */
ARC.claw={n:'Claw Machine',s:'Win a plush'};
ARC_GAMES.claw=CLAW;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'claw',n:'Claw Machine',s:CLAW_COST+' coins a try, win a plush',open:()=>openArcade('claw'),live:()=>arcLiveLabel('claw'),rec:1});
GART.claw=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#3a1f5a');r(0,3,48,2,'#5a5a76');r(22,2,6,3,'#8a8aa8');r(24,5,1,8,'#cfd6da');
  r(22,13,5,2,'#cfd6da');r(21,15,1,3,'#cfd6da');r(27,15,1,3,'#cfd6da');r(0,26,48,4,'#2a1640');r(2,14,11,16,'#0a0816');r(3,15,9,2,'#ff5fa8');
  plushDraw(r,'bunny',22,27);plushDraw(r,'frog',37,27);};

// automated checks
window.__claw=()=>({open:arcK==='claw',st:arcState,ph:CLAW.ph,cx:Math.round(CLAW.cx||0),win:CLAW.win,coins:wallet().n,mine:plushMine().c,pile:CLAW.pile.map(p=>[p.k,p.x])});
window.__clawBtn=k=>{const B=CLAW_BTN.find(b=>b.k===k),r=arcCv.getBoundingClientRect(),cl=arcCv.clientLeft,q=(r.width-2*cl)/ARC_W;return [r.left+cl+(B.x+B.w/2)*q,r.top+cl+111*q];};
