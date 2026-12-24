/* ================= cosy polish: light and shadow in the cottage =================
   Palette: warm cream, muted lavender, dusty pink, walnut brown. Everything stays pixel art. */
const PAL={cream:'#fbf1dc',cream2:'#f3e2c2',lav:'#b9a7cf',lavD:'#8f7fae',pink:'#d9a0ae',pinkD:'#b97a8c',wal:'#6b4430',walD:'#4a2e20',ink:'#2a2430'};

/* ---- pointing with a mouse or trackpad (Sisi, 3 Dec 2026, like Panfu): what you can tap shows a hand cursor and a small
   card saying what it is; in the arcade the thing lights up too, and a game's card shows its picture, a line about it
   and who is playing. Phones have no hover: there the prompt at the bottom says it once you stand next to something. ---- */
let houseHover=null,hovMX=-1,hovMY=-1,hovMouse=false,hovKey='',hlCv=null;
cvs.addEventListener('pointermove',e=>{hovMouse=e.pointerType==='mouse';hovMX=e.clientX;hovMY=e.clientY;});
cvs.addEventListener('pointerleave',()=>{hovMX=-1;});
const hovTag=document.createElement('div');hovTag.className='hovtag';hovTag.hidden=true;document.body.appendChild(hovTag);
function hovList(){if(scene!=='house')return [];return hroom===0?HOBJ.filter(o=>!o.own||!visiting):hroom===1?KOBJ:hroom===2?AOBJ:hroom===3?TH_OBJ:hroom===4?WD_OBJ:hroom===5?(idaP.hidden&&!cfLineOn()?CF_OBJ:[]):[];}   // no labels over the café while you talk to Ida or a line is being read (Vera, 10 Dec)
function hovFrame(){
  let o=null;
  if(hovMouse&&hovMX>=0&&!document.querySelector('.modal.show')&&!(typeof hfDrag!=='undefined'&&hfDrag&&hfDrag.moved)){const lx=hovMX/S-RX,ly=hovMY/S-RY;o=hovList().find(q=>lx>q.box[0]&&lx<q.box[2]&&ly>q.box[1]&&ly<q.box[3])||null;}
  if(o!==houseHover){houseHover=o;cvs.style.cursor=o?'pointer':'';}
  if(!o||o.quiet){if(!hovTag.hidden){hovTag.hidden=true;hovKey='';}return;}   // quiet things (the café's seats) get the hand cursor, no card
  const G=o.g&&GAMES.find(q=>q.k===o.g),live=G&&G.live?G.live():'',name=G?G.n:o.label;
  const sub=G?G.s||'':o.sub||'',key=[name,sub,live].join('|');   // the same short line as in the games menu
  if(key!==hovKey){hovKey=key;hovTag.textContent='';hovTag.classList.toggle('big',!!G);
    if(G&&GART[o.g]){const cv=document.createElement('canvas');cv.width=48;cv.height=30;try{GART[o.g](cv.getContext('2d'));}catch(e){}hovTag.appendChild(pxCanvas(cv));}
    const tx=document.createElement('div');tx.className='hovt';tx.appendChild(pgEl('b','',name));if(sub)tx.appendChild(pgEl('span','',sub));if(live)tx.appendChild(pgEl('em','',live));
    hovTag.appendChild(tx);hovTag.hidden=false;}
  // whole pixels, centred over the thing and just above it (below it when the top buttons are in the way)
  const w=hovTag.offsetWidth,h=hovTag.offsetHeight,cx=(RX+(o.box[0]+o.box[2])/2)*S;
  let x=Math.round(cx-w/2),y=Math.round((RY+o.box[1])*S-h-8);if(y<64)y=Math.round((RY+o.box[3])*S+8);
  hovTag.style.left=clamp(x,6,innerWidth-w-6)+'px';hovTag.style.top=clamp(y,6,innerHeight-h-6)+'px';
}
// the thing under the pointer lights up: it is drawn once more on its own layer, added on top a little brighter, and
// gets a light outline one pixel wide around its solid pixels (only near its box, so it stays cheap)
let hlRing=null;
function hovGlow(fn,t,box){
  const W_=W,H_=H;if(!hlCv||hlCv.width!==W_||hlCv.height!==H_){hlCv=document.createElement('canvas');hlCv.width=W_;hlCv.height=H_;}
  const hx=hlCv.getContext('2d',{willReadFrequently:true}),t0=g.getTransform(),tr={a:t0.a/HD,b:t0.b/HD,c:t0.c/HD,d:t0.d/HD,e:t0.e/HD,f:t0.f/HD};hx.setTransform(1,0,0,1,0,0);hx.clearRect(0,0,W_,H_);hx.setTransform(tr.a,tr.b,tr.c,tr.d,tr.e,tr.f);hx.imageSmoothingEnabled=false;
  const keep=X;X=hx;try{fn(t);}catch(e){}X=keep;hx.setTransform(1,0,0,1,0,0);
  const x0=clamp(Math.floor(tr.e+box[0]-8),0,W_-1),y0=clamp(Math.floor(tr.f+box[1]-8),0,H_-1),w=Math.min(W_-x0,Math.ceil(box[2]-box[0]+16)),h=Math.min(H_-y0,Math.ceil(box[3]-box[1]+16));
  g.save();g.setTransform(HD,0,0,HD,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.3+.12*Math.sin(t*4);g.drawImage(hlCv,0,0);
  if(w>2&&h>2){const d=hx.getImageData(x0,y0,w,h).data,ring=hx.createImageData(w,h),q=ring.data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&d[(b*w+a)*4+3]>200;
    for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(!on(a,b)&&(on(a-1,b)||on(a+1,b)||on(a,b-1)||on(a,b+1))){const k=(b*w+a)*4;q[k]=255;q[k+1]=253;q[k+2]=247;q[k+3]=230;}
    if(!hlRing)hlRing=document.createElement('canvas');hlRing.width=w;hlRing.height=h;hlRing.getContext('2d').putImageData(ring,0,0);
    g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(hlRing,x0,y0);}
  g.restore();
}
function drawHouseFocus(){} // the corner brackets were removed again (Sisi didn't like them); the cursor still shows what you can tap

/* ---- soft shadows under the furniture, drawn on the floor before the furniture ---- */
function drawHouseShadows(){g.globalAlpha=.16;const o=id=>hbDraw(id);   /* each moves with its furniture (10-coins.js) */
  [['shelf',20,67,15,3],['desk',70,77,30,3],['night',111+HDX,65,11,2],['ward',174+HDX,69,18,3],['rec',19,151+HDY,13,3],['plant',178+HDX,164+HDY,10,2]].forEach(([id,x,y,a,b])=>{const [dx,dy]=o(id);ell(x+dx,y+dy,a,b,'#3a2416');});g.globalAlpha=1;}

/* ---- warm light: lamp, candle, screen, fairy lights and tree glow softly; the window throws light in by day ---- */
function drawHouseLight(t,nt){
  // palette colours only (13 Dec 2026): no see-through glows any more; the lamp, candle, screen and fairy lights are lit in their
  // own drawings (painted light, the right choice for a cosy room)
}

/* ---------- zoom in the garden (Sisi, 7 Dec 2026): two fingers on a touch screen, smooth, not in jumps. While the
   fingers move, the finished picture is simply stretched around you (hard pixels, no smoothing); when they let go, the
   game redraws at the nearest whole-number scale and glides the small rest. On a computer nothing zooms (Sisi: "as before"). ---------- */
{const pts=new Map();let d0=0,f=1,ax=0,ay=0,live=false,S0=1;
 const els=()=>[direct?cvs:out,worldEl,typeof tagBox!=='undefined'?tagBox:null].filter(Boolean);
 const put=(o,tr,tn)=>els().forEach(el=>{el.style.transformOrigin=o;el.style.transition=tn||'none';el.style.transform=el===worldEl&&!tr?worldEl.dataset.cam||'':el===worldEl?tr+' '+(worldEl.dataset.cam||''):tr;});
 const dist=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
 const dpr=()=>realDpr();
 const inRoom=()=>zoomWhere()==='f'||zoomWhere()==='c';   // the forest and the café: rooms with their own view
 const zoomAt=()=>inRoom()?[(RX+av.x)*S,(RY+av.y)*S]:[(VX+av.x)*S,(OY+av.y-camR)*S];   // where you stand on the screen
 function zoomEnd(){if(!live)return;live=false;
   const want=S0*f,n=Math.round(want*dpr())-baseK;setZoom(n);
   if(inRoom()){roomOrigin();const ax1=(RX+av.x)*S,ay1=(RY+av.y)*S,r=want/S;   // the forest and the café: their own view
     put(ax1+'px '+ay1+'px','translate('+(ax-ax1).toFixed(1)+'px,'+(ay-ay1).toFixed(1)+'px) scale('+r.toFixed(4)+')');
     requestAnimationFrame(()=>requestAnimationFrame(()=>{put(ax1+'px '+ay1+'px','','transform .18s ease-out');setTimeout(()=>{if(!live){put('','');zoomBusy=false;}},220);}));return;}
   const cr=Math.round(clamp(camY,0,Math.max(0,TH-H))),cx=W<CW?Math.round(camXf):0,ax1=(OX-cx+av.x)*S,ay1=(OY+av.y-cr)*S,r=want/S;
   worldEl.dataset.cam='translate('+snapPx(-cx*S)+','+snapPx(-cr*S)+')';
   put(ax1+'px '+ay1+'px','translate('+(ax-ax1).toFixed(1)+'px,'+(ay-ay1).toFixed(1)+'px) scale('+r.toFixed(4)+')');
   requestAnimationFrame(()=>requestAnimationFrame(()=>{put(ax1+'px '+ay1+'px','','transform .18s ease-out');setTimeout(()=>{if(!live){put('','');zoomBusy=false;}},220);}));}
 cvs.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pts.size===2&&zoomWhere()){d0=dist();f=1;S0=S;live=d0>10;zoomBusy=live;av.target=null;[ax,ay]=zoomAt();out.style.imageRendering='pixelated';}},true);   // hard pixels while it stretches; resize() sets it again afterwards
 cvs.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(live&&pts.size===2){f=clamp(dist()/d0,(baseK+zoomMin())/dpr()/S0,3*baseK/dpr()/S0);put(ax+'px '+ay+'px','scale('+f.toFixed(4)+')');}},true);
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)zoomEnd();};cvs.addEventListener('pointerup',up,true);cvs.addEventListener('pointercancel',up,true);
 ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>{e.preventDefault();},{passive:false}));
 /* the phone's own zoom stays off everywhere (Sisi, 16 Dec 2026: zoomed into the alpaca screen by accident and couldn't
    get out): no double-tap zoom (CSS touch-action), no two-finger zoom, and if Safari zoomed in anyway it springs back
    as soon as the fingers let go (the viewport is set again) */
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault();},{passive:false});
 if(window.visualViewport){const vm=document.querySelector('meta[name=viewport]'),vc=vm&&vm.content;let vt=0;
   const back=()=>{if(!vm||visualViewport.scale<=1.01)return;vm.content=vc+', minimum-scale=1';setTimeout(()=>{vm.content=vc;},60);};
   visualViewport.addEventListener('resize',()=>{clearTimeout(vt);vt=setTimeout(back,500);});}
 window.__zoom=n=>{if(n!==undefined)setZoom(n);return {n:zoomN,S,W,camX:camXr,busy:zoomBusy};};
 window.__pinch=(k)=>{d0=100;f=k;S0=S;live=true;zoomBusy=true;[ax,ay]=zoomAt();zoomEnd();return window.__zoom();};}

