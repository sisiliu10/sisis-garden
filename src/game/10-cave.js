/* ---------- the Neanderthals in the forest (Sisi, 11 Dec 2026: "Im Wald sollen so Neandertaler rumlaufen").
   A small family camps on the meadow at the top: a fire ringed with stones, a lean-to of poles and hides, logs to sit on.
   Arn (the big one, a club), Bela (a basket, she gathers) and little Kiko. Like the town's residents everything comes from
   the clock, so everyone online sees them in the same place doing the same thing; at night they sleep by the fire.
   Tap one: a gesture and a few words (never mocking: they are clever people with a different life). Nothing is stored. ---------- */
const CV_FIRE={x:120,y:160},CV_HUT={x:166,y:138},CV_HUT2={x:128,y:116},CV_RACK={x:206,y:160},CV_TOOLS={x:98,y:146},CV_BONES={x:180,y:206},CV_SP=13;   // in the open upper meadow, clear of the trees
const CV_LOGS=[[94,170],[146,172],[120,186]];
const CV_FAM=[
  {k:'arn',n:'Arn',hair:'#3b2a22',hairL:'#6b4430',beard:1,big:1,fur:['#dfa868','#eeb46a','#6b4430'],sleep:[92,206],
   way:[[94,178,40,'sit'],[96,208,24,'look'],[70,214,22,'look'],[100,198,12,'stand']],
   lines:['Arn taps his chest. "Arn."','Arn points at the boars. "Fast. Very fast."','Arn holds out his club for you to see. Then he takes it back.','"Fire good," says Arn, and means it.','Arn shows you the scar on his arm. A big story, told with his hands.']},
  {k:'bela',n:'Bela',hair:'#8a5a36',hairL:'#cf7652',long:1,fur:['#c69f72','#d9c4a3','#8a5a36'],sleep:[164,184],
   way:[[146,180,34,'sit'],[176,190,26,'pick'],[150,222,26,'pick'],[106,206,10,'stand']],
   lines:['Bela holds up a berry. "Red one. Good."','Bela hums something very old.','"You. Garden. Grow things?" Bela looks impressed.','Bela shows you a flint, sharp as glass.','Bela smells the air. "Snow soon."']},
  {k:'kiko',n:'Kiko',hair:'#3b2a22',hairL:'#6b4430',kid:1,fur:['#4f9e43','#8fd17c','#2f7a3a'],sleep:[120,204],
   way:[[120,194,26,'sit','back'],[186,180,14,'play'],[96,214,14,'play'],[152,192,10,'stand']],
   lines:['Kiko giggles and hides behind Bela.','Kiko draws a boar in the dirt with a stick.','"Again! Again!" Kiko spins round the fire.','Kiko gives you a smooth pebble, then wants it back.','Kiko copies the way you walk, very seriously.']}];
// asleep by the fire at night (town hours 21 to 5)
function caveNight(){const h=((townNow()%TOWN_DAY)/TOWN_H);return h>=21||h<5;}
function caveLen(W){let l=0;for(let i=0;i<W.length;i++){const a=W[i],b=W[(i+1)%W.length];l+=Math.hypot(b[0]-a[0],b[1]-a[1])/CV_SP+a[2];}return l;}
// where one of them is now: stay at a stop for its time, then walk to the next
function caveAt(F){
  if(caveNight())return {F,x:F.sleep[0],y:F.sleep[1],act:'sleep',face:F.sleep[0]<CV_FIRE.x?1:-1};
  const W=F.way,P=caveLen(W);let e=(townNow()+F.k.length*37)%P;
  for(let i=0;i<W.length;i++){const a=W[i],b=W[(i+1)%W.length];
    if(e<a[2])return {F,x:a[0],y:a[1],act:a[3],back:a[4]==='back',face:a[3]==='sit'?(a[0]<CV_FIRE.x?1:-1):b[0]<a[0]?-1:1};e-=a[2];
    const tw=Math.hypot(b[0]-a[0],b[1]-a[1])/CV_SP;
    if(e<tw){const u=e/tw;return {F,x:Math.round(a[0]+(b[0]-a[0])*u),y:Math.round(a[1]+(b[1]-a[1])*u),walk:true,back:b[1]<a[1]-4,face:b[0]<a[0]?-1:1};}
    e-=tw;}
  return {F,x:W[0][0],y:W[0][1],act:W[0][3]};}
function caveAll(){return CV_FAM.map(caveAt);}

/* the figure: 16 wide, a heavy brow, a beard on Arn, fur tunics; drawn on the game's pixel grid */
/* the cavefolk (Sisi, 12 Dec 2026, inspiration: pixel cavemen with a big shaggy mane): a mane of hair and beard round a
   small face, a heavy brow, bare arms, a spotted hide wrap, bent legs and bare feet. 20 wide. Per person: the rows of the
   face (seen from behind they turn to hair), the eye row (shut when asleep) and the first leg row (lifted while walking). */
