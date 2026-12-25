/* ================= world map: an unfolded paper map of the world, tap a place to go there =================
   Opened with the MAP button. The map itself is the window (Sisi, 25 Dec 2026: "a real map and not a beige rectangle"): a folded
   sheet with a printed frame, creases, a title ribbon, a compass rose with its lines over the sea, a ship and a whale; a red pin says where you are.
   Drawn in game pixels and enlarged by a whole number, so it stays sharp. The world is 200 x 166 (WM_W, WM_H); the sheet (WP) adds as much
   sea round it as the screen has room for. Your garden in the middle, a path to each place round it: forest west, café east,
   arcade south, mountains north. Every name sits under its place and is a real button; hovering one makes an arrow bob above it. */
const WM_W=200,WM_H=166;   /* the land's own picture */
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="wmp" role="dialog" aria-label="Map"><div class="wmstage" id="wmStage"><canvas id="wmCv"></canvas><div class="wmh"><h2>Map</h2>'+
  '<button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage');
// the sheet in map pixels: its size and how much sea lies left of and above the world; folds: the panels it was folded into
const WP={w:0,h:0,l:0,t:0,folds:4},WM_ZIG=7;   /* how far a fold stands up */
let wmMask=null,wmPaper=null;
let wmBase=null,wmBaseWin=null,wmTimer=null,wmScale=2,wmT0=performance.now();
// how far each drawing is moved from the spot its art is written for: move a place here and its lights, paths' ends aside, come along
const WM_OFF={garden:[23,-14],forest:[18,-20],cafe:[132,53],arcade:[70,10],peaks:[33,-3]};
function wmAt(k,fn){const o=WM_OFF[k];X.save();X.translate(o[0],o[1]);fn();X.restore();}
// pin: where the red pin's tip stands while you are there. x: the middle of the name sign, y: its top edge, just under the place (so a sign that is taller on a phone never covers it); at: the drawn place a tap on the map goes to
const WM_PLACES=[
  {k:'garden',n:'Garden',x:100,y:90,at:[100,70],pin:[119,68],go:()=>travelTo(lastOutdoor||'garden')}   /* back to the part of the garden you left (farm, meadow or home) */,
  {k:'island',n:'Idea Island',x:208,y:76,go:()=>goScene('island')},
  {k:'arcade',n:'Arcade',x:113,y:132,at:[113,118],pin:[113,104],go:()=>goScene('arcade')},
  {k:'burger',n:'Burgermeister',x:210,y:88,at:[210,63],go:()=>openBurgermeister()},
  {k:'forest',n:'Forest',x:49,y:94,at:[49,71],pin:[49,56],go:()=>goScene('forest')},   // the forest of firs on the west coast (Sisi, 4 Dec 2026)
  {k:'cafe',n:'Café Puck',x:149,y:77,at:[149,63],pin:[149,52],go:()=>goScene('cafe')},   // Ida's café below the lake (Sisi, 5 Dec 2026)
  /* the two islands are out; before one comes back it needs a new spot on the narrower map */
].filter(p=>!(SOLO&&p.k==='cafe')&&!(ISLE_OFF&&p.k==='island')&&!(BURGER_OFF&&p.k==='burger'));   // portal build: Ida talks through the AI server, which needs an account
// the river runs from the snow of the mountains into a little lake and on to the north coast
const WM_RIVER=[[[104,43],[112,46],[122,44],[134,42]],[[150,40],[158,36],[170,30]]],WM_LAKE={x:142,y:41,rx:11,ry:5};
const WM_JETTY={x:173,y:70};   /* the boat lies at its end */
let wmShore=[];
// Café Ida on the map, one letter per map pixel (drawn by Bob), its top left corner at WM_OFF.cafe
const WM_CAFE=['.....kkkkkkkkkkkkkkkkkkkkkkkkkkk...','.....kwwpppppppppppppppppppppwwk...','.....kwpppptttpptpptttptttppppwk...','.....kwpptptppptttpttppttpptppwk...','.....kwpppptttptptptppptttppppwk...','.....kwwpppppppppppppppppppppwwk...','....QQQQQQQQQQQQQQQQQQQQQQQQQQQQQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','.....rrrdcdrrrdcdrrrdcdrrrdcdrrr...','.....ddddddddddddddddddddddddddd...','.kkkkPLwfffffweeeeewfffffffffwLP...','.k...PLwfgghfweghgewfghgghggfwLP...','fUf..PLwfghgfwehggewfggghgggfwLP...','ffff.PLwlmlmlwegggewlmllmllmlwLP...','fff..PLwoooooweeeyewoooofoooowLP...','uuuu.PLwwwwwwweEEEewwTwuuuwTwwLP...','.....PLdddddddeeeeeddTTdTdTTddLP...','..vvvvvvvvvvvvvvvvvvvTvvTvvTvvvvvvv','..VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'];
const WM_CAFE_PAL={k:'#4a2e20',w:'#b98a5a',P:'#8a5a36',L:'#d4a878',p:'#f1d9b0',t:'#3a2430',Q:'#9a2f2a',r:'#e0483e',c:'#ffd9d0',d:'#7a5434',
  f:'#fffdf7',g:'#8fc8ec',h:'#e8f8ff',e:'#e9c9a0',E:'#cfa877',y:'#ffd84a',l:'#5fbf4f',m:'#b04ac0',o:'#f0a64a',T:'#4a2e20',u:'#7a4a2a',U:'#a8744a',v:'#e6dac0',V:'#cbbd9e'};
