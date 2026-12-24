/* ================= game feel: portraits, typewriter text, title cards, iris, shake, sparkles, music per place =================
   All drawn as pixel art in the game's palette; nothing here changes how the game plays. */

/* ---------- portraits: a little pixel face for whoever is speaking ---------- */
// built from parts, so every thinker gets an own, recognisable but invented face (no copies of photos)
const PT_PEOPLE={
  owl:null,
  platon:{bg:'#c9d8ea',sk:'#f1c9a5',hair:'#ececec',st:'short',beard:'#ececec',bs:'full',cl:'#f3ead6',toga:1},
  plutarch:{bg:'#e6d5b8',sk:'#e9bf98',hair:'#9a9a9a',st:'short',beard:'#9a9a9a',bs:'full',cl:'#b8573a',laurel:1},
  descartes:{bg:'#d7cfe6',sk:'#f0c6a0',hair:'#3a2a20',st:'long',beard:'#3a2a20',bs:'stache',cl:'#2a2430',collar:1},
  hobbes:{bg:'#d9e2cf',sk:'#efc5a0',hair:'#efefef',st:'long',beard:'#efefef',bs:'stache',cl:'#3a3440',collar:1},
  hume:{bg:'#ead6cf',sk:'#f2c8a6',hair:'#f4f4f4',st:'wig',cl:'#6b4430',chub:1},
  bernoulli:{bg:'#dfe6cf',sk:'#f0c6a2',hair:'#f2f2f2',st:'wig',cl:'#4a3a6a'},
  schroedinger:{bg:'#cfe0e6',sk:'#f0c9a8',hair:'#3a3030',st:'slick',glasses:1,cl:'#4a4450',bow:1},
  wittgenstein:{bg:'#e6dccf',sk:'#efc7a3',hair:'#4a3626',st:'curly',cl:'#7a6a5a'},
  rawls:{bg:'#d6e2d4',sk:'#f0c8a4',hair:'#6a5a4a',st:'short',cl:'#3f5a7a',tie:1},
  searle:{bg:'#e6e0cf',sk:'#efc6a2',hair:'#bdbdbd',st:'short',glasses:1,cl:'#5a5f6a',tie:1},
  jackson:{bg:'#dbe6ea',sk:'#f2cba8',hair:'#8a6a4a',st:'short',cl:'#6a8a5a'},
  dennett:{bg:'#ecdcc8',sk:'#f0c4a0',hair:'#f0f0f0',st:'bald',beard:'#f0f0f0',bs:'full',cl:'#8a5a3a'},
  putnam:{bg:'#dcd6ea',sk:'#efc5a0',hair:'#a8a8a8',st:'short',beard:'#a8a8a8',bs:'full',cl:'#4a5a6a'},
  popper:{bg:'#e2e6d2',sk:'#f1c7a4',hair:'#c8c8c8',st:'bald',cl:'#4a4a5a',tie:1},
  taleb:{bg:'#e8d8c8',sk:'#d9a882',hair:'#9a9a9a',st:'bald',beard:'#9a9a9a',bs:'short',cl:'#2a2430'},
  kahneman:{bg:'#dfe2ea',sk:'#efc6a2',hair:'#d0d0d0',st:'short',glasses:1,cl:'#6a6a7a'},
  smith:{bg:'#e6dccf',sk:'#f0c6a2',hair:'#f2f2f2',st:'wig',cl:'#5a3a2e'},
};
const PT_NAMES=[[/Platon|Plato\b/,'platon'],[/Plutarch/,'plutarch'],[/Descartes/,'descartes'],[/Hobbes/,'hobbes'],[/Hume/,'hume'],[/Bernoulli/,'bernoulli'],
  [/Schrödinger/,'schroedinger'],[/Wittgenstein/,'wittgenstein'],[/Rawls/,'rawls'],[/Searle/,'searle'],[/Jackson/,'jackson'],[/Dennett/,'dennett'],
  [/Putnam/,'putnam'],[/Popper/,'popper'],[/Taleb/,'taleb'],[/Kahneman|Thaler/,'kahneman'],[/Adam Smith|Jensen|Meckling/,'smith']];
