/* The grill up close (Sisi, 15 Dec 2026: "Grill redesign", "wenn man drauf klickt Grill-Zoomansicht, dann grillen, muss man
   selber wenden"). Tapping the grill opens a close-up: the kettle grill seen from above, embers glowing under the grate, your
   catch on a board below, a plate on the right. Tap (or drag) a fish onto the grate; only the side facing down cooks. The
   side you see is the side that was down before: tap a fish to flip it, drag it to the plate when both sides are golden.
   Both sides golden pays the most, raw or burnt only 1 coin. Same bucket rules as before (grillUse in 10-fish.js).
   Its own canvas over everything like Serve, 180 px wide at a whole-number scale, Garden 72 colours. 16 Dec 2026 (Sisi:
   "nicht so klein und verpixelt"): finer and bigger, the fish smoothed three times over (Scale3x) so they keep their look. */
const GRL_W=180,GRL_H=330,GRL_RATE=1/4.5,GRL_SLOT=[[90,92],[90,120],[90,148]];
const GRL_GRATE={cx:90,cy:120,rx:74,ry:44},GRL_PLATE={x:146,y:274};
let grl=null;
function grlFish(){return FISH.filter(f=>inBucket(visiting?tankFish():myFish(),f.id));}
function openGrillView(){if(grl)return;
  const wrap=document.createElement('div');wrap.id='grlM';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Grill');
  const cv=document.createElement('canvas');wrap.appendChild(cv);
  const x=document.createElement('button');x.type='button';x.className='mx';x.textContent='×';x.setAttribute('aria-label','Close');x.onclick=closeGrillView;wrap.appendChild(x);
  document.body.appendChild(wrap);
  grl={wrap,cv,ctx:cv.getContext('2d'),on:[null,null,null],hold:null,fx:[],last:performance.now(),raf:0,tufts:[]};
  for(let i=0;i<30;i++)grl.tufts.push([Math.floor(Math.random()*GRL_W),Math.floor(Math.random()*GRL_H)]);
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
function grlBoard(){return grlFish().slice(0,6).map((f,i)=>({f,x:30+(i%2)*54,y:250+Math.floor(i/2)*26}));}
function grlAt(e){const r=grl.cv.getBoundingClientRect();return [(e.clientX-r.left)/grl.ps-grl.ox,(e.clientY-r.top)/grl.ps-grl.oy];}
function grlOnGrate(x,y){const dx=(x-GRL_GRATE.cx)/(GRL_GRATE.rx+8),dy=(y-GRL_GRATE.cy)/(GRL_GRATE.ry+8);return dx*dx+dy*dy<=1;}
function grlDown(e){if(!grl)return;e.preventDefault();const [x,y]=grlAt(e);
  for(let i=0;i<3;i++){const o=grl.on[i];if(o&&!o.hop&&Math.abs(x-GRL_SLOT[i][0])<28&&Math.abs(y-GRL_SLOT[i][1])<13){grl.hold={from:'grate',i,x,y,x0:x,y0:y,moved:false};return;}}
  for(const b of grlBoard())if(Math.abs(x-b.x)<26&&Math.abs(y-b.y)<12){grl.hold={from:'board',f:b.f,x,y,x0:x,y0:y,moved:false};return;}}
function grlMove(e){if(!grl||!grl.hold)return;const [x,y]=grlAt(e),h=grl.hold;h.x=x;h.y=y;if(Math.abs(x-h.x0)+Math.abs(y-h.y0)>8)h.moved=true;}
function grlUp(e){if(!grl||!grl.hold)return;const h=grl.hold;grl.hold=null;const [x,y]=grlAt(e);
  if(h.from==='board'){if(!h.moved||grlOnGrate(x,y))grlPut(h.f,h.moved?grlNearSlot(x,y):-1);return;}
  if(!h.moved){grlFlip(h.i);return;}
  if(Math.abs(x-GRL_PLATE.x)<36&&Math.abs(y-GRL_PLATE.y)<24)grlServe(h.i);}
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
  if(!quiet){grl.fx.push({t:performance.now(),x:GRL_PLATE.x,y:GRL_PLATE.y-40,s:'+'+coins,f,o});try{(gold?Sfx.yay:Sfx.pour)(.35);}catch(e){}}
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
/* Scale3x: three times bigger with the diagonals rounded, so a fish keeps its pixel look without the blocky steps */
function grlUp3(src){const w=src.width,h=src.height,d=src.getContext('2d').getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=w*3;o.height=h*3;
  const ox=o.getContext('2d'),od=ox.createImageData(w*3,h*3),D=od.data,P=(x,y)=>x<0||y<0||x>=w||y>=h?-1:(y*w+x),eq=(a,b)=>a<0||b<0?a===b:d[a*4]===d[b*4]&&d[a*4+1]===d[b*4+1]&&d[a*4+2]===d[b*4+2]&&d[a*4+3]===d[b*4+3];
  const put=(X,Y,i)=>{const k=(Y*w*3+X)*4;if(i<0){D[k+3]=0;return;}for(let c=0;c<4;c++)D[k+c]=d[i*4+c];};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const A=P(x-1,y-1),B=P(x,y-1),C=P(x+1,y-1),Dd=P(x-1,y),E=P(x,y),F=P(x+1,y),G=P(x-1,y+1),H=P(x,y+1),I=P(x+1,y+1);
    let r=[E,E,E,E,E,E,E,E,E];
    if(!eq(B,H)&&!eq(Dd,F)){r[0]=eq(Dd,B)?Dd:E;r[1]=(eq(Dd,B)&&!eq(E,C))||(eq(B,F)&&!eq(E,A))?B:E;r[2]=eq(B,F)?F:E;
      r[3]=(eq(Dd,B)&&!eq(E,G))||(eq(Dd,H)&&!eq(E,A))?Dd:E;r[5]=(eq(B,F)&&!eq(E,I))||(eq(H,F)&&!eq(E,C))?F:E;
      r[6]=eq(Dd,H)?Dd:E;r[7]=(eq(Dd,H)&&!eq(E,I))||(eq(H,F)&&!eq(E,G))?H:E;r[8]=eq(H,F)?F:E;}
    for(let j=0;j<9;j++)put(x*3+j%3,y*3+Math.floor(j/3),r[j]);}
  ox.putImageData(od,0,0);return o;}
