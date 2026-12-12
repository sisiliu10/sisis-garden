/* ---------- the Neanderthals in the forest (Sisi, 11 Dec 2026: "Im Wald sollen so Neandertaler rumlaufen").
   A small family camps on the meadow's east side: a fire ringed with stones, a lean-to of poles and hides, logs to sit on.
   Arn (the big one, a club), Bela (a basket, she gathers) and little Kiko. Like the town's residents everything comes from
   the clock, so everyone online sees them in the same place doing the same thing; at night they sleep by the fire.
   Tap one: a gesture and a few words (never mocking: they are clever people with a different life). Nothing is stored. ---------- */
const CV_FIRE={x:420,y:160},CV_HUT={x:456,y:140},CV_SP=13;   // in the open upper meadow, clear of the trees
const CV_LOGS=[[400,168],[440,170],[420,180]];
const CV_FAM=[
  {k:'arn',n:'Arn',hair:'#3b2a22',hairL:'#6b4430',beard:1,big:1,fur:['#6b4430','#a06c48','#3b2a22'],sleep:[374,188],
   way:[[396,176,40,'sit'],[330,130,24,'look'],[300,190,22,'look'],[380,180,12,'stand']],
   lines:['Arn taps his chest. "Arn."','Arn points at the boars. "Fast. Very fast."','Arn holds out his club for you to see. Then he takes it back.','"Fire good," says Arn, and means it.','Arn shows you the scar on his arm. A big story, told with his hands.']},
  {k:'bela',n:'Bela',hair:'#8a5a36',hairL:'#cf7652',long:1,fur:['#c96f6f','#e9b9a9','#6b4430'],sleep:[456,180],
   way:[[440,177,34,'sit'],[250,122,26,'pick'],[270,180,26,'pick'],[360,192,10,'stand']],
   lines:['Bela holds up a berry. "Red one. Good."','Bela hums something very old.','"You. Garden. Grow things?" Bela looks impressed.','Bela shows you a flint, sharp as glass.','Bela smells the air. "Snow soon."']},
  {k:'kiko',n:'Kiko',hair:'#3b2a22',hairL:'#6b4430',kid:1,fur:['#4f9e43','#8fd17c','#2f7a3a'],sleep:[420,192],
   way:[[420,188,26,'sit','back'],[492,168,14,'play'],[380,196,14,'play'],[452,190,10,'stand']],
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
const CV_ART={arn:{m:['.......k.kk..k......','.....kkhkhhkkhkk....','....khhhhHHhhhhhk...','...khhHhhhhhhhhhhk..','..khhhhhhhhhhhhhhhk.','..khhkSSSSSSSSkhhhk.','..khhsskssssksshhhk.','..khhsssssSssssshhk.','..khhhssSSSSsshhhhk.','.khhhhhhkkkkhhhhhhhk','.khhhhhhhhhhhhhhhhhk','kshhhhhhhhhhhhhhhhsk','ksshhhhhhhhhhhhhhssk','kSsskhhhhhhhhhhksssk','kSsskfFffdfffFfksssk','.kssfFfdffffdffkSsk.','.kSskffffffdfffkssk.','..kskfdffffffdfkkk..','..kkkffffdffffffk...','....kffffffffffk....','....kdffkkkkfffk....','....kSsk....kSsk....','...kSssk....kssSk...','...kSsk......kssk...','..kSSsk......ksSSk..','..kkkkk......kkkkk..'],face:[5,8],eye:6,leg:21},
  bela:{m:['.......kkkkk........','.....kkhhHhhkk......','....khhHhhhhhhk.....','...khhhhhhhhhhhk....','...khhhSSSSShhhk....','...khhSsssssShhk....','...khhsksssksshhk...','...khhsssssssShhk...','...khhssSSSsshhhk...','...khhhSsssShhhhk...','..khhhhhSssShhhhhk..','..khhhsrFrFrshhhhk..','.kshhhssssssshhhsk..','.kssskfFfffffkksssk.','.kSsskffdfffdfkkSsk.','..kskffffffffffkksk.','..kkkffdffffdfffkk..','....kfffffffffffk...','....kffdfffffdffk...','....kkfffffffffkk...','.....kSsk...kSsk....','.....kssk...kssk....','....kSssk...kssSk...','....kkkkk...kkkkk...'],face:[4,11],eye:6,leg:20},   // Sisi, 12 Dec: "looks weird": a soft face, long hair, a bead necklace
  kiko:{m:['.......k.kk.........','.....kkhkhhkk.......','....khhhHHhhhk......','...khhhhhhhhhhk.....','...khkSSSSSSkhk.....','...khsskssksshk.....','...khssssssssk......','....kssSSSssk.......','...kskkfFffkksk.....','...kssfffdfffsk.....','....kkffffffkk......','....kffdfffffk......','....kSsk..kSsk......','...kSSsk..ksSSk.....','...kkkkk..kkkkk.....'],face:[4,7],eye:5,leg:12}};
function cavePal(F,nb){const sh=c=>c;   // like the avatars, the figures are not darkened at dusk
  return {k:sh('#2a2430'),h:sh(F.hair),H:sh(F.hairL),s:sh('#cf9670'),S:sh('#a06c48'),f:sh(F.fur[0]),F:sh(F.fur[1]),d:sh(F.fur[2]),r:sh('#d9483b')};}
/* the cavefolk drawn like everyone else (Sisi, 12 Dec 2026: "the cave people look odd"): the game's own avatar figure, so they
   have the same head, proportions and walk as the residents and the players, dressed for the stone age: a fur, bare feet,
   wild long hair; Arn with a full beard and a club, Bela with a bead necklace and a basket, Kiko a child (clipped legs, like Pia). */
const CV_LOOK={arn:{skin:'#cf9670',hair:'long',hairColor:'#3b2a22',coat:'fur',top:'#8a5a36',shirt:'',bottom:'shorts',bottomColor:'#8a5a36',feet:'bare'},
  bela:{skin:'#eab892',hair:'long',hairColor:'#a06c48',coat:'fur',top:'#8a5a36',shirt:'',bottom:'shorts',bottomColor:'#8a5a36',feet:'bare'},
  kiko:{skin:'#cf9670',hair:'short',hairColor:'#3b2a22',coat:'fur',top:'#8a5a36',shirt:'',bottom:'shorts',bottomColor:'#8a5a36',feet:'bare'}};
function caveFig(st,t,nb){const F=st.F,look=CV_LOOK[F.k],x=st.x,y=st.y,c=X,sit=st.act==='sit';
  if(st.act==='sleep'){caveLying(st,t,cavePal(F,nb));return;}
  const fr=st.walk?[1,0,2,0][Math.floor(t*8+x)%4]:0,bob=st.act==='play'?Math.round(Math.abs(Math.sin(t*6+x))*2):0,bl=st.act==='doze'||((t+x)%4)<.12;
  const o={frame:fr,back:!!st.back,blink:bl,t,raw:true,sit,shadow:!st.noShadow},yy=y-bob;
  if(F.kid){c.save();c.beginPath();c.rect(x-12,yy-5,24,8);c.clip();drawAvatar(c,x,yy,look,o);c.restore();
    c.save();c.beginPath();c.rect(x-12,yy-44,24,39);c.clip();drawAvatar(c,x,yy+4,look,Object.assign({},o,{shadow:false}));c.restore();}
  else drawAvatar(c,x,yy,look,o);
  const ox=x-7,oy=(F.kid?yy+4:yy)-25,hc=look.hairColor,K='#2a2430',r=(a,b,w,h,col)=>R(ox+a,oy+b,w,h,col);
  // wild hair: tufts sticking out over the ears and on top
  r(4,-1,2,1,K);r(8,-1,2,1,K);r(4,0,2,1,hc);r(8,0,2,1,hc);r(6,-1,1,1,hc);
  if(!F.kid&&!sit)[[4,17],[9,18],[6,20],[10,21],[3,21]].forEach(([a,b])=>r(a,b,1,1,'#5e2c14'));   // spots on the hide
  if(!st.back){
    if(F.beard){r(2,9,10,5,K);r(3,9,8,4,hc);r(4,13,6,1,hc);r(5,14,4,1,K);r(6,10,2,1,'#a06c48');}   // a full beard round the mouth
    if(F.k==='bela'){[3,5,7,9].forEach((bx,i)=>r(bx+1,13,1,1,i%2?'#f6ead2':'#d9483b'));}   // a bead necklace
  }
  if(st.noProps)return;
  if(F.k==='arn'){const cx=ox+15,cy=oy+14;   // the club in his hand: a handle and a knotted head
    R(cx,cy-6,3,11,K);R(cx+1,cy-5,1,9,'#8a5a36');R(cx-1,cy-13,5,8,K);R(cx,cy-12,3,6,'#a06c48');R(cx,cy-12,1,1,'#dfa868');R(cx+2,cy-9,1,1,'#5a3420');}
  if(F.k==='bela'&&!sit){const bx=ox+12,by=oy+15;   // a woven basket with red berries
    R(bx,by,7,5,K);R(bx+1,by+1,5,3,'#dfa868');R(bx+1,by+2,5,1,'#c69f72');R(bx+1,by,2,1,'#e8506c');R(bx+4,by,2,1,'#d9483b');}
}
window.__cavePreview=()=>{const cv=document.createElement('canvas');cv.width=90;cv.height=36;const keep=X;X=cv.getContext('2d');
  try{CV_FAM.forEach((F,i)=>caveFig({F,x:14+i*30,y:33,act:'stand'},0,0));}finally{X=keep;}return cv.toDataURL();};
// asleep: lying on the ground under a fur, head towards the fire, eyes shut, a little z rising
// asleep (Sisi, 11 Dec 2026: "why do they look so weird lying down"): the same figure as by day, laid on its back with the
// head towards the fire, eyes shut, a fur pulled up to the chin. The standing figure is painted once into a little canvas and
// turned by a quarter, so every pixel stays on the grid.
const caveSleepC={};
function caveSleepCv(F,P){if(caveSleepC[F.k])return caveSleepC[F.k];const h=F.kid?24:30,cv=document.createElement('canvas');
  cv.width=24;cv.height=h;const cx=cv.getContext('2d'),keep=X;cx.imageSmoothingEnabled=false;
  try{X=cx;caveFig({F,x:12,y:h-2,act:'doze',face:1,noShadow:true,noProps:true},0,0);}finally{X=keep;}
  return caveSleepC[F.k]={cv,h};}
function caveLying(st,t,P){P=Object.assign({},P,{f:FUR.base,F:FUR.mid,d:FUR.dark});   // the fur is the same hide they wear by day
  const F=st.F,{cv,h}=caveSleepCv(F,P),x=st.x,y=st.y,toR=st.face>0,len=h;
  X.globalAlpha=.25;ell(x,y+1,(len>>1)+2,3,'#13240f');X.globalAlpha=1;
  X.save();X.translate(x,y-5);X.rotate(toR?Math.PI/2:-Math.PI/2);X.drawImage(cv,-12,-(h>>1));X.restore();   // head towards the fire
  // the fur over the body, from the shoulders down: a soft mound with a lighter edge
  const head=F.kid?10:11,bx0=toR?x-(len>>1)-1:x-(len>>1)+head,bx1=toR?x+(len>>1)-head+1:x+(len>>1)+1;
  const half=F.kid?5:6,n=bx1-bx0;for(let i=bx0;i<bx1;i++){const e=Math.min(i-bx0,bx1-1-i),cut=e===0?2:e===1?1:0,tp=y-5-half+cut,bt=y-5+half-cut;   // a straight-sided fur, as long as the body, corners rounded
    R(i,tp,1,bt-tp+1,P.k);if(e>0){R(i,tp+1,1,bt-tp-1,P.f);R(i,tp+1,1,1,P.F);}}
  // a fold across the middle and two spots, all from the hide's own ramp (Vera: not cookie chips)
  const mid=bx0+(n>>1);for(let j=-2;j<=2;j++)R(mid+(Math.abs(j)>1?1:0),y-5+j,1,1,P.F);R(bx0+3,y-5+half-1,2,1,P.d);R(bx1-5,y-5+half-1,2,1,P.d);   // spots low on the hem, never a face   // the fur covers the whole body, arms too
     // the fur's turned-down edge under the chin
  // one Z at a time, beside and above the head, drifting up (Vera)
  const hx=toR?x+(len>>1)-5:x-(len>>1)+5,turn=Math.floor(t/1.6)%3,me=CV_FAM.indexOf(F);
  if(turn===me){const zz=(t/1.6)%1,zx=hx+(toR?3:-8)+Math.round(zz*3)*(toR?1:-1),zy=y-23-Math.round(zz*8);X.globalAlpha=zz<.75?1:(1-zz)*4;caveZ(zx,zy,P.k);X.globalAlpha=1;}}
const CV_Z=['#####','...#.','..#..','.#...','#####'];
function caveZ(x,y,k){CV_Z.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(x+i-1,y+j-1,3,3,k);}));CV_Z.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(x+i,y+j,1,1,'#fffdf7');}));}
// the camp: a ring of stones, a fire that moves, smoke; the lean-to; logs to sit on
// the campfire (Sisi, 11 Dec 2026: "schöner gestalten"): a ring of stones, two logs crossed over a bed of embers, flames
// made of three tongues that flicker at 10 frames a second (hot white and yellow at the heart, orange, red at the edges),
// a warm dithered pool of light on the grass, sparks and smoke rising
function caveFireDraw(t,nb){const {x,y}=CV_FIRE,sh=c=>nb?mix(c,'#16214a',nb*.1375):c,K='#2a2430',f=Math.floor(t*10);
  // the light on the grass: a checker of warm pixels, denser near the fire, stronger at night
  const fl=(f%5===0)?1:0;   // the light on the grass: three soft bands, a little flicker
  if(nb){[[18,8,'#f2a03a',.04],[11,5,'#ffd23f',.1]].forEach(([rx,ry,c,a])=>{X.globalAlpha=a*nb;ell(x,y-1,rx+fl,ry,c);});X.globalAlpha=1;}   // only at dusk and night, warm amber (Vera)
  // the stones, back half first (the front half is drawn after the flames so they sit inside the ring)
  const stones=[[-11,0,0],[-8,-4,1],[-2,-5,2],[4,-5,0],[9,-3,1],[11,1,2],[7,4,0],[0,5,1],[-7,4,2]],SC=[['#9f9ca2','#cfd6da'],['#8f8a96','#b5aa93'],['#7a7480','#9f9ca2']];
  const sh2=c=>nb?mix(c,'#16214a',nb*.08):c,stone=([dx,dy,v])=>{const sx=x+dx,sy=y+dy;R(sx-1,sy-2,4,1,K);R(sx-2,sy-1,6,2,K);R(sx-1,sy+1,4,1,K);R(sx-1,sy-1,4,2,sh2(SC[v][0]));R(sx-1,sy-1,2,1,sh2(SC[v][1]));R(sx+2,sy,1,1,sh2('#5a5560'));if(dy<=0)R(sx-1,sy-1,1,1,'#f2d16b');};   // round, lit from the fire
  stones.filter(s=>s[1]<=0).forEach(stone);
  // embers under the logs, glowing in a slow pulse
  R(x-6,y-2,13,4,K);R(x-5,y-2,11,3,'#6b2a22');for(let i=0;i<9;i++){const ex=x-5+((i*5+f)%11),ey=y-2+((i*3)%3);R(ex,ey,1,1,(i+f)%3?'#d9483b':'#f2a03a');}
  // two logs crossed, their cut ends light
  const log=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const px=Math.round(x0+(x1-x0)*i/n),py=Math.round(y0+(y1-y0)*i/n);R(px,py-1,1,4,K);}
    for(let i=1;i<n;i++){const px=Math.round(x0+(x1-x0)*i/n),py=Math.round(y0+(y1-y0)*i/n);R(px,py,1,2,sh('#6b4430'));if(i%3===0)R(px,py,1,1,sh('#8a5a36'));}
    R(x0-1,y0-1,3,4,K);R(x0,y0,1,2,sh('#dfa868'));R(x1-1,y1-1,3,4,K);R(x1,y1,1,2,sh('#dfa868'));};
  log(x-8,y+1,x+6,y-3);log(x-6,y-3,x+8,y+1);
  // the flames
  const T=[{dx:0,h:13+(f%3),w:4.2},{dx:-3,h:8+((f+1)%3),w:2.6},{dx:3,h:9+((f+2)%4),w:2.6}],H=17;
  for(let r=0;r<H;r++){const wob=Math.round(Math.sin(r*.8+f*1.7)*Math.min(1.5,r/5)),py=y-3-r;
    for(let dx=-7;dx<=7;dx++){let heat=0;
      T.forEach(q=>{if(r>=q.h)return;const hw=q.w*Math.pow(1-r/q.h,.55)+.3,d=Math.abs(dx-q.dx-wob)/hw;if(d<1)heat=Math.max(heat,(1-d)*.7+(1-r/q.h)*.45);});
      if(!heat)continue;R(x+dx,py,1,1,heat>.95?'#fff6c8':heat>.72?'#ffd23f':heat>.45?'#f2a03a':'#d9483b');}}
  stones.filter(s=>s[1]>0).forEach(stone);
  // sparks drifting up and fading, smoke above
  for(let i=0;i<4;i++){const u=((t*.45+i*.27)%1),sx=Math.round(x+Math.sin(t*2+i*1.9)*3+(i-1.5)*2),sy=Math.round(y-12-u*30);if(u<.7){X.globalAlpha=1-u/.7;R(sx,sy,1,1,'#f2a03a');if(u<.3)R(sx,sy-1,1,1,'#ffd23f');X.globalAlpha=1;}}   // orange sparks that fade
  for(let i=0;i<3;i++){const u=((t*.35+i/3)%1),sx=Math.round(x+Math.sin(t*1.1+i*2)*2+u*6),sy=Math.round(y-24-u*24),r=2+Math.floor(u*3);X.globalAlpha=.5*Math.min(1,u*4)*(1-u);R(sx-r,sy-1,r*2,2,'#cfd6da');R(sx-r+1,sy-2,r*2-2,4,'#cfd6da');R(sx-r+1,sy-2,r,1,'#eef3f2');X.globalAlpha=1;}}