// Sisi, 12 Dec 2026: the shaggy style stays, drawn more on purpose: the game's own eyes (white glint) and blush, a mouth,
// light from the top left, a leopard hide with spots in a regular pattern for Arn, a fawn hide with a stitched hem and a bead
// necklace for Bela, a leaf skirt for Kiko. w white, p blush, m mouth, y stitching.
const CV_ART={arn:{m:['......kk.kk.kk......','....kkHHkHHkHHkk....','...kHHhhHhhhHhhhk...','..khHhhhhhhhhhhhhk..','.khHhhhhhhhhhhhhhhk.','.khhhsssssssssshhhk.','.khhhswksssswkshhhk.','.khhhskksSSskkshhhk.','.khhhppsssssspphhhk.','.khhhhhhsmmshhhhhhk.','.khhhhhhHhhhhHhhhhk.','ksskhhhhhhhhhhhhkssk','kssskhhhhhhhhhhksssk','kssskFFkhhhhkffksssk','kssskFfFkkkkffdkSssk','kssskFdfffdfffdkSssk','.kSskFfffffffffkSsk.','..kkkFffdfffdfdkkk..','....kFfffffffffk....','....kFdfffdfffdk....','.....kfk.kfk.kfk....','.....kssk..kssk.....','.....kSsk..kSsk.....','....kSssk..kssSk....','....kkkkk..kkkkk....'],face:[5,9],eye:6,leg:21},
  bela:{m:['.......kkkkkk.......','.....kkHHhhhhkk.....','....kHHhhhhhhhhk....','...kHhhhhhhhhhhhk...','...khhhhhhhhhhhhk...','...khhhsssssssshk...','...khswksssswkshk...','...khskksssskkshk...','...khppsssssspphk...','..khhssssmmsssshhk..','..khhhsssssssshhhk..','..khhhkksssskkhhhk..','.kshhkryryryrykhhsk.','.kshhkFFffffffkhhsk.','ksskhkFfffffddkhkssk','ksskkfffffffddfkkssk','.ksskfffffffffdkssk.','..kkkfffffffffdkkk..','....kffffffffddk....','...kfffffffffdddk...','...kyfyfyfyfyfyfk...','...kkkkkkkkkkkkkk...','.....kssk..kssk.....','....kSssk..kssSk....','....kkkkk..kkkkk....'],face:[5,10],eye:6,leg:22},
  kiko:{m:['.......k.kk.k.......','.....kkHkHHkHkk.....','....kHhhhhhhhhhk....','....khhhhhhhhhhk....','....khsssssssshk....','....khswksswkshk....','....khskksskkshk....','.....kpssmmsspk.....','.....kksssssskk.....','...ksskssSSsskssk...','...ksskFfFfFfkssk...','...kkkfFfdfFfdkkk...','....kfkfkfkfkfk.....','.....kssk..kssk.....','....kSssk..kssSk....','....kkkkk..kkkkk....'],face:[4,7],eye:5,leg:13}};
function cavePal(F,nb){const sh=c=>c;   // like the avatars, the figures are not darkened at dusk
  return {k:sh('#2a2430'),h:sh(F.hair),H:sh(F.hairL),s:sh('#cf9670'),S:sh('#a06c48'),f:sh(F.fur[0]),F:sh(F.fur[1]),d:sh(F.fur[2]),r:sh('#d9483b'),w:'#fffdf7',p:'#f5a0ac',m:'#c75b6c',y:'#f6ead2'};}
const caveFigC={};let caveRaw=false;
function caveBody(st,A,P,rows,left,top,face,fr,bob){rows.forEach((r,j)=>{for(let i=0;i<20;i++){let c=r[i];if(c==='.')continue;
    if(st.back&&j>=A.face[0]&&j<=A.face[1]&&'sSkwpm'.includes(c)&&i>3&&i<16)c='h';   // seen from behind: all mane
    if(st.act==='doze'&&j===A.eye&&'kw'.includes(c)&&i>3&&i<16)c='s';   // eyes shut: only the lower line stays
    const xi=face<0?19-i:i;let yy=top+j;
    if(j<A.leg)yy-=bob;else if(st.walk&&((fr===1&&xi<10)||(fr===0&&xi>=10)))yy-=1;   // the body bobs, one foot lifts
    R(left+xi,yy,1,1,P[c]);}});}
function caveFig(st,t,nb){const F=st.F,P=cavePal(F,nb),A=CV_ART[F.k],sit=st.act==='sit',x=st.x,y=st.y;
  if(st.act==='sleep'){caveLying(st,t,P);return;}
  const rows=sit?A.m.slice(0,A.leg):A.m,top=y-rows.length+(sit?3:0),left=x-10,face=st.face||1;
  const fr=st.walk?Math.floor(t*7+x)%2:0,bob=st.act==='play'?Math.round(Math.abs(Math.sin(t*6+x))*2):(st.walk&&fr?1:0);
  if(!st.noShadow){X.globalAlpha=.25;ell(x,y,8,2,'#13240f');X.globalAlpha=1;}
  if(caveRaw)caveBody(st,A,P,rows,left,top,face,fr,bob);
  else{const k=[F.k,rows.length,st.back?1:0,st.act==='doze'?1:0,face,st.walk?fr+1:0,bob].join();let c=caveFigC[k];   // the body as a little picture per pose (27 Dec 2026: every pixel was laid each frame)
    if(!c){c=caveFigC[k]=document.createElement('canvas');c.width=20;c.height=rows.length+2;const cx=c.getContext('2d'),keep=X;cx.imageSmoothingEnabled=false;
      try{X=cx;caveBody(st,A,P,rows,0,2,face,fr,bob);}finally{X=keep;}}
    X.drawImage(c,left,top-2);}
  if(sit){const ly=top+rows.length;R(left+4,ly-1,12,2,P.k);R(left+5,ly-1,4,1,P.s);R(left+11,ly-1,4,1,P.s);}   // folded legs, knees forward
  if(st.noProps)return;
  // what they hold
  const hx=face>0?left+15:left,hy=top-bob+12;
  if(F.k==='arn'){const cx=face>0?left+19:left-2,cy=top-bob+15;   // the club in his hand: a handle and a big knotted head
    R(cx,cy-9,3,13,P.k);R(cx+1,cy-8,1,11,'#8a5a36');R(cx-2,cy-17,7,9,P.k);R(cx-1,cy-16,5,7,'#a06c48');R(cx-1,cy-16,2,1,'#dfa868');R(cx+2,cy-12,1,1,'#5a3420');R(cx,cy-14,1,1,'#5a3420');}
  if(F.k==='bela'){const bx=face>0?left+17:left-5,by=top-bob+15;   // a woven basket full of red berries
    R(bx+1,by-3,6,1,P.k);R(bx,by-2,1,2,P.k);R(bx+7,by-2,1,2,P.k);R(bx,by,8,6,P.k);R(bx+1,by+1,6,4,'#dfa868');R(bx+1,by+2,6,1,'#c69f72');R(bx+1,by+4,6,1,'#c69f72');
    R(bx+1,by-1,2,2,'#e8506c');R(bx+3,by-1,2,1,'#d9483b');R(bx+5,by-1,2,2,'#e8506c');R(bx+2,by-1,1,1,'#f4a7b9');}
}
// asleep: lying on the ground under a fur, head towards the fire, eyes shut, a little z rising
// asleep (Sisi, 11 Dec 2026: "why do they look so weird lying down"): the same figure as by day, laid on its back with the
// head towards the fire, eyes shut, a fur pulled up to the chin. The standing figure is painted once into a little canvas and
// turned by a quarter, so every pixel stays on the grid.
const caveSleepC={};
function caveSleepCv(F,P){if(caveSleepC[F.k])return caveSleepC[F.k];const h=CV_ART[F.k].m.length+1,cv=document.createElement('canvas');
  cv.width=24;cv.height=h;const cx=cv.getContext('2d'),keep=X;cx.imageSmoothingEnabled=false;
  try{X=cx;caveFig({F,x:12,y:h-1,act:'doze',face:1,noShadow:true,noProps:true},0,0);}finally{X=keep;}
  return caveSleepC[F.k]={cv,h};}
