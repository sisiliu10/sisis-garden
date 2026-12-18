/* ================= garden styles: a whole themed garden at once (Sisi, 17 Dec 2026) =================
   "Personalisierung sollte nicht nur sein, welche Möbel ich habe, sondern komplett: Motto-Garten" (sci-fi, cottagecore,
   bricks, wizard school, y2k). A style changes the ground, the hedge, the fence and gate, the house, the fountain, the pool
   deck, the bed edges, the sky and the music in one go; the garden's layout never moves. Drafts: Cottagecore (mushroom house, deep wood, moss) and Neon City (a cyberpunk hill city after Chongqing; Sisi 17 Dec 2026, instead of a brutalist one).
   A style is data: the parts it sets (sky, lawn, hedge, fence, house, well, deck, bed, music). Draw code asks gsty() for a
   part and falls back to the classic look when the part is missing, so a new style only needs its own entry here (and
   art for the parts that are new), and mixing single parts later is a matter of picking parts from two entries.
   Bought styles are SHOP items of the group 'Style' (in the coins row's `own`, like houses); the style you show is `gt`
   in the same row, public, so visitors see it. "+ Add" -> "Style" opens the card. Tests: window.__gstyle. */
var GSTYLES=[
  {id:'',n:'Classic',p:0},
  /* Fairy Cottage (Sisi, 17 Dec 2026: "Cottagecore / fairy sollte 1 sein"; the id stays gscot; after her photos her photos "Fairy Garden Vibes": blue hour, golden-lit trees, string lights, lanterns
     along the path, peonies, a white cottage with a sage door, a white picket fence, a stone birdbath, crocuses and a bunny) */
  {id:'gscot',n:'Fairy Garden',p:1500,
    sky:['#1f3fa8','#8fa0d6'],haze:['#7a90c2','#c9a6e8'],back:'fairy',cloud:'none',
    band:'#1f5a2e',bush:['#1f5a2e','#2f7a3a','#cf7652'],rose:['#f4a7b9','#eba3bb'],
    lawn:['#3c8a3a','#2f7a3a','#4f9e43'],ground:'crocus',meadows:[[34,292,30,10],[206,298,28,10]],wild:['#c9a6e8','#f4a7b9','#fffdf7','#eba3bb'],
    play:{post:'#cfd6da',postL:'#ffffff',chute:'#f4a7b9',chuteL:'#fde4d0',chuteD:'#b97a8c',plank:'#fffdf7',plankL:'#ffffff',plankD:'#cfd6da',seat:'#a8e0da',seatD:'#6f9474'},
    pond:1,mail:['#6f9474','#b8e0a8','#5f9a50','#4a3830'],fence:'picket',house:'mushroom',houses:['mushroom','fairy'],birdbath:1,firepit:1,ivy:1,frogs:1,deck:'stone',music:'fairy'},
  {id:'gsneon',n:'Neon City',p:1500,
    sky:['#17132e','#6a3aa0'],haze:['#6a3aa0','#b97a8c'],back:'neon',cloud:'none',band:'wall',city:1,lamps:1,npond:1,lawn:['#2e4239','#3d5a4c','#1f383d'],ground:'neongrass',
    path:['#5a4660','#2a2430','#8a5277','#9f9ca2'],
    play:{post:'#1d1a22',postL:'#4a3830',chute:'#ff5fa8',chuteL:'#f4a7b9',chuteD:'#6a3aa0',plank:'#4a3830',plankL:'#a8e0da',plankD:'#1d1a22',seat:'#ff5fa8',seatD:'#6a3aa0'},
    mail:['#4a3830','#ff5fa8','#3b2a22','#1d1a22'],fence:'wall',house:'tower',basin:1,bed:'concrete',deck:'neon',music:'neon'},
];
GSTYLES.forEach(s=>{if(s.id)SHOP.push({id:s.id,n:s.n,p:s.p,g:'Style'});});
/* A style is a TEMPLATE (Sisi, 17 Dec 2026: "these should be TEMPLATES", then "Startpunkt, dann mischen"): choosing one sets
   every part, then each part can be swapped on its own from any style you own. `gt` = the template, `gp` = the swapped
   parts as "h:gsneon,w:" (part letter : style id, empty = Classic), both in the coins row. */
const GS_PARTS=[['h','House',['house','ivy']],['s','Sky',['sky','haze','back','cloud']],['g','Ground',['lawn','ground','meadows','wild','city','lamps']],
  ['f','Fence',['band','bush','rose','fence']],['w','Water',['well','basin','birdbath','pond','deck','npond','frogs']],['t','Things',['play','mail','path','bed','firepit','neonflam']],['m','Music',['music']]];
function gsFind(id){return GSTYLES.find(q=>q.id===(id||''))||GSTYLES[0];}
function gsParts(gp){const o={};String(gp||'').split(',').forEach(x=>{const [k,v]=x.split(':');if(k&&(k==='v'||GS_PARTS.some(p=>p[0]===k)))o[k]=v||'';});return o;}
let gsMemo={sig:null,st:null};
function gsty(){try{const w=hereW(),id=w.gt&&hereOwns(w.gt)?w.gt:'',gp=w.gp||'',sig=id+'|'+gp;if(gsMemo.sig===sig)return gsMemo.st;
    const st=Object.assign({},gsFind(id)),P=gsParts(gp);
    GS_PARTS.forEach(([k,,keys])=>{if(!(k in P))return;const v=P[k];if(v&&!hereOwns(v))return;const S=gsFind(v);keys.forEach(q=>{if(q in S)st[q]=S[q];else delete st[q];});});
    if(P.v&&GSTYLES.some(q=>q.id&&hereOwns(q.id)&&(q.houses||[]).includes(P.v)))st.house=P.v;   /* a template's second house (v) */
    st.sig=sig;gsMemo={sig,st};return st;}
  catch(e){return GSTYLES&&GSTYLES[0]||{};}}
let gsSig=null;
/* the keeper (admin) has every style (Sisi, 18 Dec 2026): put into her own coins row once it has loaded, so visitors see hers too */
let gsAdminDone=false;
function gsAdminOwn(){if(gsAdminDone||visiting||!myId||myId!==OWNER_ID||typeof walReady==='undefined'||!walReady[walletKey()])return;gsAdminDone=true;
  const w=wallet(),add=GSTYLES.filter(q=>q.id&&!w.own.includes(q.id)).map(q=>q.id);if(add.length){w.own.push(...add);saveWallet();}}
/* ---- Neon City pool (Sisi, 18 Dec 2026 "JA"): a dark tiled deck, the water deep teal, a neon tube round the edge
   (pink on the far and left side, mint on the near and right side; flat colours, no glow), chrome ladder ---- */
function gsNeonDeck(P,t){const w=P.x1-P.x0,h=P.y1-P.y0;   /* Neon City infinity pool (Sisi, 18 Dec 2026): a pale stone coping on three sides,
     the far side (towards the city) has no rim: the water runs to a thin glass edge and spills into a dark gutter */
  R(P.x0-4,P.y0-4,w+8,h+8,'#1d1924');R(P.x0-3,P.y0-1,w+6,h+4,'#9f9ca2');R(P.x0-3,P.y0-1,1,h+4,'#cfd6da');R(P.x0-3,P.y1+2,w+6,1,'#5a4660');R(P.x1+2,P.y0-1,1,h+3,'#5a4660');
  R(P.x0-3,P.y0-4,w+6,3,'#17132e');R(P.x0-3,P.y0-4,w+6,1,'#2a2430');   /* the gutter */
  [P.x0+6,P.x0+12].forEach(lx=>{R(lx,P.y1-2,1,6,'#cfd6da');R(lx+1,P.y1-2,1,6,'#9f9ca2');});R(P.x0+6,P.y1+1,7,1,'#cfd6da');}
function gsNeonEdge(P,t){const w=P.x1-P.x0,h=P.y1-P.y0;   /* the water mirrors the city: the night sky at the far edge, towers as dark columns with
     warm windows, pink and teal signs as broken streaks that drift; nearer it turns clear teal with lights in the wall */
  const rows=[['#221a42',4],['#1f3fa8',6],['#2f7590',8],['#4796a8',h]];let y=P.y0;for(const [c,n] of rows){R(P.x0,y,w,Math.min(n,P.y1-y),c);y+=n;if(y>=P.y1)break;}
  R(P.x0,P.y0,w,1,'#a8e0da');   /* the glass edge, lit */
  const sh=Math.floor(t*2)%2;   /* the skyline hangs upside down from the glass edge: towers of their own heights, windows in rows */
  [[0,7,9],[7,5,13],[12,8,7],[20,4,16],[24,9,10],[33,6,6],[39,5,14],[44,8,9],[52,4,11]].forEach(([dx,cw,ch],k)=>{const x=P.x0+dx;if(x>=P.x1)return;cw=Math.min(cw,P.x1-x);
    R(x,P.y0+1,cw,ch-2,'#17132e');for(let yy=ch-2;yy<ch;yy++)R(x+((yy+sh)%2),P.y0+1+yy,Math.max(1,cw-1),1,'#17132e');
    for(let yy=P.y0+3;yy<P.y0+ch-3;yy+=3)for(let wx=x+1;wx<x+cw-1;wx+=2)if((wx*3+yy+k)%5<2)R(wx,yy,1,1,(k%3)?'#dfa868':'#f2d16b');});
  for(let k=0;k<6;k++){const x=P.x0+3+((k*19+Math.floor(t*1.5)*3)%(w-8)),yy=P.y0+14+((k*7)%14);R(x,yy,3+k%3,1,k%2?'#ff5fa8':'#a8e0da');}
  for(let x=P.x0+8;x<P.x1-4;x+=14){R(x,P.y1-3,3,1,'#a8e0da');R(x-1,P.y1-2,5,1,'#52a3b4');}}