function closeWorldMap(){wmM.classList.remove('show');clearInterval(wmTimer);wmTimer=null;try{Sfx.paper(0);}catch(e){}}
wmM.querySelector('#wmClose').onclick=closeWorldMap;
wmM.addEventListener('click',e=>{if(e.target===wmM)closeWorldMap();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wmM.classList.contains('show'))closeWorldMap();});

// the land: a wobbly oval, not a perfect one
function wmLand(x,y,f){const dx=x-97,dy=y-84,a=Math.atan2(dy/65,dx/82),m=1+.07*Math.sin(3*a+.4)+.05*Math.sin(5*a+1.3)+.03*Math.sin(9*a+2)+.02*Math.sin(13*a);
  const u=dx/(82*f*m),v=dy/(65*f*m);return u*u+v*v<1;}
function wmIsle(x,y,f){if(ISLE_OFF)return false;const dx=x-210,dy=y-58,a=Math.atan2(dy/16,dx/23),m=1+.08*Math.sin(3*a+1)+.05*Math.sin(5*a);const u=dx/(23*f*m),v=dy/(16*f*m);return u*u+v*v<1;}
// distance from a point to the line between two points, and whether a spot is in or right next to the river or lake
function wmSegD(x,y,[x0,y0],[x1,y1]){const dx=x1-x0,dy=y1-y0,k=clamp(((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-x0-dx*k,y-y0-dy*k);}
function wmNearWater(x,y,m){const L=WM_LAKE;if(((x-L.x)/(L.rx+m))**2+((y-L.y)/(L.ry+m))**2<1)return true;
  return WM_RIVER.some(p=>p.some((q,i)=>i<p.length-1&&wmSegD(x,y,q,p[i+1])<m));}
function wmBuild(){
  const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;const keep=X;X=c.getContext('2d');X.translate(WP.l,WP.t);const r=rng(42),win=winterOn();wmBaseWin=win;
  try{
    // sea, beach, grass (remembered per pixel, so the foam can find the waterline later)
    const x0=-WP.l,y0=-WP.t,x1=x0+WP.w,y1=y0+WP.h,cls=new Uint8Array(WP.w*WP.h),at=(x,y)=>cls[(y-y0)*WP.w+x-x0];
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const L=wmLand(x,y,1)||wmIsle(x,y,1),S=wmLand(x,y,1.07)||wmIsle(x,y,1.1),W=wmLand(x,y,1.16)||wmIsle(x,y,1.24);
      cls[(y-y0)*WP.w+x-x0]=L?3:S?2:W?1:0;
      if(L){const n=Math.sin(x*.27+y*.19)+Math.sin(x*.07-y*.21)*1.2+(r()-.5)*.7;R(x,y,1,1,n>1.15?'#8fd46a':n<-1.25?'#5aa847':'#72c052');}
      else if(S)R(x,y,1,1,(wmLand(x,y-2,1)||wmIsle(x,y-2,1))?'#4f9a44':'#efd79c');
      else if(W)R(x,y,1,1,'#6cc3dc');
      else R(x,y,1,1,wmLand(x,y,1.235)&&!wmLand(x,y,1.22)?'#6fa6e3':'#4f9bd6');   /* one depth line round the coast, like on a printed map */
    }
    // the compass rose's lines run over the open sea
    const [cx,cy]=wmRose();
    for(let i=0;i<16;i++){const a=i*Math.PI/8,dx=Math.cos(a),dy=Math.sin(a);for(let d=19;d<420;d++){const x=Math.round(cx+dx*d),y=Math.round(cy+dy*d);
      if(x>=x0&&x<x1&&y>=y0&&y<y1&&!at(x,y)&&(i%2===0||d%4<2))R(x,y,1,1,'#6fa6e3');}}
    wmShore=[];
    for(let y=y0+1;y<y1-1;y++)for(let x=x0+1;x<x1-1;x++){if(at(x,y)===1&&(at(x-1,y)===2||at(x+1,y)===2||at(x,y-1)===2||at(x,y+1)===2))wmShore.push([x,y]);
      if(at(x,y)===2&&(at(x-1,y)===1||at(x+1,y)===1||at(x,y-1)===1||at(x,y+1)===1))R(x,y,1,1,'#a06c48');}   /* the coast is inked */
    // mountains in the north, with snow
    const peak=(cx,by,h,w)=>{for(let y=by-h;y<=by;y++){const k=(y-(by-h))/h,hw=Math.round(w*k);for(let x=cx-hw;x<=cx+hw;x++){const snow=k<(win?.58:.32);R(x,y,1,1,snow?(x<cx?'#ffffff':'#dfe6ee'):(x<cx?'#9a9aa6':'#7d7d8a'));}}};
    wmAt('peaks',()=>{peak(40,46,18,13);peak(58,44,24,16);peak(76,47,15,11);});
    // the river: green banks first, then the lake, then the water on top, so river and lake run into each other
    const along=(pts,f)=>{for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
      for(let j=0;j<=n;j++)f(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),i);}};
    WM_RIVER.forEach((p,ri)=>along(p,(x,y,i)=>{const w=ri||i>1?3:2,h=w>>1;if(wmLand(x,y,.99))R(x-h-1,y-h-1,w+2,w+2,'#4f9a44');}));
    const L=WM_LAKE;ell(L.x,L.y,L.rx+1,L.ry+1,'#4f9a44');ell(L.x,L.y,L.rx,L.ry,'#6cc3dc');ell(L.x+1,L.y+1,L.rx-3,L.ry-2,'#4f9bd6');
    R(L.x-6,L.y-2,4,1,'#bfe6f6');R(L.x+2,L.y+2,3,1,'#86c4ea');
    WM_RIVER.forEach((p,ri)=>along(p,(x,y,i)=>{const w=ri||i>1?3:2,h=w>>1;R(x-h,y-h,w,w,'#5aa6e0');if((x*3+y)%11===0)R(x-h,y-h,1,1,'#a6dcf4');}));
    [[L.x-10,L.y+3],[L.x-8,L.y-4],[L.x+9,L.y+4],[L.x+6,L.y-5]].forEach(([x,y])=>{R(x,y-2,1,3,'#2f7a3a');R(x+1,y-1,1,2,'#3f9a44');});
    // little groups of trees where no place stands
    const tree=(x,y)=>{disc(x,y+1,3,'#2f7a3a');disc(x-1,y,2,'#3f9a44');if(win){R(x-2,y-2,3,1,'#fffdf7');R(x+1,y-2,1,1,'#dfe6ee');R(x-3,y-1,1,1,'#fffdf7');}else R(x-1,y-2,2,1,'#7cd05e');};   /* December: snow on the crown's top edge */
    [[123,22],[131,28],[52,38],[45,43],[41,116],[49,121],[45,126],[62,129],[70,126]].forEach(([x,y])=>tree(x,y));   /* a few small groups, back to front, clear of the places, signs and paths */
    // the forest on the west coast (Sisi, 7 Dec 2026: clear to see, calm, not messy): one fir drawn by hand, light from the
    // left, repeated in tidy staggered rows inside a soft oval, back rows first, on a plain dark floor
    const inWood=(x,y)=>x<50&&((x-31)/18)**2+((y-91)/25)**2<1;
    const FIR=['....l....','...lmd...','..lmmdd..','...eee...','..lmmdd..','.lmmmddd.','..eeeee..','.lmmmddd.','lmmmmdddd','..eeeee..','....t....'],
      OAK=['...lll...','.llmmmd..','.lmmmmdd.','lmmmmmddd','lmmmmdddd','.mmmddde.','..eeeee..','....t....','....t....'],
      FIRC={l:'#78c85e',m:'#2f7a3a',d:'#225f2e',e:'#1a4a26',t:'#6a4228'},OAKC={l:'#a6e070',m:'#5fb04a',d:'#3f9a44',e:'#2f7a3a',t:'#7a5434'};
    const sprite=(art,pal,x,y)=>{R(x-3,y+1,7,1,'#4f9a44');art.forEach((row,j)=>{for(let i=0;i<9;i++){let c=pal[row[i]];
      if(c&&win&&'lmd'.includes(row[i])&&!'lmd'.includes((art[j-1]||'')[i]||'.'))c=i<4?'#fffdf7':'#dfe6ee';   /* December: snow where the sky is above */
      if(c)R(x-4+i,y-art.length+1+j,1,1,c);}});};
    // a mixed wood (Sisi: not only conifers): firs and leafy trees in the same calm rows, picked by a fixed pattern
    wmAt('forest',()=>{for(let row=0,y=74;y<118;y+=7,row++)for(let k=0,x=16+(row%2)*4;x<48;x+=8,k++)if(inWood(x,y)&&inWood(x,y-8)&&!(x>37&&Math.abs(y-104)<5)){
      const oak=(row*2+k*3)%5<2;sprite(oak?OAK:FIR,oak?OAKC:FIRC,x,y);}});
    // little flower meadows
    [[58,122],[156,104],[44,38],[128,28]].forEach(([cx,cy],k)=>{for(let i=0;i<7;i++){const x=cx+Math.round((r()-.5)*10),y=cy+Math.round((r()-.5)*6);
      if(!win&&wmLand(x,y,.94)&&!wmNearWater(x,y,3))R(x,y,1,1,['#ffd84a','#ff9ac0','#fffdf7'][(i+k)%3]);}});   /* no flowers in the snow */
    const path=(pts)=>along(pts,(x,y)=>{R(x-1,y-1,3,3,'#e8d29c');R(x-1,y+1,3,1,'#d9bd80');});
    path([[124,71],[175,71]]);path([[89,86],[89,128],[100,128]]);path([[76,71],[68,71]]);   // the garden's east gate to the café and the jetty, its south gate to the arcade's square, its west gate to the forest
    // the garden, like the real one: a hedge round a striped lawn, the cottage at the back, a gravel cross path with the
    // fountain in the middle, flower beds, a little pond with a jetty, a tree and the alpaca
    wmAt('garden',()=>{
    for(let y=70;y<99;y++)for(let x=54;x<101;x++)R(x,y,1,1,(x>>1)%2?'#97d670':'#89cb63');
    const hedge=(x,y,w,h)=>{R(x,y,w,h,'#2f7a3a');for(let i=0;i<w;i++)for(let j=0;j<h;j++)if((x+i+(y+j)*2)%3===0)R(x+i,y+j,1,1,'#3a8a40');R(x,y,w,1,'#4fa84a');};
    hedge(52,68,51,2);hedge(52,99,13,2);hedge(68,99,35,2);hedge(52,70,2,13);hedge(52,89,2,10);hedge(101,70,2,13);hedge(101,89,2,10);
    const gravel=(x,y,w,h)=>{R(x,y,w,h,'#ead7a4');for(let i=0;i<w;i++)if((x+i)%3===0)R(x+i,y+h-1,1,1,'#d9bd80');};
    gravel(65,82,3,19);gravel(52,84,51,3);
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
    R(76,77,1,2,'#cfc3ae');R(78,77,1,2,'#cfc3ae');R(80,77,1,2,'#cfc3ae');R(81,77,1,2,'#cfc3ae');R(76,77,6,1,'#dcd2c0');});
    // the jetty and a little boat
    const J=WM_JETTY;R(J.x,J.y,12,3,'#b98a5a');for(let x=1;x<12;x+=3)R(J.x+x,J.y,1,3,'#93673f');R(J.x+11,J.y-1,1,6,'#7a5434');
    // Café Ida: a little shopfront (Sisi, 6 Dec 2026): a sign saying CAFE, a striped awning, a window with flower boxes,
    // the door, a big window, a table with a cup outside on the pavement and a cup hanging from the corner
    wmAt('cafe',()=>{
    WM_CAFE.forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=WM_CAFE_PAL[win&&r[x]==='m'?'l':r[x]];   /* December: green window boxes, no flowers */if(c)R(x,y,1,1,c);}});
    if(win){R(5,-1,27,1,'#fffdf7');R(26,-1,6,1,'#dfe6ee');R(7,-2,7,1,'#fffdf7');R(19,-2,4,1,'#fffdf7');}});   /* snow on the café's flat roof, in uneven mounds */
    // (the cinema's building site is off the map for now: Sisi, 7 Dec 2026)
    // the arcade: a dark little hall on a paved square, a sign on the roof, two lamps (its lights are drawn in wmFrame)
    wmAt('arcade',()=>{
    R(28,117,30,3,'#cdc3da');R(28,119,30,1,'#a99dbd');for(let x=30;x<58;x+=4)R(x,118,1,1,'#b9aecb');
    R(31,103,24,14,'#2a2148');R(51,103,4,14,'#211a3a');R(30,102,26,1,'#1a1530');R(31,116,24,1,'#1a1530');
    R(36,95,13,7,'#1a1530');R(37,96,11,5,'#241238');R(38,102,1,1,'#3a2f38');R(46,102,1,1,'#3a2f38');
    R(33,108,4,3,'#120f24');R(49,108,4,3,'#120f24');R(40,109,6,7,'#120f24');
    R(29,112,1,5,'#3a2f38');R(56,112,1,5,'#3a2f38');
    if(win){R(30,101,6,1,'#fffdf7');R(49,101,5,1,'#fffdf7');R(54,101,2,1,'#dfe6ee');}   /* snow on the arcade's roof either side of the sign */});
    // the compass rose: eight points, light and dark halves, north in red
    disc(cx,cy,15,'#f6ead2');disc(cx,cy,13,'#4796a8');disc(cx,cy,12,'#f6ead2');
    const point=(ux,uy,len,w,a,b)=>{for(let d=0;d<=len;d++){const h=Math.round(w*(1-d/len));for(let j=-h;j<=h;j++)R(cx+ux*d-uy*j,cy+uy*d+ux*j,1,1,j<0?a:b);}};
    for(const [ux,uy] of [[1,1],[1,-1],[-1,1],[-1,-1]])for(let d=2;d<8;d++){R(cx+ux*d,cy+uy*d,1,1,'#8a5a36');if(d<5)R(cx+ux*(d+1),cy+uy*d,1,1,'#dab78c');}
    point(1,0,14,3,'#dab78c','#4a3830');point(-1,0,14,3,'#dab78c','#4a3830');point(0,1,14,3,'#dab78c','#4a3830');point(0,-1,14,3,'#d9483b','#ff8f7f');disc(cx,cy,1,'#fffdf7');
  }finally{X=keep;}
  return c;}