function caveLying(st,t,P){P=Object.assign({},P,{f:'#c69f72',F:'#d9c4a3',d:'#8a5a36'});   // one soft fawn hide to sleep under
  const F=st.F,{cv,h}=caveSleepCv(F,P),x=st.x,y=st.y,toR=st.face>0,len=h;
  X.globalAlpha=.25;ell(x,y+1,(len>>1)+2,3,'#13240f');X.globalAlpha=1;
  X.save();X.translate(x,y-5);X.rotate(toR?Math.PI/2:-Math.PI/2);X.drawImage(cv,-12,-(h>>1));X.restore();   // head towards the fire
  // the fur over the body, from the shoulders down: a soft mound with a lighter edge
  const head=F.kid?10:11,bx0=toR?x-(len>>1)-1:x-(len>>1)+head,bx1=toR?x+(len>>1)-head+1:x+(len>>1)+1;
  const half=F.kid?5:6,n=bx1-bx0;for(let i=bx0;i<bx1;i++){const e=Math.min(i-bx0,bx1-1-i),cut=e===0?2:e===1?1:0,tp=y-5-half+cut,bt=y-5+half-cut;   // a straight-sided fur, as long as the body, corners rounded
    R(i,tp,1,bt-tp+1,P.k);if(e>0){R(i,tp+1,1,bt-tp-1,P.f);R(i,tp+1,1,1,P.F);}}
  // a shaggy fringe along the long edge and the stitched hem at the foot, like Bela's dress (Vera: not a loaf)
  for(let i=bx0+2;i<bx1-2;i+=2){R(i,y-5+half,1,1,P.d);R(i,y-4+half,1,1,P.k);}   // tufts hang over the edge
  const ft=toR?bx0+2:bx1-3;for(let j=-half+3;j<=half-3;j+=2)R(ft,y-5+j,1,1,'#f6ead2');
     // the fur's turned-down edge under the chin
  // one Z at a time, beside and above the head, drifting up (Vera)
  const hx=toR?x+(len>>1)-5:x-(len>>1)+5,turn=Math.floor(t/1.6)%3,me=CV_FAM.indexOf(F);
  if(turn===me){const zz=(t/1.6)%1,zx=hx+(toR?3:-8)+Math.round(zz*3)*(toR?1:-1),zy=y-23-Math.round(zz*8);if(zz<.75||Math.floor(t*10)%2)caveZ(zx,zy,P.k);}}