/* ---- the flamingo as a neon sign (Neon City): the outline traced in one pink tube on a dark stand, flickers sometimes ---- */
function gsNeonFlamingo(x,y,t){const on=Math.floor(t*4+x)%37!==0,c=on?'#ff5fa8':'#b97a8c',hi=on?'#f4a7b9':'#b97a8c';
  R(x-1,y-1,3,2,'#1d1a22');R(x,y-8,1,7,'#4a3830');
  const P=(a,b,w,h)=>R(x+a,y+b,w,h,c);
  P(-5,-15,9,1);P(-6,-14,1,4);P(-5,-10,9,1);P(4,-14,1,4);P(3,-15,1,1);   /* body */
  P(3,-23,1,8);P(3,-25,3,1);P(6,-24,1,1);P(2,-24,1,1);P(7,-23,2,1);   /* neck, head, beak */
  P(0,-9,1,9);P(-2,-9,1,5);P(-3,-5,1,1);   /* the legs, one tucked */
  R(x-4,y-15,2,1,hi);R(x+3,y-21,1,2,hi);R(x+4,y-24,1,1,'#fffdf7');}
function gsTick(){gsAdminOwn();if(scene!=='garden')return;const id=gsty().sig;if(id===gsSig&&id===window.__gsBg)return;gsSig=id;if(bg.width&&window.__gsBg!==undefined&&window.__gsBg!==id)drawBG();}   /* redraw whenever the backdrop was drawn with another style (Sisi, 18 Dec 2026: it showed a mix after loading) */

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
    const LW=gsty().lawn||['#6f9f4a','#5c9a3c','#79a852'];ell(x0,y0+1,rx,ry,LW[1]);ell(x0,y0,rx,ry,LW[2]);ell(x0-1,y0-1,rx-3,ry-2,LW[2]);
    for(let i=0;i<rx*ry/4;i++){const a=r()*Math.PI*2,d=Math.sqrt(r()),x=Math.round(x0+Math.cos(a)*d*(rx-3)),y=Math.round(y0+Math.sin(a)*d*(ry-2));
      if(win){R(x,y-2,1,3,'#c69f72');R(x,y-3,1,1,i%2?'#dfa868':'#ffffff');continue;}   /* seed heads, a little snow */
      R(x,y-1,1,2,'#4f9e43');if(i%3)gsWild(x,y-1,C[Math.floor(r()*C.length)]);}
}}
/* a wildflower in the lawn: two leaves, a stem, a head (no single specks) */
function gsWild(x,y,c){R(x,y,1,3,'#4f9e43');R(x-1,y+1,1,1,'#5c9a3c');R(x+1,y+2,1,1,'#5c9a3c');R(x-1,y-2,3,1,c);R(x,y-3,1,3,c);R(x,y-2,1,1,c==='#f2d16b'?'#f2a03a':'#f2d16b');}

/* ---- the mushroom house (Cottagecore, house kind ''): a big round red cap with white spots over a cream stem, a round
   door, round windows, a little stovepipe; Sisi, 17 Dec 2026: "kleines Pilz Häuschen" ---- */
/* FG_HERO: hand-shaded hero sprites, made by tools/fg_heroes.py (style sheet rules); paste its output here */
const FG_PAL={o:'#5a3420',r:'#d9483b',h:'#e8506c',s:'#8a5a36',w:'#fffdf7',x:'#eef3f2',y:'#cfd6da',c:'#f6ead2',C:'#fffdf7',k:'#d9c4a3',K:'#dab78c',q:'#c69f72',Q:'#bc966c',d:'#8a5a36',D:'#6b4430',e:'#a06c48',f:'#3b2a22',g:'#f2d16b',G:'#glass',m:'#3c8a3a',M:'#4f9e43',n:'#2f7a3a',p:'#f4a7b9',l:'#c9a6e8',a:'#9f9ca2'};
const FG_MUSH={cx:37,b:55,m:[
'..........................................................................',
'.......................................................ffffffff...........',
'.......................................................yyyyyaaa...........',
'...............................ooooooooooooo............fyaaaf............',
'..........................ooooohhhhrrrrrrrrrooooo.......fyaaaf............',
'......................oooohhhhhhhhhrrrrrrrrrrrrrroooo...fyaaaf............',
'....................oohhhhhhhhhhrrrrrrrrrrrrrrrrrrrrroo.fyaaaf............',
'.................ooowxyhhhhhhhwwwwwrrrrrrrrrrrrrrrrrrrwofyaaaf............',
'................ohhwxyhhhhrrrwwwwwwxrrrrrrrrrrrrrrrrrwwwfyaaaf............',
'..............oohhhhhhrrrrrrwwwwwwxxxrrrrrrrrrrrrrrrrrwxfyaaaf............',
'.............ohhhhhhrrrrrrrrwwwwwxxxyrrrrrrrrrrrrrrrrrrrfyaaaf............',
'...........oohhhrrrrrrrrrrrrwwwwxxxyyrrrrrrrrrrrrrrrrrrrrrrrrroo..........',
'..........ohhhrrrrrrrrrrrrrrrwwxxxyyrrrrrrrrrrrrrrrrrrrrrrrrrrrso.........',
'.........ohhhrrrrrrrrrrrrrrrrrxxxyyrrrrrrrrrrrwwwwwrrrrrrrrrrrrrso........',
'........orhrrrrrwwwrrrrrrrrrrrrrrrrrrrrrrrrrrrwwwwxrrrrrrrrrrrrrrso.......',
'.......orrrrrrrwwwwwrrrrrrrrrrrrrrrrrrrrrrrrrwwwwxxyrrrrrrrrrrrrrsso......',
'......orrrrrrrwwwwwxxrrrrrrrrrrrrrrrrrrrrrrrrrwwxxyrrrrrrrrrrrrrrrsso.....',
'......rrrrrrrrwwwwxxxrrrrrrrrrrrrrrrrrrrrrrrrrwxxyyrrrrrrrrrrrrrrrsss.....',
'.....orrrrrrrrwwwxxxyrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrssso....',
'.....rrrrrrrrrrwxxxyrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrssss....',
'....orrrrrrrrrrrxxyrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrsssso...',
'....rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrwwwwwrrrrrrrrrrrrrrrrwwwrrrrsssss...',
'...orrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrwwwwwxxrrrrrrrrrrrrrrwwwwxrrrssssso..',
'...rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrwwwwxxyrrrrrrrrrrrrrrwwwxxrrrssssss..',
'...rrrrrrrrrrrrrrrrrrrrrwwwrrrrrrrrrrwwwxxyyrrrrrrrrrrrrrrwwxxyrrrssssss..',
'...rrrrrwwwrrrrrrrrrrrrwwwxyrrrrrrrrrrwxxyyrrrrrrrrrrrrrrrrxxyrrrsssssss..',
'...rrrrrwwxrrrrrrrrrrrrrwxyrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrsssssss..',
'.o.rrrrrwxyrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrswwwssss.o',
'.oorrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrswwxssssoo',
'.orrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrssswxyssssso',
'.orrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrsssssssssssssssssssssssssssssssso',
'.orrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrsssssssssssssssssssssssssssssssso',
'..ooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo.',
'......qQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQqqQq.....',
'..........QKKQKKQKeeeKQKKQKKQKKQKKQKKQKKQKKQKKQKKQKKQKKQKKQKKQKKQ.........',
'.................eeeeeCCCccffDdddDffccccccckkkeeeKKKQ.....................',
'................eewdGDDCCcffeDdddDdffcccccckeeeeeeeKQ.....................',
'...............eeGGdGGDDCcfeeDdddDddfcccccceeeGdGeDDQ.....................',
'...............eedddddDDCcfeeDdddDddfcccccceeGwdGGDDKQ....................',
'...............eeGGdGGDDCcfeeDdddDddfccccceeGGGdGGGDDQ....................',
'................eDGdGDDCCffeeDdddDddffcccceedddddddDDQ....................',
'.................DDDDDCCCfeeeDdddDdddfcccceeGGGdGGGDDQ....................',
'..................DDDCCCCfeeeDdddDdddfccccceeGGdGGDDKQ....................',
'....................qCCCCfeeeDdddDdddfccccceDDGdGDDDKQ....................',
'...................qCCCCcfeeeDdddDdddfccccccDDDDDDDKKKQ...................',
'...................qCCCCcfeeeDdddDdddfcccccckkDDDkKKKKQ...................',
'...................qCCCCcfeeeDdddggddfcccccckkkkkkKKKKQ...................',
'...................qCCCCcfeeeDdddggddfcccccckkkkkkKKKKQ...................',
'..................qCCCCccfeeeDdddDQddfcccccckkkkkkKKKKKQ..................',
'..................qCCCCccfeeeDdddDdddfcccccckkkkkkKKKKKQ..................',
'..................qCCCCccfeeeDdddDdddfcccccckkkkkkKKKKKQ..................',
'.................qCCCCcccfeeeDdddDdddfcccccckkkkkkkKKKKKQ.................',
'...........rh....qCCCCcccfeeeDdddDdddfcccccckkkkkkkKKKppQ.....rh..........',
'..........rwrs..llCCCCcccfeeeDdddDdddfcccccckkkkkkkKKKmMQ.ll.rwrs.........',
'...........ck...mMCCCccccfeeeDdddDdddfccccccckkkkkkkKKmKKQmM..ck..........',
'...........ck...mKKKKKKKyyyyyyyyyyyaaayKKKKKKKKKKKKKKKKKKQm...ck..........']};
/* FG_HERO end */
/* draws a map of single-letter colours; runs of one colour become one rect; 'G' takes the colour given (live glass) */
function fgSprite(S,x0,y0,glass){S.m.forEach((row,j)=>{let i=0;while(i<row.length){const k=row[i];let n=1;while(row[i+n]===k)n++;
    if(k!=='.')R(x0+i,y0+j,n,1,k==='G'?glass:FG_PAL[k]);i+=n;}});}
/* the Fairy Garden's fire ring: round field stones by the style sheet (outline in mossy grey-green, lit top left,
   shade bottom right), a tuft of moss on every other one; the back half before the fire, the front half after */
function fgFireStones(x,y,front){for(let k=0;k<9;k++){const a=k/9*Math.PI*2+.2,s=Math.sin(a);if(front!==(s>0))continue;
  const px=Math.round(x+Math.cos(a)*9),py=Math.round(y-1+s*3),w=k%3?2:1;
  R(px-w,py-1,w*2+1,3,'#6f9474');R(px-w+1,py-2,w*2-1,1,'#6f9474');R(px-w+1,py-1,w*2-1,2,'#9f9ca2');R(px-w+1,py-1,w,1,'#cfd6da');
  if(k%2&&!winterOn())R(px-1,py-3,2,1,'#4f9e43');if(winterOn())R(px-w+1,py-3,w*2-1,1,'#ffffff');}}
