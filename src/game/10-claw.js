/* ================= the claw machine: put in coins, steer the claw, drop it and maybe a plush falls into the chute =================
   Sisi, 3 Dec 2026: a real game in the arcade hall; 25 Dec 2026: on the whole screen. You stand right at the glass: striped awning on
   top like the machine in the hall, your collection on a little shelf, a whole heap of plushies, the counter with the buttons below.
   One try costs CLAW_COST coins. Steer (arrow keys, buttons, or slide a finger over the glass), then drop. The dotted line shows what
   the claw will reach and turns gold when it is right over it: that grabs best. Heavy ones and the rare star are harder, and sometimes
   a plush slips on the way up and tumbles back. The heap is round things that push each other (heap), it rests when nothing moves.
   What you win goes into your plush collection (gardens/<you>/x/plush, friends may read it). Our own plush animals,
   no known characters. Full screen like Bee Flight (full:true); beeArt, beeDisc, beeR and beeCv come from there. */
const CLAW_COST=5,CLAW_TIME=15,CLAW_HOME=17,CLAW_BOX=34;   // the chute is CLAW_BOX wide, the claw lets go in its middle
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
  else if(k==='octo'){r(-4,-13,8,2,ink);r(-6,-12,12,10,ink);r(-7,-10,14,8,ink);r(-4,-12,8,2,c);r(-5,-11,10,9,c);r(-6,-9,12,5,c);r(-4,-10,3,1,lt);[-6,-3,0,3].forEach(a=>{r(a,-2,3,2,ink);r(a+1,-2,1,1,c);});face(-7);}
  else if(k==='whale'){r(-7,-9,13,8,ink);r(-8,-7,15,5,ink);r(-6,-8,11,7,c);r(-7,-6,13,4,c);r(-5,-3,8,2,lt);r(5,-11,4,4,ink);r(6,-10,2,2,c);r(-6,-1,11,1,ink);
    if(!dark){r(-4,-6,1,1,ink);r(-5,-5,1,1,'#ff8fa8');r(-2,-11,1,2,'#bfefff');r(-3,-12,1,1,'#bfefff');r(-1,-12,1,1,'#bfefff');}}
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
const CLAW_PINK=mix('#ff5fa8','#f4a7b9',.5),CLAW_WALL='#c9a6e8',CLAW_DIM=mix(CLAW_WALL,'#6a3aa0',.3);
/* the claw, closed to wide open: a hub and two bent fingers */
const clawArt=[0,1,2,3].map(o=>beeArt(27,21,x=>{const M='#cfd6da',D='#9f9ca2';
  [-1,1].forEach(d=>{const c=d<0?M:D,f=(a,y,h)=>beeR(x,13+d*a-(d<0?1:0),y,2,h,c);f(3,5,2);f(4+(o>>1),6,3);f(5+o,8,5);f(4+o,13,2);f(3+o,15,2);f(2+o,17,2);});
  beeR(x,9,2,9,4,M);beeR(x,9,2,9,1,'#ffffff');beeR(x,15,3,3,3,D);beeR(x,11,6,5,2,D);beeR(x,12,1,3,1,M);}));
const clawCar=beeArt(19,11,x=>{beeR(x,1,1,17,6,'#cfd6da');beeR(x,1,1,17,2,'#ffffff');beeR(x,1,6,17,1,'#9f9ca2');beeR(x,7,7,5,3,'#9f9ca2');beeDisc(x,4,4,1,'#ff5fa8');beeDisc(x,14,4,1,'#ff5fa8');});
const clawCoin=beeArt(11,11,x=>{beeDisc(x,5,5,4,'#f2a03a');beeDisc(x,5,4,3.4,'#ffd23f');beeR(x,3,2,1,3,'#fffdf7');beeR(x,5,3,1,4,'#f2a03a');});
/* a key on the counter: wide, rounded, a side below it; pressed it sits lower */
const clawKey=(w,c,lo,hi)=>[0,1].map(dn=>beeArt(w+2,26,x=>{const y=dn?4:1,cap=(q,h,k)=>{beeR(x,3,q,w-4,h,k);beeR(x,2,q+1,w-2,h-2,k);beeR(x,1,q+2,w,h-4,k);};cap(y+(dn?1:4),20,lo);cap(y,20,c);beeR(x,4,y+1,w-6,1,hi);beeR(x,3,y+2,2,1,hi);}));
const clawKeys={l:clawKey(26,'#fffdf7','#caa476','#ffffff'),drop:clawKey(42,'#ffd23f','#f2a03a','#fffdf7')};clawKeys.r=clawKeys.l;
/* a plush once drawn: in its colours, or as a soft shape on the wall for one you never won */
const clawSpr={};
function clawPlush(k,dim){const id=k+(dim?'-':'');if(clawSpr[id])return clawSpr[id];const c=beeCv(18,17),x=c.getContext('2d');plushDraw((a,b,w,h,q)=>beeR(x,a,b,w,h,q),k,9,16);
  if(dim){x.globalCompositeOperation='source-in';beeR(x,0,0,18,17,CLAW_DIM);}return clawSpr[id]=c;}