const ptCache={};
function ptCanvas(key){if(ptCache[key])return ptCache[key];const c=document.createElement('canvas');c.width=16;c.height=16;const x=c.getContext('2d');
  const r=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};const P=PT_PEOPLE[key];
  if(!P){ // the guide: a small owl in a lavender frame
    r(0,0,16,16,'#d9cfe8');r(3,4,10,11,'#8a6a4a');r(4,3,2,2,'#8a6a4a');r(10,3,2,2,'#8a6a4a');r(4,5,8,8,'#a8825a');
    r(4,6,3,3,'#fbf1dc');r(9,6,3,3,'#fbf1dc');r(5,7,1,1,'#2a2430');r(10,7,1,1,'#2a2430');r(7,9,2,2,'#e8b830');
    r(5,11,6,3,'#e8d3ae');r(6,12,1,1,'#c9a87a');r(9,12,1,1,'#c9a87a');r(5,15,2,1,'#e8b830');r(9,15,2,1,'#e8b830');return ptCache[key]=c;}
  const sk=P.sk,sd='rgba(0,0,0,.12)';r(0,0,16,16,P.bg);
  r(2,13,12,3,P.cl);if(P.toga){r(2,13,12,3,P.cl);r(5,13,1,3,'#d9cfb8');r(9,13,6,1,'#d9cfb8');}
  if(P.collar){r(5,13,6,1,'#fbf1dc');}if(P.tie){r(7,13,2,3,'#b8573a');}if(P.bow){r(6,13,4,1,'#b8573a');r(7,13,2,2,'#8a3a2a');}
  r(6,12,4,1,sk);r(4,4,8,9,sk);if(P.chub){r(3,8,1,4,sk);r(12,8,1,4,sk);}r(4,12,8,1,sd);
  const h=P.hair;
  if(P.st==='short'){r(4,3,8,2,h);r(4,5,1,2,h);r(11,5,1,2,h);}
  if(P.st==='slick'){r(4,3,8,2,h);r(4,5,1,1,h);r(11,5,1,1,h);r(5,3,3,1,'rgba(255,255,255,.25)');}
  if(P.st==='long'){r(4,3,8,2,h);r(3,4,2,8,h);r(11,4,2,8,h);r(3,12,2,2,h);r(11,12,2,2,h);}
  if(P.st==='curly'){r(4,2,8,3,h);r(3,3,1,3,h);r(12,3,1,3,h);[[4,2],[7,2],[10,2]].forEach(([a,b])=>r(a,b,1,1,'rgba(255,255,255,.18)'));}
  if(P.st==='wig'){r(3,3,10,2,h);r(2,4,2,7,h);r(12,4,2,7,h);r(2,6,2,1,'#d8d8d8');r(12,6,2,1,'#d8d8d8');r(2,9,2,1,'#d8d8d8');r(12,9,2,1,'#d8d8d8');}
  if(P.st==='bald'){r(4,6,1,3,h);r(11,6,1,3,h);r(6,4,3,1,'rgba(255,255,255,.35)');}
  if(P.laurel){[[4,3],[6,2],[8,2],[10,3]].forEach(([a,b])=>r(a,b,2,1,'#5aa84a'));}
  r(6,8,1,1,'#2a2430');r(9,8,1,1,'#2a2430');r(5,7,2,1,h==='#ececec'||h==='#f0f0f0'||h==='#efefef'?'#bdbdbd':h);r(9,7,2,1,h==='#ececec'||h==='#f0f0f0'||h==='#efefef'?'#bdbdbd':h);
  if(P.glasses){r(5,7,3,3,'rgba(255,255,255,.25)');r(8,7,3,3,'rgba(255,255,255,.25)');r(5,7,3,1,'#2a2430');r(5,9,3,1,'#2a2430');r(8,7,3,1,'#2a2430');r(8,9,3,1,'#2a2430');r(5,7,1,3,'#2a2430');r(10,7,1,3,'#2a2430');r(8,8,1,1,'#2a2430');r(6,8,1,1,'#2a2430');r(9,8,1,1,'#2a2430');}
  r(7,10,2,1,'#c98a6a');
  if(P.beard){const b=P.beard;if(P.bs==='full'){r(4,10,8,3,b);r(5,13,6,1,b);r(7,10,2,1,'#c98a6a');}
    if(P.bs==='short'){r(4,11,8,2,b);}if(P.bs==='stache'){r(6,10,4,1,b);r(7,11,2,1,b);}}
  r(7,11,2,1,P.bs==='full'?'#c98a6a':'#b86a5a');
  return ptCache[key]=c;}
