/* ================= world map: one drawn pixel map of the world, tap a place to go there =================
   Opened with the MAP button. Drawn in game pixels (240 x 150) and enlarged by a whole number, so it stays sharp.
   Places: your garden on the mainland, a jetty with a boat route to the Idea Island, and plots for places that are
   still being built (shown as a building site). Name signs are real buttons; hovering one makes an arrow bob above it. */
const WM_W=240,WM_H=150;
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="panel wmp" role="dialog" aria-label="Map"><div class="wmh"><h2>Map</h2><button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div>'+
  '<div class="wmbox" id="wmBox"><div class="wmstage" id="wmStage"><canvas id="wmCv" width="'+WM_W+'" height="'+WM_H+'"></canvas></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage'),wmBox=wmM.querySelector('#wmBox');
let wmBase=null,wmBaseWin=null,wmTimer=null,wmScale=2,wmT0=performance.now();
// x,y: where the name sign sits (above: its bottom edge instead, so a sign that is taller on a phone never covers the place); at: the drawn place a tap on the map goes to (when the sign sits beside it)
const WM_AX=88,WM_AY=2;   // how far the arcade moved from its old spot on the west coast (its art is still written for the old spot)
const WM_PLACES=[
  {k:'garden',n:'Garden',x:67,y:111,at:[77,86],go:()=>travelTo(lastOutdoor||'garden')}   /* back to the part of the garden you left (farm, meadow or home) */,
  {k:'island',n:'Idea Island',x:208,y:76,go:()=>goScene('island')},
  {k:'arcade',n:'Arcade',x:43+WM_AX,y:128+WM_AY,at:[43+WM_AX,108+WM_AY],go:()=>goScene('arcade')},   // in the south since 7 Dec 2026 (Sisi: spread the places evenly; it stood between forest and garden)
  {k:'burger',n:'Burgermeister',x:210,y:88,at:[210,63],go:()=>openBurgermeister()},
  {k:'forest',n:'Forest',x:30,y:62,at:[31,78],go:()=>goScene('forest')},   // the forest of firs on the west coast (Sisi, 4 Dec 2026)
  {k:'cafe',n:'Café Puck',x:134,y:52,above:57,at:[134,70],go:()=>goScene('cafe')},   // Ida's café below the lake (Sisi, 5 Dec 2026)
].filter(p=>!(SOLO&&p.k==='cafe')&&!(ISLE_OFF&&p.k==='island')&&!(BURGER_OFF&&p.k==='burger'));   // portal build: Ida talks through the AI server, which needs an account
// the river runs from the snow of the mountains into a little lake and on to the north coast
const WM_RIVER=[[[70,49],[82,53],[96,52],[110,55],[127,55]],[[148,53],[155,49],[164,41]]],WM_LAKE={x:138,y:54,rx:11,ry:5};
let wmShore=[];
// Café Ida on the map, one letter per map pixel (drawn by Bob), placed with its top left corner at 116,60
const WM_CAFE=['.....kkkkkkkkkkkkkkkkkkkkkkkkkkk...','.....kwwpppppppppppppppppppppwwk...','.....kwpppptttpptpptttptttppppwk...','.....kwpptptppptttpttppttpptppwk...','.....kwpppptttptptptppptttppppwk...','.....kwwpppppppppppppppppppppwwk...','....QQQQQQQQQQQQQQQQQQQQQQQQQQQQQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','.....rrrdcdrrrdcdrrrdcdrrrdcdrrr...','.....ddddddddddddddddddddddddddd...','.kkkkPLwfffffweeeeewfffffffffwLP...','.k...PLwfgghfweghgewfghgghggfwLP...','fUf..PLwfghgfwehggewfggghgggfwLP...','ffff.PLwlmlmlwegggewlmllmllmlwLP...','fff..PLwoooooweeeyewoooofoooowLP...','uuuu.PLwwwwwwweEEEewwTwuuuwTwwLP...','.....PLdddddddeeeeeddTTdTdTTddLP...','..vvvvvvvvvvvvvvvvvvvTvvTvvTvvvvvvv','..VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'];
const WM_CAFE_PAL={k:'#4a2e20',w:'#b98a5a',P:'#8a5a36',L:'#d4a878',p:'#f1d9b0',t:'#3a2430',Q:'#9a2f2a',r:'#e0483e',c:'#ffd9d0',d:'#7a5434',
  f:'#fffdf7',g:'#8fc8ec',h:'#e8f8ff',e:'#e9c9a0',E:'#cfa877',y:'#ffd84a',l:'#5fbf4f',m:'#b04ac0',o:'#f0a64a',T:'#4a2e20',u:'#7a4a2a',U:'#a8744a',v:'#e6dac0',V:'#cbbd9e'};