const CV_Z=['#####','...#.','..#..','.#...','#####'];
function caveZ(x,y,k){CV_Z.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(x+i-1,y+j-1,3,3,k);}));CV_Z.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(x+i,y+j,1,1,'#fffdf7');}));}
// the camp: a ring of stones, a fire that moves, smoke; the lean-to; logs to sit on
// the campfire (Sisi, 11 Dec 2026: "schöner gestalten"): a ring of stones, two logs crossed over a bed of embers, flames
// made of three tongues that flicker at 10 frames a second (hot white and yellow at the heart, orange, red at the edges),
// a warm dithered pool of light on the grass, sparks and smoke rising
function caveFireDraw(t){const {x,y}=CV_FIRE,sh=c=>c,K='#2a2430',f=Math.floor(t*10);
  // bigger since 24 Dec 2026 (Sisi: "small, weak glow"); its light on people, tent and trees is wdNight in 03-forest.js
  R(x-15,y-5,31,12,'#5a3420');ell(x,y+1,17,7,'#5a3420');ell(x,y+1,14,5,'#3b2a22');   // the trodden, sooty ground
  // the stones, back half first (the front half is drawn after the flames so they sit inside the ring)
  const stones=[[-15,0,0],[-12,-4,1],[-6,-6,2],[0,-7,0],[6,-6,1],[12,-4,2],[15,0,0],[-12,4,2],[-6,6,1],[0,7,0],[7,6,2],[12,4,1]],SC=[['#9f9ca2','#cfd6da'],['#8f8a96','#b5aa93'],['#7a7480','#9f9ca2']];
  const stone=([dx,dy,v])=>{const sx=x+dx,sy=y+dy;R(sx-2,sy-3,5,1,K);R(sx-3,sy-2,7,4,K);R(sx-2,sy+2,5,1,K);R(sx-2,sy-2,5,4,SC[v][0]);R(sx-2,sy-2,3,1,SC[v][1]);R(sx+2,sy+1,1,1,'#5a5560');if(dy<=0)R(sx-1,sy+1,3,1,'#f2a03a');};   // round, lit from the fire
  stones.filter(s=>s[1]<=0).forEach(stone);
  // embers under the logs, glowing in a slow pulse
  R(x-9,y-2,19,5,K);R(x-8,y-2,17,4,'#6b2a22');for(let i=0;i<16;i++){const ex=x-8+((i*5+f)%17),ey=y-2+((i*3)%4);R(ex,ey,1,1,(i+f)%3?'#d9483b':'#f2a03a');}
  // logs crossed, their cut ends light
  const log=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const px=Math.round(x0+(x1-x0)*i/n),py=Math.round(y0+(y1-y0)*i/n);R(px,py-1,1,5,K);}
    for(let i=1;i<n;i++){const px=Math.round(x0+(x1-x0)*i/n),py=Math.round(y0+(y1-y0)*i/n);R(px,py,1,3,'#6b4430');if(i%3)R(px,py,1,1,'#8a5a36');}
    R(x0-1,y0-1,3,5,K);R(x0,y0,1,3,'#dfa868');R(x1-1,y1-1,3,5,K);R(x1,y1,1,3,'#dfa868');};
  log(x-11,y+1,x+8,y-5);log(x-8,y-5,x+11,y+1);
  // the flames: a tall one, two beside it, two small ones at the rim
  const T=[{dx:0,h:23+(f%4),w:6},{dx:-5,h:15+((f+1)%4),w:3.6},{dx:5,h:16+((f+2)%5),w:3.6},{dx:-9,h:7+((f+3)%3),w:2},{dx:9,h:6+(f%3),w:2}],H=28;
  for(let r=0;r<H;r++){const wob=Math.round(Math.sin(r*.6+f*1.7)*Math.min(2.2,r/6)),py=y-3-r;
    for(let dx=-13;dx<=13;dx++){let heat=0;
      T.forEach(q=>{if(r>=q.h)return;const hw=q.w*Math.pow(1-r/q.h,.6)+.3,d=Math.abs(dx-q.dx-wob)/hw;if(d<1)heat=Math.max(heat,(1-d)*.7+(1-r/q.h)*.45);});
      if(!heat)continue;R(x+dx,py,1,1,heat>.92?'#fff6c8':heat>.68?'#ffd23f':heat>.4?'#f2a03a':'#d9483b');}}
  if(caveRoast&&caveRoast.until>performance.now())caveSpit(x,y,t,caveRoast.k,sh);
  stones.filter(s=>s[1]>0).forEach(stone);
  // sparks drifting up and fading, smoke above
  // sparks: born 2 px, shrinking from yellow to orange to red inside the light (Vera)
  for(let i=0;i<6;i++){const u=((t*.45+i/6)%1),sx=Math.round(x+Math.sin(t*1.7+i*2.3)*(4+u*5)+(i%3-1)*4),sy=Math.round(y-20-u*34);
    if(u<.3){R(sx,sy,2,2,'#ffd23f');R(sx,sy,1,1,'#fff6b0');}else if(u<.6)R(sx,sy,1,1,'#f2a03a');else if(u<.85)R(sx,sy,1,1,'#d9483b');}
  // smoke: three puffs that grow as they rise, pale grey then grey-lilac, at least 3x3
  for(let i=0;i<3;i++){const u=((t*.3+i/3)%1),sx=Math.round(x+u*6+(i%2?1:-1)+(Math.floor(u*6)%2)),sy=Math.round(y-40-u*26);   // each puff drifts a pixel sideways in turn (Vera)
    if(u>.05&&u<.9){const [w,h]=u<.35?[3,3]:u<.65?[4,4]:[5,4],x0=sx-(w>>1),y0=sy-(h>>1);R(x0,y0,w,h,u<.35?'#cfd6da':'#9f9ca2');R(x0,y0+h-1,w,1,'#9f9ca2');R(x0+w-1,y0,1,h,'#9f9ca2');if(w>3){R(x0,y0,1,1,'#9f9ca2');}}}}   // solid puffs 3x3, 4x4, 5x4, their lower-right edge grey-lilac
// the spit: two forked sticks either side of the fire, a pole across, the meat on it turning (its darker seam rolls round)
const CV_SPIT={boar:['...kkkkk...','..kLLMMMk..','.kLLMMMMDkk','.kLMMMMMDWk','.kMMMMMMDkk','..kMMMMDk..','...kkkkk...'],
  rabbit:['.kkkk...','kLMMMkkk','kMMMDkWk','.kkkkkkk']};
function caveSpit(x,y,t,k,sh){const K='#2a2430',A=CV_SPIT[k]||CV_SPIT.boar,w=A[0].length,h=A.length,py=y-16,roll=Math.floor(t*2.5)%3;
  [-17,16].forEach(dx=>{R(x+dx-1,py-1,3,y-py+1,K);R(x+dx,py,1,y-py,sh('#8a5a36'));R(x+dx-2,py-3,2,3,K);R(x+dx+1,py-3,2,3,K);R(x+dx-1,py-2,1,1,sh('#8a5a36'));R(x+dx+1,py-2,1,1,sh('#8a5a36'));});   // forked sticks
  R(x-19,py-1,38,3,K);R(x-18,py,36,1,sh('#6b4430'));R(x-12,py,3,1,sh('#8a5a36'));R(x+8,py,3,1,sh('#8a5a36'));   // the pole
  const P={k:K,L:sh('#dfa868'),M:sh('#a8582a'),D:sh('#7a3a18'),W:sh('#fff6e0')},x0=x-(w>>1),y0=py-(h>>1);
  A.forEach((r,j)=>{for(let i=0;i<w;i++){let c=r[i];if(c==='.')continue;if(c==='M'&&j===1+roll+(k==='rabbit'?0:1)&&i%3!==roll)c='D';R(x0+i,y0+j,1,1,P[c]);}});}
