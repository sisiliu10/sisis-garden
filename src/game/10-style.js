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
    sky:['#9fc4ef','#f6ead2'],            /* a soft warm afternoon: blue on top, cream at the horizon */
    haze:['#f6ead2','#fffdf7'],           /* the cloud bank on the horizon */
    hills:[['#b8e0a8','#f6ead2'],['#8fd17c','#b8e0a8']],
    band:'#5c9a3c',bush:['#4a7a32','#6f9f4a','#84bc52'],rose:['#f4a7b9','#fffdf7'],
    lawn:['#84bc52','#79a852','#79a852'],wild:['#fffdf7','#f4a7b9','#c9a6e8','#f2d16b','#9fc4ef'],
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
  /* a climbing rose down each stake */
  [gx0,gx1+2].forEach((gx,s)=>{for(let y=fy-18;y<fy+2;y+=4){R(gx+(s?0:-1)+((y>>2)%2),y,2,2,'#4f9e43');}
    if(!win){R(gx-1+s,fy-12,2,2,'#f4a7b9');R(gx+s,fy-5,2,2,'#fffdf7');}});}

/* wildflowers in two tidy strips: along the hedge at the top and along the willow fence (not scattered over the lawn) */
function gsWildRows(gt,fy,W0,win){if(win)return;const r=rng(97),T=gsty(),C=T.wild;
  for(const [y0,skip] of [[gt+4,null],[fy+7,[OX+96,OX+144]]])for(let x=2;x<W0;x+=5+Math.floor(r()*6)){if(skip&&x>skip[0]&&x<skip[1])continue;if(r()<.3)continue;gsWild(x,y0+Math.floor(r()*3),C[Math.floor(r()*C.length)]);}}
/* a wildflower in the lawn: two leaves, a stem, a head (no single specks) */
function gsWild(x,y,c){R(x,y,1,3,'#4f9e43');R(x-1,y+1,1,1,'#5c9a3c');R(x+1,y+2,1,1,'#5c9a3c');R(x-1,y-2,3,1,c);R(x,y-3,1,3,c);R(x,y-2,1,1,c==='#f2d16b'?'#f2a03a':'#f2d16b');}

/* ---- the thatched cottage (house kind '' in the Cottagecore style): straw roof with a soft round ridge, timber frame,
   an arched sage door, climbing roses and a little bunting under the eaves ---- */
