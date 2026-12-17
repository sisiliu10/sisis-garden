/* ================= garden styles: a whole themed garden at once (Sisi, 17 Dec 2026) =================
   "Personalisierung sollte nicht nur sein, welche Möbel ich habe, sondern komplett: Motto-Garten" (sci-fi, cottagecore,
   bricks, wizard school, y2k). A style changes the ground, the hedge, the fence and gate, the house, the fountain, the pool
   deck, the bed edges, the sky and the music in one go; the garden's layout never moves. Draft: only Cottagecore exists.
   A style is data: the parts it sets (sky, lawn, hedge, fence, house, well, deck, bed, music). Draw code asks gsty() for a
   part and falls back to the classic look when the part is missing, so a new style only needs its own entry here (and
   art for the parts that are new), and mixing single parts later is a matter of picking parts from two entries.
   Bought styles are SHOP items of the group 'Style' (in the coins row's `own`, like houses); the style you show is `gt`
   in the same row, public, so visitors see it. "+ Add" -> "Style" opens the card. Tests: window.__gstyle. */
var GSTYLES=[
  {id:'',n:'Classic',p:0},
  {id:'gscot',n:'Cottagecore',p:1500,
    sky:['#9fc4ef','#e9b9a9'],            /* a golden afternoon: blue on top, peach at the horizon */
    haze:['#fde4d0','#fffdf7'],           /* the cloud bank on the horizon, warm */
    hills:[['#c9a6e8','#f6ead2','#8fa0d6'],['#82b05a','#b8e0a8']],   /* lavender fields far back (rows), sage hills in front */
    band:'#5c9a3c',bush:['#4a7a32','#6f9f4a','#84bc52'],rose:['#f4a7b9','#fffdf7'],
    lawn:['#82b05a','#6f9f4a','#79a852'],meadows:[[34,292,30,10],[206,298,28,10],[118,326,22,7]],
    play:{post:'#6b4430',postL:'#a06c48',chute:'#c69f72',chuteL:'#dfa868',chuteD:'#8a5a36',plank:'#c69f72',plankL:'#dfa868',plankD:'#8a5a36',seat:'#f4a7b9',seatD:'#b97a8c'},
    pond:1,mail:['#82b05a','#b8e0a8','#5f9a50','#4a7a32'],wild:['#fffdf7','#f4a7b9','#c9a6e8','#f2d16b','#9fc4ef'],
    fence:'wattle',house:'thatch',well:1,deck:'wood',bed:'wattle',music:'cottage'},
];
GSTYLES.forEach(s=>{if(s.id)SHOP.push({id:s.id,n:s.n,p:s.p,g:'Style'});});
function gsty(){try{const id=hereW().gt||'';return (id&&hereOwns(id)&&GSTYLES.find(s=>s.id===id))||GSTYLES[0];}catch(e){return GSTYLES&&GSTYLES[0]||{};}}
let gsSig=null;
function gsTick(){if(scene!=='garden')return;const id=gsty().id;if(id===gsSig)return;const first=gsSig===null;gsSig=id;if(!first&&bg.width)drawBG();}

/* ---- woven willow (wattle): the fence, the bed edges, the farm fence. Rods run sideways over and under the stakes ---- */
const WTL={lit:'#dfa868',a:'#c69f72',b:'#a06c48',dk:'#6b4430',post:'#8a5a36'};
function wattleBand(x,y,w,rows,snow){const n=Math.round(rows*1.5),h=n*2;
  /* each rod goes in front of one stake and behind the next: lit where it comes forward, shaded where it goes back */
  for(let j=0;j<n;j++){const yy=y+j*2;for(let i=0;i<w;i++){const ph=(i+5+(j%2)*10)%20,d=Math.abs(ph-5);
    const c=d<=2?WTL.lit:d<=5?WTL.a:WTL.b;R(x+i,yy,1,2,c);R(x+i,yy+1,1,1,d<=5?WTL.a:'#8a5a36');}}
  for(let i=0;i<w;i+=10)for(let j=0;j<n;j++){const yy=y+j*2,ph=(i+5+(j%2)*10)%20;if(ph!==5)R(x+i,yy,2,2,WTL.dk);}   /* the stakes show where the rod is behind them */
  R(x,y+h,w,1,WTL.dk);
  if(snow)for(let i=0;i<w;i++){const k=(i*7+((i/5)|0)*3)%11;if(k<2)continue;R(x+i,y-1,1,1,'#ffffff');if(k>8)R(x+i,y-2,1,1,'#ffffff');}}
