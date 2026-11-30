/* ================= boat trips between the islands =================
   Walk to a boat: hop in, it sails off, the screen goes dark for a moment,
   then the boat glides up to the other island and you hop out. */
let voy=null;
const VOY_BOARD=.35,VOY_SAIL=1.8,VOY_FADE=.5,VOY_HOLD=.7,VOY_IN=1.4,VOY_LAND=.35;
// where the boat lies, which way it leaves, and where you step ashore
function voyBoatOf(w){
  if(w.s==='isle'){const d=GX_DOOR[w.k];return {x:d.x,y:d.y+22,kind:d.b,col:d.f,dx:w.k==='phil'?-46:46,dy:95,land:{x:d.x,y:d.y}};}
  const I=hubIsle(),phil=w.k==='phil';return {x:132,y:I.jy+32,kind:phil?'raft':'sail',col:phil?'#c98aff':'#f2c94c',dx:54,dy:85,land:{x:118,y:I.jy+24}};
}
function startVoyage(from,to,go){
  if(voy)return;const b=voyBoatOf(from);
  voy={ph:'board',t:0,from,to,go,b,ax:av.x,ay:av.y,bx:b.x,by:b.y,fade:0,lift:0,went:false};
  av.target=null;av.moving=false;av.run=false;av.back=false;setPrompt(null);document.body.classList.add('voyaging');
  try{Sfx.hop(.7);}catch(e){}
}
function voyEase(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;}
function updateVoyage(dt){
  const v=voy;v.t+=dt;
  if(v.ph==='board'){const k=Math.min(1,v.t/VOY_BOARD);av.x=v.ax+(v.bx-2-v.ax)*k;av.y=v.ay+(v.by-2-v.ay)*k;v.lift=Math.sin(Math.PI*k)*9;
    if(k>=1){v.ph='sail';v.t=0;v.lift=0;try{Sfx.splash(false,.2);}catch(e){}}}
  else if(v.ph==='sail'){const k=Math.min(1,v.t/VOY_SAIL),e=k*k;v.bx=v.b.x+v.b.dx*e;v.by=v.b.y+v.b.dy*e;
    v.fade=clamp((v.t-(VOY_SAIL-VOY_FADE))/VOY_FADE,0,1);if(k>=1){v.ph='dark';v.t=0;v.fade=1;}}
  else if(v.ph==='dark'){
    if(!v.went&&v.t>VOY_HOLD*.3){v.went=true;v.go();const b=voyBoatOf(v.to);v.b=b;v.bx=b.x+b.dx;v.by=b.y+b.dy;av.target=null;av.moving=false;setPrompt(null);}
    if(v.t>VOY_HOLD){v.ph='in';v.t=0;}}
  else if(v.ph==='in'){const k=Math.min(1,v.t/VOY_IN),e=1-(1-k)*(1-k);v.bx=v.b.x+v.b.dx*(1-e);v.by=v.b.y+v.b.dy*(1-e);
    v.fade=clamp(1-v.t/.6,0,1);if(k>=1){v.ph='land';v.t=0;v.ax=v.bx-2;v.ay=v.by-2;av.back=true;try{Sfx.hop(.6);}catch(e){}}}
  else if(v.ph==='land'){const k=Math.min(1,v.t/VOY_LAND),L=v.b.land;av.x=v.ax+(L.x-v.ax)*k;av.y=v.ay+(L.y-v.ay)*k;v.lift=Math.sin(Math.PI*k)*9;
    if(k>=1){voy=null;document.body.classList.remove('voyaging');return;}}
  if(v.ph==='sail'||v.ph==='in'||v.ph==='dark'){av.x=v.bx-2;av.y=v.by-2;}
}
// the boat that is part of the trip is drawn by drawVoyage, not where it usually lies
function voyHidesBoat(s,k){if(!voy)return false;const w=voy.went?voy.to:voy.from;return w.s===s&&w.k===k;}
function voyHidesMe(){return !!voy;}
function drawVoyage(t){
  const v=voy;if(!v)return;const look=me().look,bob=(v.ph==='sail'||v.ph==='in')?Math.round(Math.sin(t*7)*.6):0;
  const bx=Math.round(v.ph==='board'?v.b.x:v.bx),by=Math.round(v.ph==='board'?v.b.y:v.by)+bob;
  // a little wake behind the moving boat
  if(v.ph==='sail'||v.ph==='in'){const dir=v.ph==='sail'?-1:1,n=Math.hypot(v.b.dx,v.b.dy),ux=v.b.dx/n*dir,uy=v.b.dy/n*dir;
    for(let i=1;i<6;i++){const f=(t*6+i)%1,x=bx+ux*(i*5+f*3),y=by+uy*(i*5+f*3);g.globalAlpha=.55-i*.09;R(Math.round(x-3-i),Math.round(y),2,1,'#eaf6ff');R(Math.round(x+3+i),Math.round(y),2,1,'#eaf6ff');}g.globalAlpha=1;}
  const seated=v.ph==='sail'||v.ph==='in'||v.ph==='dark';
  if(seated){drawAvatar(g,bx-2,by-1,look,{frame:0,back:false,blink:(t%4)<.12,t,shadow:false});drawBoat(bx,by,v.b.col,t,v.b.kind);}
  else{drawBoat(bx,by,v.b.col,t,v.b.kind);drawAvatar(g,av.x,av.y-v.lift,look,{frame:1,back:av.back,blink:false,t,shadow:v.lift<2});}
}
function drawVoyFade(){if(voy&&voy.fade>0){g.globalAlpha=voy.fade;g.fillStyle='#07060b';g.fillRect(0,0,W,H);g.globalAlpha=1;}}