const CLAW={
  full:true,ownHud:true,quiet:true,minW:126,minH:200,W:130,H:281,sat:0,pile:[],awake:0,hud(){},
  size(W,H,sat,sab){sat=sat||0;sab=sab||0;if(this.back&&W===this.W&&H===this.H&&sat===this.sat&&sab===this.sab)return;
    const old=this.W;this.W=W;this.H=H;this.sat=sat;this.sab=sab;this.wide=W>H;
    this.aw=sat+20;this.shelf=this.aw+25;this.rail=this.shelf+5;this.top=this.rail+12;   // from the top: awning, shelf, rail, the claw at rest
    this.fl=H-sab-(this.wide?40:46);this.rim=this.fl-Math.min(78,Math.round((this.fl-this.top)*.62));   // the counter's edge and the chute's rim
    if(this.back&&this.cx!==undefined){this.cx=clamp(this.cx*W/old,CLAW_HOME,W-10);this.tx=null;if(this.held)this.cy=this.top;if(this.prize)this.prize.y=this.fl-21;if(this.fall)this.fall.y=Math.min(this.fall.y,this.fl-21);}
    this.pile=[];this.stock();for(let i=0;i<220&&this.awake>0;i++)this.heap(1/60);this.awake=0;this.paint();},
  /* the heap: as many as make about four layers; the rare star at most once */
  stock(){const n=Math.min(110,Math.round((this.W-CLAW_BOX)/13*(this.wide?3.2:4))),first=!this.pile.length;
    while(this.pile.length<n){const star=this.pile.some(q=>q.k==='star'),w=p=>p.k==='star'?(star?0:.3):p.p;let x=Math.random()*PLUSH.reduce((a,p)=>a+w(p),0),k='bunny';
      for(const p of PLUSH){x-=w(p);if(x<=0){k=p.k;break;}}
      this.pile.push({k,x:clawR(CLAW_BOX+8,this.W-8),y:first?this.fl-this.pile.length/n*70:this.top+30,vx:0,vy:0});this.awake=.4;}},
  /* round things that fall, push each other and come to rest */
  heap(dt){const P=this.pile,R=13,h=dt/2,L=CLAW_BOX+7,r=this.W-7;let far=0;
    for(let s=0;s<2;s++){P.forEach(p=>{p.ox=p.x;p.oy=p.y;p.vy+=340*h;p.x+=p.vx*h;p.y+=p.vy*h;});
      for(let i=0;i<6;i++){for(let a=0;a<P.length;a++){const p=P[a];for(let b=a+1;b<P.length;b++){const q=P[b],dy=q.y-p.y;if(dy>=R||dy<=-R)continue;const dx=q.x-p.x,d2=dx*dx+dy*dy;if(d2>=R*R)continue;
          const d=Math.sqrt(d2)||.01,f=(R-d)/d*.5,ux=(dx||.01)*f,uy=dy*f;p.x-=ux;p.y-=uy;q.x+=ux;q.y+=uy;}}
        P.forEach(p=>{p.x=clamp(p.x,L,r);if(p.y>this.fl)p.y=this.fl;});}
      P.forEach(p=>{const mx=p.x-p.ox,my=p.y-p.oy;far=Math.max(far,Math.abs(mx)+Math.abs(my));p.vx=clamp(mx/h*.94,-160,160);p.vy=clamp(my/h*.96,-160,260);});}
    this.awake=far>.12?.3:this.awake-dt;if(this.awake<=0)P.forEach(p=>{p.vx=p.vy=0;});P.sort((a,b)=>a.y-b.y);},
  nudge(x,y,f){this.pile.forEach(p=>{const dx=p.x-x,dy=p.y-y;if(Math.hypot(dx,dy)<24){p.vx+=Math.sign(dx)*f;p.vy-=f*.7;}});this.awake=.4;},
  reset(){this.stock();if(this.cx===undefined)this.cx=this.W/2;this.cy=this.top;this.ph='aim';this.left=CLAW_TIME;this.open=1;this.tx=null;this.hold='';this.held=this.fall=this.prize=null;
    this.win=null;this.first=false;this.wt=0;this.slipAt=null;this.target=null;this.dropT=0;this.bits=[];this.vx=0;this.sway=0;this.clock=this.clock||0;arcScore=0;},
  opened(){arcGo.textContent='Insert '+CLAW_COST+' coins';plushMine();},
  board(){arcM.classList.add('alone');},   // no list beside it: the shelf in the machine shows the collection
  // the coins: too few, no game
  pay(){const w=wallet();if(w.n<CLAW_COST){arcMsg.textContent='You need '+CLAW_COST+' coins';try{Sfx.err();}catch(e){}return false;}
    w.n-=CLAW_COST;saveWallet();try{Sfx.coin(false);}catch(e){}return true;},
  drop(){if(this.ph!=='aim')return;this.ph='down';this.tx=null;this.hold='';buzz('tap');try{crTone(500,300,.12,.03,'square');}catch(e){}},
  keys(){const y=this.fl+(this.wide?9:12),m=Math.round(this.W/2);return this.wide?[{k:'l',x:m-62,y,w:28},{k:'r',x:m-28,y,w:28},{k:'drop',x:m+20,y,w:44}]:[{k:'l',x:7,y,w:28},{k:'r',x:39,y,w:28},{k:'drop',x:this.W-51,y,w:44}];},
  tap(x,y){if(y===undefined)return;
    if(y>this.fl+3){const b=this.keys().find(b=>x>=b.x-2&&x<b.x+b.w+2);if(!b||this.ph!=='aim')return;
      if(b.k==='drop')this.drop();else{this.hold=b.k;this.tx=null;this.cx=clamp(this.cx+(b.k==='l'?-2:2),CLAW_HOME,this.W-10);}return;}   // a tap nudges, holding keeps moving
    if(this.ph==='aim')this.tx=clamp(x,CLAW_HOME,this.W-10);},
  move(x,y){if(this.ph==='aim'&&!this.hold&&this.tx!==null&&arcHold)this.tx=clamp(x,CLAW_HOME,this.W-10);},
  up(){this.hold='';},
  key(e){const k=e.key;if(k===' '||k==='Enter'||k==='ArrowDown'||k==='s'){if(!e.repeat)this.drop();return true;}return false;},
  over(){return this.cx<CLAW_BOX+4;},   // the claw hangs over the chute
  under(){let best=null;for(const p of this.pile)if(Math.abs(p.x-this.cx)<=8&&(!best||p.y<best.y))best=p;return best;},   // the highest plush right under the claw
  puff(x,y,C,n,up){for(let i=0;i<n;i++)this.bits.push({x,y,vx:clawR(-45,45),vy:-up*clawR(.4,1.2),t:clawR(.6,1.1),c:C[i%C.length]});},
  letGo(){const p=this.held;if(!p)return;this.held=null;this.open=1;p.vx=p.vy=0;if(this.over())this.fall=p;else{this.pile.push(p);this.awake=.4;}},
  step(dt){
    const sp=Math.max(50,this.W*.26),x0=this.cx,go=(to,v)=>{const d=to-this.cx;this.cx+=Math.sign(d)*Math.min(Math.abs(d),v*dt);return Math.abs(to-this.cx)<.5;};
    if(this.ph==='aim'){
      this.left-=dt;let dir=0;if(arcKeys.ArrowLeft||arcKeys.a||this.hold==='l')dir=-1;else if(arcKeys.ArrowRight||arcKeys.d||this.hold==='r')dir=1;
      if(dir){this.tx=null;this.cx=clamp(this.cx+dir*sp*dt,CLAW_HOME,this.W-10);}else if(this.tx!==null)go(this.tx,sp*1.8);
      if(this.left<=0)this.drop();
    }else if(this.ph==='down'){
      const p=this.over()?null:this.under(),stop=this.over()?this.rim-14:p?p.y-26:this.fl-19;this.cy+=95*dt;   // over the chute it stops at its rim
      if(this.cy>=stop){this.cy=stop;this.ph='close';this.dropT=0;this.target=p;}
    }else if(this.ph==='close'){
      this.dropT+=dt;this.open=Math.max(this.target?.67:0,1-this.dropT/.35);
      if(this.dropT>=.45){const p=this.target;this.ph='up';
        if(p){const off=Math.abs(this.cx-p.x),ch=clamp(.82-off*.1-plushOf(p.k).wt,.05,.82);this.nudge(p.x,p.y,22);
          if(Math.random()<ch){this.held=p;this.pile=this.pile.filter(q=>q!==p);this.slipAt=Math.random()<.2?this.top+(this.cy-this.top)*clawR(.15,.75):null;buzzLive('tap');try{crTone(700,900,.06,.025,'square');}catch(e){}}
          else try{crTone(400,300,.08,.025,'square');}catch(e){}}}
    }else if(this.ph==='up'){
      this.cy-=70*dt;if(this.held&&this.slipAt!==null&&this.cy<this.slipAt){this.letGo();try{crTone(300,200,.1,.03,'triangle');}catch(e){}}
      if(this.cy<=this.top){this.cy=this.top;this.ph=this.held?'carry':'back';}
    }else if(this.ph==='carry'){if(go(CLAW_HOME,sp)){this.letGo();this.ph='chute';}}
    else if(this.ph==='back'){this.wt+=dt;if(this.wt>.5){this.ph='done';this.win=false;this.wt=.8;try{Sfx.err();}catch(e){}}}   // nothing in it: no long way home
    else if(this.ph==='chute'){const p=this.fall,end=this.fl-21;p.vy+=260*dt;p.y+=p.vy*dt;
      if(p.y>=end){p.y=end;this.fall=null;this.prize=p;this.ph='done';this.win=p.k;this.first=plushWin(p.k);arcScore=1;this.puff(CLAW_HOME,this.rim,['#ff5fa8','#ffd23f','#8fd17c','#7fb2e8','#fffdf7'],26,150);buzz('win');try{Sfx.yay();}catch(e){}}}
    else if(this.ph==='done')this.wt+=dt;
    if(this.ph==='aim'||this.ph==='done')this.open=Math.min(1,this.open+dt*3);
    this.vx=(this.cx-x0)/Math.max(.001,dt);
    if(this.held){this.held.x=this.cx;this.held.y=this.cy+26;}
    return !(this.ph==='done'&&this.wt>1.3);
  },
  /* won: a card with the plush; missed: only the button again, the machine stays in sight */
  finish(){arcStage();arcMsg.textContent='';const add=(k,t)=>{const s=document.createElement('span');s.className=k;s.textContent=t;arcMsg.appendChild(s);};
    if(this.win){arcMsg.appendChild(plushIcon(this.win));add('clawn',plushOf(this.win).n);const n=plushMine().c[this.win];add(this.first?'br new':'bc',this.first?'New!':'You have '+n);}
    else{arcM.dataset.st='miss';add('br','So close!');}},

  /* everything that never moves, on one sheet: wall, shelf and counter; the awning apart, it hangs over the claw */
  paint(){const {W,H,fl,aw}=this,m=Math.round(W/2);
    this.back=beeStrip(W,H,x=>{const st=mix(CLAW_WALL,'#ffffff',.14),n=Math.max(1,Math.round(W/26)),sw=W/n;
      beeR(x,0,0,W,H,CLAW_WALL);for(let i=0;i<n;i++)beeR(x,i*sw+sw/4,0,Math.round(sw/2),fl,st);                                         // wallpaper
      beeR(x,m-76,this.shelf,152,3,'#fffdf7');beeR(x,m-76,this.shelf+3,152,1,CLAW_DIM);                                                // the shelf
      beeR(x,0,this.rim,CLAW_BOX,fl-this.rim,mix(CLAW_WALL,'#6a3aa0',.6));beeR(x,0,this.rim,CLAW_BOX,6,'#6a3aa0');});                                    // inside the chute
    this.front=beeStrip(W,H,x=>{const g=this.rim;                                                                                         // the chute's front and the counter
      beeR(x,CLAW_BOX-2,g,4,fl-g,BEE_INK);beeR(x,CLAW_BOX-1,g,2,fl-g,CLAW_PINK);beeR(x,0,fl-21,CLAW_BOX-2,21,BEE_INK);beeR(x,0,fl-20,CLAW_BOX-2,20,CLAW_PINK);beeR(x,0,fl-20,CLAW_BOX-2,2,'#f4a7b9');
      beeR(x,0,g-2,CLAW_BOX+3,6,BEE_INK);beeR(x,0,g-1,CLAW_BOX+2,4,'#f4a7b9');beeR(x,0,g+2,CLAW_BOX+2,1,'#eba3bb');
      rnHeartRows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')beeR(x,CLAW_HOME-5+i,fl-13+j,1,1,'#fffdf7');}));
      beeR(x,0,fl,W,H,CLAW_PINK);beeR(x,0,fl,W,1,BEE_INK);beeR(x,0,fl+1,W,4,'#f4a7b9');beeR(x,0,fl+5,W,1,'#b97a8c');beeR(x,0,H-this.sab-3,W,this.sab+3,'#b97a8c');
      beeR(x,W-9,aw+34,2,Math.round((fl-aw)*.3),mix(CLAW_WALL,'#ffffff',.55));beeR(x,W-14,aw+34,1,Math.round((fl-aw)*.16),mix(CLAW_WALL,'#ffffff',.55));});   // a shine on the glass
    this.roof=beeStrip(W,aw+8,x=>{const n=Math.max(5,Math.round(W/18)|1),q=W/n;
      for(let i=0;i<n;i++){const a=Math.round(i*q),w=Math.round((i+1)*q)-a,c=i%2?['#f6ead2','#f2d16b','#dfa868']:['#f4a7b9',CLAW_PINK,'#b97a8c'];
        [[0,0],[1,1],[2,3]].forEach(([d,s])=>beeR(x,a+s,aw+d*2,w-s*2,3,BEE_INK));beeR(x,a,0,w,aw,c[1]);beeR(x,a+1,aw,w-2,2,c[1]);beeR(x,a+2,aw+2,w-4,2,c[1]);beeR(x,a+4,aw+4,w-8,1,c[2]);beeR(x,a+3,aw+3,w-6,1,c[2]);
        beeR(x,a,0,w,Math.max(2,this.sat),c[1]);beeR(x,a+2,this.sat+2,2,aw-9-this.sat,c[0]);}});},
  draw(){
    const x=arcX,W=this.W,now=performance.now()/1000,dt=clamp(now-(this.lastT||now),0,.05);this.lastT=now;this.clock+=dt;
    if(this.awake>0)this.heap(Math.max(.008,dt));
    this.bits.forEach(b=>{b.t-=dt;b.vy+=220*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;});this.bits=this.bits.filter(b=>b.t>0);
    const play=arcState==='play',aim=play&&this.ph==='aim';
    if(arcState==='idle')this.cx=this.W/2+Math.sin(this.clock*.7)*this.W*.22;                                                          // before the first coin it wanders about
    x.drawImage(this.back,0,0);
    const mine=plushMine().c,gap=Math.min(18,Math.floor((W-3)/8)),sx=Math.round(W/2-gap*3.5);PLUSH.forEach((p,i)=>{const hop=this.win===p.k&&this.first?Math.round(Math.abs(Math.sin(this.clock*7))*3):0;x.drawImage(clawPlush(p.k,!mine[p.k]),sx+i*gap-9,this.shelf-16-hop);});
    const cx=Math.round(this.cx),cy=Math.round(this.cy),put=p=>x.drawImage(clawPlush(p.k),Math.round(p.x)-9,Math.round(p.y)-16);
    if(aim&&!this.over()){const p=this.under(),y1=p?p.y-15:this.fl-3,hit=p&&Math.abs(p.x-this.cx)<=2;for(let y=cy+22+Math.floor(this.clock*10)%6;y<y1;y+=6)beeR(x,cx,y,1,3,hit?'#ffd23f':'#fffdf7');}   // what the claw will reach
    if(this.fall)put(this.fall);if(this.prize)x.drawImage(clawPlush(this.prize.k),CLAW_HOME-10,Math.round(this.prize.y)-16-Math.round(Math.abs(Math.sin(this.wt*9))*Math.max(0,5-this.wt*4)));
    this.pile.forEach(put);x.drawImage(this.front,0,0);
    /* the rail: its lamps are the clock, one goes out every second */
    const ry=this.rail;beeR(x,0,ry-1,W,8,BEE_INK);beeR(x,0,ry,W,6,'#fffdf7');beeR(x,0,ry+4,W,2,'#d9c4a3');
    for(let i=0;i<CLAW_TIME;i++){const a=Math.round((i+.5)*W/CLAW_TIME)-1,on=play?i<Math.ceil(this.left)&&(this.left>4||!aim||Math.floor(this.clock*6)%2):Math.floor(this.clock*3+i)%3>0;beeR(x,a,ry+1,3,3,on?this.left<=4&&play?'#e8506c':'#f2a03a':'#cfd6da');}
    beeR(x,cx-1,ry+8,3,Math.max(0,cy-ry-6),BEE_INK);beeR(x,cx,ry+8,1,Math.max(0,cy-ry-6),'#cfd6da');x.drawImage(clawCar,cx-9,ry-2);
    this.sway+=(clamp(-this.vx*(play?.05:0),-3,3)-this.sway)*Math.min(1,dt*8);const s=this.ph==='aim'||this.ph==='carry'||this.ph==='back'?Math.round(this.sway):0;          // it lags a little behind
    if(this.held)x.drawImage(clawPlush(this.held.k),cx+s-9,cy+26-16);x.drawImage(clawArt[Math.round(this.open*3)],cx+s-13,cy);
    x.drawImage(this.roof,0,0);
    x.drawImage(clawCoin,6,this.sat+4);const n=String(wallet().n);RAIN.num(n,19+n.length*3.5,this.sat+6,'#fffdf7');
    if(play)this.keys().forEach(b=>{const on=aim&&(this.hold===b.k||b.k==='l'&&(arcKeys.ArrowLeft||arcKeys.a)||b.k==='r'&&(arcKeys.ArrowRight||arcKeys.d))||b.k==='drop'&&!aim;
      x.drawImage(clawKeys[b.k][on?1:0],b.x,b.y);const mx=b.x+b.w/2,my=b.y+11+(on?3:0);
      if(b.k==='drop'){beeR(x,mx-1,my-6,3,6,BEE_INK);for(let i=0;i<6;i++)beeR(x,mx-5+i,my+i,11-i*2,1,BEE_INK);}
      else{const d=b.k==='l'?-1:1;for(let i=0;i<6;i++)beeR(x,mx+d*(3-i)-(d<0?1:0),my-i,1,i*2+1,BEE_INK);}});
    this.bits.forEach(b=>beeR(x,b.x,b.y,b.t>.3?2:1,b.t>.3?2:1,b.c));
  },
};