function ptFor(page){const txt=typeof page==='object'?(page.who||''):String(page||'');
  for(const [re,k] of PT_NAMES)if(re.test(txt))return k;
  if(typeof page==='object'&&gxK){const E=GX_ESS[gxK];if(E)for(const [re,k] of PT_NAMES)if(re.test(E.who))return k;}
  return 'owl';}

/* ---------- typewriter: letters appear one by one with a soft blip; a tap shows everything ---------- */
let gxTyping=false,gxTw=null;
function gxTypeStart(el){gxTypeFinish(true);const nodes=[];const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
  while((n=tw.nextNode())){const p=n.parentElement;if(p&&(p.classList.contains('mr')||p.classList.contains('lab')||p.closest('.tl')))continue;if(n.nodeValue.trim())nodes.push(n);}
  const parts=nodes.map(n=>{const s=document.createElement('span'),a=document.createElement('span'),b=document.createElement('span');b.className='twh';b.textContent=n.nodeValue;s.append(a,b);n.replaceWith(s);return {a,b,txt:b.textContent};});
  const total=parts.reduce((x,p)=>x+p.txt.length,0);if(!total)return;
  gxTyping=true;gxTw={parts,total,shown:0,t0:performance.now(),last:0};}
function gxTypeTick(){if(!gxTyping||!gxTw)return;const T=gxTw,want=Math.min(T.total,Math.floor((performance.now()-T.t0)/1000*44));
  if(want>T.shown){let left=want;T.parts.forEach(p=>{const k=Math.max(0,Math.min(p.txt.length,left));p.a.textContent=p.txt.slice(0,k);p.b.textContent=p.txt.slice(k);left-=p.txt.length;});
    if(want-T.last>=3){T.last=want;twBlip();}T.shown=want;}
  if(T.shown>=T.total)gxTypeFinish();}
function gxTypeFinish(silent){if(!gxTw){gxTyping=false;return;}gxTw.parts.forEach(p=>{p.a.textContent=p.txt;p.b.textContent='';});gxTw=null;gxTyping=false;}
function twBlip(){try{const c=Snd.get();if(!c||c.state!=='running')return;const t=c.currentTime,o=c.createOscillator(),g2=c.createGain();o.type='square';o.frequency.value=520+Math.random()*90;
  g2.gain.setValueAtTime(.012,t);g2.gain.exponentialRampToValueAtTime(.0001,t+.035);o.connect(g2);g2.connect(c.destination);o.start(t);o.stop(t+.04);}catch(e){}}
setInterval(gxTypeTick,16);

/* ---------- title card: the name of a place glides in as a ribbon and goes again ---------- */
const tcard=document.createElement('div');tcard.id='tcard';tcard.hidden=true;tcard.innerHTML='<span class="rb l"></span><b id="tcardT"></b><span class="rb r"></span>';document.body.appendChild(tcard);
let tcardTimer=0;
function showTitle(t){document.getElementById('tcardT').textContent=t;tcard.hidden=false;tcard.classList.remove('go');void tcard.offsetWidth;tcard.classList.add('go');
  clearTimeout(tcardTimer);tcardTimer=setTimeout(()=>{tcard.hidden=true;tcard.classList.remove('go');},2900);}
function placeKey(){return scene+(scene==='thought'?':'+gxK:'')+(scene==='house'||scene==='garden'?':'+(visiting?visiting.id:'me'):'')+(scene==='house'&&hroom===4?':forest':scene==='house'&&hroom===7?':safari':scene==='house'&&hroom===5?':cafe':'')+(scene==='group'?':'+(typeof grpId!=='undefined'?grpId:''):'');}
function placeName(){if(scene==='thought'&&gxK&&GX[gxK])return GX[gxK].t;if(scene==='island')return 'Idea Island';if(scene==='house'&&hroom===4)return 'The Forest';if(scene==='house'&&hroom===7)return 'The Savanna';if(scene==='house'&&hroom===5)return '';   // no banner: the sign on the wall says it (Sisi)
  if(scene==='group')return 'Gruppengarten';return '';}
let lastPlace=null,pendPlace=null;
setInterval(()=>{if(!started)return;const k=placeKey();if(k===lastPlace)return;if(voy&&voy.ph!=='in'&&voy.ph!=='land')return;
  const first=lastPlace===null;lastPlace=k;if(first)return;const n=placeName();if(n)showTitle(n);if(!voy)irisOpen();},120);