/* ================= the top-right buttons as little pixel stickers ================= */
// Sisi, 8 Dec 2026: the grey boxes ("ugly, doesn't fit the rest of the game"): each button is a small drawn sticker like the
// map at the bottom right, no box, an ink outline traced around the drawing and a hard shadow. 2 CSS px per art pixel.
function hudSticker(draw){const n=18,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
  const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,w,h);};draw(P);
  const d=x.getImageData(0,0,n,n),a=d.data,on=(i,j)=>i>=0&&j>=0&&i<n&&j<n&&a[(j*n+i)*4+3]>0,ink=[];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))ink.push([i,j]);
  x.fillStyle='#2a2430';ink.forEach(([i,j])=>x.fillRect(i,j,1,1));
  // centred in its square, so every sticker has the same footprint and the gaps look even (Sisi, 8 Dec 2026)
  const e=x.getImageData(0,0,n,n).data;let x0=n,y0=n,x1=-1,y1=-1;for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(e[(j*n+i)*4+3]>0){x0=Math.min(x0,i);y0=Math.min(y0,j);x1=Math.max(x1,i);y1=Math.max(y1,j);}
  if(x1<0)return c.toDataURL();const o=document.createElement('canvas');o.width=o.height=n;o.getContext('2d').drawImage(c,Math.floor((n-(x1-x0+1))/2)-x0,Math.floor((n-(y1-y0+1))/2)-y0);return o.toDataURL();}