// where the compass rose lies: in the free sea at the bottom right
function wmRose(){return [WP.w-WP.l-29,WP.h-WP.t-36];}
// the sheet was folded: every other fold stands up a little, so its upper and lower edge go up and down
function wmFold(x){const p=WP.w/WP.folds,k=(x/p)%2;return Math.floor(WM_ZIG*(k<1?k:2-k)+.25);}
/* wmMask: the printed area, cut out of the picture each frame. wmPaper: what lies over it (paper edge, printed frame, creases, ribbon) */
function wmSheet(){
  const mk=()=>{const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;return c;},keep=X,W=WP.w,B=WP.h-WM_ZIG-4;   /* B: the sheet's height without folds and shadow */
  wmMask=mk();wmPaper=mk();
  try{
    X=wmMask.getContext('2d');for(let x=1;x<W-1;x++)R(x,wmFold(x)+4,1,B-8,'#2a2430');
    X=wmPaper.getContext('2d');
    // the edge (Sisi, 25 Dec 2026: "rand doch besser machen"): a calm paper margin with soft corners and one fine printed line that
    // steps in at the corners round a small dot; no dashes. dx, dy: how far a spot lies inside the sheet
    const print=(dx,dy)=>dx>=7&&dy>=7&&(dx>=12||dy>=12),ink='#8a5a36';
    for(let x=0;x<W;x++){const y=wmFold(x),dx=Math.min(x,W-1-x);
      for(let j=0;j<B;j++){const dy=Math.min(j,B-1-j);if(print(dx,dy)){j=B-1-j>j?B-1-dy:j;continue;}   /* the printed middle stays open: jump to its lower end */
        if(dx+dy<3)continue;
        R(x,y+j,1,1,!dx||!dy||dx+dy===3?ink:(dx===5||dx===6)&&(dy===5||dy===6)?ink:print(dx+2,dy+2)&&!print(dx+1,dy+1)?ink:j===B-2||x===W-2?'#d9c4a3':j===1||x===1?'#fffdf7':'#f6ead2');}}
    // panels turned away from the light are a little darker, the creases are worn light
    const p=W/WP.folds;X.fillStyle='#2a2430';
    for(let x=1;x<W-1;x++)if(Math.floor(x/p)%2){X.globalAlpha=.1;X.fillRect(x,wmFold(x)+1,1,B-2);}
    for(let i=1;i<WP.folds;i++){const x=Math.round(p*i);X.globalAlpha=.22;X.fillStyle='#fffdf7';X.fillRect(x,wmFold(x)+1,1,B-2);}
    for(let x=1;x<W-1;x++){X.globalAlpha=.18;X.fillStyle='#fffdf7';X.fillRect(x,wmFold(x)+Math.round(B*.62),1,1);X.globalAlpha=.1;X.fillStyle='#2a2430';X.fillRect(x,wmFold(x)+Math.round(B*.62)+1,1,1);}
    X.globalAlpha=1;
    // the title ribbon over the upper edge (the word is real text on top)
    const m=W>>1,y=WM_RB;for(const s of [-1,1])for(let i=0;i<13;i++){const x=m+s*(27+i)-(s<0?1:0),cut=i>8?i-8:0;
      if(cut){R(x,y+4,1,6-cut,'#b13a4a');R(x,y+11+cut,1,6-cut,'#b13a4a');R(x,y+9-cut,1,1,'#4a3830');R(x,y+11+cut,1,1,'#4a3830');}else R(x,y+4,1,13,'#b13a4a');   /* the notch stays open, the paper shows */
      R(x,y+4,1,1,'#4a3830');R(x,y+16,1,1,'#4a3830');if(i<5)R(x,y+13,1,3,'#7a2a3a');}
    R(m-33,y,66,15,'#4a3830');R(m-32,y+1,64,13,'#d9483b');R(m-32,y+1,64,1,'#ff8f7f');R(m-32,y+12,64,2,'#b13a4a');
  }finally{X=keep;}}
