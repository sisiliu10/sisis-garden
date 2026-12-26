/* ================= Office Crush: kiss your crush at work while nobody is looking (full screen since 25 Dec 2026, Sisi) =================
   Hold (mouse, finger or space) to lean over and kiss, let go before someone looks. A week at the office, a day is CR_DAY
   seconds and brings something new: Monday only the boss, Tuesday the intern, Wednesday the cat (she never tells, a kiss while
   she passes counts more) and a boss who pretends, Thursday a power cut with the boss's torch, Friday he walks his rounds. Then the next
   week, faster. Three hearts; being seen costs one. Kissing fills the meter on the desk (x1 to x4), full = Love Rush:
   five seconds in which the whole office is in love and nobody minds. Letting go at the very last moment pays extra ("Phew!").
   Your own avatar sits at the shared desk; crush, boss and intern are drawn for this game. The room is drawn once per size. */
const CR_DAY=22,CR_RUSH=5,CR_DARK=8,CR_ZONE=30;
const CR_DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const CR_LOOKS=[
  {skin:'#f7d3b5',hair:'short',hairColor:'#6b4430',top:'#9fc4ef',bottom:'pants',bottomColor:'#7a90c2',acc:'none'},
  {skin:'#cf9670',hair:'pony',hairColor:'#1d1a22',top:'#f2d16b',bottom:'skirt',bottomColor:'#2d2d35',acc:'clip'},
  {skin:'#fde4d0',hair:'bob',hairColor:'#c99b5c',top:'#c9a6e8',bottom:'dress',bottomColor:'#c96f6f',acc:'glasses'},
  {skin:'#a06c48',hair:'short',hairColor:'#1d1a22',top:'#b8e0a8',bottom:'pants',bottomColor:'#d9c4a3',acc:'glasses'},
  {skin:'#eab892',hair:'long',hairColor:'#c27a42',top:'#f4a7b9',bottom:'skirt',bottomColor:'#ffffff',acc:'headband'}].map(cleanLook);
const CR_BOSS=cleanLook({skin:'#eab892',hair:'short',hairColor:'#3b2a22',top:'#2b3550',bottom:'pants',bottomColor:'#2d2d35',acc:'stache'});
const CR_INTERN=cleanLook({skin:'#f7d3b5',hair:'bun',hairColor:'#eba3bb',top:'#ffffff',bottom:'pants',bottomColor:'#7a90c2',acc:'none'});
const crR=(a,b)=>a+arcRnd()*(b-a);

/* ---------- little sounds, made on the spot like the rest of the game ---------- */
function crCtx(){if(document.hidden||!Snd.started())return null;const c=Snd.get();return c&&c.state==='running'?c:null;}
function crTone(f1,f2,dur,vol,type,at){const c=crCtx();if(!c)return;const t=c.currentTime+.01+(at||0),o=c.createOscillator(),g2=c.createGain();o.type=type||'sine';
  o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(vol,t+.006);
  g2.gain.exponentialRampToValueAtTime(.0004,t+dur);o.connect(g2);g2.connect(c.destination);o.start(t);o.stop(t+dur+.02);}
const crSfx={
  smack(hi){crTone(hi?820:660,hi?1500:1250,.07,.05,'sine');crTone(2400,1800,.025,.012,'square');},   // a small "mwah"
  ring(){for(let i=0;i<4;i++)crTone(i%2?1320:1580,i%2?1320:1580,.09,.03,'square',i*.11);},
  caught(){try{Sfx.err(true);}catch(e){crTone(520,150,.55,.07,'square');crTone(260,90,.6,.06,'triangle',.05);}},
  tick(){crTone(1900,1700,.02,.01,'square');},
};

