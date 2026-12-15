/* Serve: a little rush behind Ida's counter (Sisi, 14 Dec 2026: "so ähnlich wie das Eis-Spiel bei Panfu", own art and theme).
   Residents come to the counter and show a drink in a bubble, built in layers (coffee, milk, berry, cocoa) with something
   on top (cream, mint, a strawberry). You take a cup, tap the jars in order, add the topping, then tap the person.
   60 seconds against a goal; reaching it pays 15 coins, at most 3 rewarded rounds a day (Sisi OK, 14 Dec 2026).
   Strawberries on top only when your crate has berries or strawberries: each one served uses one (garden -> café).
   Its own canvas over everything, 195 game pixels wide, whole-number scale, Garden 72 colours. */
const SRV_W=195,SRV_H=400,SRV_GOAL=40,SRV_TIME=60,SRV_PAY=15,SRV_DAY=3;
const SRV_INK='#2a2430',SRV_PAP='#fffdf7';
const SRV_FILL={c:'#6b4430',m:'#f6ead2',b:'#f4a7b9',k:'#c69f72'};
const SRV_JARS=[['c','Coffee','#4a3830'],['m','Milk','#d9c4a3'],['b','Berry','#eba3bb'],['k','Cocoa','#a06c48']];
const SRV_TOPS=[['s','Berries'],['w','Cream'],['t','Mint']];
const SRV_SLOTX=[32,97,162];
let srv=null;
function srvDayKey(){return 'garden-serve-'+(myId||'me');}
function srvToday(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function srvPaidToday(){try{const o=JSON.parse(localStorage.getItem(srvDayKey()));return o&&o.d===srvToday()?o.n|0:0;}catch(e){return 0;}}
function srvMarkPaid(){try{localStorage.setItem(srvDayKey(),JSON.stringify({d:srvToday(),n:srvPaidToday()+1}));}catch(e){}}
/* berries in your crate (the bush's berries and strawberries both count) */
function srvBerries(){try{const b=vgMine().b||{};return (b.berry||0)+(b.straw||0);}catch(e){return 0;}}
function srvUseBerry(){try{const m=vgMine(),b=m.b;const k=b.berry?'berry':b.straw?'straw':null;if(!k)return;b[k]--;if(b[k]<=0)delete b[k];vgSave();}catch(e){}}
function srvSnd(k,a){try{Sfx[k](a);}catch(e){}}
/* Sisi 15 Dec 2026: a guest who leaves without a drink gives a soft grunt and a sigh (generated, no samples) */
function srvHuff(){try{if(document.hidden||!Snd.started())return;const c=Snd.get();if(!c||c.state!=='running')return;const t=c.currentTime+.02,o=c.createGain();o.gain.value=.5;o.connect(c.destination);
  const g1=c.createOscillator();g1.type='sawtooth';g1.frequency.setValueAtTime(140,t);g1.frequency.exponentialRampToValueAtTime(95,t+.2);
  const f1=c.createBiquadFilter();f1.type='bandpass';f1.frequency.value=520;f1.Q.value=2.5;const e1=c.createGain();e1.gain.setValueAtTime(.0001,t);e1.gain.linearRampToValueAtTime(.32,t+.03);e1.gain.exponentialRampToValueAtTime(.001,t+.22);
  g1.connect(f1);f1.connect(e1);e1.connect(o);g1.start(t);g1.stop(t+.25);
  const t2=t+.32,d=.8,b=c.createBuffer(1,Math.floor(c.sampleRate*d),c.sampleRate),dd=b.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
  const n=c.createBufferSource();n.buffer=b;const f2=c.createBiquadFilter();f2.type='bandpass';f2.Q.value=1.2;f2.frequency.setValueAtTime(1300,t2);f2.frequency.exponentialRampToValueAtTime(450,t2+d);
  const e2=c.createGain();e2.gain.setValueAtTime(.0001,t2);e2.gain.linearRampToValueAtTime(.22,t2+.18);e2.gain.exponentialRampToValueAtTime(.001,t2+d);n.connect(f2);f2.connect(e2);e2.connect(o);n.start(t2);n.stop(t2+d);
  const v=c.createOscillator();v.type='triangle';v.frequency.setValueAtTime(230,t2);v.frequency.exponentialRampToValueAtTime(150,t2+.6);const e3=c.createGain();e3.gain.setValueAtTime(.0001,t2);e3.gain.linearRampToValueAtTime(.05,t2+.15);e3.gain.exponentialRampToValueAtTime(.001,t2+.65);
  v.connect(e3);e3.connect(o);v.start(t2);v.stop(t2+.7);}catch(e){}}
function srvBuzz(k){try{buzz(k);}catch(e){}}

function openServe(){if(srv)return;
  const wrap=document.createElement('div');wrap.id='srvM';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-label','Serve');
  const cv=document.createElement('canvas');cv.id='srvC';wrap.appendChild(cv);document.body.appendChild(wrap);
  srv={wrap,cv,ctx:cv.getContext('2d'),ps:2,k:2,H:SRV_H,oy:0,mode:'start',t0:0,left:SRV_TIME,score:0,cust:[null,null,null],next:[0,.8,1.6],
    tray:[null,null],sel:-1,fx:[],tips:[0,0,0],shake:{},paid:false,used:[],raf:0,last:performance.now(),tickAt:0};
  srvFit();addEventListener('resize',srvFit);
  cv.addEventListener('pointerdown',srvDown);cv.addEventListener('pointermove',srvMove);cv.addEventListener('pointerup',srvUp);cv.addEventListener('pointercancel',srvUp);addEventListener('keydown',srvKey,true);
  srvSnd('click');srvLoop();}
function closeServe(){if(!srv)return;cancelAnimationFrame(srv.raf);removeEventListener('resize',srvFit);removeEventListener('keydown',srvKey,true);srv.wrap.remove();srv=null;}
function srvFit(){if(!srv)return;const vw=innerWidth,vh=innerHeight,dpr=Math.max(1,Math.round(devicePixelRatio||1));
  /* 15 Dec 2026 (Sisi: "sieht auf mobile nicht gut aus"): the scale comes from the width, so the game fills a phone; the
     wall above the bubbles gives way when the screen is short (up to 70 px), the bands run to both edges */
  let ps=Math.max(1,Math.floor(vw/SRV_W));while(ps>1&&Math.floor(vh/ps)<SRV_H-70)ps--;
  srv.ps=ps;srv.k=ps*dpr;srv.W=Math.floor(vw/ps);srv.H=Math.floor(vh/ps);srv.ox=Math.floor((srv.W-SRV_W)/2);
  srv.oy=srv.H>=SRV_H?Math.floor((srv.H-SRV_H)/2):Math.max(-70,srv.H-SRV_H);
  srv.cv.width=srv.W*srv.k;srv.cv.height=srv.H*srv.k;srv.cv.style.width=srv.W*ps+'px';srv.cv.style.height=srv.H*ps+'px';}

/* ---- the round ---- */
function srvStart(){Object.assign(srv,{mode:'play',t0:performance.now(),left:SRV_TIME,score:0,cust:[null,null,null],next:[.3,1.4,2.6],tray:[null,null],sel:-1,fx:[],paid:false,used:[],tips:[0,0,0]});srvSnd('yay');srvBuzz('double');}
function srvOrder(d){if(Math.random()<.25)return {l:[],t:null,c:Math.random()<.5?'s':'h'};const n=1+(Math.random()<.35+.45*d?1:0)+(Math.random()<.15+.4*d?1:0),l=[];
  for(let i=0;i<n;i++)l.push(SRV_JARS[Math.floor(Math.random()*4)][0]);
  const tops=['w','t'];if(srvBerries()>srv.used.filter(k=>k==='s').length)tops.push('s','s');
  return {l,t:Math.random()<.35+.3*d?tops[Math.floor(Math.random()*tops.length)]:null};}
function srvSpawn(i){const d=Math.min(1,(SRV_TIME-srv.left)/SRV_TIME),here=srv.cust.filter(Boolean).map(c=>c.k);
  const pool=TOWN.filter(r=>!here.includes(r.k));if(!pool.length)return;const R0=pool[Math.floor(Math.random()*pool.length)];
  const o=srvOrder(d);const pat=17-6*d+(o.c?2:o.l.length*2);srv.cust[i]={k:R0.k,look:R0.look,o,pat,left:pat,at:performance.now(),st:'wait'};srvSnd('door',.15);}
function srvTick(dt){const now=performance.now();
  if(srv.mode!=='play')return;
  srv.left=Math.max(0,SRV_TIME-(now-srv.t0)/1000);
  if(srv.left<=5&&srv.left>0&&now-srv.tickAt>1000){srv.tickAt=now;srvSnd('tick');}
  srv.cust.forEach((c,i)=>{
    if(!c){srv.next[i]-=dt;if(srv.next[i]<=0&&srv.left>4)srvSpawn(i);return;}
    if(c.st==='wait'){c.left-=dt;if(c.left<=0){c.st='sad';c.gone=now;srvHuff();}}
    else if(now-c.gone>700){srv.cust[i]=null;srv.next[i]=.6+Math.random()*1.4;}});
  if(srv.left<=0)srvEnd();}
function srvEnd(){for(let i=0;i<3;i++)srvTip(i,true);srv.mode='end';srv.endAt=performance.now();const win=srv.score>=SRV_GOAL;
  if(win&&srvPaidToday()<SRV_DAY){srvMarkPaid();srv.paid=true;try{earnCoins(SRV_PAY);}catch(e){}}
  srvSnd(win?'yay':'paper');srvBuzz(win?'win':'tap');}

/* ---- taps ---- */
function srvHit(x,y,b){return x>=b[0]&&x<b[0]+b[2]&&y>=b[1]&&y<b[1]+b[3];}
const srvJarBox=i=>[6+i*47,268,40,70],srvTopBox=i=>[6+i*47,350,40,44],SRV_BIN=[146,340,44,54],SRV_STACK=[150,224,38,38],SRV_CAKE=[104,216,44,44],SRV_DONE=[170,0,25,24];
const srvTrayBox=i=>[24+i*40,218,32,38],srvCustBox=i=>[SRV_SLOTX[i]-23,100,46,108];
function srvPt(e){const r=srv.cv.getBoundingClientRect();return [(e.clientX-r.left)/srv.ps,(e.clientY-r.top)/srv.ps];}
function srvDown(e){e.preventDefault();e.stopPropagation();if(!srv)return;
  const [ax,ay]=srvPt(e);if(ax>=srv.W-26&&ay<=24){srvSnd('paper',.25);closeServe();return;}const x=ax-srv.ox,y=ay-srv.oy;
  /* 15 Dec 2026 (Sisi: dragging a finished drink to a customer should work): press on a filled cup and drag it over */
  if(srv.mode==='play')for(let i=0;i<2;i++)if(srv.tray[i]&&(srv.tray[i].l.length||srv.tray[i].c)&&srvHit(x,y,srvTrayBox(i))){
    srv.drag={i,x0:x,y0:y,x,y,moved:false};try{srv.cv.setPointerCapture(e.pointerId);}catch(_){}break;}
  srvAct(x,y);}
function srvMove(e){if(!srv||!srv.drag)return;e.preventDefault();const [ax,ay]=srvPt(e),d=srv.drag;d.x=ax-srv.ox;d.y=ay-srv.oy;
  if(Math.abs(d.x-d.x0)+Math.abs(d.y-d.y0)>6)d.moved=true;}
function srvDropAt(x,y){for(let i=0;i<3;i++)if(Math.abs(x-SRV_SLOTX[i])<=32&&y>=90&&y<=216)return i;return -1;}
function srvUp(e){if(!srv||!srv.drag)return;const d=srv.drag;srv.drag=null;if(!d.moved||srv.mode!=='play'||!srv.tray[d.i])return;
  const c=srvDropAt(d.x,d.y);if(c>=0){srv.sel=d.i;srvServe(c);return;}
  if(srvHit(d.x,d.y,SRV_BIN)){srv.sel=d.i;srvBin();}}
window.__serveDragShow=(i,x,y)=>{if(srv)srv.drag={i,x0:0,y0:0,x,y,moved:true};};
window.__serveDrag=(i,x,y)=>{if(!srv)return;srv.drag={i,x0:0,y0:0,x,y,moved:true};srvUp({});};
function srvAct(x,y){
  if(srv.mode==='start'){if(srvHit(x,y,[50,150,95,110]))srvStart();return;}
  if(srv.mode==='end'){if(performance.now()-srv.endAt<500)return;if(srvHit(x,y,[38,236,54,40]))srvStart();else if(srvHit(x,y,[103,236,54,40])){srvSnd('paper',.25);closeServe();}return;}
  for(let i=0;i<4;i++)if(srvHit(x,y,srvJarBox(i)))return srvPour(SRV_JARS[i][0],i);
  for(let i=0;i<3;i++)if(srvHit(x,y,srvTopBox(i)))return srvTop(SRV_TOPS[i][0],i);
  if(srvHit(x,y,SRV_BIN))return srvBin();
  if(srvHit(x,y,SRV_STACK))return srvCup();
  if(srvHit(x,y,SRV_CAKE))return srvCake(y<SRV_CAKE[1]+19?'s':'h');
  for(let i=0;i<2;i++)if(srvHit(x,y,srvTrayBox(i))){if(srv.tray[i]){srv.sel=i;srvSnd('click');srvBuzz('tick');}else srvCup();return;}
  for(let i=0;i<3;i++)if(srv.tips[i]&&srvHit(x,y,srvTipBox(i)))return srvTip(i);
  for(let i=0;i<3;i++)if(srvHit(x,y,srvCustBox(i)))return srvServe(i);}
function srvKey(e){if(!srv)return;const k=e.key.toLowerCase(),m={'1':()=>srvPour('c',0),'2':()=>srvPour('m',1),'3':()=>srvPour('b',2),'4':()=>srvPour('k',3),
    q:()=>srvTop('s',0),z:()=>srvCake('s'),x:()=>srvCake('h'),w:()=>srvTop('w',1),e:()=>srvTop('t',2),' ':()=>srv.mode==='play'?srvCup():srvStart(),backspace:()=>srvBin(),delete:()=>srvBin(),
    j:()=>srvServe(0),k:()=>srvServe(1),l:()=>srvServe(2),tab:()=>{if(srv.tray[1-srv.sel])srv.sel=1-srv.sel;},escape:()=>closeServe()};
  e.stopPropagation();if(m[k]){e.preventDefault();if(srv.mode==='play'||k===' '||k==='escape')m[k]();}}
function srvBad(key){srv.shake[key]=performance.now();srvSnd('err');srvBuzz('double');}
function srvCup(){if(srv.mode!=='play')return false;const i=srv.tray.indexOf(null);if(i<0){srvBad('stack');return false;}
  srv.tray[i]={l:[],t:null,at:performance.now()};srv.sel=i;srvSnd('click');srvBuzz('tick');return true;}
/* Sisi 15 Dec 2026: "auch Kuchen, nicht nur Getränke": a slice from the cake stand goes on a plate on the tray
   (top tier strawberry cake 's', bottom tier chocolate 'h'); an empty selected cup makes room for it */
function srvCake(k){if(srv.mode!=='play')return;let i=srv.sel>=0&&srv.tray[srv.sel]&&!srv.tray[srv.sel].l.length&&!srv.tray[srv.sel].c?srv.sel:srv.tray.indexOf(null);
  if(i<0){srvBad('cake');return;}srv.tray[i]={l:[],t:null,c:k,at:performance.now()};srv.sel=i;srv.shake.cake=-performance.now();srvSnd('pop');srvBuzz('tick');}
function srvCurCup(){if(srv.sel<0||!srv.tray[srv.sel]){if(!srvCup())return null;}return srv.tray[srv.sel];}
function srvPour(k,i){if(srv.mode!=='play')return;const c=srvCurCup();if(!c)return;
  if(c.c||c.l.length>=3||c.t){srvBad('jar'+i);return;}c.l.push(k);c.pourAt=performance.now();srv.shake['jar'+i]=-performance.now();
  srvSnd('plop',.5+c.l.length*.2);srvBuzz('tick');}
function srvTop(k,i){if(srv.mode!=='play')return;const c=srv.sel>=0?srv.tray[srv.sel]:null;
  if(!c||c.c||!c.l.length||c.t){srvBad('top'+i);return;}
  if(k==='s'&&srvBerries()<=srv.used.filter(q=>q==='s').length){srvBad('top'+i);return;}
  c.t=k;c.topAt=performance.now();srvSnd('pop');srvBuzz('tick');}
function srvBin(){if(srv.mode!=='play')return;if(srv.sel<0||!srv.tray[srv.sel]){srvBad('bin');return;}
  srv.tray[srv.sel]=null;srv.sel=srv.tray.findIndex(Boolean);srv.shake.bin=-performance.now();srvSnd('paper',.4);srvBuzz('tap');}
function srvServe(i){if(srv.mode!=='play')return;const cu=srv.cust[i];if(!cu||cu.st!=='wait')return;
  const c=srv.sel>=0?srv.tray[srv.sel]:null;if(!c||!(c.l.length||c.c)){srvBad('c'+i);return;}
  const ok=(c.c||null)===(cu.o.c||null)&&c.l.length===cu.o.l.length&&c.l.every((q,j)=>q===cu.o.l[j])&&(c.t||null)===(cu.o.t||null);
  if(!ok){srvBad('c'+i);cu.left=Math.max(.5,cu.left-3);return;}
  const pts=(c.c?6:3*c.l.length)+(c.t?2:0)+Math.ceil(3*cu.left/cu.pat);srv.tips[i]+=pts;srv.tipAt=performance.now();
  if(c.t==='s'){srv.used.push('s');srvUseBerry();}
  srv.tray[srv.sel]=null;srv.sel=srv.tray.findIndex(Boolean);cu.st='happy';cu.gone=performance.now();
  srvSnd('pop');srvBuzz('double');}
/* Sisi 15 Dec 2026: a happy customer leaves coins on the counter; tap them to collect (left-overs go in at the end) */
const srvTipBox=i=>[SRV_SLOTX[i]-18,188,36,28];
function srvTip(i,quiet){const v=srv.tips[i];if(!v)return false;srv.tips[i]=0;srv.score+=v;
  srv.fx.push({x:SRV_SLOTX[i],y:180,t:performance.now(),s:'+'+v});if(!quiet){srvSnd('coin');srvBuzz('tick');}return true;}

/* ---- drawing ---- */
function srvLoop(){if(!srv)return;const now=performance.now(),dt=Math.min(.1,(now-srv.last)/1000);srv.last=now;srvTick(dt);if(!srv)return;srvDraw(now);srv.raf=requestAnimationFrame(srvLoop);}
function srvBox(x,y,w,h,fill,line){R(x+1,y,w-2,h,line);R(x,y+1,w,h-2,line);R(x+2,y+1,w-4,h-2,fill);R(x+1,y+2,w-2,h-4,fill);}
function srvText(s,x,y,sz,col,al,outline){const c=X;c.font=sz+'px "Pixelify Sans"';c.textAlign=al||'left';c.textBaseline='top';
  if(outline){c.fillStyle=SRV_INK;for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])c.fillText(s,x+dx,y+dy);}c.fillStyle=col||SRV_INK;c.fillText(s,x,y);}