const HUD_ART={
  bGardens:P=>{   // two friends, one a little behind the other
    P(9,0,4,1,'#3a2a26');P(8,1,6,4,'#3a2a26');P(9,3,4,4,'#e9b48a');P(8,3,1,2,'#3a2a26');P(13,3,1,2,'#3a2a26');P(10,4,1,1,'#2a2430');P(12,4,1,1,'#2a2430');
    P(10,7,2,1,'#e9b48a');P(8,8,6,6,'#e8768c');P(9,8,1,1,'#f4a7b9');
    P(1,4,7,3,'#c9803a');P(1,6,1,3,'#c9803a');P(7,6,1,3,'#c9803a');P(2,6,5,4,'#f5cfa8');P(2,5,2,1,'#e0a060');P(3,7,1,1,'#2a2430');P(5,7,1,1,'#2a2430');P(2,8,1,1,'#f4a7b9');P(6,8,1,1,'#f4a7b9');
    P(4,10,1,1,'#f5cfa8');P(1,11,7,4,'#6bb35c');P(2,11,1,1,'#8fd17c');},
  bAdd:P=>{   // a sprout in its pot, with a sparkle
    P(3,10,10,2,'#d97f48');P(5,10,6,1,'#6b4a2e');P(4,12,8,3,'#c66a3a');P(5,12,1,2,'#d98a5a');
    P(7,5,1,5,'#3c8a3a');P(4,5,3,2,'#6bb35c');P(4,5,1,1,'#8fd17c');P(8,3,3,2,'#6bb35c');P(10,3,1,1,'#8fd17c');
    P(13,0,1,3,'#f2c94c');P(12,1,3,1,'#f2c94c');},
  bMusic:P=>{   // two notes
    P(1,10,4,3,'#e8506c');P(8,8,4,3,'#e8506c');P(2,10,1,1,'#ffb3c4');P(9,8,1,1,'#ffb3c4');
    P(4,3,1,8,'#e8506c');P(11,1,1,8,'#e8506c');P(4,3,4,2,'#e8506c');P(8,2,4,2,'#e8506c');P(5,3,2,1,'#ff8fa6');},
  bHome:P=>{   // a little cottage with a red roof (Sisi, 8 Dec 2026: the Home button as a pixel house)
    P(2,7,12,8,'#f6e7c8');P(2,7,12,1,'#fffdf7');P(11,8,3,7,'#e6d0a8');
    for(let i=0;i<7;i++)P(1+i,6-i,14-2*i,1,i%2?'#d9644a':'#c9503a');P(7,0,2,1,'#e88a6a');P(11,1,2,4,'#9a5a46');
    P(6,10,4,5,'#4f8a5a');P(6,10,4,1,'#6fae7c');P(9,12,1,1,'#f2c94c');P(3,9,2,2,'#9fd4e8');P(11,9,2,2,'#9fd4e8');P(0,15,16,1,'#6bb35c');},
  chatBtn:P=>{   // a speech bubble with three dots
    P(1,2,14,9,'#b7a6ef');P(2,1,12,1,'#b7a6ef');P(2,11,12,1,'#b7a6ef');P(3,12,3,2,'#b7a6ef');P(3,14,1,1,'#b7a6ef');
    P(2,2,10,1,'#d8ceff');P(4,6,2,2,'#fffdf7');P(7,6,2,2,'#fffdf7');P(10,6,2,2,'#fffdf7');P(13,4,1,6,'#9a82d8');},
  bShop:P=>{   /* a little market stall: striped awning, two posts, a counter with an apple and a coin (Sisi, 19 Dec 2026: the shop was only behind the coin number) */
    for(let i=0;i<7;i++)P(1+2*i,1,2,4,i%2?'#fffdf7':'#d9644a');P(1,1,14,1,'#c9503a');
    for(let i=0;i<7;i++)P(1+2*i,5,2,1,i%2?'#e6d0a8':'#c9503a');
    P(2,6,12,4,'#f6e7c8');P(3,6,10,1,'#e6d0a8');P(2,6,1,4,'#9a6a3e');P(13,6,1,4,'#9a6a3e');
    P(4,8,2,2,'#e8506c');P(4,8,1,1,'#ffb3c4');P(5,7,1,1,'#3c8a3a');P(9,8,2,2,'#f2c94c');P(10,9,1,1,'#c9962a');
    P(1,10,14,1,'#c9925e');P(1,11,14,4,'#b07a4a');P(2,12,3,1,'#9a6a3e');P(9,13,4,1,'#9a6a3e');},
  bHelp:P=>{   // a little wooden sign with a question mark
    P(0,1,14,8,'#b07a4a');P(0,1,14,1,'#c9925e');P(2,7,3,1,'#9a6a3e');P(9,3,3,1,'#9a6a3e');P(6,9,2,5,'#7a4f33');P(4,14,6,1,'#6bb35c');
    const q='#fffdf7';P(5,2,4,1,q);P(4,3,1,2,q);P(9,3,1,2,q);P(8,5,1,1,q);P(7,6,1,1,q);P(7,8,1,1,q);}};