function closeWorldMap(){wmM.classList.remove('show');clearInterval(wmTimer);wmTimer=null;try{Sfx.paper(0);}catch(e){}}
wmM.querySelector('#wmClose').onclick=closeWorldMap;
wmM.addEventListener('click',e=>{if(e.target===wmM)closeWorldMap();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wmM.classList.contains('show'))closeWorldMap();});

// the land: a wobbly oval, not a perfect one
function wmLand(x,y,f){const dx=x-92,dy=y-80,a=Math.atan2(dy/58,dx/86),m=1+.07*Math.sin(3*a+.4)+.05*Math.sin(5*a+1.3)+.03*Math.sin(9*a+2)+.02*Math.sin(13*a);
  const u=dx/(86*f*m),v=dy/(58*f*m);return u*u+v*v<1;}
function wmIsle(x,y,f){if(ISLE_OFF)return false;const dx=x-210,dy=y-58,a=Math.atan2(dy/16,dx/23),m=1+.08*Math.sin(3*a+1)+.05*Math.sin(5*a);const u=dx/(23*f*m),v=dy/(16*f*m);return u*u+v*v<1;}
// distance from a point to the line between two points, and whether a spot is in or right next to the river or lake
function wmSegD(x,y,[x0,y0],[x1,y1]){const dx=x1-x0,dy=y1-y0,k=clamp(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-x0-dx*k,y-y0-dy*k);}
function wmNearWater(x,y,m){const L=WM_LAKE;if(((x-L.x)/(L.rx+m))**2+((y-L.y)/(L.ry+m))**2<1)return true;
  return WM_RIVER.some(p=>p.some((q,i)=>i<p.length-1&&wmSegD(x,y,q,p[i+1])<m));}