function srvCoin(x,y){R(x+1,y,5,7,'#c99b5c');R(x,y+1,7,5,'#c99b5c');R(x+1,y+1,5,5,'#ffd23f');R(x+3,y+2,1,3,'#c99b5c');}
function srvItemDraw(x,y,it,sel,sc,grow){if(it.c)srvSliceDraw(x,y,it.c,sel,sc);else srvCupDraw(x,y,it.l,it.t,sel,sc,grow);}
function srvSliceDraw(x,y,k,sel,sc){const K=SRV_INK,w=12*sc,h=16*sc,u=sc;
  if(sel)R(x-2,y+h-9*u-2,w+4,9*u+4,'#ffd23f');
  const py=y+h-3*u;R(x-u,py,w+2*u,2*u+1,K);R(x,py+1,w,2*u-1,SRV_PAP);R(x+u,py+2*u,w-2*u,1,K);R(x,py+2*u-1,w,1,'#cfd6da');   /* the plate */
  const sx=x+2*u,sw=8*u,sy=py-6*u,sp=k==='s'?'#f6ead2':'#c69f72',cr=k==='s'?'#fffdf7':'#a06c48',ic=k==='s'?'#f4a7b9':'#8a5a36';
  R(sx-1,sy-1,sw+2,6*u+1,K);R(sx,sy,sw,6*u,sp);R(sx,sy+2*u,sw,u,cr);R(sx,sy,sw,u+1,ic);R(sx,sy,1,6*u,shade(sp,.15));   /* the slice: sponge, cream, icing */
  if(k==='s'){R(sx+3*u-1,sy-3*u-1,3*u+2,3*u+1,K);R(sx+3*u,sy-3*u,3*u,3*u-1,'#e8506c');R(sx+4*u,sy-4*u,u,u+1,'#4f9e43');R(sx+3*u+1,sy-2*u,1,1,'#ffd23f');}
  else{R(sx+3*u-1,sy-2*u-1,3*u+2,2*u+1,K);R(sx+3*u,sy-2*u,3*u,2*u,'#fffdf7');R(sx+4*u,sy-3*u,u,u,'#e8506c');}}