function drawThatch(t){
  const x0=HC-18,win=winterOn(),nn=skyState().night;
  R(x0-1,HB-1,38,3,'#5f9a50');
  /* chimney */
  R(x0+25,HB-46,6,12,'#b5aa93');R(x0+24,HB-47,8,2,'#8a7b6c');R(x0+25,HB-45,1,11,'#d9c4a3');R(x0+27,HB-41,4,1,'#9f9ca2');
  /* walls: cream plaster, a dark timber frame */
  R(x0+2,HB-21,32,21,'#6b4430');R(x0+3,HB-20,30,20,'#f6ead2');
  R(x0+3,HB-20,30,1,'#d9c4a3');R(x0+3,HB-11,30,1,'#8a5a36');
  [x0+3,x0+15,x0+32].forEach(x=>R(x,HB-20,1,20,'#8a5a36'));
  R(x0+4,HB-19,1,7,'#8a5a36');R(x0+5,HB-18,1,1,'#8a5a36');R(x0+6,HB-17,1,1,'#8a5a36');   /* a little brace */
  R(x0+3,HB-3,30,3,'#d9c4a3');for(let i=0;i<30;i+=6)R(x0+3+i,HB-3,1,3,'#bc966c');
  /* an arched door in sage */
  R(HX-5,HB-13,10,13,'#3b2a22');R(HX-4,HB-15,8,2,'#3b2a22');R(HX-3,HB-16,6,1,'#3b2a22');
  R(HX-4,HB-13,8,13,'#5f9a50');R(HX-3,HB-15,6,2,'#5f9a50');R(HX-3,HB-15,6,1,'#82b05a');
  R(HX-1,HB-14,1,14,'#4f8a5a');R(HX+2,HB-7,1,1,'#f2d16b');R(HX-6,HB-1,12,1,'#bc966c');
  /* the window: little panes, a lavender box */
  R(x0+20,HB-18,11,9,'#6b4430');R(x0+21,HB-17,9,7,mix('#9fc4ef','#ffd27a',nn));R(x0+25,HB-17,1,7,'#6b4430');R(x0+21,HB-14,9,1,'#6b4430');R(x0+22,HB-17,2,1,'#fffdf7');
  R(x0+19,HB-9,13,2,'#8a5a36');
  if(!win)[21,24,27,30].forEach((a,i)=>{R(x0+a,HB-12,1,3,'#4f9e43');R(x0+a,HB-13,1,2,i%2?'#c9a6e8':'#6a3aa0');R(x0+a+1,HB-11,1,2,'#4f9e43');});
  else [22,26,29].forEach(a=>{R(x0+a,HB-11,2,2,'#4f9e43');R(x0+a,HB-12,2,1,'#ffffff');});
  /* the climbing rose on the left wall */
  for(let y=HB-19;y<HB;y+=2){const dx=((y*7)>>2)%3;R(x0+4+dx,y,2,2,'#3c8a3a');R(x0+5+dx,y,1,1,'#4f9e43');}
  R(x0+8,HB-18,2,2,'#3c8a3a');R(x0+10,HB-19,2,1,'#4f9e43');
  (win?[[6,HB-16],[9,HB-18],[5,HB-8]]:[[6,HB-16],[9,HB-18],[4,HB-11],[7,HB-6],[5,HB-3]]).forEach(([a,y],i)=>{
    if(win){R(x0+a,y,2,2,'#d9483b');R(x0+a,y,1,1,'#e9b9a9');}else{R(x0+a,y,3,3,i%2?'#fffdf7':'#f4a7b9');R(x0+a+1,y+1,1,1,i%2?'#f2d16b':'#e8506c');}});
  /* the thatch: round on top, thick at the eaves, combed straw */
  const rows=24,top=HB-44;
  for(let i=0;i<rows;i++){const y=top+i,w=i<5?Math.round(9+Math.sqrt(i+1)*4.4):Math.round(18.5+(i-5)*.62),x=HC-w;
    R(x-1,y,w*2+2,1,'#8a5a36');
    R(x,y,w*2,1,'#dfa868');
    R(HC+w-5,y,5,1,'#c99b5c');R(x,y,2,1,'#f2d16b');
    for(let k=x+2;k<HC+w-2;k++){const h=((k*37+(i>>1)*11)*2654435761>>>27)&15;if(i%2===0&&h<3)R(k,y,1,2,'#f2d16b');else if(i%2===0&&h===5)R(k,y,1,2,'#c99b5c');}}
  R(HC-9,top-1,18,1,'#8a5a36');
  /* the eave: a thick bound edge that hangs down a little */
  const ew=Math.round(18.5+(rows-6)*.62)+1;
  R(HC-ew,HB-20,ew*2,2,'#c99b5c');R(HC-ew+1,HB-18,ew*2-2,1,'#8a5a36');
  for(let x=HC-ew;x<HC+ew;x+=3)R(x,HB-20,1,2,'#a06c48');
  R(HC-ew,HB-21,ew*2,1,'#f2d16b');
  /* the ridge binding and an eyebrow window in the straw */
  R(HC-9,top+1,18,2,'#c69f72');for(let x=HC-8;x<HC+8;x+=3)R(x,top+2,1,1,'#8a5a36');
  const ex=HC-14,ey=HB-33;R(ex-1,ey,10,6,'#8a5a36');R(ex,ey-1,8,1,'#8a5a36');R(ex,ey+1,8,5,mix('#9fc4ef','#ffd27a',nn));R(ex+4,ey+1,1,5,'#6b4430');R(ex,ey+5,8,1,'#6b4430');R(ex-2,ey-2,12,1,'#c99b5c');R(ex-1,ey-3,10,1,'#dfa868');
  if(win){/* snow on the straw: a soft cap over the round top, thinning down the slopes */
    for(let i=0;i<9;i++){const y=top+i,w=i<5?Math.round(9+Math.sqrt(i+1)*4.4):Math.round(18.5+(i-5)*.62),x=HC-w;
      for(let k=x;k<HC+w;k++){const n=((k*13)^(i*7))%9;if(i<4||n<9-i)R(k,y,1,1,i<6?'#ffffff':'#edf3f9');}}
    R(HC-ew,HB-21,ew*2,1,'#ffffff');for(let x=HC-ew+2;x<HC+ew;x+=5+((x*3)%3))R(x,HB-18,1,1+((x>>1)%2),'#d2dfeb');
    R(x0+24,HB-48,8,2,'#ffffff');}}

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
