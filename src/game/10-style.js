/* ================= garden styles: a whole themed garden at once (Sisi, 17 Dec 2026) =================
   "Personalisierung sollte nicht nur sein, welche Möbel ich habe, sondern komplett: Motto-Garten" (sci-fi, cottagecore,
   bricks, wizard school, y2k). A style changes the ground, the hedge, the fence and gate, the house, the fountain, the pool
   deck, the bed edges, the sky and the music in one go; the garden's layout never moves. Drafts: Cottagecore (mushroom house, deep wood, moss) and 2084 (a cyberpunk hill city after Chongqing; Sisi 17 Dec 2026, instead of a brutalist one).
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
  {id:'gsneon',n:'2084',p:1500,
    sky:['#040e21','#235478'],haze:['#345973','#437899'],back:'neon',cloud:'none',band:'wall',city:1,lamps:1,npond:1,lawn:['#1d3547','#112434','#39586a'],ground:'neongrass', /*palette:off*/
    path:['#375368','#122b3e','#859fac'], /*palette:off*/
    play:{post:'#091a2a',postL:'#748fa3',chute:'#1b5267',chuteL:'#75ffff',chuteD:'#082437',plank:'#283d52',plankL:'#87e9fc',plankD:'#081729',seat:'#e44733',seatD:'#742735'}, /*palette:off*/
    mail:['#203849','#f3422d','#102a3c','#081726'],fence:'wall',house:'tower',deck:'neon',basin:1,bed:'concrete',music:'neon'}, /*palette:off*/
  {id:'gsgoth',n:'Dark Academia',p:1500,
    sky:['#221a42','#b97a8c'],haze:['#664669','#664669'],back:'gothic',cloud:['#7a90c2','#cfd6da'],
    band:'#10241a',bush:['#10241a','#1f5a2e','#3c8a3a'],rose:['#221a42','#2a2430'],
    lawn:['#1b493a','#194133','#487453'],ground:'gothic',wild:['#221a42','#b97a8c','#f6ead2'],
    fence:'iron',house:'conservatory',ivy:1,waterFeature:'gothic',deck:'stone',bed:'iron',
    path:['#85818c','#605e69','#aba6ac'],mail:['#4a3830','#6b4430','#3b2a22','#1d1a22'],
    play:{academy:true,post:'#2d2d35',postL:'#9f9ca2',chute:'#6a3aa0',chuteL:'#c9a6e8',chuteD:'#221a42',plank:'#8a5a36',plankL:'#c69f72',plankD:'#4a3830',seat:'#6a3aa0',seatD:'#221a42'},music:'gothic'},
  {id:'gszh',n:'Chinese Courtyard',p:1500,
    sky:['#80baf1','#d7f0eb'],haze:['#a8e0da','#eef3f2'],back:'courtyard', /*palette:off*/cloud:['#a8e0da','#fffdf7'],
    band:'#3c8a3a',bush:['#2f7a3a','#4f9e43','#b8e0a8'],rose:['#f4a7b9','#fffdf7'],
    lawn:['#94bc58','#679a42','#bddb82'],ground:'courtyard', /*palette:off*/wild:['#f4a7b9','#fffdf7','#c9a6e8'],
    fence:'lattice',house:'pavilion',spot:{pool:[6,-16]},waterFeature:'lotus',lotus:1,pond:1,deck:'stone',bed:'lattice',
    path:['#cfd6da','#9f9ca2','#eef3f2'],mail:['#d9483b','#f2d16b','#8a5a36','#5a3420'],
    play:{song:true,post:'#8a5a36',postL:'#dfa868',chute:'#d9483b',chuteL:'#e9b9a9',chuteD:'#8a5a36',plank:'#c69f72',plankL:'#f2d16b',plankD:'#8a5a36',seat:'#d9483b',seatD:'#6b4430'},music:'courtyard'},
  {id:'gswinter',n:'Winter Wonderland',p:1500,
    sky:['#7a90c2','#9fc4ef'],haze:['#cfd6da','#eef3f2'],back:'alpine',cloud:['#cfd6da','#ffffff'],
    band:'#2f7a3a',bush:['#10241a','#2f7a3a','#b8e0a8'],lawn:['#eef3f2','#cfd6da','#9fc4ef'],ground:'alpine',
    fence:'winterrail',house:'igloo',waterFeature:'winter',deck:'wood',bed:'winterrail',
    path:['#cfd6da','#9f9ca2','#fffdf7'],mail:['#d9483b','#f6ead2','#8a5a36','#4a3830'],
    play:{post:'#8a5a36',postL:'#c69f72',chute:'#7fb2e8',chuteL:'#eef3f2',chuteD:'#7a90c2',plank:'#a06c48',plankL:'#f6ead2',plankD:'#6b4430',seat:'#d9483b',seatD:'#6b4430'},music:'alpine'},
  {id:'gstrop',n:'Tropical Paradise',p:1500,
    sky:['#4b9bd6','#a8e0da'],haze:['#9fc4ef','#fffdf7'],back:'tropical',cloud:['#a8e0da','#fffdf7'],
    band:'#2f7a3a',bush:['#1f5a2e','#4f9e43','#84bc52'],rose:['#e8506c','#f2a03a'],
    lawn:['#84bc52','#5c9a3c','#b8e0a8'],ground:'tropical',wild:['#e8506c','#f2a03a','#ffd23f'],
    fence:'bamboo',house:'beachhut',waterFeature:'waterfall',pond:1,deck:'wood',bed:'bamboo',
    path:['#f6ead2','#d9c4a3','#fffdf7'],mail:['#52a3b4','#f2d16b','#4796a8','#6b4430'],
    play:{post:'#a06c48',postL:'#dfa868',chute:'#52a3b4',chuteL:'#a8e0da',chuteD:'#2f7590',plank:'#dfa868',plankL:'#f6ead2',plankD:'#8a5a36',seat:'#f2d16b',seatD:'#f2a03a'},music:'tropical'},
  /* Safari (Sisi, 24/25 Dec 2026, "Serengeti Golden Hour"): art in 10-safari.js; camp: the camp fire stands where the fountain is */
  {id:'gssafari',n:'Safari',p:1500,
    sky:['#8fa0d6','#f7d3b5'],haze:['#f7d3b5','#f7d3b5'],back:'savanna',cloud:'none',
    lawn:['#e4b26a','#c99b5c','#f2d16b'],ground:'savanna',fence:'thorn',house:'lodge',camp:1,firepit:1,waterFeature:'camp',deck:'savanna',bed:'thorn',
    path:['#cf9670','#a06c48','#eab892'],mail:['#cf7652','#eab892','#a06c48','#6b4430'],
    play:{rock:1,post:'#8a5a36',postL:'#c69f72',chute:'#cf7652',chuteL:'#eab892',chuteD:'#8a5a36',plank:'#a06c48',plankL:'#cf9670',plankD:'#6b4430',seat:'#d9483b',seatD:'#a83a3a'},music:'safari'},
];
GSTYLES.forEach(s=>{if(s.id)SHOP.push({id:s.id,n:s.n,p:s.p,g:'Style'});});
/* A style is a TEMPLATE (Sisi, 17 Dec 2026: "these should be TEMPLATES", then "Startpunkt, dann mischen"): choosing one sets
   every part, then each part can be swapped on its own from any style you own. `gt` = the template, `gp` = the swapped
   parts as "h:gsneon,w:" (part letter : style id, empty = Classic), both in the coins row. */
const GS_PARTS=[['h','House',['house','ivy']],['s','Sky',['sky','haze','back','cloud']],['g','Ground',['lawn','ground','meadows','wild','city','lamps']],
  ['f','Fence',['band','bush','rose','fence']],['w','Water',['well','basin','birdbath','pond','deck','npond','frogs','waterFeature','lotus']],['t','Things',['play','mail','path','bed','firepit','neonflam']],['m','Music',['music']]];
function gsFind(id){return GSTYLES.find(q=>q.id===(id||''))||GSTYLES[0];}
function gsParts(gp){const o={};String(gp||'').split(',').forEach(x=>{const [k,v]=x.split(':');if(k&&(k==='v'||GS_PARTS.some(p=>p[0]===k)))o[k]=v||'';});return o;}
let gsMemo={sig:null,st:null};
function gsty(){try{const w=hereW(),id=w.gt&&hereOwns(w.gt)?w.gt:'',gp=w.gp||'',sig=id+'|'+gp;if(gsMemo.sig===sig)return gsMemo.st;
    const st=Object.assign({},gsFind(id)),P={};   /* saved mixes (gp) stay in the row but no longer count (Sisi, 24 Dec 2026: no Mix) */
    GS_PARTS.forEach(([k,,keys])=>{if(!(k in P))return;const v=P[k];if(v&&!hereOwns(v))return;const S=gsFind(v);keys.forEach(q=>{if(q in S)st[q]=S[q];else delete st[q];});});
    if(P.v&&GSTYLES.some(q=>q.id&&hereOwns(q.id)&&(q.houses||[]).includes(P.v)))st.house=P.v;   /* a template's second house (v) */
    st.sig=sig;gsMemo={sig,st};return st;}
  catch(e){return GSTYLES&&GSTYLES[0]||{};}}
let gsSig=null;
/* the keeper (admin) has every style (Sisi, 18 Dec 2026): put into her own coins row once it has loaded, so visitors see hers too */
let gsAdminDone=false;
function gsAdminOwn(){if(gsAdminDone||visiting||!myId||myId!==OWNER_ID||typeof walReady==='undefined'||!walReady[walletKey()])return;gsAdminDone=true;
  const w=wallet(),add=GSTYLES.filter(q=>q.id&&!w.own.includes(q.id)).map(q=>q.id);if(add.length){w.own.push(...add);saveWallet();}}
/* ---- 2084 pool (Sisi, 18 Dec 2026 "JA"): a dark tiled deck, the water deep teal, a neon tube round the edge
   (pink on the far and left side, mint on the near and right side; flat colours, no glow), chrome ladder ---- */
function gsNeonDeck(P,t){const w=P.x1-P.x0,h=P.y1-P.y0;
  R(P.x0-7,P.y0-7,w+14,h+14,'#2d2d35');R(P.x0-7,P.y0-7,w+14,1,'#4a3830');R(P.x0-7,P.y1+6,w+14,1,'#1d1a22');
  for(let y=P.y0-7;y<P.y1+7;y+=5)R(P.x0-7,y,w+14,1,'#1d1924');for(let x=P.x0-7;x<P.x1+7;x+=7)R(x,P.y0-7,1,h+14,'#1d1924');
  R(P.x0-1,P.y0-1,w+2,h+2,'#1d1a22');
  [P.x0+6,P.x0+12].forEach(lx=>{R(lx,P.y0-6,1,9,'#cfd6da');R(lx+1,P.y0-6,1,9,'#9f9ca2');});R(P.x0+6,P.y0-2,7,1,'#cfd6da');}
function gsNeonEdge(P,t){const on=Math.floor(t*3)%23!==0;   /* now and then the tube flickers */
  const a=on?'#48e7ff':'#356b81',b='#a8e0da'; /*palette:off*/
  R(P.x0,P.y0,P.x1-P.x0,1,a);R(P.x0,P.y0,1,P.y1-P.y0,a);R(P.x0,P.y1-1,P.x1-P.x0,1,b);R(P.x1-1,P.y0,1,P.y1-P.y0,b);
  R(P.x0+1,P.y0+1,P.x1-P.x0-2,1,'#2f7590');}
/* ---- the flamingo as a neon sign (2084): the outline traced in one pink tube on a dark stand, flickers sometimes ---- */
function gsNeonFlamingo(x,y,t){const on=Math.floor(t*4+x)%37!==0,c=on?'#48e7ff':'#356b81',hi=on?'#f4a7b9':'#356b81'; /*palette:off*/
  R(x-1,y-1,3,2,'#1d1a22');R(x,y-8,1,7,'#4a3830');
  const P=(a,b,w,h)=>R(x+a,y+b,w,h,c);
  P(-5,-15,9,1);P(-6,-14,1,4);P(-5,-10,9,1);P(4,-14,1,4);P(3,-15,1,1);   /* body */
  P(3,-23,1,8);P(3,-25,3,1);P(6,-24,1,1);P(2,-24,1,1);P(7,-23,2,1);   /* neck, head, beak */
  P(0,-9,1,9);P(-2,-9,1,5);P(-3,-5,1,1);   /* the legs, one tucked */
  R(x-4,y-15,2,1,hi);R(x+3,y-21,1,2,hi);R(x+4,y-24,1,1,'#fffdf7');}
function gsTick(){gsAdminOwn();if(scene!=='garden')return;const id=gsty().sig;if(id===gsSig&&id===window.__gsBg)return;gsSig=id;const title=document.getElementById('title');{const t2=title.querySelector('.t2'),w=gsty().ground==='savanna'?'Safari':'Garden';if(t2&&t2.textContent!==w)t2.textContent=w;}title.classList.toggle('sf84',!!gsty().city);title.classList.toggle('academy',gsty().id==='gsgoth');title.classList.toggle('enchanted',gsty().id==='gscot');if(bg.width&&window.__gsBg!==undefined&&window.__gsBg!==id)drawBG();}   /* redraw whenever the backdrop was drawn with another style (Sisi, 18 Dec 2026: it showed a mix after loading) */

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
  if(T.ground==='courtyard'){
    for(const u of [16,64,174,225])zhBank(OX+u,fy+8,10);
    for(const u of [34,205])zhPeony(OX+u,fy+12,4,{fl:v=>v,LD:'#256139',L:'#509141',LL:'#a6cd54'}); /*palette:off*/
    return;
  }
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

/* ---- the tower house (2084, house kind ''): a narrow stacked building, each floor a little shifted, lit windows,
   air-conditioner boxes, a tall neon sign with blocky glyphs, a water tank on the roof ---- */
function sfDog(x,y,d,f,t,sleep){
  const k='#071221',m='#455c70',l='#95adbe',c='#75fcff',red='#ff4531'; /*palette:off*/
  const p=(a,b,w,h,col)=>R(d<0?x-a-w+1:x+a,y+b,w,h,col);
  ell(x,y,13,2,'rgba(3,10,19,.55)');
  if(sleep){p(-8,-2,20,3,k);p(6,-1,6,1,l);}else for(let j=0;j<4;j++){
    const side=j%2?1:-1,u=side*(j<2?5:8),a=f?((f+j+(j<2?0:1))%2?2:-2):0;
    p(u-1,-11,3,6,k);p(u,-9,1,3,j<2?m:l);
    p(u+a-1,-6,3,6,k);p(u+a,-5,1,4,m);p(u+a-1,-2,4,2,k);p(u+a,-2,2,1,l);
    p(u-1,-7,3,2,m);p(u,-7,1,1,c);
  }
  y+=(sleep?8:f===2?1:0);
  for(let j=0;j<7;j++)p(-9-j,-13+Math.floor(j*(sleep?.5:Math.sin(t*3)*.35-.5)),2,2,k);
  p(-9,-15,18,7,k);p(-8,-15,13,1,l);p(-8,-14,9,3,m);p(-8,-14,2,2,l);p(-4,-14,2,2,l);p(-5,-10,8,2,k);
  p(-7,-12,4,1,c);p(-2,-14,5,4,'#1c3446');p(-1,-14,3,1,l); /*palette:off*/
  p(3,-17,7,10,k);p(5,-19,6,6,k);p(6,-18,2,4,m);p(4,-15,2,1,l);
  p(4,-13,4,4,m);p(5,-12,2,2,red);p(3,-17,5,1,red);
  y+=sleep?6:0;
  p(5,-23,8,6,k);p(10,-21,6,3,k);p(6,-22,5,1,l);p(6,-23,3,1,m);p(10,-19,4,1,l);p(11,-20,4,1,m);
  for(let j=0;j<2;j++){p(5+j*4,-27,1,5,k);p(6+j*4,-25,1,3,k);}
  p(8,-21,4,1,sleep?m:c);p(12,-18,3,1,'#78929e'); /*palette:off*/
}
function drawTower(t){
  const x=HC-34,y=HB,k='#081526',m='#354e62',l='#8399a2',c='#61f9ff',r='#fa412b'; /*palette:off*/
  ell(HC,y+1,36,4,'rgba(6,14,24,.5)');
  R(x,y-42,68,43,k);R(x+1,y-43,66,2,l);R(x+2,y-41,64,3,m);
  for(let i=0;i<4;i++){const a=x+4+i*6;R(a,y-49-i%2*4,5,6+i%2*4,k);R(a+1,y-48-i%2*4,1,5+i%2*4,l);R(a+2,y-47,2,1,r);}
  R(x+18,y-61,1,16,k);R(x+18,y-61,1,2,r);
  R(x+47,y-52,3,10,m);for(let i=0;i<15;i++){const v=y-50-Math.round((i-7)**2*.08+i*.28);R(x+40+i,v,1,3,k);R(x+40+i,v,1,1,l);}
  R(x+6,y-37,57,16,'#135271'); /*palette:off*/
  for(const a of [9,16,23,55]){
    R(x+a,y-35,6,14,k);for(let j=0;j<6;j++)R(x+a+1,y-34+j*2,3,1,j===4?r:'#34a5b7'); /*palette:off*/
  }
  for(let i=0;i<10;i++){R(x+31+i,y-24-i,4,4,'#892e28');R(x+31+i,y-24-i,3,2,r);R(x+42+i,y-33+Math.floor(i*.49),2,3,r);} /*palette:off*/
  for(const [a,b] of [[32,23],[42,32],[51,28]]){disc(x+a,y-b,2,k);R(x+a,y-b,1,1,l);}
  R(x+49,y-26,1,3,k);R(x+52,y-26,1,3,k);
  for(let j=0;j<18;j++){R(x+Math.floor((18-j)*.55),y-38+j,5,1,m);R(x+Math.floor((18-j)*.55),y-38+j,1,1,l);}
  R(x+26,y-38,20,1,c);R(x+2,y-21,64,1,l);R(x+1,y-20,66,2,m);
  for(let i=0;i<4;i++){const a=x+[2,10,41,58][i];R(a,y-17,7,17,m);R(a+1,y-17,1,16,l);for(let j=0;j<4;j++)R(a+2,y-14+j*3,4,2,k);}
  R(HX-9,y-17,18,17,'#243c50');R(HX,y-16,1,16,c);R(HX-6,y-18,12,2,r);R(HX-9,y,18,1,l); /*palette:off*/
  for(const a of [-10,9])for(let j=0;j<4;j++)R(HX+a,y-9+j*2,2,1,'#ffa948'); /*palette:off*/
  R(x+49,y-15,8,9,'#285064');R(x+50,y-14,6,2,c);R(x+50,y-10,Math.floor(t*5)%6+1,1,c); /*palette:off*/
}
function sfTanks(t){
  const x=SL.x,y=SL.y,k='#081726'; /*palette:off*/
  for(let j=0;j<3;j++){
    const a=x-21+j*20;
    R(a-2,y-45,4,10,k);R(a-1,y-45,1,10,'#7e99aa');R(a-2,y-46,16,3,k); /*palette:off*/
    R(a-9,y-38,18,39,k);R(a-7,y-35,14,28,'#096172');R(a-5,y-35,10,28,'#0c394f'); /*palette:off*/
    for(let i=0;i<22;i++){
      const b=a+Math.round(Math.sin(i*.32+j)*2);
      R(b-1,y-8-i,2,1,'#5be7a4');if(i%5===1)R(b-(i%2?3:0),y-10-i,4,2,'#21b776'); /*palette:off*/
    }
    for(let i=0;i<4;i++)R(a-4+(j+i*3)%8,y-9-(Math.floor(t*6)+i*7+j)%24,1,1,'#91fbff'); /*palette:off*/
    for(const d of [-7,6])R(a+d,y-35,1,29,'#57d6dc'); /*palette:off*/
    for(const b of [y-38,y-6]){R(a-8,b,16,5,'#3b5163');R(a-8,b,16,1,'#95aab4');R(a-5,b+2,10,1,'#60ffff');} /*palette:off*/
  }
}
function drawBasin(t){
  const x=FOUNT.x,y=FOUNT.y,k='#071422',c='#56faff'; /*palette:off*/
  for(const [w,h,col] of [[26,10,k],[24,8,'#678392'],[23,7,'#162638'],[19,5,'#247993'],[18,4,k]])ell(x,y,w,h,col); /*palette:off*/
  R(x-8,y+7,16,1,c);
  const a=y-16+Math.round(Math.sin(t*2)*2);
  for(const d of [-1,1]){R(x+(d<0?-13:3),a,10,2,k);R(x+d*12-3,a-2,7,3,k);R(x+d*12-6,a-3,12,1,c);}
  R(x-6,a-3,12,8,k);R(x-4,a-4,8,2,'#9babb4');R(x-3,a,6,2,c);R(x+4,a+2,1,1,'#ff4534'); /*palette:off*/
  for(let i=0;i<3;i++)R(x-3+i*3,a+7+(i+Math.floor(t*9))%5,1,3,'#40b8cd'); /*palette:off*/
}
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
function gsLife(t){if(scene!=='garden')return;
  if(gsty().ground==='courtyard')zhAir(t);
  if(gsty().back==='neon')gsSkyTrain(t);if(gsty().back==='savanna')svAir(t);
  if(gsty().ground==='neongrass')gsHoloGarden(t);
  if(!gsty().frogs||winterOn()||scene!=='garden')return;
  for(let i=0;i<14;i++){const bx=(i*53)%220+10,by=170+(i*37)%240,x=bx+Math.sin(t*.4+i)*12,y=by+Math.sin(t*.3+i*1.7)*8;if((Math.floor(t*2+i*.7))%4===0)continue;R(Math.round(x),Math.round(y),1,1,i%3?'#ffd23f':'#fffdf7');}}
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
function drawStyleHouse(k,t){if(gsIsThemeHouse(k))gsThemeHouse(k,t);else if(k==='mushroom')drawMushroom(t);else if(k==='fairy')drawFairyHouse(t);else if(k==='tower')drawTower(t);else drawCottage(t);}