const WM_RB=1;   /* the ribbon's upper edge */
// one letter per pixel: a little sailing ship, a whale, the red pin
const WM_ART={k:'#4a3830',w:'#fffdf7',g:'#cfd6da',r:'#d9483b',l:'#ff8f7f',b:'#8a5a36',d:'#6b4430',u:'#2f7590',s:'#4796a8',i:'#2a2430'};
const WM_SHIP=['.......rrr.....','.......k.......','....wwwkwww....','...wwwwkwwgg...','...wwwwkwwgg...','....wwwk.gg....','..wwwwwkwwwgg..','..wwwwwkwwwgg..','...wwwwkwwgg...','.......k.......','bb.....k.....bb','bbbbbbbbbbbbbbb','.bdbdbdbdbdbdb.','..ddddddddddd..'];
const WM_WHALE=['................u..u','.................uu.','...uuuuuuu.......u..','..uuuuuuuuuu....uu..','.uuiuuuuuuuuuuuuuu..','.uuuuuuuuuuuuuuuu...','.uuuuuuuuuuuuuu.....','..ssssssssssss......'];
const WM_PIN=['..iiiii..','.irlrrri.','irlrrrrri','irrwwwrri','irrwwwrri','irrwwwrri','irrrrrrri','.irrrrri.','..irrri..','...iri...','....i....'];
function wmArt(a,x,y){a.forEach((q,j)=>{for(let i=0;i<q.length;i++){const c=WM_ART[q[i]];if(c)R(x+i,y+j,1,1,c);}});}
function wmHere(){return scene==='island'?'island':scene==='house'&&hroom===2?'arcade':scene==='house'&&hroom===4?'forest':scene==='house'&&hroom===5?'cafe':scene==='garden'||scene==='house'?'garden':'';}
// a soft glow in pixel steps, added on top of the picture
function wmGlow(x,y,r,col,a){if(a<=.01)return;X.globalCompositeOperation='lighter';X.fillStyle=col;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const d=Math.hypot(dx,dy)/r;if(d>=1)continue;X.globalAlpha=a*Math.ceil((1-d)*(1-d)*4)/4;X.fillRect(x+dx,y+dy,1,1);}
  X.globalAlpha=1;X.globalCompositeOperation='source-over';}