function caveHutDraw(nb){const {x,y}=CV_HUT,sh=c=>nb?mix(c,'#16214a',nb*.1375):c,K='#2a2430';
  // a lean-to: two crossed poles in front, a ridge pole back to the ground, a light hide stretched over it, open towards the fire
  R(x-16,y,32,2,'#5f9a50');
  for(let j=0;j<17;j++){const a=x-12+Math.round(j*.25),w=Math.round(5+j*1.25);R(a,y-17+j,w+1,1,K);R(a+1,y-17+j,w-1,1,sh(j%4===3?'#c69f72':'#dab78c'));}   // the hide
  for(let j=1;j<17;j+=3)R(x-12+Math.round(j*.25)+1,y-17+j,1,1,sh('#f6ead2'));   // stitches along its edge
  for(let j=0;j<19;j++){R(x-13+Math.round(j*.3),y-19+j,2,1,K);R(x-10-Math.round(j*.3),y-19+j,2,1,K);}R(x-13,y-19,1,1,sh('#8a5a36'));R(x-9,y-19,1,1,sh('#8a5a36'));   // the crossed poles, tips out at the top
  for(let j=0;j<18;j++)R(x-11+Math.round(j*1.3),y-18+j,1,1,sh('#6b4430'));   // the ridge pole
  [[-8,0],[-5,-1],[-2,0],[1,-1],[4,0],[7,-1]].forEach(([dx,dy])=>R(x+dx,y+dy,2,1,sh('#f2d16b')));   // straw at its foot
  R(x-6,y-3,9,3,K);R(x-5,y-3,7,2,sh('#8a5a36'));R(x-5,y-3,7,1,sh('#c99b5c'));}   // a fur to sleep on