(function(){const css=document.createElement('style');let t='';
  for(const id in HUD_ART){const b=document.getElementById(id);if(!b)continue;b.classList.add('hst');[...b.childNodes].forEach(n=>{if(n.nodeType===3||n.tagName==='SVG'||n.tagName==='svg'||n.tagName==='SPAN')n.remove();});t+=`#${id}.hst{background-image:url(${hudSticker(HUD_ART[id])})}`;}
  css.textContent=t;document.head.appendChild(css);})();
// the top-right stickers on a phone (Sisi, 9 Dec 2026: "a bit more space, or slightly smaller"): a little smaller, with
// more room between them. The size is a whole number of screen pixels per sticker pixel (18 of them), so they never blur:
// 30 CSS px on a 3x iPhone (5 screen pixels each), 27 on a 2x screen (3 each).
function hstSize(){const d=typeof realDpr==='function'?realDpr():(devicePixelRatio||1),k=Math.max(1,Math.round(29*d/18));
  document.documentElement.style.setProperty('--hstz',(k*18/d)+'px');}
hstSize();addEventListener('resize',hstSize);
/* ================= Help: what you can do, as stickers with one word each ================= */
/* Sisi, 14 Dec 2026 ("simpler, clearer what you can do"): seven paragraphs became six pictures, like the level card. Same
   sticker language as the top-right buttons (hudSticker: ink outline, 2 CSS px per art pixel). */
