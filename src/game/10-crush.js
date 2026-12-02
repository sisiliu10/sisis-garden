/* ================= Office Crush: kiss your crush at work while the boss isn't looking ================= */
// Arcade cabinet. Hold (mouse, finger or space) to lean over and kiss, let go before the boss turns round.
// The workday runs 9:00 to 17:00 on the wall clock. Kissing without a break fills the love level (x1 to x5),
// which multiplies the points. The boss takes phone calls (safe), turns his chair first (the warning), sometimes
// only pretends, and from late morning an intern with coffee walks past too. Seen while leaning: caught, game over.
// Your own avatar sits at the shared desk; the crush and the boss are drawn for this game, nobody else's characters.
const CR_DAY=80;                                   // seconds for 9:00 to 17:00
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

/* ---------- the game ---------- */
const CRUSH={
  ownHud:true,quiet:true,
  reset(){
    arcSeed=(Date.now()%9999)+1;
    this.t=0;this.lean=0;this.love=0;this.kt=0;this.hearts=[];this.pops=[];this.end=null;this.needUp=true;this.bonus=0;
    this.boss={st:'watch',tt:2.2,glance:false};this.intern={x:-99,next:crR(4,8),on:false};
    this.peek=crR(2.5,5);this.peekT=0;this.heartT=0;this.smackHi=false;
    this.crush=CR_LOOKS[Math.floor(arcRnd()*CR_LOOKS.length)];
  },
  watching(){return this.boss.st==='watch'||this.boss.st==='ring';},
  internSees(){return this.intern.on&&this.intern.x>68&&this.intern.x<166;},
  // the boss: watch, the phone rings, he turns away and talks (safe), then turns his chair back (the warning) and watches.
  // Later in the day the calls get shorter, he sometimes only pretends to turn, or takes a quick look mid-call.
  bossStep(dt){
    const B=this.boss,p=this.t/CR_DAY;B.tt-=dt;if(B.tt>0)return;
    const go=(st,tt)=>{B.st=st;B.tt=tt;};
    if(B.st==='watch'){if(B.glance){B.glance=false;go('away',.25);B.after=crR(1.2,2.4);}else{go('ring',.75);crSfx.ring();}}
    else if(B.st==='ring'){go('away',.3);B.after=crR(3,5.4)*(1-.45*p);}
    else if(B.st==='away')go('phone',B.after||3);
    else if(B.st==='phone'){
      const r=arcRnd();
      if(p>.22&&r<.18+.2*p){go('fake',.5);try{Sfx.chair();}catch(e){}}
      else{go('turn',Math.max(.5,.9-.4*p));try{Sfx.chair();}catch(e){}B.glance=p>.4&&arcRnd()<.3;}}
    else if(B.st==='fake')go('phone',crR(1,2.2));
    else if(B.st==='turn')go('watch',B.glance?.9:crR(1.5,2.6)*(1+.3*p));
  },
  step(dt){
    this.t+=dt;
    this.bossStep(dt);
    const I=this.intern;
    if(this.t/CR_DAY>.33){if(!I.on){I.next-=dt;if(I.next<=0){I.on=true;I.x=-12;}}
      else{I.x+=26*dt;if(Math.floor(I.x/7)!==Math.floor((I.x-26*dt)/7))crSfx.tick();if(I.x>174){I.on=false;I.next=crR(7,13);}}}
    // you hold, they lean in; you let go, they snap back to work
    if(!arcHold)this.needUp=false;
    const hold=arcHold&&!this.needUp;
    this.lean=clamp(this.lean+(hold?5:-7)*dt,0,1);
    const kiss=this.lean>=.95;
    if(kiss){this.love=Math.min(100,this.love+20*dt);this.kt+=dt;this.heartT-=dt;
      if(this.heartT<=0){this.heartT=.35;this.hearts.push({x:119+crR(-3,3),y:60,t:0});}
      if(this.kt>=.5){this.kt-=.5;const lv=this.level();arcScore+=lv;this.pops.push({x:119,y:56,t:0,s:'+'+lv});crSfx.smack(this.smackHi=!this.smackHi);}}
    else{this.kt=0;this.love=Math.max(0,this.love-12*dt);}
    this.hearts.forEach(h=>{h.t+=dt;h.y-=14*dt;});this.hearts=this.hearts.filter(h=>h.t<1.2);
    this.pops.forEach(h=>{h.t+=dt;h.y-=10*dt;});this.pops=this.pops.filter(h=>h.t<.8);
    if(!hold&&this.lean===0){this.peek-=dt;if(this.peek<=0){this.peekT=.8;this.peek=crR(3,6.5);}}
    this.peekT=Math.max(0,this.peekT-dt);
    if((this.watching()||this.internSees())&&this.lean>.3){this.end=this.watching()?'boss':'intern';this.endAt=performance.now();crSfx.caught();return false;}
    if(this.t>=CR_DAY){this.end='home';this.bonus=20;arcScore+=20;this.endAt=performance.now();try{Sfx.yay();}catch(e){}return false;}
    return true;
  },
  level(){return 1+Math.min(4,Math.floor(this.love/25));},

  draw(){
    const X=arcX,t=this.t,p=clamp(t/CR_DAY,0,1),now=performance.now()/1000;
    // wall in soft mint (the strip under the score bar), carpet below
    AR(0,19,ARC_W,46,'#d6e6dc');AR(0,19,ARC_W,2,'#bcd6c8');AR(0,60,ARC_W,4,'#a9c7b8');AR(0,63,ARC_W,1,'#86a898');
    AR(0,64,ARC_W,56,'#b9c1d9');for(let y=68;y<120;y+=6)for(let x=(y/6)%2?3:0;x<ARC_W;x+=6)AR(x,y,1,1,'#a7b0cb');
    // the window behind the boss: the sky warms up towards the end of the day
    const ev=clamp((p-.62)/.38,0,1);AR(6,24,46,26,'#f4f1ea');AR(8,26,42,22,mix('#9fd3f5','#f6b98a',ev));
    [[9,37,7,11],[17,32,8,16],[26,39,6,9],[33,30,9,18],[43,35,7,13]].forEach(([x,y,w,h])=>{AR(x,y,w,h,mix('#7d9fc4','#8a7a9c',ev));for(let wy=y+2;wy<48;wy+=3)for(let wx=x+1;wx<x+w-1;wx+=2)AR(wx,wy,1,1,ev>.6?'#ffe08a':mix('#b9d4ec','#c9a6a8',ev));});
    {const cx=((t*3)%34);AR(9+cx,29,8,2,'#ffffff');AR(11+cx,28,4,1,'#ffffff');}
    AR(28,26,2,22,'#f4f1ea');AR(8,36,42,2,'#f4f1ea');AR(6,50,46,2,'#d9d2c3');
    // the wall clock: 9:00 to 17:00
    {const cx=76,cy=32,mins=p*480,hr=9+mins/60;
      AR(cx-6,cy-7,13,15,'#2a2430');AR(cx-7,cy-6,15,13,'#2a2430');AR(cx-5,cy-6,11,13,'#fffdf7');AR(cx-6,cy-5,13,11,'#fffdf7');
      [[0,-5],[5,0],[0,5],[-5,0]].forEach(([dx,dy])=>AR(cx+dx,cy+dy,1,1,'#9a8a7a'));
      const ha=(hr%12)/12*Math.PI*2-Math.PI/2,ma=(mins%60)/60*Math.PI*2-Math.PI/2;
      for(let k=1;k<=3;k++)AR(cx+Math.round(Math.cos(ha)*k),cy+Math.round(Math.sin(ha)*k),1,1,'#2a2430');
      for(let k=1;k<=5;k++)AR(cx+Math.round(Math.cos(ma)*k),cy+Math.round(Math.sin(ma)*k),1,1,'#e8506c');
      AR(cx,cy,1,1,'#2a2430');
      const hh=Math.floor(hr),mm=Math.floor(mins%60/10)*10;arcX.font='8px Silkscreen, monospace';arcX.textAlign='center';arcX.fillStyle='#5e7a6c';arcX.fillText(hh+':'+String(mm).padStart(2,'0'),cx,cy+17);}
    // whiteboard behind the two of you: a chart going up and a tiny heart someone drew
    AR(98,23,44,25,'#9aa3b5');AR(99,24,42,23,'#ffffff');AR(99,46,42,2,'#c9ced9');
    [[102,42],[106,39],[110,40],[114,35],[118,36],[122,31],[126,29]].forEach(([x,y],i,a)=>{if(i)for(let k=0;k<4;k++)AR(a[i-1][0]+k,Math.round(a[i-1][1]+(y-a[i-1][1])*k/4),1,1,'#4f7fe0');});
    [[132,29],[134,29],[131,30],[135,30],[132,31],[133,31],[134,31],[133,32]].forEach(([x,y])=>AR(x,y,1,1,'#e8506c'));AR(132,30,3,1,'#e8506c');
    // a plant in the corner
    AR(149,52,8,9,'#c0573a');AR(148,52,10,2,'#d9744c');[[152,44],[149,47],[155,46],[151,40],[154,41]].forEach(([x,y])=>{AR(x,y,3,5,'#4f9e43');AR(x,y,1,2,'#78c65e');});

    // ---- the boss behind his desk ----
    const B=this.boss,caught=this.end==='boss';
    const bx=34+(caught?Math.round(Math.sin(now*40)):0),by=84;
    if(B.st==='phone')drawAvatar(X,bx,by,CR_BOSS,{back:true,shadow:false,t});
    else if(B.st==='turn'||B.st==='fake'){drawAvatar(X,bx,by,CR_BOSS,{side:true,dir:1,shadow:false,t});}
    else if(B.st==='away'){drawAvatar(X,bx,by,CR_BOSS,{side:true,dir:-1,shadow:false,t});}
    else drawAvatar(X,bx,by,CR_BOSS,{shadow:false,blink:!caught&&(now%3.4)<.12,t});
    // his desk, monitor and the phone
    AR(8,74,52,3,'#c79a6a');AR(8,74,52,1,'#ddb282');AR(9,77,50,17,'#a8784a');AR(9,77,50,1,'#8a5a36');AR(40,81,14,9,'#96683e');AR(46,85,3,1,'#5a3420');
    AR(12,62,13,11,'#7f8796');AR(13,63,11,9,'#9aa3b2');AR(17,73,4,1,'#5e6675');
    {const ring=B.st==='ring',sx=ring?Math.round(Math.sin(now*60)):0,onCall=B.st==='phone';
      AR(46+sx,71,9,3,'#2a2430');AR(47+sx,71,7,1,'#4a4250');
      if(!onCall){AR(46+sx,69,9,2,'#e8506c');AR(46+sx,69,2,3,'#e8506c');AR(53+sx,69,2,3,'#e8506c');}
      else{for(let k=0;k<6;k++)AR(44-Math.round(k*.9),71-k*2+(k%2),1,1,'#2a2430');}
      if(ring&&Math.floor(now*8)%2){AR(57,66,1,3,'#2a2430');AR(59,65,1,5,'#2a2430');AR(43,66,1,3,'#2a2430');}}
    // talking on the phone: a speech bubble with scribbles (that is your window)
    if(B.st==='phone'){const bub=Math.floor(now*3)%2;AR(42,47,18,9,'#2a2430');AR(43,48,16,7,'#ffffff');AR(43,56,3,2,'#2a2430');AR(44,56,1,1,'#ffffff');
      for(let k=0;k<3;k++)AR(45+k*5,50+((k+bub)%2),4,1,'#9a8a9a');AR(45,53,8+bub*3,1,'#9a8a9a');}
    if(caught){AR(bx-1,44,2,8,'#e8506c');AR(bx+3,44,2,8,'#e8506c');AR(bx-1,53,2,2,'#e8506c');AR(bx+3,53,2,2,'#e8506c');}

    // ---- the two of you at the shared desk ----
    const L=this.lean,sh=Math.round(L*7),kiss=L>=.95||this.end&&L>.5,me_=me().look,cr=this.crush;
    const chair=x=>{AR(x-8,68,16,14,'#4a4f63');AR(x-7,69,14,12,'#5d6378');AR(x-7,69,14,1,'#767d94');};
    chair(106);chair(132);
    if(L<.45){drawAvatar(X,106+sh,90,me_,{shadow:false,blink:(now%4.1)<.12,t});
      if(this.peekT>0)drawAvatar(X,132,90,cr,{side:true,dir:-1,shadow:false,happy:true,t});else drawAvatar(X,132-sh,90,cr,{shadow:false,blink:((now+1.7)%3.7)<.12,t});}
    else{drawAvatar(X,106+sh,90,me_,{side:true,dir:1,shadow:false,blink:kiss,t});drawAvatar(X,132-sh,90,cr,{side:true,dir:-1,shadow:false,blink:kiss,t});}
    if(this.peekT>0&&L<.45){const hy=58-Math.round((.8-this.peekT)*6);[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]].forEach(([a,b])=>AR(124+a,hy+b,1,1,'#ff8fc8'));}
    // desk with the two laptops (you see their backs)
    AR(82,80,76,3,'#c79a6a');AR(82,80,76,1,'#ddb282');AR(83,83,74,17,'#a8784a');AR(83,83,74,1,'#8a5a36');AR(118,87,4,9,'#96683e');
    AR(97,75,14,6,'#c9ced9');AR(98,76,12,4,'#dfe3ea');AR(103,77,2,2,'#e8506c');
    AR(127,75,14,6,'#c9ced9');AR(128,76,12,4,'#dfe3ea');AR(133,77,2,1,'#f2c94c');AR(132,78,4,1,'#f2c94c');
    AR(114,77,4,3,'#ffffff');AR(118,78,1,1,'#ffffff');AR(115,77,2,1,'#8a5a36'); // a shared coffee
    // hearts while you kiss, and the points
    this.hearts.forEach(h=>{X.globalAlpha=Math.max(0,1-h.t/1.2);crHeart(Math.round(h.x+Math.sin(h.t*5)*2),Math.round(h.y),'#ff8fc8','#7a1f4a');X.globalAlpha=1;});
    this.pops.forEach(h=>{X.globalAlpha=Math.max(0,1-h.t/.8);X.font='8px Silkscreen, monospace';X.textAlign='center';X.fillStyle='#7a1f4a';X.fillText(h.s,h.x+1,Math.round(h.y)+1);X.fillStyle='#ffd34d';X.fillText(h.s,h.x,Math.round(h.y));X.globalAlpha=1;});
    // the intern with a coffee, walking past in front
    const I=this.intern;if(I.on){const ix=Math.round(I.x),fr=[1,0,2,0][Math.floor(I.x/4)%4];drawAvatar(X,ix,116,CR_INTERN,{frame:fr,shadow:true,t});
      AR(ix+6,98,3,4,'#ffffff');AR(ix+6,98,3,1,'#8a5a36');
      if(this.end==='intern'){AR(ix-1,74,2,7,'#e8506c');AR(ix-1,82,2,2,'#e8506c');}}
    if(this.end&&this.end!=='home'){const k=clamp(1-(performance.now()-this.endAt)/600,0,1);if(k>0){X.globalAlpha=k*.35;AR(0,19,ARC_W,101,'#e8506c');X.globalAlpha=1;}}
  },

  // the score bar: black, "score" in blue with a pink heart, the love level as small hearts, the points in gold
  hud(){
    AR(0,0,ARC_W,19,'#000000');
    crScoreWord(4,5,2);crHeart(57,4,'#ff8fc8','#3a0a24',true,2);
    const lv=this.level?this.level():1,on=arcState==='play'||arcState==='over';
    for(let i=0;i<5;i++)crMini(77+i*7,8,on&&i<lv?'#ff8fc8':'#3a2a40'); // the love level
    crGold(String(arcScore),156,2,2);
    if(arcState==='idle'){AR(0,19,ARC_W,101,'rgba(20,12,30,.72)');
      crGoldWord('OFFICE CRUSH',ARC_W/2,40);
      arcText('HOLD TO KISS',ARC_W/2,66,'#ff8fc8');arcText('LET GO WHEN THE BOSS',ARC_W/2,80,'#fff');arcText('OR THE INTERN LOOKS',ARC_W/2,90,'#fff');
      arcText('9:00 TO 17:00',ARC_W/2,106,'#9cc2ff');}
    if(arcState==='over'){AR(0,86,ARC_W,34,'rgba(20,12,30,.82)'); // low, so the scene above (the boss, you two) stays visible
      if(this.end==='home'){arcText('CLOCKED OUT',ARC_W/2,102,'#ffd34d',true);arcText('+'+this.bonus+' FOR MAKING IT TO 17:00',ARC_W/2,114,'#fff');}
      else{arcText('CAUGHT!',ARC_W/2,102,'#ff8fc8',true);arcText(this.end==='intern'?'THE INTERN SAW YOU':'THE BOSS SAW YOU',ARC_W/2,114,'#fff');}}
    const live=arcLivePeers(arcK).filter(q=>!q.over);if(live.length){arcX.font='8px Silkscreen, monospace';arcX.textAlign='right';arcX.fillStyle='#7cf08a';arcX.fillText(live[0].n.toUpperCase()+' '+live[0].s,ARC_W-4,28);}
  },
};