function drawMushroom(t){const c=HC,b=HB,win=winterOn(),nn=skyState().night,glass=mix('#9fc4ef','#ffd27a',nn),S=FG_MUSH;
  ell(c+3,b+1,27,3,'#2f7a3a');
  fgSprite(S,c-S.cx,b-S.b,glass);
  const cy=b-26;
  if(win){for(let a=-31;a<=31;a++){const u=a/35,h=Math.round(Math.sqrt(1-u*u)*25),d=Math.max(1,Math.round(5-Math.abs(a)/7)+((a*5)%3===0?1:0));R(c+a,cy-h,1,d,'#ffffff');R(c+a,cy-h+d,1,1,'#cfd6da');}R(c+18,cy-28,8,1,'#ffffff');}}

/* ---- the tower house (Neon City, house kind ''): a narrow stacked building, each floor a little shifted, lit windows,
   air-conditioner boxes, a tall neon sign with blocky glyphs, a water tank on the roof ---- */
function drawTower(t){const c=HC,b=HB,win=winterOn(),blink=Math.floor(t*2)%5!==0;
  /* Neon City house (Sisi, 18 Dec 2026: "a futuristic Japanese-inspired apartment with large, warmly lit windows"):
     a small modern concrete house on a wooden engawa. Ground floor: one big floor-to-ceiling window (clear glass on the
     left with a lamp, a sofa and a plant inside, shoji paper on the right), an indigo noren over the door, cedar slats.
     Upper floor juts out to the left: a long ribbon window with a pendant lamp and a cat on the sill, a round window.
     A thin flat roof, roof plants and an air-conditioner, paper lanterns under the overhang, a vertical sign.
     Outline in a dark of its own, light from the top left. */
  const L=c-24,W0=48,Rr=L+W0,K='#1d1924';
  ell(c,b+1,29,3,'#1f383d');
  /* the engawa: a low wooden deck along the front */
  R(L-6,b-2,W0+8,4,K);R(L-5,b-2,W0+6,2,'#8a5a36');R(L-5,b-2,W0+6,1,'#c69f72');for(let x=L-3;x<Rr+1;x+=5)R(x,b-1,1,1,'#5a3420');R(L-5,b,W0+6,1,'#5a3420');
  /* ground floor: concrete box */
  R(L-1,b-25,W0+2,24,K);R(L,b-24,W0,22,'#9f9ca2');R(L,b-24,W0,1,'#cfd6da');R(L,b-24,1,22,'#cfd6da');R(Rr-1,b-24,1,22,'#5a4660');
  for(let x=L+4;x<Rr-1;x+=8)R(x,b-20,1,1,'#5a4660');   /* the form-tie dots of poured concrete */
  /* the big window */
  const wx=L+3,wy=b-21,ww=22,wh=18;R(wx-1,wy-1,ww+2,wh+2,K);R(wx,wy,ww,wh,'#f2d16b');R(wx,wy+11,ww,wh-11,'#dfa868');
  R(wx+2,wy+2,1,12,'#3b2a22');R(wx,wy+1,5,2,'#fffdf7');R(wx+1,wy+3,3,1,'#f6ead2');   /* a floor lamp */
  R(wx+4,wy+12,7,3,'#6a3aa0');R(wx+4,wy+11,7,1,'#c9a6e8');R(wx+4,wy+15,1,2,'#3b2a22');R(wx+10,wy+15,1,2,'#3b2a22');   /* a sofa */
  R(wx+7,wy+9,2,2,'#f4a7b9');   /* a cushion */
  R(wx+1,wy+15,3,3,'#a06c48');disc(wx+2,wy+12,2,'#2f7a3a');R(wx+1,wy+10,2,1,'#4f9e43');   /* a plant */
  const sh=wx+12;R(sh,wy,ww-12,wh,'#f6ead2');for(let x=sh;x<wx+ww;x+=3)R(x,wy,1,wh,'#c69f72');for(let y=wy+4;y<wy+wh;y+=5)R(sh,y,ww-12,1,'#c69f72');R(sh,wy,1,wh,'#8a5a36');   /* shoji */
  R(wx,wy+wh,ww,1,'#5a4660');
  /* the door with a noren, cedar slats beside it */
  const dx=HX+2,dl=dx-3;R(wx+ww+1,b-24,Rr-1-(wx+ww+1),22,'#6b4430');for(let x=wx+ww+2;x<Rr-1;x+=2)R(x,b-24,1,22,'#8a5a36');
  R(dl-1,b-19,9,17,K);R(dl,b-18,7,16,'#dfa868');R(dl,b-10,7,8,'#c69f72');R(dl+5,b-9,1,2,'#3b2a22');
  for(let k=0;k<7;k++)if(k!==3)R(dl+k,b-18,1,6+(k%2),'#221a42');R(dl,b-18,7,1,'#1f3fa8');R(dl+1,b-15,1,1,'#fffdf7');R(dl+5,b-15,1,1,'#fffdf7');
  const pw=Rr-7;R(pw-1,b-21,6,6,K);R(pw,b-20,4,4,'#f2d16b');R(pw+2,b-20,1,4,'#c69f72');   /* a small square window */
  /* upper floor, jutting out to the left, white render */
  const U=L-6,uw=W0+2,ub=b-25,ut=ub-19;R(U-1,ut-1,uw+2,21,K);R(U,ut,uw,19,'#cfd6da');R(U,ut,uw,1,'#eef3f2');R(U,ut,1,19,'#eef3f2');R(U,ub-2,uw,2,'#9f9ca2');R(U+uw-1,ut,1,19,'#9f9ca2');
  R(U,ub,8,1,K);   /* the underside of the overhang */
  const rw=U+3,ry=ut+4,rww=30;R(rw-1,ry-1,rww+2,10,K);R(rw,ry,rww,8,'#f2d16b');R(rw,ry+5,rww,3,'#dfa868');for(let x=rw+10;x<rw+rww;x+=10)R(x,ry,1,8,'#3b2a22');
  R(rw+14,ry,1,2,'#3b2a22');R(rw+12,ry+2,5,2,'#fffdf7');R(rw+13,ry+4,3,1,'#f6ead2');   /* a pendant lamp */
  R(rw+3,ry+3,3,4,'#2a2430');R(rw+3,ry+2,1,1,'#2a2430');R(rw+5,ry+2,1,1,'#2a2430');R(rw+6,ry+6,2,1,'#2a2430');   /* the cat on the sill */
  for(let k=0;k<4;k++)R(rw+21+k*2,ry+3,1,4,['#e8506c','#4b9bd6','#f2a03a','#6a3aa0'][k]);   /* books */
  R(rw,ry+8,rww,1,'#9f9ca2');
  disc(Rr-8,ut+8,4,K);disc(Rr-8,ut+8,3,'#a8e0da');R(Rr-10,ut+6,2,1,'#eef3f2');R(Rr-8,ut+8,2,2,'#52a3b4');   /* a round window, cool light */
  /* paper lanterns under the overhang */
  for(const lx of [U+2,U+7]){R(lx+1,ub+1,1,2,K);R(lx,ub+3,3,5,'#e8506c');R(lx+1,ub+4,1,3,'#f2d16b');R(lx,ub+8,3,1,K);}
  /* a thin flat roof, plants, an air-conditioner, an antenna */
  R(U-3,ut-3,uw+6,3,K);R(U-2,ut-3,uw+4,1,'#5a4660');
  for(const [px,pw2] of [[U+2,14],[U+20,8]]){R(px,ut-6,pw2,3,'#6b4430');R(px,ut-6,pw2,1,'#8a5a36');for(let k=0;k<pw2;k+=3){R(px+k,ut-9,2,3,'#2f7a3a');R(px+k,ut-10,1,1,'#4f9e43');}}
  R(Rr-14,ut-11,9,8,K);R(Rr-13,ut-10,7,7,'#9f9ca2');R(Rr-13,ut-10,7,1,'#cfd6da');for(let y=ut-8;y<ut-4;y+=2)R(Rr-12,y,5,1,'#5a4660');
  R(Rr-3,ut-22,1,19,K);R(Rr-5,ut-17,5,1,K);R(Rr-3,ut-23,1,1,blink?'#e8506c':'#5a3420');
  /* the vertical sign on the right */
  const sx=Rr+1,sy=ut+2;R(sx-1,sy-1,9,36,K);R(sx,sy,7,34,'#221a42');
  for(let k=0;k<4;k++){const gy=sy+2+k*8,col=k%2?'#a8e0da':'#ff5fa8';if(!blink&&k===1)continue;R(sx+1,gy,5,1,col);R(sx+3,gy,1,6,col);R(sx+1,gy+3,1,3,col);R(sx+5,gy+3,1,2,col);}
  R(sx+3,sy+34,1,6,K);
  if(win){R(U-3,ut-4,uw+6,1,'#ffffff');R(U-2,ut-5,uw+4,1,'#ffffff');R(Rr-13,ut-12,7,1,'#ffffff');R(L-5,b-3,W0+6,1,'#ffffff');}}
/* little things with character for the Fairy Garden */
function gsCrocus(x,y,n){const C=[['#c9a6e8','#6a3aa0'],['#fffdf7','#c9a6e8'],['#f2d16b','#f2a03a'],['#f4a7b9','#e8506c']][n%4];
  for(let j=0;j<5;j++){const cx=x+[-4,-1,2,5,1][j],cy=y+[0,-2,1,-1,2][j];R(cx,cy,1,3,'#2f7a3a');R(cx-1,cy+1,1,2,'#4f9e43');R(cx-1,cy-3,3,3,C[0]);R(cx,cy-3,1,2,C[1]);R(cx,cy-4,1,1,C[0]);}}