/* ---- backdrops behind the garden, instead of the hills ---- */
function gsBack(k,hz,W0,win){
  if(gsIsTheme(k)){gsThemeBack(k,hz,W0);return;}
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
  else if(k==='neon')gsNightCity(hz,W0,win);
}
/* Distant and middle districts are cached in the backdrop. Keep the train in world
   coordinates so zooming or walking doesn't reset its position. */
function gsNightCity(hz,w,win){
  const r=rng(2084),h=hz-8,mini=w<100,s=mini?.29:1;
  X.save();X.translate(Math.floor(w/2),h);X.scale(s,s);
  const a=Math.ceil(w/2/s)+2;
  for(let i=0;i<2*a;i++){
    const u=i-a,hh=Math.floor(12+4*Math.sin(u*.084)+4*Math.cos(u*.035));
    R(u,-hh,1,hh+3,'#294766'); /*palette:off*/
  }
  for(let i=-a;i<a;i+=4){let y=-4-Math.floor(r()*12);R(i,y,4,-y,'#193452');R(i+1,y+2,1,1,'#ffb485');} /*palette:off*/
  R(-a,0,2*a,25,'#113350'); /*palette:off*/
  for(let i=0;i<a*2;i++)R(Math.floor(r()*2*a)-a,Math.floor(r()*20),2+Math.floor(r()*6),1,i%4?'#205170':'#437997'); /*palette:off*/
  // Western server district
  for(let x=-a;x<0;x+=9){
    const y=-14-Math.floor(r()*27);
    R(x,y,8,1-y,'#193d5e');R(x,y,1,1-y,'#28597a'); /*palette:off*/
    for(let i=y+2;i<0;i+=3)if(r()>.3)R(x+2,i,4,1,r()<.25?'#fea371':'#579ab4'); /*palette:off*/
  }
  for(const [x,y,w] of [[-117,-53,17],[-90,-72,23],[-57,-49,14],[-36,-29,22]]){
    const k='#07182e'; /*palette:off*/
    R(x+3,y-6,w-7,9,k);R(x+4,y-15,1,15,k);R(x+4,y-15,1,2,'#ff553b'); /*palette:off*/
    R(x,y,w,1-y,k);R(x,y,3,-y,'#254668');R(x+w-4,y,3,-y,'#132f4c'); /*palette:off*/
    for(let i=y+3;i<-2;i+=4){
      R(x+4,i,w-9,1,'#214963');R(x+5,i,2,1,r()<.4?'#ec725b':'#6dcadf'); /*palette:off*/
      if(i%3)R(x+w-3,i,1,2,'#9cc7d5'); /*palette:off*/
    }
    R(x+1,y+1,w-2,1,'#7cbece'); /*palette:off*/
    for(let j=0;j<4;j++)R(x+4+j*3,Math.floor(r()*6),2,1,'#41879e'); /*palette:off*/
  }
  for(const [x,y,w] of [[-108,-32,23],[-73,-21,23],[-51,-14,22]]){
    R(x,y,w,5,'#07182c');R(x,y+1,w,1,'#4493b6');for(let i=1;i<w;i+=4)R(x+i,y+1,2,1,'#affaff'); /*palette:off*/
  }
  for(let j=0;j<3;j++){
    const x=-85+j*5;
    R(x,-66,2,45,'#822139');R(x,-66,1,45,'#ff4c34'); /*palette:off*/
    for(let i=0;i<5;i++)R(x,-61+9*i,2,2,'#1f2c42'); /*palette:off*/
    for(let i=0;i<10;i++)R(x+Math.floor(r()*3),i,3,1,i%3?'#dc3936':'#843246'); /*palette:off*/
  }
  for(let j=0;j<2;j++)for(let x=-7+j*9;x<a;){
    const w=6+Math.floor(r()*10),y=-Math.floor((16+r()*38)*(x<45?.42:1))+j*16;
    R(x,y,w,16-y,j?'#0c1c32':'#143553');R(x,y,2,14-y,'#256082'); /*palette:off*/
    for(let v=y+2;v<12;v+=3)for(let k=3;k<w-1;k+=3)if(r()<.48)R(x+k,v,2,1,r()<.25?'#ffc68b':'#5eabc4'); /*palette:off*/
    if(j===0&&x>51){R(x+3,y-9,1,10,'#13324c');R(x+3,y-9,1,1,'#ff5845');} /*palette:off*/
    x+=w;
  }
  for(const [x,y,w] of [[58,-57,12],[74,-75,16],[93,-52,10]]){
    R(x,y,w,-y,'#0c1c31');R(x+3,y-4,w-6,5,'#0b1930');R(x+3,y-6,w-6,2,'#56e3fc'); /*palette:off*/
    for(let j=0;j<3;j++)R(x+2+j*3,y+1,1,-y-5,j===0?'#87eaff':'#2878a0'); /*palette:off*/
    for(let i=y+4;i<0;i+=8){R(x-1,i,w+2,3,'#0a1f39');R(x,i,w,1,'#38678d');R(x+w-4,i+1,3,1,'#ff6646');} /*palette:off*/
  }
  for(let j=0;j<29;j++)ell(Math.floor(r()*a),Math.floor(r()*10)-4,15,3,'rgba(125,179,213,.13)');
  for(let x=-a;x<a;x++){let y=14-Math.floor(x*.092);R(x,y,1,27-y,'#0b182a');R(x,y,1,1,'#7395a9');R(x,y+2,1,1,'#345269');if(x%10===0)R(x,y+1,2,1,'#5df6ff');} /*palette:off*/
  X.restore();
}
function gsSkyTrain(t){
  const x=120+Math.floor(t*22%(330+2*OX))-210-OX;
  for(let j=0;j<3;j++){
    const u=x+j*24,y=109-Math.floor((u-120)*.092);
    for(let a=0;a<23;a++){
      const v=y-Math.floor(a*.092);
      R(u+a,v-7,1,7,'#bd3329');R(u+a,v-7,1,1,'#ff7152');R(u+a,v-5,1,3,'#0a1929'); /*palette:off*/
      if(a%5<3)R(u+a,v-5,1,2,'#82cfdb');R(u+a,v-1,1,1,'#511e29'); /*palette:off*/
    }
    if(j===2)R(u+22,y-5,2,1,'#fff2bb'); /*palette:off*/
  }
}
function gsHoloGarden(t){
  for(let i=0;i<48;i++){
    const x=(i*67+Math.floor(t*9))%(240+2*OX)-OX,y=(i*41+Math.floor(t*(65+i%4*11)))%425;
    R(x,y,1,3,'rgba(159,222,255,.21)');
  }
}
function sfFloor(gt,w,h){
  const rand=rng(2084);
  for(let y=gt;y<h;y+=18)for(let x=(y-gt)%36?-18:0;x<w;x+=36){
    R(x,y,36,18,'#112434');R(x+1,y+1,35,17,rand()<.52?'#20394a':'#1d3547');R(x+2,y+1,33,1,'#324f60'); /*palette:off*/
    for(const a of [3,33])R(x+a,y+3,1,1,'#122535'); /*palette:off*/
    if(rand()<.15)for(let j=0;j<5;j++)R(x+20+j*2,y+13,1,3,'#102637'); /*palette:off*/
  }
  for(const [x,y,c] of [[60,158,'255,68,49'],[89,157,'55,225,249'],[200,171,'79,251,238'],[120,262,'70,208,246'],[52,390,'90,220,239']])
    for(let j=0;j<39;j++)R(x+OX-8+Math.floor(rand()*10),y+OY+j,Math.floor(rand()*10)+3,1,'rgba('+c+','+((40-j)*.009)+')');
  for(let j=0;j<w*(h-gt)/169;j++)R(Math.floor(rand()*w),gt+Math.floor(rand()*(h-gt)),2+Math.floor(rand()*6),1,'rgba(137,206,228,.16)');
}
function gsWall(x,y,w,h,win){
  R(x,y,w,h,'#0b1725');R(x,y,w,1,'#7291a2');R(x,y+2,w,1,'#21435b'); /*palette:off*/
  for(let k=0;k+12<=w;k+=14){
    R(x+k,y+4,13,h-5,'#21394b');R(x+k+1,y+4,10,1,'#3b5c6e');R(x+k+2,y+h-3,8,1,k%56?'#152739':'#4ef2fa'); /*palette:off*/
    if(h>15){R(x+k+2,y+7,9,10,'#0b1b2b');for(let j=0;j<4;j++)R(x+k+3,y+8+j*2,7,1,'#345268');} /*palette:off*/
  }
}
function gsGround(k,gt,W0,H0,win){const r=rng(19);
  if(gsIsTheme(k)){gsThemeGround(k,gt,W0,H0,win);return;}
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
  else if(k==='neongrass')sfFloor(gt,W0,H0);
}
function gsWallFence(fy,gx0,gx1,win,W0){gsWall(-4,fy-9,gx0+4,12,win);gsWall(gx1+3,fy-9,W0+8-gx1,12,win);
  [gx0,gx1].forEach(gx=>{R(gx-1,fy-15,5,19,'#1d1a22');R(gx,fy-14,3,18,'#2d2d35');R(gx+1,fy-14,1,18,gx===gx0?'#48e7ff':'#a8e0da');});} /*palette:off*/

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

/* ---- the reflecting basin (2084), where the fountain stands: a dark pool and a neon ring ---- */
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
    if(st.house!=='lodge')R(0,26,64,6,st.back==='forest'?'#2f7a3a':st.back==='neon'?'#2d2d35':st.back==='fairy'?'#1f5a2e':'#a8e0da');R(0,30,64,26,lawn);
    if(st.back==='neon')gsNightCity(32,64,false);else if(gsIsTheme(st.back)&&st.house!=='lodge')gsThemeBack(st.back,24,64);
    R(0,30,64,26,lawn);if(st.house==='lodge'){svMini(31,64);R(0,31,64,25,lawn);svPut(svS('acm',()=>svAcacia(34,30,8)),50,42);svMiniLodge(23,49);}else if(st.house==='tower'||gsIsThemeHouse(st.house)){const c2=document.createElement('canvas');c2.width=72;c2.height=64;X=c2.getContext('2d');X.translate(36-HC,(st.house==='tower'?63:59)-HB);drawStyleHouse(st.house,0);X=ctx;ctx.imageSmoothingEnabled=false;ctx.drawImage(c2,2,1,60,54);}else{ctx.translate(-(HC-32),-(HB-50));drawStyleHouse(st.house,0);}}
  finally{X=keep;}c.style.width='128px';c.style.height='112px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* a little picture of one part of a style, for the mixing rows */
function gsPartCanvas(st,k){const c=document.createElement('canvas');c.width=32;c.height=24;const keep=X,ctx=c.getContext('2d');X=ctx;
  try{const sky=st.sky||['#6fa6e3','#9cc8f1'],lawn=st.lawn||['#7dc46c','#6bb35c','#8fd17c'];
    if(k==='h'){R(0,0,32,24,sky[1]);R(0,18,32,6,lawn[0]);if(st.house==='lodge')X.drawImage(gsCanvas(st),7,16,32,24,0,0,32,24);else if(st.house==='tower'||gsIsThemeHouse(st.house)){const c2=document.createElement('canvas');c2.width=72;c2.height=64;X=c2.getContext('2d');X.translate(36-HC,(st.house==='tower'?63:59)-HB);drawStyleHouse(st.house,0);X=ctx;ctx.imageSmoothingEnabled=false;ctx.drawImage(c2,2,0,28,24);}else{ctx.translate(16-HC,26-HB);drawStyleHouse(st.house,0);}}
    else if(k==='s'){for(let y=0;y<16;y++){const a=hex(sky[0]),b=hex(sky[1]),q=y/15;ctx.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*q)).join(',')+')';ctx.fillRect(0,y,32,1);}
      R(0,14,32,10,st.back==='forest'?'#2f7a3a':st.back==='neon'?'#2d2d35':st.back==='fairy'?'#1f5a2e':'#a8e0da');if(st.back==='fairy')for(let x=1;x<32;x+=4)R(x,15+(x%3),1,1,'#ffd23f');
      if(st.back==='neon')for(let x=2;x<32;x+=5)R(x,16+(x%3),1,2,x%2?'#f2d16b':'#ff5fa8');if(gsIsTheme(st.back))gsThemeBack(st.back,14,32);if(st.back==='forest')for(let x=0;x<32;x+=6)R(x,12,5,3,'#4a7a32');}
    else if(k==='g'){R(0,0,32,24,lawn[0]);for(let i=0;i<14;i++){const x=(i*11)%30,y=(i*7)%22;R(x,y,1,2,lawn[2]||lawn[1]);R(x+2,y,1,2,lawn[2]||lawn[1]);}
      if(st.city){R(8,6,1,6,'#1d1a22');R(7,5,3,1,'#ff5fa8');R(22,12,1,6,'#1d1a22');R(21,11,3,1,'#a8e0da');}
      if(st.ground==='moss')for(let i=0;i<5;i++)R(3+i*6,4+(i*5)%14,4,3,'#5c9a3c');}
    else if(k==='f'){R(0,0,32,24,lawn[0]);
      if(st.fence==='wall'){R(0,8,32,9,'#2d2d35');R(0,8,32,1,'#ff5fa8');R(4,13,3,2,'#a8e0da');R(20,13,3,2,'#a8e0da');}
      else if(st.fence==='wattle')wattleBand(0,8,32,2,false);
      else if(st.fence==='picket')gsPicket(0,6,32,false);
      else if(gsIsThemeFence(st.fence))gsThemeRail(st.fence,0,9,32);
      else{R(0,7,32,10,'#3c8a3a');R(0,7,32,2,'#4f9e43');R(6,10,2,2,'#f4a7b9');R(20,12,2,2,'#ffffff');}}
    else if(k==='w'){R(0,0,32,24,lawn[0]);const rim=st.npond?'#ff5fa8':st.birdbath?'#9f9ca2':st.pond?'#8f6c45':'#cfd6da';ell(16,12,13,8,rim);ell(16,12,11,6,'#4796a8');R(10,10,5,1,'#a8e0da');if(st.lotus)gsLotus(19,13);if(st.waterFeature==='waterfall'){R(13,2,6,10,'#9f9ca2');R(15,4,3,9,'#a8e0da');}if(st.waterFeature==='winter')ell(16,12,10,5,'#9fc4ef');}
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
  /* no "Your house" tile under the styles any more (Sisi, 24 Dec 2026: "Das letzte bitte weg"); openHouseCard() stays, nothing opens it */
  /* no Mix rows any more (Sisi, 24 Dec 2026: "mix sky ground etc should be removed"): only whole styles */
  vgM.querySelector('#vegN').textContent='';vgM.classList.add('show');}
function gsBuy(id){const s=GSTYLES.find(q=>q.id===id),w=wallet();if(!s||!id||visiting||owns(id)||w.n<s.p)return false;
  w.n-=s.p;w.own.push(id);w.gt=id;w.gp='';saveWallet();gsArm=null;hsPuff();vgClose();upWow('NEW STYLE!',gsCanvas(s),'Your garden is '+s.n+'!');return true;}
{const a=document.getElementById('addM');if(a){const btns=a.querySelector('.dbtns'),b=document.createElement('button');b.className='btn dark';b.id='aStyle';b.type='button';b.textContent='Style';
  const h=document.getElementById('aHouse');if(h)h.before(b);else btns.insertBefore(b,document.getElementById('aCancel'));
  b.onclick=()=>{a.classList.remove('show');gsArm=null;openStyleCard();};
  new MutationObserver(()=>{if(a.classList.contains('show'))b.hidden=!!visiting;}).observe(a,{attributes:true,attributeFilter:['class']});}}