/* ---------- iris: the new place opens in a circle around you ---------- */
let irisT=1;
function irisOpen(){} // no black circle between places (Sisi didn't like it); drawIris stays idle
function avScreen(){if(scene==='house')return [RX+av.x,RY+av.y-10];if(scene==='island')return [IX+av.x,IY+av.y-10];if(scene==='thought')return [gxOX+av.x,gxOY+av.y-10];
  if(scene==='group'&&typeof grpOX!=='undefined')return [grpOX+av.x,grpOY+av.y-10];return [av.x+VX,av.y-camR+OY-10];}
function drawIris(dt){if(irisT>=1)return;irisT=Math.min(1,irisT+dt/.6);const [cx,cy]=avScreen(),max=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+4;
  const e=irisT<.12?0:1-Math.pow(1-(irisT-.12)/.88,3),r=Math.floor(e*max/3)*3;
  g.fillStyle='#07060b';g.beginPath();g.rect(0,0,W,H);if(r>0)g.arc(Math.round(cx),Math.round(cy),r,0,Math.PI*2,true);g.fill('evenodd');}

/* ---------- shake: the picture trembles a little when something surprising happens ---------- */
let shakeT=0,shakeA=0;
function shake(a,d){shakeA=a;shakeT=d;}
function applyShake(dt){if(shakeT<=0){if(cvs.style.transform)cvs.style.transform='';return;}shakeT-=dt;
  const k=Math.max(0,shakeT),s=Math.round(S*shakeA*Math.min(1,k*4));cvs.style.transform=k>0?`translate(${Math.round((Math.random()*2-1)*s)}px,${Math.round((Math.random()*2-1)*s)}px)`:'';}

/* ---------- sparkles: now and then a twinkle over something you can use ---------- */
function sparkleSpots(){if(scene==='house')return HOBJ.filter(o=>!o.own||!visiting).map(o=>[RX+(o.box[0]+o.box[2])/2,RY+o.box[1]-2]);
  if(scene==='thought'&&gxK&&GX[gxK]){try{return GX[gxK].things().filter(o=>o.k!=='↓'&&!/Zurück/.test(o.p)).map(o=>[gxOX+o.x,gxOY+o.y-(o.box?o.y-o.box[1]+2:22)]);}catch(e){return [];}}
  return [];}
function drawSparkles(t){const sp=sparkleSpots();if(!sp.length||voy)return;const cyc=1.7,i=Math.floor(t/cyc)%sp.length,k=(t%cyc)/cyc;if(k>.6)return;
  const [x,y]=sp[i],a=Math.sin(k/.6*Math.PI),xx=Math.round(x+((i*7)%9)-4),yy=Math.round(y);g.globalAlpha=a;
  R(xx,yy,1,1,'#ffffff');R(xx-1,yy,1,1,'#fff0a8');R(xx+1,yy,1,1,'#fff0a8');R(xx,yy-1,1,1,'#fff0a8');R(xx,yy+1,1,1,'#fff0a8');if(a>.6){R(xx-2,yy,1,1,'#f2c94c');R(xx+2,yy,1,1,'#f2c94c');R(xx,yy-2,1,1,'#f2c94c');R(xx,yy+2,1,1,'#f2c94c');}
  g.globalAlpha=1;}
let juiceLast=performance.now();
function juiceFrame(t){const now=performance.now(),dt=Math.min(.05,(now-juiceLast)/1000);juiceLast=now;drawSparkles(t);drawIris(dt);applyShake(dt);}