function grlFishImg(id,c){const st=c<.35?0:c<.7?1:c<.95?2:c<=1.45?3:c<=1.75?4:5,k=id+st;if(grlCache[k])return grlCache[k];
  const cv=grlUp3(fishImg(id)),x=cv.getContext('2d');
  if(st){x.globalCompositeOperation='source-atop';
    x.fillStyle=['','rgba(223,168,104,.25)','rgba(201,155,92,.4)','rgba(201,155,92,.55)','rgba(138,90,54,.7)','rgba(59,42,34,.88)'][st];x.fillRect(0,0,cv.width,cv.height);
    if(st>=3){x.fillStyle=st>=5?'#1d1a22':'#5a3420';for(let i=8;i<cv.width-6;i+=8)x.fillRect(i,2,2,cv.height-4);}}
  return grlCache[k]=cv;}
function grlDraw(now){const c=grl.ctx,oX=X;X=c;c.setTransform(grl.k,0,0,grl.k,0,0);c.imageSmoothingEnabled=false;
  const t=now/1000;R(0,0,grl.W,grl.H,'#6f9f4a');
  c.save();c.translate(grl.ox,grl.oy);
  grl.tufts.forEach(([x,y])=>{R(x,y,1,3,'#82b05a');R(x+2,y+1,1,2,'#82b05a');});
  const G=GRL_GRATE,K='#2a2430';
  /* shadow and legs */
  ell(G.cx,G.cy+80,58,7,'#5f9a50');R(G.cx-48,G.cy+28,4,50,K);R(G.cx+44,G.cy+28,4,50,K);R(G.cx-2,G.cy+38,4,44,K);
  /* a red kettle: ink outline, rim, highlight, the dark inside */
  ell(G.cx,G.cy+8,G.rx+11,G.ry+14,K);ell(G.cx,G.cy+6,G.rx+9,G.ry+11,'#c96f6f');ell(G.cx,G.cy+2,G.rx+9,G.ry+8,'#d9483b');
  ell(G.cx,G.cy,G.rx+8,G.ry+6,'#e8506c');ell(G.cx,G.cy-1,G.rx+6,G.ry+4,'#f4a7b9');ell(G.cx,G.cy,G.rx+5,G.ry+3,'#e8506c');
  ell(G.cx,G.cy,G.rx+3,G.ry+1,'#4a3830');ell(G.cx,G.cy+2,G.rx,G.ry-1,'#3b2a22');
  /* embers, flickering */
  const step=Math.floor(t*5);
  for(let i=0;i<80;i++){const a=(i*137.5)%360*Math.PI/180,r=Math.sqrt((i*53%97)/97),ex=Math.round(G.cx+Math.cos(a)*r*(G.rx-6)),ey=Math.round(G.cy+2+Math.sin(a)*r*(G.ry-6)),k=(i+step)%5;
    R(ex,ey,3,2,k===0?'#ffd23f':k<3?'#f2a03a':k<4?'#d9483b':'#cf7652');}
  /* the grate */
  for(let y=G.cy-G.ry+5;y<=G.cy+G.ry-4;y+=7){const w=Math.round((G.rx-1)*Math.sqrt(Math.max(0,1-((y-G.cy)/G.ry)**2)));R(G.cx-w+2,y,2*w-3,2,'#cfd6da');R(G.cx-w+2,y+2,2*w-3,1,'#4a4552');}
  R(G.cx+G.rx+10,G.cy-2,5,4,K);R(G.cx+G.rx+15,G.cy-4,5,8,'#8a5a36');R(G.cx-G.rx-15,G.cy-2,5,4,K);R(G.cx-G.rx-20,G.cy-4,5,8,'#8a5a36');
  /* fish on the grate: you see the side that faced down before; it hops when you flip it */
  grl.on.forEach((o,i)=>{if(!o)return;const [sx,sy]=GRL_SLOT[i],h=grl.hold;
    let x=sx,y=sy,up=1-o.down;
    if(h&&h.from==='grate'&&h.i===i&&h.moved){x=Math.round(h.x);y=Math.round(h.y);}
    if(o.hop){const k=Math.min(1,(now-o.hop)/320);y-=Math.round(Math.sin(k*Math.PI)*20);if(k>=.5)up=o.down;}
    const im=grlFishImg(o.f.id,o.c[up]),flip=up===1;
    c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(im,-Math.floor(im.width/2),-Math.floor(im.height/2));c.restore();
    /* the side underneath tells you through the smoke: a wisp while it cooks, a sparkle when it is golden, grey puffs when it burns */
    const d=o.c[o.down],hw=Math.floor(im.width/2);
    if(!o.hop&&d>=.95&&d<=1.45&&step%4<2){R(x+hw+2,y-14,2,8,'#fff1a8');R(x+hw-1,y-11,8,2,'#fff1a8');R(x+hw+2,y-11,2,2,'#ffffff');}
    if(!o.hop&&d>1.45){const n=d>1.75?3:2,col=d>1.75?'#4a4552':'#cfd6da';for(let j=0;j<n;j++){const py=y-14-((step+j*3)%14),px=x-12+j*11;R(px,py,6,4,col);R(px+1,py-2,4,2,col);}}
    else if(!o.hop&&d>.3&&step%3===0)R(x-4,y-16-(step%6)*2,2,4,'#eef3f2');});
  /* the plate */
  const P=GRL_PLATE;ell(P.x,P.y+4,32,12,'#5f9a50');ell(P.x,P.y,31,12,'#cfd6da');ell(P.x,P.y-2,29,10,'#ffffff');ell(P.x,P.y,20,6,'#eef3f2');
  grl.fx.forEach(p=>{const k=(now-p.t)/1300,im=grlFishImg(p.f.id,Math.max(p.o.c[0],p.o.c[1]));
    if(k<.85)c.drawImage(im,P.x-Math.floor(im.width/2),P.y-Math.floor(im.height/2)-2);
    c.font='600 18px "Pixelify Sans"';c.textAlign='center';c.textBaseline='top';const ty=Math.round(p.y-k*20);
    c.fillStyle=K;for(const [dx,dy] of [[-2,0],[2,0],[0,-2],[0,2]])c.fillText(p.s,P.x+dx,ty+dy);c.fillStyle='#ffd23f';c.fillText(p.s,P.x,ty);});
  /* the board with your catch */
  const bn=Math.max(2,Math.ceil(grlBoard().length/2)),bh=bn*26+12;R(4,232,116,bh+3,'#8a5a36');R(6,229,114,bh+2,'#c69f72');R(6,229,114,2,'#dab78c');R(6,229+bh,114,2,'#8a5a36');for(let r=1;r<bn;r++)R(6,236+r*26,114,2,'#b5aa93');
  const hb=grl.hold&&grl.hold.from==='board'&&grl.hold.moved?grl.hold:null;
  grlBoard().forEach(b=>{const im=grlFishImg(b.f.id,0),n=inBucket(visiting?tankFish():myFish(),b.f.id);c.drawImage(im,b.x-Math.floor(im.width/2),b.y-Math.floor(im.height/2));
    if(n>1){c.font='600 13px "Pixelify Sans"';c.textAlign='left';c.textBaseline='middle';c.fillStyle='#6b4430';c.fillText(n+'',b.x+Math.ceil(im.width/2)+1,b.y+1);}});
  if(hb){const im=grlFishImg(hb.f.id,0);c.drawImage(im,Math.round(hb.x)-Math.floor(im.width/2),Math.round(hb.y)-Math.floor(im.height/2));}
  c.restore();X=oX;}
/* for the tests */
window.__grill={open:()=>openGrillView(),put:i=>{const b=grlBoard()[i||0];if(b)grlPut(b.f,-1);},flip:i=>grlFlip(i),serve:i=>grlServe(i),
  cook:(i,s)=>{const o=grl&&grl.on[i];if(o)o.c[o.down]+=s*GRL_RATE;},state:()=>grl?{on:grl.on.map(o=>o&&{id:o.f.id,c:o.c.slice(),down:o.down}),board:grlBoard().map(b=>b.f.id)}:null,
  close:()=>closeGrillView(),coins:()=>wallet().n,
  stock:ids=>{const b=myFish();ids.forEach(id=>{b.c[id]=(b.c[id]||0)+1;});saveFish();}};