/* ---------- the office: furniture, each piece drawn once with its ink outline ---------- */
const CR_HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
const crArt={
  desk:w=>beeArt(w+2,23,x=>{beeR(x,1,1,w,4,'#c99b5c');beeR(x,1,1,w,1,'#f2d16b');beeR(x,3,5,w-4,17,'#8a5a36');beeR(x,3,5,w-4,2,'#6b4430');beeR(x,3,19,w-4,1,'#6b4430');}),
  chair:beeArt(20,20,x=>{beeR(x,3,1,14,1,'#7a90c2');beeR(x,1,2,18,17,'#7a90c2');beeR(x,2,2,16,2,'#8fa0d6');beeR(x,1,15,18,4,'#2f7590');}),
  bigChair:beeArt(24,29,x=>{beeR(x,4,1,16,1,'#8a5a36');beeR(x,2,2,20,26,'#8a5a36');beeR(x,1,5,22,20,'#8a5a36');beeR(x,4,2,15,2,'#cf7652');beeR(x,2,20,20,8,'#6b4430');[[7,8],[16,8],[7,15],[16,15]].forEach(([a,b])=>beeR(x,a,b,1,1,'#5a3420'));}),
  laptop:beeArt(18,11,x=>{beeR(x,2,1,14,8,'#cfd6da');beeR(x,2,1,14,1,'#ffffff');beeR(x,1,8,16,2,'#9f9ca2');}),
  screen:beeArt(18,17,x=>{beeR(x,1,1,16,11,'#cfd6da');beeR(x,2,1,14,1,'#ffffff');beeR(x,1,10,16,2,'#9f9ca2');beeR(x,7,12,4,3,'#9f9ca2');beeR(x,5,14,8,2,'#cfd6da');}),
  mug:beeArt(9,8,x=>{beeR(x,1,1,5,6,'#ffffff');beeR(x,1,5,5,2,'#cfd6da');beeR(x,1,1,5,1,'#8a5a36');beeR(x,6,2,2,1,'#ffffff');beeR(x,7,3,1,1,'#ffffff');beeR(x,6,4,2,1,'#ffffff');}),
  plant:beeArt(24,36,x=>{beeR(x,5,24,14,11,'#cf7652');beeR(x,4,23,16,3,'#f2a03a');beeR(x,14,26,5,9,'#d9483b');
    [[12,6,5],[6,11,4.4],[18,11,4.4],[11,15,5.4],[5,18,3.4],[18,18,3.6]].forEach(q=>beeDisc(x,q[0],q[1],q[2],'#3c8a3a'));[[11,5,3.6],[5,10,3],[17,10,3],[10,14,3.6],[17,17,2.2]].forEach(q=>beeDisc(x,q[0],q[1],q[2],'#5c9a3c'));[[10,3,1.4],[4,8,1.4],[16,8,1.4],[9,12,1.4]].forEach(q=>beeDisc(x,q[0],q[1],q[2],'#8fd17c'));}),
  cooler:beeArt(16,40,x=>{beeR(x,3,1,10,13,'#7fb2e8');beeR(x,2,3,12,9,'#7fb2e8');beeR(x,4,3,2,8,'#eef3f2');beeR(x,11,3,3,9,'#6fa6e3');beeR(x,1,14,14,25,'#eef3f2');beeR(x,1,14,14,2,'#ffffff');beeR(x,11,16,4,23,'#cfd6da');beeR(x,3,19,7,7,'#9f9ca2');beeR(x,4,19,2,2,'#e8506c');beeR(x,7,19,2,2,'#6fa6e3');}),
  cabinet:beeArt(24,34,x=>{beeR(x,1,1,22,32,'#8fa0d6');beeR(x,1,1,22,2,'#9fc4ef');beeR(x,20,3,3,30,'#7a90c2');[[4],[14],[24]].forEach(([y])=>{beeR(x,3,y,16,8,'#9fc4ef');beeR(x,3,y+7,16,1,'#7a90c2');beeR(x,8,y+3,6,2,'#2a2430');});}),
  printer:beeArt(28,32,x=>{beeR(x,7,1,14,5,'#ffffff');beeR(x,3,6,22,11,'#cfd6da');beeR(x,3,6,22,2,'#eef3f2');beeR(x,5,12,18,3,'#2a2430');beeR(x,20,9,3,2,'#8fd17c');beeR(x,1,17,26,14,'#c99b5c');beeR(x,1,17,26,1,'#f2d16b');beeR(x,3,20,22,9,'#bc966c');beeR(x,12,23,4,1,'#5a3420');}),
  board:beeArt(50,32,x=>{beeR(x,1,1,48,30,'#9f9ca2');beeR(x,3,3,44,25,'#ffffff');beeR(x,3,28,44,1,'#cfd6da');
    [[6,23],[12,19],[18,21],[24,14],[30,16],[36,8]].forEach(([a,b],i,l)=>{if(i)for(let k=0;k<=6;k++)beeR(x,l[i-1][0]+k,l[i-1][1]+(b-l[i-1][1])*k/6,2,2,'#4b9bd6');});CR_HEART.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')beeR(x,8+i,6+j,1,1,'#e8506c');}));}),
  bin:beeArt(14,16,x=>{beeR(x,1,4,12,2,'#9f9ca2');beeR(x,2,6,10,9,'#cfd6da');beeR(x,9,6,3,9,'#9f9ca2');beeR(x,3,1,5,3,'#ffffff');beeR(x,7,2,4,2,'#eef3f2');}),
  boxes:beeArt(18,26,x=>{beeR(x,1,13,16,12,'#dfa868');beeR(x,1,13,16,2,'#f2d16b');beeR(x,7,13,4,5,'#f6ead2');beeR(x,3,1,13,12,'#c99b5c');beeR(x,3,1,13,2,'#dfa868');beeR(x,8,1,3,5,'#f6ead2');}),
  /* the office cat, walking left */
  cat:[0,1].map(f=>beeArt(30,21,x=>{const C='#f2a03a',D='#cf7652';beeR(x,8,9,15,6,C);beeR(x,9,8,13,1,C);beeR(x,9,14,13,1,D);[12,16,20].forEach(a=>beeR(x,a,8,1,4,D));
    beeR(x,2,5,9,8,C);beeR(x,2,3,2,2,C);beeR(x,9,3,2,2,C);beeR(x,2,10,4,3,'#fffdf7');beeR(x,3,7,1,2,BEE_INK);beeR(x,7,7,1,2,BEE_INK);beeR(x,3,10,1,1,'#e8506c');
    (f?[[9,3],[13,4],[18,4],[21,3]]:[[8,4],[12,3],[17,3],[22,4]]).forEach(([a,h])=>{beeR(x,a,15,2,h,C);beeR(x,a,14+h,2,1,'#fffdf7');});beeR(x,23,8,2,3,C);beeR(x,24,3+f,2,6,C);beeR(x,25,1+f,2,3,D);})),
};
const crDesks={};function crDesk(w){return crDesks[w]||(crDesks[w]=crArt.desk(w));}
/* tiny letters for the calendar */
const CR_ABC={M:'101111111101101',O:'111101101101111',N:'110101101101101',T:'111010010010010',U:'101101101101111',E:'111100110100111',W:'101101111111101',D:'110101101101110',H:'101101111101101',F:'111100110100100',R:'110101110101101',I:'111010010010111'};
function crWord(x,s,a,b,c){[...s].forEach((ch,n)=>{const m=CR_ABC[ch];for(let i=0;i<15;i++)if(m[i]==='1')beeR(x,a+n*4+i%3,b+Math.floor(i/3),1,1,c);});}

/* words over the game (Tuesday, Phew!): page text in the game's letters, so they stay sharp */
const crSayEl=document.createElement('div');crSayEl.className='crsay';crSayEl.setAttribute('aria-live','polite');arcM.querySelector('.arcp').appendChild(crSayEl);

/* ---------- the game ---------- */
const CRUSH={
  full:true,ownHud:true,quiet:true,minW:126,minH:140,W:130,H:282,sat:0,hud(){},
  /* where things stand: upright the boss sits above you, on a wide screen beside you */
  size(W,H,sat){
    this.W=W;this.H=H;this.sat=sat;const up=this.tall=H>W*1.1;
    this.fl=up?Math.round(sat+(H-sat)*.38):Math.round(H*.43);this.by=this.fl+17;this.bx=Math.round(up?W*.36:W*.23);
    this.cx=Math.round(up?W*.5:W*.64);this.cy=up?Math.round(H*.8):H-24;this.ay=up?Math.round((this.by+12+this.cy-24)/2)+11:this.cy-27;
    this.room=beeStrip(W,H,x=>this.paint(x));this.dim=beeCv(W,H);
  },
  paint(x){
    const {W,H,fl,tall:up,bx,by,cx,cy,sat}=this;
    beeR(x,0,0,W,fl,'#f6ead2');beeR(x,0,fl-17,W,17,'#a8e0da');beeR(x,0,fl-18,W,1,'#ffffff');beeR(x,0,fl-3,W,2,'#ffffff');beeR(x,0,fl-1,W,1,BEE_INK);
    for(let a=(W%22)/2|0;a<W;a+=22)beeR(x,a,fl-17,1,14,'#9fc4ef');
    beeR(x,0,fl,W,H-fl,'#dfa868');for(let y=fl+9,k=0;y<H;y+=10,k++){beeR(x,0,y,W,1,'#c99b5c');for(let a=(k*37)%58;a<W;a+=58)beeR(x,a,y-9,1,9,'#c99b5c');}beeR(x,0,fl,W,2,'#c99b5c');
    const rug=(mx,my,w,h,A,B)=>{const q=(a,c)=>{for(let y=-h+a;y<=h-a;y++){const n=Math.round((w-a)*Math.sqrt(1-(y/(h-a+.6))**2));beeR(x,mx-n,my+y,n*2+1,1,c);}};q(0,BEE_INK);q(1,B);q(4,A);q(7,B);q(8,A);};
    rug(cx,cy+7,up?60:58,up?25:15,'#f4a7b9','#ffffff');rug(bx,by+7,up?41:44,13,'#c9a6e8','#ffffff');
    const put=(c,a,b)=>x.drawImage(c,Math.round(a),Math.round(b-c.height));
    if(up){put(crArt.cooler,W-19,by+14);put(crArt.plant,W-46,by+3);
      if(H-cy>40){put(crArt.printer,3,H-5);put(crArt.plant,W-27,H-4);}
      const wide=this.ay-by;if(wide>34){put(crArt.cabinet,2,this.ay-4);}}
    else{const m=Math.round((bx+cx)/2);put(crArt.cooler,m-14,fl+9);put(crArt.plant,m+6,fl+9);put(crArt.board,cx+4,fl-15);put(crArt.cabinet,W-27,fl+9);if(W>290){put(crArt.printer,4,H-8);put(crArt.bin,W-20,H-8);}}
  },
  reset(){
    arcSeed=(Date.now()%9999)+1;
    Object.assign(this,{t:0,day:0,week:0,dt:0,lives:3,lean:0,love:0,rush:0,kt:0,held:0,kisses:0,hearts:[],pops:[],bits:[],needUp:true,hit:0,seen:'',walk:null,nextWalk:4,dark:0,hadDark:false,clean:true,shake:0,phewT:0,over:false,crowd:0,grace:0});
    this.boss={st:'watch',tt:1.6,glance:false};this.peek=2;this.peekT=0;this.heartT=0;this.sayT=0;this.hint='';
    this.crush=CR_LOOKS[Math.floor(arcRnd()*CR_LOOKS.length)];this.say('');
    if(arcState==='idle'){const b=arcBest('crush');arcMsg.textContent=b?'Best '+b:'';arcGo.textContent='Kiss';}
  },
  begin(){this.say('Monday',1.4);},
  say(s,t,k){crSayEl.textContent=s;crSayEl.className='crsay'+(k?' '+k:'');if(s){void crSayEl.offsetWidth;crSayEl.classList.add('in');}this.sayT=t||0;const y=this.tall?this.ay-41:this.fl-9,z=arcCv.getBoundingClientRect().height/this.H;crSayEl.style.top=Math.round(y*z)+'px';crSayEl.style.left=Math.round((this.cx*2-this.W)*z)+'px';},
  fast(){return 1+.2*this.week+.05*this.day;},
  level(){return 1+Math.min(3,Math.floor(this.love/25));},
  puff(x,y,C,n){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+arcRnd();this.bits.push({x,y,vx:Math.cos(a)*(22+arcRnd()*30),vy:Math.sin(a)*(20+arcRnd()*24)-20,t:.5+arcRnd()*.4,c:C[i%C.length]});}},
  /* who can see you right now: '' nobody. Someone in love sees nothing. */
  torch(){const T=CR_DARK/2,k=.5-.5*Math.cos((CR_DARK-this.dark)/T*Math.PI*2);return {x:this.bx+(this.cx+10-this.bx)*k,y:this.by-8+(this.cy-10-this.by+8)*k,k};},
  eyes(){
    if(this.rush>0||this.grace>0)return '';
    if(this.dark>0)return Math.abs(this.torch().k-.93)<.14?'boss':'';
    if(this.boss.st==='watch'||this.boss.st==='ring')return 'boss';
    const I=this.walk;return I&&(I.k==='intern'||I.k==='boss')&&Math.abs(I.x-this.cx)<CR_ZONE?I.k:'';},
  /* about to be seen: the moment that makes a "Phew!" */
  close(){if(this.rush>0)return false;if(this.dark>0){const q=this.torch(),up=((CR_DARK-this.dark)%(CR_DARK/2))<CR_DARK/4;return up&&q.k>.45;}
    if(this.boss.st==='turn'&&this.boss.tt<.42)return true;const I=this.walk;return !!I&&(I.k==='intern'||I.k==='boss')&&(this.cx-I.x)*I.d>0&&Math.abs(I.x-this.cx)<CR_ZONE+15;},
  // the boss: watch, the phone rings, he turns away and talks (your chance), his chair turns back (the warning), he watches.
  bossStep(dt){
    const B=this.boss,d=this.day+this.week*5,f=this.fast();if(B.st==='out')return;B.tt-=dt;if(B.tt>0)return;
    const go=(st,tt)=>{B.st=st;B.tt=tt;};
    if(B.st==='watch'){if(B.glance){B.glance=false;go('away',.25);B.after=crR(1.2,2.2);}else{go('ring',.6);crSfx.ring();}}
    else if(B.st==='ring'){go('away',.25);B.after=crR(2.8,5)/f;}
    else if(B.st==='away'){if(d>=4&&!this.walk&&!B.glance&&arcRnd()<.45){B.st='out';this.walk={k:'boss',x:this.bx<this.cx-20?-14:this.W+14,d:this.bx<this.cx-20?1:-1};}else go('phone',B.after||3);}
    else if(B.st==='phone'){
      if(d>=2&&arcRnd()<.22+.03*d){go('fake',.45);try{Sfx.chair();}catch(e){}}
      else{go('turn',Math.max(.5,.95-.06*d));try{Sfx.chair();}catch(e){}B.glance=d>=2&&arcRnd()<.3;}}
    else if(B.st==='fake')go('phone',crR(1,2.2));
    else if(B.st==='turn')go('watch',B.glance?.8:crR(1.2,2));
  },
  walkStep(dt){
    const I=this.walk,d=this.day+this.week*5;
    if(!I){if(d<1||this.dark>0)return;this.nextWalk-=dt;if(this.nextWalk>0)return;
      const L=d===1?['intern']:d===2?['cat','intern','cat']:['intern','cat','boxes','intern'],k=L[Math.floor(arcRnd()*L.length)],right=arcRnd()<.5;this.walk={k,x:right?this.W+16:-16,d:right?-1:1};this.nextWalk=crR(3,6)/this.fast();return;}
    const v=(I.k==='cat'?30:I.k==='boxes'?22:27)*Math.min(1.5,this.fast()),x0=I.x;I.x+=v*I.d*dt;
    if(I.k!=='cat'&&Math.floor(I.x/8)!==Math.floor(x0/8))crSfx.tick();
    if(I.x<-18||I.x>this.W+18){this.walk=null;if(I.k==='boss'){this.boss.st='turn';this.boss.tt=.7;}}
  },
  nextDay(){
    if(this.clean&&this.kisses){arcPoints(10);this.pops.push({x:this.cx,y:this.cy-44,t:0,s:'+10'});}
    this.dt=0;this.clean=true;this.hadDark=false;this.day++;this.walk=null;this.nextWalk=crR(2.5,4);this.boss={st:'watch',tt:1.5,glance:false};this.needUp=true;this.grace=.7;   // a new morning never catches a kiss from the evening before
    if(this.day>4){this.day=0;this.week++;this.lives=Math.min(3,this.lives+1);for(let i=0;i<4;i++)this.puff(this.W*(.2+.2*i),this.sat+50,['#ffd23f','#ff5fa8','#7fb2e8','#8fd17c'],14);this.say('Week '+(this.week+1),1.8);}
    else this.say(CR_DAYS[this.day],1.4);
    try{Sfx.yay();}catch(e){}
  },
  caught(who){
    this.hit=1.15;this.seen=who;this.lives--;this.clean=false;this.love=0;this.shake=.35;this.needUp=true;this.puff(this.cx,this.cy-18,['#e8506c','#f4a7b9','#ffffff'],12);crSfx.caught();buzz('double');
    this.say(this.lives?'Caught!':who==='intern'?'The intern saw you!':'The boss saw you!',1.1,'bad');
  },
  step(dt){
    this.t+=dt;this.grace=Math.max(0,this.grace-dt);this.shake=Math.max(0,this.shake-dt);
    if(this.sayT>0&&(this.sayT-=dt)<=0)this.say('');
    this.hearts.forEach(h=>{h.t+=dt;h.y-=(h.v||16)*dt;});this.hearts=this.hearts.filter(h=>h.t<1.2);
    this.pops.forEach(h=>{h.t+=dt;h.y-=14*dt;});this.pops=this.pops.filter(h=>h.t<.8);
    this.bits.forEach(b=>{b.t-=dt;b.vy+=90*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;});this.bits=this.bits.filter(b=>b.t>0);
    if(this.hit>0){this.hit-=dt;if(this.hit>0)return true;if(!this.lives)return false;this.lean=0;if(this.boss.st!=='out'){this.boss={st:'watch',tt:.5,glance:false};}if(this.walk&&this.walk.k!=='boss')this.walk=null;}
    if(!arcHold)this.needUp=false;
    const hold=arcHold&&!this.needUp,was=this.held;
    if((this.dt+=dt)>=CR_DAY&&!this.rush&&!this.dark){this.nextDay();return true;}
    if(this.rush>0){this.rush=Math.max(0,this.rush-dt);this.crowd-=dt;if(this.crowd<=0){this.crowd=.12;this.hearts.push({x:arcRnd()*this.W,y:this.H,t:0,v:this.H*.7,big:1});}
      if(!this.rush){this.love=0;this.boss={st:'phone',tt:1.5,glance:false};this.walk=null;this.nextWalk=3;}}
    else if(this.dark>0){this.dark=Math.max(0,this.dark-dt);if(!this.dark){this.boss={st:'watch',tt:.9,glance:false};this.say('');crTone(300,900,.12,.03,'square');}}
    else{this.bossStep(dt);this.walkStep(dt);
      if(this.day+this.week*5>=3&&!this.hadDark&&this.dt>8&&!this.walk&&this.boss.st==='phone'){this.hadDark=true;this.dark=CR_DARK;this.say('Power cut!',1.2);crTone(700,60,.4,.05,'sawtooth');}}
    // you hold, they lean in; you let go, they snap back to work
    this.lean=clamp(this.lean+(hold?6:-9)*dt,0,1);const kiss=this.lean>=.95;
    if(kiss){
      if(!this.held)buzzBeat('heart');this.held+=dt;this.kt+=dt;this.heartT-=dt;if(!this.rush)this.love=Math.min(100,this.love+15*dt);
      if(this.heartT<=0){this.heartT=.22;this.hearts.push({x:this.cx+crR(-7,7),y:this.cy-26,t:0});}
      if(this.kt>=.3){this.kt-=.3;const cat=this.walk&&this.walk.k==='cat'&&Math.abs(this.walk.x-this.cx)<CR_ZONE,n=(this.rush?5:this.level())*(cat?2:1);this.kisses++;arcPoints(n);this.pops.push({x:this.cx+crR(-12,12),y:this.cy-34,t:0,s:'+'+n});crSfx.smack(this.smackHi=!this.smackHi);}
      if(this.love>=100&&!this.rush){this.rush=CR_RUSH;this.dark=0;this.shake=.2;this.puff(this.cx,this.cy-20,['#ff5fa8','#ffd23f','#ffffff','#f4a7b9'],26);this.say('Love Rush!',1.6,'love');buzz('win');[523,659,784,1047].forEach((q,i)=>crTone(q,q*1.01,.16,.05,'square',i*.08));}
    }else{
      if(was>.25&&!hold){if(this.close()&&this.t-this.phewT>1){this.phewT=this.t;arcPoints(5);this.pops.push({x:this.cx,y:this.cy-40,t:0,s:'+5'});this.say('Phew!',.8,'love');crTone(900,1400,.1,.04,'triangle');}this.held=0;}
      if(!hold){this.held=0;this.kt=0;}if(!this.rush)this.love=Math.max(0,this.love-4*dt);}
    // the first kisses: a word at the right moment, never again after that
    if(!this.day&&!this.week&&this.kisses<8&&this.sayT<=0){const safe=!this.eyes()&&this.boss.st==='phone',w=safe&&!hold?'Hold to kiss!':hold&&this.boss.st==='turn'?'Let go!':'';if(w!==this.hint){this.hint=w;this.say(w,0,w==='Let go!'?'bad':'');}}
    else if(this.hint){this.hint='';if(this.sayT<=0)this.say('');}
    if(!hold&&!this.lean){this.peek-=dt;if(this.peek<=0){this.peekT=.8;this.peek=crR(3,6);}}this.peekT=Math.max(0,this.peekT-dt);
    const who=this.lean>.35&&this.eyes();if(who)this.caught(who);
    return true;
  },

  /* ---------- drawing ---------- */
  wall(x){
    const {W,fl,tall:up,bx,sat}=this,p=clamp(this.dt/CR_DAY,0,1),w=up?62:60,h=up?Math.min(44,fl-sat-62):26,X=Math.round(bx-w/2),Y=fl-24-h,late=p>.8?2:p>.55?1:0;
    // the big window behind the boss: morning, late afternoon, evening
    beeR(x,X-3,Y-3,w+6,h+6,BEE_INK);beeR(x,X-2,Y-2,w+4,h+4,'#ffffff');beeR(x,X,Y,w,h,['#9fc4ef','#f6ead2','#f4a7b9'][late]);
    const sy=Y+5+Math.round(p*h*.55);beeDisc(x,X+w-13,sy,4,late>1?'#f2a03a':'#ffd23f');
    if(!late){const a=X+3+(this.t*2)%(w-22);beeR(x,a,Y+8,13,3,'#ffffff');beeR(x,a+3,Y+6,7,2,'#ffffff');}
    [[0,9,17],[9,12,25],[21,8,13],[29,13,21],[42,9,28],[51,11,16],[62,8,22]].forEach(([a,b,c])=>{if(a>=w)return;b=Math.min(b,w-a);c=Math.min(c,h-8);beeR(x,X+a,Y+h-c,b,c,['#7fb2e8','#c9a6e8','#7a90c2'][late]);for(let j=Y+h-c+3;j<Y+h-2;j+=5)for(let i=2;i<b-2;i+=4)beeR(x,X+a+i,j,2,2,late?'#ffd23f':'#9fc4ef');});
    beeR(x,X+(w>>1)-1,Y,2,h,'#ffffff');beeR(x,X-4,Y+h+2,w+8,3,'#ffffff');beeR(x,X-4,Y+h+5,w+8,1,BEE_INK);
    // the clock from nine to five, the calendar under it (beside it on a wide screen)
    if(arcState==='idle')return;   // the name of the game stands there
    const cx=up?W-22:Math.min((W>>1)-20,this.cx-50),cy=up?Y+9:fl-46,m=p*480,A=((9+m/60)%12)/12*Math.PI*2-Math.PI/2,B=(m%60)/60*Math.PI*2-Math.PI/2;
    const tiny=up&&h<35;   // a short phone has room for the calendar only
    if(!tiny){beeDisc(x,cx,cy,10,BEE_INK);beeDisc(x,cx,cy,9,'#ffffff');[[0,-7],[7,0],[0,7],[-7,0]].forEach(([a,b])=>beeR(x,cx+a,cy+b,1,1,'#9f9ca2'));
    for(let k=1;k<=4;k++)beeR(x,cx+Math.cos(A)*k,cy+Math.sin(A)*k,1,1,BEE_INK);for(let k=1;k<=6;k++)beeR(x,cx+Math.cos(B)*k,cy+Math.sin(B)*k,1,1,'#e8506c');}
    const kx=up?cx-9:(W>>1)+15,ky=tiny?Y+1:up?cy+15:cy-9;beeR(x,kx-1,ky-1,20,18,BEE_INK);beeR(x,kx,ky,18,16,'#ffffff');beeR(x,kx,ky,18,5,'#e8506c');beeR(x,kx+4,ky-2,2,4,BEE_INK);beeR(x,kx+12,ky-2,2,4,BEE_INK);crWord(x,CR_DAYS[this.day].slice(0,3).toUpperCase(),kx+4,ky+8,BEE_INK);
  },
  bang(x,a,b){a-=6;b-=3;beeR(x,a+1,b-1,11,16,BEE_INK);beeR(x,a,b,13,14,BEE_INK);beeR(x,a+1,b,11,14,'#ffffff');beeR(x,a+5,b+14,3,2,BEE_INK);beeR(x,a+5,b+2,3,6,'#e8506c');beeR(x,a+5,b+10,3,2,'#e8506c');},
  bossDraw(x,now){
    const B=this.boss,{bx,by}=this,mad=this.hit>0&&this.seen==='boss'&&!this.walkBoss(),out=B.st==='out',love=this.rush>0,sx=mad?Math.round(Math.sin(now*40)):0,t=this.t;
    x.drawImage(crArt.bigChair,bx-12,by-23);
    if(!out){
      if(this.dark>0)drawAvatar(x,bx,by,CR_BOSS,{shadow:false,t});
      else if(love)drawAvatar(x,bx,by-Math.round(Math.abs(Math.sin(now*7))*3),CR_BOSS,{shadow:false,cheer:true,t});
      else if(B.st==='phone')drawAvatar(x,bx,by,CR_BOSS,{back:true,shadow:false,t});
      else if(B.st==='turn'||B.st==='fake')drawAvatar(x,bx,by,CR_BOSS,{side:true,dir:1,shadow:false,t});
      else if(B.st==='away')drawAvatar(x,bx,by,CR_BOSS,{side:true,dir:-1,shadow:false,t});
      else drawAvatar(x,bx+sx,by,CR_BOSS,{shadow:false,blink:!mad&&(now%3.4)<.12,t});}
    const w=this.tall?66:72,X=bx-(w>>1)-1,Y=by-10;x.drawImage(crDesk(w),X,Y);x.drawImage(crArt.screen,X+3,Y-13);x.drawImage(crArt.mug,X+w-11,Y-5);
    beeR(x,bx-10,Y+9,20,8,BEE_INK);beeR(x,bx-9,Y+10,18,6,'#ffd23f');[[0,'111101110101111'],[4,'111101101101111'],[8,'111100111001111'],[12,'111100111001111']].forEach(([a,m])=>{for(let i=0;i<15;i++)if(m[i]==='1')beeR(x,bx-7+a+i%3,Y+10+Math.floor(i/3)+(0),1,1,BEE_INK);});
    // the phone hops while it rings; while he talks, a bubble full of scribbles
    const ring=B.st==='ring',px=X+w-26+(ring?Math.round(Math.sin(now*60)):0),py=Y-4-(ring&&Math.floor(now*10)%2?2:0);
    beeR(x,px-1,py,12,5,BEE_INK);beeR(x,px,py+1,10,3,'#d9483b');if(B.st!=='phone'){beeR(x,px-1,py-3,12,4,BEE_INK);beeR(x,px,py-2,10,2,'#e8506c');beeR(x,px,py-1,2,2,'#e8506c');beeR(x,px+8,py-1,2,2,'#e8506c');}
    if(ring)[[-5,-6],[14,-6]].forEach(([a,b])=>{beeR(x,px+a,py+b,2,2,'#e8506c');beeR(x,px+a+(a<0?-2:2),py+b-3,2,2,'#e8506c');});
    if(!this.dark&&!love&&(B.st==='phone'||B.st==='fake')){const u=bx+10,v=by-41,k=Math.floor(now*4);beeR(x,u+1,v-1,24,15,BEE_INK);beeR(x,u,v,26,13,BEE_INK);beeR(x,u+1,v,24,13,'#ffffff');beeR(x,u+3,v+13,4,3,BEE_INK);beeR(x,u+4,v+12,2,3,'#ffffff');for(let i=0;i<3;i++)beeR(x,u+5+i*6,v+5+((k+i)%3?0:-2),3,3,'#7a90c2');}
    if(mad)this.bang(x,bx,by-39);
    if(love)[-1,1].forEach(s=>crHeart(bx-3+s*13,by-33+Math.round(Math.sin(now*6+s)*2),'#ff5fa8',BEE_INK));
  },
  walkBoss(){return !!(this.walk&&this.walk.k==='boss');},
  walkDraw(x,now){
    const I=this.walk;if(!I)return;const a=Math.round(I.x),y=this.ay,fr=[1,0,2,0][Math.floor(Math.abs(I.x)/4)%4],see=this.hit>0&&(this.seen===I.k),love=this.rush>0;
    if(I.k==='cat'){const c=crArt.cat[Math.floor(Math.abs(I.x)/5)%2];beeR(x,a-10,y,20,2,'#c99b5c');if(I.d<0)x.drawImage(c,a-15,y-20);else{x.save();x.translate(a+15,y-20);x.scale(-1,1);x.drawImage(c,0,0);x.restore();}
      if(Math.abs(I.x-this.cx)<CR_ZONE)crHeart(a-3,y-31+Math.round(Math.sin(now*6)),'#ff5fa8',BEE_INK);return;}
    drawAvatar(x,a,y,I.k==='boss'?CR_BOSS:CR_INTERN,see?{t:this.t}:{side:true,hold:true,dir:I.d,frame:fr,t:this.t});
    if(I.k==='boxes')x.drawImage(crArt.boxes,a+(I.d>0?1:-19),y-29);else if(!see)x.drawImage(crArt.mug,a+(I.d>0?5:-14),y-13);
    if(see)this.bang(x,a,y-39);else if(love)crHeart(a-3,y-36,'#ff5fa8',BEE_INK);
  },
  pair(x,now){
    const cx=this.cx,cy=this.cy-5,L=this.lean,sh=Math.round(L*9),kiss=L>=.95,hitN=this.hit>0,me_=me().look,cr=this.crush,t=this.t,typ=i=>!L&&!hitN&&arcState==='play'&&this.eyes()&&Math.floor(now*9+i)%2?1:0;
    x.drawImage(crArt.chair,cx-24,cy-22);x.drawImage(crArt.chair,cx+4,cy-22);
    const a=cx-14+sh,b=cx+14-sh,bob=kiss?Math.round(Math.abs(Math.sin(now*6))):0;
    if(L<.45||hitN){drawAvatar(x,hitN?cx-14:a,cy+typ(0),me_,{shadow:false,blink:!hitN&&(now%4.1)<.12,t});
      if(this.peekT>0&&!hitN)drawAvatar(x,cx+14,cy,cr,{side:true,dir:-1,shadow:false,happy:true,t});else drawAvatar(x,hitN?cx+14:b,cy+typ(1),cr,{shadow:false,blink:!hitN&&((now+1.7)%3.7)<.12,t});}
    else{drawAvatar(x,a,cy-bob,me_,{side:true,dir:1,shadow:false,blink:kiss,kiss,t});drawAvatar(x,b,cy-bob,cr,{side:true,dir:-1,shadow:false,blink:kiss,kiss,t});}
    if(hitN)[-14,14].forEach(d=>{beeR(x,cx+d+(d<0?-11:9),cy-24,2,3,'#7fb2e8');beeR(x,cx+d+(d<0?-13:11),cy-19,2,3,'#7fb2e8');});   // drops of sweat
    if(this.peekT>0&&L<.45&&!hitN)crHeart(cx+4,cy-34-Math.round((.8-this.peekT)*6),'#f4a7b9',BEE_INK);
    // the shared desk; its front is the love meter
    const w=88,X=cx-45,Y=cy-5;x.drawImage(crDesk(w),X,Y);x.drawImage(crArt.laptop,cx-25,Y-8);x.drawImage(crArt.laptop,cx+7,Y-8);beeR(x,cx-17,Y-5,2,2,'#e8506c');beeR(x,cx+15,Y-5,2,2,'#ffd23f');x.drawImage(crArt.mug,cx-4,Y-6);
    const full=this.rush>0,n=full?this.rush/CR_RUSH:this.love/100,mw=66,mx=cx-28,my=Y+9;
    beeR(x,mx-1,my,mw+2,7,BEE_INK);beeR(x,mx,my-1,mw,9,BEE_INK);beeR(x,mx,my,mw,7,'#5a3420');const f=Math.round(mw*n);if(f>0){beeR(x,mx,my,f,7,full&&Math.floor(now*8)%2?'#ffd23f':'#ff5fa8');beeR(x,mx,my+1,f,2,full?'#ffffff':'#f4a7b9');}
    if(!full)[1,2,3].forEach(i=>beeR(x,mx+Math.round(mw*i/4),my,1,7,BEE_INK));
    const beat=kiss||full?Math.floor(now*5)%2:0;crHeart(mx-10,my-2-beat,'#ff5fa8',BEE_INK,true,2);
  },
  /* the power cut: the room in night blue, only the boss's torch cuts a hole into it */
  night(x){const q=this.torch(),X=Math.round(q.x),Y=Math.round(q.y),r=19,D=this.dim,d=D.getContext('2d');d.globalCompositeOperation='source-over';d.clearRect(0,0,this.W,this.H);d.fillStyle='rgba(23,19,46,.7)';d.fillRect(0,0,this.W,this.H);
    d.globalCompositeOperation='destination-out';beeDisc(d,X,Y,r,'rgba(0,0,0,.5)');beeDisc(d,X,Y,r-4,'#000000');x.drawImage(D,0,0);},
  draw(){
    const x=arcX,now=performance.now()/1000,{W,H,cx,cy}=this;
    x.save();if(this.shake>0)x.translate(Math.round(Math.sin(this.shake*70)*2),0);
    x.drawImage(this.room,0,0);this.wall(x);this.bossDraw(x,now);
    if(arcState==='idle'){this.lean=1;if(Math.random()<.05)this.hearts.push({x:cx+Math.random()*14-7,y:cy-26,t:0});this.hearts.forEach(h=>{h.t+=.016;h.y-=.26;});this.hearts=this.hearts.filter(h=>h.t<1.2);}
    this.walkDraw(x,now);this.pair(x,now);
    if(this.dark>0)this.night(x);
    this.hearts.forEach(h=>{const k=h.big&&h.t<.9?2:1;if(h.t<1)crHeart(Math.round(h.x+Math.sin(h.t*5+h.x)*3),Math.round(h.y),h.t>.7?'#f4a7b9':'#ff5fa8',BEE_INK,true,k);else crMini(Math.round(h.x),Math.round(h.y),'#f4a7b9');});
    this.bits.forEach(b=>beeR(x,b.x,b.y,b.t>.25?2:1,b.t>.25?2:1,b.c));
    this.pops.forEach(h=>crPlus(h.s,h.x,h.y));
    if(arcState==='play')for(let i=0;i<3;i++)crHeart(6+i*(this.tall?17:11),this.sat+(this.tall?6:4),i<this.lives?'#e8506c':'#cfd6da',BEE_INK,i<this.lives,this.tall?2:1);
    x.restore();
  },
};
/* "+5" in the gold digits */
function crPlus(s,x,y){const n=s.slice(1),w=n.length*6-1,r=Math.round(x+w/2+3);x=r-w-6;y=Math.round(y);crPix([[x,y+3],[x+1,y+3],[x+2,y+3],[x+3,y+3],[x+4,y+3],[x+2,y+1],[x+2,y+2],[x+2,y+4],[x+2,y+5]],1,'#2a2430');[[0,3],[1,3],[2,3],[3,3],[4,3],[2,1],[2,2],[2,4],[2,5]].forEach(([a,b])=>AR(x+a,y+b,1,1,'#ffd23f'));crGold(n,r+1,y);}
/* ---------- pixel lettering for the score bar (k = size of one letter pixel, the rim stays one pixel) ---------- */
function crPix(px,k,o,shadow){px.forEach(([a,b])=>{AR(a-1,b,k+2,k,o);AR(a,b-1,k,k+2,o);if(shadow)AR(a+1,b+1,k,k,o);});}
function crHeart(x,y,c,o,shine,k){k=k||1;const px=[];
  CR_HEART.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')px.push([x+i*k,y+j*k,i,j]);}));
  crPix(px,k,o);px.forEach(([a,b,i,j])=>AR(a,b,k,k,shine&&(i+j<3&&i>0&&j>0)?'#ffd6ec':c));}
function crMini(x,y,c){[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>AR(x+a,y+b,1,1,c));}
// gold numbers with a dark red rim and a small shadow (5x7 digits)
const CR_DIG=['01110100011001110101110011000101110','00100011000010000100001000010001110','01110100010000100010001000100011111','11110000010000101110000010000111110',
  '00010001100101010010111110001000010','11111100001111000001000011000101110','00110010001000011110100011000101110','11111000010001000100010000100001000','01110100011000101110100011000101110','01110100011000101111000010001001100'];
const CR_GOLD=['#fff0a6','#ffe066','#ffd034','#f5b81f','#eea21a','#e08a14','#c96f10'];
function crGold(s,right,y,k){k=k||1;const step=6*k,x0=right-(s.length*step-k),px=[];
  [...s].forEach((ch,n)=>{const d=CR_DIG[+ch];if(!d)return;for(let q=0;q<35;q++)if(d[q]==='1')px.push([x0+n*step+(q%5)*k,y+Math.floor(q/5)*k,Math.floor(q/5)]);});
  crPix(px,k,'#7a1414',true);px.forEach(([a,b,j])=>AR(a,b,k,k,CR_GOLD[j]));}
// the title in the same gold, drawn from the text font with a red rim
function crGoldWord(s,x,y){const X=arcX;X.font='16px Silkscreen, monospace';X.textAlign='center';
  X.fillStyle='#7a1414';for(const [a,b] of [[-1,0],[1,0],[0,-1],[0,1],[1,1],[2,2]])X.fillText(s,x+a,y+b);
  const gr=X.createLinearGradient(0,y-11,0,y);gr.addColorStop(0,'#fff0a6');gr.addColorStop(.5,'#ffd034');gr.addColorStop(1,'#e08a14');X.fillStyle=gr;X.fillText(s,x,y);}

/* ---------- into the arcade ---------- */
ARC.crush={n:'Office Crush',s:'Kiss when nobody looks'};
ARC_GAMES.crush=CRUSH;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'crush',n:'Office Crush',s:'Sneak a kiss',open:()=>openArcade('crush'),live:()=>arcLiveLabel('crush'),rec:1});
// the card in the arcade menu: mint office wall, the desk, two heads leaning in, a heart
GART.crush=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};
  r(0,0,48,30,'#d6e6dc');r(0,0,48,4,'#000000');r(2,1,6,2,'#6f9dff');r(36,1,10,2,'#ffd034');
  r(36,6,9,9,'#2a2430');r(37,7,7,7,'#fffdf7');r(40,8,1,3,'#2a2430');r(40,10,3,1,'#e8506c');
  r(0,19,48,11,'#b9c1d9');r(6,20,36,3,'#c79a6a');r(7,23,34,7,'#a8784a');
  r(13,10,9,8,'#2a2430');r(14,9,7,4,'#1d1a22');r(14,13,7,5,'#f7d3b5');r(16,15,2,1,'#2a2430');r(19,16,1,1,'#f4a7b9');
  r(22,10,9,8,'#2a2430');r(23,9,7,4,'#6b4430');r(23,13,7,5,'#cf9670');r(26,15,2,1,'#2a2430');r(24,16,1,1,'#f4a7b9');
  [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>r(20+a,4+b,1,1,'#e8506c'));};
/* for the tests: what is going on, and a hand on the week */
window.__crush=o=>{if(o&&arcState==='play')for(const k in o)k==='boss'?Object.assign(CRUSH.boss,o.boss):CRUSH[k]=o[k];return {open:arcK==='crush',st:arcState,score:arcScore,lives:CRUSH.lives,day:CRUSH.day,love:CRUSH.love,rush:CRUSH.rush,lean:CRUSH.lean,dark:CRUSH.dark,hit:CRUSH.hit,boss:CRUSH.boss&&CRUSH.boss.st,say:crSayEl.textContent};};