/* a glass cup, layers from the bottom; sc 1 or 2; grow: 0..1 for the newest layer */
function srvCupDraw(x,y,ls,top,sel,sc,grow){const u=sc,w=12*u,H=13*u,K=SRV_INK,P=SRV_PAP,lh=3*u;
  /* 15 Dec 2026, round 3 (Sisi: "Tassen sehen hässlich aus"): a short glass with a pink lip, a little pink handle and
     a pink saucer; the drink in three layers from the bottom, the empty glass cream, not grey */
  const ins=r=>r>=H-u?2*u:r>=H-3*u?u:0,bot=y+H;
  if(sel){const fx=x-3*u,fy=y-3,fw=w+6*u,fh=H+3*u+4;R(fx,fy,fw,2,'#ffd23f');R(fx,fy+fh-2,fw,2,'#ffd23f');R(fx,fy,2,fh,'#ffd23f');R(fx+fw-2,fy,2,fh,'#ffd23f');}
  R(x+w,y+3*u-1,2*u,1,K);R(x+w+2*u,y+3*u,1,5*u,K);R(x+w,y+8*u,2*u,1,K);R(x+w,y+3*u,2*u,u,'#f4a7b9');R(x+w+u,y+4*u,u,3*u,'#f4a7b9');R(x+w,y+7*u,2*u,u,'#f4a7b9');
  R(x+w,y+4*u,u,1,K);R(x+w+u-1,y+4*u,1,3*u,K);R(x+w,y+7*u-1,u,1,K);
  R(x-1,y-1,w+2,1,K);
  for(let r=0;r<H;r++){const i=ins(r);R(x+i-1,y+r,1,1,K);R(x+w-i,y+r,1,1,K);
    const fromBot=H-1-r;let col=P;const li=Math.floor(fromBot/lh);if(li<ls.length){let hh=lh;if(li===ls.length-1&&grow!==undefined)hh=Math.max(1,Math.round(lh*grow));if(fromBot-li*lh<hh)col=SRV_FILL[ls[li]];}
    if(r<u)col='#f4a7b9';R(x+i,y+r,w-2*i,1,col);if(r>=u&&r<H-u&&i===0&&col===P)R(x+1,y+r,1,1,'#eef3f2');}
  R(x-2*u-1,bot,w+4*u+2,u+2,K);R(x-2*u,bot+1,w+4*u,u,'#f4a7b9');R(x-u,bot+1,w+2*u,1,'#eba3bb');R(x+2*u,bot,w-4*u,1,K);   /* the saucer */
  if(u>1)R(x+3,y+u+2,1,5,P);
  const m=x+Math.floor(w/2),h=H;
  if(top==='s'){R(m-3*sc,y-4*sc,6*sc,5*sc,SRV_INK);R(m-2*sc,y-3*sc,4*sc,3*sc,'#d9483b');R(m-sc,y-5*sc,2*sc,2*sc,'#4f9e43');R(m-sc,y-2*sc,1,1,'#ffd23f');}
  if(top==='w'){const u=sc,bl=[[x+u,y-2*u,4*u,3*u],[m-2*u,y-4*u,4*u,4*u],[x+w-5*u,y-2*u,4*u,3*u]];   /* whipped cream: three soft puffs (no peak: Sisi saw a baby bottle) */
    bl.forEach(([bx,by,bw,bh])=>{R(bx,by-1,bw,bh+2,SRV_INK);R(bx-1,by,bw+2,bh,SRV_INK);});R(x,y-u,w,u+1,SRV_INK);
    bl.forEach(([bx,by,bw,bh])=>{R(bx,by,bw,bh+1,SRV_PAP);});R(x+1,y-u+1,w-2,u,SRV_PAP);bl.forEach(([bx,by])=>R(bx+1,by+1,u,1,'#fffdf7'));R(x+2,y,w-4,1,'#eef3f2');}
  if(top==='t'){R(m-sc,y-5*sc,4*sc,4*sc,SRV_INK);R(m,y-4*sc,2*sc,2*sc,'#4f9e43');R(m+sc,y-6*sc,2*sc,2*sc,'#84bc52');}}
