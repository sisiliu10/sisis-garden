/* The grill up close (Sisi, 15 Dec 2026: "Grill redesign", "wenn man drauf klickt Grill-Zoomansicht, dann grillen, muss man
   selber wenden"). Tapping the grill opens a close-up: the kettle grill seen from above, embers glowing under the grate, your
   catch on a board below, a plate on the right. Tap (or drag) a fish onto the grate; only the side facing down cooks. The
   side you see is the side that was down before: tap a fish to flip it, drag it to the plate when both sides are golden.
   Both sides golden pays the most, raw or burnt only 1 coin. Same bucket rules as before (grillUse in 10-fish.js).
   Its own canvas over everything like Serve, 78 game pixels wide, whole-number scale, Garden 72 colours. */
const GRL_W=78,GRL_H=140,GRL_RATE=1/4.5,GRL_SLOT=[[39,41],[39,52],[39,63]];
const GRL_GRATE={cx:39,cy:52,rx:30,ry:18},GRL_PLATE={x:63,y:120};
let grl=null;
function grlFish(){return FISH.filter(f=>inBucket(visiting?tankFish():myFish(),f.id));}
function openGrillView(){if(grl)return;
  const wrap=document.createElement('div');wrap.id='grlM';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Grill');
  const cv=document.createElement('canvas');wrap.appendChild(cv);
  const x=document.createElement('button');x.type='button';x.className='mx';x.textContent='×';x.setAttribute('aria-label','Close');x.onclick=closeGrillView;wrap.appendChild(x);
  document.body.appendChild(wrap);
  grl={wrap,cv,ctx:cv.getContext('2d'),on:[null,null,null],hold:null,fx:[],last:performance.now(),raf:0,tufts:[]};
  for(let i=0;i<24;i++)grl.tufts.push([Math.floor(Math.random()*GRL_W),Math.floor(Math.random()*GRL_H)]);
  grlFit();addEventListener('resize',grlFit);
  cv.addEventListener('pointerdown',grlDown);cv.addEventListener('pointermove',grlMove);cv.addEventListener('pointerup',grlUp);cv.addEventListener('pointercancel',grlUp);
  addEventListener('keydown',grlKey,true);try{Sfx.click();}catch(e){}grlLoop();}
/* closing with fish still on the grate takes them off as they are */
function closeGrillView(){if(!grl)return;grl.on.forEach((o,i)=>{if(o)grlServe(i,true);});
  cancelAnimationFrame(grl.raf);removeEventListener('resize',grlFit);removeEventListener('keydown',grlKey,true);grl.wrap.remove();grl=null;}
function grlKey(e){if(e.key==='Escape'){e.stopPropagation();e.preventDefault();closeGrillView();}}
function grlFit(){if(!grl)return;const vw=innerWidth,vh=innerHeight,dpr=Math.max(1,Math.round(devicePixelRatio||1));
  let ps=Math.max(1,Math.floor(Math.min(vw/GRL_W,vh/GRL_H)));
  grl.ps=ps;grl.k=ps*dpr;grl.W=Math.ceil(vw/ps);grl.H=Math.ceil(vh/ps);grl.ox=Math.floor((grl.W-GRL_W)/2);grl.oy=Math.floor((grl.H-GRL_H)/2);
  grl.cv.width=grl.W*grl.k;grl.cv.height=grl.H*grl.k;grl.cv.style.width=grl.W*ps+'px';grl.cv.style.height=grl.H*ps+'px';}
