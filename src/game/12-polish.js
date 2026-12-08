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
function hovList(){if(scene!=='house')return [];return hroom===0?HOBJ.filter(o=>!o.own||!visiting):hroom===1?KOBJ:hroom===2?AOBJ:hroom===3?TH_OBJ:hroom===4?WD_OBJ:hroom===5?(idaP.hidden?CF_OBJ:[]):[];}   // no labels over the café while you talk to Ida
function hovFrame(){
  let o=null;
  if(hovMouse&&hovMX>=0&&!document.querySelector('.modal.show')){const lx=hovMX/S-RX,ly=hovMY/S-RY;o=hovList().find(q=>lx>q.box[0]&&lx<q.box[2]&&ly>q.box[1]&&ly<q.box[3])||null;}
  if(o!==houseHover){houseHover=o;cvs.style.cursor=o?'pointer':'';}
  if(!o){if(!hovTag.hidden){hovTag.hidden=true;hovKey='';}return;}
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
function drawHouseShadows(){g.globalAlpha=.16;
  ell(20,67,15,3,'#3a2416');ell(70,77,30,3,'#3a2416');ell(111+HDX,65,11,2,'#3a2416');ell(174+HDX,69,18,3,'#3a2416');
  ell(19,151+HDY,13,3,'#3a2416');ell(178+HDX,164+HDY,10,2,'#3a2416');g.globalAlpha=1;}

/* ---- warm light: lamp, candle, screen, fairy lights and tree glow softly; the window throws light in by day ---- */
function drawHouseLight(t,nt){
  if(nt<.5){g.globalAlpha=.1*(1-nt*2);for(let i=0;i<14;i++){const x=138+HDX+20-1-i,w=Math.min(36+i*2,RW-x);R(x,37+i*2,w,2,'#fff3c8');}g.globalAlpha=1;}
  const pulse=.85+.15*Math.sin(t*2.1);
  g.globalCompositeOperation='lighter';
  g.globalAlpha=(.02+nt*.06)*pulse;disc(111+HDX,40,16,'#ffd28a');
  g.globalAlpha=(.02+nt*.06)*(.8+.2*Math.sin(t*9));disc(93,46,6,'#ffb347');
  g.globalAlpha=.02+nt*.04;disc(60,42,9,'#7cf08a');
  if(xmasOn()){g.globalAlpha=(.015+nt*.05)*pulse;disc(179+HDX,110+HDY,13,'#ffe08a');}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';}

/* ---------- zoom in the garden (Sisi, 7 Dec 2026): two fingers on a touch screen, smooth, not in jumps. While the
   fingers move, the finished picture is simply stretched around you (hard pixels, no smoothing); when they let go, the
   game redraws at the nearest whole-number scale and glides the small rest. On a computer nothing zooms (Sisi: "as before"). ---------- */
{const pts=new Map();let d0=0,f=1,ax=0,ay=0,live=false,S0=1;
 const els=()=>[out,worldEl,typeof tagBox!=='undefined'?tagBox:null].filter(Boolean);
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
 ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>{if(zoomWhere())e.preventDefault();},{passive:false}));
 window.__zoom=n=>{if(n!==undefined)setZoom(n);return {n:zoomN,S,W,camX:camXr,busy:zoomBusy};};
 window.__pinch=(k)=>{d0=100;f=k;S0=S;live=true;zoomBusy=true;[ax,ay]=zoomAt();zoomEnd();return window.__zoom();};}