function gsBunny(x,y,d,win){const f=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c);
  ell(x+(d>0?1:-1),y,5,1,'#2f7a3a');f(-4,-5,9,6,'#6f9474');f(2,-8,5,4,'#6f9474');f(2,-12,3,5,'#6f9474');f(4,-12,3,5,'#6f9474');
  f(-3,-4,7,4,'#cfd6da');f(-2,-5,5,1,'#eef3f2');f(3,-7,3,4,'#cfd6da');f(3,-11,1,4,'#cfd6da');f(5,-11,1,4,'#cfd6da');f(3,-10,1,2,'#eba3bb');f(5,-6,1,1,'#1d1a22');f(6,-5,1,1,'#eba3bb');f(-4,-3,2,2,'#ffffff');f(1,-2,4,2,'#9f9ca2');}
/* frogs (Sisi, 17 Dec 2026: "frogs"): sit on the lily pads, puff their throats, now and then hop to the next pad */
function gsFrog(x,y,croak){x=Math.round(x);y=Math.round(y);
  R(x-3,y-1,6,2,'#2f7a3a');R(x-2,y-2,4,1,'#4f9e43');R(x-3,y-3,2,2,'#4f9e43');R(x+1,y-3,2,2,'#4f9e43');R(x-3,y-3,1,1,'#fffdf7');R(x+2,y-3,1,1,'#fffdf7');R(x-2,y-3,1,1,'#1d1a22');R(x+1,y-3,1,1,'#1d1a22');
  R(x-4,y,2,1,'#2f7a3a');R(x+2,y,2,1,'#2f7a3a');if(croak)R(x-1,y,3,2,'#b8e0a8');}
/* fireflies over the Fairy Garden: single warm pixels drifting and blinking (pixels, no glow) */
function gsLife(t){if(!gsty().frogs||winterOn()||scene!=='garden')return;
  for(let i=0;i<14;i++){const bx=(i*53)%220+10,by=170+(i*37)%240,x=bx+Math.sin(t*.4+i)*12,y=by+Math.sin(t*.3+i*1.7)*8;if((Math.floor(t*2+i*.7))%4===0)continue;R(Math.round(x),Math.round(y),1,1,i%3?'#ffd23f':'#fffdf7');}}
/* a little delivery drone crosses the garden now and then (Neon City), parcel hanging below, a blinking light */
function gsDrone(t){const P=34,u=(t%P)/P;if(u>.45)return;const k=Math.floor(t/P),dir=k%2?-1:1,v=u/.45,x=Math.round(dir>0?-20+v*280:260-v*280),y=Math.round(196+((k*37)%60)+Math.sin(t*2)*2);
  const sp=Math.floor(t*20)%2;R(x-6,y-4,4,1,sp?'#9f9ca2':'#cfd6da');R(x+3,y-4,4,1,sp?'#cfd6da':'#9f9ca2');R(x-4,y-3,1,1,'#1d1a22');R(x+4,y-3,1,1,'#1d1a22');
  R(x-4,y-2,9,3,'#2d2d35');R(x-3,y-2,7,1,'#4a3830');R(x+(dir>0?4:-4),y-1,1,1,Math.floor(t*3)%2?'#e8506c':'#2d2d35');R(x,y+1,1,2,'#1d1a22');R(x-2,y+3,5,4,'#c69f72');R(x-2,y+3,5,1,'#dab78c');R(x,y+3,1,4,'#a06c48');}
function gsFrogs(pads,t,seed){if(!gsty().frogs||winterOn())return;   /* frogs sleep through December */
  for(let f=0;f<2;f++){const T=t/5+f*.5+seed,k=Math.floor(T),u=T-k,a=pads[(k+f*2)%pads.length],b=pads[(k+1+f*2)%pads.length];
    if(u<.88)gsFrog(a[0],a[1]-1,(t*1.3+f)%3<.4);
    else{const q=(u-.88)/.12;gsFrog(a[0]+(b[0]-a[0])*q,a[1]-1+(b[1]-a[1])*q-Math.sin(q*Math.PI)*6,false);}}}
/* ivy (Sisi, 17 Dec 2026: "ivy covered stuff"): a vine hanging down from (x,y), little leaves left and right */
function gsIvy(x,y,len,seed){let cx=x;for(let i=0;i<len;i++){const h=((i+seed)*37)%11;if(h===0)cx+=1;else if(h===5)cx-=1;R(cx,y+i,1,1,'#1f5a2e');
    if(i%3===seed%3){const s=(i+seed)%2?1:-2;R(cx+s,y+i-1,2,2,'#2f7a3a');R(cx+s+(s>0?1:0),y+i-1,1,1,'#4f9e43');}}}
/* ---- a white picket fence (Fairy Garden): pointed pickets on two rails; an arch of fairy lights over the gate ---- */
function gsPicket(x,y,w,win){R(x,y+4,w,2,'#cfd6da');R(x,y+10,w,2,'#cfd6da');
  for(let i=0;i<w;i+=4){R(x+i,y+1,3,13,'#9f9ca2');R(x+i,y+1,2,13,'#fffdf7');R(x+i,y,2,1,'#fffdf7');R(x+i+1,y-1,1,1,'#fffdf7');if(win)R(x+i,y-1,2,1,'#ffffff');}}
function gsPicketFence(fy,gx0,gx1,win,W0){gsPicket(-4,fy-11,gx0+4,win);gsPicket(gx1+3,fy-11,W0+8-gx1,win);
  for(let x=6;x<W0;x+=23){if(x>gx0-6&&x<gx1+8)continue;for(let k=0;k<9;k++)R(x-4+k,fy-12+((k*5)%3),2,2,k%2?'#2f7a3a':'#1f5a2e');gsIvy(x-3,fy-10,9+(x%5),x);gsIvy(x+3,fy-10,6+(x%4),x+1);}
  const ax=(gx0+gx1+3)/2,rx=(gx1-gx0+3)/2,top=fy-30;
  [gx0,gx1].forEach(gx=>{R(gx,fy-22,3,26,'#9f9ca2');R(gx,fy-22,2,26,'#fffdf7');});
  for(let a=0;a<=60;a++){const t=Math.PI*a/60,x=Math.round(ax-Math.cos(t)*rx),y=Math.round(fy-22-Math.sin(t)*(fy-22-top));R(x-1,y,3,2,'#2f7a3a');R(x,y,1,1,'#4f9e43');
    if(a%5===0){R(x,y-1,2,2,'#ffd23f');R(x,y-1,1,1,'#fffdf7');}}
  [gx0-1,gx1+2].forEach(gx=>{for(let y=fy-18;y<fy+2;y+=5){R(gx,y,2,2,'#ffd23f');}});}
/* ---- the fairy cottage (Fairy Garden, house kind ''): a low white house, flat dark roof, a sage plank door with a wreath,
   a mullioned window, a lamp by the door, string lights along the eave, a climbing rose and a peony ---- */
function drawFairyHouse(t){const c=HC,b=HB,win=winterOn(),nn=skyState().night,glass=mix('#9fc4ef','#ffd27a',.4+nn*.6);
  ell(c,b,26,3,'#2f7a3a');
  R(c-23,b-24,46,24,'#9f9ca2');R(c-22,b-23,44,23,'#fffdf7');R(c+12,b-23,10,23,'#eef3f2');R(c-22,b-23,44,1,'#cfd6da');
  R(c-26,b-29,52,5,'#3b2a22');R(c-25,b-28,50,3,'#4a3830');R(c-26,b-25,52,1,'#1d1a22');if(win)R(c-26,b-30,52,2,'#ffffff');
  const dx=HX;R(dx-5,b-18,10,18,'#4a3830');R(dx-4,b-17,8,17,'#6f9474');for(let x=dx-3;x<dx+4;x+=2)R(x,b-17,1,17,'#5f9a50');R(dx+2,b-9,1,1,'#ffd23f');
  for(let a=0;a<12;a++){const u=a/12*Math.PI*2;R(Math.round(dx+Math.cos(u)*2.5),Math.round(b-13+Math.sin(u)*2.5),1,1,a%3?'#2f7a3a':'#f4a7b9');}
  R(dx-9,b-15,3,4,'#1d1a22');R(dx-8,b-14,1,2,'#ffd23f');
  const wx=c+3;R(wx-1,b-19,14,12,'#fffdf7');R(wx,b-18,12,10,glass);R(wx+5,b-18,2,10,'#fffdf7');R(wx,b-14,12,1,'#fffdf7');R(wx-2,b-7,16,2,'#cfd6da');
  for(let x=c-25;x<c+26;x++){const u=((x-(c-25))%17)/17,y=b-23+Math.round(Math.sin(u*Math.PI)*3);R(x,y,1,1,'#1d1a22');if((x-(c-25))%5===2){R(x,y+1,1,2,'#ffd23f');}}
  for(let y=b-24;y<b-2;y+=3){R(c-21+((y>>1)%2),y,2,2,'#2f7a3a');if(!win&&y%2)R(c-20,y,2,2,'#f4a7b9');}
  if(gsty().ivy){for(let x=c-24;x<c+25;x+=2)R(x,b-25+((x*7)%3),2,2,x%4?'#2f7a3a':'#1f5a2e');[[c-24,16,1],[c-13,7,2],[c-2,5,3],[c+14,12,4],[c+22,19,5]].forEach(([x,l,s])=>gsIvy(x,b-24,l,s));}
  if(!win){disc(c+19,b-3,5,'#2f7a3a');disc(c+18,b-4,4,'#3c8a3a');R(c+16,b-7,3,3,'#f4a7b9');R(c+20,b-6,3,3,'#eba3bb');R(c+17,b-6,1,1,'#fffdf7');}
  else{disc(c+19,b-3,5,'#2f7a3a');R(c+15,b-8,9,2,'#ffffff');}}
/* ---- the stone birdbath (Fairy Garden), where the fountain stands: a foot, a column, a wide bowl, a small top bowl ---- */
/* the Fairy Garden's drawing rules (style sheet, 17 Dec 2026): a 1 px outline in a darker colour of the object's own ramp
   (never black), light from the top left (a highlight on the left and top edges), shade on the right and below,
   a dark-green ground shadow; small things keep two colours and the outline */