function wattleStake(x,y,h,snow){R(x,y,2,h,WTL.dk);R(x,y,1,h,WTL.post);R(x,y,2,1,snow?'#ffffff':WTL.lit);}
/* the hedge with the gate, in willow, and an arch of climbing roses over the gate (December: hips, no blooms) */
function gsFence(fy,gx0,gx1,win,W0){
  const stakes=[];for(let x=-4;x<gx0-1;x+=10)stakes.push(x);for(let x=gx1+3;x<W0+8;x+=10)stakes.push(x);
  stakes.forEach(x=>wattleStake(x,fy-9,13,win));
  wattleBand(-4,fy-7,gx0+4,3,win);wattleBand(gx1+3,fy-7,W0+8-gx1,3,win);
  stakes.forEach(x=>{R(x,fy-9,2,3,WTL.dk);R(x,fy-9,1,2,WTL.post);if(win)R(x,fy-10,2,1,'#ffffff');});
  /* the arch: two stakes and a half ring of leaves */
  const ax=(gx0+gx1+3)/2,top=fy-27,rx=(gx1-gx0+3)/2;
  [gx0,gx1].forEach(gx=>{R(gx,fy-20,3,24,WTL.dk);R(gx,fy-20,2,24,WTL.post);R(gx,fy-20,1,24,WTL.a);});
  for(let a=0;a<=60;a++){const t=Math.PI*a/60,x=Math.round(ax-Math.cos(t)*rx),y=Math.round(fy-20-Math.sin(t)*(fy-20-top));
    R(x-2,y-2,4,4,'#3c8a3a');R(x-1,y-2,2,2,'#4f9e43');if(a%3===0)R(x-1,y-3,2,1,'#84bc52');}
  for(let a=4;a<=56;a+=7){const t=Math.PI*a/60,x=Math.round(ax-Math.cos(t)*rx),y=Math.round(fy-20-Math.sin(t)*(fy-20-top));
    if(win){R(x,y-1,2,2,'#d9483b');R(x,y-1,1,1,'#e9b9a9');}
    else{R(x-1,y-1,3,3,a%2?'#f4a7b9':'#fffdf7');R(x,y,1,1,a%2?'#e8506c':'#f2d16b');}}
  if(win)for(let a=6;a<=54;a++){const t=Math.PI*a/60,x=Math.round(ax-Math.cos(t)*rx),y=Math.round(fy-20-Math.sin(t)*(fy-20-top));if(a%5<3)R(x-1,y-3,2,1,'#ffffff');}
  /* bunting along the fence: little flags on a string that sags between every other stake */
  const FL=['#f4a7b9','#fffdf7','#9fc4ef','#f2d16b','#c9a6e8'];
  for(let k=0;k+2<stakes.length;k+=2){const a=stakes[k],b2=stakes[k+2];if(b2-a>24)continue;
    for(let x=a+1;x<b2;x++){const u=(x-a)/(b2-a),y=fy-11+Math.round(Math.sin(u*Math.PI)*3);R(x,y,1,1,'#8a5a36');
      if((x-a)%5===2&&x<b2-2){const c=FL[((x>>2)+k)%FL.length];R(x-1,y+1,3,1,c);R(x,y+2,1,1,c);}}}
  /* a climbing rose down each stake */
  [gx0,gx1+2].forEach((gx,s)=>{for(let y=fy-18;y<fy+2;y+=4){R(gx+(s?0:-1)+((y>>2)%2),y,2,2,'#4f9e43');}
    if(!win){R(gx-1+s,fy-12,2,2,'#f4a7b9');R(gx+s,fy-5,2,2,'#fffdf7');}});}

/* wildflowers in two tidy strips: along the hedge at the top and along the willow fence (not scattered over the lawn) */
function gsWildRows(gt,fy,W0,win){if(win)return;const r=rng(97),T=gsty(),C=T.wild;
  for(const [y0,skip] of [[gt+4,null],[fy+7,[OX+96,OX+144]]])for(let x=2;x<W0;x+=5+Math.floor(r()*6)){if(skip&&x>skip[0]&&x<skip[1])continue;if(r()<.3)continue;gsWild(x,y0+Math.floor(r()*3),C[Math.floor(r()*C.length)]);}}