window.__gstyle={get:()=>gsty().id,parts:()=>wallet().gp||'',give:id=>{const w=wallet();if(!w.own.includes(id))w.own.push(id);saveWallet();},use:id=>{const w=wallet();w.gt=id;saveWallet();},
  card:()=>openStyleCard(),buy:id=>gsBuy(id),sky:()=>{const d=bg.getContext("2d").getImageData(4,(OY+40)*HD,1,1).data;return [d[0],d[1],d[2]];}};

/* Four more garden templates. Original Garden 72 pixel art, the same door and play footprints as Classic. */
function gsIsTheme(k){return ['gothic','courtyard','alpine','tropical','savanna'].includes(k);}
function gsIsThemeHouse(k){return ['conservatory','pavilion','igloo','beachhut','lodge'].includes(k);}
function gsIsThemeFence(k){return ['iron','lattice','winterrail','bamboo','thorn'].includes(k);}
function gsVisualWinter(win,T){return T.ground==='alpine'||(!T.city&&T.ground!=='savanna'&&T.ground!=='tropical'&&T.ground!=='courtyard'&&T.ground!=='gothic'&&T.back!=='fairy'&&win);}
/* Dark Academia. World sprites use the same grid as the other gardens. */
/* Garden-specific pixel art. Coordinates are relative to the existing movable objects. */
function gardenLight(x,y,w,h){
  for(const z of [1,.72,.42])ell(x,y,Math.round(w*z),Math.round(h*z),'rgba(255,195,91,.095)');
}
function gardenPetal(x,y,col){
  R(x-2,y-1,5,3,col);R(x-1,y-2,3,5,col);R(x,y,1,1,'#ffec93');R(x-1,y-1,1,1,'#fffdfa');
}
function fairyForest(h,w){
  const r=rng(874),mid=Math.floor(w/2);
  for(let i=0;i<w/3;i++)R(Math.floor(r()*w),h-99+Math.floor(r()*65),1,1,'#ffebcf');
  disc(mid+62,h-61,10,'#ffe9b7');disc(mid+66,h-64,9,'#674d9a');
  for(let x=-8;x<w+16;x+=8){
    const y=h-5-Math.floor(r()*20);
    R(x,y,10,h-y+16,'#685592');ell(x+4,y,7,9,'#685592');
  }
  for(let x=-10;x<w+12;x+=19){
    const y=h+5-Math.floor(r()*13);
    R(x,y,23,h+22-y,'#3b476d');ell(x+10,y,14,14,'#3b476d');
    R(x+3,y-2,2,4,'#ffcf95');R(x+7,y-3,2,5,'#ffcf95');
  }
  for(const s of [-1,1])for(const [off,dy,rad] of [[74,12,17],[119,37,29],[100,20,19]]){
    const x=mid+s*off,y=h-dy;
    for(let i=0;i<dy+23;i++){
      const a=x+s*Math.round(7*Math.sin(i/15));R(a-6,y+i,13,1,'#30284c');R(a-4,y+i,4,1,'#634268');
    }
    for(let j=0;j<20;j++){
      const a=x+Math.round((r()-.5)*rad*2.6),b=y+Math.round((r()-.5)*rad);
      ell(a,b,13,10,'#322b58');ell(a,b-4,12,9,'#724386');ell(a-2,b-8,9,6,j%3?'#ac60a1':'#d783ac');
      R(a-5,b-13,5,2,'#f3a5bb');R(a+2,b-10,3,2,'#ffc6d1');
    }
    for(let j=-2;j<=2;j++){
      const a=x+9*j,b=y+10+Math.floor(r()*18);
      R(a,y+4,1,b-y-4,'#413457');gardenLight(a,b,6,6);R(a-1,b-2,3,5,'#ffa362');R(a,b-1,1,3,'#fff6ae');
    }
  }
  for(let i=-54;i<=54;i++){const y=h-11-Math.round(i*i/170);R(mid+i,y,1,1,'#51315c');if(i%8===0){R(mid+i,y+1,2,3,'#ffe88b');gardenLight(mid+i,y+2,4,4);}}
}
function fairyCap(x,y,w,h,col){
  ell(x,y,w,5,'#673558');ell(x,y,w-2,4,'#ffa566');
  for(let j=0;j<=h;j++){
    const a=Math.round(w*Math.sqrt(1-(j/h)**2));
    R(x-a,y-j,2*a+1,1,'#703052');
    if(a>2)R(x-a+2,y-j,2*a-3,1,j<4?'#a43363':col);
    if(a>6&&j>5)R(x-a+3,y-j,Math.round(a*.55),1,'#ff8b96');
  }
  for(let j=-2;j<=2;j++){
    const a=x+Math.round(j*w*.35),b=y-Math.round(h*(j%2?.54:.32));
    ell(a,b,w>25?4:2,w>25?3:1,'#ffe4b9');
    R(a-1,b-1,2,1,'#fffdf7');
  }
}
function fairyWindow(x,y,r){
  disc(x,y,r+2,'#633656');disc(x,y,r+1,'#ba695b');disc(x,y,r,'#ffdb79');
  R(x-r,y,2*r+1,1,'#8d484c');R(x,y-r,1,2*r+1,'#8d484c');gardenLight(x,y,r+4,r+4);
}
function fairyHome(t){
  const x=HX,y=HB;
  ell(x,y,47,5,'#245340');gardenLight(x,y+3,36,9);
  for(const s of [-1,1]){
    const a=x+33*s,b=y-(s===1?10:4);
    R(a-10,b-25,21,26,'#713e57');R(a-9,b-24,19,24,'#edbb91');
    fairyCap(a,b-22,17,17,s===1?'#9b59a9':'#dc526f');fairyWindow(a,b-11,4);
  }
  R(x-26,y-40,53,40,'#713e57');R(x-24,y-38,49,38,'#d59473');R(x-21,y-33,42,33,'#ffdbad');
  fairyCap(x,y-34,40,34,'#e25373');
  for(let j=-3;j<=3;j++){const a=x+j*10;R(a,y-33,1,5,'#763952');disc(a,y-28,1,'#fff698');}
  for(const s of [-1,1]){
    fairyWindow(x+s*17,y-18,5);gsIvy(x+s*24,y-32,21,s+4);
    for(let j=0;j<6;j++){const a=x+s*(14+j*5);ell(a,y-3,5,4,'#377058');gardenPetal(a,y-5-j%3*2,j%2?'#e98cbc':'#b89af1');}
  }
  for(const [w,col] of [[11,'#673558'],[9,'#b86157'],[8,'#743c59']]){disc(x,y-12,w,col);R(x-w,y-12,2*w+1,12,col);}
  for(let j=-6;j<=6;j+=3)R(x+j,y-14,1,14,'#965364');
  fairyWindow(x,y-15,3);disc(x+5,y-6,1,'#fff18b');
  R(x-11,y-1,23,2,'#e3b59b');R(x-13,y+1,27,2,'#a4717b');
  fairyWindow(x,y-50,8);fairyCap(x,y-58,13,10,'#ae497e');
  for(let j=0;j<4;j++){const a=x+Math.round(Math.sin(t+j)*8),b=y-68-Math.floor((t*6+5*j)%18);R(a,b,1,2,'#ffe0ae');}
}
function fairyBloom(x,y,t){
  ell(x,y+1,23,8,'#29415c');ell(x,y-1,22,7,'#68bbc0');ell(x,y-2,19,5,'#b0e8d1');
  for(const s of [-1,1])for(let i=0;i<13;i++)R(x+s*i,y-2-Math.round(13*Math.sqrt(1-i*i/169)),1,2,'#d3fff2');
  R(x-2,y-16,5,15,'#468669');ell(x,y-5,9,2,'#68aa77');
  const b=y-16+Math.round(Math.sin(t*2));gardenLight(x,b,21,15);
  for(const j of [-2,2,-1,1,0]){const a=x+5*j,v=b+Math.abs(j)*3;ell(a,v,5,8,'#b75491');ell(a,v-1,4,7,'#ff9fc6');ell(a,v-3,3,5,'#ffdfce');}
  disc(x,b-10,4,'#ffc25c');disc(x,b-11,3,'#ffffcd');gardenLight(x,b-10,11,11);
}
function fairyAir(t){
  for(let j=0;j<12;j++){
    const x=Math.round(16+j*18+10*Math.sin(t*.8+j)),y=Math.round(153+j*37%238+7*Math.sin(t+j*3));
    if(j%3){if(Math.sin(t*2+j)>.1){gardenLight(x,y,4,4);R(x,y,1,2,'#ffec97');R(x-1,y,3,1,'#fff4cf');}continue;}
    const w=2+Math.round(Math.sin(t*9+j));
    for(const s of [-1,1]){ell(x+s*w,y-2,w,3,j%2?'#f4a7b9':'#b9bcf4');R(x+s*w,y-3,1,2,'#fff7dd');}
    R(x,y-2,1,5,'#543461');R(x,y,1,2,'#ffd966');
  }
}
function fairySlide(t){
  const x=SL.x+16,y=SL.y-42;
  R(x-8,y-10,2,22,'#345e50');R(x+8,y-10,2,22,'#345e50');
  fairyCap(x,y-6,18,14,'#de5b82');
  gardenLight(x,y,9,8);R(x,y-5,1,5,'#643657');disc(x,y,2,'#ffe67b');
  for(let i=0;i<5;i++){const [a,b]=chute(i/5);gardenPetal(Math.round(a)-5,Math.round(b)-2,i%2?'#fff5b4':'#efa3df');}
}
function daClock(t){
  const x=47,y=60,h=hourNow();
  for(const [q,n] of [[h/12,3],[h%1,5]]){
    const a=q*2*Math.PI;drawRope(x,y,x+Math.round(n*Math.sin(a)),y-Math.round(n*Math.cos(a)),'#221a42');
  }
  R(x,y,1,1,'#874843');
  const u=t%39;if(u<9)for(let i=0;i<3;i++){
    const a=Math.floor(u*33)-20-i*12,b=Math.round(33+4*i+4*Math.sin(u+i)),d=Math.round(3*Math.sin(u*7+i));
    for(const s of [-1,1])drawRope(a,b,a+s*4,b+d,'#17132e');R(a-1,b,3,2,'#17132e');
  }
}
function daGate(x,y,s){
  for(let i=0;i<=26;i++){
    const a=x+s*i,b=y-12-Math.round(10*Math.cos(i*.06));
    R(a,b,1,3,'#16182c');R(a,b,1,1,'#c39663');
    if(i%5===0){R(a,b-2,1,y-b+2,'#17132e');disc(a,b-3,1,'#f2d16b');}
    if(i%7===0){gsIvy(a,b+2,8,i);daRose(a,b+4);}
  }
}
function daRaven(x,y,t){
  const b=y-16;
  R(x-1,b+3,3,14,'#453442');R(x-6,b+3,13,2,'#d6a669');
  ell(x,b,5,4,'#19172a');disc(x+3,b-4,3,'#19172a');R(x+5,b-4,4,1,'#dfa868');
  R(x+4,b-5,1,1,'#fff2b0');drawRope(x-3,b,x-9,b+5,'#19172a');R(x-4,b-1,5,1,'#51476a');
  daRose(x-2,y-1);
}
function daFlowers(x,y,st,c){
  const h=st===2?10:st===3?17:25;
  for(let j=0;j<st-1;j++){
    const a=x+[0,-6,6][j],b=y-h+j*4+c.dr;
    R(a,b,1,y-b,'#285538');ell(a-2,b+6,3,1,c.L);ell(a+2,b+9,3,1,c.LD);
    disc(a,b,4,c.fl('#281931'));disc(a-1,b-1,3,c.fl('#66284c'));disc(a,b,2,c.fl('#36182f'));R(a-2,b-3,2,1,'#c77791');
  }
}
function ripePumpkin(x,y,i,t){
  const theme=gsty().id,kind=theme==='gscot'?3:theme==='gsgoth'?(i+Math.floor(i/6))%3:0;
  const [ink,rib,shade,base,light,spark]=[
    ['#65331f','#ae451d','#d6571d','#f58520','#ffb331','#ffe371'],
    ['#343b22','#536032','#38552c','#58783b','#a1b94c','#ffdf77'],
    ['#743b32','#bb5e3a','#d67a50','#f69f6c','#ffcb88','#fff1ad'],
    ['#563053','#965999','#b477b1','#d69ed4','#f3c9e6','#fff4c4']
  ][kind];
  const fairy=kind===3,stem=fairy?'#ae641c':'#405125',tip=fairy?'#ffe163':'#9bb748';
  ell(x,y,9,1,'rgba(75,38,21,.35)');
  for(const [a,w,h] of [[-6,4,6],[6,4,6],[-3,5,7],[3,5,7],[0,4,7]]){
    const b=y-7;
    for(let j=-h;j<=h;j++){
      const n=Math.round(w*Math.sqrt(1-(j/(h+.35))**2)),width=kind===2&&j<0?Math.round(n*(1+j*.05)):n;
      const u=x+(kind===2?Math.round(a*(j<0?.65:.9)):a);
      R(u-width,b+j,2*width+1,1,Math.abs(a)===6||j===h||j===-h?ink:rib);
      if(Math.abs(j)<h)R(u-width+1,b+j,width*2-1,1,j>=h-2?shade:j<-h+3?light:base);
      if(j<0&&j>-h+1)R(u-width+1,b+j,1,1,light);
    }
  }
  if(kind===2){ell(x,y-13,4,4,ink);ell(x,y-13,3,4,base);R(x-2,y-15,1,4,light);}
  R(x-7,y-10,2,2,spark);R(x-2,y-11,2,1,spark);
  const a=kind===2?y-16:y-13;
  R(x-2,a-3,4,5,stem);R(x-1,a-5,5,3,stem);R(x,a-4,3,1,tip);R(x-1,a-3,1,4,tip);
  if(fairy){R(x+3,a-4,2,4,stem);R(x+1,a-2,3,2,stem);R(x+3,a-3,1,2,tip);R(x+2,a-1,2,1,tip);
    const u=x+(i%2?10:-10),v=a-(Math.floor(t*2+i)%2);R(u-1,v,3,1,'#ffde78');R(u,v-2,1,5,'#ffde78');R(u,v,1,1,'#fffdf7');}
  else{ell(x+5,a-2,4,2,stem);ell(x+5,a-3,3,1,tip);R(x+6,a-2,2,1,'#678632');}
}
function daSky(h,w){
  const r=rng(311),a=Math.floor(w/2),dark='#221a42',ink='#17132e';
  for(let i=0;i<w/6;i++)R(Math.floor(r()*w),Math.floor(r()*h),1,1,'#e9b9a9');
  disc(a+70,h-63,11,'#e9b9a9');disc(a+70,h-64,10,'#f6ead2');
  for(let x=-8;x<w;x+=12){
    const y=h-14-Math.floor(r()*16);
    R(x,y,13,h-y,'#6a5076');for(let i=0;i<6;i++)R(x+i,y-i*2,12-i*2,2,'#6a5076');
  }
  for(let x=-12;x<w;x+=28){
    const y=h-12-Math.floor(r()*14);
    R(x,y,28,h-y,dark);for(let i=0;i<28;i+=5)R(x+i,y-2,3,3,dark);
    for(let i=2;i<26;i+=6){R(x+i,y+4,3,8,ink);R(x+i+1,y+3,1,7,r()<.6?'#dfa868':'#7a90c2');}
  }
  for(const [dx,n,b] of [[-98,36,6],[-73,53,10],[-45,27,5],[6,22,6],[48,34,6],[97,37,5]]){
    const x=a+dx,y=h-n;
    R(x-b,y,b*2+1,n,ink);R(x-b+2,y,b*2-3,n,dark);
    for(let j=0;j<b;j++)R(x-b+j,y-2*j,2*(b-j)+1,2,ink);
    for(const s of [-1,1]){R(x+s*b-1,y-7,3,12,ink);R(x+s*b,y-12,1,9,ink);
      R(x+s*3-1,y+16,2,10,'#dfa868');}
    R(x-b-1,y,2*b+3,2,ink);
    for(let i=0;i<3;i++){R(x-3,y+29+i*6,2,4,'#c38b65');R(x+2,y+29+i*6,2,4,'#dfa868');}
    if(b===10){disc(x,y+9,7,ink);disc(x,y+9,6,'#f2d16b');for(let j=0;j<4;j++)R(x+Math.round(5*Math.sin(j*Math.PI/2)),y+9+Math.round(5*Math.cos(j*Math.PI/2)),1,1,ink);}
  }
  R(0,h,w,20,'#10241a');
  for(let x=-5;x<w+10;x+=7){let y=h+5-Math.floor(r()*6);disc(x,y,10,'#10241a');disc(x-1,y-3,7,'#194133');}
}
function daRose(x,y){
  for(const s of [-1,1]){ell(x+s*3,y+2,3,2,'#10241a');R(x+s*4,y+1,2,1,'#6f9474');}
  disc(x,y,3,'#531f41');disc(x,y-1,2,'#ab3151');R(x-1,y-2,2,1,'#f4a7b9');R(x,y,1,1,'#5a3420');
}
function daBooks(x,y,w){
  R(x,y,w,8,'#3b2a22');
  for(let i=1;i<w-1;i+=3){const h=4+(i*7+x+y+300)%3;
    R(x+i,y+7-h,2,h,['#b97a8c','#4796a8','#dfa868','#d9483b','#6f9474'][(i+x+y+300)%5]);R(x+i,y+2,1,1,'#f6ead2');}
  R(x,y+7,w,1,'#c69f72');
}
function daLibrary(t){
  X.save(); // Keep the library on the world pixel grid.
  const x=HX,y=HB,k='#1d1924',gold='#dfa868',lit='#f2d16b',open=hourNow()<1;
  ell(x,y,52,5,'rgba(12,21,29,.4)');
  for(const s of [-1,1]){
    const a=x+(s<0?-48:17);
    R(a,y-33,32,33,k);R(a+2,y-31,28,26,'#a06c48');
    for(let i=0;i<12;i++){
      const b=a+(s<0?i:0);R(b,y-33-i,32-i,1,i===11?k:'#407489');
      for(let j=0;j<4;j++)R(b+Math.floor(j*(31-i)/3),y-33-i,2,1,k);
    }
    R(a-1,y-34,34,3,k);R(a,y-34,32,1,gold);
    for(let j=0;j<2;j++){const b=a+2+j*15;
      R(b,y-30,13,10,'#cf7652');disc(b+6,y-25,4,Math.sin(t*7+b)>.5?'#ffe593':lit);R(b+6,y-31,1,5,k);R(b+5,y-26,3,4,'#fffdf7');
      daBooks(b,y-20,13);daBooks(b,y-12,13);}
    R(a+15,y-31,2,28,k);R(a,y-3,32,1,gold);
    R(x+s*39,y-50,1,7,gold);disc(x+s*39,y-47,1,lit);
  }
  R(x-19,y-46,39,46,k);R(x-16,y-46,33,43,'#345365');
  for(let i=-21;i<=21;i++){
    const b=y-63+Math.round(Math.abs(i)*.83);
    R(x+i,b,1,y-44-b,k);R(x+i,b,1,1,gold);
    if(Math.abs(i)<18&&i%6)R(x+i,b+3,1,y-46-b,'#4796a8');
  }
  R(x,y-72,1,11,lit);R(x-3,y-68,7,1,gold);disc(x,y-68,1,lit);
  const c=y-42;
  disc(x,c,14,k);disc(x,c,12,gold);disc(x,c,11,k);disc(x,c,10,open?'#a8e0da':lit);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;drawRope(x,c,x+Math.round(10*Math.cos(a)),c+Math.round(10*Math.sin(a)),k);}
  disc(x,c,3,k);disc(x,c,2,'#fffdf7');
  if(open){const z=Math.round(Math.sin(t*4)*2);R(x-4,c+z,9,1,'#ffffff');R(x,c+z-4,1,9,'#ffffff');}
  R(x-19,y-28,39,2,k);R(x-19,y-28,39,1,gold);
  for(const [r,col] of [[12,k],[10,gold],[9,'#5a3420']]){disc(x,y-14,r,col);R(x-r,y-14,2*r+1,14,col);}
  for(const s of [-1,1]){
    for(const d of [2,6])R(x+s*d-1,y-20+(d===6?2:0),3,d===6?9:11,lit);
    R(x+s*2,y-7,1,2,gold);const a=x+s*15;
    R(a-3,y-21,7,10,k);R(a-2,y-19,5,6,lit);R(a-1,y-18,3,4,'#fffdf7');
    gsIvy(x+s*18,y-45,21,3);gsIvy(x+s*47,y-32,26,4);
    gardenLight(a,y-16,6,7);
    daRose(x+s*40,y-3);daRose(x+s*16,y-36);
    daRose(a,y-3);
  }
  R(x-11,y-2,23,3,'#9f9ca2');R(x-13,y+1,27,2,'#b5aa93');R(x-13,y+3,27,1,k);
  X.restore();gardenLight(HX,HB+5,23,7);
}
function daFountain(x,y,t){
  ell(x,y+2,24,9,'#2a2430');ell(x,y,24,9,'#9f9ca2');ell(x,y-2,24,8,'#d9c4a3');ell(x,y-2,21,6,'#2f7590');
  for(let j=0;j<7;j++)R(x-16+(Math.floor(t*6)+j*13)%30,y-5+j,4,1,'#a8e0da');
  ell(x,y-2,7,2,'#6b4430');R(x-2,y-13,5,11,'#8a5a36');R(x-1,y-12,2,11,'#f2d16b');
  for(const [a,b] of [[13,13],[Math.max(1,Math.round(11*Math.abs(Math.cos(t*.56)))),13],[15,4]]){
    for(let i=0;i<90;i++){const u=a*Math.cos(i*.07),v=b*Math.sin(i*.07),p=x+Math.round(.85*u+.53*v),q=y-22+Math.round(.85*v-.53*u);
      R(p,q,1,2,'#6b4430');R(p,q,1,1,i<45?'#dfa868':'#f2d16b');}}
  drawRope(x-13,y-9,x+13,y-36,'#f2d16b');disc(x+13,y-36,1,'#fffdf7');disc(x,y-22,2,'#f2d16b');
  for(const s of [-1,1]){daRose(x+s*19,y+3);daRose(x+s*14,y+6);}
}
function daPlay(){return !!gsty().play?.academy;}
function daSwing(t){
  const x=SL.x,y=SL.y,k='#3b2a22',r=rng(54);
  ell(x+12,y,24,4,'rgba(9,20,29,.32)');
  for(let i=0;i<55;i++){const a=x+18+Math.round(4*Math.sin(i/10));R(a-6,y-i,12,1,k);R(a-5,y-i,4,1,'#6b4430');R(a-4,y-i,1,1,'#a06c48');}
  for(let i=0;i<44;i++)R(x+16-i,y-36-Math.floor(i*.25),1,5,k);
  // Clustered branches leave space around the owl and ropes.
  const crown=[[-30,58,11],[-20,65,13],[-12,62,9],[1,65,13],[15,61,13],[26,55,10],[22,68,10],[-5,74,14],[10,76,12]];
  for(const [a,b,w] of crown)ell(x+a,y-b,w,w-2,'#531f41');
  for(const [a,b,w] of crown)ell(x+a-1,y-b-3,w-1,w-4,'#902b4b');
  for(const [a,b,w] of crown){
    for(let i=0;i<8;i++){
      const u=x+a+Math.floor(r()*w)-8,v=y-b-1-Math.floor(r()*8);
      ell(u,v,4,3,i%3?'#ab3151':'#bc3950');
      if(i%3===0){R(u-2,v-2,4,1,'#e8506c');R(u-2,v-1,2,1,'#e8506c');}
    }
  }
  const u=x-10,v=y-43;
  ell(u,v-4,4,6,'#d9c4a3');disc(u,v-7,5,'#f6ead2');R(u-4,v-12,2,2,'#f6ead2');R(u+3,v-12,2,2,'#f6ead2');
  for(const s of [-1,1])R(u+2*s-1,v-8,2,t%9<1.6?2:1,k);
  R(u,v-6,1,2,'#f2a03a');
  const p=slide?av:livePeers().find(p=>p.scene==='garden'&&p.sl);
  const a=p?Math.round(p.x):x-6,b=p?Math.round(p.y)-4:y-9;
  for(const s of [-1,1])drawRope(x-6+s*9,y-36,a+s*9,b,'#d9c4a3');
  R(a-10,b,21,3,k);R(a-10,b,21,1,'#dfa868');
  if(slide)drawAvatar(g,av.x,av.y,me().look,{sit:true,kick:1,shadow:false,t});
  daRose(x+15,y-2);daRose(x+23,y-3);
}
function daBench(t){
  const x=WS.x,y=WS.y,k='#3b2a22';
  ell(x,y,33,3,'rgba(9,20,29,.33)');
  for(const s of [-1,1])R(x+s*24,y-21,3,22,k);
  for(const i of [9,14,19]){R(x-28,y-i,57,4,k);R(x-27,y-i,55,2,'#a06c48');}
  R(x-30,y-10,61,3,'#dfa868');R(x-30,y-8,61,2,k);
  R(x-34,y-35,2,35,'#1d1924');R(x-34,y-36,10,2,k);R(x-29,y-35,8,12,k);R(x-28,y-33,6,8,'#f2d16b');R(x-26,y-32,2,6,'#fffdf7');
  for(let i=0;i<3;i++){R(x-5+i%2,y-13-i*3,11,3,['#221a42','#d9483b','#10241a'][i]);R(x-4+i%2,y-12-i*3,9,1,'#f6ead2');}
  gardenLight(x-25,y-29,14,14);gardenLight(x-22,y+1,19,5);
  R(x+6,y-20,10,16,'#873a50');R(x+7,y-20,2,16,'#b95869');R(x+6,y-7,10,1,'#dfa868');
  for(let i=0;i<4;i++){R(x+6+3*i,y-4,1,2,'#dfa868');R(x+24+i%2,y-2-i*3,11,3,i%2?'#643658':'#193d40');R(x+25+i%2,y-1-i*3,9,1,'#ffe7b6');}
  wsRiders().forEach((p,i)=>{if(p)drawAvatar(g,x+wsSide(i)*15,y-5,p.me?me().look:wetL(p),{sit:true,blink:t%4<.12,shadow:false,t});});
  daRose(x-31,y-1);
}
function daCat(x,y,d,f,t,sleep,mounted){
  if(!d)d=1;
  const k='#17132e',a=x+d*(mounted?10:5),v=y-(sleep?5:12)-(f===2?1:0);
  ell(x,y,10,2,'rgba(12,21,29,.33)');
  ell(x,y-5,8,4,k);for(const s of [-1,1])R(x+s*5,y-4,3,5-(f===1&&s===1?2:0),k);
  for(let i=0;i<12;i++)R(x-(d>0?1:-1)*Math.round(6+6*Math.sin(i*.18)),y-4-i+Math.round(i*.25*Math.cos(t*3)),2,2,k);
  R(a-4,v+3,9,2,'#ab3151');R(a,v+4,2,2,'#f2d16b');ell(a,v,6,5,k);
  for(const s of [-1,1]){for(let i=0;i<5;i++)R(a+s*4-(i>>1),v-8+i,1+i,1,k);
    R(a+s*3-1,v-1,2,sleep||t%4<.14?1:3,'#f2d16b');}
  R(a,v+1,1,1,'#b97a8c');
}
function daWater(t){
  const {x0,x1,y0,y1}=POOL,x=(x0+x1)/2,y=(y0+y1)/2;
  const fairy=gsty().id==='gscot';
  for(const [a,b,c] of [[35,24,'#10241a'],[34,23,'#4a3830'],[34,21,'#9f9ca2'],[29,18,'#221a42'],[27,16,fairy?'#438fa1':'#294761']])ell(x,y,a,b,c);
  for(let i=0;i<21;i++){let q=i*.3;ell(x+Math.round(32*Math.cos(q)),y+Math.round(20*Math.sin(q)),4,2,i%2?'#b5aa93':'#cfd6da');}
  disc(x+5,y-7,5,'#f6ead2');
  gardenLight(x+5,y-7,10,9);
  for(let i=0;i<9;i++)R(x+Math.round(Math.sin(i+t*2)*3)+i%4,y-8+i*2,9-i%5,1,i%3?'#d9c4a3':'#4796a8');
  gsLotus(x-13,y+4);gsLotus(x+16,y+7);if(fairy){gardenPetal(x-22,y+15,'#fe98c5');fairyCap(x-27,y-13,6,6,'#ca5198');gsLotus(x-5,y+10);}else daRose(x-22,y+15);
  for(let i=0;i<5;i++){R(BOARD.x0+4*i,BOARD.y-3,4,6,'#5a3420');R(BOARD.x0+4*i,BOARD.y-3,3,5,'#c69f72');}
}
function daAir(t){
  daClock(t);
  for(let i=0;i<5;i++){
    const x=Math.round(12+i*14+Math.sin(t+i*4)*6),y=Math.round(143+i*49%186+Math.cos(i+t*.7)*5);
    if(Math.sin(t*2+i)>.2){disc(x,y,2,'rgba(255,215,100,.18)');R(x,y,1,1,'#f2d16b');}
    if(i<2){const a=Math.round(161+i*12+Math.sin(t+i)*6),b=109+Math.floor((i*37+t*10)%92);R(a,b,3,1,'#cf7652');R(a+1,b-1,1,3,'#ab3151');}
  }
}
function daSecret(){
  if(hourNow()>=1){toast('The rose window opens at midnight.');return;}
  const d=document.createElement('dialog');
  d.style.cssText='padding:14px;background:#17132e;color:#f6ead2;border:3px solid #dfa868;text-align:center;width:min(84vw,340px);font:16px Georgia,serif';
  d.innerHTML='<strong>The Midnight Observatory</strong><canvas width="160" height="128" style="width:100%;display:block;image-rendering:pixelated;margin:12px 0"></canvas><p aria-live="polite">Tap the sky to trace a constellation.</p><button style="font:inherit;padding:10px 24px;color:#221a42;background:#f2d16b;border:none">Return to garden</button>';
  document.body.appendChild(d);const c=d.querySelector('canvas'),p=d.querySelector('p');
  let n=0;
  function paint(){
    const keep=X;X=c.getContext('2d');
    try{
      R(0,0,160,128,'#3b2a22');disc(80,57,55,'#dfa868');disc(80,57,52,'#221a42');
      const r=rng(42);for(let i=0;i<92;i++){const a=r()*6.28,b=r()*48;R(80+Math.round(b*Math.cos(a)),57+Math.round(b*Math.sin(a)),1,1,'#8fa0d6');}
      for(let j=0;j<12;j++){daBooks(0,8*j,26);daBooks(134,8*j,26);}
      for(let j=0;j<5;j++)R(0,98+j*6,160,5,'#6b4430');
      daFountain(80,117,0);
      const points=[[49,54],[66,38],[83,52],[98,34],[113,49],[89,76],[67,74],[49,54]];
      points.forEach(([x,y],i)=>{if(i>0&&i<=n)drawRope(...points[i-1],x,y,'#f2d16b');disc(x,y,2,i<=n?'#f2d16b':'#f6ead2');});
    }finally{X=keep;}
  }
  c.onclick=()=>{n=(n+1)%8;paint();p.textContent=n===7?'The Owl · Guardian of the library':'Tap the sky to trace a constellation.';};
  d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();paint();
}