/* ---------- music and sounds of each place ---------- */
const Amb=(()=>{let ctx=null,out=null,kind='none',src=null,nb=null,timer=null,on=false;
  let wb=null;
  function init(){ctx=Snd.get();if(!ctx)return false;out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
    wb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);{const w=wb.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1;}
    nb=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);const d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5;}return true;}
  function stopSrc(){if(src){try{src.forEach(n=>{try{n.stop();}catch(e){}});}catch(e){}src=null;}clearInterval(timer);timer=null;}
  function chirp(){const t=ctx.currentTime,o=ctx.createOscillator(),g2=ctx.createGain(),f=2200+Math.random()*1400;o.type='sine';
    for(let i=0;i<3;i++){o.frequency.setValueAtTime(f,t+i*.09);o.frequency.exponentialRampToValueAtTime(f*1.35,t+i*.09+.05);}
    g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(.03,t+.01);g2.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.32);}
  function crackle(){const t=ctx.currentTime,s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g2=ctx.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=1800;
    g2.gain.setValueAtTime(.25*Math.random(),t);g2.gain.exponentialRampToValueAtTime(.0001,t+.03+Math.random()*.04);s.connect(f);f.connect(g2);g2.connect(out);s.start(t,Math.random()*2);s.stop(t+.1);}
  function set(k){if(!ctx&&!init())return;if(k===kind&&src!==null)return;kind=k;stopSrc();if(!on||k==='none')return;
    if(k==='waves'){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g2=ctx.createGain(),lfo=ctx.createOscillator(),lg=ctx.createGain();
      s.buffer=nb;s.loop=true;f.type='lowpass';f.frequency.value=650;g2.gain.value=.18;lfo.frequency.value=.13;lg.gain.value=.14;lfo.connect(lg);lg.connect(g2.gain);
      s.connect(f);f.connect(g2);g2.connect(out);s.start();lfo.start();src=[s,lfo];}
    else if(k==='fire'){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g2=ctx.createGain();s.buffer=nb;s.loop=true;f.type='lowpass';f.frequency.value=260;g2.gain.value=.22;
      s.connect(f);f.connect(g2);g2.connect(out);s.start();src=[s];timer=setInterval(()=>{if(Math.random()<.55)crackle();},110);}
    else if(k==='birds'){src=[];timer=setInterval(()=>{if(Math.random()<.18)chirp();},700);}
    // soft rain on the window while you focus: a hush of filtered noise and a few single drops
    else if(k==='rain'){const s=ctx.createBufferSource(),hp=ctx.createBiquadFilter(),lp=ctx.createBiquadFilter(),g2=ctx.createGain();s.buffer=wb;s.loop=true;
      hp.type='highpass';hp.frequency.value=700;lp.type='lowpass';lp.frequency.value=4200;g2.gain.value=.035;s.connect(hp);hp.connect(lp);lp.connect(g2);g2.connect(out);s.start();src=[s];
      timer=setInterval(()=>{if(Math.random()<.35)drop();},120);}}
  function drop(){const t=ctx.currentTime,o=ctx.createOscillator(),g2=ctx.createGain(),f=1800+Math.random()*2600;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.6,t+.04);
    g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(.006+Math.random()*.008,t+.003);g2.gain.exponentialRampToValueAtTime(.0001,t+.06);o.connect(g2);g2.connect(out);o.start(t);o.stop(t+.07);}
  function power(v){if(v===on)return;on=v;if(!ctx&&!init())return;out.gain.setTargetAtTime(v?1:0,ctx.currentTime,.4);if(v){const k=kind;kind='';set(k);}else stopSrc();}
  return {set,power};})();
function placeMood(){
  if(foRunning())return ['focus','none'];   // at the desk: only the focus music, no rain hiss
  if(scene==='house'&&hroom===2)return ['arcade','none'];   // the arcade hall: chiptune
  // every room its own tune (Sisi, 6 Dec 2026); the living room plays the record you put on
  if(scene==='house'&&hroom===4)return ['forest','birds'];   // the forest: a kalimba, birds
  if(scene==='house'&&hroom===7)return ['safari','birds'];   // the savanna: a marimba, birds
  if(scene==='house'&&hroom===5)return [cfRec,'none'];   // Café Ida: chill coffee-house jazz, or the record you put on there
  if(scene==='house'&&hroom===1)return ['kitchen','none'];   // the kitchen: a breakfast tune
  if(scene==='house'&&hroom===3)return ['tree','none'];   // the treehouse: wind chimes
  if(scene==='house')return [hroom===0?recPick:'home','none'];if(scene==='island')return ['sea','waves'];
  if(scene==='thought'&&gxK&&GX[gxK]){if(gxK==='cave')return ['cave','fire'];const isl=GX[gxK].hub?gxK:GX[gxK].in;return [isl==='econ'?'econ':'phil',GX[gxK].hub?'waves':'none'];}
  if(scene==='garden'){const night=typeof skyState==='function'&&skyState().night>.5;return [gsty().music||'garden',night||gsty().city?'none':'birds'];}return ['garden','none'];}