const FG_STONE={o:'#6f9474',sh:'#9f9ca2',b:'#cfd6da',hi:'#eef3f2'};
function drawBirdbath(t){const x=FOUNT.x,y=FOUNT.y,ice=iceOn(),win=winterOn(),S=FG_STONE,wat=ice?'#eef3f2':'#4796a8';
  ell(x+2,y+2,13,3,'#2f7a3a');
  R(x-8,y-4,16,7,S.o);R(x-7,y-3,14,5,S.b);R(x-7,y-3,14,1,S.hi);R(x+2,y-2,5,4,S.sh);
  R(x-4,y-15,8,12,S.o);R(x-3,y-15,6,12,S.b);R(x-3,y-15,1,12,S.hi);R(x+1,y-15,2,12,S.sh);
  ell(x,y-16,15,5,S.o);ell(x,y-16,14,4,S.sh);ell(x-1,y-17,13,3,S.b);ell(x,y-17,10,2,wat);R(x-7,y-18,4,1,ice?'#ffffff':'#a8e0da');R(x-13,y-17,2,1,S.hi);
  R(x-2,y-25,5,9,S.o);R(x-1,y-25,3,9,S.b);R(x-1,y-25,1,9,S.hi);
  ell(x,y-26,7,3,S.o);ell(x,y-26,6,2,S.b);ell(x,y-27,4,1,wat);R(x-5,y-27,2,1,S.hi);
  R(x-2,y-33,5,6,S.o);R(x-1,y-32,3,4,S.b);R(x-1,y-32,1,4,S.hi);
  gsIvy(x-3,y-14,11,2);
  if(!win){const ph=Math.floor(t/3.2)%4,L=ph===2,bx=x+(L?-9:8),by=y-18,bob=(Math.floor(t*4)%6===0)?1:0,d=L?-1:1;   /* a little bluebird hops round the rim and dips its beak */
    const px=(a,b,w,h,c)=>R(d>0?bx+a:bx-a-w+1,by+b+bob,w,h,c);
    px(-3,-4,6,4,'#2f7590');px(-2,-3,4,2,'#4b9bd6');px(-2,-4,3,1,'#7fb2e8');px(1,-6,4,3,'#2f7590');px(2,-5,2,1,'#4b9bd6');px(3,-5,1,1,'#1d1a22');px(5,-5,1,1,'#f2a03a');px(-1,-1,3,1,'#f4a7b9');px(-4,-3,1,2,'#2f7590');}
  if(win){ell(x,y-18,13,1,'#ffffff');R(x-1,y-33,3,1,'#ffffff');}}
function drawStyleHouse(k,t){if(k==='mushroom')drawMushroom(t);else if(k==='fairy')drawFairyHouse(t);else if(k==='tower')drawTower(t);else drawCottage(t);}

/* ---- backdrops behind the garden, instead of the hills ---- */
function gsBack(k,hz,W0,win){
  if(k==='forest'){   /* a deep wood: three rows of round crowns, darker far back, a few trunks */
    for(const [dy,cA,cB,step,rr] of [[-14,'#2f7a3a','#3c8a3a',11,10],[-6,'#2f7a3a','#4a7a32',9,9],[2,'#3c8a3a','#5c9a3c',8,8]]){
      for(let x=-8;x<W0+12;x+=step){const h=((x*73+dy*31)>>>0)%7,r0=rr+(h%4);const y=hz+dy-h;
        disc(x,y,r0,cA);disc(x-1,y-1,r0-1,cB);R(x-2,y-r0+1,3,1,'#6f9f4a');if(win)snowCap(x,y,r0);}
      R(0,hz+dy+4,W0,22,cA);}
}
  else if(k==='fairy'){   /* blue hour: big dark crowns, their undersides lit gold by the garden lights, string lights sagging between them, a moon */
    const mx=Math.floor(W0*.78),my=hz-62;disc(mx,my,6,'#f6ead2');disc(mx+3,my-2,5,'#1f3fa8');R(mx-5,my-1,1,2,'#fffdf7');
    const st=rng(5);for(let i=0;i<W0/14;i++){const x=Math.floor(st()*W0),y=hz-96+Math.floor(st()*56);R(x,y,1,1,i%5?'#c9a6e8':'#fffdf7');}   /* first stars */
    const TC=[['#1f5a2e','#2f7a3a',0],['#1f5a2e','#2f7a3a',0],['#1f5a2e','#2f7a3a','#c9a6e8'],['#1f5a2e','#3c8a3a','#f4a7b9'],['#1f5a2e','#2f7a3a',0],['#1f5a2e','#3c8a3a','#fffdf7']];   /* green crowns; some in blossom (pink, white, lilac) */
    for(const [dy,step,rr] of [[-20,14,13],[-6,11,11]]){
      for(let x=-8;x<W0+12;x+=step){const h=((x*73+dy*31)>>>0)%9,r0=rr+(h%5);const n=Math.round((x+8)/step),y=hz+dy-h,q=dy<-10?0:(n%6===2?3:n%6===5?5:n%12===8?2:0),[cA,cB,fl]=TC[q];   /* every few front crowns one in blossom, in turn */
        disc(x,y,r0,dy<-10&&q===0?'#10241a':cA);disc(x-1,y-1,r0-1,cB);
        if(fl&&!win){for(let k=0;k<7;k++){const a=Math.PI*(1.05+k*.13),d=r0-3-(k%2)*3,px=Math.round(x-1+Math.cos(a)*d),py=Math.round(y-1+Math.sin(a)*d*.8);R(px,py,2,2,fl);R(px,py,1,1,'#fffdf7');}}   /* blossoms on the lit upper left of the crown */
        if(win)snowCap(x,y,r0);}
      R(0,hz+dy+6,W0,24,dy<-10?'#10241a':'#1f5a2e');}
    /* string lights swagging from crown to crown at different heights, no posts */
    const sr=rng(9);let x0=-4,y0=hz-6;while(x0<W0){const w=34+Math.floor(sr()*24),y1=hz-12+Math.floor(sr()*12),sag=5+Math.floor(sr()*5);
      for(let x=x0;x<x0+w;x++){const u=(x-x0)/w,y=Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag);R(x,y,1,1,'#1d1a22');if((x-x0)%6===3){R(x,y+1,2,2,'#ffd23f');R(x,y+1,1,1,'#fffdf7');}}
      x0+=w;y0=y1;}}
  else if(k==='neon'){   /* Tokyo at night from a roof garden (Sisi, 18 Dec 2026, "Cozy Cyberpunk Rooftop Garden"): three depths of city.
       Far: a violet silhouette with stepped tops, domes and masts. Middle: buildings you can tell apart (a pagoda tower,
       a capsule tower, a big apartment block, a tower with a screen), their windows lit floor by floor in warm runs.
       Near: two dark glass towers framing the view, a monorail with a lit train. No random sparkle. */
    const O=OX,base=hz+16;
    {const mx=O+40,my0=hz-122;disc(mx,my0,8,'#d9c4a3');disc(mx-1,my0-1,7,'#f6ead2');R(mx+2,my0+1,2,2,'#d9c4a3');R(mx-3,my0-5,3,1,'#fffdf7');
      [[12,-150],[78,-140],[118,-158],[164,-146],[206,-154],[232,-136],[96,-128],[150,-126]].forEach(([sx,sy],k)=>R(O+sx,hz+sy,1,1,k%3?'#c9a6e8':'#fffdf7'));}
    for(const [cy,cw] of [[hz-84,'#221a42'],[hz-70,'#6a3aa0']])for(let x=-10;x<W0;x+=58+((x*7)%19)){R(x,cy,34+((x*3)%20),2,cw);R(x+6,cy-1,18,1,cw);}   /* thin cloud bands */
    /* windows lit in runs, floor by floor: rooms, not noise */
    const lit=(x0,y0,w,h,sx,sy,cols,seed)=>{for(let y=y0,f=0;y<y0+h;y+=sy,f++){const s=((f*37+seed*11)%7),n=((f*13+seed*5)%5);
        for(let x=x0,i=0;x<x0+w;x+=sx,i++){const on=(i>=s&&i<s+n)||((i+f+seed)%9===0);if(on)R(x,y,1,2,cols[(f+seed)%cols.length]);}}};
    /* far: the violet silhouette, stepped tops, domes, masts */
    {let x=-6,k=0;while(x<W0){const w=10+((k*7)%9),h=46+((k*29)%38),y=base-h;R(x,y,w,h,'#221a42');
        const top=k%4;if(top===0){R(x+2,y-4,w-4,4,'#221a42');R(x+4,y-7,w-8,3,'#221a42');}else if(top===1){disc(x+w/2|0,y,Math.min(5,w/2|0),'#221a42');}else if(top===2){R(x+(w>>1),y-14,1,14,'#221a42');}
        lit(x+2,y+4,w-4,h-8,3,6,['#6a3aa0'],k);x+=w;k++;}}
    /* middle: buildings with their own faces */
    const body=(x,y,w,h,c,edge)=>{R(x,y,w,base-y,c);R(x,y,1,base-y,edge);R(x+w-1,y,1,base-y,'#17132e');};
    /* a pagoda tower: flared roofs every floor, red lanterns at the corners */
    {const x=O+6,w=18,y=hz-58;body(x+2,y,w-4,0,'#2a2430','#5a4660');
      for(let f=0;f<5;f++){const ry=y+f*11;R(x-1,ry,w+2,2,'#1d1924');R(x-2,ry+1,1,1,'#1d1924');R(x+w+1,ry+1,1,1,'#1d1924');R(x,ry,w,1,'#5a4660');R(x-2,ry+2,1,2,'#e8506c');R(x+w+1,ry+2,1,2,'#e8506c');
        for(let k=0;k<3;k++)R(x+4+k*4,ry+4,2,4,(f+k)%3?'#dfa868':'#f2d16b');}
      R(x+w/2-1|0,y-6,2,6,'#1d1924');R(x+(w>>1),y-11,1,5,'#9f9ca2');}
    /* a capsule tower: stacked pods, each with a round window */
    {const x=O+34,w=20,y=hz-74;body(x+5,y,w-10,0,'#2d2d35','#5a4660');
      for(let f=0;f<9;f++)for(const side of [0,1]){const px=side?x+w-8:x,py=y+3+f*8+side*4;if(py>base-8)continue;R(px,py,8,7,'#9f9ca2');R(px,py,8,1,'#cfd6da');R(px+7,py,1,7,'#5a4660');
        const on=(f*3+side*5)%4!==0;disc(px+4,py+3,2,'#1d1924');R(px+3,py+2,2,2,on?((f+side)%3?'#f2d16b':'#a8e0da'):'#2d2d35');}
      R(x+9,y-9,1,9,'#9f9ca2');R(x+9,y-10,1,1,'#e8506c');}
    /* the far mid towers between them, plain, windows in runs */
    [[O+60,16,62],[O+104,12,80],[O+178,14,58]].forEach(([x,w,h],k)=>{const y=base-h;body(x,y,w,0,'#2a2430','#4a3830');lit(x+2,y+4,w-3,h-8,3,5,['#dfa868','#f2d16b','#a8e0da'],k+3);});
    /* an apartment block: balconies, warm rooms, one teal kitchen */
    {const x=O+124,w=34,y=hz-44;body(x,y,w,0,'#2d2d35','#5a4660');R(x,y-2,w,2,'#1d1924');
      for(let f=0;f<6;f++){const fy=y+4+f*7;R(x+1,fy+4,w-2,1,'#1d1924');for(let k=0;k<5;k++){const on=(f*5+k*3)%7<4;R(x+3+k*6,fy,4,3,on?((f+k)%4?'#dfa868':'#a8e0da'):'#221a42');if(on)R(x+3+k*6,fy,4,1,'#f2d16b');}}}
    /* a tower with a big screen: a pink and teal picture of a fish */
    {const x=O+196,w=22,y=hz-96;body(x,y,w,0,'#2a2430','#5a4660');lit(x+3,y+40,w-5,56,3,5,['#dfa868','#f2d16b'],9);
      R(x+1,y+6,w-2,24,'#1d1924');R(x+2,y+7,w-4,22,'#221a42');R(x+2,y+7,w-4,2,'#6a3aa0');
      const fx=x+5,fy=y+14;R(fx,fy+2,9,5,'#ff5fa8');R(fx+1,fy+1,7,1,'#ff5fa8');R(fx+1,fy+7,7,1,'#ff5fa8');R(fx+9,fy+1,3,2,'#ff5fa8');R(fx+9,fy+6,3,2,'#ff5fa8');R(fx+9,fy+3,2,3,'#ff5fa8');R(fx+2,fy+3,1,1,'#fffdf7');R(fx+4,fy+3,1,3,'#f4a7b9');
      for(let k=0;k<3;k++)R(x+4+k*5,y+26,3,1,'#a8e0da');R(x+10,y-12,1,12,'#9f9ca2');R(x+10,y-13,1,1,'#e8506c');}
    /* near: two dark glass towers framing the view, warm floors, vertical signs */
    const glass=(x,w,h,sign)=>{const y=hz+18-h;R(x,y,w,h+12,'#1f3fa8');R(x,y,1,h+12,'#4b9bd6');R(x+w-1,y,1,h+12,'#17132e');
      for(let gx=x+2;gx<x+w-1;gx+=3)R(gx,y+3,1,h+8,'#2f7590');lit(x+2,y+5,w-3,h-4,3,7,['#f2d16b','#dfa868'],x);
      R(x+2,y-3,w-4,3,'#1f3fa8');R(x+2,y-3,1,3,'#4b9bd6');
      const sx=sign<0?x-6:x+w+1,sy=y+18;R(sx,sy,5,30,'#1d1924');for(let k=0;k<4;k++){const gy=sy+2+k*7,c=k%2?'#a8e0da':'#ff5fa8';R(sx+1,gy,3,1,c);R(sx+2,gy,1,5,c);R(sx+1,gy+3,1,2,c);}};
    glass(O-4,14,104,1);glass(O+226,18,112,-1);
    /* the monorail in front, dark, with a lit train */
    const my=hz-14;for(let x=0;x<W0;x+=34){R(x,my+2,3,40,'#17132e');R(x+1,my+2,1,40,'#2d2d35');}
    R(0,my,W0,3,'#2d2d35');R(0,my+2,W0,1,'#6a3aa0');R(0,my+3,W0,1,'#17132e');
    const tx=O+150;R(tx,my-6,30,6,'#cfd6da');R(tx,my-5,30,1,'#eef3f2');for(let k=tx+3;k<tx+28;k+=5)R(k,my-4,3,2,'#f2d16b');R(tx,my-1,30,1,'#2f7590');
    if(win){for(let x=0;x<W0;x++)R(x,my-1,1,1,'#ffffff');}}}