function srvDraw(now){const c=srv.ctx,H=srv.H,oy=srv.oy,ox=srv.ox,WW=srv.W,X0=-ox,oX=X;X=c;c.setTransform(srv.k,0,0,srv.k,0,0);c.imageSmoothingEnabled=false;
  const P=SRV_PAP,K=SRV_INK,sh=k=>{const t=srv.shake[k];if(!t)return 0;const e=now-Math.abs(t);if(e>220)return 0;return t>0?Math.round(Math.sin(e/18)*2):-Math.round(2*(1-e/220));};
  /* the wall (Sisi: cuter): peach wallpaper with little pink hearts, a striped awning along the top, a white shelf,
     a mint wainscot behind the people */
  c.save();c.translate(ox,oy);const top=-oy;R(X0,top,WW,H,'#fde4d0');
  const hrt=(x,y,col)=>{R(x,y,2,1,col);R(x+3,y,2,1,col);R(x,y+1,5,2,col);R(x+1,y+3,3,1,col);R(x+2,y+4,1,1,col);};
  for(let y=Math.ceil((top+26)/22)*22-4;y<144;y+=22){const j=Math.round((y+4)/22);for(let x=X0-((X0%22)+22)%22-22+((j%2+2)%2)*11;x<X0+WW;x+=22)hrt(x+3,y,'#f4a7b9');}
  const aw=top,sw=12;for(let x=X0-((X0%(2*sw))+2*sw)%(2*sw)-2*sw,i=0;x<X0+WW;x+=sw,i++){const col=(((x/sw)%2)+2)%2?'#fffdf7':'#f4a7b9';
    R(x,aw,sw,18,col);R(x+1,aw+18,sw-2,2,col);R(x+3,aw+20,sw-6,1,col);R(x,aw+18,1,1,K);R(x+sw-1,aw+18,1,1,K);R(x+1,aw+20,2,1,K);R(x+sw-3,aw+20,2,1,K);R(x+3,aw+21,sw-6,1,K);}
  R(X0,aw+3,WW,1,'#eba3bb');
  if(top<40){R(20,58,155,4,K);R(21,58,153,2,'#fffdf7');R(21,60,153,1,'#cfd6da');R(36,62,2,4,K);R(157,62,2,4,K);
    const mug=(x,col)=>{R(x,51,7,7,K);R(x+1,52,5,5,col);R(x+1,52,1,4,'#fffdf7');R(x+7,53,2,1,K);R(x+8,53,1,3,K);R(x+7,55,2,1,K);};
    const pot=x=>{R(x,52,7,6,K);R(x+1,53,5,4,'#f4a7b9');R(x+1,46,2,6,'#84bc52');R(x+3,43,2,9,'#4f9e43');R(x+5,47,2,5,'#8fd17c');R(x+3,41,2,2,'#ff5fa8');};
    pot(26);mug(40,'#a8e0da');mug(52,'#c9a6e8');mug(64,'#f2d16b');pot(92);mug(108,'#f4a7b9');mug(120,'#a8e0da');mug(132,'#fffdf7');pot(150);mug(164,'#c9a6e8');}
  R(X0,150,WW,3,K);R(X0,151,WW,1,'#fffdf7');R(X0,153,WW,56,'#a8e0da');for(let x=X0-((X0%12)+12)%12;x<X0+WW;x+=12)R(x,156,1,50,'#fffdf7');
  /* the customers and their bubbles */
  const heart=(x,y,on)=>{const col=on?'#e8506c':'#f6ead2';R(x,y,2,1,col);R(x+3,y,2,1,col);R(x,y+1,5,2,col);R(x+1,y+3,3,1,col);R(x+2,y+4,1,1,col);};
  srv.cust.forEach((cu,i)=>{if(!cu)return;const x=SRV_SLOTX[i]+sh('c'+i),age=(now-cu.at)/1000;
    let dy=age<.3?Math.round((1-age/.3)*30):0;if(cu.st!=='wait'){const e=(now-cu.gone)/700;dy=cu.st==='happy'?-Math.round(Math.sin(Math.min(1,e*2)*Math.PI)*6):Math.round(e*40);}
    const fy=(cu.k==='pia'?220:216)+dy;
    drawAvatar(c,x,fy,cu.look,{frame:0,raw:true,t:now/1000,shadow:false,blink:((now/1000+i)%4)<.12});
    if(cu.st==='happy'){const e=(now-cu.gone)/700;heart(x-2,fy-46-Math.round(e*10),true);}
    if(cu.st!=='wait'||age<.25)return;
    const bx=x-22,by=118,bw=44,bh=60;srvBox(bx-1,by-1,bw+2,bh+2,P,K);
    R(x-3,by+bh,7,1,P);R(x-3,by+bh+1,1,1,K);R(x+3,by+bh+1,1,1,K);R(x-2,by+bh+1,5,1,P);R(x-2,by+bh+2,1,1,K);R(x+2,by+bh+2,1,1,K);R(x-1,by+bh+2,3,1,P);R(x-1,by+bh+3,3,1,K);
    srvItemDraw(x-13,by+12,cu.o,false,2);
    const n=Math.ceil(cu.left/cu.pat*5),low=cu.left/cu.pat<.34&&Math.floor(now/250)%2;for(let j=0;j<5;j++)heart(bx+5+j*7,by+bh-9,j<n&&!(low&&j===n-1));});
  /* counter (Sisi: no drawer): a white top, a pink front with a cream scallop, a mint tray, a stack of cups */
  R(X0,207,WW,9,K);R(X0,208,WW,6,'#fffdf7');R(X0,213,WW,1,'#cfd6da');
  R(X0,216,WW,46,'#f4a7b9');for(let x=X0-((X0%8)+8)%8;x<X0+WW;x+=8){R(x,216,8,2,'#fffdf7');R(x+1,218,6,1,'#fffdf7');R(x+2,219,4,1,'#fffdf7');}
  for(let y=228,j=0;y<258;y+=14,j++)for(let x=X0-((X0%16)+16)%16+(j%2)*8;x<X0+WW;x+=16)R(x+3,y,2,2,'#eba3bb');R(X0,261,WW,2,K);
  srvBox(18,220,84,38,'#a8e0da',K);R(20,222,80,1,'#fffdf7');
  const dg=srv.drag&&srv.drag.moved?srv.drag:null;
  srv.tray.forEach((cu,i)=>{const [x,y]=srvTrayBox(i);if(!cu||(dg&&dg.i===i)){R(x+6,y+16,20,14,'#fffdf7');R(x+5,y+17,22,12,'#fffdf7');R(x+7,y+18,18,10,'#eef3f2');return;}
    const g0=cu.pourAt?Math.min(1,(now-cu.pourAt)/160):undefined,pop=cu.at&&now-cu.at<120?1:0;srvItemDraw(x+5,y+6+pop,cu,i===srv.sel,2,g0);});
  {const s=sh('cake'),cx=126+(s>0?s:0),b=s<0?s:0;   /* the cake stand: strawberry cake on top, chocolate below */
    R(cx-1,236+b,3,22,K);R(cx,237+b,1,20,'#cfd6da');R(cx-6,257,13,2,K);
    R(cx-20,248+b,41,3,K);R(cx-19,248+b,39,1,SRV_PAP);R(cx-17,239+b,35,9,K);R(cx-16,240+b,33,8,'#c69f72');R(cx-16,240+b,33,3,'#8a5a36');R(cx-16,244+b,33,1,'#a06c48');
    for(let j=0;j<5;j++)R(cx-14+j*7,238+b,3,2,'#fffdf7');
    R(cx-14,233+b,29,3,K);R(cx-13,233+b,27,1,SRV_PAP);R(cx-11,224+b,23,9,K);R(cx-10,225+b,21,8,'#f6ead2');R(cx-10,225+b,21,3,'#f4a7b9');R(cx-10,229+b,21,1,'#fffdf7');
    for(let j=0;j<3;j++){const sx=cx-8+j*7;R(sx,220+b,5,5,K);R(sx+1,221+b,3,3,'#e8506c');R(sx+2,219+b,1,2,'#4f9e43');}}
  {const s=sh('stack');for(let i=0;i<4;i++){const y=250-i*7,x=158+s,col=['#f4a7b9','#a8e0da','#c9a6e8','#f2d16b'][i];
    R(x+2,y,18,1,K);R(x+1,y+1,20,7,K);R(x,y+7,22,1,K);R(x+3,y+1,16,1,'#fffdf7');R(x+2,y+2,18,5,'#fffdf7');R(x+2,y+5,18,1,col);R(x+3,y+2,1,3,'#eef3f2');}}
  srv.tips.forEach((v,i)=>{if(!v)return;const n=Math.min(4,1+Math.floor(v/5)),x=SRV_SLOTX[i],b=Math.round(Math.sin(now/200+i));
    for(let j=0;j<n;j++){const cx=x-13+j*6,cy=200-(j%2)*4;R(cx+1,cy,9,9,K);R(cx,cy+1,11,7,K);R(cx+1,cy+1,9,7,'#ffd23f');R(cx+2,cy+1,7,1,'#f2d16b');R(cx+5,cy+3,1,3,'#dfa868');R(cx+2,cy+7,7,1,'#dfa868');}
    if(Math.floor(now/400)%2)R(x+12,191+b,1,3,'#fffdf7'),R(x+11,192+b,3,1,'#fffdf7');});
  /* work top: cream and peach checks, a pink shelf for the jars */
  R(X0,263,WW,H-oy-263,'#fde4d0');R(X0,263,WW,2,'#f6ead2');   /* plain, so the jars stand out (Sisi: not clear where the jars are) */
  R(X0,317,WW,7,K);R(X0,318,WW,5,'#eba3bb');R(X0,318,WW,1,'#f4a7b9');
  /* 15 Dec 2026, round 2 (Sisi: the jars looked like baby bottles): wide round-bellied jars, a gingham cloth over the
     whole top tied with a string, the drink three quarters up with a soft wave, a little paper label with a heart */
  SRV_JARS.forEach(([k,word,dk],i)=>{const x=6+i*47,y=272+(sh('jar'+i)<0?sh('jar'+i):0),w=40,sx=x+(sh('jar'+i)>0?sh('jar'+i):0),lid=['#f4a7b9','#a8e0da','#c9a6e8','#f2d16b'][i],F=SRV_FILL[k];
    const bt=y+10,bh=34,ins=r=>r<2?3:r<4?1:r>=bh-2?3:r>=bh-4?1:0;
    for(let r=0;r<bh;r++){const n=ins(r);R(sx+n,bt+r,w-2*n,1,K);}
    R(sx+4,bt-1,w-8,1,K);R(sx+4,bt+bh,w-8,1,K);
    for(let r=0;r<bh;r++){const n=ins(r)+1;let col=r<9?'#fffdf7':F;if(r===9)col=(Math.floor((sx+i)/3)%2)?F:'#fffdf7';if(r===10)col=dk;R(sx+n,bt+r,w-2*n,1,col);}
    for(let j=0;j<6;j++)R(sx+5+j*6,bt+9,3,1,F);   /* the wave */
    R(sx+4,bt+12,2,bh-17,'#fffdf7');R(sx+7,bt+12,1,5,'#fffdf7');   /* shine */
    R(sx+13,bt+17,15,11,K);R(sx+14,bt+18,13,9,'#fffdf7');R(sx+13,bt+17,1,1,F);R(sx+27,bt+17,1,1,F);R(sx+13,bt+27,1,1,F);R(sx+27,bt+27,1,1,F);
    {const hx=sx+18,hy=bt+20;R(hx,hy,2,1,lid);R(hx+3,hy,2,1,lid);R(hx,hy+1,5,2,lid);R(hx+1,hy+3,3,1,lid);R(hx+2,hy+4,1,1,lid);}
    R(sx+1,y+1,w-2,9,K);R(sx,y+3,w,6,K);R(sx+2,y+2,w-4,7,lid);R(sx+1,y+4,w-2,4,lid);   /* the cloth */
    for(let gy=0;gy<4;gy++)for(let gx=0;gx<9;gx++)if((gx+gy)%2)R(sx+2+gx*4,y+2+gy*2,2,2,'#fffdf7');
    R(sx+3,y+9,w-6,1,K);R(sx+2,y+10,w-4,1,K);R(sx+3,y+11,w-6,1,'#cf7652');R(sx+w-9,y+10,3,4,'#cf7652');R(sx+w-6,y+11,2,4,'#cf7652');   /* the string and its bow ends */
    srvText(word,x+w/2,326,10,K,'center');});
  const bowl=(x,i,fill,word,off)=>{const y=356,s=sh('top'+i);x+=s;R(x+2,y+18,32,2,'#d9c4a3');
    R(x,y+8,36,2,K);R(x+1,y+10,34,4,K);R(x+3,y+14,30,3,K);R(x+7,y+17,22,2,K);
    R(x+1,y+9,34,4,P);R(x+3,y+13,30,2,'#eef3f2');R(x+7,y+15,22,2,'#cfd6da');R(x+3,y+11,30,1,'#a8e0da');
    if(!off)fill(x+18,y+8);srvText(word,x-s+18,y+26,10,off?'#9f9ca2':K,'center');};
  const berriesLeft=srvBerries()-srv.used.filter(q=>q==='s').length;
  bowl(8,0,(x,y)=>{[[-10,-2],[-3,-4],[4,-2],[-7,-7],[1,-8]].slice(0,Math.max(1,Math.min(5,berriesLeft))).forEach(([dx,dy])=>{R(x+dx,y+dy,7,6,K);R(x+dx+1,y+dy+1,5,4,'#d9483b');R(x+dx+2,y+dy,3,1,'#4f9e43');R(x+dx+2,y+dy+2,1,1,'#ffd23f');R(x+dx+4,y+dy+3,1,1,'#ffd23f');});},'Berries',berriesLeft<=0);
  bowl(55,1,(x,y)=>{const pf=[[x-12,y-6,9,7],[x-5,y-10,10,10],[x+3,y-6,9,7]];pf.forEach(([a,b,w,h])=>{R(a,b-1,w,h+1,K);R(a-1,b,w+2,h,K);});pf.forEach(([a,b,w,h])=>R(a,b,w,h,P));pf.forEach(([a,b])=>R(a+2,b+1,2,1,'#fffdf7'));R(x-11,y-1,22,1,'#eef3f2');},'Cream');
  bowl(102,2,(x,y)=>{[[-11,-5,'#4f9e43'],[-4,-8,'#84bc52'],[3,-6,'#4f9e43'],[-7,-2,'#84bc52'],[1,-2,'#5c9a3c']].forEach(([dx,dy,col])=>{R(x+dx,y+dy,8,5,K);R(x+dx+1,y+dy+1,6,3,col);R(x+dx+2,y+dy+2,4,1,'#2f7a3a');});},'Mint');
  {const x=152+(sh('bin')>0?sh('bin'):0),y=346+(sh('bin')<0?sh('bin'):0);R(x+2,y+6,28,22,K);R(x+3,y+7,26,20,'#a8e0da');R(x+4,y+8,2,18,'#fffdf7');
    R(x,y+2,32,6,K);R(x+1,y+3,30,4,'#fffdf7');R(x+12,y-1,8,4,K);R(x+13,y,6,2,'#fffdf7');hrt(x+14,y+14,'#f4a7b9');srvText('Bin',168,382,10,K,'center');}
  /* the drink you are dragging follows the finger; the customer under it bobs up */
  if(dg&&srv.tray[dg.i]){const cu=srv.tray[dg.i],hx=srvDropAt(dg.x,dg.y);if(hx>=0&&srv.cust[hx]&&srv.cust[hx].st==='wait')hrt(SRV_SLOTX[hx]-2,174+Math.round(Math.sin(now/120)),'#e8506c');
    srvItemDraw(Math.round(dg.x)-12,Math.round(dg.y)-20,cu,true,2);}
  /* points flying up */
  srv.fx=srv.fx.filter(f=>now-f.t<900);srv.fx.forEach(f=>{const e=(now-f.t)/900;srvText(f.s,f.x,Math.round(f.y-e*24),11,'#ffd23f','center',true);});
  /* the top line: coins against the goal, the clock, the way out */
  c.save();c.translate(-ox,-oy);srvCoin(6,7);srvText(srv.score+' / '+SRV_GOAL,17,5,11,P,'left',true);
  {const t=Math.ceil(srv.left),s=Math.floor(t/60)+':'+String(t%60).padStart(2,'0'),hot=srv.mode==='play'&&srv.left<=5;const cx=WW-77;R(cx,5,11,11,K);R(cx+1,6,9,9,hot?'#f2d16b':P);R(cx+5,7,1,4,K);R(cx+5,10,3,1,K);srvText(s,cx+14,5,11,hot?'#ffd23f':P,'left',true);}
  {const bx=WW-21;srvBox(bx,3,17,17,P,K);for(let i=0;i<7;i++){R(bx+5+i,8+i,2,1,K);R(bx+11-i,8+i,2,1,K);}}c.restore();   /* × closes */
  /* start and end cards: stickers, one word each */
  if(srv.mode!=='play'){X.globalAlpha=.35;R(X0,-oy,WW,H,'#2a2430');X.globalAlpha=1;}
  if(srv.mode==='start'){const x=50,y=150,b=Math.round(Math.sin(now/300)*1);srvBox(x,y+b,95,110,P,K);srvCupDraw(x+35,y+16+b,['c','m'],'w',false,2);
    srvText('Goal '+SRV_GOAL,x+47,y+60+b,11,K,'center');srvCoin(x+30,y+78+b);srvText('+'+SRV_PAY,x+40,y+76+b,11,K,'left');srvText('Start',x+47,y+92+b,12,'#cf7652','center');}
  if(srv.mode==='end'){const win=srv.score>=SRV_GOAL,x=30,y=130;srvBox(x,y,135,152,P,K);
    srvText(win?'Goal!':'So close',x+67,y+12,14,win?'#4f9e43':'#cf7652','center');
    srvText(srv.score+' / '+SRV_GOAL,x+67,y+34,11,K,'center');
    if(srv.paid){srvCoin(x+50,y+58);srvText('+'+SRV_PAY,x+60,y+56,12,K,'left');}
    for(let i=0;i<5;i++){const on=srv.score>=SRV_GOAL*(i+1)/5;heart(x+50+i*7,y+80,on);}
    srvBox(38,236,54,40,P,K);srvCupDraw(58,242,['c'],null,false,1);srvText('Again',65,262,10,K,'center');
    srvBox(103,236,54,40,P,K);{const dx=124,dy=243;R(dx,dy,9,13,K);R(dx+1,dy+1,7,12,'#8a5a36');R(dx+6,dy+7,1,1,'#ffd23f');}srvText('Done',130,262,10,K,'center');}
  c.restore();X=oX;}