// a tent of animal hides over poles, open towards the fire: k = its size (1 the big one)
function caveTent(x,y,h,flip){const K='#2a2430',D=(a,b,w,q,c)=>R(flip?x-a-w+1:x+a,y+b,w,q,c),ax=-Math.round(h*.42);
  X.globalAlpha=.25;ell(x+(flip?-4:4),y+1,Math.round(h*.95),3,'#13240f');X.globalAlpha=1;
  for(let j=0;j<h;j++){const l=ax-Math.round(j*.42),m=ax+Math.round(j*.36),e=ax+1+Math.round(j*1.32),yy=-h+j;   // inside, then the hide that slopes to the ground
    D(l,yy,m-l+1,1,j>h*.55?'#4a3830':'#3b2a22');D(m,yy,e-m+2,1,K);D(m+1,yy,e-m,1,(j+Math.floor(e/5))%7===6?'#a06c48':'#c69f72');if(j>2)D(m+1,yy,Math.max(1,Math.round((e-m)*.45)),1,'#dab78c');}
  [[.45,.62,5],[.75,.5,6],[.8,.85,5]].forEach(([u,v,w])=>{const j=Math.round(h*u),m=ax+Math.round(j*.36),e=ax+Math.round(j*1.32),a=Math.round(m+(e-m)*v*.8);D(a,-h+j,w,3,'#bc966c');D(a,-h+j+3,w-1,1,'#a06c48');D(a+1,-h+j-1,w-2,1,'#bc966c');});   // spots of the fur
  for(let j=2;j<h;j+=3)D(ax+1+Math.round(j*.36),-h+j,1,1,'#f6ead2');   // stitches along the opening
  {const a=ax+Math.round(h*.36),b=ax+Math.round(h*1.32);for(let i=a;i<=b;i+=2)D(i,0,1,1+(i%4?0:1),'#8a5a36');}   // a ragged hem
  for(let j=0;j<h+5;j++){D(ax+3-Math.round(j*.42)-1,-h-4+j,3,1,K);D(ax+3-Math.round(j*.42),-h-4+j,1,1,'#8a5a36');}   // the two poles cross at the top
  for(let j=0;j<h+5;j++){D(ax-3+Math.round(j*.36)-1,-h-4+j,3,1,K);D(ax-3+Math.round(j*.36),-h-4+j,1,1,'#a06c48');}
  D(ax-2,-h,5,2,'#dab78c');D(ax-2,-h+1,5,1,'#8a5a36');   // tied with hide
  const w=Math.round(h*.5);D(ax-Math.round(w*.6),-2,w,2,'#dfa868');D(ax-Math.round(w*.6),-1,w,1,'#a06c48');}   // a fur to sleep on
// a drying rack: two hides over a pole
function caveRack(){const {x,y}=CV_RACK,K='#2a2430';X.globalAlpha=.25;ell(x,y+1,16,2,'#13240f');X.globalAlpha=1;
  [-14,13].forEach(d=>{R(x+d-1,y-25,4,26,K);R(x+d,y-24,2,24,'#8a5a36');R(x+d,y-24,1,24,'#a06c48');R(x+d-2,y-27,2,3,K);R(x+d+2,y-27,2,3,K);});
  R(x-18,y-23,37,4,K);R(x-17,y-22,35,2,'#8a5a36');R(x-17,y-22,35,1,'#bc966c');
  [[-9,11,'#c69f72','#dab78c'],[2,9,'#a06c48','#c69f72']].forEach(([a,w,c,l],i)=>{const h=13-i*2;for(let j=0;j<h;j++){const n=j<2?1:j>h-4?(j-h+4):0;R(x+a+n-1,y-20+j,w-n*2+2,1,K);R(x+a+n,y-20+j,w-n*2,1,c);R(x+a+n,y-20+j,Math.max(1,(w>>1)-n),1,l);}
    R(x+a-1,y-20+h-4,2,4,K);R(x+a+w-1,y-20+h-4,2,4,K);R(x+a+2,y-16,2,2,'#8a5a36');R(x+a+w-4,y-13,2,1,'#8a5a36');R(x+a+1,y-22,1,2,'#f6ead2');R(x+a+w-2,y-22,1,2,'#f6ead2');});}
// what they work with: two spears and a stone axe against a block of wood
function caveTools(){const {x,y}=CV_TOOLS,K='#2a2430';X.globalAlpha=.25;ell(x,y+1,9,2,'#13240f');X.globalAlpha=1;
  [[-5,.22],[-1,.1]].forEach(([d,q])=>{for(let j=0;j<25;j++)R(x+d+Math.round(j*q)-1,y-1-j,3,1,K);for(let j=0;j<25;j++)R(x+d+Math.round(j*q),y-1-j,1,1,'#a06c48');const tx=x+d+Math.round(25*q);R(tx-1,y-30,3,5,K);R(tx,y-32,1,3,K);R(tx,y-30,1,4,'#cfd6da');R(tx-1,y-28,1,2,'#9f9ca2');});
  R(x-6,y-8,13,9,K);R(x-5,y-7,11,7,'#6b4430');R(x-5,y-7,11,2,'#dab78c');R(x-5,y-5,2,5,'#8a5a36');R(x-3,y-7,6,1,'#bc966c');   // the block
  for(let j=0;j<10;j++)R(x+3+Math.round(j*.6)-1,y-6-j,3,2,K);for(let j=0;j<10;j++)R(x+3+Math.round(j*.6),y-6-j,1,1,'#bc966c');R(x+5,y-19,8,6,K);R(x+6,y-18,6,4,'#9f9ca2');R(x+6,y-18,4,1,'#cfd6da');R(x+8,y-18,2,4,'#dfa868');}