function wmBuild(){
  const c=document.createElement('canvas');c.width=WM_W;c.height=WM_H;const keep=X;X=c.getContext('2d');const r=rng(42),win=winterOn();wmBaseWin=win;
  try{
    // sea, beach, grass (remembered per pixel, so the foam can find the waterline later)
    const cls=new Uint8Array(WM_W*WM_H);
    for(let y=0;y<WM_H;y++)for(let x=0;x<WM_W;x++){
      const L=wmLand(x,y,1)||wmIsle(x,y,1),S=wmLand(x,y,1.07)||wmIsle(x,y,1.1),W=wmLand(x,y,1.16)||wmIsle(x,y,1.24);
      cls[y*WM_W+x]=L?3:S?2:W?1:0;
      if(L){const n=Math.sin(x*.27+y*.19)+Math.sin(x*.07-y*.21)*1.2+(r()-.5)*.7;R(x,y,1,1,n>1.15?'#8fd46a':n<-1.25?'#5aa847':'#72c052');}
      else if(S)R(x,y,1,1,(wmLand(x,y-2,1)||wmIsle(x,y-2,1))?'#4f9a44':'#efd79c');
      else if(W)R(x,y,1,1,'#6cc3dc');
      else R(x,y,1,1,((x*7+y*13)%97===0)?'#6fb4e2':'#4f9bd6');
    }
    wmShore=[];
    for(let y=1;y<WM_H-1;y++)for(let x=1;x<WM_W-1;x++){const i=y*WM_W+x;if(cls[i]===1&&(cls[i-1]===2||cls[i+1]===2||cls[i-WM_W]===2||cls[i+WM_W]===2))wmShore.push([x,y]);}
    // mountains in the north west, with snow
    const peak=(cx,by,h,w)=>{for(let y=by-h;y<=by;y++){const k=(y-(by-h))/h,hw=Math.round(w*k);for(let x=cx-hw;x<=cx+hw;x++){const snow=k<(win?.58:.32);R(x,y,1,1,snow?(x<cx?'#ffffff':'#dfe6ee'):(x<cx?'#9a9aa6':'#7d7d8a'));}}};
    peak(40,46,18,13);peak(58,44,24,16);peak(76,47,15,11);
    // the river: green banks first, then the lake, then the water on top, so river and lake run into each other
    const along=(pts,f)=>{for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
      for(let j=0;j<=n;j++)f(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),i);}};
    WM_RIVER.forEach((p,ri)=>along(p,(x,y,i)=>{const w=ri||i>1?3:2,h=w>>1;if(wmLand(x,y,.99))R(x-h-1,y-h-1,w+2,w+2,'#4f9a44');}));
    const L=WM_LAKE;ell(L.x,L.y,L.rx+1,L.ry+1,'#4f9a44');ell(L.x,L.y,L.rx,L.ry,'#6cc3dc');ell(L.x+1,L.y+1,L.rx-3,L.ry-2,'#4f9bd6');
    R(L.x-6,L.y-2,4,1,'#bfe6f6');R(L.x+2,L.y+2,3,1,'#86c4ea');
    WM_RIVER.forEach((p,ri)=>along(p,(x,y,i)=>{const w=ri||i>1?3:2,h=w>>1;R(x-h,y-h,w,w,'#5aa6e0');if((x*3+y)%11===0)R(x-h,y-h,1,1,'#a6dcf4');}));
    [[L.x-10,L.y+3],[L.x-8,L.y-4],[L.x+9,L.y+4],[L.x+6,L.y-5]].forEach(([x,y])=>{R(x,y-2,1,3,'#2f7a3a');R(x+1,y-1,1,2,'#3f9a44');});
    // forests along the coast and behind the garden (never in the water)
    const tree=(x,y)=>{disc(x,y+1,3,'#2f7a3a');disc(x-1,y,2,'#3f9a44');if(win){R(x-2,y-2,3,1,'#fffdf7');R(x+1,y-2,1,1,'#dfe6ee');R(x-3,y-1,1,1,'#fffdf7');}else R(x-1,y-2,2,1,'#7cd05e');};   /* December: snow on the crown's top edge */
    for(let i=0;i<70;i++){const a=r()*6.283,f=.78+r()*.14,x=Math.round(92+Math.cos(a)*86*f),y=Math.round(80+Math.sin(a)*58*f);
      if(y<50&&x<90)continue;if(x<51&&y>60&&y<120)continue;if(Math.abs(x-176)<14&&Math.abs(y-98)<10)continue;if(Math.abs(x-134)<14&&Math.abs(y-74)<10)continue;if(Math.abs(x-130)<16&&y>112)continue;if(Math.abs(x-43-WM_AX)<19&&y>90)continue;
      if(wmNearWater(x,y,5))continue;if(wmLand(x,y,.92))tree(x,y);}
    [[108,62],[114,66],[100,110],[154,69],[156,78],[160,108],[166,112]].forEach(([x,y])=>tree(x,y));
    // the forest on the west coast (Sisi, 7 Dec 2026: clear to see, calm, not messy): one fir drawn by hand, light from the
    // left, repeated in tidy staggered rows inside a soft oval, back rows first, on a plain dark floor
    const inWood=(x,y)=>x<50&&wmLand(x,y,.93)&&((x-31)/18)**2+((y-91)/25)**2<1;
    const FIR=['....l....','...lmd...','..lmmdd..','...eee...','..lmmdd..','.lmmmddd.','..eeeee..','.lmmmddd.','lmmmmdddd','..eeeee..','....t....'],
      OAK=['...lll...','.llmmmd..','.lmmmmdd.','lmmmmmddd','lmmmmdddd','.mmmddde.','..eeeee..','....t....','....t....'],
      FIRC={l:'#78c85e',m:'#2f7a3a',d:'#225f2e',e:'#1a4a26',t:'#6a4228'},OAKC={l:'#a6e070',m:'#5fb04a',d:'#3f9a44',e:'#2f7a3a',t:'#7a5434'};
    const sprite=(art,pal,x,y)=>{R(x-3,y+1,7,1,'#4f9a44');art.forEach((row,j)=>{for(let i=0;i<9;i++){let c=pal[row[i]];
      if(c&&win&&'lmd'.includes(row[i])&&!'lmd'.includes((art[j-1]||'')[i]||'.'))c=i<4?'#fffdf7':'#dfe6ee';   /* December: snow where the sky is above */
      if(c)R(x-4+i,y-art.length+1+j,1,1,c);}});};
    // a mixed wood (Sisi: not only conifers): firs and leafy trees in the same calm rows, picked by a fixed pattern
    for(let row=0,y=74;y<118;y+=7,row++)for(let k=0,x=16+(row%2)*4;x<48;x+=8,k++)if(inWood(x,y)&&inWood(x,y-8)&&!(x>37&&Math.abs(y-104)<5)){
      const oak=(row*2+k*3)%5<2;sprite(oak?OAK:FIR,oak?OAKC:FIRC,x,y);}
    // little flower meadows
    [[112,76],[150,108],[96,118],[166,86],[118,40],[44,60]].forEach(([cx,cy],k)=>{for(let i=0;i<7;i++){const x=cx+Math.round((r()-.5)*10),y=cy+Math.round((r()-.5)*6);
      if(!win&&wmLand(x,y,.94)&&!wmNearWater(x,y,3))R(x,y,1,1,['#ffd84a','#ff9ac0','#fffdf7'][(i+k)%3]);}});   /* no flowers in the snow */
    const path=(pts)=>along(pts,(x,y)=>{R(x-1,y-1,3,3,'#e8d29c');R(x-1,y+1,3,1,'#d9bd80');});
    path([[100,86],[124,90],[150,94],[174,98]]);path([[150,94],[151,108],[146,119]]);path([[66,101],[60,106],[50,104],[41,102]]);   // garden gate to the jetty, and a branch down to the arcade's square
    // the garden, like the real one: a hedge round a striped lawn, the cottage at the back, a gravel cross path with the
    // fountain in the middle, flower beds, a little pond with a jetty, a tree and the alpaca
    for(let y=70;y<99;y++)for(let x=54;x<101;x++)R(x,y,1,1,(x>>1)%2?'#97d670':'#89cb63');
    const hedge=(x,y,w,h)=>{R(x,y,w,h,'#2f7a3a');for(let i=0;i<w;i++)for(let j=0;j<h;j++)if((x+i+(y+j)*2)%3===0)R(x+i,y+j,1,1,'#3a8a40');R(x,y,w,1,'#4fa84a');};
    hedge(52,68,51,2);hedge(52,99,13,2);hedge(68,99,35,2);hedge(52,70,2,29);hedge(101,70,2,13);hedge(101,89,2,10);
    const gravel=(x,y,w,h)=>{R(x,y,w,h,'#ead7a4');for(let i=0;i<w;i++)if((x+i)%3===0)R(x+i,y+h-1,1,1,'#d9bd80');};
    gravel(65,82,3,19);gravel(66,84,37,3);
    ell(86,85,8,4,'#ead7a4');ell(86,85,5,3,'#aeb8c6');ell(86,85,4,2,'#5ab0e6');R(84,85,2,1,'#8fd0f4');R(86,82,1,3,'#e8f0f8');
    // the cottage
    R(58,73,16,9,'#f4e6c8');R(58,74,16,1,'#dcc8a0');R(58,81,16,1,'#d8c49c');
    for(let i=0;i<6;i++)R(56+i,73-i,20-2*i,1,i%2?'#c55a3c':'#b04a30');R(61,68,10,1,'#d8704c');
    R(65,76,3,6,'#7a5434');R(65,76,3,1,'#5e3f26');R(70,75,3,3,'#9fd0f0');R(70,78,3,1,'#b04a30');R(71,66,2,3,'#7a6a5a');
    if(win){R(61,68,10,1,'#fffdf7');R(60,69,9,1,'#fffdf7');R(69,69,3,1,'#dfe6ee');R(71,66,2,1,'#fffdf7');}   /* December: snow on the cottage roof and chimney */
    // flower beds: rows of flowers on dark soil
    const bed=(x,y,w,s)=>{R(x,y,w,3,'#3f9a44');R(x,y+2,w,1,'#6a4a2e');if(win){R(x,y,w,1,'#fffdf7');R(x+w-2,y,2,1,'#dfe6ee');return;}for(let i=0;i<w;i++)R(x+i,y+(i%2),1,1,(i+s)%2?'#3f9a44':['#e8506c','#ffd84a','#c98aff','#ff9a4a','#fffdf7'][((i>>1)+s)%5]);};
    bed(56,89,8,0);bed(56,94,8,2);bed(70,89,9,1);bed(70,94,9,3);
    // the pond with its jetty
    ell(92,94,6,3,'#6cc3dc');ell(93,95,4,2,'#4f9bd6');R(88,94,2,1,'#3f9a44');if(!win)R(97,93,1,1,'#ff9ac0');R(92,88,2,4,'#b98a5a');R(92,89,2,1,'#93673f');
    // a tree in the corner and the alpaca on the lawn
    disc(96,74,3,'#2f7a3a');disc(95,73,2,'#3f9a44');if(win){R(94,71,3,1,'#fffdf7');R(97,71,1,1,'#dfe6ee');R(93,72,1,1,'#fffdf7');}else R(94,71,2,1,'#7cd05e');R(96,78,1,1,'#7a5434');
    R(76,75,6,2,'#f6efe2');R(77,74,4,1,'#f6efe2');R(77,74,3,2,'#e8506c');R(80,71,2,4,'#f6efe2');R(80,70,3,2,'#f6efe2');R(80,69,1,1,'#f6efe2');R(82,71,1,1,'#2a2430');
    R(76,77,1,2,'#cfc3ae');R(78,77,1,2,'#cfc3ae');R(80,77,1,2,'#cfc3ae');R(81,77,1,2,'#cfc3ae');R(76,77,6,1,'#dcd2c0');
    // the jetty and a little boat
    R(172,97,12,3,'#b98a5a');for(let x=173;x<184;x+=3)R(x,97,1,3,'#93673f');R(183,96,1,6,'#7a5434');
    // Café Ida: a little shopfront (Sisi, 6 Dec 2026): a sign saying CAFE, a striped awning, a window with flower boxes,
    // the door, a big window, a table with a cup outside on the pavement and a cup hanging from the corner
    path([[132,91],[132,80]]);
    WM_CAFE.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=WM_CAFE_PAL[win&&r[x]==='m'?'l':r[x]];   /* December: green window boxes, no flowers */if(c)R(116+x,60+y,1,1,c);}});
    if(win){R(121,59,27,1,'#fffdf7');R(142,59,6,1,'#dfe6ee');R(123,58,7,1,'#fffdf7');R(135,58,4,1,'#fffdf7');}   /* snow on the café's flat roof, in uneven mounds */
    // (the cinema's building site is off the map for now: Sisi, 7 Dec 2026)
    // the arcade: a dark little hall on a paved square, a sign on the roof, two lamps (its lights are drawn in wmFrame)
    X.save();X.translate(WM_AX,WM_AY);
    R(28,117,30,3,'#cdc3da');R(28,119,30,1,'#a99dbd');for(let x=30;x<58;x+=4)R(x,118,1,1,'#b9aecb');
    R(31,103,24,14,'#2a2148');R(51,103,4,14,'#211a3a');R(30,102,26,1,'#1a1530');R(31,116,24,1,'#1a1530');
    R(36,95,13,7,'#1a1530');R(37,96,11,5,'#241238');R(38,102,1,1,'#3a2f38');R(46,102,1,1,'#3a2f38');
    R(33,108,4,3,'#120f24');R(49,108,4,3,'#120f24');R(40,109,6,7,'#120f24');
    R(29,112,1,5,'#3a2f38');R(56,112,1,5,'#3a2f38');
    if(win){R(30,101,6,1,'#fffdf7');R(49,101,5,1,'#fffdf7');R(54,101,2,1,'#dfe6ee');}   /* snow on the arcade's roof either side of the sign */
    X.restore();
    // a compass in the sea
    const cx=226,cy=136;R(cx,cy-6,1,13,'#fffdf7');R(cx-6,cy,13,1,'#fffdf7');R(cx-1,cy-1,3,3,'#e8506c');R(cx,cy-8,1,1,'#fffdf7');
  }finally{X=keep;}
  return c;}