/* wildflower meadows: a few round patches of tall grass full of flowers (December: dry grass under snow) */
function gsMeadows(L,win){const r=rng(53),C=gsty().wild;
  for(const [mx,my,rx,ry] of L){const x0=OX+mx,y0=OY+my;
    ell(x0,y0+1,rx,ry,'#5c9a3c');ell(x0,y0,rx,ry,'#6f9f4a');ell(x0-1,y0-1,rx-3,ry-2,'#79a852');
    for(let i=0;i<rx*ry/4;i++){const a=r()*Math.PI*2,d=Math.sqrt(r()),x=Math.round(x0+Math.cos(a)*d*(rx-3)),y=Math.round(y0+Math.sin(a)*d*(ry-2));
      if(win){R(x,y-2,1,3,'#c69f72');R(x,y-3,1,1,i%2?'#dfa868':'#ffffff');continue;}   /* seed heads, a little snow */
      R(x,y-1,1,2,'#4f9e43');if(i%3)gsWild(x,y-1,C[Math.floor(r()*C.length)]);}
}}
/* a wildflower in the lawn: two leaves, a stem, a head (no single specks) */
function gsWild(x,y,c){R(x,y,1,3,'#4f9e43');R(x-1,y+1,1,1,'#5c9a3c');R(x+1,y+2,1,1,'#5c9a3c');R(x-1,y-2,3,1,c);R(x,y-3,1,3,c);R(x,y-2,1,1,c==='#f2d16b'?'#f2a03a':'#f2d16b');}

/* ---- the storybook cottage (house kind '' in the Cottagecore style), meant to look nothing like the classic one (Sisi,
   17 Dec 2026: "the houses should look more different"): low and wide, a big round straw roof that sweeps down nearly to
   the ground at the sides, round sandstone walls, a round green door under an arch in the straw, a round window, a
   crooked stone chimney on the left, roses and lavender at the foot ---- */
