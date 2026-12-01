/* ================= cosy polish: light and shadow in the cottage =================
   Palette: warm cream, muted lavender, dusty pink, walnut brown. Everything stays pixel art. */
const PAL={cream:'#fbf1dc',cream2:'#f3e2c2',lav:'#b9a7cf',lavD:'#8f7fae',pink:'#d9a0ae',pinkD:'#b97a8c',wal:'#6b4430',walD:'#4a2e20',ink:'#2a2430'};

/* ---- pointing at furniture on desktop shows a hand cursor ---- */
let houseHover=null;
cvs.addEventListener('pointermove',e=>{if(scene!=='house'){houseHover=null;return;}const lx=e.clientX/S-RX,ly=e.clientY/S-RY;
  houseHover=HOBJ.find(o=>(!o.own||!visiting)&&lx>o.box[0]&&lx<o.box[2]&&ly>o.box[1]&&ly<o.box[3])||null;cvs.style.cursor=houseHover?'pointer':'';});
cvs.addEventListener('pointerleave',()=>{houseHover=null;cvs.style.cursor='';});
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