function gsThemeDoor(x,y,w,frame,body,light){R(x-w/2-1,y-17,w+2,18,frame);R(x-w/2,y-16,w,16,body);R(x-w/2+1,y-15,2,14,light);R(x+2,y-7,1,1,'#ffd23f');R(x-w/2-1,y,w+2,2,frame);}
function gsThemeWindow(x,y,w,h,frame,glass){R(x-1,y-1,w+2,h+2,frame);R(x,y,w,h,glass);R(x,y,1,h,'#eef3f2');R(x+Math.floor(w/2),y,1,h,frame);R(x,y+Math.floor(h/2),w,1,frame);R(x-2,y+h,w+4,2,frame);}
function gsThemeLantern(x,y,pole,body){if(pole){R(x,y-14,2,14,'#4a3830');R(x,y-15,6,2,'#4a3830');x+=5;}R(x-3,y-11,6,2,'#3b2a22');R(x-4,y-9,8,7,'#6b4430');R(x-3,y-9,6,7,body);R(x-2,y-8,3,5,'#f2d16b');R(x-3,y-2,6,1,'#4a3830');R(x,y-1,1,2,'#dfa868');}
function gsThemeHouse(k,t){const c=HC,b=HB,nn=skyState().night,ink='#2a2430',glass=mix('#9fc4ef','#f2d16b',.35+nn*.65);
  if(k==='igloo'){drawIgloo(t,true);return;}if(k==='lodge')return svLodge();
  ell(c+2,b+1,27,3,'#2f7a3a');
  if(k==='conservatory')return daLibrary(t);
  if(k==='pavilion'){
    zhPavilion(c,b);
  }else{
    /* Airy beach bungalow, a layered thatch roof and turquoise shutters. */
    R(c-22,b-24,44,24,'#6b4430');R(c-21,b-23,42,23,'#f6ead2');R(c+13,b-23,8,23,'#d9c4a3');
    for(let i=-30;i<=30;i++){const y=b-38+Math.floor(Math.abs(i)*.42);R(c+i,y,1,b-24-y+1,'#a06c48');if(y<b-25){R(c+i,y,1,1,'#f2d16b');R(c+i,y+1,1,b-25-y,i%3?'#dfa868':'#c69f72');}}
    R(c-30,b-25,61,2,'#8a5a36');for(let i=-28;i<=28;i+=3)R(c+i,b-24,1,2,'#dfa868');
    gsThemeDoor(HX,b,10,'#6b4430','#4796a8','#a8e0da');gsThemeWindow(c+6,b-18,10,10,'#2f7590',glass);
    R(c+3,b-19,3,13,'#52a3b4');R(c+17,b-19,3,13,'#4796a8');R(c-24,b,48,3,'#8a5a36');R(c-23,b,46,1,'#dfa868');
    for(const [x,n] of [[c-23,0],[c+22,1]])gsTropicalFlower(x,b-2,n);
  }}
function gsPalm(x,y,h,seed){const bend=seed%2?1:-1;for(let i=0;i<h;i++){const dx=Math.round(bend*(i/h)*(i/h)*5);R(x+dx-1,y-i,4,1,'#6b4430');R(x+dx-1,y-i,1,1,i%4?'#a06c48':'#dfa868');}const tx=x+bend*5,ty=y-h;
  for(const [dx,dy] of [[-13,4],[-14,-3],[-8,-7],[0,-9],[9,-7],[14,-3],[13,5]]){const len=Math.max(Math.abs(dx),Math.abs(dy));for(let j=0;j<=len;j++){const u=j/len,px=Math.round(tx+dx*u),py=Math.round(ty+dy*u+Math.sin(u*Math.PI)*-2);const w=Math.max(1,Math.round(3*(1-u)+.5));R(px,py,w,3,'#1f5a2e');R(px,py,w,1,'#4f9e43');}}
  disc(tx,ty+1,3,'#2f7a3a');R(tx-2,ty+2,2,2,'#a06c48');R(tx+1,ty+3,2,2,'#8a5a36');}