function wmCloud(x,y,c,sh){R(x+5,y-3,3,1,c);R(x+3,y-2,7,1,c);R(x+2,y-1,11,1,c);R(x,y,16,3,c);R(x+1,y+3,14,1,sh);}
// the arcade's sign: A R C in 3x5 neon letters, with bulbs chasing round its frame
const WM_ARC=[['.#.','#.#','###','#.#','#.#'],['##.','#.#','##.','#.#','#.#'],['.##','#..','#..','#..','.##']];
const WM_BULBS=(()=>{const b=[];for(let x=36;x<=48;x++)b.push([x,95]);for(let y=96;y<=101;y++)b.push([48,y]);for(let x=47;x>=36;x--)b.push([x,101]);for(let y=100;y>=96;y--)b.push([36,y]);return b;})();
const WM_FLIES=[[58,58],[128,62],[70,120],[150,104],[132,86],[36,40],[30,88],[156,46],[84,50],[62,134]];
function wmFrame(){
  if(!wmBase||wmBaseWin!==winterOn()){wmBase=wmBuild();wmSheet();}
  const t=(performance.now()-wmT0)/1000,keep=X;X=wmX;
  let n=0;try{n=skyState().night;}catch(e){}
  try{
    X.imageSmoothingEnabled=false;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,WP.w,WP.h);X.drawImage(wmBase,0,0);X.translate(WP.l,WP.t);
    // foam comes and goes along the waterline
    for(let i=0;i<wmShore.length;i++)if(Math.sin(t*1.6+i*.61+Math.sin(i*.13)*3)>.8){const [x,y]=wmShore[i];R(x,y,1,1,'#d4eef8');}
    // waves drifting by
    for(let i=0,n=Math.round(WP.w*WP.h/1300);i<n;i++){const x=Math.round((i*37+t*4)%(WP.w+20))-10-WP.l,y=(i*53)%WP.h-WP.t;if(!wmLand(x,y,1.3)&&!wmIsle(x,y,1.3)&&!wmLand(x+3,y,1.3))R(x,y,3,1,'#86c4ea');}
    // a ship at the bottom left, a whale at the top left (the × lies at the right) where the sheet has room for one
    {const x=12-WP.l+(WP.w>240?14:0),y=WP.h-WP.t-37+Math.round(Math.sin(t*1.4));wmArt(WM_SHIP,x,y);R(x-1,y+14,6,1,'#d4eef8');R(x+9,y+14,7,1,'#d4eef8');
      if(WP.w>260){const wx=18-WP.l,wy=18-WP.t+Math.round(Math.sin(t*1.1+2));wmArt(WM_WHALE,wx,wy+14);R(wx+1,wy+22,15,1,'#d4eef8');
        if(t%5<1.6){R(wx+6,wy+10,1,4,'#d4eef8');R(wx+4,wy+9,2,1,'#d4eef8');R(wx+7,wy+9,2,1,'#d4eef8');R(wx+3,wy+10,1,2,'#d4eef8');R(wx+9,wy+10,1,2,'#d4eef8');}}}
    // the garden fountain splashes, the lake glints now and then
    {const f=Math.floor(t*4)%2;wmAt('garden',()=>{R(86,81,1,1,'#e8f8ff');R(85-f,82+f,1,1,'#bfe6f6');R(87+f,82+f,1,1,'#bfe6f6');});}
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
    const b=Math.round(Math.sin(t*2.2)),bx=WM_JETTY.x+13,by=WM_JETTY.y+b;R(bx,by+3,7,2,'#7a4a2a');R(bx+1,by+5,5,1,'#5a3420');R(bx+3,by-3,1,6,'#5a3420');R(bx+4,by-2,3,4,'#fffdf7');
    // the lighthouse and the island's palm
    if(!ISLE_OFF){R(216,44,4,11,'#fffdf7');R(216,47,4,2,'#e8506c');R(216,51,4,2,'#e8506c');R(215,42,6,2,'#3a2f38');R(217,40,2,2,'#e8506c');
    R(203,56,1,6,'#8a5a36');R(200,54,7,2,'#3f9a44');R(202,53,3,1,'#5fbf4f');}
    // smoke from the cottage chimney
    wmAt('garden',()=>{for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);X.globalAlpha=.7*(1-k);R(Math.round(72+k*4),Math.round(64-k*10),2,2,'#f2f2f6');}X.globalAlpha=1;});
    // gulls over the sea by day
    if(n<.5)for(let i=0;i<2;i++){const x=Math.round((t*7+i*140)%(WP.w+30))-15-WP.l,y=Math.round(12+i*120+Math.sin(t*.9+i*2)*3),u=Math.floor(t*3+i)%2?-1:1;
      R(x-2,y+u,1,1,'#fffdf7');R(x-1,y,3,1,'#fffdf7');R(x+2,y+u,1,1,'#fffdf7');}
    // two clouds drift over, their shadows on the ground below
    [[0,20,1],[150,142,.75]].forEach(([o,cy,s])=>{const x=Math.round((t*1.6*s+o)%(WP.w+60))-30-WP.l;
      X.globalAlpha=.13;wmCloud(x+5,cy+9,'#1a2a40','#1a2a40');X.globalAlpha=.94;wmCloud(x,cy,'#fffdf7','#dfe6ee');X.globalAlpha=1;});
    // night falls over the map as it does in the garden
    if(n>.02){X.globalAlpha=.55*n;R(-WP.l,-WP.t,WP.w,WP.h,'#0e1330');X.globalAlpha=1;}
    // the lights, drawn after the dark so they stay bright
    if(!BURGER_OFF){for(const x of [197,200,218,221])R(x,52,2,4,'#ffd23f');   /* the burger kiosk lit */
    R(198,58,24,1,'#f2d16b');R(200,63,2,3,'#d9483b');R(203,62,2,4,'#ffd23f');
    R(210,61,4,3,'#f7d3b5');R(210,60,4,1,'#fffdf7');R(209,64,6,2,'#fffdf7');
    R(218,64,4,2,'#f2a03a');R(217,62+Math.round(Math.sin(3*t)),1,1,'#fffdf7');}
    const k=Math.floor(t*6),blink=Math.floor(t*1.5)%2===0;
    wmAt('arcade',()=>{
    WM_BULBS.forEach(([x,y],i)=>R(x,y,1,1,(i+k)%3?'#5a3a48':'#ffd84a'));
    WM_ARC.forEach((g,li)=>{if(Math.floor(t*4)%29===li*9+4)return;g.forEach((row,y)=>{for(let x=0;x<3;x++)if(row[x]==='#')R(37+li*4+x,96+y,1,1,'#ff4fa8');});});
    R(31,103,24,1,'#ff4fa8');R(39,108,8,1,'#ff4fa8');R(41,110,4,1,'#4fd8ff');
    const cw=['#4fd8ff','#9b6bff','#ff4fa8','#ffd84a'];R(33,108,4,3,cw[(k>>3)%4]);R(49,108,4,3,cw[((k>>3)+2)%4]);
    R(29,111,1,1,'#ffd84a');R(56,111,1,1,'#ffd84a');});   /* the arcade's two lamps */
    if(blink&&!ISLE_OFF){R(217,42,2,1,'#ffe08a');R(221,42,4,1,'#fff3b0');R(211,42,4,1,'#fff3b0');}
    if(n>.02){const lit=(x,y,w,h)=>{X.globalAlpha=n;R(x,y,w,h,'#ffd27a');X.globalAlpha=1;};
      wmAt('garden',()=>{lit(70,75,3,3);wmGlow(71,76,5,'#ffb347',.3*n);});lit(bx+4,by-4,1,1);
      wmAt('arcade',()=>{wmGlow(42,98,10,'#ff4fa8',.28*n);wmGlow(43,111,6,'#4fd8ff',.22*n);wmGlow(29,111,4,'#ffd84a',.3*n);wmGlow(56,111,4,'#ffd84a',.3*n);});
      if(!ISLE_OFF)wmGlow(218,42,blink?9:6,'#fff3b0',.32*n);
      wmAt('cafe',()=>{lit(9,12,3,2);lit(15,12,3,3);lit(21,12,7,2);wmGlow(18,13,9,'#ffb347',.26*n);});   // Café Puck lit up
      // fireflies over the meadows
      if(!winterOn())WM_FLIES.forEach(([fx,fy],i)=>{if(Math.sin(t*1.3+i*2.1)<.2)return;const x=Math.round(fx+Math.sin(t*.5+i)*3),y=Math.round(fy+Math.cos(t*.4+i*1.7)*2);X.globalAlpha=n;R(x,y,1,1,'#eaff8a');X.globalAlpha=1;});}
    // cut to the sheet, the paper over it, its shadow on the ground under it
    X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='destination-in';X.drawImage(wmMask,0,0);X.globalCompositeOperation='source-over';X.drawImage(wmPaper,0,0);
    X.globalCompositeOperation='destination-over';X.globalAlpha=.3;for(let x=3;x<WP.w;x++)R(x,wmFold(x)+4,1,WP.h-WM_ZIG-4,'#2a2430');X.globalAlpha=1;X.globalCompositeOperation='source-over';
    const p=WM_PLACES.find(q=>q.k===wmHere());if(p&&p.pin)wmArt(WM_PIN,WP.l+p.pin[0]-4,WP.t+p.pin[1]-10-(Math.floor(t*2)%2));
  }finally{X=keep;}
}
function wmLayout(){
  const dpr=devicePixelRatio||1,bw=(innerWidth-12)*dpr,bh=(innerHeight-SAT-SAB-20)*dpr,nw=WM_W+16,nh=WM_H+37;
  // the biggest whole-number enlargement the sheet fits in (in screen pixels), then as much sea round the land as there is room for
  const k=Math.max(1,Math.floor(Math.min(bw/nw,bh/nh))),w=Math.max(nw,Math.min(300,Math.floor(bw/k))),h=Math.max(nh,Math.min(256,Math.floor(bh/k)));wmScale=k/dpr;
  if(w!==WP.w||h!==WP.h){WP.w=w;WP.h=h;WP.l=(w-WM_W)>>1;WP.t=20+Math.round((h-nh)*.45);WP.folds=w>250?6:4;wmCv.width=w;wmCv.height=h;wmCv.dataset.at=WP.l+' '+WP.t;/* where the land starts, for the tests */wmBase=null;}
  wmStage.style.width=wmCv.style.width=(w*wmScale)+'px';wmStage.style.height=wmCv.style.height=(h*wmScale)+'px';
  const cl=wmStage.querySelector('#wmClose');cl.style.top=cl.style.right=Math.round(13*wmScale)+'px';   /* inside the printed line, clear of the corner */
  const h2=wmStage.querySelector('h2');h2.style.top=(WM_RB*wmScale)+'px';h2.style.height=h2.style.lineHeight=(14*wmScale)+'px';
  wmStage.querySelectorAll('.wml').forEach(el=>{const p=WM_PLACES.find(q=>q.k===el.dataset.k);if(!p)return;
    el.style.left=Math.round((WP.l+p.x)*wmScale-el.offsetWidth/2)+'px';el.style.top=Math.round((WP.t+p.y)*wmScale)+'px';});}