window.__serve=()=>srv?{mode:srv.mode,score:srv.score,left:Math.round(srv.left),cust:srv.cust.map(c=>c&&c.st==='wait'?{k:c.k,l:c.o.l.join(''),t:c.o.t,c:c.o.c||null}:null),tray:srv.tray.map(c=>c&&{l:c.l.join(''),t:c.t,c:c.c||null}),tips:srv.tips.slice(),sel:srv.sel,paid:srv.paid}:null;
window.__serveAct=(x,y)=>srv&&srvAct(x,y);   /* tests: tap a spot in the game's own pixels */
window.__serveEnd=()=>{if(srv){srv.t0-=SRV_TIME*1000;}};

/* in the café: a speech-bubble sticker over the espresso machine says you can play (Sisi: "man sollte sehen, dass man ein
   Minigame spielen kann"). Room pixels; a tap on it opens the game at once. */
const SRV_PIN={x:CF_MACH+8,y:-26,w:28,h:30};
function srvPinBox(){return [SRV_PIN.x-2,SRV_PIN.y-2,SRV_PIN.x+SRV_PIN.w+2,SRV_PIN.y+SRV_PIN.h+6];}
function srvPinTap(lx,ly){const b=srvPinBox();if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){openServe();return true;}return false;}
function srvPinDraw(t){const K=SRV_INK,P=SRV_PAP,b=Math.round(Math.sin(t*2.2)),x=SRV_PIN.x,y=SRV_PIN.y+b,w=SRV_PIN.w,h=SRV_PIN.h;
  srvBox(x-1,y-1,w+2,h+2,P,K);
  const m=x+Math.floor(w/2);R(m-3,y+h,7,1,P);R(m-3,y+h+1,1,1,K);R(m+3,y+h+1,1,1,K);R(m-2,y+h+1,5,1,P);R(m-2,y+h+2,1,1,K);R(m+2,y+h+2,1,1,K);R(m-1,y+h+2,3,1,P);R(m-1,y+h+3,3,1,K);
  const ux=x+9,uy=y+5;R(ux,uy,10,13,K);R(ux+1,uy+1,8,11,'#eef3f2');R(ux+1,uy+8,8,4,'#5a3420');R(ux+1,uy+5,8,3,'#f6ead2');R(ux+1,uy+1,1,4,P);
  R(ux+10,uy+3,2,1,K);R(ux+11,uy+3,1,5,K);R(ux+10,uy+7,2,1,K);R(ux+3,uy-2,4,3,K);R(ux+4,uy-1,2,1,'#d9483b');
  if(Math.floor(t*1.5)%3===0){R(x+3,y+4,1,1,'#ffd23f');R(x+w-5,y+6,2,1,'#ffd23f');R(x+w-4,y+5,1,3,'#ffd23f');}
  srvText('Serve',m,y+h-10,8,K,'center');}
window.__servePin=()=>{const b=srvPinBox();return [Math.round((RX+(b[0]+b[2])/2)*S),Math.round((RY+(b[1]+b[3])/2)*S)];};
window.__serveScore=n=>{if(srv)srv.score=n;};