setInterval(()=>{if(!started)return;const [m,a]=placeMood();try{Lofi.mood(m);}catch(e){}Amb.power(!!(Lofi.on&&musicWanted));Amb.set(a);},600);

/* squash and stretch (Sisi, 13 Dec 2026, gamedev-cheatsheet): a short springy pop when something lands, sprouts or is hit.
   Done on the game-pixel grid: the picture is drawn once, then its rows and columns are doubled or dropped (nearest), so no
   pixel ever gets a second size and nothing is smoothed. sqHit(key,a): a>0 starts squashed (wide and low), a<0 stretched
   (thin and tall); it rings out in under half a second. sqDraw(key,ax,ay,w,h,fn): fn draws as usual, anchored at its
   bottom centre (ax,ay); w,h is a box big enough for it. */
const SQ=new Map(),SQ_LEN=.45;
const SQ_LOG=[];
function sqHit(key,a){SQ.set(key,{t:performance.now(),a:a||1});SQ_LOG.push(key);if(SQ_LOG.length>20)SQ_LOG.shift();}
function sqK(key){const s=SQ.get(key);if(!s)return 0;const e=(performance.now()-s.t)/1000;if(e>SQ_LEN){SQ.delete(key);return 0;}
  return s.a*Math.exp(-e*7)*Math.cos(e*20);}
let sqA=null,sqB=null;
function sqDraw(key,ax,ay,w,h,fn){sqDrawK(sqK(key),ax,ay,w,h,fn);}
function sqDrawK(k,ax,ay,w,h,fn){if(Math.abs(k)<.04){fn();return;}
  if(!sqA){sqA=document.createElement('canvas');sqB=document.createElement('canvas');}
  if(sqA.width<w||sqA.height<h){sqA.width=Math.max(sqA.width,w);sqA.height=Math.max(sqA.height,h);}
  const a=sqA.getContext('2d'),keep=X,ox=Math.floor(w/2)-ax,oy=h-ay;a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,sqA.width,sqA.height);
  a.setTransform(1,0,0,1,ox,oy);X=a;try{fn();}finally{X=keep;}
  const w2=Math.max(1,Math.round(w*(1+.22*k))),h2=Math.max(1,Math.round(h*(1-.22*k)));   // squash: wider and lower; stretch: the other way
  if(sqB.width<w2||sqB.height<h2){sqB.width=Math.max(sqB.width,w2);sqB.height=Math.max(sqB.height,h2);}
  const b=sqB.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,sqB.width,sqB.height);b.imageSmoothingEnabled=false;b.drawImage(sqA,0,0,w,h,0,0,w2,h2);
  X.drawImage(sqB,0,0,w2,h2,ax-Math.floor(w2/2),ay-h2,w2,h2);}
window.__sq=()=>SQ_LOG.slice();window.__sqHit=(k,a)=>sqHit(k,a);

/* haptics (Sisi, 13 Dec 2026: "the phone should buzz when you harvest"): Android and others through navigator.vibrate; iPhone
   Safari has no vibrate, but toggling a hidden switch gives its own tick, only inside a tap, so a buzz asked for while the
   finger is down waits for the finger to lift. Kinds: tap (light), double, win. */
const BUZZ={tap:[12],tick:[5],drop:[16,40,8],double:[10,40,10],win:[18,50,18,50,30]};
let buzzWant=null,buzzSw=null,buzzN=0;
function buzzIOS(n){try{if(!buzzSw){const l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;opacity:0';
    const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;l.appendChild(i);document.body.appendChild(l);buzzSw=l;}
  for(let k=0;k<n;k++)setTimeout(()=>{try{buzzSw.click();}catch(e){}},k*70);}catch(e){}}
/* the iOS app (Capacitor): real Taptic Engine taps instead of the switch trick */
const BUZZ_CAP={tap:'LIGHT',tick:'LIGHT',drop:'MEDIUM',double:'MEDIUM',win:'HEAVY'};
function capHaptics(){const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.Haptics||null;}
function capTick(H){H.selectionStart().then(()=>H.selectionChanged()).then(()=>H.selectionEnd()).catch(()=>{});}
function buzzCap(kind){try{const H=capHaptics();if(!H)return false;
  if(kind==='win'){H.notification({type:'SUCCESS'});return true;}if(kind==='tick'){capTick(H);return true;}
  H.impact({style:BUZZ_CAP[kind]||'LIGHT'});if(kind==='double')setTimeout(()=>{try{H.impact({style:'LIGHT'});}catch(e){}},90);return true;}catch(e){return false;}}