// bones from old meals: a skull with tusks and a few ribs
function caveBones(){const {x,y}=CV_BONES,K='#2a2430',B='#f6ead2',S='#d9c4a3';X.globalAlpha=.2;ell(x+2,y+1,14,2,'#13240f');X.globalAlpha=1;
  R(x-9,y-8,9,7,K);R(x-10,y-6,11,4,K);R(x-8,y-7,7,5,B);R(x-9,y-5,9,2,B);R(x-8,y-3,7,1,S);R(x-7,y-5,2,2,K);R(x-3,y-5,2,2,K);R(x-6,y-2,5,2,K);R(x-5,y-2,3,1,S);R(x-11,y-4,2,3,B);R(x+1,y-4,2,3,B);
  [0,4,8].forEach((d,i)=>{for(let j=0;j<8-i;j++){const a=Math.round(Math.sin(j/(8-i)*2.6)*3);R(x+5+d+a-1,y-j-1,3,2,K);}for(let j=0;j<8-i;j++){const a=Math.round(Math.sin(j/(8-i)*2.6)*3);R(x+5+d+a,y-j-1,1,1,j%3?B:S);}});}
function caveLogDraw(i){const [x,y]=CV_LOGS[i];X.globalAlpha=.22;ell(x,y+1,11,2,'#13240f');X.globalAlpha=1;R(x-9,y-5,19,6,'#2a2430');R(x-8,y-4,17,4,'#8a5a36');R(x-8,y-4,17,1,'#bc966c');R(x-8,y-1,17,1,'#5a3420');R(x-4,y-3,4,1,'#6b4430');R(x+7,y-4,3,4,'#dab78c');R(x+8,y-3,1,2,'#a06c48');}
/* the camp's things never move or change: each is drawn once into its own little picture, then only copied (27 Dec 2026:
   tents, rack and bones were laid pixel by pixel every frame, on a slowed phone the forest was the slowest place) */
const CV_MEMO={};
function caveMemo(k,x0,y0,w,h,fn){let c=CV_MEMO[k];
  if(!c){c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d'),keep=X;cx.translate(-x0,-y0);X=cx;try{fn();}finally{X=keep;}CV_MEMO[k]=c;}
  X.drawImage(c,x0,y0);}
function caveItems(t,nb){const M=(k,o,l,u,r,b,fn)=>()=>caveMemo(k,o.x-l,o.y-u,l+r,u+b,fn);
  const L=[{y:CV_FIRE.y,d:()=>caveFireDraw(t)},{y:CV_HUT.y,d:M('hut',CV_HUT,40,40,44,8,()=>caveTent(CV_HUT.x,CV_HUT.y,30))},{y:CV_HUT2.y,d:M('hut2',CV_HUT2,30,30,26,8,()=>caveTent(CV_HUT2.x,CV_HUT2.y,20,true))},
    {y:CV_RACK.y,d:M('rack',CV_RACK,22,32,24,6,caveRack)},...(smBuilt()?[]:[{y:CV_TOOLS.y,d:M('tools',CV_TOOLS,12,36,18,6,caveTools)}]),{y:CV_BONES.y,d:M('bones',CV_BONES,16,14,24,6,caveBones)}];
  CV_LOGS.forEach((l,i)=>L.push({y:l[1]-2,d:()=>caveMemo('log'+i,l[0]-14,l[1]-9,28,14,()=>caveLogDraw(i))}));
  caveAll().forEach(st=>L.push({y:st.y+(st.act==='sit'||st.act==='sleep'?1:0),d:()=>caveFig(st,t,nb)}));return L;}
function caveBlocked(x,y){return Math.hypot(x-CV_FIRE.x,(y-CV_FIRE.y)*2)<17||[[CV_HUT,-24,28],[CV_HUT2,-18,16],[CV_RACK,-16,16],...(smBuilt()?[]:[[CV_TOOLS,-7,8]]),[CV_BONES,-11,14]].some(([o,a,b])=>x>o.x+a&&x<o.x+b&&y>o.y-4&&y<o.y+2)||CV_LOGS.some(([lx,ly])=>Math.abs(x-lx)<10&&Math.abs(y-ly+1)<2);}
// speaking: tap one, or now and then one says something by itself
let caveSays={};
function caveFigAt(lx,ly){return caveAll().filter(st=>lx>=st.x-10&&lx<=st.x+10&&ly>=st.y-(st.F.kid?18:28)&&ly<=st.y+3).map(st=>({st,d:Math.hypot(lx-st.x,ly-st.y+(st.F.kid?9:14))})).sort((a,b)=>a.d-b.d).map(q=>q.st)[0];}   /* where two overlap, the one whose middle is nearest to the finger (27 Dec 2026: with 'the one in front wins' a tap on Kiko passing behind Bela went to Bela) */
/* the hunt's catch goes to the camp (21 Dec 2026: since the grill takes only fish the meat had no use). Tap one of them with a
   boar ham or a rabbit leg in your bag: you walk over, they take one piece to their fire and give you what the grill paid. A spit
   turns over the fire for a while, on this device only. Nothing new is stored: the bag loses the piece, the wallet gains the coins. */
const CV_GIVE={arn:(n,c)=>'"Feast!" Arn holds the '+n+' up high. '+c+' coins for you.',
  bela:(n,c)=>'Bela puts the '+n+' by the fire. '+c+' coins for you.',
  kiko:(n,c)=>'Kiko claps and runs the '+n+' to the fire. '+c+' coins!'};
const CV_ASK={arn:'"Meat? Fire good!" Arn pats the log beside him.',bela:'Bela sniffs the air. "You hunt? Bring. We cook."',kiko:'Kiko points at your bag. "Meat! Fire! Please!"'};
let caveRoast=null;   // {k, until}: the spit over the fire after a gift
function caveMeat(){try{const m=wdBag().m;return m.boar>0?'boar':m.rabbit>0?'rabbit':'';}catch(e){return '';}}
function caveGive(F){const k=caveMeat();if(!k)return false;const b=wdBag();b.m[k]--;wdSave();
  const c=WD_MEAT[k].coin,now=performance.now();const w=wallet();w.n+=c;saveWallet();try{Sfx.coin(true);coinBtn.classList.remove('bump');void coinBtn.offsetWidth;coinBtn.classList.add('bump');}catch(e){}   /* like the elves: no '+12' pop over their bubble */
  caveSays[F.k]={t:CV_GIVE[F.k](WD_MEAT[k].n.toLowerCase(),c),until:now+6000,n:((caveSays[F.k]&&caveSays[F.k].n)||0)+1,at:now};
  caveRoast={k,until:now+90000};return true;}
function caveTap(lx,ly){const st=caveFigAt(lx,ly);if(!st)return false;const F=st.F,n=((caveSays[F.k]&&caveSays[F.k].n)||0)+1;
  if(st.act!=='sleep'&&caveMeat()){   // you bring them meat: walk up first, unless you stand right there
    if(Math.hypot(st.x-av.x,st.y-av.y)<34){caveGive(F);return true;}
    wdGo(st.x+(av.x<st.x?-14:14),st.y+3,()=>{const q=caveAt(F);if(q.act!=='sleep')caveGive(F);},true);return true;}
  const txt=st.act==='sleep'?F.n+' is asleep. The fire crackles.':F.lines[(n+Math.floor(townNow()/97))%F.lines.length];
  caveSays[F.k]={t:txt,until:performance.now()+4600,n,at:performance.now()};try{Sfx.paper(.3);}catch(e){}return true;}
function caveBubbles(items){const now=performance.now(),slot=Math.floor(townNow()/50),all=caveAll();   // one bubble at a time: the one you tapped last, else now and then one by itself
  let best=null;all.forEach(st=>{const s=caveSays[st.F.k];if(s&&s.until>now&&(!best||s.at>best.s.at))best={st,s};});
  let st=best&&best.st,t=best&&best.s.t;if(!st){const q=all[slot%3];if(q.act!=='sleep'&&townNow()%50<4){st=q;t=caveMeat()&&slot%2?CV_ASK[q.F.k]:q.F.lines[slot%q.F.lines.length];}}
  if(st&&t)items.push({id:'cave-'+st.F.k,x:st.x,y:st.y-(st.F.kid?-10:0),t,lift:7});}
function caveTags(){const now=performance.now();return caveAll().filter(st=>caveSays[st.F.k]&&caveSays[st.F.k].until>now)   // only whoever is speaking (Vera: tags hid the others)
  .map(st=>({id:'cave-'+st.F.k,name:st.F.n,x:st.x,y:st.y-(st.F.kid?-10:0)}));}
window.__cave=()=>caveAll().map(st=>({k:st.F.k,x:st.x,y:st.y,act:st.act||'walk',walk:!!st.walk}));
window.__caveSpot=k=>{const st=caveAll().find(s=>s.F.k===k);return st?[(RX+st.x)*S,(RY+st.y-14)*S]:null;};
window.__caveMeat=(boar,rabbit)=>{const b=wdBag();b.m.boar=boar|0;b.m.rabbit=rabbit|0;wdSave();return b.m;};   // tests fill the bag
window.__caveRoast=()=>!!(caveRoast&&caveRoast.until>performance.now())&&caveRoast.k;
window.__caveSaid=k=>caveSays[k]&&caveSays[k].until>performance.now()?caveSays[k].t:null;
window.__caveSame=()=>{const pic=raw=>{const c=document.createElement('canvas');c.width=40*16;c.height=40*16;const cx=c.getContext('2d'),keep=X;caveRaw=raw;   /* tests: the cached poses look exactly like the pixels laid one by one */
  try{X=cx;let n=0;CV_FAM.forEach((F,i)=>['stand','sit','doze','play',''].forEach(act=>[0,1].forEach(back=>[1,-1].forEach(face=>[0,.07,.21,.33].forEach(t=>{const q=n++;caveFig({F,x:20+40*(q%16),y:34+40*Math.floor(q/16),act,walk:!act,back:!!back,face},t,0);})))));}finally{X=keep;caveRaw=false;}
  return cx.getImageData(0,0,c.width,c.height).data;};const a=pic(true),b=pic(false);let d=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])d++;return d;};