/* the board: one fish per kind you have, in your bucket's order */
function grlBoard(){return grlFish().slice(0,6).map((f,i)=>({f,x:11+(i%2)*21,y:109+Math.floor(i/2)*10}));}
function grlAt(e){const r=grl.cv.getBoundingClientRect();return [(e.clientX-r.left)/grl.ps-grl.ox,(e.clientY-r.top)/grl.ps-grl.oy];}
function grlOnGrate(x,y){const dx=(x-GRL_GRATE.cx)/(GRL_GRATE.rx+4),dy=(y-GRL_GRATE.cy)/(GRL_GRATE.ry+4);return dx*dx+dy*dy<=1;}
function grlDown(e){if(!grl)return;e.preventDefault();const [x,y]=grlAt(e);
  for(let i=0;i<3;i++){const o=grl.on[i];if(o&&!o.hop&&Math.abs(x-GRL_SLOT[i][0])<12&&Math.abs(y-GRL_SLOT[i][1])<5){grl.hold={from:'grate',i,x,y,x0:x,y0:y,moved:false};return;}}
  for(const b of grlBoard())if(Math.abs(x-b.x)<11&&Math.abs(y-b.y)<5){grl.hold={from:'board',f:b.f,x,y,x0:x,y0:y,moved:false};return;}}
function grlMove(e){if(!grl||!grl.hold)return;const [x,y]=grlAt(e),h=grl.hold;h.x=x;h.y=y;if(Math.abs(x-h.x0)+Math.abs(y-h.y0)>4)h.moved=true;}
function grlUp(e){if(!grl||!grl.hold)return;const h=grl.hold;grl.hold=null;const [x,y]=grlAt(e);
  if(h.from==='board'){if(!h.moved||grlOnGrate(x,y))grlPut(h.f,h.moved?grlNearSlot(x,y):-1);return;}
  if(!h.moved){grlFlip(h.i);return;}
  if(Math.abs(x-GRL_PLATE.x)<17&&Math.abs(y-GRL_PLATE.y)<11)grlServe(h.i);}
function grlNearSlot(x,y){let best=-1,d=1e9;for(let i=0;i<3;i++){if(grl.on[i])continue;const dd=Math.abs(y-GRL_SLOT[i][1]);if(dd<d){d=dd;best=i;}}return best;}
/* onto the grate: a free spot (the one you aimed at, or the first); it leaves the bucket right away */
function grlPut(f,i){if(i<0)i=grl.on.findIndex(o=>!o);if(i<0||grl.on[i])return;if(!grillUse(f))return;
  grl.on[i]={f,c:[0,0],down:0,hop:0};try{Sfx.pour(.2);}catch(e){}try{buzz('drop');}catch(e){}}
function grlFlip(i){const o=grl.on[i];if(!o||o.hop)return;o.hop=performance.now();try{Sfx.click();}catch(e){}try{buzz('tap');}catch(e){}}
/* how well one side is done: 0 raw, 1 golden (best), 2 dark, 3 burnt */
function grlSide(c){return c<.6?0:c<.95?1.5:c<=1.45?1:c<=1.75?2:3;}
function grlServe(i,quiet){const o=grl.on[i];if(!o)return;grl.on[i]=null;
  const s=o.c.map(grlSide),f=o.f,raw=s.includes(0),burnt=s.includes(3),gold=s.every(v=>v===1);
  const coins=raw||burnt?1:gold?grillCoins(f)+2:grillCoins(f);
  const word=burnt?'Oops, burnt':raw?'Still raw':gold?'Perfect!':'Yummy';
  if(!quiet){grl.fx.push({t:performance.now(),x:GRL_PLATE.x,y:GRL_PLATE.y-16,s:'+'+coins,f,o});try{(gold?Sfx.yay:Sfx.pour)(.35);}catch(e){}}
  sayFish(gold?pick(['Perfect!','Golden on both sides','Mmh, '+f.n+'!']):word,1800);
  if(typeof earnCoins==='function')earnCoins(coins,GRILL.x,GRILL.y-16,'grill');}
function grlTick(dt){const now=performance.now();
  grl.on.forEach(o=>{if(!o)return;
    if(o.hop&&now-o.hop>320){o.hop=0;o.down=1-o.down;}
    if(!o.hop)o.c[o.down]+=dt*GRL_RATE;});
  grl.fx=grl.fx.filter(p=>now-p.t<1300);}