/* ---- the ground: moss and clover (Cottagecore), dark street tiles (Neon City) ---- */
function gsGround(k,gt,W0,H0,win){const r=rng(19);
  if(k==='moss'){
    for(let i=0;i<W0*(H0-gt)/520;i++){const x=Math.floor(r()*W0),y=gt+4+Math.floor(r()*(H0-gt-6)),t=r();
      if(t<.45){ell(x,y,3+Math.floor(r()*3),1+Math.floor(r()*2),'#5c9a3c');R(x-1,y-1,2,1,'#79a852');}   /* a moss cushion */
      else if(t<.8){const c=r()<.5?'#84bc52':'#79a852';R(x,y,2,2,c);R(x+2,y+1,2,2,c);R(x+1,y+2,2,2,c);R(x+1,y+1,1,1,'#4f9e43');}   /* clover */
}}
  else if(k==='crocus'){const r=rng(83);   /* a calm lawn; crocuses, lanterns and bunnies only where they mean something (Sisi: "simple") */
    for(let i=0;i<W0*(H0-gt)/700;i++){const x=Math.floor(r()*W0),y=gt+6+Math.floor(r()*(H0-gt-6)),c=r()<.5?'#3c8a3a':'#5f9a50';R(x,y,1,2,c);R(x+2,y,1,2,c);R(x+1,y+1,1,1,c);}
    const at=(cx,cy)=>[OX+cx,OY+cy];
    /* light falls on the grass: stepped pools under the lanterns, the fire and the lit door (palette steps, no glow) */
    const pool=(cx,cy,rx)=>{const [x,y]=at(cx,cy);ell(x,y,rx,Math.round(rx*.42),'#4f9e43');ell(x,y,Math.round(rx*.66),Math.round(rx*.28),'#6f9f4a');ell(x,y,Math.round(rx*.36),Math.round(rx*.16),'#82b05a');};
    [[74,238,22]].forEach(([a,b,r0])=>pool(a,b,r0));   /* only the fire lights the grass (Sisi: no mini lanterns) */
    if(!win)[[30,178],[106,178],[98,272],[144,274],[64,404],[176,404]].forEach(([a,b],n)=>gsCrocus(...at(a,b),n));
    [[62,306,1]].forEach(([a,b,d])=>gsBunny(...at(a,b),d,win));}
  else if(k==='neongrass'){   /* a rooftop garden at night (Sisi, 18 Dec 2026, "Cozy Cyberpunk Rooftop Garden"): no more one big lawn.
       Mauve stone terraces (the house terrace across the top, a walk down the middle to the gate, a plaza round the basin,
       the pool terrace) with a pale kerb, lawns between them in deep green, planters at the sides. Neon and warm windows
       lie on the wet stone as stepped reflections (palette steps, no glow). */
    const at0=(cx,cy)=>[OX+cx,OY+cy],q=rng(77);
    /* the lawns: deep green, a few tufts with a light tip, petrol shadow under each */
    for(let i=0;i<W0*(H0-gt)/700;i++){const x=Math.floor(q()*W0),y=gt+6+Math.floor(q()*(H0-gt-6)),n=2+Math.floor(q()*3),g2=q()<.5;
      R(x-1,y+3,n+2,1,'#1f383d');for(let k=0;k<n;k++){const h=2+((k*5+x)%3);R(x+k,y+3-h,1,h,g2?'#1f5a2e':'#3d5a4c');if(k%2===0)R(x+k,y+3-h,1,1,g2?'#2f7a3a':'#6f9474');}}
    /* stone slabs 12 x 6, rows offset, dark joints, a light top edge on every slab, a pale kerb round the outside */
    const slabs=(cx,cy,w,h,kerb)=>{const [x0,y0]=at0(cx,cy);R(x0,y0,w,h,'#5a4660');
      for(let y=0;y<h;y+=8){R(x0,y0+y,w,1,'#2a2430');for(let x=((y/8)%2)*8-16;x<w;x+=16){if(x>=0)R(x0+x,y0+y,1,8,'#2a2430');{const a=Math.max(0,x+1),b=Math.min(w,x+16);if(b>a)R(x0+a,y0+y+1,b-a,1,'#8a5277');if(x+1>=0&&x+1<w)R(x0+x+1,y0+y+1,1,7,'#8a5277');}}}
      const hs=((cx*7+cy*3)%5);for(let k=0;k<w*h/260;k++){const sx=(k*53+hs*17)%w,sy=(k*31+hs*7)%h;if(sy%8>2&&sx%16>2)R(x0+sx,y0+sy,2,1,'#4a3830');}
      if(kerb){R(x0-1,y0-1,w+2,1,'#9f9ca2');R(x0-1,y0+h,w+2,1,'#9f9ca2');R(x0-1,y0+h+1,w+2,1,'#1f383d');R(x0-1,y0,1,h,'#9f9ca2');R(x0+w,y0,1,h,'#9f9ca2');R(x0+w+1,y0,1,h+1,'#1f383d');}};
    /* round plaza: slabs clipped to an ellipse */
    const plaza=(cx,cy,ax,ay)=>{const [px,py]=at0(cx,cy);for(let y=-ay;y<=ay;y++){const half=Math.round(ax*Math.sqrt(Math.max(0,1-(y/ay)**2)));R(px-half-1,py+y,half*2+2,1,'#9f9ca2');R(px-half,py+y,half*2,1,(y+ay)%8===0?'#2a2430':(y+ay)%8===1?'#8a5277':'#5a4660');
        for(let x=-half+(((y+ay)/8|0)%2)*8;x<half;x+=16)if((y+ay)%8)R(px+x,py+y,1,1,'#2a2430');}
      R(px-ax,py+ay+1,ax*2,1,'#1f383d');};
    /* a reflection on wet stone: stepped streaks under a light, longer near, broken further away */
    const refl=(cx,cy,len,c1,c2)=>{const [x,y]=at0(cx,cy);for(let k=0;k<len;k+=2){const w=Math.max(1,3-(k>>2)),c=k<len/2?c2:c1;if(k>len*.6&&(k>>1)%2)continue;R(x-(w>>1),y+k,w,1,c);}};
    slabs(-20,140,280,44,false);R(...at0(-20,184),280,1,'#9f9ca2');R(...at0(-20,185),280,1,'#1f383d');   /* the house terrace, across the top */
    slabs(110,186,20,54,true);   /* the walk down to the basin */
    plaza(FOUNT.x,FOUNT.y+2,40,15);
    slabs(110,276,20,74,true);   /* the walk from the basin to the gate */
    slabs(132,340,128,66,true);   /* the pool terrace */
    slabs(100,342,32,64,false);   /* where the walk meets it */
    /* warm windows of the house on the terrace, the sign's pink, the rail's pink line at the back */
    if(!win){for(let x=HC-20;x<HC-6;x+=2)refl(x,HB+1,14,'#a06c48','#c69f72');for(let x=HC+20;x<HC+24;x+=2)refl(x,HB+1,16,'#8a5277','#ff5fa8');
      for(let x=4;x<236;x+=10)refl(x,141,6,'#8a5277','#8a5277');}
    /* planters at the sides: brick boxes, green and a few orange flowers */
    const planter=(x,y,w,h)=>{const [px,py]=at0(x,y);R(px,py,w,h,'#5a3420');R(px,py,w,1,'#a06c48');R(px,py,1,h,'#8a5a36');for(let yy=py+3;yy<py+h;yy+=3)R(px+1,yy,w-2,1,'#3b2a22');R(px,py+h,w,1,'#1f383d');
      if(win){R(px,py-2,w,2,'#ffffff');return;}const r2=rng(x*13+y);for(let k=0;k<w;k+=4){const rr=3+Math.floor(r2()*3);disc(px+k+2,py-1,rr,'#1f5a2e');disc(px+k+1,py-2,rr-1,'#3c8a3a');R(px+k,py-rr,2,1,'#5c9a3c');if(r2()<.4)R(px+k+2,py-rr+1,2,2,'#f2a03a');}};
    planter(0,226,20,12);planter(0,300,16,10);planter(220,232,20,12);planter(224,306,16,10);planter(8,398,30,8);
    /* few strong warm lights: stone lanterns, their light on the stone */
    const lantern=(x,y)=>{const [px,py]=at0(x,y);if(!win){refl(x,y+2,10,'#a06c48','#c69f72');}
      R(px-3,py-12,7,2,'#2d2d35');R(px-4,py-13,9,1,'#4a3830');R(px-2,py-10,5,4,'#1d1924');R(px-1,py-9,3,2,'#f2d16b');R(px-1,py-6,3,6,'#2d2d35');R(px-1,py-6,1,6,'#4a3830');R(px-3,py,7,1,'#1d1924');if(win)R(px-4,py-14,9,1,'#ffffff');};
    lantern(104,198);lantern(136,320);lantern(POOL.x0-12,POOL.y1+4);}}