function wmPeople(k){try{if(k==='garden')return peopleAt(keyOf(visiting?visiting.id:myId)).length;if(k==='island')return peopleAt('isle').length;if(k==='arcade')return peopleAt('arc').length;if(k==='cafe')return livePeers().filter(p=>p.scene==='house'&&p.hr===5).length;}catch(e){}return 0;}
function wmRender(){
  wmStage.querySelectorAll('.wml').forEach(n=>n.remove());
  const here=wmHere();
  WM_PLACES.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='wml'+(p.soon?' soon':'')+(here===p.k?' here':'');b.dataset.k=p.k;
    const n=document.createElement('span');n.className='wn';n.textContent=p.n;b.appendChild(n);
    if(p.soon){const s=document.createElement('span');s.className='ws';s.textContent='soon';b.appendChild(s);b.setAttribute('aria-disabled','true');}
    else{const c=wmPeople(p.k);if(c>0){const o=document.createElement('span');o.className='wo';o.textContent=c;o.title=c+' here now';b.appendChild(o);}}
    if(here===p.k)b.setAttribute('aria-current','location');
    b.onclick=()=>{if(p.soon){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');try{Sfx.err();}catch(e){}return;}closeWorldMap();if(here!==p.k||scene==='house')p.go();};
    wmStage.appendChild(b);});
  wmLayout();}
// tapping the drawn map near a place counts too
wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale-WP.l,y=(e.clientY-r.top)/wmScale-WP.t;
  const p=WM_PLACES.filter(q=>!q.soon).map(q=>{const [ax,ay]=q.at||[q.x,q.y];return {q,d:Math.hypot(ax-x,ay-y)};}).sort((a,b)=>a.d-b.d)[0];
  if(p&&p.d<26){closeWorldMap();p.q.go();}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
  try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show')){wmLayout();wmFrame();}});