function grlLoop(){if(!grl)return;const now=performance.now(),dt=Math.min(.1,(now-grl.last)/1000);grl.last=now;grlTick(dt);grlDraw(now);grl.raf=requestAnimationFrame(grlLoop);}
/* a fish with one side's cooking: tinted towards gold, grill stripes once it browns, dark when burnt */
const grlCache={};
function grlFishImg(id,c){const st=c<.35?0:c<.7?1:c<.95?2:c<=1.45?3:c<=1.75?4:5,k=id+st;if(grlCache[k])return grlCache[k];
  const src=fishImg(id),cv=document.createElement('canvas');cv.width=src.width;cv.height=src.height;const x=cv.getContext('2d');x.drawImage(src,0,0);
  if(st){x.globalCompositeOperation='source-atop';
    x.fillStyle=['','rgba(223,168,104,.25)','rgba(201,155,92,.4)','rgba(201,155,92,.55)','rgba(138,90,54,.7)','rgba(59,42,34,.88)'][st];x.fillRect(0,0,cv.width,cv.height);
    if(st>=3){x.fillStyle=st>=5?'#1d1a22':'#5a3420';for(let i=3;i<cv.width-2;i+=3)x.fillRect(i,1,1,cv.height-2);}}
  return grlCache[k]=cv;}