const HELP_ART=[
  ['Sow',P=>{   /* a sprout in a little mound of soil */
    P(2,11,12,4,'#8a5a3c');P(3,10,10,1,'#8a5a3c');P(4,11,8,1,'#a06c48');P(4,13,1,1,'#6e4632');P(10,12,1,1,'#6e4632');
    P(7,4,2,7,'#3c8a3a');P(3,4,4,3,'#6bb35c');P(3,4,2,1,'#8fd17c');P(9,2,4,3,'#6bb35c');P(11,2,2,1,'#8fd17c');}],
  ['Water',P=>{   /* a watering can, its spout up to the right */
    P(2,7,9,7,'#5b9bd5');P(2,7,9,1,'#9fd4e8');P(9,8,2,6,'#3f6fae');P(4,4,5,1,'#3f6fae');P(3,5,1,2,'#3f6fae');P(9,5,1,2,'#3f6fae');
    P(11,9,2,2,'#5b9bd5');P(12,8,2,2,'#5b9bd5');P(13,7,2,2,'#5b9bd5');P(14,5,2,2,'#3f6fae');
    P(0,8,2,1,'#3f6fae');P(0,9,1,3,'#3f6fae');P(0,12,2,1,'#3f6fae');}],
  ['Harvest',P=>{   /* a carrot with its greens */
    P(6,5,5,3,'#e8873a');P(6,8,4,3,'#e8873a');P(7,11,3,2,'#e8873a');P(7,13,2,1,'#e8873a');P(8,14,1,1,'#e8873a');
    P(6,5,1,3,'#f2a65a');P(9,8,1,3,'#c9662a');P(8,9,1,1,'#c9662a');P(7,6,1,1,'#c9662a');
    P(7,1,1,4,'#3c8a3a');P(8,0,1,5,'#6bb35c');P(9,1,2,1,'#6bb35c');P(10,2,1,3,'#3c8a3a');P(5,2,2,1,'#6bb35c');P(6,3,1,2,'#6bb35c');}],
  ['Fish',P=>{   /* a fish */
    P(3,6,8,5,'#e8873a');P(4,5,6,1,'#e8873a');P(4,11,6,1,'#e8873a');P(4,5,5,1,'#f2a65a');P(3,6,2,2,'#f2a65a');
    P(11,7,1,3,'#c9662a');P(12,5,1,7,'#c9662a');P(13,4,1,2,'#c9662a');P(13,10,1,2,'#c9662a');
    P(5,7,1,1,'#2a2430');P(8,8,1,2,'#c9662a');P(6,12,3,1,'#c9662a');}],
  ['Café',P=>{   /* a cup with steam */
    P(2,8,10,5,'#fffdf7');P(3,13,8,1,'#fffdf7');P(2,8,10,1,'#a06c48');P(10,9,2,4,'#e6d0a8');
    P(12,9,2,1,'#fffdf7');P(13,10,1,2,'#fffdf7');P(12,12,1,1,'#fffdf7');P(0,14,14,1,'#e6d0a8');
    P(5,2,1,2,'#d9c4a3');P(6,4,1,2,'#d9c4a3');P(8,1,1,2,'#d9c4a3');P(9,3,1,2,'#d9c4a3');}],
  ['Shop',P=>{   /* a gold coin */
    P(4,2,8,12,'#f2c94c');P(2,4,12,8,'#f2c94c');P(3,3,10,10,'#f2c94c');P(4,3,3,1,'#fff1a8');P(3,4,1,3,'#fff1a8');
    P(11,10,1,2,'#c9962a');P(9,12,3,1,'#c9962a');P(12,7,1,4,'#c9962a');P(7,5,2,6,'#c9962a');P(6,5,1,1,'#c9962a');}]];