function gsSnowFir(x,y,h){R(x-1,y-3,3,4,'#6b4430');for(let layer=0;layer<3;layer++){const top=y-h+layer*Math.floor(h*.24),height=Math.ceil(h*.55),w=Math.ceil(h*(.16+layer*.05));for(let i=0;i<height;i++){const r=Math.max(1,Math.round(w*i/height));R(x-r,top+i,2*r+1,1,'#1f5a2e');R(x-r,top+i,Math.max(1,r),1,'#2f7a3a');if(i<Math.max(3,Math.floor(height*.42))){R(x-r,top+i,2*r+1,1,'#cfd6da');R(x-r,top+i,Math.max(1,r+1),1,'#ffffff');}}}}
function gsBamboo(x,y,h,n){for(let j=0;j<3;j++){const xx=x+(j-1)*3,hh=Math.max(3,h-((j+n)%3)*4);R(xx,y-hh,2,hh,'#1f5a2e');R(xx,y-hh,1,hh,'#84bc52');for(let i=4;i<hh;i+=6)R(xx,y-i,2,1,'#2f7a3a');for(let i=6;i<hh-2;i+=6){const d=(i+j)%2?1:-1;R(xx+d*2,y-i-1,4,1,'#4f9e43');R(xx+d*3,y-i-2,3,1,'#b8e0a8');}}}
function gsDarkRose(x,y,n){for(let j=0;j<3;j++){const a=x+(j-1)*4,b=y-(j===1?6:3);R(a,b,1,y-b+2,'#2f7a3a');R(a-2,b+2,2,1,'#6f9474');R(a-2,b-2,5,3,'#221a42');R(a-1,b-3,3,1,'#6a3aa0');R(a-2,b-2,2,1,'#6a3aa0');R(a-1,b-1,2,1,'#2a2430');}}
function gsTropicalFlower(x,y,n){for(let i=0;i<3;i++){const a=x+(i-1)*4,b=y-(i===1?6:3);R(a,b,1,y-b+1,'#2f7a3a');R(a-3,b+2,3,2,'#4f9e43');R(a+1,b+3,3,1,'#84bc52');R(a-2,b-2,5,3,n%2?'#f2a03a':'#e8506c');R(a-1,b-3,3,5,n%2?'#ffd23f':'#f4a7b9');R(a,b-1,1,1,'#fffdf7');}}
function gsTropicalFruit(x,y,n){ell(x,y+1,6,2,'#5c9a3c');for(let j=0;j<3;j++){const a=x+(j-1)*4,b=y-(j===1?2:0);disc(a,b-2,2,'#f2a03a');R(a-1,b-3,2,2,'#ffd23f');R(a,b-5,1,2,'#2f7a3a');R(a+1,b-5,2,1,'#4f9e43');}}
function gsThemeBack(k,hz,w){
  if(k==="courtyard")return zhRidges(hz,w);
  if(k==='savanna'){if(w<90)svMini(hz,w);return;}   /* at full size the sky comes with the ground, over the hedge's row of bushes (svBackdrop) */
  const r=rng(311),mini=w<90;
  if(k==='gothic'&&!mini)return daSky(hz,w);
  if(k==='gothic'){disc(Math.round(w*.73),hz-(mini?17:64),mini?3:8,'#f6ead2');
    for(const [col,low,step] of [['#7a90c2',-28,19],['#221a42',-12,23]]){for(let x=-8;x<w+10;x+=step){const h=(mini?6:16)+Math.floor(r()*(mini?5:22)),yy=Math.round(hz+low/(mini?3:1)-h);R(x,yy,step-5,h+45,col);for(let z=0;z<step-5;z++)R(x+z,yy-Math.round(Math.min(z,step-6-z)*.9),1,Math.round(Math.min(z,step-6-z)*.9)+1,col);if(!mini)R(x+6,yy+5,2,5,'#9f9ca2');} }
    for(let x=-5;x<w+4;x+=mini?8:17){const y=hz-2-(x%4);disc(x,y,mini?4:9,'#10241a');disc(x-1,y-1,mini?3:7,'#1f5a2e');}R(0,hz,w,20,'#10241a');
  }else if(k==='alpine'){const C=['#7a90c2','#9fc4ef','#eef3f2'];
    for(let j=0;j<2;j++){const step=mini?18:55,base=hz+(j?2:-8);for(let a=-step;a<w+step;a+=step){const h=(mini?8:30)+Math.round(r()*(mini?7:29)),mid=a+step/2;for(let x=a;x<a+step;x++){const q=Math.max(0,1-Math.abs(x-mid)/(step/2)),y=Math.round(base-h*Math.pow(q,.68));R(x,y,1,base-y+20,C[j]);if(k==='alpine')R(x,y,1,Math.max(1,Math.round((base-y)*.34)),C[2]);}}}
    for(let x=0;x<w;x+=mini?9:24){const h=mini?6:17+(x%8);if(k==='alpine')gsSnowFir(x,hz+9,h);else gsBamboo(x,hz+9,h,x);}
  }else{R(0,hz-(mini?5:16),w,30,'#52a3b4');R(0,hz-(mini?4:15),w,1,'#a8e0da');for(let i=0;i<w/3;i++){const x=Math.round(r()*w),y=hz-Math.round(r()*(mini?3:13));R(x,y,3,1,'#a8e0da');}R(0,hz+5,w,13,'#d9c4a3');for(let x=6;x<w;x+=mini?21:48)gsPalm(x,hz+12,mini?12:28+(x%13),x);}}
function gsThemeGround(k,gt,w,h,win){if(k==='savanna')return svBackdrop(w,h);const r=rng(903),L=gsty().lawn||['#82b05a','#5c9a3c','#b8e0a8'];
  if(k==='gothic')for(let j=0;j<40;j++){const a=Math.floor(r()*w),b=gt+Math.floor(r()*(h-gt));ell(a,b,3+j%9,1+j%3,j%2?'rgba(130,175,125,.05)':'rgba(9,24,44,.05)');}
  for(let i=0;i<w*(h-gt)/(k==='gothic'?3200:980);i++){const x=Math.floor(r()*w),y=gt+5+Math.floor(r()*(h-gt-5));if(k==='alpine'){R(x,y,4,1,'#ffffff');R(x+3,y+1,3,1,'#cfd6da');}else{R(x,y,1,2,L[2]);R(x+2,y+1,1,1,L[1]);}}
  if(k==="courtyard")return zhGarden(gt,w);
  for(const [x,y,j] of [[18,179,0],[215,183,1],[9,281,2],[233,299,3],[30,406,4],[207,406,5]]){const xx=OX+x,yy=OY+y;
    if(k==='gothic'){if(y===281||y===299)gsDarkRose(xx,yy,j);}

    else if(k==='alpine'){ell(xx,yy,9,3,'#cfd6da');ell(xx-1,yy-1,8,2,'#ffffff');if(j%2===0)gsThemeLantern(xx,yy,true,'#dfa868');}
    else gsTropicalFlower(xx,yy,j);}}
function gsThemeRail(k,x,y,w){const a=k==='iron'||k==='lattice'?'#2a2430':'#6b4430',b=k==='iron'?'#9f9ca2':k==='lattice'?'#d9483b':k==='bamboo'?'#c69f72':'#a06c48';
  R(x,y+3,w,2,a);R(x,y+8,w,2,a);R(x,y+3,w,1,b);R(x,y+8,w,1,b);for(let i=0;i<w;i+=k==='bamboo'?4:6){R(x+i,y,2,11,a);R(x+i,y,1,10,b);if(k==='iron'){R(x+i,y-2,2,2,a);R(x+i,y-3,1,2,'#f2d16b');}else if(k==='lattice'){R(x+i+2,y+5,2,1,'#cf7652');R(x+i+4,y+1,1,7,b);}else if(k==='winterrail'){R(x+i-1,y-1,4,2,'#ffffff');}else R(x+i,y+5,2,1,'#8a5a36');}}
function gsThemeFence(k,fy,x0,x1,w){
  if(k==="lattice")return zhMoonGate(fy,w);if(k==='thorn')return svHedgeRow(fy,x0,x1,w);
  gsThemeRail(k,-4,fy-8,x0+4);gsThemeRail(k,x1+3,fy-8,w+8-x1);for(const [x,s] of [[x0,-1],[x1,1]]){R(x,fy-16,3,20,'#4a3830');R(x,fy-15,1,19,k==='lattice'?'#d9483b':'#c69f72');if(k==='iron'){daGate(x,fy,s);disc(x+1,fy-17,2,'#f2d16b');for(let j=0;j<3;j++)daRose(x+s*(4+5*j),fy-j%2*4);}else gsThemeLantern(x+s*5,fy-4,false,k==='lattice'?'#d9483b':'#dfa868');}
  if(k==='lattice'){R(x0-4,fy-23,x1-x0+11,3,'#2d2d35');R(x0-7,fy-20,x1-x0+17,2,'#2f7590');R(x0-5,fy-18,x1-x0+13,1,'#dfa868');}}
function gsThemeFarmTree(k,x,y,r,b,n){if(k==='savanna')return svFarmTree(x,y,r,b,n);const base=y+Math.round(r*.8);if(b){if(k==='gothic')gsDarkRose(x,base,n);else if(k==='tropical')gsTropicalFlower(x,base,n);else if(k==='courtyard')gsBamboo(x,base,Math.max(8,r*2),n);else{ell(x,base,r,Math.max(2,Math.round(r/3)),'#cfd6da');ell(x-1,base-1,r-1,Math.max(1,Math.round(r/4)),'#ffffff');}return;}if(k==='alpine')gsSnowFir(x,base,Math.round(r*2.35));else if(k==='tropical'){gsPalm(x-4,base,Math.round(r*1.6)+8,n);if(r>20){gsPalm(x+7,base+3,Math.round(r*1.15),n+1);gsTropicalFruit(x+10,base+4,n);}}else if(k==='courtyard'){gsBamboo(x-4,base,Math.round(r*2.2),n);gsBamboo(x+5,base,Math.round(r*1.65),n+1);}else{R(x-2,y,4,r,'#4a3830');disc(x,y,r,'#10241a');disc(x-2,y-2,r-2,'#1f5a2e');disc(x-4,y-4,Math.max(2,Math.round(r*.52)),'#4a7a32');}}
function gsLotus(x,y,w){ell(x,y,6,3,'#2f7a3a');ell(x-1,y-1,5,2,'#84bc52');R(x+3,y-2,3,2,w||'#4796a8');R(x-3,y-4,7,2,'#b97a8c');R(x-2,y-6,5,3,'#f4a7b9');R(x-4,y-5,3,2,'#f4a7b9');R(x+2,y-5,3,2,'#f4a7b9');R(x-1,y-5,3,2,'#fffdf7');R(x,y-4,1,1,'#ffd23f');}
function gsThemeFountain(k,t){const x=FOUNT.x,y=FOUNT.y,ph=Math.floor(t*9);
  if(k==='gothic')return daFountain(x,y,t);if(k==='camp')return;   /* the camp fire itself: 10-toys.js */
  if(k==='bloom')return fairyBloom(x,y,t);
  if(k==='winter'){/* A snowy stone fountain with an open, shimmering blue basin: no fake ice physics. */
    if(iceOn()){drawFountainIce(t);return;}ell(x,y+1,25,9,'#cfd6da');ell(x,y-1,24,8,'#ffffff');ell(x,y-2,20,6,'#4796a8');ell(x,y-3,19,4,'#9fc4ef');R(x-4,y-22,8,18,'#9f9ca2');R(x-3,y-22,6,17,'#eef3f2');ell(x,y-22,12,4,'#cfd6da');ell(x,y-24,11,3,'#ffffff');R(x,y-28,1,4,'#ffffff');for(let i=0;i<11;i++)if((i+ph)%3)R(x+(i%2?8:-8),y-20+i,1,1,'#a8e0da');return;}
  if(k==='lotus')return zhSpring(x,y,t);
  if(k==='waterfall'){ell(x,y+2,25,10,'#2f7a3a');ell(x,y,24,9,'#9f9ca2');ell(x,y-1,21,7,'#52a3b4');for(const [dx,dy,r] of [[-12,-9,9],[-6,-19,8],[6,-19,10],[14,-10,8]]){disc(x+dx,y+dy,r,'#6f9474');disc(x+dx-2,y+dy-2,r-2,'#9f9ca2');R(x+dx-3,y+dy-r+1,5,2,'#cfd6da');}R(x-5,y-25,11,5,'#2f7590');R(x-4,y-23,9,19,'#52a3b4');R(x-4,y-23,2,19,'#a8e0da');for(let i=0;i<12;i++)if((i+ph)%3===0)R(x+i%7-3,y-22+i,1,3,'#eef3f2');ell(x,y-2,10,3,'#a8e0da');R(x-3,y-3,6,1,'#ffffff');gsTropicalFlower(x-19,y-4,0);gsTropicalFlower(x+18,y-5,1);return;}
  ell(x,y+2,23,8,'#2f7a3a');ell(x,y,23,8,'#2d2d35');ell(x,y-1,21,7,'#9f9ca2');ell(x,y-1,18,5,'#2f7590');R(x-3,y-19,7,18,'#4a3830');R(x-2,y-19,2,17,'#9f9ca2');ell(x,y-20,12,4,'#2d2d35');ell(x,y-21,10,3,'#9f9ca2');ell(x,y-22,8,2,'#4796a8');for(let i=0;i<15;i++)if((i+ph)%3)R(x+(i%2?9:-9),y-18+i,1,1,'#a8e0da');gsDarkRose(x-17,y,0);gsDarkRose(x+18,y,1);
}

/* Jiangnan courtyard. Architecture and planting are baked into the background.
   The opening follows the existing gate and the player's paving draws last. */
function zhRidges(h,w){
  const r=rng(484),cx=Math.floor(w/2),small=w<90;
  const layer=(base,amp,phase,light,dark)=>{
    for(let i=0;i<w;i++){
      const a=i-cx+phase,q=Math.sin(a*.058)+.45*Math.sin(.124*a)+.20*Math.sin(a*.24)+.07*Math.sin(a*.51);
      const b=base-Math.round(amp*(1.4+q)*.52+r()*1.1);
      R(i,b,1,base-b+2,light);
      const k=Math.round((base-b)*(.45+.28*Math.sin(.19*a)));
      if(k>0)R(i,b+k,1,base-b-k+1,dark);
    }
  };
  if(small){layer(h,9,47,'#80bcbc','#5da3a8');return;} /*palette:off*/
  R(0,h-51,w,63,'#d7f0eb'); /*palette:off*/
  for(let i=0;i<64;i++)R(0,h-81+i,w,1,mix('#83bcf1','#dcf4eb',i/63)); /*palette:off*/
  for(const [a,b] of [[-90,-59],[76,-57],[-49,-40]]){
    for(let j=0;j<8;j++)ell(cx+a+j*4,h+b-Math.round(3*Math.sin(j*.6)),6,2+j%3,'#e1f7f8'); /*palette:off*/
    R(cx+a-7,h+b+3,47,2,'#d7eef6'); /*palette:off*/
  }
  layer(h-23,19,63,'#a8cfd5','#c1dfe0'); /*palette:off*/
  layer(h-13,25,-36,'#7eb8c3','#99ccd0'); /*palette:off*/
  for(let i=0;i<14;i++)ell(Math.floor(r()*w),h-15-i%5,17+i*2,1,'rgba(239,255,253,.47)');
  layer(h-7,17,113,'#60a8b1','#70b8b8'); /*palette:off*/
  R(0,h-6,w,14,'#b3e1df'); /*palette:off*/
  for(let i=0;i<19;i++)R(Math.floor(r()*w),h-6+i%10,12+i,1,'#e2f5ed'); /*palette:off*/
  const x=cx+70,y=h-17,ink='#407784'; /*palette:off*/
  R(x,y-30,1,33,ink);
  for(let n=0;n<4;n++){
    const b=y-n*6,j=10-n;
    R(x-j+4,b-3,2*j-7,7,ink);
    for(let i=-j;i<=j;i++){
      const a=b-2-Math.round(3*(1-Math.abs(i)/j)**2)-(Math.abs(i)===j?2:0);
      R(x+i,a,1,b-a,ink);
    }
    for(let i=-1;i<=1;i++)R(x+i*2,b+1,1,2,'#a3d4d5'); /*palette:off*/
  }
  for(let i=-50;i<72;i++){
    const top=Math.round(y+3+Math.abs(i)*.27+2*Math.sin(i*.22)+r()*2);
    if(top<h+4)R(x+i,top,1,h+5-top,'#458d94'); /*palette:off*/
  }
  R(x-51,h+4,112,2,'#76b9b6'); /*palette:off*/
}
function zhLantern(x,y){
  R(x,y-4,1,19,'#713320'); /*palette:off*/
  R(x-3,y-1,7,2,'#57251f');R(x-2,y,5,1,'#ffc554'); /*palette:off*/
  ell(x,y+5,4,5,'#98251c');ell(x,y+5,3,4,'#fa5622'); /*palette:off*/
  R(x-2,y+2,4,7,'#ff9126');R(x-1,y+2,2,7,'#ffe175'); /*palette:off*/
  R(x-2,y+10,5,2,'#782722');R(x-2,y+10,5,1,'#ffc456');R(x,y+12,1,4,'#d93623'); /*palette:off*/
}
function zhRoof(x,y,r,h){
  const small=r<22,tip=small?4:8;
  for(let i=-r;i<=r;i++){
    const u=Math.abs(i)/r,b=y-Math.round(tip*u**5);
    const a=b-3-Math.round((h-3)*(1-u)**2);
    R(x+i,a-1,1,b-a+5,'#212531');R(x+i,b+2,1,1,'#a9552b'); /*palette:off*/
    R(x+i,a,1,b-a+1,'#3a485a'); /*palette:off*/
    R(x+i,a,1,1,'#8e9ba8'); /*palette:off*/
    if(i%3===0){R(x+i,b,1,2,'#171c29');R(x+i,b,1,1,'#b0a998');} /*palette:off*/
  }
  for(let i=-r+2;i<r;i+=3){
    const u=Math.abs(i)/r,b=y-Math.round(tip*u**5);
    for(let j=1;j<h;j++){
      const a=Math.round(i*(1-.56*j/h)),v=Math.abs(a)/r;
      if(j>2+Math.round((h-3)*(1-v)**2))break;
      R(x+a,b-j,1,1,'#1d283a');R(x+a-1,b-j,1,1,'#566379'); /*palette:off*/
    }
  }
  for(const d of [-1,1]){
    R(x+d*r-1,y-tip-4,3,5,'#202939');R(x+d*r-1,y-tip-5,2,2,'#8997a4'); /*palette:off*/
  }
  if(!small){R(x-3,y-h-2,7,3,'#222734');disc(x,y-h-4,2,'#242f3c');R(x-1,y-h-5,2,1,'#c7cdd3');} /*palette:off*/
}
function zhBranch(x,y,u,v,w,c){
  const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
  for(let i=0;i<=n;i++)R(x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),w,w,c);
}
/* the blossom tree (Sisi, 25 Dec 2026: "redesign trees there", after her picture): no longer a bare plum with scattered dots,
   a cherry with a full round pink crown, one outline round it, shade under, light top-left, a twisted trunk with roots */
/* the blossom tree (Sisi, 25 Dec 2026: "redesign trees there", after her picture): no longer a bare plum with scattered dots,
   a cherry with a full round crown of little blossom clusters, one outline round it, shade under, light top-left, a twisted trunk */
/* the blossom tree (Sisi, 25 Dec 2026: "redesign trees there", after her picture): no longer a bare plum with scattered dots,
   a cherry with a full round crown of blossom, speckled light on top and deep pink below, one outline, a twisted trunk */