function drawThatch(t){
  const win=winterOn(),nn=skyState().night,c=HC,b=HB,glass=mix('#9fc4ef','#ffd27a',nn);
  ell(c,b,31,3,'#5f9a50');
  /* the crooked stone chimney on the left, behind the roof */
  R(c-22,b-47,8,20,'#8a7b6c');R(c-21,b-47,6,20,'#b5aa93');R(c-21,b-47,2,20,'#d9c4a3');R(c-23,b-48,10,2,'#8a7b6c');R(c-22,b-49,8,1,'#b5aa93');
  for(let y=b-45;y<b-28;y+=4)R(c-21+((y>>2)%2)*3,y,3,1,'#9f9ca2');
  /* the walls: round sandstone, only the lower part shows under the straw */
  R(c-21,b-16,42,16,'#8a7b6c');R(c-20,b-16,40,15,'#d9c4a3');
  for(let row=0;row<4;row++){const y=b-15+row*4,off=row%2*4;for(let x=c-20+off;x<c+20;x+=8){R(x,y,7,3,row%2?'#dab78c':'#d9c4a3');R(x,y,6,1,'#f6ead2');R(x+6,y,1,3,'#bc966c');}R(c-20,y+3,40,1,'#bc966c');}
  R(c-21,b-2,42,2,'#b5aa93');
  /* the roof: a big round straw hat, its rim low at the sides and lifted over the door */
  const rim=x=>b-15+Math.round(9*Math.pow(Math.min(1,Math.abs(x-c)/31),2.2));   /* the lower edge of the straw */
  const topY=x=>{const u=Math.abs(x-c)/31;return Math.round(b-46+Math.pow(u,1.9)*26);};
  for(let x=c-31;x<=c+31;x++){const y0=topY(x),y1=rim(x);
    R(x,y0-1,1,1,'#8a5a36');R(x,y0,1,y1-y0,'#dfa868');
    if(x>c+16)R(x,y0,1,y1-y0,'#c99b5c');
    if(x<c)R(x,y0,1,2,'#f2d16b');
    for(let y=y0+2;y<y1-2;y+=3){const h=((x*37+y*11)*2654435761>>>27)&15;if(h<3)R(x,y,1,2,'#f2d16b');else if(h===5)R(x,y,1,2,'#c99b5c');}
    R(x,y1-2,1,2,(x&1)?'#c99b5c':'#a06c48');R(x,y1,1,1,'#6b4430');}
  /* a round dormer window in the straw, and a little ridge */
  const dx=c+10,dy=b-35;for(let a=-6;a<=6;a++){const h=Math.round(Math.sqrt(36-a*a));R(dx+a,dy-h,1,1,'#8a5a36');R(dx+a,dy-h+1,1,h+4,'#dfa868');}
  ell(dx,dy+1,4,4,'#6b4430');ell(dx,dy+1,3,3,glass);R(dx,dy-2,1,7,'#6b4430');R(dx-3,dy+1,7,1,'#6b4430');R(dx-2,dy-1,1,1,'#fffdf7');
  /* the arch over the door: the straw lifts, a round green door */
  const ax=HX;for(let a=-7;a<=7;a++){const h=Math.round(Math.sqrt(49-a*a)*0.9);R(ax+a,b-16-h,1,h+2,'#d9c4a3');R(ax+a,b-17-h,1,1,'#6b4430');}
  for(let a=-5;a<=5;a++){const h=Math.round(Math.sqrt(25-a*a)*1.2);R(ax+a,b-15-h,1,h+15,'#3b2a22');}
  for(let a=-4;a<=4;a++){const h=Math.round(Math.sqrt(16-a*a)*1.2);R(ax+a,b-14-h,1,h+14,'#5f9a50');}
  R(ax-4,b-14,1,14,'#82b05a');R(ax,b-18,1,18,'#4f8a5a');R(ax+2,b-8,2,2,'#f2d16b');R(ax-6,b-1,12,1,'#bc966c');
  /* a round window on the right */
  const wx=c+10,wy=b-8;ell(wx,wy,5,5,'#6b4430');ell(wx,wy,4,4,glass);R(wx,wy-4,1,9,'#6b4430');R(wx-4,wy,9,1,'#6b4430');R(wx-2,wy-2,1,1,'#fffdf7');
  R(wx-6,wy+5,13,1,'#8a5a36');
  /* roses by the door and on the left wall, lavender at the foot */
  for(const [x,y] of [[c-18,b-12],[c-15,b-9],[c-19,b-6],[c-14,b-4],[ax+7,b-10],[ax+8,b-5]]){R(x,y,4,4,'#3c8a3a');R(x+1,y,2,2,'#4f9e43');}
  (win?[[c-17,b-11],[c-14,b-5],[ax+8,b-9]]:[[c-17,b-11],[c-15,b-8],[c-18,b-5],[c-13,b-3],[ax+8,b-9],[ax+9,b-4]]).forEach(([x,y],i)=>{
    if(win){R(x,y,2,2,'#d9483b');R(x,y,1,1,'#e9b9a9');}else{R(x,y,3,3,i%2?'#fffdf7':'#f4a7b9');R(x+1,y+1,1,1,i%2?'#f2d16b':'#e8506c');}});
  if(!win)for(let x=c+3;x<c+21;x+=3){R(x,b-3,1,3,'#4f9e43');R(x,b-5,1,2,(x%2)?'#c9a6e8':'#6a3aa0');}
  if(win){/* snow on the round roof: thick on top, thin down the sides, a cap on the chimney */
    for(let x=c-29;x<=c+29;x++){const y0=topY(x),d=Math.max(1,Math.round(5-Math.abs(x-c)/7)+((x*5)%3===0?1:0));R(x,y0-1,1,d,'#ffffff');R(x,y0-1+d,1,1,'#d2dfeb');}
    for(let a=-6;a<=6;a++){const h=Math.round(Math.sqrt(36-a*a));R(dx+a,dy-h-1,1,2,'#ffffff');}
    R(c-23,b-50,10,2,'#ffffff');}}