(function(){const g=document.getElementById('hGrid');if(!g)return;
  HELP_ART.forEach(([w,d])=>{const c=document.createElement('div');c.className='hcell';const i=document.createElement('img');i.src=hudSticker(d);i.alt='';
    const b=document.createElement('b');b.textContent=w;c.append(i,b);g.appendChild(c);});})();
/* the two ways to reach the garden keeper as stickers too (Sisi, 15 Dec 2026: "Feature Request verspielt, nicht so
   langweilig"): a dandelion to make a wish (ideas) and a letter with a heart (write to the keeper). The buttons keep
   their full names as labels (screen readers, tests). */
const HELP_LINKS={
  bIdeas:['Wish',P=>{   /* a shooting star with a rainbow tail: make a wish */
    const y='#ffd23f',o=8,q=1;P(o+3,q,1,2,y);P(o,q+2,7,1,y);P(o+1,q+3,5,1,y);P(o+2,q+4,3,1,y);P(o+1,q+5,2,1,y);P(o+4,q+5,2,1,y);
    P(o+2,q+2,2,1,'#fff1a8');P(o+3,q+1,1,1,'#fff1a8');P(o+4,q+4,1,1,'#dfa868');
    P(6,8,3,2,'#f4a7b9');P(4,10,3,2,'#c9a6e8');P(2,12,3,2,'#9fc4ef');P(1,6,1,1,'#ffd23f');P(4,14,1,1,'#ffd23f');}],
  bKeeper:['Letter',P=>{   /* an envelope, sealed with a heart */
    P(1,4,14,10,'#fffdf7');P(1,13,14,1,'#e6d0a8');
    P(1,4,1,1,'#d9c4a3');P(2,5,1,1,'#d9c4a3');P(3,6,1,1,'#d9c4a3');P(4,7,1,1,'#d9c4a3');P(5,8,1,1,'#d9c4a3');P(6,9,4,1,'#d9c4a3');
    P(14,4,1,1,'#d9c4a3');P(13,5,1,1,'#d9c4a3');P(12,6,1,1,'#d9c4a3');P(11,7,1,1,'#d9c4a3');P(10,8,1,1,'#d9c4a3');
    P(6,8,1,1,'#e8506c');P(9,8,1,1,'#e8506c');P(6,9,4,1,'#e8506c');P(7,10,2,1,'#e8506c');P(7,8,2,1,'#e8506c');P(6,8,1,1,'#ff8fa6');}]};