const ZH_PINE_PX={w:78,h:74,c:['#10241a','#84bc52','#5c9a3c','#3c8a3a','#2f7a3a','#1f5a2e','#3b2a22','#8a5a36','#6b4430','#4a3830'],p:'||||||.......................................aa.....a|.....................................aabba.a.aba|...............................aaaaaabbbbaababbaa|..............................abbbbbbbbbbccccccbcaa|..............................abbbcccccccccccccccccaa|.............................accbccccccccccdcccddcddda|............................acccddccdccdddddddcddddbba.a.aa|............................adccddddddddddddddbddbbbbaabacca|............................acdcdddddddddddbbbcbcbcbccbcccccaa|.......................aa...adededdeddedeebccbcbcbccdccdcdddcda|......................abbaaa.afffffffffffbccdccccdddccddddddddda|.................aaaaaabbbbbabcbcffffffffccdddcddddddddddededdea|................abbbcbbbcccbcccddcaaaaaghddddddeedeeddedddeeeeea|...............abbcccbbcccccccddddcdaagghffffffffffffffffffffffa|..............abccccccddcddccdddddddeaghijgffffffffffffffffffaa|..............acccdddcddddddddddeeedegghhhhhijaaaaaaaaaaaaaaa|..............adddddddddeededddeedeeeghhhijaaa|..............affffffffffffffffffffffghijga............a.....a|...............aaffffffffffffffffffaghijga............abaaa.abaaa|.................aaaaaagigggaaaaaaahghijga.......aaaaabbbbbaabbccaaaaaa|.......................aaagigjjaaaahhijja.......abbbbbbcbbcbcbbbbbcbcbca|..........................aaahijjjjhhijja......abcbbbcbccbcbcccccccccccda|.............................aaahijjjjjja.....abcccccccccccccdcdccdddcddda|................................abahijjjja...accccccccccccddcdcdcddddddddea|.............................aaabbccchbccca..acddccddcddddddddddeddddedddda|............................abbbbbcccccccdca.adddccdddddedddddddeeeedeeedea|...........................acccccccdddccddddaaddedededeeddedeeeeeeeeeeeeeea|...........................addddddddddddeeeea.affffffffffffffffffffffffffa|..............aa...........adddedeeddeeeeeeea..affffffffffffffffffffffffa|........aa..aabbaa..aaaa....affffffffffffffa...aaaaaaaahhhhhggigaaaaaaaa|......aabbaabbbcbcaabbbca....aaaaaaaahiijja.aaahhhhhhhhhijaaaaaa|.....abbbbbbbbbccccbcbcccaaa......aghhiijjaahhhhijaaaaaaaa|...aabbccbbcbccbcccccdcccdcdaa....aghiijjhhhhijaaa|..abbbcccccccccccccdcddccdcddda..agghgggghijgaa|aabbbbbccccccdccdcddddddedddeda..agggghijgaaa|bbbbcbcdccccddddddddeddeedeeeda.agghiijjga|cccdcddddcdddeedddddeedddeeeeea.aghiijjga|dcddddddededeeeeedeeeeeeeeeeeeaagghiijjga|eeddddeeeeeefffffffffffffffffa.aghiijjga|ffffffffffffffffffffffffffffa.agghiijjga|aaaaaaaaahijjjjjjjaaaaaaaaaa..aghiijjga|....agiggjjjaaaahijjjjjaaaa...aghiijjga|.....aaaaaaa....aaaaahijjjjaaaaghiijjgga|.....................aaaghijgggaghiijjga|........................aaghijggggiijjga|..........................aaaghijgggjjga|.............................aaaghijggga|...............................aghiijjgga|................................aghiijjga|................................aghiijjga|...............................ahhhiijjja|...............................ahhiijjja|..............................ahhhiijjja|..............................ahhiijjja|............................aahhiijjja|...........................agghhiijjjga|...........................aghhiiijjga|..........................agghhiiijjga|..........................aghhiiijjga|..........................aghhiiijjga|..........................aghhiiijjga|..........................aghhiiijjga|..........................aghhiiijjga|.........................aghhiiijjga|.........................aghhiiijjga|.........................aghhiiijjga|.........................aghhiiijjga|........................gjghhiiijjgjgg'};
const ZH_PLUM_PX={w:62,h:66,c:['#4a3830','#f4a7b9','#ff5fa8','#3b2a22','#fffdf7','#c96f6f','#ffd23f','#e8506c','#fde4d0','#1d1a22','#6b4430'],p:'||||||..........................................a|......................................bc.aa|........................a..........d..ceca|........................aa..........d..ca.f|.......................bca...........dfa|.......................cgcc......bbhddaa|........................cibc.....hhehaa|.........................beb.f..jahhaa.d|..........................bddbhjaj..add|.........................d..ahehd.bha|..........................ddkkhd..hgha|............................aa...bchjaj|...........................jaj...cecjaj|.........................ibjaj....cddbbc|.......................ibbebad......jccgc|.......................bebbdd........jcc|........................bbhhjf.....bcjaj|................bc.......bhhh......cecaj|................cgc......heh........caj.............a|................dcgh.....jhjj......kdabh...........aa|............aadf..h.......kad......kadheh.........aa|..........ib.dd............kbhdd..kkad.h..........a|..........bgb.ada..........kheh...kaf......f.....add|...........bbh..aa..........khd..kkad.bh.ib..bh.ad.........bh|............hgh..aaj........kadd.kadddhghbgb.hgha..........heh|.............h...jajjd.......kadkkdib.dh..bd.fhaa....bh.....h|.........ib.......jad........ddabhdbebjjjjabhbcd.....heh..a|........abeb......jadbh.......kdhghcbcd..jjhgcgcd.....hd.a|.........ab.......jajheh.....jjkahjdcd.....ib.ckkkad.bh.dd|........bca......f.kadh......jkadjkad......beb...kjjihgh|........cgca.ibbh..bhdd......bhadkad........b.......bghj|.........c.dabebeh.hghd.....jhebcad..................b|.............abbcc..had....ddkhcec|.........bh...dcgcc..daddd.ibdkac|.........heh...dccjajkadbc.bebad|..........hd.fkaddjjj.kacecdbadjd|........bc..dkadd......kacddkkbhd|........cec.jajd.........kadddhghd|.........c.aaj............kadddhdd|..........aa................kaddddd|.........a...................kadddd|..............................kkaddd|...............................kaadd|.............................jkkaadd|.............................jkaaddj|............................jkaaddj|...........................jjkaaddj|...........................jkaaddj|..........................jkaaddj|.........................jjkaaddj|.........................jkaaddj|.........................jkaaddj|.........................jkaaddjj|..........................jkaaddj|..........................jkaaddj|..........................kkaaddd|..........................kkaaddd|..........................kkaadddd|...........................kkaaddd|..........................jkkaadddj'};
/* the trees of the Chinese Courtyard (Sisi, 25 Dec 2026: "redesign", "doesn't give enough Chinese vibes"): a gnarled pine
   with flat cloud pads and a plum in red blossom on dark ink-like branches, drawn once as pixel maps (ZH_PINE_PX, ZH_PLUM_PX: one letter per colour, '.' empty, rows split by '|'), each kept on its own little canvas */
const ZH_TREE_CV={};
function zhTreeCv(P,flip){const k=P.w+'x'+P.h+(flip?'f':'');if(ZH_TREE_CV[k])return ZH_TREE_CV[k];
  const c=document.createElement('canvas');c.width=P.w;c.height=P.h;const x=c.getContext('2d');
  P.p.split('|').forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;x.fillStyle=P.c[ch.charCodeAt(0)-97];x.fillRect(flip?P.w-1-i:i,j,1,1);}});
  return ZH_TREE_CV[k]=c;}
/* the blossom tree: a plum in red bloom; its trunk foot stands on (x,y); s<0 mirrors it */
function zhPlum(x,y,s){
  ell(x,y+1,14,3,'rgba(28,66,34,.28)');
  const r=rng(591+x);for(let i=0;i<8;i++){const u=x-15+Math.floor(r()*30),v=y-1+Math.floor(r()*5);R(u,v,1,1,i%3?'#e8506c':'#f4a7b9');}   /* fallen petals */
  const f=s<0;X.drawImage(zhTreeCv(ZH_PLUM_PX,f),f?x-(ZH_PLUM_PX.w-1-30):x-30,y-65);
}
function zhRock(x,y,r){
  const h=Math.round(r*.7);
  for(let j=0;j<h;j++){
    const w=Math.min(r,Math.floor(r*.42+j*1.35)),b=y-h+j;
    R(x-w,b,2*w,1,'#645f65');R(x-w+1,b,w+2,1,'#b3a9a0');R(x-w+2,b,w-j,1,'#dfd5c6'); /*palette:off*/
    R(x+2,b,Math.max(1,w-3),1,'#89818a'); /*palette:off*/
  }
  R(x-3,y-h,6,1,'#fff1d8'); /*palette:off*/
}
function zhWall(a,b,y,h){
  if(b<=a)return;
  R(a,y-h,b-a,h,'#f6ead2');R(a,y-3,b-a,3,'#9f9ca2');R(a,y-h,b-a,3,'#d9c4a3');
  R(a,y-h-4,b-a,5,'#252938');R(a,y-h-5,b-a,1,'#737d89'); /*palette:off*/
  for(let i=a;i<b-1;i+=3){R(i,y-h-4,2,3,'#454e60');R(i,y-h-4,1,3,'#778296');} /*palette:off*/
  R(a,y-h+1,b-a,2,'#d9483b');R(a,y-h+3,b-a,1,'#6b4430'); /* a red beam under the tiles */
  R(a,y-3,b-a,1,'#c4b8a6');R(a,y-1,b-a,1,'#7c756e'); /*palette:off*/
  for(let i=a+4;i<b;i+=12)R(i,y-3,1,3,'#867e79'); /*palette:off*/
  for(let x=a+21;x<b-12;x+=43){
    const v=y-Math.floor(h/2);
    disc(x,v,7,'#6b4430');disc(x,v,6,'#d9483b');R(x-4,v-5,4,1,'#f2a03a');disc(x,v,5,'#a8e0da');   /* red lacquer window rings (Sisi, 25 Dec 2026: "add more red") */
    for(let d=-3;d<=3;d+=3){R(x+d,v-4,1,9,'#d9483b');R(x-4,v+d,9,1,'#d9483b');}
  }
}
function zhGarden(gt,w){
  const r=rng(282);
  for(let i=0;i<44;i++)R(0,gt-36+i,w,1,mix('#a2dcd9','#43a4ae',i/44)); /*palette:off*/
  for(let i=0;i<Math.floor(w*.63);i++){
    const u=Math.floor(r()*w),v=gt-36+Math.floor(r()*39);
    R(u,v,2+Math.floor(r()*12),1,i%3?'#b1e6df':'#65b4bb'); /*palette:off*/
  }
  for(let i=0;i<w;i++){
    const d=Math.round(1+4*Math.sin(i*.06)+3*Math.cos(i*.04));
    R(i,gt-d,1,d+9,'#94bc58');R(i,gt-d-2,1,2,'#649c48');R(i,gt-d-3,1,1,'#d4eb96'); /*palette:off*/
  }
  for(const [u,v] of [[36,154],[103,145],[152,139],[229,165],[12,265],[227,325],[15,346]])zhBank(OX+u,OY+v,9);
  zhWillow(OX+10,gt+5);zhPlum(OX+236,gt+1,-1);
  for(const [x,y,h] of [[10,250,51],[235,319,56],[8,390,29],[236,237,32]])zhGrove(OX+x,OY+y,h);
  // Broad, stepped shifts in light. Keep the centre bright and the edges cooler.
  for(let j=0;j<258;j+=2){
    const y=gt+j;
    const edge=Math.round(24+13*Math.cos(j*.049)+6*Math.sin(j*.13));
    for(let k=0;k<4;k++){
      const l=Math.max(0,OX+edge+11*k),d=Math.max(0,OX+24+11*k+Math.round(15*Math.sin(j*.042+1)+7*Math.cos(j*.11)));
      R(0,y,l,2,'rgba(22,94,58,.047)');R(w-d,y,d,2,'rgba(22,94,58,.047)');
    }
    const a=OX+112+Math.round(29*Math.sin(j*.036)),b=Math.round(52+19*Math.sin(j*.062)+6*Math.sin(j*.17));
    R(a-b,y,b*2,2,'rgba(247,238,108,.075)');
    if(j<48)R(0,y,w,2,'rgba(39,93,76,'+(.15*(1-j/48))+')');
  }
  for(const [u,v,r] of [[11,144,31],[235,147,29],[12,248,14],[234,319,19]]){
    const shade=rng(u+v);
    for(let k=0;k<34;k++){
      const dx=Math.round((shade()-.37)*r*1.65),dy=Math.round(shade()*r*.67);
      ell(OX+u+dx+Math.round(dy*.65),OY+v+dy,4+k%8,1+k%3,'rgba(25,82,57,.09)');
    }
  }
  // Sparse edge shadows and patches of low meadow grasses.
  const grass=rng(337);
  for(const [u,v,rx,ry] of [[17,148,34,11],[61,160,40,8],[217,143,28,8],[12,250,27,9],[233,318,33,12],[10,389,28,9],[231,238,21,9]]){
    for(let j=0;j<14;j++){
      const a=OX+u+Math.round((grass()-.42)*rx*1.6),b=OY+v+Math.round((grass()-.5)*ry);
      ell(a,b,3+j%6,1+j%2,'rgba(45,99,47,.09)');
    }
  }
  for(let j=0;j<125;j++){
    const a=OX+Math.floor(grass()*240),b=OY+152+Math.floor(grass()*232);
    if(a>48&&a<190&&j%3)continue;
    R(a,b,4,1,'#83ad4e');R(a,b-1,1,1,'#b6d869');R(a+2,b-2,1,2,'#c3dc79'); /*palette:off*/
    if(j%8===0){R(a+4,b-3,1,4,'#629446');R(a+3,b-4,3,2,j%16?'#fff6d8':'#ffd088');} /*palette:off*/
  }
  // Leave the central lawn clear around the spring.
  for(const [x,y] of [[60,167],[64,176],[72,185],[82,194],[91,204],[94,213],[95,223],[93,233],[88,243],[85,253],[86,263],[92,273],[99,282],[109,289],[120,295],[125,304],[127,314],[128,324],[129,334],[128,343],[126,352],[125,361],[120,372],[119,389],[120,400],[120,410]]){
    const u=OX+x,v=OY+y;
    if(y%3===0){const d=y%2?1:-1;R(u+d*10,v+1,3,1,'#719843');R(u+d*10,v,1,1,'#d3e587');} /*palette:off*/
    zhStep(u+Math.round(1.7*Math.sin(y)),v,6+(x+y)%3,3,y);
  }
}
// Redraw the solid parts over anything behind the wall. The opening stays transparent.
function zhGateDepth(list){
  const front=()=>daTile('moonWall'+W,-OX,352,W,76,()=>{
    zhMoonGate(58,W);
    gsWildRows(0,58,W,false);
  });
  list.push({y:415.9,d:front});
  // Tall riders still pass under the lintel when their feet emerge.
  list.push({y:436,d:()=>{
    g.save();g.beginPath();g.rect(101,352,38,38);g.clip();front();g.restore();
  }});
}
function zhMoonGate(y,w){
  const x=OX+120;
  zhWall(0,x-21,y+3,19);zhWall(x+22,w,y+3,19);
  for(let j=-21;j<=13;j++){
    const d=Math.round(Math.sqrt(441-j*j));
    for(const s of [-1,1]){
      const u=s<0?x-26:x+d;
      R(u,y-10+j,27-d,1,'#f6ead2');
      R(s<0?x-d-2:u,y-10+j,3,1,'#2d2d35');
      R(x+s*(d+3),y-10+j,1,1,'#a69b88');R(x+s*(d+4),y-10+j,1,1,s<0?'#fff9e6':'#cabeaa'); /*palette:off*/
    }
  }
  R(x-26,y-38,53,7,'#f6ead2');zhRoof(x,y-38,32,8);
  R(x-26,y-35,53,2,'#b79672');R(x-25,y-33,51,1,'#e1cfb5'); /*palette:off*/
  for(const s of [-1,1]){
    R(x+s*25-1,y-34,3,7,'#8e3422');R(x+s*25-1,y-30,3,1,'#ffc059'); /*palette:off*/
    zhLantern(x+s*24,y-31);
  }
}

/* the willow (Sisi, 25 Dec 2026, after her picture): a full rounded crown with one outline and clear light, and a tidy
   curtain of hanging fronds along its lower edge instead of a tangle of single strands; a thick leaning trunk */
/* the willow (Sisi, 25 Dec 2026, after her picture): a rounded crown built from layers of drooping fronds, each layer lit
   from the top left with a ragged hanging edge, a light curtain below; a thick leaning trunk */
/* the willow (Sisi, 25 Dec 2026, after her picture): a wide soft crown of rounded masses, each lit on top with short
   dark drips running down it, loose strands hanging under the crown; a long trunk that forks into it */