function buzzNow(kind){buzzN++;if(buzzCap(kind))return;const p=BUZZ[kind]||BUZZ.tap;if(navigator.vibrate){try{navigator.vibrate(p);}catch(e){}return;}buzzIOS(Math.ceil(p.length/2));}
function buzz(kind){if(ptrDownNow)buzzWant=kind;else buzzNow(kind);}
/* a buzz right now even with the finger down, where the phone allows it (Android vibrate, the iOS app); iPhone Safari
   can only tick on lift, so there it waits as usual (Sisi, 18 Dec 2026: a buzz for every plot a swipe crosses) */
function buzzLive(kind){if(navigator.vibrate||window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())buzzNow(kind);else buzz(kind);}
/* short ticks at set times (ms), started now while the finger has just let go: an iPhone only ticks inside that moment,
   so a chewing rhythm is planned at once instead of one tick per bite (Sisi, 16 Dec 2026: the phone buzzes while Mochi eats) */
function buzzAt(ts){buzzN++;if(navigator.vibrate){const p=[];let t=0;ts.forEach(x=>{p.push(Math.max(1,x-t),14);t=x+14;});p[0]=Math.max(1,p[0]);try{navigator.vibrate([0].concat(p));}catch(e){}return;}
  ts.forEach(x=>setTimeout(()=>{try{buzzIOS(1);}catch(e){}},x));}
/* little rhythms (Sisi, 24 Dec 2026): a fish bites (hard tugs), water dribbles while you pour, a heartbeat in a hug, Mochi's
   tock-tock, the tractor's putter. [ms, strength]: H hard, M medium, L light, s the faintest tick. The iOS app plays them
   with the Taptic Engine, Android by vibrate; iPhone Safari can't, it gets the one plain tick. A new one replaces the last. */
const BEATS={bite:[[0,'H'],[80,'H'],[210,'H'],[290,'H'],[460,'M']],pour:[[0,'s'],[90,'s'],[150,'s'],[270,'s'],[340,'s'],[470,'s'],[550,'s'],[700,'s'],[830,'s'],[1000,'s'],[1200,'s']],
  heart:[[0,'M'],[140,'L'],[780,'M'],[920,'L'],[1560,'M'],[1700,'L']],trot:[[0,'L'],[110,'s']],trac:[[0,'s']]};
const BEAT_CAP={H:'HEAVY',M:'MEDIUM',L:'LIGHT'},BEAT_MS={H:45,M:24,L:12,s:6},BEAT_RIDE={trot:286,trac:125},beatLog=[];
let beatT=[],beatEnd=0,rideAt=0;
function buzzBeat(kind){const b=BEATS[kind],H=capHaptics();beatLog.push(kind);if(beatLog.length>40)beatLog.shift();
  beatT.forEach(clearTimeout);beatT=[];beatEnd=performance.now()+b[b.length-1][0]+60;
  if(H)beatT=b.map(([at,p])=>setTimeout(()=>{try{if(p==='s')capTick(H);else H.impact({style:BEAT_CAP[p]});}catch(e){}},at));
  else if(navigator.vibrate){const v=[];let t=0;b.forEach(([at,p])=>{if(v.length)v.push(at-t);v.push(BEAT_MS[p]);t=at+BEAT_MS[p];});try{navigator.vibrate(v);}catch(e){}}
  else if(!BEAT_RIDE[kind])buzz('tap');}
/* called every frame while you really ride or drive; keeps its own time and lets a running rhythm (a hug) finish */
function buzzRide(kind){const now=performance.now();if(now<rideAt||now<beatEnd)return;rideAt=now+BEAT_RIDE[kind];buzzBeat(kind);}
window.__beats=()=>beatLog.slice();
let ptrDownNow=false;
addEventListener('pointerdown',()=>{ptrDownNow=true;},true);
addEventListener('pointerup',()=>{ptrDownNow=false;if(buzzWant){const k=buzzWant;buzzWant=null;buzzNow(k);}},true);
addEventListener('pointercancel',()=>{ptrDownNow=false;buzzWant=null;},true);
window.__buzzN=()=>buzzN;