function caveLogDraw(i,nb){const [x,y]=CV_LOGS[i],sh=c=>nb?mix(c,'#16214a',nb*.1375):c;R(x-6,y-3,13,4,'#2a2430');R(x-5,y-3,11,2,sh('#8a5a36'));R(x-5,y-1,11,1,sh('#5a3420'));R(x+5,y-3,2,3,sh('#c99b5c'));}
function caveItems(t,nb){const L=[{y:CV_FIRE.y,d:()=>caveFireDraw(t,nb)},{y:CV_HUT.y,d:()=>caveHutDraw(nb)}];
  CV_LOGS.forEach((l,i)=>L.push({y:l[1]-2,d:()=>caveLogDraw(i,nb)}));
  caveAll().forEach(st=>L.push({y:st.y+(st.act==='sit'||st.act==='sleep'?1:0),d:()=>caveFig(st,t,nb)}));return L;}
function caveBlocked(x,y){return Math.hypot(x-CV_FIRE.x,(y-CV_FIRE.y)*2)<11||(x>CV_HUT.x-12&&x<CV_HUT.x+14&&y>CV_HUT.y-4&&y<CV_HUT.y+2)||CV_LOGS.some(([lx,ly])=>Math.abs(x-lx)<7&&Math.abs(y-ly+1)<2);}
// speaking: tap one, or now and then one says something by itself
let caveSays={};
function caveFigAt(lx,ly){return caveAll().find(st=>lx>=st.x-10&&lx<=st.x+10&&ly>=st.y-(st.F.kid?18:28)&&ly<=st.y+3);}
function caveTap(lx,ly){const st=caveFigAt(lx,ly);if(!st)return false;const F=st.F,n=((caveSays[F.k]&&caveSays[F.k].n)||0)+1;
  const txt=st.act==='sleep'?F.n+' is asleep. The fire crackles.':F.lines[(n+Math.floor(townNow()/97))%F.lines.length];
  caveSays[F.k]={t:txt,until:performance.now()+4600,n,at:performance.now()};try{Sfx.paper(.3);}catch(e){}return true;}