function grlDraw(now){const c=grl.ctx,oX=X;X=c;c.setTransform(grl.k,0,0,grl.k,0,0);c.imageSmoothingEnabled=false;
  const t=now/1000;R(0,0,grl.W,grl.H,'#6f9f4a');
  c.save();c.translate(grl.ox,grl.oy);
  grl.tufts.forEach(([x,y])=>{R(x,y,1,2,'#82b05a');R(x+2,y+1,1,1,'#82b05a');});
  const G=GRL_GRATE,K='#2a2430';
  /* legs and shadow */
  ell(G.cx,G.cy+33,24,3,'#5f9a50');R(G.cx-20,G.cy+12,2,20,K);R(G.cx+18,G.cy+12,2,20,K);R(G.cx-1,G.cy+18,2,16,K);
  /* the bowl, its rim and the embers */
  ell(G.cx,G.cy+4,G.rx+6,G.ry+7,K);ell(G.cx,G.cy+3,G.rx+5,G.ry+5,'#c96f6f');ell(G.cx,G.cy+1,G.rx+5,G.ry+4,'#d9483b');ell(G.cx,G.cy,G.rx+4,G.ry+3,'#e8506c');ell(G.cx,G.cy,G.rx+2,G.ry+1,'#4a3830');
  ell(G.cx,G.cy+1,G.rx,G.ry,'#3b2a22');
  const step=Math.floor(t*5);
  for(let i=0;i<36;i++){const a=(i*137.5)%360*Math.PI/180,r=Math.sqrt((i*53%97)/97),ex=Math.round(G.cx+Math.cos(a)*r*(G.rx-3)),ey=Math.round(G.cy+1+Math.sin(a)*r*(G.ry-3)),k=(i+step)%5;
    R(ex,ey,2,1,k===0?'#ffd23f':k<3?'#f2a03a':k<4?'#d9483b':'#cf7652');}
  /* the grate */
  for(let y=G.cy-G.ry+3;y<=G.cy+G.ry-2;y+=4){const w=Math.round(G.rx*Math.sqrt(Math.max(0,1-((y-G.cy)/G.ry)**2)));R(G.cx-w+1,y,2*w-1,1,'#9f9ca2');R(G.cx-w+1,y+1,2*w-1,1,'#4a4552');}
  R(G.cx+G.rx+5,G.cy-1,2,2,K);R(G.cx+G.rx+7,G.cy-2,2,4,'#8a5a36');R(G.cx-G.rx-7,G.cy-1,2,2,K);R(G.cx-G.rx-9,G.cy-2,2,4,'#8a5a36');
  /* fish on the grate: you see the side that faced down before; it hops when you flip it */
  grl.on.forEach((o,i)=>{if(!o)return;const [sx,sy]=GRL_SLOT[i],h=grl.hold;
    let x=sx,y=sy,up=1-o.down;
    if(h&&h.from==='grate'&&h.i===i&&h.moved){x=Math.round(h.x);y=Math.round(h.y);}
    if(o.hop){const k=Math.min(1,(now-o.hop)/320);y-=Math.round(Math.sin(k*Math.PI)*9);if(k>=.5)up=o.down;}
    const im=grlFishImg(o.f.id,o.c[up]),flip=up===1;
    c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-Math.floor(im.width/2),-Math.floor(im.height/2));c.restore();
    /* the side underneath tells you through the smoke: a wisp while it cooks, a sparkle when it is golden, grey puffs when it burns */
    const d=o.c[o.down];
    if(!o.hop&&d>=.95&&d<=1.45&&step%4<2){R(x+10,y-6,1,3,'#fff1a8');R(x+9,y-5,3,1,'#fff1a8');}
    if(!o.hop&&d>1.45){const n=d>1.75?3:2;for(let j=0;j<n;j++){const py=y-6-((step+j*3)%9),px=x-5+j*5;R(px,py,3,2,d>1.75?'#4a4552':'#cfd6da');R(px+1,py-1,1,1,d>1.75?'#4a4552':'#cfd6da');}}
    else if(!o.hop&&d>.3&&step%3===0)R(x-2,y-8-(step%5),1,2,'#cfd6da');});
  /* the plate */
  const P=GRL_PLATE;ell(P.x,P.y+2,14,5,'#5f9a50');ell(P.x,P.y,13,5,'#cfd6da');ell(P.x,P.y-1,12,4,'#ffffff');ell(P.x,P.y,8,2,'#eef3f2');
  grl.fx.forEach(p=>{const k=(now-p.t)/1300,im=grlFishImg(p.f.id,Math.max(p.o.c[0],p.o.c[1]));
    if(k<.85)c.drawImage(im,P.x-Math.floor(im.width/2),P.y-4);
    c.font='8px "Pixelify Sans"';c.textAlign='center';c.textBaseline='top';const ty=Math.round(p.y-k*10);
    c.fillStyle=K;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])c.fillText(p.s,P.x+dx,ty+dy);c.fillStyle='#ffd23f';c.fillText(p.s,P.x,ty);});
  /* the board with your catch */
  R(1,103,47,33,'#8a5a36');R(2,102,45,33,'#c69f72');R(2,102,45,1,'#dab78c');R(2,134,45,1,'#8a5a36');R(2,114,45,1,'#b5aa93');R(2,124,45,1,'#b5aa93');
  const hb=grl.hold&&grl.hold.from==='board'&&grl.hold.moved?grl.hold:null;
  grlBoard().forEach(b=>{const im=fishImg(b.f.id),n=inBucket(visiting?tankFish():myFish(),b.f.id);c.drawImage(im,b.x-Math.floor(im.width/2),b.y-Math.floor(im.height/2));
    if(n>1){c.font='8px "Pixelify Sans"';c.textAlign='left';c.textBaseline='middle';c.fillStyle='#6b4430';c.fillText(n+'',b.x+Math.ceil(im.width/2)+1,b.y);}});
  if(hb){const im=fishImg(hb.f.id);c.drawImage(im,Math.round(hb.x)-Math.floor(im.width/2),Math.round(hb.y)-Math.floor(im.height/2));}
  c.restore();X=oX;}
/* for the tests */
window.__grill={open:()=>openGrillView(),put:i=>{const b=grlBoard()[i||0];if(b)grlPut(b.f,-1);},flip:i=>grlFlip(i),serve:i=>grlServe(i),
  cook:(i,s)=>{const o=grl&&grl.on[i];if(o)o.c[o.down]+=s*GRL_RATE;},state:()=>grl?{on:grl.on.map(o=>o&&{id:o.f.id,c:o.c.slice(),down:o.down}),board:grlBoard().map(b=>b.f.id)}:null,
  close:()=>closeGrillView(),coins:()=>wallet().n,
  stock:ids=>{const b=myFish();ids.forEach(id=>{b.c[id]=(b.c[id]||0)+1;});saveFish();}};