window.__caveHits=()=>caveAll().every(st=>{const h=caveFigAt(st.x,st.y-(st.F.kid?9:14));return !!h&&h.F.k===st.F.k;});   // tests: a tap on each one reaches that one
window.__caveOpen=()=>{const bad=[];CV_FAM.forEach(F=>F.way.concat([F.sleep]).forEach(([x,y])=>{if(forestBlocked(x,y))bad.push([F.k,x,y]);}));return bad;};
window.__caveVisit=(x,y)=>{if(!(scene==="house"&&hroom===4))enterForest();av.x=x||92;av.y=y||204;av.target=null;wdCam=null;};   // tests and screenshots: stand by the camp
window.__caveMap=st=>{const w=wdWorld(),out=[];for(let y=100;y<WD_H;y+=st){let r='';for(let x=8;x<WD_W-8;x+=st){let c=forestBlocked(x,y)?'#':'.';const tr=w.T.some(t=>Math.abs(t.x-x)<st/2+6&&t.y-y>-4&&t.y-y<30);if(c==='.'&&tr)c='t';r+=c;}out.push(r);}return out.join('\n');};

/* ---------- forest elves (Sisi, 11 Dec 2026: "Da sollen auch so Waldelfen sein manchmal").
   Sometimes, not always: in about one town hour in three, and every evening at dusk, two or three little elves in leaf hoods
   drift between the trees round the clearing and the meadow, a faint glow about them. Shy: come close and they vanish in a puff
   of sparkles, to turn up a little way off. Tap one from a distance: it waves; once a day one leaves you a few coins.
   When and where comes from the clock, so friends in the forest see them together. Nothing is sent anywhere. ---------- */