/* ---- Neon City railing (cozy cyberpunk, 18 Dec 2026): you stand on a roof; below the rail the city's lights,
   dark posts, a top rail with a thin neon strip, a little lit cap on every few posts ---- */
function gsRail(x,y,w,h,win,city){
  if(city){R(x,y,w,h,'#17132e');for(let k=0,sy=y+4;sy<y+h-12;sy+=4,k++)for(let px=x+(k%2)*3;px<x+w;px+=6)R(px,sy,2,1,k%3===0?'#f2d16b':k%3===1?'#6a3aa0':'#2f6467');}   /* streets far below: tidy rows of lights */
  const ry=y+h-11;R(x,ry,w,2,'#2d2d35');R(x,ry,w,1,'#ff5fa8');R(x,ry+6,w,1,'#2d2d35');R(x,y+h-1,w,1,'#1d1a22');
  for(let k=x+3;k<x+w;k+=12){R(k,ry,2,11,'#1d1a22');R(k,ry,1,11,'#2d2d35');if(((k-x)/12|0)%3===0)R(k,ry-1,2,1,'#a8e0da');}
  if(win)for(let i=0;i<w;i++)if((i*7)%11>1)R(x+i,ry-1,1,1,'#ffffff');}
/* a little drinks vending machine beside the house (Neon City), lit front, two rows of cans */
function gsVending(x,y,win){R(x-6,y-1,13,2,'#1d1a22');R(x-6,y-22,12,21,'#2d2d35');R(x-6,y-22,12,1,'#4a3830');R(x+5,y-22,1,21,'#1d1a22');
  R(x-5,y-20,7,10,'#a8e0da');for(let k=0;k<3;k++){R(x-4+k*2,y-19,1,3,['#ff5fa8','#f2d16b','#e8506c'][k]);R(x-4+k*2,y-15,1,3,['#4b9bd6','#ff5fa8','#f2d16b'][k]);}
  R(x+3,y-19,2,1,'#e8506c');R(x+3,y-16,2,2,'#1d1a22');R(x-5,y-7,7,3,'#1d1a22');R(x-6,y-23,12,1,'#ff5fa8');if(win)R(x-6,y-24,12,1,'#ffffff');}
function gsWall(x,y,w,h,win){R(x,y,w,h,'#2d2d35');R(x,y,w,1,'#ff5fa8');R(x,y+1,w,1,'#6a3aa0');R(x,y+h-1,w,1,'#1d1a22');
  for(let k=x+16;k<x+w;k+=16){R(k,y+2,1,h-3,'#221a42');}
  for(let k=x+6;k<x+w-4;k+=32){R(k,y+h-6,4,3,'#a8e0da');}
  if(win)for(let i=0;i<w;i++){if((i*7)%11>1)R(x+i,y-1,1,1,'#ffffff');}}
function gsWallFence(fy,gx0,gx1,win,W0){gsRail(-4,fy-9,gx0+4,12,win,false);gsRail(gx1+3,fy-9,W0+8-gx1,12,win,false);
  [gx0,gx1].forEach(gx=>{R(gx-1,fy-15,5,19,'#1d1a22');R(gx,fy-14,3,18,'#2d2d35');R(gx+1,fy-14,1,18,gx===gx0?'#ff5fa8':'#a8e0da');});}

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

/* ---- the reflecting basin (Neon City), where the fountain stands: a dark pool and a neon ring ---- */
function drawBasin(t){const x=FOUNT.x,y=FOUNT.y,ice=iceOn(),win=winterOn(),on=Math.floor(t*1.5)%4!==0;
  R(x-26,y-9,52,18,'#1d1a22');R(x-25,y-8,50,16,'#2d2d35');R(x-25,y-8,50,1,'#ff5fa8');R(x-25,y+6,50,2,'#221a42');
  R(x-21,y-5,42,10,ice?'#cfd6da':'#2f7590');R(x-21,y-5,42,1,'#1d1a22');
  if(!ice){for(let i=0;i<3;i++){const k=Math.floor(t*1.5+i*7)%34;R(x-19+k,y-2+i*2,6,1,'#a8e0da');}}else R(x-14,y-3,6,1,'#ffffff');
  R(x,y-14,2,12,'#1d1a22');
  const rc=on?'#ff5fa8':'#6a3aa0';for(let a=0;a<40;a++){const u=a/40*Math.PI*2;R(Math.round(x+Math.cos(u)*9),Math.round(y-24+Math.sin(u)*9),2,2,rc);}
  R(x-1,y-25,4,2,on?'#a8e0da':'#2d2d35');
  if(win)R(x-25,y-9,50,1,'#ffffff');}

/* ---- the pool deck in planks ---- */
function gsDeck(P){const x=P.x0-7,y=P.y0-7,w=P.x1-P.x0+14,h=P.y1-P.y0+14;
  R(x,y,w,h,'#c69f72');
  for(let yy=y,row=0;yy<y+h;yy+=4,row++){R(x,yy+3,w,1,'#a06c48');for(let k=x+(row%3)*7;k<x+w;k+=19)R(k,yy,1,3,'#a06c48');R(x,yy,w,1,row%2?'#dfa868':'#c69f72');}
  R(x,y,w,1,'#dfa868');R(x,y+h-1,w,1,'#8a5a36');R(P.x0-1,P.y0-1,P.x1-P.x0+2,P.y1-P.y0+2,'#6b4430');
  [P.x0+6,P.x0+12].forEach(lx=>{R(lx,P.y0-6,1,9,'#e6e6e6');R(lx+1,P.y0-6,1,9,'#9a9a9a');});R(P.x0+6,P.y0-2,7,1,'#cfcfcf');}

/* ---- a lily pond with a stone rim (Fairy Garden), where the pool is: round corners, moss, mossy stones, reeds;
   the water and the swimming stay the pool's own ---- */
function gsStoneRim(P){const cx=(P.x0+P.x1)/2,cy=(P.y0+P.y1)/2,rx=(P.x1-P.x0)/2+7,ry=(P.y1-P.y0)/2+7;
  for(let dy=-ry;dy<=ry;dy++){const u=dy/ry,w=Math.round(rx*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),3)),1/3));R(Math.round(cx-w),Math.round(cy+dy),w*2,1,'#2f7a3a');}}