function caveBubbles(items){const now=performance.now(),slot=Math.floor(townNow()/50),all=caveAll();   // one bubble at a time: the one you tapped last, else now and then one by itself
  let best=null;all.forEach(st=>{const s=caveSays[st.F.k];if(s&&s.until>now&&(!best||s.at>best.s.at))best={st,s};});
  let st=best&&best.st,t=best&&best.s.t;if(!st){const q=all[slot%3];if(q.act!=='sleep'&&townNow()%50<4){st=q;t=q.F.lines[slot%q.F.lines.length];}}
  if(st&&t)items.push({id:'cave-'+st.F.k,x:st.x,y:st.y-(st.F.kid?-10:0),t,lift:7});}
function caveTags(){const now=performance.now();return caveAll().filter(st=>st.act!=='sleep'&&Math.hypot(st.x-av.x,st.y-av.y)<52||(caveSays[st.F.k]&&caveSays[st.F.k].until>now))
  .map(st=>({id:'cave-'+st.F.k,name:st.F.n,x:st.x,y:st.y-(st.F.kid?-10:0)}));}
window.__cave=()=>caveAll().map(st=>({k:st.F.k,x:st.x,y:st.y,act:st.act||'walk',walk:!!st.walk}));
window.__caveSpot=k=>{const st=caveAll().find(s=>s.F.k===k);return st?[(RX+st.x)*S,(RY+st.y-14)*S]:null;};
window.__caveSaid=k=>caveSays[k]&&caveSays[k].until>performance.now()?caveSays[k].t:null;
window.__caveOpen=()=>{const bad=[];CV_FAM.forEach(F=>F.way.concat([F.sleep]).forEach(([x,y])=>{if(forestBlocked(x,y))bad.push([F.k,x,y]);}));return bad;};
window.__caveVisit=(x,y)=>{if(!(scene==="house"&&hroom===4))enterForest();av.x=x||392;av.y=y||200;av.target=null;wdCam=null;};   // tests and screenshots: stand by the camp
window.__caveMap=st=>{const w=wdWorld(),out=[];for(let y=100;y<WD_H;y+=st){let r='';for(let x=20;x<WD_W-20;x+=st){let c=forestBlocked(x,y)?'#':'.';const tr=w.T.some(t=>Math.abs(t.x-x)<st/2+6&&t.y-y>-4&&t.y-y<30);if(c==='.'&&tr)c='t';r+=c;}out.push(r);}return out.join('\n');};