/* where the willow stood: the gnarled pine with cloud pads, one long arm reaching out; its trunk foot stands on (x,y) */
function zhWillow(x,y){
  ell(x+1,y+1,16,4,'rgba(28,66,34,.31)');
  X.drawImage(zhTreeCv(ZH_PINE_PX,false),x-30,y-73);
}
function zhPavilion(x,y){
  const rail='#8b281e',gold='#ffd456'; /*palette:off*/
  ell(x,y+2,33,5,'rgba(27,65,41,.25)');
  R(x-30,y-6,61,9,'#73665f');R(x-29,y-5,59,6,'#cec3b1');R(x-30,y-6,61,2,'#fff3d8'); /*palette:off*/
  for(let i=-26;i<30;i+=8)R(x+i,y-4,1,5,'#a19387'); /*palette:off*/
  for(const d of [-1,1]){
    const a=x+d*17;
    R(a-2,y-39,5,32,'#692b23');R(a-1,y-36,2,28,'#b74025'); /*palette:off*/
    const u=d<0?x-28:x+8;
    for(let j=0;j<5;j++)R(u+j*4,y-15,2,9,rail);
    R(u-1,y-16,20,3,rail);R(u-1,y-16,20,1,'#ee7a38');R(u,y-8,20,2,rail); /*palette:off*/
  }
  R(x-9,y-14,19,3,'#632d21');R(x-8,y-14,17,1,'#e69953'); /*palette:off*/
  R(x-7,y-11,2,5,rail);R(x+5,y-11,2,5,rail);
  for(const d of [-1,1]){
    const a=x+d*24;
    R(a-3,y-42,7,35,'#542222');R(a-2,y-40,5,32,'#a32a1b');R(a-1,y-38,3,30,'#d63b21');R(a-1,y-35,1,26,'#ff8050'); /*palette:off*/
    R(a-4,y-10,9,5,'#8a7567');R(a-4,y-10,8,4,'#d8c6b6');R(a-4,y-10,8,1,'#fff4d8'); /*palette:off*/
    for(let i=0;i<5;i++)R(a-5-d*i,y-39+i,11-i,1,i%2?rail:gold);
    zhLantern(x+d*34,y-42);
  }
  R(x-30,y-49,61,10,'#592220');R(x-29,y-48,59,7,'#07515b');R(x-28,y-47,57,1,'#2ea196'); /*palette:off*/
  for(let j=-2;j<=2;j++){
    const a=x+j*11;
    R(a-5,y-48,1,7,gold);R(a-2,y-45,5,1,gold);R(a,y-46,1,3,gold);
    R(a-3,y-44,1,1,gold);R(a+3,y-46,1,1,gold);
  }
  for(let j=0;j<3;j++){
    R(HX-9-j,y-5+j*3,19+j*2,3,'#978879');R(HX-9-j,y-5+j*3,19+j*2,2,'#eee4d1'); /*palette:off*/
  }
  zhRoof(x,y-51,39,18);
}
function zhAir(t){
  const n=skyState().night;
  for(const [a,b] of [[32,121],[100,121],[96,384],[144,384]]){
    if(n>.1)disc(a,b,9,'rgba(255,182,76,'+(.18*n)+')');
  }
  for(let i=0;i<8;i++){
    const u=(t*.13+i*.27)%1;
    const x=225-i*4+Math.round(Math.sin(8*u+i)*6),y=100+Math.round(69*u);
    R(x,y,2,1,i%2?'#f4a7b9':'#fffdf7');
  }
  for(const [u,v] of [[27,230],[204,286],[61,564],[161,645]]){
    const x=u+Math.round(Math.sin(t*.77+v)*10),y=v+Math.round(Math.cos(t*1.35+u)*5);
    const d=Math.sin(t*9+v)>0?2:1;
    R(x-d,y,d,2,'#f2d16b');R(x+1,y,d,2,'#fffdf7');R(x,y+1,1,2,'#6b4430');
  }
  for(let i=0;i<3;i++)ell(48+i*70+Math.round(11*Math.sin(t*.12+i)),87+i*7,33,2,'rgba(255,253,247,.23)');
}
/* the play pool of the Chinese Courtyard (Sisi, 25 Dec 2026: "I don't want 2 ponds", "another design", "rethink design"):
   a round moon pool like the moon gate, a pale carved stone rim, jade water with a lotus mosaic on the floor and a small
   stone spout on the far rim pouring in; a flat stone step to jump from. No bridge, no lilies, no red box. */
function zhBath(P,t){
  const {x0,x1,y0,y1}=P,w=x1-x0,h=y1-y0,cx=x0+(w>>1),cy=y0+(h>>1),rx=(w>>1)+5,ry=(h>>1)+5;
  ell(cx+1,cy+3,rx+2,ry+1,'rgba(28,66,34,.25)');
  ell(cx,cy+1,rx,ry,'#9f9ca2');ell(cx,cy,rx,ry,'#eef3f2');ell(cx,cy+1,rx-1,ry-1,'#cfd6da');   /* the stone rim */
  for(let a=0;a<6.28;a+=.52){const u=Math.round(cx+Math.cos(a)*(rx-2)),v=Math.round(cy+Math.sin(a)*(ry-2));R(u,v,1,2,'#9f9ca2');}   /* its joints */
  if(poolIce()){ell(cx,cy,rx-4,ry-4,'#9fc4ef');ell(cx-3,cy-2,rx-12,ry-10,'#eef3f2');return;}
  ell(cx,cy,rx-4,ry-4,'#2f7590');ell(cx,cy+1,rx-5,ry-5,'#4796a8');ell(cx,cy+2,rx-7,ry-7,'#52a3b4');   /* jade water, deeper at the far edge */
  /* the lotus mosaic on the floor, seen through the water */
  for(const [a,b] of [[0,-5],[-7,-1],[7,-1],[-4,4],[4,4]])ell(cx+a,cy+2+b,3,2,'#6fa6e3');
  ell(cx,cy+2,3,2,'#a8e0da');R(cx-1,cy+1,2,1,'#f2d16b');
  for(let i=0;i<9;i++){const q=i*.7+t*.25,u=Math.round(cx+Math.cos(q)*(rx-10)*((i%3)/3+.4)),v=Math.round(cy+2+Math.sin(q*1.3)*(ry-10)*.6);R(u,v,3,1,'#a8e0da');}
  /* the spout: a little stone head on the far rim, water arcing in and rings where it lands */
  const sx=cx+12,sy=y0-6;R(sx-3,sy-3,7,5,'#9f9ca2');R(sx-2,sy-4,5,5,'#cfd6da');R(sx-1,sy-3,3,1,'#eef3f2');R(sx-2,sy-1,1,1,'#2a2430');R(sx+2,sy-1,1,1,'#2a2430');R(sx,sy+1,1,1,'#2f7590');
  for(let k=0;k<5;k++)R(sx,sy+2+k,1,1,k%2===(Math.floor(t*6)%2)?'#eef3f2':'#9fc4ef');
  const rr=Math.floor(t*3)%3;ell(sx,sy+9,2+rr,1,'#a8e0da');ell(sx,sy+9,1+rr,0,'#52a3b4');
  /* the jump step: one flat slab on the rim */
  R(BOARD.x0,BOARD.y-2,BOARD.x1-BOARD.x0,4,'#9f9ca2');R(BOARD.x0,BOARD.y-3,BOARD.x1-BOARD.x0,3,'#eef3f2');R(BOARD.x0,BOARD.y-3,BOARD.x1-BOARD.x0,1,'#ffffff');
}
function zhPool(P,t){
  const x=P.x0+28,y=P.y0+18;
  // The south bank tapers before the wall at the default pool position.
  const south=P.y1>=380;
  daTile(south?'zhJadeSouth':'zhJade',x-46,y-42,92,76,()=>{
    const row=i=>42+(south&&i>0?Math.round(i*.61):i);
    const r=rng(184),a=46,b=42;
    for(let i=-25;i<=25;i++){
      const n=Math.round(39*Math.sqrt(1-i*i/650)),l=a-n+Math.round(2*Math.cos(i*.32)),h=n*2+Math.round(2*Math.sin(i*.44));
      R(l-2,row(i),h+4,3,'#508137');R(l,row(i),h,1,mix('#20677a','#62cebf',(i+25)/50)); /*palette:off*/
      R(l,row(i),2,1,'#acdba2');R(l+h-2,row(i),2,1,'#b7e5b3'); /*palette:off*/
    }
    for(let i=0;i<60;i++){
      const v=Math.floor(r()*40)-20;
      R(a+Math.floor((r()-.5)*60*Math.sqrt(1-v*v/490))-2,row(v),2+i%6,1,i%3?'#7bcec6':'#348d9f'); /*palette:off*/
    }
    for(let i=-32;i<=32;i++){
      const v=b-27+Math.round(14*i*i/1024);
      R(a+i,v+6,1,7,'rgba(12,65,84,.34)');
      R(a+i,v-2,1,10,'#766e62');R(a+i,v-2,1,8,'#c7bdac'); /*palette:off*/
      R(a+i,v,1,5,i%6?'#ebdfcc':'#bcb09d'); /*palette:off*/
      R(a+i,v-2,1,2,'#fff9e3');R(a+i,v-10,1,3,'#9b8b73');R(a+i,v-10,1,2,'#fff8df'); /*palette:off*/
      if(i%8===0){
        R(a+i-2,v-12,5,12,'#8f8678');R(a+i-2,v-12,4,11,'#e1d6c1');R(a+i-2,v-12,2,11,'#fffcee'); /*palette:off*/
        R(a+i-2,v-13,5,2,'#fff8dc');R(a+i-1,v-15,3,2,'#ce9e4e');R(a+i-1,v-15,2,1,'#fff59c'); /*palette:off*/
      }
    }
    for(const [j,k,n] of [[-35,-10,8],[-39,-3,5],[-36,10,7],[-28,17,5],[-15,23,6],[-5,25,4],[12,24,7],[20,22,4],[31,17,7],[37,10,6],[36,-9,7],[31,-13,4]]){
      const u=a+j,v=row(k);
      ell(u,v+1,n,3,'#396b40');zhRock(u,v,n); /*palette:off*/
      if(n===7)for(let f=-3;f<4;f++)zhBranch(u+f,v-2,u+2*f,v-6-Math.floor(r()*8),1,f%2?'#478238':'#90bd43'); /*palette:off*/
    }
    for(const [j,k] of [[-24,-4],[-28,8],[21,-7],[19,15],[-13,17]]){
      const u=a+j,v=row(k);
      for(let d=-1;d<2;d++){
        ell(u+d*5,v+2+d,4,2,'#246f58');ell(u+d*5,v+1+d,4,2,d?'#6faa3b':'#9bc643'); /*palette:off*/
        R(u+d*5-2,v+d,3,1,'#c9e76e'); /*palette:off*/
      }
      R(u-1,v-5,3,6,'#eb7994'); /*palette:off*/
      for(const d of [-1,1]){R(u+d*3-1,v-3,3,2,'#fff2eb');R(u+d*2-1,v-2,3,2,'#fcafba');} /*palette:off*/
      R(u-1,v-4,2,2,'#fff9dc');R(u-1,v-2,3,1,'#ffc540'); /*palette:off*/
    }
  });
  for(let i=0;i<2;i++){
    const a=t*.65+i*Math.PI,u=x+Math.round(14*Math.sin(a)),v=y+Math.round(6*Math.cos(a)),d=Math.cos(a)>0?1:-1;
    for(let n=0;n<2;n++)R(u-d*(8+3*n)-1,v-1+n*2,3,1,'rgba(215,245,242,.5)');
    ell(u,v+1,5,2,'#2f7590');ell(u,v,5,2,'#fffdf7'); /*palette:off*/
    R(u-1,v-2,3,4,'#ff912a');R(u+3*d-1,v-1,3,2,'#e64b24');R(u+4*d,v,1,1,'#2a2430'); /*palette:off*/
    R(u-6*d-1,v-1+Math.round(Math.sin(t*5+i)),3,3,'#fffdf7'); /*palette:off*/
  }
}
/* Mochi's place in the Chinese Courtyard is a little panda (Sisi, 25 Dec 2026: "bitte panda statt Vogel", then
   "panda sieht hässlich aus"): a chubby side view with a big round head, ink outline, black ears, legs and shoulder band,
   oval eye patches with a shine, pink cheeks; walk frames w1/w2, z = asleep. Painted once per frame and side. */
const ZH_PANDA_PX={c:{"o": "#2a2430", "k": "#3b3540", "h": "#5c5866", "w": "#fffdf7", "s": "#cfd6da", "p": "#f4a7b9", "e": "#ffffff"},n:'................ooo......ooo...|...............ohkko....ohkko..|..............ohkkkooooookkkko.|..............okkoowwwwwwookko.|..............okowwwwwwwwwwoko.|...............owwwwwwwwwwwwo..|..............owwwwwwwwwwwwwwo.|.......oooooooowwwwwwwwwwwwwwo.|.....oowwwwwwkowwwkkwwwwkkwwwo.|...oowwwwwwwwowwwkkewwwwkekwwwo|..owwwwwwwwwwkowwkkkwwwwkkkwwo.|..okkkkwwwwwwkowwkkkwwwwkkkwwo.|.ohkkkkkwwwwwkowppwwwoowwwwppo.|.okkkkkkwwwwwkkowwwwwowwwwwwo..|.okkkkkkwwwwwkkkosssssssssso...|.okkkkkkwwwwwkkkkoossssssoo....|.okkkkkkssssskkkkksoooooo......|..okkkkkksssskkkkko............|..okkkkkksssskkkkko............|..okkkkkkooookkkkko............|..okkkkoo...okkkko.............|...oooo......oooo..............',w1:'................ooo......ooo...|...............ohkko....ohkko..|..............ohkkkooooookkkko.|..............okkoowwwwwwookko.|..............okowwwwwwwwwwoko.|...............owwwwwwwwwwwwo..|..............owwwwwwwwwwwwwwo.|.......oooooooowwwwwwwwwwwwwwo.|.....oowwwwwwkowwwkkwwwwkkwwwo.|...oowwwwwwwwowwwkkewwwwkekwwwo|..owwwwwwwwwwkowwkkkwwwwkkkwwo.|..okkkkwwwwwwkowwkkkwwwwkkkwwo.|.ohkkkkkwwwwwkowppwwwoowwwwppo.|.okkkkkkwwwwwkkowwwwwowwwwwwo..|.okkkkkkwwwwwkkkosssssssssso...|.okkkkkkwwwwwkkkkoossssssoo....|.okkkkkkssssskkkkksoooooo......|..okkkkkksssskkkkko............|..okkkkkksssskkkkko............|..okkkkkkooookkkkko............|...oooooo...okkkko.............|.............oooo..............',w2:'................ooo......ooo...|...............ohkko....ohkko..|..............ohkkkooooookkkko.|..............okkoowwwwwwookko.|..............okowwwwwwwwwwoko.|...............owwwwwwwwwwwwo..|..............owwwwwwwwwwwwwwo.|.......oooooooowwwwwwwwwwwwwwo.|.....oowwwwwwkowwwkkwwwwkkwwwo.|...oowwwwwwwwowwwkkewwwwkekwwwo|..owwwwwwwwwwkowwkkkwwwwkkkwwo.|..okkkkwwwwwwkowwkkkwwwwkkkwwo.|.ohkkkkkwwwwwkowppwwwoowwwwppo.|.okkkkkkwwwwwkkowwwwwowwwwwwo..|.okkkkkkwwwwwkkkosssssssssso...|.okkkkkkwwwwwkkkkoossssssoo....|.okkkkkkssssskkkkksoooooo......|..okkkkkksssskkkkko............|..okkkkkksssskkkkko............|..okkkkkkooookkkkko............|..okkkkoo....ooooo.............|...oooo........................',z:'................ooo......ooo...|...............ohkko....ohkko..|..............ohkkkooooookkkko.|..............okkoowwwwwwookko.|..............okowwwwwwwwwwoko.|...............owwwwwwwwwwwwo..|..............owwwwwwwwwwwwwwo.|.......oooooooowwwwwwwwwwwwwwo.|.....oowwwwwwkowwwwwwwwwwwwwwo.|...oowwwwwwwwowwwwwwwwwwwwwwwwo|..owwwwwwwwwwkowwooowwwwooowwo.|..okkkkwwwwwwkowwwwwwwwwwwwwwo.|.ohkkkkkwwwwwkowppwwwoowwwwppo.|.okkkkkkwwwwwkkowwwwwowwwwwwo..|.okkkkkkwwwwwkkkosssssssssso...|.okkkkkkwwwwwkkkkoossssssoo....|.okkkkkkssssskkkkksoooooo......|..okkkkkksssskkkkko............|..okkkkkksssskkkkko............|..okkkkkkooookkkkko............|..okkkkoo...okkkko.............|...oooo......oooo..............'};
const ZH_PANDA_CV={};
function zhPandaCv(k,flip){
  const key=k+(flip?'l':'');if(ZH_PANDA_CV[key])return ZH_PANDA_CV[key];
  const rows=ZH_PANDA_PX[k].split('|'),w=rows[0].length,c=document.createElement('canvas');c.width=w;c.height=rows.length;const x=c.getContext('2d');
  rows.forEach((r,v)=>{for(let u=0;u<w;u++){const ch=r[u];if(ch!=='.'){x.fillStyle=ZH_PANDA_PX.c[ch];x.fillRect(flip?w-1-u:u,v,1,1);}}});
  return ZH_PANDA_CV[key]=c;
}
function zhPanda(x,y,d,f,t,sleep,happy,mounted){
  const k=sleep?'z':f===1?'w1':f===2?'w2':'n',c=zhPandaCv(k,d<0),hop=happy?Math.round(2*Math.abs(Math.sin(t*9))):0;
  ell(x,y,12,2,'rgba(33,62,35,.26)');
  X.drawImage(c,d<0?x-c.width+15:x-15,y-c.height+1-hop);
}
function zhCrane(x,y,d,f,t,sleep,happy,mounted){
  const ink='#2a2430',w='#fffdf7',shade='#cfd6da',gold='#dfa868';
  const p=(a,b,h,l,c)=>R(x+(d>0?a:1-a-h),y+b,h,l,c);
  const fly=!sleep&&!mounted&&!happy&&f&&t%19<2.8;
  const lift=fly?Math.round(6*Math.sin(Math.PI*(t%19)/2.8)):0;
  ell(x,y,9,2,'rgba(33,62,35,.26)');y-=lift;
  if(fly){p(-13,-10,13,1,ink);p(-11,-8,11,1,ink);}
  else for(const s of [-1,1]){
    if(s===1&&!f&&!sleep&&!mounted){p(1,-10,1,5,ink);p(-2,-6,4,1,ink);continue;}
    const step=f?(f===1?s:-s):0,u=s*2+step,v=step>0?3:0;
    p(s*2,-11,1,7,ink);p(Math.min(u,s*2),-5,1+Math.abs(step)*2,1,ink);
    p(u,-5,1,5-v,ink);p(u-1,-1-v,4,1,ink);
  }
  const b=sleep?-10:-14;
  ell(x,y+b,9,5,shade);ell(x,y+b-1,8,4,w);
  p(-11,b-1,6,4,ink);p(-12,b+3,6,1,ink);p(-10,b+4,4,1,ink);
  if(sleep){
    ell(x-d*2,y+b-4,4,3,w);p(-4,b-6,4,1,'#d9483b');p(-4,b-4,2,1,ink);return;
  }
  const h=mounted?12:9,v=f===2?-25:-26;
  for(let i=0;i<12;i++){
    const a=Math.round(5+(h-5)*i/12+2*Math.sin(i*.48));
    p(a,-15-i,4,2,ink);p(a+2,-15-i,2,2,w);
  }
  ell(x+d*h,y+v,4,3,w);p(h-3,v-3,5,2,'#d9483b');p(h-2,v,4,2,ink);p(h+1,v,1,1,gold);
  p(h+3,v,6,2,gold);p(h+8,v,2,1,ink);
  if(happy||fly){
    for(let i=0;i<14;i++){
      const j=Math.round(i*(.6+.45*Math.sin(t*11)));
      p(-i,-17-j,2,5,i>10?ink:shade);p(-i,-18-j,2,4,i>10?ink:w);
    }
  }
}

/* Courtyard planting, paving and beds use garden coordinates. Only the textured soil
   and repeated paths are cached. Crops and selection follow the movable plot anchors. */