// a soft glow in pixel steps, added on top of the picture
function wmGlow(x,y,r,col,a){if(a<=.01)return;X.globalCompositeOperation='lighter';X.fillStyle=col;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=Math.hypot(dx,dy)/r;if(d>=1)continue;X.globalAlpha=a*Math.ceil((1-d)*(1-d)*4)/4;X.fillRect(x+dx,y+dy,1,1);}
  X.globalAlpha=1;X.globalCompositeOperation='source-over';}
function wmCloud(x,y,c,sh){R(x+5,y-3,3,1,c);R(x+3,y-2,7,1,c);R(x+2,y-1,11,1,c);R(x,y,16,3,c);R(x+1,y+3,14,1,sh);}
// the arcade's sign: A R C in 3x5 neon letters, with bulbs chasing round its frame
const WM_ARC=[['.#.','#.#','###','#.#','#.#'],['##.','#.#','##.','#.#','#.#'],['.##','#..','#..','#..','.##']];
const WM_BULBS=(()=>{const b=[];for(let x=36;x<=48;x++)b.push([x,95]);for(let y=96;y<=101;y++)b.push([48,y]);for(let x=47;x>=36;x--)b.push([x,101]);for(let y=100;y>=96;y--)b.push([36,y]);return b;})();
const WM_FLIES=[[44,80],[108,72],[96,110],[150,82],[162,104],[118,80],[40,64],[30,96],[146,64],[84,62]];
function wmFrame(){
  if(!wmBase||wmBaseWin!==winterOn())wmBase=wmBuild();
  const t=(performance.now()-wmT0)/1000,keep=X;X=wmX;
  let n=0;try{n=skyState().night;}catch(e){}
  try{
    X.imageSmoothingEnabled=false;X.drawImage(wmBase,0,0);
    // foam comes and goes along the waterline
    for(let i=0;i<wmShore.length;i++)if(Math.sin(t*1.6+i*.61+Math.sin(i*.13)*3)>.8){const [x,y]=wmShore[i];R(x,y,1,1,'#d4eef8');}
    // waves drifting by
    for(let i=0;i<26;i++){const x=Math.round((i*37+t*4)%(WM_W+20))-10,y=(i*53)%WM_H;if(!wmLand(x,y,1.2)&&!wmIsle(x,y,1.3)&&!wmLand(x+3,y,1.2))R(x,y,3,1,'#86c4ea');}
    // the garden fountain splashes, the lake glints now and then
    {const f=Math.floor(t*4)%2;R(86,81,1,1,'#e8f8ff');R(85-f,82+f,1,1,'#bfe6f6');R(87+f,82+f,1,1,'#bfe6f6');}
    if(Math.floor(t*1.5)%3===0)R(WM_LAKE.x+2,WM_LAKE.y-1,2,1,'#e8f8ff');
    // the boat route, dashes walking towards the island
    if(!ISLE_OFF)for(let k=0;k<1;k+=.07){const p=(k+t*.08)%1,x=Math.round(186+(201-186)*p),y=Math.round(97+(70-97)*p-Math.sin(p*Math.PI)*6);if(Math.floor(p*14)%2===0)R(x,y,1,1,'#fffdf7');}
    /* The burger kiosk on its own little pier east of the town. */
    if(!BURGER_OFF){
    for(let i=0;i<5;i++)R(186+i*3,90-i*3,2,1,'#fffdf7');
    ell(210,69,24,9,'#4796a8');ell(210,68,23,9,'#f2d16b');ell(210,67,22,8,'#84bc52');
    R(191,71,22,3,'#8a5a36');for(let j=0;j<20;j+=3)R(191+j,71,2,2,'#dfa868');
    for(const x of [190,227]){R(x,60,2,8,'#6b4430');disc(x+1,60,4,'#1f5a2e');disc(x,58,3,'#4f9e43');}
    R(195,50,30,21,'#10241a');R(196,51,28,19,'#1f5a2e');
    R(193,49,34,2,'#10241a');R(196,47,28,2,'#1f5a2e');R(201,45,18,2,'#10241a');
    if(winterOn()){R(201,44,18,1,'#fffdf7');R(214,44,5,1,'#dfe6ee');R(196,46,5,1,'#fffdf7');R(219,46,5,1,'#dfe6ee');R(193,48,3,1,'#fffdf7');R(224,48,3,1,'#dfe6ee');for(const x of [190,227])R(x-1,55,3,1,'#fffdf7');}   /* December: snow on the kiosk's roof tiers and its two trees */
    R(197,57,26,10,'#2a2430');R(196,66,28,1,'#f6ead2');
    R(202,48,16,10,'#10241a');R(205,46,10,1,'#2a2430');R(204,47,12,2,'#f2a03a');R(203,49,14,2,'#f2d16b');
    R(202,51,16,1,'#4f9e43');R(203,52,14,2,'#6b4430');R(204,54,12,2,'#f2a03a');}
    // the boat at the jetty bobs
    const b=Math.round(Math.sin(t*2.2));R(185,100+b,7,2,'#7a4a2a');R(186,102+b,5,1,'#5a3420');R(188,94+b,1,6,'#5a3420');R(189,95+b,3,4,'#fffdf7');
    // the lighthouse and the island's palm
    if(!ISLE_OFF){R(216,44,4,11,'#fffdf7');R(216,47,4,2,'#e8506c');R(216,51,4,2,'#e8506c');R(215,42,6,2,'#3a2f38');R(217,40,2,2,'#e8506c');
    R(203,56,1,6,'#8a5a36');R(200,54,7,2,'#3f9a44');R(202,53,3,1,'#5fbf4f');}
    // smoke from the cottage chimney
    for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);X.globalAlpha=.7*(1-k);R(Math.round(72+k*4),Math.round(64-k*10),2,2,'#f2f2f6');}X.globalAlpha=1;
    // gulls over the sea by day
    if(n<.5)for(let i=0;i<2;i++){const x=Math.round((t*7+i*140)%(WM_W+30))-15,y=Math.round(12+i*120+Math.sin(t*.9+i*2)*3),u=Math.floor(t*3+i)%2?-1:1;
      R(x-2,y+u,1,1,'#fffdf7');R(x-1,y,3,1,'#fffdf7');R(x+2,y+u,1,1,'#fffdf7');}
    // two clouds drift over, their shadows on the ground below
    [[0,24,1],[170,124,.75]].forEach(([o,cy,s])=>{const x=Math.round((t*1.6*s+o)%(WM_W+60))-30;
      X.globalAlpha=.13;wmCloud(x+5,cy+9,'#1a2a40','#1a2a40');X.globalAlpha=.94;wmCloud(x,cy,'#fffdf7','#dfe6ee');X.globalAlpha=1;});
    // night falls over the map as it does in the garden
    if(n>.02){X.globalAlpha=.55*n;R(0,0,WM_W,WM_H,'#0e1330');X.globalAlpha=1;}
    // the lights, drawn after the dark so they stay bright
    if(!BURGER_OFF){for(const x of [197,200,218,221])R(x,52,2,4,'#ffd23f');   /* the burger kiosk lit */
    R(198,58,24,1,'#f2d16b');R(200,63,2,3,'#d9483b');R(203,62,2,4,'#ffd23f');
    R(210,61,4,3,'#f7d3b5');R(210,60,4,1,'#fffdf7');R(209,64,6,2,'#fffdf7');
    R(218,64,4,2,'#f2a03a');R(217,62+Math.round(Math.sin(3*t)),1,1,'#fffdf7');}
    const k=Math.floor(t*6),blink=Math.floor(t*1.5)%2===0;
    X.save();X.translate(WM_AX,WM_AY);
    WM_BULBS.forEach(([x,y],i)=>R(x,y,1,1,(i+k)%3?'#5a3a48':'#ffd84a'));
    WM_ARC.forEach((g,li)=>{if(Math.floor(t*4)%29===li*9+4)return;g.forEach((row,y)=>{for(let x=0;x<3;x++)if(row[x]==='#')R(37+li*4+x,96+y,1,1,'#ff4fa8');});});
    R(31,103,24,1,'#ff4fa8');R(39,108,8,1,'#ff4fa8');R(41,110,4,1,'#4fd8ff');
    const cw=['#4fd8ff','#9b6bff','#ff4fa8','#ffd84a'];R(33,108,4,3,cw[(k>>3)%4]);R(49,108,4,3,cw[((k>>3)+2)%4]);X.restore();
    R(29+WM_AX,111+WM_AY,1,1,'#ffd84a');R(56+WM_AX,111+WM_AY,1,1,'#ffd84a');   /* the arcade's two lamps (they stayed at its old spot as stray yellow specks until 19 Dec 2026) */
    if(blink&&!ISLE_OFF){R(217,42,2,1,'#ffe08a');R(221,42,4,1,'#fff3b0');R(211,42,4,1,'#fff3b0');}
    if(n>.02){X.globalAlpha=n;R(70,75,3,3,'#ffd27a');R(189,93+b,1,1,'#ffd84a');X.globalAlpha=1;
      wmGlow(71,76,5,'#ffb347',.3*n);wmGlow(42+WM_AX,98+WM_AY,10,'#ff4fa8',.28*n);wmGlow(43+WM_AX,111+WM_AY,6,'#4fd8ff',.22*n);wmGlow(29+WM_AX,111+WM_AY,4,'#ffd84a',.3*n);wmGlow(56+WM_AX,111+WM_AY,4,'#ffd84a',.3*n);
      if(!ISLE_OFF)wmGlow(218,42,blink?9:6,'#fff3b0',.32*n);
      X.globalAlpha=n;R(125,72,3,2,'#ffd27a');R(131,72,3,3,'#ffd27a');R(137,72,7,2,'#ffd27a');X.globalAlpha=1;wmGlow(134,73,9,'#ffb347',.26*n);   // Café Ida lit upwmGlow(189,93+b,3,'#ffd84a',.3*n);
      // fireflies over the meadows
      if(!winterOn())WM_FLIES.forEach(([fx,fy],i)=>{if(Math.sin(t*1.3+i*2.1)<.2)return;const x=Math.round(fx+Math.sin(t*.5+i)*3),y=Math.round(fy+Math.cos(t*.4+i*1.7)*2);X.globalAlpha=n;R(x,y,1,1,'#eaff8a');X.globalAlpha=1;});}
  }finally{X=keep;}
}
function wmLayout(){
  const dpr=devicePixelRatio||1,bw=Math.max(200,wmBox.clientWidth),bh=Math.max(140,innerHeight*.7);
  // the biggest whole-number enlargement that fits the box (in screen pixels), so every map pixel is the same size
  const k=Math.max(1,Math.floor(Math.min(bw*dpr/WM_W,bh*dpr/WM_H)));wmScale=k/dpr;
  wmStage.style.width=(WM_W*wmScale)+'px';wmStage.style.height=(WM_H*wmScale)+'px';
  wmCv.style.width=(WM_W*wmScale)+'px';wmCv.style.height=(WM_H*wmScale)+'px';
  wmStage.querySelectorAll('.wml').forEach(el=>{const p=WM_PLACES.find(q=>q.k===el.dataset.k);if(!p)return;
    const w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.round(p.k==='burger'?Math.min(p.x*wmScale-w/2, WM_W*wmScale-w-4):p.x*wmScale-w/2)+'px';el.style.top=Math.round(p.above!==undefined?p.above*wmScale-h:p.y*wmScale-h/2)+'px';});}