/* ---- the wishing well in a ring of lavender, where the fountain stands (FOUNT, same spot, same footprint) ---- */
function drawWell(t){const x=FOUNT.x,y=FOUNT.y,win=winterOn(),ice=iceOn();
  /* the planting round it */
  ell(x,y+1,26,10,'#4f9e43');ell(x,y,25,9,'#5c9a3c');ell(x,y-1,23,8,'#6f9f4a');
  for(let i=0;i<26;i++){const a=i/26*Math.PI*2,px=Math.round(x+Math.cos(a)*20),py=Math.round(y-1+Math.sin(a)*7);
    R(px,py,2,2,'#3c8a3a');
    if(win){if(i%3===0)R(px,py-1,2,1,'#ffffff');}
    else if(i%2===0){R(px,py-2,1,2,i%4?'#c9a6e8':'#6a3aa0');R(px+1,py-3,1,2,'#c9a6e8');}
    else if(i%5===1){R(px,py-1,2,2,'#fffdf7');R(px,py-1,1,1,'#f2d16b');}}
  /* the stone ring (warm sandstone) */
  const r=12;R(x-r,y-10,r*2,9,'#bc966c');
  for(let row=0;row<3;row++){const yy=y-10+row*3,off=row%2*3;for(let k=x-r+off;k<x+r;k+=6){R(k,yy,5,2,row?'#d9c4a3':'#dab78c');R(k,yy,1,1,'#f6ead2');}}
  R(x-r,y-2,r*2,1,'#8a5a36');R(x+r-3,y-10,3,9,'#a06c48');
  ell(x,y-10,r,4,'#8a5a36');ell(x,y-11,r,4,'#d9c4a3');ell(x,y-11,r-2,3,'#6b4430');ell(x,y-11,r-3,2,ice?'#cfd6da':'#2f7590');
  if(!ice&&Math.floor(t*2)%3===0)R(x-3,y-11,2,1,'#7fb2e8');
  if(ice){R(x-5,y-12,3,1,'#ffffff');}
  if(win){for(let k=x-r;k<x+r;k++)if((k*5)%7>1)R(k,y-15+Math.round(Math.abs(k-x)/r*2),1,1,'#ffffff');}
  /* two posts, a crank beam with rope and bucket, a little straw roof */
  [x-r-1,x+r-2].forEach(px=>{R(px,y-30,3,22,'#3b2a22');R(px,y-30,2,22,'#8a5a36');R(px,y-30,1,22,'#a06c48');});
  R(x-r,y-26,r*2,2,'#6b4430');R(x-r,y-26,r*2,1,'#a06c48');R(x+r+1,y-26,2,5,'#6b4430');
  const sw=Math.round(Math.sin(t*1.3));R(x+sw,y-24,1,6,'#c69f72');R(x-2+sw,y-18,5,4,'#6b4430');R(x-1+sw,y-18,3,3,'#a06c48');R(x-2+sw,y-18,5,1,'#3b2a22');
  for(let i=0;i<9;i++){const w=6+i*2,yy=y-39+i;R(x-w-1,yy,w*2+2,1,'#8a5a36');R(x-w,yy,w*2,1,'#dfa868');R(x+w-4,yy,4,1,'#c99b5c');
    for(let k=x-w+1;k<x+w-1;k++)if(i%2===0&&((k*37+i*5)*2654435761>>>28)%5===0)R(k,yy,1,2,'#f2d16b');}
  R(x-24,y-31,48,1,'#8a5a36');R(x-23,y-30,46,1,'#c99b5c');
  if(win){for(let i=0;i<4;i++){const w=6+i*2;for(let k=x-w;k<x+w;k++)if(i<2||(k*3)%5)R(k,y-39+i,1,1,'#ffffff');}}}

/* ---- the pool deck in planks ---- */
function gsDeck(P){const x=P.x0-7,y=P.y0-7,w=P.x1-P.x0+14,h=P.y1-P.y0+14;
  R(x,y,w,h,'#c69f72');
  for(let yy=y,row=0;yy<y+h;yy+=4,row++){R(x,yy+3,w,1,'#a06c48');for(let k=x+(row%3)*7;k<x+w;k+=19)R(k,yy,1,3,'#a06c48');R(x,yy,w,1,row%2?'#dfa868':'#c69f72');}
  R(x,y,w,1,'#dfa868');R(x,y+h-1,w,1,'#8a5a36');R(P.x0-1,P.y0-1,P.x1-P.x0+2,P.y1-P.y0+2,'#6b4430');
  [P.x0+6,P.x0+12].forEach(lx=>{R(lx,P.y0-6,1,9,'#e6e6e6');R(lx+1,P.y0-6,1,9,'#9a9a9a');});R(P.x0+6,P.y0-2,7,1,'#cfcfcf');}