function gsStoneEdge(P,win){const x0=P.x0,x1=P.x1,y0=P.y0,y1=P.y1,cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0)/2,ry=(y1-y0)/2;
  /* round the water off (a soft squircle): moss outside the curve */
  for(let dy=-ry;dy<=ry;dy++){const u=dy/ry,w=Math.round(rx*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),3)),1/3));
    if(w<rx){R(x0,Math.round(cy+dy),Math.round(rx-w),1,'#2f7a3a');R(Math.round(cx+w),Math.round(cy+dy),Math.round(rx-w)+1,1,'#2f7a3a');}}
  /* stones of different sizes round the edge, not evenly spaced */
  const r=rng(61),L=[];for(let a=0;a<Math.PI*2;){const ca=Math.cos(a),sa=Math.sin(a),k=Math.pow(Math.pow(Math.abs(ca),3)+Math.pow(Math.abs(sa),3),-1/3);
    L.push([cx+ca*(rx+1)*k,cy+sa*(ry+1)*k,2+Math.floor(r()*3)]);a+=.28+r()*.22;}
  L.sort((p,q)=>p[1]-q[1]).forEach(([x,y,sz],n)=>{x=Math.round(x);y=Math.round(y);ell(x,y+1,sz,Math.max(1,sz-1),'#6f9474');ell(x,y,sz,Math.max(1,sz-1),'#9f9ca2');R(x-sz+1,y-sz+1,sz,1,'#cfd6da');R(x-sz,y-sz+2,1,Math.max(1,sz-2),'#cfd6da');R(x-sz+2,y-sz+1,1,1,'#eef3f2');R(x+1,y+Math.max(0,sz-2),sz-1,1,'#6f9474');if(n%3===0)R(x,y-sz+1,2,1,'#4f9e43');if(win)R(x-sz+1,y-sz,sz*2-2,1,'#ffffff');});
  if(!win)for(const [rx0,ry0] of [[x0+3,y0+6],[x1-6,y1-5]])for(let k=0;k<4;k++){R(rx0+k*2,ry0-6-(k%2)*2,1,8,'#4f9e43');R(rx0+k*2,ry0-8-(k%2)*2,1,3,'#8a5a36');}}

/* ---- the card: styles as stickers (a little picture of the garden in that style) ---- */
function gsCanvas(st){const c=document.createElement('canvas');c.width=64;c.height=56;const keep=X,ctx=c.getContext('2d');X=ctx;
  try{const sky=st.sky||['#6fa6e3','#9cc8f1'],lawn=(st.lawn||['#7dc46c'])[0];
    for(let y=0;y<30;y++){const a=hex(sky[0]),b=hex(sky[1]),k=y/29;ctx.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';ctx.fillRect(0,y,64,1);}
    R(0,26,64,6,st.back==='forest'?'#2f7a3a':st.back==='neon'?'#2d2d35':st.back==='fairy'?'#1f5a2e':'#a8e0da');R(0,30,64,26,lawn);
    ctx.translate(-(HC-32),-(HB-50));
    drawStyleHouse(st.house,0);}
  finally{X=keep;}c.style.width='128px';c.style.height='112px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* a little picture of one part of a style, for the mixing rows */
function gsPartCanvas(st,k){const c=document.createElement('canvas');c.width=32;c.height=24;const keep=X,ctx=c.getContext('2d');X=ctx;
  try{const sky=st.sky||['#6fa6e3','#9cc8f1'],lawn=st.lawn||['#7dc46c','#6bb35c','#8fd17c'];
    if(k==='h'){R(0,0,32,24,sky[1]);R(0,18,32,6,lawn[0]);ctx.translate(16-HC,26-HB);drawStyleHouse(st.house,0);}
    else if(k==='s'){for(let y=0;y<16;y++){const a=hex(sky[0]),b=hex(sky[1]),q=y/15;ctx.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*q)).join(',')+')';ctx.fillRect(0,y,32,1);}
      R(0,14,32,10,st.back==='forest'?'#2f7a3a':st.back==='neon'?'#2d2d35':st.back==='fairy'?'#1f5a2e':'#a8e0da');if(st.back==='fairy')for(let x=1;x<32;x+=4)R(x,15+(x%3),1,1,'#ffd23f');
      if(st.back==='neon')for(let x=2;x<32;x+=5)R(x,16+(x%3),1,2,x%2?'#f2d16b':'#ff5fa8');if(st.back==='forest')for(let x=0;x<32;x+=6)R(x,12,5,3,'#4a7a32');}
    else if(k==='g'){R(0,0,32,24,lawn[0]);for(let i=0;i<14;i++){const x=(i*11)%30,y=(i*7)%22;R(x,y,1,2,lawn[2]||lawn[1]);R(x+2,y,1,2,lawn[2]||lawn[1]);}
      if(st.city){R(8,6,1,6,'#1d1a22');R(7,5,3,1,'#ff5fa8');R(22,12,1,6,'#1d1a22');R(21,11,3,1,'#a8e0da');}
      if(st.ground==='moss')for(let i=0;i<5;i++)R(3+i*6,4+(i*5)%14,4,3,'#5c9a3c');}
    else if(k==='f'){R(0,0,32,24,lawn[0]);
      if(st.fence==='wall'){R(0,8,32,9,'#2d2d35');R(0,8,32,1,'#ff5fa8');R(4,13,3,2,'#a8e0da');R(20,13,3,2,'#a8e0da');}
      else if(st.fence==='wattle')wattleBand(0,8,32,2,false);
      else if(st.fence==='picket')gsPicket(0,6,32,false);
      else{R(0,7,32,10,'#3c8a3a');R(0,7,32,2,'#4f9e43');R(6,10,2,2,'#f4a7b9');R(20,12,2,2,'#ffffff');}}
    else if(k==='w'){R(0,0,32,24,lawn[0]);const rim=st.npond?'#ff5fa8':st.birdbath?'#9f9ca2':st.pond?'#8f6c45':'#cfd6da';ell(16,12,13,8,rim);ell(16,12,11,6,'#4796a8');R(10,10,5,1,'#a8e0da');}
    else if(k==='t'){R(0,0,32,24,lawn[0]);const Q=st.play||{chute:'#e8506c',chuteL:'#f4a7b9',post:'#8f9aa3'};
      for(let i=0;i<14;i++)R(6+i,4+i,3,2,Q.chute);R(6,4,2,16,Q.post);R(22,4,2,16,Q.post);R(5,3,4,1,Q.chuteL);}
    else{R(0,0,32,24,sky[1]);const col=st.music==='neon'?'#ff5fa8':st.music==='fairy'?'#6a3aa0':st.music==='cottage'?'#4a7a32':'#2a2430';R(12,5,2,12,col);R(12,5,9,2,col);R(19,5,2,10,col);ell(10,17,3,2,col);ell(17,15,3,2,col);}}
  finally{X=keep;}c.style.width='64px';c.style.height='48px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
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
      if(mine){w.gt=s.id;w.gp='';saveWallet();gsArm=null;hsPuff();openStyleCard();return;}
      if(poor){try{Sfx.err();}catch(e){}vgM.querySelector('#vegN').textContent=(s.p-w.n)+' more coins';return;}
      if(gsArm!==s.id){gsArm=s.id;try{Sfx.click();}catch(e){}openStyleCard();return;}
      gsBuy(s.id);};
    box.appendChild(b);});
  /* your house sits under the style (Sisi, 18 Dec 2026: "Style sollte über Haus stehen, von der Logik"): its card opens from here */
  {const b=document.createElement('button');b.type='button';b.className='vegs gshouse';b.dataset.k='house';b.setAttribute('aria-label','Your house');
    const win=document.createElement('span');win.className='vgwin';win.append(gsPartCanvas(gsty(),'h'));
    b.append(win,pgEl('b','vgnm','Your house'),pgEl('span','vgmeta','Upgrades'));b.onclick=()=>{gsArm=null;hsArm=null;openHouseCard();};box.appendChild(b);}
  /* mix: each part from any style you own */
  const have=GSTYLES.filter(s=>!s.id||owns(s.id));
  if(have.length>1){const P=gsParts(w.gp),cur=gsty();
    box.append(pgEl('b','gsmixh','Mix'));
    GS_PARTS.forEach(([k,word])=>{const row=document.createElement('div');row.className='gsrow';row.append(pgEl('span','gsrw',word));
      have.flatMap(s=>k==='h'?(s.houses||[s.house||'']).map(hv=>[s,hv]):[[s,null]]).forEach(([s,hv])=>{
        const on=hv!==null?(cur.house||'')===hv:(k in P?P[k]:(w.gt&&owns(w.gt)?w.gt:''))===(s.id||'');
        const b=document.createElement('button');b.type='button';b.className='gsmini'+(on?' here':'');b.dataset.p=k;b.dataset.k=(s.id||'classic')+(hv&&s.houses?'-'+hv:'');
        b.setAttribute('aria-label',word+' '+s.n+(hv&&s.houses?' '+hv:''));b.append(gsPartCanvas(hv!==null?Object.assign({},s,{house:hv||undefined}):s,k));
        b.onclick=()=>{const Q=gsParts(w.gp);Q[k]=s.id||'';if(k==='h'){if(s.houses&&hv!==s.house)Q.v=hv;else delete Q.v;}w.gp=Object.entries(Q).map(([a,v])=>a+':'+v).join(',');saveWallet();try{Sfx.click();}catch(e){}openStyleCard();};
        row.append(b);});
      box.append(row);});}
  vgM.querySelector('#vegN').textContent='';vgM.classList.add('show');}
function gsBuy(id){const s=GSTYLES.find(q=>q.id===id),w=wallet();if(!s||!id||visiting||owns(id)||w.n<s.p)return false;
  w.n-=s.p;w.own.push(id);w.gt=id;saveWallet();gsArm=null;hsPuff();vgClose();upWow('NEW STYLE!',gsCanvas(s),'Your garden is '+s.n+'!');return true;}
{const a=document.getElementById('addM');if(a){const btns=a.querySelector('.dbtns'),b=document.createElement('button');b.className='btn dark';b.id='aStyle';b.type='button';b.textContent='Style';
  const h=document.getElementById('aHouse');if(h)h.before(b);else btns.insertBefore(b,document.getElementById('aCancel'));
  b.onclick=()=>{a.classList.remove('show');gsArm=null;openStyleCard();};
  new MutationObserver(()=>{if(a.classList.contains('show'))b.hidden=!!visiting;}).observe(a,{attributes:true,attributeFilter:['class']});}}
window.__gstyle={get:()=>gsty().id,parts:()=>wallet().gp||'',give:id=>{const w=wallet();if(!w.own.includes(id))w.own.push(id);saveWallet();},use:id=>{const w=wallet();w.gt=id;saveWallet();},
  card:()=>openStyleCard(),buy:id=>gsBuy(id),sky:()=>{const d=bg.getContext("2d").getImageData(4,(OY+40)*HD,1,1).data;return [d[0],d[1],d[2]];}};