function zhStep(x,y,w,h,n){
  const tone=['#c5c6b6','#d2cdbd','#c3c4b8'][Math.abs(n)%3]; /*palette:off*/
  ell(x+1,y+2,w,h,'rgba(39,70,43,.19)');
  for(let i=-h;i<=h;i++){
    const l=w-Math.max(0,Math.abs(i)*2-h)+((i+n)&1),r=w-Math.max(0,Math.abs(i-1)*2-h);
    R(x-l,y+i+1,l+r,1,'#858b80');R(x-l,y+i,l+r,1,tone); /*palette:off*/
  }
  R(x-w+3,y-h,w,1,'#eef3f2');R(x+2,y+1,2,1,'#9f9ca2');
}
function zhPave(x,y,w,h){
  const horiz=w>h,len=Math.max(w,h),b=Math.min(w,h),r=rng(w*143+h);
  for(let a=0;a<len;){
    const l=Math.min(len-a,9+Math.floor(r()*5)),pad=Math.floor(r()*3),v=b-pad-1;
    if(!horiz&&len>=95){
      const offset=len>100?Math.round(Math.sin(a*.058)*4):Math.round(Math.sin(a*.067)*2);
      zhStep(x+Math.floor(w/2)+offset,y+a+Math.floor(l/2),6+pad,Math.max(2,Math.floor(l/2)-1),a);
      a+=l;continue;
    }
    const rect=(u,i,m,n,c)=>horiz?R(x+a+u,y+pad+i,m,n,c):R(x+pad+i,y+a+u,n,m,c);
    if(l<3)break;
    rect(0,1,l,v-2,'#777e6b');rect(1,0,l-2,v,'#949784'); /*palette:off*/
    rect(1,1,l-2,v-2,r()<.5?'#c6c3ad':'#d3cdb9');rect(2,0,l-4,1,'#e6e2cb'); /*palette:off*/
    rect(2,2,2,1,'#eef3f2');rect(l-3,v-4,1,2,'#9f9ca2');
    if(r()<.5)rect(0,0,2,2,'#5c9a3c');a+=l;
  }
}
function zhPeony(x,y,st,c){
  const h=[0,0,9,15,22][st]||22;
  for(let i=0;i<st-1;i++){
    const d=[0,-7,7][i],v=h-(i?7+i:0),a=x+d,b=y-v;
    for(let j=0;j<v;j++){
      const u=x+Math.round(d*j/v);
      R(u,y-j,2,2,c.LD);
      if(j%5===2){ell(u+(j%2?3:-3),y-j,3,1,c.L);R(u-2,y-j-1,2,1,c.LL);}
    }
    const r=i?4:6;
    ell(a,b,r,r-1,c.fl('#bd4560'));ell(a,b-2,r-1,r-2,c.fl('#f4a7b9'));
    for(const s of [-1,1]){ell(a+s*(r-2),b-1,2,2,c.fl('#f4a7b9'));R(a+s*(r-2)-1,b-3,2,1,c.fl('#fffdf7'));}
    R(a-2,b-2,5,3,c.fl('#e8506c'));R(a-1,b-2,3,1,c.fl('#f2d16b'));R(a-1,b+1,3,1,c.fl('#f4a7b9'));
  }
}
function zhBank(x,y,r){
  const rand=rng(x*73+y);
  ell(x,y+1,r,2,'rgba(35,63,38,.22)');
  for(let j=0;j<7;j++){
    const a=x+Math.round((rand()-.5)*r*1.7),v=y-Math.floor(rand()*4);
    ell(a,v,4,3,'#2f7a3a');ell(a-1,v-1,3,2,'#4f9e43');R(a-2,v-3,2,1,'#84bc52');
    if(j%2){R(a,v-5,1,4,'#1f5a2e');R(a-1,v-6,3,2,j===3?'#fffdf7':'#f4a7b9');R(a,v-7,1,2,'#fffdf7');}
  }
}
/* a bamboo clump (Sisi, 25 Dec 2026: "improve looks of the bamboo"): five to six clean stalks, light on the left, dark rings at
   every joint with a light lip above, slender pointed leaves in drooping sprays from the upper joints; painted once per size */
const ZH_GROVE_CV={};
function zhGroveCv(h){
  if(ZH_GROVE_CV[h])return ZH_GROVE_CV[h];
  const W=48,H=h+16,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),r=rng(h*17+3),bx=24,by=H-3;
  const P=(u,v,w,hh,col)=>{x.fillStyle=col;x.fillRect(u,v,w,hh);};
  const stalks=[[-9,.66,-2],[-1,1,0],[7,.84,2],[-4,.42,-1]],sprays=[];
  for(const [dx,f,lean] of stalks){
    const L=Math.round(h*f),seg=8;
    for(let k=0;k<L;k++){const u=bx+dx+Math.round(lean*(k/L)*(k/L)*3),v=by-k;
      P(u-1,v,5,1,'#1f5a2e');P(u,v,3,1,'#84bc52');P(u,v,1,1,'#b8e0a8');P(u+2,v,1,1,'#5c9a3c');
      if(k%seg===seg-1){P(u-1,v,5,1,'#1f5a2e');P(u,v-1,3,1,'#b8e0a8');}
      if(k>L*.5&&k%seg===seg-1)sprays.push([u+1,v,k%(2*seg)<seg?-1:1]);
    }
    P(bx+dx+lean*3,by-L-1,3,1,'#1f5a2e');sprays.push([bx+dx+lean*3+1,by-L,lean<0?-1:1]);
  }
  for(const [u,v,d] of sprays){   /* each spray: two or three long slim leaves hanging out to one side */
    const n=2+Math.floor(r()*2);
    for(let q=0;q<n;q++){const len=9+Math.floor(r()*3),drop=.25+q*.3;
      for(let i=1;i<=len;i++){const a=u+d*i,b=v-1+Math.round(i*drop-(i<4?(4-i)*.3:0));
        const w=i<3||i>len-3?1:2;P(a,b-1,1,1,'#1f5a2e');P(a,b,1,w,q?'#3c8a3a':'#4f9e43');if(w===2)P(a,b+1,1,1,'#2f7a3a');if(i%3===1&&i<len-2)P(a,b,1,1,'#7dc46c');}}
  }
  P(bx-15,by-4,3,4,'#1f5a2e');P(bx-14,by-4,1,3,'#84bc52');   /* a young shoot */
  P(bx+11,by-3,8,3,'#9f9ca2');P(bx+12,by-4,6,2,'#cfd6da');P(bx+13,by-4,2,1,'#eef3f2');   /* a stone at the foot */
  return ZH_GROVE_CV[h]=c;
}
function zhGrove(x,y,h){
  h=Math.max(20,Math.round(h));ell(x+1,y+1,13,3,'rgba(28,66,34,.25)');
  const c=zhGroveCv(h);X.drawImage(c,x-24,y-c.height+3);
}
function zhFarmBanks(){
  for(const [x,y,h] of [[6,488,49],[230,520,59],[8,579,39],[237,667,42],[4,748,32],[235,802,40],[6,893,46]])treeAdd(x,y,()=>zhGrove(x,y,h));
  treeAdd(35,550,()=>zhWillow(35,550));
  for(const [x,y] of [[55,560],[183,570],[72,593],[167,611],[182,659],[64,479],[197,482]])zhBank(x,y,9);
  zhStep(120,590,7,3,1);zhStep(118,597,7,3,2);
}
/* The koi pond (Sisi, 25 Dec 2026: "Koi Teich bitte bei Chinese courtyard garden", her pick of five): turquoise water,
   a thin sandy bank instead of the grey stones, few lotuses, so the koi are what you look at. */
const ZH_KOI_LOTUS=[[-56,8],[-46,14],[42,15]];
function zhKoiWater(cx,cy,rx,ry){
  const layer=(grow,dy,c)=>{const a=rx+grow,b=ry+grow*.62;
    for(let y=-ry-8;y<=ry+8;y++){let l=null,r=0;
      for(let x=-rx-8;x<=rx+8;x++){const v=y-dy,q=Math.atan2(v/ry,x/rx),k=1+.022*Math.sin(3*q+2.6)+.014*Math.sin(5*q+1);
        if((x*x)/(a*a)+(v*v)/(b*b)<=k*k){if(l===null)l=x;r=x;}}
      if(l!==null)R(cx+l,cy+y,r-l+1,1,c);}};
  layer(4,1,'#679a42');layer(3,0,'#b5976c');layer(2.4,-1,'#d9c4a3');
  layer(-2,1,'#52a3b4');layer(-5,3,'#6fbcc6');layer(-19,5,'#8accd0'); /*palette:off*/
}
/* koi from above, heading right: w body, o patch, f fins and tail */
const ZH_KOI=['f....ff......','ff.wwooowww..','.fwwooowwwow.','ff.wwwoowww..','f....ff......'];
const ZH_KOI_TURN=['..w..','.wow.','fwowf','.www.','..w..','.fff.'];   /* while it turns round */
/* centre, swing left/right and up/down, speed, start, body, patch, fins; every path stays in open water beside or below the jetty */
const ZH_KOI_SWIM=[[-35,-3,13,3,.17,0,'#f28c28','#fffdf7','#f7a54a'],[30,3,13,3,.14,2.2,'#fffdf7','#e8643a','#eef3f2'],[-9,12,22,3,.12,4.1,'#fffdf7','#f28c28','#eef3f2'],
  [37,-8,12,3,.19,5.2,'#e8643a','#fffdf7','#f28c28'],[12,15,15,2,.15,1.1,'#ffd23f','#fffdf7','#f2d16b']];
function zhKoiArt(rows,x,y,flip,w,o,f){rows.forEach((row,j)=>{const n=row.length;for(let i=0;i<n;i++){const ch=row[flip?n-1-i:i];
  if(ch!=='.')R(x-(n>>1)+i,y-2+j,1,1,ch==='w'?w:ch==='o'?o:f);}});}
function drawZhKoi(P,t){
  const at=(k,t)=>{const [x,y,ax,ay,v,s]=ZH_KOI_SWIM[k],q=t*v+s;return[P.x+x+Math.cos(q)*ax,P.y+y+Math.sin(q)*ay,-Math.sin(q)];};
  ZH_KOI_SWIM.forEach((K,k)=>{let [x,y,go]=at(k,t);
    if(k===0){const b=pondBite();if(b){go=Math.abs(x-fish.bx)<2?go:fish.bx-x;x+=(fish.bx-x)*b;y+=(fish.by+2-y)*b;}}
    x=Math.round(x);y=Math.round(y);const turn=Math.abs(go)<.16,art=turn?ZH_KOI_TURN:ZH_KOI;
    zhKoiArt(art,x+1,y+2,go<0,'#5fb0bd','#5fb0bd','#6fbcc6');zhKoiArt(art,x,y,go<0,K[6],K[7],K[8]);}); /*palette:off*/
}
window.__zhKoi=()=>{let off=0;for(const [x,y,ax,ay] of ZH_KOI_SWIM)for(let q=0;q<6.3;q+=.1)for(const d of [-6,6]){const u=POND.x+x+Math.cos(q)*ax+d,v=POND.y+y+Math.sin(q)*ay;if(!inPond(u,v,-3)||onDock(u,v-2))off++;}return{n:ZH_KOI_SWIM.length,off};};   /* tests */
function zhShore(cx,cy){
  for(const [u,v] of ZH_KOI_LOTUS)gsLotus(cx+u,cy+v,'#6fbcc6'); /*palette:off*/
  for(const d of [-1,1]){
    const x=cx+42*d,y=cy-21;   /* out beside the grill and the bucket, not on top of them (Sisi, 25 Dec 2026: "lamps overlap with other objects") */
    R(x-1,y-21,3,23,'#4a3830');R(x-4,y-22,9,2,'#6b4430');zhLantern(x+3*d,y-19);
  }
}
function zhReflections(P,t){
  for(const d of [-1,1])for(let i=0;i<7;i++){
    const x=P.x+d*21+Math.round(Math.sin(i+t*2)*2);
    R(x-2,P.y-19+i*2,5-i%3,1,i%2?'rgba(246,219,140,.46)':'rgba(244,168,108,.38)');
  }
}
function zhSoil(x,y,k,plots,t){
  daTile('zh-soil'+k,x-2,y-2,VBW+6,VBH+9,()=>{
    const r=rng(780+k),w=VBW,h=VBH;
    R(5,7,w,h,'rgba(35,56,31,.27)');
    R(2,2,w,h+2,'#452e28');R(3,3,w-2,h,'#885031');R(3,3,w-2,2,'#d99b59'); /*palette:off*/
    R(5,5,w-6,h-6,'#603923');R(6,7,w-8,h-9,'#895236'); /*palette:off*/
    for(let j=0;j<2;j++){
      const v=17+j*30;
      for(let u=7;u<w-3;u++){
        const a=v+Math.round(Math.sin(u*.22+j)*.65+r()*.75);
        R(u,a-7,1,14,'#975c38');R(u,a-7,1,1,'#b77949');R(u,a+6,1,2,'#713e2c'); /*palette:off*/
      }
    }
    for(let i=0;i<115;i++)R(7+Math.floor(r()*(w-11)),8+Math.floor(r()*(h-11)),1+i%2,1,i%3?'#713f2c':'#bd8050'); /*palette:off*/
    for(const a of [1,w-2])for(const b of [1,h-2]){
      R(a,b,5,6,'#4a3830');R(a,b,4,4,'#dfa868');R(a+1,b+1,2,2,'#8a5a36');
    }
    for(let a=12;a<w-6;a+=22){R(a,h-1,3,4,'#4a3830');R(a,h,2,2,'#c69f72');}
  });
  for(let j=0;j<6;j++){
    const i=k*6+j,[a,b]=VPLOTS[i];
    if(!plots[i]){
      ell(a,b+2,6,3,'#bb7b4e');ell(a,b+1,6,3,'#75422c');ell(a,b,4,2,'#60351f'); /*palette:off*/
      R(a-4,b-4,5,1,'#c69f72');R(a+4,b+4,3,1,'#6b4430');
    }
    if(vgSel.includes(i))vgSelMark(i,t);
  }
}
function zhSpring(x,y,t){
  ell(x+2,y+2,22,6,'rgba(24,56,35,.23)');
  for(const [w,h,c] of [[21,7,'#706753'],[20,6,'#c7b9a2'],[18,5,'#276d75'],[16,4,'#56b6b0']])ell(x,y-2,w,h,c); /*palette:off*/
  for(let i=-16;i<=16;i++){
    const v=y+Math.round(6*Math.sqrt(1-i*i/400))-3;
    R(x+i,v,1,2,i%7?'#fff1d8':'#ac9f8c'); /*palette:off*/
  }
  for(const [u,v,w,h] of [[7,-6,6,20],[-5,-6,6,14],[1,-6,5,10],[11,-4,5,8]]){
    for(let i=0;i<h;i++){
      const a=x+u+Math.floor((h-i)*.18),b=y+v-i,k=Math.min(w,2+h-i);
      R(a-k,b,k*2,1,'#42555b');R(a-k+1,b,k,1,'#859591'); /*palette:off*/
      R(a-k+1,b,Math.max(1,k-3-(i%7===1?2:0)),1,'#c4c6ae'); /*palette:off*/
      R(a+2,b,1,1,'#637778'); /*palette:off*/
    }
    R(x+u-3,y+v-h,6,2,'#50783c');R(x+u-3,y+v-h,4,1,'#b1ce59'); /*palette:off*/
  }
  zhRock(x-10,y-4,6);
  for(let j=0;j<14;j++){
    const u=x-3-Math.round(Math.sqrt(j)*.8);
    R(u,y-15+j,4,1,'#74cece');R(u,y-15+j,2,1,(j-Math.floor(t*10))%6?'#ccf6ef':'#ffffff'); /*palette:off*/
  }
  R(x-5,y-16,7,2,'#b6ead5');R(x-4,y-16,4,1,'#ffffff'); /*palette:off*/
  for(let j=0;j<3;j++)R(x-10+j*3,y-2+j%2,3+Math.round(Math.sin(t*5+j)),1,'#edffff'); /*palette:off*/
  zhBank(x+14,y+1,6);
  ell(x+5,y-1,4,1,'#4d8845');R(x+3,y-4,5,2,'#f8889d');R(x+4,y-5,3,2,'#ffe0de'); /*palette:off*/
}
function zhSlide(x,y){
  daTile('jadeSlide',x-36,y-63,76,76,()=>{
    const a=36,b=63;
    ell(a+18,b+2,17,3,'rgba(39,70,37,.23)');
    ell(a-15,b+6,16,2,'rgba(39,70,37,.23)');
    for(const i of [8,21]){
      const u=a+i;
      R(u,b-40,4,41,'#692b22');R(u+1,b-39,2,37,'#bc3922');R(u+1,b-37,1,32,'#f67840'); /*palette:off*/
      R(u-1,b-3,6,5,'#867863');R(u-1,b-3,5,3,'#ccbea8');R(u-1,b-3,6,1,'#fff2d6'); /*palette:off*/
      R(u,b-39,4,2,'#ffc450'); /*palette:off*/
    }
    for(let i=0;i<=30;i++){
      const u=a+23+Math.round(i*.28),v=b-29+i;
      for(const d of [0,6]){R(u+d,v,3,1,'#77432a');R(u+d,v,1,1,'#df9f54');} /*palette:off*/
      if(i%5===2){R(u+1,v,7,2,'#8e4a29');R(u+1,v,7,1,'#f4c679');} /*palette:off*/
    }
    R(a+7,b-30,20,3,'#772e23');R(a+7,b-30,20,1,'#ffb44c'); /*palette:off*/
    for(let i=14;i<21;i+=3)R(a+i,b-35,2,5,'#973423'); /*palette:off*/
    R(a+13,b-36,10,2,'#b13b24');R(a+13,b-36,10,1,'#ffd364'); /*palette:off*/
    R(a+6,b-44,22,5,'#682c23');R(a+7,b-43,20,3,'#186664'); /*palette:off*/
    for(let i=9;i<=25;i+=5)R(a+i,b-42,2,2,'#ffd56d'); /*palette:off*/
    zhRoof(a+16,b-44,17,8);zhLantern(a+30,b-41);
    R(a-7,b-9,3,13,'#78351e');R(a-7,b-9,1,12,'#d66831'); /*palette:off*/
    // Match the rider's curve, easing into a low, level landing lip.
    for(let i=-30;i<=14;i++){
      const s=clamp((11-i)/35,0,1),v=b+Math.round(chute(s)[1]-SL.y),u=a+i;
      const bevel=i===-30?2:i===-29?1:0;
      R(u,v-3+bevel,1,10-2*bevel,'#73291e'); /*palette:off*/
      R(u,v-2+bevel,1,7-2*bevel,'#d13920'); /*palette:off*/
      R(u,v-2+bevel,1,1,'#ffce65');R(u,v-1+bevel,1,2,'#fa7141'); /*palette:off*/
      R(u,v+3-bevel,1,1,'#ff9b37');R(u,v+4-bevel,1,1,'#a42515'); /*palette:off*/
    }
  });
}