(function(){for(const id in HELP_LINKS){const b=document.getElementById(id);if(!b)continue;const [w,d]=HELP_LINKS[id];
  b.setAttribute('aria-label',b.textContent.trim());b.className='acell hlk';b.textContent='';
  const i=document.createElement('img');i.src=hudSticker(d);i.alt='';const t=document.createElement('b');t.textContent=w;b.append(i,t);}})();
/* ================= "+ Add": stickers with one word each ================= */
/* Sisi, 14 Dec 2026: no sentence, no Cancel (× or a tap beside closes it). Every button in the card becomes a sticker cell;
   the button keeps its full name as its label (screen readers, tests). A new button with no art here shows its word only:
   give it a drawing in ADD_ART. */
const ADD_ART={
  aPlant:['Plant',P=>{   /* a tulip */
    P(7,8,2,7,'#3c8a3a');P(3,10,4,2,'#6bb35c');P(4,9,2,1,'#8fd17c');P(9,11,4,2,'#6bb35c');P(10,10,2,1,'#8fd17c');
    P(4,2,8,6,'#e8506c');P(5,1,2,1,'#e8506c');P(9,1,2,1,'#e8506c');P(5,8,6,1,'#c9384e');P(5,2,2,3,'#ff8fa6');P(7,0,2,3,'#e8506c');P(10,3,1,4,'#c9384e');}],
  aTodo:['To-do',P=>{   /* a paper note on a peg */
    P(3,3,10,12,'#fffdf7');P(3,14,10,1,'#e6d0a8');P(12,4,1,10,'#e6d0a8');P(6,0,4,5,'#a06c48');P(6,0,4,1,'#c9925e');
    P(5,7,6,1,'#5a5560');P(5,9,5,1,'#5a5560');P(5,11,6,1,'#5a5560');}],
  aArr:['Move',P=>{   /* a cross of four arrows */
    P(7,2,2,12,'#5b9bd5');P(2,7,12,2,'#5b9bd5');P(6,1,4,2,'#5b9bd5');P(7,0,2,1,'#5b9bd5');P(6,13,4,2,'#5b9bd5');P(7,15,2,1,'#5b9bd5');
    P(1,6,2,4,'#5b9bd5');P(0,7,1,2,'#5b9bd5');P(13,6,2,4,'#5b9bd5');P(15,7,1,2,'#5b9bd5');P(7,2,1,5,'#9fd4e8');P(2,7,5,1,'#9fd4e8');}],
  aHouse:['House',P=>{   /* a little cottage, red roof */
    P(2,8,12,7,'#f6e7c8');P(2,8,12,1,'#fffdf7');P(11,9,3,6,'#e6d0a8');
    for(let i=0;i<7;i++)P(1+i,7-i,14-2*i,1,i%2?'#d9644a':'#c9503a');P(11,2,2,4,'#9a5a46');
    P(6,11,4,4,'#4f8a5a');P(6,11,4,1,'#6fae7c');P(3,10,2,2,'#9fd4e8');P(11,10,2,2,'#9fd4e8');}],
  aStyle:['Style',P=>{   /* a house, half cottage, half neon: the garden changes its style (Sisi, 24 Dec 2026, variant B) */
    P(1,7,7,1,'#d9483b');P(2,6,6,1,'#d9483b');P(3,5,5,1,'#d9483b');P(4,4,4,1,'#d9483b');P(5,3,3,1,'#d9483b');P(6,2,2,1,'#d9483b');
    P(8,2,2,1,'#6a3aa0');P(8,3,3,1,'#6a3aa0');P(8,4,4,1,'#6a3aa0');P(8,5,5,1,'#6a3aa0');P(8,6,6,1,'#6a3aa0');P(8,7,7,1,'#ff5fa8');
    P(2,8,6,7,'#fffdf7');P(8,8,6,7,'#221a42');P(4,10,2,2,'#4b9bd6');P(10,10,2,2,'#ff5fa8');P(6,12,4,3,'#8a5a36');P(8,12,2,3,'#a8e0da');P(2,15,12,1,'#3c8a3a');P(7,2,2,13,'#2a2430');P(7,1,2,1,'#ffd23f');}],
  aPath:['Paths',P=>{P(1,3,6,13,'#dab78c');P(6,3,1,13,'#caa476');P(6,9,9,5,'#dab78c');P(6,13,9,1,'#caa476');P(3,6,1,1,'#caa476');P(10,11,2,1,'#caa476');P(0,0,16,3,'#8fd17c');P(9,4,6,4,'#8fd17c');}],
  aSell:['Sell',P=>{   /* a wheelbarrow with vegetables: wheel at the front left, handles to the back right */
    P(1,7,10,1,'#c9925e');P(1,8,10,2,'#a06c48');P(2,10,8,1,'#a06c48');P(3,11,6,1,'#6e4632');
    P(2,4,3,3,'#e8873a');P(5,3,3,4,'#6bb35c');P(6,3,1,1,'#8fd17c');P(8,5,2,2,'#e8506c');
    P(11,8,2,1,'#6e4632');P(13,7,3,1,'#6e4632');P(9,12,1,3,'#6e4632');
    P(1,11,4,4,'#3a2a26');P(2,12,2,2,'#8b8490');}],
  aHouse:['House',P=>{   /* a little house: red roof, cream wall, door and a window (10-house.js) */
    P(11,1,2,4,'#a99a8a');P(7,1,2,1,'#c0573a');P(5,2,6,1,'#dd7a40');P(4,3,8,1,'#dd7a40');P(3,4,10,1,'#dd7a40');P(2,5,12,1,'#dd7a40');P(1,6,14,1,'#c0573a');
    P(6,3,3,1,'#f0965a');P(2,7,12,8,'#f4e8cf');P(2,7,12,1,'#e2d2b2');P(4,9,3,6,'#9a6440');P(6,12,1,1,'#f2c94c');
    P(9,9,4,3,'#8fc8f0');P(10,9,1,3,'#fffdf7');P(9,12,4,1,'#7a4a2f');P(1,15,14,1,'#5f9a50');}]};
function addStickers(){const m=document.getElementById('addM');if(!m)return;
  m.querySelectorAll('.dbtns button').forEach(b=>{if(b.id==='aCancel'||b.classList.contains('acell'))return;
    const a=ADD_ART[b.id],word=a?a[0]:b.textContent.trim();if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',b.textContent.trim());
    b.className='acell';b.textContent='';if(a){const i=document.createElement('img');i.src=hudSticker(a[1]);i.alt='';b.appendChild(i);}
    const w=document.createElement('b');w.textContent=word;b.appendChild(w);});}
{const m=document.getElementById('addM');if(m){addStickers();new MutationObserver(()=>{if(m.classList.contains('show'))addStickers();}).observe(m,{attributes:true,attributeFilter:['class']});}}