/* ---------- into the arcade ---------- */
/* out of the game (Sisi, 28 Dec 2026: "Claw machine spiel raus"): no machine in the arcade, not in the games list; code and won plushies stay */
const CLAW_OFF=true;
ARC.claw={n:'Claw Machine',s:'Win a plush'};
ARC_GAMES.claw=CLAW;
if(!CLAW_OFF)GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'claw',n:'Claw Machine',s:'Grab a plush',open:()=>openArcade('claw'),live:()=>arcLiveLabel('claw'),rec:1});
GART.claw=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#3a1f5a');r(0,3,48,2,'#5a5a76');r(22,2,6,3,'#8a8aa8');r(24,5,1,8,'#cfd6da');
  r(22,13,5,2,'#cfd6da');r(21,15,1,3,'#cfd6da');r(27,15,1,3,'#cfd6da');r(0,26,48,4,'#2a1640');r(2,14,11,16,'#0a0816');r(3,15,9,2,'#ff5fa8');
  plushDraw(r,'bunny',22,27);plushDraw(r,'frog',37,27);};

// automated checks
window.__plushGive=k=>plushWin(k);
window.__claw=()=>({open:arcK==='claw',st:arcState,ph:CLAW.ph,cx:Math.round(CLAW.cx||0),w:CLAW.W,left:CLAW.left,win:CLAW.win,coins:wallet().n,mine:plushMine().c,awake:CLAW.awake>0,pile:CLAW.pile.map(p=>[p.k,Math.round(p.x),Math.round(p.y)])});
window.__clawBtn=k=>{const b=CLAW.keys().find(b=>b.k===k),r=arcCv.getBoundingClientRect(),q=r.width/CLAW.W;return [r.left+(b.x+b.w/2)*q,r.top+(b.y+11)*q];};
window.__clawWin=k=>{CLAW.held={k,x:0,y:0};CLAW.slipAt=null;CLAW.ph='up';};   // this one hangs in the claw and won't slip