/* ---- the card: styles as stickers (a little picture of the garden in that style) ---- */
function gsCanvas(st){const c=document.createElement('canvas');c.width=64;c.height=56;const keep=X,ctx=c.getContext('2d');X=ctx;
  try{const sky=st.sky||['#6fa6e3','#9cc8f1'],lawn=(st.lawn||['#7dc46c'])[0];
    for(let y=0;y<30;y++){const a=hex(sky[0]),b=hex(sky[1]),k=y/29;ctx.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';ctx.fillRect(0,y,64,1);}
    R(0,26,64,6,(st.hills||[['#a8e0da']])[0][0]);R(0,30,64,26,lawn);
    ctx.translate(-(HC-32),-(HB-50));
    if(st.house==='thatch')drawThatch(0);else drawCottage(0);}
  finally{X=keep;}c.style.width='128px';c.style.height='112px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
let gsArm=null;
function openStyleCard(){if(visiting)return;const w=wallet(),box=vgM.querySelector('#vegL');
  vgM.querySelector('.vegp').classList.remove('wide');vgM.querySelector('#vegT').textContent='Garden style';
  box.textContent='';box.className='vegl packets pantry houses styles';box.style.setProperty('--n',2);box.style.setProperty('--nw',2);
  const live=gsty().id;
  GSTYLES.forEach(s=>{const mine=!s.id||owns(s.id),here=live===s.id,poor=!mine&&w.n<s.p;
    const b=document.createElement('button');b.type='button';b.className='vegs'+(here?' here':'');b.dataset.k=s.id||'classic';
    const win=document.createElement('span');win.className='vgwin';win.append(gsCanvas(s));
    const info=document.createElement('span');info.className='vginfo';
    if(here)info.append(pgEl('span','vgmeta','Yours'));
    else if(mine)info.append(pgEl('span','vgmeta','Use'));
    else if(gsArm===s.id)info.append(pgEl('b','vgmeta hsok','Buy?'));
    else{const pr=document.createElement('span');pr.className='vegc';const ci=document.createElement('i');ci.className='ci';pr.append(ci,pgEl('span','vn',String(s.p)));info.append(pr);}
    b.append(win,pgEl('b','vgnm',s.n),info);b.disabled=here;if(poor)b.classList.add('poor');
    b.setAttribute('aria-label',s.n+(here?', your style':mine?', use it':', '+s.p+' coins'));
    b.onclick=()=>{
      if(mine){w.gt=s.id;saveWallet();gsArm=null;hsPuff();openStyleCard();return;}
      if(poor){try{Sfx.err();}catch(e){}vgM.querySelector('#vegN').textContent=(s.p-w.n)+' more coins';return;}
      if(gsArm!==s.id){gsArm=s.id;try{Sfx.click();}catch(e){}openStyleCard();return;}
      gsBuy(s.id);};
    box.appendChild(b);});
  vgM.querySelector('#vegN').textContent='';vgM.classList.add('show');}
function gsBuy(id){const s=GSTYLES.find(q=>q.id===id),w=wallet();if(!s||!id||visiting||owns(id)||w.n<s.p)return false;
  w.n-=s.p;w.own.push(id);w.gt=id;saveWallet();gsArm=null;hsPuff();vgClose();upWow('NEW STYLE!',gsCanvas(s),'Your garden is '+s.n+'!');return true;}
{const a=document.getElementById('addM');if(a){const btns=a.querySelector('.dbtns'),b=document.createElement('button');b.className='btn dark';b.id='aStyle';b.type='button';b.textContent='Style';
  const h=document.getElementById('aHouse');if(h)h.after(b);else btns.insertBefore(b,document.getElementById('aCancel'));
  b.onclick=()=>{a.classList.remove('show');gsArm=null;openStyleCard();};
  new MutationObserver(()=>{if(a.classList.contains('show'))b.hidden=!!visiting;}).observe(a,{attributes:true,attributeFilter:['class']});}}
window.__gstyle={get:()=>gsty().id,give:id=>{const w=wallet();if(!w.own.includes(id))w.own.push(id);saveWallet();},use:id=>{const w=wallet();w.gt=id;saveWallet();},
  card:()=>openStyleCard(),buy:id=>gsBuy(id),sky:()=>{const d=bg.getContext("2d").getImageData(4,(OY+40)*HD,1,1).data;return [d[0],d[1],d[2]];}};