const ELF_SPOTS=[[64,634],[170,630],[116,592],[70,556],[190,470],[160,410],[130,330],[126,262],[98,232],[182,190]];
const ELF_MAP=['....k....','...kgk...','..kgGgk..','.kgggggk.','kgkssskgk','sksesesks','.ksssssk.','..kkkkk..','.ktttttk.','kstttttsk','.ktttttk.','..kbkbk..','..kk.kk..'];
const ELF_LINES=['The elf giggles and waves.','A tiny bow, then a wink.','It whispers something to a leaf.','It holds a finger to its lips: shh.','It points at the tallest tree and smiles.'];
const elfGone={};   // on this device: an elf that fled stays away a few seconds
let elfSay=null;
function elfOut(){const now=townNow(),slot=Math.floor(now/TOWN_H),h=(now%TOWN_DAY)/TOWN_H;
  const r=rng(slot*7919+13)();return (h>=18&&h<21)||r<.34;}   // dusk every day, otherwise one hour in three
function elfAll(){if(!elfOut())return [];const now=townNow(),slot=Math.floor(now/TOWN_H),g=rng(slot*104729+7),n=2+Math.floor(g()*2),out=[];
  for(let i=0;i<n;i++){const sp=ELF_SPOTS[Math.floor(g()*ELF_SPOTS.length)],ph=g()*6.28,sp2=.35+g()*.3,k='e'+i;
    const t=now*sp2+ph,x=Math.round(sp[0]+Math.sin(t)*26+Math.sin(t*2.3)*6),y=Math.round(sp[1]+Math.cos(t*.7)*14);
    if(elfGone[k]&&elfGone[k].until>performance.now())continue;
    out.push({k,x,y,face:Math.cos(t)>0?1:-1,hue:i});}
  return out;}
function elfDraw(e,t,nb){const hoods=[['#5c9a3c','#8fd17c'],['#4796a8','#a8e0da'],['#b97a8c','#f4a7b9']][e.hue%3],bob=Math.round(Math.sin(t*3+e.x)*2),top=e.y-16+bob;
  X.globalAlpha=.2;ell(e.x,e.y+1,4,1,'#13240f');X.globalAlpha=1;   // its glow at night: a small pool of light on the ground (wdNight)
  const P={k:'#2a2430',g:hoods[0],G:hoods[1],s:'#fde4d0',e:'#2a2430',t:'#4f9e43',b:'#6b4430'};
  ELF_MAP.forEach((r,j)=>{for(let i=0;i<9;i++){const c=r[i];if(c==='.')continue;R(e.x-4+(e.face<0?8-i:i),top+j,1,1,P[c]);}});
  for(let q=0;q<3;q++){const u=((t*.8+q/3+e.x*.01)%1),sx=e.x-e.face*(6+Math.round(u*10)),sy=top+5+Math.round(Math.sin(u*9+q)*3);if(u<.4){R(sx,sy-1,1,3,'#a8e0da');R(sx-1,sy,3,1,'#a8e0da');R(sx,sy,1,1,'#ffffff');}else if(u<.8)R(sx,sy,1,1,'#a8e0da');}}   // sparkles shrink instead of fading   // a trail of little mint sparkles behind it
function elfItems(t,nb){return elfAll().map(e=>({y:e.y,d:()=>elfDraw(e,t,nb)}));}
// shy: you come within reach, it vanishes in a puff and comes back a little later somewhere along its path
function elfTick(){elfAll().forEach(e=>{if(Math.hypot(e.x-av.x,e.y-av.y)<30){elfGone[e.k]={until:performance.now()+7000};
  for(let n=0;n<10;n++)wdParts.push({kind:'puff',x:e.x+(Math.random()-.5)*8,y:e.y-8+(Math.random()-.5)*8,vx:(Math.random()-.5)*20,vy:-10-Math.random()*10,age:0,life:.6});
  try{Sfx.paper(.2);}catch(ex){}}});}
function elfTap(lx,ly){const e=elfAll().find(q=>Math.abs(lx-q.x)<9&&ly>q.y-22&&ly<q.y+3);if(!e)return false;
  let txt=ELF_LINES[Math.floor(townNow()/7+e.hue)%ELF_LINES.length];const day=new Date().toISOString().slice(0,10);
  let got='';try{got=localStorage.getItem('garden-elf-day')||'';}catch(ex){}
  if(got!==day){try{localStorage.setItem('garden-elf-day',day);}catch(ex){}const w=wallet();w.n+=3;saveWallet();txt='The elf leaves three shiny coins at your feet, then hides.';try{Sfx.coin(true);}catch(ex){}}
  elfSay={k:e.k,t:txt,until:performance.now()+4200};return true;}
function elfBubbles(items){if(!elfSay||elfSay.until<performance.now())return;const e=elfAll().find(q=>q.k===elfSay.k);if(e)items.push({id:'elf',x:e.x,y:e.y+14,t:elfSay.t,lift:0});}   // an elf is half a person high: the tail right above its hood
window.__elves=()=>elfAll().map(e=>({k:e.k,x:e.x,y:e.y}));
window.__elvesOut=on=>{townOff=0;if(on===undefined)return elfOut();for(let k=0;k<400;k++){if(elfOut()===on)return true;townOff+=TOWN_H;}return false;};
window.__elfSpot=k=>{const e=elfAll().find(q=>q.k===k);return e?[(RX+e.x)*S,(RY+e.y-8)*S]:null;};
window.__elfSaid=()=>elfSay&&elfSay.until>performance.now()?elfSay.t:null;
window.__cavePreview=()=>{const cv=document.createElement('canvas');cv.width=120;cv.height=36;const keep=X;X=cv.getContext('2d');
  try{CV_FAM.forEach((F,i)=>caveFig({F,x:14+i*26,y:33,act:'stand',face:1},0,0));const r=FOLK.find(f=>f.k==='marta');
    if(r)drawAvatar(X,100,33,r.look,{raw:true});}finally{X=keep;}return cv.toDataURL();};