/* ---------- pixel lettering for the score bar (k = size of one letter pixel, the rim stays one pixel) ---------- */
function crPix(px,k,o,shadow){px.forEach(([a,b])=>{AR(a-1,b,k+2,k,o);AR(a,b-1,k,k+2,o);if(shadow)AR(a+1,b+1,k,k,o);});}
const CR_HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
function crHeart(x,y,c,o,shine,k){k=k||1;const px=[];
  CR_HEART.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')px.push([x+i*k,y+j*k,i,j]);}));
  crPix(px,k,o);px.forEach(([a,b,i,j])=>AR(a,b,k,k,shine&&(i+j<3&&i>0&&j>0)?'#ffd6ec':c));}
function crMini(x,y,c){[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>AR(x+a,y+b,1,1,c));}
// "score" in small rounded lower-case letters, blue getting darker downwards, with a dark rim
const CR_LOW={s:['.###','#...','.##.','...#','###.'],c:['.###','#...','#...','#...','.###'],o:['.##.','#..#','#..#','#..#','.##.'],r:['#.##','##..','#...','#...','#...'],e:['.##.','#..#','####','#...','.###']};
function crScoreWord(x,y,k){k=k||1;const px=[];let cx=x;
  for(const ch of 'score'){CR_LOW[ch].forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='#')px.push([cx+i*k,y+j*k,j]);}));cx+=5*k;}
  crPix(px,k,'#13205c');px.forEach(([a,b,j])=>AR(a,b,k,k,j<2?'#a9c8ff':j<4?'#6f9dff':'#4a78f0'));}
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
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'crush',n:'Office Crush',s:'Kiss when the boss looks away',open:()=>openArcade('crush'),live:()=>arcLiveLabel('crush'),rec:1});
// the card in the arcade menu: mint office wall, the desk, two heads leaning in, a heart
GART.crush=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};
  r(0,0,48,30,'#d6e6dc');r(0,0,48,4,'#000000');r(2,1,6,2,'#6f9dff');r(36,1,10,2,'#ffd034');
  r(36,6,9,9,'#2a2430');r(37,7,7,7,'#fffdf7');r(40,8,1,3,'#2a2430');r(40,10,3,1,'#e8506c');
  r(0,19,48,11,'#b9c1d9');r(6,20,36,3,'#c79a6a');r(7,23,34,7,'#a8784a');
  r(13,10,9,8,'#2a2430');r(14,9,7,4,'#1d1a22');r(14,13,7,5,'#f7d3b5');r(16,15,2,1,'#2a2430');r(19,16,1,1,'#f4a7b9');
  r(22,10,9,8,'#2a2430');r(23,9,7,4,'#6b4430');r(23,13,7,5,'#cf9670');r(26,15,2,1,'#2a2430');r(24,16,1,1,'#f4a7b9');
  [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>r(20+a,4+b,1,1,'#e8506c'));};