function wmPeople(k){try{if(k==='garden')return peopleAt(keyOf(visiting?visiting.id:myId)).length;if(k==='island')return peopleAt('isle').length;if(k==='arcade')return peopleAt('arc').length;if(k==='cafe')return livePeers().filter(p=>p.scene==='house'&&p.hr===5).length;}catch(e){}return 0;}
function wmRender(){
  wmStage.querySelectorAll('.wml').forEach(n=>n.remove());
  const here=scene==='island'?'island':scene==='house'&&hroom===2?'arcade':scene==='house'&&hroom===4?'forest':scene==='house'&&hroom===5?'cafe':scene==='garden'||scene==='house'?'garden':'';
  WM_PLACES.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='wml'+(p.soon?' soon':'')+(here===p.k?' here':'');b.dataset.k=p.k;
    const n=document.createElement('span');n.className='wn';n.textContent=p.n;b.appendChild(n);
    if(p.soon){const s=document.createElement('span');s.className='ws';s.textContent='soon';b.appendChild(s);b.setAttribute('aria-disabled','true');}
    else{const c=wmPeople(p.k);if(c>0){const o=document.createElement('span');o.className='wo';o.textContent=c;o.title=c+' here now';b.appendChild(o);}}
    if(here===p.k){const y=document.createElement('span');y.className='wy';y.textContent='you';b.appendChild(y);}
    b.onclick=()=>{if(p.soon){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');try{Sfx.err();}catch(e){}return;}closeWorldMap();if(here!==p.k||scene==='house')p.go();};
    wmStage.appendChild(b);});
  wmLayout();}
// tapping the drawn map near a place counts too
wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale,y=(e.clientY-r.top)/wmScale;
  const p=WM_PLACES.filter(q=>!q.soon).map(q=>{const [ax,ay]=q.at||[q.x,q.y];return {q,d:Math.hypot(ax-x,ay-y)};}).sort((a,b)=>a.d-b.d)[0];
  if(p&&p.d<26){closeWorldMap();p.q.go();}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
  try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show'))wmLayout();});