/* ---------- forest elves (Sisi, 11 Dec 2026: "Da sollen auch so Waldelfen sein manchmal").
   Sometimes, not always: in about one town hour in three, and every evening at dusk, two or three little elves in leaf hoods
   drift between the trees round the clearing and the meadow, a faint glow about them. Shy: come close and they vanish in a puff
   of sparkles, to turn up a little way off. Tap one from a distance: it waves; once a day one leaves you a few coins.
   When and where comes from the clock, so friends in the forest see them together. Nothing is sent anywhere. ---------- */
const ELF_SPOTS=[[262,318],[318,392],[372,330],[430,388],[470,318],[220,170],[300,140],[520,140],[120,330],[80,250]];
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
  X.globalAlpha=.2;ell(e.x,e.y+1,4,1,'#13240f');X.globalAlpha=.07+nb*.02;ell(e.x,e.y-8+bob,10,10,'#a8e0da');X.globalAlpha=.12+nb*.03;ell(e.x,e.y-8+bob,6,7,'#a8e0da');X.globalAlpha=1;   // a soft two-step halo round the body
  const P={k:'#2a2430',g:hoods[0],G:hoods[1],s:'#fde4d0',e:'#2a2430',t:'#4f9e43',b:'#6b4430'};
  ELF_MAP.forEach((r,j)=>{for(let i=0;i<9;i++){const c=r[i];if(c==='.')continue;R(e.x-4+(e.face<0?8-i:i),top+j,1,1,P[c]);}});
  for(let q=0;q<3;q++){const u=((t*.8+q/3+e.x*.01)%1),sx=e.x-e.face*(6+Math.round(u*10)),sy=top+5+Math.round(Math.sin(u*9+q)*3);X.globalAlpha=1-u;R(sx,sy-1,1,3,'#a8e0da');R(sx-1,sy,3,1,'#a8e0da');R(sx,sy,1,1,'#ffffff');X.globalAlpha=1;}}   // a trail of little mint sparkles behind it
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
